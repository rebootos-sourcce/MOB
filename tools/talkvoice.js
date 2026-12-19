#!/usr/bin/env node
/* ============================================================
   SPOKEN TURNS AGAINST THE LIVE VOICE, FOR "VOICE TIMING, FAST AND
   INTERRUPTIBLE" (CQAI-009). Built 18 December, when the owner gave a yes
   to spend a small slice of the live budget on about twenty voice turns.

   WHY A DRIVER AND NOT A PERSON. tools/talkbase.js timing --cdp grades the
   srcTimingSummary of a browser that already talked, and the board held the
   item open for want of anyone talking. This is that someone: a headless
   Chromium with a debugging port, the build served as http://localhost (the
   Worker refuses the null origin a file sends, tools/serve-local.sh), and
   scripted words handed to the page's own recogniser handler. Everything
   after the transcript is the product's real path: the model reply over the
   live Worker, the real /v1/voice/synthesize request, a real media element
   that really decodes and plays the audio, and, on the cut turns, the real
   stMic press that barges in. Then talkbase.js reads the summary over CDP
   and grades it, so the verdict is that tool's and not this file's.

   WHAT IS A STAND-IN, SAID ONCE. Only the recogniser. A headless browser has
   no microphone and no speech service, so the transcript arrives the moment
   it is handed over, and the summary's proxy (recognition final event to
   first audio) starts there, exactly where it starts on a phone. Speech
   recognition latency itself is not in these numbers, by construction.

        TALKBASE_LIVE=yes node tools/talkvoice.js --out DIR [--turns N] [--cut K]

   It refuses without TALKBASE_LIVE=yes for the reason talkbase.js does: a
   live run spends the owner's model and voice budget. Every request to the
   Worker is counted and written beside the verdict.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');
const { timingOverCdp, timingVerdict, stampOf } = require('./talkbase.js');

const ROOT = path.join(__dirname, '..');
const FIXTURE = path.join(ROOT, 'tests', 'fixtures', 'source_peer_r080_paired_v1.json');
const WORKER = /\.workers\.dev\//;
const PORT = 9223;

/* the recogniser, and nothing else: start, stop and abort behave the way
   tests/cohortlive.js's stand-in does, and say() hands one final result to
   the page's own onresult */
const MIC = () => {
  function FakeSR() { FakeSR.made.push(this); this.on = false; this.results = []; }
  FakeSR.made = [];
  FakeSR.prototype.start = function () {
    if (this.on) throw new Error('InvalidStateError: recognition has already started');
    this.on = true; this.results = []; const s = this; setTimeout(() => { if (s.onstart) s.onstart(); }, 0); };
  FakeSR.prototype._end = function () { if (!this.on) return; this.on = false; const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  FakeSR.prototype.stop = function () { this._end(); };
  FakeSR.prototype.abort = function () { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); };
  const cur = () => FakeSR.made[FakeSR.made.length - 1];
  window.__mic = {
    live: () => !!(cur() && cur().on),
    say(t) { const r = cur(); if (!r || !r.on || !r.onresult) return false;
      r.results.push({ 0: { transcript: t, confidence: 0.9 }, isFinal: true, length: 1 });
      r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; }
  };
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
};

function serve(file) {
  const body = fs.readFileSync(file);
  const srv = http.createServer((q, r) => {
    if (q.url.split('?')[0] === '/source.html') { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); r.end(body); }
    else { r.writeHead(404); r.end(); }
  });
  return new Promise(res => srv.listen(0, '127.0.0.1', () => res({ srv, url: 'http://localhost:' + srv.address().port + '/source.html?dev=1' })));
}

