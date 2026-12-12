#!/usr/bin/env node
/* ============================================================
   SOURCE AI R04, RUNTIME. Three questions, each answered by a run and not
   by reading the code: how long a turn takes (P0-02), whether animation
   ever holds the text, the voice or the microphone (P0-03), and whether
   every line the voice did not say left a reason behind (P0-08).

        NODE_PATH=/opt/node22/lib/node_modules tools/gate-lock.sh node tests/srcruntime.js
        ATUNED_FILE=old.html   runs the same walk against another build

   WHAT IS REAL AND WHAT IS STOOD IN. The whole client runs as shipped:
   recognition's final event through srcTurnCommit, the paint, the route
   decision, authTalk, srcModelLand, the line check, stSrcSpeak, a real
   audio element playing a real WAV, the hush and its tail, and the
   recogniser restarting. Three things are stood in, and every figure that
   crosses one says so in the report:
     - the speech recogniser (headless Chromium has no microphone), driven
       the way tests/source-alpha-flow.js drives it, with a speechend event
       before each final result;
     - the written reply server, answered at once from this file. Production
       has TALK_V2_ENABLED unset (WHATS-RUNNING.md, R04 round 0/1), so the
       stand-in answers the v1 shape, the one route production takes. The
       model's own seconds are the owner's server and are not measured here:
       modelDispatchToResult below is this machine's transport and the
       client's own work around it, nothing more;
     - the voice server, answered at once with a short tone. The same
       applies to approvedTextToFirstAudio: it is the client's own setup,
       decode and play, with the synthesis time taken out.
   No gate in this repository asks the live Worker (tests/net.js), and this
   one does not either: that would spend the owner's model and voice budget
   on a measurement.

   PHYSICAL AUDIO IS NOT MEASURED, AND THE REPORT SAYS SO. There is no
   speaker and no microphone in a headless container, so nothing here can
   hear a sound start. The nearest observable thing is the audio graph: a
   small subset of turns taps the audio element into an AnalyserNode and
   records the first non-silent block that actually flowed through the
   renderer, which is later than the 'playing' event srcTimingMark uses
   and earlier than a loudspeaker. It is reported as that and nothing more.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser, TALK } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const COLD_PAGES = +(process.env.SRCRT_COLD || 4);   // fresh pages per door, one cold turn each
const WARM_TURNS = +(process.env.SRCRT_WARM || 5);   // warm turns per door after the cold one

let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAIL++; console.log('  FAIL  ' + m); } };

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const VOICE = /\.workers\.dev\/v1\/voice\/synthesize$/;
/* a 440 Hz tone, 8 bit, 8 kHz, so the audio graph has something that is not
   silence to find (tests/net.js's own WAV is a flat 128, silence by design) */
const tone = secs => {
  const rate = 8000, n = Math.round(rate * secs), b = Buffer.alloc(44 + n);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(n, 40);
  for (let i = 0; i < n; i++) b[44 + i] = 128 + Math.round(90 * Math.sin(2 * Math.PI * 440 * i / rate));
  return b;
};
const TONE = tone(0.2);
/* the audio subset's tone is long on purpose: on this container a frame of
   the animated page costs over a hundred milliseconds of main thread, and a
   poll that first runs after a short tone has ended finds only silence */
const LONG_TONE = tone(1.2);
const LINES = [
  'My boss shouted at me in the meeting and I went quiet.',
  'I keep replaying what my sister said on the phone.',
  'My shoulders were tight the whole drive home.',
  'I felt left out when they made plans without me.',
  'I could not sleep because I kept thinking about money.',
  'I snapped at my partner over the dishes.',
  'My chest went tight when the email came in.',
  'I wanted to say no and I said yes again.',
];

/* the stand-in recogniser, and two optional taps the A/B and the audio
   subset need. All of it is installed before the page's own script runs. */
