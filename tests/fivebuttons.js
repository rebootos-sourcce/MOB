#!/usr/bin/env node
/* ============================================================
   THE FIVE BUTTONS, 31 December, the press rewritten 2 January.
   node tests/fivebuttons.js

   The owner: "for new users, a first time press, we want those buttons to be
   set up ... a standard setup for all users, like a consistent setup ... It
   asks me if I want to do it now."

   2 January, OVERRIDDEN: a press asked a yes or no and drew a check and a
   cross, and he pressed Avatar and got "a checkbox and a cancel box ... for
   no reason". A press now shows one line and that service's own choices.

   A real browser, a new person, both widths (1440x900 and 390x844):
   ASKS          each of the five shows one line and up to three choices;
                 nothing on the record moves; every choice can be tapped; the
                 circle and the row do not move a pixel; no check, no cross
   WHAT IS THIS  the long welcome, whole, when asked for
   CLOSED, AGAIN, LAPSE  the same button or "not now" closes the band; the next
                 press shows it again, or says where they stopped
   THE NAME      "What should I call you?" is parked by a press, not spent
   RINGS         dashed until set up, accent once it is, read off the record,
                 one settle and three breaths, none under reduced motion
   SPACE         the row and the corner symbols
   AN EXAMPLE    a worked example says so and offers their own record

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
  avatar: ['Your avatar is who you want to be. Two answers build it. Which first?', ['Who I want to be', 'What holds me back']],
  release: ['A release lets go of one stuck thing. What feels stuck?', ['A moment', 'A feeling', 'A habit']],
  ritual: ['A ritual is one small thing you do each day. Which one?', null],
  thread: ['A thread is something you keep coming back to. Where do we start?', ['My week', 'Someone close to me', 'Something I put off']],
  audio: ['An audio journey is something to listen to. What is it for?', ['My day', 'My life', 'My attention']] };
const LONG = {
  avatar: /^Welcome to setting up your avatar\. .*I'll ask who you want to become, then what holds you back\.$/,
  release: /^This is a quick release, the heart of At\u00fcned\. .*neuroharmonics\.$/,
  ritual: /^This is your ritual builder[.,] .*(?:build back up|upregulation)\.$/,
  thread: /^This is where we find your story threads\. .*nothing is kept unless you say yes\.$/,
  audio: /^This is sound to listen to.*attention\.$/ };
const FIRST = {
  avatar: 'Who do you want to become?', release: 'What\'s the story we\'re releasing?',
  ritual: /^.+\. Which days, or every day\?$/, thread: 'What\'s been on your mind this week?' };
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
  /* CHANGED 2 January: a first setup is now the seven talks, and the avatar button leads into them
     (tests/avatarseven.js). This walk reads the two questions, which a half set up avatar and a change still ask */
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
/* what is on the glass: the line, its rows, and each choice tappable or not */
const band = p => p.evaluate(() => {
  const marks = document.querySelectorAll('#fbyes,#fbno,#fbask,#fbstop').length;
  const box = document.getElementById('fvband'); if (!box) return { marks, line: null, go: [] };
  const ln = box.querySelector('p');
  return { marks, line: ln.textContent, rows: Math.round(ln.getBoundingClientRect().height / parseFloat(getComputedStyle(ln).lineHeight)),
    go: [...box.querySelectorAll('button')].map(b => { const r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return { nm: b.textContent, big: r.width >= 44 && r.height >= 44, in: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight,
        hit: !!hit && b.contains(hit), cut: b.scrollHeight > b.clientHeight + 1 }; }) }; });
const still = p => p.evaluate(() => JSON.stringify(['#srcface', '#stuni', '.st-qrl'].map(q => { const e = document.querySelector(q); if (!e) return null;
  const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; })));
