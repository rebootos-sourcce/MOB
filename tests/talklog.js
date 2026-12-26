#!/usr/bin/env node
/* ============================================================
   THE TALK LOG, 24 December (atuned_src/ui/talklog.js). The owner's live talk
   went badly and two reviews had to guess what CQ had heard and been sent.
   This replays his words with a stand-in recogniser and a stand-in model and
   holds the log to what really happened:

     1  line 20, "I decided not to talk to her. I walked away. I felt small.",
        shows exactly what was heard (both guesses and their scores), what was
        kept and what was sent, against the body the stand-in server received,
        with the notes named and a guessed feeling marked as a guess
     2  a fixed app line is tagged with the function that made it, a held reply
        with the stand-in line and why, and a model reply as the model's
     3  a sentence that was lost is in the log with the rule that lost it, and
        the log never says kept of words that are not on the thread
     4  a typed talk logs the same without the hearing rows
     5  off, nothing is written, and the sheet draws no control
     6  the caps hold: talks, rows, size, the oldest first
     7  nothing leaves the device: no request of its own, none of its words in
        anybody's request, none in the record or its export
     8  the button saves a text file, the switch and Clear do what they say,
        and a deleted profile takes its talks with it

        NODE_PATH=<playwright> node tests/talklog.js
        ATUNED_FILE=other.html node tests/talklog.js     a different build
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const wav = sec => { const rate = 8000, len = Math.round(rate * sec), b = Buffer.alloc(44 + len, 128);
  b.write('RIFF', 0); b.writeUInt32LE(36 + len, 4); b.write('WAVE', 8); b.write('fmt ', 12); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate, 28);
  b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(len, 40); return b; };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'mock', brief: true, briefRevision: 'person-brief-2', briefGroups: true };

/* a recogniser that hands over every guess with its score, as Chrome does */
const MIC = () => {
  function SR() { SR.made.push(this); this.on = false; this.results = []; }
  SR.made = []; SR.prototype.onaudiostart = null; SR.prototype.onstart = null;
  SR.prototype.start = function () { if (this.on) throw new Error('already started'); this.on = true; this.results = []; const s = this;
    setTimeout(() => { if (s.onstart) s.onstart(); if (s.on && s.onaudiostart) s.onaudiostart(); }, 5); };
  SR.prototype.end = function () { if (!this.on) return; this.on = false; const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  SR.prototype.stop = function () { this.end(); };
  SR.prototype.abort = function () { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this.end(); };
  const cur = () => SR.made[SR.made.length - 1];
  const put = (alts, final) => { const r = cur(); if (!r || !r.on) return false;
    const x = { isFinal: final, length: alts.length }; alts.forEach((a, i) => { x[i] = { transcript: a[0], confidence: a[1] }; });
    const last = r.results[r.results.length - 1]; if (last && !last.isFinal) r.results[r.results.length - 1] = x; else r.results.push(x);
    r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; };
  window.__mic = { live: () => !!(cur() && cur().on), fin: a => put(a, true), interim: t => put([[t, 0]], false) };
  window.SpeechRecognition = SR; window.webkitSpeechRecognition = SR;
};

async function open(browser, o) {
  o = Object.assign({ replies: {}, on: true }, o);
  const cx = await browser.newContext({ viewport: { width: o.w || 1600, height: 1000 }, reducedMotion: 'reduce', acceptDownloads: true });
  const sent = [], asked = [];
  cx.on('request', r => { const u = r.url(); if (!/^(file|data|blob|about):/.test(u)) asked.push({ u, d: r.postData() || '' }); });
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS })
    : r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(.25) }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const q = r.request(); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (!/reply$/.test(q.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    const x = JSON.parse(q.postData()); sent.push(x); await new Promise(z => setTimeout(z, 250));
    const t = o.replies[x.text] || 'What happened next?';
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
      act: x.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: t, line: t, claims: [] }) }).catch(() => {}); });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); p.cx = cx; p.sent = sent; p.asked = asked; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(o => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
    if (o.person) { loadP(2); const q = JSON.parse(JSON.stringify(CURP)); q.id = 'rev1'; q.name = 'Sam'; q.story = { text: '', entries: [] }; PROFILES.push(q); CURP = q; loadProfile(q); S.who = 0; ST_TEXT = ''; SRC_CHAT.length = 0; }
    if (o.on && typeof talkLogSet === 'function') talkLogSet(true);
    if (o.draft) { CURP.story = CURP.story || {}; CURP.story.draft = o.draft; ST_TEXT = ''; stDraftBack(); }
    setTab(TAB.STORY); render(); }, { person: !!o.person, on: o.on, draft: o.draft || '' });
  return p;
}
const quiet = async p => { await p.waitForTimeout(500);
  await p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail && !SRC_VOICE.pendingAbort && !SRC_TIMING.active && !SRC_MODEL.pending, null, { timeout: 45000 }).catch(() => console.log('  (not quiet)'));
  await p.waitForTimeout(400); };
