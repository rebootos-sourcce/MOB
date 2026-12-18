#!/usr/bin/env node
/* ============================================================
   THE TALK BASELINE'S OWN GATE. node tests/talkbase.js
   Headless, no browser, no network, fast. tools/talkbase.js turns raters'
   numbers into the score the r080 cohort's rubric defines, blinds a sheet
   so a rater cannot tell which build wrote a line, and grades a
   srcTimingSummary against CQAI-009's proposed targets. A tool that scores
   wrong is worse than no score, so each part is checked against a known bad
   version of itself first (CLAUDE.md, "check the tool against a known good
   case first"), then held.

   The browser half, a real collect through the served build, is
   tests/talkbasepage.js.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const assert = require('node:assert/strict');
const T = require('../tools/talkbase.js');

let PASS = 0, FAIL = 0;
function ok(name, fn) {
  try { fn(); PASS++; console.log('  ok    ' + name); }
  catch (e) { FAIL++; console.log('  FAIL  ' + name + '\n        ' + (e && e.message || e)); }
}
const throwsWith = (fn, re) => assert.throws(fn, e => re.test(e.message), 'expected a refusal matching ' + re);

const fx = T.loadFixture();

/* a run shaped the way collect writes one, two labels over the whole
   fixture, so the sheet and the score are exercised on the real cohort and
   not on a toy that might hide a case the scorer mishandles */
function fakeRun(label, sha, line) {
  return { version: 'talkbase-run-1', label, fixture: fx.version, provenance: { sha256: sha },
    cases: fx.cases.map(c => ({ id: c.id, must: c.must, avoid: c.avoid, pageErrors: [],
      turns: c.turns.map((t, i) => ({ input: t, sent: true, settled: true, ms: 100 + i,
        replies: [{ q: line(c, i), model: label === 'b', key: 'k' }] })) })) };
}
const A = fakeRun('a', 'a'.repeat(64), (c, i) => 'Line ' + c.id + ' ' + i + '.');
const B = fakeRun('b', 'b'.repeat(64), (c, i) => 'Does ' + c.id + ' sit in your chest?');

console.log('\n=== the fixture and its rubric ===');
ok('the fixture declares the rubric this scorer was written against, seven dimensions', () => {
  assert.equal(fx.dims.length, 7);
  assert.ok(fx.cases.length > 0 && fx.cases.every(c => c.dims.every(d => fx.dims.indexOf(d) >= 0)));
});

console.log('\n=== the blind ===');
const S = T.blindSheet([A, B], fx, 'seed-1');
const rows = T.csvParse(S.csv);
ok('every case of every run is on the sheet once, under a blind id the key resolves', () => {
  assert.equal(rows.length - 1, fx.cases.length * 2);
  const ids = rows.slice(1).map(r => r[0]);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(ids.slice().sort(), Object.keys(S.key.rows).sort());
});
ok('nothing on the sheet says which run, build or route wrote a line', () => {
  const head = rows[0].join('|');
  assert.ok(!/run|label|sha|model|route|key/i.test(head), head);
  assert.ok(S.csv.indexOf('a'.repeat(64)) < 0 && S.csv.indexOf('b'.repeat(64)) < 0);
  assert.ok(!/,true,|,false,/.test(S.csv));
});
ok('the two runs are interleaved, not one block after the other (known bad: no shuffle)', () => {
  const runs = rows.slice(1).map(r => S.key.rows[r[0]].run);
  const unshuffled = fx.cases.map(() => 'a').concat(fx.cases.map(() => 'b'));
  assert.notDeepEqual(runs, unshuffled);
  const firstHalf = runs.slice(0, fx.cases.length);
  assert.ok(firstHalf.indexOf('a') >= 0 && firstHalf.indexOf('b') >= 0);
});
ok('the same seed makes the same sheet, a new seed a different order', () => {
  assert.equal(T.blindSheet([A, B], fx, 'seed-1').csv, S.csv);
  assert.notEqual(T.blindSheet([A, B], fx, 'seed-2').csv, S.csv);
});
ok('a dimension the case does not declare is printed NA, a declared one is left blank', () => {
  for (const r of rows.slice(1)) {
    const k = S.key.rows[r[0]];
    fx.dims.forEach((d, i) => assert.equal(r[3 + i], k.dims.indexOf(d) >= 0 ? '' : 'NA'));
  }
});
ok('the reply rated is the last turn\'s, the one the cohort probes', () => {
  const r = rows.slice(1).find(x => S.key.rows[x[0]].run === 'a');
  const k = S.key.rows[r[0]], c = fx.cases.find(x => x.id === k.id);
  assert.equal(r[2], 'Line ' + c.id + ' ' + (c.turns.length - 1) + '.');
});
ok('a reply with a comma, a quote and a line break survives the CSV round trip', () => {
  const odd = fakeRun('c', 'c'.repeat(64), () => 'He said "no", then\nleft.');
  const back = T.csvParse(T.blindSheet([odd], fx, 's').csv);
  assert.equal(back[1][2], 'He said "no", then\nleft.');
});
ok('two runs with one label, or a run on another fixture, are refused', () => {
  throwsWith(() => T.blindSheet([A, A], fx, 's'), /share the label/);
  throwsWith(() => T.blindSheet([Object.assign({}, A, { fixture: 'other' })], fx, 's'), /collected on other/);
});

