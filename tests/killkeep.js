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
   Red first against trunk c317868e7: K1 loses the story.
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
  const cx = await chromium.launchPersistentContext(dir, {});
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
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); process.exit(1); });
