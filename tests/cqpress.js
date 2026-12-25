#!/usr/bin/env node
/* ============================================================
   A PRESS PROMPTS CQ AND CHANGES NOTHING. node tests/cqpress.js [--shots DIR]

   The owner, 25 December, over a screenshot of the Story page after pressing CQ's three symbols:
   "I told you when I press these buttons at the bottom, I don't want my screen morphing. I don't want
   CQ moving. Where's the atmosphere in the back of CQ, by the way? Why is that missing? Why are these
   text fields here? Why if I press these buttons, a text field shows up? They should prompt CQ. That's
   it. ... Don't put text there. Don't move my animation. Don't do that. Fix this. Make it permanent."

   Real Chromium at 1600 by 1000, 1366 by 768 and 390 by 844, in both looks, with a voice that plays
   (a stand in clip) and one that cannot (the route refused). No live voice and no live model.

     PIXELS    the circle and every control on the page are where they were, sampled while CQ answers
     FIELDS    no text field appears
     WORDS     no line is added. With sound refused, one line, in the gap the page already had, once
     SPOKEN    each press asks the voice for CQ's answer
     ONCE      CQ's question is never on the screen twice
     AIR       the atmosphere behind CQ is lit, on a person with no reading and on one with one
     ALWAYS    the four symbols are there: at rest, with the keyboard open, with no microphone and while typing
     MASK      no "words hidden" mark on the talk page
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const SHOTS = process.argv.indexOf('--shots') > 0 ? process.argv[process.argv.indexOf('--shots') + 1] : '';
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const TA = fs.readFileSync(path.join(__dirname, 'talkack.js'), 'utf8');
const wav = eval(TA.slice(TA.indexOf('const wav = ') + 12, TA.indexOf('const CORS')).replace(/;\s*$/, ''));
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const BUTTONS = [['#stcd-avatar', 'avatar'], ['#stqrlaunch', 'release'], ['#stcd-ritual', 'ritual'], ['#stcd-thread', 'thread']];
const SIZES = [[1600, 1000], [1366, 768], [390, 844]];

/* where everything a person can press is, where CQ is, which text fields are seen and which words are on the page */
const look = p => p.evaluate(() => {
  const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const box = e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(v => Math.round(v * 10) / 10).join(','); };
  const at = {};
  ['#stage', '#stflow', '#stuni', '#srcface'].forEach(s => { const e = document.querySelector(s); at[s] = e ? box(e) : 'gone'; });
  [...document.querySelectorAll('button,[role=button],select,a[href]')].filter(vis).forEach((e, i) => { at['control ' + (e.id || e.getAttribute('aria-label') || i)] = box(e); });
  const fields = [...document.querySelectorAll('input:not([type=hidden]),textarea,[contenteditable=true]')].filter(vis).map(e => e.id || e.tagName);
  const words = [], w = document.createTreeWalker(document.getElementById('stage'), NodeFilter.SHOW_TEXT);
  for (let t = w.nextNode(); t; t = w.nextNode()) { const e = t.parentElement, s = t.textContent.trim(); if (!s || !vis(e) || e.closest('.sr,.vh,#status,#srcsay,#micsay,title,desc,#sttap')) continue; const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 8) words.push(s); }
  const tap = document.getElementById('sttap'), b = tap && vis(tap) ? tap.getBoundingClientRect() : null;
  const face = document.getElementById('srcface').getBoundingClientRect(), rim = SrcFace.rim(), row = document.querySelector('.st-qrl').getBoundingClientRect();
  return { at, fields, words, tap: b ? tap.textContent.trim() : '', tapBox: b ? { top: b.top, bottom: b.bottom, left: b.left, right: b.right } : null,
    disc: face.top + face.height / 2 + rim.rf, row: row.top, vw: innerWidth };
});
const moved = (a, b) => Object.keys(a.at).filter(k => a.at[k] !== b.at[k]).map(k => k + ' ' + a.at[k] + ' to ' + b.at[k])
  .concat(Object.keys(b.at).filter(k => !(k in a.at)).map(k => k + ' is new'));
