#!/usr/bin/env node
/* ONE SAVED RELEASE RAISES ONE EVENT, 26 December (slice 3 of the release
   moment). One run to its end raises one, carrying what the record changed; a
   refused save raises none; CQ is what compute() answers either way.
   env NODE_PATH=$(npm root -g) node tests/relevent.js */
const path = require('path');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('  FAIL ' + m); } };
const J = x => JSON.stringify(x);
(async () => {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  try {
    const p = await (await browser.newContext({ viewport: { width: 1600, height: 1000 } })).newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
    await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function () { return false; };
      window.EV = []; relOnSaved(e => EV.push(e)); REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 5); });
    /* a told story first, so there is charge for a release to take */
    await p.evaluate(() => { setTab(TAB.STORY); ST_TEXT = 'My boss shouted at me and I was furious and ashamed and afraid.'; ST_PARSED = parseStory(ST_TEXT); stCommit(); fsClose(); });
    const run = async refuse => {
      await p.evaluate(() => { try { relClose(); } catch (e) {} relPick(W.filter(n => n.cf).sort((a, b) => b.sq - a.sq).slice(0, 3).map(n => n.i)); relBegin(); });
      await p.waitForFunction(() => RUN.phase === 'run', null, { timeout: 30000 }).catch(() => {});
      return p.evaluate(refuse => { const set = STORE.set, cq = compute().CQ; if (refuse) STORE.set = () => { throw new Error('full'); };
        RUN.halted = false; RUN.idx = RUN.plan.length; relCoolDown(); STORE.set = set;
        const e = EV[EV.length - 1];
        return { n: EV.length, saved: RUN.saved, id: RUN.id, e: e || null, cq0: cq, cq: compute().CQ, card: RUN.cq0 }; }, refuse);
    };
    const a = await run(false);
    ok(a.saved && a.n === 1 && a.e && a.e.id === a.id, 'one saved release raises one event, under the run’s own id ' + J([a.saved, a.n]));
    ok(a.e && a.e.places.length > 0 && a.e.left > 0 && a.e.places.every(x => x.to < x.from), 'with the places that fell and by how much ' + J(a.e && a.e.places));
    ok(a.e && a.e.sab && Array.isArray(a.e.sab.gone) && Array.isArray(a.e.sab.lighter) && Array.isArray(a.e.aimed), 'and what each pattern did');
    const again = await p.evaluate(() => { const e = EV[0]; return relRaise(e); });
    ok(again === false && (await p.evaluate(() => EV.length)) === 1, 'the same run never raises twice');
    const b = await run(true);
    ok(!b.saved && b.n === 1, 'a refused save raises nothing ' + J([b.saved, b.n]));
    ok(a.card === a.cq0, 'CQ before is the reading’s own ' + J([a.card, a.cq0]));
    ok(!errs.length, 'no page errors ' + J(errs));
  } catch (e) { fail++; console.log('  FAIL ' + e.message); }
  await browser.close();
  console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
  process.exit(fail ? 1 : 0);
})();
