#!/usr/bin/env node
/* ============================================================
   THE TALK LOOP'S FOUR DEFECTS, 18 December, the technical director's report.

   1. A written reply that failed said one sentence for every way it can
      fail, "The written reply did not arrive. This reply is from this
      device.", and the tally counted a server refusal as offline. Now the
      bar names the class (timed out, refused, offline) in one sentence and
      the server's own fixed word is the hover on it (srcModelFail,
      engine/srcmodel.js; srcfail: in engine/data/gloss.js).
   2. Two shared microphone lines said "press Record" on surfaces with no
      Record button. Each surface names its own control now (stMicLine).
   3. A second sentence while the first reply is still out: the newest turn
      is spoken, the superseded turn's device answer stays silent, and both
      of the person's sentences and that answer stay on the screen. This
      holds the behaviour that was already there; it was a report, measured
      here, not a change.
   4. The greeting's hold aborted the first recogniser 0.1 to 0.2 seconds
      after the press, the one Chrome's permission prompt belongs to. A
      recogniser with no audio yet and no granted permission is held by
      ST_HUSH alone now, and its own audiostart aborts it if the hold is on.

   21 December, the owner's order "start warm and friendly" (TALKFIX wave 1),
   groups 1, 5, 6 and 7. Group 1 held the opposite of what he ruled: it asserted
   the red bar and its hover for every failed written reply. A friend does not
   print its plumbing, so a reply that timed out, was refused, was held or had
   no server draws no bar and plays no refuse sound, and the class lives in
   srcModelRouteSummary's quiet list, the outcome tally and the console. Group 5
   is the warm fallback in place of 'You said "sad".', group 6 the greeting on
   the first tap anywhere on Discover, group 7 the failure caps. Each was run
   against the build before and failed by name.

   A stand-in recogniser and a stand-in server throughout: no live model and
   no live voice request. Real Chrome's prompt is not measured here.

        NODE_PATH=<playwright> node tests/talkloop.js
        ATUNED_FILE=other.html node tests/talkloop.js     a different build
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
/* TL_ONLY=1,3 runs those groups alone */
const ONLY = (process.env.TL_ONLY || '').split(',').filter(Boolean);
const on = k => !ONLY.length || ONLY.includes(k);

const wav = sec => { const rate = 8000, len = Math.round(rate * sec), b = Buffer.alloc(44 + len, 128);
  b.write('RIFF', 0); b.writeUInt32LE(36 + len, 4); b.write('WAVE', 8); b.write('fmt ', 12); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate, 28);
  b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(len, 40); return b; };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' },
  identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'mock-model' };

/* the stand-in recogniser. opt.perm is what navigator.permissions answers for
   the microphone ('' for a browser with no Permissions API); opt.hold keeps
   audiostart back until __mic.grant(), which is a prompt still open. */
