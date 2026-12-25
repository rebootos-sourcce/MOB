// The capture maths: where the camera sits, what gets cut, how big the file is, which formats are offered.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import * as B from '../src/core/shapes.js';
import * as C from '../src/core/capture.js';
const require = createRequire(import.meta.url);
const D = require('../../recorder/src/shared/shapes.js');
const Mat = require('../../recorder/src/shared/material.js');

const trace = shape => { const log = []; const ctx = new Proxy({}, { get: (_, k) => (...a) => log.push([k, ...a.map(n => typeof n === 'number' ? +n.toFixed(3) : n)]) }); shape.path(ctx, 10, 20, 300, 200); return log; };

test('every desktop shape is in the browser, drawn the same way', () => {
  assert.deepEqual(B.ORDER, D.ORDER);
  assert.deepEqual(B.SIZES, D.SIZES);
  for (const id of D.ORDER) {
    assert.deepEqual(trace(B.SHAPES[id]), trace(D.SHAPES[id]), id);
    assert.equal(B.SHAPES[id].css(300, 200), D.SHAPES[id].css(300, 200), id);
    assert.equal(B.SHAPES[id].aspect, D.SHAPES[id].aspect, id);
  }
  assert.equal(B.ringWidth(300, 200, true), Mat.ringWidth(300, 200, true));
  assert.equal(B.ringWidth(300, 200, false), 0);
});

test('output size caps the short side, never enlarges, stays even', () => {
  assert.deepEqual(C.outputSize(1920, 1080, '720'), { w: 1280, h: 720 });
  assert.deepEqual(C.outputSize(1080, 1920, '720'), { w: 720, h: 1280 });
  assert.deepEqual(C.outputSize(640, 480, '1080'), { w: 640, h: 480 });
  assert.deepEqual(C.outputSize(2561, 1441, 'native'), { w: 2562, h: 1442 });
});

test('bitrate follows the desktop presets', () => {
  assert.equal(C.videoBitrate(1920, 1080, 30, 'high'), Math.round(1920 * 1080 * 30 * 0.12));
  assert.equal(C.videoBitrate(1920, 1080, 30, 'balanced'), Math.round(1920 * 1080 * 30 * 0.08));
  assert.equal(C.videoBitrate(1280, 720, 60, 'small'), Math.round(1280 * 720 * 60 * 0.05));
  assert.equal(C.videoBitrate(1280, 720, 30, 'nonsense'), C.videoBitrate(1280, 720, 30, 'high'));
});

test('only formats the browser says it can record are offered', () => {
  const only = list => m => list.some(x => m.startsWith(x));
  assert.deepEqual(C.listFormats(only(['video/webm;codecs=vp9', 'video/webm;codecs=vp8'])).map(f => f.id), ['webm-vp9', 'webm-vp8']);
  assert.deepEqual(C.listFormats(only(['video/mp4;codecs=avc1', 'video/mp4;codecs=hvc1'])).map(f => f.id), ['mp4-h264', 'mp4-h265']);
  assert.deepEqual(C.listFormats(() => false), []);
  const f = C.listFormats(only(['video/mp4;codecs=avc1', 'video/webm;codecs=av01']));
  assert.equal(C.chooseFormat(f, 'webm-av1').ext, 'webm');
  assert.equal(C.chooseFormat(f, 'mp4-h265').id, 'mp4-h264', 'a saved choice this browser lacks falls back to the first');
  assert.equal(C.chooseFormat([], 'mp4-h264'), null);
});

test('the bubble keeps its shape, stays inside the picture and can be any size', () => {
  const r = C.bubbleRect({ x: 0.5, y: 0.5, s: 0.25 }, 16 / 9, 1920, 1080);
  assert.deepEqual([Math.round(r.w), Math.round(r.h), Math.round(r.x), Math.round(r.y)], [480, 270, 720, 405]);
  const out = C.bubbleRect({ x: 2, y: -1, s: 0.25 }, 1, 1920, 1080);
  assert.deepEqual([out.x + out.w, out.y], [1920, 0]);
  const tall = C.bubbleRect({ x: 0.5, y: 0.5, s: 0.95 }, 16 / 9, 720, 1280);
  assert.ok(tall.w <= 720 + 1e-6 && Math.abs(tall.w / tall.h - 16 / 9) < 1e-6, 'a wide shape on a portrait picture shrinks to fit');
  assert.equal(C.resizeBox({ x: 0.5, y: 0.5, s: 0.2 }, 10).s, C.MAX_S);
  assert.equal(C.resizeBox({ x: 0.5, y: 0.5, s: 0.2 }, 0).s, C.MIN_S);
});

test('corners and snapping', () => {
  const b = { x: 0.5, y: 0.5, s: 0.2 }, W = 1920, H = 1080, m = C.MARGIN * 1080;
  const br = C.bubbleRect(C.cornerBox('br', b, 1, W, H), 1, W, H);
  assert.equal(Math.round(br.x + br.w), Math.round(W - m));
  assert.equal(Math.round(br.y + br.h), Math.round(H - m));
  const tl = C.cornerBox('tl', b, 1, W, H);
  assert.deepEqual(C.snapBox({ x: tl.x + 0.01, y: tl.y - 0.01, s: 0.2 }, 1, W, H), tl);
  assert.deepEqual(C.snapBox(b, 1, W, H), b);
});

