'use strict';
// Unit tests for the local database layer (src/main/db/sqlite.js +
// migrate.js + schema.sql) against the real sql.js engine and a real temp
// directory. Only `electron` is stubbed (app.getPath), since it does not
// exist under plain `node --test`.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'mob-db-sqlite-'));
const electronPath = require.resolve('electron');
require.cache[electronPath] = {
  id: electronPath, filename: electronPath, loaded: true,
  exports: { app: { getPath: () => userData } },
};

const db = require('../src/main/db/sqlite');
const { runMigrations } = require('../src/main/db/migrate');

const CURRENT_SCHEMA_VERSION = 3;
const TABLES = [
  'schema_version', 'recordings', 'clips', 'metadata_tags', 'edl_entries', 'transcripts',
  'words', 'segments', 'markers', 'production_packages', 'distributions',
];

let dirSeq = 0;
function freshDir() {
  const dir = path.join(userData, 'case-' + (++dirSeq));
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

async function open(dbFile) {
  if (db.isReady()) await db.close();
  await db.init(dbFile);
}

function insertRecording(id, extra = {}) {
  db.run(
    'INSERT INTO recordings (id, device_id, path, title, created_at) VALUES (?, ?, ?, ?, ?)',
    [id, extra.device_id || 'dev-1', extra.path || '/v/' + id + '.mp4', extra.title || null, '2026-01-01 00:00:00']
  );
}

function insertTranscript(id, recordingId) {
  db.run('INSERT INTO transcripts (id, recording_id, created_at) VALUES (?, ?, ?)', [id, recordingId, '2026-01-01 00:00:00']);
}

test.after(async () => {
  if (db.isReady()) await db.close();
  fs.rmSync(userData, { recursive: true, force: true });
});

// ------------------------------------------------------------ before init

test('helpers throw a clear error before init()', () => {
  assert.equal(db.isReady(), false);
  assert.throws(() => db.get('SELECT 1'), /DB not initialized/);
  assert.throws(() => db.all('SELECT 1'), /DB not initialized/);
  assert.throws(() => db.run('SELECT 1'), /DB not initialized/);
  assert.throws(() => db.exec('SELECT 1'), /DB not initialized/);
  assert.equal(db.backupNow('manual'), null);
  assert.deepEqual(db.listBackups(), []);
});

// ------------------------------------------------------------ schema + migrations

test('init() with no path creates userData/mob.db with every table', async () => {
  await open();
  assert.equal(db.isReady(), true);
  assert.equal(db.getDbPath(), path.join(userData, 'mob.db'));
  assert.ok(fs.existsSync(db.getDbPath()), 'schema is persisted to disk during init');
  assert.equal(db.getLastRecovery(), null);

  const names = db.all("SELECT name FROM sqlite_master WHERE type = 'table'").map(r => r.name);
  for (const t of TABLES) assert.ok(names.includes(t), 'missing table ' + t);
});

test('fresh database is migrated to the current schema_version, one row per migration', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  assert.equal(db.get('SELECT MAX(version) AS v FROM schema_version').v, CURRENT_SCHEMA_VERSION);
  assert.deepEqual(
    db.all('SELECT version FROM schema_version ORDER BY version').map(r => r.version),
    [1, 2, 3]
  );
  for (const r of db.all('SELECT applied_at FROM schema_version')) {
    assert.match(r.applied_at, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
  }
});

test('schema has the v2 columns and v3 indexes', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  const cols = db.all('PRAGMA table_info(production_packages)').map(r => r.name);
  for (const c of ['edited_title', 'edited_description', 'edited_hashtags_json', 'variants_json']) {
    assert.ok(cols.includes(c), 'missing column ' + c);
  }
  const indexes = db.all("SELECT name FROM sqlite_master WHERE type = 'index'").map(r => r.name);
  for (const i of ['idx_pkgs_clip', 'idx_dists_pkg', 'idx_clips_rec', 'idx_markers_rec']) {
    assert.ok(indexes.includes(i), 'missing index ' + i);
  }
});

test('running migrations twice is a no-op (no new rows, no new backup file)', async () => {
  const dir = freshDir();
  await open(path.join(dir, 'mob.db'));
  const before = db.all('SELECT version, applied_at FROM schema_version ORDER BY version');
  const filesBefore = fs.readdirSync(dir).sort();

  runMigrations();
  runMigrations();

  assert.deepEqual(db.all('SELECT version, applied_at FROM schema_version ORDER BY version'), before);
  assert.deepEqual(fs.readdirSync(dir).sort(), filesBefore);
});

