#!/usr/bin/env node
/* ============================================================
   FOUR LAYOUT FAULTS FROM THE FRESH WALK, 26 December, held in a browser.

     node tests/walklayout.js

   The phone's typed line and reply stay off the circle. Each first test says
   what it is before Begin. At 1600 by 900 the three release rows are whole.
   The failure mark leaves the profile button to the profile.
   ============================================================ */
'use strict';
const path = require('path');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  FAIL ' + m); } };
(async () => {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html')) + '?dev=1';
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const errs = [];
  const open = async (w, h) => {
    const p = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage();
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(FILE); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function () { return false; }; });
    await p.waitForTimeout(500); return p; };

  { const p = await open(390, 844);
    await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(400);
    const circle = () => p.evaluate(() => { const r = document.getElementById('srcface').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; });
    const was = await circle();
    await p.click('#stkey'); await p.fill('#hubline', 'I felt ashamed at work today and my chest went tight'); await p.press('#hubline', 'Enter');
    await p.waitForSelector('#cqread', { timeout: 20000 }); await p.waitForTimeout(1200);
    const g = await p.evaluate(() => ['#cqread', '.st-hline'].map(q => { const r = document.querySelector(q).getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), Math.round(r.height)]; }));
    const now = await circle();
    ok(now[1] - now[0] > 200 && g.every(x => x[2] > 0 && x[0] >= now[1]), 'phone: the reply and the typed line are under the circle, not across it: ' + JSON.stringify([now, g]));
    ok(g.every(x => x[1] <= 844), 'phone: and both are on the screen: ' + JSON.stringify(g));
    ok(JSON.stringify(was) === JSON.stringify(now), 'phone: the circle did not move: ' + JSON.stringify([was, now]));
    for (const k of ['signal', 'observer']) {
      await p.evaluate(k => ftOpen(k), k); await p.waitForTimeout(400);
      const t = await p.evaluate(() => { const c = document.querySelector('.ft-cue'); return c && c.offsetHeight ? c.textContent : ''; });
      ok(t.length > 10 && t.length < 60, k + ' test says what it is before Begin: ' + JSON.stringify(t));
      await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
    await p.context().close(); }

  { const p = await open(1600, 900);
    await p.evaluate(() => { loadP(2); setTab(TAB.REFLECT); render(); }); await p.waitForTimeout(1000);
    await p.evaluate(() => { if (typeof PP !== 'undefined' && PP.open) pagePopClose(false); }); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const box = document.querySelector('#strel .st-rlmid'), b = box.getBoundingClientRect();
      return { rows: box.querySelectorAll('.st-rings>li').length, whole: [...box.querySelectorAll('.st-rings>li')].slice(0, 3).filter(e => e.getBoundingClientRect().bottom <= b.bottom + 1).length }; });
    ok(r.rows >= 3 && r.whole === 3, 'at 1600 by 900 the first three release rows are whole: ' + JSON.stringify(r));
    await p.context().close(); }

  for (const [w, h] of [[1600, 900], [1920, 1080], [390, 844]]) {
    const p = await open(w, h);
    const m = await p.evaluate(() => { CTL.at = 0; fmShow('The voice did not play.', '');
      const r = document.getElementById('profbtn').getBoundingClientRect(); let mine = 0, n = 0;
      for (let x = r.left + 4; x < r.right - 3; x += 4) for (let y = r.top + 4; y < r.bottom - 3; y += 4) { const e = document.elementFromPoint(x, y); n++; if (e && e.closest('#profbtn')) mine++; }
      const c = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { centre: !!(c && c.closest('#profbtn')), share: mine / n, mark: !!document.getElementById('failmark') }; });
    ok(m.mark && m.centre && m.share > 0.8, w + ': with the failure mark up, the profile button still opens the profile: ' + JSON.stringify(m));
    await p.context().close(); }

  ok(!errs.length, 'no page error: ' + JSON.stringify(errs));
  await browser.close();
  console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
