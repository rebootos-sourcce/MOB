#!/usr/bin/env node
/* ============================================================
   THE MORNING, 25 December.   node tests/morning.js   (--plan for the headless half)

   THE PLAN    whole places off the person's own record, sized to the minutes,
               heaviest first, new ones rationed, repeats free
   THE MARK    First morning: once, dated, never for a run that did not finish

   THE RUN     one press on the Ritual page, heard or read, paused, stopped,
               and kept only when it finished and the save landed

   No real voice is ever asked for: the page's own speak function is stood in. ATUNED_ENGINE and ATUNED_FILE name another build.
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
  ok(E.streakRead(r, Date.now()).run === 2 && /morning finished/.test(E.STREAK_MEANS), 'each is a kept day on the one streak, with no ritual set');
  const ask = t => (E.hubIntent(t, {}) || {}).intent; ok(['start my morning', 'do my morning', 'begin my morning release please'].every(t => ask(t) === 'mornrun') && ask('read my morning') === 'morning' && ['my morning was hard', 'start my ritual', 'i hate my morning'].every(t => ask(t) !== 'mornrun'), 'CQ knows it asked for, and only then');
  const back = pImport(pExport()); ok(has(back) && E.mornDays(back) === 2, 'and cross an export and an import');
  r.meter.firsts = []; pSave(); ok(has(r), 'and it is never taken back');
}

/* ---------------- the run, on the real page ---------------- */
async function screen() {
  const { chromium } = require('playwright'), { guardBrowser } = require('./net.js');
  const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html')) + '?dev=1&turn=1';
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const open = async (w, h, o) => {
    const cx = await browser.newContext(Object.assign({ viewport: { width: w, height: h } }, o)), p = await cx.newPage(); p.errs = []; p.cx = cx;
    p.on('pageerror', e => p.errs.push(e.message));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.evaluate(() => {
      if (OB.open) obClose(); ftBefore = () => false;
      window.SAID = []; window.MIC = 0; window.LOSE = null; relLvCan = () => true; relLvStart = () => { if (RUN.lv) MIC++; };
      /* the voice stands in: every line is heard for the time it was priced at, at once */
      speakStudio = (t, pace, style, onend, onfail) => { SAID.push(t); const lose = LOSE; setTimeout(() => lose === null ? onend(5000, 5000) : onfail(lose), 1); return true; };
      studioWarm = () => {}; window.HEARD = []; const was = sfx; sfx = function () { const k = was.apply(this, arguments); if (k) HEARD.push(k); return k; }; REL_GAP_S0 = REL_GAP_S; });
    return p; };
  const own = p => p.evaluate(() => { pNew('Mo'); CURP.soul.arcs = [0, 1]; ['My boss shouted at me and I was furious.', 'My mother ignored me and I was ashamed and afraid.', 'My friend lied to me and I felt betrayed and alone.'].forEach(t => { ST_TEXT = t; ST_PARSED = parseStory(t); stCommit(); }); if (typeof fsClose === 'function') { fsClose(); FS.got = []; } render(); setTab(TAB.RITUAL); return compute().carrying.length; });
  const door = async p => { await p.evaluate(() => { setTab(TAB.RITUAL); if (typeof ritRender === 'function') ritRender(); }); await p.waitForTimeout(250); await p.click('#ritmorn', { timeout: 4000 }).catch(e => console.log(String(e).slice(0, 160))); await p.waitForTimeout(250); };
  const at = p => p.evaluate(() => ({ open: RUN.open, ph: RUN.phase, morn: !!RUN.morn, min: RUN.morn && RUN.morn.min, sec: RUN.open ? Math.round(relNomSec(null)) : 0, places: RUN.queue.length, dose: RUN.dose, plan: RUN.plan.length, paused: RUN.paused, idx: RUN.idx, said: SAID.length, st: (document.getElementById('status') || {}).textContent || '' }));
  const rec = p => p.evaluate(() => { const r = JSON.parse(localStorage.getItem('source.profiles')).find(x => x.id === CURP.id) || {}; return { days: ((r.meter || {}).firsts || []).filter(f => /^morning:/.test(f.k)).length, mark: ((r.achieve || {}).marks || []).filter(x => x.k === 'mark:morning').length, lines: ((r.meter || {}).unique || []).length, rel: (r.meter || {}).relLines || 0 }; });
  const fast = p => p.evaluate(() => { REL_GAP_S = 0.001; });
  const slow = p => p.evaluate(() => { REL_GAP_S = REL_GAP_S0; });
  const begin = async p => { await p.click('#relbegin', { timeout: 4000 }).catch(e => console.log(String(e).slice(0, 160))); };
  const ended = p => p.waitForFunction(() => RUN.phase === 'done', null, { timeout: 60000 }).catch(() => {});

  g('THE DOOR');
  let p = await open(1600, 1000);
  await p.evaluate(() => { pNew('Empty'); }); await door(p); let a = await at(p);
  ok(!a.open && /^Morning reads from a story you keep\. Tell me one/.test(a.st) && await p.evaluate(() => S.tab === TAB.STORY), 'a record that holds nothing goes to the Story and says so: ' + J(a.st));
  const n = await own(p); await door(p); a = await at(p);
  ok(n > 1 && a.open && a.morn && a.ph === 'welcome' && a.min === 5, 'one press on the Ritual page opens the morning, on five minutes: ' + J(a));
  ok(await p.evaluate(() => { const t = document.getElementById('rel').innerText; return /Morning/.test(t) && /\d new|\d repeat/.test(t) && !!document.querySelector('#rel .morn [data-tip*="patterns from your allowance"]'); }), 'it names what will be released and how much of it is new, with its meaning on the word');
  const len = []; for (const m of [3, 5, 10, 20]) { await p.click('[data-mornmin="' + m + '"]'); a = await at(p); len.push([m, a.sec, a.places, a.dose]); }
  ok(len.every(x => x[1] <= x[0] * 60 && x[1] > x[0] * 60 * .75), 'and each length fits its minutes: ' + J(len));
  if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/morn-1600.png' });
  await p.evaluate(() => relClose()); await door(p); a = await at(p); ok(a.min === 20, 'the length last used is the one it opens on');
  await p.evaluate(() => relClose()); ok(await p.evaluate(() => !RUN.morn && RUN.dose === 100), 'closed, the ordinary release has its own size back');
  ok(await p.evaluate(() => { relOpen([compute().carrying[0].i]); const n = MIC, s = relSpaced(); relClose(); MIC = 0; return n > 0 && s; }), 'and its own microphone and spacing');

  const card = () => p.evaluate(() => { const c = typeof mornToday === 'function' ? mornToday() : 'none'; return c && c !== 'none' ? { k: c.k, nm: c.nm, about: c.about, why: c.why, links: c.links.map(l => l.k), go: typeof c.go } : c; });
  a = await card(); ok(a && a.k === 'morning' && a.about && /^You still hold/.test(a.why) && a.links.indexOf('release') === 0 && a.links.indexOf('achievement') > 0 && a.go === 'function', 'the reveal card can ask whether there is one today: ' + J(a));
  a = await p.evaluate(() => { const h = hubIntent('start my morning', {}); const l = h && cqCard('morning').read[h.intent](h.arg, h); const o = RUN.open && !!RUN.morn; relClose(); return [l, o]; }); ok(/ready/.test(a[0]) && a[1], 'and CQ opens it when asked: ' + J(a));

  g('LISTENING, TO THE END');
  const sw = () => p.evaluate(() => J0(CURP.ui)); await p.evaluate(() => { J0 = x => JSON.stringify(x || null); }); const sw0 = await sw(), cq0 = await p.evaluate(() => pointsRead(CURP, Date.now()).n);
  await door(p); await p.click('[data-mornmin="5"]'); const heard = () => p.evaluate(() => HEARD.filter(k => k === 'mark').length); await p.evaluate(() => { sfxSwitch(true); sfxMarksTake(); HEARD.length = 0; }); ok(await heard() === 0 && (await rec(p)).mark === 0, 'opening it earns nothing and sounds nothing'); const plan = await at(p); await fast(p); await begin(p); await ended(p); await p.waitForTimeout(200);
  const said = await p.evaluate(() => ({ s: SAID.slice(), mic: MIC, end: RUN.plan.map(k => k.split(':')[1]), log: RUN.log.length }));
  ok(said.s.length >= plan.plan * plan.dose && said.s.filter(t => /know that I am/.test(t)).length > 0, 'every line is given to the one voice: ' + said.s.length + ' for ' + plan.plan * plan.dose);
  ok(said.end.every((c, i) => c === ['Llimit', 'Rlimit', 'Ltruth', 'Rtruth'][i % 4]), 'each place is let go of on both sides and ends on its new truth');
  ok(said.mic === 0, 'no microphone is opened'); if (process.env.SHOTS) { await p.waitForTimeout(1500); await p.evaluate(() => { const e = document.querySelector('.rel-mark'); if (e) e.scrollIntoView({ block: 'center' }); }); await p.screenshot({ path: process.env.SHOTS + '/morn-mark-1600.png' }); } ok(await sw() === sw0, 'and none of the person\'s own sound switches moved');
  let r = await rec(p); ok(r.days === 1 && r.mark === 1 && r.lines === plan.plan, 'the finished morning is on the saved record, once, with First morning: ' + J(r));
  /* a finished run sounds home first and the award only once home has rung (sfxRunEnd, ui/sound.js) */
  await p.waitForFunction(() => HEARD.indexOf('mark') >= 0, null, { timeout: 10000 }).catch(() => {});
  ok(await heard() === 1 && await p.evaluate(() => HEARD.join()) === 'home,mark', 'the award is sounded once, after the save: ' + J(await p.evaluate(() => HEARD.slice())));
  ok(await p.evaluate(() => /First morning/.test(document.getElementById('rel').innerText) && !relResting()), 'the results name it, and no rest is imposed');
  if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/morn-end-1600.png' });
  await p.click('#mornrest').catch(() => {}); await p.waitForTimeout(150); ok(await p.evaluate(() => relResting() && !!document.getElementById('relset')), 'five minutes of rest is one press');
  await slow(p); await p.evaluate(() => relClose()); ok(await p.evaluate(() => pointsRead(CURP, Date.now()).n) >= cq0, 'no point is taken');
  ok(await card() === null, 'with today\'s finished there is none to reveal');
  await door(p); a = await at(p); const again = a.open; if (again) { await fast(p); await begin(p); await ended(p); await p.waitForTimeout(150); }
  r = await rec(p); ok(r.days === 1 && r.mark === 1 && await p.evaluate(() => mornDays(CURP) === 1), 'a second one the same day is not a second morning: ' + J([again, a.st, r])); await slow(p); await p.evaluate(() => { if (RUN.open) relClose(); }); await p.cx.close();

  g('A QUICK RELEASE KEEPS THE RITUAL TOO');
  p = await open(1600, 1000); await own(p);
  a = await p.evaluate(() => { const i = compute().carrying[0].i, k = PRACTICE[0].k; ritWrite(pl => pl.concat([{ id: 'rq', from: new Date().toISOString(), steps: [k], days: 7, band: BY[i].b, rel: i }]));
    const go = phase => { relPick([i], { quickLimit: CQ_SIZES[0] }); const id = RUN.id, plan = RUN.plan.slice(); RUN.qrAuth = { runId: id }; const w = relReviewedSettlement; relReviewedSettlement = () => ({ keys: plan }); let r; try { r = qrSettleRun(id, plan, 1, { phase, acknowledged: plan.length }, CURP); } finally { relReviewedSettlement = w; } RUN.qrAuth = null; relClose(); return [r.ok, r.status || r.code]; };
    const on = () => { const e = ritEntryFor(ritPlans().filter(x => x.id === 'rq')[0], ritToday0()); return !!(e && ritIsDone(e.x)); };
    const cut = go('halted'), c = on(), full = go('complete'); return { cut, c, full, d: on() }; });
  ok(a.full[0] && a.d && !a.c, 'a Quick Release run to its end marks the ritual that carries its place, and one cut short does not: ' + J(a)); await p.cx.close();

  g('PAUSE, STOP AND A VOICE THAT FAILS');
  p = await open(390, 844, { reducedMotion: 'reduce', hasTouch: true }); await own(p); await door(p);
  const small = await p.evaluate(() => [...document.querySelectorAll('#rel button')].filter(b => b.offsetParent).map(b => { const q = b.getBoundingClientRect(); return [b.id || b.textContent, Math.round(q.width), Math.round(q.height), q.left >= 0 && q.right <= innerWidth && q.bottom <= innerHeight]; }).filter(x => x[1] < 44 || x[2] < 44 || !x[3]));
  ok(!small.length, 'on a phone every press is on the screen and 44 by 44: ' + J(small)); if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/morn-390.png' });
  await begin(p); await p.waitForTimeout(200); await fast(p); await p.waitForFunction(() => RUN.phase === 'run' && RUN.pass > 1, null, { timeout: 20000 }).catch(() => {});
  await p.evaluate(() => kaHold(false)); a = await at(p); await p.waitForTimeout(400); let b = await at(p); ok(a.paused && b.said === a.said, 'Pause on the lock screen holds the run');
  await p.evaluate(() => kaPlay()); await p.waitForTimeout(300); b = await at(p); ok(!b.paused && b.said > a.said, 'and Play there goes on');
  await p.evaluate(() => { LOSE = 429; }); await p.waitForFunction(() => RUN.paused, null, { timeout: 9000 }).catch(() => {}); a = await at(p);
  ok(a.paused && /voice is used up/.test(a.st) && !!await p.$('#mornread'), 'a voice that runs out stops the run and says why: ' + J(a.st)); if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/morn-lost-390.png' });
  const w0 = await p.evaluate(() => { const k = [RUN.idx, RUN.pass]; REL_WORD_S = 0.002; REL_HEAD_S = 0; RUN.spokeW = 0; SAID.length = 0; return k; }); await p.click('#mornread').catch(() => {}); await p.waitForTimeout(500);
  ok(await p.evaluate(k => !RUN.paused && SAID.length === 0 && (RUN.idx > k[0] || RUN.pass > k[1]), w0), 'one press goes on from the same line on the screen, with no voice asked for');
  await p.evaluate(() => { document.getElementById('relpause').click(); }); const mid = await p.evaluate(() => relReach());
  await p.click('#relstop'); await p.waitForTimeout(200); r = await rec(p); ok(mid > 0 && r.lines === mid && r.days === 0 && r.mark === 0, 'stopped early it keeps the lines reached and is not a morning: ' + J([mid, r]));
  ok(!p.errs.length, 'no script error: ' + J(p.errs)); await p.cx.close();

  g('NOTHING IS KEPT THAT WAS NOT SAVED');
  p = await open(1600, 1000); await own(p); const r0 = await rec(p); await door(p); await p.click('[data-mornread="1"]'); await p.waitForTimeout(100);
  const pace = await p.evaluate(() => { const st = relStepAt(relAt(0), 1); return [relStepSec(st), relSec(st), relSpace()]; }); ok(pace[0] === pace[1] && pace[0] < pace[2], 'read on screen, a line stays as long as it would take to say: ' + J(pace));
  await p.evaluate(() => { REL_WORD_S = 0.0005; REL_HEAD_S = 0; REL_FRAME_S = 0; SAID.length = 0; REL_GAP_S = 0.001; sfxSwitch(true); sfxMarksTake(); HEARD.length = 0; const set = STORE.set; window.UNSET = () => { STORE.set = set; }; STORE.set = () => { throw new Error('full'); }; relSec = () => 0.002; });
  await begin(p); await ended(p); await p.waitForTimeout(200); a = await at(p); await p.evaluate(() => UNSET()); r = await rec(p);
  ok(a.ph === 'done' && a.said === 0 && await p.evaluate(() => HEARD.indexOf('mark') < 0) && /would not save/.test(a.st) && r.days === 0 && r.mark === 0 && r.lines === r0.lines && await p.evaluate(() => mornDays(CURP) === 0), 'a save refused leaves no morning and no line, and says so: ' + J([a, r]));
  await p.evaluate(() => { relClose(); const i = PEOPLE.findIndex(x => x.nm === 'James'); loadP(i); }); await door(p); a = await at(p); ok(!a.open, 'and a worked example runs nothing: ' + J(a.st));
  ok(!p.errs.length, 'no script error: ' + J(p.errs)); await p.cx.close();
  await browser.close();
}

(async () => {
  plan();
  if (!process.argv.includes('--plan')) await screen();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); process.exit(1); });
