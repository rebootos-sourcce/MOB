#!/usr/bin/env node
/* ============================================================
   ONE SOUND FOR ONE THING, in a real browser. 25 December, the sound review.

     MC  a microphone is never asked for while the page calls itself playback.
         WebKit refuses it there (MediaDevices.cpp, "AudioSession category is
         not compatible with audio capture"). Chromium has no audioSession, so
         the page is given a stand in that refuses the way WebKit does; what an
         iPhone itself does is not measured here.
     LS  Listen steps down for every voice, and stays down while the Field's
         own button is speaking or listening
     HV  a mouse crossing a thread ticks and carries no notes
     AW  an award card is heard once, and "It landed" is heard
     RE  a release ends on one sound

   env NODE_PATH=$(npm root -g) CHROME=/path/to/chromium node tests/soundroute.js
   ATUNED_FILE=file     runs against another build
   ============================================================ */
const path = require('path');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('  FAIL ' + m); } };
const J = x => JSON.stringify(x);

/* the stand in: an audio session that refuses a microphone under playback */
const SESSION = () => {
  const s = { _t: 'auto', log: [] };
  Object.defineProperty(s, 'type', { get() { return this._t; }, set(v) { this._t = v; this.log.push(v); } });
  Object.defineProperty(navigator, 'audioSession', { value: s, configurable: true });
  const bad = () => s._t === 'playback';
  window.__mic = [];
  class SR extends EventTarget {
    start() { window.__mic.push({ by: 'talk', refused: bad(), type: s._t }); if (bad()) throw new DOMException('no', 'InvalidStateError'); }
    stop() { setTimeout(() => this.dispatchEvent(new Event('end')), 0); }
    abort() { this.stop(); } }
  window.SpeechRecognition = window.webkitSpeechRecognition = SR;
  navigator.mediaDevices.getUserMedia = async () => { window.__mic.push({ by: 'stream', refused: bad(), type: s._t });
    if (bad()) throw new DOMException('AudioSession category is not compatible with audio capture.', 'InvalidStateError');
    const t = { readyState: 'live', stop() { this.readyState = 'ended'; } }; return { getTracks: () => [t], getAudioTracks: () => [t] }; };
};

