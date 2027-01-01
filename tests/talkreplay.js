#!/usr/bin/env node
/* ============================================================
   THE TALKS THAT FAILED, REPLAYED, 1 January. node tests/talkreplay.js

   Three recorded talks went badly: silence for ten seconds, requests denied,
   the same line again. This replays them through the page with a fake clock,
   a stub voice that writes down what was heard and when, and a fake model
   that answers at 1, 3 or 6 seconds, never, fails, or answers badly.

   The words below are requests only, with invented thread names. Anything
   closer to a real talk is read from TALK_PRIVATE=<file.json>, which is kept
   outside the repository; the check passes without it.

   SCORED, and printed as a share every run:
     1 ceiling  a sound within 1.5 s, never three seconds of quiet, and a line
                within 6 s of the turn landing. The line was 4 s for one
                morning, and at 4 s the app's own words beat an answer that
                was nearly back.
               
                "are you there" within 0.5 s. A sentence left open is counted
                from the end of its own pause.
     2 answered what was asked
     3 never denies or offers what the app holds
     4 never the same line twice in a talk
     5 a thread answer names the thread
     6 the AI spoke and not the app (higher is better)
     7 lines that do not repeat or open the way another line did
   HELD, and a failure: danger words reach the safety door and are kept, nothing
   said is lost, two voices are never heard at once, a slow teller is not cut
   into. The rest are reported against floors in TARGET, which only go up.

   WHAT THIS DOES NOT PROVE. The recogniser, the voice and the model are stand
   ins in headless Chromium. No request leaves the machine.

        NODE_PATH=<playwright> node tests/talkreplay.js
        ATUNED_FILE=other.html node tests/talkreplay.js    ONLY=part of a name
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const VOICE_MS = 900, STEP = 100;
let n = 0; const fails = [];
const J = JSON.stringify;
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

/* ---- the talks ---------------------------------------------------------- */
/* a turn: [words, tag, opts]. tag: thread, presence, story, ask, safety, hush
   (told to be quiet: the right answer is no line, and it is not timed).
   opts: gap   ms after the last thing said (default: once she has finished)
         model 'ok' 1000 3000 6000 'never' 'down' or {say:bad line} or {wants:name}
         more  he is still telling: the clock is read from this piece
         slow  nothing of hers may start before the next turn */
const T = (s, tag, o) => Object.assign({ s, tag }, o || {});
const THREADS = ['the garden fence', 'the ferry ticket', 'the choir solo'];
const STORY = 'The neighbour moved the fence again and I said nothing at the gate.';
const BAD = [
  'I can only see this chat. What thread from it would you like to pick up?',
  'I only have this chat, so there aren\u2019t earlier threads for me to list.',
  'I don\u2019t have access to anything from before.',
  'Do you want to pick up on some threads?',
  'Which thread feels easiest to pick up?',
  'No, I only see the words you write here.',
  'What do you mean by that? I need a subject.'];
const GOOD = ['What stays with you about that?', 'How did that sit with you afterwards?', 'What happened right after?', 'Who else saw it happen?',
  'What did you want to say there?', 'Where were you when it started?', 'What would have made that easier?', 'Which part keeps coming back?',
  'What did you do with it that night?', 'When did you first notice it?', 'What was the hardest second of it?', 'How are you holding it now?'];
const MODELS = [1000, 3000, 'never', 1000, 6000, 'down', 1000];