function init(opts) {
  class Rec {
    constructor() { window.testRec = this; }
    start() { this.results = []; this.active = true; setTimeout(() => this.onstart && this.onstart(), 0); }
    stop() { this.active = false; setTimeout(() => this.onend && this.onend(), 0); }
    abort() { this.stop(); }
    say(t) {
      if (this.onspeechend) this.onspeechend();
      this.results.push({ 0: { transcript: t }, length: 1, isFinal: true });
      this.onresult({ resultIndex: this.results.length - 1, results: this.results });
    }
  }
  window.SpeechRecognition = window.webkitSpeechRecognition = Rec;
  window.__rt = { graph: [] };
  if (opts.graph) {
    /* the audio graph tap: every element the voice makes is routed through
       an analyser, and the first block with a sample off the midline is
       stamped on performance.now() beside the element's own 'playing' */
    const A = window.Audio;
    window.Audio = function (url) {
      const a = new A(url);
      try {
        const cx = window.__rtcx || (window.__rtcx = new AudioContext());
        const src = cx.createMediaElementSource(a), an = cx.createAnalyser();
        an.fftSize = 256; src.connect(an); an.connect(cx.destination);
        const buf = new Float32Array(an.fftSize), row = { playing: null, heard: null, state: cx.state };
        window.__rt.graph.push(row);
        a.addEventListener('playing', () => { if (row.playing == null) row.playing = performance.now(); if (cx.state !== 'running') cx.resume(); });
        const look = () => {
          if (row.heard != null) return;
          an.getFloatTimeDomainData(buf);
          if (buf.some(v => Math.abs(v) > 0.05)) { row.heard = performance.now(); return; }
          if (!a.ended) setTimeout(look, 1);
        };
        a.addEventListener('playing', look);
      } catch (e) { window.__rt.graphError = String(e && e.message || e); }
      return a;
    };
  }
}

async function context(browser, opts) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  await cx.route(TALK, r => {
    const q = r.request();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (q.method() === 'GET') return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, apiRevision: 'talk-capabilities-1',
      identityVersion: 'source-identity-1', v1: { state: 'ready' }, v2: { state: 'configured-off' }, provider: 'Anthropic', model: 'stand-in' }) });
    const t = (q.postDataJSON() || {}).text || '';
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ line: MODEL_LINE, left: 40, _len: t.length }) });
  });
  await cx.route(VOICE, r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (opts.voice) return opts.voice(r);
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: opts.graph ? LONG_TONE : TONE });
  });
  await cx.addInitScript(init, { graph: !!opts.graph });
  return cx;
}

async function openPage(cx, opts) {
  const p = await cx.newPage();
  p.errs = []; p.on('pageerror', e => p.errs.push(String(e && e.message || e)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 });
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); setTab(TAB.STORY); render(); STV.dash = true; stRender(); });
  if (opts && opts.animationOff) await animationOff(p);
  await p.waitForTimeout(300);
  return p;
}

/* ANIMATION OFF, ALL OF IT. Reduced motion is set on the context (the face
   and Uni read it), every CSS animation and transition is removed, and from
   here on requestAnimationFrame takes a callback and never runs it. If any
   text, line or listening start waited on a frame, an animation end or a
   transition end, it would now wait for ever, which is the point. */
async function animationOff(p) {
  await p.evaluate(() => {
    const s = document.createElement('style');
    s.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}';
    document.head.appendChild(s);
    window.__rafHeld = 0;
    window.requestAnimationFrame = function () { window.__rafHeld++; return 0; };
  });
}

/* the face's own frames, counted, so the A/B can show it really was drawing
   in one arm and really was not in the other */
async function frameRate(p, ms) {
  return p.evaluate(ms => new Promise(res => {
    let n = 0; const real = window.requestAnimationFrame;
    const t0 = performance.now(); let live = true;
    const tick = () => { n++; if (live) real(tick); };
    real(tick); setTimeout(() => { live = false; res({ frames: n, ms: performance.now() - t0, held: window.__rafHeld || 0 }); }, ms);
  }), ms);
}

async function consent(p) {
  if (await p.evaluate(() => srcModelConsentNow() === 'yes')) return true;
  await p.evaluate(() => { STV.typed = false; STV.chat = true; srcTurnCommit('Hello.'); });
  await p.waitForSelector('#srcmodelyes', { timeout: 8000 }).catch(() => {});
  await p.evaluate(() => { const y = document.querySelector('#srcmodelyes'); if (y) y.click(); });
  return p.evaluate(() => srcModelConsentNow() === 'yes');
}

const MODEL_LINE = 'That sounds like a lot to carry.';
const filed = p => p.evaluate(() => SRC_TIMING.samples.length);
/* whether the reply the person is now reading is the stand-in model's line,
   read off the turn's own row the moment the turn is filed */
let SHOWN = 0;
const shownNow = p => p.evaluate(m => { const r = SRC_CHAT.filter(x => x.w === 'src').pop(); return !!r && String(r.q || '').indexOf(m) >= 0; }, MODEL_LINE)
  .then(y => { if (y) SHOWN++; });

/* SPOKEN: Talk on, the greeting heard, then a sentence through the real
   onresult path. The sample is filed on listeningReady, after the line,
   its hush and its tail. */
