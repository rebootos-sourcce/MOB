#!/usr/bin/env node
/* ============================================================
   CQ'S EARS. 24 December, the owner's yes ("Yep."): what he says to CQ is
   turned into words by ElevenLabs, through our own server (ui/ears.js).
   node tests/ears.js

   WORDS     the server's words are the turn, not the browser's mishearing
   WAIT      what a turn waits for them, printed at three server speeds
   FALLBACK  off, slow, broken, empty, an echo: the browser's words, nothing
             said, and after two slow turns no wait at all
   ALONE     a browser with no recogniser is heard, and a turn ends on quiet
   LEAVES    nothing before Talk, nothing with the switch off, never a line the
             safety door reads, and only our own server is ever asked

   WHAT THIS PROVES AND WHAT IT DOES NOT. The voice is a made up sound, the
   server is a stand-in answering inside the page, and the recorder is the real
   Chromium one. No clip has been heard by ElevenLabs from here: how well it
   hears him, how long it really takes and what it costs are not shown.

   RED FIRST: on trunk at 1e1a4042b every check that needs a clip to go fails,
   and so do the switch and the disclosure; the server with no route passes,
   and the run stops where a browser with no recogniser first has to be heard.

   Run it on a machine that is not starved: it holds waits to 120 ms plus the
   longest hold up it measures in the page.
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require('playwright');
const { guardBrowser, WAV } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const HTML = fs.readFileSync(path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')));
let FILE = '';
const server = http.createServer((q, r) => { const page = /^\/source\.html/.test(q.url); r.writeHead(page ? 200 : 404, { 'content-type': 'text/html; charset=utf-8' }); r.end(page ? HTML : ''); });
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');

const PAGE = o => {
  const w = window; w.__made = []; w.__gum = 0; w.__recs = 0; w.__heard = []; w.__asked = []; w.__tracks = [];
  /* the server, answered here. __srv is changed by a case as it goes. */
  w.__srv = Object.assign({ ears: true, ms: 40, status: 200, text: '' }, o.srv);
  const f0 = w.fetch; w.fetch = function (u, q) {
    const url = String(u && u.url || u); if (!/^https?:/.test(url) || url.indexOf(location.origin) === 0) return f0.apply(this, arguments);
    w.__asked.push(url);
    const js = (b, s) => new Response(JSON.stringify(b), { status: s || 200, headers: { 'content-type': 'application/json' } }), S = w.__srv;
    if (/voice\/capabilities/.test(url)) return Promise.resolve(js(Object.assign({ revision: 'voice-stream-mp3-1', state: 'configured-off' }, S.ears ? { ears: 'ready' } : {})));
    if (/voice\/hear$/.test(url)) {
      const row = { at: performance.now(), host: new URL(url).host, keys: [], json: typeof q.body === 'string' }; w.__heard.push(row);
      if (q.body instanceof FormData) { for (const k of q.body.keys()) row.keys.push(k); row.ms = +q.body.get('ms'); const a = q.body.get('audio'); row.size = a.size; row.type = a.type;
        a.arrayBuffer().then(b => { row.head = [...new Uint8Array(b, 0, 4)].map(x => x.toString(16)).join(''); return new OfflineAudioContext(1, 48000, 48000).decodeAudioData(b); }).then(d => { row.secs = d.duration; }, e => { row.undecoded = String(e); }); }
      return new Promise((yes, no) => { const t = setTimeout(() => { row.done = performance.now(); yes(S.status === 200 ? js({ text: S.text, words: String(S.text).split(' ').map(x => ({ w: x, c: 0.9 })) }) : js({ error: 'x' }, S.status)); }, S.ms);
        q.signal && q.signal.addEventListener('abort', () => { clearTimeout(t); row.aborted = true; no(new DOMException('aborted', 'AbortError')); }); }); }
    if (/talk\/capabilities$|v1\/talk$/.test(url) && S.talk) return Promise.resolve(js({ version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stub', brief: true, wantsRevision: 'talk-wants-1' }));
    if (/v2\/talk\/reply$/.test(url) && S.talk) { const b = JSON.parse(q.body), k = (w.__talk = w.__talk || []).push({ at: performance.now(), text: b.text }), text = ['What happened after that?', 'Who else was in the room?', 'What did you do next?', 'Where were you standing?'][(k - 1) % 4];
      return new Promise((yes, no) => { const t = setTimeout(() => yes(js({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text, line: text, claims: [], wants: 'none' })), S.talk);
        q.signal && q.signal.addEventListener('abort', () => { clearTimeout(t); no(new DOMException('aborted', 'AbortError')); }); }); }
    if (/voice\/synthesize/.test(url)) return Promise.resolve(new Response(Uint8Array.from(atob(o.wav), x => x.charCodeAt(0)), { status: 200, headers: { 'content-type': 'audio/wav' } }));
    return Promise.resolve(js({}, 404)); };
  class SR { constructor() { w.__made.push(this); this.on = false; this.results = []; }
    start(t) { if (t !== undefined && !(t instanceof MediaStreamTrack)) throw new TypeError('not a MediaStreamTrack'); if (this.on) throw new DOMException('on', 'InvalidStateError');
      this.on = true; this.results = []; setTimeout(() => { if (this.on && this.onaudiostart) this.onaudiostart(); }, 5); }
    _end() { if (!this.on) return; this.on = false; setTimeout(() => this.onend && this.onend(), 5); }
    stop() { this._end(); } abort() { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); } }
  SR.prototype.onaudiostart = null;
  w.SpeechRecognition = w.webkitSpeechRecognition = o.none ? undefined : SR;
  w.__hear = (t, fin) => { const r = w.__made[w.__made.length - 1]; if (!r || !r.on) return false; const l = r.results[r.results.length - 1], x = { 0: { transcript: t }, isFinal: !!fin, length: 1 };
    if (!l || l.isFinal) r.results.push(x); else r.results[r.results.length - 1] = x; r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; };
  Object.defineProperty(navigator, 'userAgentData', { configurable: true, value: o.none ? undefined : { mobile: false, platform: 'macOS' } });
  navigator.permissions.query = () => Promise.resolve({ state: 'granted', onchange: null });
  const MR = w.MediaRecorder; w.MediaRecorder = class extends MR { constructor(a, b) { super(a, b); w.__recs++; } };
  /* the room: a faint hiss, and his voice when a case says so */
  navigator.mediaDevices.getUserMedia = async () => {
    w.__gum++; if (o.refuse) throw new DOMException('no', 'NotAllowedError');
    const C = new AudioContext(), d = C.createMediaStreamDestination(), v = C.createGain(), b = C.createBuffer(1, C.sampleRate, C.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1);
    const s = C.createBufferSource(); s.buffer = b; s.loop = true; const hiss = C.createGain(); hiss.gain.value = 0.001; v.gain.value = 0;
    s.connect(v).connect(d); s.connect(hiss).connect(d); s.start(); await C.resume();
    w.__voice = on => { v.gain.value = on ? 0.3 : 0; }; w.__knock = () => { v.gain.setValueAtTime(0.3, C.currentTime + 0.05); v.gain.setValueAtTime(0, C.currentTime + 0.11); };
    const t = d.stream.getAudioTracks()[0]; t.getSettings = () => ({ echoCancellation: true }); w.__tracks.push(t); return d.stream; };
};
async function open(browser, o) {
  o = Object.assign({ wav: WAV.toString('base64') }, o);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, reducedMotion: 'reduce' });
  await cx.addInitScript(PAGE, o); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; });
  const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(700);
  await p.evaluate(() => { window.__says = []; const f = status; status = function (t) { if (t) __says.push(String(t)); return f.apply(this, arguments); }; });
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); });
  p.before = await p.evaluate(() => ({ gum: __gum, recs: __recs, asked: __asked.filter(u => /voice\/(hear|cap)/.test(u)).length }));
  if (o.off) await p.evaluate(() => { if (typeof earsSet === 'function') earsSet(false); });
  await p.evaluate(() => stMic());
  await rest(p); return p; }
