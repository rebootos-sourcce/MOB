#!/usr/bin/env node
/* ============================================================
   A RED LIGHT BRINGS A QUEST, 26 December. node tests/redquest.js

   The owner: "if a light goes red, then that gives a new quest." "the user can
   accept it or save it, or like add it to the ritual queue." "Or delete it."
   Real Chromium. SHOTS=<dir> also writes the pictures.

        NODE_PATH=<playwright> node tests/redquest.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const SHOTS = process.env.SHOTS || '';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const open = async (w, h, o) => {
    const cx = await browser.newContext(Object.assign({ viewport: { width: w || 1440, height: h || 900 } }, o || {}));
    await cx.route(/\.workers\.dev\//, r => r.abort());
    const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.evaluate(() => { window.medBestEx = () => 0; }); /* the Compass adventure's own panel (ui/unlock.js) is tests/meditation.js's to hold; here it is turned off so the panel under test stands alone */
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); });
    return p; };
  /* a record with every law at six but the ones named, the main quest out of the way, one release run */
  const own = (p, laws) => p.evaluate(laws => {
    const r = blankProfile(); r.name = 'Kit';
    SINAMES.forEach(l => r.laws[l] = 6); Object.assign(r.laws, laws);
    r.soul = { doms: [0], arcs: [0, 1], roots: [] }; pImport(JSON.stringify(r));
    questKeep(CURP, questTurnDown(CURP, 'QU004', { by: 'person' }));
    rcptWrite(CURP, { id: 'release_first01', pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [W[0].i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
    pSave(); setTab(TAB.STORY); render(); }, laws || { Courage: 2 });
  const press = p => p.mouse.click(5, p.viewportSize().height - 5);
  const up = async p => { await press(p); await p.waitForSelector('.sxp [data-sx="ritual"]', { timeout: 15000 }); await p.waitForTimeout(1500); };
  const gone = p => p.waitForFunction(() => !document.querySelector('.sxp'), null, { timeout: 8000 }).catch(() => {});
  const runs = p => p.evaluate(() => questRuns(CURP).filter(r => /^QL/.test(r.q)).map(r => questState(r).status));
  const due = p => p.evaluate(() => { const x = questWaiting(); return x ? x.def.title : ''; });
  const circle = p => p.evaluate(() => { const b = document.getElementById('srcface').getBoundingClientRect(); return [b.left, b.top, b.width, SrcFace.rim().rf].map(Math.round).join(); });
  try {
    await Promise.all([
      (async () => {
        /* WHEN A LIGHT IS RED */
        const p = await open(); await own(p, {});
        const r = await p.evaluate(() => { const set = (l, v) => { CURP.laws[l] = v; S.law[l] = v === null ? LAW_SEED[l] : v; }; const at = v => { set('Courage', v); return lightsRed(CURP).join(); };
          const out = [at(3.9), at(4), at(0), at(null)];
          set('Courage', 2); set('Justice', 1); out.push(lightsRed(CURP).join());
          out.push(lightsRed(PEOPLE.find(y => y.nm === 'Diane')).join()); return { out, red: typeof LIGHT_RED === 'number' && LIGHT_RED }; });
        ok(r.red === 4 && r.out[0] === 'Courage' && r.out[1] === '' && r.out[2] === 'Courage', 'under 4 is red, 4 is not: ' + JSON.stringify(r.out.slice(0, 3)));
        ok(r.out[3] === '', 'a law never answered is never red');
        ok(r.out[4] === 'Justice,Courage', 'lowest first: ' + r.out[4]);
        ok(r.out[5] === '', 'a worked example has no red light');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        /* THE CIRCLE, THE PANEL, AND START */
        const p = await open(); await own(p, {}); await p.waitForTimeout(1200); const before = await circle(p);
        await p.evaluate(() => { CURP.laws.Courage = 2; S.law.Courage = 2; pSave(); render(); }); await up(p);
        ok(await p.evaluate(() => SrcFace.red().join() === 'Courage'), 'the red light is on SeaQ\u2019s circle');
        ok(await circle(p) === before, 'and the circle has not moved or changed size: ' + before + ' / ' + await circle(p));
        if (SHOTS) await p.screenshot({ path: SHOTS + '/red-1440.png' });
        const s = await p.evaluate(() => { const P = document.querySelector('.sxp'), B = [...P.querySelectorAll('button')];
          return { text: [...P.querySelectorAll('p,h3')].map(e => e.textContent), words: B.map(b => b.textContent).join(), icons: B.every(b => b.querySelector('svg path')),
            w: B.map(b => Math.round(b.getBoundingClientRect().width)), h: B.map(b => Math.round(b.getBoundingClientRect().height)), y: B.map(b => Math.round(b.getBoundingClientRect().top)),
            tall: Math.round(P.getBoundingClientRect().height), disc: Math.floor(2 * SrcFace.rim().rf), scroll: B.some(b => b.scrollWidth > b.clientWidth) }; });
        ok(s.text.join('|') === 'Practice Courage', 'one line of text: ' + s.text.join('|'));
        ok(s.words === 'Start,Save,Add to ritual,Delete' && s.icons, 'four answers, symbol and short word: ' + s.words);
        ok(new Set(s.w).size === 1 && s.h.every(h => h === 44) && s.y[0] === s.y[1] && s.y[2] === s.y[3] && !s.scroll, 'even, two by two, a finger high: ' + JSON.stringify([s.w, s.h, s.y]));
        ok(s.tall <= s.disc, 'never taller than the circle: ' + s.tall + ' of ' + s.disc);
        await p.focus('.sxp [data-sx="take"]'); await p.keyboard.press('Enter'); await gone(p);
        ok((await runs(p)).join() === 'active' && await due(p) === '', 'Start by keyboard takes it, one side quest at a time: ' + (await runs(p)).join());
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        /* SAVE, THE SAVED LIST, AND DELETE FROM IT */
        const p = await open(); await own(p); await up(p); await p.click('.sxp [data-sx="save"]'); await gone(p); await p.waitForTimeout(1500);
        ok((await runs(p)).join() === 'accepted' && !await p.evaluate(() => !!document.querySelector('svg.sxr')), 'Save keeps it, with no ring');
        await p.evaluate(() => { setTab(TAB.INTAKE); avSub('quest'); render(); });
        ok(await p.evaluate(() => { CURP.laws.Justice = 1; S.law.Justice = 1; const none = !questNow(CURP, Date.now() + 40 * 864e5); CURP.laws.Justice = 6; S.law.Justice = 6; return none; }), 'a saved one still holds the one side place');
        const list = () => p.evaluate(() => { const L = document.querySelector('[data-qcard="saved"]'); return L ? [...L.querySelectorAll('button')].map(b => b.textContent).join() : ''; });
        ok(await list() === 'Practice Courage', 'the quest page has it in Saved: ' + await list());
        ok(await p.evaluate(() => !document.querySelector('[data-qcard="side"] [data-qact="resume"], [data-qcard="side"] .qst-t')), 'and not on the side card as well');
        await p.click('[data-qcard="saved"] [data-qact="saved"]');
        ok(await list() === 'Practice Courage,Start,Add to ritual,Delete', 'it opens when pressed: ' + await list());
        if (SHOTS) await p.screenshot({ path: SHOTS + '/saved-1440.png' });
        await p.click('[data-qcard="saved"] [data-qact="sdelete"]');
        ok((await runs(p)).join() === 'cancelled' && await list() === '', 'Delete takes it off the list: ' + (await runs(p)).join());
        ok(await p.evaluate(() => !questNow(CURP, Date.now() + 40 * 864e5)), 'and that light never offers it again');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        /* ADD TO RITUAL, by the ritual queue's own writer */
        const p = await open(); await own(p); await up(p);
        const was = await p.evaluate(() => ritPlans().length);
        await p.click('.sxp [data-sx="ritual"]'); await gone(p);
        const now = await p.evaluate(() => ritPlans().length);
        ok(now === was + 1 && (await runs(p)).join() === 'accepted', 'a ritual is written and the quest is kept: ' + JSON.stringify([was, now, await runs(p)]));
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        /* DELETE, AND A REFUSED SAVE */
        const p = await open(); await own(p, { Courage: 2, Justice: 3 }); await up(p);
        await p.evaluate(() => { window.__set = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new Error('full'); }; });
        await p.click('.sxp [data-sx="delete"]'); await p.waitForTimeout(400);
        const bad = await p.evaluate(() => ({ up: !!document.querySelector('.sxp'), said: document.body.textContent.includes('That did not save. Nothing changed.'), runs: questRuns(CURP).filter(r => /^QL/.test(r.q)).length }));
        ok(bad.up && bad.said && bad.runs === 0, 'a refused save says so and nothing changes: ' + JSON.stringify(bad));
        await p.evaluate(() => { Storage.prototype.setItem = window.__set; });
        await p.click('.sxp [data-sx="delete"]'); await gone(p); await p.waitForTimeout(1500);
        ok((await runs(p)).join() === 'declined' && !await p.evaluate(() => !!document.querySelector('.sxp, svg.sxr')), 'Delete turns it down, and nothing walks in behind it');
        ok(await p.evaluate(() => questNow(CURP, Date.now() + 40 * 864e5).def.title === 'Practice Justice'), 'a day on, only another red light may ask');
        ok(await p.evaluate(() => { CURP.laws.Justice = 6; S.law.Justice = 6; return !questNow(CURP, Date.now() + 40 * 864e5); }), 'and Courage never again');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        /* BY VOICE, on the panel and on SeaQ's ring */
        const p = await open(); await own(p);
        const said = await p.evaluate(() => { const of = k => questSaid(k);
          return { take: ['start', 'start it', 'take it', 'yes start it', 'let\'s do it'].map(of), save: ['save it', 'save that for later', 'keep it', 'save it please'].map(of),
            ritual: ['add it to my ritual', 'add to ritual', 'put it in my rituals', 'add that to the queue'].map(of), del: ['delete it', 'delete that', 'get rid of it', 'remove it'].map(of),
            not: ['delete my account', 'save my story', 'start a release', 'add it up', 'i keep it all inside'].map(of).join('') }; });
        ok(['take', 'save', 'ritual', 'del'].every(k => said[k].every(x => x === (k === 'del' ? 'delete' : k))) && !said.not, 'a few natural ways each: ' + JSON.stringify(said));
        await up(p);
        const d = await p.evaluate(() => { hubTry('delete it'); return { armed: HUB.armed && HUB.armed.kind, runs: questRuns(CURP).filter(r => /^QL/.test(r.q)).length, up: !!document.querySelector('.sxp') }; });
        ok(d.armed === 'sxdel' && d.runs === 0 && d.up, 'said, a delete is asked first: ' + JSON.stringify(d));
        await p.evaluate(() => hubTry('no')); await p.waitForTimeout(600);
        ok((await runs(p)).length === 0, 'a no leaves it');
        await p.evaluate(() => { hubTry('delete it'); }); await p.waitForTimeout(100); await p.evaluate(() => hubTry('yes')); await gone(p);
        ok((await runs(p)).join() === 'declined', 'and a yes deletes it: ' + (await runs(p)).join());
        const ring = async words => { const q = await open(); await own(q); await q.evaluate(w => w.forEach(t => questRingHeard(t)), words); const out = (await runs(q)).join(); await q.close(); return out; };
        ok(await ring(['save it']) === 'accepted', 'on the ring, save it saves');
        ok(await ring(['start it']) === 'active', 'on the ring, start it starts');
        ok(await ring(['add it to my ritual']) === 'accepted', 'on the ring, add it to my ritual');
        ok(await ring(['delete it']) === '' && await ring(['delete it', 'no']) === '' && await ring(['delete it', 'yes']) === 'declined', 'on the ring, delete asks first');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })(),
      (async () => {
        /* THE SAFETY STOP, A PHONE, REDUCED MOTION */
        const p = await open(390, 844, { reducedMotion: 'reduce' }); await own(p); await up(p);
        const s = await p.evaluate(() => { const P = document.querySelector('.sxp'), b = P.getBoundingClientRect();
          return { inside: b.left >= 0 && b.right <= innerWidth, wide: document.documentElement.scrollWidth <= innerWidth, tall: Math.round(b.height), disc: Math.floor(2 * SrcFace.rim().rf),
            h: [...P.querySelectorAll('button')].map(x => Math.round(x.getBoundingClientRect().height)), anims: P.getAnimations({ subtree: true }).length }; });
        ok(s.inside && s.wide && s.tall <= s.disc && s.h.join() === '44,44,44,44' && s.anims === 0, 'on a phone, still, inside the circle height: ' + JSON.stringify(s));
        if (SHOTS) { await p.locator('.sxp').scrollIntoViewIfNeeded(); await p.screenshot({ path: SHOTS + '/red-390.png' }); }
        await p.evaluate(() => { stSafe = () => true; }); await p.waitForTimeout(1500);
        ok(await p.evaluate(() => !lightsShown().length && SrcFace.red().length === 0 && !questWaiting()), 'during the safety stop nothing is red and nothing is asked');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); })()
    ]);
  } catch (e) { ok(false, 'stopped: ' + String(e.message).split('\n')[0]); }
  await browser.close();
  console.log('\nredquest: ' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})();