const choose = async (p, nm) => { await p.click('#fvband button:text-is("' + nm + '")', { timeout: 30000 }); await p.waitForTimeout(450); return last(p); };
const shut = p => p.evaluate(() => !document.getElementById('fvband'));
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
  ok(Object.values(r).every(x => x && x.set === '0' && /3px, 4px|3, 4/.test(x.dash) && x.w === '1.5px' && x.said === 'Not started'), 'all five rings are dashed, 3 on 4 off, and say not started: ' + J(r.avatar));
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
    const was = await record(p), at = await still(p);
    let s = await press(p, k), b = await band(p);
    ok(s === ASK[k][0] && b.line === s, k + ': one line, said and shown: ' + J([s, b.line]));
    ok(b.marks === 0, k + ': no check and no cross anywhere');
    ok(b.go.length >= 2 && b.go.length <= 3 && (!ASK[k][1] || J(b.go.map(x => x.nm)) === J(ASK[k][1])), k + ': its own choices: ' + J(b.go.map(x => x.nm)));
    ok(b.go.every(x => x.big && x.in && x.hit && !x.cut), k + ': every choice can be tapped: ' + J(b.go));
    ok(await still(p) === at, k + ': the circle and the row do not move a pixel: ' + J([at, await still(p)]));
    ok(W <= 720 ? b.rows <= 2 : b.rows === 1, k + ': the line sits on ' + b.rows + ' row');
    ok(await p.evaluate(() => !document.getElementById('staj') && !MEDP.on && !HUB.set && !document.getElementById('hubline')), k + ': nothing starts before a choice');
    s = await say(p, 'what is this');
    ok(LONG[k].test(s), k + ': "what is this" says the long welcome: ' + J(s.slice(0, 80)));
    ok((await band(p)).line === b.line, k + ': and the line and choices stay');
    await p.click('#' + IDS[k]); await p.waitForTimeout(400);
    ok(await shut(p) && await record(p) === was, k + ': the same button closes it and nothing on the record moves');
    await press(p, k);
    ok((await band(p)).line === ASK[k][0], k + ': the next press shows it again');
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    ok(await shut(p), k + ': Escape closes it');
    await press(p, k);
    s = await say(p, 'not now');
    ok(s === NOT && await shut(p), k + ': "not now" said closes it: ' + J(s));
  }

  g(W + 'x' + H + ' · A CHOICE, A STOP AND A LAPSE');
  const pick = { avatar: 'Who I want to be', release: 'A moment', ritual: 'Box Breathing', thread: 'My week' };
  for (const k of ['avatar', 'release', 'ritual', 'thread']) {
    await press(p, k);
    let s = await (k === 'release' ? say(p, 'a moment') : choose(p, pick[k]));
    ok(FIRST[k] instanceof RegExp ? FIRST[k].test(s) : s === FIRST[k], k + ': a choice, tapped or said, goes straight to its question: ' + J(s));
    let b = await band(p);
    ok(b.line === s && b.go.length >= 2 && b.go.length <= 3 && b.marks === 0, k + ': the question and its answers are on the glass: ' + J(b.go.map(x => x.nm)));
    if (k === 'avatar') {
      s = await say(p, 'what is this');
      ok(/^Welcome to setting up your avatar\..*Who do you want to become\?$/.test(s), '"what is this" at the first question too: ' + J(s.slice(-50)));
      await p.click('#' + IDS[k]); await p.waitForTimeout(400);
      ok(await shut(p), 'a second press closes the band');
      s = await press(p, k);
      ok(/Who do you want to become\?$/.test(s) && (await band(p)).line === s, 'and the next is back on the same question: ' + J(s));
      await say(p, 'stop');
      s = await press(p, k); if (!s || !(await band(p)).line) s = await press(p, k);
      /* CHANGED 31 December: the press goes straight to the stopped question. The yes it used to ask for first is where his talk broke */
      ok(/Who do you want to become\?$/.test(s), 'after a stop, the stopped question, with no yes asked first: ' + J(s));
      ok(await p.evaluate(() => !!HUB.set && HUB.set.k === 'avatar' && !HUB.armed), 'and the setup is open again');
    }
    /* three minutes pass */
    await p.evaluate(() => { HUB.set.at -= HUB_SET_MS + 1000; FV.band = null; });
    s = await press(p, k);
    ok(/\?$/.test(s) && !/Pick it up|This is your ritual builder|^Welcome/.test(s) && (k !== 'avatar' || /Who do you want to become\?$/.test(s)), k + ': after the lapse the press asks the stopped question, no welcome again: ' + J(s));
    ok(await p.evaluate(want => !!HUB.set && HUB.set.k === want, k === 'release' ? 'rel' : k), k + ': and it is open again');
    await p.evaluate(() => { HUB.set = null; HUB.armed = null; FV.band = null; });
  }
  await press(p, 'audio'); await choose(p, 'My day');
  ok(await p.evaluate(() => S.tab === TABREAL(TAB.JOURNEY) && !MEDP.on && !document.getElementById('staj')), 'audio: a choice opens the page and no sound starts');
  ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
  await p.cx.close();

  g(W + 'x' + H + ' · THE NAME IS PARKED, NOT SPENT');
  p = await open(browser, W, H);
  await p.mouse.click(5, 300); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => __voice.includes('Hey. What should I call you?')), 'she asks what to call them');
  await press(p, 'avatar'); await say(p, 'not now');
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
  await press(p, 'thread'); await choose(p, 'My week');
  const talk = ['My boss changed the whole plan again on Monday and I had to redo it', 'I was at my desk and the office was nearly empty', 'I stayed quiet and fixed it all by myself', 'I wanted to say that it was too much', 'not much', 'nothing else', 'that is it'];
  for (const t of talk) { s = await say(p, t); if (/keep that as a thread\?$/i.test(s)) break; }
  ok(/keep that as a thread\?$/i.test(s), 'the thread is offered: ' + J(s));
  ok((await rings(p)).thread.set === '0', 'nothing kept, the ring is still dashed');
  await p.evaluate(() => { window.__an = []; const was = Element.prototype.animate;
    Element.prototype.animate = function (k, o) { if (o && /^fb-/.test(o.id || '')) __an.push(o.id + ':' + this.closest('button').id); return was.apply(this, arguments); }; });
  await say(p, 'yes'); await p.waitForTimeout(500);
  r = await rings(p);
  ok(r.thread.set === '1' && r.thread.dash === 'none', 'one thread kept, the ring is full and it says done before: ' + J(r.thread));
  let kb = await band(p);
  ok(kb.line === 'Kept. You can come back to this thread any time.' && J(kb.go.map(x => x.nm)) === J(['Stay on it']) && await last(p) === kb.line, 'what was kept, and one next step: ' + J([kb.line, kb.go.map(x => x.nm)]));
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  ok((await rings(p)).thread.said === 'Done before', 'closed, the ring says done before');
  let an = await p.evaluate(() => __an);
  ok(an.includes('fb-settle:stcd-thread') && an.filter(x => x === 'fb-breathe:stqrlaunch').length === 3, 'one settle, then quick release breathes three times: ' + J(an));
  await p.evaluate(() => { HUB.set = null; HUB.armed = null; FV.band = null; });
  s = await press(p, 'thread');
  let b = await band(p);
  ok(/^Your last thread was \u201c.+\u201d\. Where to\?$|^You have a thread open\. Where to\?$/.test(s) && J(b.go.map(x => x.nm)) === J(['Pick it up', 'Start a new one']), 'done before, it names the thread and offers two ways: ' + J([s, b.go.map(x => x.nm)]));
  s = await choose(p, 'Pick it up');
  ok(/^(?:Last time|Earlier today|Yesterday)\b/.test(s), 'Pick it up says where they were: ' + J(s.slice(0, 50)));
  await p.evaluate(() => { HUB.set = null; HUB.armed = null; FV.band = null; });

  await press(p, 'avatar'); await choose(p, 'Who I want to be');
  for (const t of ['someone calm who says the hard thing', 'yes', 'the one who goes quiet', 'yes', 'that is all']) await say(p, t);
  await p.waitForTimeout(500);
  ok((await rings(p)).avatar.set === '1', 'both halves answered, the avatar ring is full');
  /* the offer that follows a first setup is the one next step (28 December): its words and a yes or not now */
  kb = await band(p);
  ok(kb.line === await last(p) && J(kb.go.map(x => x.nm)) === J(['Yes', 'Not now']) && kb.marks === 0, 'set up, the offer that follows is on the glass in words: ' + J([kb.line, kb.go.map(x => x.nm)]));
  await p.evaluate(() => { HUB.set = null; HUB.armed = null; FV.band = null; });
  s = await press(p, 'avatar'); b = await band(p);
  ok(s === 'Your avatar is set. What do you want to do?' && b.go.length >= 2 && b.go.length <= 3 && b.go.some(x => x.nm === 'See my avatar') && b.go.some(x => x.nm === 'Change an answer') && b.marks === 0, 'set up, it offers what to do with it: ' + J(b.go.map(x => x.nm)));

  await p.evaluate(() => { HUB.set = null; HUB.armed = null; FV.band = null; });
  await press(p, 'ritual'); await choose(p, 'Box Breathing');
  for (const t of ['every day', 'any time', 'yes']) s = await say(p, t);
  await p.waitForTimeout(500);
  ok((await rings(p)).ritual.set === '1', 'a ritual running, the ring is full: ' + J(s.slice(0, 50)));
  ok((await band(p)).line === 'Your ritual is in your week.', 'and the band says it is in the week: ' + J((await band(p)).line));

  await p.evaluate(() => { HUB.set = null; HUB.armed = null;
    const t = new Date().toISOString(), w = rcptWrite(CURP, { id: 'release_five_1', pid: CURP.id, t: t, origin: 'quick', addr: [NODES[0].i], lines: 8, said: 8, put: 0, fresh: 8, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
    window.__rc = w; });
  await p.waitForTimeout(600);
  ok((await rings(p)).release.set === '1', 'one release finished, the ring is full: ' + J(await p.evaluate(() => __rc.err || 'kept')));
  await p.evaluate(() => fvHeard()); await p.waitForTimeout(600);
  r = await rings(p);
  ok(Object.values(r).every(x => x.set === '1'), 'one sound played, all five are full');
  for (const k of Object.keys(IDS)) {
    await p.evaluate(() => { HUB.set = null; HUB.armed = null; FV.band = null; });
    await press(p, k); b = await band(p);
    ok(!!b.line && b.go.length >= 1 && b.go.length <= 3 && b.marks === 0 && (W <= 720 ? b.rows <= 2 : b.rows === 1) && b.go.every(x => x.hit && x.in), k + ' done before: one line and no more than three choices: ' + J([b.line, b.go.map(x => x.nm)]));
  }
  await p.evaluate(() => { HUB.set = null; HUB.armed = null; FV.band = null; });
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
    /* 2 January: on a short window the row sits lower, up to 26, to leave three gaps under SeaQ's ring */
    ok(m.below >= 14 && m.below <= 41, 'the row stays inside the frame\'s foot: ' + m.below);
    ok(Math.abs(m.key[0] - m.talk[0]) <= 1 && Math.abs(m.key[0] - 40) <= 1, 'level with the corner symbols, 40 in from the top: ' + J([m.key, m.talk]));
  /* 2 January: on a phone the room above the row holds her line, so the row sits halfway or lower, on the frame */
  } else ok(m.above >= m.below - 2 && m.below >= 8, 'the row sits halfway down or lower, inside the frame: ' + m.above + ' above and ' + m.below + ' below');
  await threeGaps(p);
  await p.cx.close();

  g(W + 'x' + H + ' · A WORKED EXAMPLE IS ASKED NOTHING');
  p = await open(browser, W, H);
  const ex = await p.evaluate(() => { showOnly = () => true; return Object.keys(FV_ID).filter(k => fvAsks(k)); });
  ok(ex.length === 0, 'no button is offered as new on an example: ' + J(ex));
  await press(p, 'ritual');
  const eb = await band(p);
  ok(eb.line === 'This is an example, not your record.' && J(eb.go.map(x => x.nm)) === J(['Go to mine', 'See its page']) && eb.marks === 0, 'an example says so and offers their own record: ' + J([eb.line, eb.go.map(x => x.nm)]));
  await p.cx.close();
}

