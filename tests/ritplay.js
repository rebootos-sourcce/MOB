#!/usr/bin/env node
/* ============================================================
   ASKING CQ FOR THE RITUALS, HEARING THEM, AND RUNNING TODAY'S, 25 December.
   node tests/ritplay.js

   His words: "I should be able to ask CQ what my rituals are for the day, for
   the morning, and to provide the audiobooks for the rituals", and "when I
   say like CQ, run today's session or run today's ritual, it should pop up
   with what the information is". Real Chromium, the network shut. The voice
   is a stand in that records every line, so what is held is which words are
   said, in what order, and that pause, skip and stop work. Nobody has heard it.

        NODE_PATH=<playwright> node tests/ritplay.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'ritplay'; o.name = 'Zofia'; delete o.ex; delete o.example; delete o.showonly; o.story = { text: '', entries: [] };
    PROFILES.push(o); CURP = o; loadProfile(CURP); S.who = 0; ST_TEXT = ''; srcFresh(); setTab(TAB.STORY); render();
    window.SAID = []; window.HOLD = false; window.LAST = null;
    window.srcVoiceWhyNot = () => '';
    /* a line ends on its own 20 ms later unless HOLD keeps it in the air */
    window.stSrcSpeak = (l, o) => { SAID.push(String(l)); LAST = o || {}; if (!HOLD) setTimeout(() => o && o.onEnd && o.onEnd(true, 'played'), 20); return true; };
    window.RITSAY_GAP = 30; });
  const rituals = list => p.evaluate(list => {
    CURP.practice = CURP.practice || practiceBlank(); CURP.practice.sched = [];
    CURP.practice.plans = list.map((x, i) => ({ id: 'p' + i, steps: x.steps, days: 0, from: new Date().toISOString(), when: x.when || '', where: '', at: x.at || null, rel: x.rel == null ? null : x.rel }));
    if (ritPlans().length !== list.length) throw new Error('a seeded plan was refused'); }, list);
  const say = async t => { const r = await p.evaluate(t => { SAID.length = 0; return hubTry(t); }, t); await p.waitForTimeout(80); return r; };
  const said = () => p.evaluate(() => SAID.slice());
  const all = async () => (await said()).join(' ');
  const settle = async () => { let k = -1; for (let i = 0; i < 200; i++) { const m = (await said()).length; if (m === k) return; k = m; await p.waitForTimeout(600); } };
  const quiet = async () => { await p.evaluate(() => { SAID.length = 0; }); await p.waitForTimeout(700); return (await said()).length === 0; };
  const record = () => p.evaluate(() => JSON.stringify([CURP.rituals, CURP.practice, CURP.meter]));
  const W = await p.evaluate(() => ({ box: PRACTICE.filter(x => x.k === 'box')[0].how, slow: PRACTICE.filter(x => x.k === 'slow')[0].how }));
  const has = (l, how) => how.match(/[^.!?]+[.!?]+/g).every(s => l.indexOf(s.trim()) >= 0);

  console.log('\n=== what are my rituals');
  await rituals([]);
  await say('what are my rituals today');
  ok(/^You have no ritual yet\./.test(await all()), 'no ritual is said as none: ' + await all());
  await p.evaluate(() => { HUB.armed = null; HUB.set = null; });
  await rituals([{ steps: ['box'], at: '07:00' }, { steps: ['slow'], at: '21:00' }, { steps: ['resist'] }]);
  const before = await record();
  for (const q of ['what are my rituals today', 'what are my rituals for the day', 'CQ, what are my rituals for today']) {
    ok(await say(q), 'taken: ' + q);
    const l = (await said())[0] || '';
    ok(/Box Breathing/.test(l) && /Controlled Breath/.test(l) && /Feel the Resistance/.test(l), 'all three named: ' + l); }
  for (const q of ['what are my rituals this morning', 'what are my rituals for the morning', "what's my morning ritual"]) {
    await say(q); const l = (await said())[0] || '';
    ok(/Box Breathing at 7:00/.test(l) && !/Controlled Breath/.test(l) && /No time set: Feel the Resistance/.test(l), 'morning: ' + l); }
  await say('what are my rituals tonight');
  { const l = (await said())[0] || ''; ok(/Controlled Breath at 21:00/.test(l) && !/Box Breathing/.test(l), 'tonight: ' + l); }
  ok(await p.evaluate(() => S.tab === TABREAL(TAB.STORY)), 'the page did not move');
  ok(!(await p.evaluate(() => !!document.getElementById('ritsess'))), 'nothing of the ritual is drawn on the CQ screen');

  console.log('\n=== play');
  await say('what are my rituals this morning');
  ok(await say('play it'), 'play it is taken after the list'); await settle();
  { const l = await all();
    ok(l.indexOf('Box Breathing.') >= 0 && has(l, W.box), 'the practice\'s own words are read whole');
    ok(l.indexOf('Feel the Resistance.') >= 0 && !has(l, W.slow), 'the untimed one follows and the evening one is not read'); }
  for (const q of ['play my morning rituals', 'play the audiobooks for my rituals', 'give me the audiobooks for my morning ritual']) {
    ok(await say(q), 'taken: ' + q); await settle(); ok(has(await all(), W.box), 'plays: ' + q);
    ok(await p.evaluate(() => !RUN.open && !(HUB.armed && HUB.armed.kind === 'audio')), 'no release was opened: ' + q); }
  ok(await record() === before, 'hearing a ritual writes nothing and marks nothing done');
  ok(await p.evaluate(() => LAST.own === true), 'the practice words are spoken as the app\'s own, so no line of one is held');

  console.log('\n=== pause and stop');
  const hold = async q => { await p.evaluate(() => { HOLD = true; }); await say(q); await p.waitForTimeout(400); await p.evaluate(() => { HOLD = false; }); };
  await hold('play my rituals');
  ok(await say('pause'), 'pause is taken'); ok(await quiet(), 'nothing more is read while paused');
  ok(await say('resume'), 'resume is taken'); await settle();
  ok(has(await all(), W.slow), 'it carries on to the end');
  await hold('play my rituals');
  ok(await say('stop'), 'stop is taken'); ok(await quiet(), 'nothing more is read after stop');
  ok(!(await p.evaluate(() => hubTry('resume'))), 'after stop there is nothing to resume');
  await p.evaluate(() => { HUB.ritList = null; });
  ok(!(await p.evaluate(() => hubTry('play it'))), 'play it with nothing listed is ordinary talk');

  console.log('\n=== run today\'s ritual');
  const orb = () => p.evaluate(() => { const e = document.querySelector('#stmic, .st-mic, #sttalk'); if (!e) return 'none'; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(); });
  const at = await orb();
  ok(await say("CQ, run today's session"), 'taken: run today\'s session');
  { const l = await all();
    ok(/Coming up: Box Breathing, Controlled Breath and Feel the Resistance, about 25 minutes\./.test(l) && /Say yes to begin\./.test(l) && /take a deep breath/.test(l), 'what is coming is said: ' + l); }
  const card = () => p.evaluate(() => { const c = document.getElementById('ritsess'); return c ? c.innerText : ''; });
  ok(await card() === '' && await p.evaluate(() => { const c = document.getElementById('hubcard'); return !c || c.hidden; }), 'the CQ screen draws no card and no yes or no');
  ok(await orb() === at, 'the circle did not move');
  ok(await quiet(), 'nothing starts before the yes');
  await p.evaluate(() => setTab(TAB.RITUAL)); await p.waitForTimeout(700);
  { const c = await card(); ok(/25 min/.test(c) && /7:00 . 5 min/.test(c) && /21:00 . 10 min/.test(c) && /No time set . 10 min/.test(c), 'the Ritual page has the card, with steps, times and the total: ' + c.replace(/\n/g, ' | ')); }
  /* SEATED IN THE RIGHT PANEL, both widths and both looks: it touches no
     other box and the panel's card starts under it, one gutter down */
  for (const [w, h] of [[1600, 1000], [390, 844]]) for (const look of ['snow', 'snowdark']) {
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(k => { document.body.classList.toggle('snowdark', k === 'snowdark'); ritRender(); }, look); await p.waitForTimeout(900);
    const g = await p.evaluate(() => { const c = document.getElementById('ritsess'), n = document.querySelector('#flowside>.r9-right');
      c.scrollIntoView({ block: 'start' });
      const a = c.getBoundingClientRect(), b = n.getBoundingClientRect();
      const over = [...document.querySelectorAll('#flowleft, #rit, #flowside, header, nav')].filter(e => e.offsetParent && !e.contains(c) && !c.contains(e)).filter(e => { const r = e.getBoundingClientRect();
        return Math.min(a.right, r.right) - Math.max(a.left, r.left) > 1 && Math.min(a.bottom, r.bottom) - Math.max(a.top, r.top) > 1; }).map(e => e.id || e.tagName);
      /* every point of the card is the card's own, so nothing lies on it or under it in view */
      const hit = [[.1, .1], [.5, .5], [.9, .9]].every(([x, y]) => { const e = document.elementFromPoint(a.left + a.width * x, a.top + a.height * y); return !e || c.contains(e); });
      return { gap: Math.round(b.top - a.bottom), dl: Math.round(a.left - b.left), dw: Math.round(a.width - b.width), over, hit, seated: c.parentNode.id, in: a.left >= 0 && a.right <= innerWidth + 1 }; });
    ok(g.seated === 'flowrail' && g.gap >= 12 && Math.abs(g.dl) <= 1 && Math.abs(g.dw) <= 1 && !g.over.length && g.hit && g.in, w + ' ' + look + ' the card sits above the panel and covers nothing: ' + JSON.stringify(g)); }
  await p.click('#ritsessx'); await p.waitForTimeout(300);
  ok(await card() === '' && await p.evaluate(() => !!document.querySelector('#flowside>.r9-right')), 'closing it gives the panel back');
  await p.setViewportSize({ width: 1600, height: 1000 });
  await p.evaluate(() => { document.body.classList.remove('snowdark'); setTab(TAB.STORY); }); await p.waitForTimeout(700);
  ok(await card() === '', 'back on the CQ screen there is no card');
  await say("run today's session");
  ok(await say('yes'), 'yes is taken'); await p.waitForTimeout(900);
  ok(/First, Box Breathing, 5 minutes\./.test(await all()) && has(await all(), W.box), 'the first step is handed over and read: ' + await all());
  ok(await quiet(), 'it waits the step\'s minutes and does not run on');
  ok(await say('skip'), 'skip is taken'); await p.waitForTimeout(900);
  ok(/Next, Controlled Breath, 10 minutes\./.test(await all()), 'the next step: ' + await all());
  await say('skip'); await p.waitForTimeout(600); await say('next'); await p.waitForTimeout(900);
  ok(/That is today's ritual\. Go on with your day\./.test(await all()), 'the closing line: ' + await all());
  ok(await p.evaluate(() => !document.getElementById('ritsess') && !HUB.rit), 'the card comes down');
  ok(await record() === before, 'running it writes nothing');
  await say('run my morning ritual');
  ok(!/Controlled Breath/.test(await all()) && /Box Breathing/.test(await all()), 'the morning session leaves the evening out: ' + await all());
  ok(await say('no') && !(await p.evaluate(() => document.getElementById('ritsess'))), 'a no takes the card down');
  await rituals([{ steps: ['resist'], rel: 40 }]);
  await say("run today's ritual"); await say('yes'); await p.waitForTimeout(900);
  ok(/First, the release\./.test(await all()) && await p.evaluate(() => !!(HUB.armed && /^(count|audio)$/.test(HUB.armed.kind))), 'a release step stages the ordinary release on its own yes: ' + await all());
  ok(await say('stop') && !(await p.evaluate(() => HUB.rit || HUB.armed || document.getElementById('ritsess'))), 'stop at the release question ends the session: ' + await all());
  await say('start my ritual');
  ok(/^Today is /.test((await said())[0] || '') && !(await p.evaluate(() => HUB.rit || document.getElementById('ritsess'))), 'start my ritual answers as it did: ' + await all());

  ok(errs.length === 0, 'no page error: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