test('a fresh database gets exactly one pre-migration backup', async () => {
  const dir = freshDir();
  await open(path.join(dir, 'mob.db'));
  const backups = fs.readdirSync(dir).filter(n => n.startsWith('mob.db.pre-migration-v' + CURRENT_SCHEMA_VERSION + '-'));
  assert.equal(backups.length, 1);
});

test('re-opening an up-to-date database applies nothing and keeps its data', async () => {
  const dir = freshDir();
  const file = path.join(dir, 'mob.db');
  await open(file);
  insertRecording('rec-keep', { title: 'kept' });
  const versions = db.all('SELECT version, applied_at FROM schema_version ORDER BY version');
  await db.close();
  const filesBefore = fs.readdirSync(dir).sort();

  await db.init(file);
  assert.deepEqual(db.all('SELECT version, applied_at FROM schema_version ORDER BY version'), versions);
  assert.equal(db.get('SELECT title FROM recordings WHERE id = ?', ['rec-keep']).title, 'kept');
  assert.deepEqual(fs.readdirSync(dir).sort(), filesBefore, 'no second pre-migration backup');
});

test('upgrade: a v1-era database on disk gains the v2 columns and v3 indexes, keeping its rows', async () => {
  const dir = freshDir();
  const file = path.join(dir, 'mob.db');

  // Build an old-shape database by hand with sql.js directly: v1 only,
  // production_packages without the edited_*/variants_json columns.
  const initSqlJs = require('sql.js');
  const SQL = await initSqlJs();
  const old = new SQL.Database();
  old.run(`
    CREATE TABLE schema_version (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT (datetime('now')));
    INSERT INTO schema_version (version) VALUES (1);
    CREATE TABLE recordings (
      id TEXT PRIMARY KEY, device_id TEXT NOT NULL, path TEXT, thumb TEXT, r2_key TEXT, duration_ms INTEGER,
      codec TEXT, resolution TEXT, fps INTEGER, size_bytes INTEGER, status TEXT NOT NULL DEFAULT 'raw',
      title TEXT, created_at TEXT NOT NULL);
    CREATE TABLE clips (
      id TEXT PRIMARY KEY, recording_id TEXT NOT NULL REFERENCES recordings(id), type TEXT NOT NULL, label TEXT,
      start_ms INTEGER NOT NULL, end_ms INTEGER NOT NULL, path TEXT, r2_key TEXT, codec TEXT, created_at TEXT NOT NULL);
    CREATE TABLE production_packages (
      id TEXT PRIMARY KEY, device_id TEXT NOT NULL, recording_id TEXT NOT NULL REFERENCES recordings(id),
      clip_id TEXT REFERENCES clips(id), title TEXT, title_variants TEXT, description TEXT, short_desc TEXT,
      hashtags_json TEXT, chapters_json TEXT, generated_by TEXT DEFAULT 'whisper', created_at TEXT NOT NULL);
    INSERT INTO recordings (id, device_id, created_at) VALUES ('old-rec', 'dev-old', '2025-01-01 00:00:00');
    INSERT INTO production_packages (id, device_id, recording_id, title, created_at)
      VALUES ('old-pkg', 'dev-old', 'old-rec', 'Old title', '2025-01-01 00:00:00');
  `);
  fs.writeFileSync(file, Buffer.from(old.export()));
  old.close();

  await open(file);

  assert.equal(db.getLastRecovery(), null);
  assert.equal(db.get('SELECT MAX(version) AS v FROM schema_version').v, CURRENT_SCHEMA_VERSION);
  const cols = db.all('PRAGMA table_info(production_packages)').map(r => r.name);
  for (const c of ['edited_title', 'edited_description', 'edited_hashtags_json', 'variants_json']) {
    assert.ok(cols.includes(c), 'missing column ' + c);
  }
  const indexes = db.all("SELECT name FROM sqlite_master WHERE type = 'index'").map(r => r.name);
  assert.ok(indexes.includes('idx_pkgs_clip'));
  assert.ok(indexes.includes('idx_dists_pkg'));

  const pkg = db.get('SELECT * FROM production_packages WHERE id = ?', ['old-pkg']);
  assert.equal(pkg.title, 'Old title');
  assert.equal(pkg.edited_title, null);
  // New tables the old file never had are created too.
  assert.deepEqual(db.all('SELECT * FROM markers'), []);

  // The pre-migration backup holds the pre-upgrade state.
  const backupName = fs.readdirSync(dir).find(n => n.startsWith('mob.db.pre-migration-v3-'));
  assert.ok(backupName, 'pre-migration backup written');
  const snap = new SQL.Database(fs.readFileSync(path.join(dir, backupName)));
  assert.deepEqual(snap.exec('SELECT MAX(version) FROM schema_version')[0].values, [[1]]);
  snap.close();

  // The upgrade survives a reload from disk.
  await db.close();
  await db.init(file);
  assert.equal(db.get('SELECT MAX(version) AS v FROM schema_version').v, CURRENT_SCHEMA_VERSION);
  assert.equal(db.get('SELECT title FROM production_packages WHERE id = ?', ['old-pkg']).title, 'Old title');
});

