'use strict';
// recording-files.js needs Electron's app.getPath('userData') and pulls in
// ./ffmpeg (which wants the ffmpeg-static binary). Both are stubbed through
// require.cache so the real stream-to-disk logic runs against a temp dir.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { once } = require('events');

const electronPath = require.resolve('electron');
const ffmpegPath = require.resolve('../src/main/ffmpeg');
const modPath = require.resolve('../src/main/recording-files');

const MB = 1 << 20;
let dir;
let ffmpegCalls;
let ffmpegImpl;
let rf;

function stub(p, exports) {
  require.cache[p] = { id: p, filename: p, loaded: true, exports };
}

test.beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mob-recfiles-'));
  ffmpegCalls = [];
  ffmpegImpl = async () => ({ ok: true });
  stub(electronPath, { app: { getPath: () => path.join(dir, 'userData') } });
  stub(ffmpegPath, {
    finalize: (...args) => { ffmpegCalls.push(args); return ffmpegImpl(...args); },
  });
  delete require.cache[modPath];
  rf = require('../src/main/recording-files');
});

test.afterEach(() => {
  delete require.cache[modPath];
  delete require.cache[ffmpegPath];
  delete require.cache[electronPath];
  fs.rmSync(dir, { recursive: true, force: true });
});

/** A buffer whose every byte identifies the chunk, so reordering shows up. */
function chunk(tag, size) { return Buffer.alloc(size, tag); }

/** Run-length summary of a file, e.g. [[1, 1500000], [2, 600000]]. */
function runs(buf) {
  const out = [];
  for (let i = 0; i < buf.length;) {
    let j = i;
    while (j < buf.length && buf[j] === buf[i]) j++;
    out.push([buf[i], j - i]);
    i = j;
  }
  return out;
}

async function drained(rec) {
  while (rec.backlogged) await once(rec.stream, 'drain');
}

test('stamp() formats a filesystem-safe local timestamp with zero padding', () => {
  assert.equal(rf.stamp(new Date(2026, 0, 5, 3, 4, 9)), '2026-01-05 03-04-09');
  assert.equal(rf.stamp(new Date(2026, 11, 25, 23, 59, 58)), '2026-12-25 23-59-58');
  assert.doesNotMatch(rf.stamp(), /[:/\\]/);
});

test('rawDir() creates and returns <userData>/recordings', () => {
  const d = rf.rawDir();
  assert.equal(d, path.join(dir, 'userData', 'recordings'));
  assert.ok(fs.statSync(d).isDirectory());
  assert.equal(rf.rawDir(), d); // idempotent
});

test('a new RawRecording opens a raw-<stamp>.mkv in the raw dir', async () => {
  const rec = new rf.RawRecording();
  assert.equal(path.dirname(rec.path), rf.rawDir());
  assert.equal(path.basename(rec.path), `raw-${rf.stamp(rec.startedAt)}.mkv`);
  assert.equal(rec.bytes, 0);
  assert.equal(rec.backlogged, false);
  assert.equal(rec.hadError, null);
  assert.equal(rec.suggestedName('mp4'), `Recording ${rf.stamp(rec.startedAt)}.mp4`);
  assert.equal(rec.suggestedName('webm'), `Recording ${rf.stamp(rec.startedAt)}.webm`);
  await rec.end();
});

test('chunks are appended to disk in arrival order', async () => {
  const rec = new rf.RawRecording();
  const parts = [];
  for (let i = 0; i < 50; i++) {
    const b = Buffer.from(`chunk-${String(i).padStart(3, '0')};`);
    parts.push(b);
    assert.equal(rec.append(b), true);
  }
  await rec.end();
  assert.equal(fs.readFileSync(rec.path, 'utf8'), Buffer.concat(parts).toString());
  assert.equal(rec.bytes, Buffer.concat(parts).length);
});

test('append() accepts ArrayBuffer and typed-array chunks (what IPC delivers)', async () => {
  const rec = new rf.RawRecording();
  rec.append(new Uint8Array([1, 2, 3]).buffer);
  rec.append(new Uint8Array([4, 5]));
  await rec.end();
  assert.deepEqual([...fs.readFileSync(rec.path)], [1, 2, 3, 4, 5]);
  assert.equal(rec.bytes, 5);
});

test('data is on disk before end() — a crash mid-take keeps what was recorded', async () => {
  const rec = new rf.RawRecording();
  rec.append(Buffer.from('survives a crash'));
  // Wait for the stream to flush this write, without ending it.
  await new Promise((resolve) => rec.stream.write('', resolve));
  assert.equal(fs.readFileSync(rec.path, 'utf8'), 'survives a crash');
  await rec.end();
});

test('append() reports back pressure and queues while the disk is behind', async () => {
  const rec = new rf.RawRecording();
  assert.equal(rec.append(chunk(1, 1.5 * MB)), false); // over the 1MB high-water mark
  assert.equal(rec.backlogged, true);
  assert.equal(rec.stalls, 1);
  assert.equal(rec.append(chunk(2, 10)), false);
  assert.equal(rec._pending.length, 1);
  assert.equal(rec.bytes, 1.5 * MB + 10);
  await drained(rec);
  assert.equal(rec.backlogged, false);
  assert.equal(rec._pending.length, 0);
  assert.equal(rec.append(chunk(3, 10)), true);
  await rec.end();
  assert.deepEqual(runs(fs.readFileSync(rec.path)), [[1, 1.5 * MB], [2, 10], [3, 10]]);
});

