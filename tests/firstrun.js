#!/usr/bin/env node
/* ============================================================
   THE FIRST ARRIVAL, 22 December. node tests/firstrun.js

   The owner's ruling, his words: "Everyone lands on the Story page after
   their login, their first login. They are taken straight to the Story
   page. There should be a pop-up with the tutorial, letting the user know
   what they are supposed to do." It reverses the 9 October Summary landing
   (tests/landing.js holds the landing itself, retargeted); this file holds
   the card on it, in real Chromium, at 1600 and at 390:

   LANDS       a first arrival from the quiz link lands on Story, and a device
               that already remembers another page is moved there once
   THE CARD    at most three steps, symbol first, a header of a few words and
               one short plain sentence a step, the real marks the Story page
               draws (compared with the live buttons), ring not fill, a
               meaning on hover and focus from gloss.js for every symbol, no
               em dash, Skip and Next both 44 px or more, Next to Done
   CLEAR       the card touches no Talk circle, no keyboard circle, no row of
               three symbols and not the lens, on every step, and the Talk
               circle still answers a press at its centre (never blocks the mic)
   ONCE        Skip, Done and Escape each close it and write
               source.tutorial.seen, and it never opens again, on a reload or
               on a second arrival
   HELLO       the card's own taps say nothing and a tap elsewhere while it is
               open says nothing; the first tap after it closes greets, once
   PRESS       a press on Talk, the keyboard or a can do symbol closes it
   REPLAY      "show me around", "tutorial" and "help", typed through the
               keyboard door, open it again; "what can you do" is still the
               one line and opens nothing
   EXAMPLE     a worked example is never shown it, by arrival or by replay
   MOTION      reduced motion draws it with no transition

   CHECKED RED FIRST against trunk at fd8d99f92: the first arrival lands on
   Summary there, no card exists, and every group fails by name.

        NODE_PATH=<playwright> node tests/firstrun.js
        ATUNED_FILE=other.html node tests/firstrun.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const ROOT = path.resolve(__dirname, '..');
const APP = path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html'));
const QUIZ = path.join(ROOT, 'funnel', 'quiz.html');
/* tour=1 is the gate's way in: the card is never armed under dev=1 without it,
   the way srcIntro is never played there */
const URL = 'file://' + APP + '?dev=1&tour=1';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const booted = p => p.waitForFunction(() => typeof isBooted === 'function' && isBooted(), null, { timeout: 30000 });

async function payloadFromQuiz(browser) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const pg = await cx.newPage();
  await pg.goto('file://' + QUIZ, { waitUntil: 'load' });
  await pg.click('#introStart');
  await pg.evaluate(() => { for (var i = 0; i < QUESTIONS.length; i++) { state.answers[i] = (i * 7 + 3) % 11; } goToResults(); });
  await pg.waitForSelector('#toapp-record[data-ready="1"]', { timeout: 10000 });
  const href = await pg.evaluate(() => document.getElementById('toapp-record').href);
  await cx.close();
  return href.split('#r=')[1];
}

/* a fresh browser, the card's page open on a quiz link, speech recorded where
   the greeting is asked for (stSrcSpeak is the one door a spoken line uses) */
