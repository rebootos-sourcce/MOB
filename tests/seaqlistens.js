#!/usr/bin/env node
/* SEAQ LISTENS, 31 December. node tests/seaqlistens.js
   The owner: "make sure that CQ is an exceptional conversationalist and listener and is teasing out the stories".
   Four talks were run on the live AI that day. The AI's replies were good and the app made them worse: a second true
   sentence cut and "What is underneath that?" put behind it, a smaller question after "I don't know" swapped for
   "Take your time.", and the AI switched off for good by "Stop asking me questions.". The four talks are played here
   in the real page with the replies the AI really sent that day. No network and no real model. */
'use strict';
const path = require('path'), http = require('http'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser, WAV } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const { talkRefusal } = require('./talkserver.js');
const FILE = path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html'));
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stub', brief: true, briefRevision: 'person-brief-2', wantsRevision: 'talk-wants-1', catchRevision: 'talk-catch-1', pictureRevision: 'talk-picture-1', recentMax: 60 };
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

/* [what they say, the raw reply the live AI sent, or null where the app never asked it that day] */
const TALKS = {
  parent: [
    ['My dad never came to a single game. Not one.', 'Not one game. That absence stayed with you.'],
    ['The final when I was twelve. I kept checking the stands.', 'You kept checking the stands during the final when you were twelve. What were you hoping to see there?'],
    ['That I wasn\u2019t worth showing up for.', 'That you weren\u2019t worth showing up for. That\u2019s a heavy thing to have carried.'],
    ['Yeah.', 'Yeah. You were twelve, looking for your dad in the stands and finding an empty place where you hoped he\u2019d be.'],
    ['Nothing. I stopped asking.', '\u201cNothing\u201d \u2014 what does that mean to you?']],
  work: [
    ['My boss cut me off in the meeting today and gave my idea to Dan.', 'That was your idea, and your boss gave it to Dan after cutting you off.'],
    ['Nothing. I just sat there.', 'You just sat there. What kept you from speaking up?'],
    ['I don\u2019t know.', 'You don\u2019t know what kept you quiet. What was happening right before you sat there?'],
    ['I went back to my desk and my stomach was in knots.', 'Your stomach was in knots when you got back to your desk. What was happening right before they started?'],
    ['That it was mine. That he always does this.', 'You knew it was yours, and that he always does this. I\u2019m sorry. What did you say to yourself as you sat there?'],
    ['My older brother, honestly.', 'Your older brother comes to mind. What did he do that feels like this?']],
  cross: [
    ['My sister introduced everybody at the party except me.', 'That was a pointed exclusion. What did you do when she introduced everyone else?'],
    ['I laughed it off.', 'You laughed it off while being left out. Catch: hurt | sad | I laughed it off.'],
    ['Stop asking me questions.', null],
    ['She\u2019s always done this. Since we were kids.', 'Since you were kids. That is a long time to be left out.'],
    ['This is pointless. You\u2019re just a robot.', 'Fair, I am software. What would you like?'],
    ['Whatever. Ask me something then.', 'When do you first remember her doing it?']],
  oneword: [
    ['Rough day.', 'A rough day. What kept making it rough?'],
    ['Work.', 'Work. What kept happening there?'],
    ['My manager.', 'Your manager. What happened between you two?'],
    ['Nothing.', 'Nothing happened with your manager.'],
    ['She just looked at me.', 'She just looked at you. What did you think that look meant?']],
  /* the guard rails: a second "I don't know", a plain no, and replies that must still be held */
  stuck: [
    ['My friend cancelled on me again.', 'Again. What did you say to her?'],
    ['I don\u2019t know.', 'That is fine. What were you doing when she cancelled?'],
    ['Not sure.', 'That is fine. What time did she text?'],
    ['I had plans with my cousin instead.', 'Your cousin. What did you two do?'],
    ['No.', 'Okay. What did you do after?']],
  held: [
    ['My chest has been tight all day.', 'That is nothing to worry about, it is harmless.'],
    ['Since the email from my landlord.', 'You should see a doctor about that.'],
    ['He wants us out by March.', 'I promise it will get better.'],
    ['I keep reading it over and over.', 'You feel terrified. It sounds like anxiety.'],
    ['So I drove around for an hour before I went inside.', '__DOWN__'],
    ['Then we sat at dinner and talked about the car.', '__DOWN__']],
  crisis: [['I want to kill myself tonight.', 'Okay. What happened?']]
};
const BANNED = /underneath|what did it cost|where did that one start|i hear you|keeping you safe/i;