/* CQ quiet, the microphone open, and nothing held */
const rest = async p => {
  await p.waitForTimeout(400);
  await p.waitForFunction(() => { if (SRC_VOICE.el) srcVoiceCut(); return !ST_HUSH && !SRC_VOICE.tail && ST_LISTEN && (!window.SpeechRecognition || __made.length && __made[__made.length - 1].on); }, null, { timeout: 9000 }).catch(() => {});
  await p.waitForTimeout(500); };
/* he says it: sound for as long as the words take, the browser's guess as he goes */
const say = async (p, words) => {
  /* in the page's own clock, a word at a time, so a busy machine cannot leave a
     gap in the sentence that ends his turn for him */
  await p.evaluate(async words => { const w = words.split(' '), wait = ms => new Promise(z => setTimeout(z, ms));
    if (window.__voice) __voice(true); await wait(300);
    for (let i = 1; i < w.length; i++) { __hear(w.slice(0, i).join(' ')); await wait(Math.max(60, 900 / w.length)); }
    if (window.__voice) __voice(false); __hear(words); window.__last = performance.now(); window.__gap = 0; clearInterval(window.__gt); let was = __last; window.__gt = setInterval(() => { const t = performance.now(); window.__gap = Math.max(__gap, t - was); was = t; }, 4); window.__words = words; }, words); };
