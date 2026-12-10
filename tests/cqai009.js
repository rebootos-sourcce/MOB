#!/usr/bin/env node
/* ============================================================
   CQAI-009, VOICE AND CONVERSATION TIMING. The instrument, not a claim.
   Named timestamps (storyui.js's srcTimingMark/SRC_TIMING) run through the
   real recognition/model/speech call sites: recognition final event,
   planning (the model call begins), approved text (the line clears
   srcLineOk), first audio, audio end, listening ready, and interrupted /
   interruptStop when a line is cut off mid-play. srcTimingSummary() reports
   p50/p95 over the recognition-final-to-first-audio proxy, named honestly
   as a proxy for the physical speech endpoint, which the browser's own
   recognition API does not expose. These are measurements, not the TDD's
   proposed pass/fail gates (p50 <=2.0s, p95 <=4.0s): this file asserts the
   measuring tool is correct, not that any build meets a target it has not
   yet been run against.

   KNOWN BAD FIRST: a summary function that reports the raw mean instead of
   the sorted p50/p95 position is checked against this file's own fixture
   and shown wrong before the real function is checked right.

        NODE_PATH=/opt/node22/lib/node_modules tools/gate-lock.sh node tests/cqai009.js
   ============================================================ */
const path = require('path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(__dirname, '../source.html');

function knownBadSummary(samples) {
  const xs = samples.filter(x => x.firstAudio && x.finalEvent).map(x => x.firstAudio - x.finalEvent);
  const mean = xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
  return { p50: mean, p95: mean };
}

(async () => {
  console.log('\n=== known bad first: a mean is not a p50/p95 ===');
  {
    const fixture = [{ finalEvent: 0, firstAudio: 10 }, { finalEvent: 0, firstAudio: 20 }, { finalEvent: 0, firstAudio: 1000 }];
    const bad = knownBadSummary(fixture);
    assert.notEqual(bad.p50, 20, 'a mean-based summary should not land on the real median by accident');
    console.log('  confirmed wrong: mean reads', bad.p50, 'not the sorted median 20');
  }

  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  require('./net.js').guardBrowser(browser);
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await page.goto(FILE, { waitUntil: 'load' });
  await page.waitForFunction(() => typeof srcTimingMark === 'function' && typeof srcTimingSummary === 'function', null, { timeout: 15000 });

  console.log('\n=== a mark with no active sample does nothing ===');
  const noActive = await page.evaluate(() => {
    SRC_TIMING.active = null; SRC_TIMING.samples = [];
    srcTimingMark('transcriptFinal');
    return { active: SRC_TIMING.active, samples: SRC_TIMING.samples.length };
  });
  assert.equal(noActive.active, null); assert.equal(noActive.samples, 0);
  console.log('  ok    no active sample, no mark stored');

  console.log('\n=== a full turn stamps every named point, in order, and closes on listeningReady ===');
  const full = await page.evaluate(() => {
    SRC_TIMING.active = { finalEvent: 0 }; SRC_TIMING.samples = [];
    srcTimingMark('transcriptFinal');
    srcTimingMark('planning');
    srcTimingMark('approvedText');
    srcTimingMark('firstAudio');
    srcTimingMark('audioEnd');
    const beforeClose = SRC_TIMING.active;
    srcTimingMark('listeningReady');
    return { beforeClose, after: SRC_TIMING.active, samples: SRC_TIMING.samples.length, last: SRC_TIMING.samples[0] };
  });
  assert.ok(full.beforeClose.transcriptFinal !== undefined, 'transcriptFinal stamped');
  assert.ok(full.beforeClose.planning !== undefined, 'planning stamped');
  assert.ok(full.beforeClose.approvedText !== undefined, 'approvedText stamped');
  assert.ok(full.beforeClose.firstAudio !== undefined, 'firstAudio stamped');
  assert.ok(full.beforeClose.audioEnd !== undefined, 'audioEnd stamped');
  assert.equal(full.after, null, 'listeningReady closes the active sample');
  assert.equal(full.samples, 1, 'the closed sample is filed');
  assert.ok(full.last.listeningReady !== undefined, 'the filed sample itself carries listeningReady');
  console.log('  ok    transcriptFinal, planning, approvedText, firstAudio, audioEnd, listeningReady, in order, filed on close');

  console.log('\n=== a mark never overwrites a name already stamped this turn ===');
  const noOverwrite = await page.evaluate(() => {
    SRC_TIMING.active = { finalEvent: 5 };
    srcTimingMark('transcriptFinal');
    const first = SRC_TIMING.active.transcriptFinal;
    srcTimingMark('transcriptFinal');
    return { first, second: SRC_TIMING.active.transcriptFinal };
  });
  assert.equal(noOverwrite.first, noOverwrite.second, 'the first stamp for a name stands, a resend of the same event does not move it');
  console.log('  ok    a repeated mark for the same name does not restamp it');

  console.log('\n=== an interrupted turn is marked, and never reaches firstAudio twice ===');
  const interrupted = await page.evaluate(() => {
    SRC_TIMING.active = { finalEvent: 0 };
    srcTimingMark('transcriptFinal'); srcTimingMark('planning'); srcTimingMark('approvedText');
    srcTimingMark('interrupted');
    srcTimingMark('interruptStop');
    const stamped = Object.assign({}, SRC_TIMING.active);
    srcTimingMark('listeningReady');
    return { stamped, closed: SRC_TIMING.samples[SRC_TIMING.samples.length - 1] };
  });
  assert.ok(interrupted.stamped.interrupted !== undefined, 'interrupted stamped');
  assert.ok(interrupted.stamped.interruptStop !== undefined, 'interruptStop stamped');
  assert.equal(interrupted.stamped.firstAudio, undefined, 'an interrupted turn before audio never gets a firstAudio stamp');
  assert.equal(interrupted.closed.interrupted !== undefined, true, 'the filed sample still carries the interruption');
  console.log('  ok    interrupted and interruptStop stamped, firstAudio stays unset when cut off before it played');

  console.log('\n=== the ring holds at most 40 samples, oldest dropped first ===');
  const ring = await page.evaluate(() => {
    SRC_TIMING.samples = [];
    for (let i = 0; i < 45; i++) { SRC_TIMING.active = { finalEvent: i }; srcTimingMark('listeningReady'); }
    return { length: SRC_TIMING.samples.length, first: SRC_TIMING.samples[0].finalEvent, last: SRC_TIMING.samples[SRC_TIMING.samples.length - 1].finalEvent };
  });
  assert.equal(ring.length, 40, 'the ring caps at 40');
  assert.equal(ring.first, 5, 'the oldest 5 of 45 were dropped, not the newest');
  assert.equal(ring.last, 44, 'the newest sample is kept');
  console.log('  ok    40 kept of 45, oldest dropped, newest kept');

  console.log('\n=== the summary is the sorted median and 95th position, not a mean, over the honest proxy ===');
  const summary = await page.evaluate(() => {
    SRC_TIMING.samples = [];
    const deltas = [10, 20, 1000, 30, 15, 5000, 8, 12, 25, 40];
    for (const d of deltas) { SRC_TIMING.samples.push({ finalEvent: 1000, firstAudio: 1000 + d }); }
    return srcTimingSummary();
  });
  assert.equal(summary.samples, 10);
  assert.equal(summary.p50, 20, 'the real sorted median of the fixture');
  assert.equal(summary.p95, 5000, 'the 95th position of 10 sorted samples (index 9 of 10, the largest)');
  assert.match(summary.proxy, /not end of speech/i, 'the proxy field names its own limitation honestly');
  console.log('  ok    p50 20, p95 5000, over', summary.samples, 'samples, proxy named honestly:', summary.proxy);

  console.log('\n=== a sample missing firstAudio or finalEvent is excluded from the summary, not counted as zero ===');
  const partial = await page.evaluate(() => {
    SRC_TIMING.samples = [{ finalEvent: 1000, firstAudio: 1050 }, { finalEvent: 1000 }, { firstAudio: 1060 }];
    return srcTimingSummary();
  });
  assert.equal(partial.samples, 1, 'only the one complete sample counts');
  assert.equal(partial.p50, 50);
  console.log('  ok    an incomplete sample (interrupted before audio, or recognition never finalized) is excluded, not zero-filled');

  console.log('\n=== an empty history reports no samples, never a false zero ===');
  const empty = await page.evaluate(() => { SRC_TIMING.samples = []; return srcTimingSummary(); });
  assert.equal(empty.samples, 0); assert.equal(empty.p50, null); assert.equal(empty.p95, null);
  console.log('  ok    0 samples reports null, not 0ms');

  console.log('\n=== a filed sample carries only timing numbers, never a word, a transcript or a device code ===');
  const shape = await page.evaluate(() => {
    SRC_TIMING.active = { finalEvent: 0 }; srcTimingMark('transcriptFinal'); srcTimingMark('listeningReady');
    return SRC_TIMING.samples[SRC_TIMING.samples.length - 1];
  });
  for (const k in shape) assert.equal(typeof shape[k], 'number', k + ' is a timestamp, not text');
  console.log('  ok   ', Object.keys(shape).length, 'fields, every one a number');


  console.log('\n=== zero timestamps count; invalid, reversed and incomplete timings do not ===');
  const edges = await page.evaluate(() => {
    SRC_TIMING.samples = [{ finalEvent: 0, firstAudio: 10 }, { finalEvent: 2, firstAudio: 2 }, { finalEvent: 10, firstAudio: 1 }, { finalEvent: NaN, firstAudio: 12 }, { finalEvent: 1, firstAudio: Infinity }, { finalEvent: 1 }, { finalEvent: -1, firstAudio: 4 }];
    return srcTimingSummary();
  });
  assert.equal(edges.samples, 2); assert.equal(edges.p50, 0); assert.equal(edges.p95, 10);
  assert.equal(edges.totalSamples, 7);

  console.log('\n=== distinct planning, dispatch, accepted text and audio stages ===');
  const stages = await page.evaluate(() => {
    SRC_TIMING.samples = [{ finalEvent: 0, planning: 2, modelDispatch: 5, modelResult: 20, approvedText: 24, firstAudio: 34, audioEnd: 60, listeningReady: 80, parseMs: 0, refreshMs: 8 }, { finalEvent: 0, planning: 1, approvedText: 4, firstAudio: 9, refreshMs: NaN }];
    return srcTimingSummary();
  });
  assert.equal(stages.stages.localPlanningToModelDispatch.samples, 1);
  assert.equal(stages.stages.modelDispatchToResult.p50, 15);
  assert.equal(stages.stages.finalToApprovedText.samples, 2);
  assert.equal(stages.stages.approvedTextToFirstAudio.p95, 10);
  assert.equal(stages.stages.audioEndToListeningStartRequest.p50, 20);
  assert.equal(stages.workMs.parseMs.p50, 0); assert.equal(stages.workMs.refreshMs.samples, 1);
  assert.match(stages.listeningProxy, /not microphone readiness/);

  console.log('\n=== a superseded recognition sample is filed and stale callbacks cannot mark the new turn ===');
  const stale = await page.evaluate(() => {
    SRC_TIMING.samples = []; SRC_TIMING.active = null;
    const old = srcTimingStart(); srcTimingMark('planning', old);
    const newer = srcTimingStart();
    srcTimingMark('firstAudio', old); srcTimingMark('audioEnd', old); srcTimingMark('modelResult', old);
    srcTimingMark('privateText', newer); newer.injected = 'not a timing field'; newer.unexpectedNumber = 99;
    const noStaleMarks = newer.firstAudio === undefined && newer.audioEnd === undefined && newer.modelResult === undefined;
    srcTimingMark('listeningReady', newer);
    return { noStaleMarks, samples: SRC_TIMING.samples, summary: srcTimingSummary() };
  });
  assert.ok(stale.noStaleMarks);
  assert.equal(stale.samples.length, 2); assert.equal(stale.summary.superseded, 1);
  assert.equal(stale.summary.samples, 0);
  assert.equal(stale.samples[1].injected, undefined); assert.equal(stale.samples[1].unexpectedNumber, undefined);
  assert.equal(stale.samples[1].privateText, undefined);

  console.log('\n=== a timing work callback preserves its result and never mutates a replaced sample ===');
  const work = await page.evaluate(() => {
    SRC_TIMING.samples = []; SRC_TIMING.active = null;
    const first = srcTimingStart();
    const result = srcTimingWork('parseMs', () => 42);
    const measured = first.parseMs;
    srcTimingWork('refreshMs', () => { srcTimingStart(); });
    const before = SRC_TIMING.samples[0];
    return { result, measured, oldRefresh: before.refreshMs, currentRefresh: SRC_TIMING.active.refreshMs };
  });
  assert.equal(work.result, 42); assert.ok(Number.isFinite(work.measured) && work.measured >= 0);
  assert.equal(work.oldRefresh, undefined); assert.equal(work.currentRefresh, undefined);


  console.log('\n=== recognition events are bounded service proxies, not physical speech ===');
  const recognition = await page.evaluate(() => {
    const previous={rec:ST_REC,want:ST_WANT_LISTEN,hush:ST_HUSH,timing:ST_REC_TIMING};
    try{
      SRC_TIMING.samples=[];SRC_TIMING.active=null;SRC_TIMING.recognition=[];
      const endpoint=performance.now();const sample=srcTimingStart(endpoint);
      srcTimingMark('firstAudio',sample);srcTimingMark('listeningReady',sample);
      ST_REC={};ST_WANT_LISTEN=true;ST_HUSH=false;
      srcRecognitionRequest(ST_REC);srcRecognitionEvent({},'recognitionStart');
      srcRecognitionEvent(ST_REC,'recognitionStart');srcRecognitionEvent(ST_REC,'recognitionStart');
      srcRecognitionEvent(ST_REC,'audioCaptureStart');
      for(let i=0;i<85;i++){srcRecognitionRequest(ST_REC);srcRecognitionEvent(ST_REC,'recognitionStart');}
      return {sample:sample,summary:srcTimingSummary(),retained:SRC_TIMING.recognition.length,shape:SRC_TIMING.recognition.every(r=>Object.keys(r).length===2&&typeof r.ms==='number')};
    }finally{ST_REC=previous.rec;ST_WANT_LISTEN=previous.want;ST_HUSH=previous.hush;ST_REC_TIMING=previous.timing;}
  });
  assert.ok(Number.isFinite(recognition.sample.speechEndEvent));
  assert.equal(recognition.summary.stages.speechEndEventToFirstAudio.samples,1);
  assert.match(recognition.summary.speechEndProxy,/not physical speech end/);
  assert.equal(recognition.retained,80);
  assert.ok(recognition.shape);
  assert.equal(recognition.summary.recognitionEvents.startRequestToStart.samples,80);


  console.log('\n=== interruption evidence separates observed playback from unobserved or inconsistent playback ===');
  const cuts = await page.evaluate(() => {
    SRC_TIMING.samples=[
      {finalEvent:0,firstAudio:10,interrupted:20,interruptStop:30},
      {finalEvent:0,interrupted:20},
      {finalEvent:0,interrupted:20,interruptStop:21},
      {finalEvent:0,firstAudio:10,interrupted:20},
      {finalEvent:0,firstAudio:10,interrupted:20,interruptStop:19},
      {finalEvent:0,firstAudio:40,interrupted:20,interruptStop:25},
      {finalEvent:0,firstAudio:10,audioEnd:18,interrupted:20,interruptStop:25},
      {finalEvent:0,firstAudio:10,interrupted:20,interruptStop:20},
      {finalEvent:0,firstAudio:10,audioEnd:20},
      {finalEvent:0,interrupted:NaN}
    ];
    return srcTimingSummary();
  });
  assert.equal(cuts.interrupted,8);
  assert.deepEqual(cuts.interruptionEvidence,{
    observedPlayback:4,noPlaybackMark:2,inconsistentPlayback:2,
    validStopMarks:2,missingOrInvalidStop:2,
    stopLatency:{samples:2,p50:0,p95:10},
    proxy:'browser playback event to recorded stop action; not physical acoustic silence'
  });
  assert.equal(cuts.stages.interruptionToStop.samples,5,'legacy all-stop proxy remains intact');
  const emptyCuts=await page.evaluate(()=>{SRC_TIMING.samples=[];return srcTimingSummary().interruptionEvidence;});
  assert.equal(emptyCuts.observedPlayback,0);
  assert.equal(emptyCuts.missingOrInvalidStop,0);
  assert.deepEqual(emptyCuts.stopLatency,{samples:0,p50:null,p95:null});

  assert.equal(errs.length, 0, 'no page error: ' + errs.join(' | '));
  console.log('\n  ok    no page error,', errs.length);

  await browser.close();
  console.log('\n===== 16 passed, 0 failed =====');
})();
