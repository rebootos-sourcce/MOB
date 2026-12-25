#!/usr/bin/env node
/* ============================================================
   OLD STORIES ARE READ AGAIN, ON THE REAL PAGE. 25 December.
   NODE_PATH=<playwright> node tests/rereadpage.js
   ATUNED_FILE=path  runs against another build, which is how this gate is
                     checked against a known bad copy (trunk at c97195ffa,
                     where nothing called lexSweep)

   tests/engine.js, RELEX, holds what a re-read is. This holds the half only a
   page has (ui/reread.js), and reads its far side, the browser's own store:
     READ    stories stamped with an older word list are read again after an
             open with no press, and the disk holds today's reading
     KEPT    the words, the first reading, CQ, DQ, the field and the history
     QUIET   nothing is said, and nothing moves on the screen
     ONCE    the next open writes nothing
     WAITS   somebody typing is not worked over
     REFUSED a save the browser refuses leaves the entry as it was, and due
   Read the counts off the run.
   ============================================================ */
const path = require('path'), http = require('http'), fs = require('fs');
const { chromium } = require('playwright');
const HTML = fs.readFileSync(path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const J = JSON.stringify;
const WORDS = ['My chest went tight and my throat closed when my boss shouted at me. I felt afraid and ashamed.',
  'I felt grief in my stomach after the phone call with my sister.', 'My jaw is locked and I am angry at my brother.'];
(async () => {
  const srv = http.createServer((q, r) => { if (q.url.split('?')[0] !== '/') { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(HTML); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const at = 'http://127.0.0.1:' + srv.address().port + '/?dev=1';
  const browser = require('./net.js').guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const errs = [];
  const open = async cx => {
    const pg = await cx.newPage(); pg.setDefaultTimeout(120000); pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(at, { waitUntil: 'load' });
    await pg.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 120000 });
    await pg.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); });
    return pg; };
  const disk = pg => pg.evaluate(() => { const a = JSON.parse(localStorage.getItem(PKEY)), p = a[0], r = E_READ(p); return r;
    function E_READ(p) { return { e: p.story.entries, field: JSON.stringify([p.axes, p.laws, p.addr]), hist: JSON.stringify(p.history) }; } });
  const cq = pg => pg.evaluate(() => { const r = compute(); return JSON.stringify([r.CQ, r.DQ]); });
  /* a new record holding three stories read by an older word list, that found nothing */
  const seed = pg => pg.evaluate(W => {
    const old = LEX_VERSION.replace(/[0-9a-z]$/i, c => c === '1' ? '2' : '1');
    applyStory(W[0]); saveYou();
    CURP.story.entries = W.map((text, i) => ({ t: new Date(Date.now() - (9 - i) * 864e5).toISOString(), text, imprints: 0, bands: {}, lex: old }));
    return { saved: pSave(), old, now: LEX_VERSION }; }, WORDS);
  const fresh = pg => pg.waitForFunction(() => JSON.parse(localStorage.getItem(PKEY))[0].story.entries.every(e => e.lex === LEX_VERSION), null, { timeout: 45000 }).then(() => true, () => false);

  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    const T = w + ' by ' + h + ': ', cx = await browser.newContext({ viewport: { width: w, height: h } });
    const A = await open(cx), s = await seed(A), was = await disk(A);
    ok(s.saved && was.e.length === 3 && was.e.every(e => e.lex === s.old && e.imprints === 0), T + 'three stories are on the disk, read by ' + s.old + ', and the word list is now ' + s.now);
    await A.close();

    const B = await open(cx), c0 = await cq(B);
    await B.evaluate(() => { window.__log = []; const o = status; status = function (m) { window.__log.push(String(m)); return o.apply(this, arguments); }; });
    ok(await fresh(B), T + 'READ, no press: every one is read again and on the disk');
    const now = await disk(B);
    const want = await B.evaluate(() => CURP.story.entries.map(e => { const r = parseStoryEntry(e); return { i: r.imprints.length, b: r.bands }; }));
    ok(now.e.every((e, i) => e.imprints === want[i].i && e.imprints > 0) && now.e.some(e => Object.keys(e.bands).length > 0), T + 'READ: each holds what today\'s word list finds, ' + now.e.map(e => e.imprints).join(', '));
    ok(now.e.every((e, i) => e.text === WORDS[i] && e.t === was.e[i].t), T + 'KEPT: the words and the day');
    ok(now.e.every(e => e.reread && e.reread.was.lex === s.old && e.reread.was.imprints === 0 && e.reread.n === 1), T + 'KEPT: the first reading, beside the new one');
    ok(now.field === was.field && now.hist === was.hist && await cq(B) === c0, T + 'KEPT: the field, the history, CQ and DQ');
    const log = await B.evaluate(() => window.__log);
    ok(log.length === 0, T + 'QUIET: nothing is said: ' + J(log));
    await B.close();

    const C = await open(cx);
    await C.evaluate(() => { window.__w = 0; const o = Storage.prototype.setItem; Storage.prototype.setItem = function (k) { if (k === PKEY) window.__w++; return o.apply(this, arguments); }; });
    await C.waitForTimeout(6000);
    ok(await C.evaluate(() => window.__w === 0) && J((await disk(C)).e) === J(now.e), T + 'ONCE: the next open writes nothing');
    await C.close(); await cx.close(); }

  { const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } }), A = await open(cx); await seed(A); await A.close();
    const B = await open(cx);
    await B.evaluate(() => { const t = document.createElement('textarea'); t.id = 'zz'; document.body.appendChild(t); t.focus(); });
    await B.waitForTimeout(7000);
    ok((await disk(B)).e.every(e => e.imprints === 0), 'WAITS: nothing is read while somebody is typing');
    await B.evaluate(() => document.getElementById('zz').remove());
    ok(await fresh(B), 'WAITS: and it is read once they stop'); await cx.close(); }

  { const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } }), A = await open(cx); await seed(A); await A.close();
    const B = await open(cx);
    await B.evaluate(() => { window.__no = 0; const o = Storage.prototype.setItem; Storage.prototype.setItem = function (k) { if (k === PKEY) { window.__no++; throw new DOMException('full', 'QuotaExceededError'); } return o.apply(this, arguments); }; });
    const tried = await B.waitForFunction(() => window.__no > 0, null, { timeout: 45000 }).then(() => true, () => false);
    await B.waitForTimeout(300);
    ok(tried && await B.evaluate(() => CURP.story.entries.every(e => e.imprints === 0 && !e.reread) && lexDue(CURP).due.length === 3), 'REFUSED: every entry is as it was, and still due');
    await cx.close(); }
  ok(errs.length === 0, 'no page error: ' + J(errs.slice(0, 3)));
  await browser.close(); srv.close();
  console.log('\n===== rereadpage: ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  fails.forEach(f => console.log('  FAIL  ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.log('  FAIL  the gate stopped: ' + e.message); process.exit(1); });
