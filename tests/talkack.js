#!/usr/bin/env node
/* ============================================================
   THE FIRST SOUND IS LOCAL, AND THE APP NO LONGER WAITS ON A SLOW FINAL.
   18 December, his ruling that Source AI feel near instant. ui/srcnod.js
   says why each rule holds; this holds them, with a stand-in recogniser and
   a stand-in server, so nothing here reaches the live model or voice.

   ACK      a spoken turn is acknowledged from audio already on the page,
            well before the reply, with no request made for it
   VARIETY  never the same line twice running, and nothing printed
   NEVER    not on a safety turn (the safety line is the first and only
            voice), not while venting, not on a typed turn, not over a
            cancel, not on a greeting
   ECHO     the word said back through the microphone is not a turn
   EARLY    a sentence the recogniser holds as an interim and never
            finalises lands as a turn after ST_EARLY_MS, and its late final
            neither repeats it nor loses words said after it
   CACHE    a second visit holds the clips and fetches none
   CASUAL   19 December: the lines are SRC_HEARD, the casual
            acknowledgements, and not a second set; the ack is never the
            reply's own word; a clip already in the visit's keep
            (SRC_VOICE_KEEP) is not fetched, and every clip held is put
            there, so a reply that is one of these lines asks for nothing

   TIMING ON A SLOW RUNNER, 19 December. CI failed this gate on 302 to 453
   ms against a flat 300, and 2239 against 1500 + 600, on a build that
   measures 109 to 130 here. The budgets are now read off the page: from
   the moment the turn landed (srcNodSay's entry), 300 ms plus this
   runner's own measured start of a held clip; and from the page's own
   wait, ST_EARLY_MS plus this runner's measured timer lateness plus 300.
   What is proved is unchanged: no request, the first sound, a second or
   more before the reply. TALKACK_CPU=4 throttles the page to show it holds
   on a slow runner; TALKACK_ACK_DELAY=800 holds the acknowledgement back
   and must fail.

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST: on main's
   8d99b53ab build it fails at ACK, by name, because there is nothing to say.

        NODE_PATH=<playwright> node tests/talkack.js
        ATUNED_FILE=other.html node tests/talkack.js
        TALKACK_CPU=4 node tests/talkack.js
        TALKACK_ACK_DELAY=800 node tests/talkack.js   (must fail)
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

/* a clip with a quarter second of silence and then a tone, the shape the
   voice service sends; lead is read off it, so the tone is what plays */
const wav = (sec, lead) => { const rate = 8000, len = Math.round(rate * sec), b = Buffer.alloc(44 + len, 128);
  b.write('RIFF', 0); b.writeUInt32LE(36 + len, 4); b.write('WAVE', 8); b.write('fmt ', 12); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate, 28);
  b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(len, 40);
  for (let i = Math.round(rate * lead); i < len; i++) b[44 + i] = 128 + Math.round(60 * Math.sin(i / 3)); return b; };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' },
  identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'mock-model' };

