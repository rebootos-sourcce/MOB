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

async function open(browser, o) {
  o = o || {};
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
  await cx.addInitScript(MIC); if (o.nomic) await cx.addInitScript(() => { delete window.SpeechRecognition; delete window.webkitSpeechRecognition; });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.asks = asks; p.cx = cx;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  /* 31 December: the lines have variants, taken in turn (tests/hubstay.js). This walk reads the first of each */
  await p.evaluate(() => { if (typeof HUB_LINES !== 'undefined') for (const k in HUB_LINES) HUB_LINES[k].length = 1; });
  await p.waitForTimeout(600);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    /* what CQ says is read at the one place every spoken line goes through */
    window.__said = [];
    const sp = stSrcSpeak; stSrcSpeak = function (line, o) { if (o && (o.kind === 'reading' || o.kind === 'define' || o.kind === 'card') && line) window.__said.push(String(line)); return sp.apply(this, arguments); };
    /* a record that has written about a boss, so "the boss thing" has a story to find */
    CURP.story = CURP.story || { entries: [] };
    CURP.story.entries.push({ t: new Date().toISOString(), text: 'My boss humiliated me in front of the whole team and I was furious and ashamed.' });
    setTab(TAB.STORY); render(); /* past the first press's explanation, which tests/releasetalk.js holds */ hrFirst(); });
  return p;
}
const live = p => p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 20000 }).then(() => true, () => false);
const afterGreeting = async p => { await p.waitForFunction(() => ST_HUSH, null, { timeout: 15000 }).catch(() => {}); return live(p); };
const turns = p => p.evaluate(() => SRC_CHAT.filter(x => x.w === 'me').map(x => x.t));
const said = p => p.evaluate(() => window.__said.slice());
/* say a sentence into the microphone and give the page a beat */
/* A SENTENCE THE MICROPHONE NEVER HEARD IS SAID TO BE THAT, 25 December. On a busy machine the page
   was not listening yet, the words fell on the floor in silence, and the next check read an answer
   from two turns back: "a no saves nothing" went red with "Go ahead. I'm listening." */
const say = async (p, t) => { let heard = false;
  for (let i = 0; i < 4 && !heard; i++) { await live(p); heard = await p.evaluate(x => __mic.say(x), t); }
  if (!heard) ok(false, 'the page was listening when "' + t + '" was said');
  await p.waitForTimeout(500); };
const start = async browser => { const p = await open(browser); await p.evaluate(() => stMic()); await afterGreeting(p); await p.evaluate(() => { window.__said.length = 0; }); return p; };
/* CHANGED 24 December, his ruling: a press or an ask on an avatar or a ritual
   that is not set up starts its setup (tests/hubsetup.js holds that walk), so
   what these two asks READ is held on a profile that has both, and the read
   ends on the offer to open the page. */
const setUp = p => p.evaluate(() => { CURP.avatar = Object.assign(avatarBlank(), CURP.avatar, { description: 'Someone calm', shedDescription: 'The one who panics' });
  RIT9.pop = { kind: rit9KindOfStep('box'), nm: 'Box Breathing', on: [0, 1, 2, 3, 4, 5, 6], at: '', tm: '', where: '', from: null, rel: null, edit: null }; rit9Add(); RIT9.pop = null; });