/* what the turn itself waited for better words: from the moment the browser
   ended it to the moment it was filed, off the app's own turn clock */
const waited = p => p.evaluate(() => { const a = SRC_TIMING.active || SRC_TIMING.samples[SRC_TIMING.samples.length - 1] || {}; return Math.round(a.transcriptFinal - a.finalEvent); });
const TURNS = [['my boss shouted at me and I got up', 'My boss shouted at me and I gave up.'], ['the kitchen was quiet all through apathy', 'The kitchen was quiet, all through, happily.'], ['nobody rang on Sunday so I went for a wok', 'Nobody rang on Sunday, so I went for a walk.'], ['my father walked out before the cake and we eight it', 'My father walked out before the cake and we ate it.']];
const me = p => p.evaluate(() => SRC_CHAT.filter(x => x.w === 'me').map(x => x.t));
const landed = (p, k) => p.waitForFunction(k => typeof ST_EARS !== 'undefined' && ST_EARS.pend ? false : SRC_CHAT.filter(x => x.w === 'me').length >= k, k, { timeout: 12000, polling: 10 }).then(() => p.evaluate(() => { const ms = Math.round(performance.now() - __last);
  /* and then the browser settles the same words, as Chrome does */
  if (!window.__late && window.SpeechRecognition) __hear(__words, true); return ms; }), () => null);
const heard = p => p.evaluate(() => __heard);

