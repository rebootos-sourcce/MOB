#!/usr/bin/env node
/* ============================================================
   THE LAST LINES OF THE ACHIEVEMENTS CARD, 25 December.
   node tests/achclose.js

   MILESTONE  the 21st, 42nd and 63rd kept day of a challenge sounds the award
              once, after its save, and never on a refused save, with sound
              off, on Quiet, or when a day is taken off and marked again
   FIRST RUN  nothing is sounded as won while the first card or the tutorial
              is up, and it is heard when the card that names it is drawn
   PLACES     All seven centres and From the Field: each once, dated the day it
              happened, never for opening or looking at a page, never a point
   STREAK     a missed day takes nothing off, however many there were

   Real Chromium against the built page; ATUNED_FILE names another build.
   ============================================================ */
'use strict';
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html')) + '?dev=1&turn=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;

function places() {
  const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(ROOT, 'engine.js')));
  const { blankProfile, W, BANDS, MARKS, pointsRead, ladderRead, pImport, pExport, pSave, bindStore, meterFirst } = E;
  const now = Date.now(), DAY = 86400000, iso = t => new Date(t).toISOString();
  g('PLACES, the record');
  ok(['centres', 'field'].every(k => MARKS.some(m => m.k === k && m.draft && m.fam === 'Ground')), 'both are on the one ladder, under draft names');
  const at = b => W.filter(n => n.b === b && n.cf)[0].i, fk = E.FIELD_FIRST || 'from:field';
  const at7 = (bs, t, dated) => { const p = blankProfile('N'); p.meter = p.meter || {}; p.meter.unique = bs.map(b => at(b) + ':Llimit:0'); p.meter.firsts = dated === false ? [] : bs.map((b, i) => ({ k: 'addr:' + at(b), t: iso(t - (bs.length - 1 - i) * DAY), nm: b })); return p; };
  const has = (p, k) => ladderRead(p, now).earned.some(m => m.k === k);
  ok(!has(blankProfile('N'), 'centres') && !has(blankProfile('N'), 'field'), 'a blank record has neither');
  ok(!has(at7(BANDS.slice(0, 6), now), 'centres'), 'six of the seven is not all seven');
  { const p = at7(BANDS.slice(0, 6), now); W.filter(n => n.b === BANDS[0] && n.cf).slice(1, 8).forEach(n => p.meter.unique.push(n.i + ':Llimit:0')); ok(!has(p, 'centres'), 'nor is seven places at six of them'); }
  ok(has(at7(BANDS, now), 'centres') && !has(at7(BANDS, now), 'field'), 'one release at each of the seven is, and says nothing about the Field');
  const mem = {}; bindStore(k => mem[k] === undefined ? null : mem[k], (k, v) => { mem[k] = String(v); }, k => { delete mem[k]; });
  const got = (p, k) => ((p.achieve && p.achieve.marks) || []).filter(x => x.k === 'mark:' + k);
  let r = pImport(J(at7(BANDS, now))); pSave(); ok(got(r, 'centres').length === 1 && got(r, 'centres')[0].at && Math.abs(Date.parse(got(r, 'centres')[0].at) - now) < 60000, 'the seventh today is dated today: ' + J(got(r, 'centres')));
  pSave(); ok(got(r, 'centres').length === 1, 'and written once');
  r.meter.unique = []; pSave(); ok(has(r, 'centres'), 'and never taken back');
  r = pImport(J(at7(BANDS, now - 40 * DAY))); pSave(); ok(got(r, 'centres').length === 1 && got(r, 'centres')[0].at === null, 'reached last month it carries no invented day');
  r = pImport(J(at7(BANDS, now, false))); pSave(); ok(got(r, 'centres').length === 1 && got(r, 'centres')[0].at === null, 'nor on a record that never dated them');
  r = pImport(J(at7([BANDS[0]], now))); meterFirst(r, fk, 'first release from the Field'); const pts = pointsRead(r, now).n; pSave();
  ok(got(r, 'field').length === 1 && got(r, 'field')[0].at !== null && pointsRead(r, now).n === pts && pts === 1, 'From the Field is dated the day it was run and adds no point: ' + J(pointsRead(r, now)));
  const back = pImport(pExport()); ok(has(back, 'field'), 'and crosses an export and an import');
}

function streak() {
  const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(ROOT, 'engine.js')));
  const now = new Date(2026, 11, 25, 12).getTime(), DAY = 86400000;
  const mk = (ago, at) => { const p = E.blankProfile('S'); p.rituals = ago.map(d => ({ id: 'r' + d, done: true, t: new Date(now - d * DAY).toISOString(), steps: [] })); return E.streakRead(p, at || now).run; };
  g('STREAK, nothing drops for a missed day');
  const ten = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  ok(mk(ten) === 10, 'ten days kept read ten');
  const away = [1, 2, 3, 7, 30, 365].map(d => mk(ten, now + d * DAY));
  ok(away.every(n => n === 10), 'and ten after one, two, three, seven, thirty and 365 days away: ' + J(away));
  ok(mk([0, 5, 6, 7, 20, 21]) === 6, 'and coming back adds the day, across any number of gaps: ' + mk([0, 5, 6, 7, 20, 21]));
  let low = 0; for (let s = 1; s <= 300; s++) { let x = s, was = 0; const kept = []; for (let d = 60; d >= 0; d--) { x = (x * 1103515245 + 12345) % 2147483648; if (x / 2147483648 < 0.4) kept.push(d); const n = mk(kept, now - d * DAY); if (n < was) low++; was = n; } }
  ok(low === 0, 'over 300 records walked a day at a time it never falls: ' + low + ' falls');
  ok(/missed day takes nothing off/.test(E.STREAK_MEANS) && !/halves|forgiven/.test(E.STREAK_MEANS), 'and it says so: ' + E.STREAK_MEANS);
}

