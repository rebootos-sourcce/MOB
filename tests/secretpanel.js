#!/usr/bin/env node
/* ============================================================
   THE SECRET PANEL, 26 December. node tests/secretpanel.js

   The owner: "a secret panel that gets revealed when something special
   happens ... Not pops up, but just is revealed." Nothing at all, then the
   ring, the chime, a beat, the panel (ui/secret.js). Real Chromium.

        NODE_PATH=<playwright> node tests/secretpanel.js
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
  const open = async (w, h, o) => {
    const cx = await browser.newContext(Object.assign({ viewport: { width: w || 1440, height: h || 900 } }, o || {}));
    await cx.route(/\.workers\.dev\//, r => r.abort());
    const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await boot(p, true); return p; };
  const boot = async (p, first) => {
    if (first) await p.goto(FILE, { waitUntil: 'load' }); else await p.reload({ waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); }); };
  /* their own saboteur, the main quest already turned down, and then one release */
  const own = (p, release) => p.evaluate(release => { const x = PEOPLE.find(y => y.nm === 'Diane'), r = blankProfile(); r.name = 'Kit';
    CHILD.forEach(c => r.axes[c.nm] = { held: x.c[c.nm] || 0, opp: (x.rep && x.rep[c.nm]) || 0 });
    const LS = LAWSET[x.nm] || { _: LAW_DEFAULT }; SINAMES.forEach(l => r.laws[l] = LS[l] !== undefined ? LS[l] : LS._);
    r.soul = { doms: [x.dom], arcs: [x.a1, x.a2], roots: [] }; pImport(JSON.stringify(r));
    questKeep(CURP, questTurnDown(CURP, 'QU004', { by: 'person' }));
    if (release) rcptWrite(CURP, { id: 'release_first01', pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [W[0].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
    pSave(); setTab(TAB.STORY); render(); }, release !== false);
  const press = p => p.mouse.click(5, p.viewportSize().height - 5);
  const see = p => p.evaluate(() => { const P = document.querySelector('.sxp'), r = document.querySelector('svg.sxr');
    const box = P && P.getBoundingClientRect(), c = r && r.querySelector('circle');
    return { panels: document.querySelectorAll('.sxp').length, rings: document.querySelectorAll('svg.sxr').length, stops: document.querySelectorAll('.sxp button, .sxr [tabindex]').length,
      text: P ? [...P.querySelectorAll('p,h3,button')].map(e => e.textContent) : [], w: box && Math.round(box.width), h: box && Math.round(box.height),
      inside: box ? box.left >= 0 && box.right <= innerWidth : false, stroke: c && c.getAttribute('stroke'), lines: r ? r.querySelectorAll('circle:not(.sxr-hit)').length : 0,
      foc: !!(P && P.contains(document.activeElement)), rows: (CURP.secrets || []).map(x => x.id + (x.a ? ' answered' : '')), sfx: SFX_ROW && SFX_ROW.k,
      anims: P ? P.getAnimations({ subtree: true }).length : 0, rim: P && (P.querySelector('.sxp-rim') || {}).getAttribute('stroke'), cards: document.querySelectorAll('.rvp [data-rv]').length }; });
  const up = p => p.waitForSelector('.sxp', { timeout: 15000 });
  const gone = p => p.waitForFunction(() => !document.querySelector('.sxp'), null, { timeout: 5000 });
  const runs = p => p.evaluate(() => questRuns(CURP).filter(r => /^QG/.test(r.q)).map(r => questState(r).status));
  try {
    await Promise.all([
      (async () => {
        const p = await open(); await own(p, false); await press(p); await p.waitForTimeout(1500);
        let s = await see(p); ok(!s.panels && !s.rings && !s.stops && !s.rows.length, 'nothing waiting: no pixels, no focus stop, nothing kept: ' + JSON.stringify([s.panels, s.rings, s.stops]));
        await p.evaluate(() => { rcptWrite(CURP, { id: 'release_first01', pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [W[0].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }); render(); });
        await p.waitForTimeout(700); s = await see(p); ok(s.rings === 1 && !s.panels && s.stroke === '#2FB584' && s.lines === 1, 'first the ring, green and one line: ' + JSON.stringify([s.rings, s.panels, s.stroke]));
        await up(p); await p.waitForTimeout(1300); s = await see(p);
        ok(s.sfx === 'secret', 'the chime, once, before it: ' + s.sfx);
        ok(s.text.join('|') === 'Side quest|Slay the Stickler|You\u2019re one release from taking the Stickler\u2019s power away.|Release it now|Add to my ritual|Not now', 'the words and nothing else: ' + s.text.join('|'));
        ok(s.w === 304 && s.inside && !s.foc && !s.cards && s.rim === 'rgba(138,107,36,.3)', '304 wide, inside the window, the focus not taken, no card beside it: ' + JSON.stringify([s.w, s.h, s.foc, s.cards, s.rim]));
        ok(s.rows.join() === 'q:QG.Stickler', 'what was shown is kept: ' + s.rows.join());
        await p.keyboard.press('Escape'); await gone(p); await p.waitForTimeout(900); s = await see(p); ok(s.rings === 1 && !s.panels, 'Escape puts it back and the ring stays');
        await boot(p); await press(p); await p.waitForTimeout(4200); s = await see(p); ok(s.rings === 1 && !s.panels && s.sfx !== 'secret', 'after a reload the same quest only shows its ring: ' + JSON.stringify([s.rings, s.panels, s.sfx]));
        await p.evaluate(() => document.querySelector('.sxr-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await up(p); ok(true, 'and the ring brings it back');
        await p.evaluate(() => { setTab(TAB.KNOW); render(); }); await p.waitForTimeout(200); s = await see(p); ok(!s.panels && !s.rings, 'another page: all of it is gone');
        await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(600); await p.evaluate(() => document.querySelector('.sxr-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await up(p);
        await p.click('.sxp [data-sx="later"]'); await gone(p); await p.waitForTimeout(1200); s = await see(p);
        ok((await runs(p)).join() === 'accepted' && !s.rings && s.rows.join() === 'q:QG.Stickler answered', 'Add to my ritual saves it, and the ring goes: ' + JSON.stringify([await runs(p), s.rings, s.rows]));
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        const p = await open(1280, 800); await press(p); await p.evaluate(() => { STK_SAY.phase = 'speak'; }); await own(p); await p.waitForTimeout(2500);
        let s = await see(p); ok(!s.rings && !s.panels, 'never while SeaQ speaks');
        await p.evaluate(() => { STK_SAY.phase = 'idle'; const t = document.createElement('textarea'); t.id = 'zz'; document.body.appendChild(t); t.focus(); }); await p.waitForTimeout(1500);
        s = await see(p); ok(!s.rings && !s.panels, 'never while they type');
        await p.evaluate(() => { document.getElementById('zz').remove(); }); await up(p); await p.waitForTimeout(1300); s = await see(p);
        ok(s.rings === 1 && s.stroke === '#2FB584' && s.w === 304 && s.inside, 'at 1280 by 800, ring and panel: ' + JSON.stringify([s.rings, s.w, s.h]));
        await p.click('.sxp [data-sx="now"]'); await p.waitForTimeout(1500);
        ok((await runs(p)).join() === 'active' && await p.evaluate(() => RUN.open), 'Release it now takes it and opens the release: ' + (await runs(p)).join());
        ok(!(await see(p)).panels, 'and the panel is gone');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        const p = await open(1440, 900, { reducedMotion: 'reduce' }); await p.evaluate(() => sfxSwitch(false)); await press(p); await own(p); await up(p); let s = await see(p);
        ok(s.anims === 0 && s.sfx !== 'secret', 'reduced motion and sound off: simply there, and silent: ' + JSON.stringify([s.anims, s.sfx]));
        await p.click('.sxp [data-sx="no"]'); await p.waitForTimeout(300); s = await see(p);
        await p.waitForTimeout(2500); s = await see(p); ok(!s.panels && !s.rings && (await runs(p)).join() === 'declined', 'Not now rests it and nothing walks in behind it: ' + JSON.stringify([await runs(p), s.panels, s.rings]));
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        const p = await open(1280, 620); await own(p); await up(p); await p.waitForTimeout(1300); let s = await see(p);
        ok(s.rings === 1 && s.inside, 'a short window has the ring and the panel: ' + JSON.stringify([s.rings, s.w, s.h]));
        const q = await open(390, 844); await own(q); await up(q); await q.waitForTimeout(1300); s = await see(q);
        ok(s.rings === 1 && s.w === 304 && s.inside && await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'a phone has it under the face, nothing off the side: ' + JSON.stringify([s.w, s.h]));
        ok(!p.errs.length && !q.errs.length, 'no page error: ' + p.errs.concat(q.errs).join(' | ')); })(),
      (async () => {
        /* the main quest: its own kicker, twenty one days round the flag */
        const p = await open(); await p.evaluate(() => { rcptWrite(CURP, { id: 'release_first01', pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [W[0].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }); render(); });
        await up(p); await p.waitForTimeout(1500); const s = await see(p);
        ok(s.text[0] === 'Main quest' && s.text[1] === 'Keep your word to yourself' && s.text.slice(-2).join() === 'Take it,Not now', 'the main quest: ' + s.text.join('|'));
        await p.click('.sxp [data-sx="wait"]'); await gone(p); ok((await p.evaluate(() => questDue(CURP).length)) === 1, 'Not now leaves it waiting');
        await p.evaluate(() => document.querySelector('.sxr-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await up(p); await p.click('.sxp [data-sx="take"]'); await gone(p);
        ok(await p.evaluate(() => questRuns(CURP).some(r => r.q === 'QU004' && questState(r).status !== 'declined')), 'Take it takes it');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        /* THE GOLD ONE, on the left: a story told yesterday, released, and the record moved lighter */
        const gold = async (w, h) => { const p = await open(w, h); await press(p); await own(p, false); await p.evaluate(() => {
          questKeep(CURP, questTurnDown(CURP, questPickDef(CURP, 'Stickler'), { from: 'cq', by: 'person' }));
          const t = new Date(Date.now() - 26 * 36e5).toISOString(); CURP.story.entries.push({ t, text: 'My boss shouted at me and I felt afraid. My throat closed up.', imprints: 1, bands: {} });
          rcptWrite(CURP, { id: 'release_gold0001', pid: CURP.id, t: new Date(Date.now() - 25 * 36e5).toISOString(), origin: 'release', addr: [W[0].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: 5, dq1: 4, entry: t });
          pSave(); setTab(TAB.STORY); render(); }); return p; };
        const p = await gold(1440, 900); await up(p); await p.waitForTimeout(1500); let s = await see(p);
        ok(s.stroke === '#8A6B24' && s.lines === 2 && s.sfx === 'secret', 'gold is two lines, after the chime: ' + JSON.stringify([s.stroke, s.lines, s.sfx]));
        ok(s.text.length === 3 && /^\u201cMy boss shouted at me and I felt afraid/.test(s.text[0]) && s.text[1] === 'This is lighter now.' && s.text[2] === 'Show me', 'their words, one line, one press: ' + s.text.join('|'));
        ok(s.w === 304 && s.h === 444 && await p.evaluate(() => { const a = document.querySelector('.sxp').getBoundingClientRect(), d = document.getElementById('srcface').getBoundingClientRect(); return a.right < (d.left + d.right) / 2; }), 'on the left, 304 by 444: ' + JSON.stringify([s.w, s.h]));
        await p.click('.sxp [data-sx="show"]'); await p.waitForTimeout(1200);
        ok(await p.evaluate(() => tabLit(S.tab) === TAB.REFLECT) && (await see(p)).panels === 0, 'Show me goes to the story');
        await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(2500); s = await see(p); ok(!s.panels && !s.rings, 'told once');
        await boot(p); await press(p); await p.waitForTimeout(3000); s = await see(p); ok(!s.panels && !s.rings, 'and once a day, over a reload');
        const q = await gold(1280, 800); await up(q); await q.waitForTimeout(1500); s = await see(q);
        ok(s.lines === 2 && s.inside && s.h === 368, 'at 1280 by 800, ring and panel: ' + JSON.stringify([s.lines, s.w, s.h]));
        ok(!p.errs.length && !q.errs.length, 'no page error: ' + p.errs.concat(q.errs).join(' | ')); })(),
    ]);
  } catch (e) { ok(false, 'ran to the end: ' + e.message.slice(0, 300)); }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
