'use strict';
// Unit tests for src/main/db/portability.js (library export/import) against
// the real sql.js database in a temp directory. Only `electron` is stubbed.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'mob-db-port-'));
const electronPath = require.resolve('electron');
require.cache[electronPath] = {
  id: electronPath, filename: electronPath, loaded: true,
  exports: { app: { getPath: () => userData } },
};

const db = require('../src/main/db/sqlite');
const portability = require('../src/main/db/portability');

const NOW = '2026-01-01 00:00:00';
const DATA_TABLES = [
  'recordings', 'clips', 'transcripts', 'words', 'segments',
  'edl_entries', 'metadata_tags', 'markers', 'production_packages', 'distributions',
];

let seq = 0;
/** Closes whatever is open and opens a brand-new empty database ("another machine"). */
async function freshDb() {
  if (db.isReady()) await db.close();
  const dir = path.join(userData, 'machine-' + (++seq));
  fs.mkdirSync(dir, { recursive: true });
  await db.init(path.join(dir, 'mob.db'));
}

/** One recording with a row in every table, including rows that reference a clip. */
function seedRecording(id, { words = ['hello', 'um', 'world'] } = {}) {
  db.run(
    "INSERT INTO recordings (id, device_id, path, duration_ms, status, title, created_at) VALUES (?, 'dev-a', ?, 9000, 'ready', ?, ?)",
    [id, '/videos/' + id + '.mp4', 'Title ' + id, NOW]
  );
  db.run(
    "INSERT INTO clips (id, recording_id, type, label, start_ms, end_ms, created_at) VALUES (?, ?, 'highlight', 'Best bit', 1000, 4000, ?)",
    [id + '-clip', id, NOW]
  );
  db.run(
    "INSERT INTO transcripts (id, recording_id, full_text, word_count, created_at) VALUES (?, ?, ?, ?, ?)",
    [id + '-trx', id, words.join(' '), words.length, NOW]
  );
  words.forEach((w, i) => db.run(
    'INSERT INTO words (transcript_id, word, start_ms, end_ms, confidence, is_filler) VALUES (?, ?, ?, ?, 0.9, ?)',
    [id + '-trx', w, i * 500, i * 500 + 400, w === 'um' ? 1 : 0]
  ));
  db.run(
    "INSERT INTO segments (transcript_id, seq, start_ms, end_ms, text) VALUES (?, 0, 0, 1500, ?)",
    [id + '-trx', words.join(' ')]
  );
  db.run(
    'INSERT INTO edl_entries (recording_id, clip_id, seq, source_start_ms, source_end_ms, output_start_ms, output_end_ms) VALUES (?, NULL, 0, 0, 5000, 0, 5000)',
    [id]
  );
  db.run(
    'INSERT INTO edl_entries (recording_id, clip_id, seq, source_start_ms, source_end_ms, output_start_ms, output_end_ms) VALUES (?, ?, 0, 1000, 4000, 0, 3000)',
    [id, id + '-clip']
  );
  db.run("INSERT INTO metadata_tags (recording_id, tag, type, score) VALUES (?, 'testing', 'topic', 0.75)", [id]);
  db.run("INSERT INTO markers (recording_id, type, at_ms, created_at) VALUES (?, 'chapter', 2500, ?)", [id, NOW]);
  db.run(
    "INSERT INTO production_packages (id, device_id, recording_id, clip_id, title, edited_title, created_at) VALUES (?, 'dev-a', ?, ?, 'Gen title', 'My title', ?)",
    [id + '-pkg', id, id + '-clip', NOW]
  );
  db.run(
    "INSERT INTO distributions (id, device_id, recording_id, clip_id, package_id, platform, status, created_at) VALUES (?, 'dev-a', ?, ?, ?, 'youtube', 'published', ?)",
    [id + '-dist', id, id + '-clip', id + '-pkg', NOW]
  );
}