const MIC = opt => {
  window.__log = []; const T = () => Math.round(performance.now());
  window.__hold = !!opt.hold;
  function FakeSR() { FakeSR.made.push(this); this.on = false; this.results = []; this.audio = false; }
  FakeSR.made = [];
  /* a real recogniser carries its events on the prototype; the page reads
     audiostart's presence to know it will be told when the audio starts */
  if (!opt.bare) { FakeSR.prototype.onaudiostart = null; FakeSR.prototype.onstart = null; }
  FakeSR.prototype.start = function () {
    if (this.on) throw new Error('InvalidStateError: recognition has already started');
    this.on = true; this.results = []; this.audio = false; window.__log.push([T(), 'start']); const s = this;
    setTimeout(() => { if (s.onstart) s.onstart(); if (!window.__hold) s._audio(); }, 5); };
  FakeSR.prototype._audio = function () { if (!this.on || this.audio) return; this.audio = true; window.__log.push([T(), 'audiostart']); if (this.onaudiostart) this.onaudiostart(); };
  FakeSR.prototype._end = function () { if (!this.on) return; this.on = false; const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  FakeSR.prototype.stop = function () { window.__log.push([T(), 'stop']); this._end(); };
  FakeSR.prototype.abort = function () { window.__log.push([T(), 'abort']); if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); };
  const cur = () => FakeSR.made[FakeSR.made.length - 1];
  window.__mic = {
    grant() { window.__hold = false; window.__log.push([T(), 'grant']); const r = cur(); if (r) r._audio(); },
    say(t) { const r = cur(); if (!r || !r.on) { window.__log.push([T(), 'dropped: ' + t]); return false; }
      r.results.push({ 0: { transcript: t }, isFinal: true, length: 1 });
      r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) });
      window.__log.push([T(), 'said: ' + t]); return true; },
    err(code) { const r = cur(); if (!r) return false; window.__log.push([T(), 'err ' + code]); if (r.onerror) r.onerror({ error: code }); r._end(); return true; } };
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
  if (opt.perm === '') { try { Object.defineProperty(navigator, 'permissions', { value: undefined, configurable: true }); } catch (e) {} }
  else if (opt.perm) {
    const q = navigator.permissions && navigator.permissions.query ? navigator.permissions.query.bind(navigator.permissions) : null;
    navigator.permissions.query = d => d && d.name === 'microphone' ? Promise.resolve({ state: opt.perm, onchange: null }) : q(d); }
};

/* reply: what the reply route answers, {status, body, delay} or 'abort' */
async function open(browser, opt) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const voiced = []; voiced.at = [];
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    try { voiced.push(JSON.parse(r.request().postData()).text); voiced.at.push(Date.now()); } catch (e) {}
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(opt.voiceSec || 1) }); });
  await cx.route(/\.workers\.dev\/v2\/voice\/(capabilities|stream)/, r => r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  const sent = [], bodies = [];
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/capabilities/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    sent.push(Date.now()); let rb = {}; try { rb = JSON.parse(rq.postData()); } catch (e) {} bodies.push(rb);
    const rep = opt.reply || { status: 502, body: { code: 'upstream' } };
    if (rep === 'abort') return r.abort('failed').catch(() => {});
    if (rep.delay) await new Promise(z => setTimeout(z, rep.delay));
    return r.fulfill({ status: rep.status, headers: JSONH, body: JSON.stringify(typeof rep.body === 'function' ? rep.body(rb) : rep.body) }).catch(() => {}); });
  await cx.addInitScript(MIC, { perm: opt.perm == null ? 'granted' : opt.perm, hold: !!opt.hold, bare: !!opt.bare });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.cx = cx; p.voiced = voiced; p.sent = sent; p.bodies = bodies;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(wait => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    if (wait) AUTH_TALK_WAIT_MS = wait;
    window.__sfx = []; const so = sfx; sfx = function (k) { window.__sfx.push(k); return so.apply(this, arguments); };
    window.__bars = []; const o = status;
    status = function (m, k) { window.__bars.push({ m: String(m || ''), k: k || '' }); return o.apply(this, arguments); };
    setTab(TAB.STORY); render(); }, opt.wait || 0);
  await p.waitForTimeout(400);
  return p;
}
const press = p => p.evaluate(() => { window.__t0 = performance.now(); stMic(); });
const log = p => p.evaluate(() => window.__log.map(([t, m]) => [Math.round(t - window.__t0), m]));
const say = (p, t) => p.evaluate(t => __mic.say(t), t);
/* the greeting said, its hold lifted, the recording live and the server's
   answer in: a sentence said before all four is not this file's question */
const ready = p => p.waitForFunction(() => SRC_VOICE.said && SRC_VOICE.endAt > 0 && ST_REC_ON && !ST_HUSH && !SRC_VOICE.el && !SRC_VOICE.tail && SRC_MODEL.state === 'ready',
  null, { timeout: 10000 }).then(() => true, () => false);
