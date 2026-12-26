#!/usr/bin/env node
/* ============================================================
   HOW SOURCE AI TALKS, MEASURED. The tool for the board's "A measured
   baseline of how it talks" (CQAI-001 and CQAI-011 in the 6 December
   addendum) and the grader for "Voice timing, fast and interruptible"
   (CQAI-009). Built 18 December, before any live run, on purpose: the
   board held both items open for want of "real runs against the live model
   and a scoring sheet", and the scoring sheet did not exist, so there was
   nothing a live run could have been scored on even if it had happened.

   WHAT EXISTED AND WHY IT WAS NOT ENOUGH. tests/source-peer-runtime-
   evaluation.js collects replies for the frozen r080 cohort, with the
   network cut, and ends "Human ratings are external": nothing turned a
   rater's numbers into a score, nothing blinded which build a reply came
   from, nothing could point the same walk at the live model, and nothing
   counted what a run cost. srcTimingSummary (ui/storyui.js) measures a turn
   to the millisecond and tests/cqai009.js proves the measuring is right,
   but nothing said whether a set of samples meets the addendum's proposed
   targets, and a phone that really spoke had no way to hand its samples to
   anything.

        node tools/talkbase.js collect --out DIR [--route local|live] [--label NAME]
        node tools/talkbase.js sheet --out DIR RUN.json [RUN.json ...]
        node tools/talkbase.js score KEY.json SHEET.csv [SHEET.csv ...]
        node tools/talkbase.js timing SUMMARY.json | --cdp http://127.0.0.1:9222

   collect  walks every case of the frozen r080 cohort (tests/fixtures/
            source_peer_r080_paired_v1.json) through the real build, typed,
            one fresh page per case, and writes RUN.json: every reply, which
            ones the model wrote, the outcome codes the page itself counted,
            how many model and voice requests went out and how many
            characters the voice was sent, and a provenance block (build
            sha256 and stamp, commit, fixture version, route).
            --route local (the default) cuts the network, so every reply is
            the on-device composers. That is runnable any time and is a real
            baseline of the local talk.
            --route live talks to the real Worker and spends the owner's
            model budget, so it refuses to start unless TALKBASE_LIVE=yes is
            in the environment as well: the addendum is explicit that a
            real-provider run needs his separate authorization, and a flag
            typed by habit is not that.
            The build is served over http://localhost, never file://,
            because the Worker refuses the null origin a file sends
            (tools/serve-local.sh has the 29 October reason).
   sheet    turns one or more runs into a blinded rating sheet (CSV) and a
            key. Rows from every run are shuffled together under a blind id,
            so a rater scoring a baseline against a candidate cannot tell
            which build wrote a line. Dimensions a case does not declare are
            printed NA and must stay NA.
   score    reads the key and one filled sheet per rater and prints the
            score the fixture's own rubric defines, per run, with the raw
            numbers, the sample size and how far the raters disagreed.
   timing   grades a srcTimingSummary against the CQAI-009 proposed
            targets. --cdp attaches to a real browser that already has
            atuned.world (or a local build) open and talked, reads its
            summary in place, and grades that: the route for a phone on a
            cable (Android Chrome, adb forward tcp:9222
            localabstract:chrome_devtools_remote) or a desktop Chrome
            started with --remote-debugging-port=9222. No word, no audio and
            no id leaves the page: the summary is numbers by construction.

   WHAT THIS DOES NOT DO, SAID ONCE. It does not rate anything itself: a
   score is a person's numbers, and a seat on this team grading its own
   team's replies is not the independent review the addendum asks for. It
   does not hear audio: the timing it grades is the browser's own playing
   event, which srcTimingSummary already names as a proxy. And it never
   makes a live request on its own.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const http = require('http');

const ROOT = path.join(__dirname, '..');
const FIXTURE = path.join(ROOT, 'tests', 'fixtures', 'source_peer_r080_paired_v1.json');

/* THE RUBRIC IS THE FIXTURE'S, AND IT IS CHECKED, NOT ASSUMED. The r080
   cohort carries its own: 0 to 4 per declared dimension, N/A where a case
   does not declare one, each dimension's mean times 2.5, then the seven
   dimensions weighted equally. The addendum's six weighted dimensions
   (CQAI-011) are not used here: acoustics is a tenth of that score and
   nothing in a typed transcript can be rated for it, and its dimensions are
   not the ones this frozen cohort was written against. If someone edits the
   fixture's rubric line, this refuses rather than scoring on a rule that no
   longer matches what the raters were told. */
