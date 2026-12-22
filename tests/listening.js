#!/usr/bin/env node
/* LISTENING, 22 December, the owner: "it's still acting stupid ... not
   listening". node tests/listening.js. Stubbed model, no live server. */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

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

const wt = (p, ms) => p.waitForTimeout(ms);
/* an interim or final result on one growing index, the way Chrome resends a sentence */
const hear = (p, t, fin) => p.evaluate(([t, fin]) => { const m = window.SpeechRecognition.made, r = m[m.length - 1]; if (!r || !r.on) return false;
  const x = { 0: { transcript: t }, isFinal: !!fin, length: 1 };
  if (r.__open && r.results.length) r.results[r.results.length - 1] = x; else r.results.push(x);
  r.__open = !fin; r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; }, [t, !!fin]);
const reply = delay => ({ status: 200, delay, body: b => ({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', act: b.act,
  requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 50, text: 'What did your boss do?', claims: [] }) });

async function ears(browser) {
  const boot = async o => { const p = await open(browser, o); await press(p); ok(await ready(p), 'the recording is live'); return p; };
  /* a pause splits a sentence: the whole of it is what gets answered */
  let p = await boot({ reply: reply(3500) });
  await hear(p, 'I had a fight with my boss today'); await wt(p, 1000);
  for (const t of [' because he', ' because he shouted at me in front of everyone and I froze']) { await hear(p, 'I had a fight with my boss today' + t); await wt(p, 250); }
  await wt(p, 1500);
  ok(p.bodies.length === 2 && /shouted/.test(p.bodies[1].text) && /fight/.test(p.bodies[1].text), 'a split sentence is asked again whole: ' + JSON.stringify(p.bodies.map(b => b.text)));
  await p.cx.close();
  /* the browser ends recognition with words still open */
  p = await boot({ reply: reply(100) });
  await hear(p, 'my girlfriend said she');
  await wt(p, 100); await p.evaluate(() => { const m = window.SpeechRecognition.made; m[m.length - 1]._end(); }); await wt(p, 2500);
  let me = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t));
  ok(me.join('|') === 'my girlfriend said she', 'unfinished words survive a restart: ' + JSON.stringify(me));
  await wt(p, 500); ok(await ready(p), 'the recording is live again');
  await hear(p, 'and then it went quiet'); await wt(p, 100); await p.evaluate(() => { const m = window.SpeechRecognition.made; m[m.length - 1]._end(); });
  await wt(p, 200); await hear(p, 'for an hour', true); await wt(p, 500);
  me = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t));
  ok(me.some(x => x === 'and then it went quiet for an hour'), 'words carried over a restart join what comes next: ' + JSON.stringify(me));
  /* real answers to a question are not her echo */
  const door = (line, ans, after) => p.evaluate(([l, a, after]) => { SRC_VOICE.said = l; SRC_VOICE.endAt = performance.now() - (after || 0); SRC_SPEECH_AT = after ? performance.now() - 100 : 0; return srcMicDoor(a); }, [line, ans, after]);
  const Q = 'Do you want to keep going, or talk about your boss?';
  ok(await door(Q, 'your boss') && await door(Q, 'keep going') && await door('Is it your boss or your girlfriend that feels heavier?', 'your girlfriend that feels heavier'), 'an answer picked out of an either or question is kept');
  ok(await door(Q, Q) === false, 'the whole question said back is still her echo');
  ok(await door('What happened with your boss?', 'with your boss') === false, 'an echo tail with no sign of when it started is still dropped');
  ok(await door('What happened with your boss?', 'with your boss', 1500) === true, 'words that began well after her line ended are his');
  await p.cx.close();
  /* the silent microphone warning */
  const warned = async (o, f) => { const q = await open(browser, o); await q.evaluate(() => { ST_MIC_SILENT_MS = 2500; }); await press(q); if (f) await f(q); await wt(q, 5000);
    const w = await q.evaluate(() => window.__bars.some(x => /nothing heard yet/.test(x.m))); await q.cx.close(); return w; };
  ok(!await warned({ perm: 'prompt', hold: true }), 'no warning while the permission prompt is open');
  ok(!await warned({ voiceSec: 8 }), 'no warning while her own long line plays');
  ok(await warned({ voiceSec: 0.3 }, q => q.evaluate(() => { window.__cyc = setInterval(() => __mic.err('no-speech'), 1000); })), 'a silent microphone is warned about through the browser restarts');
  ok(!await warned({ voiceSec: 0.3 }, q => q.evaluate(() => { setTimeout(() => { const m = window.SpeechRecognition.made, r = m[m.length - 1]; if (r.onsoundstart) r.onsoundstart(); }, 1500); })), 'a microphone that hears sound is not warned about');
}

