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
     WORDS     no line is added. With sound refused, a mark on Talk and no line
     SPOKEN    each press asks the voice for CQ's answer
     ONCE      CQ's question is never on the screen twice
     AIR       the atmosphere behind CQ is lit, on a person with no reading and on one with one
     ALWAYS    the four symbols are there: at rest, with the keyboard open, with no microphone and while typing
     MASK      no "words hidden" mark on the talk page
     LISTEN    after a press, once CQ has asked, the microphone opens where the browser has already granted
               it, Talk shows it and one tap stops it; where it has not, nothing asks for it
     HELD      words a reload brought back draw nothing; no remembered line opens the next talk, nothing
               is kept unasked and nothing told is lost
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
const MIC = eval('(' + TA.slice(TA.indexOf('const MIC = () =>') + 12, TA.indexOf('\nasync function open')).replace(/;\s*$/, '') + ')');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const BUTTONS = [['#stcd-avatar', 'avatar'], ['#stqrlaunch', 'release'], ['#stcd-ritual', 'ritual'], ['#stcd-thread', 'thread']];
const SIZES = [[1600, 1000], [1366, 768], [390, 844]];

/* where everything a person can press is, where CQ is, which text fields are seen and which words are on the page */
const look = p => p.evaluate(() => {
  const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const box = e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(v => Math.round(v * 10) / 10).join(','); };
  const at = {};
  ['#stage', '#stflow', '#stuni', '#srcface'].forEach(s => { const e = document.querySelector(s); at[s] = e ? box(e) : 'gone'; });
  /* 2 January (tests/fivebuttons.js): a press adds one band, a line and its choices, and it is the one thing it
     may add. Read apart, so everything else on the page is still held to not moving */
  [...document.querySelectorAll('button,[role=button],select,a[href]')].filter(e => vis(e) && !e.closest('#fvband')).forEach((e, i) => { at['control ' + (e.id || String(e.getAttribute('aria-label') || i).replace(/^(Press to talk|Listening).*/, 'the face'))] = box(e); });
  const fields = [...document.querySelectorAll('input:not([type=hidden]),textarea,[contenteditable=true]')].filter(vis).map(e => e.id || e.tagName);
  const words = [], w = document.createTreeWalker(document.getElementById('stage'), NodeFilter.SHOW_TEXT);
  for (let t = w.nextNode(); t; t = w.nextNode()) { const e = t.parentElement, s = t.textContent.trim(); if (!s || !vis(e) || e.closest('.sr,.vh,#status,#srcsay,#micsay,title,desc,#sttap,#fvband')) continue; const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 8) words.push(s); }
  const tap = document.getElementById('sttap'), b = tap && vis(tap) ? tap.getBoundingClientRect() : null;
  const face = document.getElementById('srcface').getBoundingClientRect(), rim = SrcFace.rim(), row = document.querySelector('.st-qrl').getBoundingClientRect();
  const fb = document.getElementById('fvband'), band = fb && vis(fb) ? { line: fb.querySelector('p').textContent, go: [...fb.querySelectorAll('button')].filter(vis).length } : null;
  return { band, marks: document.querySelectorAll('#fbyes,#fbno').length, at, fields, words, tap: b ? tap.textContent.trim() : '', tapBox: b ? { top: b.top, bottom: b.bottom, left: b.left, right: b.right } : null,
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

async function open(browser, W, H, theme, sound, who, perm) {
  const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
  const asked = [];
  await cx.route(/\.workers\.dev\//, r => { const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/voice\/synthesize/.test(rq.url())) { asked.push(rq.postData() || '');
      if (sound) return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(0.4, 0.05) }); }
    return r.fulfill({ status: 404, headers: CORS, body: '{}' }); });
  await cx.addInitScript(MIC);
  /* what the browser already says about the microphone, stood in: nothing here may prompt */
  await cx.addInitScript(s => { try { const P = navigator.permissions, q = P.query.bind(P); P.query = d => d && d.name === 'microphone' ? Promise.resolve({ state: s }) : q(d); } catch (e) {} }, perm || 'prompt');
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
      ok(!w.length, 'WORDS ' + R + 'no line added outside the band: ' + JSON.stringify(w.slice(0, 4)));
      const bd = r.seen[r.seen.length - 1].band;
      ok(!!bd && !!bd.line && bd.go >= 1 && bd.go <= 3, 'BAND ' + R + 'one line and one to three choices: ' + JSON.stringify(bd));
      ok(r.seen.every(x => !x.marks), 'BAND ' + R + 'no check and no cross');
      ok(r.asked >= 1, 'SPOKEN ' + R + 'the voice was asked for CQ\'s answer');
      const z = r.seen[r.seen.length - 1];
      ok(r.seen.every(b => !b.tap), 'WORDS ' + R + 'nothing is drawn: ' + JSON.stringify(z.tap));
      if (!sound) ok(await p.evaluate(() => !!document.querySelector('#strtalk.mute')), 'WORDS ' + R + 'a voice that cannot play is a mark on Talk');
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
    await q.evaluate(() => { ST_TEXT = 'I said I felt small and I walked away'; const l = 'You were telling me this. Keep it?';
      HUB.armed = { at: Date.now(), kind: 'story', pid: CURP.id, n: ST_TEXT.length, heard: ST_TEXT, held: true, nocard: true }; TALKR.hand = true; talkrHub('', l); stRender(); });
    await q.waitForTimeout(1500);
    ok(!(await look(q)).words.length, T + 'a talk and its question are behind the page, none of it drawn');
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
  const listening = p => p.evaluate(() => ({ on: !!ST_LISTEN && window.__mic.live(), btn: document.getElementById('strtalk').getAttribute('aria-pressed') === 'true' }));
  for (const [W, H] of SIZES) {
    console.log('\n=== ' + W + ', listening after a press');
    const p = await open(browser, W, H, 'snow', true, '', 'granted');
    for (const [sel, nm] of BUTTONS.slice(0, 3)) {
      const r = await press(p, sel);
      const asks = await p.evaluate(() => /\?$/.test(HUB.log.slice(-1)[0].line));
      if (asks) await p.waitForFunction(() => ST_LISTEN, null, { timeout: 8000 }).catch(() => {});
      const l = await listening(p), z = await look(p), m = moved(r.a, z);
      ok(l.on === asks && l.btn === asks, 'LISTEN ' + W + ' ' + nm + ': ' + (asks ? 'she asked, the microphone is open and Talk shows it' : 'no question, no microphone') + ' ' + JSON.stringify(l));
      ok(!m.length && !z.fields.length && !added(r.a, z).length, 'LISTEN ' + W + ' ' + nm + ': and still nothing moved or was written: ' + JSON.stringify([m.slice(0, 3), added(r.a, z).slice(0, 3), z.fields]));
      if (l.on) { await p.click('#strtalk'); await p.waitForTimeout(500); const s = await listening(p); ok(!s.on && !s.btn, 'LISTEN ' + W + ' ' + nm + ': one tap stops it'); }
    }
    await p.cx.close();
    const q = await open(browser, W, H, 'snow', true, '', 'prompt');
    await press(q, '#stcd-avatar'); await q.waitForTimeout(1500);
    const l = await listening(q), made = await q.evaluate(() => window.SpeechRecognition.made.length);
    ok(!l.on && !l.btn && made === 0, 'LISTEN ' + W + ': not yet granted, nothing opens and nothing is asked for: ' + JSON.stringify([l, made]));
    await q.cx.close();
  }
  const STORY = 'My boss shouted at me in front of everyone today';
  for (const [W, H] of [[1600, 1000], [390, 844]]) for (const say of ['yes', 'no']) {
    console.log('\n=== ' + W + ', held words, ' + say);
    const p = await open(browser, W, H, 'snow', true, '', 'granted');
    await p.evaluate(t => { CURP.story = CURP.story || { entries: [] }; CURP.story.draft = t; pPersist(); }, STORY);
    await p.reload({ waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {} setTab(TAB.STORY); render(); });
    await p.waitForTimeout(2000);
    const at = () => p.evaluate(() => ({ text: ST_TEXT, kept: ((CURP.story || {}).entries || []).map(e => e.text), armed: !!HUB.armed }));
    let s = await at(), z = await look(p);
    ok(s.text === STORY && !s.armed && !z.words.length && !z.fields.length, 'HELD ' + W + ' ' + say + ': after a reload the words are held and nothing is written on the screen: ' + JSON.stringify([s, z.words]));
    const n0 = p.asked.length;
    await p.click('#strtalk'); await p.waitForTimeout(1500);
    s = await at(); z = await look(p);
    /* CHANGED 27 December, owner: no remembered line opens a talk, so she no longer asks about the held words. What
       this still holds: nothing is kept unasked, and nothing told is lost */
    ok(p.asked.length > n0 && !p.asked.slice(n0).some(x => /Keep it\?/.test(x)) && !s.armed && !s.kept.length && s.text.indexOf(STORY) === 0, 'HELD ' + W + ' ' + say + ': when they next talk no remembered line opens it, and nothing is kept: ' + JSON.stringify([p.asked.slice(n0), s]));
    ok(!z.words.length, 'HELD ' + W + ' ' + say + ': no text on the screen while she talks: ' + JSON.stringify(z.words));
    await p.waitForFunction(() => window.__mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 15000 }).catch(() => {});
    await p.evaluate(w => window.__mic.say(w), say); await p.waitForTimeout(1500);
    s = await at();
    ok(!s.kept.length && s.text.indexOf(STORY) === 0, 'HELD ' + W + ': a bare ' + say + ' to no question keeps nothing and loses nothing: ' + JSON.stringify(s));
    await p.cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  fails.forEach(f => console.log('  ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
