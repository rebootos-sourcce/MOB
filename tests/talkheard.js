#!/usr/bin/env node
/* ============================================================
   FELT SPEED, THE FIRST SIGN. 20 December, CQ phase 1. node tests/talkheard.js

   His ruling is that Source AI feels near instant, and the clock that
   matters is his: the moment HE stops, and the moment he presses. tests/
   talkack.js starts its clock when the turn has landed, which is after the
   wait for the speech service's final, so it passes while he waits. This
   gate's clock starts at his last word, and at the press.

   HEARD    the status line says "Heard you." inside 600 ms of his last
            interim word (it is set at 350), once per set of words, and
            before the page's own end of sentence (ST_EARLY_MS). Never on a
            sentence left open ("with my"), never under the safety door,
            never while a line plays
   MICOFF   while her line plays the microphone is off, and the status line
            says so, then takes the line down when the hold lifts; a line it
            did not write is never taken down
   PRESS    the Field's talk (the SeaQ pill, fieldSayPress): the status line
            answers the press inside 100 ms while the synthesis is held at the
            server for 2 s; a second press inside the flight window sends no
            second request and says it is still getting ready; a press once
            she speaks stops her and says "Stopped."; the quiet close after
            nothing is heard says so
   CHUNK    the first chunk of a Field line is cut at a sentence end at or
            under 240 characters and a long sentence is never cut to meet it;
            nothing is lost or reordered; later chunks pack to 560 as before
   CLOUD    during a turn the cloud skips every other frame (30 a second) and
            while idle it skips none; it is not paused, tSec is real time

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST (origin/main at
   08e05eaf9): it fails HEARD, MICOFF, PRESS, CHUNK and CLOUD by name.

        NODE_PATH=<playwright> node tests/talkheard.js
        ATUNED_FILE=other.html node tests/talkheard.js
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
const STORY = ['I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight.',
  'I was furious and ashamed when he laughed at me. I wanted to disappear. My jaw clenched and I felt sick and worthless.',
  'I am terrified of failing, so I push harder and never rest. I feel guilty when I stop and I hate myself for being weak.',
  'I felt abandoned and jealous and I lashed out. Then I felt numb and empty and alone, and my stomach knotted.'];
const HOLD = 2000;

async function open(browser, w, h, holdMs) {
  const cx = await browser.newContext({ viewport: { width: w, height: h } });
  const voiced = [];
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, async r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    let text = ''; try { text = JSON.parse(r.request().postData()).text; } catch (e) {}
    voiced.push({ t: Date.now(), text });
    if (holdMs) await new Promise(z => setTimeout(z, holdMs));
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: WAV }).catch(() => {}); });
  await cx.route(/\.workers\.dev\/v2\/voice\/(capabilities|stream)/, r => r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    await new Promise(z => setTimeout(z, 4000));
    return r.fulfill({ status: 502, headers: JSONH, body: '{"code":"upstream"}' }).catch(() => {}); });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.voiced = voiced; p.cx = cx;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    setTab(TAB.STORY); render();
    /* every status line the page writes, with the time it was written, read at the one door */
    window.__st = []; const o = window.status;
    window.status = function (m, k) { window.__st.push([String(m), k || '', performance.now()]); return o.apply(this, arguments); }; });
  return p;
}
const live = p => p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 20000 }).then(() => true, () => false);
/* the greeting is made, played and over: the hold has come on and lifted, so
   a word said now is not racing it */