// ------------------------------------------------------------ foreign keys

test('foreign keys: enforcement is on', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  assert.equal(db.get('PRAGMA foreign_keys').foreign_keys, 1);
});

test('foreign keys: a child row with a missing parent is rejected, for every child table', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  const now = '2026-01-01 00:00:00';
  const orphans = [
    ["INSERT INTO clips (id, recording_id, type, start_ms, end_ms, created_at) VALUES ('c', 'nope', 'clip', 0, 1, ?)", [now]],
    ["INSERT INTO metadata_tags (recording_id, tag, type) VALUES ('nope', 't', 'topic')", []],
    ["INSERT INTO edl_entries (recording_id, seq, source_start_ms, source_end_ms, output_start_ms, output_end_ms) VALUES ('nope', 0, 0, 1, 0, 1)", []],
    ["INSERT INTO transcripts (id, recording_id, created_at) VALUES ('t', 'nope', ?)", [now]],
    ["INSERT INTO words (transcript_id, word, start_ms, end_ms) VALUES ('nope', 'hi', 0, 1)", []],
    ["INSERT INTO segments (transcript_id, seq, start_ms, end_ms, text) VALUES ('nope', 0, 0, 1, 'hi')", []],
    ["INSERT INTO markers (recording_id, type, at_ms, created_at) VALUES ('nope', 'chapter', 0, ?)", [now]],
    ["INSERT INTO production_packages (id, device_id, recording_id, created_at) VALUES ('p', 'd', 'nope', ?)", [now]],
    ["INSERT INTO distributions (id, device_id, recording_id, platform, created_at) VALUES ('d', 'd', 'nope', 'youtube', ?)", [now]],
  ];
  for (const [sql, params] of orphans) {
    assert.throws(() => db.run(sql, params), /FOREIGN KEY constraint failed/, sql);
  }
  for (const t of TABLES.filter(n => n !== 'schema_version')) {
    assert.equal(db.get(`SELECT COUNT(*) AS n FROM ${t}`).n, 0, t + ' should still be empty');
  }
});

test('foreign keys: optional references (clip_id, package_id) may be NULL but not dangling', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  const now = '2026-01-01 00:00:00';
  insertRecording('r1');
  db.run("INSERT INTO production_packages (id, device_id, recording_id, clip_id, created_at) VALUES ('p-null', 'd', 'r1', NULL, ?)", [now]);
  assert.throws(
    () => db.run("INSERT INTO production_packages (id, device_id, recording_id, clip_id, created_at) VALUES ('p-bad', 'd', 'r1', 'no-clip', ?)", [now]),
    /FOREIGN KEY constraint failed/
  );
  assert.throws(
    () => db.run("INSERT INTO distributions (id, device_id, recording_id, package_id, platform, created_at) VALUES ('d-bad', 'd', 'r1', 'no-pkg', 'youtube', ?)", [now]),
    /FOREIGN KEY constraint failed/
  );
  assert.throws(
    () => db.run("INSERT INTO edl_entries (recording_id, clip_id, seq, source_start_ms, source_end_ms, output_start_ms, output_end_ms) VALUES ('r1', 'no-clip', 0, 0, 1, 0, 1)"),
    /FOREIGN KEY constraint failed/
  );
  db.run("INSERT INTO distributions (id, device_id, recording_id, package_id, platform, created_at) VALUES ('d-ok', 'd', 'r1', 'p-null', 'youtube', ?)", [now]);
  assert.equal(db.get("SELECT status FROM distributions WHERE id = 'd-ok'").status, 'pending');
});

