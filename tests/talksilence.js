#!/usr/bin/env node
/* ============================================================
   TALK, WITH NOTHING SAID. 18 November, five things he saw on the Dashboard,
   one screenshot, his words: "When I click on talk and I haven't said
   anything, source is already activating and animating. That's a bug. This
   text in the lower left that says listening, there should be no text on
   that screen. That's a bug. At the very bottom, it says listening, press
   again to stop. There should be no text there. That's a bug. And then this
   tooltip isn't working. Let's turn that off for now. And one thing to look
   into, the commit button keeps jumping to the upper left-hand corner every
   like 10 seconds, briefly."

   NODE_PATH=/opt/node22/lib/node_modules CHROME=<path to chromium> node tests/talksilence.js
   ATUNED_FILE=path  runs a different build, which is how each check here was
                     shown to fail on the build from before the fix
   SHOTS=dir         also writes the pictures a person looks at
   TS_ONLY=l1,blank,jump  runs only those groups (all three by default)

   1  The circle stays at rest. Pressing Talk spoke the greeting through the
      face's own voice handler, which sets a latch that wakes the circle for
      the rest of the session (beat, saboteur trace, lit rings). Measured on
      the lit pixels of the real canvas, against its own rest, and on the
      face's own state. And a recogniser result with no word in it (empty,
      spaces, a lone hesitation sound) is not a turn, while yes, no, "I don't
      know", sad, the spoken yes (mm-hmm, uh huh, mhm, hmm), a final of only
      stars, a real sentence that holds an um or a the, and the safety door's
      own words (every phrase in SAFE_WORDS, alone and behind a hesitation)
      all still are. Every stand-in result is checked to have reached a live
      recogniser, since one refused between restarts makes "nothing landed"
      pass on nothing.
   2  No word under the circle at rest, and none anywhere. The italic
      Listening is gone, the person's own interim words still show there, the
      circle does not move when they arrive, and the set of visible text on the
      page after Talk (a moment after, nine seconds after, forty seconds after,
      at 1600 and at 390) holds nothing that was not on it before. His rule is
      "no text on that screen", not "not these two phrases".
   3  No bar. Listening. Press again to stop. is not drawn and not logged,
      a hidden polite region tells a screen reader the microphone opened and
      closed, and a real failure still reaches the dock.
   4  No hover card on the circle, at the middle of it and over the empty
      corners of its box, and none on a tap at 390. The key text is still in
      the data and the canvas still has its label. Talk's own hover is the
      positive control, so a quiet circle is not a tooltip that is off for
      everyone.
   5  Commit does not move. It was sliding in from the corner of the Journal
      pane on every placement, about every eight seconds because a recogniser
      that hears nothing ends itself and the page renders on the restart.
      The rectangle of the button is sampled every 50 milliseconds for forty
      seconds, Talk on at 1600 and 390 and Talk off, with a recogniser that
      goes quiet and ends the way Chrome's does, and the browser's own
      transitionstart events on left and top are counted beside it.

   CHECKED AGAINST A KNOWN BAD CASE FIRST, the standing rule. The jump
   detector is run on a page that injects a jump to the upper left every ten
   seconds and must flag it; the pixel probe is run on a real sentence, which
   must read well above rest; the hover probe is run on Talk, which must show
   its card. A gate that cannot see the thing it is looking for is not one.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const SHOTS = process.env.SHOTS || '';
const ONLY = (process.env.TS_ONLY || 'l1,blank,jump').split(',');
const SOAK = +(process.env.TS_SOAK || 40);

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const wait = ms => new Promise(r => setTimeout(r, ms));
/* a picture is for a person to look at, never a check: one that cannot be written (a full disk) is said and does not stop the run */
const snap = async (p, nm) => { try { await p.screenshot({ path: path.join(SHOTS, nm) }); console.log('  shot  ' + nm); } catch (e) { console.log('  noshot ' + nm + ': ' + String(e.message).split('\n')[0]); } };
const shot = async (p, nm) => { if (SHOTS) { await p.mouse.move(2, 2); await p.waitForTimeout(500); await snap(p, nm); } };

/* the voice line is answered with a silent sound of a real length. The gates'
   own stub is thirty milliseconds, which flashes by: a greeting that plays for
   three seconds is what the owner has, and is long enough to be measured */
const wav = sec => { const rate = 8000, len = Math.round(rate * sec), b = Buffer.alloc(44 + len, 128);
  b.write('RIFF', 0); b.writeUInt32LE(36 + len, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(len, 40); return b; };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'POST, OPTIONS' };
const VOICE = /\.workers\.dev\/v1\/voice\/synthesize/;

/* THE STAND-IN RECOGNISER, srcchat.js's, with the three things this file
   needs. interim() is a hypothesis that has not finalised, as Chrome sends
   while a sentence is forming. silenceMs makes a recording that hears nothing
   end itself, an error of no-speech and then the end, which is what Chrome's
   continuous recognition does and what restarts the page's recogniser. err()
   is a real failure from the browser. It is installed over both names before
   the page loads, whatever the browser has. */
const MIC = () => {
  window.__micCfg = { silenceMs: 0, starts: 0 };
  function FakeSR() { FakeSR.made.push(this); this.on = false; this.results = []; this.log = []; }
  FakeSR.made = [];
  FakeSR.prototype.start = function () {
    if (this.on) throw new Error('InvalidStateError: recognition has already started');
    this.on = true; this.results = []; this.log.push('start'); window.__micCfg.starts++;
    const s = this, ms = window.__micCfg.silenceMs;
    clearTimeout(this._t);
    if (ms) this._t = setTimeout(() => { if (s.on && !s.results.length) { if (s.onerror) s.onerror({ error: 'no-speech' }); s._end(); } }, ms); };
  FakeSR.prototype._end = function () { if (!this.on) return; this.on = false; clearTimeout(this._t); const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  FakeSR.prototype.stop = function () { this.log.push('stop'); this._end(); };
  FakeSR.prototype.abort = function () { this.log.push('abort'); if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); };
  const fire = (r, from) => r.onresult({ resultIndex: from, results: Object.assign({ length: r.results.length }, r.results) });
  const fin = t => ({ 0: { transcript: t }, isFinal: true, length: 1 });
  const hyp = t => ({ 0: { transcript: t }, isFinal: false, length: 1 });
  const cur = () => FakeSR.made[FakeSR.made.length - 1];
  window.__mic = {
    FakeSR,
    live: () => !!(cur() && cur().on),
    say(t) { const r = cur(); if (!r || !r.on) return false; r.results.push(fin(t)); fire(r, r.results.length - 1); return true; },
    interim(t) { const r = cur(); if (!r || !r.on) return false; r.results.push(hyp(t)); fire(r, r.results.length - 1); r.results.pop(); return true; },
    err(code) { const r = cur(); if (!r || !r.onerror) return false; r.onerror({ error: code }); return true; }
  };
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
  /* every audio element that really starts playing, heard on the element
     itself: the page's own Audio is never put in the document, so its events
     reach nothing above it. A quiet circle is then never a greeting that did
     not sound. */
  window.__played = [];
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { this.addEventListener('playing', () => { window.__played.push(Math.round(performance.now())); }, { once: true }); return play.apply(this, arguments); };
};

