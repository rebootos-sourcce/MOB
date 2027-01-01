#!/usr/bin/env node
/* ============================================================
   CQ'S DAILY SUMMARY IS THE SUMMARY PAGE, 25 December. node tests/hubday.js

   The owner: "CQ should also be able to do a daily summary", "the type of
   summary that is in the summary section". CQ says it a view at a time
   (ui/hubday.js). Real Chromium, the network shut. Every view's sentence is
   held against what the Summary page itself has drawn.

   Red first on 829868ad7: "give me my daily summary" read a day summary the
   page does not draw, and "how was today" was not heard.

        NODE_PATH=<playwright> node tests/hubday.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const flat = s => String(s).replace(/ ([.,;:!?])/g, '$1').replace(/\s+/g, ' ').trim();

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  let asked = 0; await cx.route(/\.workers\.dev\//, r => { if (/talk\/reply/.test(r.request().url())) asked++; return r.abort(); });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    window.ASK = t => { HUB.log.splice(0, HUB.log.length - 1); const last = HUB.log[HUB.log.length - 1]; const took = hubTry(t), now = HUB.log[HUB.log.length - 1]; return { took, line: now && now !== last ? now.line : '' }; };
    /* the Summary as drawn, the hover meanings out, and the Energetics bars */
    window.PAGE = () => { setTab(TAB.SUMMARY); render();
      /* TURNED OVER 1 January: today's reading is the Summary's page 4 */
      const row = document.querySelector('#sumstackl .ss-bar[data-pg="4"]'); if (row) row.click(); const c = document.getElementById('sumbody').cloneNode(true);
      c.querySelectorAll('.s-un').forEach(e => e.remove()); c.querySelectorAll('p,div').forEach(e => e.append(' '));
      const t = c.textContent; setTab(TAB.STORY); return t; }; });
  const say = t => p.evaluate(t => ASK(t), t);
  /* every view of one reading, said by saying next until CQ stops asking */
  const whole = async first => { const L = [(await say(first)).line]; while (/Next, more, or stop\?$/.test(L[L.length - 1]) && L.length < 8) L.push((await say('next')).line); return L; };
  const views = ['score', 'mind', 'body', 'energy', 'spirit'];
  const held = () => p.evaluate(() => hdayViews(computeSeen()).map(v => ({ k: v.k, say: v.say, more: v.more })));

  g('A LOADED EXAMPLE · each view is on the Summary page');
  await p.evaluate(() => { loadP(2); render(); });
  const page = flat(await p.evaluate(() => PAGE())), L = await whole('give me my daily summary'), V = await held();
  L.forEach(l => console.log('        ' + l));
  ok(V.map(v => v.k).join() === views.join(), 'the views, in the page\'s order: ' + V.map(v => v.k));
  ok(L.length === 5 && /record\. Your daily summary/.test(L[0]), 'a view a turn, and the example is named: ' + L.length);
  /* the score view lists the bar's three figures; the others are the page's sentences */
  const onPage = (v, pg) => v.k === 'score' ? (v.say.match(/\d+%/g) || []).length === 3 && v.say.match(/\d+%/g).every(f => pg.indexOf(f) >= 0) : pg.indexOf(flat(v.say)) >= 0;
  V.forEach((v, i) => ok(L[i].indexOf(v.say) >= 0 && onPage(v, page), v.k + ' is the page\'s own'));
  const dq = (/Shadow weight is (\d+%)/.exec(page) || [])[1];
  await say('give me my daily summary');
  const more = (await say('more about my body')).line;
  ok(dq && more.indexOf('Shadow weight is ' + dq) >= 0, 'more on the body says the page\'s ' + dq + ': ' + more);
  const stop = (await say('stop')).line;
  ok(stop === 'Okay. It\u2019s all on your Summary page.', 'stop stops: ' + stop);
  ok((await p.evaluate(() => hubIntent('next', {}))) === null, 'and next means nothing after it');
  await say('how was today'); await say('how many points do I have');
  ok((await p.evaluate(() => hubIntent('next', {}))) === null, 'another ask ends the reading');
  ok((await p.evaluate(() => S.tab === TABREAL(TAB.STORY))), 'the page did not move');
  /* typed, the one route that opens the talk text: the summary still draws none of it */
  const drawn = await p.evaluate(() => { TALKR.rows.length = 0; HUB.typing = true; stRender(); const took = hubTypedAsk('give me my daily summary'); hubTry('next');
    const o = { took, rows: TALKR.rows.length, text: ['cqread', 'sttap', 'hubcard'].map(i => { const e = document.getElementById(i); return e && !e.hidden ? e.innerText : ''; }).join(''), seen: /Your daily summary|reaches the body/.test(document.body.innerText) };
    HUB.typing = false; stRender(); return o; });
  ok(drawn.took && !drawn.rows && !drawn.text && !drawn.seen, 'nothing is drawn on the CQ screen: ' + JSON.stringify(drawn));

  g('AN EMPTY DAY · said so, with one thing to do');
  await p.evaluate(() => { loadP(0); render(); });
  const none = (await say('how was today')).line; console.log('        ' + none);
  ok(/^Your Summary has no reading yet\. One thing to do next: tell me one true story\.$/.test(none), 'a blank record: ' + none);
  /* a record of their own with a reading on it: an example's, taken in as theirs */
  const own = await p.evaluate(() => { loadP(2); const o = saveProfile(CURP); loadP(0); o.name = 'Sam'; o.story = { entries: [] }; const got = pImport(JSON.stringify(o)); render(); return !!got && !showOnly() && !computeSeen().unread; });
  ok(own, 'a record of their own with a reading is up');
  await p.evaluate(() => { CURP.story = { entries: [{ t: new Date(Date.now() - 3 * 864e5).toISOString(), text: 'My boss yelled at me in front of everyone and I felt ashamed and angry.' }] }; pSave(); render(); });
  const old = (await say('what did I do today')).line; console.log('        ' + old);
  ok(/Nothing new from you today\. One thing to do next: /.test(old) && !/Today you/.test(old), 'a story from another day is not today: ' + old);

  g('A DAY WITH SOMETHING ON IT · one closing sentence');
  await p.evaluate(() => { CURP.story.entries.push({ t: new Date().toISOString(), text: 'My boss yelled at me again and I felt ashamed.' }); pSave(); render(); });
  const pg = flat(await p.evaluate(() => PAGE())), D = await whole('give me my daily summary'), DV = await held();
  D.forEach(l => console.log('        ' + l));
  DV.forEach((v, i) => ok(D[i].indexOf(v.say) >= 0 && (onPage(v, pg) || /^Your (root|domain|first)/.test(v.say)), v.k + ' is the page\'s own'));
  const all = D.join(' ');
  ok((all.match(/Today you /g) || []).length === 1 && /Today you told the boss thing/.test(D[D.length - 1]), 'what they did is one sentence, at the end: ' + D[D.length - 1]);
  ok(/One thing to do next: |Nothing else is due today\./.test(D[D.length - 1]), 'and one next step');
  ok(!D.some(l => l === 'Okay.'), 'no line was held back');

  g('A RELEASE TODAY · the change it made, ending on the page\'s figure');
  const rel = await p.evaluate(() => { const r = computeSeen(), i = r.loaded[0] ? r.loaded[0].i : 1; return rcptWrite(CURP, { id: relRunId(), pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: [i], lines: 20, said: 20, put: 0, fresh: 1, halted: false, cq0: r.CQ, cq1: r.CQ, dq0: r.DQ + 4, dq1: r.DQ, entry: null }); });
  const q = flat(await p.evaluate(() => PAGE())), R = await whole('how was today'), is = (/Shadow weight is (\d+%)/.exec(q) || [])[1];
  console.log('        ' + R[0] + '\n        ' + R[R.length - 1]);
  ok(rel.ok !== false && new RegExp('your shadow weight went from \\d+% to ' + is + '\\.').test(R[0]), 'the change ends on the page\'s ' + is + ': ' + JSON.stringify(rel));
  ok(/finished a release/.test(R[R.length - 1]), 'and the release is in the closing sentence');

  ok(asked === 0, 'no model was asked for any of it: ' + asked);
  ok(errs.length === 0, 'no page error: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed'); fails.forEach(f => console.log('  - ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
