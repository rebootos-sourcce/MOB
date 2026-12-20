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

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exit(1); });
