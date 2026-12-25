// Proves the browser copy of the routines gives the same answers as the desktop originals.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import * as B from '../src/core/intel.js';
const require = createRequire(import.meta.url);
const D = n => require('../../recorder/src/main/intelligence/' + n + '.js');

const text = 'So um the first cup you brew at home tastes bitter and uh that is the grinder. The grinder is too fine. Coarser grind fixes the bitter cup. You know the water matters too but the grinder matters most. Try a coarser grind tomorrow and taste the cup again.';
const words = []; let t = 2.0;
for (const w of text.split(/\s+/)) { const d = 0.18 + (w.length % 5) * 0.05; words.push({ word: w, start: +t.toFixed(2), end: +(t + d).toFixed(2) }); t += d + (/[.]$/.test(w) ? 1.2 : 0.06); }
const totalMs = Math.round(t * 1000) + 3000;

test('captions match the desktop routine', () => assert.deepEqual(B.formCaptions(words), D('captions').formCaptions(words)));
test('filler detection matches', () => { const a = B.detectFillers(words); assert.deepEqual(a, D('filler').detectFillers(words)); assert.ok(a.length >= 2); });
test('silence detection matches', () => { const a = B.detectSilences(words, totalMs); assert.deepEqual(a, D('silence').detectSilences(words, totalMs)); assert.ok(a.length >= 1); });
test('hashtags match', () => assert.deepEqual(B.extractHashtags(text), D('hashtags').extractHashtags(text)));
test('energy scores match', () => {
  assert.deepEqual(B.scoreSegmentEnergy(text, 0, totalMs), D('energy').scoreSegmentEnergy(text, 0, totalMs));
  assert.deepEqual(B.detectChapters(words, totalMs), D('energy').detectChapters(words, totalMs));
  assert.equal(B.scoreWindow(words, 0, 10000), D('energy').scoreWindow(words, 0, 10000));
});
test('platform variants match', () => {
  const pkg = { title: 'Why your first cup tastes bitter', description: 'One change fixes it.', hashtags_json: JSON.stringify(B.extractHashtags(text)), chapters_json: JSON.stringify(B.detectChapters(words, totalMs)) };
  assert.deepEqual(B.generateVariants(pkg), D('variants').generateVariants(pkg));
});
