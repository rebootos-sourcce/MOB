import test from 'node:test';
import assert from 'node:assert/strict';
import { pack, unpack } from '../src/portable.js';
import * as G from '../src/core/graph.js';
import * as M from '../src/media.js';

test('a library survives export and import whole: state, history, rules and every file byte', async () => {
  const S = G.newState(); const c = G.newCamp(); c.name = 'Coffee'; S.camps.push(c);
  const p = G.newPiece(c.id, 'Opening', 'd'); S.pieces[p.id] = p; c.pieces.push(p.id);
  for (const l of G.PIECE_LANES) { G.complete(S, p, l.id); if (l.id === 'schedule') break; }
  G.kickBack(S, p.id, 'edit', 'tighter', 'owner');
  G.logChange(S, p.id, 'package', 'titleA', 'a', 'b');
  const rec = new Blob([new Uint8Array(70000).map((_, i) => i % 251)], { type: 'video/webm' });
  const cut = new Blob([new Uint8Array(1234).fill(7)], { type: 'video/webm' });
  const lib = pack(S, [{ key: p.id + ':rec', blob: rec }, { key: p.id + ':out:Main video', blob: cut }]);
  const back = await unpack(lib);
  assert.deepEqual(back.state, JSON.parse(JSON.stringify(S)));
  assert.equal(back.files.length, 2);
  assert.deepEqual(new Uint8Array(await back.files[0].blob.arrayBuffer()), new Uint8Array(await rec.arrayBuffer()));
  assert.equal(back.files[1].blob.size, 1234);
  assert.equal(back.files[1].blob.type, 'video/webm');
  assert.equal(back.state.pieces[p.id].history.at(-1).type, 'kicked');
  assert.deepEqual(back.state.rules.edit, ['tighter']);
});
test('a wrong or cut-short file is refused with a plain reason', async () => {
  await assert.rejects(unpack(new Blob(['hello'])), /not a MOB Recorder library/);
  const lib = pack(G.newState(), [{ key: 'k', blob: new Blob([new Uint8Array(500)]) }]);
  await assert.rejects(unpack(lib.slice(0, lib.size - 100)), /cut short/);
});
test('kept stretches are everything outside the cuts', () => {
  const cuts = [{ start_ms: 1000, end_ms: 2000 }, { start_ms: 5000, end_ms: 5500 }];
  assert.deepEqual(M.keepRanges(cuts, 8000), [{ from: 0, to: 1000 }, { from: 2000, to: 5000 }, { from: 5500, to: 8000 }]);
  assert.deepEqual(M.keepRanges(cuts, 8000, 1500, 6000), [{ from: 2000, to: 5000 }, { from: 5500, to: 6000 }]);
  assert.deepEqual(M.keepRanges([], 3000), [{ from: 0, to: 3000 }]);
});
test('a short is framed 9 by 16 from a wide picture, and a full frame is never enlarged', () => {
  const v = M.frameFor(1920, 1080, 'vertical', 50);
  assert.deepEqual([v.w, v.h], [608, 1080]);
  assert.equal(Math.round(v.sx), Math.round((1920 - 607.5) / 2));
  assert.equal(M.frameFor(1920, 1080, 'vertical', 0).sx, 0);
  const f = M.frameFor(1280, 720, 'full');
  assert.deepEqual([f.w, f.h, f.sx], [1280, 720, 0]);
  assert.deepEqual([M.frameFor(3840, 2160, 'full').w, M.frameFor(3840, 2160, 'full').h], [1920, 1080]);
});
test('recording bitrate follows the real picture size', () => {
  assert.equal(M.bitrateFor(1920, 1080, 30, 'camera'), 9953280);
  assert.equal(M.bitrateFor(1280, 720, 30, 'camera'), 4423680);
  assert.equal(M.bitrateFor(3840, 2160, 60, 'camera'), 40000000);
  assert.equal(M.bitrateFor(2560, 1440, 30, 'screen'), 13271040);
});
