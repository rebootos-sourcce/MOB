#!/usr/bin/env node
/* ============================================================
   A START THAT SEES AN EMPTY STORE, 27 December. node tests/emptystart.js

   A page opened from a file can start with localStorage reading empty while
   the person has a record (seen on a bare page under load, never over http).
   The boot took it for a first visit, deleted the second copy and wrote a
   blank profile over the record. The browser's fault comes by chance, so it
   is made here: the store is emptied at the top of the next document, before
   the app's first line.

   E1  one empty start: both stories are back, no blank was ever written
   E2  two in a row: the record is on the page, a new story is kept and
       reaches the copy, and the start does not loop
   E3  a store cleared under an open page stays cleared, copy and all
   E4  a first visit still writes its blank profile, with one load
   Red first against trunk 8e9e0a540: E1 and E2 lose the record.
        ATUNED_FILE=/path/to/other.html   runs it against another build
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* the app may start itself again, so wait for a page that stays */
const booted = async p => {
  for (let i = 0; ; i++) {
    try {
      await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
      await sleep(1500);
      await p.evaluate(() => document.body.classList.contains('booted'));
      return;
    } catch (e) { if (i > 4) throw e; }
  }
};
/* sessionStorage 'empty' holds how many of the next documents start with nothing */
const INIT = () => {
  const left = +sessionStorage.getItem('empty') || 0;
  if (left > 0) { sessionStorage.setItem('empty', left - 1); localStorage.clear(); }
  const set = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    if (k === 'source.profiles' && v.indexOf('"entries":[{') < 0) sessionStorage.setItem('blanks', 1 + (+sessionStorage.getItem('blanks') || 0));
    return set.call(this, k, v); };
};
const keep = (p, text) => p.evaluate(t => { setTab(TAB.STORY); ST_TEXT = t; ST_PARSED = parseStory(t); const r = stCommit(); return !!(r && r.saved); }, text);
const app = p => p.evaluate(() => ({
  page: ((CURP.story || {}).entries || []).map(e => e.text),
  store: (localStorage.getItem('source.profiles') || '').match(/marker\d/g) || [],
  blanks: +sessionStorage.getItem('blanks') || 0 }));
const copy = p => p.evaluate(() => new Promise(res => { const o = indexedDB.open('source.copy'); o.onsuccess = () => {
  const q = o.result.transaction('r').objectStore('r').get('rec'); q.onsuccess = () => { res(JSON.stringify(q.result || null)); o.result.close(); }; }; }));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  const open = async () => {
    const cx = await browser.newContext(); await cx.addInitScript(INIT);
    const p = await cx.newPage(); p.errs = []; p.loads = 0;
    p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    p.on('load', () => p.loads++);
    await p.goto(FILE); await booted(p); return p; };
  const seeded = async () => {
    const p = await open();
    await keep(p, 'I was afraid all night marker1'); await keep(p, 'I felt so guilty about it marker2');
    await sleep(500);
    await p.evaluate(() => sessionStorage.removeItem('blanks'));
    return p; };
  const startEmpty = async (p, times) => {
    await p.evaluate(t => sessionStorage.setItem('empty', t), times); p.loads = 0;
    await p.reload(); await booted(p); await sleep(1500); await booted(p); };

  let p = await seeded();
  await startEmpty(p, 1);
  let a = await app(p);
  ok(a.page.length === 2 && a.store.length >= 2, 'E1: one empty start: both stories are on the page and in the store ' + JSON.stringify([a.page.length, a.store]));
  ok(a.blanks === 0, 'E1: and no blank profile was written over them, ' + a.blanks);
  ok((await copy(p)).indexOf('marker2') >= 0, 'E1: and the copy still holds them');
  ok(!p.errs.length, 'E1: no page errors: ' + p.errs.join(' | '));
  await p.context().close();

  p = await seeded();
  await startEmpty(p, 2);
  a = await app(p);
  const loads = p.loads;
  ok(a.page.length === 2 && a.blanks === 0, 'E2: two empty starts: both stories are on the page, no blank written ' + JSON.stringify([a.page.length, a.blanks]));
  ok(loads <= 2, 'E2: and the start does not loop, loads ' + loads);
  ok(await keep(p, 'Still awake marker3'), 'E2: a story kept there is said to be kept');
  await sleep(500);
  ok((await copy(p)).indexOf('marker3') >= 0, 'E2: and it reaches the copy');
  await startEmpty(p, 1);
  a = await app(p);
  ok(a.page.length === 3, 'E2: and all three are there after another empty start, ' + a.page.length);
  ok(!p.errs.length, 'E2: no page errors: ' + p.errs.join(' | '));
  await p.context().close();

  p = await seeded();
  await p.evaluate(() => localStorage.clear());
  await p.reload(); await booted(p);
  a = await app(p);
  ok(a.page.length === 0 && a.store.length === 0, 'E3: cleared under an open page: it stays cleared ' + JSON.stringify([a.page.length, a.store]));
  ok((await copy(p)).indexOf('marker') < 0, 'E3: and nothing of it is left in the copy');
  await p.context().close();

  p = await open();
  const first = await p.evaluate(() => ({ n: JSON.parse(localStorage.getItem('source.profiles') || '[]').length,
    open: JSON.parse(localStorage.getItem('source.profiles.device') || '{}').open === CURP.id }));
  ok(first.n === 1 && first.open, 'E4: a first visit writes its one blank profile ' + JSON.stringify(first));
  ok(p.loads === 1, 'E4: with one load, ' + p.loads);
  await p.context().close();

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); process.exit(1); });