const dock = p => p.evaluate(() => { const e = document.getElementById('status');
  return { text: e.textContent, kind: e.getAttribute('data-kind'), tip: e.getAttribute('data-tip') || '', last: MSG_LOG[MSG_LOG.length - 1] || null }; });

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('1 · a failed written reply is kept in the route summary and never drawn or sounded in Talk');
  const FAILS = [
    { nm: 'a 502 invalid_schema, reason span', reply: { status: 502, body: { error: 'x', code: 'invalid_schema', reason: 'span' } },
      bar: 'refused', tip: 'srcfail:span', tally: 'invalid_schema' },
    { nm: 'a 502 upstream, the provider gave nothing usable', reply: { status: 502, body: { error: 'x', code: 'upstream' } },
      bar: 'refused', tip: 'srcfail:upstream', tally: 'refused' },
    { nm: 'a reason word that is not one of the server\'s seven', reply: { status: 502, body: { code: 'invalid_schema', reason: '<b>tell me</b>' } },
      bar: 'refused', tip: 'srcfail:refused', tally: 'invalid_schema' },
    { nm: 'no connection at all', reply: 'abort', bar: 'offline', tip: 'srcfail:offline', tally: 'offline' },
    { nm: 'a reply past the wait', reply: { status: 200, body: { line: 'late' }, delay: 2500 }, wait: 700,
      bar: 'timeout', tip: 'srcfail:timeout', tally: 'timeout' }];
  for (const F of on('1') ? FAILS : []) {
    const p = await open(browser, { reply: F.reply, wait: F.wait });
    await press(p); await p.waitForTimeout(300);
    ok(await ready(p), F.nm + ': the recording is live and the server ready after the greeting');
    ok(await say(p, 'My jaw was tight all morning at work.'), F.nm + ': the sentence reached a live recording');
    if (process.env.TL_DEBUG) console.log(JSON.stringify(await log(p)), await p.evaluate(() => JSON.stringify({ on: ST_REC_ON, hush: ST_HUSH, made: window.SpeechRecognition.made.length, same: window.SpeechRecognition.made.indexOf(ST_REC) })));
    await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(300);
    const want = await p.evaluate(F => ({ bar: SRC_MODEL_SAY[F.bar] }), F).catch(() => ({ bar: '' }));
    const bars = await p.evaluate(() => window.__bars.filter(b => b.k === 'fail').map(b => b.m));
    const d = await dock(p);
    const sum = await p.evaluate(() => srcModelRouteSummary());
    const beeps = await p.evaluate(() => window.__sfx.slice());
    ok(p.sent.length === 1, F.nm + ': one reply request went out: ' + p.sent.length);
    ok(!!want.bar, F.nm + ': the failure is still a named class (' + F.bar + ') in the page\'s own table');
    ok(!bars.length, F.nm + ': no red bar is written in Talk, got ' + JSON.stringify(bars));
    const told = await p.evaluate(() => Object.values(SRC_MODEL_SAY).includes(document.getElementById('status').textContent));
    ok(!told && d.kind !== 'fail' && !d.tip, F.nm + ': the status line carries no failure sentence and no hover: ' + JSON.stringify(d));
    ok(!beeps.includes('refuse'), F.nm + ': and no refuse sound plays: ' + JSON.stringify(beeps));
    ok(!(d.last && d.last.kind === 'fail'), F.nm + ': nothing failed is in the message log');
    ok((sum.quiet || []).some(q => q.k === 'fail:' + F.bar && q.why === F.tip), F.nm + ': the route summary keeps it, class and hover word: ' + JSON.stringify(sum.quiet || null));
    ok((sum.outcomes[F.tally] || 0) >= 1 && (F.tally === 'offline' || !sum.outcomes.offline), F.nm + ': counted as ' + F.tally + ', not offline: ' + JSON.stringify(sum.outcomes));
    const row = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').pop());
    ok(row && row.q && !row.mp, F.nm + ': the device answer stands: ' + JSON.stringify(row && row.q));
    ok(!/^You said/.test(row && row.q || ''), F.nm + ': and it is never the tape recorder: ' + JSON.stringify(row && row.q));
    ok(!p.errs.length, F.nm + ': no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('2 · the microphone lines name the control the surface has');
  if (on('2')) {
    const p = await open(browser, {});
    const L = await p.evaluate(() => {
      const codes = ['not-allowed', 'no-speech', 'audio-capture', 'network', 'service-not-allowed', 'odd'];
      const out = {}; [undefined, 'Chat', 'Source AI'].forEach(w => { out[String(w)] = codes.map(c => stMicLine(c, w)); }); return out; });
    ok(Object.values(L).every(a => a.every(s => !/Record\b/.test(s))), 'no shared line says Record: ' + JSON.stringify(L));
    ok(/press Chat again/.test(L.Chat[0]) && /Press Chat and speak/.test(L.Chat[1]), 'Discover\'s lines say Chat: ' + JSON.stringify(L.Chat.slice(0, 2)));
    ok(/press Source AI again/.test(L['Source AI'][0]), 'Summary\'s line says Source AI: ' + L['Source AI'][0]);
    ok(/and try again\./.test(L.undefined[0]) && /^Nothing was heard\. Try again and speak/.test(L.undefined[1]), 'a caller that names none gets try again: ' + JSON.stringify(L.undefined.slice(0, 2)));
    /* the real Discover path: a refused microphone on the press */
    await press(p); await p.waitForTimeout(300);
    await p.evaluate(() => __mic.err('not-allowed')); await p.waitForTimeout(300);
    const bars = await p.evaluate(() => window.__bars.map(b => b.m));
    ok(bars.some(b => /microphone permission/.test(b) && /press Chat again/.test(b)) && !bars.some(b => /Record\b/.test(b)), 'Discover, refused: ' + JSON.stringify(bars));
    /* the real Summary path */
    await p.evaluate(() => { window.__bars.length = 0; SUM_TALK.seq++; sumTalkListen(SUM_TALK.seq); });
    await p.waitForTimeout(100);
    await p.evaluate(() => __mic.err('not-allowed')); await p.waitForTimeout(200);
    const sb = await p.evaluate(() => window.__bars.map(b => b.m));
    ok(sb.some(b => /press (Source AI|SeaQ) again/.test(b)) && !sb.some(b => /Record\b/.test(b)), 'Summary, refused: ' + JSON.stringify(sb));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('3 · newest turn wins: the newest is spoken, the superseded answer is silent, both sentences stay on the screen');
  if (on('3')) {
    const p = await open(browser, { reply: { status: 502, body: { code: 'upstream' }, delay: 3000 } });
    await press(p); await p.waitForTimeout(300);
    ok(await ready(p), 'the recording is live and the server ready after the greeting');
    /* 1 January: "hello can you hear me" into a wait is a check that she is there now, answered at once and no new
       turn (tests/talkreplay.js), so the newer turn here is a question about what she said */
    const FIRST = 'I feel tight in my chest when she goes quiet', SECOND = 'how are you';
    await say(p, FIRST); await p.waitForTimeout(1200);
    await say(p, SECOND);
    await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 9000 }).catch(() => {});
    await p.waitForTimeout(2500);
    const chat = await p.evaluate(() => SRC_CHAT.map(r => ({ w: r.w, t: r.w === 'me' ? r.t : r.q, cancelled: !!r.mCancelled })));
    const me = chat.filter(r => r.w === 'me').map(r => r.t);
    const i1 = chat.findIndex(r => r.w === 'me' && r.t === FIRST), i2 = chat.findIndex(r => r.w === 'me' && r.t === SECOND);
    const firstAns = chat.slice(i1 + 1, i2).find(r => r.w === 'src'), lastAns = chat.slice(i2 + 1).find(r => r.w === 'src');
    ok(p.sent.length === 2, 'both sentences went out, the first was superseded: ' + p.sent.length);
    ok(me.includes(FIRST) && me.includes(SECOND), 'both of the person\'s sentences are turns: ' + JSON.stringify(me));
    ok(firstAns && firstAns.t && firstAns.cancelled, 'the first sentence has its device answer, marked superseded: ' + JSON.stringify(firstAns));
    /* RECEIVED, NOT DROPPED. With Talk on and the box shut the circle prints
       no words at all, the 17 November ruling at srcPaint's boxOpen, so
       "on the screen" is the entry the box opens onto: both sentences are in
       it, and the box shows them the moment it opens. */
    const kept = await p.evaluate(() => ST_TEXT);
    ok(kept.includes(FIRST) && kept.includes(SECOND), 'both sentences are kept in the entry: ' + JSON.stringify(kept));
    const shut = await p.evaluate(() => (document.getElementById('stsrc') || {}).innerText || '');
    ok(!shut.includes(FIRST) && !(firstAns && shut.includes(firstAns.t)), 'with the box shut nothing prints under the circle, as ruled: ' + JSON.stringify(shut.slice(0, 120)));
    /* the typed box left CQ's screen (25 December), and the Journal is the page that shows what was kept */
    await p.evaluate(() => { setTab(TAB.REFLECT); render(); }); await p.waitForTimeout(900);
    const box = await p.evaluate(() => (document.getElementById('j3host') || {}).innerText || '');
    ok(box.includes(FIRST) && box.includes(SECOND), 'the Journal shows both sentences: ' + JSON.stringify(box.slice(0, 200)));
    const said = p.voiced.slice(1);
    ok(lastAns && said.includes(lastAns.t), 'the newest turn is spoken: ' + JSON.stringify({ said, newest: lastAns && lastAns.t }));
    ok(firstAns && !said.includes(firstAns.t), 'the superseded answer is never spoken: ' + JSON.stringify(said));
    ok(said.length === 1, 'one reply spoken for two sentences, after the greeting: ' + JSON.stringify(p.voiced));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('4 · the greeting never aborts a recogniser still waiting on permission');
  if (on('4')) {
    const p = await open(browser, { perm: 'prompt', hold: true, voiceSec: 2 });
    await press(p); await p.waitForTimeout(900);
    const before = await log(p);
    const hush = await p.evaluate(() => ({ hush: ST_HUSH, on: ST_REC_ON, perm: typeof ST_MIC_PERM === 'undefined' ? '(not read)' : ST_MIC_PERM }));
    ok(hush.perm === 'prompt', 'the permission state is read at the press: ' + hush.perm);
    ok(hush.hush && hush.on, 'the greeting holds the recording without stopping it: ' + JSON.stringify(hush));
    ok(!before.some(([, m]) => m === 'abort' || m === 'stop'), 'no abort or stop while the prompt is open: ' + JSON.stringify(before));
    ok(p.voiced[0] && /^Hey\. What(’s going on| should I call you)\?/.test(p.voiced[0]), 'and the greeting is asked for all the same: ' + JSON.stringify(p.voiced));
    /* permission given while the greeting still plays: its audiostart takes the hold */
    await p.evaluate(() => __mic.grant()); await p.waitForTimeout(150);
    const mid = await log(p);
    const gi = mid.findIndex(([, m]) => m === 'grant'), ai = mid.findIndex(([, m]) => m === 'abort');
    ok(ai > gi && gi >= 0, 'the abort waits for the audio and follows it at once: ' + JSON.stringify(mid));
    await p.waitForTimeout(3000);
    const live = await p.evaluate(() => ({ on: ST_REC_ON, hush: ST_HUSH, listen: ST_LISTEN }));
    ok(live.on && !live.hush && live.listen, 'after the greeting the recording is live again: ' + JSON.stringify(live));
    ok(await say(p, 'my boss kept me late'), 'and a sentence lands');
    await p.waitForTimeout(400);
    ok(await p.evaluate(() => SRC_CHAT.some(r => r.w === 'me' && r.t === 'my boss kept me late')), 'as the person\'s turn');
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }
  if (on('4')) {
    /* granted and its audio in: the hold stops the recogniser at once, as before */
    const p = await open(browser, { perm: 'granted', voiceSec: 2 });
    await press(p); await p.waitForTimeout(900);
    const L = await log(p);
    ok(L.some(([, m]) => m === 'abort'), 'granted: the greeting still holds the recording by stopping it: ' + JSON.stringify(L));
    await p.cx.close();
  }
  if (on('4')) {
    /* granted but its audio not reported: a known yes is enough to stop it */
    const p = await open(browser, { perm: 'granted', hold: true, voiceSec: 2 });
    await press(p); await p.waitForTimeout(900);
    const L = await log(p);
    ok(L.some(([, m]) => m === 'abort'), 'granted, no audiostart: still stopped at the hold: ' + JSON.stringify(L));
    await p.cx.close();
  }
  if (on('4')) {
    /* a browser with no Permissions API: audio is the only word, and it came */
    const p = await open(browser, { perm: '', voiceSec: 2 });
    await press(p); await p.waitForTimeout(900);
    const L = await log(p);
    ok(L.some(([, m]) => m === 'abort'), 'no Permissions API, audio in: stopped at the hold as before: ' + JSON.stringify(L));
    await p.cx.close();
  }

  if (on('4')) {
    /* a recogniser with no audiostart to report with could never lift the wait */
    const p = await open(browser, { perm: 'prompt', hold: true, bare: true, voiceSec: 2 });
    await press(p); await p.waitForTimeout(900);
    const L = await log(p);
    ok(L.some(([, m]) => m === 'abort'), 'no audiostart event at all: stopped at the hold as before: ' + JSON.stringify(L));
    await p.cx.close();
  }

  g('5 · the device\'s fallback is warm and asks, never "You said"');
  if (on('5')) {
    const p = await open(browser, { reply: { status: 502, body: { code: 'upstream' } } });
    const lists = await p.evaluate(() => { if (typeof SRC_WARM_ASK === 'undefined') return { ask: [], heard: [], askOk: false, heardOk: false, fixed: false };
      const c = srcTalkCtx({ text: 'I feel really sad.', last: 'I feel really sad.' });
      return { ask: SRC_WARM_ASK.slice(), heard: SRC_WARM_HEARD.slice(), askOk: SRC_WARM_ASK.every(l => srcLineOk(l, c)),
        heardOk: SRC_WARM_HEARD.every(l => srcLineOk(l, c)), fixed: SRC_WARM_ASK.concat(SRC_WARM_HEARD).every(srcVoiceFixed) }; });
    ok(lists.ask.length >= 4 && lists.ask.every(l => (l.match(/\?/g) || []).length === 1 && /\?$/.test(l)), 'the asking set is four lines or more, each ending on one question: ' + JSON.stringify(lists.ask));
    ok(lists.askOk && lists.heardOk, 'every fallback passes the same line check the page applies to a drawn line');
    ok(lists.fixed, 'and each is a fixed line the voice may keep on the device');
    await press(p); await p.waitForTimeout(300);
    ok(await ready(p), 'the recording is live after the greeting');
    ok(await say(p, 'I feel really sad.'), 'the person says it');
    await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(300);
    const r1 = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').pop());
    ok(r1 && r1.q && !/^You said/.test(r1.q) && !/You said/.test(r1.q), 'the reply is not the tape recorder: ' + JSON.stringify(r1 && r1.q));
    /* 26 December, the owner: never left hanging. A hard first line is met and then asked one thing, even
       straight after the greeting's own question (OVERRIDES the 25 December line here, which asked nothing). */
    ok(r1 && /^[^?]+[.] [^.?]+\?$/.test(r1.q), 'something hard is met and then asked one thing: ' + JSON.stringify(r1 && r1.q));
    const bars = await p.evaluate(() => window.__bars.filter(b => b.k === 'fail').map(b => b.m));
    ok(!bars.length, 'with the server failing, no bar is drawn: ' + JSON.stringify(bars));
    /* a second sad turn is not the same line again */
    await p.waitForFunction(() => !ST_HUSH && ST_REC_ON && !SRC_VOICE.el && !SRC_VOICE.tail, null, { timeout: 12000 }).catch(() => {});
    ok(await say(p, 'I feel really tired too.'), 'a second turn');
    await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(300);
    const rows = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => r.q));
    ok(!rows.some(q => /You said/.test(q || '')), 'no turn of the talk is the tape recorder: ' + JSON.stringify(rows));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('6 · the greeting speaks on the first tap anywhere on Discover, once');
  if (on('6')) {
    const p = await open(browser, {});
    ok(p.voiced.length === 0, 'nothing is spoken on arrival: ' + JSON.stringify(p.voiced));
    const t0 = Date.now();
    await p.mouse.click(12, 12); await p.waitForTimeout(500);
    ok(p.voiced.length === 1 && /^Hey\. What(’s going on| should I call you)\?/.test(p.voiced[0] || ''), 'the first tap asks for the greeting: ' + JSON.stringify(p.voiced));
    ok(p.voiced.at[0] - t0 < 1500, 'and within a beat of the tap: ' + (p.voiced.at[0] - t0) + ' ms (budget 300 ms of the page, plus this run\'s click and route)');
    await p.mouse.click(30, 40); await p.waitForTimeout(500);
    ok(p.voiced.length === 1, 'a second tap speaks nothing more: ' + JSON.stringify(p.voiced));
    const bars = await p.evaluate(() => window.__bars.filter(b => b.k === 'fail').map(b => b.m));
    ok(!bars.length, 'and the tap shows no failure: ' + JSON.stringify(bars));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
    /* a tap away from Discover is not a tap on Discover */
    const q = await open(browser, {});
    await q.evaluate(() => { setTab(TAB.FIELD); render(); }); await q.waitForTimeout(300);
    await q.mouse.click(12, 12); await q.waitForTimeout(500);
    ok(q.voiced.length === 0, 'a tap on another tab speaks nothing: ' + JSON.stringify(q.voiced));
    await q.cx.close();
    /* a press of Talk greets itself and the tap listener adds no second one */
    const r = await open(browser, {});
    await press(r); await r.waitForTimeout(500);
    await r.mouse.click(12, 12); await r.waitForTimeout(500);
    ok(r.voiced.length === 1 && /^Hey\./.test(r.voiced[0]), 'Talk pressed first says the greeting once, and a tap after it adds none: ' + JSON.stringify(r.voiced));
    await r.cx.close();
    /* a signed-out or off-disk page that cannot speak shows nothing for a tap */
    const f = await open(browser, {});
    await f.evaluate(() => { SRC_VOICE_STANDIN = false; });
    await f.mouse.click(12, 12); await f.waitForTimeout(400);
    const fb = await f.evaluate(() => window.__bars.filter(b => b.k === 'fail').map(b => b.m));
    ok(f.voiced.length === 0 && !fb.length, 'a page the voice server refuses is silent and shows no bar for a tap: ' + JSON.stringify({ v: f.voiced, fb }));
    await f.cx.close();
  }

  g('7 · the failure caps: 9.5 s for a written reply, 9 s for the voice (21 Dec, owner: a slow real answer beats a quick canned line), and a failure is heard inside 11.5 s');
  if (on('7')) {
    const p = await open(browser, { reply: { status: 200, body: { line: 'never in time' }, delay: 12000 } });
    const caps = await p.evaluate(() => ({ talk: AUTH_TALK_WAIT_MS, voice: typeof AUTH_VOICE_TALK_MS === 'undefined' ? 0 : AUTH_VOICE_TALK_MS }));
    ok(caps.talk === 9500, 'the written reply waits 9500 ms: ' + caps.talk);
    ok(caps.voice === 9000, 'the spoken reply waits 9000 ms: ' + caps.voice);
    await press(p); await p.waitForTimeout(300);
    ok(await ready(p), 'the recording is live after the greeting');
    const spoken0 = p.voiced.length, t0 = Date.now();
    ok(await say(p, 'I feel really sad.'), 'the person says it');
    const t1 = await new Promise(res => { const iv = setInterval(() => { if (p.voiced.length > spoken0) { clearInterval(iv); res(p.voiced.at[spoken0] - t0); } if (Date.now() - t0 > 14000) { clearInterval(iv); res(-1); } }, 50); });
    ok(t1 > 0 && t1 < 12500, 'a model that never answers is heard as the device\'s warm line in under 12.5 s of the turn (9.5 s plus this run\'s synthesis): ' + t1 + ' ms');
    ok(p.voiced.length === spoken0 + 1 && !/never in time/.test(p.voiced[spoken0] || ''), 'one line is spoken, and not the late reply: ' + JSON.stringify(p.voiced));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('8 · the friend door, 21 Dec (owner): the model\'s own warm reply with an aimed question plays, and the sniffer\'s target rides with the turn');
  if (on('8')) {
    const REPLY = 'That sounds exhausting. What\'s it like when your boss does that?';
    const mk = b => ({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', act: b.act,
      requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 50, text: REPLY, claims: [] });
    const p = await open(browser, { reply: { status: 200, body: mk } });
    await press(p); await p.waitForTimeout(300);
    ok(await ready(p), 'the recording is live after the greeting');
    ok(await say(p, 'My boss is a perfectionist and it makes me feel small and angry.'), 'the person says it');
    await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(300);
    const r1 = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').pop());
    ok(r1 && r1.q === 'What\'s it like when your boss does that?', 'the model\'s own reply plays with its stock opener cut, not a canned line (22 Dec): ' + JSON.stringify(r1 && r1.q));
    ok(p.bodies.length >= 1 && typeof p.bodies[0].text === 'string', 'the model was asked');
    /* the sniffer's target is found once the person says how it lands, so the second turn carries it */
    await p.waitForFunction(() => !ST_HUSH && ST_REC_ON && !SRC_VOICE.el && !SRC_VOICE.tail, null, { timeout: 12000 }).catch(() => {});
    await say(p, 'It makes me feel small and angry, I am so tired of it');
    await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(300);
    const sniffed = await p.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src').pop(); return { ask: r && (r.sniff || r.ask) || '' }; });
    ok(sniffed.ask.length > 0, 'the sniffer\'s target for the turn is still recorded: ' + JSON.stringify(sniffed));
    ok(p.bodies.some(b => typeof b.hint === 'string' && b.hint.length > 0), 'and it was passed in the request as a hint: ' + JSON.stringify(p.bodies.map(b => b.hint)));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
    /* a reply the friend door holds is NOT asked for again, the neutral line plays at once (21 December, measured: the second model wait sat in front of a line that stood anyway) */
    const BAD = 'I feel sad too.';
    const q = await open(browser, { reply: { status: 200, body: b => Object.assign(mk(b), { text: BAD }) } });
    await press(q); await q.waitForTimeout(300);
    ok(await ready(q), 'the recording is live');
    await say(q, 'I am sad.');
    await q.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await q.waitForTimeout(300);
    const r2 = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').pop());
    ok(q.bodies.length === 1, 'a held reply is not asked for again, the neutral line plays at once: ' + q.bodies.length);
    ok(r2 && /\bsad\b/i.test(r2.q) && /\?$/.test(r2.q), 'and then his own word and one question stand: ' + JSON.stringify(r2 && r2.q));
    await q.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
