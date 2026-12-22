#!/usr/bin/env node
/* ============================================================
   THE HUB, 22 December. node tests/hub.js

   The owner's vision: CQ on the Story dashboard is the hub, "if I never went
   to any other screen, I could run a release from here". CQ never acts by
   itself. A fixed intent list is matched in the person's own words
   (engine/hubintent.js), the app runs the action (ui/hub.js), and CQ says a
   canned line about the result. Real Chromium, a stubbed microphone and a
   model that is never allowed to answer, so a request that reaches the model
   is a request the hub missed.

   EACH INTENT   the spoken phrase makes the right tab or screen happen and
                 CQ says the right line, and the model is never asked
   THE STORY     "the boss thing" finds the boss entry first and CQ names
                 what it found; a story that is not there is "which story?"
   THE YES       a yes with nothing staged does nothing, a yes after any other
                 turn does nothing, a yes that follows the question starts it
   EXAMPLE       a worked example is drawn the screen and never written
   NOT A TURN    a request is not filed as a story turn; ordinary speech is

   CHECKED RED FIRST against the build from before this change (trunk at
   9512ae98d): every group fails by name there.

        NODE_PATH=<playwright> node tests/hub.js
        ATUNED_FILE=other.html node tests/hub.js
   ============================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');

const TA = fs.readFileSync(path.join(__dirname, 'talkack.js'), 'utf8');
const MIC = eval('(' + TA.slice(TA.indexOf('const MIC = () =>') + 12, TA.indexOf('\nasync function open')).replace(/;\s*$/, '') + ')');
const wav = eval(TA.slice(TA.indexOf('const wav = ') + 12, TA.indexOf('const CORS')).replace(/;\s*$/, ''));
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' },
  identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'mock-model' };
const STORY = 'I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight. I was furious and ashamed when he laughed at me and my jaw clenched.';

async function open(browser) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const asks = [];
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(0.4, 0.05) }); });
  await cx.route(/\.workers\.dev\/v2\/voice\/(capabilities|stream)/, r => r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/capabilities/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    asks.push(Date.now());
    return r.fulfill({ status: 502, headers: JSONH, body: '{"code":"upstream"}' }).catch(() => {}); });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.asks = asks; p.cx = cx;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    /* what CQ says is read at the one place every spoken line goes through */
    window.__said = [];
    const sp = stSrcSpeak; stSrcSpeak = function (line, o) { if (o && o.kind === 'reading' && line) window.__said.push(String(line)); return sp.apply(this, arguments); };
    /* a record that has written about a boss, so "the boss thing" has a story to find */
    CURP.story = CURP.story || { entries: [] };
    CURP.story.entries.push({ t: new Date().toISOString(), text: 'My boss humiliated me in front of the whole team and I was furious and ashamed.' });
    setTab(TAB.STORY); render(); });
  return p;
}
const live = p => p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 20000 }).then(() => true, () => false);
const afterGreeting = async p => { await p.waitForFunction(() => ST_HUSH, null, { timeout: 15000 }).catch(() => {}); return live(p); };
const turns = p => p.evaluate(() => SRC_CHAT.filter(x => x.w === 'me').map(x => x.t));
const said = p => p.evaluate(() => window.__said.slice());
/* say a sentence into the microphone and give the page a beat */
const say = async (p, t) => { await live(p); await p.evaluate(x => __mic.say(x), t); await p.waitForTimeout(500); };
const start = async browser => { const p = await open(browser); await p.evaluate(() => stMic()); await afterGreeting(p); await p.evaluate(() => { window.__said.length = 0; }); return p; };
const rel = p => p.evaluate(() => ({ open: !!RUN.open, staged: !!(RUN.qrReady && !RUN.qrReady.going), going: !!(RUN.qrReady && RUN.qrReady.going), ids: RUN.qrReady ? RUN.qrReady.ids.slice() : [], phase: RUN.phase, tab: S.tab }));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('THE STORY · "the boss thing" is found first, named, and waits for a yes');
  {
    const p = await start(browser);
    await say(p, 'let us do a quick release on the boss thing');
    const r = await rel(p), s = await said(p);
    ok(r.open && r.staged && r.ids.length > 0, 'the quick release stands at its ready screen: ' + JSON.stringify(r));
    ok(s.length === 1 && /^That's .+\. Start\?$/.test(s[0]), 'CQ names what it found and asks: ' + JSON.stringify(s));
    const names = await p.evaluate(() => RUN.qrReady.ids.map(i => BY[i].k.toLowerCase()));
    const first3 = names.slice(0, 3).map(k => k.replace(/\s*\([^)]*\)/g, ''));
    ok(first3.every(k => s[0].toLowerCase().indexOf(k) >= 0) && (names.length <= 3 || /patterns, starting with/.test(s[0])), 'named, or counted and led by three: ' + JSON.stringify([names, s[0]]));
    ok(p.asks.length === 0, 'the model was never asked: ' + p.asks.length);
    ok((await turns(p)).length === 0, 'the request is not filed as a story turn: ' + JSON.stringify(await turns(p)));
    ok(!(await rel(p)).going, 'nothing has started before the yes');
    await p.evaluate(() => { window.__said.length = 1; });
    await say(p, 'yes');
    const r2 = await rel(p), s2 = await said(p);
    ok(r2.going || r2.phase !== 'idle' || !r2.staged, 'the yes starts the release: ' + JSON.stringify(r2));
    ok(s2[1] === 'Starting.', 'CQ says it is starting: ' + JSON.stringify(s2));
    ok(p.asks.length === 0 && (await turns(p)).length === 0, 'and still no model and no story turn');
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'do a quick release on the zebra thing');
    const r = await rel(p), s = await said(p);
    ok(!r.open && /^Which story\?/.test(s[0] || ''), 'a story that is not there is asked for, not guessed at (the three heaviest are never picked): ' + JSON.stringify([r.open, s]));
    await say(p, 'yes');
    ok(!(await rel(p)).open, 'and a yes after it starts nothing');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release');
    const r0 = await rel(p), s0 = await said(p);
    ok(!r0.open && /^That did not open\. Nothing has changed\.$/.test(s0[0] || ''), 'a record with nothing to release says so and opens nothing: ' + JSON.stringify([r0.open, s0]));
    await p.evaluate(() => { qpgIds = function () { return [1, 2]; }; window.__said.length = 0; });
    await say(p, 'quick release');
    const r = await rel(p), s = await said(p);
    ok(r.open && r.staged && /^You named nothing, so I took your heaviest\. That's fear and shame\. Start\?$/.test(s[0] || ''), 'with no story named it takes the heaviest and says so, by name: ' + JSON.stringify([r.staged, s]));
    await p.cx.close();
  }

  g('THE YES · only the very next turn, only for what was named');
  {
    const p = await start(browser);
    await say(p, 'yes');
    ok(!(await rel(p)).open && (await said(p)).length === 0, 'a yes with nothing staged does nothing and CQ says nothing');
    await say(p, 'go');
    ok(!(await rel(p)).open, 'neither does a go');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release on the boss thing');
    await say(p, 'my father called me in again');
    await say(p, 'yes');
    const r = await rel(p);
    ok(r.staged && !r.going, 'a different turn between the question and the yes drops the question; the yes starts nothing: ' + JSON.stringify(r));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release on the boss thing');
    await say(p, 'no');
    const s = await said(p);
    ok(/^Okay\. Nothing has started\.$/.test(s[1] || ''), 'a no is answered: ' + JSON.stringify(s));
    await say(p, 'yes');
    ok(!(await rel(p)).going, 'and a yes after the no starts nothing');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release on the boss thing');
    await p.evaluate(() => { HUB.armed.at -= 91000; });
    await say(p, 'yes');
    ok(!(await rel(p)).going, 'silence is a no: a yes after 90 seconds starts nothing');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release on the boss thing');
    await p.evaluate(() => { HUB.armed.key = '999'; });
    await say(p, 'yes');
    ok(!(await rel(p)).going, 'a screen that is not the one CQ named is not started by the yes');
    await p.cx.close();
  }

  g('EACH INTENT · the phrase, the surface, the line, and no model');
  {
    const p = await start(browser);
    const tabs = [['show me my body', 'ENERGY'], ['show me the field', 'FIELD'], ['show me my compass', 'COMPASS'], ['show me my ritual', 'RITUAL']];
    for (const [phrase, k] of tabs) {
      await p.evaluate(() => { window.__said.length = 0; setTab(TAB.STORY); });
      await say(p, phrase);
      const got = await p.evaluate(k => ({ tab: S.tab, want: TABREAL(TAB[k]), said: window.__said.slice() }), k);
      ok(got.tab === got.want && got.said.join('|') === 'Here.', phrase + ' opens ' + k + ' and CQ says Here.: ' + JSON.stringify(got));
      await live(p);
    }
    ok(p.asks.length === 0, 'none of them asked the model');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    const cases = [
      ['how is my avatar', /^(The avatar is releasing .+ first\. .+|The avatar has nothing queued to release yet\.)$/],
      ['what is heaviest', /^(Your heaviest is [a-z ]+(\. It is about .+\.|\.)|Nothing .+)$/],
      ['what changed this week', /\S/],
      ['start my ritual', /^(You have no ritual yet\.|Nothing is due today\.|Today is .+\.)$/]];
    for (const [phrase, rx] of cases) {
      await p.evaluate(() => { window.__said.length = 0; setTab(TAB.STORY); });
      await say(p, phrase);
      const s = await said(p);
      ok(s.length === 1 && rx.test(s[0]), phrase + ' is answered by one line that fits: ' + JSON.stringify(s));
      await live(p);
    }
    const tab = await p.evaluate(() => S.tab === TABREAL(TAB.STORY));
    ok(tab, 'asking for the ritual reads it and leaves the page where it was');
    ok(p.asks.length === 0 && (await turns(p)).length === 0, 'no model, and no story turn, for any of the four');
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    /* the ritual's own toggle is never pressed: a day logged stays logged */
    const p = await start(browser);
    const before = await p.evaluate(() => JSON.stringify(CURP.practice || null));
    await say(p, 'start my ritual'); await say(p, 'start my ritual');
    const after = await p.evaluate(() => JSON.stringify(CURP.practice || null));
    ok(before === after, 'asking for the ritual twice writes nothing to the record (ritLog is never called)');
    await p.cx.close();
  }

  g('TYPED · the same door');
  {
    const p = await start(browser);
    await p.evaluate(() => { SRC_CDRAFT = 'show me the field'; srcChatSend(); });
    await p.waitForTimeout(400);
    const got = await p.evaluate(() => ({ tab: S.tab === TABREAL(TAB.FIELD), said: window.__said.slice() }));
    ok(got.tab && got.said[0] === 'Here.', 'a typed request is answered the same way: ' + JSON.stringify(got));
    await p.cx.close();
  }

  g('A WORKED EXAMPLE · drawn the screen, never written');
  {
    const p = await start(browser);
    await p.evaluate(() => { showMark(CURP); });
    await p.waitForTimeout(2000);
    const before = await p.evaluate(() => JSON.stringify([CURP.story, CURP.history, CURP.relhits || null, localStorage.getItem('source.profiles')]));
    await say(p, 'quick release on the boss thing');
    const s = await said(p), r = await rel(p);
    ok(/worked example/.test(s[0] || '') && !/Start\?/.test(s[0] || ''), 'CQ says it is a worked example and does not ask to start: ' + JSON.stringify(s));
    ok(await p.evaluate(() => HUB.armed === null), 'nothing is armed for a yes');
    const after = await p.evaluate(() => JSON.stringify([CURP.story, CURP.history, CURP.relhits || null, localStorage.getItem('source.profiles')]));
    ok(before === after, 'the record and the store are exactly as they were' + (before === after ? '' : ' ' + before.slice(0,200) + ' => ' + after.slice(0,200) + ' ' + [0, 1, 2, 3].filter(i => JSON.parse(before)[i] !== JSON.parse(after)[i] && JSON.stringify(JSON.parse(before)[i]) !== JSON.stringify(JSON.parse(after)[i])).join()));
    await say(p, 'yes');
    ok(!(await rel(p)).going, 'a yes starts nothing (it is ordinary speech to the story, as the product always had it)');
    await p.cx.close();
  }

  g('NOT A TURN · and what is not a request is');
  {
    const p = await start(browser);
    await say(p, 'my father called me in again and I froze');
    ok((await turns(p)).length === 1, 'an ordinary sentence is still a story turn: ' + JSON.stringify(await turns(p)));
    ok((await said(p)).every(l => !/^(Here|Starting)/.test(l)), 'and the hub says nothing about it');
    await p.cx.close();
  }

  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  await browser.close();
  process.exit(fails.length ? 1 : 0);
})();