async function talkOn(p) {
  await p.evaluate(() => { if (!ST_LISTEN) stMic(); });
  await p.waitForFunction(() => window.testRec && testRec.active && !ST_HUSH && !SRC_VOICE.el && !SRC_VOICE.pendingAbort, null, { timeout: 15000 });
}
async function spoken(p, line) {
  const before = await filed(p);
  await p.waitForFunction(() => window.testRec && testRec.active && !ST_HUSH && !SRC_VOICE.el && !SRC_VOICE.pendingAbort, null, { timeout: 15000 });
  await p.evaluate(t => testRec.say(t), line);
  const ok = await p.waitForFunction(n => SRC_TIMING.samples.length > n, before, { timeout: 15000 }).then(() => true, () => false);
  await shownNow(p); return ok;
}
/* TYPED: the keyboard box opened, the sentence put in it the way a person's
   typing would (an input event, so ST_TEXT follows), and the box closed,
   which is the moment the words become a turn (stType) */
async function typed(p, line) {
  const before = await filed(p);
  await p.evaluate(() => { if (ST_LISTEN) stMic(); if (!STV.typed) stType(); });
  const ta = p.locator('#sttext');
  await ta.waitFor({ timeout: 5000 });
  const prior = await ta.inputValue();
  await ta.fill((prior ? prior.replace(/\s+$/, '') + '\n' : '') + line);
  await p.evaluate(() => stType());
  const ok = await p.waitForFunction(n => SRC_TIMING.samples.length > n, before, { timeout: 15000 }).then(() => true, () => false);
  await shownNow(p); return ok;
}
const harvest = p => p.evaluate(() => ({ samples: SRC_TIMING.samples.slice(), routes: srcModelRouteSummary(), graph: window.__rt.graph.slice(), graphError: window.__rt.graphError || '' }));

/* every distribution below is the product's own srcTimingSummary, handed the
   pooled samples, so the report and the instrument cannot disagree on what a
   p50 is */