test('foreign keys: the schema declares no ON DELETE action, so deleting a parent with children is refused', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  insertRecording('r1');
  insertTranscript('t1', 'r1');
  db.run("INSERT INTO words (transcript_id, word, start_ms, end_ms) VALUES ('t1', 'hi', 0, 100)");

  for (const t of ['clips', 'metadata_tags', 'edl_entries', 'transcripts', 'words', 'segments', 'markers', 'production_packages', 'distributions']) {
    for (const fk of db.all(`PRAGMA foreign_key_list(${t})`)) {
      assert.equal(fk.on_delete, 'NO ACTION', `${t}.${fk.from} on_delete`);
    }
  }

  assert.throws(() => db.run("DELETE FROM recordings WHERE id = 'r1'"), /FOREIGN KEY constraint failed/);
  assert.throws(() => db.run("DELETE FROM transcripts WHERE id = 't1'"), /FOREIGN KEY constraint failed/);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 1);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM words').n, 1);

  // Children first, then parents (the order main.js's delete handler uses).
  db.run("DELETE FROM words WHERE transcript_id = 't1'");
  db.run("DELETE FROM transcripts WHERE recording_id = 'r1'");
  db.run("DELETE FROM recordings WHERE id = 'r1'");
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 0);
});

test('foreign keys: enforcement survives a persist (sql.js export) and a reload from disk', async () => {
  const file = path.join(freshDir(), 'mob.db');
  await open(file);
  const orphan = "INSERT INTO markers (recording_id, type, at_ms, created_at) VALUES ('nope', 'chapter', 0, 'now')";

  await db.flush();
  assert.throws(() => db.run(orphan), /FOREIGN KEY constraint failed/);
  db.backupNow('manual');
  assert.throws(() => db.run(orphan), /FOREIGN KEY constraint failed/);

  await db.close();
  await db.init(file);
  assert.equal(db.get('PRAGMA foreign_keys').foreign_keys, 1);
  assert.throws(() => db.run(orphan), /FOREIGN KEY constraint failed/);
});

test('schema constraints: one transcript per recording, NOT NULL and defaults', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  insertRecording('r1');
  insertTranscript('t1', 'r1');
  assert.throws(() => insertTranscript('t2', 'r1'), /UNIQUE constraint failed/);
  assert.throws(() => insertRecording('r1'), /UNIQUE constraint failed/);
  assert.throws(
    () => db.run("INSERT INTO recordings (id, created_at) VALUES ('r2', 'now')"),
    /NOT NULL constraint failed: recordings\.device_id/
  );
  assert.equal(db.get("SELECT status FROM recordings WHERE id = 'r1'").status, 'raw');
  const t = db.get("SELECT model, language FROM transcripts WHERE id = 't1'");
  assert.deepEqual({ ...t }, { model: 'base.en', language: 'en' });
});

// ------------------------------------------------------------ helpers

test('get() returns the first row as an object, or null when nothing matches', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  insertRecording('a', { title: 'Alpha' });
  insertRecording('b', { title: 'Beta' });

  const row = db.get('SELECT id, title FROM recordings WHERE id = ?', ['b']);
  assert.deepEqual({ ...row }, { id: 'b', title: 'Beta' });
  assert.equal(db.get('SELECT id FROM recordings WHERE id = ?', ['zzz']), null);
  assert.equal(db.get('SELECT id FROM recordings ORDER BY id').id, 'a');
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 2);
});

test('all() returns every matching row in order, or [] when nothing matches', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  for (const id of ['c', 'a', 'b']) insertRecording(id);

  assert.deepEqual(db.all('SELECT id FROM recordings ORDER BY id').map(r => r.id), ['a', 'b', 'c']);
  assert.deepEqual(db.all('SELECT id FROM recordings WHERE id > ? ORDER BY id DESC', ['a']).map(r => r.id), ['c', 'b']);
  assert.deepEqual(db.all('SELECT id FROM recordings WHERE id = ?', ['zzz']), []);
});

test('run() binds parameters by value (NULL, numbers, quotes and SQL-looking text are stored verbatim)', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  const nasty = "Robert'); DROP TABLE recordings;--";
  db.run(
    'INSERT INTO recordings (id, device_id, title, duration_ms, thumb, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    ['r1', 'dev', nasty, 12345, null, '2026-01-01 00:00:00']
  );
  const row = db.get('SELECT title, duration_ms, thumb FROM recordings WHERE id = ?', ['r1']);
  assert.equal(row.title, nasty);
  assert.equal(row.duration_ms, 12345);
  assert.equal(row.thumb, null);

  db.run('UPDATE recordings SET title = ? WHERE id = ?', ['renamed', 'r1']);
  assert.equal(db.get('SELECT title FROM recordings WHERE id = ?', ['r1']).title, 'renamed');
  db.run('DELETE FROM recordings WHERE id = ?', ['r1']);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 0);
});

