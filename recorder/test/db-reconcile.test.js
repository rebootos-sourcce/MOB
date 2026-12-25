'use strict';
// Unit tests for src/main/db/reconcile.js (adopting orphaned media files)
// against the real database, real settings/identity modules and a real temp
// save directory. Stubbed: `electron` (app.getPath) and the ffmpeg module's
// duration probe, which would otherwise spawn the ffmpeg binary.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'mob-db-reconcile-'));
const userData = path.join(root, 'userData');
const videos = path.join(root, 'videos');
fs.mkdirSync(userData);
fs.mkdirSync(videos);

const electronPath = require.resolve('electron');
require.cache[electronPath] = {
  id: electronPath, filename: electronPath, loaded: true,
  exports: { app: { getPath: (name) => (name === 'videos' ? videos : userData) } },
};

const probe = { calls: [], impl: async () => 4200 };
const ffmpegPath = require.resolve('../src/main/ffmpeg');
require.cache[ffmpegPath] = {
  id: ffmpegPath, filename: ffmpegPath, loaded: true,
  exports: { probeDuration: (file) => { probe.calls.push(file); return probe.impl(file); } },
};

const db = require('../src/main/db/sqlite');
const settings = require('../src/main/settings');
const { getDeviceId } = require('../src/main/identity');
const { reconcileOrphanedRecordings } = require('../src/main/db/reconcile');

// Default save dir, exactly as settings.js derives it from app.getPath('videos').
const saveDir = path.join(videos, 'MOB Recorder');

let seq = 0;
async function freshDb() {
  if (db.isReady()) await db.close();
  await db.init(path.join(userData, 'db-' + (++seq), 'mob.db'));
}

function resetSaveDir() {
  fs.rmSync(saveDir, { recursive: true, force: true });
  fs.mkdirSync(saveDir, { recursive: true });
  probe.calls = [];
  probe.impl = async () => 4200;
}

function touch(name, mtime) {
  const file = path.join(saveDir, name);
  fs.writeFileSync(file, 'not really video bytes');
  if (mtime) fs.utimesSync(file, mtime, mtime);
  return file;
}

test.after(async () => {
  if (db.isReady()) await db.close();
  fs.rmSync(root, { recursive: true, force: true });
});

test('save directory resolves to <videos>/MOB Recorder', () => {
  assert.equal(settings.get().recording.saveDir, saveDir);
});

test('a missing save directory is not an error: nothing scanned, nothing adopted', async () => {
  await freshDb();
  fs.rmSync(saveDir, { recursive: true, force: true });
  assert.deepEqual(await reconcileOrphanedRecordings(), { scanned: 0, adopted: [] });
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 0);
});

test('an empty save directory adopts nothing', async () => {
  await freshDb();
  resetSaveDir();
  assert.deepEqual(await reconcileOrphanedRecordings(), { scanned: 0, adopted: [] });
});

test('orphaned .mp4 and .webm files are adopted as ready recordings', async () => {
  await freshDb();
  resetSaveDir();
  const mtime = new Date('2025-11-03T10:20:30Z');
  const mp4 = touch('take one.mp4', mtime);
  const webm = touch('take-two.WEBM', mtime);

  const result = await reconcileOrphanedRecordings();

  assert.equal(result.scanned, 2);
  assert.deepEqual(result.adopted.map(a => a.path).sort(), [mp4, webm].sort());

  const rows = db.all('SELECT * FROM recordings ORDER BY path');
  assert.equal(rows.length, 2);
  for (const row of rows) {
    assert.match(row.id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    assert.equal(row.device_id, getDeviceId());
    assert.equal(row.status, 'ready');
    assert.equal(row.duration_ms, 4200);
    // created_at is the file's own mtime in datetime('now') format, not "now".
    assert.equal(row.created_at, '2025-11-03 10:20:30');
    assert.equal(result.adopted.find(a => a.path === row.path).id, row.id);
  }
  const byPath = Object.fromEntries(rows.map(r => [r.path, r]));
  assert.equal(byPath[mp4].r2_key, `rec-${byPath[mp4].id}.mp4`);
  assert.equal(byPath[webm].r2_key, `rec-${byPath[webm].id}.webm`);
  assert.deepEqual(probe.calls.slice().sort(), [mp4, webm].sort());
});

test('adopted rows are flushed to disk before reconcile resolves', async () => {
  await freshDb();
  resetSaveDir();
  const file = touch('durable.mp4');
  await reconcileOrphanedRecordings();

  const SQL = await require('sql.js')();
  const onDisk = new SQL.Database(fs.readFileSync(db.getDbPath()));
  assert.deepEqual(onDisk.exec('SELECT path FROM recordings')[0].values, [[file]]);
  onDisk.close();
});

test('running reconcile twice adopts each file only once', async () => {
  await freshDb();
  resetSaveDir();
  touch('a.mp4');
  touch('b.mp4');

  const first = await reconcileOrphanedRecordings();
  const second = await reconcileOrphanedRecordings();

  assert.equal(first.adopted.length, 2);
  assert.deepEqual(second, { scanned: 2, adopted: [] });
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 2);
});