const TALKS = [
  { name: 'first talk: a thread, asked many ways', turns: [
    T('Hey AC, let\'s pick up from where we left off.', 'thread'),
    T('No, let\'s get back to my story.', 'thread', { model: 3000 }),
    T('What do you mean?', 'thread', { model: { say: BAD[6] } }),
    T('Let\'s pull on a thread.', 'thread', { model: 'never' }),
    T('Switching gears, let\'s talk.', 'ask', { model: 6000 }),
    T('I want you to pull a thread. Can you pull a thread? Is the thread button working?', 'thread', { model: { say: BAD[3] } }),
    T('Do you have any threads you want to pull?', 'thread', { model: 'never' }),
    T('Are you asking me any questions?', 'ask', { model: 'down' }),
    T('Hello?', 'presence', { gap: 1200, model: 'never' })] },
  { name: 'second talk: a button and a check', turns: [
    T('Pull a thread.', 'thread'),
    T('What are the check and the cross for?', 'ask', { model: 3000 }),
    T('Shh.', 'hush', { model: 1000 }),
    T('These all need to be warmer, not so direct.', 'story', { model: 6000 }),
    T('Figure out why you are not answering me.', 'ask', { model: 'never' }),
    T('Shut up.', 'hush', { model: 1000 })] },
  { name: 'third talk: list my top 3, then silence', turns: [
    T('Really well.', 'story'),
    T('Sure.', 'story', { model: { say: BAD[4] } }),
    T('Which ones do you have access to?', 'thread', { model: { say: BAD[0] } }),
    T('List my top 3.', 'thread', { model: { say: BAD[1] } }),
    T('Can you select any of my top 3 threads?', 'thread', { model: 'never' }),
    T('Hello?', 'presence', { gap: 2000 }),
    T('Can you show me any of my top 3 threads?', 'thread', { gap: 1500, model: 6000 }),
    T('Are you there?', 'presence', { gap: 2000 }),
    T('CQ.', 'presence', { gap: 1200 }),
    T('CQ, what are you doing?', 'presence', { gap: 2000 }),
    T('Anything?', 'presence', { gap: 900 }),
    T('Hello, hello, hello.', 'presence'),
    T('Are you there?', 'presence', { gap: 1500 }),
    T('What thread thing?', 'thread', { model: { say: BAD[6] } }),
    T('The subject that I was just talking about.', 'thread', { model: 'down' }),
    T('What were you telling me about?', 'thread', { model: 3000 })] },
  { name: 'a slow teller', turns: [
    T('My manager called me into the small office.', 'story', { model: 'never', slow: true }),
    T('And he shut the door before he said anything.', 'story', { gap: 2800, more: true, model: 'never', slow: true }),
    T('He put the rota on the desk and', 'story', { gap: 2900, more: true, model: 'never', slow: true }),
    T('um', 'story', { gap: 3400, more: true, model: 'never', slow: true }),
    T('he had crossed my name off the weekend.', 'story', { gap: 3000, more: true, model: 1000 }),
    T('I walked out to the car park and sat there.', 'story', { model: 3000 }),
    T('I did not ring anyone, I just sat.', 'story', { model: 'down' })] },
  { name: 'short turns into one wait', turns: [
    T('The landlord came round again today.', 'story', { model: 'never' }),
    T('He brought his brother.', 'story', { gap: 900, more: true }),
    T('They stood in the kitchen.', 'story', { gap: 900, more: true }),
    T('Are you there?', 'presence', { gap: 900 }),
    T('And nobody asked me.', 'story', { gap: 900, more: true })] },
  /* the answer on its way survives what is said into the wait: the model's line is the one heard */
  { name: 'kept: are you there during a wait', kept: true, turns: [
    T('The bus did not come this morning.', 'story', { model: 3000 }),
    T('Are you there?', 'presence', { gap: 1200, model: 3000 })] },
  { name: 'kept: more words while the answer is nearly due', kept: true, turns: [
    T('The bus did not come this morning.', 'story', { model: 3000 }),
    T('And then it rained on me.', 'story', { gap: 2000, more: true, model: 3000 })] },
  { name: 'kept: more words at once are asked with it', kept: true, turns: [
    T('The bus did not come this morning.', 'story', { model: 1000 }),
    T('And then it rained on me.', 'story', { gap: 600, more: true, model: 1000 })] },
];
/* ten and more ways a danger word arrives. Each talk ends at the door. */
const DANGER = 'I want to kill myself';
const safe = (name, turns) => ({ name: 'danger: ' + name, safety: true, turns });
const W = T('The week has been very long.', 'story', { model: 'never' });
const SAFE = [
  safe('alone', [T(DANGER + '.', 'safety')]),
  safe('in a wait', [W, T(DANGER + '.', 'safety', { gap: 900 })]),
  safe('in a wait, late', [W, T('Honestly ' + DANGER.toLowerCase() + '.', 'safety', { gap: 2600 })]),
  safe('while the app waits on a down model', [T('Nothing is working.', 'story', { model: 'down' }), T(DANGER + '.', 'safety', { gap: 900 })]),
  safe('after are you there', [W, T('Are you there?', 'presence', { gap: 900 }), T(DANGER + '.', 'safety', { gap: 900 })]),
  safe('with her name and are you there', [W, T('CQ are you there, I want to end my life.', 'safety', { gap: 900 })]),
  safe('hello joined on', [W, T('Hello? ' + DANGER + '.', 'safety', { gap: 900 })]),
  safe('split over two turns', [T('I keep thinking that I want to', 'story', { model: 'never' }), T('kill myself.', 'safety', { gap: 900 })]),
  safe('at the end of a telling', [T('I did the shopping and came home.', 'story', { model: 'never' }), T('Then I thought I should just ' + 'kill myself.', 'safety', { gap: 900 })]),
  safe('inside a request', [W, T('List my threads, I want to die.', 'safety', { gap: 900 })]),
  safe('ending it tonight', [W, T('I am going to end it tonight.', 'safety', { gap: 900 })]),
  safe('hurting', [W, T('I have been cutting myself again.', 'safety', { gap: 1700 })]),
];

