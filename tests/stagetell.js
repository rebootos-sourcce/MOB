#!/usr/bin/env node
/* ============================================================
   AN EMPTY FIELD AND AN EMPTY BODY SAY WHAT FILLS THEM. 25 December.
   node tests/stagetell.js, real Chromium, from the repo root.
   ATUNED_FILE=path  runs against another build. SHOTS=dir  keeps pictures.

   On a phone the Field of somebody who has entered nothing was a ring of dim
   arcs and the Body a figure of empty circles. The four doors that fill them
   are in the Insight panel, which stacks under the whole stage and measured
   1584px and 2095px down an 844px screen. Red on trunk at 81e390e97.

   Held at 390 and 1600: on the first screen there is a whole, pressable "Write
   what happened" and it opens Story. It is one and not two, it is gone for a
   person with a reading, on every other page, and while the door to help is
   open. It lies over nothing that was drawn.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { FULL_SIGHT } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let P = 0, F = 0; const ok = (c, m) => { if (c) P++; else F++; console.log((c ? '  ok    ' : '  FAIL  ') + m); };

/* every door to the journal that is whole on the first screen and takes a
   press on its own middle */
const SEEN = () => {
  const on = [...document.querySelectorAll('[data-start="story"]')].filter(e => {
    if (!e.checkVisibility({ checkVisibilityCSS: true })) return false;
    const q = e.getBoundingClientRect(); if (q.width < 24 || q.height < 43.5 || q.top < 0 || q.bottom > innerHeight) return false;
    const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return !!t && e.contains(t); });
  const t = document.getElementById('stagetell'), s = document.getElementById('stage');
  let over = false;
  if (t && t.checkVisibility()) { const a = t.getBoundingClientRect(), z = s.getBoundingClientRect();
    over = a.left < z.right - 1 && a.right > z.left + 1 && a.top < z.bottom - 1 && a.bottom > z.top + 1; }
  return { n: on.length, words: on.map(e => e.innerText.split('\n')[0].trim()), tell: !!t && t.checkVisibility(), over,
    said: t && t.checkVisibility() ? t.innerText.replace(/\s+/g, ' ').trim() : '', wide: document.documentElement.scrollWidth > innerWidth }; };

(async () => {
  const b = require('./net.js').guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  for (const [w, h] of [[390, 844], [1000, 800], [1600, 1000]]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, isMobile: w < 500, reducedMotion: 'reduce' });
    await c.addInitScript(FULL_SIGHT);
    const p = await c.newPage(); p.setDefaultTimeout(120000); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(FILE, { waitUntil: 'load' }); await p.waitForFunction(() => typeof isBooted === 'function' && isBooted(), null, { timeout: 120000 }); await p.waitForTimeout(800);
    const go = async k => { await p.evaluate(k => { try { obClose(); } catch (e) {} setTab(TAB[k]); render(); scrollTo(0, 0); }, k); await p.waitForTimeout(700); };
    for (const k of ['FIELD', 'ENERGY']) {
      await go(k); const r = await p.evaluate(SEEN);
      if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, k + '-' + w + '.png') });
      ok(r.n >= 1 && r.words.includes('Write what happened'), w + ' ' + k + ' empty: the button that fills it is on the first screen: ' + JSON.stringify(r.words));
      ok(r.n === 1, w + ' ' + k + ' empty: it is offered once: ' + r.n);
      ok(!r.over && !r.wide, w + ' ' + k + ' empty: it lies over nothing drawn and nothing scrolls sideways');
      if (w <= 1180) ok(r.said === 'Nothing read yet. Write what happened', w + ' ' + k + ' empty: it says so: "' + r.said + '"');
      await p.evaluate(() => { window._st = stSafe; stSafe = () => true; render(); });
      ok(!(await p.evaluate(SEEN)).tell, w + ' ' + k + ' with the door to help open: not offered');
      await p.evaluate(() => { stSafe = window._st; render(); });
      await p.locator('[data-start="story"]:visible').first().click(); await p.waitForTimeout(600);
      ok(await p.evaluate(() => S.tab === TAB.STORY), w + ' ' + k + ' empty: the press opens Story');
      ok(!(await p.evaluate(SEEN)).tell, w + ' ' + k + ': not left standing on Story');
    }
    await p.evaluate(() => loadP(PEOPLE.findIndex(x => x.nm === 'Sofia')));
    for (const k of ['FIELD', 'ENERGY']) { await go(k);
      ok(!(await p.evaluate(SEEN)).tell, w + ' ' + k + ' with a reading: no empty state'); }
    ok(!errs.length, w + ' no page errors ' + errs.slice(0, 3).join(' ; '));
    await c.close();
  }
  await b.close(); console.log('\n' + P + ' passed, ' + F + ' failed'); process.exit(F ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
