#!/usr/bin/env node
/* ============================================================
   THE BROWSER DIES RIGHT AFTER "KEPT", 26 December. node tests/killkeep.js

   localStorage holds a write in memory for a few seconds, so a browser that
   dies inside them lost the story it had just said it kept. ui/keep.js writes
   a second copy to disk and puts it back at boot.

   K1  a story kept, the whole browser crashed: it is there on the next start
   K2  a story deleted, the browser crashed: it stays deleted
   K3  the store cleared: nothing comes back from the copy
   K4  a plain reload boots once, with no restore
   R   a release finished, the browser crashed 300 ms and a second later: the
       release, its receipt, its points, its badge and the lists beside the
       record are there, and the run is not settled twice
   D   a profile deleted: neither its id nor a word of it is left in the copy,
       the other profile keeps its own, and the store cleared empties the copy
   Red first against trunk c317868e7: K1 loses the story. Against c6b229b8e the
   release's receipt is lost and a deleted id is never checked.
        ATUNED_FILE=/path/to/other.html   runs it against another build
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const booted = p => p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });

async function open(dir) {
  const cx = await chromium.launchPersistentContext(dir, {executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  const p = cx.pages()[0] || await cx.newPage(); p.errs = []; p.loads = 0;
  p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.on('load', () => p.loads++);
  await p.goto(FILE, { timeout: 90000 }); await booted(p);
  return { cx, p };
}
/* the browser process itself, not the tab */
async function crash(x) {
  const c = await x.cx.newCDPSession(x.p);
  c.send('Browser.crash').catch(() => {});
  await sleep(1000);
  await x.cx.close().catch(() => {});
}
const count = p => p.evaluate(() => { const s = localStorage.getItem('source.profiles') || ''; return (s.match(/marker7/g) || []).length; });
const keep = p => p.evaluate(() => { loadP(0); setTab(TAB.STORY); ST_TEXT = 'I was afraid all night marker7'; ST_PARSED = parseStory(ST_TEXT); const r = stCommit(); return !!(r && r.saved); });

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'killkeep-'));
  let x = await open(dir);
  /* past the first visit's own window: the stamp has to be on disk (ui/keep.js says so) */
  await sleep(7000);
  ok(await keep(x.p), 'K1: the story is said to be kept');
  /* the time the forced write takes, far inside the seconds localStorage holds its own */
  await sleep(300);
  await crash(x);
  x = await open(dir); await sleep(1500); await booted(x.p);
  ok(await count(x.p) > 0 && await x.p.evaluate(() => PROFILES.some(q => ((q.story || {}).entries || []).some(e => e.text.indexOf('marker7') >= 0))),
    'K1: the browser crashed 300 ms later and the story is there, in the store and in the app');

  x.p.loads = 0; await x.p.reload(); await booted(x.p); await sleep(1500);
  ok(x.p.loads === 1 && await count(x.p) > 0, 'K4: a plain reload boots once and keeps it, loads ' + x.p.loads);

  await x.p.evaluate(() => { PROFILES.forEach(q => { if (q.story) q.story.entries = []; }); pPersist(); });
  await sleep(300);
  await crash(x);
  x = await open(dir); await sleep(1500); await booted(x.p);
  ok(await count(x.p) === 0, 'K2: deleted, then the browser crashed: it stays deleted, ' + await count(x.p));

  await keep(x.p); await sleep(300);
  await x.p.evaluate(() => localStorage.clear());
  await x.p.reload(); await booted(x.p); await sleep(1500);
  ok(await count(x.p) === 0, 'K3: a cleared store stays cleared, ' + await count(x.p));

  ok(!x.p.errs.length, 'no page errors: ' + x.p.errs.join(' | '));
  await x.cx.close();

  /* not 0: a crash sent the same instant races the forced write itself, a few milliseconds, and lost it 6 times
     in 10 (from 50 ms on, 0 in 20). What comes back then is the state before the release, whole. */
  for (const wait of [300, 1000]) {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'killrel-'));
    let y = await open(d);
    await y.p.evaluate(() => { loadP(0); CHARGES.forEach(c => { S.charge[c] = 7; }); pSave();
      relPick(W.filter(n => n.cf).slice(0, 1).map(n => n.i), null); relBegin(); });
    /* the run in progress, and the stamp, are on the disk before the run ends: the case a lost write can settle twice */
    await sleep(7000);
    const was = await y.p.evaluate(() => {
      RUN.phase = 'run'; RUN.idx = RUN.plan.length; RUN.pass = 0; relCoolDown();
      STORE.set('atuned-avatar-side', JSON.stringify({ marker: 'side7' }));
      return { saved: !!RUN.saved, id: RUN.id, points: CURP.meter.unique.length,
        marks: ((CURP.achieve || {}).marks || []).map(m => m.k), receipts: rcptOf(CURP.id, true).length }; });
    if (wait) await sleep(wait);
    await crash(y);
    y = await open(d); await sleep(2000); await booted(y.p);
    const is = await y.p.evaluate(() => ({ points: CURP.meter.unique.length, marks: ((CURP.achieve || {}).marks || []).map(m => m.k),
      receipts: rcptOf(CURP.id, true).map(r => r.id), side: localStorage.getItem('atuned-avatar-side'),
      run: localStorage.getItem('source.relrun.' + CURP.id) }));
    const T = 'R: crashed ' + wait + ' ms after the release: ';
    ok(was.saved && was.points > 0 && was.receipts === 1 && was.marks.indexOf('mark:released') >= 0, T + 'it had a receipt, points and the badge to lose ' + JSON.stringify(was));
    ok(is.receipts.length === 1 && is.receipts[0] === was.id, T + 'the receipt is there once ' + JSON.stringify(is.receipts));
    ok(is.points === was.points && is.marks.indexOf('mark:released') >= 0, T + 'the points and the badge are there ' + is.points + ' of ' + was.points);
    ok(/side7/.test(is.side || '') && !is.run, T + 'the list beside it is there and no run is left to settle again ' + JSON.stringify([is.side, is.run]));
    await y.cx.close(); fs.rmSync(d, { recursive: true, force: true });
  }

  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'killdel-'));
  let z = await open(d);
  await sleep(7000);
  const copy = () => z.p.evaluate(() => new Promise(res => { const o = indexedDB.open('source.copy'); o.onsuccess = () => {
    const q = o.result.transaction('r').objectStore('r').get('rec'); q.onsuccess = () => { res(JSON.stringify(q.result || null)); o.result.close(); }; }; }));
  const two = await z.p.evaluate(() => {
    loadP(0); const stay = CURP.id;
    const made = profCreate('Going marker9'), gone = CURP;
    ST_TEXT = 'I was afraid all night marker9'; ST_PARSED = parseStory(ST_TEXT); setTab(TAB.STORY); stCommit();
    rcptWrite(CURP, { id: 'release_gone0001', pid: CURP.id, t: new Date().toISOString(), origin: 'release', addr: [W.filter(n => n.cf)[0].i], lines: 1, said: 1, put: 1, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
    STORE.set('source.picks.' + CURP.id, '[1]'); STORE.set('atuned-ritual-more', JSON.stringify({ [CURP.id]: { x: 'marker9' }, [stay]: { x: 'stays' } }));
    return { stay, gone: gone.id }; });
  await sleep(500);
  const had = await copy();
  ok(had.indexOf(two.gone) >= 0 && had.indexOf('marker9') >= 0, 'D: before the delete the copy holds that profile');
  await z.p.evaluate(id => { window.confirm = () => true; accProfDelete(id); }, two.gone);
  await sleep(500);
  const left = await copy();
  ok(left.indexOf(two.gone) < 0 && left.indexOf('marker9') < 0 && left.indexOf('stays') >= 0, 'D: deleted: no id and no word of it is in the copy, and the other keeps its own');
  await crash(z);
  z = await open(d); await sleep(2000); await booted(z.p);
  ok(await z.p.evaluate(id => !PROFILES.some(q => q.id === id) && JSON.stringify(localStorage).indexOf('marker9') < 0, two.gone), 'D: and a crash does not bring it back');
  await z.p.evaluate(() => localStorage.clear());
  await z.p.reload(); await booted(z.p); await sleep(1500);
  const after = await copy();
  ok(after.indexOf('stays') < 0 && after.indexOf(two.stay) < 0, 'D: the store cleared: nothing of it is left in the copy');
  await z.cx.close(); fs.rmSync(d, { recursive: true, force: true });
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); process.exit(1); });