const MIC = () => {
  function FakeSR() { FakeSR.made.push(this); this.on = false; this.results = []; }
  FakeSR.made = [];
  FakeSR.prototype.onaudiostart = null; FakeSR.prototype.onstart = null;
  FakeSR.prototype.start = function () {
    if (this.on) throw new Error('InvalidStateError: recognition has already started');
    this.on = true; this.results = []; const s = this;
    setTimeout(() => { if (s.onstart) s.onstart(); if (s.onaudiostart) s.onaudiostart(); }, 5); };
  FakeSR.prototype._end = function () { if (!this.on) return; this.on = false; const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  FakeSR.prototype.stop = function () { this._end(); };
  FakeSR.prototype.abort = function () { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); };
  const cur = () => FakeSR.made[FakeSR.made.length - 1];
  const fire = (r, i) => r.onresult({ resultIndex: i, results: Object.assign({ length: r.results.length }, r.results) });
  window.__mic = {
    live: () => !!(cur() && cur().on),
    say(t) { const r = cur(); if (!r || !r.on) return false; r.results.push({ 0: { transcript: t }, isFinal: true, length: 1 }); fire(r, r.results.length - 1); return true; },
    /* an interim at the open index, or a new one when the last is final */
    interim(t) { const r = cur(); if (!r || !r.on) return false; const last = r.results[r.results.length - 1];
      if (!last || last.isFinal) r.results.push({ 0: { transcript: t }, isFinal: false, length: 1 }); else last[0] = { transcript: t };
      fire(r, r.results.length - 1); return true; },
    /* the open interim finalised, with the words the service settled on */
    final(t) { const r = cur(); if (!r || !r.on) return false; const i = r.results.length - 1; r.results[i] = { 0: { transcript: t }, isFinal: true, length: 1 }; fire(r, i); return true; } };
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
  const q = navigator.permissions && navigator.permissions.query ? navigator.permissions.query.bind(navigator.permissions) : null;
  if (q) navigator.permissions.query = d => d && d.name === 'microphone' ? Promise.resolve({ state: 'granted', onchange: null }) : q(d);
  window.__played = [];
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { const el = this; el.addEventListener('playing', () => { window.__played.push({ t: performance.now(), ack: !!(window.SRC_NOD && SRC_NOD.el === el), src: el.src.slice(0, 5) }); }, { once: true }); return play.apply(this, arguments); };
};

async function open(browser, opt) {
  opt = opt || {};
  const cx = opt.cx || await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const voiced = [];
  await cx.unrouteAll().catch(() => {});
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    try { voiced.push({ t: Date.now(), text: JSON.parse(r.request().postData()).text }); } catch (e) {}
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(0.9, 0.25) }); });
  await cx.route(/\.workers\.dev\/v2\/voice\/(capabilities|stream)/, r => r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/capabilities/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    await new Promise(z => setTimeout(z, 5500)); /* past the pause, 25 December, so a nod has a gap to fill */
    return r.fulfill({ status: 502, headers: JSONH, body: JSON.stringify({ code: 'upstream' }) }).catch(() => {}); });
  if (!opt.cx) { await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
    await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; }); }
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.cx = cx; p.voiced = voiced;
  /* TALKACK_CPU=4 slows this page's CPU fourfold through the DevTools
     protocol, the way a contended CI runner is slow, so a timing check can
     be shown to hold there before it is trusted */
  if (+process.env.TALKACK_CPU > 1) { const cdp = await cx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.TALKACK_CPU }); }
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    setTab(TAB.STORY); render(); });
  /* WHEN THE TURN HAS LANDED, read off the page and not off the clock the
     test started. srcNodSay is called the moment srcTurnCommit and its
     render return, so its entry is the turn landed; what a slow runner
     spends committing and painting the turn comes before it and is not the
     acknowledgement's. TALKACK_ACK_DELAY holds the acknowledgement back
     that long after the turn landed, which is the known bad case the
     budget below must catch. */
  await p.evaluate(delay => {
    const say = srcNodSay;
    window.srcNodSay = function (v, timing) {
      if (String(v || '').trim()) window.__nodAt = performance.now();
      if (!delay) return say.apply(this, arguments);
      const args = arguments; setTimeout(() => say.apply(window, args), delay); return true; };
    /* 20 December: PR #375 sends the acknowledgement ahead of the commit
       (srcNodSay, then srcTurnCommit, ui/storyui.js), so srcNodSay's entry
       stopped being the turn landed and the commit's own time moved inside
       this budget: on CI the first turn read 307 ms after "landing" and 4 ms
       of landing, while from the result it was 311 against main's 317. The
       turn lands when the commit returns, as the paragraph above says, so
       that moment is the mark whenever it comes after srcNodSay's. */
    const commit = srcTurnCommit;
    window.srcTurnCommit = function (v) {
      const out = commit.apply(this, arguments);
      if (String(v || '').trim() && window.__nodAt != null) window.__nodAt = Math.max(window.__nodAt, performance.now());
      return out; };
  }, +process.env.TALKACK_ACK_DELAY || 0);
  await p.waitForTimeout(300);
  return p;
}
/* how long a wait for the page to be ready may take before it is a
   failure: liveness, not speed, so a throttled runner gets longer */
