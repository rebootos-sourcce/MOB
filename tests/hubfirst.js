#!/usr/bin/env node
/* ============================================================
   CQ CARRIES THE FIRST TURN, 25 December. node tests/hubfirst.js

   A new person answers CQ with a yes all the way round: the story they told is
   offered for release, the act after it, the act is done, and CQ says it is
   finished and stops. Read off the record, at 1600 and 390.
   SAID       one line a step, never while another question waits, never on the
              first screen, and silent on a worked example and a closed turn
   YES        opens the flow that already asks before it saves
   NO         costs nothing and is not asked again
   Red first against trunk a374083ea: CQ says nothing after a step.
        NODE_PATH=<playwright> node tests/hubfirst.js
        ATUNED_FILE=other.html node tests/hubfirst.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1&turn=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;
const T = 'My boss shouted at me in front of everyone and I was furious and ashamed.';
const SAY = { release: 'Your story is kept. Want to release it?', act: 'Want to pick one small thing the new you would do?', closed: 'That\u2019s one time around. You can stop here.' };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const load = async (p, q) => { await p.goto(FILE + (q || ''), { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }); await p.waitForTimeout(500);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); window.SAID = []; stSrcSpeak = function (l) { if (l) SAID.push(String(l)); return false; }; REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 10); setTab(TAB.STORY); render(); }); await p.waitForTimeout(300); };
  const open = async (w, h) => { const cx = await browser.newContext({ viewport: { width: w, height: h } }); const p = await cx.newPage(); p.errs = []; p.cx = cx; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); await load(p); return p; };
  const tell = (p, t) => p.evaluate(t => { ST_TEXT = t; ST_PARSED = parseStory(t); return stCommit().saved; }, t);
  const said = async (p, s, ms) => { await p.waitForFunction(s => SAID.some(x => x.indexOf(s) >= 0), s, { timeout: ms || 9000 }).catch(() => {}); return p.evaluate(s => SAID.filter(x => x.indexOf(s) >= 0).length, s); };
  const all = p => p.evaluate(() => SAID.slice());
  /* a sentence to CQ, through its one door */
  const hub = (p, t) => p.evaluate(t => { const a = SAID.length; HUB.done = null; const took = hubTake(t); return { took, line: SAID.slice(a).join(' | '), kind: HUB.armed && HUB.armed.kind }; }, t);

  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    g('ALL THE WAY ROUND ON YES at ' + w); const p = await open(w, h);
    await p.waitForSelector('#fst', { timeout: 6000 }).catch(() => {}); ok(!(await all(p)).length, 'the first screen\'s card is not spoken');
    ok(await tell(p, T), 'a story is kept'); ok(await said(p, SAY.release) === 1, 'CQ offers the release once: ' + J(await all(p)));
    let r = await hub(p, 'yes'); let s = await p.evaluate(() => ({ open: RUN.open, ready: !!RUN.qrReady, tot: RUN.qrReady && RUN.qrReady.total, least: CQ_SIZES[0], n: rcptOf(CURP.id, false).length, card: !!document.getElementById('fst') }));
    ok(r.took && s.open && s.ready && s.tot === s.least && !s.n && !s.card, 'yes opens the smallest release and nothing has run: ' + J([r, s]));
    ok(/Start\?$/.test(r.line) && !/named nothing/.test(r.line), 'and CQ asks before it starts: ' + r.line);
    await hub(p, 'yes'); await p.waitForFunction(() => rcptOf(CURP.id, false).length, null, { timeout: 90000 }).catch(() => {});
    s = await p.evaluate(() => { const L = rcptOf(CURP.id, false); return { n: L.length, tie: !!L[0] && L[0].entry === CURP.story.entries[0].t }; });
    ok(s.n === 1 && s.tie, 'it ran, and the receipt names that story: ' + J(s));
    await p.evaluate(() => relClose()); await p.waitForSelector('#fst', { timeout: 30000 }).catch(() => {});
    const before = (await all(p)).filter(x => x.indexOf(SAY.act) >= 0).length;
    const wait = await p.evaluate(() => HUB.armed && HUB.armed.kind);
    if (wait === 'changed') { ok(before === 0, 'one question at a time: What changed? first'); r = await hub(p, 'I feel lighter'); ok(r.line.indexOf(SAY.act) > 0, 'and its answer carries the next step: ' + r.line); }
    else ok(await said(p, SAY.act) === 1, 'the act is offered: ' + wait);
    r = await hub(p, 'yes'); s = await p.evaluate(() => ({ plans: ritPlans().length, set: !!HUB.set, on: hubSetNow().on, card: !!document.getElementById('fst'), today: ritWd(ritToday0()) }));
    ok(r.took && s.set && !s.plans && s.on === null && !s.card, 'yes opens the setup for every day, with nothing added: ' + J([r.line, s]));
    /* answer whatever it asks, at most six turns, until it asks to add it */
    for (let i = 0; i < 6; i++) { const q = r.line; if (/Add it\?|add it\?|Add this\?/.test(q)) break; r = await hub(p, /or another\?/.test(q) ? 'yes' : /time|when/i.test(q) ? 'any time' : /long|minutes/i.test(q) ? 'five minutes' : /day/i.test(q) ? 'every day' : 'box breathing'); console.log('        ' + J([q.slice(0, 90), r.line.slice(0, 160)])); }
    await hub(p, 'yes'); s = await p.evaluate(() => ({ plans: ritPlans().length, step: fsStep(), nm: fsPlan() && ritName(fsPlan().steps) })); ok(s.plans === 1 && s.step === 'do', 'added on the yes: ' + J(s));
    const d = await said(p, 'Say I did it'); ok(d === 1, 'CQ says do it now: ' + J((await all(p)).slice(-2)));
    r = await hub(p, 'I did it'); s = await p.evaluate(() => ({ done: firstClosed(CURP), n: CURP.rituals.length }));
    ok(r.took && s.done && s.n === 1, 'I did it marks the act, once: ' + J([r.line, s]));
    ok(await said(p, SAY.closed) === 1, 'then CQ says it is done and they can stop: ' + J((await all(p)).slice(-2)));
    s = await p.evaluate(() => HUB.armed && HUB.armed.kind); ok(!s || s === 'first', 'and asks for nothing more: ' + s);
    r = await p.evaluate(() => { const a = SAID.length; HUB.armed = null; return { t: hubTake('what do i do now'), l: SAID.slice(a) }; }); ok(!r.l.some(x => /Want to/.test(x)), 'a closed turn has no next step to say: ' + J(r));
    ok(!(await all(p)).some(x => /[\u2014]|you (?:are|feel) |in your (?:chest|stomach|throat|heart)/i.test(x)), 'nothing said tells them what they carry or where: ' + J(await all(p)));
    ok(!p.errs.length, 'no page error: ' + J(p.errs));
    if (process.env.HF_SHOTS) await p.screenshot({ path: path.join(process.env.HF_SHOTS, 'closed-' + w + '.png') });
    await p.cx.close();
  }

  g('NO COSTS NOTHING'); { const p = await open(1600, 1000); await tell(p, T); await said(p, SAY.release);
    const was = await p.evaluate(() => JSON.stringify(CURP)); const r = await hub(p, 'not now');
    const s = await p.evaluate(w => ({ same: JSON.stringify(CURP) === w, open: RUN.open, card: !!document.getElementById('fst'), armed: HUB.armed }), was);
    ok(r.took && s.same && !s.open && !s.card && !s.armed && /here when you want it/.test(r.line), 'not now changes nothing and closes the card: ' + J([r, s]));
    await p.waitForTimeout(1500); ok(await said(p, SAY.release, 500) === 1, 'and it is not asked again');
    const q = await hub(p, 'what do I do now?'); ok(/Want to release it\?/.test(q.line), 'asked what now, CQ says the step: ' + q.line);
    await p.evaluate(() => { HUB.armed = FH.arm = null; }); const l = await hub(p, 'later'); ok(!/when you want it/.test(l.line), 'later with nothing asked is not taken: ' + J(l)); await p.cx.close(); }

  { const p = await open(1600, 1000); await tell(p, T); await said(p, SAY.release); ok(!await p.$('#fst'), 'SeaQ\'s page draws no card'); await p.evaluate(() => { setTab(TAB.INTAKE); render(); }); await p.click('#fstx', { timeout: 9000 }); const left = await p.evaluate(() => ({ hub: HUB.armed && HUB.armed.kind, first: FH.arm && FH.arm.k })); ok(!left.hub && !left.first, 'closing the card by hand takes the question with it ' + J(left)); await p.cx.close(); }
  { const p = await open(1600, 1000); await load(p, '&firsttests=1'); await tell(p, T); await said(p, SAY.release); await hub(p, 'yes'); await hub(p, 'yes'); await p.waitForTimeout(600);
    const s = await p.evaluate(() => ({ test: FTU.open && FTU.run.k, n: rcptOf(CURP.id, false).length })); ok(s.test === 'observer' && s.n === 0, 'a first release started by CQ waits for the observer test, as one begun by hand does: ' + J(s)); await p.cx.close(); }
  g('NOTHING SAID'); { const p = await open(1600, 1000); await p.evaluate(() => { loadP(2); render(); }); const r = await hub(p, 'what now'); ok(!/Want to|true story/.test(r.line), 'a worked example has no next step: ' + J(r)); ok(await p.evaluate(() => fhCard() === false && fhAfter() === ''), 'and CQ offers none'); await p.cx.close(); }
  { const p = await open(1600, 1000); await p.evaluate(() => { HUB.armed = { at: Date.now(), kind: 'changed', pid: CURP.id }; }); await tell(p, T); await p.waitForSelector('#fst', { timeout: 9000 }).catch(() => {}); await p.waitForTimeout(500);
    ok(!(await all(p)).some(x => x.indexOf(SAY.release) >= 0) && await p.evaluate(() => HUB.armed && HUB.armed.kind === 'changed'), 'a question already waiting is not spoken over'); await p.cx.close(); }
  g('ONE SIDE QUEST, ONE PLACE'); { const p = await open(1600, 1000); const r = await p.evaluate(() => { const was = questWaiting; questWaiting = () => null; const a = fhOffer(); questWaiting = () => ({ id: 'x' }); const b = fhOffer(), k = HUB.armed && HUB.armed.k; questWaiting = was; const y = fhRun({ k: 'quest' }); HUB.armed = null; return { a, b, k, y, tab: S.tab === TABREAL(TAB.INTAKE), sub: AV.sub }; });
    ok(r.a === '' && /side quest/.test(r.b) && r.k === 'quest', 'fhOffer says nothing with none due and one line with one: ' + J(r)); ok(r.tab && r.sub === 'quest', 'and the yes opens the quest page: ' + J(r)); await p.cx.close(); }

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); console.log('\n' + (n - fails.length) + ' passed, ' + (fails.length + 1) + ' failed'); process.exit(1); });