const added = (a, b) => { const c = a.words.slice(); return b.words.filter(x => { const i = c.indexOf(x); if (i < 0) return true; c.splice(i, 1); return false; }); };
/* the atmosphere: the face read with the cloud drawn and with it left out of the draw call */
const airLit = p => p.evaluate(() => { const c = document.getElementById('srcface'), x = document.createElement('canvas'); x.width = c.width; x.height = c.height; const g = x.getContext('2d', { willReadFrequently: true });
  const read = on => { SrcFace.air(on); g.clearRect(0, 0, x.width, x.height); g.drawImage(c, 0, 0); return g.getImageData(0, 0, x.width, x.height).data; };
  const off = read(false), onD = read(true), w = x.width, rf = SrcFace.rim().rf * SrcFace.rim().dpr, cx = w / 2, cy = x.height / 2; let lit = 0, all = 0;
  for (let y = Math.ceil(cy - rf); y < cy + rf; y += 3) for (let i = Math.ceil(cx - rf); i < cx + rf; i += 3) { const d = Math.hypot(i - cx, y - cy) / rf; if (d < .15 || d > .7) continue; const k = (y * w + i) * 4; all++;
    if (onD[k] + onD[k + 1] + onD[k + 2] - off[k] - off[k + 1] - off[k + 2] >= 6) lit++; }
  return { lit, all }; });

