#!/usr/bin/env node
/* ============================================================
   THE STORY LOOP, 21 December, owner requirement: the product acts as advertised end to end. A person tells a negative story in Talk; the sniffer finds a target and it rides to the model; the model's own reply plays; the story commits as imprints on the record; and an imprint is offered in the release flow. Header below is talkloop's, whose harness this reuses. THE TALK LOOP'S FOUR DEFECTS, 18 December, the technical director's report.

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
const E = require('../engine.js');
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
  /* these are about the opener of somebody already asked their name (tests/cqname.js) */
  await cx.addInitScript(() => localStorage.setItem('source.cqname', '1'));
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
  g('story loop: talk, sniff, imprints, release');
  const REPLY = 'What\'s it like when he does that?';
  const mk = b => ({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', act: b.act,
    requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 50, text: REPLY, claims: [] });
  const p = await open(browser, { reply: { status: 200, body: mk } });
  await press(p); await p.waitForTimeout(300);
  ok(await ready(p), 'Discover is open, the recording is live');
  ok(await say(p, 'My boss is such a perfectionist and my dad used to do the same thing to me'), 'the person tells the story');
  await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(300);
  const r1 = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').pop());
  ok(r1 && r1.q === REPLY, '1 the model reply is the one shown: ' + JSON.stringify(r1 && r1.q));
  ok(p.voiced.some(t => t === REPLY), '1 and the one spoken: ' + JSON.stringify(p.voiced));
  /* 21 December, the owner's order, red first: the sniffer used to read only the speaker's own
     feeling and filed what another person did under others, so this exact sentence yielded 0
     imprints and no target (sniff.js, sniffReceivedMake). Everything below is asserted on the
     FIRST sentence alone, before the person says anything else. */
  const t1 = await p.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src').pop(); return (r && (r.sniff || r.ask)) || ''; });
  ok(t1.length > 0, '1 the sniffer found a target for the first sentence: ' + JSON.stringify(t1));
  ok(p.bodies.length > 0 && typeof p.bodies[0].hint === 'string' && p.bodies[0].hint.length > 0, '1 and it was passed in the model request: ' + JSON.stringify(p.bodies.map(b => b.hint)));
  const st = await p.evaluate(() => { const before = (CURP.story && CURP.story.entries || []).length;
    const rs = stCommit(); const es = CURP.story.entries; const last = es[es.length - 1] || {};
    return { before, rs: rs && rs.ok, after: es.length, imprints: last.imprints, text: last.text || '' }; });
  ok(st.rs && st.after === st.before + 1 && st.imprints > 0, '1 the story is committed with imprints on the record: ' + JSON.stringify(st));
  const rel = await p.evaluate(() => { const q = relQueueOf(8), ids = q.map(n => n.i);
    if (ids.length) relPick(ids); return { n: q.length, ids, run: RUN.queue ? RUN.queue.length : 0 }; });
  ok(rel.n > 0, '1 the release queue offers addresses holding the charge: ' + JSON.stringify(rel.ids));
  ok(rel.run > 0, '1 and relPick takes them as a release run: ' + rel.run + ' addresses queued');
  await p.waitForFunction(() => !ST_HUSH && ST_REC_ON && !SRC_VOICE.el && !SRC_VOICE.tail, null, { timeout: 12000 }).catch(() => {});
  ok(await say(p, 'It makes me feel small and angry, I am so tired of it'), 'the person says how it lands');
  await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(300);
  const tgt = await p.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src').pop(); return (r && (r.sniff || r.ask)) || ''; });
  ok(tgt.length > 0, '2 the sniffer found a target for the turn: ' + JSON.stringify(tgt));
  ok(p.bodies.some(b => typeof b.hint === 'string' && b.hint.length > 0), '2 and it was passed in the model request: ' + JSON.stringify(p.bodies.map(b => b.hint)));
  /* 21 December, red first: the hint is a TOPIC the server lets the model ask about in its own words, never the
     app's sentence (the recording had "What did you do?" read out after "You are not listening to me"). */
  ok(p.bodies.every(b => !b.hint || (!/\?/.test(b.hint) && b.hint.split(/\s+/).length <= 8)), 'hint is a short topic, no question: ' + JSON.stringify(p.bodies.map(b => b.hint)));
  ok(p.bodies.length >= 2 && p.bodies[0].hint !== p.bodies[1].hint, 'and the second turn moves to a different topic: ' + JSON.stringify(p.bodies.map(b => b.hint)));
  const nb = p.bodies.length;
  await p.waitForFunction(() => !ST_HUSH && ST_REC_ON && !SRC_VOICE.el && !SRC_VOICE.tail, null, { timeout: 12000 }).catch(() => {});
  ok(await say(p, 'You are not listening to me'), 'the person says it is not listening');
  await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(300);
  ok(p.bodies.length > nb && !p.bodies.slice(nb).some(b => b.hint), 'no hint on a not-listening turn: ' + JSON.stringify(p.bodies.slice(nb).map(b => b.hint)));
  const nods = await p.evaluate(() => (SRC_NOD.log || []).length);
  ok(nods <= 1, 'the nod does not play every turn, at most once inside the gap: ' + nods);
  ok(await p.evaluate(() => SRC_NOD_GAP_MS >= 20000), 'and its gap is long');
  ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
  await p.cx.close();
  /* 21 December, the owner's rule is that the model answers every normal turn, and a long paragraph was
     seen answered by the device's own line. A real, ordinary 60 word story, the stubbed model: the
     request must leave and the model's line must be the one shown. */
  g('reply shape: react-and-stop after a question, stock openers cut');
  {
    const replies = ['Sounds frustrating. What did he say back?', 'That must be a relief. He sounds proud of you.', 'I hear you. You froze right there.'];
    let n = 0;
    const mk2 = b => ({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', act: b.act,
      requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 50, text: replies[Math.min(n++, replies.length - 1)], claims: [] });
    const q = await open(browser, { reply: { status: 200, body: mk2 } });
    await press(q); await q.waitForTimeout(300);
    ok(await ready(q), 'a: the recording is live');
    ok(await say(q, 'My boss is such a perfectionist and my dad used to do the same thing to me'), 'a: first story turn');
    await q.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await q.waitForTimeout(300);
    const a1 = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').pop().q);
    ok(a1 === 'What did he say back?', 'a: "Sounds frustrating." is cut and the question stays: ' + JSON.stringify(a1));
    ok(q.bodies.length > 0 && q.bodies[0].ask === undefined, 'a: the first request does not carry ask: ' + JSON.stringify(q.bodies.map(b => b.ask)));
    await q.waitForFunction(() => !ST_HUSH && ST_REC_ON && !SRC_VOICE.el && !SRC_VOICE.tail, null, { timeout: 12000 }).catch(() => {});
    ok(await say(q, 'It makes me feel small and angry, I am so tired of it'), 'a: second turn, after a question');
    await q.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await q.waitForTimeout(300);
    ok(q.bodies.length > 1 && q.bodies[1].ask === undefined, 'a: after one reply that asked, the next turn may still ask: ' + JSON.stringify(q.bodies.map(b => b.ask)));
    const a2 = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').pop().q);
    ok(a2 === 'He sounds proud of you.', 'a: "That must be a relief." is cut: ' + JSON.stringify(a2));
    await q.waitForFunction(() => !ST_HUSH && ST_REC_ON && !SRC_VOICE.el && !SRC_VOICE.tail, null, { timeout: 12000 }).catch(() => {});
    ok(await say(q, 'He said it was fine but not good enough and I just froze'), 'a: third turn, after a statement');
    await q.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await q.waitForTimeout(300);
    ok(q.bodies.length > 2 && q.bodies[2].ask === undefined, 'a: after a statement the request carries no ask field: ' + JSON.stringify(q.bodies.map(b => b.ask)));
    const a3 = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').pop().q);
    ok(a3 === 'You froze right there.', 'a: the whole stock first sentence is cut, whatever is left stays: ' + JSON.stringify(a3));
    const cut = await q.evaluate(() => ({
      a: srcStockCut('That sounds rough, but you did well today.'),
      b: srcStockCut('I understand. You kept going anyway, which counts.'),
      c: srcStockCut('Sounds like a lot.'),
      d: srcStockCut('Tell me more.'),
      e: srcStockCut('Sounds heavy. What happened next?'),
      f: srcStockCut('It sounds like your boss upset you. What did he say?'),
      g: srcStockCut('It seems like a lot, and you carried it. Who knew?'),
      h: srcStockCut('I can see how that landed. He went quiet?'),
      i: srcStockCut('That must be hard, Priya.') }));
    ok(cut.a === 'Go on.' && cut.b === 'You kept going anyway, which counts.', 'a: the whole stock sentence is cut, never just its opener: ' + JSON.stringify(cut));
    ok(cut.c === 'Go on.' && cut.i === 'Go on.', 'a: nothing left says Go on, never Tell me more: ' + JSON.stringify(cut));
    ok(cut.d === 'Tell me more.' && cut.e === 'What happened next?', 'a: plain lines pass, the question after a cut stays: ' + JSON.stringify(cut));
    ok(cut.f === 'What did he say?' && cut.g === 'Who knew?' && cut.h === 'He went quiet?', 'a: It sounds like / It seems like / I can see how are cut whole, no claim left behind: ' + JSON.stringify(cut));
    await q.cx.close();
  }
  g('the first turn never says "Still here", and asks no model');
  {
    const q = await open(browser, { reply: { status: 502, body: { code: 'upstream' } } });
    const back = await q.evaluate(() => ({ back: SRC_BACK.slice(), fixed: srcVoiceFixed('Hey. ' + SRC_OPEN), open: srcOpen() }));
    ok(back.back.indexOf('Still here.') < 0, 'Still here is not a line a press can say: ' + JSON.stringify(back.back));
    ok(back.fixed && E.cqHelloIs(back.open), 'the opener is a fixed, kept line: ' + JSON.stringify(back));
    ok(q.bodies.length === 0, 'and it asked no model: ' + q.bodies.length);
    await q.cx.close();
  }
  g('a long paragraph still goes to the model');
  const LONG = 'So yesterday my boss called me into his office again and went through my report line by line, and he said it was fine but not good enough, the same way my dad used to go through my homework when I was a kid, and I just sat there nodding with my chest tight and my hands shaking, and then I went home and could not eat, and I keep thinking I will never be good enough for anyone.';
  const words = LONG.split(/\s+/).length;
  const p2 = await open(browser, { reply: { status: 200, body: mk } });
  await press(p2); await p2.waitForTimeout(300);
  ok(await ready(p2), 'long: the recording is live');
  ok(await say(p2, LONG), 'long: the person tells a ' + words + ' word story, ' + LONG.length + ' characters');
  await p2.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 12000 }).catch(() => {});
  await p2.waitForTimeout(500);
  const why = await p2.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src').pop() || {}; return { q: r.q, mq: r.mq || '', mp: !!r.mp, reasons: (typeof SRC_MODEL !== 'undefined' && SRC_MODEL.reasons) || null }; });
  ok(p2.bodies.length > 0, 'long: the request left for the model: ' + JSON.stringify(why));
  ok(why.mq === REPLY, 'long: and the model\'s line is the one shown: ' + JSON.stringify(why.q));
  await p2.cx.close();
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