test('a dragged rectangle becomes a crop; a tap does not', () => {
  assert.deepEqual(C.normRect({ x: 0.75, y: 0.8 }, { x: 0.25, y: 0.3 }), { x: 0.25, y: 0.3, w: 0.5, h: 0.5 });
  assert.equal(C.normRect({ x: 0.5, y: 0.5 }, { x: 0.51, y: 0.9 }), null);
  assert.deepEqual(C.normRect({ x: -0.5, y: -0.5 }, { x: 0.5, y: 1.5 }), { x: 0, y: 0, w: 0.5, h: 1 });
  assert.deepEqual(C.cropSource({ x: 0.25, y: 0.5, w: 0.5, h: 0.5 }, 1920, 1080), { sx: 480, sy: 540, sw: 960, sh: 540 });
  assert.deepEqual(C.cropSource(null, 1920, 1080), { sx: 0, sy: 0, sw: 1920, sh: 1080 });
});

test('a portrait feed and a turned camera fill their box without stretching', () => {
  assert.deepEqual(C.rotatedSize(1280, 720, 90), { w: 720, h: 1280 });
  assert.deepEqual(C.rotatedSize(1280, 720, 180), { w: 1280, h: 720 });
  assert.deepEqual(C.coverSize(720, 1280, 400, 400, 0), { dw: 400, dh: 400 * 1280 / 720 });
  // turned a quarter: the source is drawn in a frame where the box is on its side
  const q = C.coverSize(1280, 720, 720, 1280, 90);
  assert.deepEqual([Math.round(q.dw), Math.round(q.dh)], [1280, 720]);
  assert.equal(C.nextRotation(270), 0);
});

test('the chosen device is found again by id or name, and a missing one is reported', () => {
  const list = [{ deviceId: 'a', label: 'Built in' }, { deviceId: 'b', label: 'Phone' }];
  assert.deepEqual(C.pickDevice(list, 'b', 'Phone'), { id: 'b', missing: false });
  assert.deepEqual(C.pickDevice(list, 'old', 'Phone'), { id: 'b', missing: false });
  assert.deepEqual(C.pickDevice(list, 'gone', 'Gone'), { id: '', missing: true });
  assert.deepEqual(C.pickDevice(list, '', ''), { id: '', missing: false });
});

test('settings are filled in, and the old quality choice carries over', () => {
  const a = { quality: 'standard' }; assert.equal(C.settings(a).res, '720'); assert.equal(a.quality, 'high');
  const b = { quality: 'max' }; C.settings(b); assert.deepEqual([b.cap.res, b.cap.fps, b.quality], ['native', 60, 'high']);
  const c = {}; C.settings(c); assert.deepEqual([c.cap.res, c.cap.fps, c.cap.countdown, c.cap.shape, c.quality], ['1080', 30, 3, 'circle', 'high']);
  c.cap.shape = 'hexagon'; c.quality = 'small'; C.settings(c); assert.deepEqual([c.cap.shape, c.quality], ['hexagon', 'small']);
});

test('the take clock leaves pauses out', () => {
  let t = 1000; const k = C.clock(() => t);
  t = 3000; k.pause(); t = 9000; assert.equal(k.ms(), 2000); k.resume(); t = 10000; assert.equal(k.ms(), 3000);
});

test('chapter markers join the chapters found in the talk', () => {
  const found = [{ start_ms: 0, title: 'Introduction', score: 1 }, { start_ms: 62000, title: 'Part 2', score: 1 }];
  const out = C.chaptersWithMarkers(found, [{ type: 'chapter', at: 60000 }, { type: 'retake', at: 70000 }, { type: 'chapter', at: 120000 }]);
  assert.deepEqual(out.map(x => [x.start_ms, x.title]), [[0, 'Introduction'], [60000, 'Part 2'], [120000, 'Part 3']]);
  assert.deepEqual(C.chaptersWithMarkers(found, []), found);
});

test('a retake marker cuts the line just said, never past the retake before it', () => {
  const lines = [{ start_ms: 0, end_ms: 4000 }, { start_ms: 4000, end_ms: 9000 }, { start_ms: 9500, end_ms: 12000 }];
  assert.deepEqual(C.retakeCuts([{ type: 'retake', at: 6000 }, { type: 'retake', at: 13000 }], lines), [{ start_ms: 4000, end_ms: 6000 }, { start_ms: 9500, end_ms: 13000 }]);
  assert.deepEqual(C.retakeCuts([{ type: 'chapter', at: 6000 }], lines), []);
  assert.deepEqual(C.retakeCuts([{ type: 'retake', at: 6000 }], []), []);
  assert.deepEqual(C.mergeRanges([{ start_ms: 5, end_ms: 10 }, { start_ms: 0, end_ms: 6 }]), [{ start_ms: 0, end_ms: 10 }]);
});

test('the floating window never doubles the camera in the recording', () => {
  assert.equal(C.floatShowsCamera('monitor', 'screencam'), false);
  assert.equal(C.floatShowsCamera('', 'screencam'), false, 'unknown is treated as a whole screen');
  assert.equal(C.floatShowsCamera('window', 'screencam'), true);
  assert.equal(C.floatShowsCamera('browser', 'screencam'), true);
  assert.equal(C.floatShowsCamera('', 'camera'), true);
  assert.equal(C.floatShowsCamera('window', 'screen'), false);
});