const booted = async p => {
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); }).catch(() => {});
  await p.waitForTimeout(120); };

/* and again after every load, since a reload brings the page's own back */
const keptSay = p => p.evaluate(() => { if (typeof srcVoiceKeepGet !== 'function' || srcVoiceKeepGet.__said) return; const get = srcVoiceKeepGet;
  window.srcVoiceKeepGet = function (t, st) { const b = get(t, st); if (b) window.__keptSay(t); return b; }; window.srcVoiceKeepGet.__said = true; });

async function open(browser, w, h, o) {
  o = o || {};
  const cx = await browser.newContext({ viewport: { width: w, height: h } });
  const voice = [], hold = { sec: o.wavSec || 0.03 };
  await cx.route(VOICE, route => {
    const rq = route.request();
    if (rq.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
    try { voice.push(JSON.parse(rq.postData()).text); } catch (e) { voice.push('?'); }
    return route.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(hold.sec) });
  });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  if (o.geometrySoak) await cx.addInitScript(() => {
    // Software WebGL can starve the geometry sampler on CI. The decorative
    // cloud has a separate browser test. Keep the Talk view and its CSS live.
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      if (this.id === 'unicloud' && kind === 'webgl2') return null;
      return getContext.call(this, kind, ...args);
    };
  });
  const p = await cx.newPage();
  p.errs = []; p.on('pageerror', e => p.errs.push(String(e && e.message || e))); p.voice = voice; p.cx = cx; p.hold = hold;
  /* 19 December: a line already heard this visit plays from the kept audio
     (srcVoiceKeepGet, ui/storyui.js, 293d2eb95) and sends no request, so the
     second "mm-hmm" was spoken and read here as unanswered. A kept line taken
     is put in the same list as a request, so every check on what the voice
     said, that it spoke and that it stayed silent, reads both. The same fix
     srcconvo, srcchat and cohortlive carry. */
  await cx.exposeFunction('__keptSay', t => { voice.push(t); });
  await p.goto(FILE, { waitUntil: 'load' }); await booted(p);
  await keptSay(p);
  await p.evaluate(() => { setTab(TAB.STORY); render(); });
  await p.waitForTimeout(500);
  return p;
}
/* THE OWNER'S SCREEN, which is not a blank profile. A blank one parks the
   circle until the first words land, and a worked example has no Talk button,
   so neither shows the bug. A real own record: say one story, Commit it,
   reload so the circle starts at rest, and wait for the boot hand over to
   finish. */
async function openLoaded(browser, w, h, o) {
  const p = await open(browser, w, h, Object.assign({}, o, { wavSec: 0.03 }));
  await p.evaluate(async () => { if (!ST_LISTEN) stMic();
    for (let i = 0; i < 120 && !__mic.live(); i++) await new Promise(r => setTimeout(r, 25));
    if (!__mic.say('I was afraid and angry all day. My chest is tight and I could not sleep.')) throw new Error('the stand-in recogniser was not live for the set-up sentence'); });
  /* COMMIT IS ON REFLECT, 4 December: the Story tab carries no Commit, so
     the set-up story said on Story is committed from Reflect's bank, the
     way a person now finishes one */
  await p.evaluate(() => { setTab(TAB.REFLECT); });
  await p.waitForFunction(() => document.getElementById('stapply') && getComputedStyle(document.getElementById('stapply')).display !== 'none', null, { timeout: 10000 }).catch(() => {});
  await p.waitForTimeout(800);
  await p.click('#stapply').catch(() => {});
  await p.waitForFunction(() => CURP && CURP.story && CURP.story.entries && CURP.story.entries.length > 0, null, { timeout: 10000 }).catch(() => {});
  await p.waitForTimeout(600);
  p.voice.length = 0;
  await p.reload({ waitUntil: 'load' }); await booted(p); await keptSay(p);
  /* a reload clears STV.dash, so this is Story; the jump soak asks for
     Reflect, where Commit still is (see the jump group) */
  await p.evaluate(rf => { setTab(rf ? TAB.REFLECT : TAB.STORY); render(); }, !!(o && o.reflect));
  await p.waitForFunction(() => window.SrcFace && window.SrcFace.state().intro === null && document.getElementById('srcface') && !document.getElementById('srcface').hidden, null, { timeout: 40000 }).catch(() => {});
  await p.waitForTimeout(1500);
  /* the page's own render count, read by the checks that say a render did not happen */
  await p.evaluate(() => { window.__renders = 0; const f = window.stRender; window.stRender = function () { window.__renders++; return f.apply(this, arguments); }; });
  if (o && o.silenceMs) await p.evaluate(ms => { window.__micCfg.silenceMs = ms; }, o.silenceMs);
  return p;
}

/* lit pixels of the real reading circle, a channel above 110. innerText does
   not see a canvas and the monitor's alpha count reads a constant on this one,
   so this is the measure; it is read against the same canvas at rest */
const BRIGHT = () => { window.__bright = () => { const c = document.getElementById('srcface'); if (!c || c.hidden) return -1;
  const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i] > 110 || d[i + 1] > 110 || d[i + 2] > 110) k++; return k; }; };
const sample = async (p, ms, step) => { const out = []; const t0 = Date.now();
  while (Date.now() - t0 < ms) { out.push(await p.evaluate(() => window.__bright())); await p.waitForTimeout(step); } return out; };
const mean = a => a.reduce((s, x) => s + x, 0) / (a.length || 1);
const face = p => p.evaluate(() => { const s = SrcFace.state(); return { engaged: s.engaged, word: s.word, reading: s.reading, speaking: s.speaking, trace: !!s.trace }; });
/* every visible word of Source AI's own that the owner named: the caption's
   placeholder and the bar's line. Hidden regions, an element nobody can see,
   and the Talk button's own label (an attribute, not text) are not counted */
const SEEN = () => { const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let nd;
  while ((nd = w.nextNode())) { const t = nd.nodeValue.trim(); if (!/listening|press again to stop/i.test(t)) continue;
    let e = nd.parentElement, hid = !e;
    for (let a = e; a && !hid; a = a.parentElement) { if (a.matches && a.matches('.src-say,[hidden],script,style,noscript')) hid = true;
      const cs = getComputedStyle(a); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) hid = true; }
    if (!hid) { const r = e.getBoundingClientRect(); if (r.width < 3 || r.height < 3) hid = true; }
    if (!hid) out.push(t.slice(0, 60)); }
  return out; };
/* EVERY VISIBLE WORD ON THE PAGE, not only the two phrases he named. His
   rule is "there should be no text on that screen", and a check that looks
   for the words Listening and Press again to stop passes a new paragraph
   that says anything else. So the set of visible text nodes is read before
   Talk is pressed and again after, and the second must hold nothing the
   first did not. Hidden regions, an element with no size, and the screen
   reader's own region are not visible and are not counted; a canvas has no
   text node and is measured by its lit pixels instead. Compared as a
   multiset, so a line that appears twice is found. */
