#!/usr/bin/env node
/* ============================================================
   THEN AND NOW, AND THE TWO OFFERED BACK, 25 December. node tests/avthen.js

   RECORD   firstThen says only what the record holds, and nothing before the
            turn is closed; the primary two are asked by the sentence the
            person scored, a tie and a low score name nobody, a yes is one row
            that crosses export and import, and an older build still takes it
   PAGE     at 1600 and 390: opened by the press and never by itself, in their
            own words side by side, inside the window, 44 px, Escape, not back
            on a reload; the two asked one at a time after the avatar is set up
   Red first against trunk a374083ea: the press opens the avatar and nothing
   answers.
        NODE_PATH=<playwright> node tests/avthen.js
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(ROOT, 'engine.js')));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify, T = 'My boss shouted at me in front of everyone and I was furious and ashamed.';

function headless() {
  g('RECORD'); ok(typeof E.firstThen === 'function' && typeof E.firstArchs === 'function', 'the engine carries both readers'); if (!E.firstThen) return;
  const now = Date.now(), iso = d => new Date(now - d).toISOString(), at = E.W.filter(x => x.cf)[0];
  const p = E.blankProfile('Ngaio'), t0 = iso(5000);
  p.story.entries.push({ t: t0, text: T, imprints: 1, bands: {} }); p.meter = { unique: [at.i + ':0:0'], firsts: [{ k: 'addr:' + at.i, t: iso(4000), nm: 'x' }] };
  const rc = [{ pid: p.id, t: iso(4000), entry: t0, addr: [at.i], halted: false }];
  ok(E.firstThen(p, rc, now) === null, 'nothing before the turn is closed');
  p.rituals = [{ t: iso(1000), steps: ['box'], min: 5, done: iso(1000) }];
  const was = J(p); let x = E.firstThen(p, rc, now);
  ok(x && x.then.story === E.storyOpen(T) && x.then.who === '' && x.now.who === '' && J(x.now.steps) === '["box"]' && x.now.feels.length === 1, 'the story, what was reached and the act, and no name nobody gave: ' + J(x)); ok(J(p) === was, 'reading writes nothing');
  p.avatar = Object.assign(p.avatar || {}, { description: 'someone calm', shedDescription: 'the one who shouts back' });
  x = E.firstThen(p, [], now); ok(x.then.who === 'the one who shouts back' && x.now.who === 'someone calm' && !x.now.feels.length, 'their two answers, and no feeling when there is no receipt: ' + J(x));
  ok(!E.firstThen(p, [Object.assign({}, rc[0], { halted: true })], now).now.feels.length, 'a release ended early is not counted as one');

  g('THE TWO OFFERED BACK');
  const src = fs.readFileSync(path.join(ROOT, 'funnel', 'quiz.html'), 'utf8'), b = src.slice(src.indexOf('const QARCH = [')), quiz = eval(b.slice(14, b.indexOf('\n];') + 2));
  ok(quiz.length === 12 && quiz.every(q => E.ARCH_SAID[q.nm] === q.st) && Object.keys(E.ARCH_SAID).length === 12, 'the twelve sentences are the quiz\'s own, word for word');
  const q = v => { const r = E.blankProfile('Q'); r.archSeed = { at: iso(0), vals: v, order: [0, 1, 2, 3] }; return r; }, V = (...a) => Array.from({ length: 12 }, (_, i) => a[i] || .1);
  ok(E.firstArchs(q(V(.9, .8))).length === 2, 'two clear ones are offered'); ok(E.firstArchs(q(V(.9, .9))).length === 0, 'a tie names nobody'); ok(E.firstArchs(q(V(.9, .4))).length === 0, 'a sentence they did not agree with is not said to be one');
  ok(!E.firstArchs(E.blankProfile('B')).length, 'no quiz, nobody');
  const mem = {}; E.bindStore(k => mem[k] === undefined ? null : mem[k], (k, v) => { mem[k] = String(v); }, k => { delete mem[k]; });
  const k = E.pImport(J(q(V(.9, .8)))); ok(!E.firstArchKept(k).length, 'nothing is kept before the yes'); E.archSay(k, true);
  ok(!E.firstArchs(k).length && E.firstArchKept(k).length === 2, 'a yes, said here or on Achievements, is not asked again'); E.pSave(); const im = E.pImport(E.pExport()); ok(im && E.firstArchKept(im).length === 2, 'it crosses export and import');
  E.archSay(k, false); ok(!E.firstArchs(k).length && !E.firstArchKept(k).length, 'and a no names nobody');
}

async function page() {
  const { chromium } = require('playwright'); const { guardBrowser } = require('./net.js');
  const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html')) + '?dev=1&turn=1';
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }); guardBrowser(browser);
  const load = async (p, q) => { await p.goto(FILE + (q || ''), { waitUntil: 'load' }); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }); await p.waitForTimeout(500);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); window.SAID = []; stSrcSpeak = function (l) { if (l) SAID.push(String(l)); return false; }; setTab(TAB.STORY); render(); }); };
  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    g('PAGE at ' + w); const cx = await browser.newContext({ viewport: { width: w, height: h } }), p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); await load(p);
    ok(await p.evaluate(() => { setTab(TAB.INTAKE); return !document.getElementById('avthen') && (fsGo('closed'), !document.getElementById('avthen')); }), 'nothing to compare before the turn is closed');
    await p.evaluate(t => { ST_TEXT = t; ST_PARSED = parseStory(t); stCommit(); const e = CURP.story.entries[0], a = parseStory(t).imprints.map(x => x.node).filter(x => x != null).slice(0, 2);
      const now = new Date().toISOString(); CURP.meter.unique = a.map(i => i + ':0:0'); CURP.meter.firsts = a.map(i => ({ k: 'addr:' + i, t: now, nm: 'x' })); CURP.rituals = [{ t: now, steps: ['box'], min: 5, done: now }];
      CURP.avatar = CURP.avatar || avatarBlank(); CURP.avatar.description = 'Someone who stays calm when a room gets loud'; CURP.avatar.shedDescription = 'The one who shouts back';
      const rows = [{ pid: CURP.id, t: now, entry: e.t, addr: a, halted: false }]; window.RO = rcptOf; rcptOf = id => RO(id).concat(rows); pSave(); fsHush(); }, T);
    await p.evaluate(() => { setTab(TAB.INTAKE); }); await p.waitForTimeout(700); ok(!await p.$('#avthen'), 'it does not open by itself');
    await p.evaluate(() => fsGo('closed')); await p.waitForTimeout(500);
    const c = await p.evaluate(() => { const e = document.getElementById('avthen'); if (!e) return null; const R = x => { const r = x.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }; const C = [...e.querySelectorAll('.atn-c')];
      return { r: R(e), c: C.map(R), t: C.map(x => x.innerText.replace(/\s+/g, ' ').trim()), m: [...e.querySelectorAll('.atn-m')].map(x => ({ r: R(x), tip: x.dataset.tip, fill: getComputedStyle(x.querySelector('svg')).fill })), x: R(e.querySelector('.atn-x')), vw: innerWidth, vh: innerHeight, side: document.documentElement.scrollWidth, foc: e.contains(document.activeElement) }; });
    ok(c && /The one who shouts back/.test(c.t[0]) && /My boss shouted/.test(c.t[0]) && /Someone who stays calm/.test(c.t[1]) && /released/.test(c.t[1]) && /Box Breathing, done/.test(c.t[1]), 'then and now in their own words: ' + J(c && c.t));
    if (c) { ok(Math.abs(c.c[0].y - c.c[1].y) < 1 && c.c[0].x + c.c[0].w <= c.c[1].x && Math.abs(c.c[0].w - c.c[1].w) < 26, 'side by side and even: ' + J(c.c));
      ok(c.r.x >= 12 && c.r.x + c.r.w <= c.vw - 12 && c.r.y >= 12 && c.r.y + c.r.h <= c.vh - 12 && c.side <= c.vw, 'inside the window ' + J(c.r)); ok(c.m.length === 3 && c.m.every(m => m.r.h >= 44 && m.r.w >= 44 && m.tip.length > 10 && m.fill === 'none') && c.x.h >= 44, 'three ring marks with their meaning, and a cross, 44 each'); ok(c.foc, 'the keyboard is on it'); }
    if (process.env.AT_SHOTS) await p.screenshot({ path: path.join(process.env.AT_SHOTS, 'then-' + w + '.png') });
    const go = await p.evaluate(() => { const b = document.getElementById('avthengo'); return b && { t: b.textContent, h: b.getBoundingClientRect().height, want: ritFor(compute()).called.nm }; });
    ok(go && go.t === 'Tomorrow: ' + go.want && go.h >= 44, 'and it names tomorrow, one press: ' + J(go));
    await p.click('#avthengo'); await p.waitForTimeout(400);
    const pop = await p.evaluate(() => ({ tab: S.tab === TAB.RITUAL, nm: (document.getElementById('ritname') || {}).value, on: RIT9.pop && RIT9.pop.on, want: ritWd(ritToday0() + 1), time: !!document.getElementById('rittm'), then: !!document.getElementById('avthen') }));
    ok(pop.tab && pop.nm === go.want && pop.on && pop.on.indexOf(pop.want) >= 0 && pop.on.length === 7 && pop.time && !pop.then, 'the press opens it on every day with the time to set: ' + J(pop));
    await p.evaluate(() => { rit9PopShut(); setTab(TAB.INTAKE); fsGo('closed'); }); await p.waitForTimeout(400);
    await p.keyboard.press('Escape'); ok(!await p.$('#avthen'), 'Escape closes it'); await p.evaluate(() => { fsGo('closed'); setTab(TAB.RITUAL); }); await p.waitForTimeout(900); ok(!await p.$('#avthen'), 'and leaving the page takes it down');
    await load(p); await p.evaluate(() => setTab(TAB.INTAKE)); await p.waitForTimeout(900); ok(!await p.$('#avthen'), 'a reload does not bring it back');

    g('THE TWO, IN THE TALK, at ' + w);
    await p.evaluate(() => { CURP.archSeed = { at: new Date().toISOString(), vals: ARCH.map((a, i) => i === 0 ? .9 : i === 1 ? .8 : .1), order: [0, 1, 2, 3] }; CURP.practice.evidence = []; CURP.avatar.description = ''; CURP.avatar.shedDescription = ''; setTab(TAB.STORY); HUB.armed = null; HUB.set = null; });
    const hub = t => p.evaluate(t => { const a = SAID.length; HUB.done = null; hubTake(t); return SAID.slice(a).join(' | '); }, t);
    /* 25 December, the avatar is set up with CQ: it welcomes first, asks what holds them back until there is no
       more, and closes by saying where the avatar lives. So: ready, both halves, each on its yes, no more. */
    const s0 = await hub('set up my avatar'); let l1 = ''; for (const t of ['yes', 'someone calm', 'yes', 'the one who shouts', 'yes', 'no']) l1 = await hub(t);
    ok(/set up\. .*You agreed with these: \u201c.*\u201d And \u201c.*\u201d\. Do they fit\?/.test(l1) && /threatens what I'm protecting/.test(l1), 'after both names, the sentences they agreed with: ' + J([s0, l1]));
    ok(await p.evaluate(() => !CURP.archSeed.said), 'nothing is kept before the yes');
    const l2 = await hub('yes'), k = await p.evaluate(() => ({ k: firstArchKept(CURP), d: JSON.parse(localStorage.getItem('source.profiles')).filter(x => x.id === CURP.id)[0].archSeed.said.yes, a: document.getElementById('ach').innerHTML.length, s: achTwoHtml().length > 0 }));
    ok(k.k.length === 2 && k.d === true && !k.a && k.s && /That\u2019s the Warrior and the /.test(l2), 'yes keeps both, on the disk, where the Achievements page reads it: ' + J([l2, k])); ok(await p.evaluate(() => fhArch() === ''), 'and it is not asked again');
    await p.evaluate(() => { delete CURP.archSeed.said; HUB.armed = null; fhArch(); }); const l3 = await hub('no'); ok(/off your pages/.test(l3) && await p.evaluate(() => CURP.archSeed.said.yes === false && !firstArchKept(CURP).length && fhArch() === ''), 'no names nobody and is not asked again: ' + l3);
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await cx.close(); }
  { g('THE SIGNAL TEST WAITS'); const p = await (await browser.newContext({ viewport: { width: 1600, height: 1000 } })).newPage(); await load(p, '&firsttests=1');
    const due = await p.evaluate(() => { const now = new Date().toISOString(); CURP.story.entries.push({ t: now, text: 'My sister rang and I felt guilty.', imprints: 1, bands: {} }); CURP.achieve = { v: 1, marks: ['told', 'released', 'first'].map(k => ({ k: 'mark:' + k, at: null, v: 1, ev: ['state:' + k] })) }; fsHush(); const d = ftFirstDue(); fsGo('closed'); return d; });
    await p.waitForTimeout(2500); const s = await p.evaluate(() => ({ then: !!document.getElementById('avthen'), test: !!document.getElementById('ft'), due: ftFirstDue() }));
    ok(due && s.then && !s.test && s.due, 'a person told they can stop is not handed a test: it is still due next visit: ' + J(s)); }
  g('THE QUIZ INTRODUCES SEAQ');
  for (const [w, h] of [[1600, 1000], [390, 844]]) { const p = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage(); await p.goto('file://' + path.resolve(process.env.QUIZ_HTML || path.join(ROOT, 'funnel', 'quiz.html'))); await p.click('#introStart');
    const r = await p.evaluate(() => { for (let i = 0; i < QUESTIONS.length; i++) state.answers[i] = (i * 7 + 3) % 11; state.intakeSkipped = true; goToResults(); const e = document.querySelectorAll('.seaq-hi'), b = document.getElementById('toapp-record'); if (!e.length) return null; e[0].scrollIntoView({ block: 'center' }); const a = e[0].getBoundingClientRect(), c = b.getBoundingClientRect(); return { n: e.length, t: e[0].textContent.trim(), above: a.bottom <= c.top, same: e[0].closest('.tile') === b.closest('.tile'), in: a.left >= 0 && a.right <= innerWidth, btn: e[0].querySelectorAll('button,a').length }; });
    ok(r && r.n === 1 && r.t === 'I\u2019m SeaQ. I\u2019ll be with you inside.' && r.above && r.same && r.in && !r.btn, w + ': one line, once, over Create your account: ' + J(r));
    if (process.env.AT_SHOTS) await p.screenshot({ path: path.join(process.env.AT_SHOTS, 'quiz-' + w + '.png') }); }
  await browser.close();
}
(async () => { headless(); await page(); console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed'); if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); } })()
  .catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); console.log('\n' + (n - fails.length) + ' passed, ' + (fails.length + 1) + ' failed'); process.exit(1); });
