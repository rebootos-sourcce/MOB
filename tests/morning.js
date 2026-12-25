#!/usr/bin/env node
/* ============================================================
   THE MORNING, 25 December.   node tests/morning.js

   THE PLAN    whole places off the person's own record, sized to the minutes,
               heaviest first, new ones rationed, repeats free
   THE MARK    First morning: once, dated, never for a run that did not finish

   No voice is asked for. ATUNED_ENGINE and ATUNED_FILE name another build.
   ============================================================ */
'use strict';
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;

function plan() {
  const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(ROOT, 'engine.js')));
  const { W, MARKS, blankProfile, ladderRead, pointsRead, pImport, pExport, pSave, bindStore } = E;
  const now = new Date(2026, 11, 25, 7).getTime(), DAY = 86400000, C = ['Llimit', 'Rlimit', 'Ltruth', 'Rtruth'];
  const ids = W.filter(x => x.cf).map(x => x.i), held = ids.slice(0, 20).map((i, j) => ({ i, w: 9 - j * .4 }));
  const mk = (open, tier) => { const p = blankProfile('M'); p.meter.unique = [].concat(...(open || []).map(i => C.map(c => i + ':' + c + ':0'))); if (tier) { while (p.meter.unique.length < 100) p.meter.unique.push(ids[60 + (p.meter.unique.length >> 5)] + ':Llimit:' + (p.meter.unique.length & 31)); p.plan = Object.assign({}, p.plan, tier); } return p; };
  const sec = () => 4.8, run = (p, min, o) => E.mornPlan(p, Object.assign({ held, now }, o), min * 60 - 40, sec);
  g('THE PLAN');
  const p0 = mk();
  const t = E.MORN_MIN.map(m => { const r = run(p0, m); return [m, r.places.length, r.dose, r.keys.length * r.dose]; });
  ok(J(t.map(x => x[1])) === '[1,2,5,6]', 'three, five, ten and twenty minutes hold 1, 2, 5 and 6 places: ' + J(t));
  ok(E.MORN_MIN.every(m => { const r = run(p0, m); return r.secs <= m * 60 - 40 && r.dose >= E.MORN_LEAST; }), 'every one inside its minutes, each line said five times or more');
  const whole = r => r.places.every((x, j) => J(r.keys.slice(j * 4, j * 4 + 4).map(k => k.split(':')[1])) === J(C) && r.keys.slice(j * 4, j * 4 + 4).every(k => +k.split(':')[0] === x.i));
  ok(E.MORN_MIN.every(m => whole(run(p0, m))), 'a place is its two releases and then its two truths, never a part of one');
  ok(run(p0, 10).places.every((x, j, a) => !j || a[j - 1].w >= x.w) && run(p0, 10).places[0].i === held[0].i, 'the heaviest is first');
  ok(E.mornPlan(p0, { held: [], now }, 260, sec) === null, 'a record that holds nothing has no morning');
  { const done = {}; done[held[0].i] = 1; ok(run(p0, 10, { done }).places.every(x => x.i !== held[0].i), 'a place released today is not offered again'); }
  { const r = run(mk(), 3, { ritual: [held[7].i] }); ok(r.places.length === 1 && r.places[0].i === held[7].i, 'the ritual\'s own place goes in first'); }

  g('NEW AND REPEAT');
  const month = { tier: 'one', status: 'active', granted: 400, base: 100, until: new Date(now + 30 * DAY).toISOString() };
  const opened = held.slice(4, 14).map(x => x.i), paid = mk(opened, month), a = E.meterBudget(paid, now);
  ok(a.left > 300 && E.mornShare(paid, now) === 3, 'a month of 400 opens three places a morning: ' + J([a.left, E.mornShare(paid, now)]));
  { const r = run(paid, 10); ok(r.fresh === 3 && r.again === 2, 'ten minutes is three new and two repeats: ' + J([r.fresh, r.again])); }
  { const spent = mk(opened, Object.assign({}, month, { granted: 1 })), r = run(spent, 10); ok(r.fresh === 0 && r.again === 5, 'with none left it is all repeats and still runs: ' + J([r.fresh, r.again])); }
  { const r = run(mk([], month), 10); ok(r.places.length === 5 && r.fresh === 5, 'with nothing to repeat yet the first morning is still a whole one'); }
  { const p = mk(opened.slice(0, 4), Object.assign({}, month, { granted: 1 })); p.meter.heavy = [opened[3] + ':Llimit:0']; ok(run(p, 3).places[0].i === opened[3], 'a repeat they marked heavy comes before one they did not'); }
  { let bad = 0; for (let s = 1; s <= 200; s++) { let x = s; const rnd = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648;
      const p = mk(ids.filter(() => rnd() < .15).slice(0, 20), Object.assign({}, month, { granted: Math.floor(rnd() * 40) })), left = E.meterBudget(p, now).left;
      E.MORN_MIN.forEach(m => { const r = run(p, m, { held: ids.filter(() => rnd() < .3).map(i => ({ i, w: rnd() * 10 })) }); if (r && (!whole(r) || r.fresh * 4 > left || r.keys.length > 25 || new Set(r.keys).size !== r.keys.length || r.keys.filter(k => p.meter.unique.indexOf(k) < 0).length !== r.fresh * 4)) bad++; }); }
    ok(bad === 0, 'over 800 made up mornings none opens more than is left, twice, or by halves: ' + bad); }

  g('THE MARK');
  const mem = {}; bindStore(k => mem[k] === undefined ? null : mem[k], (k, v) => { mem[k] = String(v); }, k => { delete mem[k]; });
  const m0 = MARKS.filter(m => m.k === 'morning')[0]; ok(!!m0 && m0.draft && m0.nm === 'First morning', 'First morning is on the one ladder, under a draft name');
  const has = p => ladderRead(p, Date.now()).earned.some(m => m.k === 'morning'), got = p => ((p.achieve && p.achieve.marks) || []).filter(x => x.k === 'mark:morning');
  let r = pImport(J(blankProfile('N'))); pSave(); ok(!has(r) && !got(r).length && E.mornDays(r) === 0, 'a blank record has none');
  const c0 = J([pointsRead(r, Date.now()).n, E.read(r).reading.CQ, E.read(r).reading.DQ]);
  ok(!!E.mornMark(r, Date.now()) && !E.mornMark(r, Date.now()) && E.mornDays(r) === 1 && E.mornDone(r, Date.now()), 'a finished morning is one a day, however many are run');
  pSave(); ok(has(r) && got(r).length === 1 && got(r)[0].at, 'and is won once, dated: ' + J(got(r)));
  ok(J([pointsRead(r, Date.now()).n, E.read(r).reading.CQ, E.read(r).reading.DQ]) === c0, 'it moves no point, no CQ and no DQ');
  E.mornMark(r, Date.now() - 9 * DAY); ok(E.mornDays(r) === 2 && !E.mornDone(r, Date.now() + 3 * DAY) && E.mornDays(r) === 2, 'mornings are a total, and days away take nothing off');
  const back = pImport(pExport()); ok(has(back) && E.mornDays(back) === 2, 'and cross an export and an import');
  r.meter.firsts = []; pSave(); ok(has(r), 'and it is never taken back');
}

(async () => {
  plan();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); process.exit(1); });
