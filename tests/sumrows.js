/* ============================================================
   THE SUMMARY IS AN INDEX AND FOUR PAGES. node tests/sumrows.js

   The owner, 1 January, typed: "the left-hand side needs to be broken down by
   like dividing lines, and each dividing is a group of like one page... That
   way we can get rid of the insight entirely on the right side."

   Held at 1440 and 390, on worked examples and on a record of their own: four
   groups with a line between, every row opens its group's page with that row
   marked and its item in view, no Insight panel on Summary (and it is still
   on the Field), a new name and a new birth repaint at once, page 4 moves
   with a story and a release, and an empty record says what puts a page in.
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + (process.env.ATUNED_FILE || path.resolve(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; console.log((c ? '  ok    ' : '  FAIL  ') + m); if (!c) fails.push(m); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    console.log('\n=== ' + w + ' ===');
    const cx = await browser.newContext({ viewport: { width: w, height: h } });
    await cx.route(/^https?:/, r => r.abort());
    const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    const open = async who => { await p.evaluate(who => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.FIELD);
      if (who === null) { loadP(0); loadProfile(pNew('Nobody yet')); } else loadP(who);
      setTab(TAB.SUMMARY); render();
      /* 2 January: the Summary's four pages and their rail stand in the pop-up
         behind The Daily's Full reading button (ui/thedaily.js), so it is opened
         before they are read. tests/thedaily.js holds the first view. */
      tdyMoreOpen(); }, who); await p.waitForTimeout(500); };
    const see = () => p.evaluate(() => { const q = s => document.querySelector(s), vis = e => { const r = e && e.getBoundingClientRect(); return !!r && r.width > 0 && r.height > 0; };
      return { pg: q('#sumbody .sm-page').dataset.pg, title: q('#sumbody .sm-title').textContent,
        on: [...document.querySelectorAll('#sumstackl .ss-bar[aria-pressed=true]')].map(b => b.getAttribute('data-tip-k')),
        items: [...document.querySelectorAll('#sumbody [data-ss]')].map(e => e.dataset.ss),
        insight: vis(q('#insight')), rcol: vis(q('#rcol')), seaq: vis(q('#sumtalkb')), story: !!q('#sumbody .s-story'),
        text: q('#sumbody').innerText.replace(/\s+/g, ' '), go: document.querySelectorAll('#sumbody [data-sumgo]').length,
        side: document.documentElement.scrollWidth > innerWidth }; });
    const press = async k => { await p.evaluate(k => [...document.querySelectorAll('#sumstackl .ss-bar')].find(b => b.getAttribute('data-tip-k') === k).click(), k); await p.waitForTimeout(150); };

    for (const who of ['Derek', 'Ana']) {
      await open(await p.evaluate(who => PEOPLE.findIndex(x => x.nm === who), who));
      const rows = await p.$$eval('#sumstackl .ss-bar', a => a.map(b => ({ k: b.getAttribute('data-tip-k'), pg: b.dataset.pg,
        line: getComputedStyle(b, '::before').height })));
      const groups = [1, 2, 3, 4].map(g => rows.filter(r => r.pg === String(g)).map(r => r.k));
      ok(groups[0].join() === 'Name,Born,Sun,Moon,Rising,Year' && groups[1][0] === 'Life path' && groups[2].join() === 'Profile,Personality gate,Design gate,Gene key'
        && groups[3][0] === 'Today', who + ': four groups, ' + JSON.stringify(groups));
      ok(rows.filter(r => r.line === '1px').map(r => r.pg).join() === '2,3,4', who + ': a line stands between the groups');
      let s = await see();
      ok(s.pg === '1' && s.on.join() === 'Name', who + ': it opens on page 1 with the first row marked: ' + s.pg + ' ' + s.on);
      const bad = [];
      for (const r of rows) {
        await press(r.k); s = await see();
        const inView = await p.evaluate(k => { const e = [...document.querySelectorAll('#sumbody [data-ss]')].find(x => x.dataset.ss === k);
          const q = e && e.getBoundingClientRect(); return !!q && q.top < innerHeight && q.bottom > 0; }, r.k);
        if (!(s.pg === r.pg && s.on.join() === r.k && s.items.indexOf(r.k) >= 0 && inView && !s.side)) bad.push(r.k + ' ' + s.pg + ' ' + s.on + ' ' + inView);
        if (s.insight || s.rcol || !s.seaq) bad.push(r.k + ': insight ' + s.insight + ' rail ' + s.rcol + ' seaq ' + s.seaq);
      }
      ok(!bad.length, who + ': every one of ' + rows.length + ' rows opens its page, marked and in view, with no Insight panel: ' + bad.join(' | '));
      await press('Sun'); s = await see();
      ok((s.text.match(/claim/g) || []).length === 1, who + ': whose claim is said once on the page');
      await p.focus('#sumstackl .ss-bar[data-pg="3"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); s = await see();
      ok(s.pg === '3' && s.on.join() === 'Profile', who + ': Enter opens a page too');
    }
    await p.evaluate(() => { setTab(TAB.FIELD); render(); }); await p.waitForTimeout(400);
    ok(await p.evaluate(() => { const e = document.getElementById('rcol'); return getComputedStyle(e).display !== 'none'; }), 'the right rail is still on the Field');

    await open(null);
    let s = await see();
    ok(s.pg === '4' && /Where to start/i.test(s.text) && s.items.join() === 'Today', 'an empty record opens on the four doors and prints no item: ' + s.items);
    for (const [k, pg] of [['Born', '1'], ['Life path', '2'], ['Human design', '3']]) {
      await press(k); s = await see();
      ok(s.pg === pg && /birth date, time and place put this page in/.test(s.text) && s.go === 1 && !/\b0\b/.test(s.text), 'page ' + pg + ' with no birth says what puts it in, one button: ' + s.go);
    }
    await p.click('#sumbody [data-sumgo]'); await p.waitForTimeout(500);
    ok(await p.evaluate(() => S.tab === TAB.INTAKE && !!document.getElementById('wdate') && document.getElementById('wdate').getBoundingClientRect().height > 0), 'the button goes to the birth details form');

    /* their own record: the name, then the birth, each repaints at once */
    await p.evaluate(() => { CURP.who.first = 'Derek'; pSave(); setTab(TAB.SUMMARY); render(); tdyMoreOpen(); }); await p.waitForTimeout(300); await press('Name'); s = await see();
    ok(/Derek means/.test(s.text), 'a name repaints page 1');
    await p.evaluate(() => { CURP.who.first = 'Thomas'; pSave(); render(); }); await p.waitForTimeout(200); s = await see();
    ok(/Thomas means/.test(s.text) && !/Derek means/.test(s.text), 'a changed name repaints page 1 at once');
    await p.evaluate(() => { CURP.who.born = { date: '1987-01-19', time: '06:50', place: 'Boulder, CO' }; pSave(); render(); }); await p.waitForTimeout(300); s = await see();
    ok(s.items.indexOf('Sun') >= 0 && /Capricorn/.test(s.text), 'a birth puts the sky on page 1');
    await p.evaluate(() => { STORE.set('resel', 'E'); render(); }); s = await see();
    ok(s.items.indexOf('Year') >= 0 && s.items.indexOf('Sun') < 0, 'only Eastern open on the Field: page 1 keeps the year alone of the sky: ' + s.items);
    await p.evaluate(() => { STORE.set('resel', 'WN'); render(); }); s = await see();
    ok(s.items.indexOf('Sun') >= 0 && s.items.indexOf('Year') < 0, 'only Western open: the signs and no year: ' + s.items);
    await p.evaluate(() => { STORE.set('resel', ''); render(); });
    await press('Today'); const a = (await see()).text;
    await p.evaluate(() => { ['My boss shouted at me and I felt small and ashamed.'].forEach(x => { ST_TEXT = x; ST_PARSED = parseStory(x); stCommit(); }); ST_TEXT = ''; setTab(TAB.SUMMARY); render(); tdyMoreOpen(); });
    await p.waitForTimeout(400); await press('Today'); const b = (await see()).text;
    ok(a !== b, 'a story moves page 4: ' + a.slice(0, 200) + ' || ' + b.slice(0, 200));
    await p.evaluate(() => { /* a release writes the field's own charge down, on the feeling and on the address */ Object.keys(S.charge).forEach(k => { S.charge[k] = 0; }); S.addr = {}; pSave(); render(); });
    await p.waitForTimeout(300); const c = (await see()).text;
    ok(c !== b, 'and charge released moves it again');
    ok(!errs.length, 'no page errors ' + errs.join(' | '));
    await cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
