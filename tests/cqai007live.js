#!/usr/bin/env node
/* ============================================================
   CQAI-007 / CR-04, THE CLAIMS GROUNDING IS LIVE IN V1, PROVEN IN A REAL
   BROWSER. The engine half (srcVetLine's model door, srcClaimsVerdict) has
   its own gate in tests/cqai007.js and tests/srctalk2.js. What nothing
   proved until now is that the shipped v1 reply path actually RUNS that
   grounding. Production has TALK_V2_ENABLED unset (WHATS-RUNNING.md), so
   every real reply takes the v1 route, and before this change that route
   read a reply only against the broad story, never against the one turn the
   v1 model was actually sent.

        NODE_PATH=/opt/node22/lib/node_modules node tests/cqai007live.js
        ATUNED_FILE=old.html   runs the same walk against a build without
                               the fix, where the ungrounded claim is shown

   THE WALK. Talk on, consent given once, typed turns down the same journal.
   The first turn seeds a word ("furious"). The stand-in v1 server answers the
   second with that word quoted back, which is his and is shown (the friend
   door, 21 December), and the third with "You said “humiliated”.", a word
   he never said, which is held (srcFriendCut, engine/qcheck.js). The control
   turn quotes a word the turn itself carries.

   No count is typed into this file. Read the result off the run.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser, TALK } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAIL++; console.log('  FAIL  ' + m); } };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const VOICE = /\.workers\.dev\/v1\/voice\/synthesize$/;

/* the v1 reply the stand-in server gives for a turn. A turn that mentions
   the sister gets the quoting claim; anything else gets a safe reflection. */
const QUOTE_CLAIM = 'You said “furious”.', FALSE_CLAIM = 'You said “humiliated”.';
function replyFor(text) {
  if (/train/i.test(text)) return FALSE_CLAIM;
  return /sister|cancel/i.test(text) ? QUOTE_CLAIM : 'That sounds hard.';
}

async function context(browser) {
  const cx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await cx.route(TALK, r => {
    const q = r.request();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    // capabilities: v1 ready, v2 configured-off -> the production v1 route
    if (q.method() === 'GET') return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({
      version: 2, apiRevision: 'talk-capabilities-1', identityVersion: 'source-identity-1',
      v1: { state: 'ready' }, v2: { state: 'configured-off' }, provider: 'Anthropic', model: 'stand-in' }) });
    const text = (q.postDataJSON() || {}).text || '';
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ line: replyFor(text), left: 40 }) });
  });
  await cx.route(VOICE, r => r.request().method() === 'OPTIONS'
    ? r.fulfill({ status: 204, headers: CORS })
    : r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: Buffer.alloc(44) }));
  return cx;
}

async function openPage(cx) {
  const p = await cx.newPage();
  p.errs = []; p.on('pageerror', e => p.errs.push(String(e && e.message || e)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 });
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); setTab(TAB.STORY); render(); });
  await p.waitForTimeout(200);
  return p;
}

