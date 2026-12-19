#!/usr/bin/env node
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
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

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

async function open(browser) {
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
const live = p => p.waitForFunction(() => __mic.live(), null, { timeout: 8000 }).catch(() => {});
const say = async (p, t) => { await live(p); await p.evaluate(t => __mic.say(t), t); await p.waitForTimeout(700); };

const TURNS = ['I hate clowns.', 'My negotiator always wins.', 'I walked the dog and made pancakes.',
  'I felt nervous about the interview.', 'My sister called this morning.'];
/* words only the person said: every word of their turns that is not a short
   common word, and their name */
const COMMON = new Set(['the', 'and', 'about', 'this', 'that', 'with', 'what', 'your', 'you', 'going', 'felt', 'feel', 'always', 'made', 'called', 'morning']);
const MINE = [...new Set(TURNS.join(' ').toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !COMMON.has(w)))].concat(['thorvald']);
const leaks = said => said.filter(t => { const low = String(t).toLowerCase(); return MINE.some(w => new RegExp('\\b' + w + '\\b').test(low)); });

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  require('./net.js').guardBrowser(browser);

  console.log('\n=== 1. a conversation: say-backs on the device, fixed lines on the server ===');
  {
    const p = await open(browser);
    await p.evaluate(() => stMic()); await live(p); await p.waitForTimeout(300);
    for (const t of TURNS) await say(p, t);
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
    const p = await open(browser);
    await p.evaluate(() => stMic()); await live(p); await p.waitForTimeout(300);
    for (const t of TURNS.slice(0, 3)) await say(p, t);
    const r = await p.evaluate(() => ({ server: __server.slice(), fixed: __server.map(t => srcVoiceFixed(t)) }));
    ok(r.server.length > 0 && r.fixed.every(Boolean), 'each line sent is a fixed line: ' + JSON.stringify(r.server.filter((t, i) => !r.fixed[i])));
    await p.cx.close();
  }

  console.log('\n=== 3. no device voice: the say-back is shown, and still not sent ===');
  {
    const p = await open(browser);
    await p.evaluate(() => { window.__noDevice = true; stMic(); }); await live(p); await p.waitForTimeout(300);
    for (const t of TURNS.slice(0, 2)) await say(p, t);
    const r = await p.evaluate(() => ({ server: __server.slice(), why: Object.assign({}, SRC_VOICE.why),
      replies: SRC_CHAT.filter(x => x.w === 'src').map(x => x.q) }));
    ok(leaks(r.server).length === 0, 'with no device voice nothing the person said is sent: ' + JSON.stringify(leaks(r.server)));
    ok((r.why.textOnly || 0) > 0, 'and the line is ended as shown, not spoken: ' + JSON.stringify(r.why));
    ok(r.replies.length >= 2, 'the replies are still in the conversation: ' + r.replies.length);
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
