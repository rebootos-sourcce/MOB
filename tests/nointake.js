/* THE INTAKE TAB IS GONE. The owner, 1 January: "the intake page goes away. We
   need its questions, obviously, to help a person shape their CQ." Integer 13
   opens the Avatar with Refine CQ showing every question, and nothing the old
   page asked is lost. */
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + (process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) PASS++; else { FAIL++; console.log('  FAIL  ' + m); } };

(async () => {
  const b = await chromium.launch();
  for (const [W, H] of [[1440, 900], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.route(/^https?:/, r => r.abort());
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(FILE);
    await p.waitForFunction(() => document.body.classList.contains('booted'));
    await p.waitForTimeout(1200);
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); });
    const at = () => p.evaluate(() => { const h = document.getElementById('iqp'), r = h.getBoundingClientRect(), t = document.querySelector('[data-avtile="questions"]');
      return { tab: S.tab, av: S.tab === TAB.INTAKE, all: r.width > 200 && r.height > 300 && !!h.querySelector('#iqbody .iqa'),
        talk: !!document.querySelector('#avcq'), lit: t && t.getAttribute('aria-pressed') }; });

    ok(await p.evaluate(() => !document.querySelector('[data-tabk="13"]') && !TABDEF.some(t => t.k === 13) && TAB.QUESTIONS === 13 && TAB.INTAKE === 5), W + ' no Intake tab on the bar, and no integer moved');
    await p.evaluate(() => { setTab(13); render(); }); await p.waitForTimeout(700);
    let s = await at();
    ok(s.av && s.all && !s.talk && s.lit === 'true', W + ' the old integer is the Avatar, Refine CQ, every question ' + JSON.stringify(s));

    /* everything the old page asked */
    const has = await p.evaluate(() => {
      const h = document.getElementById('iqp');
      return { laws: iqList().length, blocks: IX_BLOCKS.map(x => !!h.querySelector('#iqx-' + x.id)),
        born: ['wfirst', 'wlast', 'wdate', 'wtime', 'wplace', 'wzone', 'wtype'].filter(i => !h.querySelector('#' + i)), seat: h.querySelectorAll('.iqp-stn').length, cells: h.querySelectorAll('.iqp-sc [data-v]').length };
    });
    ok(has.laws === 63 && has.seat === 7 && has.cells === 11, W + ' the sixty three, by seat, zero to ten ' + JSON.stringify(has));
    ok(has.blocks.length === 3 && has.blocks.every(Boolean), W + ' the archetypes, feelings and actions ' + has.blocks);
    ok(has.born.length === 0, W + ' the name, the birth details and the type, missing ' + has.born);

    /* a press saves, the screen stays, and the answer is still there */
    const a = await p.evaluate(() => +document.querySelector('#iqp .iqp-sc [data-v]').getAttribute('data-a'));
    await p.evaluate(() => document.querySelector('#iqp .iqp-sc [data-v="7"]').click()); await p.waitForTimeout(600);
    s = await at();
    ok(s.all && await p.evaluate(a => CURP.intake.answers[a] === 7, a), W + ' an answer pressed here is saved and the screen stays ' + JSON.stringify(s));

    await p.evaluate(() => document.querySelector('[data-avtile="questions"]').click()); await p.waitForTimeout(700);
    s = await at();
    ok(s.av && s.talk && !s.all && s.lit === 'true', W + ' the Refine CQ tile goes back to the talk ' + JSON.stringify(s));
    await p.evaluate(() => { rqPress('more'); rqPress('all'); }); await p.waitForTimeout(700);
    s = await at();
    ok(s.av && s.all && !s.talk, W + ' All questions opens them in place ' + JSON.stringify(s));
    ok(await p.evaluate(a => CURP.intake.answers[a] === 7, a), W + ' the saved answer is kept');

    await p.evaluate(() => { setTab(TAB.FIELD); render(); }); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !document.body.classList.contains('av-qall') && !document.getElementById('iqp').getBoundingClientRect().width), W + ' leaving takes them down');
    await p.evaluate(() => { setTab(TAB.INTAKE); render(); }); await p.waitForTimeout(600);
    s = await at();
    ok(s.av && !s.all, W + ' the Avatar on its own does not open them ' + JSON.stringify(s));

    /* a place saved on the old tab, and the words that name it */
    ok(await p.evaluate(() => { STORE.set(TAB_KEY, '13'); return tabRead() === 13; }), W + ' a saved place on Intake is still read');
    ok(await p.evaluate(() => ['intake', 'questions', 'refine cq'].every(n => (hubPageOf(n) || {}).k === 13)), W + ' SeaQ opens it by any of its names');
    await p.evaluate(() => { setTab(13); render(); }); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !/\bIntake\b/.test(document.body.innerText)), W + ' no screen word says Intake');
    ok(errs.length === 0, W + ' no page error ' + errs.slice(0, 2));
    await p.close();
  }
  await b.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})();
