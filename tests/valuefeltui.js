#!/usr/bin/env node
/* ============================================================
   VALUE FELT AFTER SESSION ONE, THE HOST HALF, IN A REAL BROWSER.
   NODE_PATH=/opt/node22/lib/node_modules node tests/valuefeltui.js

   OVERRIDDEN, 14 December. The owner turned the on-screen sheet off
   outright, unprompted: it had been popping up on him for a week (a skip
   writes nothing, so it asked again on every later open inside the
   window) and he had never asked for it. ui/valuefelt.js's afterBoot hook
   is gone; nothing calls vfWatch on a real boot any more.

   This file now holds two things instead of one. First, that the boot
   really does start nothing: a due record, opened for real, never shows
   the sheet, whether the login door is standing, under the developer
   skip, or neither. Second, the engine half under a HAND-STARTED watch
   still holds, unchanged, so the feature stays revivable by restoring the
   one afterBoot call ui/valuefelt.js documents, not rebuilt from nothing:
   that Keep writes through the one writer and reaches the stored record,
   that Skip writes nothing, and that an answered record is not asked
   again.

   It never touches the release screen. A release is put on the record the
   way the release card leaves it, meter.relLines and meter.first, and the
   page is opened again, which is the whole of how a hand-started watch is
   triggered.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'source.html');

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

const seed = (relLines, truthLines, daysAgo) => `(function(){
  CURP.meter.relLines=${relLines}; CURP.meter.truthLines=${truthLines};
  CURP.meter.first=${daysAgo == null ? 'null' : `new Date(Date.now()-${daysAgo}*864e5).toISOString()`};
  return pSave();})()`;
const stored = pg => pg.evaluate(() => {
  try {
    const me = JSON.parse(localStorage.getItem(PKEY) || '[]').filter(r => r.id === CURP.id)[0];
    const ev = (me && me.practice && me.practice.evidence) || [];
    return ev.filter(e => e.metric === VF_METRIC || e.metric === VF_AGAIN_METRIC)
      .map(e => ({ m: e.metric, v: e.value, notes: e.notes, dim: e.dimension }));
  } catch (e) { return 'unreadable: ' + e.message; }
});
/* the boot sheet holds the instrument for a few seconds and the watch only
   starts once it lifts, so every wait below is measured from the lift and
   not from load */
const booted = pg => pg.waitForFunction(() => typeof isBooted === 'function' && isBooted(), null, { timeout: 30000 });
/* waits for the sheet up to a limit and says whether it came, rather than
   sleeping a fixed time and hoping the poll landed inside it */
const waitSheet = async (pg, ms) => {
  try { await pg.waitForFunction(() => {
    const s = document.getElementById('sheet');
    return s && !s.hidden && /Your first release/.test(s.textContent || ''); }, null, { timeout: ms });
    return true; } catch (e) { return false; }
};

/* a due record, opened for real with no hand-started watch: the sheet must
   never come, whichever of these three real boots it is. */
async function bootNeverAsks(browser, file, url) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const pg = await cx.newPage();
  await pg.goto('file://' + file + '?dev=1', { waitUntil: 'load' });
  await pg.waitForFunction(() => typeof CURP !== 'undefined' && CURP && typeof pSave === 'function');
  await pg.evaluate(seed(3, 0, 0.1));
  await pg.goto('file://' + file + url, { waitUntil: 'load' });
  await booted(pg);
  const came = await waitSheet(pg, 6000);
  await cx.close();
  return came;
}