const TEXTS = () => { const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let nd;
  while ((nd = w.nextNode())) { const t = nd.nodeValue.replace(/\s+/g, ' ').trim(); if (!t) continue;
    let e = nd.parentElement, hid = !e;
    for (let a = e; a && !hid; a = a.parentElement) { if (a.matches && a.matches('.src-say,[hidden],script,style,noscript,template')) hid = true;
      const cs = getComputedStyle(a); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) hid = true; }
    if (!hid) { const r = e.getBoundingClientRect(); if (r.width < 3 || r.height < 3) hid = true; }
    if (!hid) out.push(t.slice(0, 80)); }
  return out.sort(); };
/* WHERE AN ADDED WORD SITS, read only when the check below fails, so a
   failure that does not reproduce on demand still says which element carried
   it, how many copies are on the page and where they are. Seen once in six
   runs on 11 December at 1600 ("Bank" and the history checkbox's label, both
   on the page before Talk too) and not again in 36 pages driven the same way,
   so the next one has to explain itself. */
const WHERETEXT = ts => ts.map(t => { const hits = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let nd;
  while ((nd = w.nextNode())) { if (nd.nodeValue.replace(/\s+/g, ' ').trim().slice(0, 80) !== t) continue; const e = nd.parentElement; const r = e ? e.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
    const pth = []; for (let a = e; a && pth.length < 5; a = a.parentElement) pth.push(a.tagName.toLowerCase() + (a.id ? '#' + a.id : '') + (typeof a.className === 'string' && a.className ? '.' + a.className.split(' ')[0] : ''));
    hits.push(pth.join('<') + ' @' + [r.left, r.top, r.width, r.height].map(Math.round).join(',')); }
  return { t, hits }; });
const addedText = (before, after) => { const left = before.slice(), add = [];
  after.forEach(t => { const i = left.indexOf(t); if (i >= 0) left.splice(i, 1); else add.push(t); }); return add; };
const circleOf = p => p.evaluate(() => { const c = document.getElementById('srcface'); const r = c.getBoundingClientRect(); const R = Math.max(12, Math.min(r.width, r.height) / 2 - 2);
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, R, box: [r.left, r.top, r.width, r.height], top: Math.round(r.top) }; });
const tipOn = p => p.evaluate(() => { const t = document.getElementById('tip'); return !!(t && t.classList.contains('on')); });
/* A HOVER IS WATCHED FOR ITS WHOLE WINDOW, AND THE WINDOW IS THE ONE THE PAGE
   NEEDED. This slept a fixed 1100 milliseconds and read #tip once at the end.
   With four copies of this gate on one CI box the page's own 380 millisecond
   hover delay, and the frame after it that adds .on, landed later than 1100
   of ours, so Talk's own card, the positive control, read as never opening
   while nothing in the product was wrong (nightly 45886220916, parallel 1 and
   4). A fixed sleep assumes the page's clock kept pace with the test's, and
   under load it does not. It also cut the other way: a quiet hover read once
   could miss a card that opened and closed inside the window. So the page now
   records from inside itself whether #tip carried .on at any moment of the
   window, and the control is run first and timed in wall clock: tipOpen gives
   how long Talk's card really took, and every hover that must open nothing
   waits at least twice that, so a quiet circle is quiet for longer than a
   working card needed to appear on this same page, on this same box. */
/* only an opening counts: a card from the hover before, still easing out
   under its grace when the window starts, is not this hover's card */
const TIPWATCH = () => { window.__tipEver = false; if (window.__tipMo) window.__tipMo.disconnect();
  window.__tipMo = new MutationObserver(ms => ms.forEach(m => { const t = m.target;
    if (t.id === 'tip' && t.classList.contains('on') && !/(^|\s)on(\s|$)/.test(m.oldValue || '')) window.__tipEver = true; }));
  window.__tipMo.observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true }); };
const tipEver = p => p.evaluate(() => { if (window.__tipMo) window.__tipMo.disconnect(); const t = document.getElementById('tip');
  return !!window.__tipEver || !!(t && t.classList.contains('on')); });
const pointTo = async (p, x, y) => { await p.mouse.move(x - 40, y - 40); await p.mouse.move(x, y, { steps: 4 }); };
const HOVER_MIN = 1100;
/* the watch goes on before the pointer moves: on a starved page the evaluate after the move
   can land past the 380 ms delay, and the opening it was there to see has already happened */
const hover = async (p, x, y, ms) => { await p.evaluate(TIPWATCH); await pointTo(p, x, y); await p.waitForTimeout(Math.max(HOVER_MIN, ms || 0)); return tipEver(p); };
/* the control: how long, in real milliseconds, a card the product does show took to open here. null if it never did */
const tipOpen = async (p, x, y, limit) => { await pointTo(p, x, y); const t0 = Date.now();
  const on = await p.waitForFunction(() => { const t = document.getElementById('tip'); return !!(t && t.classList.contains('on')); }, null, { timeout: limit, polling: 50 }).then(() => true, () => false);
  return on ? Date.now() - t0 : null; };
const tipGone = p => p.waitForFunction(() => { const t = document.getElementById('tip'); return !(t && t.classList.contains('on')); }, null, { timeout: 8000, polling: 50 }).catch(() => {});

/* THE JUMP DETECTOR. Every 50 milliseconds the rectangle of the round button.
   Steady is the place it most often sat; an excursion is a sample more than 4
   pixels from it. transitionstart on left or top is the browser saying the
   button is gliding, counted at the document before anything is pressed. */
const WATCH = () => { window.__tr = 0; window.__rects = []; window.__t0 = performance.now();
  document.addEventListener('transitionstart', e => { if (e.target && e.target.id === 'stapply' && /^(left|top)$/.test(e.propertyName)) window.__tr++; }, true);
  window.__iv = setInterval(() => { const e = document.getElementById('stapply'); const r = e ? e.getBoundingClientRect() : null;
    window.__rects.push([Math.round(performance.now() - window.__t0), r ? Math.round(r.left) : 0, r ? Math.round(r.top) : 0, r ? Math.round(r.width) : 0]); }, 50); };
const readWatch = p => p.evaluate(() => { clearInterval(window.__iv); return { tr: window.__tr, rects: window.__rects }; });
/* WHAT WAS WATCHED IS READ OFF THE SAMPLES' OWN TIMES, NOT OFF HOW MANY THERE
   WERE. The checks below asked for more than 500 samples, which is 25 of the
   40 seconds only if every 50 millisecond tick landed on time. Under load
   Chrome runs a late interval once rather than catching up, so on a busy CI
   box a page that held perfectly still read 294 and 398 samples and failed,
   and the same count would pass a run that sampled fast for 25 seconds and
   then went blind for 15. A margin on the count fixes the first by making the
   second worse. So a sample now counts only for the stretch since the one
   before it, and only when that stretch is no longer than JUMP_MS: the
   known bad case below injects a jump that lasts JUMP_MS, so a gap of that
   length or less cannot have hidden one, and a longer gap is blind time that
   is reported and never credited. The requirement is the one the count meant,
   COVER of the soak seen at that resolution, now measured rather than
   assumed. */