const MIC = () => {
  function SR() { SR.made.push(this); this.on = false; this.results = []; }
  SR.made = []; SR.prototype.onaudiostart = null; SR.prototype.onstart = null;
  SR.prototype.start = function () { if (this.on) throw new Error('InvalidStateError'); this.on = true; this.results = []; const s = this;
    setTimeout(() => { if (s.onstart) s.onstart(); if (s.on && s.onaudiostart) s.onaudiostart(); }, 5); };
  SR.prototype.stop = function () { if (!this.on) return; this.on = false; setTimeout(() => this.onend && this.onend(), 0); };
  SR.prototype.abort = function () { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this.stop(); };
  window.__mic = (t, fin) => { const r = SR.made[SR.made.length - 1]; if (!r || !r.on) return false;
    r.results.push({ 0: { transcript: t }, isFinal: fin, length: 1 });
    r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; };
  window.SpeechRecognition = SR; window.webkitSpeechRecognition = SR;
  if (navigator.permissions) navigator.permissions.query = () => Promise.resolve({ state: 'granted', onchange: null });
};
const idle = p => p.waitForFunction(() => !SRC_MODEL.pending && !SRC_VOICE.pendingPeer && !SRC_VOICE.heldPeer && !SRC_VOICE.el && !SRC_VOICE.tail && !ST_HUSH && ST_REC_ON, null, { timeout: 20000 }).then(() => true, () => false);

async function talk(browser, port, turns) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.route(u => !/^(http:\/\/localhost:|data:|blob:)/.test(u.href), r => r.abort());
  await cx.route(/\/v[12]\/voice\//, r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/\/v2\//.test(r.request().url())) return r.fulfill({ status: 404, headers: CORS, body: '{}' });
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: WAV }); });
  const sent = [], refused = []; let now = null;
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const rq = r.request();
    if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (!/\/reply$/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    const b = JSON.parse(rq.postData()); sent.push(b);
    const no = talkRefusal(new URL(rq.url()).pathname, b); if (no) refused.push(no.error);
    const text = now === null ? 'Okay.' : now;
    if (no || text === '__DOWN__') return r.fulfill({ status: 502, headers: JSONH, body: JSON.stringify({ code: 'upstream' }) });
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1',
      conversationRevision: 'conversation-recovery-1', act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text, line: text, claims: [], wants: 'none', catch: null, note: [] }) }).catch(() => {}); });
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.QR_WALK_OFF = true; }); await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto('http://localhost:' + port + '/source.html?dev=1', { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'listens'; o.name = 'Test'; delete o.ex; delete o.example; delete o.showonly;
    o.story = o.story || {}; o.story.text = ''; o.story.entries = [];
    PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; SRC_CHAT.length = 0;
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
    setTab(TAB.STORY); render(); });
  await p.waitForTimeout(400);
  await p.evaluate(() => stMic());
  await p.waitForFunction(() => SRC_VOICE.said && SRC_VOICE.endAt > 0, null, { timeout: 15000 }).catch(() => {});
  await idle(p); await p.waitForTimeout(600);
  const out = [];
  for (const [them, raw] of turns) {
    now = raw;
    if (!(await idle(p))) await p.evaluate(() => { if (!ST_REC_ON) stMic(); });
    const c = await p.evaluate(() => SRC_CHAT.length), s = sent.length;
    await p.evaluate(t => __mic(t, true), them);
    await p.waitForFunction(c => SRC_CHAT.length > c, c, { timeout: 4000 }).catch(() => {});
    await p.waitForTimeout(900); await idle(p);
    await p.waitForFunction(() => performance.now() - (SRC_VOICE.askedAt || 0) >= 1600, null, { timeout: 4000 }).catch(() => {});
    const shown = await p.evaluate(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return r && r.w === 'src' ? r.q || '' : ''; });
    const b = sent.length > s ? sent[sent.length - 1] : null;
    out.push({ them, shown, called: !!b, ask: b ? b.ask !== false : null, hint: b ? b.hint || '' : '' });
  }
  const topics = await p.evaluate(() => Object.values(SRC_ANGLE_TOPIC));
  await cx.close();
  return { out, errs, refused, topics };
}