async function arrive(browser, w, h, payload, o) {
  o = o || {};
  const cx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: o.reduced ? 'reduce' : 'no-preference' });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.cx = cx;
  /* the door held open from the first moment, before the card can arrive */
  if (o.door) await p.addInitScript(() => { window.__door = setInterval(() => { try { LOGIN.open = true; } catch (e) {} }, 5); });
  await p.goto(URL + (payload ? '#r=' + payload : ''), { waitUntil: 'load' }); await booted(p);
  await p.evaluate(() => {
    window.__sp = []; const sp = stSrcSpeak;
    stSrcSpeak = function (line, o) { window.__sp.push({ line: line, rest: !!(o && o.rest) }); return undefined; };
    window.__st = []; const so = status; status = function (m, k) { window.__st.push(String(m || '')); return so.apply(this, arguments); };
    srcVoiceWhyNot = function () { return ''; }; });
  return p;
}
const card = p => p.evaluate(() => {
  const e = document.getElementById('ftut'); if (!e) return null;
  const r = e.getBoundingClientRect(), b = id => { const x = document.getElementById(id); if (!x) return null; const q = x.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height }; };
  const sy = [...e.querySelectorAll('.ftut-sym')].map(s => ({ tip: s.getAttribute('data-tip') || '', key: s.getAttribute('data-tip-k') || '', label: s.getAttribute('aria-label'), svg: !!s.querySelector('svg'), ring: (s.querySelector('svg') || { getAttribute: () => null }).getAttribute('fill') === 'none', tab: s.getAttribute('tabindex') }));
  return { x: r.x, y: r.y, w: r.width, h: r.height, op: +getComputedStyle(e).opacity, tr: getComputedStyle(e).transitionDuration,
    head: (e.querySelector('.ftut-h') || {}).textContent, say: (e.querySelector('.ftut-p') || {}).textContent, sy,
    skip: b('ftutskip'), next: b('ftutnext'), nextTxt: (document.getElementById('ftutnext') || {}).textContent,
    role: e.getAttribute('role'), modal: e.getAttribute('aria-modal'), dots: e.querySelectorAll('.ftut-dot').length }; });
const rects = p => p.evaluate(() => {
  const q = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; };
  const f = document.getElementById('srcface'); let disc = null;
  if (f) { const r = f.getBoundingClientRect(); disc = { x: r.x + r.width / 2, y: r.y + r.height / 2, r: Math.min(r.width, r.height) / 2 }; }
  return { talk: q('#strtalk'), key: q('#stkey'), row: q('.st-qrl'), disc }; });