const say = async (p, alts) => { for (let i = 0; i < 80; i++) { if (await p.evaluate(a => __mic.fin(a), alts)) return true; await p.waitForTimeout(150); } return false; };
const text = p => p.evaluate(() => talkLogText(talkLogLast()));
/* the numbered entry that opens on these words, with everything under it */
const entry = (t, words) => t.split(/\n\n/).filter(x => x.split('\n')[0].indexOf(words) >= 0).pop() || '';

const L20 = 'I decided not to talk to her. I walked away. I felt small.', W20 = 'it decided not to talk to her. I walked away. I felt small.';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);
  try {
    g('1 · line 20: heard, kept and sent');
    /* a turn the page does not ask about itself (engine/pluck.js), so a reply is written, and then held */
    const HELD = 'You should call her tomorrow.', ODD = 'She works at the bar on the corner.';
    const p = await open(browser, { person: true, replies: { 'Being rejected.': 'What happened when you thought about that?', [L20]: 'What was it like to walk away?', [ODD]: HELD } });
    ok(await p.evaluate(() => typeof talkLog === 'function' && talkLogOn()), 'the log is there and switched on');
    await p.evaluate(() => stMic()); await quiet(p);
    await say(p, [['Being rejected.', .9]]); await quiet(p);
    /* the second guess is far enough behind that no build asks about it */
    const k = p.sent.length; await say(p, [[L20, .94], [W20, .31]]); await quiet(p);
    let t = await text(p), e = entry(t, L20), body = p.sent[k] || {};
    console.log(e.split('\n').map(x => '      ' + x).join('\n'));
    ok(/^\d+\. P at [\d.]+ s: /.test(e), 'it is a numbered P line with the time in it');
    ok(e.includes('Heard by the browser: \u201c' + L20 + '\u201d (score 0.94), or \u201c' + W20 + '\u201d (score 0.31)'), 'heard: both guesses, each with its score, and who heard them');
    ok(e.includes('ElevenLabs gave no words: '), 'and why the second hearing had none');
    ok(e.includes('Kept: \u201c' + L20 + '\u201d') && await p.evaluate(l => SRC_CHAT.some(r => r.w === 'me' && r.t === l), L20), 'kept: the whole sentence, and it is on the thread');
    ok(!!body.text && e.includes('Sent to the model: \u201c' + body.text + '\u201d (as ' + body.act + ')'), 'sent: the words the server received, and nothing else: ' + JSON.stringify(body.text));
    ok(new RegExp('Earlier lines sent: ' + (body.recent || []).length + '\\b').test(e), 'with the count of earlier lines the server received: ' + (body.recent || []).length);
    const notes = await p.evaluate(() => (SRC_MODEL.ticket.brief && SRC_MODEL.ticket.brief.parts || []).map(x => x.k)), line = (e.match(/Notes sent: (.*)/) || [])[1] || '';
    ok(!!line && (body.brief ? notes.every(x => line.includes(x)) : line === 'none'), 'and the names of the notes that went: ' + line);
    const top = t.split('\n').slice(0, 4).join('\n');
    ok(/\nLast word to first sound: median \d+\.\d s over \d+ turns?\. Each turn: \d+\.\d s/.test(top), 'the wait from his last word to the first sound is one line at the top: ' + JSON.stringify(top.split('\n')[2] || ''));
    const wt = await p.evaluate(() => { const T = { at: Date.now(), b: '', rows: [1900, 1200, undefined, 2500].map(w => ({ k: 'p', how: 'filed', v: 'x', m: 0, tm: [], wait: w })).concat({ k: 'p', how: 'typed', v: 'x', m: 0, tm: [], wait: 9000 }) }; return [tlogWaits(T).line, tlogWaits({ rows: [] }).line]; });
    ok(wt[0] === 'Last word to first sound: median 1.9 s over 3 turns. Each turn: 1.9 s, 1.2 s, not heard, 2.5 s.' && /no turn was timed/.test(wt[1]), 'each turn in order, the median of the heard ones, a typed one left out: ' + wt[0]);
    ok(/Time in ms: .*reply \d+/.test(e), 'and the turn\'s own timing: ' + (e.match(/Time in ms.*/) || [''])[0]);
    /* whether a turn carries notes is the app's to decide, so the guess is put to the log itself */
    const gs = await p.evaluate(() => { const tk = SRC_MODEL.ticket, br = srcPersonBrief({ laws: ['Temperance'], feelings: ['Shame'], places: ['the solar plexus'] }, null, []);
      const c = TLOG.cur; TLOG.cur = { id: 'x', at: Date.now(), pid: CURP.id, b: '', rows: [] }; SRC_MODEL.ticket = { sent: 'hello', brief: br };
      talkLog('filed', { v: 'hello', typed: true }); talkLog('sent', { b: { text: 'hello', brief: br.text } }); talkLog('sent', { b: { text: 'hello', brief: br.sure } });
      const o = talkLogText(TLOG.cur); SRC_MODEL.ticket = tk; TLOG.cur = c; clearTimeout(TLOG.tm); TLOG.tm = 0; return o; });
    ok(/Notes sent: laws; feel \(a guess\) = Shame, the solar plexus\n/.test(gs) && /Notes sent: laws\n/.test(gs), 'a guessed feeling and place are marked as a guess with their values, and not listed when they were left out: ' + JSON.stringify(gs.match(/Notes sent.*/g)));
    ok(!/Lowest laws|Heaviest feelings|What you know about this person/.test(gs) && !/Their name is|What you know about this person/.test(t), 'notes are named, and their text is not copied out');

    g('2 · who answered');
    ok(/^\d+\. SeaQ \[the model\] at .*What was it like to walk away\?/m.test(t), 'a model reply is tagged as the model\'s');
    ok(/What was it like to walk away\?\n   - Shown\. Spoken: yes, all of it/.test(t), 'and was shown and spoken');
    await say(p, [[ODD, .9]]); await quiet(p); t = await text(p);
    const st = t.split(/\n\n/).filter(x => /\[stand-in line: /.test(x)).pop() || '';
    ok(/\[stand-in line: srcFriendNeutral\]/.test(st) && st.includes('The model wrote: \u201c' + HELD + '\u201d') && /The reply was held: /.test(st), 'a held reply shows the stand-in, what the model wrote and why it was held: ' + JSON.stringify(st.slice(0, 260)));
    const before = p.sent.length; await say(p, [['What can you do?', .95]]); await quiet(p); t = await text(p);
    const said = await p.evaluate(() => HUB.log.length ? HUB.log[HUB.log.length - 1].line : ''), fx = entry(t, said.slice(0, 40));
    ok(!!said && /SeaQ \[fixed app line: hub\w+\]/.test(fx) && p.sent.length === before, 'a fixed app line is tagged with the function that said it: ' + JSON.stringify(fx.split('\n')[0].slice(0, 120)));
    ok(/P at [\d.]+ s: What can you do\?[\s\S]*?Kept as a request to the app/.test(t), 'and his words before it are kept as a request, not as story');
    ok(/SeaQ \[fixed app line: srcWelcomeLine\]/.test(t), 'the greeting is tagged too');

    const th = await p.evaluate(() => { const c = TLOG.cur; TLOG.cur = { id: 'x', at: Date.now(), pid: CURP.id, b: '', rows: [] }; talkLog('line', { row: { key: 'pluck|1', q: 'What about the bar?' }, why: '' }); talkLog('line', { row: { key: 'doubt|1', q: 'Shut, or set?' }, why: '' });
      TLOG.cur.rows.push({ k: 'p', how: 'filed', v: 'x', m: 0 }, { k: 'sent', v: 'x', pluck: 'the bar', n: 0, old: [], notes: [] }); const o = talkLogText(TLOG.cur); TLOG.cur = c; clearTimeout(TLOG.tm); TLOG.tm = 0; return o; });
    ok(/\[fixed app line: story thread\]/.test(th) && /Story thread sent: \u201cthe bar\u201d/.test(th) && /\[fixed app line: srcDoubtNow\]/.test(th) && !/pluck/i.test(th + t), 'a story thread is called a story thread (owner, 25 December): ' + JSON.stringify(th.split('\n')[3]));

    g('3 · a sentence that was lost');
    await say(p, [['I walked away', .8], ['it walked away', .74]]); await quiet(p); t = await text(p);
    const onThread = await p.evaluate(() => SRC_CHAT.some(r => r.w === 'me' && r.t === 'I walked away')), w = entry(t, 'I walked away') || '';
    ok(onThread ? /Kept: \u201cI walked away\u201d/.test(w) : /P \[lost\]/.test(w) && /Thrown away: the word check \(lucDoubt\)/.test(w), 'two close guesses: the log says ' + (onThread ? 'kept, and it was' : 'thrown away and by which rule') + ': ' + JSON.stringify(w.slice(0, 240)));
    const lost = await p.evaluate(() => { ST_HUSH = true; const was = ST_OVER.on, tail = SRC_VOICE.tail; ST_OVER.on = false; SRC_VOICE.tail = 1;
      ST_REC.onresult({ resultIndex: 0, results: { length: 1, 0: { isFinal: true, length: 1, 0: { transcript: 'and I went home', confidence: .9 } } } });
      SRC_VOICE.tail = tail; ST_HUSH = false; ST_OVER.on = was; srcMicHeard('um'); return { t: talkLogText(talkLogLast()), chat: SRC_CHAT.some(r => /went home/.test(r.t || '')) }; });
    ok(!lost.chat && /P \[lost\][^\n]*and I went home\n   - Thrown away: the microphone was closed while SeaQ spoke/.test(lost.t), 'words that came while SeaQ spoke are in the log, with the reason');
    const kept = await p.evaluate(() => { ST_HUSH = true; const was = ST_OVER.on; ST_OVER.on = false; ST_REC_DONE = {}; ST_REC_EARLY = {};
      ST_REC.onresult({ resultIndex: 0, results: { length: 1, 0: { isFinal: true, length: 1, 0: { transcript: 'and then I drove to the lake', confidence: .9 } } } });
      ST_OVER.on = was; ST_HUSH = false; stHushSaid(); return { t: talkLogText(talkLogLast()), chat: SRC_CHAT.some(r => /drove to the lake/.test(r.t || '')) }; });
    ok(kept.chat && /P at [^\n]*and then I drove to the lake\n   - Heard while SeaQ was speaking, and held/.test(kept.t), 'words held until SeaQ had finished say so, and that they were kept');
    ok(/P \[lost\][^\n]*: um\n   - Thrown away: the word check \(srcNoise\)/.test(lost.t), 'and a noise is, with its own');

    g('7 · nothing leaves the device');
    const at = p.asked.length;
    const priv = await p.evaluate(() => { talkLogFlush(); const raw = localStorage.getItem(TLOG_KEY); const ex = pExport(), rec = localStorage.getItem(PKEY) || '';
      return { raw: (raw || '').length, rows: JSON.parse(raw)[0].rows.length, ex: /talklog|"heard"|srcWelcomeLine/.test(ex), rec: /talklog|srcWelcomeLine/.test(rec) }; });
    ok(priv.raw > 500 && priv.rows > 10, 'it is in the browser store: ' + JSON.stringify(priv));
    ok(!priv.ex && !priv.rec, 'and not in the record, nor in the record\'s export');
    ok(!p.asked.some(x => /talklog|srcWelcomeLine|Heard by|stand-in|TLOG/.test(x.u + x.d)), 'no request of the ' + p.asked.length + ' the talk made carries any of it');
    const kinds = [...new Set(p.asked.map(x => x.u.replace(/^https?:\/\/[^/]+/, '').replace(/[?#].*/, '')))];
    ok(kinds.every(u => /^\/(?:v1\/voice\/|v2\/voice\/|v1\/talk|v2\/talk\/)/.test(u)), 'the only requests are the talk\'s own: ' + kinds.join(' '));
    ok(!/device/.test(await p.evaluate(() => JSON.stringify(talkLogLast()))) && !t.includes(await p.evaluate(() => authVoiceDevice())), 'and the device code is not in the log');

    g('8 · the controls');
    await p.evaluate(() => { stMic(); srcVoiceStop(); ttOpen(); }); await p.waitForTimeout(500);
    const b = await p.evaluate(() => [...document.querySelectorAll('#tlog [data-tlog]')].map(x => x.innerText.trim() + '|' + (x.getAttribute('aria-pressed') || '')));
    ok(b.join() === 'Keeping|true,Save last talk|,Clear talks|', 'three buttons: ' + b.join(' '));
    const mean = await p.evaluate(() => ['talk log', 'keep talks', 'save last talk', 'clear talks'].map(x => !!unpackOf(x)));
    ok(mean.every(Boolean), 'each with a meaning on hover and tap: ' + mean.join());
    const quietAt = p.asked.length, [dl] = await Promise.all([p.waitForEvent('download', { timeout: 15000 }), p.click('[data-tlog="save"]')]);
    const file = fs.readFileSync(await dl.path(), 'utf8');
    ok(/^atuned-talk-\d{4}-\d\d-\d\d\.txt$/.test(dl.suggestedFilename()) && file === await text(p) && file.includes(L20), 'Save last talk makes a text file with the talk in it: ' + dl.suggestedFilename() + ', ' + file.length + ' characters');
    ok(!/[\u2014\u2013]/.test(file) && /^SeaQ talk, \d+ \w+ \d{4}/.test(file) && /\n1\. /.test(file), 'plain numbered text, dated');
    if (process.env.TALKLOG_OUT) fs.writeFileSync(process.env.TALKLOG_OUT, file);
    if (process.env.TALKLOG_SHOTS) for (const w of [1600, 390]) { await p.setViewportSize({ width: w, height: 1000 }); await p.waitForTimeout(400); await p.screenshot({ path: path.join(process.env.TALKLOG_SHOTS, 'talklog-' + w + '.png') }); }
    const wide = await p.evaluate(async () => document.documentElement.scrollWidth - document.documentElement.clientWidth); ok(wide <= 0, 'no sideways scroll: ' + wide);
    await p.click('[data-tlog="clear"]');
    ok(await p.evaluate(() => localStorage.getItem(TLOG_KEY) === null && talkLogLast() === null), 'Clear talks removes them');
    await p.click('[data-tlog="keep"]');
    ok(await p.evaluate(() => !talkLogOn() && devGet('talklog') === false), 'the first button turns it off, and the choice is kept');
    ok(p.asked.length === quietAt, 'and none of it asked the network for anything: ' + (p.asked.length - quietAt));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();

    g('4 · a typed talk, over an old story');
    const q = await open(browser, { draft: 'I was trying to get up and I felt anxious.' });
    await q.evaluate(() => { STV.typed = false; STV.chat = true; SRC_CDRAFT = 'My boss called me lazy in front of the team.'; const c = document.getElementById('stcin'); if (c) c.value = SRC_CDRAFT; srcChatSend(); });
    await q.waitForFunction(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return r && r.w === 'src' && !r.mp && !SRC_MODEL.pending; }, null, { timeout: 30000 }).catch(() => {});
    await q.waitForTimeout(500);
    const tt = await text(q), te = entry(tt, 'My boss called me lazy');
    ok(/P \[typed\]/.test(te) && /Kept: /.test(te) && !/Heard by|ElevenLabs/.test(te), 'a typed line has no hearing rows: ' + JSON.stringify(te.slice(0, 200)));
    ok(q.sent.length ? te.includes('Sent to the model: \u201c' + q.sent[0].text + '\u201d') : /not sent to the model: \w+/.test(tt), 'and says what was sent, or why nothing was: ' + q.sent.length + ' sent');
    ok(/Already in the story before this talk: \u201cI was trying to get up and I felt anxious\.\u201d/.test(tt), 'an old story in the box is named at the top');
    ok(!q.sent.length || !(q.sent[0].recent || []).some(x => /trying to get up/.test(x.text)) || /these are not from this talk: P \u201cI was trying to get up/.test(te), 'and named again wherever it was sent');

    g('6 · the caps');
    const cap = await q.evaluate(() => { talkLogClear(); const big = 'x'.repeat(1500), ids = [], mk = (rows, len) => { talkLog('fresh'); for (let i = 0; i < rows; i++) talkLog('early', { v: i + ' ' + big.slice(0, len) }); talkLogFlush(); ids.push(TLOG.cur.id); };
      for (let i = 0; i < TLOG_TALKS + 2; i++) mk(3, 20);
      const a = JSON.parse(localStorage.getItem(TLOG_KEY)); mk(TLOG_ROWS + 200, 20); const b = JSON.parse(localStorage.getItem(TLOG_KEY)), l = b[b.length - 1]; mk(600, 1500); const raw = localStorage.getItem(TLOG_KEY), c = JSON.parse(raw);
      return { talks: a.length, kept: a.map(x => x.id).join() === ids.slice(2, 2 + TLOG_TALKS).join(), rows: l.rows.length, max: TLOG_ROWS, last: l.rows[l.rows.length - 1].v.split(' ')[0], cut: l.cut, size: raw.length, lim: TLOG_MAX, newest: c[c.length - 1].id === ids[ids.length - 1], tail: c[c.length - 1].rows.slice(-1)[0].v.split(' ')[0], says: /The start of this talk is gone/.test(talkLogText(c[c.length - 1])), n: TLOG_TALKS }; });
    ok(cap.talks === cap.n && cap.kept, 'the last ' + cap.n + ' talks are kept and the oldest go: ' + cap.talks);
    ok(cap.rows <= cap.max && +cap.last === cap.max + 199 && cap.cut === 1, 'one talk keeps its newest ' + cap.max + ' rows: ' + JSON.stringify([cap.rows, cap.last]));
    ok(cap.size <= cap.lim && cap.newest && +cap.tail === 599 && cap.says, 'and the whole stays under ' + cap.lim + ' characters, newest kept, and the text says it was cut: ' + cap.size);
    const full = await q.evaluate(() => { const o = Storage.prototype.setItem; Storage.prototype.setItem = function (k) { if (k === TLOG_KEY) throw new Error('full'); return o.apply(this, arguments); };
      TLOG.told = false; talkLog('early', { v: 'one more' }); talkLogFlush(); Storage.prototype.setItem = o; return document.getElementById('status').textContent; });
    ok(/could not be saved/.test(full), 'a store that refuses is said, and the page goes on: ' + JSON.stringify(full));
    const gone = await q.evaluate(() => { talkLogClear(); TLOG.told = false; const id = CURP.id; talkLog('early', { v: 'mine' }); talkLogFlush(); const had = tlogRead().length; talkLogForget(id); return [had, tlogRead().length]; });
    ok(gone[0] === 1 && gone[1] === 0, 'a deleted profile takes its talks: ' + gone.join(' to '));
    ok(!q.errs.length, 'no page errors: ' + q.errs.join(' | '));
    await q.cx.close();

    g('5 · off, which is everyone');
    const z = await open(browser, { on: false }); const zero = z.asked.length;
    ok(zero === 0, 'nothing is asked of the network at load: ' + zero);
    ok(await z.evaluate(() => !talkLogOn() && !talkLogMay()), 'it is off, and not even offered');
    await z.evaluate(() => stMic()); await quiet(z); await say(z, [[L20, .94]]); await quiet(z); await z.waitForTimeout(1200);
    const off = await z.evaluate(() => { ttOpen(); return { chat: SRC_CHAT.filter(r => r.w === 'me').length, key: localStorage.getItem(TLOG_KEY), cur: TLOG.cur, ui: !!document.getElementById('tlog'), tt: document.querySelectorAll('[data-tt]').length }; });
    ok(off.chat === 1 && off.key === null && off.cur === null, 'a whole spoken turn writes nothing, in the store or in memory: ' + JSON.stringify(off));
    ok(!off.ui && off.tt === 3, 'and the Talk test sheet is as it was');
    const own = await z.evaluate(() => { planOwnerSet(true); ttOpen(); const a = document.getElementById('tlog'), s = !!a && /Not keeping/.test(a.innerText); const was = talkLogOn(); document.querySelector('[data-tlog="keep"]').click(); const now = talkLogOn(); planOwnerSet(false); ttOpen(); return [s, was, now, !!document.getElementById('tlog')]; });
    ok(own.join() === 'true,false,true,true', 'the owner\'s route draws the switch, off until he presses it, and it stays with him after: ' + own.join());
    const ad = await z.evaluate(() => { devSet('talklog', null); TLOG.on = null; const none = talkLogMay(); const skip = DEV_SKIP; history.replaceState(null, '', location.pathname + '?talklog=1'); DEV_SKIP = false; const r = [none, talkLogMay(), talkLogOn()]; DEV_SKIP = skip; return r; });
    ok(ad.join() === 'false,true,false', 'the address with talklog=1 draws the switch and does not press it: ' + ad.join());
    ok(!z.errs.length, 'no page errors: ' + z.errs.join(' | '));
    await z.cx.close();
  } finally { await browser.close(); }
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
