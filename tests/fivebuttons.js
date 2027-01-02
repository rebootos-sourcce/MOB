#!/usr/bin/env node
/* ============================================================
   THE FIVE BUTTONS, FIRST PRESS, 31 December. node tests/fivebuttons.js

   The owner: "for new users, a first time press, we want those buttons to be
   set up ... a standard setup for all users, like a consistent setup ... It
   asks me if I want to do it now."

   A real browser, a new person, both widths (1440x900 and 390x844):
   ASKS          each of the five says one line, asks and waits; nothing on
                 the record moves; Yes and Not now can be tapped
   WHAT IS THIS  the long welcome, whole, when asked for
   NOT NOW, AGAIN, LAPSE  the next press asks again, or says where they stopped
   THE NAME      "What should I call you?" is parked by a press, not spent
   RINGS         dashed until set up, accent once it is, read off the record,
                 one settle and three breaths, none under reduced motion
   SPACE         the row and the corner symbols
   AN EXAMPLE    a worked example is asked nothing

   CHECKED RED FIRST on the build before this change (262ff49fb): the press
   groups, the name, the rings and the space all fail there.

        NODE_PATH=<playwright> node tests/fivebuttons.js
        ATUNED_FILE=other.html node tests/fivebuttons.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;

const IDS = { avatar: 'stcd-avatar', release: 'stqrlaunch', ritual: 'stcd-ritual', thread: 'stcd-thread', audio: 'stcd-audio' };
const ASK = {
  avatar: 'Your avatar is who you\u2019re becoming, and what\u2019s in the way. We build it in short talks. Want to set it up now?',
  release: 'A quick release lets go of one stuck thing. You tell me what happened, then say short lines back. Want to do one now?',
  ritual: 'Your ritual is a few small things you do each day. Want to build your first one now?',
  thread: 'A thread is something you said that\u2019s worth coming back to. Want to find your first one now?',
  audio: 'This is sound to listen to, for your day or for paying attention. Want to pick one now?' };
const LONG = {
  avatar: /^Welcome to setting up your avatar\. .*We build it one part of your life at a time\. Want to set it up now\?$/,
  release: /^This is a quick release, the heart of At\u00fcned\. .*neuroharmonics\. Want to do one now\?$/,
  ritual: /^This is your ritual builder[.,] .*(?:build back up|upregulation)\. Want to build your first one now\?$/,
  thread: /^This is where we find your story threads\. .*nothing is kept unless you say yes\. Want to find your first one now\?$/,
  audio: /^This is sound to listen to.* Want to pick one now\?$/ };
const FIRST = {
  avatar: 'Who do you want to become?', release: 'What\'s the story we\'re releasing?',
  ritual: /^Do you want .*, or another\?$/, thread: 'What\'s been on your mind this week?' };
const NOT = 'Okay. It\u2019s here when you want it.';
const LATER = 'Before we go on, what should I call you?';

async function open(browser, w, h, o) {
  o = o || {};
  const cx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: o.still ? 'reduce' : 'no-preference' });
  await cx.route(/\.workers\.dev\//, r => r.abort());
  const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load', timeout: 180000 });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }).catch(() => {});
  /* 31 December: the lines have variants, taken in turn (tests/hubstay.js). This walk reads the first of each */
  await p.evaluate(() => { if (typeof HUB_LINES !== 'undefined') for (const k in HUB_LINES) HUB_LINES[k].length = 1; });
  /* CHANGED 2 January: a first setup is now the seven talks (tests/avatarseven.js). This walk reads the two
     questions, which "change my avatar" and a half set up avatar still ask */
  await p.evaluate(() => { window.hubAvNew = () => false; });
  await p.waitForTimeout(400);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    /* a fifth of a second of silence stands in for the voice server */
    const b = new Uint8Array(1644), v = new DataView(b.buffer), s = (at, t) => [...t].forEach((c, i) => b[at + i] = c.charCodeAt(0));
    s(0, 'RIFF'); v.setUint32(4, 1636, true); s(8, 'WAVE'); s(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); s(36, 'data'); v.setUint32(40, 1600, true); b.fill(128, 44);
    window.__voice = [];
    srcVoiceWhyNot = () => ''; srcVoiceRequest = t => { __voice.push(t); return Promise.resolve({ ok: true, blob: new Blob([b], { type: 'audio/wav' }) }); };
    setTab(TAB.STORY); render(); });
  await p.waitForTimeout(800);
  return p;
}
const last = p => p.evaluate(() => HUB.log.length ? HUB.log[HUB.log.length - 1].line : '');
const press = async (p, k) => { await p.click('#' + IDS[k], { timeout: 30000 }); await p.waitForTimeout(450); return last(p); };
const say = async (p, t) => { await p.evaluate(v => hubTry(v), t); await p.waitForTimeout(250); return last(p); };
const tap = async (p, id) => { await p.click('#' + id, { timeout: 30000 }); await p.waitForTimeout(450); return last(p); };
const record = p => p.evaluate(() => JSON.stringify([CURP.avatar || null, (CURP.story && CURP.story.entries || []).length, ((CURP.practice || {}).plans || []).length,
  thrRows(CURP.id).length, (CURP.journeys || []).length, rcptOf(CURP.id).length, CURP.who.first || '']));
