#!/usr/bin/env node
/* ============================================================
   THE QUIZ JOINS A NEW ACCOUNT, WHICHEVER DOOR IT IS MADE THROUGH, 25 December.
   NODE_PATH=/opt/node22/lib/node_modules node tests/quizjoin.js

   Walked first, on the build before this: through the quiz's own button the
   reading arrives. Through any other door, the same browser, a new account
   opened on "Not read yet" and "63 questions left" to a person who had just
   answered 59. The quiz and the app are served from one address here, as they
   are live, and the sign up is the real card with the server stubbed.

   Held: both doors bring the answers in, once; a record with work on it is left
   alone; a damaged reading is refused by name, nothing moves and the bytes stay.
   ATUNED_FILE and QUIZ_FILE name another build, for the red run.
   ============================================================ */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const { walkV3 } = require('./lib/quizdrive.js');
const ROOT = path.resolve(__dirname, '..'), APP = path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html')), QUIZ = path.resolve(process.env.QUIZ_FILE || path.join(ROOT, 'funnel', 'dist', 'atuned-quiz.html'));
const KEY = 'atuned_quiz_waiting_v1';
let n = 0; const fails = []; const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
(async () => {
  const srv = http.createServer((q, r) => { const f = { '/atuned.html': APP, '/atuned-quiz.html': QUIZ }[q.url.split(/[?#]/)[0]];
    if (!f) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 'text/html; charset=utf-8'); fs.createReadStream(f).pipe(r); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://localhost:' + srv.address().port + '/';
  const B = await chromium.launch();
  const ctx = async w => { const c = await B.newContext({ viewport: w === 390 ? { width: 390, height: 844 } : { width: 1600, height: 1000 } }); c.setDefaultTimeout(90000);
    /* the opening film waits for a press on a first visit (ui/intro.js), and the app is not booted until it lifts; this gate is not about the film */
    await c.addInitScript(() => { try { localStorage.setItem('source.intro.seen', '1'); } catch (e) {} });
    await c.route(/^https:/, rt => { const q = rt.request(), u = new URL(q.url()), J = o => rt.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, contentType: 'application/json', body: JSON.stringify(o) });
      return J(u.pathname === '/v1/auth/signup' ? { token: 't'.repeat(43), account: { id: 'u1', email: 'a@b.co' } } : {}); });
    const p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); return p; };
  const quiz = async p => { await p.goto(base + 'atuned-quiz.html'); await p.click('#introStart');
    await p.evaluate(() => { for (var i = 0; i < QUESTIONS.length; i++) state.answers[i] = (i * 7 + 3) % 11; goToResults(); });
    await p.waitForSelector('#toapp-record[data-ready="1"]');
    return p.evaluate(() => quizRecord(RESULTS).laws); };
  const up = async p => { await p.waitForFunction(() => typeof isBooted === 'function' && isBooted()); await p.evaluate(() => RECORD_LINK); await p.waitForTimeout(700); };
  const join = async p => { await p.waitForSelector('#loginmail');
    await p.evaluate(() => { document.getElementById('loginmail').value = 'a@b.co'; document.getElementById('loginpass').value = 'a long password 1'; loginSubmit('signup'); });
    await p.waitForFunction(() => !LOGIN.open); await p.waitForTimeout(500); };
  const at = p => p.evaluate(k => { const r = compute(); renderIntake(); return { names: PROFILES.map(x => x.name), cur: CURP.name, laws: CURP.laws, unread: r.unread, cq: r.CQ, tier: r.tier,
    intake: document.querySelector('.iqa-ht').textContent, waiting: localStorage.getItem(k), stored: localStorage.getItem(PKEY), hash: location.hash, log: MSG_LOG.map(m => m.msg) }; }, KEY);
  for (const w of [1600, 390]) for (const door of ['another door', 'the quiz\'s own button']) {
    const p = await ctx(w), want = await quiz(p), t = door + ' at ' + w + ': ';
    if (door === 'another door') await p.goto(base + 'atuned.html'); else await p.click('#toapp-record');
    await up(p); await join(p);
    let s = await at(p);
    ok(!s.unread && s.cq > 0 && Object.keys(want).every(k => s.laws[k] === want[k]), t + 'the 21 answers are on the new account: ' + JSON.stringify({ cur: s.cur, cq: s.cq, unread: s.unread }));
    ok(/21 laws measured/.test(s.intake) && !/questions left/.test(s.intake), t + 'the Intake page knows them, and owes nobody 63 questions: ' + s.intake);
    ok(s.log.some(m => /^Loaded Web reading from the (quiz you finished in this browser|link)\./.test(m)), t + 'and it says so: ' + JSON.stringify(s.log));
    ok(!s.waiting, t + 'the waiting copy is gone once it has landed');
    await p.goto(base + 'atuned.html'); await up(p); s = await at(p);
    ok(s.names.filter(x => x === 'Web reading').length === 1 && !s.unread, t + 'opened again, it is there once: ' + JSON.stringify(s.names));
    ok(p.errs.length === 0, t + 'no page error ' + JSON.stringify(p.errs)); await p.context().close(); }
  /* AND IT SHOWS ONLY WHAT WAS ANSWERED, 25 December. A new account made from
     the 42 question quiz read "What is running now is Architect, through
     Warrior" (the blank's own domain and archetypes), "Your energy leans
     positive", and Vitality and Flow full, off a record holding 21 laws and no
     charge at all. The second half is the other side of the line: a charge
     held and a domain picked are read and said as before. */
  for (const w of [1600, 390]) {
    const p = await ctx(w), t = 'the 42 question quiz at ' + w + ': ';
    await p.goto(base + 'atuned-quiz.html?quiz=3'); await walkV3(p);
    await p.waitForSelector('#qz3-account[data-ready="1"]');
    const heard = await p.textContent('#qz3-endline');
    const href = await p.getAttribute('#qz3-account', 'href');
    await p.goto(base + 'atuned.html#r=' + href.split('#r=')[1]); await up(p); await join(p);
    /* THE WHOLE WAY, from the last answer: no press after the account is made,
       and every line CQ said is on the page they land on */
    const land = await p.evaluate(() => ({ sum: S.tab === TAB.SUMMARY, open: LOGIN.open, shown: !!(document.getElementById('sumbody') || {}).offsetParent, text: (document.getElementById('sumbody') || {}).innerText || '' }));
    ok(land.sum && land.shown && !land.open, t + 'the account lands on the Summary page: ' + JSON.stringify([land.sum, land.shown, land.open, await p.evaluate(() => [S.tab, RECORD_LINK_LANDED, STORE.get(TAB_LANDED_KEY), CURP.name, (CURP.intake.reads || []).length, CURP.intake.reads[0] && CURP.intake.reads[0].round, MSG_LOG.map(m => m.msg)])]));
    ok(/^You said .+You said /.test(heard) && land.text.replace(/\s+/g, ' ').includes(heard), t + 'what she said at the end is in the complete summary: ' + heard);
    const read = () => p.evaluate(() => { setTab(TAB.SUM); render(); const r = compute(), q = id => (document.getElementById(id) || {}).textContent || '';
      return { sum: q('sumbody'), rail: q('sumstackl'), top: q('keytop'), flow: q('keylo'), split: q('pol'), lean: (document.getElementById('polbar') || { getAttribute: () => '' }).getAttribute('data-tip') || '', cq: r.CQ, felt: r.felt }; });
    let s = await read();
    ok(s.cq > 0 && /Reading/.test(s.sum), t + 'the answers are read on the Summary: ' + Math.round(s.cq));
    ok(!/running now is|actually running|Warrior|Architect/i.test(s.sum + s.rail), t + 'no domain or archetype nobody chose is said to be running: ' + ((s.sum + s.rail).match(/.{0,60}(running|Warrior|Architect).{0,60}/i) || [''])[0]);
    ok(!/energy leans/i.test(s.sum) && !/leans (positive|negative)/.test(s.lean) && !/100/.test(s.split), t + 'no lean is read off a body nothing was read on: ' + JSON.stringify([s.lean, s.split]));
    ok(!/100/.test(s.flow) && !/Vitality[^A-Za-z]*100/.test(s.top), t + 'Vitality and Flow are not drawn full: ' + JSON.stringify([s.top, s.flow]));
    await p.evaluate(() => { CURP.axes.Fear.held = 7; S.doms = [1]; CURP.soul = { doms: [1], arcs: [0, 1], roots: [], from: 'picked' }; loadProfile(CURP); pSave(); });
    s = await read();
    ok(s.felt === true && /running/i.test(s.sum) && /energy leans/i.test(s.sum), t + 'with a charge held and a domain picked both are said');
    ok(!/Warrior/.test(s.sum), t + 'and the archetypes still are not: ' + (s.sum.match(/.{0,60}Warrior.{0,60}/) || [''])[0]);
    ok(p.errs.length === 0, t + 'no page error ' + JSON.stringify(p.errs)); await p.context().close(); }
  { const p = await ctx(1600); await p.goto(base + 'atuned.html'); await up(p); await join(p);
    await p.evaluate(() => { CURP.laws[SI[0].nm] = 7; loadProfile(CURP); pSave(); }); const b = await at(p);
    await quiz(p); await p.goto(base + 'atuned.html'); await up(p); const s = await at(p);
    ok(s.cur === b.cur && s.names.join() === b.names.join() && !!s.waiting, 'a record with something on it is not moved off, and the reading waits: ' + JSON.stringify([s.cur, s.names, !!s.waiting])); await p.context().close(); }
  { const p = await ctx(1600); await p.goto(base + 'atuned.html'); await up(p); const b = await at(p);
    await p.evaluate(k => localStorage.setItem(k, '1.bm90IGEgcmVjb3Jk'), KEY); await p.goto('about:blank'); await p.goto(base + 'atuned.html'); await up(p); const s = await at(p);
    ok(s.names.join() === b.names.join() && s.stored === b.stored, 'a damaged reading moves nothing');
    ok(s.log.some(m => /^Not loaded from the quiz you finished in this browser: /.test(m) && /still here/.test(m)), 'it says why: ' + JSON.stringify(s.log));
    ok(!!s.waiting, 'and the bytes are still there'); await p.context().close(); }
  await B.close(); srv.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed'); if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.log('  FAIL  ' + e.stack); process.exit(1); });
