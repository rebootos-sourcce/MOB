#!/usr/bin/env node
/* ============================================================
   THE SIGNAL TEST AND THE OBSERVER TEST, 24 December.
   node tests/firsttests.js

   The owner: "I think I want to bring in the signal test and the observer
   test again as parts of the avatar. Onboarding". The design is the two
   tests' section of FIRST-SESSION.md, and the record is SIG, OBS and 0s in
   TASKS.md.

   HEADLESS, on engine.js:
   DATA        every line is his, with where it is recorded, or is marked a
               sample; no word but yes and no; no list to pick from
   WALK        start, tick, step, pause, resume; ten beats at three seconds;
               each breath out longer than the last; a slow frame loses nothing
   SWITCH      with samples off each test still runs from start to finish and
               shows none of them
   KEPT        a finish writes one dated row and no answer, once; it passes
               the profile boundary, an export and an import
   BOOKMARK    left, picked up, skipped and forgotten, on the device only
   CQ          the brief says whether each was done and nothing else

   28 December: his new words replaced both tests' lines, two presses under the
   Avatar in the left menu start them, "I felt nothing" offers a repeat and
   keeps no date, and SeaQ walks either from the Story page by voice.

   IN THE PAGE, real Chromium, 1440 and 390:
   OPENS       the signal test opens the Avatar once, never on an example
   DRIVES      both tests, press by press, by keyboard, one thing at a time
   LEAVE       Escape at every step, and a reload picks it up there
   REFUSED     a save the browser refuses is said, and nothing is claimed
   RELEASE     the observer test stands before the first release, starts it,
               and never stands before a second
   RING        the setup ring counts each test off the record
   MOTION      reduced motion moves nothing and still shows the pace

   CHECKED RED FIRST against trunk 2e3b382cd: neither test exists there.

        NODE_PATH=<playwright> node tests/firsttests.js
        ATUNED_FILE=other.html ENGINE=other.js node tests/firsttests.js
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const ROOT = path.resolve(__dirname, '..');
const APP = path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html'));
const SRC = fs.readFileSync(path.resolve(ROOT, process.env.ENGINE || 'engine.js'), 'utf8');
const URL = 'file://' + APP + '?dev=1&firsttests=1';
const SHOTS = process.env.SHOTS || '';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
function done() {
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log(fails.join('\n')); process.exit(1); } }

function engine(off) {
  const ctx = { module: { exports: {} }, console };
  vm.createContext(ctx); vm.runInContext(SRC, ctx, { filename: 'engine.js' });
  if (off) vm.runInContext('var QUEST_PLACEHOLDER_ON=false;', ctx);
  const store = {};
  const E = ctx.module.exports;
  E.bindStore(k => (k in store ? store[k] : null), (k, v) => { store[k] = String(v); }, k => { delete store[k]; });
  return { E, store, ctx, run: s => vm.runInContext(s, ctx) };
}

function headless() {
  const { E, store, run } = engine();
  g('DATA');
  ok(!!E.FT_TESTS && E.FT_ORDER.join() === 'signal,observer', 'both tests are in the engine, the signal test first');
  if (!E.FT_TESTS) return false;
  const lines = Object.keys(E.FT_LINES).map(k => E.FT_LINES[k]);
  ok(lines.every(l => l.t && (!!l.from !== (l.placeholder === true))), 'every line is either cited or marked a sample, never both and never neither');
  const tasks = fs.readFileSync(path.join(ROOT, 'TASKS.md'), 'utf8');
  const flat = tasks.replace(/\s+/g, ' ');
  ok(/^## SIG28\. The signal test and observer test, his words of 28 December/m.test(tasks) && lines.every(l => l.from === 'SIG28' || l.from === 'SIG29') && /^## SIG29\. The first secret door/m.test(tasks), 'every line is cited to his words of 28 December, and the record is there');
  ['how sensitive you are to feeling the charge of emotion run through your body', 'What did you feel, and where did you feel it?', 'slowly backing through each one as a level of awareness', 'Until we have reached our core'].forEach(w => {
    const spoken = E.FT_ORDER.map(k => E.FT_TESTS[k].steps.map(s => s.say.join(' ')).join(' ')).join(' ').replace(/\u2019/g, "'");
    ok(flat.includes(w) && spoken.replace(/\s+/g, ' ').toLowerCase().includes(w.toLowerCase()), 'his typed words are spoken as typed: ' + w); });
  const all = lines.map(l => l.t).join(' ').toLowerCase();
  ok(!/heart|belly|stomach|solar|crown|root|sacral|doctor|safe\b|anxi|fear|happy|heal/.test(all), 'no place but the top of the chest he names, no charged word, no doctor, no health claim');
  ok(!lines.some(l => /—|\u2013|\b112\b/.test(l.t)), 'no em dash and no bare count');
  E.FT_ORDER.forEach(k => { const T = E.FT_TESTS[k];
    const sp = T.steps.concat(T.again ? [T.again] : []).map(s => s.say).flat();
    ok(sp.length && sp.every(l => l && l.length <= 600 && !/\u2014|\u2013|\b112\b|colour/.test(l)), T.nm + ': every step has words to speak, each short enough for one request');
    ok(T.steps.every(s => E.FT_LINES[s.h] && (!s.cue || E.FT_LINES[s.cue])), T.nm + ': every step names lines that exist');
    ok(!!E.unpackOf(T.gloss), T.nm + ': its symbol has a meaning to hover');
    ok(T.steps[0].kind === 'open' && T.steps[T.steps.length - 1].kind === 'end' && !E.FT_LINES[T.steps[0].h].placeholder && !E.FT_LINES[T.steps[T.steps.length - 1].h].placeholder, T.nm + ': it opens and ends on his words'); });
  ok(E.FT_TESTS.observer.steps.map(s => s.k).join() === 'open,quiet,breaths,sound,listen,smell,scent,both,think,change,camera,pure,lens,end', 'the observer walks in his order: settle, breathe, hear, smell, both, a thought, the observer');
  ok(E.FT_TESTS.signal.steps.map(s => s.k).join() === 'open,sit,breaths,chest,yes,yesfeel,no,nofeel,ask,end', 'the signal test in his order: sit, breathe, chest, yes, pause, no, the question');

  g('WALK');
  const st = (k, s) => E.FT_TESTS[k].steps.filter(x => x.k === s)[0];
  ['yes', 'no'].forEach(w => ok(st('signal', w).n === 10 && E.ftBeatMs(st('signal', w), 0) === 3000, 'think ' + w + ' is ten, one every three seconds'));
  const br = [...Array(8)].map((_, i) => E.ftBeatMs(st('signal', 'breaths'), i));
  ok(st('signal', 'breaths').n === 8 && br.every((x, i) => !i || x > br[i - 1]), 'eight breaths and each is longer than the last: ' + br[0] + ' to ' + br[7]);
  ok(st('signal', 'yesfeel').ms === 8000, 'about eight seconds between yes and no');
  const tm = E.FT_ORDER.map(k => E.ftTotalMs(k) / 1000);
  ok(tm[0] > 120 && tm[0] <= 180 && tm[1] > 180 && tm[1] <= 240, 'under three minutes for the first and under four for the second: ' + tm.join(', '));
  let r = E.ftStart('signal');
  ok(E.ftTick(r, 60000) === r || E.ftTick(r, 60000).s === 'open', 'nothing starts until Begin');
  ok(E.ftStart('nope') === null && E.ftStart('constructor') === null, 'a test nobody wrote does not start');
  r = E.ftStep(r); const was = JSON.stringify(r), r2 = E.ftTick(r, 3100);
  ok(JSON.stringify(r) === was && r2 !== r, 'a tick answers a new run and leaves the one it was handed');
  ok(E.ftBreathOut(r2) && !E.ftBreathOut(r), 'a breath turns from in to out');
  const p = E.ftPause(r2);
  ok(p.p && E.ftTick(p, 9999) === p && !E.ftResume(p).p && E.ftResume(p).e === r2.e, 'paused, time does not pass, and resumed it carries on from there');
  /* the whole of each test, in 100 ms frames and in one lump */
  E.FT_ORDER.forEach(k => {
    const seen = []; let q = E.ftStep(E.ftStart(k)), t = 0;
    while (E.ftStepOf(q).kind !== 'end' && t < 4000) { if (seen[seen.length - 1] !== q.s) seen.push(q.s); if (E.ftStepOf(q).kind === 'ask') q = E.ftStep(q); else { q = E.ftTick(q, 100); t++; } }
    ok(q.s === 'end' && t * 100 === E.ftTotalMs(k), k + ' runs to its end by the clock in exactly its own length: ' + t / 10 + ' s');
    ok(seen.join() === E.ftSteps(k).slice(1, -1).map(s => s.k).join(), k + ' passes through every step, in order');
    ok(E.ftStep(q) === q, k + ' has nothing after its end');
    ok(E.ftNothing(E.ftStart(k)).s === 'open', k + ': nothing felt only counts at the question');
    const lump = E.ftTick(E.ftStep(E.ftStart(k)), 1e7);
    ok(lump.s === (k === 'signal' ? 'ask' : 'end'), k + ': one long gap crosses the steps and stops where a person is asked'); });

  g('NOTHING FELT, and asked for by voice');
  { let q = E.ftTick(E.ftStep(E.ftStart('signal')), 1e7); const no = E.ftNothing(q);
    ok(no.s === 'again' && E.ftStepOf(no).kind === 'again' && !E.ftSteps('signal').some(s => s.k === 'again'), 'nothing felt goes off the path, to the offer to repeat');
    ok(E.ftPlace('z', no) && E.ftPick('z', 'signal').s === 'open', 'and no place is kept there: it starts over');
    ['run the signal test', 'start the signal test', 'signal test', 'can you run the signal test please', 'take me through the observer mode', 'observer mode', 'do the observer test with me'].forEach(t =>
      ok(E.ftSayAsk(t) === (/signal/.test(t) ? 'signal' : 'observer'), 'asks for it: ' + t));
    ['what is the signal test', 'i failed a test', 'the observer in me was tired', 'run a release'].forEach(t => ok(E.ftSayAsk(t) === '', 'does not: ' + t));
    ['we will begin', "ok we'll begin", "i'm ready"].forEach(t => ok(E.ftSayBegin(t), 'the word: ' + t));
    ok(!E.ftSayBegin('i will not begin'), 'and not a sentence with it inside');
    ['nothing', 'i felt nothing', 'no', "i didn't feel anything", 'honestly nothing at all'].forEach(t => ok(E.ftSayNone(t), 'nothing felt: ' + t));
    ['nothing in my head but my chest went tight', 'a warmth in my chest', 'i felt it in my throat'].forEach(t => ok(!E.ftSayNone(t), 'something felt: ' + t)); }

  g('SWITCH: the samples off');
  ok(lines.every(l => !l.placeholder) && run('QUEST_PLACEHOLDER_ON') === false, 'no line is a sample and the switch is off as shipped');
  E.FT_ORDER.forEach(k => ok(E.ftSteps(k).length === E.FT_TESTS[k].steps.length && E.ftSteps(k).every(s => E.ftLine(s.h) && (!s.cue || E.ftLine(s.cue))), k + ' runs whole with the switch off'));
  /* the switch itself, on lines marked as samples here and nowhere else */
  const off = engine(true).E, mark = v => [E, off].forEach(x => ['chest', 'differ', 'quiet', 'camera'].forEach(k => { const l = x.FT_LINES[k]; if (v) l.placeholder = true; else delete l.placeholder; }));
  mark(true); run('QUEST_PLACEHOLDER_ON=true');
  E.FT_ORDER.forEach(k => {
    const S = off.ftSteps(k), txt = S.map(s => [off.ftLine(s.h), off.ftLine(s.cue)]).flat().filter(Boolean);
    const sam = lines.filter(l => l.placeholder).map(l => l.t);
    ok(!txt.some(t => sam.includes(t)), k + ' shows no sample');
    ok(S[0].kind === 'open' && S[S.length - 1].kind === 'end' && S.length > 5, k + ' still runs from start to finish, ' + S.length + ' steps');
    ok(E.ftSteps(k).length > S.length, k + ' has samples showing while it is on'); });
  ok(off.ftTick(off.ftStep(off.ftStart('signal')), 1e7).s === 'ask', 'and it still stops at the question');
  mark(false); run('QUEST_PLACEHOLDER_ON=false');

  g('KEPT: a date and nothing else');
  const T0 = '2026-12-24T09:00:00.000Z', p0 = E.blankProfile('Ana');
  ok(E.ftDone(p0.practice, 'signal') === null && E.ftState(p0, 'signal') === 'pending', 'a new person has done neither');
  const f = E.ftFinish(p0.practice || null, 'signal', T0);
  ok(f.ok && f.at === T0 && E.ftDone(f.P, 'signal') === T0 && E.ftDone(f.P, 'observer') === null, 'finished, the date is there for that test and not the other');
  const row = f.P.evidence.filter(e => e.metric === 'signal_test')[0] || {};
  const carries = Object.keys(row).filter(k => { const v = row[k]; return v !== null && !(Array.isArray(v) && !v.length) && v !== ''; });
  ok(['value', 'notes', 'context', 'pattern_id', 'before', 'after', 'confidence', 'story_t'].every(k => row[k] === null || row[k] === undefined) && !(row.addrs || []).length, 'the row holds no answer, no words and no place: ' + carries.join(', '));
  const f2 = E.ftFinish(f.P, 'signal', '2027-01-01T00:00:00.000Z');
  ok(f2.ok && f2.again && f2.P === f.P && f2.at === T0, 'done again it keeps the first date and writes no second row');
  ok(!E.ftFinish(null, 'nope').ok, 'a test nobody wrote is refused by name');
  p0.practice = f.P;
  const back = E.validateProfile(JSON.parse(JSON.stringify(p0)));
  ok(back.ok && E.ftDone(back.profile.practice, 'signal') === T0, 'it passes the profile boundary, so an import carries it' + (back.ok ? '' : ': ' + back.errs));
  ok((E.practiceTraceIntents(f.P) || []).length === 0, 'it is no edge in the graph');

  g('BOOKMARK: on the device');
  let q = E.ftStep(E.ftStep(E.ftStart('signal')));
  ok(E.ftPlace('a', q) && E.ftPick('a', 'signal').s === 'breaths' && E.ftState({ id: 'a' }, 'signal') === 'part', 'left at a step, it is picked up at that step');
  q = E.ftTick(E.ftStep(E.ftStep(E.ftStart('signal'))), E.ftBeatMs(st('signal', 'breaths'), 0) + 2000); E.ftPlace('a', q);
  ok(E.ftPick('a', 'signal').b === 1 && E.ftPick('a', 'signal').e === 0, 'inside a count it comes back at the start of the same breath');
  ok(E.ftPick('b', 'signal').s === 'open', 'and one person’s place is not another’s');
  store[E.FT_KEY] = JSON.stringify({ a: { signal: { s: 'gone', b: 0 } } }); ok(E.ftPick('a', 'signal').s === 'open', 'a step that no longer exists starts over');
  store[E.FT_KEY] = '{broken'; ok(E.ftPick('a', 'signal').s === 'open' && E.ftState({ id: 'a' }, 'signal') === 'pending', 'a store that cannot be read starts over and throws nothing');
  ok(E.ftAbandon('a', 'signal') && E.ftState({ id: 'a' }, 'signal') === 'passed' && E.ftPick('a', 'signal').s === 'open', 'skipped is remembered, and it can still be run');
  ok(E.ftWaiting({ id: 'a' }).join() === 'observer', 'and the ring does not count a skipped test');
  E.ftForget('a'); ok(!(JSON.parse(store[E.FT_KEY] || '{}').a), 'forgotten with the profile');
  ok(!Object.keys(E.blankProfile('x')).some(k => /test/i.test(k)), 'no field was added to the record');

  g('BEFORE A FIRST RELEASE');
  ok(E.ftObserverDue({ id: 'c', meter: { lines: 0, unique: [] } }), 'due while nothing has been released');
  ok(!E.ftObserverDue({ id: 'c', meter: { lines: 4 } }) && !E.ftObserverDue({ id: 'c', meter: { unique: ['1:rel:0'] } }), 'never after a release');
  ok(!E.ftObserverDue({ id: 'c', practice: E.ftFinish(null, 'observer', T0).P }), 'never once it is done');
  ok(!E.ftObserverDue(null), 'and never with no record');

  g('CQ is told whether each was done');
  const who = { names: [], emails: [], ids: [] };
  ok(E.ftBrief(p0) === 'Signal test done, Observer test not done', 'the words: ' + E.ftBrief(p0));
  const b = E.srcPersonBrief({ cq: 50, band: 'x', tests: E.ftBrief(p0) }, who), part = b.parts.filter(x => x.k === 'tests')[0];
  ok(part && part.g === 'rec' && b.text.includes('From their record:') && b.text.includes('Signal test done, Observer test not done.'), 'and it rides with what is measured on the record');
  ok(!E.srcPersonBrief({ cq: 50, band: 'x' }, who).text.includes('test'), 'with nothing handed over nothing is said');
  return true;
}