/* 2 January: measured off the ring's outer edge, the line, the choices and the row were 6 apart */
async function threeGaps(p) {
  await press(p, 'ritual'); await p.waitForTimeout(900);
  const g3 = await p.evaluate(() => { const r = e => e.getBoundingClientRect(), f = r(document.getElementById('srcface')), a = r(document.querySelector('#fvband p')), b = r(document.querySelector('#fvband button')), row = r(document.querySelector('.st-qrl'));
    return [!!seaqRingAt(), Math.round(a.top - (f.top + f.height / 2 + SEAQ_RING_S.rf + SEAQ_RING_S.out)), Math.round(b.top - a.bottom), Math.round(row.top - b.bottom)]; });
  ok(g3[0] && g3.slice(1).every(x => x >= 15) && Math.max(...g3.slice(1)) - Math.min(...g3.slice(1)) <= 4, (await p.evaluate(() => innerWidth + 'x' + innerHeight)) + ' three even gaps of 15 or more under her ring: ' + J(g3));
}

/* 2 January: the row is written again when the voice starts and ends, and the band went with it for up to 77 ms,
   came back new and faded in again, twice a press, and a keyboard lost the choice it was on */
async function keeps(browser, w, h) {
  const p = await open(browser, w, h);
  await p.evaluate(() => {
    const K = window.__k = { gone: 0, again: 0, node: null, line: null, seen: new Set(), faded: new Set() };
    const look = () => {
      const b = document.getElementById('fvband');
      if (!b) { if (K.node) { K.gone++; K.node = null; } return; }
      if (K.node !== b) { if (K.line !== null && K.line === b.querySelector('p').textContent) K.gone++; K.node = b; }
      K.line = b.querySelector('p').textContent;
      for (const a of b.getAnimations({ subtree: true })) {
        if (K.seen.has(a)) continue;
        const key = K.line + '|' + a.effect.target.tagName;
        if (K.faded.has(key)) K.again++;
        K.seen.add(a); K.faded.add(key);
      }
    };
    new MutationObserver(look).observe(document.body, { subtree: true, childList: true });
    setInterval(look, 16);
  });
  await p.click('#stcd-ritual'); await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelectorAll('#fvband button')[1].focus());
  await p.evaluate(() => stRender()); await p.waitForTimeout(700);
  await p.evaluate(() => stRender()); await p.waitForTimeout(700);
  const k = await p.evaluate(() => ({ gone: __k.gone, again: __k.again, said: __voice.length, focus: document.activeElement && document.activeElement.closest('#fvband') ? document.activeElement.textContent : '' }));
  ok(k.said > 0 && k.gone === 0, w + ' the line and the choices never leave the page while she says them: ' + J(k));
  ok(k.again === 0, w + ' they fade in once, never again for the same line: ' + J(k));
  ok(k.focus !== '', w + ' a keyboard keeps the choice it was on: ' + J(k));
  await p.cx.close();
}

