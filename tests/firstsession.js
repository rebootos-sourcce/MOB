#!/usr/bin/env node
/* ============================================================
   THE FIRST SESSION, 24 December. node tests/firstsession.js

   The owner: "What is their first achievement as a full core loop
   experience? Or first three achievements?" and "everything's wired and
   connected". A made up new person tells a story, runs a release, picks one
   small act and does it, and the far side of every join is read.

   Headless, against engine.js:
   READER     where the person is and the one next step, in order, out of
              order, on an old record, on a worked example. It writes nothing
   AWARDS     First story, First release, First run: each once, dated the day
              it happened and never a day it did not, kept when the evidence
              goes, over export and import
   SEAM       the host is told after the write and never on a refused one
   POINTS     today's rates and no other
   NOTES      what CQ is told of the person carries the closed turn

   In the page, real Chromium, 1600 and 390:
   WALK       story, release, act, done, through the page's own doors, one
              card after each with one name, one next step and its Not now
   FORM       44 px presses, a meaning on every mark, Escape, reduced motion,
              in the page and never floating, over nothing the Story page
              teaches, and never taking the focus

   The card moved into the cards that open on 25 December (ui/revealcards.js,
   his "can these be cards"), so it is named for the next step and the
   achievement is the mark it connects to. Taking the focus, which it did
   until then, is now a failure: his ruling on pop-ups, and the card is not
   one. tests/revealcardspage.js holds the column it stands in.
   SILENCE    a refused save, a reload, a person who went round long ago, a
              worked example and an entry the safety door held draw no card

   Red first against trunk 2e3b382cd: no reader, no First release, no card.

        NODE_PATH=<playwright> node tests/firstsession.js
        ATUNED_FILE=other.html ATUNED_ENGINE=other.js node tests/firstsession.js
   ============================================================ */
'use strict';
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(ROOT, 'engine.js')));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;
const DAY = 86400000;