(async () => {
  if (!fs.existsSync(SRC)) { console.log('source.html is missing: run ./atuned_src/BUILD.sh'); process.exit(1); }
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
require('./net.js').guardBrowser(browser);
  const errs = [];

  console.log('THE REAL BUILD: a due record, booted for real, three ways');
  ok(!(await bootNeverAsks(browser, SRC, '?dev=1')), 'under the developer skip, a real boot asks nothing');
  ok(!(await bootNeverAsks(browser, SRC, '')), 'with the login door standing, a real boot asks nothing');

  console.log('\nTHE ENGINE HALF, UNDER A HAND-STARTED WATCH, STILL HOLDS');
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const pg = await cx.newPage();
  pg.on('pageerror', e => errs.push(e.message));
  /* ?dev=1 skips the door; the watch is started by hand below, standing in
     for the afterBoot call this file documents as removed, so the engine
     stays provably correct and revivable without being exercised from
     nothing. */
  const open = async () => {
    await pg.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' });
    await pg.waitForFunction(() => typeof CURP !== 'undefined' && CURP && typeof pSave === 'function');
    await booted(pg);
    await pg.evaluate(() => vfWatch());
  };

  /* no release yet: never asked */
  await open();
  ok(await pg.evaluate(seed(0, 0, null)), 'a record with no release saves');
  await open();
  ok(!(await waitSheet(pg, 4000)), 'with no release on the record, nothing is asked');

  /* a release outside the window: never asked */
  await pg.evaluate(seed(3, 0, 30));
  await open();
  ok(!(await waitSheet(pg, 4000)), 'a first release a month ago is not asked about');

  /* a release inside the window: asked on the next open, Skip writes nothing */
  await pg.evaluate(seed(3, 0, 0.1));
  await open();
  ok(await waitSheet(pg, 8000), 'a release inside the window is asked about on the next open');
  const qs = await pg.evaluate(() => (document.getElementById('sheet').innerText || ''));
  const Q = await pg.evaluate(() => VF_Q);
  ok(qs.indexOf(Q.value) >= 0 && qs.indexOf(Q.reason) >= 0 && qs.indexOf(Q.again) >= 0,
    'all three questions are on the sheet, in the words engine/valuefelt.js keeps');
  ok(/Nothing is sent/.test(qs), 'and it says before they answer that nothing is sent');
  ok(await pg.evaluate(() => document.getElementById('vfkeep').disabled),
    'Keep waits for the value answer, because that answer is the measure');
  await pg.click('#vfskip');
  const skipSaid = await pg.evaluate(() => document.getElementById('status').textContent);
  ok(/Nothing was recorded/.test(skipSaid), 'Skip says it recorded nothing: ' + JSON.stringify(skipSaid));
  ok(JSON.stringify(await stored(pg)) === '[]', 'and it did record nothing');

  /* asked again after a skip, inside the window; Keep writes through the boundary */
  await open();
  ok(await waitSheet(pg, 8000), 'a skip is asked again on a later open, inside the window');
  await pg.click('[data-vfk="value"][data-vfv="somewhat"]');
  await pg.fill('#vfwhy', 'It named the jaw.');
  await pg.click('[data-vfk="again"][data-vfv="yes"]');
  ok(await pg.evaluate(() => document.getElementById('vfwhy').value) === 'It named the jaw.',
    'a reason typed before the again answer survives the redraw');
  await pg.click('#vfkeep');
  const keepSaid = await pg.evaluate(() => document.getElementById('status').textContent);
  ok(/Kept on your record/.test(keepSaid), 'Keep says so once the save has said yes: ' + JSON.stringify(keepSaid));
  const rows = await stored(pg);
  ok(Array.isArray(rows) && rows.length === 2
    && rows.some(r => r.m === 'session_value' && r.v === 'somewhat' && r.notes === 'It named the jaw.')
    && rows.some(r => r.m === 'repeat_intent' && r.v === 'yes')
    && rows.every(r => r.dim === 'affect'),
    'the stored record carries the value with its reason and the again answer, as affect: ' + JSON.stringify(rows));

  /* answered: never asked again */
  await open();
  ok(!(await waitSheet(pg, 4000)), 'once answered, the next open asks nothing');

  /* a run of reframe lines alone is a release too */
  await pg.evaluate(() => { CURP.practice = practiceBlank(); pSave(); });
  await pg.evaluate(seed(0, 4, 0.1));
  await open();
  ok(await waitSheet(pg, 8000), 'a first release of reframe lines alone is asked about too');

  ok(errs.length === 0, 'no page errors: ' + JSON.stringify(errs));
  await browser.close();
  /* the house summary shape, so tools/floors.js can hold this gate to a
     floor. "N of M passed" matched none of its lines. */
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