async function summarise(p, samples, cohorts) {
  return p.evaluate(({ samples, cohorts }) => {
    const keep = SRC_TIMING.samples; SRC_TIMING.samples = samples;
    try {
      const out = {};
      for (const [name, f] of Object.entries(cohorts)) out[name] = srcTimingSummary(new Function('x', 'return ' + f));
      return out;
    } finally { SRC_TIMING.samples = keep; }
  }, { samples, cohorts });
}
const STAGES = ['finalToLocalPlanning', 'localPlanningToModelDispatch', 'modelDispatchToResult', 'finalToApprovedText', 'approvedTextToFirstAudio', 'audioEndToListeningStartRequest', 'speechEndEventToFirstAudio'];
function table(sum) {
  for (const [name, s] of Object.entries(sum)) {
    console.log('\n  ' + name + ': ' + s.totalSamples + ' turns, ' + s.noApprovedText + ' with no approved line, ' + s.superseded + ' superseded, ' + s.interrupted + ' interrupted');
    for (const k of STAGES) { const d = s.stages[k]; if (d.samples) console.log('    ' + k.padEnd(34) + ' n=' + String(d.samples).padEnd(3) + ' p50 ' + String(d.p50).padStart(5) + ' ms   p95 ' + String(d.p95).padStart(5) + ' ms'); }
    for (const k of ['parseMs', 'refreshMs', 'faceMs']) { const d = s.workMs[k]; if (d.samples) console.log('    work ' + k.padEnd(29) + ' n=' + String(d.samples).padEnd(3) + ' p50 ' + String(d.p50).padStart(5) + ' ms   p95 ' + String(d.p95).padStart(5) + ' ms'); }
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);
  const pageErrs = [];

  /* ================= P0-02 ================= */
  console.log('\n=== P0-02: latency baseline, typed and spoken, cold and warm ===');
  const pool = []; let routesSeen = []; SHOWN = 0;
  {
    const cx = await context(browser, {});
    const setup = await openPage(cx);
    ok(await consent(setup), 'the written-reply consent is given once, through the real #srcmodelyes, and kept for the pages after it');
    await setup.close();
    for (let i = 0; i < COLD_PAGES; i++) {
      for (const door of ['typed', 'spoken']) {
        const p = await openPage(cx);
        if (door === 'spoken') await talkOn(p);
        let landed = 0;
        for (let t = 0; t <= (i === 0 ? WARM_TURNS : 0); t++) {
          const line = LINES[(i * 3 + t) % LINES.length];
          if (door === 'typed' ? await typed(p, line) : await spoken(p, line)) landed++;
        }
        const h = await harvest(p);
        pool.push(...h.samples); routesSeen.push(h.routes); pageErrs.push(...p.errs);
        if (i === 0) ok(landed === WARM_TURNS + 1, door + ': every turn on the first page filed a sample, ' + landed + ' of ' + (WARM_TURNS + 1));
        await p.close();
      }
    }
    await cx.close();
  }
  const rp = await openPage(await context(browser, {}));
  const base = await summarise(rp, pool, {
    'typed, cold': 'x.typed&&x.cold', 'typed, warm': 'x.typed&&!x.cold',
    'spoken, cold': '!x.typed&&x.cold', 'spoken, warm': '!x.typed&&!x.cold' });
  table(base);
  for (const k of Object.keys(base)) ok(base[k].totalSamples > 0, k + ' has real samples: ' + base[k].totalSamples);
  /* the four cohorts partition the pool: a summary that ignored its filter
     would hand every cohort the whole pool and still pass the line above */
  const parts = Object.values(base).reduce((n, s) => n + s.totalSamples, 0);
  ok(parts === pool.length && pool.some(x => x.typed) && pool.some(x => !x.typed),
    'the cohorts partition the pool: ' + parts + ' across four cohorts, ' + pool.length + ' filed, ' + pool.filter(x => x.typed).length + ' typed');
  ok(base['typed, warm'].stages.finalToApprovedText.samples === base['typed, warm'].totalSamples,
    'every warm typed turn reached an approved line: ' + base['typed, warm'].stages.finalToApprovedText.samples + ' of ' + base['typed, warm'].totalSamples);
  ok(base['spoken, warm'].stages.approvedTextToFirstAudio.samples === base['spoken, warm'].totalSamples,
    'every warm spoken turn reached first audio: ' + base['spoken, warm'].stages.approvedTextToFirstAudio.samples + ' of ' + base['spoken, warm'].totalSamples);
  ok(pool.every(x => Object.values(x).every(v => typeof v === 'number')), 'a filed sample, tags included, is numbers and nothing else');
  const routeTotals = {};
  for (const r of routesSeen) for (const [k, v] of Object.entries(r.routes)) routeTotals[k] = (routeTotals[k] || 0) + v;
  const outcomeTotals = {};
  for (const r of routesSeen) for (const [k, v] of Object.entries(r.outcomes)) outcomeTotals[k] = (outcomeTotals[k] || 0) + v;
  console.log('\n  routes taken ' + JSON.stringify(routeTotals) + '   model outcomes ' + JSON.stringify(outcomeTotals));
  /* the outcome tally against the screen: a model line the person read is
     an accepted line, and a hold is a line they did not */
  const shown = SHOWN;
  ok(shown > 0 && (outcomeTotals.accepted || 0) === shown && !outcomeTotals.safety_hold,
    'the model outcome tally matches the screen: ' + shown + ' model lines shown, ' + (outcomeTotals.accepted || 0) + ' counted accepted, ' + (outcomeTotals.safety_hold || 0) + ' counted held');
  console.log('  stand-ins: model and voice servers answer at once from this file; model and synthesis seconds are NOT in these figures');

  /* physical audio subset: the graph tap, a few spoken turns */
  console.log('\n=== P0-02: audio subset, playing event against the first sound in the audio graph ===');
  {
    const cx = await context(browser, { graph: true });
    const p = await openPage(cx);
    await consent(p);
    await talkOn(p);
    for (let t = 0; t < 4; t++) await spoken(p, LINES[(t + 2) % LINES.length]);
    const h = await harvest(p); pageErrs.push(...p.errs);
    const rows = h.graph.filter(g => g.playing != null);
    const heard = rows.filter(g => g.heard != null).map(g => Math.round(g.heard - g.playing)).sort((a, b) => a - b);
    console.log('  elements ' + h.graph.length + ', playing events ' + rows.length + ', first sound found in ' + heard.length + (h.graphError ? ', tap error: ' + h.graphError : ''));
    if (heard.length) console.log('  playing to first non-silent graph block, ms: ' + heard.join(', ') + '  (p50 ' + heard[Math.ceil(heard.length * .5) - 1] + ')');
    console.log('  this is the audio renderer, not a loudspeaker: physical onset is not measurable in a headless container');
    ok(rows.length > 0, 'the audio subset really played lines through the tap: ' + rows.length);
    await cx.close();
  }

  /* ================= P0-03 ================= */
  console.log('\n=== P0-03: animation on against animation off, same machine, same sentences ===');
  /* run twice each, interleaved, so neither arm is always the warm one */
  const arms = { on: { samples: [], landed: 0, fr: { frames: 0, ms: 0 }, text: [], held: 0 }, off: { samples: [], landed: 0, fr: { frames: 0, ms: 0 }, text: [], held: 0 } };
  const ABN = +(process.env.SRCRT_AB || 3);
  for (const arm of ['on', 'off', 'off', 'on']) {
    const cx = await context(browser, { reduced: arm === 'off' });
    const p = await openPage(cx, { animationOff: arm === 'off' });
    await consent(p);
    await talkOn(p);
    const fr = await frameRate(p, 800);
    /* text in the document when its approved mark lands: the check runs in
       a microtask straight after the mark, before any frame can */
    await p.evaluate(() => {
      window.__rt.text = [];
      const mark = srcTimingMark;
      srcTimingMark = function (name) {
        const r = mark.apply(this, arguments);
        if (name === 'approvedText') {
          const row = SRC_CHAT.filter(x => x.w === 'src').pop(), at = performance.now();
          Promise.resolve().then(() => {
            const q = row && row.q ? row.q.slice(0, 24) : '';
            /* textContent and not innerText: innerText forces a layout, which
               on the animated arm is the very cost under measurement */
            window.__rt.text.push({ inDom: !!q && document.body.textContent.indexOf(q) >= 0, ms: performance.now() - at });
          });
        }
        return r;
      };
    });
    let landed = 0;
    for (let t = 0; t < ABN; t++) if (await spoken(p, LINES[t % LINES.length])) landed++;
    for (let t = 0; t < ABN; t++) if (await typed(p, LINES[(t + 4) % LINES.length])) landed++;
    const h = await harvest(p); pageErrs.push(...p.errs);
    const a = arms[arm];
    a.samples.push(...h.samples); a.landed += landed; a.fr.frames += fr.frames; a.fr.ms += fr.ms;
    a.text.push(...await p.evaluate(() => window.__rt.text)); a.held += await p.evaluate(() => window.__rafHeld || 0);
    await cx.close();
  }
  const ab = {};
  for (const arm of Object.keys(arms)) {
    const s = await summarise(rp, arms[arm].samples, { ['animation ' + arm + ', spoken']: '!x.typed', ['animation ' + arm + ', typed']: 'x.typed' });
    Object.assign(ab, s);
    const a = arms[arm];
    console.log('\n  animation ' + arm + ': ' + a.fr.frames + ' animation frames ran in ' + Math.round(a.fr.ms) + ' ms, ' + a.held + ' frame requests held and never run, ' + a.landed + ' turns filed');
  }
  table(ab);
  const turns = 4 * ABN;
  ok(arms.on.fr.frames > 0, 'animation on really animated: ' + arms.on.fr.frames + ' frames in ' + Math.round(arms.on.fr.ms) + ' ms');
  ok(arms.off.held > 0, 'animation off really held frames the page asked for: ' + arms.off.held);
  for (const arm of ['on', 'off']) {
    const sp = ab['animation ' + arm + ', spoken'], ty = ab['animation ' + arm + ', typed'];
    ok(arms[arm].landed === turns, 'animation ' + arm + ': every turn filed, ' + arms[arm].landed + ' of ' + turns);
    ok(sp.stages.finalToApprovedText.samples === sp.totalSamples && sp.totalSamples > 0, 'animation ' + arm + ': every spoken turn reached its approved line');
    ok(sp.stages.approvedTextToFirstAudio.samples === sp.totalSamples, 'animation ' + arm + ': every spoken turn reached first audio');
    ok(sp.stages.audioEndToListeningStartRequest.samples === sp.totalSamples, 'animation ' + arm + ': every spoken turn restarted listening');
    ok(ty.stages.finalToApprovedText.samples === ty.totalSamples && ty.totalSamples > 0, 'animation ' + arm + ': every typed turn reached its approved line');
    const tx = arms[arm].text;
    ok(tx.length > 0 && tx.every(r => r.inDom), 'animation ' + arm + ': the approved line was in the document before any frame, ' + tx.filter(r => r.inDom).length + ' of ' + tx.length);
  }
  for (const k of ['finalToApprovedText', 'approvedTextToFirstAudio', 'audioEndToListeningStartRequest']) {
    const on = ab['animation on, spoken'].stages[k], off = ab['animation off, spoken'].stages[k];
    console.log('  ' + k.padEnd(34) + ' p50 on ' + on.p50 + ' ms, off ' + off.p50 + ' ms   p95 on ' + on.p95 + ' ms, off ' + off.p95 + ' ms   (n ' + on.samples + ' / ' + off.samples + ')');
  }

  /* ================= P0-08 ================= */
  console.log('\n=== P0-08: every line the voice did not say carries its reason ===');
  {
    /* four causes of silence, each forced through the real stSrcSpeak:
       a refused synthesis, a line held by the line check, a late answer the
       person has already talked past, and a reply that lands after a newer
       turn. Each must leave a different code. */
    let mode = 'ok', release = null;
    const releaseNext = async () => { for (let i = 0; i < 200 && !release; i++) await p.waitForTimeout(25); const r = release; release = null; return r; };
    const cx = await context(browser, { voice: r => {
      if (mode === 'refuse') return r.fulfill({ status: 503, headers: JSONH, body: JSON.stringify({ error: 'stand-in refusal' }) });
      if (mode === 'late') return new Promise(res => { release = () => res(r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: TONE })); });
      return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: TONE });
    } });
    const p = await openPage(cx);
    await consent(p);
    await talkOn(p);
    const why = () => p.evaluate(() => Object.assign({}, srcModelRouteSummary().voice || {}));
    const step = async (label, fn) => { const a = await why(); await fn(); await p.waitForTimeout(700); const b = await why();
      const d = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if ((b[k] || 0) !== (a[k] || 0)) d[k] = (b[k] || 0) - (a[k] || 0);
      console.log('  ' + label.padEnd(44) + ' ' + JSON.stringify(d)); return d; };

    const played = await step('an ordinary spoken turn', () => spoken(p, LINES[0]));
    mode = 'refuse';
    const refused = await step('the voice server refuses', async () => { await spoken(p, LINES[1]); });
    mode = 'ok';
    await p.waitForFunction(() => window.testRec && testRec.active && !ST_HUSH && !SRC_VOICE.el && !SRC_VOICE.pendingAbort, null, { timeout: 15000 });
    const held = await step('a line the line check holds', () => p.evaluate(() => new Promise(r => stSrcSpeak('You are broken.', { onEnd: r }))));
    mode = 'late';
    const talked = await step('a late line, the person mid sentence', async () => {
      await p.waitForFunction(() => window.testRec && testRec.active && !ST_HUSH && !SRC_VOICE.el && !SRC_VOICE.pendingAbort, null, { timeout: 15000 });
      const done = p.evaluate(() => new Promise(r => stSrcSpeak('I am here with you.', { onEnd: r })));
      const r1 = await releaseNext();
      await p.evaluate(() => { ST_LIVE = 'and then I'; });
      try { r1(); } catch (e) {} await done; await p.evaluate(() => { ST_LIVE = ''; });
    });
    const stale = await step('a late line after a newer one was asked', async () => {
      const first = p.evaluate(() => new Promise(r => stSrcSpeak('The first line.', { onEnd: r })));
      const r1 = await releaseNext();
      mode = 'ok';
      const second = p.evaluate(() => new Promise(r => stSrcSpeak('The second line.', { onEnd: r })));
      try { r1(); } catch (e) {} await first; await second;
    });
    const sum = await why();
    console.log('  totals ' + JSON.stringify(sum));
    ok((played.played || 0) >= 1, 'an ordinary turn is counted played');
    ok((refused.refused || 0) === 1, 'a refused synthesis is counted refused, not silent');
    ok((held.held || 0) === 1, 'a held line is counted held');
    ok((talked.talkedOver || 0) === 1, 'a line the person talked past is counted talkedOver');
    ok((stale.stale || 0) + (stale.cut || 0) >= 1 && (stale.played || 0) <= 1, 'a superseded line never plays late; it is counted ' + JSON.stringify(stale));
    const codes = [refused, held, talked].map(d => Object.keys(d).filter(k => k !== 'played').sort().join());
    ok(new Set(codes).size === 3, 'three different causes of silence leave three different codes: ' + codes.join(' | '));
    ok(Object.keys(sum).every(k => /^[a-zA-Z]+$/.test(k)) && Object.values(sum).every(v => Number.isInteger(v)), 'the voice tally is stable codes and counts, never a line');
    pageErrs.push(...p.errs);
    await cx.close();
  }

  ok(pageErrs.length === 0, 'no page error across the run' + (pageErrs.length ? ': ' + pageErrs.slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
