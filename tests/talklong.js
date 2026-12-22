#!/usr/bin/env node
/* ============================================================
   CQAI R04, P0-09 (Agent 1, runtime and delivery). LONG STORY, TOLD.

   Every other reason a turn does not get a written reply is said on the
   status line once per entry: the cap is used up, the server is off, the
   provider changed, the upstream call failed, a reply failed the line
   check (ui/storyui.js, srcModelTell, each caller beside SRC_MODEL_SAY in
   engine/srcmodel.js). A turn over the per-turn cap (SRC_MODEL_MAX_TURN,
   engine/srcmodel.js, mirrored from the server's own TALK_MAX_CHARS,
   reboot-os src/talk.js) was the one silent exception: srcModelAsk and
   srcModelStartupWait already counted it, as 'long', in the local route
   tally (srcModelRouteCount) that nothing on screen ever reads, but never
   told the person. A person who told one long real story in one breath
   got the same offline line as always, with no way to tell that case
   apart from the server being down. This file holds the fix: told once,
   the same way the others are, and never twice for the same entry.

   Reuses tests/srcmodelpage.js's own proven harness (serve, open, turn)
   rather than a second one: same fake server shape, same srcTurnCommit
   entry point, same booted() wait.

        NODE_PATH=/opt/node22/lib/node_modules tools/gate-lock.sh node tests/talklong.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const booted = async p => {
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); }).catch(() => {});
  await p.waitForTimeout(120); };

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const TALK = /\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/;
/* not "That sounds like...": srcStockCut cuts that whole first sentence since 22 December */
const MODEL_LINE = 'That is a lot to carry at once.';
const LONG = 'I was scared and angry all day and could not settle down and my chest stayed tight. '.repeat(10);

async function open(browser) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const got = [];
  await cx.route(TALK, route => {
    const r = route.request();
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
    got.push(r.method() + ' ' + r.url());
    /* authTalkState (ui/auth.js) asks /v2/talk/capabilities first and only
       falls back to /v1/talk on a 404 (an old server). This stub answers
       the v2 shape so the real negotiation code runs unchanged, the same
       shape tests/srcmodelpage.js's own fake server already uses. */
    if (r.method() === 'GET') return route.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS),
      body: JSON.stringify({ version: 2, apiRevision: 'talk-capabilities-1', identityVersion: 'source-identity-1',
        v1: { state: 'ready' }, v2: { state: 'configured-off' }, provider: 'Anthropic', model: 'mock-model' }) });
    return route.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: JSON.stringify({ line: MODEL_LINE, left: 41 }) });
  });
  const p = await cx.newPage();
  p.errs = []; p.on('pageerror', e => p.errs.push(String(e && e.message || e))); p.cx = cx; p.got = got;
  await p.goto(FILE, { waitUntil: 'load' }); await booted(p);
  await p.evaluate(() => {
    CURP.name = 'Lance Powell'; CURP.who = CURP.who || {}; CURP.who.first = 'Lance'; CURP.who.last = 'Powell';
    setTab(TAB.STORY); render();
    /* A turn is only 'fresh' (ui/storyui.js, srcChatNote's own comment)
       once the typed box has closed or a spoken turn landed through
       recognition; mid-typing never fires the probe. This test drives
       srcTurnCommit directly, the same lower-level entry point tests/
       srcmodelpage.js already uses, so the two flags a closed box or a
       landed spoken turn would carry are set directly instead of
       reproducing the box's own open/close UI timing. */
    STV.typed = false; STV.chat = true;
  });
  await p.waitForTimeout(400);
  /* The server is asked whether it is on only once a fresh turn has gone
     (srcModelProbe runs inside srcPaint's fresh-turn dispatch, ui/storyui.js),
     and the yes names the company it answers with. So a throwaway priming
     turn comes first, said before any yes, which is itself the house rule
     being upheld: never a default yes. */
  await turn(p, 'Hello.');
  /* RULING 262, 18 December: the question and its switch are off the page,
     so no press gives a yes. The route is driven the way tests/talkloop.js
     drives it, with the yes set inside the page, and only once the door is
     confirmed gone (tests/srcmodelpage.js GONE holds that on its own). */
  if (await p.evaluate(() => document.querySelectorAll('#srcmodelask, #srcmodelyes, #srcmodel, #srcmodelsession').length)) throw Error('the written-replies question is back on the page');
  await p.evaluate(() => { SRC_MODEL.page = { c: 'yes', by: SRC_MODEL.by, v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
    SRC_MODEL.state = SRC_MODEL.on ? 'ready' : 'unknown'; srcPaint(); });
  await p.evaluate(() => { document.getElementById('status').textContent = ''; document.getElementById('status').removeAttribute('data-kind'); });
  p.got.length = 0;
  return p;
}
async function turn(p, t) {
  await p.evaluate(t => srcTurnCommit(t), t);
  await p.waitForFunction(() => SRC_MODEL.on !== null && !SRC_MODEL.asking, null, { timeout: 8000 }).catch(() => {});
  await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(300);
}
const statusBar = p => p.evaluate(() => ({ text: document.getElementById('status').textContent, kind: document.getElementById('status').getAttribute('data-kind') }));
/* The too-long decision runs through srcModelStartupWait's own bounded
   hold (SRC_STARTUP_WAIT_MS), which settles asynchronously, not inside
   turn()'s fixed wait. Poll rather than guess at a fixed delay. */