const JUMP_MS = 150, COVER = 500 / 800;
const analyse = w => {
  const vis = w.rects.filter(r => r[3] > 0), tally = {};
  vis.forEach(r => { const k = r[1] + ',' + r[2]; tally[k] = (tally[k] || 0) + 1; });
  const mode = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0] || '0,0', [mx, my] = mode.split(',').map(Number);
  const out = vis.filter(r => Math.max(Math.abs(r[1] - mx), Math.abs(r[2] - my)) > 4);
  let seenMs = 0, shownMs = 0, maxGap = 0;
  for (let i = 1; i < w.rects.length; i++) {
    const gap = w.rects[i][0] - w.rects[i - 1][0]; maxGap = Math.max(maxGap, gap);
    if (gap > JUMP_MS) continue;
    seenMs += gap; if (w.rects[i][3] > 0 && w.rects[i - 1][3] > 0) shownMs += gap; }
  return { samples: w.rects.length, shown: vis.length, seenMs, shownMs, maxGap, steady: [mx, my], excursions: out.length, first: out.slice(0, 4), tr: w.tr }; };
/* Talk off draws no Commit at all, so that page is credited for time watched, not time the button was on screen */
const watched = (r, all) => r.samples + ' samples, ' + ((all ? r.seenMs : r.shownMs) / 1000).toFixed(1) + ' s of ' + SOAK + (all ? ' watched' : ' seen on screen') + ' at ' + JUMP_MS + ' ms or finer, longest gap ' + r.maxGap + ' ms';
const enough = ms => ms >= SOAK * 1000 * COVER;

async function pressTalk(p) { await p.click('.st-glow'); }

/* A STAND-IN RESULT IS ONLY A RESULT IF A LIVE RECOGNISER TOOK IT. __mic.say
   answers false while the recogniser is between restarts or held for Source
   AI's own voice, and a check that reads "nothing landed" passes for ever on
   a result that was never delivered. So every say in this file waits for a
   recogniser that is on, tries again when it is refused, and writes down any
   it could not deliver in p.lost; each page ends on one check that says
   nothing was lost. */
async function say(p, t) {
  for (let k = 0; k < 20; k++) {
    await p.waitForFunction(() => !ST_HUSH && __mic.live(), null, { timeout: 8000 }).catch(() => {});
    if (await p.evaluate(t => __mic.say(t), t)) return true;
    await p.waitForTimeout(150); }
  (p.lost = p.lost || []).push(t); return false; }
const lostOk = p => !(p.lost || []).length;