(async () => {
  places();
  streak();
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const open = async (w, h) => {
    const cx = await browser.newContext({ viewport: { width: w || 1600, height: h || 1000 } }), p = await cx.newPage(); p.errs = []; p.cx = cx;
    p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }); await p.waitForTimeout(500);
    await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function () { return false; };
      /* every sound that played, by its name, in order */
      window.HEARD = []; const was = sfx; sfx = function () { const k = was.apply(this, arguments); if (k) HEARD.push(k); return k; }; });
    /* a browser opens no sound before a real press */
    await p.mouse.click(5, h ? h - 5 : 995); await p.waitForTimeout(150); return p; };
  const quiet = p => p.waitForTimeout(1600);   /* the award's own gap, so one check never silences the next */

  g('MILESTONE');
  { const p = await open();
    const day = async (kept, o) => { await quiet(p); return p.evaluate(({ kept, o }) => {
      const id = 'ch:cf:' + CHILD[0].nm, today = ritToday0(); FS.got = []; fsClose();
      if (kept !== null) { delete CURP.achieve; CURP.practice = CURP.practice || practiceBlank(); CURP.practice.chal = kept ? [{ id, did: Array.from({ length: kept }, (_, i) => today - kept + i) }] : []; pSave(); }
      sfxSwitch(!o.off); CURP.ui.quiet = !!o.quiet; sfxMarksTake(); HEARD.length = 0; const set = STORE.set; if (o.full) STORE.set = () => { throw new Error('full'); };
      const r = ritChalMark(id.slice(3)); STORE.set = set; sfxSwitch(true); CURP.ui.quiet = false;
      return { r, heard: HEARD.slice(), lv: (CURP.achieve && CURP.achieve.marks || []).filter(x => /^lv:/.test(x.k)).map(x => x.k.slice(0, 4)) }; }, { kept, o: o || {} }); };
    let a = await day(5); ok(a.r && J(a.heard) === '["done"]' && !a.lv.length, 'an ordinary kept day sounds done: ' + J(a));
    for (const [d, l] of [[21, 1], [42, 2], [63, 3]]) { a = await day(d - 1); ok(a.r && J(a.heard) === '["mark"]' && a.lv.indexOf('lv:' + l) >= 0, 'kept day ' + d + ' sounds the award, one sound for the press: ' + J(a)); }
    a = await day(20); let b = await day(null); ok(J(b.heard) === '[]', 'taken off is silent: ' + J(b)); b = await day(null);
    ok(J(b.heard) === '["done"]' && b.lv.length === 1, 'and marked again it is a day done and not a second award: ' + J(b));
    a = await day(20, { full: true }); ok(!a.r && a.heard.indexOf('mark') < 0 && !a.lv.length, 'a refused save is no award and no award sound: ' + J(a));
    a = await day(20, { off: true }); ok(a.r && !a.heard.length && a.lv.length === 1, 'with sound off it is reached in silence: ' + J(a));
    a = await day(20, { quiet: true }); ok(a.r && !a.heard.length && a.lv.length === 1, 'and on Quiet: ' + J(a));
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close(); }

  g('FIRST RUN');
  for (const how of ['tutorial', 'first card']) { const p = await open();
    await quiet(p);
    const tell = () => p.evaluate(() => { HEARD.length = 0; ST_TEXT = 'My boss shouted at me and I was furious.'; ST_PARSED = parseStory(ST_TEXT); const r = stCommit(); return { ok: r.ok && r.saved, heard: HEARD.slice(), won: CURP.achieve.marks.some(x => x.k === 'mark:told' && x.at) }; });
    await p.evaluate(h => { setTab(TAB.STORY); sfxSwitch(true); sfxMarksTake(); if (h === 'tutorial') TUT.open = true; else OB.open = true; }, how);
    const a = await tell(); ok(a.ok && a.won && J(a.heard) === '["kept"]', 'over the ' + how + ' a first story is won and sounds only as kept: ' + J(a));
    await p.waitForTimeout(1800); ok(!await p.$('#fst.in') && await p.evaluate(() => HEARD.indexOf('mark') < 0), 'nothing is sounded and no card is drawn while it is up');
    await p.evaluate(h => { if (h === 'tutorial') TUT.open = false; else OB.open = false; }, how);
    await p.waitForSelector('#fst.in', { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(200);
    const c = await p.evaluate(() => ({ head: (document.querySelector('#fst .fst-h') || {}).textContent, heard: HEARD.slice() }));
    ok(c.head === 'First story' && J(c.heard) === '["kept","mark"]', 'then the card names it and the award is heard with it, once: ' + J(c));
    await p.evaluate(() => { fsClose(); fsOpen(); }); ok(await p.evaluate(() => HEARD.filter(k => k === 'mark').length === 1), 'and never again');
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close(); }
  { const p = await open(); await quiet(p);
    const a = await p.evaluate(() => { setTab(TAB.STORY); sfxSwitch(true); sfxMarksTake(); HEARD.length = 0; TUT.open = true; ST_TEXT = 'My boss shouted at me and I was furious.'; ST_PARSED = parseStory(ST_TEXT); stCommit(); const owed = SFX_OWED; pNew('Other'); TUT.open = false; const r = sfxOwed(); return { owed: !!owed, r, heard: HEARD.slice() }; }).catch(e => String(e).slice(0, 120));
    ok(a.owed && a.r === false && a.heard.indexOf('mark') < 0, 'an award owed to one person is never played for another: ' + J(a)); await p.cx.close(); }

  g('PLACES, on the page');
  { const p = await open();
    const run = async (tab, i) => { await p.evaluate(({ tab, i }) => { REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 5); setTab(TAB[tab]); render(); if (tab === 'FIELD') { S.pin = null; runNodeDrill(BY[i]); } }, { tab, i }); await p.waitForTimeout(400); };
    const read = () => p.evaluate(() => ({ f: CURP.meter.firsts.filter(x => x.k === 'from:field').length, m: ((CURP.achieve || {}).marks || []).filter(x => x.k === 'mark:field').length, any: CURP.meter.firsts.length, on: S.tab === TAB.FIELD, open: RUN.open, from: RUN.from }));
    const i = await p.evaluate(() => W.filter(n => n.cf && n.b === 'Heart')[0].i);
    /* begun, a line or two said, and ended, which is a finished release */
    const end = async () => { for (let k = 0; k < 2; k++) await p.click('#relgo, #relbegin', { timeout: 2500 }).catch(e => console.log(String(e).slice(0, 200)));
      await p.waitForFunction(() => RUN.phase === 'run' && RUN.idx >= 2, null, { timeout: 60000 }).catch(() => {});
      await p.evaluate(() => relCoolDown()); await p.waitForFunction(() => rcptOf(CURP.id, false).length > (window.R0 || 0), null, { timeout: 20000 }).catch(() => {});
      await p.evaluate(() => { window.R0 = rcptOf(CURP.id, false).length; relClose(); }); await p.waitForTimeout(300); };
    await run('ENERGY', i); await run('FIELD', i); let a = await read(); ok(a.on && !a.f && !a.m, 'opening the Body, the Field and a point on it earns nothing: ' + J(a));
    await p.evaluate(i => { rdClose(); setTab(TAB.STORY); qpgRun('My boss shouted at me and I was furious.', null, null, CQ_SIZES[0]); document.getElementById('relqrgo').click(); }, i);
    await p.waitForFunction(() => rcptOf(CURP.id, false).length, null, { timeout: 60000 }).catch(() => {}); await p.evaluate(() => { window.R0 = rcptOf(CURP.id, false).length; relClose(); });
    a = await read(); ok(a.any > 0 && !a.f && !a.m, 'a release from the Story page is not one from the Field: ' + J(a));
    await run('FIELD', i); await p.evaluate(() => { rdClose(); ST_TEXT = 'My mother ignored me and I was ashamed and afraid.'; ST_PARSED = parseStory(ST_TEXT); stCommit(); fsClose(); FS.got = []; setTab(TAB.FIELD); render(); S.pin = null; runNodeDrill(compute().carrying[0]); render(); }); await p.waitForTimeout(600);
    await p.click('#bRel', { timeout: 4000 }).catch(e => console.log(String(e).slice(0, 200))); await p.waitForTimeout(600);
    a = await read(); ok(!a.f && !a.m && await p.evaluate(() => S.tab === TAB.IMPRINTS), 'the Field\'s Release opens Imprints with its place picked, and that alone earns nothing: ' + J(a));
    ok(await p.evaluate(() => { const d = REL_FIELD, f = RUN.from; RUN.from = TAB.IMPRINTS; const other = relOnField(W.filter(n => d.ids.indexOf(n.i) < 0).slice(0, 2).map(n => n.i)); RUN.from = TAB.STORY; const else_ = relOnField(d.ids); RUN.from = f; REL_FIELD = d; return !other && !else_; }).catch(() => false), 'a run with none of its places, or from another page, is not from the Field');
    await p.click('#strun', { timeout: 4000 }).catch(e => console.log(String(e).slice(0, 200))); await p.waitForTimeout(500);
    a = await read(); ok(a.open, 'and Release there opens the run: ' + J(a));
    await end(); a = await read(); ok(a.f === 1 && a.m === 1, 'and run, it is From the Field, once: ' + J(a));
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close(); }

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); process.exit(1); });
