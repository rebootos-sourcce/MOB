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
  const voiced = [];
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    try { voiced.push(JSON.parse(r.request().postData()).text); } catch (e) {}
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(opt.voiceSec || 1) }); });
  await cx.route(/\.workers\.dev\/v2\/voice\/(capabilities|stream)/, r => r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  const sent = [];
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/capabilities/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    sent.push(Date.now());
    const rep = opt.reply || { status: 502, body: { code: 'upstream' } };
    if (rep === 'abort') return r.abort('failed').catch(() => {});
    if (rep.delay) await new Promise(z => setTimeout(z, rep.delay));
    return r.fulfill({ status: rep.status, headers: JSONH, body: JSON.stringify(rep.body) }).catch(() => {}); });
  await cx.addInitScript(MIC, { perm: opt.perm == null ? 'granted' : opt.perm, hold: !!opt.hold, bare: !!opt.bare });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.cx = cx; p.voiced = voiced; p.sent = sent;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(wait => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    if (wait) AUTH_TALK_WAIT_MS = wait;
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

  g('1 · a failed written reply says which way it failed, and the server\'s word is the hover');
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
    const want = await p.evaluate(F => ({ bar: SRC_MODEL_SAY[F.bar], tip: unpackOf(F.tip.split(':')[1], 'srcfail') }), F).catch(() => ({ bar: '', tip: '' }));
    const bars = await p.evaluate(() => window.__bars.filter(b => b.k === 'fail').map(b => b.m));
    const d = await dock(p);
    const sum = await p.evaluate(() => srcModelRouteSummary().outcomes);
    ok(p.sent.length === 1, F.nm + ': one reply request went out: ' + p.sent.length);
    ok(bars.includes(want.bar), F.nm + ': the bar says ' + JSON.stringify(want.bar) + ', got ' + JSON.stringify(bars));
    ok(!bars.some(b => /did not arrive/.test(b)), F.nm + ': and never the one sentence for every failure');
    ok(((want.bar||'').match(/[.!?](\s|$)/g) || []).length === 1, F.nm + ': one sentence');
    ok(!!want.bar && d.text === want.bar && d.kind === 'fail' && d.tip === want.tip && !!want.tip, F.nm + ': the hover on the bar is the reason, ' + JSON.stringify(d.tip));
    ok(d.last && d.last.tip === want.tip, F.nm + ': and the log keeps the hover with the message');
    ok((sum[F.tally] || 0) >= 1 && (F.tally === 'offline' || !sum.offline), F.nm + ': counted as ' + F.tally + ', not offline: ' + JSON.stringify(sum));
    ok(!/<b>/.test(d.tip), F.nm + ': nothing the server sent is printed into the hover unvetted');
    const row = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').pop());
    ok(row && row.q && !row.mp, F.nm + ': the device answer stands: ' + JSON.stringify(row && row.q));
    /* the next message clears the hover, so it never explains another line */
    await p.evaluate(() => status('Saved.'));
    ok(!(await dock(p)).tip, F.nm + ': a later message carries no stale hover');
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
    ok(sb.some(b => /press Source AI again/.test(b)) && !sb.some(b => /Record\b/.test(b)), 'Summary, refused: ' + JSON.stringify(sb));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('3 · newest turn wins: the newest is spoken, the superseded answer is silent, both sentences stay on the screen');
  if (on('3')) {
    const p = await open(browser, { reply: { status: 502, body: { code: 'upstream' }, delay: 3000 } });
    await press(p); await p.waitForTimeout(300);
    ok(await ready(p), 'the recording is live and the server ready after the greeting');
    const FIRST = 'I feel tight in my chest when she goes quiet', SECOND = 'hello can you hear me';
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
    await p.evaluate(() => stType()); await p.waitForTimeout(400);
    const box = await p.evaluate(() => { const b = document.getElementById('sttext'); return b ? (b.value != null && b.value !== '' ? b.value : b.innerText) : ''; });
    ok(box.includes(FIRST) && box.includes(SECOND), 'opening the box shows both sentences: ' + JSON.stringify(box.slice(0, 160)));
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
    ok(p.voiced[0] && /^Hi, good to have you here\./.test(p.voiced[0]), 'and the greeting is asked for all the same: ' + JSON.stringify(p.voiced));
    /* permission given while the greeting still plays: its audiostart takes the hold */
    await p.evaluate(() => __mic.grant()); await p.waitForTimeout(150);
    const mid = await log(p);
    const gi = mid.findIndex(([, m]) => m === 'grant'), ai = mid.findIndex(([, m]) => m === 'abort');
    ok(ai > gi && gi >= 0, 'the abort waits for the audio and follows it at once: ' + JSON.stringify(mid));
    await p.waitForTimeout(3000);
    const live = await p.evaluate(() => ({ on: ST_REC_ON, hush: ST_HUSH, listen: ST_LISTEN }));
    ok(live.on && !live.hush && live.listen, 'after the greeting the recording is live again: ' + JSON.stringify(live));
    ok(await say(p, 'my shoulders are tight'), 'and a sentence lands');
    await p.waitForTimeout(400);
    ok(await p.evaluate(() => SRC_CHAT.some(r => r.w === 'me' && r.t === 'my shoulders are tight')), 'as the person\'s turn');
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

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