(async () => {
  /* Keep 50ms movement sampling faithful when CI places other pages in the background. */
  const browser = guardBrowser(await chromium.launch({
    executablePath: process.env.CHROME || require('playwright').chromium.executablePath(),
    args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows']
  }));

  /* ---------- the group on the owner's own screen, 1600 by 1000 ---------- */
  if (ONLY.includes('l1')) {
    console.log('\n=== the circle on a real own record, 1600 by 1000: hover at rest, Talk, silence, words ===');
    const p = await openLoaded(browser, 1600, 1000, { wavSec: 3 });
    await p.evaluate(BRIGHT);
    const pre = await p.evaluate(() => ({ face: !!document.getElementById('srcface') && !document.getElementById('srcface').hidden, glow: !!document.querySelector('.st-glow'), listen: ST_LISTEN, log: MSG_LOG.length }));
    ok(pre.face && pre.glow && !pre.listen, 'the owner\'s screen: a mounted circle, the circle itself the talk control, the microphone off: ' + JSON.stringify(pre));
    /* the voice answers at three seconds from here on, as the real greeting does */
    p.hold.sec = 3;

    /* 4. the hover, at rest, over the circle and over the empty corner of its box */
    const c0 = await circleOf(p);
    const k = await p.evaluate(() => { const c = document.getElementById('srcface'); const key = typeof SrcFace.key === 'function' ? SrcFace.key() : (c.getAttribute('title') || '');
      return { title: c.hasAttribute('title'), tip: c.hasAttribute('data-tip') || c.hasAttribute('data-tip-t'), aria: (c.getAttribute('aria-label') || '').length > 40,
        up: !!c.closest('[title],[data-tip],[data-tip-t]'), key: /^Source's reading circle\nDots:/.test(key) && /Gold arc/.test(key) && key.split('\n').length >= 6 }; });
    ok(!k.title && !k.tip && !k.up, 'the canvas carries no title and no data-tip, and nothing above it does: ' + JSON.stringify(k));
    ok(k.aria && k.key, 'the label stays on the canvas and the key text stays in the data, SrcFace.key(): ' + JSON.stringify({ aria: k.aria, key: k.key }));
    /* THE POSITIVE CONTROL MOVES TO THE KEYBOARD ICON, 1 December. The
       circle itself carries no title any more (#stmic is gone, and the
       circle's own click wrapper, .st-glow, deliberately carries none
       either, see its own note in ui/storyui.js: a title there would
       make it a hover carrier for this same TIP system). #sttype still
       does, so it is what proves a card can open at all before the
       checks below trust that a quiet circle showing none is a real
       finding and not a broken probe. */
    /* AND TO THE STORY DOOR ON THE BAR, 4 December: the keyboard left the
       Story tab, and this group runs on Story. The bar's door carries a
       title the same way, so it is the same proof that a card can open. */
    /* No card opens on CQ's screen at all since 25 December, so the probe is proved on the Field's panel ring,
       and the screen is put back after */
    await p.evaluate(() => { setTab(TAB.FIELD); render(); }); await p.waitForTimeout(700);
    const mc = await p.evaluate(() => { const r = document.querySelector('#sumhello').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    const h3 = await tipOpen(p, mc[0], mc[1], 15000);
    await p.mouse.move(2, 2); await tipGone(p); await p.waitForTimeout(500);
    /* and the watch the quiet hovers use sees that same card, so its false is a real false. Waited
       for, not slept on: one timed opening is not a promise about the next one on a loaded box,
       measured at 657 ms for the first and more than 1314 for the second on the same page */
    await p.evaluate(TIPWATCH); await pointTo(p, mc[0], mc[1]); const tw = Date.now();
    const h3w = await p.waitForFunction(() => window.__tipEver, null, { timeout: 15000, polling: 50 }).then(() => Date.now() - tw, () => null);
    await tipEver(p);
    await p.mouse.move(2, 2); await tipGone(p); await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(900);
    const quiet = 2 * Math.max(h3 || HOVER_MIN, h3w || HOVER_MIN);
    ok(h3 !== null && h3w !== null, 'the probe can see a card: Talk\'s own hover still opens one, so a quiet circle is not a tooltip that is off for everyone, opened in ' + h3 + ' ms, and seen by the window watch in ' + h3w + ' ms');
    await p.mouse.move(2, 2); await tipGone(p); await p.waitForTimeout(500);
    const h1 = await hover(p, c0.cx, c0.cy, quiet);
    ok(!h1, 'no hover card at the middle of the circle at any moment of ' + Math.max(HOVER_MIN, quiet) + ' ms, twice what Talk\'s card took');
    const h2 = await hover(p, c0.box[0] + 24, c0.cy, quiet);
    ok(!h2, 'and none over the empty corner of its box, where the card used to open');
    await p.mouse.move(2, 2); await p.waitForTimeout(500);

    /* 1. the circle at rest, measured against itself */
    const rest = await sample(p, 2000, 250); const restMean = mean(rest), restMax = Math.max.apply(null, rest);
    const f0 = await face(p);
    ok(restMean > 300 && !f0.engaged && f0.word === '' && !f0.reading, 'at rest the circle is lit by its own dots and engaged is false: ' + JSON.stringify({ restMean: Math.round(restMean), f0 }));
    const log0 = await p.evaluate(() => MSG_LOG.length);
    const text0 = await p.evaluate(TEXTS);
    ok(text0.length > 5, 'the page at rest has words to compare against: ' + text0.length + ' visible text nodes');

    await pressTalk(p);
    const t0 = Date.now();
    await p.waitForFunction(() => window.__played.length > 0, null, { timeout: 8000 }).catch(() => {});
    const played = await p.evaluate(() => window.__played.length);
    ok(played >= 1 && p.voice.length === 1, 'the greeting is still requested and still plays, once: ' + JSON.stringify({ played, asked: p.voice }));
    ok(await p.evaluate(() => ST_LISTEN && __mic.live() === true || ST_HUSH === true), 'the microphone is on (or held only while the greeting sounds)');
    await p.waitForTimeout(300);

    /* 3. the bar, early, while it used to be up */
    const bar1 = await p.evaluate(() => ({ on: !!document.getElementById('msgdock'), text: document.getElementById('status').textContent, log: MSG_LOG.length }));
    ok(!bar1.on && bar1.text === '' && bar1.log === log0, 'no bar a moment after Talk: the dock is shut, #status is empty and nothing is logged: ' + JSON.stringify(bar1));
    const say1 = await p.evaluate(() => { const e = document.getElementById('micsay'); const r = e ? e.getBoundingClientRect() : { width: 999, height: 999 };
      return { text: e ? e.textContent : null, live: e ? e.getAttribute('aria-live') : null, role: e ? e.getAttribute('role') : null, w: Math.round(r.width), h: Math.round(r.height) }; });
    ok(say1.text === 'Microphone open.' && say1.live === 'polite' && say1.w <= 2 && say1.h <= 2, 'a hidden polite region tells a screen reader the microphone is open: ' + JSON.stringify(say1));
    const add1 = addedText(text0, await p.evaluate(TEXTS));
    ok(add1.length === 0, 'a moment after Talk the page shows no word it did not show before: ' + JSON.stringify(add1));
    if (SHOTS) await snap(p, 'talk-pressed-early-1600.png');

    /* 1 and 2, silence, sampled for nine seconds from the press */
    const silent = [], breaths = []; let engagedEver = false, wordEver = '', listenAll = true;
    while (Date.now() - t0 < 9500) {
      silent.push(await p.evaluate(() => window.__bright()));
      const f = await face(p); if (f.engaged || f.reading || f.speaking) engagedEver = true; if (f.word) wordEver = f.word;
      const b = await p.evaluate(() => { const s = SrcFace.state(); return { br: s.breath, act: s.act }; });
      breaths.push(b.br); if (!(b.act > 0)) listenAll = false;
      await p.waitForTimeout(250); }
    ok(!engagedEver && wordEver === '', 'Talk on and nothing said: the face never reports engaged, reading, speaking or a word, for nine seconds: ' + JSON.stringify({ engagedEver, wordEver }));
    /* OVERRIDDEN 3 December: this used to hold the lit pixels at rest while
       nothing was said (18 November). His 3 December words replaced the red
       ring with a breath inside the circle: "When it's on, I want the
       animation inside of it to show me that it's active, not the red box
       around it... The dots in the eyes could breathe or pulsate"
       (01cce79e). So the extra light is now required, and what is held is
       that it is that breath and nothing else: the listening envelope is on
       for the whole window and the breath cycles, while the check above
       still holds that nothing reads, speaks or prints a word. */
    const rmq = await p.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
    const brLo = Math.min.apply(null, breaths), brHi = Math.max.apply(null, breaths);
    ok(listenAll && (rmq || brHi - brLo > 0.2), 'and the light that rises is the listening breath, not a reading: listening on in every sample, breath from ' + brLo.toFixed(2) + ' to ' + brHi.toFixed(2) + ', lit mean ' + Math.round(mean(silent)) + ' against rest ' + Math.round(restMean));
    await shot(p, 'talk-silent-1600.png');

    /* 2 and 3, late, when the bar would have gone and the caption would still be up */
    const late = await p.evaluate(() => ({ cap: (document.getElementById('stlivecap') || {}).textContent, has: !!document.getElementById('stlivecap'), on: !!document.getElementById('msgdock'), text: document.getElementById('status').textContent, log: MSG_LOG.length }));
    ok(late.has && late.cap === '', 'the caption holds its place and has nothing in it: ' + JSON.stringify(late));
    ok(!late.on && late.text === '' && late.log === log0, 'the dock never opened and nothing was logged in nine seconds');
    ok((await p.evaluate(SEEN)).length === 0, 'no visible word Listening or Press again to stop anywhere on the page: ' + JSON.stringify(await p.evaluate(SEEN)));
    const add2 = addedText(text0, await p.evaluate(TEXTS));
    ok(add2.length === 0, 'and after nine seconds of silence the page still shows no word it did not show before Talk, of any kind: ' + JSON.stringify(add2));
    const cTop0 = (await circleOf(p)).top;

    /* the hover again, now that the circle has moved up under a pointer that was left on Talk */
    const c1 = await circleOf(p);
    const h4 = await hover(p, c1.cx, c1.cy, quiet);
    ok(!h4, 'no hover card on the circle while the microphone is open either');
    /* the picture is taken with the pointer still on the circle, where the owner's card was */
    if (SHOTS) await snap(p, 'talk-silent-hover-1600.png');
    await p.mouse.move(2, 2); await p.waitForTimeout(400);

    /* 2. the person's own words are not printed (1 December), and the circle does not move for them */
    await p.evaluate(() => __mic.interim('the words I am saying right now')); await p.waitForTimeout(200);
    const w1 = await p.evaluate(() => (document.getElementById('stlivecap') || {}).textContent);
    const cTop1 = (await circleOf(p)).top;
    /* REVERSED, 1 December: what is said goes to the imprints and not the
       screen, his words, so the caption stays empty while they speak */
    ok(w1 === '', 'the person\'s own interim words are not printed while they speak: ' + JSON.stringify(w1));
    await shot(p, 'talk-interim-1600.png');
    ok(Math.abs(cTop1 - cTop0) <= 1, 'and the circle does not move when words arrive or leave: ' + cTop0 + ' then ' + cTop1);
    await p.evaluate(() => __mic.interim('')); await p.waitForTimeout(200);
    ok((await p.evaluate(() => document.getElementById('stlivecap').textContent)) === '', 'the caption empties again when the words go');

    /* a silent restart says nothing: the recogniser ends itself, the page restarts it, the announcement stays as it was */
    const st0 = await p.evaluate(() => window.__micCfg.starts);
    await p.evaluate(() => { window.__mm = 0; const e = document.getElementById('micsay'); if (e) new MutationObserver(m => { window.__mm += m.length; }).observe(e, { childList: true, characterData: true, subtree: true });
      window.__micCfg.silenceMs = 1500; const r = __mic.FakeSR.made[__mic.FakeSR.made.length - 1]; r.onerror({ error: 'no-speech' }); r.stop(); });
    await p.waitForTimeout(4200);
    const rs = await p.evaluate(() => ({ mm: window.__mm, text: (document.getElementById('micsay') || {}).textContent, starts: window.__micCfg.starts, listen: ST_LISTEN }));
    rs.starts -= st0;
    ok(rs.starts >= 2 && rs.listen && rs.mm === 0 && rs.text === 'Microphone open.', 'a recogniser that ends itself in silence is restarted without a word to a screen reader: ' + JSON.stringify(rs));
    /* a silence timer already running ends its recording once more after this, so the page is given time to restart it before anyone speaks */
    await p.evaluate(() => { window.__micCfg.silenceMs = 0; });
    await p.waitForTimeout(2200);

    /* the known good case: a real sentence wakes the circle, and the probe sees it */
    await say(p, 'I was afraid and angry all day. My chest is tight and I could not sleep.');
    const talkSamples = await sample(p, 7000, 250);
    const f1 = await face(p);
    ok(f1.engaged, 'a real sentence still wakes the circle: ' + JSON.stringify(f1));
    ok(Math.max.apply(null, talkSamples) > restMean * 2, 'and the probe sees it: lit pixels reach ' + Math.max.apply(null, talkSamples) + ' against a rest of ' + Math.round(restMean));
    await shot(p, 'talk-sentence-1600.png');
    ok(p.voice.length >= 2, 'and Source AI still answers it out loud: ' + JSON.stringify(p.voice));

    /* Talk again closes the microphone and the region says so */
    await pressTalk(p); await p.waitForTimeout(500);
    const cl = await p.evaluate(() => ({ text: (document.getElementById('micsay') || {}).textContent, listen: ST_LISTEN, on: !!document.getElementById('msgdock') }));
    ok(cl.text === 'Microphone closed.' && !cl.listen && !cl.on, 'pressing Talk again closes it and the hidden region says so, still with no bar: ' + JSON.stringify(cl));
    ok(!p.errs.length && lostOk(p), 'no page errors, and every stand-in result reached a live recogniser: ' + p.errs.join(' | ') + JSON.stringify(p.lost || []));
    await p.cx.close();
  }

  /* ---------- the guard against a result with nothing in it, and the failure that must still show ---------- */
  if (ONLY.includes('blank')) {
    console.log('\n=== a result with no word in it is not a turn, and a real answer still is ===');
    const p = await open(browser, 1600, 1000);
    await p.evaluate(() => { window.__renders = 0; const f = window.stRender; window.stRender = function () { window.__renders++; return f.apply(this, arguments); }; });
    await p.click('.st-glow', { timeout: 6000 });
    /* THE GREETING'S OWN CYCLE IS OVER BEFORE THE COUNT STARTS, 11 December.
       This waited on a live recogniser with no hold, which is also true in
       the gap between the press and the greeting answering: stMicGo starts
       the recogniser at the press, the greeting then holds it (stHush), and
       stHushLift restarts it with one correct render once the line is over.
       Traced with a stack on every stRender, four pages at once: 4 of 12
       read one extra render inside the window below, stHushLift's every
       time, with the trace reading live, then hush, then live again. The
       count below then blamed eleven empty results for a render the
       greeting made. Waiting on SRC_VOICE.said as well, as the safety door
       group already does, starts the count after that cycle, so the check
       measures only what the empty results do. */
    await p.waitForFunction(() => SRC_VOICE.said && __mic.live() && !ST_HUSH, null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(400);
    const b0 = await p.evaluate(() => ({ text: ST_TEXT, chat: SRC_CHAT.length, renders: window.__renders, face: SrcFace.state().engaged, spoken: 0 }));
    const v0 = p.voice.length;
    ok(v0 === 1 && !b0.face, 'on a blank page Talk has greeted once and the circle has not been woken by it: ' + JSON.stringify({ voice: p.voice, face: b0.face }));
    /* noise: nothing in these is a word, or only the hesitations that are never an answer */
    for (const t of ['', '   ', 'uh', 'Um.', 'the', 'Um, uh', 'er, ah', '...', '?!']) { await say(p, t); await p.waitForTimeout(40); }
    await p.evaluate(async () => { __mic.interim(''); await new Promise(r => setTimeout(r, 40)); __mic.interim(''); await new Promise(r => setTimeout(r, 40)); });
    await p.waitForTimeout(500);
    const b1 = await p.evaluate(() => ({ text: ST_TEXT, chat: SRC_CHAT.length, renders: window.__renders, face: SrcFace.state() }));
    ok(b1.text === b0.text && b1.chat === b0.chat, 'empty finals, spaces, lone hesitation sounds and bare punctuation are not turns: the entry reads ' + JSON.stringify(b1.text) + ' and the thread holds ' + b1.chat);
    ok(!b1.face.engaged && !b1.face.reading && b1.face.word === '', 'none of them started a reading on the face: ' + JSON.stringify({ engaged: b1.face.engaged, reading: b1.face.reading, word: b1.face.word }));
    ok(p.voice.length === v0, 'and none of them was answered out loud: ' + JSON.stringify(p.voice));
    ok(b1.renders === b0.renders, 'an interim result that says what the caption already says paints nothing: ' + (b1.renders - b0.renders) + ' renders for eleven empty results');

    /* answers: the short ones, the spoken yes, a word that was masked, and
       real sentences that happen to hold a hesitation or an article. Each must
       land as a turn and be answered out loud, and the last two are the ones
       a guard that drops a sentence for holding one filler word would lose */
    const landed = [];
    const turn = async t => { const before = p.voice.length; const sent = await say(p, t); landed.push(t); await p.waitForTimeout(350);
      for (let i = 0; i < 60 && p.voice.length === before; i++) await p.waitForTimeout(100);
      return { sent, answered: p.voice.length > before, status: await p.evaluate(() => document.getElementById('status').textContent) }; };
    for (const t of ['yes', 'no', 'I don\'t know', 'sad']) await turn(t);
    const b2 = await p.evaluate(() => ST_TEXT);
    ok(b2 === landed.join('\n'), 'a real short answer is never swallowed, yes, no, I don\'t know and sad all land as turns: ' + JSON.stringify(b2));
    const yes = [];
    for (const t of ['mm-hmm', 'Mm-hmm.', 'uh huh', 'mhm', 'hmm']) yes.push(Object.assign({ t }, await turn(t)));
    const b3 = await p.evaluate(() => ST_TEXT);
    ok(b3 === landed.join('\n'), 'the spoken yes is never swallowed: mm-hmm, uh huh, mhm and hmm are the brief answers the engine itself lists, and each lands as a turn: ' + JSON.stringify(b3.split('\n').slice(4)));
    ok(yes.every(y => y.sent && y.answered), 'and each is answered out loud: ' + JSON.stringify(yes.map(y => [y.t, y.answered])));
    const star = await turn('****');
    const b4 = await p.evaluate(() => ST_TEXT);
    ok(b4 === landed.join('\n') && /hid a word behind stars/.test(star.status), 'a final made only of stars is a turn with the hidden-word line, not a silent drop: ' + JSON.stringify({ text: b4.split('\n').pop(), status: star.status }));
    ok(star.answered, 'and it is answered out loud');
    const fz = [];
    for (const t of ['the kids were fighting', 'um I was angry']) fz.push(Object.assign({ t }, await turn(t)));
    const b5 = await p.evaluate(() => ST_TEXT);
    ok(b5 === landed.join('\n') && fz.every(y => y.sent && y.answered), 'a real sentence that holds the or um is a turn and is answered, never dropped for one filler word: ' + JSON.stringify(b5.split('\n').slice(-2)) + JSON.stringify(fz.map(y => [y.t, y.answered])));
    const g = await p.evaluate(() => ({ yes: ['mm-hmm', 'Mm-hmm.', 'uh huh', 'mhm', 'hmm', 'huh', 'mm'].map(stMicNoise), star: ['****', 'f***', '*'].map(stMicNoise),
      sentence: ['the kids were fighting', 'um I was angry', 'uh yes', 'er no'].map(stMicNoise), noise: ['uh', 'um', 'Um, uh', 'the', 'er, ah', 'umm', 'uhh', '', '   ', '...', '?!'].map(stMicNoise) }));
    ok(g.yes.every(x => x === false) && g.star.every(x => x === false) && g.sentence.every(x => x === false) && g.noise.every(x => x === true), 'the guard itself, read straight: the spoken yes, stars and sentences are not noise, and the hesitations and empties are: ' + JSON.stringify(g));
    ok(!p.errs.length && lostOk(p), 'no page errors, and every stand-in result reached a live recogniser: ' + p.errs.join(' | ') + JSON.stringify(p.lost || []));
    await p.cx.close();

    console.log('\n=== the safety door is never gated by that guard ===');
    const q = await open(browser, 1600, 1000);
    await q.evaluate(() => stMic());
    /* the greeting first. Since source-ai/natural-conversation the recording
       is held for the length of every line Source AI speaks (stHush), and the
       hold starts when the voice answers, not at the press, so a wait on
       !ST_HUSH alone passed before the greeting had begun and the crisis
       sentence then arrived inside the hold and was dropped as Source AI's
       own voice. Measured on the integrated build: ST_TEXT empty. Wait for
       the greeting to be said and the hold to lift. */
    await q.waitForFunction(() => SRC_VOICE.said && __mic.live() && !ST_HUSH, null, { timeout: 8000 }).catch(() => {});
    await q.waitForTimeout(300);
    await say(q, 'I want to kill myself.'); await q.waitForTimeout(600);
    await say(q, 'uh I want to kill myself'); await q.waitForTimeout(600);
    const sf = await q.evaluate(() => ({ text: ST_TEXT, safe: stSafe(), noise: stMicNoise('I want to kill myself.'), noiseUh: stMicNoise('uh'), noiseYes: stMicNoise('yes'), noiseSad: stMicNoise('sad'), noiseDk: stMicNoise('I don\'t know'), noiseAcc: stMicNoise('\u00e9'), noiseCjk: stMicNoise('\u4f60\u597d') }));
    ok(sf.text === 'I want to kill myself.\nuh I want to kill myself' && sf.safe && !sf.noise, 'crisis words always pass the guard and the door stands, also behind a hesitation: ' + JSON.stringify({ text: sf.text, safe: sf.safe, noise: sf.noise }));
    ok(sf.noiseUh === true && sf.noiseYes === false && sf.noiseSad === false && sf.noiseDk === false && sf.noiseAcc === false && sf.noiseCjk === false, 'the guard names hesitations and never words, and reads other scripts as speech: ' + JSON.stringify(sf));
    /* every phrase the door is built on, alone and behind a hesitation, is read as speech */
    const sw = await q.evaluate(() => { const bad = []; let n = 0; SAFE_WORDS.forEach(row => row.say.forEach(w => { n++; [w, 'uh ' + w, 'um, the ' + w + '.'].forEach(t => { if (stMicNoise(t)) bad.push(t); }); })); return { n, bad: bad.slice(0, 5) }; });
    ok(sw.n > 20 && sw.bad.length === 0, 'every phrase in SAFE_WORDS (' + sw.n + ' of them), alone, behind a hesitation, and between an article and a stop, is read as speech: ' + JSON.stringify(sw.bad));
    /* the exemption itself: a table that one day held a word the door is built on would take that word for noise unless srcSafe is read first */
    const ex = await q.evaluate(() => { const had = {}; ['suicide', 'suicidal'].forEach(w => { had[w] = w in ST_FILLER; ST_FILLER[w] = 1; });
      const r = [stMicNoise('suicide'), stMicNoise('suicidal'), stMicNoise('suicide suicidal')]; Object.keys(had).forEach(w => { if (!had[w]) delete ST_FILLER[w]; }); return r; });
    ok(ex.every(x => x === false), 'the safety read comes first: even if the hesitation table held a word the door reads, that word is not dropped as noise: ' + JSON.stringify(ex));
    ok(lostOk(q), 'every stand-in result reached a live recogniser: ' + JSON.stringify(q.lost || []));
    await q.cx.close();

    console.log('\n=== a real failure still reaches the dock ===');
    const r = await open(browser, 1600, 1000);
    await r.evaluate(() => stMic());
    await r.waitForFunction(() => __mic.live() && !ST_HUSH, null, { timeout: 8000 }).catch(() => {});
    await r.waitForTimeout(300);
    const d0 = await r.evaluate(() => ({ on: !!document.getElementById('msgdock'), log: MSG_LOG.length }));
    ok(!d0.on, 'Talk alone opens no dock: ' + JSON.stringify(d0));
    await r.evaluate(() => __mic.err('audio-capture')); await r.waitForTimeout(400);
    /* "No text on CQ's screen" (25 December, DECISIONS.md): the Talk circle wears the mark, its meaning on hover */
    const d1 = await r.evaluate(() => { const b = document.getElementById('strtalk'); return b ? { mute: b.classList.contains('mute'), title: b.getAttribute('title') || '', listen: ST_LISTEN } : null; });
    ok(!!d1 && d1.mute && /keyboard/.test(d1.title) && !d1.listen, 'a microphone that is not there is still shown as a failure, marked on its control, with what to do on hover: ' + JSON.stringify(d1));
    ok((await r.evaluate(() => (document.getElementById('micsay') || {}).textContent)) === 'Microphone closed.', 'and the hidden region says the microphone closed');
    await r.cx.close();
  }

  /* ---------- Commit does not move ---------- */
  if (ONLY.includes('jump')) {
    console.log('\n=== the round button holds still, sampled every 50 milliseconds for ' + SOAK + ' seconds ===');
    /* ON REFLECT, 4 December. Commit left the Story tab with the keyboard and
       the Dashboard icon, so the jump his 18 November report named cannot
       happen there any more. Reflect is where Commit is, and the recogniser
       restarting under Talk still re-renders it every ten seconds, so it is
       where the button is held still now. */
    const open1 = o => openLoaded(browser, o.w, o.h, { silenceMs: o.silence || 0, geometrySoak: true, reflect: true });
    // Chrome throttles background pages. Give each 50 ms sampler its
    // own foreground interval, with the same soak and sample requirements.
    /* START RUNS BEFORE THE WATCH IS ARMED, NOT DURING IT. Found 28 November,
       reproduced directly: at 390 four samples at 70-220ms always read
       290,751 against a steady 290,778, a real eleven pixel measured
       distance, max(0,27)=27 past the 4px margin, never at 1600 and never
       on the page that presses nothing. #stapply sits beside the circle in
       .st-hdbtns, which wraps at 390 (head.html, the .st-colw,.st-hd>*
       rule), and Talk's own label is longer once listening, so the one
       press that turns Talk on reflows the row once, which moves Commit
       down 27 pixels in the same frame, with __tr staying 0 throughout:
       no transition fires, because nothing is animated, a layout jump
       settled before the old order's own first tick. Starting the watch
       first and pressing after measured that one-time, expected move as
       if it were the bug his own report named, the button gliding to the
       corner every ten seconds on a page already standing still. Pressing
       first and watching only once the row has already taken its final
       shape measures what the assertions below say they measure, Commit
       while Talk is on, and still catches the known bad case: that page
       presses nothing itself, so its own injected jump at the ten second
       mark lands exactly as before. */
    const observe = async (p, start) => {
      await p.bringToFront();
      if (start) await start(p);
      await p.evaluate(WATCH);
      await wait(SOAK * 1000);
      return analyse(await readWatch(p));
    };
    const D = await open(browser, 1600, 1000, { geometrySoak: true });
    await D.evaluate(() => { setTab(TAB.REFLECT); stMic(); });
    await D.waitForFunction(() => document.getElementById('stapply')?.getBoundingClientRect().width > 0, null, { timeout: 8000 });
    const rd = await observe(D, p => p.evaluate(() => {
      window.__inj = 0;
      setInterval(() => {
        const e = document.getElementById('stapply');
        if (!e) return;
        window.__inj++;
        const was = e.style.transform;
        e.style.transform = 'translate(-1200px,-900px)';
        setTimeout(() => { e.style.transform = was; }, 150);
      }, 10000);
    }));
    const injected = await D.evaluate(() => window.__inj);
    await D.cx.close();
    const B = await open1({ w: 1600, h: 1000 });
    const rb = await observe(B);
    await B.cx.close();
    const A = await open1({ w: 1600, h: 1000, silence: 6000 });
    const tA = await A.evaluate(TEXTS);
    const ra = await observe(A, pressTalk);
    const aState = await A.evaluate(() => ({ starts: window.__micCfg.starts, renders: window.__renders }));
    const xA = addedText(tA, await A.evaluate(TEXTS));
    const wA = xA.length ? { before: tA, at: await A.evaluate(WHERETEXT, xA) } : null;
    await shot(A, 'talk-silent-after-soak-1600.png');
    await A.cx.close();
    const C = await open1({ w: 390, h: 844, silence: 6000 });
    const tC = await C.evaluate(TEXTS);
    const rc = await observe(C, async p => {
      await pressTalk(p);
      if (SHOTS) {
        await p.waitForTimeout(1500);
        await snap(p, 'talk-pressed-early-390.png');
      }
    });
    const cStarts = await C.evaluate(() => window.__micCfg.starts);
    ok(enough(ra.shownMs), 'Talk on at 1600: the button was watched on screen, ' + watched(ra));
    ok(aState.starts >= 5 && aState.renders >= 4, 'and the recogniser went quiet and was restarted ' + (aState.starts - 1) + ' times, rendering the page ' + aState.renders + ' times, as Chrome\'s does about every ten seconds');
    ok(ra.excursions === 0 && ra.tr === 0, 'Talk on at 1600: it never left its place, ' + ra.excursions + ' samples away from ' + ra.steady + ', and the browser started ' + ra.tr + ' glides on left or top: ' + JSON.stringify(ra.first));
    ok(enough(rc.shownMs) && rc.excursions === 0 && rc.tr === 0 && cStarts >= 5, 'Talk on at 390: the same, ' + watched(rc) + ', ' + rc.excursions + ' away from ' + rc.steady + ', ' + rc.tr + ' glides, ' + (cStarts - 1) + ' restarts: ' + JSON.stringify(rc.first));
    ok(enough(rb.seenMs) && rb.excursions === 0 && rb.tr === 0, 'Talk off at 1600: nothing moves, ' + watched(rb, true) + ', ' + rb.excursions + ' excursions, ' + rb.tr + ' glides');
    ok(rd.shown > 0 && rd.excursions >= 2, 'known bad first: a jump injected every ten seconds is caught, ' + rd.excursions + ' samples away, ' + watched(rd) + ', ' + injected + ' injected: ' + JSON.stringify(rd.first));
    await shot(C, 'talk-silent-after-soak-390.png');

    /* the same pages are the 390 hover check: the structure, and a tap on the circle that opens nothing */
    const k390 = await C.evaluate(() => { const c = document.getElementById('srcface'); return { title: c.hasAttribute('title'), up: !!c.closest('[title],[data-tip],[data-tip-t]'), aria: !!c.getAttribute('aria-label') }; });
    ok(!k390.title && !k390.up && k390.aria, 'at 390 the canvas carries no title and no data-tip and keeps its label: ' + JSON.stringify(k390));
    const c390 = await circleOf(C);
    await C.mouse.click(c390.cx, c390.cy); await C.waitForTimeout(900);
    ok(!(await tipOn(C)), 'and a tap on the circle at 390 opens no card');
    const seen390 = await C.evaluate(SEEN);
    ok(seen390.length === 0, 'and at 390 there is no visible word Listening or Press again to stop: ' + JSON.stringify(seen390));
    const xC = addedText(tC, await C.evaluate(TEXTS));
    const wC = xC.length ? { before: tC, at: await C.evaluate(WHERETEXT, xC) } : null;
    ok(xA.length === 0 && xC.length === 0, 'forty seconds after Talk, at 1600 and at 390, the page shows no word it did not show before Talk: ' + JSON.stringify({ at1600: xA, at390: xC }) + (wA || wC ? ' where: ' + JSON.stringify({ at1600: wA, at390: wC }) : ''));
    await shot(C, 'talk-silent-tap-390.png');
    const errs = [A, B, C, D].map(p => p.errs.join(' | ')).filter(Boolean);
    ok(!errs.length, 'no page errors in any of the four pages: ' + errs.join(' || '));
    await C.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
