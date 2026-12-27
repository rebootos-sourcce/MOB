#!/usr/bin/env node
/* ============================================================
   THE LAST LINES OF THE ACHIEVEMENTS CARD, 25 December.
   node tests/achclose.js

   MILESTONE  the 21st, 42nd and 63rd kept day of a challenge sounds the award
              once, after its save, and never on a refused save, with sound
              off, on Quiet, or when a day is taken off and marked again
   FIRST RUN  nothing is sounded as won while the first card or the tutorial
              is up, and it is heard when the card that names it is drawn
   PLACES     All seven centres and From the Field: each once, dated the day it
              happened, never for opening or looking at a page, never a point
   STREAK     a missed day takes nothing off, however many there were
   THE TWO    the quiz's two archetypes offered back once for a yes: kept only
              after the save, a no names nobody, a tie or a blank asks nothing

   Real Chromium against the built page; ATUNED_FILE names another build.
   ============================================================ */
'use strict';
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html')) + '?dev=1&turn=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;

function places() {
  const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(ROOT, 'engine.js')));
  const { blankProfile, W, BANDS, MARKS, pointsRead, ladderRead, pImport, pExport, pSave, bindStore, meterFirst } = E;
  const now = Date.now(), DAY = 86400000, iso = t => new Date(t).toISOString();
  g('PLACES, the record');
  ok(['centres', 'field'].every(k => MARKS.some(m => m.k === k && m.draft && m.fam === 'Ground')), 'both are on the one ladder, under draft names');
  const at = b => W.filter(n => n.b === b && n.cf)[0].i, fk = E.FIELD_FIRST || 'from:field';
  const at7 = (bs, t, dated) => { const p = blankProfile('N'); p.meter = p.meter || {}; p.meter.unique = bs.map(b => at(b) + ':Llimit:0'); p.meter.firsts = dated === false ? [] : bs.map((b, i) => ({ k: 'addr:' + at(b), t: iso(t - (bs.length - 1 - i) * DAY), nm: b })); return p; };
  const has = (p, k) => ladderRead(p, now).earned.some(m => m.k === k);
  ok(!has(blankProfile('N'), 'centres') && !has(blankProfile('N'), 'field'), 'a blank record has neither');
  ok(!has(at7(BANDS.slice(0, 6), now), 'centres'), 'six of the seven is not all seven');
  { const p = at7(BANDS.slice(0, 6), now); W.filter(n => n.b === BANDS[0] && n.cf).slice(1, 8).forEach(n => p.meter.unique.push(n.i + ':Llimit:0')); ok(!has(p, 'centres'), 'nor is seven places at six of them'); }
  ok(has(at7(BANDS, now), 'centres') && !has(at7(BANDS, now), 'field'), 'one release at each of the seven is, and says nothing about the Field');
  const mem = {}; bindStore(k => mem[k] === undefined ? null : mem[k], (k, v) => { mem[k] = String(v); }, k => { delete mem[k]; });
  const got = (p, k) => ((p.achieve && p.achieve.marks) || []).filter(x => x.k === 'mark:' + k);
  let r = pImport(J(at7(BANDS, now))); pSave(); ok(got(r, 'centres').length === 1 && got(r, 'centres')[0].at && Math.abs(Date.parse(got(r, 'centres')[0].at) - now) < 60000, 'the seventh today is dated today: ' + J(got(r, 'centres')));
  pSave(); ok(got(r, 'centres').length === 1, 'and written once');
  r.meter.unique = []; pSave(); ok(has(r, 'centres'), 'and never taken back');
  r = pImport(J(at7(BANDS, now - 40 * DAY))); pSave(); ok(got(r, 'centres').length === 1 && got(r, 'centres')[0].at === null, 'reached last month it carries no invented day');
  r = pImport(J(at7(BANDS, now, false))); pSave(); ok(got(r, 'centres').length === 1 && got(r, 'centres')[0].at === null, 'nor on a record that never dated them');
  r = pImport(J(at7([BANDS[0]], now))); meterFirst(r, fk, 'first release from the Field'); const pts = pointsRead(r, now).n; pSave();
  ok(got(r, 'field').length === 1 && got(r, 'field')[0].at !== null && pointsRead(r, now).n === pts && pts === 1, 'From the Field is dated the day it was run and adds no point: ' + J(pointsRead(r, now)));
  const back = pImport(pExport()); ok(has(back, 'field'), 'and crosses an export and an import');
}