async function consent(p) {
  /* RULING 262, 18 December: the question and its switch are off the page,
     so no press gives a yes (tests/srcmodelpage.js GONE holds it). The
     dormant route is driven the way tests/talkloop.js always has, with the
     yes set inside the page, after checking the door really is gone. */
  if (await p.evaluate(() => srcModelConsentNow() === 'yes')) return true;
  await p.evaluate(() => { STV.typed = false; STV.chat = true; srcTurnCommit('Hello.'); });
  await p.waitForFunction(() => SRC_MODEL.on !== null && !SRC_MODEL.asking, null, { timeout: 8000 }).catch(() => {});
  if (await p.evaluate(() => document.querySelectorAll('#srcmodelask, #srcmodelyes, #srcmodel, #srcmodelsession').length)) return false;
  await p.evaluate(() => { if (!SRC_MODEL.by) return; SRC_MODEL.page = { c: 'yes', by: SRC_MODEL.by, v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    SRC_MODEL.state = SRC_MODEL.on ? 'ready' : 'unknown'; srcPaint(); });
  return p.evaluate(() => srcModelConsentNow() === 'yes');
}

/* a typed turn committed the way a person's typing would, appended to the
   running journal; waits for the model turn to file through srcModelLand */
async function typed(p, line) {
  const before = await p.evaluate(() => (srcModelRouteSummary().outcomes.accepted || 0)
    + Object.values(srcModelRouteSummary().outcomes).reduce((a, b) => a + b, 0));
  /* the box on CQ's screen is gone: the keyboard button opens one line, and Enter sends it as the next turn */
  await p.evaluate(() => { if (ST_LISTEN) stMic(); });
  if (!(await p.locator('#hubline').count())) await p.click('#stkey');
  await p.locator('#hubline').fill(line);
  await p.locator('#hubline').press('Enter');
  // the model reply lands asynchronously; wait until an outcome is recorded
  await p.waitForFunction(n => (Object.values(srcModelRouteSummary().outcomes).reduce((a, b) => a + b, 0)) > n,
    before, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(150);
}

const snap = p => p.evaluate(m => {
  const row = SRC_CHAT.filter(x => x.w === 'src').pop();
  return {
    outcomes: srcModelRouteSummary().outcomes,
    shownQ: row ? String(row.q || '') : '',
    shownIsClaim: !!row && String(row.q || '').indexOf(m) >= 0,
    stText: ST_TEXT,
    userTurn: (srcLatestUserTurn() || {}).t || ''
  };
}, 'furious');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);
  try {
    console.log('build: ' + path.basename(process.env.ATUNED_FILE || 'source.html'));

    // SCENARIO A: the current turn does NOT carry the quoted word.
    {
      const cx = await context(browser); const p = await openPage(cx);
      ok(await consent(p), 'A: written-reply consent given once, with no question or switch on the page (ruling 262)');
      /* the app's own "You said furious. Release it?" (24 December) can answer this turn before the model is asked,
         and what is held here is the model's claim, so that offer is off */
      await p.evaluate(() => { srcReleaseOffer = () => null; });
      await typed(p, 'I was furious last week.');            // seeds the word into the story
      const a0 = await snap(p);
      await typed(p, 'My sister cancelled the meeting today.'); // current turn; model quotes the earlier word
      const a = await snap(p);
      console.log('    A story=' + JSON.stringify(a.stText) + ' turn=' + JSON.stringify(a.userTurn));
      console.log('    A outcomes=' + JSON.stringify(a.outcomes) + ' shownQ=' + JSON.stringify(a.shownQ));
      ok(!a.userTurn.includes('furious') && a.stText.includes('furious'),
        'A: the model saw a turn without the word, but the story carries it (the exact gap)');
      /* CHANGED: the friend door, 21 December, owner ruling. The word is his, said a turn earlier, so saying it back is
         a friend remembering and is shown. What must never be shown is a word he did not say anywhere, quoted as his. */
      ok(a.shownIsClaim, 'A: his own word from earlier in the entry may be said back to him');
      await typed(p, 'Then I missed the train home.');       // the model quotes a word he never said
      const c = await snap(p);
      console.log('    A outcomes=' + JSON.stringify(c.outcomes) + ' shownQ=' + JSON.stringify(c.shownQ));
      ok(c.shownQ && !/humiliated/i.test(c.shownQ), 'A: a quotation of a word he never said is NOT shown as the reply');
      ok((c.outcomes.accepted || 0) === (a.outcomes.accepted || 0) && (c.outcomes.safety_hold || 0) > (a0.outcomes.safety_hold || 0),
        'A: and that turn is counted held, not accepted');
      await p.close(); await cx.close();
    }

    // SCENARIO B (control): the current turn DOES carry the word.
    {
      const cx = await context(browser); const p = await openPage(cx);
      await consent(p);
      await typed(p, 'My sister cancelled and I was furious.'); // current turn carries the word
      const b = await snap(p);
      console.log('    B turn=' + JSON.stringify(b.userTurn));
      console.log('    B outcomes=' + JSON.stringify(b.outcomes) + ' shownQ=' + JSON.stringify(b.shownQ));
      ok(b.userTurn.includes('furious'), 'B: the model saw the word in the current turn');
      ok(b.shownIsClaim && (b.outcomes.accepted || 0) >= 1,
        'B: the same claim, now grounded in the turn the model saw, is accepted and shown');
      await p.close(); await cx.close();
    }
  } finally {
    await browser.close();
  }
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})();