const rel = p => p.evaluate(() => ({ open: !!RUN.open, staged: !!(RUN.qrReady && !RUN.qrReady.going), going: !!(RUN.qrReady && RUN.qrReady.going), ids: RUN.qrReady ? RUN.qrReady.ids.slice() : [], phase: RUN.phase, tab: S.tab }));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('THE STORY · "the boss thing" is found first, named, and waits for a yes');
  {
    const p = await start(browser);
    await say(p, 'let us do a quick release on the boss thing');
    const r0 = await rel(p), s0 = await said(p);
    ok(s0.length === 1 && /^That's .+\. (?:Shall we take [\d.]+ minutes?|Same [\d.]+ minutes? as last time), or longer, or shorter\?$/.test(s0[0]) && !r0.open, 'CQ names what it found and asks how many, nothing open yet: ' + JSON.stringify([r0.open, s0]));
    await say(p, 'seven');
    ok((await said(p))[1] === 'I can do anything from 2.5 to 12.5 minutes. What suits you?' && !(await rel(p)).open, 'a number it cannot run is answered: ' + JSON.stringify(await said(p)));
    await p.evaluate(() => { window.__said.length = 0; });
    await say(p, 'forty');
    const r = await rel(p), s = await said(p);
    ok(r.open && r.staged && r.ids.length > 0, 'the quick release stands at its ready screen: ' + JSON.stringify(r));
    ok(/up to 40 lines\. This is a release\. Find a comfortable place .*Say yes when you're ready\. Start\?$/.test(s[0] || ''), 'CQ confirms the size and asks Start?: ' + JSON.stringify(s));
    /* REPLACED 24 December, owner: "without judgment". This held the line to the names of the addresses the
       words reached, which are often flaws. It is held to the person's own phrase now, and to none of those. */
    const names = await p.evaluate(() => RUN.qrReady.ids.map(i => BY[i].k.toLowerCase().replace(/\s*\([^)]*\)/g, '')));
    ok(/^That's \u201cMy boss humiliated me in front of the whole team\u201d, up to/.test(s[0]) && names.length > 0 && names.every(k => s[0].toLowerCase().indexOf(k) < 0), 'named by the person\'s own phrase, and by no pattern: ' + JSON.stringify([names, s[0]]));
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
    ok(!r.open && /^I can\u2019t find that one\. Which story do you mean\?/.test(s[0] || ''), 'a story that is not there is asked for, not guessed at (the three heaviest are never picked): ' + JSON.stringify([r.open, s]));
    await say(p, 'yes');
    ok(!(await rel(p)).open, 'and a yes after it starts nothing');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release');
    const r0 = await rel(p), s0 = await said(p);
    /* CHANGED 28 December, the owner: a person with nothing on record is asked for the story (tests/releasetalk.js) */
    ok(!r0.open && /What's the story we're releasing\?$/.test(s0[0] || ''), 'a record with nothing to release is asked for the story and opens nothing: ' + JSON.stringify([r0.open, s0]));
    await p.evaluate(() => { qpgIds = function () { return [1, 2]; }; window.__said.length = 0; });
    await say(p, 'quick release');
    const r = await rel(p), s = await said(p);
    ok(!r.open && /^I\u2019ve been looking at what you\u2019ve told me\. What\u2019s weighing most is fear and shame\. Want to let that go\?$/.test(s[0] || ''), 'with no story named it names the heaviest and asks, before any length (31 December): ' + JSON.stringify([r.staged, s]));
    /* 26 December: nothing said is never quoted back as the person's words. The stand in word "release" was */
    await say(p, 'two and a half minutes');
    const un = await p.evaluate(() => ({ open: RUN.open, t: RUN.qrReady && RUN.qrReady.text, typed: relTyped(), subj: ((document.querySelector('.qpop-subj') || {}).textContent || '').trim() }));
    ok(un.open && un.t === 'fear and shame' && un.typed === '' && un.subj === 'Releasing fear and shame', 'nothing named: the release carries the feeling, unquoted, and calls nothing their words: ' + JSON.stringify(un));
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
    await say(p, 'quick release on the boss thing, 20 lines');
    await say(p, 'my father called me in again');
    await say(p, 'yes');
    const r = await rel(p);
    ok(r.staged && !r.going, 'a different turn between the question and the yes drops the question; the yes starts nothing: ' + JSON.stringify(r));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release on the boss thing, 20 lines');
    await say(p, 'no');
    const s = await said(p);
    ok(/^Okay\. Nothing has started\.$/.test(s[1] || ''), 'a no is answered: ' + JSON.stringify(s));
    await say(p, 'yes');
    ok(!(await rel(p)).going, 'and a yes after the no starts nothing');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release on the boss thing, 20 lines');
    await p.evaluate(() => { HUB.armed.at -= 91000; });
    await say(p, 'yes');
    ok(!(await rel(p)).going, 'silence is a no: a yes after 90 seconds starts nothing');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release on the boss thing, 20 lines');
    await p.evaluate(() => { HUB.armed.key = '999'; });
    await say(p, 'yes');
    ok(!(await rel(p)).going, 'a screen that is not the one CQ named is not started by the yes');
    await p.cx.close();
  }

  /* A NO KEEPS NOTHING, 25 December. The no used to write the phrase the person
     named to the threads ledger ("the boss thing"), unasked, and CQ could offer
     it another day. Everything the browser holds is read before the ask and
     after the no, the live record with it, and the two are the same bytes. */
  g('A NO TO A RELEASE KEEPS NOTHING');
  for (const [kind, phrase, w] of [['qr', 'quick release on the boss thing, 20 lines'], ['audio', 'run an audiobook on the boss thing, 20 lines'], ['qr', 'quick release on the boss thing', 'yes']]   /* 1 January: a yes to how long takes the usual one */) {
    const p = await start(browser);
    await p.evaluate(() => { relVoiceCan = () => true; pSave(); });
    /* the story put in above carries no read stamp, so the page's own quiet reread (ui/reread.js, ruled 18
       December) reads it in an idle moment and saves. That save is not the no's, so it is finished first. */
    await p.evaluate(() => { if (!RR.on) rrGo(); });
    ok(await p.waitForFunction(() => !RR.on && lexDue(CURP).due.length === 0, null, { timeout: 20000 }).then(() => true, () => false), kind + ': the quiet reread of the story on file is done before anything is asked');
    const held = () => p.evaluate(() => { const o = {}; Object.keys(localStorage).sort().forEach(k => { o[k] = localStorage.getItem(k); }); o['the live record'] = JSON.stringify(CURP); return o; });
    /* the page reads the fixture's old story with today's word list once, by itself, after it opens: let that land first */
    await p.waitForFunction(() => CURP.story.entries.every(e => e.lex), null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(700);
    const was = await held();
    await say(p, phrase); if (w) await say(p, w);
    const armed = await p.evaluate(() => HUB.armed && { kind: HUB.armed.kind, hint: HUB.armed.hint });
    ok(armed && armed.kind === kind && /boss/.test(armed.hint || ''), kind + ': the tool first, it is waiting on their own words: ' + JSON.stringify(armed));
    await say(p, 'no');
    /* the page's own note of which hello it said last, written when it says one. It is a line from its own list with
       {name} still in it, nothing the person gave, and it must stay that way */
    const hello = k => k === 'source.hello';
    const is = await held(), moved = Object.keys(Object.assign({}, was, is)).filter(k => was[k] !== is[k] && !(hello(k) && !/Lance|Sofia/.test(is[k]) && String(is[k]).length < 120));
    ok(moved.length === 0 && was['source.profiles'], kind + ': a no leaves every saved byte as it was: ' + JSON.stringify(moved.map(k => [k, String(is[k]).slice(0, 160)])));
    ok((await said(p)).slice(-1)[0] === 'Okay. Nothing has started.', kind + ': and it is answered: ' + JSON.stringify((await said(p)).slice(-1)));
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
    const p = await start(browser); await setUp(p); await p.evaluate(() => { window.__said.length = 0; });
    const cases = [
      ['how is my avatar', /^(The avatar is releasing .+ first\. .+|Your avatar has nothing waiting to release yet\.) Want to open it\?$/],
      ['what is heaviest', /^(.*The map puts your heaviest weight .+, at the .+ chakra\. The pattern there is .+ Does that fit\?|Nothing .+)$/],
      ['what changed this week', /\S/],
      ['start my ritual', /^Today is Box Breathing\. Want to open it\?$/]];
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
    await say(p, 'quick release on the boss thing, 20 lines');
    const s = await said(p), r = await rel(p);
    ok(/worked example/.test(s[0] || '') && !/Start\?/.test(s[0] || ''), 'CQ says it is a worked example and does not ask to start: ' + JSON.stringify(s));
    ok(await p.evaluate(() => HUB.armed === null), 'nothing is armed for a yes');
    const after = await p.evaluate(() => JSON.stringify([CURP.story, CURP.history, CURP.relhits || null, localStorage.getItem('source.profiles')]));
    ok(before === after, 'the record and the store are exactly as they were' + (before === after ? '' : ' ' + before.slice(0,200) + ' => ' + after.slice(0,200) + ' ' + [0, 1, 2, 3].filter(i => JSON.parse(before)[i] !== JSON.parse(after)[i] && JSON.stringify(JSON.parse(before)[i]) !== JSON.stringify(JSON.parse(after)[i])).join()));
    await say(p, 'yes');
    ok(!(await rel(p)).going, 'a yes starts nothing (it is ordinary speech to the story, as the product always had it)');
    await p.cx.close();
  }

  g('WHAT ARE MY RELEASES · the receipts, said in plain words, nothing written');
  {
    const p = await start(browser);
    await say(p, 'what are my releases');
    let s = await said(p);
    ok(s.length === 1 && s[0] === "Nothing's waiting.", 'with no receipt the empty line is said: ' + JSON.stringify(s));
    await p.evaluate(() => {
      const mk = (id, days, addr, halted) => ({ id: 'release_hubtest' + id, pid: CURP.id, t: new Date(Date.now() - days * 86400000).toISOString(), origin: 'quick',
        addr, lines: 40, said: 3, put: 2, fresh: 1, halted, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
      window.__w = [rcptWrite(CURP, mk('a', 1, [1, 2], false)), rcptWrite(CURP, mk('b', 0, [3], true))].map(r => r.ok);
      window.__said.length = 0; });
    const before = await p.evaluate(() => [window.__w.join(), STORE.get(RCPT_KEY), JSON.stringify(CURP.practice || null)]);
    await say(p, 'what are my releases');
    s = await said(p);
    ok(before[0] === 'true,true', 'two receipts were written for the test: ' + before[0]);
    ok(s.length === 1 && /^Your last release was .+, today, stopped early\. Before that, .+, yesterday\.$/.test(s[0]), 'the last two are said, what and when: ' + JSON.stringify(s));
    ok(!/\d/.test(s[0] || ''), 'and no number is said');
    const after = await p.evaluate(() => [window.__w.join(), STORE.get(RCPT_KEY), JSON.stringify(CURP.practice || null)]);
    ok(JSON.stringify(before) === JSON.stringify(after), 'asking writes nothing');
    ok(p.asks.length === 0 && (await turns(p)).length === 0, 'no model and no story turn');
    await p.evaluate(() => { showMark(CURP); }); await p.waitForTimeout(2000); await p.evaluate(() => { window.__said.length = 0; });
    await say(p, 'my releases');
    s = await said(p);
    ok(s.length === 1 && /^This is a worked example\. Nothing's waiting\.$/.test(s[0]), 'a loaded example is answered by name, read only: ' + JSON.stringify(s));
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }

  g('THE KNOWLEDGE BASE · one real card, vetted as a definition');
  {
    const p = await start(browser);
    const held = await p.evaluate(() => HARM.filter(e => !srcLineOk(hubCardText(e), { kind: 'define' })).map(e => e.c));
    ok(held.length <= 12, 'the define check holds few cards, and a held one is skipped, never said: ' + held.join());
    await p.evaluate(() => { Math.random = () => 0.9; window.__said.length = 0; });
    await say(p, 'tell me something from the knowledge base');
    let s = await said(p);
    const real = await p.evaluate(l => { const m = /^From the wisdom school\. (.+)$/.exec(l || ''); if (!m) return false;
      const body = m[1].replace(/^[^.]+\.\s*/, ''); return HARM.some(e => String(e.d).replace(/\s+/g, ' ').indexOf(body.replace(/\s+/g, ' ').trim()) === 0); }, s[0]);
    ok(s.length === 1 && real, 'one card is said and its sentences are the card\'s own, none invented: ' + JSON.stringify(s));
    ok(s[0].length < 260, 'and it is short: ' + (s[0] || '').length);
    await p.evaluate(() => { window.__said.length = 0; });
    await say(p, 'tell me something from the wisdom school about courage');
    s = await said(p);
    ok(/^From the wisdom school\. Courage\. Not the absence of fear\./.test(s[0] || ''), 'a topic finds its own card: ' + JSON.stringify(s));
    await p.evaluate(() => { window.__said.length = 0; });
    await say(p, 'teach me something about zebras');
    s = await said(p);
    ok(/^I can't find that in the wisdom school\. Nothing has changed\.$/.test(s[0] || ''), 'a topic with no card says so: ' + JSON.stringify(s));
    ok(p.asks.length === 0 && (await turns(p)).length === 0, 'no model and no story turn');
    await p.cx.close();
  }

  g('A NEW AFFIRMATION · composed, named, and written only on a yes that merges');
  {
    const p = await start(browser);
    const st = await p.evaluate(() => ({ bound: typeof STORE_BOUND !== 'undefined' && STORE_BOUND, own: ritOwn() }));
    await p.evaluate(() => {
      const r = [affCompose('calm', null).lines[0]].map(l => ({ b: l.b, core: l.core, tail: l.tail || '', src: null, composed: true }));
      const w = affKeptWrite(CURP.practice, r); CURP.practice = w.P; window.__old = r[0].core; pSave(); window.__said.length = 0; });
    await say(p, 'create a new affirmation about courage');
    let s = await said(p);
    ok(s.length === 1 && /^I .+\. Keep this\?$/.test(s[0]), 'CQ says one line and asks: ' + JSON.stringify(s) + JSON.stringify(st));
    const armed = await p.evaluate(() => ({ k: HUB.armed && HUB.armed.kind, kept: affKept().rows.length }));
    ok(armed.k === 'aff' && armed.kept === 1, 'it is armed and nothing is written yet: ' + JSON.stringify(armed));
    await say(p, 'yes');
    s = await said(p);
    const kept = await p.evaluate(() => affKept().rows.map(r => r.core));
    ok(s[1] === "It's in your ritual." && kept.length === 2 && kept[0] === (kept[0] && kept.find(c => c) ) , 'the yes saves it and says so: ' + JSON.stringify([s, kept]));
    const oldStill = await p.evaluate(() => affKept().rows.some(r => r.core === window.__old));
    ok(oldStill, 'the line that was kept before is still kept (the whole set is merged, not replaced)');
    ok(await p.evaluate(() => S.tab === TABREAL(TAB.STORY)), 'and the page did not jump to the Ritual');
    await p.evaluate(() => { window.__said.length = 0; });
    await say(p, 'new affirmation about patience');
    await say(p, 'my father called me in again');
    await say(p, 'yes');
    ok((await p.evaluate(() => affKept().rows.length)) === 2, 'a different turn between the line and the yes drops it: nothing written');
    await say(p, 'new affirmation about worth'); await say(p, 'no');
    s = await said(p);
    ok(s[s.length - 1] === 'Okay. Nothing saved.' && (await p.evaluate(() => affKept().rows.length)) === 2, 'a no saves nothing: ' + JSON.stringify(s.slice(-1)));
    await p.evaluate(() => { window.__said.length = 0; });
    await say(p, 'make me an affirmation about fear');
    s = await said(p);
    ok(/^That is what you release\. Ask me for safety\.$/.test(s[0] || '') && (await p.evaluate(() => HUB.armed === null)), 'a held pattern is not swapped silently, its opposite is offered: ' + JSON.stringify(s));
    await p.evaluate(() => { window.__said.length = 0; });
    await say(p, 'make me an affirmation about i keep failing at everything');
    s = await said(p);
    ok(/Nothing has changed\.$/.test(s[0] || '') && (await p.evaluate(() => HUB.armed === null)), 'the person\'s own sentence is refused honestly, never made into a line: ' + JSON.stringify(s));
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'quick release on the boss thing, 20 lines'); await say(p, 'no');
    await say(p, 'quick release on the boss thing, 20 lines');
    ok((await rel(p)).staged, 'a request spoken straight after a no is heard, not swallowed as a second hearing of it');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await p.evaluate(() => { showMark(CURP); }); await p.waitForTimeout(2000);
    const before = await p.evaluate(() => JSON.stringify([CURP.practice || null, localStorage.getItem('source.profiles')]));
    await say(p, 'new affirmation about calm');
    const s = await said(p);
    /* CHANGED 31 December: no name in the line (the voice turned it into "your record"), and the switch is offered */
    ok((s[0] || '') === 'This is a worked example, not your record. Want me to switch to yours?' && (await p.evaluate(() => !!HUB.armed && HUB.armed.kind === 'toyou' && !RUN.open)), 'a worked example is refused, nothing starts, and the switch is offered: ' + JSON.stringify(s));
    ok(before === await p.evaluate(() => JSON.stringify([CURP.practice || null, localStorage.getItem('source.profiles')])), 'and the record is exactly as it was');
    await say(p, 'yes');
    ok(await p.evaluate(() => !JSON.stringify(CURP.practice || null).includes('aff-kept')), 'a yes writes no affirmation to it');
    await p.cx.close();
  }

  g('AN AUDIOBOOK · staged like a quick release, the yes turns the voice on, the words stay on the screen');
  {
    const p = await start(browser);
    await p.evaluate(() => { relVoiceCan = () => true; });
    await say(p, 'run an audiobook on the boss thing, 20 lines');
    let r = await rel(p), s = await said(p);
    ok(r.open && r.staged && /^I'll read, you repeat\. That's .+\. Your own words stay on the screen\. This is a release\. .+ Start\?$/.test(s[0] || ''), 'CQ names it, says the words stay on the screen, and asks: ' + JSON.stringify([r.staged, s]));
    ok(await p.evaluate(() => HUB.armed.kind === 'audio'), 'it is armed as an audiobook');
    const v0 = await p.evaluate(() => relVoiceWanted());
    await say(p, 'yes');
    r = await rel(p); s = await said(p);
    ok(s[1] === 'Starting.' && (r.going || r.phase !== 'idle' || !r.staged), 'the yes starts it: ' + JSON.stringify([r, s]));
    ok(await p.evaluate(() => relVoiceOn()), 'in audio mode, which the yes turned on (it was ' + v0 + ')');
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await p.evaluate(() => { relVoiceCan = () => true; relAudioSet('voice', false); });
    await say(p, 'run an audiobook on the boss thing, 20 lines'); await say(p, 'no');
    ok(!(await rel(p)).going && !(await p.evaluate(() => relVoiceWanted())), 'a no starts nothing and leaves the voice setting as it was');
    await p.evaluate(() => { relClose && relClose(); window.__said.length = 0; relVoiceCan = () => false; });
    await say(p, 'run an audiobook');
    const r = await rel(p), s = await said(p);
    ok(!r.open && /^Voice is down, so I can't read it aloud\. Nothing has changed\.$/.test(s[0] || '') && (await p.evaluate(() => HUB.armed === null)), 'with the voice down it says so and stages nothing: ' + JSON.stringify([r.open, s]));
    await p.cx.close();
  }

  g('LET ME TELL YOU A STORY · the matcher is off for the story, on for its end');
  {
    const p = await start(browser);
    await say(p, 'let me tell you a story');
    let s = await said(p);
    ok(s[0] === "Go ahead. I'm listening." && (await p.evaluate(() => !!HUB.story)), 'CQ invites and listens: ' + JSON.stringify(s));
    await say(p, 'I was so afraid and I wanted to release my anger at my boss');
    await say(p, 'quick release');
    await say(p, 'show me the field');
    const r = await rel(p), t = await turns(p);
    ok(!r.open && r.tab !== undefined && (await p.evaluate(() => S.tab === TABREAL(TAB.STORY))), 'story words are never read as commands: ' + JSON.stringify(r));
    ok(t.length >= 2 && t.some(x => /release my anger/.test(x)), 'they are filed as story turns: ' + JSON.stringify(t));
    const n0 = await p.evaluate(() => (CURP.story.entries || []).length);
    await p.evaluate(() => { window.__said.length = 0; });
    await say(p, "that's all");
    s = await said(p);
    ok(/^Okay\. That's your story(, about .+)?\. Keep this\?$/.test(s[0] || '') && (await p.evaluate(() => HUB.story === null && HUB.armed && HUB.armed.kind === 'story')), 'stop is heard, ends the story and asks to keep it by what it reached: ' + JSON.stringify(s));
    ok((await p.evaluate(() => (CURP.story.entries || []).length)) === n0, 'nothing is saved before the yes');
    await say(p, 'yes');
    s = await said(p);
    ok(s[1] === 'Saved.' && (await p.evaluate(() => (CURP.story.entries || []).length)) === n0 + 1, 'a yes saves the entry through the Story\'s own commit: ' + JSON.stringify(s));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'can I tell you something');
    await say(p, 'my father called me in again and I froze');
    await say(p, 'stop');
    const n0 = await p.evaluate(() => (CURP.story.entries || []).length);
    await say(p, 'no');
    const s = await said(p);
    ok(s[s.length - 1] === 'Okay. Nothing saved.' && (await p.evaluate(() => (CURP.story.entries || []).length)) === n0, 'a no saves nothing: ' + JSON.stringify(s.slice(-1)));
    await say(p, 'yes');
    ok((await p.evaluate(() => (CURP.story.entries || []).length)) === n0, 'and a yes after it saves nothing');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'let me tell you a story'); await say(p, 'my father called me in again and I froze');
    await say(p, 'and he looked at me'); await say(p, 'stop'); await say(p, 'and then he left');
    await say(p, 'yes');
    ok(await p.evaluate(() => HUB.armed === null), 'a different turn between the question and the yes drops it');
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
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

  g('TYPING IS ONE DOOR WITH SPEECH · the keyboard, the one line, the yes card');
  const ents = p => p.evaluate(() => (CURP.story.entries || []).length);
  const typeSend = async (p, t) => { await p.fill('#hubline', t); await p.press('#hubline', 'Enter'); await p.waitForTimeout(500); };
  {
    const p = await open(browser);
    const k = await p.evaluate(() => { const b = document.getElementById('stkey'); if (!b) return null; const r = b.getBoundingClientRect(), t = document.getElementById('strtalk').getBoundingClientRect();
      return { vis: !!b.offsetParent, text: b.textContent.trim(), tip: b.getAttribute('data-tip') || '', label: b.getAttribute('aria-label'), svg: !!b.querySelector('svg'),
        fill: getComputedStyle(b.querySelector('svg')).fill, mirror: Math.abs((r.left - document.getElementById('stjr').getBoundingClientRect().left) - (document.getElementById('stjr').getBoundingClientRect().right - t.right)) }; });
    ok(k && k.vis && k.text === '' && k.svg && k.fill === 'none', 'the resting Story page has a keyboard symbol, a ring and no caption: ' + JSON.stringify(k));
    ok(k && k.tip.length > 10 && k.label === 'Type to SeaQ', 'its meaning is on hover from the table: ' + JSON.stringify(k && [k.tip, k.label]));
    ok(k && k.mirror < 2, 'it mirrors Talk across the panel: ' + (k && k.mirror));
    ok(!(await p.evaluate(() => !!document.getElementById('hubline'))), 'the line is shut until the keyboard is pressed');
    await p.click('#stkey');
    ok(await p.evaluate(() => document.activeElement && document.activeElement.id === 'hubline'), 'pressing it opens one line and puts the caret in it');
    const n0 = await ents(p);
    await typeSend(p, 'quick release on the boss thing, 20 lines');
    let r = await rel(p), s = await said(p);
    ok(r.open && r.staged && /^That's .+\. Start\?$/.test(s[0] || ''), 'a typed request stages the release and CQ asks Start?, as speech does: ' + JSON.stringify([r.staged, s]));
    ok(p.asks.length === 0 && (await turns(p)).length === 0 && (await ents(p)) === n0, 'no model, no story turn, no journal entry: ' + JSON.stringify([p.asks.length, await turns(p), await ents(p)]));
    await p.cx.close();
  }
  {
    /* the release's own ready screen is a sheet laid over the page, with its own Begin, so the card is
       proved on the two questions that stay on the Story page */
    const p = await open(browser);
    await p.click('#stkey');
    await typeSend(p, 'let me tell you a story');
    await typeSend(p, 'my father called me in again and I froze');
    await typeSend(p, 'that is all');
    const n0 = await ents(p);
    /* OVERRIDDEN 25 December: no card and no yes or no row on CQ's screen, the yes is said or typed */
    ok(await p.evaluate(() => !document.getElementById('hubcard') && !document.getElementById('hubyes')), 'no card and no row on the Story page');
    await typeSend(p, 'no');
    ok((await said(p)).slice(-1)[0] === 'Okay. Nothing saved.' && (await ents(p)) === n0, 'a typed no is a no, saves nothing');
    await typeSend(p, 'let me tell you a story');
    await typeSend(p, 'my father called me in again and I froze');
    await typeSend(p, 'that is all');
    await typeSend(p, 'yes');
    ok((await said(p)).slice(-1)[0] === 'Saved.' && (await ents(p)) === n0 + 1, 'a typed yes keeps it: ' + JSON.stringify((await said(p)).slice(-1)));
    await typeSend(p, 'new affirmation about courage');
    await typeSend(p, 'yes');
    ok(/ritual/.test((await said(p)).slice(-1)[0] || ''), 'a typed yes keeps the line too: ' + JSON.stringify((await said(p)).slice(-1)));
    await p.cx.close();
  }
  {
    const p = await open(browser);
    await p.click('#stkey');
    const n0 = await ents(p);
    await typeSend(p, 'quick release on the boss thing, 20 lines');
    await typeSend(p, 'yes');
    const r = await rel(p), s = await said(p);
    ok((r.going || r.phase !== 'idle' || !r.staged) && s.slice(-1)[0] === 'Starting.', 'a typed yes starts a staged release, the same yes: ' + JSON.stringify([r, s.slice(-1)]));
    ok((await ents(p)) === n0 && p.asks.length === 0, 'and nothing was filed as an entry');
    await p.cx.close();
  }
  {
    const p = await open(browser);
    await p.click('#stkey');
    const n0 = await ents(p);
    await typeSend(p, 'show my avatar');
    ok(await p.evaluate(() => S.tab === TABREAL(TAB.INTAKE)), 'typed "show my avatar" opens the avatar');
    ok((await ents(p)) === n0 && (await turns(p)).length === 0, 'and files no entry and no turn');
    await p.evaluate(() => setTab(TAB.STORY)); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !document.getElementById('hubline')), 'leaving the page shut the line, and it stays shut on return');
    await p.click('#stkey');
    await p.fill('#hubline', 'my father called me in again and I froze'); await p.press('#hubline', 'Enter'); await p.waitForTimeout(500);
    ok((await turns(p)).length === 1 && (await ents(p)) === n0, 'a sentence that matches nothing takes the ordinary talk path as a turn and saves nothing: ' + JSON.stringify([await turns(p), await ents(p)]));
    await p.cx.close();
  }
  {
    const p = await open(browser);
    await p.click('#stkey');
    await typeSend(p, 'let me tell you a story');
    await typeSend(p, 'I wanted to release my anger at my boss');
    await typeSend(p, 'show me the field');
    ok(await p.evaluate(() => S.tab === TABREAL(TAB.STORY)) && (await turns(p)).length === 2, 'inside a typed story, requests are story text: ' + JSON.stringify(await turns(p)));
    const n0 = await ents(p);
    await typeSend(p, 'that is all');
    ok((await said(p)).slice(-1)[0].endsWith('Keep this?') && (await ents(p)) === n0, 'the end is read and asks, saving nothing yet: ' + JSON.stringify((await said(p)).slice(-1)));
    await typeSend(p, 'yes');
    ok((await ents(p)) === n0 + 1, 'a yes saves it through the Story\'s own commit');
    await p.cx.close();
  }
  {
    const p = await open(browser, { nomic: true });
    await p.click('#strtalk'); await p.waitForTimeout(700);
    /* CHANGED 25 December, no text on CQ's screen: no box opens by itself, Talk is marked, the keyboard is theirs */
    ok(await p.evaluate(() => STV.novoice && !document.getElementById('sttext') && !!document.querySelector('#strtalk.mute')), 'with no microphone Talk is marked and no box opens by itself');
    const n0 = await ents(p);
    await p.click('#stkey'); await typeSend(p, 'show my avatar');
    ok(await p.evaluate(() => S.tab === TABREAL(TAB.INTAKE)) && (await ents(p)) === n0, 'a request typed there is CQ\'s: it opens the avatar and files nothing');
    /* SAVING IS WATCHED, both doors: the typed line on CQ's screen, and the Journal's own box */
    await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(500);
    await p.click('#stkey'); await typeSend(p, STORY); await typeSend(p, 'save this story'); await typeSend(p, 'yes');
    ok((await ents(p)) === n0 + 1, 'a story typed on CQ\'s screen is saved on the yes: ' + (await ents(p)));
    await p.evaluate(() => { setTab(TAB.REFLECT); render(); }); await p.waitForTimeout(800);
    await p.fill('#j3line', 'My sister hung up on me and I sat in the car shaking'); await p.click('#j3go'); await p.waitForTimeout(500);
    await p.evaluate(() => { const a = document.getElementById('stapply'); a.disabled = false; a.click(); });
    await p.waitForFunction(k => (CURP.story.entries || []).length > k, n0 + 1, { timeout: 8000 }).catch(() => {});
    ok((await ents(p)) === n0 + 2, 'and one typed in the Journal box is saved by its own button: ' + (await ents(p)));
    await p.cx.close();
  }

  g('CAN DO · four symbols, the same intent as the sentence');
  {
    const p = await open(browser);
    const b = await p.evaluate(() => ['stcd-avatar', 'stqrlaunch', 'stcd-ritual', 'stcd-thread', 'stcd-audio'].map(id => { const e = document.getElementById(id); if (!e) return null;
      const r = e.getBoundingClientRect(); return { id, vis: !!e.offsetParent, text: e.textContent.trim(), tip: (e.getAttribute('data-tip') || '').length, fill: getComputedStyle(e.querySelector('svg')).fill, x: r.left + r.width / 2, y: r.top }; }));
    ok(b.every(x => x && x.vis && x.text === '' && x.tip > 10 && x.fill === 'none'), 'avatar, release, ritual, thread and audio are ring symbols with a meaning on hover and no caption: ' + JSON.stringify(b));
    const sph = await p.evaluate(() => { const r = document.getElementById('stjr').getBoundingClientRect(); return r.left + r.width / 2; });
    ok(b.every(x => x) && /* CHANGED 27 December, his drawing: a fifth, so the middle one is the third */
      Math.abs(b[2].x - sph) < 3 && [1, 2, 3].every(i => Math.abs((b[i + 1].x - b[i].x) - (b[1].x - b[0].x)) < 2) && Math.abs(b[0].y - b[4].y) < 1, 'they sit evenly about the middle: ' + JSON.stringify(b.map(x => x && Math.round(x.x))));
    await setUp(p); await p.evaluate(() => { qpgIds = function () { return [1, 2]; }; window.__said.length = 0; });
    /* CHANGED 31 December (tests/fivebuttons.js): an untried release asks first, so this walk is somebody who has finished one */
    await p.evaluate(() => rcptWrite(CURP, { id: 'release_hub_1', pid: CURP.id, t: new Date(Date.now() - 864e5).toISOString(), origin: 'quick', addr: [NODES[0].i], lines: 8, said: 8, put: 0, fresh: 8, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }));
    /* 28 December: the first press of the ritual builder is introduced once (tests/hubsetup.js). This is a later press */
    await p.evaluate(() => STORE.set('source.ritualhello', JSON.stringify({ [CURP.id]: 1 })));
    await p.click('#stcd-avatar'); await p.waitForTimeout(400);
    const sa = await said(p);
    /* CHANGED 2 January (tests/fivebuttons.js): a press shows one line and that service's own choices in the band */
    ok(sa.length === 1 && sa[0] === 'Your avatar is set. What do you want to do?', 'the avatar tap says one line about the avatar: ' + JSON.stringify(sa));
    await p.evaluate(() => { window.__said.length = 0; });
    await p.click('#stcd-ritual'); await p.waitForTimeout(400);
    const sr = await said(p);
    ok(sr.length === 1 && sr[0] === 'Today\u2019s ritual is Box Breathing, 5 minutes.' && (await p.evaluate(() => S.tab === TABREAL(TAB.STORY))), 'the ritual tap reads today\'s practice and stays: ' + JSON.stringify(sr));
    await p.evaluate(() => { window.__said.length = 0; });
    await p.click('#stqrlaunch'); await p.waitForTimeout(500);
    const r = await rel(p), s = await said(p);
    ok(!r.open && /^Your last release was .+\. What now\?$/.test(s[0] || ''), 'the release tap says the last release and offers what to do: ' + JSON.stringify([r.staged, s]));
    await p.click('#fvband button:text-is("What weighs most")'); await p.waitForTimeout(400);
    const w = await said(p);
    ok(/^I\u2019ve been looking at what you\u2019ve told me\. What\u2019s weighing most is fear and shame\. Want to let that go\?$/.test(w[w.length - 1] || ''), 'its choice asks exactly what "quick release" asks: ' + JSON.stringify(w));
    ok(!(await rel(p)).going && p.asks.length === 0, 'and starts nothing before the yes');
    await p.cx.close();
  }
  {
    const p = await open(browser);
    await p.evaluate(() => { HUB.story = { at: Date.now() }; });
    await p.click('#stcd-avatar'); await p.waitForTimeout(300);
    ok((await said(p)).length === 0 && (await turns(p)).length === 0, 'inside a story a tap is ignored, never taken as story text');
    await p.cx.close();
  }

  g('WHAT CAN YOU DO · one short line naming the three, then the rest on more');
  {
    const p = await start(browser);
    await say(p, 'what can you do');
    let s = await said(p);
    ok(s.length === 1 && /avatar/.test(s[0]) && /release/.test(s[0]) && /ritual/.test(s[0]) && /^[^\n]{20,120}$/.test(s[0]) && s[0] !== 'Done.', 'CQ names avatar, release and ritual in one short vetted line: ' + JSON.stringify(s));
    ok((await turns(p)).length === 0 && p.asks.length === 0, 'it is not a story turn and asks no model');
    await say(p, 'more');
    s = await said(p);
    ok(s.length === 2 && /body/.test(s[1]) && /affirmation/.test(s[1]) && s[1] !== 'Done.', 'more says the rest, vetted: ' + JSON.stringify(s.slice(1)));
    await say(p, 'more');
    ok((await turns(p)).length === 1, 'a second more is an ordinary turn, the menu is a one time answer');
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'more');
    ok((await said(p)).length === 0 && (await turns(p)).length === 1, 'more with no menu just said is a story turn');
    await p.cx.close();
  }

  g('PIECE 1 · two asks, then a whole run to what changed');
  {
    const p = await start(browser);
    await p.evaluate(() => { qpgIds = function () { return [1, 2]; }; });
    await say(p, 'Run a quick release, tell me where my avatar is');
    let s = await said(p);
    ok(/avatar/i.test(s[0] || '') && /(?:we\u2019re releasing|let that (?:one )?go)\?$/.test(s[0] || ''), 'the avatar is answered first, then the job asks what is being released: ' + JSON.stringify(s));
    await say(p, '20');
    await p.evaluate(() => { REL_REVIEWED_CLOCK.set = (fn) => setTimeout(fn, 20); });
    await p.evaluate(() => { window.__said.length = 0; });
    await say(p, 'yes');
    ok(await p.evaluate(() => !!(HUB.run && HUB.run.id === RUN.id)), 'the run is CQ\'s: ' + JSON.stringify(await said(p)));
    await p.waitForSelector('#relqrpause', { timeout: 15000 }).catch(() => {});
    /* the list walked at once: the host's own clock is not what is under test */
    
    await p.waitForFunction(() => window.__said.some(x => /^Congratulations/.test(x)), null, { timeout: 60000 }).catch(() => {});
    s = await said(p);
    const c = s.filter(x => /^Congratulations/.test(x));
    ok(c.length === 1 && /you released these patterns\. This is really big\. Take a deep breath\.(?: You let go of [^.]+\.)? We're going to sit here for 2 to 5 minutes/.test(c[0]), 'congratulations and the rest, once: ' + JSON.stringify(s));
    await p.evaluate(() => { window.__said.length = 0; document.getElementById('relqrdone').click(); });
    await p.waitForTimeout(500);
    ok((await said(p))[0] === 'What changed?', 'then what changed: ' + JSON.stringify(await said(p)));
    await p.evaluate(() => { window.__said.length = 0; hubTry('something moved'); });
    s = await said(p);
    const kept = await p.evaluate(() => { const r = rcptOf(CURP.id, false).slice(-1)[0]; return { ev: JSON.stringify(CURP.practice || {}).includes('something_moved'), move: relFeltMove(r.dq0, r.dq1) }; });
    ok(kept.ev && s.length === 1 && /^Thank you for telling me\./.test(s[0]) && !/\bDQ\b|\d/.test(s[0]) && /came down/.test(s[0]) === (kept.move === -1), 'the answer is kept, and only what the record did is said, with no score: ' + JSON.stringify([s, kept]));
    ok(p.asks.length === 0 && p.errs.length === 0, 'no model, no page error: ' + p.asks.length + ' ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await say(p, 'what challenges are on my avatar');
    await say(p, 'what release protocol do I have for my avatar root');
    const s = await said(p);
    ok(/^You have taken on no challenge yet\. The first ones are .+, .+ and .+\.$/.test(s[0] || ''), 'challenges not taken are named: ' + JSON.stringify(s));
    ok(!/suggest/i.test(s[0] || ''), 'and not called suggested, because nothing on this record is a reason for them: ' + JSON.stringify(s[0]));
    ok(/the root/.test(s[1] || ''), 'the root release is answered: ' + JSON.stringify(s));
    await p.evaluate(() => { window.__said.length = 0; const c = ritChallenge({})[0]; avSeatChals = b => b === c.b ? [{ nm: c.nm, N: 1, full: 0 }] : []; });
    await say(p, 'what are my challenges for my avatar');
    ok(/^Taken on: .+\. None done today\.$/.test((await said(p))[0] || ''), 'a taken one is said as taken on: ' + JSON.stringify(await said(p)));
    ok(p.asks.length === 0 && p.errs.length === 0, 'no model, no page error: ' + p.asks.length + ' ' + JSON.stringify(p.errs));
    await p.cx.close();
  }

  g('ARCHETYPE · a tie is said as a tie, never as the first of a list');
  {
    const p = await start(browser);
    const set = v => p.evaluate(v => { window.__said.length = 0; CURP.archSeed = null; CURP.soul = { doms: [0], arcs: [0, 1], roots: [], from: 'default' }; archSeedApply(CURP, ARCH.map((a, i) => v[i] === undefined ? v.d : v[i])); loadProfile(CURP); setTab(TAB.STORY); }, v);
    const all = () => p.evaluate(() => { const r = compute(); syncSoul(); capA(); return { stack: sumTalkStack(true), notes: sumStackRead(true).arcs, bars: sumStackHtml(r), cap: document.getElementById('capA').textContent, lit: document.querySelectorAll('#ar1 .ib[aria-pressed="true"]').length }; });
    const name = await p.evaluate(() => [ARCH[0].nm, ARCH[1].nm, ARCH[5].nm]);
    await set({ d: 0.5 }); await say(p, 'what is my archetype');
    let s = await said(p), r = await all();
    ok(s[0] === 'Your answers do not single out one archetype.', 'CQ says the answers do not single one out: ' + JSON.stringify(s));
    ok(r.notes.length === 0 && r.stack.indexOf(name[0]) < 0 && /do not single out/.test(r.stack), 'the notes the model is given name nobody: ' + r.stack);
    ok(r.bars.indexOf(name[0]) < 0 && r.bars.indexOf(name[1]) < 0 && r.cap === '' && r.lit === 0, 'the Summary bars and the picker light nobody: ' + JSON.stringify([r.cap, r.lit]));
    await set({ d: 0 }); await say(p, 'what is my archetype');
    s = await said(p); ok(s[0] === 'Your archetype is not set yet.', 'twelve blanks are not set: ' + JSON.stringify(s));
    await set({ d: 0.2, 5: 0.9 }); await say(p, 'what is my archetype');
    s = await said(p); ok(s[0] === 'Your first archetype is ' + name[2] + '.', 'a clear first over a tie is named alone: ' + JSON.stringify(s));
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }

  g('GO BACK · to CQ from any page, thread kept');
  {
    const p = await start(browser);
    await say(p, 'my father called me in again and I froze');
    const before = await p.evaluate(() => ({ chat: SRC_CHAT.length, text: ST_TEXT }));
    await say(p, 'show me the field');
    ok(await p.evaluate(() => S.tab === TABREAL(TAB.FIELD)), 'off to the field');
    for (const phrase of ['go back', 'back to you', 'take me home']) {
      await p.evaluate(() => { window.__said.length = 0; setTab(TAB.FIELD); });
      const hit = await p.evaluate(ph => hubTry(ph), phrase);
      const after = await p.evaluate(() => ({ chat: SRC_CHAT.length, text: ST_TEXT, tab: S.tab === TABREAL(TAB.STORY) }));
      ok(hit && after.tab && after.chat === before.chat && after.text === before.text, '"' + phrase + '" returns to the Story with the thread and the entry untouched: ' + JSON.stringify([hit, after, before]));
    }
    ok((await said(p)).slice(-1)[0] === 'Here.' || (await said(p)).length > 0, 'and CQ answers');
    await p.cx.close();
  }

  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  await browser.close();
  process.exit(fails.length ? 1 : 0);
})();