test('run() and get() surface SQL errors instead of swallowing them', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  assert.throws(() => db.run('INSERT INTO no_such_table VALUES (1)'), /no such table/);
  assert.throws(() => db.get('SELEKT 1'), /syntax error/);
  assert.throws(() => db.all('SELECT nope FROM recordings'), /no such column/);
});

test('exec() runs multi-statement SQL', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  db.exec(`
    INSERT INTO recordings (id, device_id, created_at) VALUES ('x1', 'd', 'now');
    INSERT INTO recordings (id, device_id, created_at) VALUES ('x2', 'd', 'now');
  `);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 2);
});

test('autoincrement ids are assigned in insert order', async () => {
  await open(path.join(freshDir(), 'mob.db'));
  insertRecording('r1');
  for (const ms of [10, 20, 30]) {
    db.run("INSERT INTO markers (recording_id, type, at_ms, created_at) VALUES ('r1', 'chapter', ?, 'now')", [ms]);
  }
  assert.deepEqual(
    db.all('SELECT id, at_ms FROM markers ORDER BY id').map(r => [r.id, r.at_ms]),
    [[1, 10], [2, 20], [3, 30]]
  );
});

// ------------------------------------------------------------ persistence

test('flush() writes the database to disk as a real SQLite file and leaves no temp file', async () => {
  const dir = freshDir();
  const file = path.join(dir, 'mob.db');
  await open(file);
  insertRecording('r1', { title: 'on disk' });
  await db.flush();

  assert.equal(fs.readFileSync(file).subarray(0, 15).toString(), 'SQLite format 3');
  assert.deepEqual(fs.readdirSync(dir).filter(n => n.includes('.tmp-')), []);

  // Read it back with an independent sql.js instance, not the module under test.
  const SQL = await require('sql.js')();
  const copy = new SQL.Database(fs.readFileSync(file));
  assert.deepEqual(copy.exec("SELECT title FROM recordings WHERE id = 'r1'")[0].values, [['on disk']]);
  copy.close();
});

test('close() persists pending writes; init() on the same path reloads them', async () => {
  const file = path.join(freshDir(), 'mob.db');
  await open(file);
  insertRecording('r1', { title: 'first' });
  insertTranscript('t1', 'r1');
  db.run("INSERT INTO words (transcript_id, word, start_ms, end_ms, confidence) VALUES ('t1', 'hello', 0, 250, 0.5)");
  await db.close();
  assert.equal(db.isReady(), false);

  await db.init(file);
  assert.equal(db.get("SELECT title FROM recordings WHERE id = 'r1'").title, 'first');
  const w = db.get("SELECT word, start_ms, end_ms, confidence, is_filler FROM words WHERE transcript_id = 't1'");
  assert.deepEqual({ ...w }, { word: 'hello', start_ms: 0, end_ms: 250, confidence: 0.5, is_filler: 0 });
});

test('a write is persisted by the debounce timer without an explicit flush', async () => {
  const file = path.join(freshDir(), 'mob.db');
  await open(file);
  insertRecording('debounced');
  await new Promise(resolve => setTimeout(resolve, 1300));
  await db.persist(); // queue behind the timer's own write so it has finished

  const SQL = await require('sql.js')();
  const copy = new SQL.Database(fs.readFileSync(file));
  assert.deepEqual(copy.exec('SELECT id FROM recordings')[0].values, [['debounced']]);
  copy.close();
});

test('concurrent persists are serialized and leave a complete, loadable file', async () => {
  const file = path.join(freshDir(), 'mob.db');
  await open(file);
  const pending = [];
  for (let i = 0; i < 25; i++) {
    insertRecording('r' + i);
    pending.push(db.persist());
  }
  await Promise.all(pending);
  await db.close();

  await db.init(file);
  assert.equal(db.getLastRecovery(), null);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 25);
});

test('init() creates a missing parent directory on first persist', async () => {
  const file = path.join(freshDir(), 'nested', 'deeper', 'mob.db');
  await open(file);
  assert.ok(fs.existsSync(file));
});

