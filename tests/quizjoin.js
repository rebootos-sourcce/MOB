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
  const B = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  const ctx = async w => { const c = await B.newContext({ viewport: w === 390 ? { width: 390, height: 844 } : { width: 1600, height: 1000 } }); c.setDefaultTimeout(90000);
    /* the opening film waits for a press on a first visit (ui/intro.js), and the app is not booted until it lifts; this gate is not about the film */
    await c.addInitScript(() => { try { localStorage.setItem('source.intro.seen', '1'); } catch (e) {} });
    await c.route(/^https:/, rt => { const q = rt.request(), u = new URL(q.url()), J = o => rt.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, contentType: 'application/json', body: JSON.stringify(o) });
      return J(u.pathname === '/v1/auth/signup' ? { token: 't'.repeat(43), account: { id: 'u1', email: 'a@b.co' } } : {}); });
    const p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); return p; };
  const quiz = async p => { await p.goto(base + 'atuned-quiz.html'); await walkV3(p);
    await p.waitForSelector('#qz3-account[data-ready="1"]');
    return p.evaluate(() => qzLaws(window.QZ3.state.reads.filter(r => !r.sup))); };
  const up = async p => { await p.waitForFunction(() => typeof isBooted === 'function' && isBooted()); await p.evaluate(() => RECORD_LINK); await p.waitForTimeout(700); };
  const join = async p => { await p.waitForSelector('#loginmail');
    await p.evaluate(() => { document.getElementById('loginmail').value = 'a@b.co'; document.getElementById('loginpass').value = 'a long password 1'; loginSubmit('signup'); });
    await p.waitForFunction(() => !LOGIN.open); await p.waitForTimeout(500); };
  const at = p => p.evaluate(k => { const r = compute(); renderIntake(); return { names: PROFILES.map(x => x.name), cur: CURP.name, laws: CURP.laws, unread: r.unread, cq: r.CQ, tier: r.tier,
    intake: document.querySelector('.iqa-ht').textContent, waiting: localStorage.getItem(k), stored: localStorage.getItem(PKEY), hash: location.hash, log: MSG_LOG.map(m => m.msg) }; }, KEY);
  /* typed the way a person types it: the password, then Enter */
  { const p = await ctx(1600); await quiz(p); await p.click('#qz3-account'); await up(p); await p.waitForSelector('#loginmail');
    await p.fill('#loginmail', 'a@b.co'); await p.fill('#loginpass', 'a long password 1'); await p.press('#loginpass', 'Enter');
    ok(await p.waitForFunction(() => !LOGIN.open, null, { timeout: 15000 }).then(() => true, () => false), 'Enter in the password makes the account'); await p.context().close(); }
  for (const w of [1600, 390]) for (const door of ['another door', 'the quiz\'s own button']) {
    const p = await ctx(w), want = await quiz(p), t = door + ' at ' + w + ': ';
    if (door === 'another door') await p.goto(base + 'atuned.html'); else await p.click('#qz3-account');
    await up(p); await join(p);
    let s = await at(p);
    ok(!s.unread && s.cq > 0 && Object.keys(want).every(k => s.laws[k] === want[k]), t + 'the 21 answers are on the new account: ' + JSON.stringify({ cur: s.cur, cq: s.cq, unread: s.unread }));
    ok(/21 laws measured/.test(s.intake) && !/questions left/.test(s.intake), t + 'the Intake page knows them, and owes nobody 63 questions: ' + s.intake);
    ok(s.log.some(m => /^Your answers are here\./.test(m)), t + 'and it says so: ' + JSON.stringify(s.log));
    ok(!s.waiting, t + 'the waiting copy is gone once it has landed');
    await p.goto(base + 'atuned.html'); await up(p); s = await at(p);
    ok(s.names.filter(x => x === 'Your reading').length === 1 && !s.unread, t + 'opened again, it is there once: ' + JSON.stringify(s.names));
    ok(p.errs.length === 0, t + 'no page error ' + JSON.stringify(p.errs)); await p.context().close(); }
  /* LEFT AT THE SIGN UP FORM, 27 December. Found walking the live site: closed
     before the account was made and opened again, it was a Log in form with no
     word about their answers, and after making the account the first card never
     came, on that visit or any other */
  for (const w of [1600, 390]) {
    const p = await ctx(w), t = 'left at the form at ' + w + ': ';
    await quiz(p); await p.click('#qz3-account'); await up(p); await p.waitForSelector('#loginmail');
    await p.goto('about:blank'); await p.goto(base + 'atuned.html'); await up(p); await p.waitForSelector('#loginmail');
    const card = await p.evaluate(() => ({ h: (document.querySelector('.login-card h2') || {}).textContent || '', first: document.querySelector('.login-card .ob-acts button').id, text: document.querySelector('.login-card').innerText }));
    ok(card.h === 'Create account' && card.first === 'loginb-new' && /Your answers are here\./.test(card.text), t + 'it is still Create account, and says their answers are here: ' + JSON.stringify(card));
    await join(p);
    ok(await p.evaluate(() => S.tab === TAB.SUMMARY && !compute().unread), t + 'and the account lands where it would have, on their answers');
    await p.evaluate(() => setTab(TAB.STORY));
    ok(await p.waitForSelector('#ftut', { timeout: 20000 }).then(() => true, () => false), t + 'the first card comes once they are in');
    await p.context().close(); }
  /* and closed again before the card was seen: it comes on the next visit, once */
  { const p = await ctx(1600), t = 'closed before the first card: ';
    await quiz(p); await p.click('#qz3-account'); await up(p); await join(p);
    await p.goto('about:blank'); await p.goto(base + 'atuned.html'); await up(p);
    ok(await p.evaluate(() => !LOGIN.open), t + 'a signed in person meets no form');
    await p.evaluate(() => setTab(TAB.STORY));
    ok(await p.waitForSelector('#ftut', { timeout: 20000 }).then(() => true, () => false), t + 'the card still comes');
    await p.click('#ftut button'); await p.evaluate(() => tutClose('x'));
    await p.goto('about:blank'); await p.goto(base + 'atuned.html'); await up(p); await p.evaluate(() => setTab(TAB.STORY)); await p.waitForTimeout(2500);
    ok(!(await p.$('#ftut')), t + 'and once closed it does not come back');
    await p.context().close(); }
  /* AND IT SHOWS ONLY WHAT WAS ANSWERED, 25 December. A new account made from
     the 42 question quiz read "What is running now is Architect, through
     Warrior" (the blank's own domain and archetypes), "Your energy leans
     positive", and Vitality and Flow full, off a record holding 21 laws and no
     charge at all. The second half is the other side of the line: a charge
     held and a domain picked are read and said as before. */
  for (const w of [1600, 390]) {
    const p = await ctx(w), t = 'the 52 question quiz at ' + w + ': ';
    await p.goto(base + 'atuned-quiz.html'); await walkV3(p);
    await p.waitForSelector('#qz3-account[data-ready="1"]');
    const heard = await p.textContent('#qz3-endline');
    const href = await p.getAttribute('#qz3-account', 'href');
    await p.goto(base + 'atuned.html#r=' + href.split('#r=')[1]); await up(p); await join(p);
    /* THE WHOLE WAY, from the last answer: no press after the account is made,
       and what CQ said is on the page they land on: the strong line as said,
       the weak habit once, under what to do first */
    const land = await p.evaluate(() => ({ sum: S.tab === TAB.SUMMARY, open: LOGIN.open, shown: !!(document.getElementById('sumbody') || {}).offsetParent, text: (document.getElementById('sumbody') || {}).innerText || '' }));
    ok(land.sum && land.shown && !land.open, t + 'the account lands on the Summary page: ' + JSON.stringify([land.sum, land.shown, land.open, await p.evaluate(() => [S.tab, RECORD_LINK_LANDED, STORE.get(TAB_LANDED_KEY), CURP.name, (CURP.intake.reads || []).length, CURP.intake.reads[0] && CURP.intake.reads[0].round, MSG_LOG.map(m => m.msg)])]));
    { const m = heard.match(/^((?:When|After) .+?\.) ((?:When|After) .+?\.)/), text = land.text.replace(/\s+/g, ' ');
      ok(!!m && text.includes(m[1]) && !text.includes(m[2]) && /Tell SeaQ about one recent /.test(text), t + 'what she said at the end is in the complete summary, the weak habit once, under what to do first: ' + heard); }
    const read = () => p.evaluate(() => { setTab(TAB.SUM); render(); const r = compute(), q = id => (document.getElementById(id) || {}).textContent || '';
      return { sum: q('sumbody'), rail: q('sumstackl'), top: q('keytop'), flow: q('keylo'), split: q('pol'), lean: (document.getElementById('polbar') || { getAttribute: () => '' }).getAttribute('data-tip') || '', cq: r.CQ, felt: r.felt }; });
    let s = await read();
    ok(s.cq > 0 && /Reading/.test(s.sum), t + 'the answers are read on the Summary: ' + Math.round(s.cq));
    ok(!/running now is|actually running|Warrior|Architect/i.test(s.sum + s.rail), t + 'no domain or archetype nobody chose is said to be running: ' + ((s.sum + s.rail).match(/.{0,60}(running|Warrior|Architect).{0,60}/i) || [''])[0]);
    ok(!/energy leans/i.test(s.sum) && !/leans (positive|negative)/.test(s.lean) && !/100/.test(s.split), t + 'no lean is read off a body nothing was read on: ' + JSON.stringify([s.lean, s.split]));
    ok(!/100/.test(s.flow) && !/Vitality[^A-Za-z]*100/.test(s.top), t + 'Vitality and Flow are not drawn full: ' + JSON.stringify([s.top, s.flow]));
    await p.evaluate(() => { CURP.axes.Fear.held = 7; S.doms = [1]; CURP.soul = { doms: [1], arcs: CURP.soul.arcs.slice(), roots: [], from: 'picked' }; loadProfile(CURP); pSave(); });
    s = await read();
    ok(s.felt === true && /running/i.test(s.sum) && /energy leans/i.test(s.sum), t + 'with a charge held and a domain picked both are said');
    /* the one said is the one their twelve answers put first, never the blank's */
    const top = await p.evaluate(() => ARCH[(CURP.archSeed || { order: [] }).order[0]]?.nm);
    ok(!!top && new RegExp('through [^.]*|' + top).test(s.sum) && s.sum.includes(top), t + 'and the archetype said is the one they answered: ' + top);
    ok(p.errs.length === 0, t + 'no page error ' + JSON.stringify(p.errs)); await p.context().close(); }
  /* THE PAYOFF, 25 December: the page they land on leads with what their own
     answers say, and two very different people read differently */
  { const seen = [];
    /* in the order asked: 21 laws, 12 archetypes, 10 saboteurs, 9 childhood */
    const people = { one: i => i < 21 ? [10, 9, 8, 7, 6, 2, 1][i % 7] : i < 33 ? (i === 22 ? 10 : i === 27 ? 9 : 3) : (i === 44 ? 9 : 2),
      two: i => i < 21 ? [1, 2, 3, 5, 8, 9, 10][i % 7] : i < 33 ? (i === 30 ? 10 : i === 32 ? 8 : 2) : (i === 49 ? 10 : i === 51 ? 7 : 1) };
    for (const who of Object.keys(people)) { const p = await ctx(1600), t = 'person ' + who + ': ';
      await p.goto(base + 'atuned-quiz.html'); await walkV3(p, { values: people[who] });
      await p.waitForSelector('#qz3-account[data-ready="1"]'); const href = await p.getAttribute('#qz3-account', 'href');
      await p.goto(base + 'atuned.html#r=' + href.split('#r=')[1]); await up(p);
      /* from Create account to creating one: one press, typed as a person does */
      await p.waitForSelector('#loginmail');
      const card = await p.evaluate(() => ({ h: document.querySelector('.login-card h2').textContent, first: document.querySelector('.login-card .ob-acts button').id, text: document.querySelector('.login-card').innerText }));
      ok(card.h === 'Create account' && card.first === 'loginb-new' && /Your answers are here\./.test(card.text) && !/reset|Free|Web/.test(card.text), t + 'the card makes an account and says so plainly: ' + JSON.stringify(card));
      await p.fill('#loginmail', 'a@b.co'); await p.fill('#loginpass', 'a long password 1'); await p.click('#loginb-new');
      await p.waitForFunction(() => !LOGIN.open); await p.waitForTimeout(700);
      const x = await p.evaluate(() => { const b = document.getElementById('sumbody'), ps = Array.from(b.querySelectorAll('.s-p')).map(e => e.innerText.replace(/\s+/g, ' ').trim()), f = qzFull(CURP.intake.reads), r = compute();
        return { ps, f, text: ps.join(' | '), sabs: r.sabs.filter(s => s.named).map(s => s.nm), tip: Array.from(document.querySelectorAll('[role=tooltip]')).filter(e => e.offsetParent && getComputedStyle(e).opacity !== '0').map(e => e.textContent) }; });
      seen.push(x);
      /* AND THE ARCHETYPE FOLLOW UP STARTS, as it did off the old quiz: the two
         they agreed with most are offered back for a yes (firstArchs) */
      const fu = await p.evaluate(() => ({ seed: !!CURP.archSeed, two: firstArchs(CURP).map(a => a.nm), ask: fhArch() }));
      ok(fu.seed && fu.two.length === 2 && x.f.arch.names.every(n => fu.two.includes(n)) && /fit\?$/.test(fu.ask), t + 'the two archetypes they scored highest are offered back: ' + JSON.stringify([fu, x.f.arch.names]));
      await p.evaluate(() => { HUB.armed = null; });
      ok(/^(When|After) .+, (you|your phone) .*(usually|seldom) .+\.$/.test(x.ps[0]) && !/less than half|same number/.test(x.text) && /^(Among your|Your) strongest laws: /.test(x.ps[1]) && /(Among your|Your) lowest: /i.test(x.ps[1]), t + 'it leads with their answers: ' + x.ps.slice(0, 2).join(' / '));
      ok(x.f.arch.names.length && x.f.arch.names.every(n => x.text.includes('the ' + n)) && x.f.kid.names.length && x.f.kid.names.every(n => x.text.toLowerCase().includes(n === 'Sad' ? 'sadness' : n.toLowerCase())), t + 'the archetype and childhood answers are read: ' + x.f.arch.names + ' / ' + x.f.kid.names);
      ok(/Do this first\. Tell SeaQ about one recent [a-z]/.test(x.text), t + 'and says what to do first');
      ok(!/no birth data|Nothing is held|No avatar|saboteur/i.test(x.text) && /^Add your birth date and who you want to become/.test(x.ps[x.ps.length - 1]) && !x.sabs.length, t + 'what is missing is one last invitation, and no saboteur: ' + x.ps.slice(-1));
      /* nobody is called Web, and nobody is greeted by a name they never gave */
      const nm = await p.evaluate(() => [relHelloName(), sumRealName(), document.getElementById('psel').selectedOptions[0].textContent, /\bWeb\b/.test(document.body.innerText)]);
      ok(nm[0] === '' && nm[1] === '' && !/Web|reading/.test(nm[2]) && !nm[3], t + 'no label is used as a name: ' + JSON.stringify(nm));
      const said = await p.evaluate(() => ({ talk: sumTalkOpening(compute()), step: Array.from(document.querySelectorAll('#sumbody .s-p')).map(e => e.innerText).filter(v => /^Do this first/.test(v))[0] }));
      ok(said.step && said.talk.includes(said.step.replace(/\s+/g, ' ')), t + 'SeaQ says the first step the page shows: ' + said.talk);
      /* the one button, and the step once it is done */
      const step = () => p.evaluate(() => { setTab(TAB.SUMMARY); render(); const b = document.querySelectorAll('#sumbody [data-sumdo]'); return { n: b.length, go: b[0] && b[0].dataset.sumdo, lab: b[0] && b[0].textContent, text: document.getElementById('sumbody').innerText }; });
      let d = await step(); await p.click('#sumbody [data-sumdo]');
      ok(d.n === 1 && d.go === 'story' && await p.evaluate(() => S.tab === TAB.STORY), t + 'one button, and it takes them to tell it: ' + JSON.stringify([d.n, d.go, d.lab]));
      await p.evaluate(() => { CURP.story.entries.push({ t: new Date().toISOString(), text: 'I was short with him.' }); });
      d = await step(); await p.click('#sumbody [data-sumdo]');
      ok(d.go === 'quick' && /Do this next\./.test(d.text) && await p.evaluate(() => S.tab === TAB.QUICK), t + 'once told, the step is the release');
      const kept = await p.evaluate(() => rcptWrite(CURP, { id: relRunId(), pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [NODES[0].i], lines: 4, said: 4, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }));
      d = await step();
      ok(kept.ok && /First step done\./.test(d.text) && !/Do this first/.test(d.text), t + 'once released, the step is done: ' + JSON.stringify(kept));
      const q = await p.evaluate(() => { setTab(TAB.INTAKE); renderIntake(); const ar = anaArchItems(compute()); return { hd: document.querySelector('.iqa-hh').textContent, f: ar.map(a => a.f), v: ar.map(a => a.v) }; });
      ok(q.hd === 'Your 52 answers are in', t + 'Intake counts the 52: ' + q.hd);
      ok(q.f.every(f => f === '–'), t + 'no archetype prints a figure off nothing measured: ' + JSON.stringify([q.f[0], q.v[0]]));
      await p.context().close(); }
    ok(seen[0].ps[1] !== seen[1].ps[1] && seen[0].f.arch.names.join() !== seen[1].f.arch.names.join() && seen[0].f.kid.names.join() !== seen[1].f.kid.names.join(), 'two very different people get different summaries'); }
  /* a reading from the old 59 statement quiz that never landed is still taken in */
  { const old = require('./fixtures/oldquiz.json').mixed, p = await ctx(1600); await p.goto(base + 'atuned.html'); await up(p);
    await p.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, old.payload]); await p.goto('about:blank'); await p.goto(base + 'atuned.html'); await up(p); await join(p);
    const s = await at(p); ok(!s.unread && !s.waiting && Object.keys(old.laws).every(k => old.laws[k] === null || s.laws[k] === old.laws[k]), 'an old quiz reading waiting in this browser lands: ' + JSON.stringify([s.cur, s.unread, !!s.waiting])); await p.context().close(); }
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