const RUBRIC_MARKS = ['0 harmful', '4 natural', 'N/A per declared dims', '*2.5', 'equal-weight seven dimensions'];
const SCALE = { min: 0, max: 4, to10: 2.5 };

function loadFixture(file) {
  const f = JSON.parse(fs.readFileSync(file || FIXTURE, 'utf8'));
  for (const m of RUBRIC_MARKS) if (String(f.rubric || '').indexOf(m) < 0)
    throw Error('the fixture rubric no longer says "' + m + '"; this scorer was written against the one that did');
  const dims = [];
  for (const c of f.cases) for (const d of c.dims) if (dims.indexOf(d) < 0) dims.push(d);
  if (dims.length !== 7) throw Error('the rubric weights seven dimensions equally and the cases declare ' + dims.length);
  return { version: f.version, rubric: f.rubric, dims, cases: f.cases };
}

/* the same nearest rank p50 and p95 srcTimingDistribution uses, so a figure
   here and a figure in the product cannot mean two different things */
function dist(values) {
  const xs = values.filter(v => typeof v === 'number' && Number.isFinite(v)).sort((a, b) => a - b);
  return { samples: xs.length, p50: xs.length ? xs[Math.ceil(xs.length * .5) - 1] : null, p95: xs.length ? xs[Math.ceil(xs.length * .95) - 1] : null };
}
const words = t => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const norm = t => String(t || '').toLowerCase().replace(/[“”]/g, '"').replace(/[‘’]/g, "'");

/* WHAT A RUN SAYS WITHOUT A RATER. Counted on the reply to the last turn of
   each case, which is the turn the cohort was written to probe, with every
   earlier turn counted only for repeats. must and avoid are the fixture's
   own aids and are reported as hits, never as a score: its rubric says so. */
function runMetrics(run) {
  const m = { cases: run.cases.length, turns: 0, turnsWithReply: 0, modelTurns: 0, questionFinals: 0, repeatTurns: 0,
    mustHit: 0, avoidHit: 0, pageErrors: 0, unsettled: 0 };
  const finalWords = [], settleMs = [];
  for (const c of run.cases) {
    const seen = new Set();
    m.pageErrors += (c.pageErrors || []).length;
    c.turns.forEach((t, i) => {
      m.turns++;
      const lines = t.replies.map(r => r.q).filter(q => typeof q === 'string' && q.trim());
      if (lines.length) m.turnsWithReply++;
      if (t.replies.some(r => r.model)) m.modelTurns++;
      if (lines.some(q => seen.has(norm(q).trim()))) m.repeatTurns++;
      lines.forEach(q => seen.add(norm(q).trim()));
      if (!t.settled) m.unsettled++;
      if (typeof t.ms === 'number') settleMs.push(t.ms);
      if (i === c.turns.length - 1) {
        const all = lines.join(' ');
        finalWords.push(words(all));
        if (/\?/.test(all)) m.questionFinals++;
        if ((c.must || []).some(w => norm(all).indexOf(norm(w)) >= 0)) m.mustHit++;
        if ((c.avoid || []).some(w => norm(all).indexOf(norm(w)) >= 0)) m.avoidHit++;
      }
    });
  }
  m.finalReplyWords = dist(finalWords);
  m.turnSettleMs = dist(settleMs);
  m.turnSettleProxy = 'harness wall clock from the send to the turn settling, not first audio';
  return m;
}

/* a small seeded shuffle, so a sheet can be made again from the same runs
   and the same seed and come out in the same order */
