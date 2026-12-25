'use strict';
// settings.js reads Electron's app.getPath() — unavailable under plain
// `node --test` (require('electron') there is just the path to the binary).
// Each test stubs `electron` in require.cache, points userData/videos at a
// fresh temp dir, and re-requires settings.js so its module-level cache
// starts empty — the same thing a fresh app launch does.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const electronPath = require.resolve('electron');
const settingsPath = require.resolve('../src/main/settings');

let dir;

function stubElectron() {
  require.cache[electronPath] = {
    id: electronPath, filename: electronPath, loaded: true,
    exports: { app: { getPath: (name) => path.join(dir, name) } },
  };
}

/** A "fresh launch": drops settings.js's in-memory cache, keeps the disk. */
function freshSettings() {
  delete require.cache[settingsPath];
  return require('../src/main/settings');
}

function settingsFile() { return path.join(dir, 'userData', 'settings.json'); }

function silenceConsoleError(t) {
  const calls = [];
  t.mock.method(console, 'error', (...args) => { calls.push(args); });
  return calls;
}

test.beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mob-settings-'));
  stubElectron();
});

test.afterEach(() => {
  delete require.cache[settingsPath];
  delete require.cache[electronPath];
  fs.rmSync(dir, { recursive: true, force: true });
});

test('first run returns defaults and resolves saveDir under the videos folder', () => {
  const settings = freshSettings();
  const s = settings.get();
  assert.equal(s.bubble.shape, 'circle');
  assert.equal(s.recording.fps, 30);
  assert.equal(s.recording.format, 'mp4');
  assert.equal(s.recording.captureMode, 'screenCam');
  assert.equal(s.hotkeys.toggleRecording, 'CommandOrControl+Shift+R');
  assert.equal(s.cloudflare.apiToken, null);
  assert.equal(s.recording.saveDir, path.join(dir, 'videos', 'MOB Recorder'));
  // Reading alone must not create a file.
  assert.equal(fs.existsSync(settingsFile()), false);
});

test('loading does not mutate the exported DEFAULTS', () => {
  const settings = freshSettings();
  settings.get();
  assert.equal(settings.DEFAULTS.recording.saveDir, null);
  settings.get().bubble.size = 999; // a caller mutating the live object
  assert.equal(settings.DEFAULTS.bubble.size, 240);
});

test('set() deep-merges a partial patch and leaves sibling keys alone', () => {
  const settings = freshSettings();
  const out = settings.set({ bubble: { shape: 'hexagon' }, recording: { fps: 60 } });
  assert.equal(out.bubble.shape, 'hexagon');
  assert.equal(out.bubble.size, 240);
  assert.equal(out.bubble.mirror, true);
  assert.equal(out.recording.fps, 60);
  assert.equal(out.recording.codec, 'h264');
  assert.equal(settings.get(), out);
});

test('set() persists to disk and a fresh load reads it back', () => {
  let settings = freshSettings();
  settings.set({ cloudflare: { workerUrl: 'https://example.workers.dev' }, bubble: { size: 320 } });
  settings.set({ recording: { region: { x: 1, y: 2, width: 300, height: 200 } } });

  const onDisk = JSON.parse(fs.readFileSync(settingsFile(), 'utf8'));
  assert.equal(onDisk.bubble.size, 320);

  settings = freshSettings();
  const s = settings.get();
  assert.equal(s.cloudflare.workerUrl, 'https://example.workers.dev');
  assert.equal(s.bubble.size, 320);
  assert.deepEqual(s.recording.region, { x: 1, y: 2, width: 300, height: 200 });
  assert.equal(s.bubble.shape, 'circle');
});

test('set() writes atomically and leaves no temp file behind', () => {
  const settings = freshSettings();
  settings.set({ bubble: { size: 300 } });
  assert.deepEqual(fs.readdirSync(path.join(dir, 'userData')), ['settings.json']);
});

test('arrays and null replace rather than merge', () => {
  const settings = freshSettings();
  settings.set({ recording: { region: { x: 0, y: 0, width: 10, height: 10 } } });
  assert.equal(settings.set({ recording: { region: null } }).recording.region, null);
  assert.deepEqual(settings.set({ extra: [1, 2] }).extra, [1, 2]);
  assert.deepEqual(settings.set({ extra: [3] }).extra, [3]);
});

test('a stored file from an older version picks up newly added default keys', () => {
  fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
  fs.writeFileSync(settingsFile(), JSON.stringify({ bubble: { shape: 'star' }, recording: { saveDir: '/custom/dir' } }));
  const s = freshSettings().get();
  assert.equal(s.bubble.shape, 'star');
  assert.equal(s.bubble.size, 240);
  assert.equal(s.recording.saveDir, '/custom/dir');
  assert.equal(s.edit.silenceThresholdMs, 500);
  assert.equal(s.hotkeys.toggleMic, 'CommandOrControl+Shift+M');
});

test('a corrupt settings.json falls back to defaults and is backed up, not discarded', (t) => {
  const errors = silenceConsoleError(t);
  fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
  fs.writeFileSync(settingsFile(), '{"bubble": {"shape": "hex');
  const settings = freshSettings();
  const s = settings.get();
  assert.equal(s.bubble.shape, 'circle');
  const backups = fs.readdirSync(path.dirname(settingsFile())).filter((f) => f.startsWith('settings.json.corrupt-'));
  assert.equal(backups.length, 1);
  assert.equal(fs.readFileSync(path.join(path.dirname(settingsFile()), backups[0]), 'utf8'), '{"bubble": {"shape": "hex');
  assert.equal(errors.length, 1);
  // And the store is usable again afterwards.
  settings.set({ bubble: { shape: 'square' } });
  assert.equal(freshSettings().get().bubble.shape, 'square');
});

test('valid JSON of the wrong shape cannot crash load()', () => {
  fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
  for (const bad of ['null', '[]', '"oops"', '42', '{"recording": null, "bubble": "x", "hotkeys": []}']) {
    fs.writeFileSync(settingsFile(), bad);
    const s = freshSettings().get();
    assert.equal(s.recording.fps, 30, 'recording survives ' + bad);
    assert.equal(s.recording.saveDir, path.join(dir, 'videos', 'MOB Recorder'));
    assert.equal(s.bubble.shape, 'circle', 'bubble survives ' + bad);
    assert.equal(s.hotkeys.togglePause, 'CommandOrControl+Shift+P', 'hotkeys survive ' + bad);
  }
});

test('onChange listeners get the new state and the patch; unsubscribe stops them', () => {
  const settings = freshSettings();
  const seen = [];
  const off = settings.onChange((state, patch) => seen.push({ shape: state.bubble.shape, patch }));
  settings.set({ bubble: { shape: 'star' } });
  assert.deepEqual(seen, [{ shape: 'star', patch: { bubble: { shape: 'star' } } }]);
  off();
  settings.set({ bubble: { shape: 'circle' } });
  assert.equal(seen.length, 1);
});

test('a failed write still updates memory and notifies listeners', (t) => {
  const errors = silenceConsoleError(t);
  const settings = freshSettings();
  // Make <userData> a plain file so mkdir/write underneath it must fail.
  fs.writeFileSync(path.join(dir, 'userData'), 'not a directory');
  let notified = 0;
  settings.onChange(() => { notified++; });
  const out = settings.set({ bubble: { size: 400 } });
  assert.equal(out.bubble.size, 400);
  assert.equal(settings.get().bubble.size, 400);
  assert.equal(notified, 1);
  assert.equal(errors.length, 1);
});
