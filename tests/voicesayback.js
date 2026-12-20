#!/usr/bin/env node
/* ============================================================
   A LINE THAT WAS NOT SPOKEN ON PURPOSE IS NOT REPORTED AS A FAILURE.
   20 December, his report: "Source keeps saying it can't speak certain
   lines. I don't like that. That looks like there's a bug."

   THE DEFECT, reproduced before the fix in real Chromium against the served
   build (tools/serve-local.sh) and the real voice server, every synthesis
   answering 200: Talk on, a turn said, and the person still talking when the
   reply was ready. srcVoiceRequest's current() refuses to send a line while
   ST_LIVE holds words, and hands back {ok:false, cancelled:true, status:0};
   stSrcSpeak read that as a network failure and wrote "Source AI could not
   speak that line. Try again in a moment." Two of three replies, SRC_VOICE.why
   reading offline for both. The same message also covered a 413 (a line the
   server will never take) and a 5xx a second ask cures.

   WHAT IT HOLDS, with a stand-in server so nothing reaches the live voice
     TALKOVER  at 1600 and 390: turns said through a stand-in recogniser with
               the person still talking as each reply is made. No status line
               says Source AI could not speak, every unsent line ends as
               talkedOver or stale and never offline, and SRC_VOICE.fail is
               not set by it
     WELCOME   the greeting asked for while the person already talks: dropped
               quietly, nothing on the status line
     RETRY     a 502 then a 200: the line plays, two requests, nothing said
     TWICE     a 502 twice: two requests, and the status line names the
               server's failure, so a real failure is still said
     LONG      a 413: one request, no retry, and the line says it is too long,
               never "try again"
     CAP       a 429: one request, today's limit named

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST: on origin/main at
   978645e9d it fails TALKOVER, WELCOME, RETRY and LONG by name.

        NODE_PATH=<playwright> node tests/voicesayback.js
        ATUNED_FILE=other.html node tests/voicesayback.js
   ============================================================ */
/* SAY-BACK LINES NEVER REACH THE VOICE SERVER, 19 December, the team's pick
   under ruling 262: "OpenAI never receives user data". A line Source AI says
   back in the person's own words is spoken by the device's own voice
   (speechSynthesis), and only the fixed lines the app wrote, with nothing of
   the person in them, go to the voice server (authVoice, authVoiceStream).

   This gate holds it in a real page with a stand-in microphone and a
   stand-in device voice, and fails if:
     1. any text sent to the voice server carries a word the person said, or
        their name;
     2. the opener does not reach the voice server without the name;
     3. a say-back line is not spoken by the device voice;
     4. with no device voice, a say-back line is sent to the server anyway.
   Checked against a known bad case first: on the build before this rule the
   say-back lines go to authVoice and check 1 fails. */
'use strict';
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser, WAV } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');

/* the stand-in recogniser is talkack's, read from its file so there is one */
const TA = fs.readFileSync(path.join(__dirname, 'talkack.js'), 'utf8');
const MIC = eval('(' + TA.slice(TA.indexOf('const MIC = () =>') + 12, TA.indexOf('\nasync function open')).replace(/;\s*$/, '') + ')');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);

async function open(browser, w, h, plan) {
  const cx = await browser.newContext({ viewport: { width: w, height: h } });
  const voiced = [];
  /* plan is the voice route's answers in order, then 200 for ever */
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    let text = ''; try { text = JSON.parse(r.request().postData()).text; } catch (e) {}
    voiced.push(text);
    const s = plan && plan.length ? plan.shift() : 200;
    if (s !== 200) return r.fulfill({ status: s, headers: JSONH, body: JSON.stringify({ error: 'stand-in ' + s }) });
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: WAV }); });
  await cx.route(/\.workers\.dev\/v2\/voice\/(capabilities|stream)/, r => r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    await new Promise(z => setTimeout(z, 600));
    return r.fulfill({ status: 502, headers: JSONH, body: '{"code":"upstream"}' }).catch(() => {}); });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.voiced = voiced; p.cx = cx;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    setTab(TAB.STORY); render();
    /* every status line the page writes, read at the one door */
    window.__st = []; const o = window.status;
    window.status = function (m, k) { window.__st.push([String(m), k || '']); return o.apply(this, arguments); }; });
  return p;
}
const said = p => p.evaluate(() => window.__st.filter(s => /could not (?:speak|play)/i.test(s[0])).map(s => s[0]));
const ready = p => p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH, null, { timeout: 15000 }).then(() => true, () => false);
/* one reading line through the one voice, to its end */
const speak = (p, line) => p.evaluate(line => new Promise(res => {
  const t = setTimeout(() => res('timeout'), 15000);
  stSrcSpeak(line, { kind: 'reading', onEnd: pl => { clearTimeout(t); res(pl); } }); }), line);