function streak() {
  const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(ROOT, 'engine.js')));
  const now = new Date(2026, 11, 25, 12).getTime(), DAY = 86400000;
  const mk = (ago, at) => { const p = E.blankProfile('S'); p.rituals = ago.map(d => ({ id: 'r' + d, done: true, t: new Date(now - d * DAY).toISOString(), steps: [] })); return E.streakRead(p, at || now).run; };
  g('STREAK, nothing drops for a missed day');
  const ten = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  ok(mk(ten) === 10, 'ten days kept read ten');
  const away = [1, 2, 3, 7, 30, 365].map(d => mk(ten, now + d * DAY));
  ok(away.every(n => n === 10), 'and ten after one, two, three, seven, thirty and 365 days away: ' + J(away));
  ok(mk([0, 5, 6, 7, 20, 21]) === 6, 'and coming back adds the day, across any number of gaps: ' + mk([0, 5, 6, 7, 20, 21]));
  let low = 0; for (let s = 1; s <= 300; s++) { let x = s, was = 0; const kept = []; for (let d = 60; d >= 0; d--) { x = (x * 1103515245 + 12345) % 2147483648; if (x / 2147483648 < 0.4) kept.push(d); const n = mk(kept, now - d * DAY); if (n < was) low++; was = n; } }
  ok(low === 0, 'over 300 records walked a day at a time it never falls: ' + low + ' falls');
  ok(/missed day takes nothing off/.test(E.STREAK_MEANS) && !/halves|forgiven/.test(E.STREAK_MEANS), 'and it says so: ' + E.STREAK_MEANS);
}

function two() {
  const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(ROOT, 'engine.js')));
  const at = '2026-12-25T10:00:00.000Z';
  const mk = said => { const p = E.blankProfile('T'); p.archSeed = { at, vals: VALS, order: [2, 5, 0, 1] }; if (said !== undefined) p.archSeed.said = said; return p; };
  g('THE TWO, the record');
  const mem = {}; E.bindStore(k => mem[k] === undefined ? null : mem[k], (k, v) => { mem[k] = String(v); }, k => { delete mem[k]; });
  const nm = p => E.primaryTwo(p).two.map(x => x.nm).join();
  ok(nm(mk()) && nm(mk()) === nm(mk({ yes: true, at })), 'unasked or a yes, the two are named: ' + nm(mk()));
  ok(nm(mk({ yes: false, at })) === '' && E.primaryTwo(mk({ yes: false, at }), true).two.length === 2, 'a no names nobody, and the page that asks can still read them');
  const v = E.validateProfile(JSON.parse(J(mk({ yes: true, at })))); ok(v.ok && J(v.profile.archSeed.said) === J({ yes: true, at }), 'the answer crosses the boundary: ' + J(v.errors || v.ok));
  const bad = [{ yes: 'yes', at }, { yes: true }, 1].map(s => E.validateProfile(JSON.parse(J(mk(s)))).ok); ok(bad.every(x => x === false), 'a malformed one is refused by name: ' + J(bad));
  const p = mk(), c0 = J([E.pointsRead(p, Date.now()), E.read(p).reading.CQ, E.read(p).reading.DQ]); E.archSay && E.archSay(p, false);
  ok(!!p.archSeed.said && J([E.pointsRead(p, Date.now()), E.read(p).reading.CQ, E.read(p).reading.DQ]) === c0 && J(p.archSeed.vals) === J(VALS), 'either answer leaves the twelve strengths, the points, CQ and DQ as they were');
}
const VALS = [.2, .2, .9, .1, .1, .7, .1, .1, .1, .1, .1, .1];

