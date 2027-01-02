#!/usr/bin/env node
/* ============================================================
   WHERE THE APP OPENS, WHERE A FIRST VISITOR LANDS, AND WHERE THEY LEFT OFF.
   9 October, then 23 October.

   env NODE_PATH=/opt/node22/lib/node_modules PLAYWRIGHT_BROWSERS_PATH=$PW_DIR \
     node tests/landing.js
   LANDING_HTML=file   runs against another build, for checking the checker

   The owner, 9 October: "when a first time user goes from the funnel to
   the questions to the app, I want them to start on the summary screen. For
   the first time after that, it'll just be persistent to wherever they left
   off. But we want to give them right away information on their summary
   reading."

   The owner, 23 October: "the app opens on Discover. So when you click
   Discover, you only get the journal and the imprints and the release." And:
   "Yeah, I've changed that rule. The most important portions of the app are
   core loop... That really is the journal to the release."

   So a device with no memory opens on Discover's journal page (TABHOME,
   engine/core.js), where it opened on the Field before. Since 27 November
   Discover has two doors, Journal and Imprints, and the Journal is still
   integer 0 and still home. The one
   first landing keeps his 9 October target, Summary, because that ruling is
   about exactly the funnel's first arrival and the gift's line stands on it;
   that is a default the UX seat took, his to overrule, written at
   tabLandFirst in ui/panels.js. This file holds it, in a real browser, on a
   clean browser each time:

     a device that has never been anywhere opens on Discover, pressed, and
     the opening is named once, TABHOME;
     the surface a person leaves is the surface they are on after a reload,
     except Settings, which has no door of its own and is never remembered;
     the wordmark goes home, to Discover;
     the record arriving in a link from the funnel lands on Summary, and
     Summary is showing the reading, not an empty page, and Discover is the
     section a press on the bar opens from there;
     it does that once: after the person has gone elsewhere, a second link
     does not pull them back, and a reload keeps where they were;
     a device that already remembers another surface is brought to Summary
     by its first link, which is the case that proves the landing acts and is
     not the cold open passing for it;
     the first run closing lands on Summary too, once, from wherever the
     person was, and not again.

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST, the standing
   rule: run with LANDING_HTML at the build from a4c2872b, it fails the cold
   open, the named opening, the wordmark and the press on Discover from the
   first landing, each by name (there, Summary sat inside Discover, so the
   press went back to Summary), and passes the memory and every first
   landing, which did not change.

   CHANGED 22 DECEMBER, his words: "Everyone lands on the Story page after
   their login, their first login. They are taken straight to the Story
   page. There should be a pop-up with the tutorial." This REVERSES the 9
   October first-arrival ruling above for every first arrival: the quiz
   link, the funnel link, the first run closing and the first sign in all
   land on Discover's Journal (TAB.STORY, the Story page, which is TABHOME),
   once per device, and spend source.landed. Summary is no longer a landing,
   so the expectations that said Summary now say Story. Every assertion is
   kept and retargeted, none is dropped: where a check used the landing as
   proof that it moved a person, it now starts the person somewhere that is
   not Story, so the move is still proved and is not the cold open passing
   for it. The tutorial on that landing is tests/firstrun.js.

   CHANGED 31 DECEMBER, his words: "let's have them log into the summary
   page ... encourage them over to the story page to begin their journey."
   Somebody carrying quiz answers lands on Summary, once, and its one button
   opens Story. Nobody else moves: no answers is still Story.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const SRC = process.env.LANDING_HTML ? path.resolve(process.env.LANDING_HTML) : path.join(ROOT, 'source.html');
const CHROME = process.env.CHROME || require('playwright').chromium.executablePath();

let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAIL++; console.log('  FAIL  ' + m); } };
const booted = pg => pg.waitForFunction(() => typeof isBooted === 'function' && isBooted(), null, { timeout: 30000 });
/* A REAL PRESS WAITS FOR THE PAGE TO SETTLE. Measured 23 October, on the
   build from before this change as well as this one: a press on the bar or
   the wordmark inside about a second and a half of isBooted() turning true
   can be dropped, the document seeing mousedown and mouseup and no click.
   Six of six presses on a section button, two of four on the wordmark; none
   in eight presses after 1500 ms. That race is not what this file holds, so
   a real press here comes after the wait, and the race is filed on its own. */
const settle = pg => pg.waitForTimeout(1500);
/* the opening is read as TAB.STORY, Discover's Journal, and not through
   TABHOME, so a build that has no TABHOME is measured against the same
   surface rather than against undefined */
