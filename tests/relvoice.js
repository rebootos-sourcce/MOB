#!/usr/bin/env node
/* ============================================================
   HIT, KEEP, NOT A HIT, SAID ALOUD, through the real release card. 21
   November, the Release module's voice-commands item.

   engine/relhit.js already parsed a spoken phrase (relHitHear) and wrote it
   through the one door (relHitVoice to relHitDecide), and tests/relhit.js
   holds that headless. Nothing in the browser ever opened a microphone and
   called it: the engine's own header says "the browser half, which opens the
   microphone and calls relHitVoice, is a separate item and lives in
   ui/release.js". This holds that half, on a real run's finished card, with
   the browser's SpeechRecognition replaced by a stand in the gate drives, so
   what it hears and how sure it was are the gate's to choose:

     1  the microphone press is on the card when hits are, and is not pressed
     2  pressing it opens one recogniser, outlines the first unjudged row, and
        only then reads as pressed
     3  "hit", heard clearly, confirms that row through the same log the Hit
        button writes, as a voice line, and the outline moves to the next row
     4  "keep" holds the next one, hold's own alias
     5  "release" changes nothing and says why, the engine's collision rule
     6  a clear command heard below the confidence floor changes nothing
     7  a final the browser reports twice is answered once
     8  an interim result is never acted on
     9  the Hit buttons read what the voice wrote, and the count is the log's
    10  closing the card stops the recogniser

   Checked against the known bad case first: on the build from before the
   browser half (origin/main 5d8c784b) check 1 fails, there is no press, and
   every check after it fails with it.

     NODE_PATH=/opt/node22/lib/node_modules node tests/relvoice.js
     RELVOICE_HTML=file   against another build
   ============================================================ */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(process.env.RELVOICE_HTML || path.join(ROOT, 'source.html'));
const CHROME = process.env.CHROME || require('playwright').chromium.executablePath();
let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAIL++; console.log('  FAIL  ' + m); } };
const J = x => JSON.stringify(x);
const A = x => Array.isArray(x) ? x : [];
const T = x => typeof x === 'string' ? x : '';
const booted = async p => {
  try { await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 }); } catch (e) { }
  try { await p.waitForTimeout(500); await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); }); } catch (e) { }
};
const ev = async (page, fn, arg) => { try { return await page.evaluate(fn, arg); } catch (e) { return { err: String(e.message).split('\n')[0] }; } };

/* THE STAND IN. Every recogniser the page makes is kept on window.__SR, with
   what was started and aborted, and __say(text, conf, final, index) hands
   the newest one a result shaped the way Chromium shapes it. */
const FAKE_SR = () => {
  window.__SR = [];
  function SR() { this.started = 0; this.aborted = 0; this.continuous = false; this.interimResults = false; window.__SR.push(this); }
  SR.prototype.start = function () { this.started++; };
  SR.prototype.stop = function () { this.aborted++; };
  SR.prototype.abort = function () { this.aborted++; };
  window.SpeechRecognition = SR; window.webkitSpeechRecognition = SR;
  window.__say = function (text, conf, fin, idx) {
    var r = window.__SR[window.__SR.length - 1]; if (!r || !r.onresult) return false;
    var res = [{ transcript: text, confidence: conf }]; res.isFinal = fin !== false;
    var list = []; list[idx || 0] = res;
    r.onresult({ resultIndex: idx || 0, results: list }); return true;
  };
};

