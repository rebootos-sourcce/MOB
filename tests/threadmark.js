#!/usr/bin/env node
/* ============================================================
   THE THREAD MARK, 25 December. node tests/threadmark.js

   The lens at the upper right wears one drawn line when CQ has a story thread
   to offer (ui/threadmark.js), by the ledger's own offer rules (thrOffer). A
   press opens the talk on that thread. Real Chromium, the workers shut.

        NODE_PATH=<playwright> node tests/threadmark.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    console.log('\n=== ' + w + ' ===');
    const cx = await browser.newContext({ viewport: { width: w, height: h } });
    await cx.route(/\.workers\.dev\//, r => r.abort());
    const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.waitForTimeout(500);
    const see = () => p.evaluate(async () => { await new Promise(r => setTimeout(r, 120));
      const all = [...document.querySelectorAll('.sum-hello')], on = all.filter(b => b.hasAttribute('data-thread'));
      const b = on.filter(x => x.getClientRects().length)[0], m = b && b.querySelector('svg.thrm');
      const a = m && m.getBoundingClientRect(), c = b && b.getBoundingClientRect();
      return { all: all.length, on: on.length, tip: b ? b.getAttribute('data-tip') : '', label: b ? b.getAttribute('aria-label') : '',
        top: !!a && a.width > 0 && a.left + a.width / 2 > c.left + c.width / 2 && a.top + a.height / 2 < c.top + c.height / 2 && c.left > innerWidth / 2,
        anim: m ? getComputedStyle(m.querySelector('path')).animationName : '' }; });
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); stSrcSpeak = () => false; setTab(TAB.ENERGY); render(); });
    let s = await see(); ok(s.all > 0 && s.on === 0, 'no thread, no mark: ' + JSON.stringify(s));
    await p.evaluate(() => { thrRecord(CURP.id, [{ id: 'tl', p: 'my dad', a: 'pluck', loss: true }], { now: Date.now(), own: true }); render(); });
    s = await see(); ok(s.on === 0, 'a loss is never brought up by a mark');
    await p.evaluate(() => { thrRecord(CURP.id, [{ id: 'tb', p: 'the boss thing', a: 'pluck', loss: false }], { now: Date.now(), own: true }); render(); });
    s = await see();
    ok(s.on > 0 && s.top && s.tip === 'A story thread is waiting. Press to open it.' && /story thread/.test(s.label), 'an open thread is marked, upper right: ' + JSON.stringify(s));
    ok(s.anim === 'thrmdraw', 'the line draws itself: ' + s.anim);
    for (const tab of ['FIELD', 'ENERGY', 'RITUAL', 'INTAKE']) {
      await p.evaluate(t => { setTab(TAB[t]); render(); }, tab); await p.waitForTimeout(150);
      s = await see(); ok(s.on === s.all, 'every door is marked on ' + tab + ': ' + s.on + ' of ' + s.all);
    }
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.evaluate(() => { setTab(TAB.ENERGY); render(); });
    s = await see(); ok(s.anim === 'none', 'reduced motion, no animation: ' + s.anim);
    await p.evaluate(() => { loadP(2); render(); });
    s = await see(); ok(s.on === 0, 'a worked example has no mark');
    await p.evaluate(() => { loadP(0); render(); setTab(TAB.ENERGY); render(); HUB.log.length = 0; });
    s = await see(); ok(s.on > 0, 'back on their own record it is there');
    await p.evaluate(() => [...document.querySelectorAll('.sum-hello[data-thread]')].filter(x => x.getClientRects().length)[0].click());
    await p.waitForTimeout(300);
    const o = await p.evaluate(() => ({ story: S.tab === TABREAL(TAB.STORY), box: !!document.getElementById('seaqhere'), line: HUB.log.length ? HUB.log[HUB.log.length - 1].line : '', active: SRC_THR.active,
      rows: thrRows(CURP.id).length, spent: thrDaySpent(CURP.id, Date.now(), srcThrOff()), entries: ((CURP.story || {}).entries || []).length }));
    /* TURNED OVER, 1 January: the press used to leave for the Story page. The owner: "it takes me to
       the story page. It should not." It opens where the press was made */
    ok(!o.story && o.box && o.line === 'All I kept is the name, "the boss thing". What happened the last time it came up?' && o.active === 'the boss thing', 'a press opens the talk on it: ' + JSON.stringify(o));
    ok(o.rows === 2 && o.entries === 0 && o.spent, 'nothing new is kept, and the day\'s offer is spent: ' + JSON.stringify(o));
    await p.evaluate(() => { setTab(TAB.ENERGY); render(); });
    s = await see(); ok(s.on === 0 && s.tip !== 'A story thread is waiting. Press to open it.' && s.all > 0, 'once offered, the mark is gone');
    ok(!errs.length, 'no page errors ' + errs.join(' | '));
    await cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