/* ---- the say-back half (19 December, PR #375), its own stand-ins ---- */
const STAND = () => {
  function FakeSR() { FakeSR.made.push(this); this.on = false; this.results = []; }
  FakeSR.made = [];
  FakeSR.prototype.start = function () { if (this.on) throw new Error('InvalidStateError'); this.on = true; this.results = []; };
  FakeSR.prototype._end = function () { if (!this.on) return; this.on = false; const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  FakeSR.prototype.stop = function () { this._end(); };
  FakeSR.prototype.abort = function () { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); };
  const cur = () => FakeSR.made[FakeSR.made.length - 1];
  window.__mic = { live: () => !!(cur() && cur().on), say(t) { const r = cur(); if (!r || !r.on) return false;
    r.results.push({ 0: { transcript: t, confidence: 0.9 }, isFinal: true, length: 1 });
    r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; } };
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
  window.__server = []; window.__device = [];
  window.Audio = function (u) {
    const a = { src: u, onended: null, onerror: null, ended: false, _l: {},
      addEventListener(ev, fn) { (a._l[ev] = a._l[ev] || []).push(fn); }, removeEventListener() {},
      play() { (a._l.playing || []).forEach(f => f()); setTimeout(() => { a.ended = true; (a._l.ended || []).forEach(f => f()); if (a.onended) a.onended(); }, 40); return Promise.resolve(); },
      pause() { (a._l.pause || []).forEach(f => f()); } };
    return a; };
  /* the device's voice: what it was asked to say is kept, and it ends by itself */
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  const synth = { speaking: false, cancel() {}, getVoices() { return []; },
    speak(u) { window.__device.push(u.text); setTimeout(() => { if (u.onstart) u.onstart({}); setTimeout(() => { if (u.onend) u.onend({}); }, 40); }, 5); } };
  try { Object.defineProperty(window, 'speechSynthesis', { configurable: true, get: () => window.__noDevice ? undefined : synth }); } catch (e) {}
  window.__voiceStub = () => {
    window.authVoice = function (text) { window.__server.push(text);
      return new Promise(res => setTimeout(() => res({ ok: true, blob: new Blob(['x'], { type: 'audio/wav' }) }), 20)); };
    window.authVoiceStream = function (text) { window.__server.push(text); return Promise.resolve({ ok: false, status: 503 }); };
    if (typeof srcVoiceKeepGet === 'function') { const get = srcVoiceKeepGet;
      window.srcVoiceKeepGet = function (t, s) { const b = get(t, s); if (b) window.__server.push(t); return b; }; } };
};

async function openSay(browser) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.addInitScript(STAND);
  const p = await cx.newPage();
  p.errs = []; p.on('pageerror', e => p.errs.push(String(e && e.message || e)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); }).catch(() => {});
  await p.evaluate(() => { __voiceStub(); CURP.who = CURP.who || {}; CURP.who.first = 'Thorvald'; SRC_TAIL_MS = 90; setTab(TAB.STORY); render(); });
  await p.waitForTimeout(300);
  p.cx = cx; return p;
}
const liveSay = p => p.waitForFunction(() => __mic.live(), null, { timeout: 8000 }).catch(() => {});
const saySay = async (p, t) => { await liveSay(p); await p.evaluate(t => __mic.say(t), t); await p.waitForTimeout(700); };

const SAY_TURNS = ['I hate clowns.', 'My negotiator always wins.', 'I walked the dog and made pancakes.',
  'I felt nervous about the interview.', 'My sister called this morning.'];