function headless() {
  const { blankProfile, pImport, pExport, pSave, pSaveSnap, bindStore, meterRun, meterFirst, pointsRead, progressEvents, MARKS, W, ladderRead } = E;
  g('READER · the parts are there');
  ok(['firstRead', 'firstNext', 'firstClosed', 'bindEarned'].every(k => typeof E[k] === 'function'), 'the engine carries the reader and the seam');
  ok(MARKS.some(m => m.k === 'released' && m.nm === 'First release' && m.draft === true), 'First release is on the one ladder, under a draft name');
  if (typeof E.firstRead !== 'function') return;
  const { firstRead, firstNext, firstClosed, bindEarned } = E;
  const now = Date.now(), iso = t => new Date(t).toISOString();
  const story = (p, t) => { p.story.entries.push({ t: iso(t || now), text: 'My boss shouted at me.', imprints: 1, bands: {} }); return p; };
  const at = W.filter(x => x.cf)[0].i;
  const rel = (p, t) => { p.meter = p.meter || {}; p.meter.unique = [at + ':0:0']; p.meter.firsts = [{ k: 'addr:' + at, t: iso(t || now), nm: 'x' }]; return p; };
  const plan = (p, t, o) => { p.practice = p.practice || E.practiceBlank(); p.practice.plans = [Object.assign({ id: 'r1', steps: ['box'], when: '', where: '', days: 7, from: iso(t || now), stop: null, band: '', track: 'Body', rel: null, tc: null, tags: [], on: null, tm: null, at: null, ex: null }, o || {})]; return p; };
  const done = (p, t) => { p.rituals = [{ t: iso(t || now), steps: ['box'], min: 5, done: iso(t || now) }]; return p; };
  const B = () => blankProfile('Ngaio');

  g('READER · in order');
  const r0 = firstRead(B(), now); ok(r0.at === 'discover' && r0.next.k === 'story' && !r0.closed, 'nothing yet: tell a story ' + J(r0));
  ok(firstNext(story(B()), now).k === 'release', 'a story told: release');
  ok(firstNext(rel(story(B())), now).k === 'act', 'released: pick an act');
  const r3 = firstRead(plan(rel(story(B()))), now); ok(r3.at === 'embody' && r3.next.k === 'do' && r3.next.plan === 'r1', 'picked: do it, and the act is named by its id ' + J(r3));
  const full = done(plan(rel(story(B())))), r4 = firstRead(full, now); ok(r4.closed && r4.next === null && r4.at === null && firstClosed(full, now), 'done: closed, and nothing is next');

  g('READER · out of order, by what is done and never by how many');
  ok(firstNext(done(B()), now).k === 'story', 'a ritual marked first: the story is still the next');
  ok(firstNext(done(rel(B())), now).k === 'story', 'a release and a ritual and no story: the story');
  ok(firstNext(done(story(B())), now).k === 'release', 'a story and a ritual: the release');
  ok(firstNext(plan(story(B())), now).k === 'release', 'an act picked before the release: the release');
  ok(firstNext(plan(rel(story(B())), now, { stop: iso(now) }), now).k === 'act', 'an act that was stopped is not a picked one');
  ok(firstNext(plan(rel(story(B())), now - 30 * DAY), now).k === 'act', 'nor is one that ran out last month');

  g('READER · old records, examples, and nothing written');
  const old = done(plan(rel(story(B(), now - 400 * DAY), now - 399 * DAY), now - 399 * DAY), now - 398 * DAY);
  ok(firstRead(old, now).closed && firstNext(old, now) === null, 'a person who went round last year is told nothing');
  const gone = B(); gone.achieve = { v: 1, marks: ['told', 'released', 'first'].map(k => ({ k: 'mark:' + k, at: null, v: 1, ev: ['state:' + k] })) };
  ok(firstClosed(gone, now), 'and stays round when the entries behind it were deleted');
  const was = J(full); firstRead(full, now); ok(J(full) === was, 'reading writes nothing');
  if (E.showMark) { const ex = E.showMark(rel(story(B()))); ok(firstNext(ex || B(), now) === null || !ex, 'a worked example has no next step'); }
  ok(firstNext(null, now) === null, 'no record, no step');

  g('AWARDS · each once, dated the day it happened');
  const mem = {}; let refuse = false; bindStore(k => mem[k] === undefined ? null : mem[k], (k, v) => { if (refuse) throw new Error('full'); mem[k] = String(v); }, k => { delete mem[k]; });
  const heard = []; bindEarned((p, ks) => heard.push(ks.slice()));
  const rec = pImport(J(B()));
  const has = k => ((rec.achieve && rec.achieve.marks) || []).filter(x => x.k === 'mark:' + k), today = k => has(k).length === 1 && has(k)[0].at !== null && Math.abs(Date.parse(has(k)[0].at) - Date.now()) < 60000;
  const last = () => heard[heard.length - 1];
  story(rec); refuse = true; const k0 = heard.length;
  ok(pSave() === false && heard.length === k0 && !has('told').length, 'a refused save awards nothing and tells nobody');
  refuse = false; ok(pSave() && today('told') && last().indexOf('mark:told') >= 0, 'First story lands on the save, on its day, and is told: ' + J([has('told'), last()]));
  ok(pSave() && has('told').length === 1 && last().indexOf('mark:told') < 0, 'the next save says nothing again');
  meterRun(rec, [at + ':0:0', at + ':1:0']); meterFirst(rec, 'addr:' + at, 'x');
  ok(pSaveSnap() && today('released') && J(last()) === J(['mark:released']), 'First release on the release\'s own save: ' + J([has('released'), last()]));
  plan(rec); ok(pSave() && !last().length && firstNext(rec).k === 'do', 'picking an act earns nothing and moves the step');
  done(rec); ok(pSave() && today('first') && last().indexOf('mark:first') >= 0 && firstClosed(rec), 'First run as the turn closes: ' + J(last()));
  ok(['told', 'released', 'first'].every(k => has(k).length === 1), 'three achievements, one receipt each');

  g('POINTS · as today\'s rates give them');
  const pt = pointsRead(rec, Date.now());
  ok(pt.n === 3 && pt.due === 0 && pt.by['story.day'] === 1 && pt.by['address.first'] === 1 && pt.by['ritual.day'] === 1, 'one for the story day, one for the place, one for the ritual day: ' + J(pt));
  ok(progressEvents(rec, Date.now()).every(e => !/told|released|first$/.test(e.id)), 'and no achievement pays');

  g('KEPT · export, import, a pattern that returns');
  const txt = pExport(), im = pImport(txt), k1 = heard.length;
  ok(im && ['told', 'released', 'first'].every(k => im.achieve.marks.filter(x => x.k === 'mark:' + k).length === 1) && firstClosed(im), 'the three and the closed turn cross the boundary');
  ok(pSave() && ['told', 'released', 'first'].every(k => im.achieve.marks.filter(x => x.k === 'mark:' + k).length === 1) && heard.slice(k1).every(x => !x.length), 'and are not awarded a second time');
  im.story.entries = []; im.rituals = []; im.meter.unique = []; im.axes && Object.keys(im.axes).forEach(k => { im.axes[k].held = 9; });
  ok(pSave() && ladderRead(im, Date.now()).earned.filter(m => ['told', 'released', 'first'].indexOf(m.k) >= 0).length === 3 && firstClosed(im), 'the charge back and the entries gone, all three stay');

  g('DATES · an older record is never told it earned one today');
  const o2 = pImport(J(rel(story(blankProfile('Old'), now - 90 * DAY), now - 80 * DAY))); o2.achieve = { v: 1, marks: [] }; const k2 = heard.length;
  ok(pSave() && ['told', 'released'].every(k => { const x = o2.achieve.marks.filter(y => y.k === 'mark:' + k)[0]; return x && x.at === null; }), 'both are written with no date: ' + J(o2.achieve.marks));
  ok(heard.slice(k2).every(x => x.indexOf('mark:told') < 0 && x.indexOf('mark:released') < 0), 'and neither is told');

  g('NOTES · what CQ is told');
  const b1 = E.srcPersonBrief({ cq: 40, turn: true }, null, []), b0 = E.srcPersonBrief({ cq: 40, turn: false }, null, []);
  ok(b1.parts.some(x => x.k === 'turn' && x.g === 'rec') && /not new here/.test(b1.sure), 'a closed turn is a fact off the record: ' + b1.text);
  ok(!b0.parts.some(x => x.k === 'turn'), 'an open one is not said');
}

