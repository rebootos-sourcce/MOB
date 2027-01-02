#!/usr/bin/env node
/* ============================================================
   THE TALK LAG, 22 December. node tests/talklag.js

   The owner: "There are still lags in the conversation." The CQ intelligence
   review (build order steps 1 and 2) found the timing panel read low, because
   it started at the browser's speech end (after the browser's own silence
   wait) and stopped at the audio element's playing event (before the clip's
   own leading silence), and that three waits were the page's own. This holds
   the repair in real Chromium with a stand-in recogniser and stand-in servers
   whose delays are set per test, so a number printed is a number that was
   made:

     STAMPS    a spoken turn files last word, speech end, request, reply,
               voice request and first sound, each present, finite, not
               negative, and in the order a turn passes them; the wait between
               his last word and the browser's speech end is a stage of its
               own, and the panel's one number starts at his last word
     BLAME     a stubbed slow reply is the slowest stage and the voice stage
               stays small; a stubbed slow voice is the slowest stage and the
               reply stage stays small (talkTimingSlowest names it)
     SOUND     talktSoundAt: a clip played from its start owes its whole
               leading silence, a trimmed one owes none, never before playing
     TRIM      a clip shorter than the old 24,000 byte threshold is handed to
               the silence trim, a clip that is silent in its first bytes is
               handed over again longer, and a clip that ends first is handed
               over whole
     NOD       a reply waits at most SRC_NOD_WAIT_MS (200) for an acknowledgement
               still playing, and the acknowledgement is not cut; a short one is let end first,
               so two voices are never heard at once
     WARM      opening the mic after a quiet spell asks the voice route once
               more to keep its connection, and not twice inside the window

   Checked red first against the build from before this change: the page has
   no talktSoundAt, no ttsRequest stamp, a 1,200 ms nod wait, a 24,000 byte
   trim and no warm.

        NODE_PATH=<playwright> node tests/talklag.js
        ATUNED_FILE=other.html node tests/talklag.js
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

/* a clip of `sec` seconds, 8 kHz 8 bit, silent for `lead` seconds and then a tone */
const wav = (sec, lead) => { const rate = 8000, len = Math.round(rate * sec), b = Buffer.alloc(44 + len, 128), from = Math.round(rate * (lead || 0));
  for (let i = from; i < len; i++) b[44 + i] = (i >> 2) & 1 ? 228 : 28;
  b.write('RIFF', 0); b.writeUInt32LE(36 + len, 4); b.write('WAVE', 8); b.write('fmt ', 12); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate, 28);
  b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(len, 40); return b; };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' },
  identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'mock-model' };

/* the stand-in recogniser: interim() is the browser's words so far, final() is
   its settled sentence, which the real one raises after its own silence wait */
const MIC = () => {
  function FakeSR() { FakeSR.made.push(this); this.on = false; this.results = []; this.audio = false; }
  FakeSR.made = [];
  FakeSR.prototype.onaudiostart = null; FakeSR.prototype.onstart = null;
  FakeSR.prototype.start = function () { if (this.on) throw new Error('InvalidStateError'); this.on = true; this.results = []; this.audio = false; const s = this;
    setTimeout(() => { if (s.onstart) s.onstart(); s.audio = true; if (s.onaudiostart) s.onaudiostart(); }, 5); };
  FakeSR.prototype._end = function () { if (!this.on) return; this.on = false; const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  FakeSR.prototype.stop = function () { this._end(); };
  FakeSR.prototype.abort = function () { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); };
  const cur = () => FakeSR.made[FakeSR.made.length - 1];
  const fire = (r, idx) => r.onresult({ resultIndex: idx, results: Object.assign({ length: r.results.length }, r.results) });
  window.__mic = {
    interim(t) { const r = cur(); if (!r || !r.on) return false; const i = r.results.length ? r.results.length - 1 : 0;
      if (r.results.length && !r.results[i].isFinal) r.results[i] = { 0: { transcript: t }, isFinal: false, length: 1 }; else r.results.push({ 0: { transcript: t }, isFinal: false, length: 1 });
      fire(r, r.results.length - 1); return true; },
    final(t) { const r = cur(); if (!r || !r.on) return false; const i = r.results.length - 1;
      if (i >= 0 && !r.results[i].isFinal) r.results[i] = { 0: { transcript: t }, isFinal: true, length: 1 }; else r.results.push({ 0: { transcript: t }, isFinal: true, length: 1 });
      fire(r, r.results.length - 1); return true; } };
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
};

