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

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST: on main's
   8d99b53ab build it fails at ACK, by name, because there is nothing to say.

        NODE_PATH=<playwright> node tests/talkack.js
        ATUNED_FILE=other.html node tests/talkack.js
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
    await new Promise(z => setTimeout(z, 1500));
    return r.fulfill({ status: 502, headers: JSONH, body: JSON.stringify({ code: 'upstream' }) }).catch(() => {}); });
  if (!opt.cx) { await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
    await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; }); }
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.cx = cx; p.voiced = voiced;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    setTab(TAB.STORY); render(); });
  await p.waitForTimeout(300);
  return p;
}
const ready = p => p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail && !(window.SRC_NOD && SRC_NOD.el),
  null, { timeout: 15000 }).then(() => true, () => false);
const warm = p => p.waitForFunction(() => window.SRC_NOD && SRC_NOD.clips && SRC_NOD.clips.some(Boolean), null, { timeout: 15000 }).then(() => true, () => false);
const quiet = p => p.evaluate(() => { if (window.SRC_NOD) SRC_NOD.at = 0; });
/* one spoken turn: when it landed, when the acknowledgement and the reply
   first sounded, and which line was said */
async function turn(p, text) {
  await quiet(p);
  return p.evaluate(async text => {
    const before = window.__played.length, log0 = window.SRC_NOD ? SRC_NOD.log.length : 0;
    const t0 = performance.now(); __mic.say(text);
    const deadline = t0 + 9000;
    while (performance.now() < deadline) {
      const ps = window.__played.slice(before);
      if (ps.some(x => !x.ack)) break;
      await new Promise(r => setTimeout(r, 20)); }
    const ps = window.__played.slice(before), ack = ps.find(x => x.ack), reply = ps.find(x => !x.ack);
    return { ack: ack ? Math.round(ack.t - t0) : null, reply: reply ? Math.round(reply.t - t0) : null,
      line: window.SRC_NOD && SRC_NOD.log.length > log0 ? SRC_NOD.log[SRC_NOD.log.length - 1] : null, first: ps.length ? ps[0].ack : null,
      row: (SRC_CHAT.filter(r => r.w === 'src').pop() || {}).q || null }; }, text);
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('ACK · a spoken turn is acknowledged from audio already on the page');
  const p = await open(browser);
  const has = await p.evaluate(() => typeof SRC_NOD_LINES !== 'undefined' && typeof srcNodSay === 'function');
  ok(has, 'the acknowledgement exists on this build (SRC_NOD_LINES, srcNodSay)');
  if (!has) { await browser.close(); console.log('\n' + (n - fails.length) + ' of ' + n + ' passed'); console.log('FAILED:\n  ' + fails.join('\n  ')); process.exitCode = 1; return; }
  await p.evaluate(() => stMic());
  ok(await warm(p), 'the clips are ready before the first turn, read off the voice route once');
  ok(await ready(p), 'the greeting is over and the microphone is back');
  const fetched = p.voiced.length;
  const SENT = ['My boss yelled at me in front of everyone today.', 'I felt my chest go tight and hot all afternoon.',
    'I keep thinking about what I should have said back.', 'Then I drove home and could not stop shaking.',
    'My sister called and I did not pick up the phone.', 'I lay awake most of the night going over it.'];
  const runs = [];
  for (const s of SENT) { ok(await ready(p), 'the microphone is live for: ' + s.slice(0, 30)); runs.push(await turn(p, s)); }
  runs.forEach((r, i) => ok(r.ack != null && r.ack < 300, 'turn ' + (i + 1) + ': the acknowledgement sounds ' + r.ack + ' ms after the turn lands (under 300)'));
  runs.forEach((r, i) => ok(r.first === true && r.reply != null && r.reply > r.ack, 'turn ' + (i + 1) + ': it is the first sound, and the reply follows at ' + r.reply + ' ms'));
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
    const src = [srcNodSay, srcNodPick, srcNodWarm, srcNodMount, srcNodStop].map(f => String(f)).join('\n');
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
    __mic.say('And now I am telling you about the meeting.');
    for (let i = 0; i < 50 && !SRC_NOD.el; i++) await new Promise(r => setTimeout(r, 10));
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
  const cut = await p.evaluate(async () => {
    SRC_NOD.at = 0; __mic.say('The drive home felt longer than it ever has.');
    for (let i = 0; i < 50 && !SRC_NOD.el; i++) await new Promise(r => setTimeout(r, 10));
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
    __mic.interim('my boss yelled'); await new Promise(r => setTimeout(r, 150));
    const t0 = performance.now(); __mic.interim('my boss yelled at me in the meeting');
    let landed = null;
    for (let i = 0; i < 300; i++) { if (me().length > n0) { landed = performance.now() - t0; break; } await new Promise(r => setTimeout(r, 10)); }
    const one = me().slice(n0); const sample = SRC_TIMING.active || SRC_TIMING.samples[SRC_TIMING.samples.length - 1];
    __mic.final('my boss yelled at me in the meeting'); await new Promise(r => setTimeout(r, 100));
    const two = me().slice(n0);
    return { landed: landed == null ? null : Math.round(landed), one, two, early: !!(sample && sample.early), wait: typeof ST_EARLY_MS === 'number' ? ST_EARLY_MS : null }; });
  ok(early.wait != null && early.landed != null && early.landed < early.wait + 600 && early.landed >= early.wait,
    'a held interim lands ' + early.landed + ' ms after the last word changed (ST_EARLY_MS ' + early.wait + '), not when a final comes');
  ok(early.one.length === 1 && early.one[0] === 'my boss yelled at me in the meeting' && early.early, 'it lands as the person\'s turn, marked early in the timing ring: ' + JSON.stringify(early.one));
  ok(early.two.length === 1, 'its late final repeats nothing: ' + JSON.stringify(early.two));
  ok(await ready(e), 'the microphone is live');
  const more = await e.evaluate(async () => {
    const me = () => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t); const n0 = me().length;
    __mic.interim('and then I walked'); await new Promise(r => setTimeout(r, ST_EARLY_MS + 250));
    __mic.interim('and then I walked out of the room'); __mic.final('and then I walked out of the room');
    await new Promise(r => setTimeout(r, 100)); return me().slice(n0); });
  ok(more.length === 2 && more[0] === 'and then I walked' && more[1] === 'out of the room', 'words said after an early turn land as the next turn, none lost: ' + JSON.stringify(more));
  const held = await e.evaluate(async () => {
    const me = () => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t); const n0 = me().length;
    __mic.interim('I was thinking about what happened with my'); await new Promise(r => setTimeout(r, ST_EARLY_MS + 400));
    const mid = me().length - n0; __mic.final('I was thinking about what happened with my boss');
    await new Promise(r => setTimeout(r, 100)); return { mid, after: me().slice(n0) }; });
  ok(held.mid === 0 && held.after.length === 1 && held.after[0] === 'I was thinking about what happened with my boss',
    'a sentence left open on "my" waits for its final however long the pause, and lands whole: ' + JSON.stringify(held));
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
  console.log('\n' + (n - fails.length) + ' of ' + n + ' passed');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exitCode = 1; });