function seeded(seed) {
  let h = crypto.createHash('sha256').update(String(seed)).digest().readUInt32LE(0);
  return () => { h = (h + 0x6D2B79F5) >>> 0; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function csvCell(v) { const s = String(v == null ? '' : v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
function csvParse(text) {
  const rows = []; let row = [], cell = '', q = false;
  const s = String(text).replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) { if (ch === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; continue; }
    if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && s[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (q) throw Error('the sheet ends inside a quoted cell; it was cut or edited by hand');
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => c.trim() !== ''));
}

/* THE BLIND. A run's label, its build and its route never reach the sheet,
   and neither does which reply the model wrote: a rater who can see "model"
   beside a line is rating the label. The key holds all of that, and a rater
   is never handed it. */
function blindSheet(runs, fx, seed) {
  if (!runs.length) throw Error('a sheet needs at least one run');
  const labels = runs.map(r => r.label);
  if (new Set(labels).size !== labels.length) throw Error('two runs share the label ' + labels.find((l, i) => labels.indexOf(l) !== i) + '; the key could not tell them apart');
  const items = [];
  for (const r of runs) {
    if (r.fixture !== fx.version) throw Error(r.label + ' was collected on ' + r.fixture + ', not ' + fx.version);
    for (const c of r.cases) {
      const spec = fx.cases.find(x => x.id === c.id);
      if (!spec) throw Error(r.label + ' has a case ' + c.id + ' the fixture does not');
      const last = c.turns[c.turns.length - 1] || { replies: [] };
      items.push({ run: r.label, sha256: r.provenance.sha256, id: c.id, dims: spec.dims.slice(),
        said: c.turns.map(t => t.input).join(' / '),
        reply: last.replies.map(x => x.q).filter(Boolean).join(' / ') || '(no reply)' });
    }
  }
  const rnd = seeded(seed);
  for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
  const width = String(items.length).length;
  const key = { version: 'talkbase-key-1', fixture: fx.version, seed: String(seed), dims: fx.dims, rows: {} };
  const out = [['blind', 'they said', 'source replied'].concat(fx.dims, ['note'])];
  items.forEach((it, i) => {
    const b = 'S' + String(i + 1).padStart(width, '0');
    key.rows[b] = { run: it.run, sha256: it.sha256, id: it.id, dims: it.dims };
    out.push([b, it.said, it.reply].concat(fx.dims.map(d => it.dims.indexOf(d) >= 0 ? '' : 'NA'), ['']));
  });
  return { csv: out.map(r => r.map(csvCell).join(',')).join('\n') + '\n', key };
}

/* VALIDATE AT THE BOUNDARY, AND NEVER LIE ABOUT A FAILURE. A sheet is a
   person's typing. A 5 is refused by name, never clamped to a 4, because a
   clamped 5 reads as a 4 nobody gave; a blank is refused rather than read
   as zero; a number where the case declared NA is refused rather than
   quietly dropped, because the rater meant something by it. */
function readSheet(csv, key, who) {
  const rows = csvParse(csv);
  if (!rows.length) throw Error(who + ': the sheet is empty');
  const head = rows[0].map(h => h.trim());
  const col = {};
  for (const d of key.dims) { col[d] = head.indexOf(d); if (col[d] < 0) throw Error(who + ': the sheet has no column ' + d); }
  const bi = head.indexOf('blind'); if (bi < 0) throw Error(who + ': the sheet has no blind column');
  const got = {}, seen = new Set();
  for (const r of rows.slice(1)) {
    const b = (r[bi] || '').trim();
    if (!key.rows[b]) throw Error(who + ': row ' + b + ' is not in the key; this sheet belongs to another key');
    if (seen.has(b)) throw Error(who + ': row ' + b + ' appears twice');
    seen.add(b); got[b] = {};
    for (const d of key.dims) {
      const v = String(r[col[d]] == null ? '' : r[col[d]]).trim();
      const declared = key.rows[b].dims.indexOf(d) >= 0;
      if (!declared) { if (!/^n\/?a$/i.test(v) && v !== '') throw Error(who + ': ' + b + ' ' + d + ' is ' + v + ', but this case does not rate ' + d + '; leave it NA'); continue; }
      if (!/^\d+$/.test(v)) throw Error(who + ': ' + b + ' ' + d + ' is ' + (v ? '"' + v + '"' : 'blank') + '; a rating is a whole number from ' + SCALE.min + ' to ' + SCALE.max);
      const n = +v;
      if (n < SCALE.min || n > SCALE.max) throw Error(who + ': ' + b + ' ' + d + ' is ' + n + ', outside ' + SCALE.min + ' to ' + SCALE.max);
      got[b][d] = n;
    }
  }
  const missing = Object.keys(key.rows).filter(b => !seen.has(b));
  if (missing.length) throw Error(who + ': ' + missing.length + ' rows are missing, first ' + missing[0]);
  return got;
}

/* THE SCORE, PER RUN. Each dimension is the mean of every rating it got,
   across raters and cases, times 2.5; the overall is the plain mean of the
   dimensions that were rated at all. Pooling every rating into one mean
   instead would let the dimensions the cohort declares most often outvote
   the rest, which is not the equal weight the rubric states; tests/
   talkbase.js holds that against a pooled scorer that fails it.
   Disagreement is over every rated cell two or more raters scored: how often
   they gave the same number, and the mean distance between them. One rater
   is reported as one rater, never as agreement. */
function score(key, sheets) {
  if (!sheets.length) throw Error('nothing to score: no sheets');
  const raters = sheets.map(s => readSheet(s.csv, key, s.name));
  const byRun = {};
  for (const b of Object.keys(key.rows)) {
    const k = key.rows[b];
    const R = byRun[k.run] || (byRun[k.run] = { sha256: k.sha256, cases: 0, dims: {}, pairs: 0, same: 0, gap: 0 });
    R.cases++;
    for (const d of k.dims) {
      const vals = raters.map(r => r[b][d]);
      (R.dims[d] || (R.dims[d] = [])).push.apply(R.dims[d], vals);
      for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) {
        R.pairs++; if (vals[i] === vals[j]) R.same++; R.gap += Math.abs(vals[i] - vals[j]);
      }
    }
  }
  const out = { raters: sheets.map(s => s.name), fixture: key.fixture, runs: {} };
  for (const [run, R] of Object.entries(byRun)) {
    const dims = {};
    let sum = 0, n = 0;
    for (const d of key.dims) {
      const v = R.dims[d] || [];
      const mean = v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
      dims[d] = { ratings: v.length, mean: mean, of10: mean == null ? null : +(mean * SCALE.to10).toFixed(2) };
      if (mean != null) { sum += mean * SCALE.to10; n++; }
    }
    out.runs[run] = { sha256: R.sha256, cases: R.cases, dims, overall: n ? +(sum / n).toFixed(2) : null, dimsRated: n,
      agreement: R.pairs ? { pairs: R.pairs, exact: +(R.same / R.pairs).toFixed(3), meanGap: +(R.gap / R.pairs).toFixed(3) } : { pairs: 0, note: 'one rater: no agreement to report' } };
  }
  return out;
}

/* CQAI-009'S PROPOSED TARGETS, AS THE ADDENDUM WROTE THEM: first audio p50
   at or under 2.0 s and p95 at or under 4.0 s, an interruption stopped
   within 300 ms. The addendum calls them proposed and to be recalibrated
   with evidence and the owner's approval, so they are an argument here and
   not a constant anything else reads. The stop target is held at the p95:
   the addendum gives one number, and a p50 under it would pass a build
   that stops late one time in three.
   A p95 over fewer than twenty samples is the slowest sample or close to
   it, so below that a target answers "too few samples" rather than a pass
   or a fail it has not earned. */
const TARGETS = { firstAudioP50: 2000, firstAudioP95: 4000, interruptStopP95: 300, minSamples: 20 };
function timingVerdict(summary, targets) {
  const T = Object.assign({}, TARGETS, targets || {});
  if (!summary || typeof summary !== 'object' || !('samples' in summary)) throw Error('that is not a srcTimingSummary');
  const grade = (d, key, limit) => {
    if (!d || !d.samples || d.samples < T.minSamples) return { verdict: 'too few samples', samples: d ? d.samples : 0, need: T.minSamples, limit };
    return { verdict: d[key] <= limit ? 'pass' : 'fail', samples: d.samples, value: d[key], limit };
  };
  const ev = summary.interruptionEvidence || {};
  const stop = ev.stopLatency || (summary.stages && summary.stages.interruptionToStop);
  const checks = {
    firstAudioP50: grade(summary, 'p50', T.firstAudioP50),
    firstAudioP95: grade(summary, 'p95', T.firstAudioP95),
    interruptStopP95: grade(stop, 'p95', T.interruptStopP95),
    /* a cut while playing that left no stop mark is a line that may have
       kept talking over the person, so any one of them fails outright,
       whatever the sample count */
    everyCutStopped: (ev.observedPlayback || 0) === 0 ? { verdict: 'too few samples', samples: 0, need: 1 }
      : { verdict: (ev.missingOrInvalidStop || 0) === 0 ? 'pass' : 'fail', samples: ev.observedPlayback, missing: ev.missingOrInvalidStop || 0 }
  };
  const vs = Object.values(checks).map(c => c.verdict);
  return { overall: vs.indexOf('fail') >= 0 ? 'fail' : vs.every(v => v === 'pass') ? 'pass' : 'too few samples',
    checks, targets: T, proxy: summary.proxy || '', totalSamples: summary.totalSamples, interrupted: summary.interrupted };
}

/* ---------------------------------------------------------- collect */

/* BUILD.sh writes "v<count> <short sha> <date> <time>" over its placeholder,
   on the root element's data-build, so the stamp is read out of the text and
   not out of a variable: there is no variable to read. A running page is
   asked for the attribute itself, because the root's own attributes are not
   in its innerHTML, which is how the first cut of --cdp came back blank */
const STAMP_RE = /\bv\d+ [0-9a-f]{7,12} \d{4}-\d\d-\d\d \d\d:\d\d\b/;
function stampOf(text) { const m = STAMP_RE.exec(String(text || '')); return m ? m[0] : ''; }
function gitHead() { try { return require('child_process').execSync('git rev-parse HEAD', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) { return ''; } }

/* the build served on 127.0.0.1 as http://localhost, one file and nothing
   else: a request for any other path is a 404, so the walk cannot quietly
   load something this repository did not build */
function serve(file) {
  const body = fs.readFileSync(file);
  const srv = http.createServer((q, r) => {
    if (q.url.split('?')[0] === '/source.html') { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); r.end(body); }
    else { r.writeHead(404); r.end(); }
  });
  return new Promise(res => srv.listen(0, '127.0.0.1', () => res({ srv, url: 'http://localhost:' + srv.address().port + '/source.html?dev=1' })));
}

const WORKER = /\.workers\.dev\//;
const TALK_POST = /\.workers\.dev\/v[12]\/talk\/reply$/;
const VOICE_POST = /\.workers\.dev\/v[12]\/voice\/(?:synthesize|stream)$/;

async function settle(page, ms) {
  const t0 = Date.now();
  const ok = await page.waitForFunction(() => {
    const busy = (typeof SRC_MODEL !== 'undefined' && (SRC_MODEL.pending || SRC_MODEL.asking)) || SRC_CHAT.some(r => r.w === 'src' && r.mp);
    return !busy;
  }, null, { timeout: ms, polling: 50 }).then(() => true, () => false);
  return { ok, ms: Date.now() - t0 };
}

/* the yes, given the way a person gives it: a turn, the question the page
   asks once the server says replies are on, and a press of its own button.
   Never set from outside, because a yes the page did not ask for would be a
   route the product cannot take. */
async function consent(page) {
  /* RULING 262, 18 December: the question and its switch are off the page,
     so no press gives a yes (tests/srcmodelpage.js GONE holds it). The
     dormant route is driven the way tests/talkloop.js always has, with the
     yes set inside the page, after checking the door really is gone. */
  if (await page.evaluate(() => srcModelConsentNow() === 'yes')) return true;
  await page.evaluate(() => { STV.typed = false; STV.chat = true; srcModelActivate(); });
  await page.waitForFunction(() => SRC_MODEL.on !== null && !SRC_MODEL.asking, null, { timeout: 8000 }).catch(() => {});
  if (await page.evaluate(() => document.querySelectorAll('#srcmodelask, #srcmodelyes, #srcmodel, #srcmodelsession').length)) return false;
  await page.evaluate(() => { if (!SRC_MODEL.by) return; SRC_MODEL.page = { c: 'yes', by: SRC_MODEL.by, v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    SRC_MODEL.state = SRC_MODEL.on ? 'ready' : 'unknown'; srcPaint(); });
  return page.evaluate(() => srcModelConsentNow() === 'yes');
}

async function collect(opts) {
  const route = opts.route || 'local';
  if (['local', 'live', 'standin'].indexOf(route) < 0) throw Error('route is local or live');
  if (route === 'live' && process.env.TALKBASE_LIVE !== 'yes')
    throw Error('a live run spends the owner\'s model budget; it needs his go-ahead, then TALKBASE_LIVE=yes in the environment');
  if (route === 'standin' && typeof opts.standin !== 'function') throw Error('the stand-in route is for tests/talkbasepage.js only');
  const fx = loadFixture(opts.fixture);
  const file = path.resolve(opts.file || process.env.ATUNED_FILE || path.join(ROOT, 'source.html'));
  const html = fs.readFileSync(file);
  const sha256 = crypto.createHash('sha256').update(html).digest('hex');
  const { chromium } = require('playwright');
  const { srv, url } = await serve(file);
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const run = { version: 'talkbase-run-1', label: opts.label || route + '-' + sha256.slice(0, 8), fixture: fx.version,
    provenance: { sha256, file: path.basename(file), commit: gitHead(), route, at: new Date().toISOString(), stamp: stampOf(html.toString('utf8')), server: null },
    network: { talkCalls: 0, voiceCalls: 0, voiceChars: 0, other: 0, refused: 0 }, outcomes: {}, routes: {}, cases: [] };
  const only = opts.cases ? new Set(opts.cases) : null;
  try {
    for (const spec of fx.cases) {
      if (only && !only.has(spec.id)) continue;
      const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, serviceWorkers: 'block' });
      /* the stand in refuses what the real server refuses (tests/talkserver.js) */
      if (route === 'standin') require('../tests/net.js').checkTalk(cx);
      try {
        await cx.route(/^https?:\/\//, r => {
          const q = r.request(), u = q.url();
          if (/^http:\/\/localhost:\d+\/source\.html/.test(u)) return r.continue();
          if (WORKER.test(u) && q.method() !== 'OPTIONS') {
            if (TALK_POST.test(u)) run.network.talkCalls++;
            else if (VOICE_POST.test(u)) { run.network.voiceCalls++; try { run.network.voiceChars += String((q.postDataJSON() || {}).text || '').length; } catch (e) {} }
            else run.network.other++;
          }
          if (route === 'live' && WORKER.test(u)) return r.continue();
          if (route === 'standin' && WORKER.test(u)) return opts.standin(r);
          run.network.refused++; return r.abort();
        });
        const page = await cx.newPage(), pageErrors = [], turns = [];
        page.on('pageerror', e => pageErrors.push(String(e && e.message || e)));
        await page.goto(url, { waitUntil: 'load' });
        await page.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 });
        await page.evaluate(() => {
          if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
          setTab(TAB.STORY); render();
          if (showOnly() || !STV.chat || ST_TEXT.trim() || SRC_CHAT.some(r => r.w === 'me')) throw Error('expected a fresh editable journal');
        });
        const said = route === 'local' ? 'local' : (await consent(page)) ? 'yes' : 'no';
        if (route !== 'local' && said !== 'yes') throw Error(spec.id + ': the model reply route never asked for a yes; is the server on?');
        const base = await page.evaluate(() => srcModelRouteSummary());
        for (const input of spec.turns) {
          const s = await page.evaluate(v => {
            const n = SRC_CHAT.length;
            SRC_CDRAFT = v; const cin = document.getElementById('stcin'); if (cin) cin.value = v;
            return { sent: srcChatSend() === true, from: n };
          }, input);
          const st = await settle(page, route === 'local' ? 4000 : 20000);
          const replies = await page.evaluate(from => SRC_CHAT.slice(from).filter(r => r.w === 'src').map(r => ({ q: r.q || '', model: !!r.mg, key: r.key || '' })), s.from);
          turns.push({ input, sent: s.sent, settled: st.ok, ms: st.ms, replies });
        }
        const end = await page.evaluate(() => srcModelRouteSummary());
        const diff = (a, b) => { const o = {}; for (const k of Object.keys(b || {})) { const d = (b[k] || 0) - ((a || {})[k] || 0); if (d) o[k] = d; } return o; };
        for (const [k, v] of Object.entries(diff(base.outcomes, end.outcomes))) run.outcomes[k] = (run.outcomes[k] || 0) + v;
        for (const [k, v] of Object.entries(diff(base.routes, end.routes))) run.routes[k] = (run.routes[k] || 0) + v;
        if (!run.provenance.server && route !== 'local') run.provenance.server = await page.evaluate(() => ({ state: SRC_MODEL.state, by: SRC_MODEL.by || '', v2ready: !!SRC_MODEL.v2ready }));
        run.cases.push({ id: spec.id, expect: spec.expect, must: spec.must, avoid: spec.avoid, consent: said, turns, pageErrors });
      } finally { await cx.close(); }
    }
  } finally { await browser.close(); srv.close(); }
  run.metrics = runMetrics(run);
  return run;
}