const afterGreeting = async p => { await p.waitForFunction(() => ST_HUSH, null, { timeout: 15000 }).catch(() => {}); return live(p); };
const stat = (p, re) => p.evaluate(src => window.__st.filter(s => new RegExp(src, 'i').test(s[0])).map(s => [s[0], Math.round(s[2])]), re.source);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('HEARD · a sign inside 600 ms of his last word, and not later than the nod\'s own wait');
  {
    const p = await open(browser, 1600, 1000, 0);
    await p.evaluate(() => stMic());
    ok(await afterGreeting(p), 'the greeting is over and the microphone is back');
    await p.evaluate(() => { window.__st.length = 0; });
    const r = await p.evaluate(async () => {
      /* this runner's own lateness for a 350 ms timer, armed the same instant,
         so a loaded CI machine is allowed what it costs and nothing more */
      let probe = null; const t0 = performance.now(); setTimeout(() => { probe = performance.now() - t0; }, 350);
      __mic.interim('I keep going back over what happened with my father last week');
      for (let i = 0; i < 120 && !window.__st.some(s => /heard you/i.test(s[0])); i++) await new Promise(z => setTimeout(z, 10));
      const hit = window.__st.find(s => /heard you/i.test(s[0]));
      return { ms: hit ? Math.round(hit[2] - t0) : null, probe: probe == null ? null : Math.round(probe), early: ST_EARLY_MS, turns: SRC_CHAT.filter(x => x.w === 'me').length }; });
    ok(r.ms != null && r.ms >= 300 && r.probe != null && r.ms <= Math.max(600, r.probe + 150) && r.ms < r.early, 'the line says "Heard you." ' + r.ms + ' ms after the last interim word, 600 or this runner\'s own 350 ms timer (' + r.probe + ') plus 150, and under the 1500 for the turn to land, ' + JSON.stringify(r));
    ok(r.turns === 0, 'and no turn has landed yet, so this is the sign and not the answer');
    await p.waitForTimeout(700);
    ok((await stat(p, /heard you/)).length === 1, 'said once for one set of words: ' + JSON.stringify(await stat(p, /heard you/)));
    /* a sentence left open is a person mid thought */
    await p.evaluate(() => { __mic.final('I keep going back over what happened with my father last week'); });
    await p.waitForTimeout(1200); await live(p);
    await p.evaluate(() => { window.__st.length = 0; __mic.interim('and then I thought about the way she looked at'); });
    await p.waitForTimeout(800);
    ok((await stat(p, /heard you/)).length === 0, 'not said on a sentence left open ("at"): ' + JSON.stringify(await stat(p, /heard you/)));
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    const p = await open(browser, 1600, 1000, 0);
    await p.evaluate(() => stMic());
    ok(await afterGreeting(p), 'the microphone is live for the safety case');
    await p.evaluate(() => { window.__st.length = 0; __mic.interim('I want to die. I want to kill myself tonight'); });
    await p.waitForTimeout(800);
    ok((await stat(p, /heard you/)).length === 0, 'never under the safety door, where the one line is the safety line: ' + JSON.stringify(await stat(p, /heard you/)));
    await p.cx.close();
  }

  g('MICOFF · the microphone is off while she speaks, and no text box says so (owner, 21 December: the bottom bar is gone)');
  {
    const p = await open(browser, 1600, 1000, 0);
    await p.evaluate(() => stMic());
    const first = await p.evaluate(async () => { for (let i = 0; i < 400 && !ST_HUSH; i++) await new Promise(z => setTimeout(z, 25)); return { hush: ST_HUSH, msgs: window.__st.map(s => s[0]) }; });
    ok(first.hush && !first.msgs.some(m => /microphone is off/i.test(m)), 'while the greeting plays the hold is on and no bar writes the microphone line: ' + JSON.stringify(first));
    ok(await live(p), 'the hold lifts and the microphone is back');
    const after = await p.evaluate(() => document.getElementById('status').textContent);
    ok(!/microphone is off/i.test(after), 'and the line it wrote is taken down: ' + JSON.stringify(after));
    await p.evaluate(() => { status('Saved.'); });
    await p.evaluate(() => { stHushLift(); });
    ok(await p.evaluate(() => document.getElementById('status').textContent) === 'Saved.', 'a line it did not write is left alone');
    /* and a failure on the bar is never replaced by it (tests/talkloop.js, first push) */
    const kept = await p.evaluate(() => { status('The reply failed.', 'fail'); ST_HUSH = false; stHush(true); const t = document.getElementById('status').textContent; stHush(false); return t; });
    ok(kept === 'The reply failed.', 'a failure on the bar keeps the bar when the microphone goes off: ' + JSON.stringify(kept));
    await p.cx.close();
  }

  g('PRESS · the Field\'s talk answers the press, ignores the second, and says it stopped');
  {
    const p = await open(browser, 1600, 1000, HOLD);
    await p.evaluate(STORY => { loadP(0); STORY.forEach(x => { ST_TEXT = x; ST_PARSED = parseStory(x); stCommit(); }); compute(); setTab(TAB.FIELD); render(); }, STORY);
    await p.waitForTimeout(500);
    const ready = await p.evaluate(() => { const r = fieldSayRead(); return { read: !!r, about: !!(r && fieldSayAbout(r)), why: srcVoiceWhyNot() || '' }; });
    ok(ready.read && ready.about && !ready.why, 'a read profile on the Field with something to talk about: ' + JSON.stringify(ready));
    const r1 = await p.evaluate(async () => {
      window.__st.length = 0; const t0 = performance.now(); fieldSayPress();
      const first = window.__st.find(s => /getting ready/i.test(s[0]));
      return { ms: first ? Math.round(first[2] - t0) : null, phase: STK_SAY.phase }; });
    ok(r1.ms != null && r1.ms <= 100 && r1.phase === 'speak', 'the press is answered on the status line in ' + r1.ms + ' ms, while the voice is made: ' + JSON.stringify(r1));
    await p.waitForTimeout(400);
    const sent1 = p.voiced.length;
    const r2 = await p.evaluate(() => { window.__st.length = 0; fieldSayPress(); return { phase: STK_SAY.phase, msg: (window.__st[0] || [''])[0] }; });
    await p.waitForTimeout(300);
    ok(r2.phase === 'speak' && /still getting ready/i.test(r2.msg) && p.voiced.length === sent1, 'a second press while it is in flight is ignored and says so, no request cancelled or added: ' + JSON.stringify({ r2, sent1, sent2: p.voiced.length }));
    const played = await p.waitForFunction(() => STK_SAY.playing, null, { timeout: HOLD + 8000 }).then(() => true, () => false);
    ok(played, 'the line plays once the voice answers');
    const after = await p.evaluate(() => document.getElementById('status').textContent);
    ok(!/getting ready/i.test(after), 'and the "getting ready" line is taken down when she speaks: ' + JSON.stringify(after));
    const r3 = await p.evaluate(() => { window.__st.length = 0; fieldSayPress(); return { phase: STK_SAY.phase, msgs: window.__st.map(s => s[0]) }; });
    ok(r3.phase === 'idle' && r3.msgs.includes('Stopped.'), 'a press while she speaks stops her and says "Stopped.": ' + JSON.stringify(r3));
    /* the quiet close */
    await p.evaluate(() => { window.__st.length = 0; stkSayListen(STK_SAY.seq); });
    await p.evaluate(() => { stkSayIdle(); });
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    /* the 12 s wait, shortened through the harness seam it was built with */
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    await cx.route(/\.workers\.dev\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
    await cx.addInitScript(MIC); await cx.addInitScript(() => { window.STKSAY_WAIT_MS = 600; });
    const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' }); await p.waitForTimeout(800);
    const r = await p.evaluate(async () => {
      STK_SAY.mode = 'field'; fieldSayBind(null); stkSayListen(STK_SAY.seq);
      const listening = STK_SAY.phase === 'listen';
      for (let i = 0; i < 80 && STK_SAY.phase !== 'idle'; i++) await new Promise(z => setTimeout(z, 25));
      return { listening, phase: STK_SAY.phase, msg: document.getElementById('status').textContent }; });
    ok(r.listening && r.phase === 'idle' && /microphone is off/i.test(r.msg), 'the quiet close after nothing is heard says so: ' + JSON.stringify(r));
    await cx.close();
  }

  g('CHUNK · the first chunk is short, nothing is lost');
  {
    const p = await open(browser, 1600, 1000, 0);
    const r = await p.evaluate(() => {
      const s1 = 'The charge sits low in the belly and it pulls the breath down with it.';
      const s2 = 'It joins the grip in the jaw, and the two hold each other in place.';
      const s3 = 'Neither lets go first, so the cost is paid in sleep and in patience.';
      const s4 = 'That is the mechanic, and it runs the same way every time a door closes.';
      const text = [s1, s2, s3, s4].join(' ');
      const long = 'x'.repeat(0) + 'It keeps going '.repeat(20).trim() + '.';
      const a = fieldSayChunks(text), b = fieldSayChunks(long + ' Then a short one.');
      const big = fieldSayChunks(Array(14).fill(s1).join(' '));
      return { a: a.map(x => x.length), joined: a.join(' ') === text, b: b.map(x => x.length), bfirst: b[0] === long, big: big.map(x => x.length) }; });
    ok(r.a[0] <= 240 && r.a[0] > 0 && r.joined, 'four sentences: the first chunk is at most 240 and the words are all there, in order: ' + JSON.stringify(r.a));
    ok(r.bfirst && r.b.length === 2, 'a first sentence longer than 240 is one chunk, never cut mid way: ' + JSON.stringify(r.b));
    ok(r.big[0] <= 240 && r.big.slice(1).every(x => x <= 560) && r.big.slice(1, -1).every(x => x > 400), 'later chunks still pack toward 560: ' + JSON.stringify(r.big));
    await p.cx.close();
  }

  /* CHANGED 24 December, owner ruling: no cloud on the Journal */
  g('CLOUD · off on the Journal; switched on by the gate, half rate during a turn, full rate at rest, never paused');
  {
    const cx = await browser.newContext({ viewport: { width: 390, height: 600 } });
    await cx.route(/\.workers\.dev\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
    await cx.addInitScript(() => { const gp = WebGL2RenderingContext.prototype.getParameter; WebGL2RenderingContext.prototype.getParameter = function (q) { if (q === 0x9246) return 'ANGLE (Intel, Mesa Intel(R) UHD Graphics 620 (CML GT2), OpenGL 4.6)'; return gp.call(this, q); }; });
    await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
    const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); setTab(TAB.REFLECT); render(); SRC_TIMING.active = { finalEvent: performance.now() }; });
    await p.waitForTimeout(1500);
    const off = await p.evaluate(() => { const d = UniCloud.debug(); return { full: document.body.classList.contains('st-full'), mounted: d.mounted, drawn: d.drawn, skipped: d.skipped, el: !!document.getElementById('unicloud') }; });
    ok(off.full && !off.mounted && !off.el && off.drawn === 0 && off.skipped === 0, 'as ruled, during a turn on the Journal there is no cloud and no frame: ' + JSON.stringify(off));
    await cx.close();
  }
  {
    /* THE FRAME CLOCK IS THE GATE'S. A software GPU draws this cloud in 60 ms
       a frame, so on a runner a real requestAnimationFrame never comes twice
       inside the cap and a count of frames a second would pass old and new
       code alike. requestAnimationFrame is replaced, before the page loads,
       with one that hands the page a clock moving 8 ms a call from the real
       time it started at (120 Hz), so how many frames the cap skips is a fact
       about the code and not about this machine. */
    const cx = await browser.newContext({ viewport: { width: 390, height: 600 } });
    await cx.route(/\.workers\.dev\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
    /* A REAL GPU'S RENDERER STRING, because the cloud is no longer mounted on a software renderer (the CI runner is SwiftShader), and this section measures the cap on a cloud that is drawing. */
    await cx.addInitScript(() => { const gp = WebGL2RenderingContext.prototype.getParameter; WebGL2RenderingContext.prototype.getParameter = function (q) { if (q === 0x9246) return 'ANGLE (Intel, Mesa Intel(R) UHD Graphics 620 (CML GT2), OpenGL 4.6)'; return gp.call(this, q); }; });
    await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
    await cx.addInitScript(() => { window.UNICLOUD_TEST_ON = true; });   /* CHANGED 24 December, owner ruling: no cloud on the Journal */
    await cx.addInitScript(() => { let clock = 0; window.requestAnimationFrame = cb => setTimeout(() => { if (!clock) clock = performance.now(); clock += 8; cb(clock); }, 0); });
    const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); setTab(TAB.REFLECT); render(); });
    await p.waitForTimeout(800);
    const mounted = await p.evaluate(() => { const d = window.UniCloud && UniCloud.debug(); return d && d.mounted; });
    ok(!!mounted, 'switched on by the gate, the cloud mounts on the Journal full view in this runner (WebGL2 is there to draw it)');
    if (mounted) {
      const share = ms => p.evaluate(async ms => { const a = UniCloud.debug(); await new Promise(z => setTimeout(z, ms)); const b = UniCloud.debug();
        const d = b.drawn - a.drawn, k = b.skipped - a.skipped; return { drawn: d, skipped: k, skippedShare: d + k ? +(k / (d + k)).toFixed(2) : 0 }; }, ms);
      const idle = await share(1500);
      ok(idle.drawn > 5 && idle.skipped === 0, 'at rest it skips no frame: ' + JSON.stringify(idle));
      await p.evaluate(() => { SRC_TIMING.active = { finalEvent: performance.now() }; });
      const busy = await share(1500);
      ok(busy.drawn > 5 && busy.skippedShare >= 0.4 && busy.skippedShare <= 0.9, 'during a turn it skips frames (3 in 4 on a 120 Hz clock of its own, more than 2 in 5 where other animation shares the stand-in clock), and still draws: ' + JSON.stringify(busy));
      await p.evaluate(() => { SRC_TIMING.active = null; });
      const back = await share(1200);
      ok(back.skipped === 0 && back.drawn > 5, 'full rate returns when the turn ends: ' + JSON.stringify(back));
      ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    }
    await cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exitCode = 1; });
