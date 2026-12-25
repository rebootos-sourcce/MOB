#!/usr/bin/env node
/* ============================================================
   THE LAST FOUR LINES OF THE ACHIEVEMENTS CARD, 25 December.
   node tests/achclose.js

   MILESTONE  the 21st, 42nd and 63rd kept day of a challenge sounds the award
              once, after its save, and never on a refused save, with sound
              off, on Quiet, or when a day is taken off and marked again
   FIRST RUN  nothing is sounded as won while the first card or the tutorial
              is up, and it is heard when the card that names it is drawn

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

(async () => {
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

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); process.exit(1); });