const asking = p => p.evaluate(() => {
  const box = document.getElementById('fbask'); if (!box) return null;
  return [...box.querySelectorAll('button')].map(b => { const r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return { nm: b.getAttribute('aria-label'), big: r.width >= 44 && r.height >= 44, in: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, hit: !!hit && b.contains(hit) }; }); });
const rings = p => p.evaluate(ids => Object.fromEntries(Object.entries(ids).map(([k, id]) => {
  const b = document.getElementById(id), c = b.querySelector('.fb-ring'); if (!c) return [k, null];
  const s = getComputedStyle(c);
  return [k, { set: b.getAttribute('data-set'), dash: s.strokeDasharray, stroke: s.stroke, w: s.strokeWidth, said: b.getAttribute('aria-description') }]; })), IDS);
const anims = p => p.evaluate(() => document.querySelector('.st-qrl').getAnimations({ subtree: true }).filter(a => /^fb-/.test(a.id))
  .map(a => a.id + ':' + (a.effect.target.closest('button') || {}).id));
/* the ring's colour laid on the page's own ground, against that ground */
const contrast = (p, k) => p.evaluate(id => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1; const x = cv.getContext('2d');
  let e = document.getElementById(id), bg = null;
  while (e && !bg) { const c = getComputedStyle(e).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') bg = c; e = e.parentElement; }
  bg = bg || getComputedStyle(document.body).backgroundColor;
  const px = fill => { x.clearRect(0, 0, 1, 1); x.fillStyle = bg; x.fillRect(0, 0, 1, 1); if (fill) { x.fillStyle = fill; x.fillRect(0, 0, 1, 1); } return [...x.getImageData(0, 0, 1, 1).data]; };
  const lum = d => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(d[0]) + .7152 * f(d[1]) + .0722 * f(d[2]); };
  const ring = document.querySelector('#' + id + ' .fb-ring'); if (!ring) return 0;
  const a = lum(px(getComputedStyle(ring).stroke)), b = lum(px());
  return +((Math.max(a, b) + .05) / (Math.min(a, b) + .05)).toFixed(2); }, IDS[k]);