async function page() {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html')) + '?dev=1&turn=1';
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const SHOTS = process.env.FS_SHOTS;
  const open = async (w, h, o) => {
    const cx = await browser.newContext(Object.assign({ viewport: { width: w, height: h } }, o || {})); const p = await cx.newPage(); p.errs = []; p.cx = cx;
    p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); await load(p); return p; };
  const load = async p => { await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }); await p.waitForTimeout(500);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); stSrcSpeak = function () { return false; }; REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 10); setTab(TAB.STORY); render(); if (document.activeElement) document.activeElement.blur(); }); await p.waitForTimeout(300); };
  const tell = (p, t) => p.evaluate(t => { ST_TEXT = t; ST_PARSED = parseStory(t); const r = stCommit(); return { ok: r.ok, saved: r.saved }; }, t);
  /* SEAQ'S PAGE DRAWS NO CARD, the owner's word: "I don't want this panel here".
     The step is still owed and is drawn on the next page, so it is looked for there */
  const away = async p => { if (!await p.evaluate(() => S.tab === TABREAL(TAB.STORY))) return;
    await p.waitForTimeout(700); ok(!await p.$('#fst,.rvp,[data-rv]'), 'SeaQ\'s page draws no card');
    await p.evaluate(() => { setTab(TAB.INTAKE); render(); }); };
  const card = async (p, ms) => { try { await away(p); await p.waitForSelector('#fst', { timeout: ms || 6000 }); /* drawn, and on a phone brought where it can be seen */ for (let i = 0, q = 0; i < 60 && q < 3; i++) { q = await p.evaluate(() => { if (RV.run === 'wait') RV.el.scrollIntoView({ block: 'center', behavior: 'instant' }); return !RV.run && !RV.q; }) ? q + 1 : 0; await p.waitForTimeout(100); } await p.waitForTimeout(200); } catch (e) { return null; }
    const foc = await p.evaluate(() => document.querySelector('.rvp').contains(document.activeElement));
    /* folded under the three symbols on a phone's Story page, and opened by its own top row */
    if (await p.evaluate(() => document.getElementById('fst').dataset.open !== '1')) { await p.click('#fst .r11-schb'); await p.waitForTimeout(400); }
    const c = await p.evaluate(() => { const e = document.getElementById('fst'); if (!e) return null; const R = x => { const r = x.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; };
      const b = tutBlocks(), box = document.querySelector('.rvp'), r = R(box), T = q => [...e.querySelectorAll(q)].map(x => x.textContent); const fixed = getComputedStyle(box).position === 'fixed' || !box.parentElement.closest('.stage,#rcol,.mid');
      /* how far the card stands off everything on the page a person is reading or pressing: under 8 is pressed flush, 0 is on top of it */
      const gap = o => { const q = o.getBoundingClientRect(); return Math.round(Math.hypot(Math.max(0, q.left - r.x - r.w, r.x - q.right), Math.max(0, q.top - r.y - r.h, r.y - q.bottom))); };
      const near = [['bar', '.app>.top'], ['notice', '#keepline'], ['talk', '#cqread'], ['typing', '.st-hline'], ['symbols', '.st-qrl button']].map(([k, q]) => [k, [...document.querySelectorAll(q)].filter(x => x.offsetHeight).map(gap)]).filter(x => x[1].length).map(x => [x[0], Math.min(...x[1])]);
      return { near, sx: document.querySelector('.mid>.stage').getBoundingClientRect().x, n: document.querySelectorAll('#fst').length, r, head: e.querySelector('.fst-h').textContent, go: e.querySelector('.fst-go').textContent, no: e.querySelector('.fst-x').textContent, goR: R(e.querySelector('.fst-go')), xR: R(e.querySelector('.fst-x')),
        answers: e.querySelectorAll('.rvc-b button').length, got: T('.fst-sym').join(), sym: [...e.querySelectorAll('[data-rvact="to"],[data-rvact="fold"]')].map(s => ({ tip: s.getAttribute('data-tip'), nm: s.getAttribute('aria-label') || s.textContent, tab: s.tabIndex, r: R(s), fill: s.querySelector('svg').getAttribute('fill') })),
        text: T('.rvc-h,small,.rvc-l,.rvc-to button,.rvc-b button').join(' '), all: e.innerText.replace(/\s+/g, ' ').trim(), why: e.querySelector('.rvc-why').textContent, hits: S.tab === TABREAL(TAB.STORY) && tutHits({ left: r.x, top: r.y }, r.w, r.h, b),
        fixed, vw: document.documentElement.clientWidth, vh: innerHeight, up: box.parentElement.closest('.mid').getBoundingClientRect().top, side: document.documentElement.scrollWidth, anim: getComputedStyle(box).animationName, tr: getComputedStyle(e.querySelector('.r11-chev')).transitionDuration }; });
    if (c) c.foc = foc; return c; };
  const none = async (p, why) => { await p.waitForTimeout(1500); ok(!await p.$('#fst'), why); };
  const stand = (c, w) => ok(c.near.length > 0 && c.near.every(x => x[1] >= 8), w + ': clear of the bar, the notice, the talk and the typing line, with space: ' + J(c.near));
  const form = (c, w, mine) => {
    ok(c.n === 1 && c.answers === 2 && c.no === 'Not now', w + ': one card, one press and its Not now');
    ok(c.goR.h >= 44 && c.xR.h >= 44 && c.xR.w >= 44 && c.sym.every(s => s.r.h >= 44), w + ': every press is 44 or more');
    ok(c.sym.length && c.sym.every(s => s.tip && s.tip.length > 10 && s.tip !== s.nm && s.tab === 0 && s.fill === 'none'), w + ': every mark is a ring with its meaning on hover and focus: ' + J(c.sym.map(s => s.tip)));
    ok(c.all === c.text.replace(/\s+/g, ' ').trim(), w + ': the parts it is made of and no other words: ' + c.all);
    ok((c.r.x >= 12 && c.r.x + c.r.w <= c.vw - 12 || Math.abs(c.r.x - c.sx) <= 1) && !c.fixed && c.side <= c.vw && (c.vw < 901 ? c.r.y >= c.up : c.r.y >= 12 && c.r.y + c.r.h <= c.vh - 12), w + ': in the page and floating over nothing ' + J([c.r, c.fixed]));
    /* the keyboard is on it only when the person's own last press was on it */
    ok(c.foc === !!mine, w + ': it did not take the focus');
    ok(!c.hits, w + ': over nothing the Story page is asking for'); stand(c, w); };
  const T = 'My boss shouted at me in front of everyone and I was furious and ashamed.';

  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    const shot = async (p, nm) => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, nm + '-' + w + '.png') }); };
    g('WALK at ' + w); const p = await open(w, h);
    await none(p, 'the first screen has no card'); ok(await p.evaluate(() => !FS.up && !FS.wait && !!document.getElementById('strtalk')), 'and none is held unseen: Talk is there to press'); await shot(p, '0-landing');
    let c; const s = await tell(p, T); ok(s.ok && s.saved, 'the story is kept');
    c = await card(p); ok(c && c.got === 'First story' && c.head === 'Your first release' && c.go === 'Release it', 'First story, and the release is next: ' + J(c && c.text));
    if (!c) { await p.cx.close(); continue; }
    form(c, 'first story'); await shot(p, '1-first-story');
    await p.keyboard.press('Escape'); ok(!await p.$('#fst'), 'Escape closes it'); await none(p, 'and it does not come back');
    await p.evaluate(() => { fsGo('release'); });
    const st = await p.evaluate(() => ({ open: RUN.open, ready: !!RUN.qrReady, ids: (RUN.qrReady && RUN.qrReady.ids || []).length, tot: RUN.qrReady && RUN.qrReady.total, least: CQ_SIZES[0] }));
    ok(st.open && st.ready && st.ids > 0 && st.tot === st.least, 'its press opens the smallest release, waiting for Begin: ' + J(st));
    await p.click('#relqrgo');
    await p.waitForFunction(() => CURP.achieve.marks.some(x => x.k === 'mark:released'), null, { timeout: 60000 }).catch(() => {});
    const rl = await p.evaluate(() => ({ m: CURP.achieve.marks.filter(x => x.k === 'mark:released').length, open: RUN.open, saved: JSON.parse(localStorage.getItem('source.profiles')).some(x => x.id === CURP.id && x.achieve.marks.some(y => y.k === 'mark:released')), entry: (rcptOf(CURP.id, false)[0] || {}).entry === CURP.story.entries[0].t, card: !!document.getElementById('fst') }));
    ok(rl.m === 1 && rl.saved && rl.entry, 'First release is written with the release, and the receipt names the story: ' + J(rl));
    ok(rl.open && !rl.card, 'the card waits while the person rests');
    await p.evaluate(() => { relClose(); HUB.armed = null; });
    c = await card(p); ok(c && c.got === 'First release' && c.head === 'Pick one small act' && c.go === 'Pick one', 'then First release, and an act is next: ' + J(c && c.text)); form(c, 'first release'); await shot(p, '2-first-release');
    await p.click('#fstgo'); await p.waitForSelector('#rit9pop', { timeout: 4000 }).catch(() => {});
    const pop = await p.evaluate(() => ({ tab: S.tab === TABREAL(TAB.RITUAL), nm: (document.getElementById('ritname') || {}).value, day: document.querySelectorAll('#rit9pop .r9-day.r9-on').length }));
    ok(pop.tab && pop.nm && pop.day === 7, 'the act is offered, named, for every day: ' + J(pop)); await shot(p, '3-pick');
    await p.click('#rit9pop .r9-add'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => [0, 1, 2, 6].every(d => ritPlans().some(x => ritCovers(x, ritToday0() + d)))), 'it is there today, tomorrow and all week');
    c = await card(p); ok(c && c.head === pop.nm && c.go === 'I did it', 'picked, the act itself is on the card with its one press: ' + J(c && c.text)); form(c, 'the act'); await shot(p, '4-act');
    ok(await p.evaluate(() => !CURP.achieve.marks.some(x => x.k === 'mark:first')), 'nothing is awarded for picking');
    await p.click('#fstgo');
    c = await card(p); ok(c && c.got === 'First run' && c.head === 'Your avatar' && c.go === 'See it', 'done: First run, and the avatar: ' + J(c && c.text)); form(c, 'first run', true); await shot(p, '5-first-run');

    g('FAR SIDE at ' + w);
    const f = await p.evaluate(() => { const P = pointsRead(CURP, Date.now()), av = avatarTimeline(CURP, Date.now()), ad = CURP.meter.firsts.filter(x => /^addr:/.test(x.k)).length;
      return { marks: ['told', 'released', 'first'].map(k => CURP.achieve.marks.filter(x => x.k === 'mark:' + k && x.at).length), P, ad, due: P.due, disk: JSON.parse(localStorage.getItem('source.profiles')).filter(x => x.id === CURP.id)[0].achieve.marks.length === CURP.achieve.marks.length,
        run: av.some(x => x.type === 'mark' && x.id === 'first'), rel: av.filter(x => x.type === 'first' && /^addr:/.test(x.id)).length, whole: wholeOf(CURP, Date.now()),
        brief: (srcPersonBriefNow({}, 'hello', null) || {}).sure || '', ach: achRows().filter(t => ['mark:told', 'mark:released', 'mark:first'].indexOf(t.id) >= 0).map(t => t.state), said: hubAchieved().say, got: hubAchieved().facts.earned }; });
    ok(J(f.marks) === '[1,1,1]' && f.disk, 'three awards, once each, on the disk: ' + J(f.marks));
    ok(f.ad > 0 && f.P.n === 2 + f.ad && f.P.by['address.first'] === f.ad && f.due === 0, 'points are a story day, a ritual day and one a place: ' + J([f.P, f.ad]));
    ok(f.run && f.rel === f.ad && f.whole.reason === 'read' && f.whole.n.D === 1 && f.whole.n.R > 0, 'the avatar reads the release and the act: ' + J(f.whole));
    ok(/not new here/.test(f.brief), 'CQ\'s notes know the turn is closed');
    /* CQ names three of what is earned and counts the rest (stkSayList), so all
       three are looked for in what it holds, and the line is checked against that:
       a fourth award, Five addresses, is earned here since the ladder was filled */
    const rest = f.got.length - 3, line = 'You have earned ' + (rest > 0 ? f.got.slice(0, 3).join(', ') + ' and ' + rest + ' more' : f.got.slice(0, -1).join(', ') + ' and ' + f.got.slice(-1)) + '.';
    ok(f.ach.join() === 'earned,earned,earned' && ['First story', 'First release', 'First run'].every(n => f.got.indexOf(n) >= 0) && f.said === line, 'the Achievements page and CQ read all three: ' + J([f.said, f.got]));
    await p.click('#fstgo'); ok(await p.evaluate(() => S.tab === TABREAL(TAB.INTAKE)), 'its press opens the avatar'); await p.waitForTimeout(400); await shot(p, '6-avatar');
    const im = await p.evaluate(() => { const a = pExport(), q = pImport(a); pSave(); return { c: firstClosed(q), n: ['told', 'released', 'first'].map(k => q.achieve.marks.filter(x => x.k === 'mark:' + k).length) }; });
    ok(im.c && J(im.n) === '[1,1,1]', 'out and back in: the same three ' + J(im)); await none(p, 'and nothing is announced again');
    await p.evaluate(t => { setTab(TAB.STORY); }, T); await tell(p, 'My sister rang and I felt guilty.'); await none(p, 'a second story draws no card');
    await load(p); await none(p, 'nor does a reload');
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close();
  }

  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    g('THE WALK OF 24 DECEMBER at ' + w + ': a typed story, the release mark, the smallest size, Begin by hand, Done'); const p = await open(w, h);
    await none(p, 'no card before they start'); await p.click('#stkey'); await p.waitForTimeout(700); ok(!await p.$('#fst'), 'and none as they start to type');
    await p.fill('#hubline', T); await p.press('#hubline', 'Enter'); await p.waitForFunction(() => /My boss/.test(ST_TEXT), null, { timeout: 20000 }).catch(() => {});
    await p.waitForTimeout(500);
    /* CHANGED 31 December (tests/fivebuttons.js): the first release press asks, and the yes takes the story just told */
    const a = await p.evaluate(() => { hubTap('release'); hubTry('yes'); const x = HUB.log.slice(-1)[0].line; hubTry(String(CQ_SIZES[0])); return { x, ids: RUN.qrReady && RUN.qrReady.ids, text: RUN.qrReady && RUN.qrReady.text, y: HUB.log.slice(-1)[0].line }; });
    ok(!/named nothing/.test(a.x) && /My boss shouted/.test(a.text || '') && /keep your story first/.test(a.y), 'the release is about the story just told, and says it will be kept: ' + J(a));
    /* read slowly: past the ninety seconds a spoken yes has */
    await p.evaluate(() => { HUB.armed.at -= 200000; }); await p.click('#relqrgo');
    const k = await p.evaluate(() => ({ n: CURP.story.entries.length, going: !!(RUN.qrReady && RUN.qrReady.going) || RUN.phase, told: CURP.achieve.marks.some(x => x.k === 'mark:told' && x.at) }));
    ok(k.n === 1 && k.told, 'Begin keeps the story and First story lands: ' + J(k));
    await p.waitForFunction(() => rcptOf(CURP.id, false).length, null, { timeout: 60000 }).catch(() => {});
    const r = await p.evaluate(() => { const L = rcptOf(CURP.id, false); return { n: L.length, tie: !!L[0] && L[0].entry === CURP.story.entries[0].t, rel: CURP.achieve.marks.some(x => x.k === 'mark:released' && x.at) }; });
    ok(r.n === 1 && r.tie && r.rel, 'one receipt, naming that story, and First release: ' + J(r));
    await p.evaluate(() => relClose()); const c = await card(p, 3000);
    ok(c && c.got === 'First story,First release' && c.why === 'You told your first story and finished your first release.' && c.go === 'Pick one' && c.sym.length === 4 && c.r.h < 420, 'an ending that shows both and the next step: ' + J(c && c.text));
    const pt = await p.evaluate(() => pointsRead(CURP, Date.now()).n); ok(c && pt > 1 && c.text.indexOf(pt + ' points') > 0, 'and the points the record holds: ' + pt);
    /* the notice that the record lives in this browser arrives after the card, and took the card up over the bar on a phone */
    await p.waitForFunction(() => { const k = document.getElementById('keepline'); return k && k.offsetHeight; }, null, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(900);
    /* on a narrow screen it is a block in the page under the figure, so it is brought to it */
    if (w < 901) await p.evaluate(() => { const x = document.getElementById('fst'); if (x) x.scrollIntoView({ block: 'nearest', behavior: 'instant' }); });
    const e2 = await card(p); ok(e2 && e2.near.some(x => x[0] === 'notice') && e2.r.y >= 12 && e2.r.y + e2.r.h <= e2.vh - 12, 'the ending stays in sight once the notice is up: ' + J(e2 && e2.r)); if (e2) stand(e2, 'the ending at ' + w);
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, '7-ending-' + w + '.png') });
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close();
  }
  { g('ARRIVAL'); for (const [w, h] of [[1440, 900], [390, 844]]) { const p = await open(w, h); await p.waitForTimeout(6000);
      ok(!await p.$('#fst,.rvp,[data-rv]'), w + ': a new person lands on SeaQ with no card, six seconds on');
      await tell(p, T); await p.waitForTimeout(1500); ok(!await p.$('#fst,.rvp,[data-rv]'), w + ': and none after their first story');
      ok(!!await card(p), w + ': it is on the next page'); await p.click('#fstx'); await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.evaluate(() => { setTab(TAB.RITUAL); }); await none(p, 'closed, it does not come back in the same visit'); await p.cx.close(); } }
  { const p = await open(1600, 1000);
    const t = await p.evaluate(() => { LOGIN.open = true; TUT.armed = true; TUT.tries = 100; const st = window.setTimeout; window.setTimeout = () => 0; const seen = tutSeen; tutSeen = () => false; for (let i = 0; i < 5; i++) tutTry(); const r = { armed: TUT.armed, tries: TUT.tries }; window.setTimeout = st; tutSeen = seen; TUT.armed = false; LOGIN.open = false; return r; });
    ok(t.armed && t.tries === 100, 'the sign up card does not spend the tutorial\'s minute: ' + J(t)); await p.cx.close(); }

  g('SILENCE');
  { const p = await open(1600, 1000, { reducedMotion: 'reduce' });
    await p.evaluate(() => { window.SET = STORE.set; STORE.set = function () { throw new Error('full'); }; });
    const r = await tell(p, T); ok(r.saved === false, 'the browser refuses the story'); await p.waitForTimeout(1500); ok(await p.evaluate(() => { const e = document.querySelector('#fst .fst-sym'); return !e || e.textContent !== 'First story' || document.querySelector('#fst .fst-h').textContent === 'Tell your first story'; }), 'and no achievement is shown');
    await p.evaluate(() => { STORE.set = window.SET; }); await p.evaluate(() => stCommit());
    const c = await card(p); ok(c && c.got === 'First story' && c.go === 'Release it', 'kept on the second press, it is'); ok(c && /^0s/.test(c.tr) && c.anim === 'none', 'with no movement under reduced motion: ' + J(c && [c.tr, c.anim]));
    /* the next step is asked again at the press */
    await p.evaluate(() => { fsClose(); setTab(TAB.STORY); }); await p.cx.close(); }
  { const p = await open(1600, 1000);
    await p.evaluate(() => { const was = srcSafe; srcSafe = t => /held entry/.test(String(t)) || was(t); }); const r = await tell(p, 'This is a held entry.');
    ok(r.saved && await p.evaluate(() => CURP.achieve.marks.some(x => x.k === 'mark:told')), 'a held entry is kept, and is on the ladder'); await none(p, 'and is not cheered'); await p.cx.close(); }
  { const p = await open(1600, 1000); await p.evaluate(() => { loadP(2); render(); }); ok(await p.evaluate(() => showOnly() && !fsGo('release') && !RUN.open && firstNext(CURP) === null), 'a worked example has no next step and no way to one');
    await none(p, 'and no card'); await p.cx.close(); }
  { const p = await open(1600, 1000); await tell(p, 'The bus was late.'); const c = await card(p); const k = await p.evaluate(() => qpgIds('The bus was late.').length);
    ok(k > 0 || (c && c.go === 'Tell it'), 'a story with nothing in it to release is not sent to an empty release: ' + J([k, c && c.text])); await p.cx.close(); }
  await browser.close();
}

(async () => {
  headless();
  if (typeof E.firstRead === 'function' || process.env.FS_PAGE) await page();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); console.log('\n' + (n - fails.length) + ' passed, ' + (fails.length + 1) + ' failed'); process.exit(1); });