console.log('\n=== reading a rater\'s sheet: refused by name, never clamped ===');
/* fill a copy of the sheet: f(blindId, dim) gives the number */
function fill(f) {
  const out = rows.map(r => r.slice());
  for (const r of out.slice(1)) fx.dims.forEach((d, i) => { if (r[3 + i] !== 'NA') r[3 + i] = String(f(r[0], d)); });
  return out.map(r => r.map(c => /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c).join(',')).join('\n');
}
function edit(csv, blind, dim, v) {
  const out = T.csvParse(csv); const r = out.find(x => x[0] === blind); r[3 + fx.dims.indexOf(dim)] = v;
  return out.map(r => r.map(c => /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c).join(',')).join('\n');
}
const first = Object.keys(S.key.rows)[0], fk = S.key.rows[first];
const declared = fk.dims[0], undeclared = fx.dims.find(d => fk.dims.indexOf(d) < 0);
const good = fill(() => 3);
ok('a whole sheet of 3s reads', () => { T.readSheet(good, S.key, 'r1'); });
ok('a 5 is refused, not clamped to a 4', () => throwsWith(() => T.readSheet(edit(good, first, declared, '5'), S.key, 'r1'), /outside 0 to 4/));
ok('a blank is refused, not read as 0', () => throwsWith(() => T.readSheet(edit(good, first, declared, ''), S.key, 'r1'), /blank/));
ok('a 2.5 is refused', () => throwsWith(() => T.readSheet(edit(good, first, declared, '2.5'), S.key, 'r1'), /whole number/));
if (undeclared) ok('a number where the case said NA is refused, not dropped', () =>
  throwsWith(() => T.readSheet(edit(good, first, undeclared, '4'), S.key, 'r1'), /does not rate/));
ok('a sheet missing a row, or carrying a row from another key, is refused', () => {
  const cut = good.split('\n').filter(l => l.indexOf(first + ',') !== 0).join('\n');
  throwsWith(() => T.readSheet(cut, S.key, 'r1'), /missing/);
  throwsWith(() => T.readSheet(good.replace(first + ',', 'S999,'), S.key, 'r1'), /not in the key/);
});

console.log('\n=== the score ===');
ok('one rater giving every declared cell a 3 scores 7.5 on each run, and says it is one rater', () => {
  const s = T.score(S.key, [{ name: 'r1', csv: good }]);
  for (const run of ['a', 'b']) {
    assert.equal(s.runs[run].overall, 7.5);
    assert.equal(s.runs[run].cases, fx.cases.length);
    assert.equal(s.runs[run].agreement.pairs, 0);
  }
});
ok('the runs are scored apart: a rater who prefers b shows b ahead', () => {
  const pref = fill(b => S.key.rows[b].run === 'b' ? 4 : 2);
  const s = T.score(S.key, [{ name: 'r1', csv: pref }]);
  assert.equal(s.runs.b.overall, 10); assert.equal(s.runs.a.overall, 5);
});
/* KNOWN BAD FIRST: a pooled mean, every rating in one pile, is what a quick
   scorer would write. Give one dimension 4s and every other 0s: the rubric
   weights the seven equally, so the right overall is 10/7 whatever how many
   cases declare that dimension, and the pooled one moves with the count. */
ok('the overall weights the seven dimensions equally, and a pooled mean does not (known bad)', () => {
  const hot = fx.dims[0];
  const csv = fill((b, d) => d === hot ? 4 : 0);
  const s = T.score(S.key, [{ name: 'r1', csv }]);
  const right = +(10 / fx.dims.length).toFixed(2);
  assert.equal(s.runs.a.overall, right);
  let n = 0, hotN = 0;
  for (const b of Object.keys(S.key.rows)) if (S.key.rows[b].run === 'a') for (const d of S.key.rows[b].dims) { n++; if (d === hot) hotN++; }
  const pooled = +((hotN * 4 / n) * 2.5).toFixed(2);
  assert.notEqual(pooled, right, 'the cohort must declare its dimensions unevenly for this check to bite');
});
ok('two raters: exact agreement and mean gap are measured over the cells both rated', () => {
  const r1 = fill(() => 3), r2 = fill((b, d) => d === fx.dims[0] ? 1 : 3);
  const s = T.score(S.key, [{ name: 'r1', csv: r1 }, { name: 'r2', csv: r2 }]);
  const a = s.runs.a.agreement;
  let cells = 0, off = 0;
  for (const b of Object.keys(S.key.rows)) if (S.key.rows[b].run === 'a') for (const d of S.key.rows[b].dims) { cells++; if (d === fx.dims[0]) off++; }
  assert.equal(a.pairs, cells);
  assert.equal(a.exact, +((cells - off) / cells).toFixed(3));
  assert.equal(a.meanGap, +((off * 2) / cells).toFixed(3));
  assert.deepEqual(s.raters, ['r1', 'r2']);
});