/** Everything in the database, with machine-local autoincrement ids removed. */
function snapshot() {
  const AUTO_ID = new Set(['words', 'segments', 'edl_entries', 'metadata_tags', 'markers']);
  const out = {};
  for (const t of DATA_TABLES) {
    out[t] = db.all(`SELECT * FROM ${t}`)
      .map(r => { const row = { ...r }; if (AUTO_ID.has(t)) delete row.id; return row; })
      .map(r => JSON.stringify(r))
      .sort();
  }
  return out;
}

function counts() {
  const out = {};
  for (const t of DATA_TABLES) out[t] = db.get(`SELECT COUNT(*) AS n FROM ${t}`).n;
  return out;
}

const sum = (obj) => Object.values(obj).reduce((a, b) => a + b, 0);

test.after(async () => {
  if (db.isReady()) await db.close();
  fs.rmSync(userData, { recursive: true, force: true });
});

// ------------------------------------------------------------ export

test('exportAll: bundle shape and contents', async () => {
  await freshDb();
  seedRecording('r1');
  const bundle = portability.exportAll();

  assert.equal(bundle.kind, 'mob-library-export');
  assert.equal(bundle.version, 1);
  assert.ok(!Number.isNaN(Date.parse(bundle.exportedAt)));
  assert.equal(bundle.tables.recordings.length, 1);
  assert.equal(bundle.tables.recordings[0].title, 'Title r1');
  assert.equal(bundle.tables.words.length, 3);
  assert.equal(bundle.tables.edl_entries.length, 2);
  assert.equal(bundle.tables.clips.length, 1);
  // Survives the JSON file the app actually writes it to.
  assert.deepEqual(JSON.parse(JSON.stringify(bundle)), bundle);
});

test('exportAll: an empty library exports empty tables', async () => {
  await freshDb();
  const bundle = portability.exportAll();
  for (const rows of Object.values(bundle.tables)) assert.deepEqual(rows, []);
});

test('exportAll: includes every data table in the schema (nothing silently left out)', async () => {
  await freshDb();
  seedRecording('r1');
  const bundle = portability.exportAll();
  for (const t of DATA_TABLES) {
    assert.ok(Array.isArray(bundle.tables[t]), 'export is missing table ' + t);
    assert.ok(bundle.tables[t].length > 0, 'export has no rows for ' + t);
  }
});

test('exportRecording: only that recording\'s rows', async () => {
  await freshDb();
  seedRecording('r1');
  seedRecording('r2', { words: ['other', 'words'] });
  const bundle = portability.exportRecording('r2');

  assert.equal(bundle.kind, 'mob-recording-export');
  assert.equal(bundle.recordingId, 'r2');
  assert.deepEqual(bundle.tables.recordings.map(r => r.id), ['r2']);
  assert.deepEqual(bundle.tables.transcripts.map(r => r.id), ['r2-trx']);
  assert.deepEqual(bundle.tables.words.map(r => r.word), ['other', 'words']);
  assert.deepEqual(bundle.tables.clips.map(r => r.id), ['r2-clip']);
  for (const t of ['edl_entries', 'metadata_tags', 'markers', 'production_packages', 'distributions']) {
    assert.ok(bundle.tables[t].length > 0, t);
    for (const row of bundle.tables[t]) assert.equal(row.recording_id, 'r2', t);
  }
  for (const row of bundle.tables.segments) assert.equal(row.transcript_id, 'r2-trx');
});

test('exportRecording: a recording with no transcript exports empty transcript tables', async () => {
  await freshDb();
  db.run("INSERT INTO recordings (id, device_id, created_at) VALUES ('bare', 'dev-a', ?)", [NOW]);
  const bundle = portability.exportRecording('bare');
  assert.deepEqual(bundle.tables.transcripts, []);
  assert.deepEqual(bundle.tables.words, []);
  assert.deepEqual(bundle.tables.segments, []);
});

test('exportRecording: unknown id throws', async () => {
  await freshDb();
  assert.throws(() => portability.exportRecording('nope'), /Recording not found: nope/);
});

// ------------------------------------------------------------ import validation

test('importBundle: rejects things that are not a MOB export', async () => {
  await freshDb();
  for (const bad of [null, undefined, 'a string', 42, {}, { kind: 'mob-library-export' }, { kind: 'other-app', tables: {} }, { tables: {} }]) {
    assert.throws(() => portability.importBundle(bad), /Not a recognized MOB export file/);
  }
  assert.equal(sum(counts()), 0);
});

