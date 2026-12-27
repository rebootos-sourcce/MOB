#!/usr/bin/env node
/* ============================================================
   NOTHING SAID OVER SEAQ IS LOST. 26 December, the owner on the live app:
   "It didn't acknowledge me, and it didn't hear anything."
   node tests/talkkept.js

   WELCOME  the first press on a new device says one short line that ends in the
            question, and words too quiet to cut a line are filed when it ends
   DEAF     a recogniser that says it started and brings nothing: his words
            still land, waiting or said over a line, and it is not waited for again
   ONCE     a recogniser that works: one turn, and no clip of ours is filed
   ECHO     her own voice back in the clip is never a turn and cuts nothing
   TOLD     a flat or refused microphone, and sound with no words, are said
            aloud and in one short line
   REFUSED  the server answers 429 or 503: he is told aloud and by the mark
   REFINE   Refine CQ hears a number by the same ears
   SAFARI   no second listener: eight seconds with no word hands listening to us

   WHAT THIS PROVES AND WHAT IT DOES NOT. The recogniser, the microphone and the
   voice server are stand ins inside headless Chromium. Firefox, Safari and
   Edge are imitated by what they have and lack; none of them was run.
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const HTML = fs.readFileSync(path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')));
let FILE = '';
const server = http.createServer((q, r) => { const page = /^\/source\.html/.test(q.url); r.writeHead(page ? 200 : 404, { 'content-type': 'text/html; charset=utf-8' }); r.end(page ? HTML : ''); });
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');

const PAGE = o => {
  const w = window; w.__made = []; w.__said = []; w.__heard = 0; w.__text = o.text === undefined ? 'My boss shouted at me in the kitchen.' : o.text;
  /* silence, as long as the line takes to say: about 65 ms a letter */
  const wav = sec => { const n = Math.round(8000 * sec), b = new ArrayBuffer(44 + n * 2), d = new DataView(b), s = (at, t) => [...t].forEach((c, i) => d.setUint8(at + i, c.charCodeAt(0)));
    s(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 16000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); s(36, 'data'); d.setUint32(40, n * 2, true); return b; };
  const f0 = w.fetch; w.fetch = function (u, q) {
    const url = String(u && u.url || u); if (!/\.workers\.dev\//.test(url)) return f0.apply(this, arguments);
    const js = (b, s) => new Response(JSON.stringify(b), { status: s || 200, headers: { 'content-type': 'application/json' } });
    if (o.hearNo && /voice\/hear$/.test(url)) { w.__heard++; return Promise.resolve(js({ error: 'no' }, o.hearNo)); }
    if (/voice\/capabilities/.test(url)) return Promise.resolve(js({ revision: 'voice-stream-mp3-1', state: 'configured-off', ears: 'ready' }));
    if (/voice\/hear$/.test(url)) { w.__heard++; if (q.body && q.body.get) w.__ms = +q.body.get('ms'); if (w.__ms) w.__from = performance.now() - w.__ms; return new Promise(z => setTimeout(() => z(js({ text: w.__text, words: [] })), 200)); }
    if (/voice\/synthesize/.test(url)) { const t = JSON.parse(q.body).text; w.__said.push(t); return Promise.resolve(new Response(wav(Math.min(14, t.length * 0.065)), { status: 200, headers: { 'content-type': 'audio/wav' } })); }
    return Promise.resolve(js({}, 404)); };
  class SR { constructor() { w.__made.push(this); this.on = false; this.results = []; }
    start(t) { if (t !== undefined && !(t instanceof MediaStreamTrack)) throw new TypeError('not a MediaStreamTrack'); if (this.on) throw new DOMException('on', 'InvalidStateError');
      this.on = true; this.results = []; setTimeout(() => { if (this.on && this.onaudiostart) this.onaudiostart(); }, 5); }
    _end() { if (!this.on) return; this.on = false; setTimeout(() => this.onend && this.onend(), 5); }
    stop() { this._end(); } abort() { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); } }
  SR.prototype.onaudiostart = null;
  if (!o.none) w.SpeechRecognition = w.webkitSpeechRecognition = SR;
  else { delete w.SpeechRecognition; delete w.webkitSpeechRecognition; Object.defineProperty(w, 'webkitSpeechRecognition', { value: undefined }); Object.defineProperty(w, 'SpeechRecognition', { value: undefined }); }
  w.__hear = t => { const r = w.__made[w.__made.length - 1]; if (!r || !r.on) return false; const x = { 0: { transcript: t }, isFinal: true, length: 1 }; r.results.push(x);
    r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; };
  Object.defineProperty(navigator, 'userAgentData', { configurable: true, value: o.chrome ? { mobile: false, platform: 'macOS' } : undefined });
  if (!o.prompt) navigator.permissions.query = () => Promise.resolve({ state: 'granted', onchange: null });
  if (o.apple) Object.defineProperty(navigator, 'vendor', { configurable: true, value: 'Apple Computer, Inc.' });
  /* a room with a faint hiss, or none at all when flat, and his voice on __voice */
  navigator.mediaDevices.getUserMedia = async () => {
    if (o.refuse) throw new DOMException('no', 'NotAllowedError');
    const C = new AudioContext(), d = C.createMediaStreamDestination(), v = C.createGain(), b = C.createBuffer(1, C.sampleRate, C.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
    const s = C.createBufferSource(); s.buffer = b; s.loop = true; const hiss = C.createGain(); hiss.gain.value = o.flat ? 0 : o.hush ? 0.00002 : 0.001; v.gain.value = 0;
    s.connect(v).connect(d); s.connect(hiss).connect(d); s.start(); await C.resume();
    /* every stream open hears him: Chrome desktop holds two */
    (w.__voices = w.__voices || []).push(v); w.__voice = on => w.__voices.forEach(g => { g.gain.value = on ? 0.3 : 0; });
    d.stream.getAudioTracks()[0].getSettings = () => ({ echoCancellation: true }); return d.stream; };
};
async function open(browser, o) {
  o = o || {};
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, reducedMotion: 'reduce' });
  await cx.addInitScript(PAGE, o); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; });
  const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE + (o.pops ? '&pops=1' : ''), { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); CURP.who = CURP.who || {}; CURP.who.first = 'Lance'; stMic(); });
  return p; }