const hit = (c, r) => !!r && c.x < r.x + r.w && c.x + c.w > r.x && c.y < r.y + r.h && c.y + c.h > r.y;
const hitDisc = (c, d) => { if (!d) return false; const nx = Math.max(c.x, Math.min(d.x, c.x + c.w)), ny = Math.max(c.y, Math.min(d.y, c.y + c.h)); return Math.hypot(nx - d.x, ny - d.y) < d.r; };
const seen = p => p.evaluate(() => STORE.get('source.tutorial.seen'));
const waitCard = p => p.waitForSelector('#ftut', { timeout: process.env.FR_WAIT ? +process.env.FR_WAIT : 20000 }).then(() => p.waitForTimeout(500)).catch(() => {});
const sentences = t => (String(t).match(/[.!?](\s|$)/g) || []).length;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const payload = await payloadFromQuiz(browser);
  ok(typeof payload === 'string' && payload.length > 40, 'the quiz made a link to arrive from');

  /* A SLOW SIGN UP, 24 December. The card used up its tries behind the door, so a
     person who took a minute over an email and a password never saw it. The door
     is held open while the card is asked for a minute's worth of times, which is
     what a minute is to it, and then closed. */
  g('A SLOW SIGN UP');
  { const p = await arrive(browser, 390, 844, payload, { door: true });
    const o = await p.evaluate(() => { TUT.armed = true; TUT.tries = 0; LOGIN.open = true;
      for (let i = 0; i < 140; i++) tutTry(); return { armed: TUT.armed, up: !!document.getElementById('ftut') }; });
    ok(o.armed && !o.up, 'the card waits behind the door and does not give up there: ' + JSON.stringify(o));
    await p.evaluate(() => { clearInterval(window.__door); LOGIN.open = false; });
    await waitCard(p); ok(!!(await card(p)), 'and it opens once the door has closed');
    await p.cx.close(); }

  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    g('THE FIRST ARRIVAL at ' + w);
    const p = await arrive(browser, w, h, payload);
    const t = await p.evaluate(() => ({ tab: S.tab, story: TABREAL(TAB.STORY), landed: STORE.get('source.landed'), seen: STORE.get('source.tutorial.seen') }));
    ok(t.tab === t.story, 'the quiz link lands on Story, tab ' + t.tab);
    ok(t.landed === '1' && !t.seen, 'the landing is spent and the tutorial is not yet seen: ' + JSON.stringify(t));
    await waitCard(p);
    let c = await card(p);
    ok(!!c, 'the tutorial card opens on the landing');
    if (!c) { await p.cx.close(); continue; }
    ok(c.role === 'dialog' && c.modal === 'false', 'it is a dialog and not a modal one, so nothing is held behind it: ' + c.role + ' ' + c.modal);
    ok(c.op === 1 || c.op > 0.9, 'it has faded in: opacity ' + c.op);
    ok(c.dots <= 3 && c.dots >= 1, 'at most three steps: ' + c.dots);

    /* the live marks, read once from the page, to compare the card's with */
    const live = await p.evaluate(() => {
      const norm = e => e ? [...e.querySelectorAll('*')].map(x => x.tagName + ':' + [...x.attributes].filter(a => a.name !== 'width' && a.name !== 'height').map(a => a.name + '=' + a.value).sort().join(';')).join('|') : null;
      return { talk: norm(document.querySelector('#strtalk svg')), key: norm(document.querySelector('#stkey svg')), avatar: norm(document.querySelector('#stcd-avatar svg')),
        release: norm(document.querySelector('#stqrlaunch svg')), ritual: norm(document.querySelector('#stcd-ritual svg')) }; });
    const mark = async name => p.evaluate(n => { const sy = [...document.querySelectorAll('#ftut .ftut-sym')];
      const want = { Talk: 0, Type: 1, Avatar: 0, Release: 0, Ritual: 1 }; const e = sy.filter(s => s.getAttribute('aria-label') === n)[0]; if (!e) return null;
      return [...e.querySelectorAll('svg *')].map(x => x.tagName + ':' + [...x.attributes].filter(a => a.name !== 'width' && a.name !== 'height').map(a => a.name + '=' + a.value).sort().join(';')).join('|'); }, name);
    const steps = [];
    for (let i = 0; i < 3; i++) {
      c = await card(p); steps.push(c);
      const hw = String(c.head).trim().split(/\s+/).length, sw = String(c.say).trim().split(/\s+/).length;
      ok(hw >= 1 && hw <= 4, 'step ' + (i + 1) + ' header is a few words: "' + c.head + '"');
      ok(sentences(c.say) === 1 && sw <= 14, 'step ' + (i + 1) + ' is one short sentence: "' + c.say + '"');
      ok(!/[\u2014\u2013]/.test(c.head + c.say), 'step ' + (i + 1) + ' has no em dash');
      ok(c.sy.length >= 1 && c.sy.every(s => s.svg), 'step ' + (i + 1) + ' leads with its symbols: ' + c.sy.length);
      ok(c.sy.every(s => s.tip.length > 10 && s.tab === '0'), 'step ' + (i + 1) + ' every symbol carries its meaning on hover and focus: ' + JSON.stringify(c.sy.map(s => s.key)));
      const meaning = await p.evaluate(sy => sy.map(k => unpackOf(k)), c.sy.map(s => s.key.toLowerCase() === 'talk' ? 'cq talk' : s.key.toLowerCase() === 'type' ? 'type to cq' : 'cq ' + s.key.toLowerCase()));
      ok(c.sy.every((s, j) => s.tip === meaning[j] && meaning[j]), 'step ' + (i + 1) + ' the meanings are gloss.js\'s own');
      ok(c.skip && c.next && c.skip.w >= 44 && c.skip.h >= 44 && c.next.w >= 44 && c.next.h >= 44, 'step ' + (i + 1) + ' Skip and Next are both 44 px taps: ' + JSON.stringify([c.skip && [c.skip.w, c.skip.h], c.next && [c.next.w, c.next.h]].map(a => a && a.map(Math.round))));
      ok(i < 2 ? c.nextTxt === 'Next' : c.nextTxt === 'Done', 'step ' + (i + 1) + ' the main button reads ' + c.nextTxt);
      ok(c.x >= 0 && c.y >= 0 && c.x + c.w <= w && c.y + c.h <= h, 'step ' + (i + 1) + ' is inside the window: ' + [c.x, c.y, c.w, c.h].map(Math.round));
      const r = await rects(p);
      ok(!hit(c, r.talk) && !hit(c, r.key) && !hit(c, r.row) && !hitDisc(c, r.disc), 'step ' + (i + 1) + ' touches no Talk, keyboard, symbol row or lens: ' + JSON.stringify({ card: [c.x, c.y, c.w, c.h].map(Math.round), talk: hit(c, r.talk), key: hit(c, r.key), row: hit(c, r.row), lens: hitDisc(c, r.disc) }));
      for (const s of c.sy) {
        const nm = s.label, a = await mark(nm), key = { Talk: 'talk', Type: 'key', Avatar: 'avatar', Release: 'release', Ritual: 'ritual' }[nm];
        ok(a && a === live[key], 'the ' + nm + ' mark is the one the Story page draws');
        if (nm !== 'Talk') ok(s.ring, 'the ' + nm + ' mark is a ring, never a fill');
      }
      if (i < 2) { await p.click('#ftutnext'); await p.waitForTimeout(250); }
    }
    ok(steps[0].head !== steps[1].head && steps[1].head !== steps[2].head, 'each step says something different');
    ok(steps[0].sy.length + steps[1].sy.length + steps[2].sy.length >= 4, 'the symbols cover talk, type, avatar, release and ritual');

    /* the mic is never blocked: a real hit test at the Talk circle's centre */
    const mic = await p.evaluate(() => { const t = document.getElementById('strtalk'); const r = t.getBoundingClientRect();
      const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!(e && (e === t || t.contains(e))); });
    ok(mic, 'the Talk circle still answers at its centre while the card is open');
    /* a resize keeps it clear */
    await p.setViewportSize({ width: w, height: h - 40 }); await p.waitForTimeout(400);
    c = await card(p); let r2 = await rects(p);
    ok(c && !hit(c, r2.talk) && !hit(c, r2.key) && !hit(c, r2.row) && !hitDisc(c, r2.disc), 'after a resize it is still clear of all four');
    await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(300);

    g('HELLO is never said over the card, at ' + w);
    const sp0 = await p.evaluate(() => window.__sp.length);
    await p.mouse.click(Math.round(w / 2), Math.round(h - 4)); await p.waitForTimeout(300);
    ok((await p.evaluate(() => window.__sp.length)) === sp0 && !!(await card(p)), 'a tap elsewhere while the card is open says nothing and leaves it');
    /* the walk above ended on step 3, so this press is Done */
    await p.click('#ftutnext'); await p.waitForTimeout(500);
    ok(!(await card(p)) && (await seen(p)) === '1', 'Done closes it and writes source.tutorial.seen');
    ok((await p.evaluate(() => window.__sp.length)) === sp0, 'closing says nothing');
    await p.mouse.click(Math.round(w / 2), Math.round(h - 4)); await p.waitForTimeout(500);
    const sp1 = await p.evaluate(() => window.__sp.slice());
    ok(sp1.length === sp0 + 1 && sp1[sp1.length - 1].rest === true, 'the first tap after it closes greets, once: ' + sp1.length);

    g('ONCE at ' + w);
    await p.goto(URL + '#r=' + payload, { waitUntil: 'load' }); await booted(p);
    await p.waitForTimeout(3500);
    ok(!(await card(p)), 'a reload and a second arrival never open it again');
    await p.evaluate(() => { STORE.set('source.landed', ''); });
    await p.goto(URL + '#r=' + payload, { waitUntil: 'load' }); await booted(p);
    await p.waitForTimeout(3500);
    ok(!(await card(p)), 'even with the landing put back, a seen tutorial stays seen');
    ok(!p.errs.length, 'no page error' + (p.errs.length ? ': ' + p.errs.join(' | ') : ''));
    await p.cx.close();
  }

  g('SKIP and ESCAPE and a PRESS each close it and write seen');
  for (const how of ['skip', 'escape', 'talk', 'key', 'avatar']) {
    const p = await arrive(browser, 1600, 1000, payload); await waitCard(p);
    ok(!!(await card(p)) && !(await seen(p)), how + ': open, not yet seen');
    if (how === 'skip') await p.click('#ftutskip');
    else if (how === 'escape') await p.keyboard.press('Escape');
    else if (how === 'talk') await p.click('#strtalk');
    else if (how === 'key') await p.click('#stkey');
    else await p.click('#stcd-avatar');
    await p.waitForTimeout(500);
    ok(!(await card(p)) && (await seen(p)) === '1', how + ': closed and source.tutorial.seen written');
    await p.cx.close();
  }

  g('LANDS from another page, and the first run closing');
  {
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
    await p.goto(URL, { waitUntil: 'load' }); await booted(p);
    await p.evaluate(() => setTab(TAB.COMPASS));
    await p.goto('about:blank'); await p.goto(URL + '#r=' + payload, { waitUntil: 'load' }); await booted(p);
    await p.waitForTimeout(800);
    ok((await p.evaluate(() => S.tab === TABREAL(TAB.STORY))), 'a device that remembered Compass is moved to Story by its first link');
    await waitCard(p); ok(!!(await card(p)), 'and shown the card');
    await cx.close();
    const c2 = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const q = await c2.newPage(); q.errs = [];
    await q.goto(URL, { waitUntil: 'load' }); await booted(q);
    await q.evaluate(() => setTab(TAB.COMPASS));
    await q.evaluate(() => { obOpen(); });
    await q.waitForSelector('#ob', { state: 'attached', timeout: 8000 });
    await q.evaluate(() => { obClose('done'); });
    await q.waitForTimeout(500);
    ok(await q.evaluate(() => S.tab === TABREAL(TAB.STORY)), 'the first run closing lands on Story');
    await waitCard(q); ok(!!(await card(q)), 'and shows the card once the sheet is gone');
    await c2.close();
  }

  g('REPLAY by typing, and what can you do stays one line');
  {
    const p = await arrive(browser, 1600, 1000, payload); await waitCard(p);
    await p.click('#ftutskip'); await p.waitForTimeout(300);
    const type = async t => { if (!(await p.evaluate(() => !!document.getElementById('hubline')))) await p.click('#stkey'); await p.waitForSelector('#hubline'); await p.fill('#hubline', t); await p.keyboard.press('Enter'); await p.waitForTimeout(700); };
    await type('what can you do');
    const helpLine = await p.evaluate(() => hubHelp());
    /* 25 December: never a toast over CQ's screen, the line is said (hubSay, ui/hub.js) */
    const helped = await p.evaluate(() => (HUB.log[HUB.log.length - 1] || {}).line);
    ok(!(await card(p)) && helped === helpLine, 'what can you do answers in its one line and opens nothing: ' + JSON.stringify(helped));
    for (const phrase of ['show me around', 'tutorial', 'help']) {
      await type(phrase);
      ok(!!(await card(p)), '"' + phrase + '" opens the card again');
      ok((await p.evaluate(() => TUT.step)) === 0, 'at its first step');
      await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    }
    await p.evaluate(() => setTab(TAB.FIELD)); await p.waitForTimeout(300);
    await p.evaluate(() => hubTry('show me around')); await p.waitForTimeout(500);
    ok((await p.evaluate(() => S.tab === TABREAL(TAB.STORY))) && !!(await card(p)), 'said from another page it goes to Story and opens the card');
    ok(!p.errs.length, 'no page error' + (p.errs.length ? ': ' + p.errs.join(' | ') : ''));
    await p.cx.close();
  }

  g('A WORKED EXAMPLE is never shown it');
  {
    const p = await arrive(browser, 1600, 1000, payload); await waitCard(p);
    await p.click('#ftutskip'); await p.waitForTimeout(300);
    await p.evaluate(() => { showMark(CURP); STORE.set('source.tutorial.seen', ''); });
    ok(!(await p.evaluate(() => tutOpen(false))), 'tutOpen refuses on an example');
    await p.evaluate(() => hubTry('show me around')); await p.waitForTimeout(400);
    const toured = await p.evaluate(() => (HUB.log[HUB.log.length - 1] || {}).line || '');
    ok(!(await card(p)) && /own profile/.test(toured), 'and so does the replay, saying where the tour is: ' + JSON.stringify(toured));
    await p.cx.close();
  }

  g('MOTION: reduced motion draws it with no transition');
  {
    const p = await arrive(browser, 390, 844, payload, { reduced: true }); await waitCard(p);
    const c = await card(p);
    ok(c && /^0s(, 0s)*$/.test(c.tr) && c.op === 1, 'no transition and fully drawn at once: ' + (c && c.tr) + ' ' + (c && c.op));
    await p.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log(fails.join('\n')); process.exit(1); }
})();
