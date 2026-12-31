#!/usr/bin/env node
/* ============================================================
   CQ ASKS WHAT TO CALL THEM, ONCE. node tests/cqname.js

   The owner, 22 December: "The AI should know my fucking name ... just say
   your name". CQ was given the first name and nothing asked anybody for one.
   Real Chromium, a blank profile, typed turns through the same door a spoken
   one takes. No voice and no model. The reader's phrasings are in
   tests/engine.js.

        NODE_PATH=<playwright> node tests/cqname.js
   ============================================================ */
'use strict';
const E = require('../engine.js');
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
/* served from a made up address: under file:// a reload sometimes came back to
   an empty browser store, which read as a lost name */
const BUILD = fs.readFileSync(path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')));
const FILE = 'http://localhost:9/source.html?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const ASK = 'Hey. What should I call you?';

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const errs = [];
  for (const W of [1600, 390]) {
    console.log('\n=== at ' + W + ' ===');
    const fresh = async () => {
      const cx = await browser.newContext({ viewport: { width: W, height: W === 390 ? 844 : 1000 } });
      await cx.route(/\.workers\.dev\//, r => r.abort());
      await cx.route('http://localhost:9/**', r => r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: BUILD }));
      await cx.addInitScript(() => localStorage.setItem('source.intro.seen', '1'));
      const p = await cx.newPage(); p.on('pageerror', e => errs.push(e.message));
      await p.goto(FILE, { waitUntil: 'load' });
      await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
      await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); });
      await p.waitForTimeout(400);
      return p;
    };
    const look = p => p.evaluate(() => ({ first: CURP.who.first, open: srcOpen(), hello: relHelloName(),
      chip: document.querySelector('#psel option[value="0"]').textContent,
      said: (TALKR.rows.filter(x => x.w === 'src').map(x => talkrText(x)).pop()) || '' }));
    const say = (p, t) => p.evaluate(v => hubTry(v), t);

    let p = await fresh(), r = await look(p);
    ok(r.open === ASK && r.chip === 'Profile' && !r.first, 'no name: the opener asks, the top bar reads Profile: ' + JSON.stringify(r));
    ok(await say(p, "I'm Lance") === true, 'the answer is taken as an answer and not as a story');
    r = await look(p);
    ok(r.first === 'Lance' && r.chip === 'Lance' && r.hello === 'Lance' && E.cqHelloIs(r.open) && r.open.indexOf(', Lance') > 0, 'kept at once, and used by the opener, the release greeting and the top bar: ' + JSON.stringify(r));
    ok(r.said === 'Good to meet you, Lance. What’s going on?', 'she says so: ' + r.said);
    ok(await p.evaluate(() => authVoiceText('Good to meet you, Lance. What’s going on?')) === 'Good to meet you. What’s going on?', 'the voice never gets the name');
    await p.reload({ waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.waitForTimeout(600);
    r = await look(p);
    ok(r.first === 'Lance' && r.chip === 'Lance', 'still there after a reload: ' + JSON.stringify(r));
    await say(p, 'call me Sam'); r = await look(p);
    ok(r.first === 'Sam' && r.chip === 'Sam' && r.said === 'Okay, Sam. I’ll call you that.', 'changed by saying so: ' + JSON.stringify(r));
    await p.evaluate(() => { setTab(TAB.STORY); CURP.name = 'You'; });
    await p.evaluate(() => { const i = document.createElement('input'); i.id = 'acpnm'; i.value = 'Maya Chen'; document.body.appendChild(i); accProfSave(); });
    r = await look(p);
    ok(r.first === 'Maya' && r.chip === 'Maya', 'changed in Profiles: ' + JSON.stringify(r));

    p = await fresh(); await look(p);
    ok(await say(p, 'Hope') === true, 'a word that is also a name is taken');
    r = await look(p);
    ok(!r.first && r.said === 'Did I get that right, Hope?', 'and asked, not kept: ' + JSON.stringify(r));
    ok(await p.evaluate(() => authVoiceText('Did I get that right, Hope?')) === 'Did I get that right?', 'the voice does not get it either');
    await say(p, 'yes'); r = await look(p);
    ok(r.first === 'Hope' && r.chip === 'Hope', 'a yes keeps it: ' + JSON.stringify(r));

    p = await fresh(); await look(p);
    await say(p, 'lance'); await say(p, "no, it's Sam"); r = await look(p);
    ok(r.first === 'Sam', 'a no with the right name keeps the right one: ' + JSON.stringify(r));

    for (const t of ['no thanks', 'skip']) {
      p = await fresh(); await look(p);
      ok(await say(p, t) === true, '"' + t + '" is an answer');
      r = await look(p);
      ok(!r.first && E.cqHelloIs(r.open) && r.open.indexOf('{') < 0 && r.said === 'That’s fine. What’s going on?', 'and she moves on: ' + JSON.stringify(r));
      await p.reload({ waitUntil: 'load' });
      await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
      await p.waitForTimeout(600);
      ok((await look(p)).open !== ASK, 'and is not asked again after a reload');
    }

    p = await fresh(); await look(p);
    await p.evaluate(() => SRC_CHAT.push({ w: 'src', q: CQN_ASK, key: 'open|t' }));
    /* a feeling in one word is their answer to CQ and never their name, 26 December: "Hesitant." was kept as it */
    for (const t of ['Hesitant.', 'Small.', 'Frustrated.', 'Hmm.']) {
      p = await fresh(); await look(p);
      ok(await say(p, t) === false, '"' + t + '" is not taken: it goes on as their words');
      ok(!(await look(p)).first, 'and no name is kept from "' + t + '"');
    }
    ok(await say(p, "I'm tired") === false, '"I\'m tired" is not taken: it goes on as their words');
    r = await look(p);
    ok(!r.first && E.cqHelloIs(r.open), 'nothing kept, and the question is spent: ' + JSON.stringify(r));
    ok(await say(p, 'Lance') === false, 'a lone word later is not read as a name');

    p = await fresh();
    await p.evaluate(() => { loadP(2); });
    ok(await p.evaluate(() => srcOpen() !== CQN_ASK), 'a worked example is never asked');
  }
  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