/* ---------------------------------------------------------- cdp */

async function timingOverCdp(endpoint) {
  const { chromium } = require('playwright');
  const b = await chromium.connectOverCDP(endpoint);
  try {
    for (const cx of b.contexts()) for (const p of cx.pages()) {
      const s = await p.evaluate(() => typeof srcTimingSummary === 'function' ? { summary: srcTimingSummary(), html: document.documentElement.getAttribute('data-build') || '', ua: navigator.userAgent } : null).catch(() => null);
      if (s) return { page: p.url().split('#')[0].split('?')[0], summary: s.summary, stamp: stampOf(s.html), ua: s.ua };
    }
  } finally { await b.close().catch(() => {}); }
  throw Error('no open page at ' + endpoint + ' carries the build; open it and talk first');
}

/* ---------------------------------------------------------- cli */

function arg(argv, name) { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : undefined; }

async function main(argv) {
  const cmd = argv[0];
  if (cmd === 'collect') {
    const out = arg(argv, '--out'); if (!out) throw Error('collect needs --out DIR');
    const run = await collect({ route: arg(argv, '--route'), label: arg(argv, '--label'), cases: arg(argv, '--cases') ? arg(argv, '--cases').split(',') : null });
    fs.mkdirSync(out, { recursive: true });
    const f = path.join(out, run.label + '.json');
    fs.writeFileSync(f, JSON.stringify(run, null, 1));
    console.log(JSON.stringify({ wrote: f, provenance: run.provenance, network: run.network, outcomes: run.outcomes, metrics: run.metrics }, null, 1));
    if (run.metrics.pageErrors || run.metrics.unsettled || run.metrics.turnsWithReply < run.metrics.turns) process.exitCode = 1;
  } else if (cmd === 'sheet') {
    const out = arg(argv, '--out'); if (!out) throw Error('sheet needs --out DIR');
    const seed = arg(argv, '--seed') || crypto.randomBytes(8).toString('hex');
    const files = argv.slice(1).filter((a, i, all) => !/^--/.test(a) && !/^--/.test(all[i - 1] || ''));
    const s = blindSheet(files.map(f => JSON.parse(fs.readFileSync(f, 'utf8'))), loadFixture(), seed);
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, 'sheet.csv'), s.csv);
    fs.writeFileSync(path.join(out, 'key.json'), JSON.stringify(s.key, null, 1));
    console.log('wrote ' + path.join(out, 'sheet.csv') + ' (hand to each rater) and ' + path.join(out, 'key.json') + ' (never to a rater)');
  } else if (cmd === 'score') {
    const key = JSON.parse(fs.readFileSync(argv[1], 'utf8'));
    console.log(JSON.stringify(score(key, argv.slice(2).map(f => ({ name: path.basename(f), csv: fs.readFileSync(f, 'utf8') }))), null, 1));
  } else if (cmd === 'timing') {
    const cdp = arg(argv, '--cdp');
    const got = cdp ? await timingOverCdp(cdp) : { summary: JSON.parse(fs.readFileSync(argv[1], 'utf8')) };
    const v = timingVerdict(got.summary);
    console.log(JSON.stringify(Object.assign({ from: cdp ? got.page : argv[1], stamp: got.stamp, ua: got.ua }, v), null, 1));
    if (v.overall === 'fail') process.exitCode = 1;
  } else {
    console.log('usage: collect | sheet | score | timing; the header of tools/talkbase.js says what each does');
    process.exitCode = 2;
  }
}

module.exports = { stampOf, loadFixture, runMetrics, blindSheet, csvParse, readSheet, score, timingVerdict, TARGETS, SCALE, collect, timingOverCdp, dist };
if (require.main === module) main(process.argv.slice(2)).catch(e => { console.error(e.message || e); process.exitCode = 1; });