test('files that already have a recordings row are left alone and not probed', async () => {
  await freshDb();
  resetSaveDir();
  const known = touch('known.mp4');
  const orphan = touch('orphan.mp4');
  db.run(
    "INSERT INTO recordings (id, device_id, path, status, title, created_at) VALUES ('existing', 'dev-x', ?, 'raw', 'Mine', '2026-01-01 00:00:00')",
    [known]
  );

  const result = await reconcileOrphanedRecordings();

  assert.equal(result.scanned, 2);
  assert.deepEqual(result.adopted.map(a => a.path), [orphan]);
  assert.deepEqual(probe.calls, [orphan]);
  const existing = db.get("SELECT * FROM recordings WHERE id = 'existing'");
  assert.equal(existing.title, 'Mine');
  assert.equal(existing.status, 'raw');
  assert.equal(existing.device_id, 'dev-x');
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 2);
});

test('non-video files and directories are ignored', async () => {
  await freshDb();
  resetSaveDir();
  touch('notes.txt');
  touch('thumb.jpg');
  touch('recording.mp4.part');
  touch('no-extension');
  fs.mkdirSync(path.join(saveDir, 'folder.mp4'));
  const real = touch('real.mp4');

  const result = await reconcileOrphanedRecordings();

  assert.equal(result.scanned, 1);
  assert.deepEqual(result.adopted.map(a => a.path), [real]);
});

test('a file whose duration cannot be probed is still adopted, with a null duration', async () => {
  await freshDb();
  resetSaveDir();
  touch('rejects.mp4');
  touch('unreadable.webm');
  probe.impl = async (file) => {
    if (file.endsWith('rejects.mp4')) throw new Error('ffmpeg exploded');
    return null;
  };

  const result = await reconcileOrphanedRecordings();

  assert.equal(result.adopted.length, 2);
  assert.deepEqual(db.all('SELECT duration_ms FROM recordings').map(r => r.duration_ms), [null, null]);
});

test('the fresh-start case: every file comes back after the database is lost', async () => {
  await freshDb();
  resetSaveDir();
  for (const name of ['one.mp4', 'two.mp4', 'three.webm']) touch(name);
  await reconcileOrphanedRecordings();
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 3);

  await freshDb(); // a brand-new empty mob.db, as after a quarantine
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 0);
  const result = await reconcileOrphanedRecordings();
  assert.equal(result.adopted.length, 3);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM recordings').n, 3);
});

test('reconcile honors a custom save directory from settings', async () => {
  await freshDb();
  resetSaveDir();
  touch('in-default-dir.mp4');
  const custom = path.join(root, 'custom-save');
  fs.mkdirSync(custom);
  fs.writeFileSync(path.join(custom, 'elsewhere.mp4'), 'x');
  settings.set({ recording: { saveDir: custom } });
  try {
    const result = await reconcileOrphanedRecordings();
    assert.deepEqual(result.adopted.map(a => a.path), [path.join(custom, 'elsewhere.mp4')]);
  } finally {
    settings.set({ recording: { saveDir } });
  }
});