async function open(browser, W, H, theme, sound, who) {
  const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
  const asked = [];
  await cx.route(/\.workers\.dev\//, r => { const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/voice\/synthesize/.test(rq.url())) { asked.push(rq.postData() || '');
      if (sound) return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(0.4, 0.05) }); }
    return r.fulfill({ status: 404, headers: CORS, body: '{}' }); });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  await cx.addInitScript(t => { try { localStorage.setItem('source.lighting', t); } catch (e) {} }, theme);
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); p.cx = cx; p.asked = asked;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
  await p.waitForTimeout(500);
  await p.evaluate(nm => { if (typeof OB !== 'undefined' && OB.open) obClose(); if (typeof tutClose === 'function') { try { tutClose('used'); } catch (e) {} }
    /* the person with no reading is the app's own blank record, You */
    loadP(nm ? PEOPLE.findIndex(x => x.nm === nm) : 0);
    ST_TEXT = ''; SRC_CHAT = []; setTab(TAB.STORY); render(); }, who);
  await p.waitForTimeout(3500);
  return p;
}
async function press(p, sel) {
  await p.mouse.move(1, 1); const a = await look(p), asks = p.asked.length;
  await p.click(sel); await p.mouse.move(1, 1);
  const seen = [];
  for (const ms of [80, 500, 1600]) { await p.waitForTimeout(ms); seen.push(await look(p)); }
  return { a, seen, asked: p.asked.length - asks };
}

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  for (const [W, H] of SIZES) for (const theme of ['snow', 'snowdark']) for (const sound of [true, false]) {
    const T = W + ' ' + (theme === 'snow' ? 'light' : 'dark') + (sound ? ', sound' : ', no sound') + ': ';
    console.log('\n=== ' + T);
    const p = await open(browser, W, H, theme, sound, '');
    ok(await p.evaluate(t => S.theme === t, theme), T + 'the look asked for is on');
    ok(await p.evaluate(() => SrcFace.state().cq == null), T + 'this person has no reading');
    const air = await airLit(p);
    ok(air.all > 500 && air.lit > air.all * .2, 'AIR ' + T + 'the atmosphere behind CQ is lit at ' + air.lit + ' of ' + air.all + ' points');
    for (const [sel, nm] of BUTTONS) {
      const r = await press(p, sel), R = T + nm + ', ';
      const m = [...new Set([].concat(...r.seen.map(b => moved(r.a, b))))];
      ok(!m.length, 'PIXELS ' + R + 'nothing moved' + (m.length ? ': ' + m.slice(0, 4).join(' | ') : ''));
      const f = r.seen.flatMap(b => b.fields);
      ok(!r.a.fields.length && !f.length, 'FIELDS ' + R + 'no text field: ' + JSON.stringify([...new Set(f)]));
      const w = [...new Set(r.seen.flatMap(b => added(r.a, b)))];
      ok(!w.length, 'WORDS ' + R + 'no line added: ' + JSON.stringify(w.slice(0, 4)));
      ok(r.asked >= 1, 'SPOKEN ' + R + 'the voice was asked for CQ\'s answer');
      const z = r.seen[r.seen.length - 1];
      if (sound) ok(r.seen.every(b => !b.tap), 'WORDS ' + R + 'with sound, nothing is drawn: ' + JSON.stringify(z.tap));
      else ok(z.tap.length > 3 && z.tapBox && z.tapBox.top >= z.disc && z.tapBox.bottom <= z.row && z.tapBox.left >= 0 && z.tapBox.right <= z.vw,
        'WORDS ' + R + 'one line in the gap between CQ and the symbols: ' + JSON.stringify([z.tap, z.tapBox, z.disc, z.row]));
    }
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'cqpress-' + W + '-' + theme + (sound ? '' : '-silent') + '.png') });
    ok(!p.errs.length, T + 'no page errors ' + JSON.stringify(p.errs.slice(0, 3)));
    await p.cx.close();
  }
  /* the atmosphere on a person who has a reading, and his screenshot's own state: a talk already on the
     screen, its question waiting with a yes and a no, when the symbols are pressed */
  for (const [W, H] of SIZES) for (const theme of ['snow', 'snowdark']) {
    const T = W + ' ' + (theme === 'snow' ? 'light' : 'dark') + ', a talk on screen: ';
    console.log('\n=== ' + T);
    const p = await open(browser, W, H, theme, true, 'Sofia');
    const air = await airLit(p);
    ok(air.all > 500 && air.lit > air.all * .2, 'AIR ' + W + ' ' + theme + ': a reading\'s atmosphere is lit at ' + air.lit + ' of ' + air.all + ' points');
    const q = await open(browser, W, H, theme, true, '');
    await q.evaluate(() => { ST_TEXT = 'I said I felt small and I walked away'; STV.held = { pid: CURP.id, t: ST_TEXT }; stRender(); });
    await q.waitForTimeout(1500);
    ok((await look(q)).words.some(x => /Keep it\?/.test(x)), T + 'the held question is on the screen first');
    for (const [sel, nm] of BUTTONS) {
      const r = await press(q, sel), m = [...new Set([].concat(...r.seen.map(b => moved(r.a, b))))].filter(k => !/^control (hubyes|hubno)/.test(k));
      ok(!m.length, 'PIXELS ' + T + nm + ', nothing moved' + (m.length ? ': ' + m.slice(0, 4).join(' | ') : ''));
      const w = [...new Set(r.seen.flatMap(b => added(r.a, b)))];
      ok(!w.length && r.seen.every(b => !b.fields.length), 'WORDS ' + T + nm + ', no line and no field added: ' + JSON.stringify(w.slice(0, 4)));
      const z = r.seen[r.seen.length - 1].words.filter(x => x.length > 20);
      ok(new Set(z).size === z.length, 'ONCE ' + T + nm + ', no line twice: ' + JSON.stringify(z));
    }
    await p.cx.close(); await q.cx.close();
  }
  for (const [W, H] of SIZES) {
    console.log('\n=== ' + W + ', always there');
    const p = await open(browser, W, H, 'snow', true, '');
    const four = () => p.evaluate(ids => ids.every(s => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 40 && r.left >= 0 && r.right <= innerWidth; }), BUTTONS.map(b => b[0]));
    ok(await four(), 'ALWAYS ' + W + ': four symbols at rest');
    await p.click('#stkey'); await p.waitForTimeout(500); ok(await four(), 'ALWAYS ' + W + ': four with the keyboard open');
    await p.evaluate(() => { HUB.typing = false; STV.novoice = true; STV.chat = false; stRender(); }); await p.waitForTimeout(500);
    ok(await four(), 'ALWAYS ' + W + ': four when the microphone would not open');
    await p.evaluate(() => { STV.novoice = false; STV.chat = true; STV.typed = true; stRender(); }); await p.waitForTimeout(500);
    ok(await four(), 'ALWAYS ' + W + ': four while typing the entry');
    await p.evaluate(() => { STV.typed = false; ST_TEXT = 'He called me a f*** idiot'; stRender(); }); await p.waitForTimeout(500);
    ok(await p.evaluate(() => maskedRuns(ST_TEXT).length > 0 && !document.getElementById('stmask')), 'MASK ' + W + ': a word is hidden and no mark stands beside the symbols');
    await p.cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  fails.forEach(f => console.log('  ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