test('importBundle: an empty bundle is a no-op and reports zero for every table', async () => {
  await freshDb();
  const result = portability.importBundle({ kind: 'mob-library-export', version: 1, tables: {} });
  assert.equal(sum(result.inserted), 0);
  assert.equal(sum(result.skipped), 0);
  assert.equal(sum(counts()), 0);
});

// ------------------------------------------------------------ round trips

test('round trip: whole library exported, then imported into an empty database, is identical', async (t) => {
  t.mock.method(console, 'error', () => {});
  await freshDb();
  seedRecording('r1');
  seedRecording('r2', { words: ['second', 'recording'] });
  const before = snapshot();
  const bundle = JSON.parse(JSON.stringify(portability.exportAll()));

  await freshDb();
  const result = portability.importBundle(bundle);

  assert.equal(sum(result.skipped), 0, 'nothing skipped: ' + JSON.stringify(result.skipped));
  assert.deepEqual(snapshot(), before);
  // Rows that reference a clip keep that reference (clips must be imported before them).
  assert.equal(db.get("SELECT clip_id FROM production_packages WHERE id = 'r1-pkg'").clip_id, 'r1-clip');
  assert.equal(db.get("SELECT clip_id, package_id FROM distributions WHERE id = 'r1-dist'").package_id, 'r1-pkg');
  assert.equal(db.get("SELECT COUNT(*) AS n FROM edl_entries WHERE clip_id = 'r1-clip'").n, 1);
});

test('round trip: imported data survives persist and reload from disk', async (t) => {
  t.mock.method(console, 'error', () => {});
  await freshDb();
  seedRecording('r1');
  const before = snapshot();
  const bundle = portability.exportAll();

  await freshDb();
  portability.importBundle(bundle);
  const file = db.getDbPath();
  await db.close();
  await db.init(file);
  assert.deepEqual(snapshot(), before);
});

test('round trip: single recording into an empty database', async (t) => {
  t.mock.method(console, 'error', () => {});
  await freshDb();
  seedRecording('r1');
  const before = snapshot();
  const bundle = JSON.parse(JSON.stringify(portability.exportRecording('r1')));

  await freshDb();
  const result = portability.importBundle(bundle);
  assert.equal(sum(result.skipped), 0, JSON.stringify(result.skipped));
  assert.deepEqual(snapshot(), before);
});

test('round trip: a recording imports completely into a library that already has other recordings', async (t) => {
  t.mock.method(console, 'error', () => {});
  // Machine A exports one recording...
  await freshDb();
  seedRecording('from-a', { words: ['alpha', 'beta', 'gamma'] });
  const bundle = JSON.parse(JSON.stringify(portability.exportRecording('from-a')));

  // ...machine B already has its own recording, whose words/segments/EDL/tag/
  // marker rows occupy the same autoincrement ids (1, 2, 3...) as A's.
  await freshDb();
  seedRecording('local-b', { words: ['one', 'two', 'three'] });
  const localBefore = db.all("SELECT word FROM words WHERE transcript_id = 'local-b-trx' ORDER BY id").map(r => r.word);

  const result = portability.importBundle(bundle);

  assert.equal(sum(result.skipped), 0, 'nothing should be skipped: ' + JSON.stringify(result.skipped));
  assert.deepEqual(
    db.all("SELECT word FROM words WHERE transcript_id = 'from-a-trx' ORDER BY start_ms").map(r => r.word),
    ['alpha', 'beta', 'gamma']
  );
  assert.equal(db.get("SELECT COUNT(*) AS n FROM segments WHERE transcript_id = 'from-a-trx'").n, 1);
  assert.equal(db.get("SELECT COUNT(*) AS n FROM edl_entries WHERE recording_id = 'from-a'").n, 2);
  assert.equal(db.get("SELECT COUNT(*) AS n FROM metadata_tags WHERE recording_id = 'from-a'").n, 1);
  assert.equal(db.get("SELECT COUNT(*) AS n FROM markers WHERE recording_id = 'from-a'").n, 1);
  // Local data is untouched.
  assert.deepEqual(
    db.all("SELECT word FROM words WHERE transcript_id = 'local-b-trx' ORDER BY id").map(r => r.word),
    localBefore
  );
  assert.equal(db.get('SELECT COUNT(*) AS n FROM words').n, 6);
});