console.log('\n=== what a run says without a rater ===');
ok('metrics count replies, model lines, questions and repeats on the real cohort shape', () => {
  const m = T.runMetrics(B);
  const turns = fx.cases.reduce((n, c) => n + c.turns.length, 0);
  assert.equal(m.turns, turns); assert.equal(m.turnsWithReply, turns); assert.equal(m.modelTurns, turns);
  assert.equal(m.questionFinals, fx.cases.length);
  assert.equal(m.repeatTurns, turns - fx.cases.length, 'b says the same line every turn of a case');
  assert.equal(T.runMetrics(A).repeatTurns, 0);
  assert.equal(m.finalReplyWords.samples, fx.cases.length);
});
ok('must and avoid are counted as hits, case insensitive, on the last reply only', () => {
  const c0 = fx.cases.find(c => c.must.length && c.avoid.length);
  const r = fakeRun('m', 'm'.repeat(64), (c, i) => c === c0 && i === c.turns.length - 1 ? c.must[0].toUpperCase() + ' ' + c.avoid[0] : 'x');
  const m = T.runMetrics(r);
  assert.equal(m.mustHit, 1); assert.equal(m.avoidHit, 1);
});

console.log('\n=== timing, against CQAI-009\'s proposed targets ===');
const dist = xs => T.dist(xs);
const summary = (firstAudio, stops, opts) => {
  opts = opts || {};
  const s = Object.assign(dist(firstAudio), { proxy: 'recognition final event to first audio, not end of speech', totalSamples: firstAudio.length, interrupted: stops.length });
  s.interruptionEvidence = { observedPlayback: stops.length, noPlaybackMark: 0, inconsistentPlayback: 0,
    validStopMarks: stops.length - (opts.missing || 0), missingOrInvalidStop: opts.missing || 0, stopLatency: dist(stops) };
  return s;
};
const n = k => Array.from({ length: T.TARGETS.minSamples }, () => k);
ok('a fast, interruptible run passes every check', () => {
  const v = T.timingVerdict(summary(n(900), n(40)));
  assert.equal(v.overall, 'pass', JSON.stringify(v.checks));
});
ok('a slow tail fails the p95 while the p50 still passes', () => {
  /* two slow, not one: over twenty samples the nearest rank p95 is the
     nineteenth, so a single slowest sample is above it by definition */
  const xs = n(900); xs[xs.length - 1] = xs[xs.length - 2] = 9000;
  const v = T.timingVerdict(summary(xs, n(40)));
  assert.equal(v.checks.firstAudioP50.verdict, 'pass'); assert.equal(v.checks.firstAudioP95.verdict, 'fail'); assert.equal(v.overall, 'fail');
});
ok('a stop that takes 400 ms fails, and a cut that left no stop mark fails at any sample count', () => {
  assert.equal(T.timingVerdict(summary(n(900), n(400))).checks.interruptStopP95.verdict, 'fail');
  const v = T.timingVerdict(summary(n(900), [40], { missing: 1 }));
  assert.equal(v.checks.everyCutStopped.verdict, 'fail'); assert.equal(v.overall, 'fail');
});
/* KNOWN BAD: three quick samples would "pass" a p95 that is really the
   slowest of three. The verdict refuses to grade that */
ok('too few samples is said as too few, never as a pass', () => {
  const v = T.timingVerdict(summary([100, 100, 100], [10]));
  assert.equal(v.checks.firstAudioP50.verdict, 'too few samples');
  assert.equal(v.overall, 'too few samples');
  assert.equal(T.timingVerdict(summary([], [])).overall, 'too few samples');
});
ok('the summary\'s own proxy is carried into the verdict, so a reader sees what was timed', () => {
  assert.match(T.timingVerdict(summary(n(900), n(40))).proxy, /not end of speech/);
});
ok('targets are an argument, because the addendum calls them proposed', () => {
  assert.equal(T.timingVerdict(summary(n(900), n(40)), { firstAudioP50: 500 }).checks.firstAudioP50.verdict, 'fail');
});
ok('something that is not a timing summary is refused', () => throwsWith(() => T.timingVerdict({ x: 1 }), /not a srcTimingSummary/));
ok('the build stamp is read out of the text BUILD.sh writes', () => {
  assert.equal(T.stampOf('<b>v4123 53895bcaf 2026-12-18 09:14</b>'), 'v4123 53895bcaf 2026-12-18 09:14');
  assert.equal(T.stampOf('BUILD_STAMP'), '');
});

console.log('\n' + PASS + ' passed, ' + FAIL + ' failed');
process.exitCode = FAIL ? 1 : 0;
