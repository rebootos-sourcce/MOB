#!/usr/bin/env node
/* ============================================================
   PICK UP WHERE WE LEFT OFF, 31 December. node tests/talkpickup.js

   A recorded talk failed. The recogniser wrote SeaQ's name as "AC", so the
   request after it went to the model as a story. "Pull a thread" was matched
   by nothing in any form. The line that did answer read a label back and asked
   nothing, and "what do you mean" after it went to a model that had been sent
   no thread. Asked to lead, SeaQ did not.

   Real Chromium, a stand in model that keeps every request body, invented
   words only. The lines said to her are the talk's, made neutral.

        NODE_PATH=<playwright> node tests/talkpickup.js
        ATUNED_FILE=other.html node tests/talkpickup.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const J = JSON.stringify;
const g = t => console.log('\n=== ' + t + ' ===');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stand-in', brief: true };
const STORY = 'Dinner was loud on Sunday. My parents argued about the car and I went quiet at the table.';
const SAID = 'My parents argued about the car and I went quiet at the table';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const errs = [];
  /* a page per talk, so no line of one is standing in the next. rows are the saved threads, entries the journal */
  const open = async (rows, entries, o) => {
    o = o || {};
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const sent = [];
    await cx.route(/\.workers\.dev\/v[12]\/voice\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
    await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, r => {
      const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
      if (!/reply$/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
      const b = JSON.parse(rq.postData()); sent.push(b);
      return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
        act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: 'What stands out to you in that?', line: 'What stands out to you in that?', claims: [] }) }).catch(() => {}); });
    await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
    const p = await cx.newPage(); p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.waitForTimeout(400);
    const day = await p.evaluate(({ rows, entries, past }) => {
      if (typeof OB !== 'undefined' && OB.open) obClose();
      SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
      loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'mine'; o.name = 'Mine';
      const at = new Date(Date.now() - 3 * 864e5); at.setHours(12, 0, 0, 0);
      o.story = { text: '', entries: entries.map(t => ({ t: at.toISOString(), text: t })) };
      PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; SRC_CHAT.length = 0; setTab(TAB.STORY); render(); hrFirst();
      if (past === false) srcPastSet(false, true);
      /* rows newest first, each written the way a yes writes one */
      rows.slice().reverse().forEach((r, i) => {
        thrRecord(CURP.id, [{ id: 't' + i + r.p.replace(/\W/g, ''), p: r.p, a: 'moment', loss: !!r.loss }], { now: Date.now() - (rows.length - i) * 1000, own: true });
        if (r.told) thrStory(CURP.id, ['t' + i + r.p.replace(/\W/g, '')], at.toISOString(), true);
        if (r.piece) thrAddPiece(CURP.id, { id: 't' + i + r.p.replace(/\W/g, ''), p: r.p }, { p: r.piece }, Date.now() - 2 * 864e5, true);
        if (r.rest) thrRest(CURP.id, { id: 't' + i + r.p.replace(/\W/g, ''), p: r.p }, Date.now(), true);
      });
      window.SAYS = []; const speak = stSrcSpeak; stSrcSpeak = function (l) { SAYS.push(String(l)); return false; };
      return at.toLocaleDateString('en-US', { weekday: 'long' }); }, { rows, entries, past: o.past });
    /* one line said to her: {hub: what the hub answered, or null when the line went on as talk} */
    const say = async t => {
      const k = sent.length;
      const r = await p.evaluate(t => { const at = SAYS.length, before = ST_TEXT; SRC_CDRAFT = t;
        const taken = hubTry(t); if (!taken) srcChatSend(); return { taken, line: SAYS.slice(at).join(' '), entry: ST_TEXT, before }; }, t);
      if (!r.taken) { for (let i = 0; i < 60 && sent.length === k; i++) await p.waitForTimeout(100);
        await p.waitForFunction(() => !SRC_MODEL.pending, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(100); }
      console.log('        him: ' + t + '\n        SeaQ: ' + (r.taken ? r.line : '(to the model, as talk)'));
      return Object.assign(r, { line: r.taken ? r.line : null }); };
    return { p, cx, sent, say, day };
  };
  const q1 = l => (String(l || '').match(/\?/g) || []).length === 1;
  const parents = [{ p: 'the parents thing', told: true }];

  g('CAUSE 1 · her name as the recogniser writes it');
  for (const t of ['Hey AC, let\'s pick up from where we left off.', 'hey a c, pull a thread', 'AC, pull a thread', 'A C can you pull a thread', 'ok AC where were we', 'Hey CQ, let\'s pick up from where we left off.']) {
    const s = await open(parents, [STORY]); const r = await s.say(t);
    ok(r.line && r.line.indexOf('went quiet at the table') >= 0, 'her name, then the request: ' + t); await s.cx.close(); }
  {
    const s = await open(parents, [STORY]);
    for (const t of ['The AC broke and it was hot all night.', 'AC is broken again at work.', 'My AC unit stopped and my dad blamed me.']) {
      const r = await s.say(t); ok(r.line === null && r.entry.indexOf(t) >= 0, 'a story about a machine stays a story: ' + t); }
    await s.cx.close();
  }

  g('CAUSE 2 · pull a thread, and the ways to ask to go back');
  for (const t of ['Let\'s pull on a thread.', 'I want you to pull a thread.', 'Can you pull a thread?', 'Pull a thread.', 'Is the thread button working?',
    'Do you have any threads you want to pull?', 'Continue where we left off.', 'No, let\'s get back to my story.', 'Let\'s go back to the parents thing.',
    'Take me back to last time.', 'Take me last time you were on the parents thing.', 'What do you mean? We were on the parents thing.',
    'That really has to be fixed. Okay, hey CQ, let\'s pick up from where we left off.',
    'So there is a logic problem and my engineering team has to look at it because it keeps happening to me every time we talk hey AC pull a thread']) {
    const s = await open(parents, [STORY]); const r = await s.say(t);
    ok(r.line && r.line.indexOf(SAID) >= 0 && q1(r.line), 'heard, his words and one question: ' + t); await s.cx.close(); }
  {
    const s = await open(parents, [STORY]);
    for (const t of ['He pulled a thread on my sweater and laughed.', 'We left off work early and drove home.', 'I want you to know he pulled a thread on my sweater.',
      'We go back to the parents thing every Christmas and it ruins dinner.', 'She said can you pull a thread through this needle for me.',
      'My boss asked what were we on about and then he walked out.', 'Then hey, we left off work early and nobody cared at all.',
      'I get back to my story writing on Fridays when the house is quiet.', 'We were on the boat thing all afternoon and got burnt.']) {
      const r = await s.say(t); ok(r.line === null, 'a story, not a request: ' + t); }
    await s.cx.close();
  }

  g('CAUSE 3 · the said pickup: the day, their words, one question, and it waits');
  {
    const s = await open(parents, [STORY]); const r = await s.say('Where were we?');
    ok(r.line === 'On ' + s.day + ' you said "' + SAID + '". What\'s happened with it since?', 'day, own words, question: ' + r.line);
    ok(!/start there/i.test(r.line), 'never "start there whenever you like"');
    const a = await s.say('My mum rang me about it yesterday and I let it ring.');
    ok(a.line && q1(a.line), 'the answer is taken by the thread, which asks one thing: ' + a.line);
    ok(a.entry.indexOf('let it ring') >= 0, 'and what they said is on their story');
    ok(s.sent.length === 0, 'with no model in it');
    await s.cx.close();
  }
  {
    const s = await open([{ p: 'the parents thing', piece: 'I never ask them for anything' }], []); const r = await s.say('pull a thread');
    ok(r.line && r.line.indexOf('I never ask them for anything') >= 0 && q1(r.line), 'a vague name, so the piece they told: ' + r.line); await s.cx.close();
  }
  {
    const s = await open([], []); const r = await s.say('Hey AC, let\'s pick up where we left off.');
    ok(r.line && q1(r.line) && !/nothing is open/i.test(r.line), 'nothing saved, so a real question: ' + r.line); await s.cx.close();
  }
  {
    const s = await open([{ p: 'the funeral', loss: true }, { p: 'the parents thing', told: true }], [STORY]); const r = await s.say('pull a thread');
    ok(r.line && r.line.indexOf('funeral') < 0 && r.line.indexOf(SAID) >= 0, 'a loss is never brought up first: ' + r.line); await s.cx.close();
  }
  {
    const s = await open([{ p: 'the parents thing', told: true, rest: true }], [STORY]); const r = await s.say('pull a thread');
    ok(r.line && r.line.indexOf('parents') < 0 && q1(r.line), 'one resting is not pulled, by its name or its entry: ' + r.line); await s.cx.close();
  }
  {
    const s = await open(parents, [STORY], { past: false }); const r = await s.say('pull a thread');
    ok(r.line && r.line.indexOf('the parents thing') >= 0 && r.line.indexOf('quiet') < 0 && q1(r.line), 'past entries off, so only the name: ' + r.line); await s.cx.close();
  }

  g('CAUSE 4 · what does her own line mean');
  for (const t of ['What parents thing?', 'What do you mean?', 'What\'s the subject?', 'What do you mean by parents thing?', 'When you say parent thing, what\'s the subject? Hello?']) {
    const s = await open(parents, [STORY]); await s.say('where were we'); const r = await s.say(t);
    ok(r.line && r.line.indexOf(SAID) >= 0 && q1(r.line) && s.sent.length === 0, 'answered from the stored thread: ' + t); await s.cx.close(); }
  {
    const s = await open([{ p: 'the parents thing' }], []); await s.say('where were we'); const r = await s.say('what parents thing?');
    ok(r.line && /only/i.test(r.line) && q1(r.line), 'only a name saved, and she says so: ' + r.line); await s.cx.close();
  }
  {
    const s = await open(parents, [STORY]); const r = await s.say('What do you mean, she said, and then she left the room.');
    ok(r.line === null, 'reported speech stays a story'); await s.say('where were we');
    const a = await s.say('What do you mean, she shouted, and slammed the door on me.');
    ok(!a.line || a.line.indexOf('I mean what you told me') < 0, 'even right after her line: ' + a.line); await s.cx.close();
  }

  g('ASKED, THEN SOMETHING ELSE · not every turn is the answer to her question');
  for (const t of ['What AC?', 'Switching gears, let\'s talk.', 'Why are you so slow?']) {
    const s = await open(parents, [STORY]); await s.say('where were we'); const r = await s.say(t);
    ok(r.line === null, 'goes to the talk, not up the ladder: ' + t + ' ' + J(r.line)); await s.cx.close(); }
  {
    const s = await open(parents, [STORY]); await s.say('where were we');
    const r = await s.say('I want you to pull a thread. Can you pull a thread? Is the thread button working?');
    ok(r.line && r.line.indexOf(SAID) >= 0, 'asked three ways in one breath: ' + r.line);
    const a = await s.say('Do you have any threads you want to pull? Are you asking me any questions?');
    ok(a.line && !/setting this up/.test(a.line) && q1(a.line), 'and two asks over a waiting question: ' + a.line); await s.cx.close();
  }

  g('CAUSE 5 · asked to lead, she leads');
  {
    const s = await open([{ p: 'the parents thing', told: true }, { p: 'the boss thing', piece: 'I cannot say no to him' }], [STORY]);
    const seen = [];
    for (const t of ['Do you have anything to say to me?', 'Are you asking me any questions?', 'Are you curious about what is going on in my life?', 'Hello?']) {
      const r = await s.say(t); ok(r.line && q1(r.line), 'she asks: ' + t); seen.push(r.line); }
    ok(/cannot say no to him|went quiet/.test(seen[0]), 'from a thread first: ' + seen[0]);
    ok(new Set(seen).size === seen.length, 'and not the same line over: ' + J(seen));
    ok(seen[3] === 'I\'m here. ' + seen[2], 'a hello while her question waits is answered and the question said whole: ' + seen[3]);
    await s.cx.close();
  }
  {
    const s = await open(parents, [STORY]); const r = await s.say('Hello?');
    ok(r.line === null || r.line.indexOf('quiet') < 0, 'a first hello is a greeting, not a pickup: ' + r.line);
    await s.say('it was a long week at work'); const a = await s.say('I said hello and she walked right past me.');
    ok(a.line === null, 'a hello inside a story is a story'); const b = await s.say('Hello?');
    ok(b.line && q1(b.line), 'alone, with the talk under way, she asks: ' + b.line); await s.cx.close();
  }

  g('THE WIRE · an earlier day\'s words are not sent by quoting them');
  {
    const s = await open(parents, [STORY]);
    const a = await s.say('where were we'), b = await s.say('what parents thing?'), c = await s.say('Are you asking me any questions?');
    await s.say('what is the weather like where you are');
    ok(a.line && b.line && c.line && s.sent.length === 1, 'three lines from the browser, then one turn to the model');
    const body = s.sent[0] || { recent: [] };
    ok((body.recent || []).every(x => x.speaker !== 'me' || x.text.indexOf('table') < 0), 'no line of hers carries the entry: ' + J(body.recent));
    ok((body.recent || []).every(x => Object.keys(x).sort().join() === 'speaker,text'), 'and no new field');
    await s.cx.close();
  }

  ok(!errs.length, 'no page errors ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