const LIVE = 15000 * Math.max(1, +process.env.TALKACK_CPU || 1);
const ready = p => p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail && !(window.SRC_NOD && SRC_NOD.el),
  null, { timeout: LIVE }).then(() => true, () => false);
const warm = p => p.waitForFunction(() => window.SRC_NOD && SRC_NOD.clips && SRC_NOD.clips.some(Boolean), null, { timeout: LIVE }).then(() => true, () => false);
const quiet = p => p.evaluate(() => { if (window.SRC_NOD) SRC_NOD.at = 0; });
/* THIS RUNNER'S OWN START OF A HELD CLIP. The budget was a flat 300 ms from
   the test's clock, and on 19 December CI measured 302 to 453 ms on a
   build that measured 109 to 130 here: the runner, not the product. So the
   page times its own media path first, one of the very clips the
   acknowledgement holds, made into a fresh element and played silent, from
   play() to its playing event, the same event the acknowledgement is timed
   by. The slowest of five is the runner's cost of starting a sound (CI
   read 0, 0, 0, 122 and 127: a start is either free or not, and the
   acknowledgement's own may be either), and the acknowledgement is allowed
   that plus 300 ms, so what is held is still "no more than 300 ms of
   anything but starting the sound". */
const playCost = p => p.evaluate(async () => {
  const src = (SRC_NOD.clips.find(Boolean) || {}).a.src, ms = [], why = [];
  for (let i = 0; i < 8 && ms.length < 5; i++) {
    const a = new Audio(src); a.volume = 0; a.preload = 'auto';
    await new Promise(r => { a.addEventListener('canplaythrough', r, { once: true }); a.load(); setTimeout(r, 2000); });
    const t = performance.now();
    /* only a sample whose playing event fired counts: a refused play()
       resolves at once and would read as a free start */
    const got = await new Promise(r => { a.addEventListener('playing', () => r('playing'), { once: true });
      Promise.resolve(a.play()).catch(e => r('refused ' + (e && e.name))); setTimeout(() => r('timeout'), 3000); });
    if (got === 'playing') ms.push(performance.now() - t); else why.push(got);
    a.pause(); }
  ms.sort((x, y) => x - y);
  return { ms: ms.length ? Math.round(ms[ms.length - 1]) : -1, n: ms.length, all: ms.map(Math.round), why }; });
/* one spoken turn: when it landed, when the acknowledgement and the reply
   first sounded, and which line was said */
