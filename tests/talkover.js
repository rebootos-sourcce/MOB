#!/usr/bin/env node
/* ============================================================
   TALKING OVER CQ. 24 December, the hub design D6, matrix row T1.
   node tests/talkover.js

   CUT       "Stop, you're repeating me" over a line quiets CQ inside 300 ms
             and the words are the turn
   SELF      CQ's own voice coming back through the microphone never cuts a
             line and is never filed: on the page over long lines, and ten
             minutes of it through the detector
   SAME      where the browser cannot do it, the recogniser is stopped for the
             line as before and the microphone is never opened twice
   HOLDS     the safety line, another sound on the page, a knock, Talk off

   WHAT THIS PROVES AND WHAT IT DOES NOT. The recogniser and the microphone
   are stand-ins: the microphone is a stream made here out of CQ's own clip
   and a made up voice. The last group asks real Chromium for its real
   microphone path. Nobody has heard this on a laptop's speakers, and no
   gate in a sandbox can say how much echo a real room leaves.

   RED FIRST: on trunk at 72756a5c2 every CUT and HOLDS check that needs the
   microphone open fails, and every SAME check passes.
   ============================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
/* SERVED FROM LOCALHOST AND NOT OPENED FROM DISK. Opened as a file, Chromium
   158 crashed this page 7 times in 10 as a line ended, every dump stopping at
   one address in its handling of a loaded response, and it did so with the
   microphone never opened too. The same build from localhost: none in 10. The
   hosted copy is a served page, so this is also the truer test. */
const http = require('http');
const HTML = fs.readFileSync(path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')));
let FILE = '';
const server = http.createServer((q, r) => { const page = /^\/source\.html/.test(q.url); r.writeHead(page ? 200 : 404, { 'content-type': 'text/html; charset=utf-8' }); r.end(page ? HTML : ''); });
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');

/* a voice: syllables about four a second, of uneven loudness, with breaths */
const RATE = 16000;
function speech(sec, seed, peak) {
  let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const out = new Float32Array(sec * RATE); let i = RATE * 0.05 | 0;
  while (i < out.length) {
    const len = RATE * (0.12 + rnd() * 0.2) | 0, amp = peak * (0.35 + rnd() * 0.65), f = 110 + rnd() * 90;
    for (let k = 0; k < len && i + k < out.length; k++) out[i + k] = amp * Math.sin(Math.PI * k / len) * (Math.sin(6.2832 * f * k / RATE) * 0.7 + (rnd() * 2 - 1) * 0.3);
    i += len + (RATE * (rnd() < 0.12 ? 0.3 + rnd() * 0.4 : 0.02 + rnd() * 0.06) | 0); }
  return out; }
function wav(f) {
  const b = Buffer.alloc(44 + f.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + f.length * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(f.length * 2, 40);
  for (let i = 0; i < f.length; i++) b.writeInt16LE(Math.max(-1, Math.min(1, f[i])) * 32767 | 0, 44 + i * 2);
  return b; }

const FAKE = o => {
  const made = []; window.__gum = 0; window.__starts = 0; window.__aborts = 0; window.__tracks = [];
  class SR { constructor() { made.push(this); this.on = false; this.results = []; }
    start(t) {
      if (o.takes !== false && t !== undefined && !(t instanceof MediaStreamTrack)) throw new TypeError('not a MediaStreamTrack');
      if (this.on) throw new DOMException('already started', 'InvalidStateError');
      this.on = true; this.results = []; this.track = t || null; window.__starts++;
      setTimeout(() => { if (this.on && this.onaudiostart) this.onaudiostart(); }, 5); }
    _end() { if (!this.on) return; this.on = false; setTimeout(() => this.onend && this.onend(), 5); }
    stop() { this._end(); }
    abort() { window.__aborts++; if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); } }
  SR.prototype.onaudiostart = null;
  window.SpeechRecognition = window.webkitSpeechRecognition = SR;
  const cur = () => made[made.length - 1];
  window.__mic = { live: () => !!(cur() && cur().on), cleaned: () => !!(cur() && cur().track),
    hear(t, fin) { const r = cur(); if (!r || !r.on) return false; const l = r.results[r.results.length - 1], x = { 0: { transcript: t }, isFinal: !!fin, length: 1 };
      if (!l || l.isFinal) r.results.push(x); else r.results[r.results.length - 1] = x;
      r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; } };
  Object.defineProperty(navigator, 'userAgentData', { configurable: true, value: { mobile: !!o.mobile, platform: 'macOS' } });
  navigator.permissions.query = () => Promise.resolve({ state: o.perm || 'granted', onchange: null });
  if (o.nogum) { Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: undefined }); return; }
  /* the room: CQ's clip at echo loudness, and the person at theirs */
  navigator.mediaDevices.getUserMedia = async c => {
    window.__gum++; window.__want = c.audio; if (o.refuse) throw new DOMException('no', 'NotAllowedError');
    const C = window.__room = new AudioContext(), d = C.createMediaStreamDestination(); await C.resume();
    window.__put = async (b64, gain, loop) => { const u = Uint8Array.from(atob(b64), x => x.charCodeAt(0)); const s = C.createBufferSource(); s.buffer = await C.decodeAudioData(u.buffer); s.loop = !!loop;
      const v = C.createGain(); v.gain.value = gain; s.connect(v).connect(d); return { go: () => { s.start(); return performance.now(); }, stop: () => { try { s.stop(); } catch (e) {} } }; };
    const t = d.stream.getAudioTracks()[0]; t.getSettings = () => ({ echoCancellation: o.noaec ? false : true }); window.__tracks.push(t); return d.stream; };
};
const LONG = 'I hear you, and there is a lot in what you said today. Take one part of it, the part that stays with you when the day is over, and tell me where it starts.';
const SAID = "Stop, you're repeating me";
const CQ = wav(speech(14, 71, 0.8)), HIM = wav(speech(3, 977, 0.8)).toString('base64');
const CQ64 = CQ.toString('base64');
/* 0.35 s of noise, longer than a knock and shorter than a sentence */
const COUGH = (() => { const f = new Float32Array(RATE); let r = 7; for (let i = 0; i < RATE * 0.35; i++) { r = (r * 16807) % 2147483647; f[i] = 0.8 * (r / 1073741823 - 1); } return wav(f).toString('base64'); })();
const KNOCK = (() => { const f = new Float32Array(RATE); for (let i = 0; i < RATE * 0.1; i++) f[i] = 0.7 * Math.sin(i * 0.4); return wav(f).toString('base64'); })();