test('chunks queued during a stall are each written exactly once, in order', async () => {
  const rec = new rf.RawRecording();
  rec.append(chunk(1, 1.5 * MB)); // stalls
  // Replaying 2 then 3 crosses the high-water mark again partway through the
  // queue, so the replay itself has to stop and resume on the next drain.
  rec.append(chunk(2, 600000));
  rec.append(chunk(3, 600000));
  rec.append(chunk(4, 600000));
  rec.append(chunk(5, 600000));
  await drained(rec);
  await rec.end();
  const expected = [[1, 1.5 * MB], [2, 600000], [3, 600000], [4, 600000], [5, 600000]];
  assert.deepEqual(runs(fs.readFileSync(rec.path)), expected);
  assert.equal(fs.statSync(rec.path).size, rec.bytes);
});

test('end() while chunks are still queued writes them instead of dropping the tail', async () => {
  const rec = new rf.RawRecording();
  rec.append(chunk(1, 1.5 * MB)); // stalls
  rec.append(chunk(2, 1000));
  rec.append(chunk(3, 1000));
  await rec.end(); // user hits Stop while the disk is still behind
  assert.deepEqual(runs(fs.readFileSync(rec.path)), [[1, 1.5 * MB], [2, 1000], [3, 1000]]);
  assert.equal(fs.statSync(rec.path).size, rec.bytes);
});

test('end() is idempotent and append() after end() is ignored', async () => {
  const rec = new rf.RawRecording();
  rec.append(Buffer.from('abc'));
  const p = rec.end();
  assert.equal(rec.end(), p);
  await p;
  assert.equal(rec.append(Buffer.from('late')), true);
  assert.equal(rec.bytes, 3);
  assert.equal(fs.readFileSync(rec.path, 'utf8'), 'abc');
});

test('a stream error is captured rather than thrown, and end() still resolves', async () => {
  const rec = new rf.RawRecording();
  rec.append(Buffer.from('written before the failure'));
  await new Promise((resolve) => rec.stream.write('', resolve));
  const boom = Object.assign(new Error('ENOSPC: no space left on device'), { code: 'ENOSPC' });
  const closed = new Promise((resolve) => rec.stream.once('close', resolve));
  rec.stream.destroy(boom);
  await closed;
  assert.equal(rec.hadError, boom);
  assert.equal(rec.append(Buffer.from('dropped')), true); // ignored, no throw
  await rec.end(); // must not hang
  assert.equal(fs.readFileSync(rec.path, 'utf8'), 'written before the failure');
});

test('finalize() closes the raw file, hands it to ffmpeg, then removes it', async () => {
  const rec = new rf.RawRecording();
  rec.append(Buffer.from('raw bytes'));
  const out = path.join(dir, 'out', 'nested', 'take.mp4');
  const opts = { codec: 'h264' };
  const onProgress = () => {};
  const signal = new AbortController().signal;
  let rawAtHandoff = null;
  ffmpegImpl = async (rawPath) => {
    rawAtHandoff = fs.readFileSync(rawPath, 'utf8'); // fully flushed by now
    return { path: out, encoder: 'libx264' };
  };

  const res = await rec.finalize(out, opts, onProgress, signal);

  assert.deepEqual(res, { path: out, encoder: 'libx264' });
  assert.equal(rawAtHandoff, 'raw bytes');
  assert.deepEqual(ffmpegCalls, [[rec.path, out, opts, onProgress, signal]]);
  assert.ok(fs.statSync(path.dirname(out)).isDirectory());
  await new Promise((r) => setTimeout(r, 50)); // unlink is fire-and-forget
  assert.equal(fs.existsSync(rec.path), false);
});

test('finalize() keeps the raw file when ffmpeg fails, so the take is recoverable', async () => {
  const rec = new rf.RawRecording();
  rec.append(Buffer.from('precious'));
  ffmpegImpl = async () => { throw new Error('Encoder h264_nvenc failed'); };
  await assert.rejects(rec.finalize(path.join(dir, 'out.mp4'), {}), /Encoder h264_nvenc failed/);
  assert.equal(fs.readFileSync(rec.path, 'utf8'), 'precious');
});

test('sweepOldRaw() removes raw files older than 2 days and keeps recent ones', () => {
  const d = rf.rawDir();
  const old = path.join(d, 'raw-old.mkv');
  const borderline = path.join(d, 'raw-yesterday.mkv');
  const fresh = path.join(d, 'raw-fresh.mkv');
  for (const f of [old, borderline, fresh]) fs.writeFileSync(f, 'x');
  const daysAgo = (n) => new Date(Date.now() - n * 24 * 3600 * 1000);
  fs.utimesSync(old, daysAgo(3), daysAgo(3));
  fs.utimesSync(borderline, daysAgo(1), daysAgo(1));
  rf.sweepOldRaw();
  assert.deepEqual(fs.readdirSync(d).sort(), ['raw-fresh.mkv', 'raw-yesterday.mkv']);
});

test('sweepOldRaw() never throws, even when the raw dir cannot be created', () => {
  fs.writeFileSync(path.join(dir, 'userData'), 'a file where the directory should be');
  assert.doesNotThrow(() => rf.sweepOldRaw());
});
