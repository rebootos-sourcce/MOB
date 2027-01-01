#!/usr/bin/env node
/* ============================================================
   CQ ANSWERS FROM THE PAGE, 24 December (CQ design D7, T3 and T9).
   node tests/hubreads.js

   "What's my CQ" fell through to a model that cannot see the page. Each figure
   is a card now (engine/cqplug.js), answered with no model from the page's own
   reader. Real Chromium, the network shut. CQ, DQ, the archetypes and what
   is earned are held against what the page itself draws, read out of the
   page; points, laws and the heaviest against the record's own arithmetic.

   THE PAGE     CQ, DQ, archetypes, points, achievements, lowest laws
   NOT SET      a blank record is told so and is given no number
   ONE READER   the notes name the heaviest CQ names
   EVERY PAGE   each page in TABDEF and TABEXTRA opens by its own name, read
                off the tables, and lands where the page's own door lands

   Red first on 6374de7b6: none of the seven asks is answered.

        NODE_PATH=<playwright> node tests/hubreads.js
        ATUNED_FILE=other.html node tests/hubreads.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  let asked = 0; await cx.route(/\.workers\.dev\//, r => { if (/talk\/reply/.test(r.request().url())) asked++; return r.abort(); });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    window.ASK = t => { HUB.log.length = 0; const took = hubTry(t); return { took, line: HUB.log.length ? HUB.log[HUB.log.length - 1].line : '' }; };
    window.GO = async t => { setTab(t); render(); await new Promise(r => setTimeout(r, 250)); }; });
  const say = t => p.evaluate(t => ASK(t), t);
  const num = s => (/(\d+)/.exec(String(s)) || [])[1];

  for (const who of [2, 6, 9]) {
    g('THE PAGE · worked example ' + who);
    const see = await p.evaluate(async who => {
      loadP(who); render(); const o = {};
      await GO(TAB.SUMMARY); /* the reading is page 4 since 1 January */ document.querySelector('#sumstackl .ss-bar[data-pg="4"]').click(); o.dq = (/Shadow weight is (\d+)%/.exec(document.getElementById('sum').innerText) || [])[1];
      o.stack = document.getElementById('sumstackl').innerText;
      await GO(TAB.RITUAL); o.cq = document.querySelector('.r9-cqv').textContent.trim();
      await GO(TAB.ACHIEVE); o.earned = [...document.querySelectorAll('#ach .ach-ic[data-state="earned"]')].map(e => e.getAttribute('data-tip-k'));
      const h = document.createElement('div'); h.innerHTML = compute().heaviest ? compute().heaviest.k : ''; o.heavy = h.textContent.replace(/\s*\([^)]*\)/g, '').toLowerCase();
      o.points = pointsRead(CURP, Date.now()).n;
      const v = SINAMES.filter(lawIn).map(x => [x, lawNow(x)]).sort((a, b) => a[1] - b[1]); o.lawMin = v[0][0]; o.lawTie = v[3] && v[0][1] === v[3][1];
      await GO(TAB.STORY); return o; }, who);
    const cq = await say("what's my CQ"), dq = await say('what is my DQ'), ar = await say("what's my archetype"), pt = await say('how many points do I have');
    const ac = await say('what have I achieved'), lw = await say('what are my lowest laws'), dg = await say('how am I doing'), hv = await say('what is heaviest');
    ok(see.cq && num(cq.line) === see.cq && /percent/.test(cq.line), 'CQ is the ' + see.cq + ' the Ritual page draws: ' + cq.line);
    ok(see.dq && num(dq.line) === see.dq && /percent/.test(dq.line), 'DQ is the ' + see.dq + ' the Summary prints: ' + dq.line);
    const nm = (/first archetype is (\w[\w ]*?), and your second is (\w[\w ]*)\./.exec(ar.line) || []).slice(1);
    ok(nm.length === 2 && nm.every(x => see.stack.indexOf(x) >= 0), 'the archetypes are the two on the Summary: ' + ar.line);
    ok(num(pt.line) === String(see.points), 'points are the record\'s ' + see.points + ': ' + pt.line);
    ok(see.earned.length > 0 && see.earned.filter(x => ac.line.indexOf(x) >= 0).length === Math.min(3, see.earned.length)
      && (see.earned.length <= 3 || ac.line.indexOf((see.earned.length - 3) + ' more') > 0), 'what is earned is what the Achievements page lights, ' + see.earned.length + ': ' + ac.line);
    ok(see.lawTie ? /tie/.test(lw.line) : lw.line.indexOf(see.lawMin) >= 0, 'the lowest law is ' + see.lawMin + ': ' + lw.line);
    ok(dg.line.indexOf('DQ is ' + see.dq + ' percent') >= 0 && dg.line.indexOf(see.points + ' point') >= 0, 'how am I doing is the same DQ and points: ' + dg.line);
    ok(hv.line.toLowerCase().indexOf(see.heavy) >= 0, 'the heaviest is the page\'s own, ' + see.heavy + ': ' + hv.line);
    const note = await p.evaluate(() => { const L = compute().carrying.filter(x => x.cf); const was = CURP.story; /* only a feeling he named himself is in the notes, 24 December */ CURP.story = { entries: [{ t: '2026-12-01T10:00:00Z', text: 'I feel ' + L[0].cf.toLowerCase() + '.' }] }; const b = srcPersonBriefNow({ names: [], emails: [], ids: [] }, ''); CURP.story = was; return { cf: L[0].cf, t: (/Heaviest feelings: [^.]*\./.exec(b ? b.text : '') || [''])[0] }; });
    ok(note.t.toLowerCase().indexOf('heaviest feelings: ' + note.cf.toLowerCase()) === 0, 'and the notes start at the same address\'s feeling, ' + note.cf + ': ' + note.t);
  }

  g('NOT SET · a blank record is given no number');
  await p.evaluate(async () => { loadP(0); render(); await GO(TAB.STORY); });
  for (const t of ["what's my CQ", 'what is my DQ', 'what are my lowest laws', "what's my archetype", 'how am I doing']) {
    const r = await say(t); ok(r.took && /not set yet/.test(r.line) && !/\d/.test(r.line), '"' + t + '": ' + r.line); }
  for (const t of ['how many points do I have', 'what have I achieved']) {
    const r = await say(t); ok(r.took && /have (no points|earned no achievement) yet/.test(r.line), '"' + t + '": ' + r.line); }

  g('EVERY PAGE · by the name on its door, read off TABDEF and TABEXTRA');
  /* a page behind a switch has no tab while the switch is off, so CQ does not open it either */
  {
    const r = await p.evaluate(() => { pracSwitch(false); setTab(TAB.STORY); render(); const T = TABDEF.filter(x => x.k === TAB.PRACTITIONER)[0];
      const tab = document.querySelector('#tabbar .tabgrp[data-sec="practitioner"]'), a = ASK('open ' + T.nm); const o = { a, nm: T.nm, stay: S.tab === TABREAL(TAB.STORY), hid: !!tab && tab.style.display === 'none' }; pracSwitch(true); setTab(TAB.STORY); return o; });
    ok(r.hid && r.stay && r.a.took && r.a.line === r.nm + ' is off. Turn on Practitioner mode in your profile.', 'with the switch off "open ' + r.nm + '" opens nothing and says where the switch is: ' + JSON.stringify(r));
  }
  const pages = await p.evaluate(() => TABDEF.concat(Object.keys(TABEXTRA).map(k => TABEXTRA[k])).map(T => ({ k: T.k, nm: T.nm })));
  for (const T of pages) {
    const r = await p.evaluate(T => { const far = T.k === TAB.FIELD ? TAB.SUMMARY : TAB.FIELD;
      setTab(far); setTab(T.k); const door = S.tab; setTab(far); const a = ASK('open ' + T.nm);
      const here = S.tab, held = here !== TABREAL(T.k); setTab(TAB.STORY); return { a, door, here, held }; }, T);
    ok(r.a.took && r.here === r.door && (r.held ? r.a.line.indexOf(T.nm + ' is closed') === 0 : r.a.line === 'Here.'), '"open ' + T.nm + '" opens it: ' + r.a.line); }

  g('ONE TRUE THING · from the sky down, on the device, one short thing a turn');
  const STORY = 'My boss moved the deadline again and I said yes like I always do. I am so angry at myself and ashamed that I never say no. My chest gets tight.';
  const mk = (born, story) => p.evaluate(([born, story]) => {
    const o = blankProfile('read'); o.id = 'read' + PROFILES.length; if (born) o.who = { born: { date: born } };
    PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; HUB.armed = null; HUB.read = null; HUB.done = null;
    if (story) { applyStory(story); o.story = { entries: [{ t: '2026-12-30T10:00:00Z', text: story }] }; }
    setTab(TAB.STORY); render(); }, [born, story]);
  const after = () => p.evaluate(() => ({ run: !!(typeof RUN !== 'undefined' && RUN.open), armed: !!HUB.armed, rec: JSON.stringify(CURP) }));
  for (const [nm, born, story, want] of [['a new person', '', '', [/^I can\u2019t read you yet\. Tell me one story/]],
    ['a birth date only', '1990-03-14', '', [/^Astrology says Pisces/, /sun sign also points/, /Tell me one story/]],
    ['one story', '', STORY, [/^A guess: .*\?$/, /You told me about .*ashamed/, /^Do you feel it in your chest\?$/, /as far as I can see/]]]) {
    await mk(born, story); const was = (await after()).rec; const heard = [];
    for (const t of ['what do you see in me', 'show me more', 'go on', 'show me more'].slice(0, want.length)) heard.push(await say(t));
    ok(want.every((w, i) => heard[i] && heard[i].took && w.test(heard[i].line)), nm + ': ' + JSON.stringify(heard.map(h => h.line)));
    const z = await after(); ok(!z.run && !z.armed && z.rec === was, nm + ': nothing is started, asked or written'); }
  await mk('', STORY);
  let a = await say('tell me one true thing'), y = await say('yes'), m = await say('show me more');
  ok(a.took && /\?$/.test(a.line) && y.took && /show me more/.test(y.line) && /You told me about/.test(m.line), 'a yes to its question keeps the place: ' + JSON.stringify([a.line, y.line, m.line]));
  await mk('', STORY);
  a = await say('tell me one true thing'); y = await say('no');
  ok(y.took && /^Okay\. You told me about/.test(y.line), 'a no moves on to the next thing and promises nothing: ' + y.line);
  const loose = await p.evaluate(() => { HUB.read = null; return ['show me more', 'go on', 'yes'].map(t => !!ASK(t).line); });
  ok(loose.every(x => !x), 'with no read just said, those words are ordinary words: ' + loose);
  const talk = await p.evaluate(() => { ASK('what do you see in me'); ASK('my mother shouted at me on tuesday'); return ASK('go on').line; });
  ok(!talk, 'another turn in between, and go on is the talk\u2019s: ' + talk);

  ok(asked === 0, 'no model was asked for any of it: ' + asked);
  ok(errs.length === 0, 'no page error: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed'); fails.forEach(f => console.log('  - ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