async function open(browser, o) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, reducedMotion: 'reduce' }); /* the clouds' drawing is another gate's clock */
  /* the voice server, answered inside the page */
  await cx.addInitScript(b64 => { const f0 = window.fetch; window.fetch = function (u, o) {
    const url = String(u && u.url || u); if (!/\.workers\.dev\//.test(url)) return f0.apply(this, arguments);
    return new Promise(z => setTimeout(z, 20)).then(() => /voice\/synthesize/.test(url)
      ? new Response(Uint8Array.from(atob(b64), x => x.charCodeAt(0)), { status: 200, headers: { 'content-type': 'audio/wav' } })
      : new Response('{}', { status: 404, headers: { 'content-type': 'application/json' } })); }; }, CQ64);
  await cx.addInitScript(FAKE, o || {}); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; });
  const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render();
    /* what a line may say is another gate's question (tests/srcline.js); this one needs a long line */
    window.srcLineOk = () => true; });
  p.gumBefore = await p.evaluate(() => window.__gum);
  await p.evaluate(() => stMic());
  /* the greeting is let go by, so each case starts on one line of its own */
  await p.waitForFunction(() => SRC_VOICE.el && SRC_VOICE.el._playedAt, null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(400);
  return p; }
const settle = p => p.evaluate(() => srcVoiceCut()).then(() => p.waitForFunction(() => __mic.live() && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 8000 })).then(() => p.waitForTimeout(200)).catch(() => {});
const speak = async (p, o) => {
  await p.evaluate(([l, o]) => { window.__end = null; window.__starts0 = window.__starts; window.__aborts0 = window.__aborts; stSrcSpeak(l, Object.assign({ rest: true, onEnd: (x, w) => { window.__end = w || String(x); } }, o)); }, [LONG, o || {}]);
  await p.waitForFunction(() => SRC_VOICE.el && SRC_VOICE.el._playedAt, null, { timeout: 8000 }).catch(() => {}); };
