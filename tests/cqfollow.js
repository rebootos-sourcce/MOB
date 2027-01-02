#!/usr/bin/env node
/* REPLAY, his voice talk of 25 December (profile Lance): a follow-up is answered
   from the record and the product's own definitions, never the same line twice.
   Real app code, the network shut, the reply model a stand-in.
        NODE_PATH=<playwright> node tests/cqfollow.js
        ATUNED_FILE=other.html node tests/cqfollow.js          (SHOW=1 prints each turn) */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stand-in', brief: true, briefRevision: 'person-brief-2', wantsRevision: 'talk-wants-1' };
/* his turns, and what the live model can only have answered for the app to say what he heard:
   wants is the name it gave, text its own words */
const TALK = [
  ['Hey, what\'s my heaviest load right now?', null],
  ['What do you mean?', ['heaviest-pattern', 'I mean the heaviest one.']],
  ['Tell me more.', ['none', 'I don\'t have that detail yet. I do know your last release was a collapse. What\'s felt most charged since then?']],
  ['Why can\'t you tell me about compulsion?', ['heaviest-pattern', 'Okay.']],
  ['What do you mean safety rituals?', ['heaviest-pattern', 'Okay.']],
  ['Can you tell me about my avatar today? What are my rituals?', ['todays-ritual', 'Here is your ritual.']],
  ['Can we set up a ritual?', null],
  ['Are you offering me a ritual? Can you hear me?', ['none', 'I can hear you. You asked to set up a ritual, and I jumped ahead instead of asking what you wanted. Do you want to set up a new one?']]];
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const sent = []; let model = ['none', 'Go on.'];
  await cx.route(/\.workers\.dev\/v[12]\/voice\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (!/reply$/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    const b = JSON.parse(rq.postData()); sent.push(b);
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
      act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: model[1], line: model[1], wants: model[0], claims: [] }) }).catch(() => {}); });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
    loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'cqfollow'; o.name = 'Lance'; delete o.ex; delete o.example; delete o.showonly;
    o.story = { text: '', entries: [] }; Object.keys(o.axes).forEach(k => { o.axes[k] = { held: 2, opp: 0 }; }); o.addr = { 12: 10 }; PROFILES.push(o); CURP = o; loadProfile(CURP); S.who = 0; ST_TEXT = ''; srcFresh(); setTab(TAB.STORY); render();
    window.__said = []; const sp = stSrcSpeak; stSrcSpeak = function (l) { if (l) window.__said.push(String(l)); return sp.apply(this, arguments); };
  });
  await p.waitForTimeout(800);
  const turn = async (t, w) => {
    model = w || ['none', 'Go on.']; const k = sent.length;
    await p.evaluate(t => { window.__said.length = 0; const r = SRC_CHAT[SRC_CHAT.length - 1]; window.__last = r; SRC_CDRAFT = t; srcChatSend(); }, t);
    for (let i = 0; i < 60 && sent.length === k; i++) await p.waitForTimeout(40);
    await p.waitForFunction(() => !SRC_MODEL.pending, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(150);
    const o = await p.evaluate(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; const h = HUB.log[HUB.log.length - 1];
      return { shown: window.__said[window.__said.length - 1] || (r && r !== window.__last && r.w === 'src' ? r.q : '') || (h && h.line) || '', armed: HUB.armed && HUB.armed.kind, set: HUB.set && HUB.set.step }; });
    o.body = sent.length > k ? sent[sent.length - 1] : null; o.local = o.body === null; return o; };
  for (let i = 0; i < 5 && !sent.length; i++) await turn('could we get this moving somehow ' + i);
  await p.evaluate(() => { srcFresh(); ST_TEXT = ''; HUB.log.length = 0; HUB.armed = null; HUB.set = null; });
  const got = [];
  for (const [said, w] of TALK) { const o = await turn(said, w); o.said = said; got.push(o);
    if (process.env.SHOW) console.log('\nHIM  ' + said + '\nCQ   ' + o.shown + '\n     ' + (o.local ? 'no model call' : 'model asked, act ' + o.body.act + ', stand-in wants ' + model[0]) + ', armed ' + o.armed + ', setup ' + o.set
      + (o.body && process.env.SHOW > 1 ? '\n     sent ' + JSON.stringify(o.body) : '')); }
  const lines = got.map(o => o.shown);
  /* 25 December (30f6c6998): where the weight sits, then the pattern, then a layer per "tell me more" */
  ok(/^The map puts your heaviest weight in your .+\. The pattern there is compulsion/.test(lines[0]), 'the heaviest is named: ' + lines[0]);
  ok(lines.every(Boolean), 'every turn is answered');
  ok(new Set(lines).size === lines.length, 'no line twice: ' + (lines.length - new Set(lines).size) + ' repeated');
  ok(/pelvic|repeat it until it locks/i.test(lines[1]) && lines[1] !== lines[0], '"what do you mean" explains compulsion: ' + lines[1]);
  ok(!/don't have that detail/.test(lines[2]) && lines[2].length > 20, '"tell me more" has more from the record: ' + lines[2]);
  ok(/compulsion/i.test(lines[3]) && !/^Your heaviest is/.test(lines[3]), '"why can\'t you tell me" answers: ' + lines[3]);
  ok(/safety ritual/i.test(lines[4]) && !/^Your heaviest is/.test(lines[4]), '"what do you mean safety rituals" explains the words: ' + lines[4]);
  ok(/avatar/i.test(lines[5]) && /ritual/i.test(lines[5]), 'both halves of the two asks: ' + lines[5]);
  ok(/^Do you want .+, or another\?$/.test(lines[6]), 'the setup asks a whole sentence: ' + lines[6]);
  ok(/hear you/i.test(lines[7]) && /ritual/i.test(lines[7]) && !/jumped ahead/.test(lines[7]) && got[7].set === 'k', 'she hears him, the offer is said and the setup still waits: ' + lines[7] + ' (' + got[7].set + ')');
  /* the same ask again, and again: never the same line, and the words go on to the model when there is nothing left */
  await p.evaluate(() => { srcFresh(); ST_TEXT = ''; HUB.log.length = 0; HUB.armed = null; HUB.set = null; });
  const again = [];
  for (let i = 0; i < 7; i++) again.push((await turn('What\'s my heaviest load right now?')).shown);
  ok(new Set(again).size === again.length, 'the heaviest asked seven times is never said the same way twice in a row: ' + again.join(' / '));
  await p.evaluate(() => { srcFresh(); ST_TEXT = ''; HUB.log.length = 0; HUB.armed = null; HUB.set = null; });
  await turn('what\'s my heaviest load'); let end = '';
  for (let i = 0; i < 9 && !/That is all the map holds/.test(end); i++) end = (await turn('tell me more')).shown;
  const yes = await turn('release it'); ok(/That is all the map holds on that spot\. Which parts of it fit you\?$/.test(end) && /or longer, or shorter/.test(yes.shown) && yes.armed === 'count', 'the layers end on a question, and asking for the release asks how long and starts nothing: ' + JSON.stringify([end, yes.shown, yes.armed]));
  await p.evaluate(() => { HUB.armed = null; srcFresh(); HUB.log.length = 0; });
  await turn('what\'s my heaviest load');
  await turn('I had a long day with my brother', ['none', 'What did he do?']);
  const later = await turn('What do you mean?', ['none', 'I mean what your brother did today.']);
  ok(!later.local, 'once the talk has moved on, "what do you mean" is the talk\'s and not the card\'s');
  const cold = await turn('what is new', null); ok(!/compulsion is the pattern/i.test(cold.shown), '"what is new" is not read as an address');
  ok(got.every(o => (o.shown.match(/\?/g) || []).length <= 1), 'one question at a time');
  ok(!/doctor|therap|professional/i.test(lines.join(' ')), 'no advice to see anybody');
  ok(!errs.length, 'no page error: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (fails.length ? fails.length + ' of ' + n + ' FAILED' : 'all ' + n + ' checks passed'));
  process.exit(fails.length ? 1 : 0);
})();