test('init() while already open returns the same database and ignores the new path', async () => {
  const file = path.join(freshDir(), 'mob.db');
  await open(file);
  const other = path.join(freshDir(), 'other.db');
  await db.init(other);
  assert.equal(db.getDbPath(), file);
  assert.equal(fs.existsSync(other), false);
});

// ------------------------------------------------------------ corruption recovery

test('a corrupt mob.db is quarantined, not deleted, and the app starts on a fresh database', async (t) => {
  const dir = freshDir();
  const file = path.join(dir, 'mob.db');
  const garbage = Buffer.from('this is definitely not a sqlite database file '.repeat(50));
  fs.writeFileSync(file, garbage);
  t.mock.method(console, 'error', () => {});

  await open(file);

  const recovery = db.getLastRecovery();
  assert.ok(recovery, 'recovery is reported');
  assert.ok(recovery.error);
  assert.ok(recovery.quarantinePath.startsWith(file + '.corrupt-'));
  assert.deepEqual(fs.readFileSync(recovery.quarantinePath), garbage, 'bad bytes preserved verbatim');

  assert.equal(db.get('SELECT MAX(version) AS v FROM schema_version').v, CURRENT_SCHEMA_VERSION);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 0);
  insertRecording('after-recovery');
  await db.close();

  // The fresh database replaced the corrupt file; the next launch is clean.
  await db.init(file);
  assert.equal(db.getLastRecovery(), null);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 1);
});

test('a truncated mob.db is detected and quarantined', async (t) => {
  const dir = freshDir();
  const file = path.join(dir, 'mob.db');
  await open(file);
  insertRecording('r1');
  for (let i = 0; i < 400; i++) {
    db.run("INSERT INTO markers (recording_id, type, at_ms, created_at) VALUES ('r1', 'chapter', ?, 'now')", [i]);
  }
  await db.close();

  const good = fs.readFileSync(file);
  fs.writeFileSync(file, good.subarray(0, Math.floor(good.length / 2)));
  t.mock.method(console, 'error', () => {});

  await db.init(file);
  const recovery = db.getLastRecovery();
  assert.ok(recovery, 'truncation is detected at init, not at some later read');
  assert.ok(fs.existsSync(recovery.quarantinePath));
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 0);
});

// ------------------------------------------------------------ backups

test('backupNow() writes a loadable snapshot into backups/, listed newest first', async () => {
  const dir = freshDir();
  await open(path.join(dir, 'mob.db'));
  insertRecording('r1', { title: 'snapshotted' });

  const first = db.backupNow('manual');
  assert.equal(path.dirname(first), path.join(dir, 'backups'));
  assert.match(path.basename(first), /^mob-backup-manual-\d+\.db$/);

  insertRecording('r2');
  const SQL = await require('sql.js')();
  const snap = new SQL.Database(fs.readFileSync(first));
  assert.deepEqual(snap.exec('SELECT id, title FROM recordings')[0].values, [['r1', 'snapshotted']]);
  snap.close();

  const listed = db.listBackups();
  assert.equal(listed.length, 1);
  assert.equal(listed[0].path, first);
  assert.equal(listed[0].sizeBytes, fs.statSync(first).size);
  assert.ok(!Number.isNaN(Date.parse(listed[0].createdAt)));
});

test('pruneBackups() keeps the newest N per reason and ignores unrelated files', async () => {
  const dir = freshDir();
  await open(path.join(dir, 'mob.db'));
  const backupDir = path.join(dir, 'backups');
  fs.mkdirSync(backupDir);
  for (const ts of [1000, 2000, 3000, 4000]) fs.writeFileSync(path.join(backupDir, `mob-backup-auto-${ts}.db`), 'x');
  for (const ts of [1500, 2500]) fs.writeFileSync(path.join(backupDir, `mob-backup-manual-${ts}.db`), 'x');
  fs.writeFileSync(path.join(backupDir, 'notes.txt'), 'keep me');

  db.pruneBackups(2);

  assert.deepEqual(fs.readdirSync(backupDir).sort(), [
    'mob-backup-auto-3000.db', 'mob-backup-auto-4000.db',
    'mob-backup-manual-1500.db', 'mob-backup-manual-2500.db',
    'notes.txt',
  ]);
  assert.deepEqual(db.listBackups().map(b => b.name), [
    'mob-backup-auto-4000.db', 'mob-backup-auto-3000.db',
    'mob-backup-manual-2500.db', 'mob-backup-manual-1500.db',
  ]);
});