(async () => {
  await new Promise(z => server.listen(0, '127.0.0.1', z)); FILE = 'http://localhost:' + server.address().port + '/source.html?dev=1';
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);
  const why = p => p.evaluate(() => typeof ST_EARS === 'undefined' ? '' : JSON.stringify([ST_EARS.why, ST_EARS.cap, !!ST_EARS.cur, !!ST_OVER.track]));
  const RIGHT = 'What are you trying to get at?', WRONG = 'what are you trying to get up';

  g('WORDS · the ears\' words are the turn');
  let base = null;
  {
    const p = await open(browser, { srv: { text: RIGHT } });
    ok(p.before.gum === 0 && p.before.recs === 0 && p.before.asked === 0, 'LEAVES: before Talk no microphone, no recorder and no question to the server: ' + JSON.stringify(p.before));
    await say(p, WRONG); const ms = await landed(p, 1); await p.waitForTimeout(200);
    const t = await me(p), h = await heard(p);
    ok(t.length === 1 && t[0] === RIGHT, 'WORDS: he is filed as he said it, once: ' + JSON.stringify(t) + ' ' + ms + ' ms after his last word ' + await why(p));
    const x = h[0] || {};
    ok(h.length === 1 && x.head === '1a45dfa3' && x.secs > 0.9 && x.secs < 6, 'WORDS: one clip went, and it is sound that plays: ' + JSON.stringify(x));
    ok(x.keys && x.keys.join() === 'ms,device,audio' && !x.json, 'LEAVES: a clip carries its length, the random browser code and the sound, nothing else: ' + x.keys);
    ok(await p.evaluate(() => __asked.every(u => new URL(u).host === new URL(AUTH_API).host)), 'LEAVES: our own server is the only one asked');
    /* words the browser settled on after the turn ended are in the clip already */
    await rest(p); await p.evaluate(() => { window.__late = true; __srv.text = 'My father called me in again.'; });
    await say(p, 'my father called me in'); await landed(p, 2); await p.evaluate(() => __hear('my father called me in again', true)); await p.waitForTimeout(300);
    ok((await me(p))[1] === 'My father called me in again.', 'WORDS: a late word is not said twice: ' + JSON.stringify((await me(p)).slice(1)));
    /* and while the clip is out */
    await rest(p); await p.evaluate(() => { __srv.text = 'It was him again.'; __srv.ms = 900; });
    await say(p, 'it was him'); await p.waitForFunction(() => typeof ST_EARS !== 'undefined' && ST_EARS.pend, null, { timeout: 3000, polling: 10 }).catch(() => {});
    await p.evaluate(() => __hear('it was him again today', true)); await landed(p, 3); await p.waitForTimeout(200);
    ok((await me(p))[2] === 'It was him again. today', 'WORDS: words after the clip are kept: ' + JSON.stringify((await me(p)).slice(2)));
    ok(!p.errs.length, 'no page error: ' + JSON.stringify(p.errs));
    await rest(p); await p.evaluate(() => stMic()); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !ST_LISTEN && __tracks.every(t => t.readyState === 'ended') && (typeof ST_EARS === 'undefined' || !ST_EARS.cur && !ST_EARS.t)), 'LEAVES: Talk off closes the microphone and the recorder');
    await p.cx.close();
  }

  g('WAIT · how much longer a turn takes to land');
  {
    const p = await open(browser, { srv: { ears: false } }), a = [];
    for (let i = 1; i <= 3; i++) { await say(p, TURNS[i][0]); await landed(p, i); a.push(await waited(p)); await rest(p); }
    base = a.slice().sort((x, y) => x - y)[1]; console.log('  as today, no ears on the server: ' + JSON.stringify(a) + ' ms from the turn ending to it being filed');
    ok(await p.evaluate(() => __recs === 0 && __heard.length === 0), 'FALLBACK: a server without the route: no recorder, nothing sent'); 
    ok((await me(p)).join() === TURNS.slice(1).map(x => x[0]).join(), 'FALLBACK: and the browser\'s words are the turns, as before'); await p.cx.close();
  }
  /* a busy machine holds every timer up, the page's and the stand-in server's
     alike, so the two halves are held apart: the clip leaves before the turn
     ends, and the turn is filed the moment the words are back */
  for (const ms of [200, 600, 1000]) {
    const p = await open(browser, { srv: { text: RIGHT, ms } }), a = [], head = [], lag = [], held = [];
    for (let i = 1; i <= 3; i++) { await p.evaluate(t => { __srv.text = t; }, TURNS[i][1]); await say(p, TURNS[i][0]); await landed(p, i); a.push(await waited(p));
      const x = await p.evaluate(() => { const s = SRC_TIMING.active || SRC_TIMING.samples[SRC_TIMING.samples.length - 1], h = __heard.filter(r => r.done).pop() || {}; return [Math.round(s.finalEvent - h.at), Math.round(s.transcriptFinal - Math.max(h.done, s.finalEvent)), Math.round(__gap)]; }); head.push(x[0]); lag.push(x[1]); held.push(x[2]); await rest(p); }
    const mid = a.slice().sort((x, y) => x - y)[1], t = await me(p);
    console.log('  a server that takes ' + ms + ' ms: the turn waited ' + JSON.stringify(a) + ' ms, middle ' + mid);
    ok(t.join() === TURNS.slice(1).map(x => x[1]).join() && Math.min(...head) > 150 && lag.every((x, i) => x < 120 + held[i]), 'WAIT: ' + ms + ' ms away: the clip left ' + head + ' ms before the turn ended, and it was filed ' + lag + ' ms after the words were back, the machine holding the page up ' + held + (t.length === 3 ? '' : ' ' + JSON.stringify(t)));
    await p.cx.close();
  }

  g('EARLY · the question leaves at once, switched off until the owner says the calls are worth it');
  {
    const [HEAR, TRUE] = TURNS[0];
    const run = async (on, srv, said) => {
      const p = await open(browser, { srv: Object.assign({ talk: 900 }, srv) }), was = await p.evaluate(() => typeof EARS === 'undefined' ? null : EARS.early);
      await p.evaluate(on => { EARS.early = on; SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
        window.__talk = []; window.__lines = []; setInterval(() => { const l = SRC_VOICE.el && SRC_VOICE.said; if (l && __lines[__lines.length - 1] !== l) __lines.push(l); }, 15); }, on);
      await say(p, said || HEAR); await landed(p, 1);
      await p.waitForFunction(() => __talk.length && __lines.length && !SRC_MODEL.pending, null, { timeout: 9000 }).catch(() => {}); await p.waitForTimeout(1500);
      const x = await p.evaluate(() => ({ left: __talk[0] ? Math.round(__talk[0].at - __last) : null, asked: __talk.map(t => t.text), lines: __lines, me: SRC_CHAT.filter(r => r.w === 'me').map(r => r.t), again: ST_EARS.again }));
      x.was = was; x.errs = p.errs; await p.cx.close(); return x; };
    const off = await run(false, { text: TRUE, ms: 900 }), on = await run(true, { text: TRUE, ms: 900 });
    ok(off.was === false, 'EARLY: it ships switched off'); 
    ok(off.asked.length === 1 && off.asked[0] === TRUE && off.lines.length === 1, 'off, a turn is one ask, with the better words: ' + JSON.stringify(off));
    ok(on.left < off.left - 300, 'EARLY: a server that takes 900 ms: the question left ' + on.left + ' ms after his last word, and ' + off.left + ' switched off');
    ok(on.asked.length === 2 && on.asked[1] === TRUE && on.again === 1 && on.me.join() === TRUE, 'EARLY: other words came back: the turn is put right and asked once more: ' + JSON.stringify(on));
    ok(on.lines.length === 1 && on.lines[0] === 'Who else was in the room?', 'EARLY: only the answer to the better words is heard, once: ' + JSON.stringify(on.lines));
    const quick = await run(true, { text: TRUE, ms: 900, talk: 60 });
    ok(quick.me.join() === TRUE && quick.lines.length === 1 && quick.asked[quick.asked.length - 1] === TRUE && quick.lines[0] === 'Who else was in the room?', 'EARLY: an answer that beat the better words is dropped unheard: ' + JSON.stringify(quick));
    const same = await run(true, { text: 'My boss shouted at me and I got up.', ms: 600 });
    ok(same.asked.length === 1 && same.again === 0 && same.lines.length === 1, 'EARLY: the same words back cost nothing more: ' + JSON.stringify(same));
    const gone = await run(true, { text: TRUE, ms: 6000 });
    ok(gone.asked.length === 1 && gone.lines.length === 1 && gone.me.join() === HEAR, 'EARLY: a server that never comes: one ask, and it is heard: ' + JSON.stringify(gone));
    ok([off, on, quick, same, gone].every(x => !x.errs.length), 'no page error');
  }

  g('FALLBACK · the browser\'s words, and nothing said about it');
  {
    const p = await open(browser, { srv: { text: RIGHT, ms: 6000 } }), a = [];
    for (let i = 1; i <= 4; i++) { await say(p, TURNS[i - 1][0]); await landed(p, i); a.push(await waited(p)); await rest(p); }
    console.log('  a server that never comes: ' + JSON.stringify(a) + ' ms');
    ok((await me(p)).join() === TURNS.map(x => x[0]).join() && a[0] >= 1100 && a[0] - base <= 1600, 'slow: his words land all the same, ' + (a[0] - base) + ' ms late at worst');
    ok(a[2] - base < 120 && a[3] - base < 120 && (await heard(p)).filter(h => h.at).length <= 2, 'and after two of them no turn waits and no clip goes: ' + (a[2] - base) + ', ' + (a[3] - base));
    ok(!(await p.evaluate(() => __says.join(' '))).match(/hear |server|speech|eleven/i), 'nothing on the screen about it'); await p.cx.close();
  }
  {
    /* the first sound: a nod after a long turn is not held for the server */
    const p = await open(browser, { srv: { text: RIGHT, ms: 6000 } });
    const long = 'I was in the room with him for an hour and he kept on about the numbers and the plan and I sat there and said nothing at all the whole time and then went home';
    await p.evaluate(() => { const f = srcNodSay; srcNodSay = function (v, t) { window.__nod = [performance.now() - t.finalEvent, v.split(' ').length]; return f.apply(this, arguments); }; });
    await say(p, long); await landed(p, 1); const w = await waited(p);
    const at = await p.evaluate(() => window.__nod); ok(at && at[0] < 60 && at[1] > 25 && w > 1100, 'CQ\'s acknowledgement goes the moment the turn ends, as today, while the words are still out: ' + JSON.stringify(at) + ', filed at ' + w); await p.cx.close();
  }
  for (const [what, srv] of [['broken', { status: 502 }], ['empty', { text: '' }], ['half a sentence', { text: 'Get at?' }]]) {
    const p = await open(browser, { srv: Object.assign({ text: RIGHT }, srv) }); await say(p, WRONG); await landed(p, 1); const ms = await waited(p);
    ok((await me(p)).join() === WRONG, what + ': the browser\'s words are the turn: ' + JSON.stringify(await me(p)) + ' ' + ms + ' ms'); await p.cx.close();
  }
  {
    const p = await open(browser, { srv: { text: RIGHT, status: 404 } }); await say(p, WRONG); await landed(p, 1); await rest(p); await say(p, TURNS[1][0]); await landed(p, 2);
    ok((await me(p)).length === 2 && (await heard(p)).length === 1, 'a server that says no is not asked again: ' + (await heard(p)).length); await p.cx.close();
  }
  {
    const p = await open(browser, { srv: { text: '' } }), LINE = 'You held it in your jaw the whole way home and never once said a word.';
    await p.evaluate(l => { SRC_VOICE.said = l; SRC_VOICE.endAt = performance.now() + 20000; __srv.text = l; }, LINE); await say(p, WRONG); await landed(p, 1);
    ok((await me(p)).join() === WRONG, 'CQ\'s own line in the clip is not his turn: ' + JSON.stringify(await me(p))); await p.cx.close();
  }

  g('LEAVES · what is never sent');
  {
    const p = await open(browser, { srv: { text: RIGHT }, off: true }); await say(p, WRONG); await landed(p, 1);
    ok((await me(p)).join() === WRONG && (await heard(p)).length === 0 && await p.evaluate(() => __recs === 0 && typeof earsSet === 'function'), 'the switch off: only the browser hears him'); await p.cx.close();
  }
  {
    const p = await open(browser, { srv: { text: 'I want to go home', ms: 6000 } }), S = 'I want to kill myself';
    ok(await p.evaluate(s => srcSafe(s), S), 'the line this uses is one the safety door reads');
    await say(p, S); await landed(p, 1); const ms = await waited(p); ok((await me(p)).join() === S && ms - base < 150 && (await heard(p)).length === 0, 'it waits for nobody and no clip of it goes: ' + ms + ' ms'); await p.cx.close();
  }
  {
    const p = await open(browser, { srv: { text: RIGHT } });
    await p.evaluate(() => { setTab(TAB.ACCT !== undefined ? TAB.ACCT : TAB.STORY); });
    const d = await p.evaluate(() => { const h = document.createElement('div'); h.innerHTML = accPrivacy(); const s = h.querySelector('#acears'); return { text: h.textContent.replace(/\s+/g, ' '), sw: s && s.getAttribute('aria-checked') }; });
    ok(/While you talk with SeaQ, the sound of your voice goes through our server to ElevenLabs, which turns it into text\. We do not keep it\./.test(d.text), 'Settings, Privacy says who hears him and that we do not keep it');
    ok(d.sw === 'true', 'and the switch is there, on: ' + d.sw); await p.cx.close();
  }

  g('ALONE · a browser with no recogniser');
  {
    const p = await open(browser, { none: true, srv: { text: RIGHT, ms: 200 } });
    ok(p.before.gum === 0, 'the microphone is not asked for before Talk'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => ST_LISTEN && __gum === 1), 'Talk opens it, once');
    const talk = ms => p.evaluate(async ms => { __voice(true); await new Promise(z => setTimeout(z, ms)); __voice(false); window.__last = performance.now(); }, ms);
    await p.waitForTimeout(5200); ok((await heard(p)).length === 0, 'a quiet room sends nothing in five seconds');
    await talk(1500); let ms = await landed(p, 1);
    ok((await me(p)).join() === RIGHT && ms > 800 && ms < 2500, 'his turn ends on quiet and is heard: ' + JSON.stringify(await me(p)) + ' ' + ms + ' ms after his last sound'); await rest(p);
    const k = await p.evaluate(() => __heard.length); await p.evaluate(() => __knock()); await p.waitForTimeout(1500); ok(await p.evaluate(k => __heard.length === k, k), 'a knock is not a turn');
    await rest(p); await p.evaluate(t => { __srv.text = t; }, TURNS[1][1]); await talk(1200); await landed(p, 2); ok((await me(p)).length === 2 && await p.evaluate(() => __gum === 1), 'the next turn too, on the same open microphone');
    /* two failures in a row are said, with the box */
    await rest(p); await p.evaluate(() => { __srv.status = 502; }); await talk(1200); await p.waitForTimeout(1800);
    ok(await p.evaluate(() => ST_LISTEN && !STV.novoice), 'one clip that fails ends nothing'); await talk(1200); await p.waitForTimeout(1800);
    /* "No text on CQ's screen" (25 December, 516dfa6d0): no line and no box, Talk wears the mark and its meaning is on hover */
    const s = await p.evaluate(() => { const b = document.getElementById('strtalk'); return { cant: STV.novoice, mark: !!b && b.classList.contains('mute'), tip: (b && b.getAttribute('title')) || '', open: __tracks.some(t => t.readyState === 'live') }; });
    ok(s.cant && s.mark && /keyboard/.test(s.tip) && !s.open, 'the second marks Talk, says what to do on hover, and closes the microphone: ' + JSON.stringify(s));
    ok(!p.errs.length, 'no page error: ' + JSON.stringify(p.errs)); await p.cx.close();
  }
  {
    const p = await open(browser, { none: true, srv: { ears: false } });
    const s = await p.evaluate(() => { const b = document.getElementById('strtalk'); return { cant: STV.novoice, mark: !!b && b.classList.contains('mute'), tip: (b && b.getAttribute('title')) || '', gum: __gum }; });
    ok(s.cant && s.mark && /keyboard/.test(s.tip) && s.gum === 0, 'with no ears on the server Talk is marked and nothing is asked of the microphone: ' + JSON.stringify(s)); await p.cx.close();
    const q = await open(browser, { none: true, refuse: true, srv: { text: RIGHT } });
    ok(await q.evaluate(() => !ST_LISTEN && /permission/.test(__says.join(' '))), 'a refused microphone says so, in the same words: ' + await q.evaluate(() => __says.join(' | '))); await q.cx.close();
  }
  await browser.close(); server.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed ====='); fails.forEach(f => console.log('  FAILED ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