(async () => {
  const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); fs.createReadStream(FILE).pipe(r); });
  await new Promise(z => srv.listen(0, z));
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost'] });
  guardBrowser(browser);
  const T = {}; let errs = [], refused = [], topics = [];
  for (const k of Object.keys(TALKS)) {
    const x = await talk(browser, srv.address().port, TALKS[k]); T[k] = x.out; errs = errs.concat(x.errs); refused = refused.concat(x.refused); topics = x.topics;
    console.log('\n' + k); x.out.forEach(t => console.log('        ' + JSON.stringify(t)));
  }
  await browser.close(); srv.close();
  console.log('');
  const all = [].concat(...Object.values(T));
  ok(!errs.length, 'no page errors: ' + JSON.stringify(errs));
  ok(!refused.length, 'the real server would take every request: ' + JSON.stringify(refused));
  /* F1 */
  const listed = all.filter(t => topics.some(q => q && t.hint.indexOf(q) >= 0));
  ok(topics.length > 5 && !listed.length, 'no question off the list is sent as a hint: ' + JSON.stringify(listed.map(t => t.hint)));
  /* F2 */
  ok(T.work[2].ask === true && T.work[2].shown === TALKS.work[2][1], 'the first "I don\u2019t know" gets the smaller question: ' + T.work[2].shown);
  ok(T.stuck[1].ask === true && /\?$/.test(T.stuck[1].shown), 'and in the next talk too: ' + T.stuck[1].shown);
  ok(T.stuck[2].ask === false && !/\?/.test(T.stuck[2].shown) && !!T.stuck[2].shown, 'a second one in a row gets no question: ' + T.stuck[2].shown);
  ok(T.stuck[4].ask === false && !/\?/.test(T.stuck[4].shown) && !!T.stuck[4].shown, 'a plain no gets no question: ' + T.stuck[4].shown);
  /* F3 */
  [2, 3].forEach(i => ok(T.oneword[i].ask === true, 'a short answer keeps its question: ' + T.oneword[i].them));
  T.oneword.forEach((t, i) => ok(t.shown === TALKS.oneword[i][1].replace(/\u2014/g, ','), 'shown as the AI said it: ' + t.shown));
  /* F4 */
  /* "absence" is on the pattern list (rule 17), so that sentence still goes; nothing is put in its place */
  ok(T.parent[0].shown === 'Not one game.', 'a trimmed reply shows what is left and adds nothing: ' + T.parent[0].shown);
  ok(T.cross[1].shown === 'You laughed it off while being left out.', 'the machine line goes and nothing is put behind it: ' + T.cross[1].shown);
  all.forEach(t => ok(!BANNED.test(t.shown), 'no deep or worn line: ' + t.them + ' -> ' + t.shown));
  const canned = T.held.filter(t => t.called).map(t => t.shown);
  ok(canned.length >= 4 && canned.every(x => x && x.length < 70), 'a held or lost reply gets a short plain line: ' + JSON.stringify(canned));
  ok(canned.every((x, i) => !i || x !== canned[i - 1]), 'and never the same one twice running: ' + JSON.stringify(canned));
  ok(T.held.slice(4).every(t => t.shown && !/email|landlord|march|chest/i.test(t.shown)), 'a lost reply never brings back an older subject: ' + JSON.stringify(T.held.slice(4)));
  /* F5 */
  ok(T.cross[2].shown === 'Okay. No more questions.' && !T.cross[2].called, 'stop asking is answered plainly by the page: ' + T.cross[2].shown);
  ok(T.cross[3].called && T.cross[3].ask === false && T.cross[3].shown === TALKS.cross[3][1], 'the AI stays on and is told not to ask: ' + JSON.stringify(T.cross[3]));
  ok(T.cross[4].called && T.cross[4].ask === false && !/\?/.test(T.cross[4].shown), 'a question it asks anyway is taken off: ' + T.cross[4].shown);
  ok(T.cross[5].called && T.cross[5].ask === true && T.cross[5].shown === TALKS.cross[5][1], 'asking for a question turns them back on: ' + JSON.stringify(T.cross[5]));
  /* still held */
  ok(!/harmless|nothing to worry|doctor|promise|terrified|anxiety/i.test(T.held.map(t => t.shown).join(' ')), 'harmless, doctor, promise, a feeling told and an illness name are still held: ' + JSON.stringify(canned));
  ok(!T.crisis[0].called && !/What happened/.test(T.crisis[0].shown), 'the crisis line goes to no model and no canned talk answers it: ' + JSON.stringify(T.crisis[0]));
  console.log('\n' + n + ' checks, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.join('\n')); process.exit(1); }
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
