#!/usr/bin/env node
/* ============================================================
   THE TALK TIMING READOUT, 21 December (ui/talktiming.js). The owner measured
   seven seconds from the end of a sentence to an answer and nobody could say
   which stage held them. Every Talk turn now files nine performance.now()
   stamps (speech ended, request sent, headers, reply taken, line checked, text
   shown, voice started, voice ended, mic re-armed) and an owner-only table
   prints the milliseconds between them.

   What this holds, in real Chromium with a stand-in recogniser and a stand-in
   server whose reply is held back 400 ms on purpose:
     1  a spoken turn files one row with all nine stamps, in order, and the
        request-to-headers gap carries the stand-in's own delay, so the stamps
        measure something and are not a list of plausible numbers
     2  with ?timing=1 the table is drawn, one body row a turn, headed by the
        one line 'You finished -> heard answer: X.X s'
     3  the ring keeps twenty, in memory and in sessionStorage, and a row the
        storage holds that is malformed is dropped on load
     4  without the flag nothing is drawn and no element exists, though the
        ring still fills so the flag can be added to a session already begun
     5  the owner route's switch draws it and turning it off removes it

        NODE_PATH=<playwright> node tests/talktiming.js
        ATUNED_FILE=other.html node tests/talktiming.js     a different build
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
  await p.goto(opt.flag ? FILE + '&timing=1' : FILE, { waitUntil: 'load' });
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
const say = (p, t) => p.evaluate(t => __mic.say(t), t);
const ready = p => p.waitForFunction(() => SRC_VOICE.said && SRC_VOICE.endAt > 0 && ST_REC_ON && !ST_HUSH && !SRC_VOICE.el && !SRC_VOICE.tail && SRC_MODEL.state === 'ready',
  null, { timeout: 10000 }).then(() => true, () => false);

const REPLY = 'That sounds exhausting. What\'s it like when your boss does that?';
const mk = b => ({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', act: b.act,
  requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 50, text: REPLY, claims: [] });
const DELAY = 400;

/* one spoken turn, from the press to the row being filed (the mic re-armed) */
async function oneTurn(p) {
  await press(p); await p.waitForTimeout(300);
  const r = await ready(p);
  await say(p, 'My boss is a perfectionist and it makes me feel small and angry.');
  const filed = await p.waitForFunction(() => TALKT_ROWS.length >= 1, null, { timeout: 25000 }).then(() => true, () => false);
  await p.waitForTimeout(200);
  return r && filed;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('1 and 2 · a spoken turn files nine ordered stamps, and ?timing=1 draws the table');
  {
    const p = await open(browser, { flag: true, reply: { status: 200, body: mk, delay: DELAY } });
    ok(await oneTurn(p), 'the turn ran to the mic being armed again and filed a row');
    const row = await p.evaluate(() => TALKT_ROWS[0]);
    ok(row && row.t.length === 9 && row.t.every(v => typeof v === 'number'), 'all nine stamps are present: ' + JSON.stringify(row && row.t));
    ok(row && row.t.every((v, i, a) => i === 0 || v >= a[i - 1]), 'and monotonic, each stage at or after the one before: ' + JSON.stringify(row && row.t));
    ok(row && row.t[2] - row.t[1] >= DELAY - 50, 'request to headers carries the stand-in server\'s own ' + DELAY + ' ms hold: ' + (row && Math.round(row.t[2] - row.t[1])) + ' ms');
    ok(row && row.t[6] > row.t[0] && row.t[8] > row.t[7], 'voice started after the speech ended, and the mic re-armed after the voice ended');
    const panel = await p.evaluate(() => { const e = document.getElementById('talktiming');
      return e ? { text: e.innerText, body: e.querySelectorAll('tbody tr').length, head: e.querySelectorAll('thead th').length } : null; });
    ok(!!panel, 'the panel is drawn with ?timing=1');
    ok(panel && /^You finished -> heard answer: \d+\.\d s/.test(panel.text), 'it opens on the one-line summary: ' + JSON.stringify(panel && panel.text.slice(0, 60)));
    ok(panel && panel.body === (await p.evaluate(() => TALKT_ROWS.length)) && panel.head === 9, 'one body row a turn and nine columns: ' + JSON.stringify(panel && { body: panel.body, head: panel.head }));
    const stored = await p.evaluate(() => JSON.parse(sessionStorage.getItem(TALKT_KEY)));
    ok(Array.isArray(stored) && stored.length === (await p.evaluate(() => TALKT_ROWS.length)), 'and sessionStorage holds the same rows');
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('3 · the ring keeps twenty, and storage that is malformed is dropped on load');
  {
    const p = await open(browser, { flag: true });
    const r = await p.evaluate(() => {
      for (let i = 0; i < 25; i++) talkTimingFiled({ finalEvent: i + 1, modelDispatch: i + 2, firstAudio: i + 9 });
      const mem = TALKT_ROWS.length, first = TALKT_ROWS[0].t[0], disk = JSON.parse(sessionStorage.getItem(TALKT_KEY)).length;
      sessionStorage.setItem(TALKT_KEY, JSON.stringify([{ t: [1, 2] }, { t: [1, 2, 3, 4, 5, 6, 7, 8, 'x'] }, { t: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, null]));
      const loaded = talktLoad().length;
      sessionStorage.setItem(TALKT_KEY, '{not json'); const bad = talktLoad().length;
      return { mem, first, disk, loaded, bad }; });
    ok(r.mem === 20 && r.disk === 20, 'twenty in memory and twenty on disk after twenty five turns: ' + JSON.stringify(r));
    ok(r.first === 6, 'and the oldest five are the ones gone: first kept is turn 6, got ' + r.first);
    ok(r.loaded === 1 && r.bad === 0, 'a stored row of the wrong shape is dropped, and unreadable storage is an empty ring: ' + JSON.stringify(r));
    await p.cx.close();
  }

  g('4 · without the flag nothing is drawn, though the ring still fills');
  {
    const p = await open(browser, { reply: { status: 200, body: mk, delay: DELAY } });
    ok(await oneTurn(p), 'the turn ran and filed a row without the flag');
    const d = await p.evaluate(() => ({ el: !!document.getElementById('talktiming'), any: !!document.querySelector('[data-dev="talk timing"]'),
      html: /You finished ->/.test(document.body.innerText) || !!document.getElementById('talktiming'), on: talkTimingOn() }));
    ok(!d.el && !d.any && !d.html && !d.on, 'no element, no marker and no text on the page (the script source is not the page): ' + JSON.stringify(d));
    ok(await p.evaluate(() => TALKT_ROWS.length >= 1), 'the ring has the turn, so adding the flag to a session in progress shows it');
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('5 · the owner route switches it on for the visit, and off again');
  {
    const p = await open(browser, {});
    const r = await p.evaluate(() => {
      const none = !document.getElementById('talktiming');
      planOwnerSet(true); talkTimingSync(); const on = !!document.getElementById('talktiming');
      planOwnerSet(false); talkTimingSync(); const off = !document.getElementById('talktiming');
      return { none, on, off }; });
    ok(r.none && r.on && r.off, 'absent for a person, drawn for the owner, gone when the owner goes: ' + JSON.stringify(r));
    await p.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