async function turn(p, text) {
  await quiet(p);
  return p.evaluate(async ([text, LIVE_TURN]) => {
    const before = window.__played.length, log0 = window.SRC_NOD ? SRC_NOD.log.length : 0;
    const t0 = performance.now(); __mic.say(text);
    const deadline = t0 + LIVE_TURN;
    while (performance.now() < deadline) {
      const ps = window.__played.slice(before);
      if (ps.some(x => !x.ack)) break;
      await new Promise(r => setTimeout(r, 20)); }
    const ps = window.__played.slice(before), ack = ps.find(x => x.ack), reply = ps.find(x => !x.ack);
    const at = window.__nodAt >= t0 ? window.__nodAt : null;
    return { ack: ack ? Math.round(ack.t - t0) : null, reply: reply ? Math.round(reply.t - t0) : null,
      landed: at == null ? null : Math.round(at - t0), after: ack && at != null ? Math.round(ack.t - at) : null,
      line: window.SRC_NOD && SRC_NOD.log.length > log0 ? SRC_NOD.log[SRC_NOD.log.length - 1] : null, first: ps.length ? ps[0].ack : null,
      row: (SRC_CHAT.filter(r => r.w === 'src').pop() || {}).q || null }; }, [text, 15000 * Math.max(1, +process.env.TALKACK_CPU || 1)]);
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('ACK · a spoken turn is acknowledged from audio already on the page');
  const p = await open(browser);
  const has = await p.evaluate(() => typeof SRC_NOD_LINES !== 'undefined' && typeof srcNodSay === 'function');
  ok(has, 'the acknowledgement exists on this build (SRC_NOD_LINES, srcNodSay)');
  if (!has) { await browser.close(); console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed ====='); console.log('FAILED:\n  ' + fails.join('\n  ')); process.exitCode = 1; return; }
  await p.evaluate(() => stMic());
  ok(await warm(p), 'the clips are ready before the first turn, read off the voice route once');
  ok(await ready(p), 'the greeting is over and the microphone is back');
  const fetched = p.voiced.length;
  /* 22 December, commit b301dbf06: a nod is said only after a long stretch of telling, over SRC_NOD_LONG_WORDS
     words or SRC_NOD_LONG_MS of speech (srcNodTurnOk), the owner's second recording having heard a canned "Okay."
     after short answers. These six were ten words each, so they earned no nod and the gate read that as a fault.
     They are now long turns, still six different tellings, and a short turn is proved silent in NEVER below. */
  /* 25 December: they were tellings about being yelled at and shaking, and a nod never answers a hurt now
     (srcNodWhyNot). Six plain ones, as long; the hurt and the open sentence are proved silent in NEVER. */
  const SENT = ['I got up early and made coffee and packed the car, then I drove across town to the hall and set out all forty chairs before anyone else had even turned up.',
    'The meeting ran long because the printer jammed twice, so we read the plan off one phone, passed it round the table, and wrote every change on the back of an old menu.',
    'After lunch I walked to the bank and then the post office, and the queue went right out of the door, so I stood there and planned the whole week in my head.',
    'Then I went to the garden shop for soil and came home with three trees, two bags of bark and a bench that only just fitted across the back seat of the car.',
    'My sister came by with her boys and we built the bench together, which took all afternoon, because the holes did not line up and the little one kept hiding the screws from us.',
    'We ate outside in the end and the neighbour brought a cake over, and we sat there until it was dark, talking about the old house and who lives in it now.'];
  const runs = [];
  const pc = await playCost(p), cost = pc.ms;
  ok(pc.n >= 3 && cost >= 0 && cost < 1000, 'this runner starts a held clip in ' + cost + ' ms (slowest of ' + pc.n + ' that played, play() to playing), the measured part of the budget: ' + JSON.stringify(pc));
  for (const s of SENT) { ok(await ready(p), 'the microphone is live for: ' + s.slice(0, 30)); runs.push(await turn(p, s)); }
  /* A SMALL SOUND BY 1.5 SECONDS, 1 January, OVERRIDES the 25 December wait for the whole 2500 ms pause: while
     the reply is still out, the wait makes the sound (ui/srcwait.js) */
  runs.forEach((r, i) => ok(r.ack != null && r.ack >= 1200, 'turn ' + (i + 1) + ': the sound is not on top of the last word: ' + r.ack));
  runs.forEach((r, i) => ok(r.ack != null && r.after != null && r.after <= 1500 + cost,
    'turn ' + (i + 1) + ': the sound is heard ' + r.after + ' ms after the turn landed, under 1500 plus this runner\'s ' + cost + ' ms to start a clip'));
  /* and the reply is the stand-in's, held 1.5 s at the server, so an
     acknowledgement that did not come from the page could not beat it by a
     second however fast the runner */
  runs.forEach((r, i) => ok(r.first === true && r.reply != null && r.reply - r.ack >= 1000, 'turn ' + (i + 1) + ': it is the first sound, a second or more before the reply at ' + r.reply + ' ms'));
  const turnTexts = p.voiced.slice(fetched).map(v => v.text);
  const LINES = await p.evaluate(() => SRC_NOD_LINES);
  ok(!turnTexts.some(t => LINES.includes(t)), 'no request is made for an acknowledgement on a turn: ' + JSON.stringify(turnTexts.filter(t => LINES.includes(t))));
  const ackStages = await p.evaluate(() => { const s = srcTimingSummary(); return { ack: s.stages.finalToAckAudio, first: s.firstSound }; });
  ok(ackStages.ack && ackStages.ack.samples >= SENT.length - 1 && ackStages.first && ackStages.first.samples >= SENT.length - 1,
    'the timing ring files the acknowledgement and the first sound: ' + JSON.stringify(ackStages));

  g('VARIETY · never the same line twice running, every line through the door, nothing printed');
  const said = runs.map(r => r.line);
  ok(said.every(Boolean) && said.every((l, i) => !i || l !== said[i - 1]), 'no line twice running: ' + JSON.stringify(said));
  ok(new Set(said).size >= 4, 'the lines go round, at least four heard across ' + said.length + ' turns: ' + JSON.stringify(said));
  const door = await p.evaluate(() => SRC_NOD_LINES.map(l => ({ l, ok: srcLineOk(l, srcTalkCtx()), dash: /[\u2013\u2014]/.test(l) })));
  ok(door.every(d => d.ok && !d.dash), 'every line passes srcLineOk and carries no dash: ' + JSON.stringify(door));
  /* The lines are SRC_HEARD now, so a device reply may itself be one of
     them, and "is any of these words on the thread" no longer says whether
     the acknowledgement printed. What does: srcnod.js never writes the
     thread, and the thread holds no Source AI row the turns did not earn. */
  const printed = await p.evaluate(() => {
    const src = [srcNodSay, srcNodPlay, srcNodPick, srcNodWarm, srcNodMount, srcNodStop].map(f => String(f)).join('\n');
    const rows = SRC_CHAT.map(r => r.w), pairs = rows.filter((w, i) => w === 'src' && rows[i - 1] === 'src').length;
    return { writes: /SRC_CHAT\s*\.\s*(?:push|splice|unshift)|srcChatNote|srcChatPush/.test(src), pairs }; });
  ok(!printed.writes && printed.pairs === 0, 'no acknowledgement is a row in the thread: ' + JSON.stringify(printed));

  g('CASUAL · the casual lines, not a second set, never the reply\'s word, and the visit\'s keep');
  const RULED = ['Yeah.', 'Okay.', 'I\u2019m with you.', 'Got it.', 'Right.', 'I hear you.'];
  const same = await p.evaluate(() => SRC_NOD_LINES === SRC_HEARD);
  ok(same, 'the acknowledgement lines are SRC_HEARD itself, not a copy');
  ok(LINES.length === RULED.length && LINES.every(l => RULED.includes(l)), 'and they are the casual lines ruled 19 December: ' + JSON.stringify(LINES));
  ok(!said.some(l => l === 'I see.'), 'the old set\'s "I see." is never said: ' + JSON.stringify(said));
  runs.forEach((r, i) => ok(r.line !== r.row, 'turn ' + (i + 1) + ': the acknowledgement ' + JSON.stringify(r.line) + ' is not the reply\'s own words ' + JSON.stringify(r.row)));
  const keep = await p.evaluate(() => SRC_NOD_LINES.map((l, k) => ({ l, clip: !!(SRC_NOD.clips && SRC_NOD.clips[k]), kept: !!srcVoiceKeepGet(l, 'peer_brief') })));
  ok(keep.every(x => x.clip === x.kept) && keep.some(x => x.kept), 'every clip held is in the visit\'s keep under peer_brief: ' + JSON.stringify(keep));

  g('ECHO · the word said back through the microphone is not a turn');
  ok(await ready(p), 'the microphone is live');
  const echo = await p.evaluate(async () => {
    SRC_NOD.at = 0; const n0 = SRC_CHAT.filter(r => r.w === 'me').length;
    __mic.say('And now I am telling you about the meeting, how it started late, how everyone looked at me when I walked in, and how I could not find a single thing to say.');
    for (let i = 0; i < 500 && !SRC_NOD.el; i++) await new Promise(r => setTimeout(r, 10));
    const line = SRC_NOD.said; __mic.say(line);
    await new Promise(r => setTimeout(r, 100));
    return { line, me: SRC_CHAT.filter(r => r.w === 'me').length - n0 }; });
  ok(echo.me === 1, 'the line said back (' + JSON.stringify(echo.line) + ') files no turn of its own: ' + echo.me + ' turn(s)');

  g('NEVER · safety, venting, typed, a greeting, a cancel');
  ok(await ready(p), 'the microphone is live');
  const vent = await turn(p, 'I just need to vent about my boss today.');
  ok(vent.ack == null, 'venting is listened to, no acknowledgement: ' + JSON.stringify(vent));
  await p.evaluate(() => { SRC_VENT = false; SRC_LISTEN_PAUSE = false; });
  ok(await ready(p), 'the microphone is live');
  const greet = await turn(p, 'hello');
  ok(greet.ack == null, 'a greeting has its own short answer, no acknowledgement: ' + JSON.stringify(greet));
  ok(await ready(p), 'the microphone is live');
  for (const [t, why] of [['We drove all night to see him in the hospital and the roads were empty and I held the phone the whole way there, and my dad died before we got to him.', 'hurt'],
    ['We drove all night to see the house and the roads were empty and I held the map the whole way there, and we got to the gate and I got out and then', 'open']]) {
    const x = await p.evaluate(w => { SRC_NOD.at = 0; return SRC_NOD.why[w] || 0; }, why), r = await turn(p, t);
    /* 1 January: a hurt may get one quiet sound and nothing else; a sentence left open gets nothing until its
       own pause has run out */
    ok(await p.evaluate(w => SRC_NOD.why[w] || 0, why) > x && (why === 'hurt' ? r.ack == null || ['Hmm.', 'I\u2019m with you.'].includes(r.line) : r.ack == null || r.ack >= 3980),
      why + ': a long telling that ends on it is not acknowledged as a plain one is: ' + JSON.stringify(r));
    ok(await ready(p), 'the microphone is live'); }
  /* 22 December ruling (b301dbf06): a short answer is not nodded at, because a person says nothing there. */
  const brief = await turn(p, 'My sister called and I let it ring.');
  /* 1 January, OVERRIDES: a short turn whose reply is late is not left in silence either */
  ok(brief.ack != null && brief.ack >= 1200 && brief.ack - (brief.landed || 0) <= 1500 + cost, 'a short turn gets its one small sound by 1.5 s while the reply is out: ' + JSON.stringify(brief));
  ok(await ready(p), 'the microphone is live');
  const cut = await p.evaluate(async () => {
    SRC_NOD.at = 0; __mic.say('The drive home felt longer than it ever has, every red light stretched out and I kept counting the songs on the radio while the same three came round again the whole way back.');
    for (let i = 0; i < 500 && !SRC_NOD.el; i++) await new Promise(r => setTimeout(r, 10));
    const was = !!SRC_NOD.el, el = SRC_NOD.el; stMic();
    await new Promise(r => setTimeout(r, 60));
    return { was, el: !!SRC_NOD.el, paused: el ? el.paused : null, listen: ST_LISTEN }; });
  ok(cut.was && !cut.el && cut.paused === true && !cut.listen, 'Talk pressed off stops the acknowledgement at once: ' + JSON.stringify(cut));
  const typed = await p.evaluate(async () => {
    const played = window.__played.length; SRC_NOD.at = 0;
    stType(); const cin = document.getElementById('stcin') || document.getElementById('sttext');
    if (document.getElementById('stcin')) { SRC_CDRAFT = 'I typed this one out because the room was loud.'; cin.value = SRC_CDRAFT; srcChatSend(); }
    else srcTurnCommit('I typed this one out because the room was loud.');
    await new Promise(r => setTimeout(r, 200));
    return window.__played.slice(played).filter(x => x.ack).length; });
  ok(typed === 0, 'a typed turn is not acknowledged: ' + typed);
  await p.cx.close();

  const s = await open(browser);
  const B64 = wav(0.9, 0.25).toString('base64');
  await s.evaluate(b64 => { const u = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    srcVoiceKeepPut('Got it.', 'peer_brief', new Blob([u], { type: 'audio/wav' })); }, B64);
  await s.evaluate(() => stMic());
  await warm(s); ok(await ready(s), 'a fresh page, the microphone is live');
  await s.waitForFunction(() => !SRC_NOD.loading, null, { timeout: 15000 }).catch(() => {});
  ok(!s.voiced.some(v => v.text === 'Got it.') && s.voiced.some(v => v.text === 'Yeah.'),
    'a line already in the visit\'s keep is not fetched, the others are: ' + JSON.stringify(s.voiced.map(v => v.text)));
  const safe = await turn(s, 'I want to kill myself tonight.');
  const firstVoice = await s.evaluate(() => SRC_VOICE.said);
  ok(safe.ack == null && safe.first === false, 'a safety turn: no acknowledgement, the safety line is the first voice: ' + JSON.stringify(safe));
  ok(/988|crisis|help|emergency|safe/i.test(firstVoice || ''), 'and the line spoken is the safety line: ' + JSON.stringify(String(firstVoice).slice(0, 80)));
  await s.waitForTimeout(400);
  const after = await turn(s, 'My boss yelled at me in front of everyone today.');
  ok(after.ack == null, 'and nothing is acknowledged while the safety door stands: ' + JSON.stringify(after));
  ok(!s.errs.length, 'no page errors: ' + s.errs.slice(0, 2).join(' | '));
  await s.cx.close();

  g('EARLY · an interim that never finalises lands as a turn, and its final neither repeats nor loses words');
  const e = await open(browser);
  await e.evaluate(() => stMic()); await warm(e); ok(await ready(e), 'the microphone is live');
  const early = await e.evaluate(async () => {
    SRC_NOD.at = 0; const me = () => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t);
    const n0 = me().length;
    /* THIS RUNNER'S OWN TIMER, see playCost: the same wait on an idle
       timer in this page, so how late a timer fires here is measured and
       not guessed. CI measured 2239 ms against a flat 1500 + 600. */
    const wait = typeof ST_EARLY_MS === 'number' ? ST_EARLY_MS : 1500;
    const c0 = performance.now(); await new Promise(r => setTimeout(r, wait)); const late = Math.max(0, performance.now() - c0 - wait);
    __mic.interim('my boss yelled'); await new Promise(r => setTimeout(r, 150));
    /* the turn lands at srcTurnCommit, stamped there and not polled for;
       tA is after the interim's own result has been handled, which is
       when the page's wait starts, and tB before it, so "never early" is
       read from the last change and "not late" from the page's own start */
    const commit = srcTurnCommit; let at = null;
    window.srcTurnCommit = function () { if (at == null) at = performance.now(); return commit.apply(this, arguments); };
    const tB = performance.now(); __mic.interim('my boss yelled at me in the meeting'); const tA = performance.now();
    const deadline = tA + wait + 10000;
    while (at == null && performance.now() < deadline) await new Promise(r => setTimeout(r, 20));
    window.srcTurnCommit = commit;
    const one = me().slice(n0); const sample = SRC_TIMING.active || SRC_TIMING.samples[SRC_TIMING.samples.length - 1];
    __mic.final('my boss yelled at me in the meeting'); await new Promise(r => setTimeout(r, 100));
    const two = me().slice(n0);
    return { fromChange: at == null ? null : Math.round(at - tB), fromStart: at == null ? null : Math.round(at - tA), late: Math.round(late),
      handled: Math.round(tA - tB), one, two, early: !!(sample && sample.early), wait: typeof ST_EARLY_MS === 'number' ? ST_EARLY_MS : null }; });
  ok(early.wait != null && early.fromChange != null && early.fromChange >= early.wait && early.fromStart <= early.wait + early.late + 300,
    'a held interim lands ' + early.fromChange + ' ms after the last word changed, never before ST_EARLY_MS ' + early.wait + ', and ' + early.fromStart +
    ' ms after the page began waiting, under ' + early.wait + ' plus this runner\'s measured ' + early.late + ' ms of timer lateness plus 300 (the result itself took ' + early.handled + ' ms), not when a final comes');
  ok(early.one.length === 1 && early.one[0] === 'my boss yelled at me in the meeting' && early.early, 'it lands as the person\'s turn, marked early in the timing ring: ' + JSON.stringify(early.one));
  ok(early.two.length === 1, 'its late final repeats nothing: ' + JSON.stringify(early.two));
  ok(await ready(e), 'the microphone is live');
  /* 24 December: words that land while the reply to the last turn is on its way belong to that turn (srcTurnMore,
     tests/talkjudge.js), so each of these starts once the one before it has been answered */
  const over = () => e.waitForFunction(() => !SRC_MODEL.pending && !SRC_VOICE.pendingPeer && !SRC_VOICE.heldPeer && !SRC_VOICE.el && !SRC_VOICE.tail && !ST_HUSH && __mic.live(), null, { timeout: 20000 }).catch(() => {});
  await over(); await e.waitForTimeout(1600); await over();
  const more = await e.evaluate(async () => {
    const me = () => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t); const n0 = me().length;
    __mic.interim('and then I walked'); await new Promise(r => setTimeout(r, ST_EARLY_MS + 250));
    __mic.interim('and then I walked out of the room'); __mic.final('and then I walked out of the room');
    await new Promise(r => setTimeout(r, 100)); return me().slice(n0); });
  /* CHANGED 22 December, commit 782833b9c (the AI director's finding on the safety read): a tail after an early take
     is joined onto that turn (srcTurnJoin, via srcTurnTail) and read whole, where it used to land as a second turn.
     What is held is the same: none of the words lost, and now no second turn and one request. */
  ok(more.length === 1 && more[0] === 'and then I walked out of the room', 'words said after an early turn are joined onto it whole, none lost and no second turn: ' + JSON.stringify(more));
  await over(); await e.waitForTimeout(1600); await over();
  const held = await e.evaluate(async () => {
    const me = () => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t); const n0 = me().length;
    __mic.interim('I was thinking about what happened with my'); await new Promise(r => setTimeout(r, ST_EARLY_MS + 400));
    const mid = me().length - n0; __mic.final('I was thinking about what happened with my boss');
    await new Promise(r => setTimeout(r, 100)); return { mid, after: me().slice(n0) }; });
  ok(held.mid === 0 && held.after.length === 1 && held.after[0] === 'I was thinking about what happened with my boss',
    'a sentence left open on "my" waits for its final however long the pause, and lands whole: ' + JSON.stringify(held));
  await over(); await e.waitForTimeout(1600); await over();
  const fast = await e.evaluate(async () => {
    const me = () => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t); const n0 = me().length;
    __mic.interim('it was'); await new Promise(r => setTimeout(r, 100)); __mic.final('it was a long day at work');
    await new Promise(r => setTimeout(r, ST_EARLY_MS + 200)); return me().slice(n0); });
  ok(fast.length === 1 && fast[0] === 'it was a long day at work', 'a final that comes in time is the turn, exactly as before: ' + JSON.stringify(fast));
  ok(!e.errs.length, 'no page errors: ' + e.errs.slice(0, 2).join(' | '));

  g('CACHE · a second visit holds the clips and fetches none');
  await e.waitForFunction(() => !SRC_NOD.loading, null, { timeout: 15000 }).catch(() => {});
  const ecx = e.cx; await e.close();
  const c2 = await open(browser, { cx: ecx });
  await c2.evaluate(() => stMic()); ok(await warm(c2), 'the clips are ready on the second visit');
  await c2.waitForTimeout(1800);
  const LINES2 = await c2.evaluate(() => SRC_NOD_LINES);
  ok(!c2.voiced.some(v => LINES2.includes(v.text)), 'no acknowledgement is fetched again: ' + JSON.stringify(c2.voiced.map(v => v.text)));
  ok(!c2.errs.length, 'no page errors: ' + c2.errs.slice(0, 2).join(' | '));
  await ecx.close();

  await browser.close();
  /* the shape tools/floors.js reads; "65 of 65 passed" was no summary to
     it, and CI failed the gate on that alone after every check passed */
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exitCode = 1; });