/* 2 January: the Story page turns one of seven colours on being asked (tests/storycolor.js). The band reads on a dark one and a light one */
async function colours(browser) {
  const p = await open(browser, 1440, 900);
  for (const word of ['indigo', 'yellow']) {
    await say(p, 'make the screen ' + word); await p.waitForTimeout(500);
    await p.evaluate(() => { FV.band = null; fvPaint(); });
    await press(p, 'ritual'); await p.waitForTimeout(600);
    const c = await p.evaluate(() => {
      const rgb = s => s.match(/[\d.]+/g).slice(0, 3).map(Number), lum = s => rgb(s).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return Math.round((Math.max(x, y) + .05) / (Math.min(x, y) + .05) * 100) / 100; };
      const page = getComputedStyle(document.body).backgroundColor, cs = e => getComputedStyle(e), line = document.querySelector('#fvband p'), b = [...document.querySelectorAll('#fvband button')];
      return { on: document.body.classList.contains('sc-on'), line: line ? ratio(cs(line).color, page) : 0, words: b.map(x => ratio(cs(x).color, cs(x).backgroundColor)), edge: b.map(x => ratio(cs(x).borderTopColor, page)) };
    });
    ok(c.on && c.words.length > 0 && c.line >= 4.5 && c.words.every(x => x >= 4.5) && c.edge.every(x => x >= 3), 'on ' + word + ' the line and the choices read at 4.5 to 1 with an edge to each: ' + J(c));
  }
  /* the ring round the pressed button, on all seven: against the button it sits in and the page around it */
  for (const word of ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet']) {
    await say(p, 'make the screen ' + word); await p.waitForTimeout(500);
    await p.evaluate(() => { FV.band = null; fvPaint(); });
    await press(p, 'audio'); await p.mouse.move(2, 2); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.waitForTimeout(600);
    const c = await p.evaluate(() => {
      const rgb = s => s.match(/[\d.]+/g).slice(0, 3).map(Number), lum = s => rgb(s).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return Math.round((Math.max(x, y) + .05) / (Math.min(x, y) + .05) * 100) / 100; };
      const b = document.getElementById('stcd-audio'), s = getComputedStyle(b.querySelector('.fb-ring')).stroke;
      return { open: b.getAttribute('data-open'), stroke: s, on: ratio(s, getComputedStyle(b).backgroundColor), page: ratio(s, getComputedStyle(document.body).backgroundColor) };
    });
    ok(c.open === '1' && c.on >= 3 && c.page >= 3, 'on ' + word + ' the pressed ring shows at 3 to 1: ' + J(c));
  }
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