/* words only the person said: every word of their turns that is not a short
   common word, and their name */
const COMMON = new Set(['the', 'and', 'about', 'this', 'that', 'with', 'what', 'your', 'you', 'going', 'felt', 'feel', 'always', 'made', 'called', 'morning']);
const MINE = [...new Set(SAY_TURNS.join(' ').toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !COMMON.has(w)))].concat(['thorvald']);
const leaks = said => said.filter(t => { const low = String(t).toLowerCase(); return MINE.some(w => new RegExp('\\b' + w + '\\b').test(low)); });

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    g('TALKOVER · ' + w + ' · the person still talking as each reply is made');
    const p = await open(browser, w, h);
    await p.evaluate(() => stMic());
    ok(await ready(p), w + ': Talk is listening and the greeting is over');
    const why0 = await p.evaluate(() => Object.assign({}, SRC_VOICE.why));
    const TURNS = ['My boss yelled at me in front of everyone today.', 'I felt my chest go tight all afternoon.', 'I keep thinking about what I should have said.'];
    for (const s of TURNS) {
      await ready(p);
      /* the turn lands, and the next sentence is already under way: the
         recogniser holds an interim from the moment the turn is final */
      await p.evaluate(s => { __mic.say(s); __mic.interim('and then I'); }, s);
      await p.waitForTimeout(2500);
      await p.evaluate(() => __mic.final('and then I went home'));
      await p.waitForTimeout(1500);
    }
    const st = await p.evaluate(w0 => {
      const d = {}; Object.keys(SRC_VOICE.why).forEach(k => { const x = (SRC_VOICE.why[k] || 0) - (w0[k] || 0); if (x) d[k] = x; });
      return { why: d, fail: SRC_VOICE.fail }; }, why0);
    const lines = await said(p);
    ok((st.why.talkedOver || 0) + (st.why.stale || 0) >= 1, w + ': at least one reply was dropped because the person was talking, so the case was reached: ' + JSON.stringify(st.why));
    ok(!st.why.offline, w + ': no unsent line is counted as offline: ' + JSON.stringify(st.why));
    ok(lines.length === 0, w + ': nothing on the status line says Source AI could not speak: ' + JSON.stringify(lines));
    ok(st.fail !== -1, w + ': SRC_VOICE.fail is not set to a failure by a line that was never sent (' + st.fail + ')');
    ok(p.errs.length === 0, w + ': no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }

  g('WELCOME · the greeting asked for while the person already talks');
  {
    const p = await open(browser, 1600, 1000);
    const r = await p.evaluate(() => new Promise(res => {
      ST_LISTEN = true; ST_LIVE = 'so today I';
      const t = setTimeout(() => res({ played: 'timeout' }), 8000);
      stSrcSpeak(null, { rest: true, onEnd: pl => { clearTimeout(t); res({ played: pl, why: Object.assign({}, SRC_VOICE.why) }); } }); }));
    await p.evaluate(() => { ST_LISTEN = false; ST_LIVE = ''; });
    const lines = await said(p);
    ok(r.played === false, 'the greeting is not played over the person: ' + JSON.stringify(r));
    ok(lines.length === 0, 'and nothing says it could not be spoken: ' + JSON.stringify(lines));
    await p.cx.close();
  }

  g('RETRY · a 502 then a 200');
  {
    const p = await open(browser, 1600, 1000, [502]);
    const played = await speak(p, 'Go on.');
    const lines = await said(p);
    ok(played === true, 'the line plays on the second ask (' + played + ')');
    ok(p.voiced.length === 2, 'two requests, one retry: ' + p.voiced.length);
    ok(lines.length === 0, 'nothing on the status line: ' + JSON.stringify(lines));
    await p.cx.close();
  }

  g('TWICE · a 502 twice');
  {
    const p = await open(browser, 1600, 1000, [502, 502]);
    const played = await speak(p, 'Still here.');
    const lines = await said(p);
    ok(played === false, 'the line did not play, and nothing claims it did (' + played + ')');
    ok(p.voiced.length === 2, 'two requests, never a third: ' + p.voiced.length);
    ok(lines.length === 1 && /voice server failed/i.test(lines[0]), 'the status line names the server failure: ' + JSON.stringify(lines));
    await p.cx.close();
  }

  g('LONG · a 413');
  {
    const p = await open(browser, 1600, 1000, [413]);
    const played = await speak(p, 'Take your time.');
    const lines = await said(p);
    ok(played === false, 'not played (' + played + ')');
    ok(p.voiced.length === 1, 'one request, no retry for a refusal a second ask cannot change: ' + p.voiced.length);
    ok(lines.length === 1 && /longer than the voice takes/i.test(lines[0]) && !/try again/i.test(lines[0]), 'the line says it is too long and does not say try again: ' + JSON.stringify(lines));
    await p.cx.close();
  }

  g('CAP · a 429');
  {
    const p = await open(browser, 1600, 1000, [429]);
    const played = await speak(p, 'I am here.');
    const lines = await said(p);
    ok(played === false && p.voiced.length === 1, 'not played, one request: ' + p.voiced.length);
    ok(lines.length === 1 && /today's limit/.test(lines[0]), 'today\'s limit is named: ' + JSON.stringify(lines));
    await p.cx.close();
  }

  g('SAYBACK · say-back lines never reach the voice server, 19 December');
  console.log('\n=== 1. a conversation: say-backs on the device, fixed lines on the server ===');
  {
    const p = await openSay(browser);
    await p.evaluate(() => stMic()); await liveSay(p); await p.waitForTimeout(300);
    for (const t of SAY_TURNS) await saySay(p, t);
    const r = await p.evaluate(() => ({ server: __server.slice(), device: __device.slice(),
      replies: SRC_CHAT.filter(x => x.w === 'src').map(x => x.q), route: Object.assign({}, SRC_VOICE_ROUTE) }));
    console.log('  server: ' + JSON.stringify(r.server));
    console.log('  device: ' + JSON.stringify(r.device));
    ok(leaks(r.server).length === 0, 'nothing the person said, and not their name, reached the voice server: ' + JSON.stringify(leaks(r.server)));
    ok(r.server.some(t => /^Hey\. What.s going on\?$/.test(t)), 'the opener reached the voice server, without the name: ' + JSON.stringify(r.server.slice(0, 2)));
    const sayBacks = r.replies.filter(q => leaks([q]).length);
    ok(sayBacks.length > 0, 'the conversation had say-back lines to test: ' + sayBacks.length);
    ok(leaks(r.device).length > 0, 'and a say-back line was spoken by the device voice: ' + JSON.stringify(leaks(r.device)));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== 2. every line the server was sent is one of the fixed lines, read in the page ===');
  {
    const p = await openSay(browser);
    await p.evaluate(() => stMic()); await liveSay(p); await p.waitForTimeout(300);
    for (const t of SAY_TURNS.slice(0, 3)) await saySay(p, t);
    const r = await p.evaluate(() => ({ server: __server.slice(), fixed: __server.map(t => srcVoiceFixed(t)) }));
    ok(r.server.length > 0 && r.fixed.every(Boolean), 'each line sent is a fixed line: ' + JSON.stringify(r.server.filter((t, i) => !r.fixed[i])));
    await p.cx.close();
  }

  console.log('\n=== 3. no device voice: the say-back is shown, and still not sent ===');
  {
    const p = await openSay(browser);
    await p.evaluate(() => { window.__noDevice = true; stMic(); }); await liveSay(p); await p.waitForTimeout(300);
    for (const t of SAY_TURNS.slice(0, 2)) await saySay(p, t);
    const r = await p.evaluate(() => ({ server: __server.slice(), why: Object.assign({}, SRC_VOICE.why),
      replies: SRC_CHAT.filter(x => x.w === 'src').map(x => x.q) }));
    ok(leaks(r.server).length === 0, 'with no device voice nothing the person said is sent: ' + JSON.stringify(leaks(r.server)));
    ok((r.why.textOnly || 0) > 0, 'and the line is ended as shown, not spoken: ' + JSON.stringify(r.why));
    ok(r.replies.length >= 2, 'the replies are still in the conversation: ' + r.replies.length);
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exit(1); });