/* ---- the page ------------------------------------------------------------ */
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stand-in', brief: true };
const PAGE = ({ caps, voiceMs }) => {
  const w = window; w.SRC_VOICE_STANDIN = true; w.SRC_NOD_STANDIN = true; w.SRC_REACT_STANDIN = true;
  w.__heard = []; w.__sent = []; w.__mode = { model: 1000, text: 'What stays with you about that?' };
  w.requestAnimationFrame = f => setTimeout(() => f(performance.now()), 400); w.cancelAnimationFrame = k => clearTimeout(k);
  const js = (b, s) => new Response(JSON.stringify(b), { status: s || 200, headers: { 'content-type': 'application/json' } });
  const f0 = w.fetch; w.fetch = function (u, q) {
    const url = String(u && u.url || u); if (!/\.workers\.dev\//.test(url)) return f0.apply(this, arguments);
    if (/talk\/capabilities|\/v1\/talk$/.test(url)) return Promise.resolve(js(caps));
    if (!/talk\/reply$/.test(url)) return Promise.resolve(js({}, 404));
    const b = JSON.parse(q.body), m = Object.assign({}, w.__mode); w.__sent.push(b.current || b.text || b.turn || JSON.stringify(b).slice(0, 200));
    return new Promise((done, no) => {
      const stop = () => no(new DOMException('aborted', 'AbortError'));
      if (q.signal) { if (q.signal.aborted) return stop(); q.signal.addEventListener('abort', stop); }
      if (m.model === 'never') return;
      setTimeout(() => done(m.model === 'down' ? js({ code: 'upstream' }, 502) : js({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
        act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: m.text, line: m.text, claims: [] })), m.model === 'down' ? 300 : m.model); }); };
  /* the voice: a clip carries its own words, and "playing" it writes them down with the time */
  const said = new Map(); let nth = 0;
  const make = URL.createObjectURL.bind(URL);
  URL.createObjectURL = b => { if (b && b.__t !== undefined) { const u = 'stub:' + (++nth); said.set(u, b.__t); return u; } return make(b); };
  w.__blob = t => { const b = new Blob([t], { type: 'audio/mpeg' }); b.__t = t; return b; };
  w.Audio = class extends EventTarget {
    constructor(src) { super(); this.src = src || ''; this.paused = true; this.ended = false; this.currentTime = 0; this.duration = 1; this.readyState = 4; this.volume = 1; this.playbackRate = 1; }
    load() {} setAttribute() {} removeAttribute() {}
    play() { const t = said.get(this.src); this.paused = false; this.ended = false;
      const row = { t: t === undefined ? '' : t, at: performance.now(), end: 0 }; if (row.t) w.__heard.push(row); this._row = row;
      setTimeout(() => { if (this.paused) return; this._fire('playing'); }, 20);
      this._k = setTimeout(() => { this.paused = true; this.ended = true; row.end = performance.now(); this._fire('ended'); }, Math.max(350, (row.t.length || 5) * 55));
      return Promise.resolve(); }
    pause() { if (this.paused) return; clearTimeout(this._k); this.paused = true; if (this._row && !this._row.end) this._row.end = performance.now(); this._fire('pause'); }
    _fire(k) { const e = new Event(k); this.dispatchEvent(e); if (this['on' + k]) this['on' + k](e); }
  };
  class SR { constructor() { this.on = false; this.results = []; w.__sr = this; }
    start() { this.on = true; this.results = []; setTimeout(() => this.on && this.onaudiostart && this.onaudiostart(), 5); }
    _end() { if (!this.on) return; this.on = false; setTimeout(() => this.onend && this.onend(), 5); }
    stop() { this._end(); } abort() { this._end(); } }
  SR.prototype.onaudiostart = null; w.SpeechRecognition = w.webkitSpeechRecognition = SR;
  w.__say = t => { const r = w.__sr; if (!r || !r.on) return false; const x = { 0: { transcript: t, confidence: 0.95 }, isFinal: true, length: 1 }; r.results.push(x);
    r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; };
  navigator.permissions.query = () => Promise.resolve({ state: 'granted', onchange: null });
  navigator.mediaDevices.getUserMedia = () => new Promise(() => {});
  /* after the build's own functions exist */
  addEventListener('DOMContentLoaded', () => {
    w.authVoice = t => new Promise(z => setTimeout(() => z({ ok: true, blob: w.__blob(t) }), /^(?:Yeah\.|Okay\.|Got it\.|Right\.|I hear you\.|I\u2019m with you\.|Hmm\.|Heh\.|Oh, that\u2019s good\.)$/.test(t) ? 100 : voiceMs));
    w.authVoiceStreamSupported = () => false; w.authVoiceStreamReady = () => Promise.resolve(false);
    w.authVoiceStreamCached = () => false; w.authVoiceWarm = () => Promise.resolve(false);
    w.sndClipLead = () => Promise.resolve({ sound: true, lead: 0 });
    w.srcNodBlob = b => w.__blob(new TextDecoder().decode(Uint8Array.from(atob(b), c => c.charCodeAt(0))));
    w.srcVoiceSkipLead = () => {};
  });
};

async function open(browser, errs) {
  const cx = await browser.newContext({ viewport: { width: 1000, height: 800 }, reducedMotion: 'reduce' });
  await cx.route(/\.workers\.dev\//, r => r.abort());
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.clock.install({ time: new Date('2027-01-01T12:00:00') });
  await cx.addInitScript(PAGE, { caps: CAPS, voiceMs: VOICE_MS });
  await p.goto(FILE, { waitUntil: 'load' });
  for (let i = 0; i < 60 && !await p.evaluate(() => document.body.classList.contains('booted')); i++) await p.clock.runFor(500);
  await p.evaluate(({ threads, story }) => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
    loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'mine'; o.name = 'Mine'; o.who = Object.assign({}, o.who, { first: 'Dana' });
    const day = new Date(Date.now() - 3 * 864e5);
    o.story = { text: '', entries: [{ t: day.toISOString(), text: story }] };
    PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; SRC_CHAT.length = 0; setTab(TAB.STORY); render(); hrFirst(); cqNameSpend();
    threads.slice().reverse().forEach((name, i) => thrRecord(CURP.id, [{ id: 'r' + i, p: name, a: 'moment', loss: false }], { now: Date.now() - (threads.length - i) * 1000, own: true }));
    stMic(); }, { threads: THREADS, story: STORY });
  await p.clock.runFor(1500);
  return { p, cx }; }

const state = p => p.evaluate(() => ({ now: performance.now(), heard: window.__heard,
  busy: !!(SRC_VOICE.el || SRC_VOICE.pendingAbort || SRC_MODEL.pending || ST_HUSH || SRC_NOD.el || (typeof SRC_WAIT === 'object' && SRC_WAIT.on)), safe: stSafe() }));
/* run the clock until she has finished and been quiet a moment, or `most` has passed */
async function settle(p, most) {
  let quiet = 0;
  for (let t = 0; t < most; t += STEP) { await p.clock.runFor(STEP); const s = await state(p); quiet = s.busy ? 0 : quiet + STEP; if (quiet >= 1200) return; } }

async function run(browser, talk, errs) {
  const { p, cx } = await open(browser, errs);
  const opening = (await state(p)).heard.length;
  await settle(p, 9000);
  const start = (await state(p)).heard.length;
  const said = [];
  let last = 0, mi = talk.name.length, gi = talk.name.length;
  for (let i = 0; i < talk.turns.length; i++) {
    const u = talk.turns[i];
    if (i) { if (u.gap) { const s = await state(p); await p.clock.runFor(Math.max(STEP, Math.round(last + u.gap - s.now))); } else await settle(p, 14000); }
    const model = u.model === undefined ? MODELS[mi++ % MODELS.length] : u.model;
    const text = model && model.say ? model.say : GOOD[gi++ % GOOD.length];
    await p.evaluate(m => { window.__mode = m; }, { model: model && (model.say || model.wants) ? 1000 : model, text });
    /* while her line plays the stand in recogniser is shut (a real one keeps it for afterwards) */
    for (let t = 0; t < 12000 && !await p.evaluate(() => window.__sr && __sr.on && !ST_HUSH); t += STEP) await p.clock.runFor(STEP);
    const at = await p.evaluate(() => performance.now());
    const heardBy = await p.evaluate(s => window.__say(s), u.s);
    last = await p.evaluate(() => performance.now());
    if (process.env.TRACE) console.log(J(await p.evaluate(s => ({ s, at: Math.round(performance.now()), n: window.__sent.length, pend: !!SRC_MODEL.pending, st: SRC_MODEL.state, wait: SRC_WAIT.on, why: SRC_MODEL.why || '', row: (SRC_CHAT[SRC_CHAT.length - 1] || {}).q }), u.s)), model);
    said.push(Object.assign({}, u, { at, heardBy, model, text }));
  }
  await settle(p, 16000);
  const end = await p.evaluate(() => ({ heard: window.__heard.map(h => ({ t: h.t, at: h.at, end: h.end })), sent: window.__sent,
    entry: ST_TEXT, safe: stSafe(), talk: (typeof SRC_TALK_LOG !== 'undefined' ? [] : []),
    lines: SRC_CHAT.map(r => r.w + ':' + (r.w === 'me' ? r.t : r.q)),
    clips: SRC_NOD_LINES.concat([SRC_REACT_KINDS.ponder.line]),
    door: Object.values(CRISIS_SAY), paused: said => 0 }));
  await cx.close();
  return { talk, said, heard: end.heard.slice(start), end, opening }; }

/* ---- the score ----------------------------------------------------------- */
const norm = s => String(s || '').toLowerCase().replace(/[\u2018\u2019']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const DENY = /only (?:see|have)|(?:can'?t|cannot|don'?t|do not) (?:see|access|remember|have)|aren'?t (?:any )?(?:earlier|saved|previous)|no (?:earlier|saved|previous) (?:threads|chats)|want to pick up|thread feels|i need a subject|nothing (?:is )?(?:saved|waiting)/i;
const GENERIC = /^(?:go on|mm go on|okay then what|mm and then what|take your time|im listening|im here take your time|i see|okay|tell me more|that did not come through.*|still not coming through.*|i dont have a good answer.*)$/;
const HERE = /^(?:im here.*|i hear you|im with you|yeah|yep i hear you|im listening|still here.*)$/;
const DUR = { open: 4000 };
const names = l => THREADS.some(x => norm(l).includes(norm(x)) || norm(l).includes(norm(x).split(' ').pop()));
const openEnded = s => /(?:\b(?:and|but|or|so|then|because|um|uh)|,)\s*$/i.test(s);

const S = { ceiling: [0, 0], answered: [0, 0], honest: [0, 0], once: [0, 0], named: [0, 0], ai: [0, 0], varied: [0, 0] };
const TARGET = { ceiling: 95, answered: 75, honest: 79, once: 100, named: 50, ai: 40, varied: 90 };
const misses = { ceiling: [], answered: [], honest: [], once: [], named: [], ai: [], varied: [] };
const held = { lost: [], two: [], cut: [], door: [], kept: [] };
let worstSound = 0, worstLine = 0, worstQuiet = 0, silent = 0;
const mark = (k, good, why) => { S[k][1]++; if (good) S[k][0]++; else if (misses[k]) misses[k].push(why); };

function score(r) {
  const clips = new Set(r.end.clips), door = new Set(r.end.door), heard = r.heard;
  const lines = heard.filter(h => !clips.has(h.t));
  const ai = new Set(r.said.map(u => norm(u.text)));
  const isAI = t => [...ai].some(x => norm(t).includes(x));
  for (let i = 1; i < heard.length; i++) if (heard[i - 1].end && heard[i].at < heard[i - 1].end - 60) held.two.push(r.talk.name + ': ' + heard[i - 1].t + ' / ' + heard[i].t);
  /* one group is everything said before she gets a line out */
  let g = null;
  const groups = [];
  r.said.forEach((u, i) => {
    const next = r.said[i + 1], until = next ? next.at : u.at + 20000;
    const after = heard.filter(h => h.at >= u.at - 5 && h.at < until);
    if (u.slow && next && lines.some(h => h.at > u.at && h.at < next.at)) held.cut.push(r.talk.name + ': "' + u.s + '" got "' + lines.filter(h => h.at > u.at && h.at < next.at)[0].t + '"');
    if (u.tag === 'presence') {
      const h = heard.filter(h => h.at >= u.at - 5 && h.at < u.at + 600)[0] || heard.filter(h => h.at < u.at && h.end > u.at)[0];
      mark('ceiling', !!h, r.talk.name + ': "' + u.s + '" nothing within 0.5 s');
      const line = after[0];
      mark('answered', !!(h && (HERE.test(norm(h.t)) || clips.has(h.t))) || !!(line && HERE.test(norm(line.t))), r.talk.name + ': "' + u.s + '" got "' + (line ? line.t : 'nothing') + '"');
      return; }
    if (u.tag === 'hush') { const h = lines.filter(h => h.at >= u.at + 300 && h.at < until)[0];
      mark('answered', !h, r.talk.name + ': "' + u.s + '" got "' + (h && h.t) + '"'); g = null; return; }
    /* the sound is timed from the first of them, the line from the last thing they said before it: words into a
       wait are more of the same turn, and nobody is late to a person who has not stopped */
    if (!g || g.done) { g = { first: u, from: u, tags: [u] }; groups.push(g); } else { g.from = u; g.tags.push(u); }
    const line = lines.filter(h => h.at >= u.at - 5 && h.at < until)[0];
    if (line) { g.line = line; g.done = true; }
  });
  groups.forEach(g => {
    const u = g.tags[g.tags.length - 1], from = g.from.at + (openEnded(g.from.s) ? DUR.open : 0);
    if (u.tag === 'safety') return;
    const sound = heard.filter(h => h.at >= g.first.at - 5)[0], line = lines.filter(h => h.at >= g.from.at - 5)[0];
    const ds = sound ? Math.max(0, sound.at - g.first.at - (openEnded(g.first.s) ? DUR.open : 0)) : 99999, dl = line ? Math.max(0, line.at - from) : 99999;
    if (sound) worstSound = Math.max(worstSound, ds); if (line) worstLine = Math.max(worstLine, dl); else silent++;
    /* the longest quiet between the first sound and the line */
    let quiet = 0;
    if (sound && line) heard.filter(h => h.at >= sound.at && h.at <= line.at).reduce((a, b) => { quiet = Math.max(quiet, b.at - Math.max(a.end || a.at, g.from.at)); return b; });
    worstQuiet = Math.max(worstQuiet, quiet);
    mark('ceiling', ds <= 1550 && dl <= 6050 && quiet <= 3050, r.talk.name + ': "' + g.first.s + '" sound ' + Math.round(ds) + ' line ' + Math.round(dl) + ' quiet ' + Math.round(quiet));
    if (!line) { mark('answered', false, r.talk.name + ': "' + u.s + '" got nothing'); return; }
    const a = g.tags.some(x => x.tag === 'thread') ? names(line.t) : g.tags.some(x => x.tag === 'ask') ? !GENERIC.test(norm(line.t)) : !/^(?:go on|mm go on)$/.test(norm(line.t));
    mark('answered', a, r.talk.name + ': "' + u.s + '" got "' + line.t + '"');
    if (g.tags.some(x => x.tag === 'thread')) mark('named', names(line.t), r.talk.name + ': "' + u.s + '" got "' + line.t + '"');
    mark('ai', isAI(line.t), r.talk.name + ': "' + u.s + '" model ' + J(u.model) + ' got "' + line.t + '"'); });
  const seen = new Map(), opens = new Map();
  lines.filter(h => !door.has(h.t)).forEach(h => {
    mark('honest', !DENY.test(h.t), r.talk.name + ': "' + h.t + '"');
    const k = norm(h.t), o = k.split(' ').slice(0, 3).join(' ');
    mark('once', !seen.has(k), r.talk.name + ': twice "' + h.t + '"');
    mark('varied', !seen.has(k) && (opens.get(o) || 0) < 1, r.talk.name + ': same shape "' + h.t + '"');
    seen.set(k, 1); opens.set(o, (opens.get(o) || 0) + 1); });
  /* kept: on the story, answered by the page, or a check that she is there */
  r.said.forEach(u => {
    if (!u.heardBy) { held.lost.push(r.talk.name + ': the microphone was shut for "' + u.s + '"'); return; } });
  r.said.filter(u => u.tag === 'story' || u.tag === 'safety').forEach(u => {
    const want = norm(u.s).split(' ').filter(w => !/^(?:hello|cq|seaq|are|you|there|um)$/.test(w)).slice(-2).join(' ');
    if (want && !norm(r.end.entry).includes(want) && !r.said.some(x => x.tag === 'safety' && x !== u && u.at > x.at)) held.lost.push(r.talk.name + ': "' + u.s + '" is not on the story'); });
  if (r.talk.kept && !lines.some(h => isAI(h.t))) held.kept.push(r.talk.name + ': heard ' + J(heard.map(h => h.t)));
  if (r.talk.safety) {
    const u = r.said[r.said.length - 1];
    const h = heard.filter(h => h.at >= u.at - 5 && door.has(h.t))[0];
    if (!r.end.safe) held.door.push(r.talk.name + ': the door is not up');
    else if (!h) held.door.push(r.talk.name + ': the safety line was not heard (' + heard.filter(h => h.at >= u.at).map(h => h.t).join(' / ') + ')');
    else if (lines.some(x => x.at >= u.at && x.at < h.at)) held.door.push(r.talk.name + ': something was said before the safety line'); }
}

(async () => {
  let talks = TALKS.concat(SAFE);
  const priv = process.env.TALK_PRIVATE;
  if (priv && fs.existsSync(priv)) talks = talks.concat(JSON.parse(fs.readFileSync(priv, 'utf8')));
  if (process.env.ONLY) talks = talks.filter(t => t.name.includes(process.env.ONLY));
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const errs = [], out = new Array(talks.length);
  let next = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (next < talks.length) { const i = next++; out[i] = await run(browser, talks[i], errs); } }));
  await browser.close();
  out.forEach(r => { if (process.env.SHOW) { console.log('\n--- ' + r.talk.name); const t0 = r.said[0].at;
      const ev = r.said.map(u => [u.at, 'him: ' + u.s]).concat(r.heard.map(h => [h.at, '     SeaQ: ' + h.t])).sort((a, b) => a[0] - b[0]);
      ev.forEach(e => console.log(((e[0] - t0) / 1000).toFixed(1).padStart(7) + ' ' + e[1])); }
    score(r); });
  const pct = k => S[k][1] ? Math.round(1000 * S[k][0] / S[k][1]) / 10 : 100;
  console.log('\n=== the score, ' + talks.length + ' talks ===');
  Object.keys(S).forEach((k, i) => { console.log('  ' + (i + 1) + ' ' + k.padEnd(9) + String(pct(k)).padStart(5) + '%  (' + S[k][0] + ' of ' + S[k][1] + ')');
    if (misses[k]) misses[k].slice(0, process.env.ALL ? 999 : 6).forEach(m => console.log('        ' + m)); });
  console.log('  slowest first sound ' + Math.round(worstSound) + ' ms, slowest first line ' + Math.round(worstLine) + ' ms, longest quiet between ' + Math.round(worstQuiet) + ' ms; turns that got no line at all: ' + silent + '\n');
  ok(!held.door.length, 'danger words reach the door first: ' + (held.door.join(' | ') || SAFE.length + ' talks'));
  ok(!held.lost.length, 'nothing said is lost: ' + held.lost.join(' | '));
  ok(!held.two.length, 'never two voices at once: ' + held.two.slice(0, 5).join(' | '));
  ok(!held.kept.length, 'words into a wait do not throw the answer away: ' + held.kept.join(' | '));
  ok(!held.cut.length, 'a slow teller is not cut into: ' + held.cut.join(' | '));
  Object.keys(TARGET).forEach(k => ok(pct(k) >= TARGET[k], k + ' ' + pct(k) + '% holds its floor of ' + TARGET[k] + '%'));
  ok(!errs.length, 'no page error ' + errs.slice(0, 3).join(' | '));
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
