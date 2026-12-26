#!/usr/bin/env node
/* ============================================================
   DELETING ONE SAVED STORY. Owner, 22 December: "We don't want the wrong
   thing being recorded, so you're right. Go ahead and add that."

        node tests/storydelete.js
        ATUNED_FILE=/path/to/other.html   the same checks against another build

   D1 each saved story has a delete mark, 44 px, with its meaning on hover
   D2 one confirm step names what goes; Keep changes nothing
   D3 delete takes off exactly what that story added and nothing else
   D4 Put back returns it exactly
   D5 a refused save deletes nothing and says so
   D6 an entry saved before the share was kept loses its words only, and says so
   D7 a release already run stays on the meter
   D8 a worked example lists none and is never written
   D9 the record loads with and without moved, and refuses a bad one
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const A = 'I am terrified of my boss and I feel really ashamed, a tightness in my chest.';
const B = 'I am furious at my brother and so sad about my mother.';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  for (const [W, H] of [[1600, 1000], [390, 844]]) {
    const T = W + ': ';
    const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
    const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message)));
    await p.goto(FILE);
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 });
    await p.waitForTimeout(500);
    const state = () => p.evaluate(() => JSON.stringify({ c: CHARGES.map(k => +(S.charge[k] || 0).toFixed(6)), a: Object.keys(S.addr).sort().map(k => [k, +S.addr[k].toFixed(6)]),
      v: VERPMIX, l: [LEANMIX.benign, LEANMIX.malignant], ax: CHARGES.map(k => +((CURP.axes[k] || {}).held || 0).toFixed(6)),
      e: CURP.story.entries.map(e => e.text) }));
    const commit = t => p.evaluate(t => { ST_TEXT = t; ST_PARSED = parseStory(t); ST_OWN = CURP; return stCommit().saved; }, t);
    const go = () => p.evaluate(() => { ['onboard', 'obwrap'].forEach(i => { const e = document.getElementById(i); if (e) e.remove(); }); setTab(TAB.REFLECT); render(); stRender(); stListPaint(); });
    const press = sel => p.evaluate(s => { const e = document.querySelector(s); if (!e) return false; e.click(); return true; }, sel);
    await go();
    /* the empty line under Today, 26 December: it said "Nothing said yet." over a story saved a moment before, and the
       next day over yesterday's */
    const none = () => p.evaluate(() => (document.querySelector('#stimps .j3-none') || {}).innerText || '');
    ok((await none()).trim() === 'Nothing said yet.', T + 'D0: with nothing saved the line says nothing has been said');
    ok(await commit(A), T + 'story A is saved');
    const afterA = await state();
    ok(await commit(B), T + 'story B is saved');
    const afterB = await state();
    ok(afterA !== afterB, T + 'story B moved the record');
    await go();
    ok((await none()).trim() === 'Nothing new since you saved.', T + 'D0: straight after a save it does not say nothing was said: ' + await none());
    await p.evaluate(() => { CURP.story.entries.forEach(e => { e.__t = e.t; e.t = new Date(Date.now() - 864e5).toISOString(); }); stRender(); });
    ok((await none()).trim() === 'Nothing said today.', T + 'D0: a day later it speaks of today: ' + await none());
    await p.evaluate(() => { CURP.story.entries.forEach(e => { e.t = e.__t; delete e.__t; }); stRender(); });

    const d1 = await p.evaluate(() => [...document.querySelectorAll('#stimps [data-j3del]')].map(b => { const r = b.getBoundingClientRect(); return { w: r.width, h: r.height, tip: b.getAttribute('data-tip') || '', name: b.getAttribute('aria-label') }; }));
    ok(d1.length === 2 && d1.every(d => d.tip.length > 10 && d.name), T + 'D1: two saved stories, each with a named delete mark and a meaning (' + d1.length + ')');
    ok(d1.length > 0 && d1.every(d => d.w >= 44 && d.h >= 44), T + 'D1: the mark is 44 px both ways ' + JSON.stringify(d1.map(d => [d.w, d.h])));
    if (!d1.length) { await cx.close(); continue; }
    if (process.env.SHOTS) await p.locator('#stimps').screenshot({ path: process.env.SHOTS + '/list-' + W + '.png' }).catch(() => {});

    await press('#stimps [data-j3del="1"]');
    const ask = await p.evaluate(() => (document.querySelector('#stimps .j3-ask') || {}).innerText || '');
    ok(/your words/i.test(ask) && /charge it added: [a-z]/i.test(ask), T + 'D2: the confirm step names the words and the charge: ' + ask.replace(/\n/g, ' | '));
    if (process.env.SHOTS) { await p.locator('#stimps .j3-ask').scrollIntoViewIfNeeded().catch(() => {}); await p.screenshot({ path: process.env.SHOTS + '/ask-' + W + '.png' }); }
    await press('#stimps [data-j3no]');
    ok(await state() === afterB && !(await p.$('#stimps .j3-ask')), T + 'D2: Keep changes nothing');

    await press('#stimps [data-j3del="1"]'); await press('#stimps [data-j3yes="1"]');
    ok(await state() === afterA, T + 'D3: deleting B leaves the record exactly as A left it');
    const disk = await p.evaluate(() => (STORE.get(PKEY) || ''));
    ok(disk.indexOf('furious at my brother') < 0 && disk.indexOf('terrified of my boss') >= 0, T + 'D3: and so does the stored copy');
    await press('#stimps [data-j3back]');
    ok(await state() === afterB, T + 'D4: Put back returns the record exactly');

    await p.evaluate(() => { window.__set = STORE.set; STORE.set = () => { throw new Error('QuotaExceededError'); }; });
    await press('#stimps [data-j3del="1"]'); await press('#stimps [data-j3yes="1"]');
    const said = await p.evaluate(() => document.getElementById('status').textContent);
    ok(await state() === afterB, T + 'D5: a refused save deletes nothing');
    ok(/would not save/i.test(said), T + 'D5: and says so: ' + said);
    await p.evaluate(() => { STORE.set = window.__set; JR3.ask = null; });

    /* D3 again, the older story first: only its own share comes off */
    const onlyB = await p.evaluate(([a, b]) => { const e = CURP.story.entries; return { a: e[0].moved, b: e[1].moved }; }, [A, B]);
    await press('#stimps [data-j3del="0"]'); await press('#stimps [data-j3yes="0"]');
    const off = await p.evaluate(() => ({ c: Object.assign({}, S.charge), t: CURP.story.entries.map(e => e.text) }));
    ok(off.t.length === 1 && off.t[0] === B && Object.keys(onlyB.b.c).every(k => onlyB.b.c[k] < 0 || off.c[k] >= onlyB.b.c[k] - 1e-6), T + 'D3: deleting A leaves B and the charge B added');
    await press('#stimps [data-j3back]');

    /* D7 */
    await p.evaluate(() => { meterRun(CURP, ['1:Root:0']); pSave(); });
    const lines = await p.evaluate(() => CURP.meter.unique.join());
    await press('#stimps [data-j3del="1"]');
    ok(/releases you ran since/i.test(await p.evaluate(() => (document.querySelector('#stimps .j3-ask') || {}).innerText || '')), T + 'D7: the confirm step says releases since stay');
    await press('#stimps [data-j3yes="1"]');
    ok(await p.evaluate(() => CURP.meter.unique.join()) === lines, T + 'D7: the release stays on the meter');

    /* D9 */
    const d9 = await p.evaluate(() => { const r = JSON.parse(JSON.stringify(CURP)); const good = validateProfile(r);
      const old = JSON.parse(JSON.stringify(r)); old.story.entries.forEach(e => delete e.moved); const o = validateProfile(old);
      const bad = JSON.parse(JSON.stringify(r)); bad.story.entries[0].moved = { c: { Nothing: 1 } }; const b = validateProfile(bad);
      return { good: good.ok, kept: good.ok && !!good.profile.story.entries[0].moved, old: o.ok, bad: b.ok, errs: good.errs }; });
    ok(d9.good && d9.kept && d9.old && !d9.bad, T + 'D9: the boundary keeps moved, loads an old record and refuses a bad one ' + JSON.stringify(d9));

    /* D6 */
    await p.evaluate(() => { delete CURP.story.entries[0].moved; pSave(); stListPaint(); });
    const before6 = JSON.parse(await state());
    await press('#stimps [data-j3del="0"]');
    ok(/charge stays/i.test(await p.evaluate(() => (document.querySelector('#stimps .j3-ask') || {}).innerText || '')), T + 'D6: an old entry says its charge stays');
    await press('#stimps [data-j3yes="0"]');
    const after6 = JSON.parse(await state());
    ok(after6.e.length === 0 && JSON.stringify(after6.c) === JSON.stringify(before6.c), T + 'D6: its words go and no charge is guessed at');

    /* D8 */
    const d8 = await p.evaluate(() => { const i = PEOPLE.findIndex(q => q.nm === 'Sofia'); loadP(i); render(); setTab(TAB.REFLECT); render(); stListPaint();
      return document.querySelectorAll('#stimps [data-j3del]').length; });
    ok(d8 === 0, T + 'D8: a worked example has no delete mark');
    ok(!errs.length, T + 'no page errors ' + errs.join(' / '));
    await cx.close();
  }
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
