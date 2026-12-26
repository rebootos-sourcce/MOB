#!/usr/bin/env node
/* ============================================================
   THE GREEN RING, 26 December. node tests/questring.js

   SeaQ's button turns green while a quest waits for an answer
   (ui/questring.js). The first press says it in place and asks; yes takes it,
   no turns it down, later leaves it. Real Chromium, the voice stood in for.

        NODE_PATH=<playwright> node tests/questring.js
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
  const open = async () => {
    const cx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await cx.route(/\.workers\.dev\//, r => r.abort());
    const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.evaluate(() => {
      if (typeof OB !== 'undefined' && OB.open) obClose();
      window.__said = []; window.srcVoiceWhyNot = () => ''; window.stkSayCanHear = () => true;
      window.stkSayListen = () => { STK_SAY.phase = 'listen'; };
      window.stSrcSpeak = (t, o) => { __said.push(t); SRC_VOICE.seq++; setTimeout(() => { o.onPlay && o.onPlay(); setTimeout(() => o.onEnd && o.onEnd(true), 5); }, 5); };
      setTab(TAB.ENERGY); render(); });
    await p.waitForTimeout(200); return p; };
  /* a main quest taken, then a release finished: what brings the side quest */
  const bring = p => p.evaluate(() => {
    questKeep(CURP, questTake(CURP, questList('main')[0].id, 1, { by: 'person' }));
    window.__due = questDue; window.questDue = c => questRuns(c).some(r => r.q === 'QU005') ? [] : [{ def: questDef('QU005'), after: { on: 'release', id: 'r1' } }];
    render(); });
  const see = p => p.evaluate(async () => { await new Promise(r => setTimeout(r, 200));
    const b = [...document.querySelectorAll('.sum-hello')].filter(x => x.getClientRects().length)[0];
    return { q: b.getAttribute('data-quest'), tip: b.getAttribute('data-tip'), label: b.getAttribute('aria-label'), shadow: getComputedStyle(b).boxShadow, anim: getComputedStyle(b).animationName, tab: S.tab, said: __said.slice(), phase: STK_SAY.phase }; });
  const press = async p => { await p.evaluate(() => [...document.querySelectorAll('.sum-hello')].filter(x => x.getClientRects().length)[0].click()); await p.waitForFunction(() => STK_SAY.phase === 'listen' || STK_SAY.phase === 'idle', null, { timeout: 5000 }); };
  const runs = p => p.evaluate(() => questRuns(CURP).filter(r => r.q === 'QU005').map(r => questState(r).status));
  try {
    await Promise.all([
      (async () => {
        const p = await open(); let s = await see(p); ok(!s.q, 'no quest, no ring: ' + s.q);
        await bring(p); s = await see(p);
        ok(s.q === 'new' && /47, 181, 132/.test(s.shadow) && s.anim === 'qringin', 'a waiting quest turns the ring green: ' + s.shadow);
        ok(s.tip === 'A new quest is here. Press to hear it.' && /new quest/.test(s.label), 'and the hover says so: ' + s.tip);
        for (const t of ['FIELD', 'RITUAL', 'KNOW']) { await p.evaluate(t => { setTab(TAB[t]); render(); }, t); s = await see(p); ok(s.q === 'new', 'green on ' + t); }
        const green = () => p.evaluate(async () => { setTab(TAB.STORY); render(); await new Promise(r => setTimeout(r, 1500)); const c = document.getElementById('srcface'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let g = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 47) < 14 && Math.abs(d[i + 1] - 181) < 14 && Math.abs(d[i + 2] - 132) < 14 && d[i + 3] > 200) g++; return g; });
        const lit = await green(); ok(lit > 500, 'and round SeaQ on the Story page: ' + lit + ' green dots');
        await p.evaluate(() => { setTab(TAB.KNOW); render(); }); s = await see(p);
        const at = s.tab; await press(p); s = await see(p);
        ok(s.tab === at && /^You have a new quest\. Finish three small things\./.test(s.said.join(' ')) && /Do you wish to take it\?$/.test(s.said.join(' ')) && s.phase === 'listen', 'a press says it where they are and asks: ' + s.said.join(' ').slice(0, 90));
        ok((await runs(p)).length === 0, 'nothing is kept before an answer');
        await p.evaluate(() => fieldSayHeard('how long does it take')); s = await see(p); ok(/It takes about 5 minutes a day/.test(s.said.join(' ')) && (await runs(p)).length === 0, 'a question is answered and it asks again');
        await p.evaluate(() => fieldSayHeard('Yes.')); await p.waitForTimeout(100); s = await see(p);
        ok((await runs(p)).join() === 'active' && /It's on\. Day 1 is today\./.test(s.said.join(' ')), 'yes takes it: ' + (await runs(p)).join() + ' ' + s.said.slice(-3).join(' '));
        ok(!s.q, 'and the ring is plain again'); const off = await green(); ok(off < 50, 'on the Story page too: ' + off); ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        const p = await open(); await bring(p); await press(p);
        await p.evaluate(() => fieldSayHeard('not now')); let s = await see(p);
        ok((await runs(p)).length === 0 && s.q === 'told' && s.anim === 'none' && /wait for you/.test(s.said.join(' ')), 'later leaves it, the ring stays green and still: ' + JSON.stringify([s.q, s.anim]));
        await p.evaluate(() => { __said.length = 0; }); await press(p); s = await see(p);
        ok(s.said.length > 0 && !/new quest/.test(s.said.join(' ')), 'the next press talks about the page: ' + s.said.join(' ').slice(0, 60));
        await p.evaluate(() => { stkSayIdle(); QRING.told = ''; questRingPaint(); }); await press(p);
        await p.evaluate(() => fieldSayHeard('no thanks')); s = await see(p);
        ok((await runs(p)).join() === 'declined' && !s.q, 'no turns it down and the ring goes: ' + (await runs(p)).join());
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        const p = await open(); await bring(p); await p.emulateMedia({ reducedMotion: 'reduce' }); let s = await see(p); ok(s.q === 'new' && s.anim === 'none', 'reduced motion, green and still');
        await p.evaluate(() => { loadP(2); render(); }); s = await see(p); ok(!s.q, 'a worked example has no ring');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
    ]);
  } catch (e) { ok(false, 'ran to the end: ' + e.message.slice(0, 300)); }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