// ------------------------------------------------------------ idempotence / no-clobber

test('importBundle: re-importing the same bundle is a no-op (no duplicates, no crash)', async (t) => {
  t.mock.method(console, 'error', () => {});
  await freshDb();
  seedRecording('r1');
  const bundle = portability.exportAll();

  await freshDb();
  const first = portability.importBundle(bundle);
  const after = snapshot();
  const again = portability.importBundle(bundle);

  assert.equal(sum(again.inserted), 0, JSON.stringify(again.inserted));
  assert.deepEqual(again.skipped, first.inserted);
  assert.deepEqual(snapshot(), after);
});

test('importBundle: importing into the library it was exported from changes nothing', async (t) => {
  t.mock.method(console, 'error', () => {});
  await freshDb();
  seedRecording('r1');
  const before = snapshot();
  const result = portability.importBundle(portability.exportAll());
  assert.equal(sum(result.inserted), 0);
  assert.deepEqual(snapshot(), before);
});

test('importBundle: never overwrites a newer local row with the same id', async (t) => {
  t.mock.method(console, 'error', () => {});
  await freshDb();
  seedRecording('r1');
  const bundle = portability.exportAll();
  db.run("UPDATE recordings SET title = 'edited locally after export' WHERE id = 'r1'");
  db.run("UPDATE production_packages SET edited_title = 'newer' WHERE id = 'r1-pkg'");

  const result = portability.importBundle(bundle);

  assert.equal(result.skipped.recordings, 1);
  assert.equal(result.inserted.recordings, 0);
  assert.equal(db.get("SELECT title FROM recordings WHERE id = 'r1'").title, 'edited locally after export');
  assert.equal(db.get("SELECT edited_title FROM production_packages WHERE id = 'r1-pkg'").edited_title, 'newer');
});

test('importBundle: one bad row is skipped and counted; the rest still import', async (t) => {
  const errors = t.mock.method(console, 'error', () => {});
  await freshDb();
  const bundle = {
    kind: 'mob-library-export',
    version: 1,
    tables: {
      recordings: [
        { id: 'good', device_id: 'dev-a', status: 'ready', created_at: NOW },
        { id: 'bad-col', device_id: 'dev-a', created_at: NOW, column_from_the_future: 1 },
        { id: 'bad-null', device_id: null, created_at: NOW },
      ],
      clips: [
        { id: 'orphan-clip', recording_id: 'not-in-bundle', type: 'x', start_ms: 0, end_ms: 1, created_at: NOW },
        { id: 'good-clip', recording_id: 'good', type: 'x', start_ms: 0, end_ms: 1, created_at: NOW },
      ],
    },
  };

  const result = portability.importBundle(bundle);

  assert.equal(result.inserted.recordings, 1);
  assert.equal(result.skipped.recordings, 2);
  assert.equal(result.inserted.clips, 1);
  assert.equal(result.skipped.clips, 1, 'a row whose parent is missing is rejected by the foreign key, not imported dangling');
  assert.deepEqual(db.all('SELECT id FROM recordings').map(r => r.id), ['good']);
  assert.deepEqual(db.all('SELECT id FROM clips').map(r => r.id), ['good-clip']);
  assert.equal(errors.mock.callCount(), 3);
});

test('importBundle: ignores tables it does not know about', async () => {
  await freshDb();
  const result = portability.importBundle({
    kind: 'mob-library-export',
    tables: {
      recordings: [{ id: 'r', device_id: 'd', created_at: NOW }],
      schema_version: [{ version: 99 }],
      sqlite_master: [{ name: 'x' }],
    },
  });
  assert.equal(result.inserted.recordings, 1);
  assert.equal(result.inserted.schema_version, undefined);
  assert.equal(db.get('SELECT MAX(version) AS v FROM schema_version').v, 3);
});
