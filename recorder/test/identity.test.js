'use strict';
// identity.js needs Electron's app.getPath('userData'). Stubbed through
// require.cache; re-requiring the module simulates an app relaunch (its
// in-memory _deviceId is gone, device.json on disk is not).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const electronPath = require.resolve('electron');
const identityPath = require.resolve('../src/main/identity');
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

let dir;
let userData;

function relaunch() {
  delete require.cache[identityPath];
  return require('../src/main/identity');
}

function deviceFile() { return path.join(userData, 'device.json'); }

test.beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mob-identity-'));
  userData = path.join(dir, 'userData'); // deliberately not created yet
  require.cache[electronPath] = {
    id: electronPath, filename: electronPath, loaded: true,
    exports: { app: { getPath: () => userData } },
  };
});

test.afterEach(() => {
  delete require.cache[identityPath];
  delete require.cache[electronPath];
  fs.rmSync(dir, { recursive: true, force: true });
});

test('first run mints a UUID v4 and persists it, creating userData if needed', () => {
  const id = relaunch().getDeviceId();
  assert.match(id, UUID_V4);
  const stored = JSON.parse(fs.readFileSync(deviceFile(), 'utf8'));
  assert.equal(stored.id, id);
  assert.ok(!Number.isNaN(Date.parse(stored.created_at)));
  assert.deepEqual(fs.readdirSync(userData), ['device.json']); // no temp file left
});

test('the id is stable within a process', () => {
  const identity = relaunch();
  assert.equal(identity.getDeviceId(), identity.getDeviceId());
});

test('the id is stable across relaunches and the file is not rewritten', () => {
  const first = relaunch().getDeviceId();
  const before = fs.readFileSync(deviceFile(), 'utf8');
  assert.equal(relaunch().getDeviceId(), first);
  assert.equal(relaunch().getDeviceId(), first);
  assert.equal(fs.readFileSync(deviceFile(), 'utf8'), before);
});

test('an existing device.json is honoured', () => {
  fs.mkdirSync(userData, { recursive: true });
  const existing = '123e4567-e89b-42d3-a456-426614174000';
  fs.writeFileSync(deviceFile(), JSON.stringify({ id: existing, created_at: '2025-01-01T00:00:00.000Z' }));
  assert.equal(relaunch().getDeviceId(), existing);
});

test('different installs get different ids', () => {
  const a = relaunch().getDeviceId();
  userData = path.join(dir, 'otherUserData');
  const b = relaunch().getDeviceId();
  assert.notEqual(a, b);
});

for (const [name, content] of [
  ['truncated JSON', '{"id": "123e4567-e89b-42d3-a4'],
  ['an empty file', ''],
  ['a missing id', '{"created_at": "2025-01-01T00:00:00.000Z"}'],
  ['a non-string id', '{"id": 12345}'],
  ['an id of the wrong length', '{"id": "too-short"}'],
  ['JSON null', 'null'],
]) {
  test(`corrupt device.json (${name}) is backed up and replaced with a new stable id`, (t) => {
    const errors = [];
    t.mock.method(console, 'error', (...a) => { errors.push(a); });
    fs.mkdirSync(userData, { recursive: true });
    fs.writeFileSync(deviceFile(), content);

    const id = relaunch().getDeviceId();
    assert.match(id, UUID_V4);
    assert.equal(errors.length, 1);

    const backups = fs.readdirSync(userData).filter((f) => f.startsWith('device.json.corrupt-'));
    assert.equal(backups.length, 1);
    assert.equal(fs.readFileSync(path.join(userData, backups[0]), 'utf8'), content);

    // The replacement is itself persisted: next launch must not mint a third id.
    assert.equal(JSON.parse(fs.readFileSync(deviceFile(), 'utf8')).id, id);
    assert.equal(relaunch().getDeviceId(), id);
    assert.equal(errors.length, 1);
  });
}