async function open(browser, opt) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const probes = [];
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, async r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (opt.synthDelay) await new Promise(z => setTimeout(z, opt.synthDelay));
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(opt.voiceSec || 1.4, opt.lead == null ? 0.5 : opt.lead) }).catch(() => {}); });
  await cx.route(/\.workers\.dev\/v2\/voice\/(capabilities|stream)/, r => { if (r.request().method() === 'GET') probes.push(Date.now());
    return r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }); });
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/capabilities/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    if (opt.replyDelay) await new Promise(z => setTimeout(z, opt.replyDelay));
    let rb = {}; try { rb = JSON.parse(rq.postData()); } catch (e) {}
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
      act: rb.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 50, text: 'That sounds exhausting. What\'s it like when your boss does that?', claims: [] }) }).catch(() => {}); });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); p.cx = cx; p.probes = probes;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    setTab(TAB.STORY); render(); });
  await p.waitForTimeout(400);
  return p;
}
const ready = p => p.waitForFunction(() => SRC_VOICE.said && SRC_VOICE.endAt > 0 && ST_REC_ON && !ST_HUSH && !SRC_VOICE.el && !SRC_VOICE.tail && SRC_MODEL.state === 'ready',
  null, { timeout: 10000 }).then(() => true, () => false);
/* one spoken turn: his words arrive as an interim, the browser settles on them gapMs later */
async function oneTurn(p, gapMs) {
  await p.evaluate(() => stMic()); await p.waitForTimeout(300);
  const r = await ready(p);
  await p.evaluate(() => __mic.interim('My boss is a perfectionist and it makes me feel small and angry.'));
  await p.waitForTimeout(gapMs || 400);
  await p.evaluate(() => __mic.final('My boss is a perfectionist and it makes me feel small and angry.'));
  const filed = await p.waitForFunction(() => TALKT_ROWS.length >= 1, null, { timeout: 25000 }).then(() => true, () => false);
  await p.waitForTimeout(200);
  return r && filed;
}
const rowOf = p => p.evaluate(() => { const r = TALKT_ROWS[TALKT_ROWS.length - 1]; return { t: r.t, x: r.x, stages: talkTimingStages(r), slowest: talkTimingSlowest(r), summary: talkTimingSummary() }; });
const stage = (r, k) => (r.stages.find(s => s[0] === k) || [])[1];

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('STAMPS · a spoken turn, honestly timed');
  {
    const p = await open(browser, { replyDelay: 60 });
    ok(await oneTurn(p, 400), 'the turn ran to the mic being armed again and filed a row');
    const r = await rowOf(p);
    ok(Array.isArray(r.x) && r.x.length === 3 && r.x.every(v => typeof v === 'number' && Number.isFinite(v) && v >= 0), 'last word, voice request and first sound are all stamped, finite and not negative: ' + JSON.stringify(r.x));
    const chain = [r.x[0], r.t[0], r.t[1], r.t[2], r.t[3], r.t[4], r.x[1], r.t[6], r.x[2]];
    ok(chain.every(v => typeof v === 'number' && Number.isFinite(v) && v >= 0), 'every stamp of the chain is present and not negative: ' + JSON.stringify(chain));
    ok(chain.every((v, i, a) => i === 0 || v >= a[i - 1]), 'in the order a turn passes them (last word, speech end, request, headers, reply, checked, voice request, playing, first sound): ' + JSON.stringify(chain));
    ok(r.stages.every(s => s[1] === null || s[1] >= 0), 'no stage is negative: ' + JSON.stringify(r.stages));
    ok(stage(r, 'sentence end') >= 250, 'the wait from his last word to the browser calling the sentence done is a stage of its own: ' + stage(r, 'sentence end') + ' ms');
    const m = /^You finished -> heard answer: (\d+\.\d) s/.exec(r.summary);
    ok(m && Math.abs(parseFloat(m[1]) - (r.x[2] - r.x[0]) / 1000) < 0.06, 'and the one number starts at his last word and ends at the first sound: ' + r.summary + ' against ' + ((r.x[2] - r.x[0]) / 1000).toFixed(2));
    ok(m && parseFloat(m[1]) > (r.t[6] - r.t[0]) / 1000 + 0.2, 'so it reads longer than the old browser end to playing event number: ' + r.summary + ' against ' + ((r.t[6] - r.t[0]) / 1000).toFixed(2));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('BLAME · a slow stage is named as the slow stage');
  {
    const p = await open(browser, { replyDelay: 900 });
    ok(await oneTurn(p, 100), 'the turn with a reply held 900 ms ran and filed');
    const r = await rowOf(p);
    ok(stage(r, 'reply') >= 850, 'the reply stage carries the stand-in server\'s hold: ' + stage(r, 'reply') + ' ms');
    ok(r.slowest === 'reply', 'and it is named the slowest: ' + r.slowest + ' ' + JSON.stringify(r.stages));
    ok(stage(r, 'voice request') < stage(r, 'reply') - 150, 'while the voice stage stays well under it: ' + stage(r, 'voice request') + ' ms');
    ok(stage(r, 'pause') > 500, 'and the wait on his breath is a stage of its own, not the voice\'s: ' + stage(r, 'pause') + ' ms');
    await p.cx.close();
  }
  {
    const p = await open(browser, { replyDelay: 40, synthDelay: 900 });
    ok(await oneTurn(p, 100), 'the turn with a voice held 900 ms ran and filed');
    const r = await rowOf(p);
    ok(stage(r, 'voice request') >= 850, 'the voice request stage carries the stand-in voice\'s hold: ' + stage(r, 'voice request') + ' ms');
    ok(r.slowest === 'voice request', 'and it is named the slowest: ' + r.slowest + ' ' + JSON.stringify(r.stages));
    ok(stage(r, 'reply') < stage(r, 'voice request') - 150, 'while the reply stage stays well under it: ' + stage(r, 'reply') + ' ms');
    await p.cx.close();
  }

  g('SOUND · the first sound is not the playing event');
  {
    const p = await open(browser, {});
    const r = await p.evaluate(() => ({ whole: talktSoundAt(1000, 0.6, 0, 1100), trimmed: talktSoundAt(1000, 0.6, 0.6, 1100), early: talktSoundAt(1000, 0, 0, 900),
      none: talktSoundAt(1000, null, 0, 1100), s: talkTimingStages({ t: [200, 300, 400, 900, 950, 960, 1000, 1500, 1600], x: [100, 940, 1400] }) }));
    ok(r.whole === 1700, 'a clip played from its start owes its whole leading silence: ' + r.whole);
    ok(r.trimmed === 1100, 'a clip already moved to its first sound owes none: ' + r.trimmed);
    ok(r.early === 1000 && r.none === null, 'never before playing, and none when the lead was never read: ' + JSON.stringify(r));
    ok(JSON.stringify(r.s) === JSON.stringify([['sentence end', 100], ['reply', 600], ['checks', 40], ['voice request', 60], ['play gap', 400]]), 'the stages are read off the stamps: ' + JSON.stringify(r.s));
    await p.cx.close();
  }

  g('TRIM · a short clip gets the silence trim');
  {
    const p = await open(browser, {});
    const r = await p.evaluate(async () => {
      const run = async (sizes, answers) => {
        const calls = [];
        const ms = Object.assign(new EventTarget(), { readyState: 'open', endOfStream() {}, addSourceBuffer() {
          const sb = new EventTarget(); sb.updating = false; sb.abort = () => {}; sb.appendBuffer = () => setTimeout(() => sb.dispatchEvent(new Event('updateend')), 0); return sb; } });
        const stream = new ReadableStream({ start(c) { sizes.forEach(z => c.enqueue(new Uint8Array(z))); c.close(); } });
        const media = srcVoiceStreamMedia({ stream, format: 'mp3', close() {} }, { makeSource: () => ms, makeUrl: () => 'blob:x' });
        media.lead = buf => { calls.push(buf.byteLength); return Promise.resolve(answers[calls.length - 1] === true); };
        media.start(() => {}); await new Promise(z => setTimeout(z, 250)); return calls; };
      return { short: await run([6000], [true]), few: await run([1500, 1500, 1500], [true]), tiny: await run([2500], [true]), long: await run([10000, 10000, 10000, 10000], [true]),
        silent: await run([5000, 5000, 5000, 5000, 5000, 5000], [false, false, false]), found: await run([5000, 5000, 5000, 5000, 5000, 5000], [true]) }; });
    ok(r.short.length === 1 && r.short[0] === 6000, 'a 6,000 byte clip, under the old 24,000, is handed to the trim: ' + JSON.stringify(r.short));
    ok(r.few.length === 1 && r.few[0] === 4500, 'a clip arriving in small pieces is handed over once 4,000 bytes are in: ' + JSON.stringify(r.few));
    ok(r.tiny.length === 1 && r.tiny[0] === 2500, 'a clip that ends before 4,000 bytes is handed over whole when it ends: ' + JSON.stringify(r.tiny));
    ok(r.long.length === 1, 'a clip whose first sound is found is handed over once: ' + JSON.stringify(r.long));
    ok(r.silent.length === 3 && r.silent[0] < r.silent[1] && r.silent[1] < r.silent[2], 'a head that is silent is handed over again, longer, up to three times: ' + JSON.stringify(r.silent));
    ok(r.found.length === 1, 'and not again once the first sound is found: ' + JSON.stringify(r.found));
    await p.cx.close();
  }

  g('NOD · a reply waits 200 ms for the acknowledgement at most, and does not cut it');
  {
    const p = await open(browser, { voiceSec: 0.5, lead: 0 });
    ok(await p.evaluate(() => SRC_NOD_WAIT_MS === 200), 'the wait is a named constant, 200 ms');
    const r = await p.evaluate(async () => {
      const long = 'data:audio/wav;base64,' + (() => { const rate = 8000, len = rate * 6, b = new Uint8Array(44 + len).fill(128), dv = new DataView(b.buffer);
        [['RIFF', 0], ['WAVE', 8], ['fmt ', 12], ['data', 36]].forEach(([t, o]) => { for (let i = 0; i < 4; i++) b[o + i] = t.charCodeAt(i); });
        dv.setUint32(4, 36 + len, true); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, rate, true); dv.setUint32(28, rate, true);
        dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); dv.setUint32(40, len, true); let s = ''; b.forEach(c => s += String.fromCharCode(c)); return btoa(s); })();
      const nod = new Audio(long); await nod.play(); SRC_NOD.el = nod;
      const plays = []; const op = HTMLMediaElement.prototype.play;
      let nodAtStart = null;
      HTMLMediaElement.prototype.play = function () { if (this !== nod) { plays.push(performance.now()); if (nodAtStart === null) nodAtStart = !nod.paused && !nod.ended; } return op.apply(this, arguments); };
      const t0 = performance.now(); stSrcSpeak('I hear you. Say more about that.', {});
      await new Promise(z => setTimeout(z, 1600));
      HTMLMediaElement.prototype.play = op;
      return { start: plays.length ? plays[0] - t0 : null, nodPlaying: nodAtStart }; });
    ok(r.start !== null && r.start < 750, 'the reply started within the 200 ms wait and the time the voice takes to arrive, not 1,200: ' + (r.start === null ? 'never' : Math.round(r.start) + ' ms'));
    ok(r.nodPlaying === true, 'and the acknowledgement was still playing, not cut, when the reply began');
    const two = await p.evaluate(async () => {
      srcVoiceStop(); await new Promise(z => setTimeout(z, 300));
      const wav = sec => { const rate = 8000, len = Math.round(rate * sec), b = new Uint8Array(44 + len).fill(128), dv = new DataView(b.buffer);
        [['RIFF', 0], ['WAVE', 8], ['fmt ', 12], ['data', 36]].forEach(([t, o]) => { for (let i = 0; i < 4; i++) b[o + i] = t.charCodeAt(i); });
        dv.setUint32(4, 36 + len, true); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, rate, true); dv.setUint32(28, rate, true);
        dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); dv.setUint32(40, len, true); let s = ''; b.forEach(c => s += String.fromCharCode(c)); return 'data:audio/wav;base64,' + btoa(s); };
      const nod = new Audio(wav(1)); await nod.play(); SRC_NOD.el = nod;
      const op = HTMLMediaElement.prototype.play; let over = null;
      HTMLMediaElement.prototype.play = function () { if (this !== nod && over === null) over = !nod.paused && !nod.ended; return op.apply(this, arguments); };
      stSrcSpeak('I hear you. Say more about that.', {});
      await new Promise(z => setTimeout(z, 2200));
      HTMLMediaElement.prototype.play = op;
      return { over }; });
    ok(two.over === false, 'a short acknowledgement has ended before the reply begins, never two voices: ' + JSON.stringify(two));
    await p.cx.close();
  }

  g('WARM · the mic opening keeps the voice connection warm');
  {
    const p = await open(browser, {});
    const r = await p.evaluate(async () => {
      const calls = []; const oc = authCall;
      authCall = function (m, path) { if (/voice\/capabilities/.test(path)) calls.push(performance.now()); return oc.apply(this, arguments); };
      authVoiceStreamSupported = () => true;
      VOICE_STREAM_CAP = { base: AUTH_API, at: Date.now() - 120000, ready: true, rev: VOICE_STREAM_REV };
      const a = typeof authVoiceWarm === 'function' ? await authVoiceWarm() : null; const first = calls.length;
      await authVoiceWarm(); const second = calls.length;
      VOICE_STREAM_CAP.warmAt = Date.now() - 30000; await authVoiceWarm(); const third = calls.length;
      authCall = oc; return { a, first, second, third, ms: VOICE_WARM_MS }; });
    ok(r.first === 1, 'a yes older than the window is asked once more: ' + JSON.stringify(r));
    ok(r.second === 1, 'and not again inside the window: ' + JSON.stringify(r));
    ok(r.third === 2, 'but again after it: ' + JSON.stringify(r));
    ok(await p.evaluate(() => /authVoiceWarm/.test(String(stMic))), 'and stMic uses it');
    await p.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