/* THE JOURNAL, 2 January: the same band in SeaQ's column, nothing moving on a press, and Today or the Bank it
   lies on taken out of sight rather than drawn through it */
async function journal(browser, w, h) {
  g(w + ' by ' + h + ': the five on the Journal');
  const p = await open(browser, w, h);
  await p.evaluate(() => { setTab(TAB.REFLECT); render(); }); await p.waitForTimeout(1500);
  const at = () => p.evaluate(() => JSON.stringify(['srcface'].map(i => document.getElementById(i)).concat(document.querySelector('.st-qrl'))
    .map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top + document.body.scrollTop), Math.round(r.width)]; })));
  const band = () => p.evaluate(() => { const b = document.getElementById('fvband'); if (!b) return null; const row = document.querySelector('.st-qrl').getBoundingClientRect();
    const q = b.querySelector('p'), under = [];
    b.querySelectorAll('p,button').forEach(e => { const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (r.bottom > innerHeight || !b.contains(t)) under.push(e.textContent.slice(0, 20)); });
    return { below: b.getBoundingClientRect().top >= row.bottom, under, line: q.textContent, rows: Math.round(q.offsetHeight / parseFloat(getComputedStyle(q).lineHeight)),
      tall: [...b.querySelectorAll('button')].map(x => x.offsetHeight) }; });
  for (const k of Object.keys(IDS)) {
    const a = await at(); await press(p, k); await p.waitForTimeout(600); const z = await at(), b = await band();
    ok(a === z, k + ': SeaQ and the row do not move on a press: ' + a + ' ' + z);
    ok(!!b && b.below && !b.under.length && b.line.length > 0 && b.rows <= 2 && b.tall.every(x => x >= 44),
      k + ': the line and the choices stand under the row, in two rows, with nothing over them: ' + J(b));
    await press(p, k); await p.waitForTimeout(300);
  }
  const said = await p.evaluate(() => HUB_AV7.reduce((o, a) => o.concat(a.q), [HUB_AV7_VISION]).filter(q => !srcLineOk(q, { kind: 'reading' })));
  ok(said.length === 0, 'every written question of the avatar talk is shown, not held blank: ' + J(said));
  ok(!p.errs.length, 'no page error: ' + p.errs.join(' | '));
  await p.cx.close();
}

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] }));
  try {
    for (const [w, h] of [[1440, 900], [390, 844], [1920, 1080]]) {
      try { await keeps(browser, w, h); } catch (e) { ok(false, w + ' keeps: ' + String(e.message).split('\n')[0]); } }
    if (!process.env.KEEPS) for (const [w, h] of [[1440, 900], [390, 844]]) {
      try { await oneWidth(browser, w, h); } catch (e) { ok(false, w + ': ' + String(e.message).split('\n')[0]); } }
    if (!process.env.KEEPS) for (const [w, h] of [[1366, 768], [1280, 720]]) {
      try { const p = await open(browser, w, h); await threeGaps(p); await p.cx.close(); } catch (e) { ok(false, w + ': ' + String(e.message).split('\n')[0]); } }
    if (!process.env.KEEPS) try { await colours(browser); } catch (e) { ok(false, 'colours: ' + String(e.message).split('\n')[0]); }
    if (!process.env.KEEPS) for (const [w, h] of [[1440, 900], [390, 844]]) {
      try { await journal(browser, w, h); } catch (e) { ok(false, w + ' journal: ' + String(e.message).split('\n')[0]); } }
    if (!process.env.KEEPS) try { await quest(browser); } catch (e) { ok(false, 'quest: ' + String(e.message).split('\n')[0]); }
  } finally { await browser.close(); }
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  - ' + f)); process.exit(1); }
})();