const booted = p => p.waitForFunction(() => typeof isBooted === 'function' && isBooted(), null, { timeout: 30000 });
async function fresh(browser, w, h, o) {
  const cx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: o && o.reduced ? 'reduce' : 'no-preference' });
  const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  await p.goto(URL, { waitUntil: 'load' }); await booted(p); await hook(p); return p; }
const hook = p => p.evaluate(() => { window.__st = []; const so = status; status = function (m, k) { window.__st.push([String(m || ''), k || '']); return so.apply(this, arguments); }; });
const said = p => p.evaluate(() => window.__st);
const toAvatar = p => p.evaluate(() => setTab(TAB.INTAKE));
/* the test opens only when asked (SIG29), so a card walk asks */
/* CHANGED 1 January 2027: the two tests stand under Refine CQ in the left menu, and the marks on the figure are gone. toMenu
   brings that tile up; the press on a test is the same press the mark was. */
const toMenu = p => p.evaluate(() => { const t = document.querySelector('#avrail [data-avtile="questions"]'); if (t.getAttribute('aria-pressed') !== 'true') t.click(); });
const openSig = async p => { await toAvatar(p); await p.evaluate(() => ftOpen('signal')); return up(p); };
const up = p => p.waitForSelector('#ft', { timeout: 5000 }).then(() => true, () => false);
const card = p => p.evaluate(() => { const e = document.getElementById('ft'); if (!e) return null;
  const R = x => { const r = x.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; };
  return { step: e.getAttribute('data-step'), h: (e.querySelector('.ft-h') || {}).textContent, cue: (e.querySelector('.ft-cue') || {}).textContent || '',
    btn: [...e.querySelectorAll('button')].map(b => Object.assign(R(b), { a: b.getAttribute('data-fta'), t: b.textContent || b.getAttribute('aria-label') })),
    ring: R(e.querySelector('.ft-ring')), tip: e.querySelector('.ft-ring').getAttribute('data-tip') || '', tab: e.querySelector('.ft-ring').getAttribute('tabindex'),
    on: e.querySelectorAll('.ft-dots i.on').length, over: e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1,
    fill: [...e.querySelectorAll('svg')].every(s => getComputedStyle(s).fill === 'none'), focus: !!document.activeElement.closest('#ft'),
    heads: e.querySelectorAll('h2').length, p: e.querySelectorAll('p').length, b: FTU.run.b, paused: FTU.run.p }; });