async function oneWidth(browser, W, H) {
  g(W + 'x' + H + ' · A NEW PERSON, EVERY BUTTON ASKS');
  let p = await open(browser, W, H);
  let r = await rings(p);
  ok(Object.values(r).every(x => x && x.set === '0' && /3px, 4px|3, 4/.test(x.dash) && x.w === '1.5px' && x.said === 'Not set up'), 'all five rings are dashed, 3 on 4 off, and say not set up: ' + J(r.avatar));
  for (const look of ['snow', 'snowdark']) {
    await p.evaluate(k => setLighting(k), look); await p.waitForTimeout(500);
    const c = await contrast(p, 'avatar'); ok(c >= 3, 'the dashed ring is ' + c + ' to 1 in ' + look);
    await p.evaluate(() => document.getElementById('stcd-avatar').setAttribute('data-set', '1')); await p.waitForTimeout(20);
    const d = await contrast(p, 'avatar'); ok(d >= 3, 'the full ring is ' + d + ' to 1 in ' + look);
  }
  await p.evaluate(() => setLighting('snow')); await p.waitForTimeout(500);
  ok(await p.evaluate(() => { const g = document.querySelector('#stcd-audio g[data-aj]'); return g.querySelectorAll('rect').length === 2; }), 'Audio wears headphones');
  ok(J(await p.evaluate(() => typeof FV_ORDER === 'undefined' ? null : FV_ORDER)) === J(['thread', 'release', 'avatar', 'ritual', 'audio']), 'the order the breath follows');

  for (const k of Object.keys(IDS)) {
    const was = await record(p);
    let s = await press(p, k);
    ok(s === ASK[k], k + ': one line, then it asks: ' + J(s));
    const b = await asking(p);
    ok(b && b.length === 2 && /^Yes\. .+\?$/.test(b[0].nm) && /^Not now\. .+\?$/.test(b[1].nm) && b.every(x => x.big && x.in && x.hit), k + ': Yes and Not now can both be tapped: ' + J(b));
    ok(await p.evaluate(() => !document.getElementById('staj') && !MEDP.on && !HUB.set && !document.getElementById('hubline')), k + ': nothing starts before the yes');
    s = await say(p, 'what is this');
    ok(LONG[k].test(s), k + ': "what is this" says the long welcome and asks again: ' + J(s.slice(0, 80)));
    s = await tap(p, 'fbno');
    ok(s === NOT, k + ': not now is answered: ' + J(s));
    ok(await record(p) === was && await p.evaluate(() => !document.getElementById('fbask')), k + ': and nothing on the record moves');
    s = await press(p, k);
    ok(s === ASK[k], k + ': the next press asks again: ' + J(s.slice(0, 60)));
    s = await say(p, 'not now');
    ok(s === NOT, k + ': not now said aloud is the same: ' + J(s));
  }

  g(W + 'x' + H + ' · THE YES, A STOP AND A LAPSE');
  for (const k of ['avatar', 'release', 'ritual', 'thread']) {
    await press(p, k);
    let s = k === 'release' || k === 'thread' ? await say(p, 'yes') : await tap(p, 'fbyes');
    ok(FIRST[k] instanceof RegExp ? FIRST[k].test(s) : s === FIRST[k], k + ': the yes goes straight to the first question: ' + J(s));
    if (k === 'avatar') {
      s = await say(p, 'what is this');
      ok(/^Welcome to setting up your avatar\..*Who do you want to become\?$/.test(s), '"what is this" at the first question too: ' + J(s.slice(-50)));
      const again = await press(p, k);
      ok(again === 'Your avatar has nothing saved in it yet. Who do you want to become?', 'a second press opens with what is filled in, then the question (1 January): ' + J(again));
      await say(p, 'stop');
      s = await press(p, k);
      /* CHANGED 31 December: the press goes straight to the stopped question. The yes it used to ask for first is where his talk broke */
      ok(s === 'Your avatar has nothing saved in it yet. Who do you want to become?', 'after a stop, the stopped question, with no yes asked first: ' + J(s));
      ok(await p.evaluate(() => !!HUB.set && HUB.set.k === 'avatar' && !HUB.armed), 'and the setup is open again');
    }
    /* three minutes pass */
    await p.evaluate(() => { HUB.set.at -= HUB_SET_MS + 1000; });
    s = await press(p, k);
    ok(/\?$/.test(s) && !/Pick it up|This is your ritual builder|^Welcome/.test(s) && (k !== 'avatar' || /Who do you want to become\?$/.test(s)), k + ': after the lapse the press asks the stopped question, no welcome again: ' + J(s));
    ok(await p.evaluate(want => !!HUB.set && HUB.set.k === want, k === 'release' ? 'rel' : k), k + ': and it is open again');
    await p.evaluate(() => { HUB.set = null; HUB.armed = null; });
  }
  await press(p, 'audio'); await tap(p, 'fbyes');
  ok(await p.evaluate(() => !!document.getElementById('staj') && !MEDP.on), 'audio: the yes opens the choices and no sound starts');
  await p.keyboard.press('Escape');
  ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
  await p.cx.close();

  g(W + 'x' + H + ' · THE NAME IS PARKED, NOT SPENT');
  p = await open(browser, W, H);
  await p.mouse.click(5, 300); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => __voice.includes('Hey. What should I call you?')), 'she asks what to call them');
  await press(p, 'avatar'); await tap(p, 'fbno');
  ok(await p.evaluate(() => !cqNameAsked() && CQN.parked === CURP.id), 'the press parks the question and does not spend it');
  await p.waitForFunction(q => HUB.log.length && HUB.log[HUB.log.length - 1].line === q, LATER, { timeout: 20000 }).catch(() => {});
  ok(await last(p) === LATER, 'at the next stop she asks: ' + J(await last(p)));
  let s = await say(p, 'Sam');
  ok(await p.evaluate(() => CURP.who.first === 'Sam') && /Sam/.test(s), 'and the answer is their name: ' + J(s));
  await p.waitForTimeout(4500);
  ok(await p.evaluate(q => HUB.log.filter(r => r.line === q).length === 1, LATER), 'asked once');
  await p.cx.close();

  g(W + 'x' + H + ' · SET UP: THE RING, THE SETTLE, THE BREATH');
  p = await open(browser, W, H);
  await p.evaluate(() => { CURP.who.first = 'Sam'; });
  await press(p, 'thread'); await tap(p, 'fbyes');
  const talk = ['My boss changed the whole plan again on Monday and I had to redo it', 'I was at my desk and the office was nearly empty', 'I stayed quiet and fixed it all by myself', 'I wanted to say that it was too much', 'not much', 'nothing else', 'that is it'];
  for (const t of talk) { s = await say(p, t); if (/keep that as a thread\?$/i.test(s)) break; }
  ok(/keep that as a thread\?$/i.test(s), 'the thread is offered: ' + J(s));
  ok((await rings(p)).thread.set === '0', 'nothing kept, the ring is still dashed');
  await p.evaluate(() => { window.__an = []; const was = Element.prototype.animate;
    Element.prototype.animate = function (k, o) { if (o && /^fb-/.test(o.id || '')) __an.push(o.id + ':' + this.closest('button').id); return was.apply(this, arguments); }; });
  await say(p, 'yes'); await p.waitForTimeout(500);
  r = await rings(p);
  ok(r.thread.set === '1' && r.thread.dash === 'none' && r.thread.said === 'Set up', 'one thread kept, the ring is full and it says set up: ' + J(r.thread));
  let an = await p.evaluate(() => __an);
  ok(an.includes('fb-settle:stcd-thread') && an.filter(x => x === 'fb-breathe:stqrlaunch').length === 3, 'one settle, then quick release breathes three times: ' + J(an));
  await p.evaluate(() => { HUB.set = null; HUB.armed = null; });
  s = await press(p, 'thread');
  ok(/^Last time you were on /.test(s), 'set up, the press does what it did before: ' + J(s.slice(0, 50)));
  await p.evaluate(() => { HUB.set = null; });

  await press(p, 'avatar'); await tap(p, 'fbyes');
  for (const t of ['someone calm who says the hard thing', 'yes', 'the one who goes quiet', 'yes', 'that is all']) await say(p, t);
  await p.waitForTimeout(500);
  ok((await rings(p)).avatar.set === '1', 'both halves answered, the avatar ring is full');
  await p.evaluate(() => { HUB.set = null; HUB.armed = null; });
  s = await press(p, 'avatar');
  ok(!/Want to set it up now/.test(s) && !(await p.$('#fbask')), 'and it asks no more: ' + J(s.slice(0, 60)));

  await p.evaluate(() => { HUB.set = null; HUB.armed = null; });
  await press(p, 'ritual'); await tap(p, 'fbyes');
  for (const t of ['box breathing', 'every day', 'any time', 'yes']) s = await say(p, t);
  await p.waitForTimeout(500);
  ok((await rings(p)).ritual.set === '1', 'a ritual running, the ring is full: ' + J(s.slice(0, 50)));

  await p.evaluate(() => { HUB.set = null; HUB.armed = null;
    const t = new Date().toISOString(), w = rcptWrite(CURP, { id: 'release_five_1', pid: CURP.id, t: t, origin: 'quick', addr: [NODES[0].i], lines: 8, said: 8, put: 0, fresh: 8, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
    window.__rc = w; });
  await p.waitForTimeout(600);
  ok((await rings(p)).release.set === '1', 'one release finished, the ring is full: ' + J(await p.evaluate(() => __rc.err || 'kept')));
  await p.evaluate(() => fvHeard()); await p.waitForTimeout(600);
  r = await rings(p);
  ok(Object.values(r).every(x => x.set === '1'), 'one sound played, all five are full');
  await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => document.body.classList.contains('booted')); await p.evaluate(() => { for (const k in HUB_LINES) HUB_LINES[k].length = 1; });
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); });
  await p.waitForTimeout(800);
  ok(await p.evaluate(() => [...document.querySelectorAll('.st-qrl .st-qrl-btn')].length === 5 && !document.querySelector('.st-qrl').getAnimations({ subtree: true }).some(a => /^fb-/.test(a.id))), 'a reload replays no settle');
  ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
  await p.cx.close();

  g(W + 'x' + H + ' · REDUCED MOTION, AND NEVER DURING A STORY');
  p = await open(browser, W, H, { still: true });
  await p.evaluate(() => fvHeard()); await p.waitForTimeout(700);
  ok((await rings(p)).audio.set === '1' && (await anims(p)).length === 0, 'reduced motion: the ring is full and nothing moves');
  await p.cx.close();
  p = await open(browser, W, H);
  await p.evaluate(() => { HUB.story = { at: Date.now() }; fvHeard(); }); await p.waitForTimeout(700);
  ok((await anims(p)).length === 0, 'during a story nothing moves');
  await p.evaluate(() => { HUB.story = null; }); await p.waitForTimeout(700);
  ok((await anims(p)).some(x => x === 'fb-breathe:stcd-thread'), 'it comes once the story is over');

  g(W + 'x' + H + ' · SPACE');
  const m = await p.evaluate(() => {
    const q = s => document.querySelector(s).getBoundingClientRect(), row = q('.st-qrl'), st = q('#stage'), f = q('#srcface'), k = q('#stkey'), t = q('#strtalk'),
      b = [...document.querySelectorAll('.st-qrl .st-qrl-btn')].map(x => x.getBoundingClientRect());
    return { above: Math.round(row.top - (f.top + f.height / 2 + Math.min(f.width, f.height) / 2)), below: Math.round(st.bottom - row.bottom), gap: Math.round(b[1].left - b[0].right),
      key: [Math.round(k.top - st.top), Math.round(k.left - st.left)], talk: [Math.round(t.top - st.top), Math.round(st.right - t.right)], wide: document.documentElement.scrollWidth <= innerWidth }; });
  ok(m.gap === 16 && m.wide, 'the row gap is 16: ' + J(m));
  if (W > 720) {
    ok(Math.abs(m.below - 40) <= 1, 'the row is 40 in from the frame\'s foot: ' + m.below);
    ok(Math.abs(m.key[0] - m.talk[0]) <= 1 && Math.abs(m.key[0] - 40) <= 1, 'level with the corner symbols, 40 in from the top: ' + J([m.key, m.talk]));
  } else ok(Math.abs(m.above - m.below) <= 2, 'the space above the row and below it is equal: ' + m.above + ' and ' + m.below);
  await p.cx.close();

  g(W + 'x' + H + ' · A WORKED EXAMPLE IS ASKED NOTHING');
  p = await open(browser, W, H);
  const ex = await p.evaluate(() => { showOnly = () => true; return Object.keys(FV_ID).filter(k => fvAsks(k)); });
  ok(ex.length === 0, 'no button asks on an example: ' + J(ex));
  await p.cx.close();
}

async function quest(browser) {
  g('THE 21 DAYS WAIT FOR THE FIRST LOOP');
  const p = await open(browser, 1440, 900);
  const q = await p.evaluate(() => {
    rcptWrite(CURP, { id: 'release_five_2', pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [NODES[0].i], lines: 8, said: 8, put: 0, fresh: 8, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
    const open = questDue(CURP).map(x => x.def.kind), was = firstClosed;
    firstClosed = () => true; const closed = questDue(CURP).map(x => x.def.kind); firstClosed = was;
    return { open, closed, kept: firstClosed(CURP) }; });
  ok(q.open.length === 0 && !q.kept, 'a release in the first turn offers no main quest: ' + J(q));
  ok(J(q.closed) === J(['main']), 'once the loop is closed it is offered: ' + J(q.closed));
  await p.cx.close();
}

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] }));
  try {
    for (const [w, h] of [[1440, 900], [390, 844]]) {
      try { await oneWidth(browser, w, h); } catch (e) { ok(false, w + ': ' + String(e.message).split('\n')[0]); } }
    try { await quest(browser); } catch (e) { ok(false, 'quest: ' + String(e.message).split('\n')[0]); }
  } finally { await browser.close(); }
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  - ' + f)); process.exit(1); }
})();
