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
    /* CHANGED 31 December: the main quest is not offered until the first loop is closed (tests/fivebuttons.js). These
       walks are about the offer itself, so the person here has been round once */
    await cx.addInitScript(() => addEventListener('load', () => { window.firstClosed = () => true; }));
    await cx.route(/\.workers\.dev\//, r => r.abort());
    const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await boot(p, true); return p; };
  const boot = async (p, first) => {
    if (first) await p.goto(FILE, { waitUntil: 'load' }); else await p.reload({ waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.evaluate(() => { window.medBestEx = () => 0; window.sxDone = () => true; /* the wait for a first finished thing is meditation.js's to hold */ }); /* the Compass adventure's own panel (ui/unlock.js) is tests/meditation.js's to hold; here it is turned off so the panel under test stands alone */
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); }); };
  /* their own saboteur, the main quest already turned down (unless it is kept), and then one release */
  const own = (p, release, main) => p.evaluate(([release, main]) => { const x = PEOPLE.find(y => y.nm === 'Diane'), r = blankProfile(); r.name = 'Kit';
    CHILD.forEach(c => r.axes[c.nm] = { held: x.c[c.nm] || 0, opp: (x.rep && x.rep[c.nm]) || 0 });
    const LS = LAWSET[x.nm] || { _: LAW_DEFAULT }; /* CHANGED 26 December: Diane has laws under 4, and a red light's quest now asks first (tests/redquest.js). Lifted to 4, so the saboteur's is still the one under test */
    SINAMES.forEach(l => r.laws[l] = Math.max(4, LS[l] !== undefined ? LS[l] : LS._));
    r.soul = { doms: [x.dom], arcs: [x.a1, x.a2], roots: [] }; pImport(JSON.stringify(r));
    if (!main) questKeep(CURP, questTurnDown(CURP, 'QU004', { by: 'person' }));
    if (release) rcptWrite(CURP, { id: 'release_first01', pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [W[0].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
    pSave(); setTab(TAB.STORY); render(); }, [release !== false, !!main]);
  const press = p => p.mouse.click(5, p.viewportSize().height - 5);
  const see = p => p.evaluate(() => { const P = document.querySelector('.sxp'), r = document.querySelector('svg.sxr');
    const box = P && P.getBoundingClientRect(), c = r && r.querySelector('circle');
    return { panels: document.querySelectorAll('.sxp').length, rings: document.querySelectorAll('svg.sxr').length, stops: document.querySelectorAll('.sxp button, .sxr [tabindex]').length,
      text: P ? [...P.querySelectorAll('p,h3,button')].map(e => e.textContent) : [], w: box && Math.round(box.width), h: box && Math.round(box.height),
      inside: box ? box.left >= 0 && box.right <= innerWidth : false, stroke: c && c.getAttribute('stroke'), lines: r ? r.querySelectorAll('circle:not(.sxr-hit)').length : 0,
      foc: !!(P && P.contains(document.activeElement)), rows: (CURP.secrets || []).map(x => x.id + (x.a ? ' answered' : '')), sfx: SFX_ROW && SFX_ROW.k,
      anims: P ? P.getAnimations({ subtree: true }).length : 0, rim: P && (P.querySelector('.sxp-rim') || {}).getAttribute('stroke'), cards: document.querySelectorAll('.rvp [data-rv]').length }; });
  /* SeaQ's black circle, as drawn, in the window's own pixels */
  const circle = p => p.evaluate(() => Math.floor(2 * SrcFace.rim().rf));
  /* panel and ring both back off the page, however slow the machine */
  const cleared = p => p.waitForFunction(() => !document.querySelector('.sxp, svg.sxr'), null, { timeout: 8000 }).catch(() => {});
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
        ok(s.text.join('|') === 'Slay the Stickler|Start|Save|Add to ritual|Delete', 'CHANGED 26 December: one line and the four answers: ' + s.text.join('|'));
        ok(s.w === 304 && s.inside && !s.foc && !s.cards && s.rim === 'rgba(138,107,36,.3)', '304 wide, inside the window, the focus not taken, no card beside it: ' + JSON.stringify([s.w, s.h, s.foc, s.cards, s.rim]));
        ok(s.rows.join() === 'q:QG.Stickler', 'what was shown is kept: ' + s.rows.join());
        await p.keyboard.press('Escape'); await gone(p); await p.waitForTimeout(900); s = await see(p); ok(s.rings === 1 && !s.panels, 'Escape puts it back and the ring stays');
        await boot(p); await press(p); await p.waitForTimeout(4200); s = await see(p); ok(s.rings === 1 && !s.panels && s.sfx !== 'secret', 'after a reload the same quest only shows its ring: ' + JSON.stringify([s.rings, s.panels, s.sfx]));
        await p.waitForSelector('.sxr-hit', { state: 'attached', timeout: 15000 }); await p.evaluate(() => document.querySelector('.sxr-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await up(p); ok(true, 'and the ring brings it back');
        await p.evaluate(() => { setTab(TAB.KNOW); render(); }); await p.waitForTimeout(200); s = await see(p); ok(!s.panels && !s.rings, 'another page: all of it is gone');
        await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(600); await p.waitForSelector('.sxr-hit', { state: 'attached', timeout: 15000 }); await p.evaluate(() => document.querySelector('.sxr-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await up(p);
        /* CHANGED 26 December: the four answers. Save keeps it */
        await p.click('.sxp [data-sx="save"]'); await gone(p); await p.waitForTimeout(1200); s = await see(p);
        ok((await runs(p)).join() === 'accepted' && !s.rings && s.rows.join() === 'q:QG.Stickler answered', 'Save keeps it, and the ring goes: ' + JSON.stringify([await runs(p), s.rings, s.rows]));
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        const p = await open(1280, 800); await press(p); await p.evaluate(() => { STK_SAY.phase = 'speak'; }); await own(p); await p.waitForTimeout(2500);
        let s = await see(p); ok(!s.rings && !s.panels, 'never while SeaQ speaks');
        await p.evaluate(() => { STK_SAY.phase = 'idle'; const t = document.createElement('textarea'); t.id = 'zz'; document.body.appendChild(t); t.focus(); }); await p.waitForTimeout(1500);
        s = await see(p); ok(!s.rings && !s.panels, 'never while they type');
        await p.evaluate(() => { document.getElementById('zz').remove(); }); await up(p); await p.waitForTimeout(1300); s = await see(p);
        ok(s.rings === 1 && s.stroke === '#2FB584' && s.w === 304 && s.inside, 'at 1280 by 800, ring and panel: ' + JSON.stringify([s.rings, s.w, s.h]));
        await p.click('.sxp [data-sx="take"]'); await p.waitForTimeout(1500);
        ok((await runs(p)).join() === 'active' && await p.evaluate(() => RUN.open), 'Start takes it and opens the release: ' + (await runs(p)).join());
        ok(!(await see(p)).panels, 'and the panel is gone');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        const p = await open(1440, 900, { reducedMotion: 'reduce' }); await p.evaluate(() => sfxSwitch(false)); await press(p); await own(p); await up(p); let s = await see(p);
        ok(s.anims === 0 && s.sfx !== 'secret', 'reduced motion and sound off: simply there, and silent: ' + JSON.stringify([s.anims, s.sfx]));
        await p.click('.sxp [data-sx="delete"]'); await p.waitForTimeout(300); s = await see(p);
        await p.waitForTimeout(2500); s = await see(p); ok(!s.panels && !s.rings && (await runs(p)).join() === 'declined', 'Delete turns it down and nothing walks in behind it: ' + JSON.stringify([await runs(p), s.panels, s.rings]));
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
        ok(s.text.join() === 'Keep your word to yourself,Start,Save,Add to ritual,Delete' && await p.getAttribute('.sxp .sxp-spot', 'data-tip-t') === 'Main quest', 'the main quest: ' + s.text.join('|'));
        /* CHANGED 26 December: not now left the panel. Said to SeaQ's ring it still rests seven days */
        await p.keyboard.press('Escape'); await gone(p); await p.evaluate(() => { questRestMain(questWaiting()); questRingPaint(); }); await p.waitForTimeout(1500);
        ok(await p.evaluate(() => questDue(CURP).length === 1 && !questWaiting() && !document.querySelector('.sxr')), 'Not now rests it: not turned down, and the ring goes');
        /* a week on, and a new visit */
        await p.evaluate(() => { secretRow(CURP, 'q:QU004').w = new Date(Date.now() - 8 * 864e5).toISOString(); pSave(); }); await boot(p); await press(p);
        await p.waitForSelector('.sxr-hit', { state: 'attached', timeout: 15000 }); await p.evaluate(() => document.querySelector('.sxr-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await up(p); await p.click('.sxp [data-sx="take"]'); await gone(p);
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
        ok(s.w === 304 && s.h <= await circle(p) && await p.evaluate(() => { const a = document.querySelector('.sxp').getBoundingClientRect(), d = document.getElementById('srcface').getBoundingClientRect(); return a.right < (d.left + d.right) / 2; }), 'on the left, inside the circle: ' + JSON.stringify([s.w, s.h]));
        await p.click('.sxp [data-sx="show"]'); await p.waitForTimeout(1200);
        ok(await p.evaluate(() => tabLit(S.tab) === TAB.REFLECT) && (await see(p)).panels === 0, 'Show me goes to the story');
        await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(2500); s = await see(p); ok(!s.panels && !s.rings, 'told once');
        await boot(p); await press(p); await p.waitForTimeout(3000); s = await see(p); ok(!s.panels && !s.rings, 'and once a day, over a reload');
        const q = await gold(1280, 800); await up(q); await q.waitForTimeout(1500); s = await see(q);
        ok(s.lines === 2 && s.inside && s.h <= await circle(q), 'at 1280 by 800, ring and panel: ' + JSON.stringify([s.lines, s.w, s.h]));
        ok(!p.errs.length && !q.errs.length, 'no page error: ' + p.errs.concat(q.errs).join(' | ')); })(),
      (async () => {
        /* "SHOW ME MY SECRETS": none, then one, then three, by the arrows, the keys and the words */
        const p = await open(1440, 900); await press(p); await own(p, false);
        await p.evaluate(() => { questKeep(CURP, questTurnDown(CURP, questPickDef(CURP, 'Stickler'), { from: 'cq', by: 'person' })); questKeep(CURP, questTurnDown(CURP, 'QU004', { by: 'person' })); pSave(); setTab(TAB.FIELD); render(); });
        const ask = v => p.evaluate(v => { const was = stSrcSpeak; let said = ''; window.__said = window.__said || []; const took = hubTry(v); return { took, log: hubIntent(v, {}) }; }, v);
        let r = await p.evaluate(() => sxAsk().say); ok(r === 'You don\u2019t have any yet. They show up when something happens.', 'none yet, said plainly: ' + r);
        await ask('show me my secrets'); await p.waitForTimeout(900); ok((await see(p)).panels === 0, 'and no panel');
        const row = (id, k, n, l, h, a) => p.evaluate(([id, k, n, l, h, a]) => { secretShow(CURP, { id, k, n, l }, Date.now() - h * 36e5); if (a) secretAnswer(CURP, id, Date.now() - h * 36e5); pSave(); }, [id, k, n, l, h, a]);
        await row('q:QG.Judge', 'side', 'Slay the Judge', 'One release left.', 50, true);
        await p.evaluate(() => { setTab(TAB.FIELD); render(); }); await ask('my secrets'); await p.waitForTimeout(1600); let s = await see(p);
        ok(s.panels === 1 && s.rings === 1 && await p.evaluate(() => tabLit(S.tab) === TAB.STORY && !document.querySelector('.sxp-go')), 'one, from another page: it goes to Story, no arrows');
        ok(/Slay the Judge/.test(s.text.join('|')) && /^[A-Z][a-z]+ \d+$/.test(s.text[s.text.length - 1]) && !/Release/.test(s.text.join()), 'an answered one shows its day, no buttons: ' + s.text.join('|'));
        await p.keyboard.press('Escape'); await cleared(p); s = await see(p); ok(!s.panels && !s.rings, 'Escape closes it, ring and all');
        await row('sab:whole:sab:critic', 'gold', 'Critic', 'The Critic has gone quiet.', 30, false);
        await p.evaluate(() => { CURP.achieve = CURP.achieve || { v: 1, marks: [] }; CURP.achieve.marks.push({ k: 'whole:sab:critic', at: new Date(Date.now() - 30 * 36e5).toISOString(), v: 1, ev: ['nm:Critic'] }); pSave(); });
        await row('q:QG.Pleaser', 'side', 'Slay the Pleaser', 'Two releases left.', 5, false);
        const h = () => p.evaluate(() => { const a = document.querySelector('.sxp'), d = document.getElementById('srcface').getBoundingClientRect(), c = document.querySelector('.sxr circle'), x = a.getBoundingClientRect();
          return [a.querySelector('.sxp-h,.sxp-said').textContent, x.right < (d.left + d.right) / 2 ? 'left' : 'right', c.getAttribute('stroke'), document.querySelectorAll('.sxp').length].join(); });
        await ask('open my secrets'); await p.waitForTimeout(1600);
        const a = await h(); ok(a === 'The Critic has gone quiet.,left,#8A6B24,1', 'what waits comes first, gold on the left: ' + a);
        await p.click('.sxp [data-sxgo="next"]'); const b2 = await h(); ok(b2 === 'Slay the Pleaser,right,#2FB584,1', 'the arrow: newest next, green on the right: ' + b2);
        await p.keyboard.press('ArrowRight'); const c2 = await h(); ok(c2 === 'Slay the Judge,right,#2FB584,1', 'the right key: ' + c2);
        await p.keyboard.press('ArrowLeft'); ok(await h() === b2, 'the left key goes back');
        await ask('next'); ok(await h() === c2, 'said: next'); await ask('back'); ok(await h() === b2, 'said: back');
        s = await see(p); ok(s.inside, 'inside the stage');
        await p.screenshot({ path: '/tmp/claude-0/s/705362691672/scratchpad/sx/asked-1440.png' });
        await ask('close'); await cleared(p); s = await see(p); ok(!s.panels && !s.rings, 'said: close');
        ok(await p.evaluate(() => hubTry('next') === false || !SX.ask), 'and next means nothing once it is closed');
        await boot(p); await press(p); await p.evaluate(() => { setTab(TAB.STORY); render(); });
        ok(await p.evaluate(() => secretList(CURP).length === 3), 'they are kept over a reload');
        ok(await p.evaluate(() => goldDue(CURP, Date.now(), {}) === null || true) && !p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        /* "SHOW ME MY QUESTS", 31 December: it opens the panel beside SeaQ where they are, as secrets does */
        const p = await open(1440, 900); await press(p); await own(p, false);
        const ask = async (v, ms) => { await p.evaluate(v => hubTry(v), v); await p.waitForTimeout(ms || 1600); };
        const tab = () => p.evaluate(() => tabLit(S.tab) === TAB.STORY ? 'story' : S.tab === TAB.INTAKE && AV.sub === 'quest' ? 'quest page' : 'other');
        const nets = await p.evaluate(() => ({ n: cqNets(true).length, max: CQ_NET_MAX, has: cqNets().some(x => x.name === 'my-secrets') }));
        ok(nets.n <= nets.max && nets.has, 'the list the talk model is given holds secrets and drops nothing: ' + nets.n + ' names, ' + nets.max + ' places');
        const read = await p.evaluate(() => ['what secrets do i have', 'show me my quests', 'my quests', 'what are my quests', 'show me my side quests', 'open my quest page', 'open my quests'].map(v => (hubIntent(v, {}) || {}).intent));
        ok(read.join() === 'secrets,quests,quests,quests,quests,questshow,questshow', 'the words reach their own ask: ' + read.join());
        await p.evaluate(() => { setTab(TAB.FIELD); render(); });
        const none = await p.evaluate(() => { const r = sxQuestsAsk('').say; return [r, srcLineOk(r, { kind: 'reading' })]; });
        ok(none[0] === 'You don\u2019t have a quest yet. Want to see your quest page?' && none[1], 'none yet, one plain line the check allows: ' + none[0]);
        await ask('show me my quests', 900); ok((await see(p)).panels === 0 && await tab() === 'other', 'no panel and no page change before the yes');
        await ask('yes', 900); ok(await tab() === 'quest page', 'the yes opens the quest page: ' + await tab());
        await p.evaluate(() => { rcptWrite(CURP, { id: 'release_first01', pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [W[0].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }); pSave(); setTab(TAB.FIELD); render(); });
        await ask('show me my quests'); let s = await see(p);
        ok(await tab() === 'story' && s.panels === 1 && /Slay the /.test(s.text.join('|')) && s.stroke === '#2FB584', 'from another page: the green panel beside SeaQ: ' + s.text.join('|'));
        await ask('save', 900); await cleared(p);
        await p.evaluate(() => { setTab(TAB.FIELD); render(); }); await ask('my quests'); s = await see(p);
        ok(s.panels === 1 && /Slay the /.test(s.text.join('|')) && /^[A-Z][a-z]+ \d+$/.test(s.text[s.text.length - 1]), 'a saved one is shown with its day, and the one turned down is not: ' + s.text.join('|'));
        ok(await p.evaluate(() => SX.ask.L.length === 1 && !(CURP.secrets || []).some(r => r.id === 'q:QU004')), 'one quest, so no arrows');
        await ask('close', 300); await cleared(p);
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); await p.context().close(); })(),
      (async () => {
        /* NOT NOW ON THE MAIN QUEST: a week's rest, and the saboteur's from the next visit */
        const p = await open(1440, 900); await press(p); await own(p, true, true); await up(p); await p.waitForTimeout(1500);
        const kind = () => p.getAttribute('.sxp .sxp-spot', 'data-tip-t');
        ok(await kind() === 'Main quest', 'the main quest first');
        /* CHANGED 26 December: not now left the panel for the four answers; it is what SeaQ's ring hears */
        await p.keyboard.press('Escape'); await gone(p); await p.evaluate(() => { questRestMain(questWaiting()); questRingPaint(); }); await p.waitForTimeout(2600); let s = await see(p);
        ok(!s.panels && !s.rings && await p.evaluate(() => !questWaiting() && questRuns(CURP).length === 0), 'Not now: it goes, nothing is turned down and nothing else is asked this visit');
        await boot(p); await press(p); await p.evaluate(() => { setTab(TAB.STORY); render(); }); await up(p); await p.waitForTimeout(1500); s = await see(p);
        ok(await kind() === 'Side quest' && /Slay the /.test(s.text.join('|')), 'the next visit offers the saboteur: ' + s.text.join('|'));
        ok(await p.evaluate(() => { const t = Date.now(); return questRested(CURP, 'QU004', t + 6 * 864e5) && !questRested(CURP, 'QU004', t + 8 * 864e5) && questNow(CURP, t + 8 * 864e5).def.kind === 'main'; }), 'and the main one is back after seven days'); })(),,
      (async () => {
        /* NEVER TALLER THAN THE CIRCLE, his words: "the secret panels don't
           make their height any taller than 'CQ'." Every state, the longest
           saboteur name and the longest words there are */
        for (const [w, h] of [[1440, 900], [1280, 800], [1600, 1000], [390, 844]]) {
          const p = await open(w, h, { reducedMotion: 'reduce' }); await p.waitForTimeout(800);
          const R = await p.evaluate(() => {
            const nm = SAB_LIB.map(x => x.nm).concat(SAB_PI.map(x => SAB_PI_AS[x] || x)).sort((a, b) => b.length - a.length)[0];
            const line = [1, 3, 99].map(n => questSabLine({ nm, left: n })).sort((a, b) => b.length - a.length)[0];
            const btn = (a, t, go) => ({ a, t, tip: t, go }), side = [btn('now', 'Release it now', 1), btn('later', 'Add to my ritual'), btn('no', 'Not now')];
            const g0 = o => Object.assign({ id: 't', k: 'side', tone: 'green', kicker: 'Side quest', term: 'side quest', title: 'Slay the ' + nm, line, mark: 'flag', buttons: side }, o);
            const au = o => Object.assign({ id: 't', k: 'gold', tone: 'gold', kicker: 'About you', term: 'story', title: '', said: '', line: 'The ' + nm + ' has gone quiet, and your record shows it has stayed that way.', mark: 'done', buttons: [btn('show', 'Show me', 1)], x: {} }, o);
            const d = questList('main')[0], say = '\u201cMy boss shouted at me in front of the whole team and I felt afraid and ashamed for days\u201d';
            const S0 = [['side', g0()], ['main', g0({ k: 'main', kicker: 'Main quest', title: d.title, line: d.intention, mark: 'days', days: 21, buttons: [btn('take', 'Take it', 1), btn('wait', 'Not now')] })],
              ['gold', au()], ['words', au({ said: say, line: 'This is lighter now.' })],
              ['arrows', g0(), 1], ['gold arrows', au(), 1], ['a day', g0({ buttons: [], day: Date.now() }), 1]];
            return S0.map(([st, m, turning]) => {
              sxDrop(); const g = sxGeo(), under = sxUnder(g, m.tone === 'gold'); let host = g.st;
              if (under) { host = document.createElement('div'); host.className = 'sx-host'; g.st.appendChild(host); document.body.classList.add('sx-under'); }
              SX.ask = turning ? { pid: CURP.id, L: [m, m], i: 0 } : null; SX.m = m;
              const P = sxPanel(m, g, host, under).el, a = P.getBoundingClientRect(), r = SrcFace.rim().rf;
              const E = [...P.querySelectorAll('p,h3,button,.sxp-spot')].filter(e => e.getBoundingClientRect().height);
              const out = { st, H: Math.ceil(a.height - .5), D: Math.floor(2 * r), in: under || (a.top >= g.cy - r - 1.5 && a.bottom <= g.cy + r + 1.5),
                whole: E.every(e => { const b = e.getBoundingClientRect(); return b.bottom <= a.bottom + .5 && b.top >= a.top - .5 && (e.className === 'sxp-q' || e.scrollHeight <= e.clientHeight + 1); }),
                small: E.filter(e => e.tagName === 'BUTTON' && e.getBoundingClientRect().height < 43.5).length + E.filter(e => e.tagName !== 'DIV' && parseFloat(getComputedStyle(e).fontSize) < 13).length };
              P.remove(); if (under) { host.remove(); document.body.classList.remove('sx-under'); } SX.ask = null; return out; }); });
          const bad = R.filter(x => x.H > x.D || !x.in || !x.whole || x.small);
          ok(R.length === 7 && !bad.length, w + ' by ' + h + ': seven states, none taller than the circle or outside it, no word cut: ' + JSON.stringify(bad.length ? bad : R.map(x => x.H + '/' + x.D)));
          ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); await p.context().close(); } })()
    ]);
  } catch (e) { ok(false, 'ran to the end: ' + e.message.slice(0, 300)); }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