(async () => {
  if (!fs.existsSync(SRC)) { console.log(path.relative(ROOT, SRC) + ' is missing: build first'); process.exit(1); }
  const { chromium } = require('playwright');
  const browser = await chromium.launch({ executablePath: CHROME });
  require('./net.js').guardBrowser(browser);
  for (const [W, H] of [[1600, 1000], [390, 844]]) {
    console.log('\n=== the release card, marked by voice, at ' + W + ' ===');
    const ctx = await browser.newContext({ viewport: { width: W, height: H } });
    const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
    await page.addInitScript(FAKE_SR);
    await page.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' }); await booted(page);
    /* a field with patterns running, picked by hand on a saboteur's own
       addresses, the same set up tests/releasechain.js section 8 uses */
    const pick = await ev(page, () => {
      REL_WORD_S = 0.0004; REL_GAP_S = 0.001; REL_HEAD_S = 0; REL_FRAME_S = 0;
      CURP.ui.voice = false; CURP.ui.tone = false;
      CHARGES.forEach(function (c) { S.charge[c] = 7; }); pSave();
      var sab = (compute().sabs || []).filter(function (o) { return !o.over; })[0];
      var ids = sab ? leaves(sab).map(function (n) { return n.i; }).slice(0, 3) : [];
      relPick(ids, null);
      var d = document.getElementById('reldose'); if (d) { d.value = '1'; d.dispatchEvent(new Event('change')); }
      return { sab: sab ? sab.nm : null, ids: ids };
    });
    ok(pick && pick.ids && pick.ids.length > 0, 'a charged field has a saboteur to run on: ' + J(pick));
    await page.click('#relgo');
    await page.click('#relbegin');
    await page.waitForFunction(() => RUN.phase === 'done', null, { timeout: 180000 }).catch(() => { });
    await ev(page, () => { var b = (RUN.settleAt&&(RUN.settleAt-=REL_SETTLE_S*1000,relSecond()),null); if (b) b.click(); });
    await page.waitForFunction(() => document.querySelector('#rel [data-relhit]'), null, { timeout: 20000 }).catch(() => { });
    const items = await ev(page, () => { var s = relHitSession(CURP, RUN.id); return s ? s.items.map(function (x) { return x.id; }) : []; });
    ok(Array.isArray(items) && items.length >= 2, 'the finished card presents at least two patterns to mark: ' + J(items));

    /* 1 */
    const b0 = await ev(page, () => { var b = document.getElementById('relhitv'); return b ? { p: b.getAttribute('aria-pressed'), l: b.getAttribute('aria-label') } : null; });
    ok(b0 && b0.p === 'false', '1. the microphone press is on the card, not pressed: ' + J(b0));

    /* 2 */
    /* clicked through the page and not page.click, so a build with no press
       reports every check below as failed rather than ending the run */
    await ev(page, () => { var b = document.getElementById('relhitv'); if (b) b.click(); });
    const s1 = await ev(page, () => ({ n: window.__SR.length, st: window.__SR.map(function (r) { return r.started; }),
      p: document.getElementById('relhitv').getAttribute('aria-pressed'),
      on: [].slice.call(document.querySelectorAll('#rel .rel-hv-on')).map(function (e) { return e.getAttribute('data-relrow'); }),
      line: document.getElementById('relhitvs').textContent }));
    ok(s1.n === 1 && s1.st[0] === 1, '2. one recogniser, started once: ' + J(s1.st));
    ok(s1.p === 'true', '2. the press reads as pressed once it has started');
    ok(A(s1.on).length === 1 && A(s1.on)[0] === items[0], '2. the first unjudged row, and only it, is outlined: ' + J(s1.on));
    ok(/^Listening for .+\. Say hit, keep or not a hit\.$/.test(T(s1.line)), '2. the line names the row and the three commands: ' + J(s1.line));

    /* 3 */
    await ev(page, () => window.__say('Hit', 0.95, true, 0));
    const s3 = await ev(page, p => {
      var last = CURP.relhit.log[CURP.relhit.log.length - 1];
      return { st: relHitState(CURP, RUN.id, p), mode: last.mode, raw: last.raw, conf: last.conf,
        on: [].slice.call(document.querySelectorAll('#rel .rel-hv-on')).map(function (e) { return e.getAttribute('data-relrow'); }),
        btn: (document.querySelector('#rel [data-relhit="' + p + '"][data-relcmd="hit"]') || {}).getAttribute('aria-pressed') };
    }, items[0]);
    ok(s3.st === 'confirmed' && s3.mode === 'voice' && s3.raw === 'hit' && s3.conf === 0.95, '3. "Hit" confirms the row as a voice line on the one log: ' + J(s3));
    ok(s3.btn === 'true', '3. that row\'s own Hit button reads pressed, painted off the same log');
    ok(A(s3.on).length === 1 && A(s3.on)[0] === items[1], '3. the outline moves to the next unjudged row: ' + J(s3.on));

    /* 4 */
    await ev(page, () => window.__say('keep', 0.9, true, 1));
    const st4 = await ev(page, p => relHitState(CURP, RUN.id, p), items[1]);
    ok(st4 === 'held', '4. "keep" holds the next row: ' + st4);

    /* 5 and 6, against the next unjudged row when there is one, else nothing */
    const n0 = await ev(page, () => CURP.relhit.log.length);
    await ev(page, () => window.__say('release', 0.99, true, 2));
    const s5 = await ev(page, () => ({ n: CURP.relhit.log.length, line: (document.getElementById('relhitvs') || {}).textContent || '' }));
    ok(s5.n === n0, '5. "release" writes nothing: ' + s5.n + ' against ' + n0);
    if (items.length > 2) {
      ok(/Release is the run itself/.test(T(s5.line)), '5. and says why, in the engine\'s own sentence: ' + J(s5.line));
      await ev(page, () => window.__say('not a hit', 0.5, true, 3));
      const s6 = await ev(page, p => ({ n: CURP.relhit.log.length, st: relHitState(CURP, RUN.id, p), line: document.getElementById('relhitvs').textContent }), items[2]);
      ok(s6.n === n0 && s6.st === 'shown', '6. a command below the floor changes nothing: ' + J(s6));
      ok(/not clearly enough/.test(T(s6.line)), '6. and says so: ' + J(s6.line));
      /* 7: the same final index again is the browser repeating itself */
      await ev(page, () => window.__say('not a hit', 0.95, true, 4));
      const n7a = await ev(page, () => CURP.relhit.log.length);
      await ev(page, () => window.__say('not a hit', 0.95, true, 4));
      const n7b = await ev(page, () => CURP.relhit.log.length);
      ok(n7a === n0 + 1 && n7b === n7a, '7. a final reported twice is one line: ' + n0 + ' then ' + n7a + ' then ' + n7b);
    } else {
      ok(/Every pattern here is marked/.test(T(s5.line)), '5. with every row judged the microphone has closed and says so: ' + J(s5.line));
    }

    /* 8 */
    const pre8 = await ev(page, () => ({ n: CURP.relhit.log.length, on: REL_HV.on }));
    if (pre8.on) {
      await ev(page, () => window.__say('hit', 0.99, false, 9));
      const n8 = await ev(page, () => CURP.relhit.log.length);
      ok(n8 === pre8.n, '8. an interim result is never acted on');
    } else ok(true, '8. nothing left listening to hand an interim to');

    /* 9 */
    const s9 = await ev(page, () => {
      var c = relHitCount(CURP), conf = relHitSession(CURP, RUN.id).items.filter(function (x) { return x.state === 'confirmed'; }).length;
      return { c: c.hits, conf: conf, pressed: document.querySelectorAll('#rel [data-relhit][data-relcmd="hit"][aria-pressed="true"]').length,
        n: document.getElementById('relhitn').textContent };
    });
    ok(s9.c === s9.conf && s9.pressed === s9.conf, '9. the count, the log and the pressed Hit buttons agree: ' + J(s9));

    /* 10 */
    const left = await ev(page, () => { if (!REL_HV.on) document.getElementById('relhitv').click(); return !!relHvNext(); });
    const live = await ev(page, () => REL_HV.on);
    await ev(page, () => relClose());
    const s10 = await ev(page, () => { var r = window.__SR[window.__SR.length - 1]; return { on: REL_HV.on, ab: r.aborted, rec: !!REL_HV.rec }; });
    ok(live === left, '10. the microphone opens again exactly when an unjudged row is left: ' + J({ left: left, live: live }));
    ok(s10.on === false && s10.rec === false && (live ? s10.ab > 0 : true), '10. closing the card stops the recogniser: ' + J(s10));

    ok(errs.length === 0, 'no page errors: ' + J(errs.slice(0, 3)));
    await ctx.close();
  }

  /* ============================================================
     HEAVY OR HIT, SAID WHILE THE LINES PLAY, 5 December (plan R4.2, the
     spoken stop of R4.3, on R2.10's relLineHear and relLineBind). The same
     stand in, on a run that is playing rather than a finished card. The
     walker is slowed so a line holds, and the line in the room is read off
     REL_LV, the record of what the narrator could have said, so the gate
     chooses when a word lands against when its line began.

       L1  the switch is on the setup card, off; nothing listens before Begin
       L2  Begin opens one recogniser, because the person switched it on
       L3  heavy, said well into a line, marks that line Heavy, as a tap does
       L4  a second word never takes the mark off: set only, never a toggle
       L5  heavy while the narrator reads a line holding heavy is its echo
       L6  a faint word marks nothing
       L7  a word just after a line changes marks the line that just ended
       L8  stop pauses, and never ends the run
       L9  End stops the recogniser, and the voice marks reach the record
       L10 a new pick asks again: the switch is off and nothing listens
       L11 a denied microphone leaves the run playing and says so

     Known bad first: against the build before this change L1 fails, there
     is no switch, and every check after it fails with it. */
  {
    console.log('\n=== heavy said while the lines play, at 1600 ===');
    const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
    await page.addInitScript(FAKE_SR);
    await page.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' }); await booted(page);
    const setup = `window.__lvRun=function(){
      REL_WORD_S = 6; REL_GAP_S = 6; REL_HEAD_S = 6; REL_FRAME_S = 6;
      CURP.ui.voice = false; CURP.ui.tone = false;
      CHARGES.forEach(function (c) { S.charge[c] = 7; }); pSave();
      var ids = W.filter(function (x) { return x.cf && x.sq >= 1; }).sort(function (a, b) { return b.sq - a.sq; }).slice(0, 1).map(function (x) { return x.i; });
      relPick(ids, null); RUN.dose = 4; RUN.open = true; relRender(); return ids;};
     window.__lvAt=function(o){var now=performance.now(); REL_LV.cur=Object.assign({rid:RUN.id,idx:0,pass:0,at:now-5000,text:'I am letting go of believing that I am alone'},o.cur||{});
      REL_LV.prev=o.prev?Object.assign({rid:RUN.id,at:now-9000,end:now-(o.cur&&o.cur.at!==undefined?0:5000),text:'I am letting go of feeling small'},o.prev):null;
      if(o.cur&&o.cur.at==='now')REL_LV.cur.at=now; if(o.prev&&o.prev.end==='now')REL_LV.prev.end=now;};`;
    await page.evaluate(setup);
    const l1 = await ev(page, () => { var ids = __lvRun(); var b = document.getElementById('rellv');
      return { ids: ids, sw: b ? b.getAttribute('aria-checked') : null, sr: window.__SR.length, lv: !!RUN.lv }; });
    ok(l1.sw === 'false' && l1.lv === false, 'L1. Mark by voice is on the setup card, off: ' + J(l1));
    ok(l1.sr === 0, 'L1. and nothing listens before the person asks: ' + l1.sr);
    const l2 = await ev(page, () => { var b = document.getElementById('rellv'); if (b) b.click();
      var pre = window.__SR.length; relBegin(); clearTimeout(RUN.timer);
      RUN.phase = 'run'; RUN.idx = 0; RUN.pass = 0; relStep(); clearTimeout(RUN.timer);
      return { pre: pre, n: window.__SR.length, st: window.__SR.map(function (r) { return r.started; }), lv: !!RUN.lv, hv: REL_HV.on, live: !!REL_LV.rec,
        cur: REL_LV.cur && { rid: REL_LV.cur.rid === RUN.id, idx: REL_LV.cur.idx, pass: REL_LV.cur.pass, t: !!REL_LV.cur.text } }; });
    ok(l2.pre === 0 && l2.n === 1 && l2.st[0] === 1 && l2.lv && l2.live, 'L2. Begin opens one recogniser, started once, because the switch was on: ' + J(l2));
    ok(l2.cur && l2.cur.rid && l2.cur.idx === 0 && l2.cur.pass === 0 && l2.cur.t, 'L2. and the walker tells it which line is in the room: ' + J(l2.cur));
    const l3 = await ev(page, () => { __lvAt({}); window.__say('heavy', 0.95, true, 0);
      var row = document.querySelector('#rel [data-relh="0:0"]');
      return { h: RUN.heavy['0:0'], row: row ? row.getAttribute('aria-pressed') : 'no row' }; });
    ok(l3.h === 'bank', 'L3. heavy said well into the line marks it Heavy, in the bank, as a tap does: ' + J(l3));
    ok(l3.row === 'true' || l3.row === 'no row', 'L3. and its row reads pressed where it is drawn: ' + J(l3.row));
    const l4 = await ev(page, () => { __lvAt({}); window.__say('hit', 0.95, true, 1); return RUN.heavy['0:0']; });
    ok(l4 === 'bank', 'L4. hit on the same line leaves the mark on, never toggles it off: ' + J(l4));
    const l5 = await ev(page, () => { __lvAt({ cur: { pass: 1, text: 'I am letting go of believing that I am completely alone and life is too heavy' } });
      window.__say('heavy', 0.99, true, 2); var a = RUN.heavy['0:1'];
      __lvAt({ cur: { pass: 1, text: 'I am letting go of feeling heavily afraid' } }); window.__say('heavy', 0.99, true, 3);
      return { a: a, b: RUN.heavy['0:1'] }; });
    ok(l5.a === undefined && l5.b === undefined, 'L5. heavy while the narrator reads heavy, or heavily, is its echo and marks nothing: ' + J(l5));
    const l6 = await ev(page, () => { __lvAt({ cur: { pass: 2 } }); window.__say('heavy', 0.5, true, 4); return RUN.heavy['0:2']; });
    ok(l6 === undefined, 'L6. a word below the floor marks nothing: ' + J(l6));
    const l7 = await ev(page, () => { __lvAt({ cur: { pass: 3, at: 'now' }, prev: { idx: 0, pass: 2, end: 'now' } });
      window.__say('hit', 0.95, true, 5); return { prev: RUN.heavy['0:2'], cur: RUN.heavy['0:3'] }; });
    ok(l7.prev === 'bank' && l7.cur === undefined, 'L7. a word just after the line changed marks the line that just ended: ' + J(l7));
    const l8 = await ev(page, () => { window.__say('stop', 0.95, true, 6); return { p: RUN.paused, ph: RUN.phase, done: !!RUN.done, open: RUN.open }; });
    ok(l8.p === true && l8.ph === 'run' && l8.done === false && l8.open === true, 'L8. stop pauses the run and does not end it: ' + J(l8));
    const l9 = await ev(page, () => { var r = window.__SR[window.__SR.length - 1];
      var k0 = meterPosKey(relAt(0).key, 0), k2 = meterPosKey(relAt(0).key, 2);
      RUN.paused = false; RUN.idx = 0; RUN.pass = 3; RUN.halted = true; relCoolDown();
      var was = JSON.stringify([RUN.heavy, (CURP.meter && CURP.meter.heavy) || []]);
      window.__say('heavy', 0.99, true, 7);
      var late = JSON.stringify([RUN.heavy, (CURP.meter && CURP.meter.heavy) || []]) !== was;
      var h = (CURP.meter && CURP.meter.heavy) || [];
      return { ab: r.aborted, rec: !!REL_LV.rec, late: late, k0: h.indexOf(k0) >= 0, k2: h.indexOf(k2) >= 0,
        t0: (meterHeavyText(CURP, k0) || {}).exact === true }; });
    /* the recogniser the lines were marked with is stopped; one stays open through the rest for directions only (voice walk, 21 December) */
    ok(l9.ab > 0 && l9.late === false, 'L9. the lines end, their recogniser is stopped, and a final after it marks nothing: ' + J(l9));
    ok(l9.k0 && l9.k2 && l9.t0, 'L9. the lines marked by voice are on the record, exact, the way a tapped mark is: ' + J(l9));
    const l10 = await ev(page, () => { relClose(); __lvRun(); var b = document.getElementById('rellv');
      return { lv: !!RUN.lv, sw: b ? b.getAttribute('aria-checked') : null, rec: !!REL_LV.rec }; });
    ok(l10.lv === false && l10.sw === 'false' && l10.rec === false, 'L10. a new pick asks again, off, and nothing listens: ' + J(l10));
    const l11 = await ev(page, () => { document.getElementById('rellv').click(); relBegin(); clearTimeout(RUN.timer);
      var r = window.__SR[window.__SR.length - 1]; r.onerror({ error: 'not-allowed' });
      var line = (document.getElementById('msgdock') || document.body).innerText || '';
      var out = { lv: !!RUN.lv, rec: !!REL_LV.rec, open: RUN.open, ph: RUN.phase, said: /microphone permission/.test(line) };
      relClose(); return out; });
    ok(l11.lv === false && l11.rec === false && l11.open === true && l11.ph !== 'idle', 'L11. a denied microphone switches marking by voice off and the run goes on: ' + J(l11));
    ok(l11.said === true, 'L11. and the status line says why: ' + J(l11.said));
    ok(errs.length === 0, 'no page errors: ' + J(errs.slice(0, 3)));
    await ctx.close();
  }

  /* ============================================================
     WHAT CHANGED, ASKED ALOUD WHEN THE REST ENDS, 5 December (plan R4.4, on
     rvHear in engine/practice.js). The studio voice needs the server, so it
     is replaced by a stand in that records what it was asked to say and
     hands back its own end when the gate says, which is how the gate holds
     the microphone shut while the question plays.

       Q1  with Mark by voice off, the rest ends and nothing is spoken or heard
       Q2  with it on, the rest's end speaks the one fixed question
       Q3  and no microphone opens while the question is playing
       Q4  it opens once the question has ended, one recogniser
       Q5  "worse" is heard as Heavier, written once for the session, through
           the one writer the buttons use, and the microphone is closed
       Q6  a reply that is not an answer writes nothing, says so, and the
           buttons stay; the microphone is not opened again

     Known bad first: against the build before this change Q2 fails, nothing
     is spoken, and Q3 to Q6 fail with it. */
  {
    console.log('\n=== what changed, asked aloud when the rest ends ===');
    const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
    await page.addInitScript(FAKE_SR);
    await page.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' }); await booted(page);
    await page.evaluate(`window.__askRun=function(lv){
      CURP.ui.tone = false; uiSet('restoff', false);
      CHARGES.forEach(function (c) { S.charge[c] = 7; }); pSave();
      var ids = W.filter(function (x) { return x.cf && x.sq >= 1; }).sort(function (a, b) { return b.sq - a.sq; }).slice(0, 2).map(function (x) { return x.i; });
      relPick(ids, null); RUN.dose = 4; RUN.open = true; relRender();
      if (lv) document.getElementById('rellv').click();
      window.__spoke = []; window.__end = null;
      window.relVoiceOn = function () { return true; };
      window.speakStudio = function (t, r, s, onend) { window.__spoke.push(t); window.__end = onend; return true; };
      relBegin(); clearTimeout(RUN.timer);
      /* Voice on opens the microphone by itself (DECISIONS.md, the run listens by default), so "off" is a press */
      if (!lv && RUN.lv) relLvOff();
      RUN.phase = 'run'; RUN.idx = RUN.plan.length; RUN.pass = 0; relCoolDown();
      return ids;};
     window.__restEnds=function(){ window.__spoke = []; RUN.settleAt = Date.now() - REL_SETTLE_S * 1000 - 50; relSecond(); };`);
    const q1 = await ev(page, () => { __askRun(false); var n = window.__SR.length; __restEnds();
      var out = { spoke: window.__spoke.slice(), sr: window.__SR.length - n, ask: !!RUN.ask, settled: !!RUN.settled }; relClose(); return out; });
    ok(q1.ask && q1.settled, 'Q1. the run ended, rested and asks what changed: ' + J(q1));
    ok(A(q1.spoke).length === 0 && q1.sr === 0 && !q1.err, 'Q1. with Mark by voice off, nothing is spoken and no microphone opens: ' + J(q1));
    const q2 = await ev(page, () => { __askRun(true); var n0 = window.__SR.length; __restEnds();
      return { spoke: window.__spoke.slice(), q: REL_ASK_Q, n: window.__SR.length - n0, lv: !!RUN.lv, end: typeof window.__end }; });
    ok(A(q2.spoke).length === 1 && q2.spoke[0] === q2.q, 'Q2. the rest\'s end speaks the one fixed question: ' + J(q2.spoke));
    ok(q2.n === 0, 'Q3. and no microphone is open while it plays: ' + q2.n);
    const q4 = await ev(page, async () => { var n0 = window.__SR.length; window.__end(); await new Promise(r => setTimeout(r, 30));
      var r = window.__SR[window.__SR.length - 1]; return { n: window.__SR.length - n0, st: r ? r.started : 0, cont: r ? r.continuous : null }; });
    ok(q4.n === 1 && q4.st === 1 && q4.cont === false, 'Q4. once the question ends, one recogniser opens, for one reply: ' + J(q4));
    const q5 = await ev(page, async () => { var n0 = ((CURP.practice && CURP.practice.evidence) || []).length;
      var r = window.__SR[window.__SR.length - 1]; window.__say('worse', 0.95, true, 0); await new Promise(x => setTimeout(x, 30));
      var ev = ((CURP.practice && CURP.practice.evidence) || []).slice(n0);
      var b = document.querySelector('#rel #relsaid');
      return { said: RUN.said, ev: ev.map(function (e) { return { v: e.value, p: e.pattern_id, sid: e.session_id === RUN.id, n: (e.addrs || []).length }; }),
        q: (RUN.queue || []).length, ab: r.aborted, rec: !!REL_LV.rec, dir: !!REL_LV.rec && REL_LV.rec.continuous, line: b ? b.textContent : '' }; });
    ok(q5.said === 'heavier' && A(q5.ev).length === 1 && q5.ev[0].v === 'heavier' && q5.ev[0].p === null && q5.ev[0].sid && q5.ev[0].n === q5.q,
      'Q5. "worse" is heard as Heavier, one record for the session, naming what it worked: ' + J(q5));
    ok(q5.ab > 0 && (!q5.rec || q5.dir), 'Q5. and the reply\'s own microphone is closed after the one reply, leaving only the one for directions: ' + J(q5));
    ok(/You said: Heavier\./.test(q5.line), 'Q5. and the card says what was kept: ' + J(q5.line));
    const q6 = await ev(page, async () => { relClose(); __askRun(true); __restEnds(); window.__end(); await new Promise(r => setTimeout(r, 30));
      var n0 = ((CURP.practice && CURP.practice.evidence) || []).length, sr0 = window.__SR.length;
      window.__say('I do not feel any different', 0.95, true, 0); await new Promise(r => setTimeout(r, 30));
      var line = (document.getElementById('msgdock') || document.body).innerText || '';
      var out = { ev: ((CURP.practice && CURP.practice.evidence) || []).length - n0, said: RUN.said, btns: document.querySelectorAll('#relask [data-relsaid]').length,
        rec: !!REL_LV.rec, dir: !!REL_LV.rec && REL_LV.rec.continuous, asked: window.__spoke.length, more: window.__SR.length - sr0, told: /not one of the answers/.test(line) };
      relClose(); return out; });
    ok(q6.ev === 0 && q6.said === null && q6.btns === 6, 'Q6. a reply that is not an answer writes nothing and the six buttons stay: ' + J(q6));
    ok((!q6.rec || q6.dir) && q6.more <= 1 && q6.asked === 1 && q6.told, 'Q6. says so once, asks nothing again, and only the microphone for directions comes back: ' + J(q6));
    ok(errs.length === 0, 'no page errors: ' + J(errs.slice(0, 3)));
    await ctx.close();
  }
  await browser.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})();