(async () => {
  places();
  streak();
  two();
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const open = async (w, h) => {
    const cx = await browser.newContext({ viewport: { width: w || 1600, height: h || 1000 } }), p = await cx.newPage(); p.errs = []; p.cx = cx;
    p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }); await p.waitForTimeout(500);
    await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function () { return false; };
      /* every sound that played, by its name, in order */
      window.HEARD = []; const was = sfx; sfx = function () { const k = was.apply(this, arguments); if (k) HEARD.push(k); return k; }; });
    /* a browser opens no sound before a real press */
    await p.mouse.click(5, h ? h - 5 : 995); await p.waitForTimeout(150); return p; };
  const quiet = p => p.waitForTimeout(1600);   /* the award's own gap, so one check never silences the next */

  g('MILESTONE');
  { const p = await open();
    const day = async (kept, o) => { await quiet(p); return p.evaluate(({ kept, o }) => {
      const id = 'ch:cf:' + CHILD[0].nm, today = ritToday0(); FS.got = []; fsClose();
      if (kept !== null) { delete CURP.achieve; CURP.practice = CURP.practice || practiceBlank(); CURP.practice.chal = kept ? [{ id, did: Array.from({ length: kept }, (_, i) => today - kept + i) }] : []; pSave(); }
      sfxSwitch(!o.off); CURP.ui.quiet = !!o.quiet; sfxMarksTake(); HEARD.length = 0; const set = STORE.set; if (o.full) STORE.set = () => { throw new Error('full'); };
      const r = ritChalMark(id.slice(3)); STORE.set = set; sfxSwitch(true); CURP.ui.quiet = false;
      return { r, heard: HEARD.slice(), lv: (CURP.achieve && CURP.achieve.marks || []).filter(x => /^lv:/.test(x.k)).map(x => x.k.slice(0, 4)) }; }, { kept, o: o || {} }); };
    let a = await day(5); ok(a.r && J(a.heard) === '["done"]' && !a.lv.length, 'an ordinary kept day sounds done: ' + J(a));
    /* five levels since 25 December: the days are read off the rule */
    const AT = await p.evaluate(() => chalAt(CHAL_RULE));
    for (const [d, l] of [[AT[0], 1], [AT[1], 2], [AT[2], 3]]) { a = await day(d - 1); ok(a.r && J(a.heard) === '["mark"]' && a.lv.indexOf('lv:' + l) >= 0, 'kept day ' + d + ' sounds the award, one sound for the press: ' + J(a)); }
    a = await day(AT[0] - 1); let b = await day(null); ok(J(b.heard) === '[]', 'taken off is silent: ' + J(b)); b = await day(null);
    ok(J(b.heard) === '[]' && b.lv.length === 1, 'and marked again the same day is silent and not a second award: ' + J(b));
    a = await day(AT[0] - 1, { full: true }); ok(!a.r && a.heard.indexOf('mark') < 0 && !a.lv.length, 'a refused save is no award and no award sound: ' + J(a));
    a = await day(20, { off: true }); ok(a.r && !a.heard.length && a.lv.length === 1, 'with sound off it is reached in silence: ' + J(a));
    a = await day(20, { quiet: true }); ok(a.r && !a.heard.length && a.lv.length === 1, 'and on Quiet: ' + J(a));
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close(); }

  g('FIRST RUN');
  for (const how of ['tutorial', 'first card']) { const p = await open();
    await quiet(p);
    const tell = () => p.evaluate(() => { HEARD.length = 0; ST_TEXT = 'My boss shouted at me and I was furious.'; ST_PARSED = parseStory(ST_TEXT); const r = stCommit(); return { ok: r.ok && r.saved, heard: HEARD.slice(), won: CURP.achieve.marks.some(x => x.k === 'mark:told' && x.at) }; });
    await p.evaluate(h => { setTab(TAB.STORY); sfxSwitch(true); sfxMarksTake(); if (h === 'tutorial') TUT.open = true; else OB.open = true; }, how);
    const a = await tell(); ok(a.ok && a.won && J(a.heard) === '["kept"]', 'over the ' + how + ' a first story is won and sounds only as kept: ' + J(a));
    await p.waitForTimeout(1800); ok(!await p.$('#fst') && await p.evaluate(() => HEARD.indexOf('mark') < 0), 'nothing is sounded and no card is drawn while it is up');
    await p.evaluate(h => { if (h === 'tutorial') TUT.open = false; else OB.open = false; }, how);
    /* SeaQ's page draws no card, so it is named and heard on the next page */
    await p.waitForTimeout(600); ok(!await p.$('#fst') && await p.evaluate(() => HEARD.indexOf('mark') < 0), 'no card on SeaQ\'s page, and its sound waits for it');
    await p.evaluate(() => { setTab(TAB.INTAKE); render(); });
    await p.waitForSelector('#fst', { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(1200);
    const c = await p.evaluate(() => ({ head: [...document.querySelectorAll('#fst .fst-sym')].map(e => e.textContent).join(), heard: HEARD.slice() }));
    ok(c.head === 'First story' && J(c.heard) === '["kept","mark"]', 'then the card names it and the award is heard with it, once: ' + J(c));
    await p.evaluate(() => { fsClose(); fsOpen(); }); ok(await p.evaluate(() => HEARD.filter(k => k === 'mark').length === 1), 'and never again');
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close(); }
  { const p = await open(); await quiet(p);
    const a = await p.evaluate(() => { setTab(TAB.STORY); sfxSwitch(true); sfxMarksTake(); HEARD.length = 0; TUT.open = true; ST_TEXT = 'My boss shouted at me and I was furious.'; ST_PARSED = parseStory(ST_TEXT); stCommit(); const owed = SFX_OWED; pNew('Other'); TUT.open = false; const r = sfxOwed(); return { owed: !!owed, r, heard: HEARD.slice() }; }).catch(e => String(e).slice(0, 120));
    ok(a.owed && a.r === false && a.heard.indexOf('mark') < 0, 'an award owed to one person is never played for another: ' + J(a)); await p.cx.close(); }

  g('PLACES, on the page');
  { const p = await open();
    const run = async (tab, i) => { await p.evaluate(({ tab, i }) => { REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 5); setTab(TAB[tab]); render(); if (tab === 'FIELD') { S.pin = null; runNodeDrill(BY[i]); } }, { tab, i }); await p.waitForTimeout(400); };
    const read = () => p.evaluate(() => ({ f: CURP.meter.firsts.filter(x => x.k === 'from:field').length, m: ((CURP.achieve || {}).marks || []).filter(x => x.k === 'mark:field').length, any: CURP.meter.firsts.length, on: S.tab === TAB.FIELD, open: RUN.open, from: RUN.from }));
    const i = await p.evaluate(() => W.filter(n => n.cf && n.b === 'Heart')[0].i);
    /* begun, a line or two said, and ended, which is a finished release */
    const end = async () => { for (let k = 0; k < 2; k++) await p.click('#relgo, #relbegin', { timeout: 2500 }).catch(e => console.log(String(e).slice(0, 200)));
      await p.waitForFunction(() => RUN.phase === 'run' && RUN.idx >= 2, null, { timeout: 60000 }).catch(() => {});
      await p.evaluate(() => relCoolDown()); await p.waitForFunction(() => rcptOf(CURP.id, false).length > (window.R0 || 0), null, { timeout: 20000 }).catch(() => {});
      await p.evaluate(() => { window.R0 = rcptOf(CURP.id, false).length; relClose(); }); await p.waitForTimeout(300); };
    await run('ENERGY', i); await run('FIELD', i); let a = await read(); ok(a.on && !a.f && !a.m, 'opening the Body, the Field and a point on it earns nothing: ' + J(a));
    await p.evaluate(i => { rdClose(); setTab(TAB.STORY); qpgRun('My boss shouted at me and I was furious.', null, null, CQ_SIZES[0]); document.getElementById('relqrgo').click(); }, i);
    await p.waitForFunction(() => rcptOf(CURP.id, false).length, null, { timeout: 60000 }).catch(() => {}); await p.evaluate(() => { window.R0 = rcptOf(CURP.id, false).length; relClose(); });
    a = await read(); ok(a.any > 0 && !a.f && !a.m, 'a release from the Story page is not one from the Field: ' + J(a));
    await run('FIELD', i); await p.evaluate(() => { rdClose(); ST_TEXT = 'My mother ignored me and I was ashamed and afraid.'; ST_PARSED = parseStory(ST_TEXT); stCommit(); fsClose(); FS.got = []; setTab(TAB.FIELD); render(); S.pin = null; runNodeDrill(compute().carrying[0]); render(); }); await p.waitForTimeout(600);
    await p.click('#bRel', { timeout: 4000 }).catch(e => console.log(String(e).slice(0, 200))); await p.waitForTimeout(600);
    a = await read(); ok(!a.f && !a.m && await p.evaluate(() => S.tab === TABREAL(TAB.IMPRINTS)), /* one page with the Journal since 25 December */ 'the Field\'s Release opens Imprints with its place picked, and that alone earns nothing: ' + J(a));
    ok(await p.evaluate(() => { const d = REL_FIELD, f = RUN.from; RUN.from = TAB.STORY; const other = relOnField(W.filter(n => d.ids.indexOf(n.i) < 0).slice(0, 2).map(n => n.i)); /* the merged page runs as the Story tab since 25 December, so another page is the Body */ RUN.from = TAB.ENERGY; const else_ = relOnField(d.ids); RUN.from = f; REL_FIELD = d; return !other && !else_; }).catch(() => false), 'a run with none of its places, or from another page, is not from the Field');
    await p.click('#strun', { timeout: 4000 }).catch(e => console.log(String(e).slice(0, 200))); await p.waitForTimeout(500);
    a = await read(); ok(a.open, 'and Release there opens the run: ' + J(a));
    await end(); a = await read(); ok(a.f === 1 && a.m === 1, 'and run, it is From the Field, once: ' + J(a));
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close(); }

  g('THE TWO, on the page');
  for (const [w, h] of [[1600, 1000], [390, 844]]) { const t = w + ': ', p = await open(w, h);
    const seed = vals => p.evaluate(vals => { CURP.archSeed = null; CURP.soul.arcs = [0, 1]; const r = vals ? archSeedApply(CURP, vals) : null; loadProfile(CURP); pSave(); setTab(TAB.STORY); setTab(TAB.ACHIEVE); render(); return !!r; }, vals);
    const read = () => p.evaluate(() => { const e = document.querySelector('#ach .ach-two'); if (!e) return null; const q = e.getBoundingClientRect(), bt = [...e.querySelectorAll('[data-fit]')].map(b => b.getBoundingClientRect());
      return { t: e.innerText.replace(/\s+/g, ' ').trim(), n: e.querySelectorAll('.ach-tw1 svg').length, small: bt.some(r => r.width < 44 || r.height < 44), gap: bt.length === 2 ? Math.round(Math.max(bt[1].left - bt[0].right, bt[1].top - bt[0].bottom)) : null, wide: q.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 1, on: [...e.querySelectorAll('[data-fit]')].map(b => b.getAttribute('aria-pressed')).join(), digits: /\d|%/.test(e.innerText) }; });
    ok(await seed(null) === false && await read() === null, t + 'no answers, nothing asked');
    ok(await seed(VALS.map(() => .5)) && await read() === null, t + 'every answer level, nobody named and nothing asked');
    await seed(VALS); let a = await read(); const nm = await p.evaluate(() => archMine().slice(0, 2).map(i => ARCH[i].nm));
    ok(a && a.n === 2 && nm.every(n => a.t.indexOf(n) >= 0) && /Do these two fit you\? Yes No$/.test(a.t), t + 'the two, their marks and one question: ' + J(a));
    ok(a && !a.small && a.gap >= 8 && !a.wide && !a.digits, t + 'both presses are full size with space between, nothing runs off, no figure');
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + 'two-' + w + '.png' });
    a = await p.evaluate(() => { const set = STORE.set, m0 = JSON.stringify(CURP.achieve), n0 = pointsRead(CURP, Date.now()).n; STORE.set = () => { throw new Error('full'); }; const r = typeof achFit === 'function' ? achFit(true) : 'none'; STORE.set = set; return { r, said: CURP.archSeed.said, same: JSON.stringify(CURP.achieve) === m0 && pointsRead(CURP, Date.now()).n === n0, say: (document.querySelector('#status,.status,[role=status]') || {}).textContent }; });
    ok(a.r === false && a.said === undefined, t + 'a refused save keeps no answer: ' + J(a));
    const press = async k => { await p.click('#ach [data-fit="' + k + '"]', { timeout: 4000 }).catch(e => console.log(String(e).slice(0, 120))); await p.waitForTimeout(250); };
    const rec = () => p.evaluate(() => ({ said: (JSON.parse(localStorage.getItem('source.profiles')).find(x => x.id === CURP.id).archSeed.said || {}).yes, mine: archMine().length, two: primaryTwo(CURP).two.length }));
    await press('no'); a = await read(); let r = await rec(); ok(r.said === false && r.mine === 0 && r.two === 0 && a && a.on === 'false,true', t + 'No is kept, no page names them, and the press can still be put right: ' + J([r, a && a.on]));
    await press('yes'); a = await read(); r = await rec(); ok(r.said === true && r.mine > 1 && r.two === 2 && a.on === 'true,false', t + 'and Yes puts them back: ' + J([r, a && a.on]));
    await p.evaluate(() => { setTab(TAB.STORY); setTab(TAB.ACHIEVE); render(); }); a = await read(); ok(a && a.n === 2 && !/fit you/.test(a.t), t + 'after a yes the two stand and nothing is asked again: ' + J(a && a.t));
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + 'two-yes-' + w + '.png' });
    await p.evaluate(() => { if (typeof archSay === 'function') archSay(CURP, false); loadProfile(CURP); setTab(TAB.STORY); setTab(TAB.ACHIEVE); render(); }); ok(await read() === null, t + 'after a no the band is gone');
    await seed(VALS); a = await read(); ok(a && /fit you/.test(a.t), t + 'and new answers are asked about again');
    ok(!p.errs.length, t + 'no page error: ' + J(p.errs)); await p.cx.close(); }

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); process.exit(1); });