(async () => {
  const eng = require(path.join(__dirname, '..', 'engine.js'));
  const vet = (line, text) => eng.srcVetLine(line, { text: text || 'we are moving and I found out today', kind: 'friend' }).ok;
  ok(vet('How did that news hit you?'), '"How did that news hit you?" is not violence');
  ok(vet('An hour is long with that. It sounds like it hit you hard.'), '"it hit you hard" is not violence');
  ok(vet('What hit you hardest?'), '"What hit you hardest?" is not violence');
  ok(!vet('Did he hit you?'), '"Did he hit you?" is still held');
  ok(!vet('How did that news hit you? Did he hit you?'), 'one idiom does not let a second, literal one through');
  ok(!vet('So he hit you.'), '"he hit you" is still held');
  ok(eng.srcFriendCut('You were talking about your boss and the deadlines.', 'whats our topic') === 'You were talking about your boss and the deadlines.', 'the answer to "what is our topic" is not cut');
  ok(eng.srcFriendCut('You felt ashamed.', 'whats our topic') === '', 'an unsaid feeling is still cut');

  const b = eng.srcPersonBrief({ excerpts: [{ t: 'Argued with my boss again, he moved the deadline.', d: '12 December' }] }, { names: [], emails: [], ids: [] });
  ok(b && /\(12 December\) \u201cArgued/.test(b.text) && /not from this conversation/.test(b.text), 'a past entry carries its date and says it is old: ' + (b && b.text));
  ok(b && eng.srcBriefSaid('How is your boss?', b).indexOf('recent') >= 0, 'the no-repeat guard sees a reply that used an old entry');
  ok(b && eng.srcPersonBrief({ first: 'Ana', cq: 50, excerpts: [{ t: 'Argued with my boss.', d: '12 December' }] }, { names: [], emails: [], ids: [] }, ['recent']).text.indexOf('boss') < 0, 'and the next turn leaves it out');

  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const p = await browser.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  const r = await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    loadP(2); const old = ['Argued with my boss again today, he keeps moving the deadline.', 'My girlfriend and I had a fight last night about money.'];
    CURP.story.entries = old.map((t, i) => ({ t: '2026-12-1' + i + 'T10:00:00Z', text: t }));
    srcHistoryEntries = () => CURP.story.entries;
    const who = { names: [], emails: [], ids: [] };
    const brief = s => { SRC_BRIEF_USED = []; const b = srcPersonBriefNow(who, s, []); return b ? b.text : ''; };
    const chat = rows => { SRC_CHAT.length = 0; rows.forEach(x => SRC_CHAT.push(x)); return (typeof srcNoAsk === 'function' ? srcNoAsk : srcPrevAsked)(null); };
    const me = t => ({ w: 'me', t }), src = q => ({ w: 'src', q });
    return {
      plain: brief('I slept really badly and today was rough.'), boss: brief('My boss did it again.'), ask: brief('What did I write last time?'),
      one: chat([me('a'), src('What happened?'), me('b')]),
      two: chat([me('a'), src('What happened?'), me('b'), src('And then?'), me('c')]),
      want: chat([me('a'), src('What happened?'), me('b'), src('And then?'), me('Ask me questions that go deep.')]),
      wantLater: chat([me('Ask me questions that go deep.'), src('What happened?'), me('b'), src('And then?'), me('c')]),
      stop: chat([me('Stop asking me questions.')]) };
  });
  ok(r.plain.indexOf('boss') < 0 && r.plain.indexOf('girlfriend') < 0, 'a turn that touches no old entry carries none');
  ok(/boss/.test(r.boss) && /December/.test(r.boss) && r.boss.indexOf('girlfriend') < 0, 'the touched entry goes, dated, and only that one');
  ok(/boss/.test(r.ask) && /girlfriend/.test(r.ask), 'asking about past entries sends them');
  ok(r.one === false, 'one question does not silence the next turn');
  ok(r.two === true, 'two asking replies in a row do');
  ok(r.want === false && r.wantLater === false, 'a person who asked for questions is never told to get none');
  ok(r.stop === true, 'a person who said stop asking gets none');
  ok(!errs.length, 'no page error: ' + errs.join(' | '));
  await ears(browser);
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
