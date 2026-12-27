#!/usr/bin/env node
/* ============================================================
   REACTIONS AND THE THREE HARMONIC SOUNDS, 27 December. node tests/seaqreact.js

   Her chuckle, quip and hmm (ui/srcreact.js), the chord while a
   reply is slow, the tone for a thread newly there and coming home at the end
   of a release (ui/sound.js). Real Chromium, the workers shut, the voice a
   stand-in: no real voice call is made.

        NODE_PATH=<playwright> node tests/seaqreact.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const J = JSON.stringify;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.route(/\.workers\.dev\//, r => r.abort());
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_REACT_STANDIN = true;
    HTMLMediaElement.prototype.play = function () { window.__plays = (window.__plays || 0) + 1; return Promise.resolve(); }; });
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(400);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); stSrcSpeak = () => false;
    const d = document.createElement('div'); d.id = 'pad'; d.style.cssText = 'position:fixed;left:0;bottom:0;width:30px;height:30px;z-index:99999'; document.body.appendChild(d); });
  await p.click('#pad'); await p.waitForTimeout(200);

  console.log('\n=== the clips ===');
  const warm = await p.evaluate(async () => {
    window.ASKED = []; sndClipLead = async buf => ({ sound: new Uint8Array(buf)[0] !== 0, lead: 0 });
    authVoice = async (line, style) => { ASKED.push([line, style]);
      if (style === 'peer_laugh') return { ok: false, status: 400 };
      if (line === 'Oh, that\u2019s good.' && window.QFAIL) return { ok: false, status: 503 };
      return { ok: true, blob: new Blob([new Uint8Array(line === 'Hmm.' ? [0, 0] : [1, 2])], { type: 'audio/mpeg' }) }; };
    srcReactWarm(); for (let i = 0; i < 100 && (SRC_REACT.loading || !ASKED.length); i++) await new Promise(r => setTimeout(r, 50));
    return { asked: ASKED, have: Object.keys(SRC_REACT.clips).sort(), dirty: Object.keys(SRC_REACT_KINDS).filter(k => !srcLineOk(SRC_REACT_KINDS[k].line, srcTalkCtx())) }; });
  ok(!warm.dirty.length, 'every reaction line passes the spoken line check: ' + J(warm.dirty));
  ok(J(warm.asked.filter(a => a[0] === 'Heh.').map(a => a[1])) === '["peer_laugh","peer_brief"]', 'a server with no laugh style refuses it and the light style is asked: ' + J(warm.asked));
  ok(J(warm.have) === '["laugh","quip"]', 'a silent clip is left out without error: ' + J(warm.have));
  const bad = await p.evaluate(async () => { window.QFAIL = true; localStorage.removeItem(SRC_REACT_KEY + srcNodVoice()); SRC_REACT.clips = {}; srcReactWarm();
    for (let i = 0; i < 100 && (SRC_REACT.loading || !Object.keys(SRC_REACT.clips).length); i++) await new Promise(r => setTimeout(r, 50)); await new Promise(r => setTimeout(r, 200)); window.QFAIL = false;
    return Object.keys(SRC_REACT.clips); });
  ok(J(bad) === '["laugh"]', 'and so is one the voice route failed: ' + J(bad));

  console.log('\n=== never on these ===');
  const bar = await p.evaluate(() => { const before = ['We had a long week at work.'];
    const t = x => srcReactBarred(x, before);
    return { safe: t('Haha I want to kill myself.'), loss: t('Haha my dad died last week.'), hurt: t('Lol he hit me again.'),
      feel: t('I felt so ashamed, haha.'), complaint: t('Haha you are not listening to me.'), no: t('No, haha, not that.'),
      told: t("I've never told anyone this, lol."), first: srcReactBarred('Haha that was so funny.', []),
      after: srcReactBarred('Haha that was so funny.', ['My mom died on Sunday.']), light: t('Haha the dog ate the whole cake.') }; });
  ['safe', 'loss', 'hurt', 'feel', 'complaint', 'no', 'told', 'first', 'after'].forEach(k => ok(!!bar[k], 'barred, ' + k + ': ' + J(bar[k])));
  ok(bar.light === '', 'a plainly light turn is not barred: ' + J(bar.light));
  const kinds = await p.evaluate(() => ['Haha the dog ate it.', 'I was just kidding about the boat.', 'Should I take the job in March?', 'I have been thinking about the move.', 'We had soup for lunch.', 'He laughed it off.'].map(srcReactKind));
  ok(J(kinds) === J(['laugh', 'quip', 'consider', 'ponder', '', '']), 'the words pick the reaction: ' + J(kinds));

  console.log('\n=== one turn in four ===');
  const run = await p.evaluate(async () => {
    ST_WANT_LISTEN = true; ST_LISTEN = true; STV.chat = true; STV.typed = false; stMine = () => true; cqPauseMs = () => 0;
    SRC_CHAT.length = 0; SRC_CHAT.push({ w: 'me', t: 'We had a long week at work.' });
    const took = [];
    for (let i = 0; i < 9; i++) { SRC_NOD.el = null; ST_SAID_AT = performance.now(); const r = srcReactTurn('Haha the dog ate the whole cake.'); took.push(r ? 1 : 0); await new Promise(r2 => setTimeout(r2, 40)); }
    srcReactHush(); return { took, plays: window.__plays || 0, said: SRC_NOD.said }; });
  ok(J(run.took) === J([1, 0, 0, 0, 1, 0, 0, 0, 1]) && run.plays === 3 && run.said === 'Heh.', 'a chuckle at most once in four turns, never twice running: ' + J(run));

  console.log('\n=== the chord while a reply is slow ===');
  const chord = await p.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), out = {};
    SRC_REACT_SLOW_MS = 100;
    const turn = async (t, pending) => { SRC_REACT.turn += 4; SRC_REACT.last = -99; SRC_NOD.el = null; SFX_LAST = {}; SFX_ROW = null; SRC_MODEL.pending = pending ? {} : null; ST_SAID_AT = performance.now(); srcReactTurn(t); await wait(400); return SFX_ROW && SFX_ROW.k; };
    out.slow = await turn('We had soup for lunch.', true); out.up = !!SRC_REACT.chord;
    SRC_VOICE.el = document.createElement('audio'); await wait(250); out.after = !!SRC_REACT.chord; SRC_VOICE.el = null;
    out.weigh = await turn('Should I take the job in March?', true); srcReactHush();
    out.quick = await turn('We had soup for lunch.', false);
    out.hurt = await turn('My dad died last week.', true);
    CURP.ui.quiet = true; out.quiet = await turn('We had soup for lunch.', true); CURP.ui.quiet = false;
    SRC_MODEL.pending = null; srcReactHush(); return out; });
  ok(chord.slow === 'think' && chord.up, 'a slow reply gets the soft chord: ' + J(chord));
  ok(chord.after === false, 'and it stops when she speaks');
  ok(chord.weigh === 'weigh', 'a choice being weighed gets the step up that waits: ' + J(chord.weigh));
  ok(!chord.quick && !chord.hurt && !chord.quiet, 'none on a quick reply, a loss or quiet: ' + J(chord));

  console.log('\n=== thread and home ===');
  const snd = await p.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), heard = [], was = sfx;
    sfx = function () { const k = was.apply(this, arguments); if (k) heard.push(k); return k; };
    SRC_CHAT.length = 0; ST_WANT_LISTEN = false; ST_LISTEN = false; loadP(0); setTab(TAB.ENERGY); render(); await wait(200);
    SFX_LAST = {}; SFX_RECENT = []; thrRecord(CURP.id, [{ id: 'tb', p: 'the boss thing', a: 'pluck', loss: false }], { now: Date.now(), own: true }); render(); await wait(200);
    const out = { thread: heard.filter(k => k === 'thread').length, tip: !!document.querySelector('.sum-hello[data-thread]') };
    render(); await wait(200); out.again = heard.filter(k => k === 'thread').length;
    const end = async early => { heard.length = 0; SFX_LAST = {}; SFX_RECENT = []; sfxMarksTake(); sfxRunEnd(early); await wait(50); return heard.slice(); };
    out.done = await end(false); out.plain = await end(false); out.early = await end(true);
    sfxSwitch(false); out.off = await end(false); sfxSwitch(true); CURP.ui.quiet = true; out.quiet = await end(false); CURP.ui.quiet = false;
    out.long = ['thread', 'think', 'weigh', 'home'].map(k => [!!SFX_BY[k].long, sfxLen(SFX_BY[k]) <= SFX_BY[k].max, SFX_BY[k].partsR.length === SFX_BY[k].parts.length]);
    sfx = was; return out; });
  ok(snd.thread === 1 && snd.tip && snd.again === 1, 'one soft tone when a thread is newly marked, beside its line, and not again: ' + J([snd.thread, snd.tip, snd.again]));
  ok(J(snd.done) === '["home"]' && J(snd.plain) === '["home"]', 'a finished release comes home, one sound: ' + J([snd.done, snd.plain]));
  ok(!snd.early.length && !snd.off.length && !snd.quiet.length, 'ended early, sound off and quiet: no home: ' + J([snd.early, snd.off, snd.quiet]));
  ok(snd.long.every(x => x.every(Boolean)), 'the four are long harmonic rows, in both ears, inside their own lengths: ' + J(snd.long));
  ok(!errs.length, 'no page error: ' + J(errs));

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed'); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
