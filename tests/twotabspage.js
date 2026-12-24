#!/usr/bin/env node
/* ============================================================
   TWO TABS OF THE REAL PAGE ON ONE BROWSER STORE. 24 December.
   NODE_PATH=/opt/node22/lib/node_modules node tests/twotabspage.js
   ATUNED_FILE=path  runs against another build, which is how this gate is
                     checked against a known bad copy (trunk at 63fa29203)

   tests/twotabs.js holds the join. This holds the half only a page has: the
   other tab's write is heard (ui/twotabs.js), what is on screen follows it,
   the row a worked example comes back through is not a stale one, a redraw
   never takes words out from under a person typing, and a save that could not
   be joined says that and not that storage is full.
   Read the counts off the run.
   ============================================================ */
const path = require('path'), http = require('http'), fs = require('fs');
const { chromium } = require('playwright');
const HTML = fs.readFileSync(path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
(async () => {
  const srv = http.createServer((q, r) => { if (q.url.split('?')[0] !== '/') { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(HTML); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const at = 'http://127.0.0.1:' + srv.address().port + '/?dev=1';
  const browser = require('./net.js').guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const errs = [];
  const open = async () => {
    const pg = await cx.newPage(); pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(at, { waitUntil: 'load' });
    await pg.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }).catch(() => null);
    await pg.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
      window.__disk = () => JSON.parse(localStorage.getItem(PKEY))[0];
      window.__said = () => { const e = document.getElementById('status'); return e ? e.textContent : ''; }; });
    await pg.waitForTimeout(300); return pg; };
  const A = await open(); await A.evaluate(() => { CURP.name = 'Lance'; saveYou(); persistNow(); });
  const B = await open();
  const wait = (pg, f) => pg.waitForFunction(f, null, { timeout: 5000 }).then(() => true, () => false);

  /* 1. a story and its weight in B, with A open on the Journal */
  await A.evaluate(() => setTab(TAB.STORY));
  await B.evaluate(() => { const c = CHILD[0].nm; S.charge[c] += 2; CURP.story.entries.push({ t: new Date().toISOString(), text: 'the lift at work', moved: { c: { [c]: 2 } } });
    CURP.rituals.push({ t: new Date().toISOString(), min: 5, steps: [PRACTICE[0].k], done: true }); saveYou(); window.__ok = pSave(); });
  ok(await B.evaluate(() => window.__ok), 'the second tab saved a story and a ritual day');
  ok(await wait(A, () => CURP.story.entries.length === 1 && CURP.rituals.length === 1), 'the first tab has both without a reload');
  ok(await A.evaluate(() => S.charge[CHILD[0].nm] === __disk().axes[CHILD[0].nm].held && PEOPLE[0].c[CHILD[0].nm] === S.charge[CHILD[0].nm]), 'and the weight they put on the body, in the working state and in the row the person comes back through');
  await A.evaluate(() => { CURP.name = 'Lance P'; window.__ok = pSave(); });
  const d1 = await A.evaluate(() => __disk());
  ok(d1.story.entries.length === 1 && d1.rituals.length === 1 && d1.name === 'Lance P', 'a rename in the first tab keeps them on the disk: ' + d1.story.entries.length + ' story, ' + d1.rituals.length + ' ritual day');

  /* 2. A is on a worked example while B writes, then comes back and saves */
  await A.evaluate(() => loadP(PEOPLE.findIndex((p, i) => i > 0)));
  await B.evaluate(() => { S.charge[CHILD[0].nm] += 3; saveYou(); persistNow(); });
  const held = await B.evaluate(() => __disk().axes[CHILD[0].nm].held);
  await A.waitForTimeout(400);
  await A.evaluate(() => { loadP(0); saveYou(); persistNow(); });
  const back = await A.evaluate(() => __disk().axes[CHILD[0].nm].held);
  ok(back === held, 'back from a worked example, the save does not put the older charge on the disk: ' + held + ' and ' + back);

  /* 2b. two processes: A is busy while B writes, and saves before word of it
     reaches it, so it reads the store as it was */
  const busy = A.evaluate(() => { const t = Date.now() + 2500; while (Date.now() < t); CURP.rituals.push({ t: new Date().toISOString(), min: 7, steps: [PRACTICE[0].k], done: true }); return pSave(); });
  await B.waitForTimeout(500);
  await B.evaluate(() => { CURP.rituals.push({ t: new Date().toISOString(), min: 9, steps: [PRACTICE[0].k], done: true }); return pSave(); });
  await busy; await A.waitForTimeout(700);
  const mins = await A.evaluate(() => [__disk(), CURP].map(p => p.rituals.map(r => r.min).sort().join()).join(' and '));
  ok(mins === '5,7,9 and 5,7,9', 'a save made before word of the other tab reached it loses neither ritual day: ' + mins);

  /* 3. somebody typing in A keeps their words */
  await A.bringToFront(); await A.evaluate(() => { setTab(TAB.STORY); document.getElementById('srchbtn').click(); }); await A.waitForTimeout(600);
  const box = await A.evaluate(() => { const t = document.getElementById('srchq'); if (!t) return null; t.focus(); if (document.activeElement !== t) return null;
    window.__draws = 0; const was = render; render = function () { window.__draws++; return was.apply(this, arguments); }; return t.id; });
  if (box) { await A.keyboard.type('half a sentence'); await A.waitForTimeout(400); }
  await A.evaluate(() => { window.__draws = 0; });
  await B.evaluate(() => { CURP.story.entries.push({ t: new Date().toISOString(), text: 'another' }); pSave(); });
  ok(await wait(A, () => CURP.story.entries.length === 2), 'a second story arrives while somebody is typing');
  await A.waitForTimeout(200);
  ok(!!box && await A.evaluate(id => { const t = document.getElementById(id); return !!t && t === document.activeElement && t.value === 'half a sentence' && window.__draws === 0; }, box), 'and nothing is redrawn under their hands');

  /* 4. a copy that cannot be read is refused in its own words */
  const said = await B.evaluate(async () => { const l = JSON.parse(localStorage.getItem(PKEY)); l[0].rituals = 'x'; localStorage.setItem(PKEY, JSON.stringify(l)); CURP.name = 'no'; const r = pSave(); statusSaved(); await new Promise(f => setTimeout(f, 50)); return { r, say: __said(), still: __disk().rituals === 'x' }; });
  ok(said.r === false && said.still && /another tab/i.test(said.say) && !/storage is full/i.test(said.say), 'a save that cannot be joined writes nothing and says why: ' + said.say);
  ok(!errs.length, 'no page error: ' + errs.slice(0, 3).join(' | '));
  await browser.close(); srv.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  fails.forEach(f => console.log('  FAIL ' + f)); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