const state = pg => pg.evaluate(() => ({
  tab: S.tab, field: TAB.FIELD, summary: TAB.SUMMARY, discover: TAB.STORY, compass: TAB.COMPASS, settings: TAB.SETTINGS,
  home: typeof TABHOME === 'undefined' ? null : TABHOME,
  sec: [...document.querySelectorAll('#secbar .secb[aria-pressed=true]')].map(b => b.getAttribute('data-sec')).join(','),
  kept: STORE_BOUND ? STORE.get('source.tab') : null, landed: STORE_BOUND ? STORE.get('source.landed') : null,
}));

/* somebody who answered today's questions (tests/lib/quizlink.js) */
async function payloadFromQuiz() {
  return require('./lib/quizlink.js').link(2);
}

(async () => {
  for (const f of [SRC]) if (!fs.existsSync(f)) { console.log(path.relative(ROOT, f) + ' is missing: build first'); process.exit(1); }
  const browser = await chromium.launch({ executablePath: CHROME });
  require('./net.js').guardBrowser(browser);
  const payload = await payloadFromQuiz(browser);
  ok(typeof payload === 'string' && payload.length > 40, 'the quiz made a link to land from, ' + (payload || '').slice(0, 24) + '...');

  console.log('\n=== a device that has never been anywhere opens on Discover, then where it was left ===');
  {
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const pg = await cx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' }); await booted(pg);
    let s = await state(pg);
    ok(s.tab === s.discover && s.sec === 'discover', 'a clean device opens on Discover\'s Journal, with Discover pressed: tab ' + s.tab + ', pressed ' + s.sec);
    ok(s.home === s.discover, 'and the opening is named once, TABHOME, and it is the Journal: ' + s.home);
    await pg.evaluate(() => setTab(TAB.COMPASS));
    await pg.reload({ waitUntil: 'load' }); await booted(pg);
    s = await state(pg);
    ok(s.tab === s.compass, 'leaving on Compass, a reload opens on Compass, ' + s.tab);
    await pg.evaluate(() => setTab(TAB.SETTINGS));
    await pg.reload({ waitUntil: 'load' }); await booted(pg);
    s = await state(pg);
    ok(s.tab === s.compass, 'Settings is not remembered: the reload is back on Compass, ' + s.tab);
    ok(s.landed === null, 'and moving about does not count as a first landing');
    /* A HELD TAB IS NOT REOPENED, 17 November. Character came off the bar
       ("hide character for now") carrying .held in TABEXTRA. A device whose
       store says 11 from before that, written straight into the store the
       way an older build wrote it, opens on TABHOME rather than on a page
       with no door, and nothing pressed on the bar. */
    await pg.evaluate(() => { STORE.set('source.tab', String(TAB.MASKS)); });
    await pg.reload({ waitUntil: 'load' }); await booted(pg);
    s = await state(pg);
    const held = await pg.evaluate(() => ({ masks: TAB.MASKS, held: !!(TABEXTRA[TAB.MASKS] && TABEXTRA[TAB.MASKS].held), bar: tabOnBar(TAB.MASKS) }));
    ok(held.held && !held.bar && s.tab === s.home && s.sec === 'discover',
      'a stored Character tab, held off the bar, reopens on home with Discover pressed, not on a page with no door: tab ' + s.tab + ', pressed ' + s.sec + ', ' + JSON.stringify(held));
    await pg.evaluate(() => setTab(TAB.MASKS));
    s = await state(pg);
    ok(s.kept !== String(held.masks), 'and opening it by its integer does not write it as the tab to reopen, store holds ' + s.kept);
    await pg.evaluate(() => setTab(TAB.COMPASS));
    await settle(pg); await pg.click('#brand'); await pg.waitForTimeout(300);
    s = await state(pg);
    ok(s.tab === s.discover && s.sec === 'discover', 'the wordmark goes home, to Discover, ' + s.tab);
    ok(errs.length === 0, 'no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
    await cx.close();
  }

  console.log('\n=== Play: the Avatar stands first on the strip, and a press on Play still opens the Field ===');
  {
    /* RULED 22 DECEMBER, his words: "Under the play menu, when I click play,
       I want the avatar left of the field, but I want it to start on the
       field... I want it far left on that primary menu." Two facts that look
       like one: the strip's order, and the surface a first press opens. secGo
       sends a first press to the section's first TABDEF entry, so moving the
       Avatar to the front without naming the Field as the door would have
       opened the Avatar. Both the data order and the buttons a person sees
       are read, since the markup is written by hand and can drift from TABDEF. */
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const pg = await cx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' }); await booted(pg);
    const o = await pg.evaluate(() => ({
      data: TABDEF.filter(t => t.sec === 'play').map(t => t.k),
      bar: [...document.querySelectorAll('.tabgrp[data-sec="play"] .tabtop')].map(b => +b.getAttribute('data-tabk')),
      avatar: TAB.INTAKE, field: TAB.FIELD,
    }));
    ok(o.data[0] === o.avatar && o.data[1] === o.field, 'TABDEF puts the Avatar first in Play, then the Field: ' + o.data.join(','));
    ok(o.bar[0] === o.avatar && o.bar[1] === o.field, 'and the buttons stand in that order, Avatar far left: ' + o.bar.join(','));
    await settle(pg); await pg.click('#secbar .secb[data-sec="play"]'); await pg.waitForTimeout(400);
    const s = await state(pg);
    ok(s.tab === o.field && s.sec === 'play', 'a first press on Play opens the Field, not the Avatar: tab ' + s.tab + ', pressed ' + s.sec);
    ok(errs.length === 0, 'no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
    await cx.close();
  }

  console.log('\n=== one word for the imprints: nothing a person reads says Bank or Impressions for them ===');
  {
    /* RULED 22 DECEMBER, his words: "change the bank icon to imprint. Or
       imprints." The Journal's bank button and the Summary panel's heading
       each had their own word for the same held things. Only the name a
       person reads moves; ids, classes and the engine's bank names stay. */
    const html = fs.readFileSync(SRC, 'utf8');
    ok(!/class="smp-imphd">Impressions</.test(html), 'the Summary panel heading does not say Impressions');
    ok(!/<span>Bank<\/span><\/button>'/.test(html), 'the Journal\'s bank button does not say Bank');
    ok(/'Imprints'\+\(apn\?/.test(html), 'and its spoken name is Imprints');
  }

  console.log('\n=== the funnel hands over a record: Summary with the reading, once, and one button to Story ===');
  {
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const pg = await cx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('file://' + SRC + '?dev=1#r=' + payload, { waitUntil: 'load' }); await booted(pg);
    await pg.waitForTimeout(800);
    let s = await state(pg);
    /* CHANGED 31 December: Summary (see the header). */
    ok(s.tab === s.summary, 'the first arrival from the funnel lands on Summary, ' + s.tab);
    ok(s.landed === '1', 'and the device is marked as landed');
    /* the reading the quiz handed over is still whole, and Summary still shows
       it when a person goes there: this was the Summary landing's own check */
    const read = await pg.evaluate(() => { const b = document.getElementById('sumbody'); return { len: b ? b.innerText.length : 0, cq: Math.round(compute().CQ), unread: compute().unread }; });
    ok(!read.unread && read.len > 60, 'Summary is showing the reading, not an empty page: ' + read.len + ' characters, coherence ' + read.cq);
    const go = await pg.evaluate(() => [...document.querySelectorAll('#sumbody [data-sumdo]')].map(b => b.getAttribute('data-sumdo') + ':' + b.textContent));
    ok(go.length === 1 && go[0] === 'story:Tell SeaQ', 'one button on it, to Story: ' + JSON.stringify(go));
    /* 2 January: one press further, behind The Daily's Full reading button */
    await settle(pg); await pg.click('#tdymore-b'); await pg.click('#sumbody [data-sumdo]'); await pg.waitForTimeout(500);
    s = await state(pg);
    ok(s.tab === s.discover, 'and a press on it opens Story, ' + s.tab);
    await pg.evaluate(() => setTab(TAB.SUMMARY)); await pg.waitForTimeout(300);
    /* and the journal is a press away, on the bar a person sees */
    await settle(pg); await pg.click('#secbar .secb[data-sec="discover"]'); await pg.waitForTimeout(400);
    s = await state(pg);
    ok(s.tab === s.discover && s.sec === 'discover', 'from Summary a press on Discover opens the journal page, ' + s.tab);
    await pg.evaluate(() => setTab(TAB.FIELD));
    await pg.reload({ waitUntil: 'load' }); await booted(pg);
    s = await state(pg);
    ok(s.tab === s.field, 'after going to the Field, a reload stays on the Field, ' + s.tab);
    await pg.goto('about:blank'); await pg.goto('file://' + SRC + '?dev=1#r=' + payload, { waitUntil: 'load' }); await booted(pg);
    await pg.waitForTimeout(800);
    s = await state(pg);
    ok(s.tab === s.field, 'a second link does not pull the person back to Summary, ' + s.tab);
    ok(errs.length === 0, 'no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
    await cx.close();
  }

  console.log('\n=== a device that remembers another surface is brought to Summary by its first link, once ===');
  {
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const pg = await cx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' }); await booted(pg);
    await pg.evaluate(() => setTab(TAB.COMPASS));
    await pg.goto('about:blank'); await pg.goto('file://' + SRC + '?dev=1#r=' + payload, { waitUntil: 'load' }); await booted(pg);
    await pg.waitForTimeout(800);
    const s = await state(pg);
    ok(s.tab === s.summary && s.landed === '1', 'the first link moves the person from Compass to Summary and marks the device, tab ' + s.tab + ', landed ' + s.landed);
    ok(errs.length === 0, 'no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
    await cx.close();
  }

  console.log('\n=== a first arrival with no reading lands on Story, and the first landing is spent there ===');
  {
    /* RULED 21 DECEMBER, his words: "if people come in, and they don't take
       the quiz, they're dropped off at the journal." A first arrival with
       nothing measured has no reading for Summary to show, and the owner saw
       exactly that empty page after his first sign in. So the landing goes
       to Discover and leaves source.landed unset, which keeps the one
       Summary landing for the day the person does have a reading.
       CHANGED 22 December: there is no Summary landing to keep. Every first
       arrival lands on Story and spends the landing, with a reading or
       without, so the later quiz link no longer pulls anyone anywhere. */
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const pg = await cx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' }); await booted(pg);
    await pg.evaluate(() => setTab(TAB.COMPASS));
    await pg.evaluate(() => { obOpen(); });
    await pg.waitForSelector('#ob', { state: 'attached', timeout: 8000 });
    await pg.evaluate(() => { obClose('done'); });
    await pg.waitForTimeout(500);
    let s = await state(pg);
    const un = await pg.evaluate(() => !!compute().unread);
    ok(un, 'this person has no reading');
    ok(s.tab === s.discover, 'the first run closing with no reading lands on the journal, not an empty Summary, ' + s.tab);
    ok(s.landed === '1', 'and the first landing is spent, landed ' + s.landed);
    await pg.evaluate(() => setTab(TAB.COMPASS));
    await pg.goto('about:blank'); await pg.goto('file://' + SRC + '?dev=1#r=' + payload, { waitUntil: 'load' }); await booted(pg);
    await pg.waitForTimeout(800);
    s = await state(pg);
    ok(s.tab === s.compass && s.landed === '1', 'the same person later with a quiz record is not pulled off where they were, tab ' + s.tab + ', landed ' + s.landed);
    ok(errs.length === 0, 'no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
    await cx.close();
  }

  console.log('\n=== the first run closing with a reading lands on Summary, once ===');
  {
    const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const pg = await cx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' }); await booted(pg);
    /* a person with a reading, the way a quiz record makes one: the link
       loads it, then the first landing is put back unspent so the close
       below is the first arrival that is being measured */
    await pg.goto('about:blank'); await pg.goto('file://' + SRC + '?dev=1#r=' + payload, { waitUntil: 'load' }); await booted(pg);
    await pg.waitForTimeout(800);
    await pg.evaluate(() => { STORE.set('source.landed', ''); });
    const un = await pg.evaluate(() => !!compute().unread);
    ok(!un, 'this person has a reading');
    await pg.evaluate(() => setTab(TAB.COMPASS));
    await pg.evaluate(() => { obOpen(); });
    await pg.waitForSelector('#ob', { state: 'attached', timeout: 8000 });
    await pg.evaluate(() => { obClose('done'); });
    await pg.waitForTimeout(500);
    let s = await state(pg);
    ok(s.tab === s.summary, 'closing the first run with a reading lands on Summary, ' + s.tab);
    /* CHANGED 22 December: the second close used to start from Discover and
       expect Discover, which a Story landing would pass by itself. It starts
       on Compass now, so staying there proves the landing is spent. */
    await pg.evaluate(() => setTab(TAB.COMPASS));
    await pg.evaluate(() => { obOpen(); }); await pg.waitForTimeout(200);
    await pg.evaluate(() => { obClose('done'); }); await pg.waitForTimeout(500);
    s = await state(pg);
    ok(s.tab === s.compass, 'and the next close leaves the person where they were, on Compass, ' + s.tab);
    ok(errs.length === 0, 'no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
    await cx.close();
  }

  await browser.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})();
