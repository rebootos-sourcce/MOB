#!/usr/bin/env node
/* ============================================================
   THE TALK BASELINE'S WALK, IN A REAL BROWSER.
        NODE_PATH=/opt/node22/lib/node_modules tools/gate-lock.sh node tests/talkbasepage.js
   tests/talkbase.js holds the scorer headless; this holds the two parts of
   tools/talkbase.js that only a browser can prove.

   collect. The live route cannot be run here, it spends the owner's model
   budget, so the same walk is run on a stand-in Worker answered from this
   file, and what is held is the plumbing the live run depends on: the build
   is served over http://localhost and not file://, the yes is given through
   the page's own button, every turn waits for the model reply to land
   rather than reading the thread before it arrives, the line the model
   wrote is marked as the model's, every talk and voice request is counted,
   and nothing reaches the real Worker. The local route is run too, network
   cut, and must reach nothing at all.

   timing --cdp. A browser started with a debugging port, the build open in
   it and timing samples filed, is read from outside the way a phone on a
   cable would be, and the verdict comes back from the page's own
   srcTimingSummary.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const T = require('../tools/talkbase.js');

let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAIL++; console.log('  FAIL  ' + m); } };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const LINE = 'That sounds like it stayed with you.';

/* answered the way tests/srcruntime.js answers: v1 ready, v2 off, which is
   one shape production has taken; every reply the one line above */
const origins = [];
function standin(r) {
  const q = r.request();
  origins.push(q.headers().origin || '');
  if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
  if (/\/v[12]\/talk(?:\/capabilities)?$/.test(q.url()) && q.method() === 'GET')
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, apiRevision: 'talk-capabilities-1',
      identityVersion: 'source-identity-1', v1: { state: 'ready' }, v2: { state: 'configured-off' }, provider: 'Anthropic', model: 'stand-in', on: true, by: 'Anthropic' }) });
  if (/\/talk\/reply$/.test(q.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ line: LINE, left: 40 }) });
  return r.fulfill({ status: 404, headers: JSONH, body: '{}' });
}

(async () => {
  const fx = T.loadFixture();
  const pick = fx.cases.slice(0, 2).map(c => c.id);

  console.log('\n=== a live run refuses without his go-ahead ===');
  const was = process.env.TALKBASE_LIVE; delete process.env.TALKBASE_LIVE;
  const refused = await T.collect({ route: 'live', cases: pick }).then(() => '', e => e.message);
  if (was !== undefined) process.env.TALKBASE_LIVE = was;
  ok(/TALKBASE_LIVE=yes/.test(refused), 'route live without TALKBASE_LIVE=yes stops before a browser opens: ' + refused);

  console.log('\n=== the walk, on a stand-in Worker ===');
  const run = await T.collect({ route: 'standin', standin, cases: pick, label: 'standin' });
  const turns = run.cases.reduce((n, c) => n + c.turns.length, 0);
  ok(run.cases.length === pick.length && turns > 0, 'walked ' + run.cases.length + ' cases, ' + turns + ' turns');
  ok(run.cases.every(c => c.consent === 'yes'), 'the yes was given through the page\'s own button on every page');
  ok(run.cases.every(c => c.turns.every(t => t.sent && t.settled)), 'every turn was sent and settled');
  const modelTurns = run.cases.reduce((n, c) => n + c.turns.filter(t => t.replies.some(r => r.model && r.q.indexOf(LINE) >= 0)).length, 0);
  ok(modelTurns > 0, 'the stand-in model\'s line was read off the thread and marked as the model\'s on ' + modelTurns + ' of ' + turns + ' turns');
  ok(run.network.talkCalls >= modelTurns, 'talk requests counted: ' + run.network.talkCalls);
  ok(run.outcomes.accepted >= modelTurns, 'the page\'s own outcome counter moved with it: ' + JSON.stringify(run.outcomes));
  ok(origins.length > 0 && origins.every(o => o === '' || /^http:\/\/localhost:\d+$/.test(o)), 'requests carried a localhost origin, never null: ' + Array.from(new Set(origins)).join(' '));
  ok(/^[0-9a-f]{64}$/.test(run.provenance.sha256) && run.provenance.stamp !== '' && run.fixture === fx.version,
    'provenance names the build (' + run.provenance.stamp + ') and the fixture');
  ok(run.metrics.pageErrors === 0, 'no page errors: ' + run.cases.map(c => c.pageErrors.join(' ')).join(' '));

  console.log('\n=== the walk, local, network cut ===');
  const local = await T.collect({ route: 'local', cases: pick, label: 'local' });
  ok(local.network.talkCalls === 0 && local.network.voiceCalls === 0, 'the local route sent nothing to the Worker');
  ok(local.metrics.turnsWithReply === local.metrics.turns, 'every local turn has a reply: ' + local.metrics.turnsWithReply + ' of ' + local.metrics.turns);
  ok(local.cases.every(c => c.turns.every(t => t.replies.every(r => !r.model))), 'no local reply is marked as the model\'s');

  console.log('\n=== the sheet takes both runs ===');
  const sh = T.blindSheet([run, local], fx, 'page');
  ok(Object.keys(sh.key.rows).length === pick.length * 2 && sh.csv.indexOf(LINE) >= 0, 'both runs on one blinded sheet');

  console.log('\n=== timing --cdp, read from a running browser ===');
  const { chromium } = require('playwright');
  const http = require('http'), fs = require('fs'), path = require('path');
  const body = fs.readFileSync(path.join(__dirname, '..', 'source.html'));
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html' }); r.end(body); });
  await new Promise(res => srv.listen(0, '127.0.0.1', res));
  const port = 9300 + Math.floor(Math.random() * 500);
  const b = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--remote-debugging-port=' + port] });
  try {
    const p = await b.newPage();
    await p.route(/\.workers\.dev\//, r => r.abort());
    await p.goto('http://localhost:' + srv.address().port + '/source.html?dev=1');
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 });
    await p.evaluate(n => { SRC_TIMING.samples = Array.from({ length: n }, () => ({ finalEvent: 0, firstAudio: 1200, interrupted: 2000, interruptStop: 2030, listeningReady: 2600 })); }, T.TARGETS.minSamples);
    const got = await T.timingOverCdp('http://127.0.0.1:' + port);
    const v = T.timingVerdict(got.summary);
    ok(got.summary.samples === T.TARGETS.minSamples && v.checks.firstAudioP50.verdict === 'pass' && v.checks.interruptStopP95.verdict === 'pass',
      'the page\'s own summary came back over the debugging port and graded: ' + v.overall);
    ok(got.stamp !== '', 'and named the build it was read from: ' + got.stamp);
  } finally { await b.close(); srv.close(); }

  console.log('\n' + PASS + ' passed, ' + FAIL + ' failed');
  process.exitCode = FAIL ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