/* he starts now; when CQ goes quiet is watched on the element itself */
const over = (p, gain, clip) => p.evaluate(async ([b, gain]) => {
  if (!window.__put) return null; const v = await __put(b, gain), a = SRC_VOICE.el; if (!a) return null;
  const t0 = v.go() + 50; /* the clip's own first 50 ms are silent */
  window.__gap = 0; let was = performance.now();
  return await new Promise(z => { const i = setInterval(() => { const t = performance.now(); window.__gap = Math.max(window.__gap, t - was); was = t; const hush = a.paused || a.playbackRate === 0; if (hush || t - t0 > 2500) { clearInterval(i); z(hush ? Math.round(t - t0) : null); } }, 4); }); }, [clip || HIM, gain]);
const me = p => p.evaluate(() => SRC_CHAT.filter(x => x.w === 'me').map(x => x.t));

(async () => {
  await new Promise(z => server.listen(0, '127.0.0.1', z)); FILE = 'http://localhost:' + server.address().port + '/source.html?dev=1';
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('CUT · his voice over a line');
  {
    const p = await open(browser);
    ok(p.gumBefore === 0, 'the microphone is not opened before he presses Talk');
    const st = await p.evaluate(() => ({ gum: __gum, want: window.__want || {} }));
    ok(st.gum === 1 && st.want.echoCancellation === true && st.want.noiseSuppression === true, 'after it, it is opened once, with echo removal and noise suppression: ' + JSON.stringify(st));
    await settle(p); await speak(p); 
    if (await p.evaluate(() => !!window.__put)) await p.evaluate(async b => { (await __put(b, 0.02, true)).go(); }, CQ64);
    await p.waitForTimeout(1600);
    ok(await p.evaluate(() => __mic.live() && __mic.cleaned()), 'the recogniser is on while CQ speaks, and on the cleaned sound');
    ok(await p.evaluate(() => !!SRC_VOICE.el && !SRC_VOICE.el.paused), 'and CQ is still speaking');
    const other = await p.evaluate(async b => { const a = window.__other = new Audio('data:audio/wav;base64,' + b); a.loop = true; a.volume = 0.1; await a.play(); return !a.paused; }, CQ64);
    /* the recogniser is slower than his voice: the first word comes at about
       200 ms, under the line, the whole sentence after it */
    const words = (async () => { await p.waitForTimeout(150); await p.evaluate(() => __mic.hear('stop')); await p.waitForTimeout(700); await p.evaluate(t => __mic.hear(t, true), SAID); })();
    const ms = await over(p, 0.2); await words; const gap0 = await p.evaluate(() => Math.round(window.__gap || 0));
    await p.waitForTimeout(300);
    const t = await me(p);
    ok(t.length === 1 && t[0] === SAID, 'his words, whole, are the one turn: ' + JSON.stringify(t));
    /* THE MIDDLE OF THREE TRIES THE MACHINE DID NOT HOLD UP. Beside each try is
       the longest this page's own 4 ms clock was kept waiting in it. On a
       machine running other work that was 100 ms and more, and the same build
       read 246 and 340; a try held up past 60 ms says how busy the machine
       was. Up to nine are taken, all are printed, and with fewer than three
       clean ones every try counts, so a busy machine is never a pass. */
    const all = [[ms, gap0]], clean = () => all.filter(x => x[1] <= 60);
    while (clean().length < 3 && all.length < 9) { await p.waitForTimeout(3200); await speak(p); await p.waitForTimeout(1200);
      const w = (async () => { await p.waitForTimeout(150); await p.evaluate(() => __mic.hear('no wait', true)); })(); const m = await over(p, 0.2); await w; all.push([m, await p.evaluate(() => Math.round(window.__gap))]); }
    const use = (clean().length < 3 ? all : clean()).map(x => x[0] === null ? 9999 : x[0]).sort((a, b) => a - b), mid = use[use.length >> 1];
    ok(mid <= 300, 'CQ is quiet within 300 ms of his first sound: ' + mid + ', [ms, held up] ' + JSON.stringify(all) + ', clean ' + clean().length + ' ' + await p.evaluate(() => JSON.stringify([ST_OVER.off, ST_OVER.strikes, ST_OVER.d])));
    ok(other && await p.evaluate(() => !window.__other.paused), 'another sound on the page is not touched');
    ok(await p.evaluate(() => ST_LISTEN && __mic.live()), 'and it is still listening');
    await p.evaluate(() => { srcVoiceCut(); if (ST_LISTEN) stMic(); }); await p.waitForTimeout(400);
    ok(await p.evaluate(() => __tracks.length > 0 && __tracks.every(t => t.readyState === 'ended')), 'Talk off closes the microphone');
    ok(!p.errs.length, 'no page error: ' + JSON.stringify(p.errs)); await p.cx.close();
  }
  {
    const p = await open(browser); await settle(p); await speak(p); await p.waitForTimeout(1500);
    /* the recogniser settles his words as final before the quarter second is up */
    const w = (async () => { await p.waitForTimeout(120); await p.evaluate(t => __mic.hear(t, true), SAID); })();
    const ms = await over(p, 0.2); await w; await p.waitForTimeout(300);
    const t = await me(p);
    ok(ms !== null && t.length === 1 && t[0] === SAID, 'words that arrive before the cut are kept, not dropped: ' + ms + ' ' + JSON.stringify(t));
    await p.cx.close();
  }

  g('COUGH · a loud sound quiets CQ, and only words end its line');
  {
    /* 25 December, the sound review. RED on trunk at 5cdd71c5a: the line was cut and never came back, and two of
       them turned talking over CQ off for the visit. */
    const p = await open(browser); await settle(p); await speak(p); await p.waitForTimeout(1500);
    const st = () => p.evaluate(() => ({ el: !!SRC_VOICE.el, paused: !SRC_VOICE.el || SRC_VOICE.el.paused, rate: SRC_VOICE.el ? SRC_VOICE.el.playbackRate : null, at: SRC_VOICE.el ? SRC_VOICE.el.currentTime : null, off: ST_OVER.off, strikes: ST_OVER.strikes, end: window.__end }));
    for (const k of ['first', 'second']) {
      const ms = await over(p, 0.4, COUGH), a = await st(); await p.waitForTimeout(2600); const b = await st();
      ok(ms !== null && ms <= 400, 'the ' + k + ' cough quiets CQ at once: ' + ms + ' ms');
      ok(b.el && !b.paused && b.rate === 1 && b.at > a.at && b.end === null, 'and with no words the same line carries on: ' + JSON.stringify([a, b]));
      await p.waitForTimeout(400); }
    const c = await st(); ok(!c.off && c.strikes === 0, 'two coughs count for nothing: ' + JSON.stringify(c));
    /* and real words, late, still end it */
    const w = (async () => { await p.waitForTimeout(700); await p.evaluate(t => __mic.hear(t, true), SAID); })(), ms = await over(p, 0.2); await w; await p.waitForTimeout(400);
    const t = await me(p); ok(ms !== null && t.length === 1 && t[0] === SAID && await p.evaluate(() => !SRC_VOICE.el), 'his words, 0.7 seconds behind his voice, end the line and are the turn: ' + ms + ' ' + JSON.stringify(t));
    ok(!p.errs.length, 'no page error: ' + JSON.stringify(p.errs)); await p.cx.close();
  }

  g('SELF · CQ never interrupts itself');
  for (const [name, gain] of [['a little of CQ left in the microphone', 0.03], ['no echo removal at all, CQ at full loudness', 0.5]]) {
    const p = await open(browser); await settle(p);
    await speak(p);
    const armed = await p.evaluate(async ([b, gain]) => { if (!window.__put) return false; const v = await __put(b, gain); v.go(); return ST_OVER.on; }, [CQ64, gain]);
    await p.waitForFunction(() => window.__end !== null, null, { timeout: 25000 }).catch(() => {});
    ok(armed && await p.evaluate(() => /* the line now says why it ended: 'played' is its end */ window.__end === 'played' && SRC_VOICE.why.played === 1), name + ': the 14 second line plays to its end: ' + armed + ' ' + await p.evaluate(() => JSON.stringify(SRC_VOICE.why)));
    await p.waitForTimeout(500);
    ok((await me(p)).length === 0 && await p.evaluate(() => __mic.live() && !ST_HUSH), name + ': nothing is filed and it is listening after');
    if (gain < 0.1) ok(await p.evaluate(() => __starts === __starts0 && __aborts === __aborts0), 'and the recogniser never stopped, so nothing said right after the line is lost');
    await p.cx.close();
  }
  {
    const p = await open(browser); await settle(p); await speak(p); await p.waitForTimeout(300);
    const w = LONG.replace(/[.,]/g, '').split(' ');
    for (let i = 2; i < w.length; i += 4) { await p.evaluate(t => __mic.hear(t), w.slice(0, i).join(' ')); await p.waitForTimeout(60); }
    await p.evaluate(t => __mic.hear(t, true), LONG); await p.waitForTimeout(200);
    ok(await p.evaluate(() => !!SRC_VOICE.el && !SRC_VOICE.el.paused && !__mic.live()), 'the recogniser saying CQ\'s own words back cuts nothing, and the microphone goes off for the line as before');
    await p.evaluate(() => srcVoiceCut()); await p.waitForTimeout(600);
    ok((await me(p)).length === 0 && await p.evaluate(() => __mic.live()), 'none of it is a turn, and it listens again after');
    await p.cx.close();
  }
  {
    /* ten minutes, as numbers: lines of a 14 second voice with a breath
       between them, at five amounts of echo, one of them turned up halfway */
    const p = await open(browser, { nogum: true });
    const lv = []; for (let s = 0; s < 43; s++) { const f = speech(14, 1000 + s * 37, 0.8), a = []; for (let i = 0; i + 320 <= f.length; i += 320) { let q = 0; for (let k = 0; k < 320; k++) q += f[i + k] * f[i + k]; a.push(+Math.sqrt(q / 320).toFixed(5)); } lv.push(a); }
    const r = await p.evaluate(lv => {
      if (typeof overStep !== 'function') return null;
      const out = {}, noise = i => 0.002 + 0.001 * Math.abs(Math.sin(i * 12.9898));
      [['0.02', 0.02], ['0.05', 0.05], ['0.2', 0.2], ['1', 1], ['turned up', 0]].forEach(([k, gain]) => {
        const d = overNew(); let cuts = 0, i = 0, secs = 0;
        lv.forEach((a, l) => { const gg = k === 'turned up' ? (l < 21 ? 0.03 : 0.05) : gain;
          for (let j = 0; j < 50; j++, i++) overStep(d, noise(i), 20, false, false);
          a.forEach(x => { i++; secs += 0.02; if (overStep(d, x * gg + noise(i), 20, true, true)) { cuts++; d.run = d.loud = d.quiet = 0; } }); });
        out[k] = { cuts, min: +(secs / 60).toFixed(1) };
        if (gain === 0.02 || gain === 0.05) { let at = null; lv[0].some((x, j) => { if (overStep(d, Math.max(0.05, x * 0.3), 20, true, true)) { at = (j + 1) * 20; return true; } return false; }); out[k].voice = at; } });
      return out; }, lv);
    ok(r && Object.values(r).every(x => x.cuts === 0 && x.min >= 10), 'ten minutes of CQ through the detector, at five echoes, cuts nothing: ' + JSON.stringify(r));
    ok(r && r['0.02'].voice !== null && r['0.02'].voice <= 280, 'and after those ten minutes his voice still does, in ' + (r && r['0.02'].voice) + ' ms');
    await p.cx.close();
  }

  g('HOLDS · what must not be cut, and what is not a voice');
  {
    const p = await open(browser); await settle(p); await speak(p, { force: true }); await p.waitForTimeout(1300);
    ok(await p.evaluate(() => !__mic.live()), 'under a line that is forced, the safety line, the recogniser is off as before');
    const ms = await over(p, 0.2); ok(ms === null, 'and his voice does not cut it: ' + ms);
    await settle(p); await speak(p); await p.waitForTimeout(1500);
    const k = await over(p, 0.5, KNOCK); ok(k === null && await p.evaluate(() => typeof ST_OVER !== 'undefined' && ST_OVER.on), 'a knock of a tenth of a second cuts nothing: ' + k);
    await p.cx.close();
  }
  {
    const p = await open(browser); await settle(p); await speak(p); await p.waitForTimeout(1500);
    await over(p, 0.2); await p.waitForTimeout(6500);
    await speak(p); await p.waitForTimeout(1500); await over(p, 0.2); await p.waitForTimeout(6500);
    /* the line carries on now, so the microphone is his again when it ends */
    await p.waitForFunction(() => !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail && __mic.live(), null, { timeout: 20000 }).catch(() => {});
    ok(await p.evaluate(() => typeof ST_OVER !== 'undefined' && ST_OVER.off && __mic.live() && !__mic.cleaned()), 'twice over, a voice with no words behind it gives it up for the visit, on the plain microphone: ' + await p.evaluate(() => typeof ST_OVER !== 'undefined' && JSON.stringify([ST_OVER.off, ST_OVER.strikes, __mic.live(), __mic.cleaned(), SRC_VOICE.why])));
    await p.cx.close();
  }
  {
    const p = await open(browser); await settle(p); await speak(p); await p.evaluate(() => srcVoiceCut()); await p.waitForTimeout(500);
    const was = await p.evaluate(() => __mic.cleaned());
    await p.evaluate(async b => { if (window.__put) (await __put(b, 0.2, true)).go(); }, HIM); await p.waitForTimeout(7000);
    ok(was && await p.evaluate(() => __mic.live() && !__mic.cleaned()), 'a cleaned sound the recogniser cannot hear is dropped for the plain microphone, so he is still heard');
    await p.cx.close();
  }

  g('SAME · where the browser cannot, exactly as before');
  for (const [name, o, gum] of [['no getUserMedia', { nogum: true }, 0], ['permission not granted yet', { perm: 'prompt' }, 0], ['a phone', { mobile: true }, 0],
    ['a recogniser that takes no track', { takes: false }, 0], ['the microphone refused', { refuse: true }, 1], ['no echo removal on this microphone', { noaec: true }, 1]]) {
    const p = await open(browser, o); await settle(p); await speak(p); await p.waitForTimeout(300);
    const a = await p.evaluate(() => ({ gum: __gum, live: __mic.live(), playing: !!SRC_VOICE.el && !SRC_VOICE.el.paused, aborts: __aborts - __aborts0 }));
    await p.evaluate(() => srcVoiceCut()); await p.waitForTimeout(500);
    const b = await p.evaluate(() => __mic.live() && ST_LISTEN && !__mic.cleaned() && document.getElementById('status').getAttribute('data-kind') !== 'fail');
    ok(a.gum === gum && !a.live && a.playing && a.aborts === 1 && b, name + ': stopped for the line, back after it, nothing said: ' + JSON.stringify(a) + ' ' + b);
    ok(!p.errs.length, name + ': no page error ' + JSON.stringify(p.errs)); await p.cx.close();
  }
  await browser.close();

  g('REAL · the browser\'s own microphone path');
  {
    const b = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
    guardBrowser(b);
    const cx = await b.newContext({ permissions: ['microphone'] }); const p = await cx.newPage();
    await p.goto(FILE, { waitUntil: 'load' }); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => {
      if (typeof stOverOpen !== 'function') return null;
      const S = window.SpeechRecognition || window.webkitSpeechRecognition, rec = new S(); rec.start(); ST_LISTEN = true;
      stOverOpen(rec); for (let i = 0; i < 60 && !ST_OVER.track && !ST_OVER.off; i++) await new Promise(z => setTimeout(z, 50));
      const o = { off: ST_OVER.off, aec: ST_OVER.track && ST_OVER.track.getSettings().echoCancellation, peak: 0 };
      for (let i = 0; i < 80 && ST_OVER.buf; i++) { await new Promise(z => setTimeout(z, 20)); ST_OVER.buf.forEach(v => { o.peak = Math.max(o.peak, Math.abs(v)); }); }
      const t = ST_OVER.track; ST_LISTEN = false; await new Promise(z => setTimeout(z, 200)); o.closed = !!t && t.readyState === 'ended'; try { rec.abort(); } catch (e) {} return o; });
    ok(r && !r.off && r.aec === true && r.peak > 0 && r.closed, 'real Chromium takes the track, removes echo, measures the sound and closes it: ' + JSON.stringify(r));
    await b.close();
  }
  server.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { fails.forEach(f => console.log('  FAILED: ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