const settleStatus = p => p.waitForFunction(() => document.getElementById('status').textContent !== '', null, { timeout: 3000 }).catch(() => {});
const reply = p => p.evaluate(t => { const r = SRC_CHAT.filter(x => x.w === 'src').pop(); return r ? r.q.includes(t) : false; }, MODEL_LINE);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  /* A page opened from file:// refuses to ask the server at all, on
     purpose (CLAUDE.md, 29 October; srcVoiceWhyNot gates srcModelProbe
     the same way it gates the voice). guardBrowser's own init script is
     what stands a gate's file:// page in for the hosted copy; this
     file's own per-page route registered after it (in open(), below)
     is what Playwright then takes instead, the same order tests/
     srcmodelpage.js already relies on. */
  require('./net.js').guardBrowser(browser);

  /* srcConversationRoute (engine/srctalk2.js, Agent 2's file this round)
     is the real classifier that decides reason:'long'; getting a plain
     repeated sentence to land on that exact reason through the real
     classifier, rather than 'move' or something else the parser reads
     off real sentence structure, is its own file's contract, not this
     one's. This holds the collaborator at its boundary instead: a tiny
     stub standing in for 'the classifier said long', so what is actually
     under test is storyui.js's own two call sites added this round, the
     same boundary the file scoping for this round already draws. */
  const forceLong = p => p.evaluate(() => { window.__srcConversationRoute0 = srcConversationRoute;
    srcConversationRoute = function () { return { surface: 'journal', identityVersion: 'source-identity-1', act: 'say', modelEligible: false, reason: 'long', answer: null, claims: [] }; }; });
  const restoreRoute = p => p.evaluate(() => { if (window.__srcConversationRoute0) srcConversationRoute = window.__srcConversationRoute0; });

  console.log('\n=== known bad first: holding the one new key this fix added reproduces the old silence ===');
  {
    const p = await open(browser);
    /* srcModelTell's own dedupe (SRC_MODEL.told) is the gate every reason
       goes through. Pre-marking 'long' as already told stands in for a
       build before this round added the call: the real dispatch still
       runs underneath, still refuses the turn, still counts it as 'long'
       (srcModelRouteCount), so this is the actual code under test with
       one line of this fix disabled, not a different code path. */
    ok(LONG.length > 600, 'the fixture is really over the per-turn cap: ' + LONG.length + ' characters');
    await forceLong(p);
    await p.evaluate(() => { SRC_MODEL.told.long = 1; });
    /* Headless Chromium has no real microphone, and some turns start the
       recognizer on their own; its 'not-allowed' status (ui/storyui.js,
       unrelated to this fix) can still be settling from page load. Clear
       it immediately before the turn under test, the same way the dedupe
       check below clears between its two turns. */
    await p.evaluate(() => { document.getElementById('status').textContent = ''; document.getElementById('status').removeAttribute('data-kind'); });
    await turn(p, LONG);
    await settleStatus(p);
    const bar = await statusBar(p);
    ok(bar.text === '', 'confirmed silent: a long turn with nothing said, the defect this round closes: ' + JSON.stringify(bar));
    await restoreRoute(p);
    await p.cx.close();
  }

  console.log('\n=== a short turn still gets the written reply, unchanged (the real classifier, not stubbed) ===');
  {
    const p = await open(browser);
    await turn(p, 'I was scared when my boss yelled at the meeting today.');
    ok(await reply(p), 'a normal turn still lands the written reply');
    const bar = await statusBar(p);
    ok(bar.text === '', 'and nothing is said about a long turn when the turn was not long: ' + JSON.stringify(bar));
    await p.cx.close();
  }

  console.log('\n=== a turn the classifier reports as long is told once, and still answered from the device ===');
  {
    const p = await open(browser);
    await forceLong(p);
    await turn(p, LONG);
    await settleStatus(p);
    const bar = await statusBar(p);
    ok(/longer than a written reply can take/.test(bar.text) && bar.kind === 'fail', 'the person is told, once, that this turn was too long for a written reply: ' + JSON.stringify(bar));
    ok(p.got.every(u => !/reply$/.test(u)), 'and no reply request was ever sent for it: ' + JSON.stringify(p.got));
    const routed = await p.evaluate(() => srcModelRouteSummary().routes.long || 0);
    ok(routed >= 1, 'the local route tally still counts it as long, exactly as before this fix: ' + routed);
    /* told once: a second long turn in the same entry does not repeat the line */
    await p.evaluate(() => { document.getElementById('status').textContent = ''; document.getElementById('status').removeAttribute('data-kind'); });
    await turn(p, LONG + ' more');
    await settleStatus(p);
    const bar2 = await statusBar(p);
    ok(bar2.text === '', 'and a second long turn in the same entry says nothing again, the same per-entry dedupe every other reason already uses: ' + JSON.stringify(bar2));
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await restoreRoute(p);
    await p.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
