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
const ROOT = path.resolve(__dirname, '..'), APP = path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html')), QUIZ = path.resolve(process.env.QUIZ_FILE || path.join(ROOT, 'funnel', 'dist', 'atuned-quiz.html'));
const KEY = 'atuned_quiz_waiting_v1';
let n = 0; const fails = []; const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
(async () => {
  const srv = http.createServer((q, r) => { const f = { '/atuned.html': APP, '/atuned-quiz.html': QUIZ }[q.url.split(/[?#]/)[0]];
    if (!f) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 'text/html; charset=utf-8'); fs.createReadStream(f).pipe(r); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://localhost:' + srv.address().port + '/';
  const B = await chromium.launch();
  const ctx = async w => { const c = await B.newContext({ viewport: w === 390 ? { width: 390, height: 844 } : { width: 1600, height: 1000 } }); c.setDefaultTimeout(90000);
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
