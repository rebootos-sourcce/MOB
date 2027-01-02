#!/usr/bin/env node
/* ============================================================
   THE STORY PAGE IN ONE COLOR (ui/storycolor.js). Owner, 2 January 2027:
   "That looks better. Let's run with it."

        NODE_PATH=/opt/node-tools/node_modules node tests/storycolor.js
        ATUNED_FILE=/path/to/build.html   the build under test (red on the one before)
        ATUNED_BASE=/path/to/old.html     also hold the never-asked page to that build, pixel for pixel

   Held: white until asked and that white page unchanged; seven colors by word
   (typed and spoken doors) and by the dot; a story sentence changes nothing;
   shades and their ends; their own heaviest seat or nothing; Story only, dark
   mode wins, the safety door wins, remembered; 4.5 to 1 at every shade; the
   edge draws nothing inside the disc and the disc's own pixels do not move;
   listening, press, reduced motion and the kept signals.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const url = f => 'file://' + path.resolve(f) + '?dev=1';
const FILE = url(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html'));
const BASE = process.env.ATUNED_BASE ? url(process.env.ATUNED_BASE) : null;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else fail++; console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const WANT = { red: '#B8514E', orange: '#D88443', yellow: '#E4B756', green: '#30805C', blue: '#37799B', indigo: '#5E69A8', violet: '#7F5D9E' };
const rgb = h => 'rgb(' + [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(', ') + ')';

async function open(browser, o) {
  o = o || {};
  const cx = await browser.newContext({ viewport: { width: o.w || 1920, height: o.h || 1080 }, deviceScaleFactor: o.dpr || 1, reducedMotion: o.motion ? 'no-preference' : 'reduce' });
  const p = await cx.newPage(); p.errs = [];
  p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  await p.goto(o.file || FILE, { timeout: 120000 });
  await enter(p);
  return p;
}
async function enter(p) {
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 });
  /* no line is played: this gate reads what is said, and the headless browser's audio fails under a run of them */
  await p.evaluate(() => { window.SRC_VOICE_STANDIN = false; try { loginClose(); } catch (e) {} try { loginEnter(); } catch (e) {} if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); });
  await p.waitForTimeout(1500);
}
const bg = p => p.evaluate(() => getComputedStyle(document.body).backgroundColor);
const on = p => p.evaluate(() => document.body.classList.contains('sc-on'));
/* said to SeaQ: the spoken door is srcMicDoor, which the recogniser's result handler calls */
const say = async (p, text, how) => {
  const r = await p.evaluate(({ text, how }) => { HUB.log = [];
    const took = how === 'voice' ? !srcMicDoor(text) : hubTry(text);
    return { took, line: HUB.log.length ? HUB.log[HUB.log.length - 1].line : '' }; }, { text, how: how || 'typed' });
  await p.waitForTimeout(120);
  return r;
};
/* how many pixels of two screenshots differ, inside a circle or over the whole picture less a box */
const differ = (p, a, b, o) => p.evaluate(async ({ a, b, o }) => {
  const load = s => new Promise(z => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); z(g.getImageData(0, 0, i.width, i.height)); }; i.src = 'data:image/png;base64,' + s; });
  const A = await load(a), B = await load(b); let n = 0;
  for (let y = 0; y < A.height; y++) for (let x = 0; x < A.width; x++) {
    if (o.circle && Math.hypot(x + .5 - o.circle[0], y + .5 - o.circle[1]) > o.circle[2]) continue;
    const k = (y * A.width + x) * 4;
    if (Math.max(Math.abs(A.data[k] - B.data[k]), Math.abs(A.data[k + 1] - B.data[k + 1]), Math.abs(A.data[k + 2] - B.data[k + 2])) > (o.soft || 0)) n++;
  }
  return n;
}, { a: a.toString('base64'), b: b.toString('base64'), o: o || {} });
/* every word and every icon on the top bar and the Story, against the ground it stands on */
/* SeaQ's ring (ui/seaqring.js): what it holds, and the white pixels in the band it paints, glint to last diamond */
const ringState = p => p.evaluate(() => { const c = document.querySelector('.sq-ring'); return c && { shown: getComputedStyle(c).display !== 'none' && c.getClientRects().length > 0, data: c.toDataURL(), at: c.style.cssText, bakes: SEAQ_RING_S.bakes }; });
const whites = (p, png, g) => p.evaluate(async ({ a, g }) => {
  const im = new Image(); im.src = 'data:image/png;base64,' + a; await im.decode();
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  const D = x.getImageData(0, 0, c.width, c.height).data, d = im.width / innerWidth; let n = 0;
  for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) { const q = Math.hypot((i + .5) / d - g[0], (y + .5) / d - g[1]); if (q < g[2] - 9 || q > g[2] + 60) continue;
    const k = (y * c.width + i) * 4; if (D[k] >= 250 && D[k + 1] >= 250 && D[k + 2] >= 250) n++; }
  return n;
}, { a: png.toString('base64'), g });
const contrast = p => p.evaluate(() => {
  const num = s => (s.match(/[\d.]+/g) || []).map(Number);
  const hex = c => '#' + c.slice(0, 3).map(v => ('0' + Math.round(v).toString(16)).slice(-2)).join('');
  const ground = e => { for (let q = e; q; q = q.parentElement) { const c = num(getComputedStyle(q).backgroundColor); if (c.length === 3 || c[3] > .5) return hex(c); } return hex(num(getComputedStyle(document.body).backgroundColor)); };
  const bad = []; let seen = 0;
  document.querySelectorAll('.app>.top *, #stage *').forEach(e => {
    const r = e.getBoundingClientRect(), k = getComputedStyle(e);
    if (!r.width || !r.height || r.right <= 0 || r.bottom <= 0 || r.left >= innerWidth || r.top >= innerHeight || k.visibility === 'hidden') return;
    for (let q = e; q; q = q.parentElement) if (+getComputedStyle(q).opacity < .05) return;
    const text = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) || /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName);
    const icon = e.tagName.toLowerCase() === 'svg' && !e.classList.contains('fb-ring') && !e.classList.contains('navgoo-svg') && r.width < 60;
    if (!text && !icon) return;
    let ink = hex(num(k.color));
    if (icon && k.filter !== 'none') ink = /invert/.test(k.filter) ? '#ffffff' : '#000000';
    seen++;
    const c = scContrast(ink.toUpperCase(), ground(e).toUpperCase()), need = icon ? 3 : 4.5;
    if (c < need) bad.push((e.id || e.className.baseVal || e.className || e.tagName) + ' ' + ink + ' on ' + ground(e) + ' ' + c.toFixed(2));
  });
  return { seen, bad: bad.slice(0, 6) };
});

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  if (guardBrowser) guardBrowser(browser);
  try {
    console.log('\n=== white until asked ===');
    const p = await open(browser);
    ok(await p.evaluate(() => typeof scSay === 'function' && typeof SC_TABLE === 'object'), 'the color module is in the build');
    ok(!(await on(p)) && (await bg(p)) === 'rgb(255, 255, 255)' && !(await p.$('#sc-lip')), 'never asked: white, no edge');
    /* the face's clock is stopped for every picture that is compared */
    const still = async q => { await q.evaluate(() => { SrcFace.rest(true); }); await q.waitForTimeout(500); return q.screenshot({ style: '.fb-ring{visibility:hidden}' }); };  /* the five buttons' dashed rings are drawn a hair differently run to run */
    const never = await still(p);
    if (BASE) {
      const q = await open(browser, { file: BASE });
      const was = await still(q), d = await differ(p, was, never);
      if (d) require('fs').writeFileSync(path.join(require('os').tmpdir(), 'storycolor_was.png'), was), require('fs').writeFileSync(path.join(require('os').tmpdir(), 'storycolor_now.png'), never);
      ok(d === 0, 'never asked, the page is the old build\'s pixel for pixel (' + d + ' differ)');
      await q.context().close();
    }
    const geo = await p.evaluate(() => { const r = document.getElementById('srcface').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, SrcFace.rim().rf - .9]; });

    console.log('\n=== said to SeaQ ===');
    for (const [nm, hx] of Object.entries(WANT)) {
      const how = nm.length % 2 ? 'voice' : 'typed';
      const r = await say(p, nm === 'red' ? 'Make the screen red.' : 'make the screen ' + nm, how);
      ok(r.took && r.line === nm[0].toUpperCase() + nm.slice(1) + '.' && (await bg(p)) === rgb(hx), nm + ', ' + how + ': "' + r.line + '" and the page is ' + (await bg(p)));
    }
    await p.reload(); await enter(p);
    await p.evaluate(() => { scKeep({ c: 0, l: 0, w: 0, on: false }); }); await p.waitForTimeout(300);
    const plain = await still(p);
    await p.evaluate(() => scKeep({ c: 0, l: 0, w: 0, on: true })); await p.waitForTimeout(600);
    const red = await p.screenshot();
    const disc = await differ(p, plain, red, { circle: [geo[0], geo[1], geo[2] - 12] });
    ok(disc === 0 && (await on(p)), 'color on or off, the galaxy is the same pixel for pixel inside SeaQ\'s ring (' + disc + ' differ)');
    await p.evaluate(() => scKeep({ c: 0, l: 0, w: 0, on: false })); await p.reload(); await enter(p);
    const white = await still(p);
    /* the buttons' own glyphs are smoothed up to 5 levels differently load to load; the never asked check above is exact */
    const dw = await differ(p, plain, white, { soft: 6 });
    ok(!(await on(p)) && dw === 0, 'white again, and the page is as it was (' + dw + ' differ)');

    console.log('\n=== SeaQ\'s ring: white and dark keep it, a color takes it off ===');
    const r0 = await ringState(p), n0 = await whites(p, white, geo);
    ok(!!r0 && r0.shown && n0 > 1000, 'on white their ring is drawn (' + n0 + ' white pixels in its band)');
    const shown = [];
    for (let c = 0; c < 7; c++) {
      await p.evaluate(c => scKeep({ c, l: 0, w: 0, on: true }), c); await p.waitForTimeout(500);
      const k = await ringState(p), n = await whites(p, await p.screenshot(), geo);
      if (k.shown || n) shown.push(c + ': ' + (k.shown ? 'ring shown, ' : '') + n + ' white');
    }
    ok(!shown.length, 'on none of the seven is the ring shown or a white pixel round the circle' + (shown.length ? ': ' + shown.join(' | ') : ''));
    await p.evaluate(() => scKeep({ c: 0, l: 0, w: 0, on: false })); await p.waitForTimeout(900);
    const r1 = await ringState(p), back = await still(p), db = await differ(p, white, back, { circle: [geo[0], geo[1], geo[2] + 60] });
    ok(r1.shown && r1.data === r0.data && r1.at === r0.at && r1.bakes === r0.bakes && db === 0, 'back to white the ring is back unchanged, not drawn again (' + db + ' differ)');
    await p.evaluate(() => { SrcFace.rest(false); });
    await say(p, 'make the screen red');
    const w = await say(p, 'make the screen white');
    ok(w.line === 'White.' && !(await on(p)), 'asked for white: "' + w.line + '"');

    /* 2 January, seen on the live page: with her voice off an orange ring ran round the whole sound button, and the Profile menu had lost its arrow */
    const tr = await p.evaluate(async () => { hubTry('make the screen blue'); await new Promise(r => setTimeout(r, 700)); const b = document.querySelector('#stage .st-rtalk'), had = b.classList.contains('mute'); b.classList.add('mute');
      const a = getComputedStyle(b, '::after'), m = getComputedStyle(b, '::before'), s = document.querySelector('.app>.top select'), o = { edge: a.borderTopWidth, w: m.width, col: m.borderTopColor, ink: getComputedStyle(b).color, arrow: !s || /svg/.test(getComputedStyle(s).backgroundImage) };
      if (!had) b.classList.remove('mute'); hubTry('make the screen white'); await new Promise(r => setTimeout(r, 300)); return o; });
    ok(tr.edge === '0px' && tr.w === '7px' && tr.col === tr.ink && tr.arrow, 'voice off on a color page: one small mark in the page\'s ink, no ring round the button, and the menu keeps its arrow ' + JSON.stringify(tr));
    console.log('\n=== other ways of asking ===');
    const ASK = [['make my story blue', 'blue'], ['Change the story cover to violet.', 'violet'], ['turn it green', 'green'], ['can you make the story cover red please', 'red'], ['change the story cover to orange', 'orange'],
      ['turn my story indigo', 'indigo'], ['color my story yellow', 'yellow'], ['make it purple', 'violet']];
    let missed = [];
    for (let i = 0; i < ASK.length; i++) for (const how of ['voice', 'typed']) {
      await p.evaluate(() => scKeep({ c: 0, l: 0, w: 0, on: false }));
      const r = await say(p, ASK[i][0], how);
      if (!r.took || (await bg(p)) !== rgb(WANT[ASK[i][1]])) missed.push(how + ' "' + ASK[i][0] + '"');
    }
    ok(!missed.length, ASK.length + ' ways of asking, each typed and spoken' + (missed.length ? ', missed: ' + missed.slice(0, 4).join(' | ') : ''));
    missed = [];
    for (const s of ['white', 'White.', 'back to normal', 'go back to normal', 'change it back to white', 'make my story normal again']) for (const how of ['voice', 'typed']) {
      await say(p, 'turn it green');
      const r = await say(p, s, how);
      if (!r.took || r.line !== 'White.' || (await on(p))) missed.push(how + ' "' + s + '"');
    }
    ok(!missed.length, '"white" and "back to normal" return it' + (missed.length ? ', missed: ' + missed.slice(0, 4).join(' | ') : ''));
    ok(await p.evaluate(() => !scSay('white') && !scSay('back to normal') && !scSay('lighter') && !scSay('I just want to get back to normal')), 'on a white page those words belong to the story');

    console.log('\n=== a story changes nothing ===');
    await say(p, 'make the screen blue');
    for (const s of ['I saw red', 'I saw red.', 'He told me to make the screen red and I cried', 'Make it green with envy is how I felt', 'My hands went cooler when she left', 'Red', 'I was feeling a bit warmer after']) {
      const r = await say(p, s, 'voice');
      const took = await p.evaluate(s => scSay(s), s);
      ok(!took && (await bg(p)) === rgb(WANT.blue), '"' + s + '" is left to the story');
    }

    console.log('\n=== shades ===');
    await say(p, 'make the screen red');
    const b = [await bg(p)];
    for (let i = 0; i < 2; i++) { await say(p, i ? 'lighter' : 'make it lighter'); b.push(await bg(p)); }
    let r = await say(p, 'a little lighter');
    ok(new Set(b).size === 3 && r.line === 'That\'s as far as red goes.' && (await bg(p)) === b[2], 'two steps lighter, then "' + r.line + '"');
    r = await say(p, 'undo');
    ok((await bg(p)) === b[1], 'undo goes back one');
    for (const [word, n] of [['deeper', 3], ['warmer', 2], ['cooler', 4]]) {
      const got = [await bg(p)];
      for (let i = 0; i < n; i++) { await say(p, 'make it ' + word); got.push(await bg(p)); }
      r = await say(p, word);
      ok(new Set(got).size === n + 1 && r.line === 'That\'s as far as red goes.', word + ': ' + n + ' steps, then it stops');
    }

    console.log('\n=== their own reading, or nothing ===');
    await say(p, 'make the screen blue');
    r = await say(p, 'Show me where I\'m carrying the most.', 'voice');
    ok(r.line === 'Nothing to show yet.' && (await bg(p)) === rgb(WANT.blue), 'on an example or an empty record: "' + r.line + '", the color stays');
    const own = await p.evaluate(() => { window.__so = showOnly; let got = null;
      for (let i = 0; i < PEOPLE.length && !got; i++) { loadP(i); const c = computeSeen(); if (!c.unread && c.darkV > 0) got = { i, at: BANDS.indexOf(c.darkB) }; }
      window.showOnly = () => false; setTab(TAB.STORY); render(); return got; });
    await p.waitForTimeout(500);
    r = await say(p, 'show me where I am carrying the most');
    const names = Object.keys(WANT);
    ok(!!own && r.line === 'Here. ' + names[own.at][0].toUpperCase() + names[own.at].slice(1) + ' is heaviest in what you\'ve told me.' && (await bg(p)) === rgb(WANT[names[own.at]]), 'with a reading: "' + r.line + '"');
    await p.evaluate(() => { window.showOnly = window.__so; });

    console.log('\n=== 4.5 to 1 ===');
    const math = await p.evaluate(() => { let low = 99, n = 0; for (let c = 0; c < 7; c++) for (let l = -2; l <= 2; l++) for (let w = -2; w <= 2; w++) { const t = scTones({ c, l, w }); n++;
      for (const g of [t.bg, t.btn, t.on]) low = Math.min(low, scContrast(t.ink, g)); } return { low, n }; });
    ok(math.n === 175 && math.low >= 4.5, 'all ' + math.n + ' shades: lowest ink ratio ' + math.low.toFixed(2));
    await p.click('#stkey'); await p.waitForTimeout(500);
    await p.fill('#hubline', 'make the screen green'); await p.press('#hubline', 'Enter'); await p.waitForTimeout(700);
    ok((await bg(p)) === rgb(WANT.green), 'typed into the typing box on the page');
    const box = await p.evaluate(() => { const i = document.getElementById('hubline'); return i ? [getComputedStyle(i).backgroundColor, getComputedStyle(document.body).getPropertyValue('--sc-deep'), getComputedStyle(document.body).getPropertyValue('--sc-bg')] : null; });
    ok(!!box && box[0] === rgb(box[1].trim()) && box[1] !== box[2], 'the typing box takes the deeper shade');
    const lows = [];
    let seen = 0;
    for (let c = 0; c < 7; c++) for (const [l, wm] of [[0, 0], [2, 2], [-2, -2]]) {
      await p.evaluate(s => scKeep(s), { c, l, w: wm, on: true }); await p.waitForTimeout(150);
      const k = await contrast(p); seen += k.seen; if (k.bad.length) lows.push(c + '/' + l + ' ' + k.bad[0]);
    }
    ok(seen > 200 && !lows.length, 'on the page, seven colors at three shades with the typing box open: ' + seen + ' words and icons' + (lows.length ? ', low: ' + lows.slice(0, 3).join(' | ') : ''));

    console.log('\n=== the edge ===');
    await p.evaluate(() => scKeep({ c: 0, l: 0, w: 0, on: true })); await p.waitForTimeout(500);
    const lip = await p.evaluate(() => { const l = document.getElementById('sc-lip'), f = document.getElementById('srcface'), R = SrcFace.rim().rf - .9;
      const lr = l.getBoundingClientRect(), fr = f.getBoundingClientRect(), d = l.getContext('2d').getImageData(0, 0, l.width, l.height).data;
      const cx = fr.left + fr.width / 2 - lr.left, cy = fr.top + fr.height / 2 - lr.top; let inside = 0, outside = 0, hi = 0, lo = 999;
      for (let y = 0; y < l.height; y++) for (let x = 0; x < l.width; x++) { const a = d[(y * l.width + x) * 4 + 3]; if (!a) continue; const q = Math.hypot(x + .5 - cx, y + .5 - cy), g = d[(y * l.width + x) * 4 + 1];
        if (q < R - 2) inside++; if (q > R + 5.5) outside++;
        if (q > R + .6 && q < R + 3.5) { const an = Math.atan2(y - cy, x - cx); if (Math.abs(an - .8) < .3) hi = Math.max(hi, g); if (Math.abs(an + 2.34) < .3) lo = Math.min(lo, g); } }
      return { inside, outside, hi, lo, whole: Number.isInteger(lr.width) && l.width === Math.round(lr.width * devicePixelRatio), clip: f.style.clipPath}; });
    ok(!lip.inside && !lip.outside, 'nothing painted inside the disc or past the round');
    ok(lip.hi > 100 && lip.lo < 70, 'a highlight lower right (' + lip.hi + ') and shade upper left (' + lip.lo + ') against a page of 81');
    ok(lip.whole && !lip.clip, 'drawn at device pixels, the face itself untouched');
    const btn = await p.evaluate(() => [...document.querySelectorAll('#stage .st-qrl-btn, #stage .st-rtalk, #stage .st-rkey')].filter(e => e.offsetWidth).map(e => /data:image\/png/.test(getComputedStyle(e, '::after').backgroundImage)));
    ok(btn.length >= 6 && btn.every(Boolean), 'the ' + btn.length + ' round buttons sit in the same edge');
    const ring = await p.evaluate(() => { const b = document.querySelector('.st-qrl-btn[data-set]'), r = b.querySelector('.fb-ring'), w = b.getAttribute('data-set');
      b.setAttribute('data-set', '0'); const a = getComputedStyle(r).display; b.setAttribute('data-set', '1'); const c = getComputedStyle(r); const o = [a, c.display, c.strokeDasharray]; b.setAttribute('data-set', w); return o; });
    ok(ring[0] === 'none' && ring[1] !== 'none' && ring[2] === 'none', 'the dashed ring is off, a set up button keeps its solid ring');

    console.log('\n=== the signals ===');
    const lis = await p.evaluate(async () => { const t = document.getElementById('strtalk'); t.setAttribute('aria-pressed', 'true'); await new Promise(z => setTimeout(z, 500));
      const o = { bg: getComputedStyle(t).backgroundColor, ink: getComputedStyle(t).color, down: getComputedStyle(document.getElementById('srcface')).transform, anim: getComputedStyle(document.getElementById('sc-lip')).animationName };
      t.setAttribute('aria-pressed', 'false'); await new Promise(z => setTimeout(z, 300)); o.up = getComputedStyle(document.getElementById('srcface')).transform; return o; });
    ok(lis.bg === 'rgb(0, 0, 0)' && lis.ink !== 'rgb(255, 245, 238)', 'listening keeps the black button and its red mark (' + lis.ink + ')');
    ok(/, 3\)$/.test(lis.down) && lis.up === 'none' && lis.anim === 'none', 'listening holds the circle down 3px, steady under reduced motion');

    console.log('\n=== where it shows ===');
    await p.evaluate(() => { setTab(TAB.FIELD); render(); }); await p.waitForTimeout(600);
    ok(!(await on(p)) && (await bg(p)) !== rgb(WANT.red), 'another page: no color');
    await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(900);
    ok((await on(p)) && (await bg(p)) === rgb(WANT.red), 'back on Story: red again');
    await p.click('#moonbtn'); await p.waitForTimeout(700);
    ok(!(await on(p)) && (await bg(p)) !== rgb(WANT.red), 'dark mode wins');
    ok((await ringState(p)).shown, 'and in dark mode their ring is there');
    await p.click('#moonbtn'); await p.waitForTimeout(700);
    if (await p.evaluate(() => S.theme !== 'snow')) { await p.click('#moonbtn'); await p.waitForTimeout(700); }
    ok(await on(p), 'light again: red again');
    const safe = await p.evaluate(async () => { const was = stSafe; window.stSafe = () => true; scSync(); await new Promise(z => setTimeout(z, 200)); const a = document.body.classList.contains('sc-on'); window.stSafe = was; scSync(); await new Promise(z => setTimeout(z, 200)); return a; });
    ok(!safe, 'never over the safety door');
    await p.reload(); await enter(p);
    ok((await on(p)) && (await bg(p)) === rgb(WANT.red), 'remembered on the device');

    ok(!p.errs.length, 'no page errors' + (p.errs.length ? ': ' + p.errs[0] : ''));
    await p.context().close();

    console.log('\n=== it is a secret ===');
    /* every word a person can see or have read to them, on every tab, white and colored */
    const sp = await open(browser);
    const tells = () => sp.evaluate(async () => { const out = [], re = /screen colou?r|story cover|colou?r (of|for) (the|your|this) (screen|page|story)|(make|turn|change|paint) (the |your |my )?(screen|page|story|it) (to )?(red|orange|yellow|green|blue|indigo|violet|purple|white)\b/i;
      const read = tab => { const t = document.body.innerText + ' ' + [...document.querySelectorAll('[aria-label],[title],[placeholder],[alt],[data-tip]')].map(e => ['aria-label', 'title', 'placeholder', 'alt', 'data-tip'].map(a => e.getAttribute(a) || '').join(' ')).join(' '); const m = re.exec(t); if (m) out.push(tab + ': ' + m[0]); };
      for (const k of Object.keys(TAB)) { try { setTab(TAB[k]); render(); } catch (e) {} await new Promise(z => setTimeout(z, 150)); read(k); }
      setTab(TAB.STORY); render(); await new Promise(z => setTimeout(z, 600)); return out; });
    await sp.evaluate(() => { HUB.log = []; scKeep({ c: 0, l: 0, w: 0, on: false }); });
    const t0 = await tells();
    const mine = () => sp.evaluate(() => [...document.querySelectorAll('[id^="sc-"],[class^="sc-"]')].map(e => e.id || e.className));
    await sp.reload(); await enter(sp);
    const e0 = await mine();
    await sp.evaluate(() => scKeep({ c: 4, l: 0, w: 0, on: true })); await sp.waitForTimeout(500);
    const e1 = await mine(), lipOk = await sp.evaluate(() => { const l = document.getElementById('sc-lip'); return !!l && l.getAttribute('aria-hidden') === 'true' && getComputedStyle(l).pointerEvents === 'none'; }), t1 = await tells();
    ok(!t0.length && !t1.length, 'no words on any tab give it away' + (t0.concat(t1).length ? ': ' + t0.concat(t1)[0] : ''));
    ok(!e0.length && e1.join() === 'sc-lip' && lipOk,
      'no control of its own: white adds nothing, a color adds only the edge, which takes no press (' + e0.join() + ' / ' + e1.join() + ')');
    await sp.evaluate(() => scKeep({ c: 0, l: 0, w: 0, on: false }));
    ok(!sp.errs.length, 'no page errors across the tabs' + (sp.errs.length ? ': ' + sp.errs[0] : ''));
    await sp.context().close();

    console.log('\n=== in motion, and on a phone ===');
    const m = await open(browser, { motion: true });
    await say(m, 'make the screen red'); await m.waitForTimeout(500);
    const mo = await m.evaluate(async () => { const f = document.getElementById('srcface'); const t = document.getElementById('strtalk'); t.setAttribute('aria-pressed', 'true'); await new Promise(z => setTimeout(z, 400));
      const l = getComputedStyle(document.getElementById('sc-lip')); const o = [l.animationName, l.animationDuration, getComputedStyle(f).transitionDuration]; t.setAttribute('aria-pressed', 'false'); await new Promise(z => setTimeout(z, 300)); return o; });
    ok(mo[0] === 'sc-breathe' && mo[1] === '4s' && mo[2] === '0.12s', 'the edge breathes every 4 s while listening; the sink takes 120 ms');
    const c = await m.evaluate(() => { const r = document.getElementById('srcface').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await m.mouse.move(c[0], c[1]); await m.waitForTimeout(600);
    const hov = await m.evaluate(() => getComputedStyle(document.getElementById('sc-lip')).filter);
    await m.mouse.down(); await m.waitForFunction(() => /, 3\)$/.test(getComputedStyle(document.getElementById('srcface')).transform), null, { timeout: 8000 }).catch(() => {});
    const dn = await m.evaluate(() => getComputedStyle(document.getElementById('srcface')).transform);
    await m.mouse.up();
    ok(/brightness/.test(hov) && /, 3\)$/.test(dn), 'hover lifts the edge\'s light, a press sinks it 3px (' + hov + ', ' + dn + ')');
    ok(!m.errs.length, 'no page errors in motion' + (m.errs.length ? ': ' + m.errs[0] : ''));
    await m.context().close();
    const ph = await open(browser, { w: 390, h: 844 });
    await say(ph, 'make the screen violet'); await ph.waitForTimeout(600);
    const pv = await ph.evaluate(() => { const s = document.querySelector('.app>.top .secbar');
      return [getComputedStyle(s).backgroundColor, getComputedStyle(document.body).backgroundColor, !!document.getElementById('sc-lip')]; });
    ok(pv[0] === rgb(WANT.violet) && pv[1] === rgb(WANT.violet) && pv[2], 'on a phone the same, foot bar included');
    const pc = await contrast(ph);
    ok(pc.seen > 8 && !pc.bad.length, 'phone contrast, ' + pc.seen + ' words and icons' + (pc.bad.length ? ', low: ' + pc.bad[0] : ''));
    await ph.context().close();
  } catch (e) { ok(false, 'the gate ran to its end: ' + String(e.message).split('\n')[0]); }
  await browser.close();
  console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
  process.exit(fail ? 1 : 0);
})();