const me = p => p.evaluate(() => SRC_CHAT.filter(x => x.w === 'me').map(x => x.t));
const quiet = p => p.waitForFunction(() => !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 20000 }).catch(() => {}).then(() => p.waitForTimeout(1800));
const talk = async (p, ms) => { await p.waitForFunction(() => window.__voice, null, { timeout: 9000 }).catch(() => {}); await p.evaluate(() => window.__voice && __voice(true)); await p.waitForTimeout(ms || 1500); await p.evaluate(() => window.__voice && __voice(false)); };
const told = p => p.evaluate(() => (document.getElementById('stcant') || {}).textContent || '');

(async () => {
  await new Promise(z => server.listen(0, '127.0.0.1', z)); FILE = 'http://localhost:' + server.address().port + '/source.html?dev=1';
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  const WORDS = 'My boss shouted at me in the kitchen.';
  g('WELCOME · the first press on a new device');
  {
    const p = await open(browser, { pops: true });
    await p.waitForFunction(() => __said.length, null, { timeout: 8000 }).catch(() => {});
    const line = await p.evaluate(() => __said[0] || '');
    ok(line.length > 0 && line.length <= 50 && /\?$/.test(line), 'one short line that ends in the question: ' + JSON.stringify(line));
    await p.cx.close();
  }
  g('QUIET · words with a voice too quiet to cut the line');
  {
    const LINE = 'Take your time with this one, and tell me where in the day it starts for you, and who was there.';
    const p = await open(browser, { chrome: true, text: 'my father walked out before the cake' }); await quiet(p);
    await p.evaluate(l => stSrcSpeak(l, { rest: true }), LINE);
    await p.waitForFunction(() => ST_HUSH && ST_OVER.on, null, { timeout: 9000 }).catch(() => {}); await p.waitForTimeout(1500);
    const heard = await p.evaluate(() => __hear('my father walked out before the cake'));
    await quiet(p);
    ok(heard && (await me(p)).join() === 'my father walked out before the cake', 'they are his turn when the line is over: ' + heard + ' ' + JSON.stringify(await me(p))); await p.cx.close();
  }

  g('DEAF · a recogniser that brings nothing');
  for (const over of [false, true]) {
    const p = await open(browser);
    await p.waitForFunction(() => window.__voice, null, { timeout: 9000 }).catch(() => {});
    if (over) { await p.waitForFunction(() => SRC_VOICE.el && SRC_VOICE.el._playedAt, null, { timeout: 9000 }).catch(() => {}); await p.evaluate(() => stSrcSpeak('Take your time with this one, and tell me where in the day it starts for you, and who was there.', { rest: true })); await p.waitForTimeout(900); }
    else await quiet(p);
    const was = await p.evaluate(() => !!SRC_VOICE.el);
    await talk(p); await p.waitForFunction(() => SRC_CHAT.some(x => x.w === 'me'), null, { timeout: 7000 }).catch(() => {});
    const t = await me(p);
    ok(was === over && t.length === 1 && t[0] === WORDS, (over ? 'said over a line' : 'said in the quiet') + ': his words are the turn, once: ' + was + ' ' + JSON.stringify(t));
    ok(await p.evaluate(() => ST_LISTEN), 'and it is still listening');
    if (!over) { await quiet(p); await p.evaluate(() => { __text = 'And then I froze by the door.'; __n = __made.length; }); await talk(p); await p.waitForFunction(() => SRC_CHAT.filter(x => x.w === 'me').length > 1, null, { timeout: 7000 }).catch(() => {});
      ok((await me(p)).length === 2 && await p.evaluate(() => __made.length === __n), 'after one miss the recogniser is not waited for, or opened, again: ' + JSON.stringify(await me(p))); }
    else ok(await p.evaluate(() => !/Take your time/.test(SRC_VOICE.el ? SRC_VOICE.said : '')), 'and talking over stopped the line');
    ok(!p.errs.length, 'no page error ' + JSON.stringify(p.errs)); await p.cx.close();
  }
  {
    const p = await open(browser, { prompt: true });
    await p.waitForFunction(() => window.__voice, null, { timeout: 12000 }).catch(() => {}); await quiet(p); await talk(p);
    await p.waitForFunction(() => SRC_CHAT.some(x => x.w === 'me'), null, { timeout: 7000 }).catch(() => {});
    ok((await me(p))[0] === WORDS, 'a browser that goes on reading "prompt" is heard too: ' + JSON.stringify(await me(p))); await p.cx.close();
  }
  g('ONCE · a recogniser that works');
  {
    const p = await open(browser, { text: 'Words from our own ears.' }); await quiet(p);
    await p.evaluate(() => __voice(true)); await p.waitForTimeout(700); await p.evaluate(() => __hear('my boss shouted at me')); await p.waitForTimeout(700); await p.evaluate(() => __voice(false)); await p.waitForTimeout(3500);
    const t = await me(p); ok(t.length === 1 && await p.evaluate(() => !ST_EARS.deaf), 'one turn, and the browser keeps the listening: ' + JSON.stringify(t)); await p.cx.close();
  }
  g('ECHO · her own voice is never a turn');
  {
    const LINE = 'Take your time with this one, and tell me where in the day it starts for you, and who was there.';
    const p = await open(browser, { text: 'where in the day it starts for you' });
    await p.waitForFunction(() => window.__voice && SRC_VOICE.el, null, { timeout: 9000 }).catch(() => {});
    await p.evaluate(l => stSrcSpeak(l, { rest: true }), LINE); await p.waitForTimeout(900); await talk(p); await p.waitForTimeout(2500);
    ok((await me(p)).length === 0 && await p.evaluate(() => __heard > 0 && !!SRC_VOICE.el), 'the clip went, nothing was filed and the line plays on: ' + JSON.stringify(await me(p))); await p.cx.close();
  }
  {
    const p = await open(browser); await quiet(p);
    await p.evaluate(() => { EARS.under = EARS.rest = 60000; let was = false; const t = setInterval(() => { const on = !!(SRC_VOICE.el || ST_HUSH); if (was && !on) { window.__end = performance.now(); clearInterval(t); } was = on; }, 10); stSrcSpeak('Take your time with this one, and tell me where in the day it starts for you, and who was there.', { rest: true }); });
    await p.waitForFunction(() => ST_HUSH, null, { timeout: 9000 }).catch(() => {});
    await p.waitForFunction(() => !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(500); await talk(p, 800);
    await p.waitForFunction(() => SRC_CHAT.some(x => x.w === 'me'), null, { timeout: 7000 }).catch(() => {});
    const early = await p.evaluate(() => Math.round(window.__end - window.__from));
    ok(early < 120, 'the clip of what he says after a line starts when the line has ended, so her last words are not in it: ' + early + ' ms before its end'); await p.cx.close();
  }
  g('TOLD · when he cannot be heard');
  for (const [name, o, want] of [['a flat microphone', { flat: true }, /can.t hear your microphone/], ['a refused microphone', { refuse: true }, /turn your microphone on/], ['sound with no words', { text: '' }, /sound but no words/]]) {
    const p = await open(browser, o); await quiet(p);
    if (o.text === '') for (let i = 0; i < 2; i++) { await talk(p); await p.waitForTimeout(2500); }
    await p.waitForFunction(() => document.getElementById('stcant'), null, { timeout: 22000 }).catch(() => {});
    const line = await told(p), shown = () => p.evaluate(() => { const e = document.querySelector('#stcant span'); return !!e && +getComputedStyle(e).opacity > 0; });
    ok(want.test(line) && !(await shown()), name + ': a crossed microphone, and no sentence standing on the screen: ' + JSON.stringify(line));
    await p.hover('#stcant').catch(() => {}); ok(await shown() && await p.evaluate(l => (document.getElementById('stcant') || { getAttribute: () => '' }).getAttribute('aria-label') === l, line), name + ': the sentence is on the mark, on hover and by name');
    await p.mouse.move(1, 1); await p.click('#stcant').catch(() => {}); ok(await shown(), name + ': and on a tap');
    await p.waitForTimeout(600); ok(await p.evaluate(l => !!l && __said.indexOf(l) >= 0, line), name + ': and it is said aloud'); await p.cx.close();
  }
  {
    const p = await open(browser, { hush: true }); await quiet(p); await p.waitForTimeout(15000);
    ok(await p.evaluate(() => !!window.__voice && !document.getElementById('stcant')), 'a very quiet room is not called a broken microphone'); await p.cx.close();
  }
  g('REFUSED · the server will not turn his words into text');
  for (const [name, o] of [['429', { hearNo: 429 }], ['503', { hearNo: 503 }], ['503 in Safari', { hearNo: 503, apple: true }]]) {
    const p = await open(browser, o); await quiet(p); if (o.apple) await p.waitForTimeout(12000);
    await talk(p); await p.waitForFunction(() => document.getElementById('stcant'), null, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(2500);
    const line = await told(p);
    ok(/can.t make out your words/.test(line) && await p.evaluate(l => __said.indexOf(l) >= 0, line), name + ': he is told aloud, and the mark stays: ' + JSON.stringify(line)); await p.cx.close();
  }
  g('REFINE · the same ears on Refine CQ');
  const refine = async o => {
    const p = await open(browser, o); await quiet(p);
    await p.evaluate(() => { stMic(); srcVoiceStop(); loadP(0); setTab(TAB.INTAKE); AV.sub = 'becoming'; AV.face = 'story'; renderAvatar(); });
    await p.waitForTimeout(400); await p.evaluate(() => document.querySelector('#avrail [data-avtile="questions"]').click()); await p.waitForTimeout(800);
    await p.click('#avcq [data-rq="mic"]'); return p; };
  const answers = p => p.evaluate(() => Object.values((CURP.intake || {}).answers || {}).filter(x => x != null).map(Math.round));
  for (const [name, o] of [['a recogniser that brings nothing', { text: 'seven' }], ['no recogniser', { text: 'seven', none: true }]]) {
    const p = await refine(o); await quiet(p); const was = (await answers(p)).length; await talk(p, 700);
    await p.waitForFunction(n => Object.values((CURP.intake || {}).answers || {}).filter(x => x != null).length > n, was, { timeout: 7000 }).catch(() => {});
    const now = await answers(p); ok(now.length === was + 1 && now.indexOf(7) >= 0, name + ': a number said aloud is written: ' + was + ' to ' + now.length);
    ok(!p.errs.length, name + ': no page error ' + JSON.stringify(p.errs)); await p.cx.close();
  }
  {
    const p = await refine({ hearNo: 503 }); await quiet(p); await talk(p, 700);
    await p.waitForFunction(() => /make out your words/.test((document.querySelector('#avcq .rq-say') || {}).textContent || ''), null, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(800);
    ok(await p.evaluate(() => /make out your words/.test(document.querySelector('#avcq .rq-say').textContent) && __said.some(x => /make out your words/.test(x))), 'the server refuses: said aloud and on the line under the question'); await p.cx.close();
  }
  g('SAFARI · one listener at a time');
  {
    const p = await open(browser, { apple: true }); await quiet(p);
    ok(await p.evaluate(() => !window.__voice), 'no second microphone is opened beside its recogniser');
    await p.waitForFunction(() => ST_EARS.deaf && window.__voice, null, { timeout: 16000 }).catch(() => {}); await quiet(p); await talk(p);
    await p.waitForFunction(() => SRC_CHAT.some(x => x.w === 'me'), null, { timeout: 7000 }).catch(() => {});
    ok((await me(p))[0] === WORDS, 'with no word in eight seconds ours listens, and his words are the turn: ' + JSON.stringify(await me(p))); await p.cx.close();
  }
  await browser.close(); server.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { fails.forEach(f => console.log('  FAILED: ' + f)); process.exit(1); }
})();
