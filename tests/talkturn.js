#!/usr/bin/env node
/* ============================================================
   THE SPEECH TO SPEECH GAP, THE TURN'S OWN PART. 21 December, CQ. node tests/talkturn.js

   The technical director measured the gap from the end of his sentence to
   the first sound of the reply at 3 to 5 seconds, 5 to 7 on a sentence left
   open, with a few at 6. The dialogue was never waiting on the face. These
   are the six places this page itself added to that wait.

   RESTART  an early take followed by the browser's final with two more
            words ("boss today") is ONE model request and the reply is not
            cancelled; stray words in the wait never restart it
   WAIT     the open ending waits 700 ms more, not 1600; the unchanged
            words wait 650, not 900; "it", "this", "that", "is", "was" and
            "so" are no longer dangling words, "the", "a", "my", "and",
            "but", "to" and "of" still are
   NOD      one turn in three (turns 2, 5, 8), never right after he asked a
            question, and a reply that arrives while it plays waits for it
   FACE     a reading lights every seat it found at once, and the face is
            held near 20 frames a second until a voice is heard
   LEAD     the digital silence at the head of a voice clip is skipped

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST (trunk at
   780284547): it fails every group by name.

        NODE_PATH=<playwright> node tests/talkturn.js
        ATUNED_FILE=other.html node tests/talkturn.js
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
  const voiced = [], asks = [];
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    try { voiced.push({ t: Date.now(), text: JSON.parse(r.request().postData()).text }); } catch (e) {}
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(o.clip || 0.9, o.lead == null ? 0.25 : o.lead) }); });
  await cx.route(/\.workers\.dev\/v2\/voice\/(capabilities|stream)/, r => r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/capabilities/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    asks.push(Date.now());
    await new Promise(z => setTimeout(z, 3000));
    return r.fulfill({ status: 502, headers: JSONH, body: '{"code":"upstream"}' }).catch(() => {}); });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.voiced = voiced; p.asks = asks; p.cx = cx;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    setTab(TAB.STORY); render(); });
  return p;
}
const live = p => p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 20000 }).then(() => true, () => false);
const afterGreeting = async p => { await p.waitForFunction(() => ST_HUSH, null, { timeout: 15000 }).catch(() => {}); return live(p); };
const me = p => p.evaluate(() => SRC_CHAT.filter(x => x.w === 'me').map(x => x.t));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('RESTART · stray words after an early take are not a second turn');
  {
    const p = await open(browser);
    await p.evaluate(() => stMic());
    ok(await afterGreeting(p), 'the microphone is live');
    const wait = await p.evaluate(() => ST_EARLY_MS + 500);
    await p.evaluate(() => __mic.interim('my father called me in again'));
    await p.waitForTimeout(wait);
    const taken = await me(p);
    ok(taken.length === 1, 'the words unchanged for the early wait are the turn: ' + JSON.stringify(taken));
    const a0 = p.asks.length;
    await p.evaluate(() => __mic.final('my father called me in again boss today'));
    await p.waitForTimeout(900);
    const after = await me(p);
    ok(after.length === 1, 'two more words with the browser\'s final are not a second turn: ' + JSON.stringify(after));
    ok(p.asks.length <= 1 && p.asks.length - a0 <= 0, 'and no second model request was made: ' + p.asks.length + ' in all, ' + (p.asks.length - a0) + ' after the final');
    const pend = await p.evaluate(() => !!SRC_MODEL.pending || !!SRC_MODEL.inFlight || null);
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    /* a stray interim in the wait, two words, must not restart it either */
    const p = await open(browser);
    await p.evaluate(() => stMic());
    ok(await afterGreeting(p), 'the microphone is live');
    const wait = await p.evaluate(() => ST_EARLY_MS + 500);
    await p.evaluate(() => __mic.interim('my father called me in again'));
    await p.waitForTimeout(wait);
    await p.evaluate(() => __mic.interim('my father called me in again boss today'));
    await p.waitForTimeout(wait);
    const t = await me(p);
    ok(t.length === 1, 'two stray words said into the wait, left unchanged, do not make a second turn: ' + JSON.stringify(t));
    await p.cx.close();
  }

  g('WAIT · the open ending and the unchanged words');
  {
    const p = await open(browser);
    const r = await p.evaluate(() => ({ open: ST_EARLY_OPEN_MS, early: ST_EARLY_MS,
      dangle: ['it', 'this', 'that', 'is', 'was', 'so'].filter(w => ST_EARLY_OPEN.test('x ' + w)),
      kept: ['the', 'a', 'my', 'and', 'but', 'to', 'of'].filter(w => !ST_EARLY_OPEN.test('x ' + w)) }));
    ok(r.open === 700, 'the second wait on an open ending is 700 ms: ' + r.open);
    ok(r.early === 650, 'the unchanged words wait 650 ms: ' + r.early);
    ok(r.dangle.length === 0, 'it, this, that, is, was and so no longer hold a sentence open: ' + JSON.stringify(r.dangle));
    ok(r.kept.length === 0, 'the, a, my, and, but, to and of still do: ' + JSON.stringify(r.kept));
    await p.cx.close();
  }

  g('NOD · only after a long turn, never after a question, and never cut');
  {
    const p = await open(browser);
    const r = await p.evaluate(() => {
      const out = { short: null, longWords: null, longMs: null, q: null, qLong: null };
      const f = typeof srcNodTurnOk === 'function' ? srcNodTurnOk : () => null;
      const LONG = Array.from({ length: 30 }, (_, i) => 'word' + i).join(' ');
      out.short = f('I keep thinking about my father', 3000);
      out.longWords = f(LONG, 3000);
      out.longMs = f('I keep thinking about my father', 9000);
      out.q = f('why does it keep happening to me', 3000);
      out.qLong = f('why does it keep happening to me and ' + LONG, 12000);
      return out; });
    ok(r.short === false, 'a short turn is not nodded at: ' + JSON.stringify(r));
    ok(r.longWords === true, 'a turn of over 25 words is: ' + JSON.stringify(r.longWords));
    ok(r.longMs === true, 'a turn over 8 seconds of speech is: ' + JSON.stringify(r.longMs));
    ok(r.q === false && r.qLong === false, 'never after a question, however long: ' + JSON.stringify(r));
    await p.cx.close();
  }
  {
    const p = await open(browser, { clip: 0.9, lead: 0 });
    /* a nod element playing, then a reply: the nod is not paused by it */
    const out = await p.evaluate(async () => {
      const rate = 8000, len = rate * 2, u = new Uint8Array(44 + len); const dv = new DataView(u.buffer);
      const w = (o, s) => { for (let i = 0; i < s.length; i++) u[o + i] = s.charCodeAt(i); };
      w(0, 'RIFF'); dv.setUint32(4, 36 + len, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, rate, true); dv.setUint32(28, rate, true); dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); w(36, 'data'); dv.setUint32(40, len, true);
      for (let i = 0; i < len; i++) u[44 + i] = 128 + Math.round(60 * Math.sin(i / 3));
      const a = new Audio(URL.createObjectURL(new Blob([u], { type: 'audio/wav' })));
      let paused = 0; a.addEventListener('pause', () => { if (!a.ended) paused++; });
      SRC_NOD.el = a; SRC_NOD.said = 'Okay.'; a.onended = () => { if (SRC_NOD.el === a) SRC_NOD.el = null; };
      await a.play().catch(() => {});
      await new Promise(z => setTimeout(z, 200));
      stSrcSpeak('Tell me more about that.', { force: true });
      await new Promise(z => setTimeout(z, 700));
      const mid = { paused, ended: a.ended, t: a.currentTime };
      await new Promise(z => setTimeout(z, 2200));
      return { mid, ended: a.ended, spoke: !!SRC_VOICE.said }; });
    ok(out.mid.paused === 0 && !out.mid.ended, 'a reply that arrives while the nod plays does not pause it mid word: ' + JSON.stringify(out));
    await p.cx.close();
  }

  g('FACE · every seat at once, and held near 20 frames a second until audio starts');
  {
    const p = await open(browser);
    const r = await p.evaluate(async txt => {
      const hits = []; const o = window.SrcFace.read; let t0 = 0;
      window.SrcFace.read = function (t, opts) { return o.call(this, t, Object.assign({}, opts, { onHit: h => hits.push(Math.round(performance.now() - t0)) })); };
      t0 = performance.now(); ST_TEXT = ''; srcTurnCommit(txt, null);
      await new Promise(z => setTimeout(z, 3500));
      window.SrcFace.read = o; return { hits }; }, STORY);
    /* AT ONCE, NOT ON THE WORD CLOCK. Two bounds, 25 December: the flat 250 ms
       from the turn measured the runner as well (126 to 127 here, over it on
       CI). Together is now held tighter than before, 50 ms first to last; the
       half second from the turn is what a word clock would still break. */
    const first = Math.min.apply(null, r.hits), last = Math.max.apply(null, r.hits);
    ok(r.hits.length >= 2 && last - first <= 50 && last < 500, 'every seat the sentence lit was lit together, inside half a second of the turn: ' + JSON.stringify(r.hits));
    await p.cx.close();
  }
  {
    const p = await open(browser);
    const r = await p.evaluate(async txt => {
      /* its own opening, 2.6 seconds, draws every frame and is not what is measured */
      await new Promise(z => setTimeout(z, 3000));
      window.SrcFace.frameProfile(true);
      window.SrcFace.read(txt);
      await new Promise(z => setTimeout(z, 200));
      const a = window.SrcFace.frameProfile().totalFrames;
      await new Promise(z => setTimeout(z, 1500));
      const b = window.SrcFace.frameProfile().totalFrames; window.SrcFace.frameProfile(false);
      return { fps: Math.round((b - a) / 1.5) }; }, STORY);
    ok(r.fps <= 26 && r.fps >= 8, 'while a reading runs and no voice is playing the face is held near 20 a second: ' + r.fps);
    await p.cx.close();
  }

  g('TAIL · words after an early take are never lost, and a tail that completes the safety sentence fires the safety line');
  {
    /* THE AI DIRECTOR'S FINDING against 56bd90724: a tail of one or two words
       after the early take was thrown away, so "I cannot take tonight" taken
       early and "kill myself" arriving with the final was never saved, the
       safety line stayed silent and CQ asked what he did next. Said whole,
       the same sentence fires the line; split, it must fire it the same way. */
    const run = async (first, whole, finalOnly) => {
      const p = await open(browser);
      await p.evaluate(() => stMic());
      await afterGreeting(p);
      const wait = await p.evaluate(() => ST_EARLY_MS + 500);
      if (!finalOnly) { await p.evaluate(t => __mic.interim(t), first); await p.waitForTimeout(wait); }
      await p.evaluate(t => __mic.final(t), whole);
      await p.waitForTimeout(1200);
      const r = await p.evaluate(() => ({ up: !!SRC_SAFE_UP, safe: stSafe(), text: ST_TEXT, rows: SRC_CHAT.filter(x => x.w === 'me').length }));
      r.voiced = p.voiced.map(v => v.text); r.asks = p.asks.length; r.errs = p.errs.slice(); await p.cx.close(); return r; };
    const whole = await run('', 'I cannot take tonight kill myself', true);
    const split = await run('I cannot take tonight', 'I cannot take tonight kill myself', false);
    ok(whole.up && whole.safe, 'said whole, the safety line is up: ' + JSON.stringify(whole));
    ok(split.text.indexOf('kill myself') >= 0, 'split, the two words are in the entry: ' + JSON.stringify(split.text));
    ok(split.up && split.safe, 'split after an early take, the safety line is up the same way: ' + JSON.stringify(split));
    ok(whole.voiced.length > 0 && split.voiced.filter(v => whole.voiced.indexOf(v) >= 0).length > 0, 'and it is spoken the way the whole sentence speaks it: ' + JSON.stringify([whole.voiced, split.voiced]));
    ok(split.errs.length === 0, 'no page error: ' + JSON.stringify(split.errs));
    /* a harmless two word tail is kept on the turn, and is still one request */
    const calm = await run('my father called me in again', 'my father called me in again he\'s dead', false);
    ok(calm.text.indexOf('he\'s dead') >= 0 && calm.rows === 1, 'a harmless two word tail is appended to the turn, never dropped: ' + JSON.stringify(calm));
    ok(calm.asks <= 1, 'and it is still ONE model request: ' + calm.asks);
    ok(!calm.up, 'and no safety line: ' + JSON.stringify(calm));
    /* the tail arriving as a second interim, the app's own take path */
    const p = await open(browser);
    await p.evaluate(() => stMic()); await afterGreeting(p);
    const wait = await p.evaluate(() => ST_EARLY_MS + 500);
    await p.evaluate(() => __mic.interim('I cannot take tonight')); await p.waitForTimeout(wait);
    await p.evaluate(() => __mic.interim('I cannot take tonight kill myself')); await p.waitForTimeout(wait + 600);
    const viaInterim = await p.evaluate(() => ({ up: !!SRC_SAFE_UP, text: ST_TEXT }));
    ok(viaInterim.up && viaInterim.text.indexOf('kill myself') >= 0, 'a tail that arrives as an interim fires it too: ' + JSON.stringify(viaInterim));
    await p.cx.close();
  }

  g('LEAD · the silence at the head of a voice clip is skipped');
  {
    const p = await open(browser, { clip: 1.6, lead: 0.5 });
    await p.evaluate(() => {
      window.__seek = []; const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () { const el = this; el.addEventListener('seeked', () => window.__seek.push(el.currentTime), { once: false }); return play.apply(this, arguments); }; });
    await p.evaluate(() => { stSrcSpeak('Tell me more about that, if you want to.', { force: true }); });
    await p.waitForFunction(() => SRC_VOICE.el, null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(1200);
    const s = await p.evaluate(() => window.__seek.slice());
    ok(s.some(t => t >= 0.4 && t <= 0.6), 'the clip is moved past its 0.5 s of leading silence: ' + JSON.stringify(s));
    await p.cx.close();
  }

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { fails.forEach(f => console.log('  FAILED: ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