(async () => {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const open = async init => {
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } }), p = await cx.newPage(); p.errs = []; p.cx = cx;
    p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    if (init) await p.addInitScript(init);
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }); await p.waitForTimeout(500);
    await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function () { return false; };
      window.HEARD = []; window.READ = []; const was = sfx;
      sfx = function (n, room, r) { const k = was.apply(this, arguments); if (k) { HEARD.push(k); READ.push(r || null); } return k; }; });
    await p.mouse.click(5, 995); await p.waitForTimeout(200); return p; };
  const done = async (p, w) => { ok(!p.errs.length, w + ': no page error ' + J(p.errs)); await p.cx.close(); };
  const quiet = p => p.waitForTimeout(1700);
  try {
    console.log('\n=== MC, the microphone after a sound ===');
    { const p = await open(SESSION);
      const a = await p.evaluate(() => { sfxSwitch(true); sfxCtx(); return navigator.audioSession.type; });
      ok(a === 'playback', 'a page that has sounded is playback, so the ring switch does not mute it: ' + a);
      const b = await p.evaluate(() => { const r = new (window.SpeechRecognition)(); window.__r = r; let threw = ''; try { r.start(); } catch (e) { threw = e.name; }
        return { threw, last: __mic[__mic.length - 1] }; });
      ok(!b.threw && b.last.type === 'play-and-record', 'Talk opened after a sound is not refused: ' + J(b));
      ok(await p.evaluate(() => { sfxCtx(); if (typeof kaEnsure === 'function') kaEnsure(); return navigator.audioSession.type; }) === 'play-and-record', 'and a sound or Listen under an open microphone does not take it back');
      await p.evaluate(() => __r.stop()); await p.waitForTimeout(300);
      ok(await p.evaluate(() => navigator.audioSession.type) === 'play-and-record', 'the gap between two lines does not flip it');
      await p.waitForTimeout(1300);
      ok(await p.evaluate(() => navigator.audioSession.type) === 'playback', 'and once Talk is over the page is playback again');
      const c = await p.evaluate(async () => { try { window.__s = await navigator.mediaDevices.getUserMedia({ audio: true }); return 'open'; } catch (e) { return e.name; } });
      ok(c === 'open', 'a microphone stream opened after a sound is not refused: ' + c);
      await p.waitForTimeout(1500);
      ok(await p.evaluate(() => navigator.audioSession.type) === 'play-and-record', 'it holds for as long as the stream is live');
      await p.evaluate(() => __s.getTracks()[0].stop()); await p.waitForTimeout(2300);
      ok(await p.evaluate(() => navigator.audioSession.type) === 'playback', 'and is given back after the stream is stopped');
      await done(p, 'MC'); }

    console.log('\n=== LS, Listen under a voice ===');
    { const p = await open();
      const r = await p.evaluate(() => { sfxSwitch(true); const o = {}, h = {}, el = { paused: true, ended: false, addEventListener(k, f) { (h[k] = h[k] || []).push(f); } };
        const fire = k => { el.paused = k !== 'playing'; (h[k] || []).forEach(f => f()); };
        let n = 0; const was = insHarmDuck; insHarmDuck = function (on) { n++; return was(on); };
        sndDuckEl(el); o.before = INSH.ducked; fire('playing'); o.on = INSH.ducked; fire('playing'); o.asks = n; fire('pause'); o.off = INSH.ducked;
        STK_SAY.phase = 'speak'; fire('playing'); fire('pause'); o.held = INSH.ducked; STK_SAY.phase = 'listen'; sndDuckSync(); o.listen = INSH.ducked;
        stkSayCut(); o.back = INSH.ducked; insHarmDuck = was; return o; });
      ok(!r.before && r.on === true, 'any voice that plays takes Listen down: ' + J(r));
      ok(r.asks === 1, 'and it is asked once for one voice, ' + r.asks);
      ok(r.off === false, 'it comes back when the voice stops');
      ok(r.held === true && r.listen === true, 'it stays down between the lines and the listening of the Field\'s own button');
      ok(r.back === false, 'and comes back when that is over');
      await done(p, 'LS'); }

    console.log('\n=== HV, a mouse over a thread ===');
    { const p = await open(); await quiet(p);
      const r = await p.evaluate(() => { sfxSwitch(true); HEARD.length = 0; READ.length = 0; const i = W.filter(n => n.b === 'Heart').slice(0, 2).map(n => n.i);
        const k = { key: 'gate:' + i.join('-'), ids: i, tension: 5 }; WIRE_AT = null; const reads = !!fieldWireReading(k); wireTouch(k); wireTouch(k); return { reads, heard: HEARD.slice(), read: READ.map(x => !!x) }; });
      ok(r.reads, 'the thread has notes of its own, so their absence below is a reading');
      ok(J(r.heard) === '["spark"]' && J(r.read) === '[false]', 'the mouse arriving ticks once and carries none of them: ' + J(r));
      await done(p, 'HV'); }

    console.log('\n=== AW, award cards and It landed ===');
    { const p = await open(); await quiet(p);
      const card = (pre) => p.evaluate(async pre => { setTab(TAB.FIELD); await new Promise(r => setTimeout(r, 600)); FS.hello = false; FS.wait = false; fsClose(); sfxSwitch(true); CURP.ui.quiet = pre === 'quiet'; if (pre === 'off') sfxSwitch(false);
        SFX_OWED = null; SFX_HEARD = { id: CURP.id, keys: {} }; HEARD.length = 0; const now = sfxMarksNow; sfxMarksNow = () => ['told'];
        /* CHANGED 26 December: a badge with a panel is heard there, unless a card is waiting to say it, which is the case held */ if (pre === 'press') { FS.wait = true; sfx('kept'); FS.wait = false; } else sfxMarksTake();
        /* CHANGED 27 December, owner: SeaQ's page draws no card, so the card is raised on a page that draws one */
        FS.pid = CURP.id; FS.got = ['told']; HEARD.length = pre === 'press' ? 1 : 0; const up = fsOpen(); for (let t = 0; t < 40 && FS.owed; t++) await new Promise(r => setTimeout(r, 100)); const drawn = !FS.owed; await new Promise(r => setTimeout(r, 2500)); fsClose(); const h = HEARD.slice();
        sfxMarksNow = now; sfxSwitch(true); CURP.ui.quiet = false; return { up: up && drawn, h }; }, pre);
      let a = await card(''); ok(a.up && J(a.h) === '["mark"]', 'an award earned in silence is heard with its card: ' + J(a)); await quiet(p);
      a = await card('press'); await quiet(p); ok(a.up && J(a.h) === '["mark"]', 'one the press already sounded is not sounded again: ' + J(a));
      a = await card('quiet'); ok(a.up && !a.h.length, 'on Quiet the card is silent: ' + J(a));
      a = await card('off'); ok(a.up && !a.h.length, 'and with sound off: ' + J(a));
      const land = (yes, saves) => p.evaluate(([yes, saves]) => { sfxMarksTake(); HEARD.length = 0; const was = questSave; questSave = () => saves; try { QST_DO.landed('x', yes); } finally { questSave = was; } return HEARD.slice(); }, [yes, saves]);
      a = await land('1', true); ok(J(a) === '["done"]', 'It landed is heard: ' + J(a)); await quiet(p);
      a = await land('1', false); ok(!a.length, 'a refused save is not: ' + J(a));
      a = await land('0', true); ok(!a.length, 'and Not yet is silent: ' + J(a));
      await done(p, 'AW'); }

    console.log('\n=== RE, the end of a release ===');
    { const p = await open();
      const end = async (tone, early) => { await quiet(p); return p.evaluate(async ([tn, early]) => {
        REL_WORD_S = 0.0004; REL_GAP_S = 0.001; REL_HEAD_S = 0; REL_FRAME_S = 0; loadP(0); CHARGES.forEach(c => { S.charge[c] = 7; });
        sfxSwitch(true); CURP.ui.quiet = false; CURP.ui.voice = false; CURP.ui.tone = tn; relPick(compute().carrying.slice(0, 1).map(n => n.i)); RUN.dose = 1;
        const tones = [], h = earHalt; earHalt = () => { tones.push('halt'); };
        document.getElementById('relgo').click(); document.getElementById('relbegin').click(); HEARD.length = 0;
        const wait = async f => { const t = Date.now(); while (!f() && Date.now() - t < 60000) await new Promise(r => setTimeout(r, 30)); };
        if (early) { await wait(() => RUN.phase === 'run' && RUN.idx >= 1); sfxMarksTake(); RUN.halted = true; relCoolDown(); }   /* what End does */
        await wait(() => RUN.phase === 'done'); await new Promise(r => setTimeout(r, 300));
        const o = { halted: !!RUN.halted, tones: tones.slice(), heard: HEARD.slice() }; earHalt = h; relClose(); return o; }, [tone, early]); };
      let a = await end(false, false); /* CHANGED 27 December, owner: a finished run ends on coming home, in place of the closing tone and of done */
      ok(!a.tones.length && J(a.heard) === '["home"]', 'finished with the tones off is one sound, coming home: ' + J(a));
      a = await end(true, false); ok(!a.tones.length && J(a.heard.filter(k => k !== 'mark')) === '["home"]', 'finished with them on is coming home, never done or a closing tone over it: ' + J(a));
      a = await end(true, true); ok(a.halted && J(a.tones) === '["halt"]' && a.heard.indexOf('done') < 0, 'ended early is its halt and never done: ' + J(a));
      a = await end(false, true); ok(a.halted && !a.tones.length && a.heard.indexOf('done') < 0, 'and with the tones off it is not told it was done: ' + J(a));
      await done(p, 'RE'); }
  } catch (e) { ok(false, 'the check threw, ' + String(e && e.message || e).split('\n')[0]); }
  await browser.close();
  console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
