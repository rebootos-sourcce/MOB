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
    /* CHANGED 31 December: the main quest is not offered until the first loop is closed (tests/fivebuttons.js). These
       walks are about the offer itself, so the person here has been round once */
    await cx.addInitScript(() => addEventListener('load', () => { window.firstClosed = () => true; }));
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
  /* their own saboteur: a sample's answers on the person's own record, one
     release finished, and the main quest already turned down */
  const own = p => p.evaluate(() => { const x = PEOPLE.find(y => y.nm === 'Diane'), r = blankProfile(); r.name = 'Kit';
    CHILD.forEach(c => r.axes[c.nm] = { held: x.c[c.nm] || 0, opp: (x.rep && x.rep[c.nm]) || 0 });
    const LS = LAWSET[x.nm] || { _: LAW_DEFAULT }; /* CHANGED 26 December: Diane has laws under 4, and a red light's quest now asks first (tests/redquest.js). Lifted to 4, so the saboteur's is still the one under test */
    SINAMES.forEach(l => r.laws[l] = Math.max(4, LS[l] !== undefined ? LS[l] : LS._));
    r.soul = { doms: [x.dom], arcs: [x.a1, x.a2], roots: [] }; pImport(JSON.stringify(r)); render(); });
  const receipt = (p, id) => p.evaluate(id => { rcptWrite(CURP, { id, pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [W[0].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }); render(); }, id);
  const bring = async p => { await own(p); await receipt(p, 'release_first01'); await p.evaluate(() => { questKeep(CURP, questTurnDown(CURP, 'QU004', { by: 'person' })); setTab(TAB.ENERGY); render(); }); };
  const see = p => p.evaluate(async () => { await new Promise(r => setTimeout(r, 200));
    const b = [...document.querySelectorAll('.sum-hello')].filter(x => x.getClientRects().length)[0];
    return { q: b.getAttribute('data-quest'), tip: b.getAttribute('data-tip'), label: b.getAttribute('aria-label'), shadow: getComputedStyle(b).boxShadow, anim: getComputedStyle(b).animationName, tab: S.tab, said: __said.slice(), phase: STK_SAY.phase }; });
  const press = async p => { await p.evaluate(() => [...document.querySelectorAll('.sum-hello')].filter(x => x.getClientRects().length)[0].click()); await p.waitForFunction(() => STK_SAY.phase === 'listen' || STK_SAY.phase === 'idle', null, { timeout: 5000 }); };
  const runs = p => p.evaluate(() => questRuns(CURP).filter(r => /^QG/.test(r.q)).map(r => questState(r).status));
  try {
    await Promise.all([
      (async () => {
        const p = await open(); let s = await see(p); ok(!s.q, 'no quest, no ring: ' + s.q);
        await bring(p); s = await see(p);
        ok(s.q === 'new' && /47, 181, 132/.test(s.shadow) && s.anim === 'qringin', 'a waiting quest turns the ring green: ' + s.shadow);
        ok(s.tip === 'A new quest is here. Press to hear it.' && /new quest/.test(s.label), 'and the hover says so: ' + s.tip);
        for (const t of ['FIELD', 'RITUAL', 'KNOW']) { await p.evaluate(t => { setTab(TAB[t]); render(); }, t); s = await see(p); ok(s.q === 'new', 'green on ' + t); }
        /* on the Story page the ring is the secret panel's (ui/secret.js, tests/secretpanel.js) */
        const green = () => p.evaluate(async () => { setTab(TAB.STORY); render(); await new Promise(r => setTimeout(r, 2000)); return document.querySelectorAll('svg.sxr circle[stroke="#2FB584"]').length; });
        const lit = await green(); ok(lit === 1, 'and round SeaQ on the Story page: ' + lit + ' ring');
        await p.evaluate(() => { setTab(TAB.KNOW); render(); }); s = await see(p);
        const at = s.tab; await press(p); s = await see(p);
        ok(s.tab === at && /^You have a new quest\. Slay the Stickler\. You.re one release from taking the Stickler.s power away\./.test(s.said.join(' ')) && /Do you want to run a side quest\?$/.test(s.said.join(' ')) && s.phase === 'listen', 'a press says it where they are and asks: ' + s.said.join(' ').slice(0, 90));
        ok((await runs(p)).length === 0, 'nothing is kept before an answer');
        await p.evaluate(() => fieldSayHeard('what is that')); s = await see(p); ok((await runs(p)).length === 0 && /Do you want to run a side quest\?$/.test(s.said.join(' ')), 'anything else is answered by the line and the ask again');
        await p.evaluate(() => fieldSayHeard('add it to my ritual')); await p.waitForTimeout(100); s = await see(p);
        ok((await runs(p)).join() === 'accepted' && /Added to your ritual/.test(s.said.join(' ')), 'add to my ritual saves it: ' + (await runs(p)).join() + ' ' + s.said.slice(-2).join(' '));
        ok(!s.q, 'and the ring is plain again'); const off = await green(); ok(off === 0, 'on the Story page too: ' + off); ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        const p = await open(); await bring(p); await press(p);
        await p.evaluate(() => fieldSayHeard('stop')); let s = await see(p);
        ok((await runs(p)).length === 0 && s.q === 'told' && s.anim === 'none' && /wait for you/.test(s.said.join(' ')), 'stop leaves it, the ring stays green and still: ' + JSON.stringify([s.q, s.anim]));
        await p.evaluate(() => { __said.length = 0; }); await press(p); s = await see(p);
        ok(s.said.length > 0 && !/new quest/.test(s.said.join(' ')), 'the next press talks about the page: ' + s.said.join(' ').slice(0, 60));
        await p.evaluate(() => { stkSayIdle(); QRING.told = ''; questRingPaint(); }); await press(p);
        await p.evaluate(() => fieldSayHeard('not now')); await p.waitForTimeout(100); s = await see(p);
        ok((await runs(p)).join() === 'declined' && !s.q, 'not now rests it and the ring goes: ' + (await runs(p)).join());
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        const p = await open(); await bring(p); await press(p); await p.evaluate(() => fieldSayHeard('release it now')); await p.waitForTimeout(600);
        const r = await p.evaluate(() => ({ open: RUN.open, sel: (RUN.plan || []).length, own: RUN.log }));
        ok((await runs(p)).join() === 'active' && r.open, 'release it now takes it and opens the release on its places: ' + JSON.stringify([await runs(p), r.open, r.sel]));
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        /* A NEW PERSON, AND NOTHING STUBBED IN THE QUEST ENGINE. The ring could
           never light for them: a quest only waited once a main one was taken */
        const p = await open(); let s = await see(p); ok(!s.q, 'a new person, no release: no ring');
        await p.evaluate(() => { rcptWrite(CURP, { id: 'release_first01', pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [W[0].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }); FS.up = true; FS.pid = CURP.id; render(); });
        s = await see(p); ok(!s.q, 'the first visit card is still up: no quest is put beside it');
        await p.evaluate(() => { fsClose(); setTab(TAB.STORY); render(); }); await p.waitForSelector('.sxp', { timeout: 15000 });
        const c = await p.evaluate(() => [...document.querySelectorAll('.sxp, .rvp [data-rv]')].map(x => ((x.querySelector('.sxp-spot') || x).getAttribute('aria-label') || '') + ' ' + x.innerText.replace(/\s+/g, ' ').trim()));
        ok(c.length === 1 && /Main quest/.test(c[0]) && /Keep your word to yourself/.test(c[0]) && !/Side quest/.test(c[0]), 'the panel, once, and it says Main quest: ' + (c[0] || '').slice(0, 70));
        await p.evaluate(() => { setTab(TAB.FIELD); render(); }); s = await see(p); ok(s.q === 'new', 'one release and the card gone: the ring is green, ' + s.q);
        const main = () => p.evaluate(() => questRuns(CURP).filter(r => r.q === 'QU004').map(r => questState(r).status));
        await press(p); s = await see(p); ok(/^You have a new quest\. Keep your word to yourself\./.test(s.said.join(' ')), 'SeaQ says it: ' + s.said.join(' ').slice(0, 60));
        await p.evaluate(() => fieldSayHeard('not now')); await p.waitForTimeout(100); ok((await main()).length === 0 && !(await see(p)).q && await p.evaluate(() => questRested(CURP, 'QU004')), 'not now rests it a week: nothing turned down, and the ring goes');
        /* the week over and a new visit, so the no can be asked for */
        await p.evaluate(() => { stkSayIdle(); delete secretRow(CURP, 'q:QU004').w; delete QST_RESTED[CURP.id]; QRING.told = ''; questRingPaint(); }); await press(p); await p.evaluate(() => fieldSayHeard('no')); await p.waitForTimeout(100);
        s = await see(p); ok((await main()).join() === 'declined' && !s.q, 'no is final: ' + (await main()).join());
        await p.evaluate(() => { rcptWrite(CURP, { id: 'release_second1', pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [W[1].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }); render(); });
        ok(!(await see(p)).q && (await p.evaluate(() => questDue(CURP).length)) === 0, 'and a later release does not bring it back');
        await p.evaluate(() => { setTab(TAB.INTAKE); if (AV.sub !== 'quest') avSub('quest'); render(); }); ok(!/Do you wish to take it/.test(await p.evaluate(() => document.querySelector('[data-qcard="main"]').textContent)), 'nor does the quest page ask again');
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
