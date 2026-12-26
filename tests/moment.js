#!/usr/bin/env node
/* THE MOMENT A RELEASE LANDS, 26 December (ui/moment.js). Only the released
   places are drawn; notes only when something moved; heavier gets nothing;
   a press skips it and every button stays live; sound off and reduced motion
   are honoured; nothing is written on the Story page.
   env NODE_PATH=$(npm root -g) node tests/moment.js */
const path = require('path');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('  FAIL ' + m); } };
const J = x => JSON.stringify(x);
(async () => {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  try {
    for (const [W, H, rm] of (process.env.ONE ? [[1600, 1000, false]] : [[1600, 1000, false], [390, 844, false], [1600, 1000, true]])) {
      const tag = '@' + W + (rm ? ' reduced' : '') + ' ';
      const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: rm ? 'reduce' : 'no-preference' });
      const p = await cx.newPage();
      const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(FILE, { waitUntil: 'load' });
      await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
      await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function (l, o) { window.SAID.push(l); if (o && o.onEnd) o.onEnd(true); return true; }; window.SAID = [];
        relVoiceWanted = () => true; srcVoiceWhyNot = () => ''; REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 5);
        window.NOTES = 0; const was = momentSound; momentSound = function () { const k = was(); if (k) NOTES++; return k; }; });
      await p.mouse.click(5, H - 5);
      await p.evaluate(() => { setTab(TAB.STORY); ST_TEXT = 'My boss shouted at me and I was furious and ashamed and afraid.'; ST_PARSED = parseStory(ST_TEXT); stCommit(); fsClose(); SFX_HEAVY_UNTIL = 0; });
      const run = async () => {
        await p.evaluate(() => { try { rdClose(); } catch (e) {} CHEER.at = 0; relPick(W.filter(n => n.cf).sort((a, b) => b.sq - a.sq).slice(0, 4).map(n => n.i)); relBegin(); });
        await p.waitForFunction(() => RUN.phase === 'run', null, { timeout: 30000 }).catch(() => {});
        await p.evaluate(() => { RUN.halted = false; RUN.idx = RUN.plan.length; relCoolDown(); });
        await p.waitForTimeout(150); await p.evaluate(() => { NOTES = 0; SAID.length = 0; });
      };
      const state = () => p.evaluate(() => { const c = document.getElementById('moment'); if (!c) return { on: false, card: RUN.open };
        const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let lit = 0; for (let i = 0; i < d.length; i += 16) if (d[i + 3] > 100 && d[i] + d[i + 1] + d[i + 2] > 200) lit++;
        return { on: true, card: RUN.open, lit, through: getComputedStyle(c).pointerEvents, words: document.getElementById('story').innerText.length }; });
      /* on a loaded runner the answer's 300 ms and the first frame come late, so
         each look waits for the thing and not for a count of milliseconds */
      const flying = () => p.waitForFunction(() => !!document.getElementById('moment'), null, { timeout: 15000 }).catch(() => {});
      const until = async f => { for (let i = 0; i < 150; i++) { if (await f()) return; await p.waitForTimeout(100); } };
      await run();
      ok(!(await state()).on, tag + 'nothing plays while the card waits for an answer');
      await p.evaluate(() => relAnswer('something_moved')); await until(async () => (await state()).lit > 5);
      let s = await state();
      ok(s.on && !s.card && s.lit > 5 && s.through === 'none', tag + 'an answer closes the card and the released places are lit, the pointer passing through ' + J(s));
      ok((await p.evaluate(() => NOTES)) === 1, tag + 'something moved: the three notes, once');
      await until(() => p.evaluate(() => SAID.filter(Boolean).length > 0));
      const said = await p.evaluate(() => SAID);
      ok(said.length === 1 && /You did that\.$|your work\.$/.test(said[0]), tag + 'and one line from CQ ' + J(said));
      await until(async () => !(await state()).on);
      ok(!(await state()).on, tag + 'then quiet');

      await run(); await p.evaluate(() => relAnswer('something_moved')); await flying();
      await p.mouse.click(5, H - 5);
      ok(!(await state()).on, tag + 'a press skips it');
      await p.waitForTimeout(3200);
      const q = await p.evaluate(() => SAID.filter(Boolean)); ok(!q.length, tag + 'and a skipped one says nothing after ' + J(q));

      await run(); await p.evaluate(() => relAnswer('heavier')); await p.waitForTimeout(600);
      s = await state();
      ok(!s.on && s.card, tag + 'heavier: no flight, and the card stays ' + J(s));
      await p.evaluate(() => relClose()); await p.waitForTimeout(400);
      ok(!(await state()).on && !(await p.evaluate(() => NOTES)), tag + 'nor on Done');

      await run(); await p.evaluate(() => relClose()); await flying(); await until(async () => (await state()).lit > 5);
      s = await state();
      ok(s.on && !(await p.evaluate(() => NOTES)), tag + 'no answer and Done: the true flight, silent ' + J(s));
      await p.evaluate(() => momentStop());

      await run(); await p.evaluate(() => { sfxSwitch(false); relAnswer('something_moved'); }); await flying();
      ok((await state()).on && !(await p.evaluate(() => NOTES)), tag + 'sound off: light and no notes');
      await p.evaluate(() => { momentStop(); sfxSwitch(true); });

      if (rm) {
        await run(); await p.evaluate(() => relAnswer('something_moved')); await flying(); await p.waitForTimeout(400);
        const a = await p.evaluate(() => document.getElementById('moment').toDataURL());
        await p.waitForTimeout(250);
        ok(a === await p.evaluate(() => document.getElementById('moment').toDataURL()), tag + 'motion off: a still frame');
        await p.evaluate(() => momentStop());
      }
      const cost = await p.evaluate(() => { const c = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1); c.width = innerWidth * dpr; c.height = innerHeight * dpr; const g = c.getContext('2d'); g.scale(dpr, dpr);
        const places = momentPlaces({ places: W.filter(n => n.cf).slice(0, 12).map(n => ({ i: n.i, from: 5, to: 3 })) }), d = momentDisc(), T = [];
        for (let t = 0; t < MOM_END; t += 0.1) { const a = performance.now(); momentFrame(g, d, places, 1, t, false); g.getImageData(0, 0, 1, 1); T.push(performance.now() - a); }
        T.sort((a, b) => a - b); return { p50: +T[T.length >> 1].toFixed(1), p95: +T[Math.floor(T.length * 0.95)].toFixed(1) }; });
      console.log('  ' + tag + 'frame time ms ' + J(cost));
      ok(cost.p95 < 33, tag + 'a frame fits thirty a second ' + J(cost));
      ok(!errs.length, tag + 'no page errors ' + J(errs));
      await cx.close();
    }
  } catch (e) { fail++; console.log('  FAIL ' + e.message); }
  await browser.close();
  console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
  process.exit(fail ? 1 : 0);
})();