async function run(opts) {
  if (process.env.TALKBASE_LIVE !== 'yes') throw Error('a live voice run spends the owner\'s budget; it needs his go-ahead, then TALKBASE_LIVE=yes');
  const want = opts.turns, cutEvery = opts.cut;
  const fx = JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));
  /* the frozen cohort's own first lines, so the words are ones already on
     record and not written for this run */
  const lines = fx.cases.map(c => c.turns[0]).slice(0, want);
  if (lines.length < want) throw Error('the cohort has ' + lines.length + ' first lines, fewer than ' + want);
  const file = path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html'));
  const html = fs.readFileSync(file);
  const { chromium } = require('playwright');
  const { srv, url } = await serve(file);
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(),
    args: ['--remote-debugging-port=' + PORT, '--autoplay-policy=no-user-gesture-required'] });
  const net = { talkCalls: 0, voiceCalls: 0, voiceChars: 0, voiceRepeats: 0, other: 0, refused: 0 }, seenLines = {};
  const turns = [];
  let out;
  try {
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, serviceWorkers: 'block' });
    await cx.addInitScript(MIC);
    await cx.route(/^https?:\/\//, r => {
      const q = r.request(), u = q.url();
      if (/^http:\/\/localhost:\d+\/source\.html/.test(u)) return r.continue();
      if (WORKER.test(u)) {
        if (q.method() !== 'OPTIONS') {
          if (/\/v[12]\/talk\/reply$/.test(u)) net.talkCalls++;
          else if (/\/v[12]\/voice\/(?:synthesize|stream)$/.test(u)) { net.voiceCalls++; try { const t = String((q.postDataJSON() || {}).text || ''); net.voiceChars += t.length;
            /* a line asked for twice in one visit, by hash only, so a cache can be costed */
            const h = crypto.createHash('sha256').update(t).digest('hex').slice(0, 12); seenLines[h] = (seenLines[h] || 0) + 1; net.voiceRepeats = Object.values(seenLines).reduce((n, c) => n + c - 1, 0); } catch (e) {} }
          else net.other++;
        }
        return r.continue();
      }
      net.refused++; return r.abort();
    });
    const page = await cx.newPage(), errs = [], serverTiming = [];
    page.on('pageerror', e => errs.push(String(e && e.message || e)));
    /* the Worker's own Server-Timing (charge and provider, numbers only), per
       call, so a slow turn can be put on D1 or on the provider */
    page.on('response', r => { const u = r.url(); if (!WORKER.test(u) || r.request().method() === 'OPTIONS') return;
      const st = r.headers()['server-timing']; if (st) serverTiming.push({ path: u.replace(/^.*\.dev/, ''), st }); });
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 });
    await page.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); setTab(TAB.STORY); render(); });
    /* the yes, the way talkbase.js gives it */
    await page.evaluate(() => { STV.typed = false; STV.chat = true; srcModelActivate(); });
    /* RULING 262, 18 December: no question and no switch on the page, so the
       yes is set inside it, the way tests/talkloop.js drives the route */
    await page.waitForFunction(() => SRC_MODEL.on !== null && !SRC_MODEL.asking, null, { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => { if (!SRC_MODEL.by) return; SRC_MODEL.page = { c: 'yes', by: SRC_MODEL.by, v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
      SRC_MODEL.state = SRC_MODEL.on ? 'ready' : 'unknown'; srcPaint(); });
    if (!await page.evaluate(() => srcModelConsentNow() === 'yes')) throw Error('the model reply route never asked for a yes; is the server on?');
    /* Chat pressed once, only if the yes did not already start listening.
       It does: the first cut pressed regardless, and that press was the
       stop, so the greeting went stale and the microphone never came back */
    await page.evaluate(() => { if (!(ST_REC && ST_LISTEN)) stMic(); });
    for (let i = 0; i < lines.length; i++) {
      const cut = cutEvery > 0 && (i + 1) % cutEvery === 0;
      await page.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH, null, { timeout: 30000 }).catch(async e => {
        throw Error('turn ' + i + ' never got the microphone back: ' + JSON.stringify(await page.evaluate(() => ({ live: __mic.live(), el: !!SRC_VOICE.el, paused: SRC_VOICE.el && SRC_VOICE.el.paused, t: SRC_VOICE.el && SRC_VOICE.el.currentTime, hush: ST_HUSH, want: ST_WANT_LISTEN, listen: ST_LISTEN, why: SRC_VOICE.why })))); });
      const n0 = await page.evaluate(() => SRC_TIMING.n);
      const sent = await page.evaluate(t => __mic.say(t), lines[i]);
      let didCut = false;
      if (cut) {
        /* cut a third of a second into the line, the way a person talks over
           it: the press is Chat, the handler the circle calls */
        const playing = await page.waitForFunction(() => SRC_TIMING.active && SRC_TIMING.active.firstAudio != null && SRC_VOICE.el, null, { timeout: 30000 }).then(() => true, () => false);
        if (playing) { await page.waitForTimeout(350); didCut = await page.evaluate(() => { const was = !!SRC_VOICE.el; stMic(); return was; }); }
      }
      const closed = await page.waitForFunction(n => SRC_TIMING.n > n && !SRC_TIMING.active, n0, { timeout: 45000 }).then(() => true, () => false);
      turns.push({ sent, cut, didCut, closed });
    }
    await page.waitForFunction(() => !SRC_VOICE.el && !SRC_TIMING.active, null, { timeout: 30000 }).catch(() => {});
    const got = await timingOverCdp('http://127.0.0.1:' + PORT);
    const verdict = timingVerdict(got.summary);
    const why = await page.evaluate(() => srcModelRouteSummary());
    const samples = await page.evaluate(() => SRC_TIMING.samples);
    out = { version: 'talkvoice-run-1', provenance: { sha256: crypto.createHash('sha256').update(html).digest('hex'), file: path.basename(file),
      stamp: stampOf(html.toString('utf8')), at: new Date().toISOString(), route: 'live, headless Chromium, scripted transcript', ua: got.ua },
      network: net, turns, pageErrors: errs, routeSummary: why, summary: got.summary, verdict, samples, serverTiming };
  } finally { await browser.close(); srv.close(); }
  return out;
}

async function main(argv) {
  const a = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : undefined; };
  const dir = a('--out'); if (!dir) throw Error('needs --out DIR');
  const res = await run({ turns: +(a('--turns') || 20), cut: +(a('--cut') || 4) });
  fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, 'voice-' + res.provenance.sha256.slice(0, 8) + '.json');
  fs.writeFileSync(f, JSON.stringify(res, null, 1));
  console.log(JSON.stringify({ wrote: f, network: res.network, turns: res.turns.length, verdict: res.verdict }, null, 1));
  if (res.verdict.overall === 'fail') process.exitCode = 1;
}
if (require.main === module) main(process.argv.slice(2)).catch(e => { console.error(e.message || e); process.exitCode = 1; });
