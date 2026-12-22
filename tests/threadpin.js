#!/usr/bin/env node
/* ============================================================
   ONE STORY IS ONE THREAD, 22 December. node tests/threadpin.js

   The CQ intelligence review (step 3): "Each new name starts a new thread:
   boss, husband, dad became three. The model sees six past messages. The boss
   is gone when dad arrives." engine/threads.js now pins the thread id when a
   story starts (thrPin) and tests/threads.js holds that half headless. This is
   the page's half, in real Chromium, through the same functions a turn calls:

     PIN    srcThrRecord on a boss turn, a husband turn and a dad turn writes
            ONE row, under the phrase the story opened with; a person who says
            "different thing" gets a second; a worked example writes nothing
     STORY  srcThreadStory hands the model the person's earlier turns of that
            pinned thread, in order, past the recent window and without the
            turn being answered
     BRIEF  those turns ride in the person brief, name taken out, inside the
            1200 character cap

   Checked red first against the build from before this change: the page has
   no thrPin there and each name is its own row.

        NODE_PATH=<playwright> node tests/threadpin.js
        ATUNED_FILE=other.html node tests/threadpin.js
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

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.addInitScript(() => { window.PERSON = nm => { for (let i = 0; i < PEOPLE.length; i++) if (PEOPLE[i].nm === nm) return i; throw new Error(nm + ' is no one'); }; });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);

  g('PIN · boss, husband and dad are one row');
  const r = await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    loadP(PERSON('Lance 15')); setTab(TAB.STORY); render();
    /* a worked example never writes, so the page is told this one is the person's own, the way a loaded record is */
    avOwn = () => true;
    const who = { names: [], emails: [], ids: [] };
    const out = {}; const say = [];
    SRC_CHAT = []; SRC_THR.pin = null; SRC_THR.first = null;
    srcLatestUserTurn = () => { for (let i = SRC_CHAT.length - 1; i >= 0; i--) if (SRC_CHAT[i].w === 'me') return SRC_CHAT[i]; return null; };
    const turns = ['My boss cut me off again in front of everyone.', 'I went quiet and stared at the table.', 'Then at home my husband got loud the same way.',
      'I just froze and said nothing at all.', 'It was my dad who used to do it, I was seven.'];
    turns.forEach((t, i) => {
      SRC_CHAT.push({ w: 'me', t, a: 0, b: t.length });
      srcThrRecord(turns.slice(0, i + 1).join(' '), t, 'moment', who);
      say.push(thrLive(CURP.id, Date.now()).map(x => x.p)); });
    out.say = say; out.rows = thrLive(CURP.id, Date.now());
    out.pinId = SRC_THR.pin && SRC_THR.pin.id;
    SRC_CHAT.push({ w: 'me', t: 'Different thing. My sister borrowed money again.', a: 0, b: 50 });
    srcThrRecord('Different thing. My sister borrowed money again.', 'Different thing. My sister borrowed money again.', 'moment', who);
    out.after = thrLive(CURP.id, Date.now()).map(x => ({ p: x.p, id: x.id }));
    return out; });
  ok(r.rows.length === 1, 'five turns, three names, one row: ' + JSON.stringify(r.say));
  ok(r.rows[0] && r.rows[0].p === 'the boss thing' && r.rows[0].id && r.rows[0].id === r.pinId, 'under the phrase the story opened with, and the id the page pinned: ' + JSON.stringify(r.rows[0]));
  ok(r.after.length === 2 && r.after[0].id !== r.after[1].id, 'a person who says "different thing" gets a second thread: ' + JSON.stringify(r.after));

  g('STORY · the model is handed the whole pinned thread, not the last few messages');
  const s = await p.evaluate(() => {
    const who = { names: [], emails: [], ids: [] };
    SRC_THR.pin = null; SRC_THR.first = null; SRC_CHAT = [];
    const turns = ['My boss cut me off again in front of everyone.', 'I went quiet and stared at the table.', 'Then at home my husband got loud the same way.',
      'I just froze and said nothing at all.', 'It was my dad who used to do it, I was seven.'];
    turns.forEach((t, i) => { SRC_CHAT.push({ w: 'me', t, a: 0, b: t.length }); srcThrRecord(turns.slice(0, i + 1).join(' '), t, 'moment', who); });
    const recent = [{ speaker: 'them', text: turns[3] }];
    const story = srcThreadStory(recent, who);
    const allOfIt = srcThreadStory([], who);
    const brief = srcPersonBriefNow(who, turns[4], story);
    return { story, allOfIt, brief: brief && brief.text, none: (SRC_THR.pin = null, SRC_THR.first = null, srcThreadStory([], who)) }; });
  ok(JSON.stringify(s.story) === JSON.stringify(['My boss cut me off again in front of everyone.', 'I went quiet and stared at the table.', 'Then at home my husband got loud the same way.']),
    'the earlier turns, in order, without the turn being answered and without what the recent window already holds: ' + JSON.stringify(s.story));
  ok(s.allOfIt.length === 4, 'with an empty window all four earlier turns: ' + s.allOfIt.length);
  ok(s.none.length === 0, 'no pinned thread, no story');
  ok(s.brief && /Earlier in this story/.test(s.brief) && s.brief.indexOf('My boss cut me off again') >= 0, 'the person brief carries them');
  ok(s.brief && s.brief.length <= 1200, 'inside the 1200 character cap: ' + (s.brief || '').length);

  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