/* time, handed to the page's own beat in the frames it accepts */
const pass = (p, ms) => p.evaluate(ms => { for (let t = 0; t < ms && FTU.open; t += 1000) { FTU.at = Date.now() - 1000; ftBeat(); } }, ms);
const press = (p, a) => p.click(a === 'next' ? '#ft [data-fta="next"],#ft [data-fta="begin"]' : '#ft [data-fta="' + a + '"]');
const rec = p => p.evaluate(() => { const l = JSON.parse(STORE.get(PKEY) || '[]'), me = l.filter(x => x.id === CURP.id)[0] || {}; return { s: ftDone(me.practice, 'signal'), o: ftDone(me.practice, 'observer') }; });

(async () => {
  const built = headless();
  g('IN THE PAGE');
  const has = /function ftOpen\(/.test(fs.readFileSync(APP, 'utf8'));
  ok(has, 'the page carries the player');
  if (!built || !has) return done();
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }); guardBrowser(browser);

  for (const [w, h] of [[1440, 900], [1280, 720], [390, 844]]) {
    g('THE LEFT MENU, at ' + w);
    const p = await fresh(browser, w, h, { seen: true }); await p.evaluate(() => { localStorage.setItem(AVS_ARRIVED, '1'); }); await toAvatar(p); await toMenu(p); await p.waitForTimeout(900);
    const M = await p.evaluate(() => { const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, b: r.bottom, r: r.right }; };
      /* CHANGED 2 January 2027: the menu's top is the Field's one strip of tiles; .avr-tiles is a group inside it with no box */
      const g = document.querySelector('#avrail [data-avtest]').parentElement, t = document.querySelector('#avrail .avr-strip');
      return g && { g: R(g), t: R(t), b: [...g.querySelectorAll('[data-avtest]')].map(b => Object.assign(R(b), { k: b.dataset.avtest, t: b.textContent.trim(), ic: !!b.querySelector('svg'), tip: !!b.dataset.tip })),
        cut: [...g.querySelectorAll('[data-avtest]')].some(b => b.scrollWidth > b.clientWidth + 1 || b.querySelector('span').getClientRects()[0].height > 24) }; });
    ok(M && M.b.map(b => b.k).join() === 'signal,observer' && M.b.map(b => b.t).join() === 'Signal test,Observer test', 'two entries, the signal test first');
    if (!M) { await p.cx.close(); continue; }
    ok(M.b.every(b => b.ic && b.tip && b.h >= 44 && b.w >= 44) && !M.cut, 'symbol and name, a meaning on hover, 44 or more, each name on one line and nothing cut');
    ok(Math.abs(M.b[0].w - M.b[1].w) <= 1 && M.b[0].y === M.b[1].y && M.b[0].x >= M.t.x && M.b[1].r <= M.t.r + 1 && M.b[0].y > M.t.b, 'even, level, under the line, inside the menu\'s own edges');
    if (SHOTS) { await p.evaluate(() => document.querySelector('#avrail .avr-tiles').scrollIntoView({ block: 'center' })); await p.screenshot({ path: path.join(SHOTS, 'menu-' + w + '.png') }); }
    await p.click('#avrail [data-avtest="signal"]'); ok((await card(p)).step === 'open', 'a press opens the signal test');
    await press(p, 'next'); await press(p, 'next'); await p.keyboard.press('Escape');
    await p.click('#avrail [data-avtest="signal"]'); ok((await card(p)).step === 'breaths', 'and a press picks it up where it was left');
    await p.keyboard.press('Escape');
    await p.click('#avrail [data-avtest="observer"]'); ok((await card(p)).h === 'Welcome to the observer mode', 'the other opens the observer test');
    await p.keyboard.press('Escape');
    await p.evaluate(() => { showMark(CURP); renderAvatar(); });
    ok(!(await p.$('#avrail [data-avtest]')), 'a worked example has neither');
    ok(!p.errs.length, 'no page error ' + p.errs.join(' | ')); await p.cx.close();
  }

  g('I FELT NOTHING offers to repeat and keeps no date');
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const p = await fresh(browser, w, h); await openSig(p);
    for (let i = 0; i < 8; i++) await press(p, 'next');
    let c = await card(p);
    ok(c.step === 'ask' && c.h === 'What did you feel, and where did you feel it?' && c.btn.map(b => b.t).includes('I felt nothing'), 'the question, with a way to say nothing');
    await press(p, 'nothing'); c = await card(p);
    ok(c.step === 'again' && c.h === 'Then we will repeat this' && c.btn.map(b => b.t).join().endsWith('Repeat,Not now') && !c.over, 'it offers to repeat: ' + c.btn.map(b => b.t).join());
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'signal-again-' + w + '.png') });
    await press(p, 'repeat'); ok((await card(p)).step === 'sit', 'Repeat goes back to the sitting down');
    for (let i = 0; i < 7; i++) await press(p, 'next'); await press(p, 'nothing'); await press(p, 'done');
    ok(!(await p.$('#ft')) && !(await rec(p)).s && await p.evaluate(() => ftState(CURP, 'signal')) === 'pending', 'Not now closes it, and nothing says it was done');
    await p.cx.close();
  }

  g('SeaQ WALKS IT ON THE STORY PAGE, by voice, nothing drawn');
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const p = await fresh(browser, w, h);
    await p.evaluate(() => { localStorage.setItem(AVS_ARRIVED, '1'); setTab(TAB.STORY); ST_TEXT = ''; srcFresh(); render();
      window.SAID = []; window.srcVoiceWhyNot = () => ''; window.stSrcSpeak = (l, o) => { SAID.push(String(l)); setTimeout(() => o && o.onEnd && o.onEnd(true, 'played'), 10); return true; };
      FTV_GAP = 10; FT_TESTS.signal.steps.concat(FT_TESTS.observer.steps).forEach(s => { if (s.ms) s.ms = 20; }); FT_BREATH.in_ = 2; FT_BREATH.out = 2; FT_BREATH.more = 0; });
    const say = t => p.evaluate(t => hubTry(t), t);
    const at = () => p.evaluate(() => FTV && FTV.run.s);
    const to = s => p.waitForFunction(s => FTV && FTV.run.s === s && FTV.j >= ftStepOf(FTV.run).say.length - 0, s, { timeout: 15000 }).then(() => true, () => false);
    const heard = () => p.evaluate(() => SAID.join(' '));
    const mine = () => p.evaluate(() => JSON.stringify([ST_TEXT, SRC_CHAT, HUB.log, CURP.story, CURP.practice]));
    ok(await say('run the signal test') && await to('open'), 'asked, she starts');
    ok(/Welcome to the Signal test\./.test(await heard()) && /say: we will begin/.test(await heard()), 'she says the welcome and asks for the word');
    await p.waitForTimeout(500); ok(await at() === 'open', 'and waits for it');
    ok(!(await p.$('#ft')), 'no pop-up');
    await say('we will begin'); ok(await to('ask'), 'she walks to the question by herself');
    const all = await heard();
    ok(['comfortable place to sit', '8 deep breaths', 'top of your chest', 'Close your eyes', 'Think yes, ten times', 'think no, ten times', 'where did you feel it'].every(x => all.includes(x)), 'in his order and words');
    const before = await mine();
    ok(await say('a tight warm feeling in my chest'), 'the answer is taken');
    ok(await p.waitForFunction(() => !FTV, null, { timeout: 8000 }).then(() => true, () => false), 'and she finishes');
    ok((await rec(p)).s && /charge of emotions stored in the body/.test(await heard()), 'the date is kept and she says what it was');
    ok(!(await mine()).includes('tight warm'), 'what they felt is on no record, no talk and no log');
    await say('signal test'); await to('open'); await say('begin'); await to('ask');
    await say('i felt nothing'); ok(await to('again') && /until you can/.test(await heard()), 'nothing felt: she offers to repeat');
    await say('yes'); ok(await to('ask'), 'yes walks it again');
    await say('nothing'); await to('again'); await say('no'); ok(await at() === null, 'no ends it');
    await p.evaluate(() => { SAID.length = 0; });
    ok(await say('observer mode') && await to('open'), 'the observer the same way');
    await say('we will begin'); ok(await p.waitForFunction(() => !FTV, null, { timeout: 30000 }).then(() => true, () => false) && (await rec(p)).o, 'walked to its end, and the date is kept');
    const ob = await heard(); ok(['welcome to the observer mode', 'close your eyes', 'rain or a passing car', 'having a great day', 'perceive the perceiver', 'having a human experience'].every(x => ob.toLowerCase().includes(x)) && !/okay, come to/i.test(ob), 'his walkthrough, without the words he said to the helper');
    await say('observer mode'); await to('open'); ok(await say('stop') && await at() === null, 'stop ends it');
    await say('observer mode'); await to('open'); await p.evaluate(() => srcMicDoor('we will begin')); ok(await at() === 'quiet' || await at() !== 'open', 'the microphone door starts it too');
    ok(await say('pause') && await p.evaluate(() => FTV.paused), 'pause holds it'); await say('resume'); ok(!(await p.evaluate(() => FTV && FTV.paused)), 'resume goes on');
    await say('stop');
    await p.evaluate(() => { ftForget(CURP.id); CURP.practice = null; pSave(); window.__set = STORE.set; STORE.set = function (k, v) { if (k === PKEY) throw new Error('QuotaExceededError'); return window.__set(k, v); }; SAID.length = 0; });
    await say('observer mode'); await to('open'); await say('begin'); await p.waitForFunction(() => !FTV, null, { timeout: 30000 });
    ok(/That did not save/.test(await heard()) && !(await p.evaluate(() => ftDone(CURP.practice, 'observer'))), 'a refused save is said aloud and nothing is claimed');
    ok(!p.errs.length, 'no page error ' + p.errs.join(' | ')); await p.cx.close();
  }

  for (const [w, h] of [[1440, 900], [390, 844]]) {
    g('THE FIRST SECRET DOOR, at ' + w);
    const p = await fresh(browser, w, h);
    await p.evaluate(() => { window.SAID = []; window.MIC = 0; window.srcVoiceWhyNot = () => ''; window.stSrcSpeak = (l, o) => { SAID.push(String(l)); setTimeout(() => o && o.onEnd && o.onEnd(true, 'played'), 10); return true; };
      window.stMic = () => { MIC++; }; FTV_GAP = 10; FT_TESTS.signal.steps.forEach(s => { if (s.ms) s.ms = 20; }); FT_BREATH.in_ = 2; FT_BREATH.out = 2; FT_BREATH.more = 0;
      if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.KNOW); render(); });
    const ring = () => p.evaluate(async () => { await new Promise(r => setTimeout(r, 250)); questRingPaint(); const b = [...document.querySelectorAll('.sum-hello')].filter(x => x.getClientRects().length)[0];
      return b && { q: b.getAttribute('data-quest'), tip: b.getAttribute('data-tip'), sh: getComputedStyle(b).boxShadow }; });
    const to = s => p.waitForFunction(s => FTV && FTV.run.s === s && FTV.j >= ftStepOf(FTV.run).say.length, s, { timeout: 20000 }).then(() => true, () => false);
    ok(await p.evaluate(() => !ftDoorDue() && ftDoorOpen(false) === false), 'no door before the avatar is set up');
    ok((await ring() || {}).q !== 'door', 'and no ring');
    await p.evaluate(() => { CURP.avatar = Object.assign({}, CURP.avatar, { description: 'calm', shedDescription: 'worry' }); pSave(); render(); });
    let r = await ring();
    ok(r && r.q === 'door' && /47, 181, 132/.test(r.sh) && /first secret/i.test(r.tip), 'set up: one green ring, and it says what it is: ' + JSON.stringify(r));
    await toAvatar(p); r = await ring();
    ok(await p.evaluate(() => !document.body.classList.contains('avq-wait')) && (!r || r.q === 'door'), 'no red ring beside it on the Avatar');
    await p.evaluate(() => { setTab(TAB.STORY); render(); });
    ok(await p.waitForSelector('svg.sxr .sxr-hit[aria-label^="Your first secret"]', { state: 'attached', timeout: 15000 }).then(() => true, () => false), 'on Story the ring draws round SeaQ');
    ok(await p.evaluate(() => !document.querySelector('.sxp') && document.querySelector('svg.sxr circle').getAttribute('stroke') === '#2FB584' && !FTV), 'green, no panel, nothing started by itself');
    if (SHOTS) { await p.waitForTimeout(1900); await p.screenshot({ path: path.join(SHOTS, 'door-ring-' + w + '.png') }); }
    await p.evaluate(() => document.querySelector('svg.sxr .sxr-hit').dispatchEvent(new MouseEvent('click', { bubbles: true })));
    ok(await to('open') && await p.evaluate(() => /first layer/.test(SAID.join(' ')) && /neuroharmonics/.test(SAID.join(' ')) && !/neural harmonics/i.test(SAID.join(' '))), 'a press: SeaQ says the intro and starts the test');
    ok(await p.waitForFunction(() => MIC === 1, null, { timeout: 5000 }).then(() => true, () => false), 'and listens for the word, once');
    await p.evaluate(() => hubTry('stop'));
    for (const words of ['open my secret', 'Open my secret door.', 'show me my secret', 'open the secret']) {
      await p.evaluate(w => hubTry(w), words);
      ok(await p.evaluate(() => !!FTV && FTV.run.k === 'signal' && !FTV.mic), 'asked aloud: ' + words); await p.evaluate(() => hubTry('stop')); }
    await p.evaluate(() => { SAID.length = 0; hubTry('open my secret'); }); await to('open'); await p.evaluate(() => hubTry('we will begin')); await to('ask');
    await p.evaluate(() => hubTry('a warm tight feeling in my chest'));
    ok(await p.waitForFunction(() => !FTV && HUB.armed && HUB.armed.kind === 'ftrel', null, { timeout: 15000 }).then(() => true, () => false), 'walked to the end, the release is only offered');
    ok(await p.evaluate(() => /can help it go faster than saying the words alone\. Want to try one\?/.test(SAID.join(' ')) && !hubRunning() && !rcptOf(CURP.id, false).length), 'after the ruled line, and nothing is released');
    ok(await p.evaluate(() => !ftDoorDue() && !document.querySelector('svg.sxr .sxr-hit[aria-label^="Your first"]')) && (await ring() || {}).q !== 'door', 'the test done, the ring is gone');
    await p.evaluate(() => { SAID.length = 0; hubTry('yes'); });
    ok(await p.evaluate(() => !!HUB.set && HUB.set.k === 'rel' && /story/.test(SAID.join(' '))), 'a yes starts the release at its own first question: ' + await p.evaluate(() => SAID.join(' ')));
    ok(await p.evaluate(() => { HUB.set = null; const d = ftDoorOpen(false); return d === false; }), 'and the door is not offered twice');
    ok(!p.errs.length, 'no page error ' + p.errs.join(' | ')); await p.cx.close();
  }

  for (const [w, h] of [[1440, 900], [390, 844]]) {
    g('OPENS AND DRIVES, the signal test at ' + w);
    const p = await fresh(browser, w, h);
    await toAvatar(p); await p.waitForTimeout(1500);
    ok(!(await p.$('#ft')), 'the Avatar page opens nothing by itself');
    ok(await openSig(p), 'asked, the card opens');
    let c = await card(p);
    ok(c && c.step === 'open' && c.h === 'Welcome to the Signal test' && !(await p.$('#avpop')), 'on its first card, with no other pop-up');
    /* the name carries its meaning, and the meaning is in front of the sheet: it opened behind it, at 60 under 93 */
    if (w < 600) await p.click('#ft .ft-h'); else await p.hover('#ft .ft-h'); await p.waitForTimeout(900);
    ok(await p.evaluate(() => { const t = document.getElementById('tip'); return !!t && t.classList.contains('on') && /signal test/i.test(t.textContent)
      && +getComputedStyle(t).zIndex > +getComputedStyle(document.getElementById('ft')).zIndex; }), 'the name of the test says what it is, in front of the sheet');
    await p.mouse.move(2, h / 2); await p.evaluate(() => { const t = document.getElementById('tip'); if (t) t.classList.remove('on'); }); await p.waitForTimeout(400);
    const names = [], ys = [];
    for (let i = 0; i < 12 && c && c.step !== 'end'; i++) {
      ys.push(Math.round(c.ring.y));
      names.push(c.step);
      if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'signal-' + i + '-' + c.step + '-' + w + '.png') });
      const near = c.btn.every(b => b.w >= 44 && b.h >= 44 && b.x >= 0 && b.x + b.w <= w && b.y >= 0 && b.y + b.h <= h);
      ok(c.heads === 1 && c.p <= 1 && c.cue.length < (c.step === 'open' ? 120 : 60) && !c.over, c.step + ': one header and at most one short line, and nothing scrolls');
      ok(near && c.fill && c.tip && c.tab === '0' && c.focus, c.step + ': every control 44 and on the screen, ring marks, a meaning on hover and focus, focus inside');
      ok(Math.abs(c.ring.x + c.ring.w / 2 - w / 2) <= 1, c.step + ': the symbol stands in the middle');
      if (c.step === 'yes' || c.step === 'no') { await pass(p, 6000); const d = await card(p); ok(d.step === c.step && d.b === 2 && d.on === 3, 'six seconds of think ' + c.step + ' is two beats gone and the third lit'); }
      await press(p, c.step === 'ask' ? 'answer' : 'next'); c = await card(p); }
    ok(names.join() === 'open,sit,breaths,chest,yes,yesfeel,no,nofeel,ask' && c.step === 'end', 'every step, in order, to the end: ' + names.join());
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'signal-9-end-' + w + '.png') });
    ok(new Set(ys).size === 1, 'the symbol never moves from step to step: ' + ys.join());
    ok((await rec(p)).s && !(await rec(p)).o, 'the date is on the saved record');
    ok((await said(p)).some(x => x[1] === 'ok' && /Signal test kept/.test(x[0])), 'and it was said');
    ok(!JSON.stringify(await p.evaluate(() => CURP.practice)).match(/unsure|"yes"|"no"/), 'the answer is on nothing');
    const hb = (await card(p)).btn.map(b => b.t);
    ok(hb.includes('Try a release') && hb.includes('Done'), 'its end offers a release, with Done beside it: ' + hb.join());
    ok((await card(p)).cue === await p.evaluate(() => FT_LINES.bridge.t) && !(await card(p)).over, 'and says why the torso, in his ruled words');
    await press(p, 'done');
    ok(!(await p.$('#ft')) && !(await p.evaluate(() => document.activeElement.hasAttribute('data-avtest'))), 'Done closes it, and a press by hand opens no tooltip behind it');
    await toMenu(p); await p.waitForTimeout(150);
    const mk = await p.evaluate(() => [...document.querySelectorAll('#avrail [data-avtest]')].map(b => ({ k: b.dataset.avtest, y: b.getBoundingClientRect().y, w: b.getBoundingClientRect().width, h: b.getBoundingClientRect().height, n: b.getAttribute('aria-label'), tip: !!b.dataset.tip })));
    ok(mk.length === 2 && /, done/.test(mk[0].n) && /not done/.test(mk[1].n) && mk.every(m => m.h >= 44 && m.tip), 'its name in the menu says done and the other not done, each 44 or more, with a meaning: ' + JSON.stringify(mk));
    ok(mk.length === 2 && mk[0].y === mk[1].y && Math.abs(mk[0].w - mk[1].w) <= 1, 'and with one done the two still stand level and even');
    ok(await p.evaluate(() => document.body.dataset.ftwait) === '1', 'and one test is still counted as waiting');
    if (SHOTS) { await p.waitForTimeout(500); await p.screenshot({ path: path.join(SHOTS, 'avatar-' + w + '.png') }); }
    await p.reload({ waitUntil: 'load' }); await booted(p); await toAvatar(p); await p.waitForTimeout(1200);
    ok(!(await p.$('#ft')) && await p.evaluate(() => ftState(CURP, 'signal')) === 'done', 'after a reload it is done and does not open again');
    await p.evaluate(() => { ftOpen('signal'); FTU.run = { k: 'signal', s: 'end', b: 0, e: 0, p: false }; ftPaint(); }); await press(p, 'release');
    ok(!(await p.$('#ft')) && await p.evaluate(() => S.tab === TABREAL(TAB.STORY) && HUB.set && HUB.set.k === 'rel'), 'and Try a release asks for the story, nothing started');
    ok(!p.errs.length, 'no page error ' + p.errs.join(' | '));
    await p.cx.close();
  }

  g('LEAVE AT ANY STEP, by keyboard, and come back');
  {
    const p = await fresh(browser, 1600, 1000); await openSig(p);
    await p.keyboard.press('Enter');
    ok((await card(p)).step === 'sit', 'Enter on the control in focus begins it');
    await p.keyboard.press('Enter'); ok((await card(p)).paused, 'and pauses it');
    const b0 = await p.evaluate(() => JSON.stringify(FTU.run)); await pass(p, 5000);
    ok(await p.evaluate(() => JSON.stringify(FTU.run)) === b0, 'paused, nothing moves'); await p.keyboard.press('Enter');
    ok(!(await card(p)).paused, 'and resumes it');
    for (let i = 0; i < 7; i++) await p.keyboard.press('Tab');
    ok((await card(p)).focus, 'Tab goes round inside it');
    const back = [];
    for (const s of ['sit', 'breaths', 'chest', 'yes', 'yesfeel', 'no', 'nofeel', 'ask']) {
      await p.keyboard.press('Escape'); const shut = !(await p.$('#ft'));
      await toMenu(p); await p.click('#avrail [data-avtest="signal"]'); const c = await card(p); back.push(shut && c && c.step === s);
      if (s !== 'ask') await press(p, 'next'); }
    await p.keyboard.press('Escape'); ok(await p.evaluate(() => document.activeElement.getAttribute('data-avtest')) === 'signal', 'by keyboard, focus goes back to its place in the menu'); await p.keyboard.press('Enter');
    ok(back.every(Boolean), 'Escape leaves at every step and the mark picks it up there: ' + back);
    await p.keyboard.press('Escape'); await p.reload({ waitUntil: 'load' }); await booted(p); await toAvatar(p); await p.waitForTimeout(400);
    ok(await p.evaluate(() => ftState(CURP, 'signal')) === 'part' && !(await rec(p)).s, 'a reload keeps the place and the record says nothing was done');
    await toMenu(p); await p.click('#avrail [data-avtest="signal"]'); ok((await card(p)).step === 'ask', 'and it opens where it was left');
    await p.cx.close();
  }

  g('THE CLOCK IS THE REAL ONE, and a hidden page stops it');
  {
    const p = await fresh(browser, 390, 844, { reduced: true }); await openSig(p);
    for (let i = 0; i < 4; i++) await press(p, 'next');
    ok((await card(p)).step === 'yes', 'at think yes'); await p.waitForTimeout(4500);
    let c = await card(p); ok(c.b === 1 && c.on === 2, 'four and a half seconds in, the second of ten is lit');
    ok(await p.evaluate(() => { const i = document.querySelector('.ft-ic'); return (!i.style.transform) && parseFloat(getComputedStyle(i).transitionDuration) === 0; }), 'reduced motion: the symbol stands still');
    ok(await p.evaluate(() => +document.querySelector('.ft-go').getAttribute('stroke-dashoffset') < 465), 'and the arc still shows the pace');
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
    ok((await card(p)).paused, 'a page put in the background pauses it');
    await p.cx.close();
  }

  g('A SAVE THE BROWSER REFUSES');
  {
    const p = await fresh(browser, 1600, 1000); await openSig(p);
    await p.evaluate(() => { window.__set = STORE.set; STORE.set = function (k, v) { if (k === PKEY) throw new Error('QuotaExceededError'); return window.__set(k, v); }; });
    for (let i = 0; i < 8; i++) await press(p, 'next');
    await press(p, 'answer');
    ok((await card(p)).step === 'ask' && (await said(p)).some(x => x[1] === 'fail') && !(await said(p)).some(x => x[1] === 'ok'), 'it says so, claims nothing and stays');
    ok(await p.evaluate(() => ftDone(CURP.practice, 'signal')) === null, 'the date is not left on the record in hand');
    await p.evaluate(() => { STORE.set = window.__set; }); await press(p, 'answer');
    ok((await card(p)).step === 'end' && (await rec(p)).s, 'and the next try keeps it');
    await p.cx.close();
  }

  g('SKIP, AN EXAMPLE, AND ANOTHER PERSON');
  {
    const p = await fresh(browser, 1600, 1000); await openSig(p); await press(p, 'skip');
    ok(!(await p.$('#ft')) && await p.evaluate(() => ftState(CURP, 'signal')) === 'passed' && !(await rec(p)).s, 'Skip closes it and nothing is recorded');
    ok(await p.evaluate(() => ftWaiting(CURP).join()) === 'observer', 'the ring does not call for it again');
    await p.evaluate(() => { showMark(CURP); renderAvatar(); });
    await toMenu(p); ok(!(await p.$('#avrail [data-avtest]')) && !(await p.evaluate(() => ftOpen('signal'))), 'a worked example has no marks and opens neither');
    await p.cx.close();
  }

  for (const [w, h] of [[1440, 900], [390, 844]]) {
    g('THE OBSERVER TEST BEFORE THE FIRST RELEASE, at ' + w);
    const p = await fresh(browser, w, h);
    await p.evaluate(() => { relOpen([W[0].i]); });
    ok(await p.evaluate(() => RUN.open && RUN.phase === 'welcome' && !document.getElementById('ft')), 'the release opens on its own welcome');
    await p.click('#relbegin');
    let c = await card(p); ok(c && c.h === 'Welcome to the observer mode' && await p.evaluate(() => RUN.phase) === 'welcome', 'Begin opens the observer test and the release waits');
    await p.keyboard.press('Escape');
    ok(!(await p.$('#ft')) && await p.evaluate(() => RUN.open && RUN.phase) === 'welcome', 'Escape closes the test alone and starts nothing');
    await p.click('#relbegin'); const names = []; c = await card(p);
    for (let i = 0; i < 16 && c.step !== 'end'; i++) { names.push(c.step); if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'observer-' + i + '-' + c.step + '-' + w + '.png') });
      ok(!c.over && c.heads === 1 && c.p <= 1, c.step + ': one thing on the screen'); await press(p, 'next'); c = await card(p); }
    ok(names.join() === 'open,quiet,breaths,sound,listen,smell,scent,both,think,change,camera,pure,lens', 'his walk to the observer: ' + names.join());
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'observer-8-end-' + w + '.png') });
    ok((await rec(p)).o && await p.evaluate(() => RUN.phase) === 'welcome', 'kept, and the release still waits for the press');
    await press(p, 'done');
    ok(!(await p.$('#ft')) && await p.evaluate(() => RUN.phase) === 'opening', 'and that press starts the release');
    await p.evaluate(() => { relClose(); relOpen([W[1].i]); relStart(); });
    ok(!(await p.$('#ft')) && await p.evaluate(() => RUN.phase) === 'opening', 'a second release is not stopped');
    ok(!p.errs.length, 'no page error ' + p.errs.join(' | '));
    await p.cx.close();
  }
  {
    const p = await fresh(browser, 1600, 1000);
    await p.evaluate(() => { relOpen([W[0].i]); relStart(); }); await press(p, 'skip');
    ok(await p.evaluate(() => RUN.phase) === 'opening' && !(await rec(p)).o, 'Skip goes straight to the release and records nothing');
    await p.evaluate(() => { relClose(); window.__go = 0; qrGo = function () { window.__go++; return Promise.resolve({ ok: true }); }; ftForget(CURP.id); qrReady('I held my breath when my boss walked in and I felt scared.', [W[0].i], 10); });
    const b = await p.$('#relqrgo'); ok(!!b, 'the Quick Release stands ready');
    if (b) { await b.click(); ok(!!(await p.$('#ft')) && await p.evaluate(() => window.__go) === 0, 'its Begin opens the observer test too'); await press(p, 'skip'); ok(await p.evaluate(() => window.__go) === 1, 'and it starts once after'); }
    await p.cx.close();
  }

  g('EXPORT AND IMPORT carry it');
  {
    const p = await fresh(browser, 1600, 1000);
    const o = await p.evaluate(() => { CURP.practice = ftFinish(CURP.practice || null, 'signal', '2026-12-24T09:00:00.000Z').P; pSave();
      const txt = JSON.stringify(CURP), id = CURP.id, r = pImport(txt); return { ok: !!r, at: ftDone(CURP.practice, 'signal'), err: r ? '' : importError() }; });
    ok(o.ok && o.at === '2026-12-24T09:00:00.000Z', 'the date comes back with the record ' + JSON.stringify(o));
    ok(await p.evaluate(() => { const b = srcPersonBriefNow({ names: [], emails: [], ids: [] }, '', []); return b === null || b.text.includes('Signal test done, Observer test not done'); }), 'and CQ’s notes read it off the record');
    await p.cx.close();
  }
  await browser.close();
  done();
})().catch(e => { console.log('  FAIL  threw: ' + (e && e.stack || e)); process.exit(1); });
