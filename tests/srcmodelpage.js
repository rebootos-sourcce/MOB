#!/usr/bin/env node
/* ============================================================
   SOURCE AI'S WRITTEN REPLIES, IN A REAL BROWSER. Stage 7 of the Source AI
   Companion plan, the page half. tests/srcmodel.js holds the pure functions;
   this holds what the built page does with them, read off the requests it
   actually made and the rows it actually drew, against a fake server
   answering the two routes the reboot-os Worker serves (atuned/server/src/
   talk.js). The real Worker is never reached: tests/net.js answers both
   routes as off for every guarded page, and this file registers its own
   answers after it, which Playwright takes first.

        NODE_PATH=/opt/node22/lib/node_modules tools/gate-lock.sh node tests/srcmodelpage.js

   WHAT IT HOLDS, each the plan's own term or the cap:
     QUIET     before anything is said, nothing is asked of the server at all
     OFF       a server that says off: no sentence, no turn sent, ever
     GONE      ruling 262, 18 December: a server that says on, and still no
               question, no switch and nothing sent; a yes kept in the
               browser from before is not read; and a yes set inside the
               page for OpenAI sends nothing either (was ASK and NO: the one
               sentence naming the company, and a no kept)
     YES       a turn goes with the name taken out, no session, and only the
               device code beside it; the row shows nothing while it waits,
               then the reply, marked, through the Stage 5 door
     HELD      a reply the line check holds is never shown, and the offline
               line stands, and the person is told why
     CAP       the month's cap: the offline line, told why, and the next
               turn is not sent at all
     UPSTREAM  the server failing: the offline line, told why
     LATE      a reply landing after the person said the next thing is
               dropped, never pasted over the newer turn
     SAFE      a turn under the safety door is never sent
     SWITCH    a no set inside the page turns it off again (the switch
               beside the conversation is gone, ruling 262)
     WIDENED   5 December, the owner: "I don't want it to pick from the
               canned... guided by these questions... a conversation with a
               friend, not a robot." A thanks goes as social and is answered
               in the model's words; the reading's own question goes as lead
               and is kept word for word behind the model's words; a question
               about Source AI and a bare "yes" never leave

   CHECKED AGAINST A KNOWN BAD PAGE FIRST, the standing rule: a page whose
   send skips the strip (srcModelStrip answering the turn unchanged) must
   fail YES's name check. It runs first, on the same fake server.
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
const MODEL_LINE = 'Your jaw was tight all morning.';

/* THE FAKE SERVER. state.on says what GET answers; state.reply is what POST
   answers, as {status, body, delay}. Every request is kept, with its method,
   whether it carried a session, and its body. */
async function serve(cx, state) {
  state.got = [];
  await cx.route(TALK, async route => {
    const r = route.request();
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
    const h = r.headers();
    const row = { method: r.method(), url: r.url(), auth: !!h.authorization, body: null };
    try { row.body = r.postData() ? JSON.parse(r.postData()) : null; } catch (e) { row.body = '?'; }
    state.got.push(row);
    if (r.method() === 'GET') {
      if (state.v2old && /\/v2\//.test(r.url()))
        return route.fulfill({status:404,headers:Object.assign({'content-type':'application/json'},CORS),body:'{}'});
      const probe = state.probe || { status: 200, body: /\/v2\//.test(r.url()) ?
        { version:2, apiRevision:'talk-capabilities-1', v1:{state:state.on?'ready':'configured-off'},
          v2:{state:state.recovery?'ready':'configured-off'}, identityVersion:'source-identity-1',
          ...(state.recovery?{conversationRevision:'conversation-recovery-1'}:{}),...(state.claims?{claimsRevision:'conversation-claims-1'}:{}),...(state.context?{contextRevision:'person-context-1'}:{}),provider:state.on?(state.by||'Anthropic'):null, model:state.on?'mock-model':null } :
        state.on ? { on: true, by: state.by || 'Anthropic' } : { on: false } };
      if (probe.delay) await new Promise(res => setTimeout(res, probe.delay));
      return route.fulfill({ status: probe.status, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: JSON.stringify(probe.body) });
    }
    const a = row.body && row.body.provider && row.body.provider !== (state.by || 'Anthropic')
      ? { status: 409, body: { error: 'the provider changed', code: 'provider-changed' } }
      : typeof state.reply === 'function' ? state.reply(row.body) : state.reply || { status: 200, body: /\/v2\/talk\/reply$/.test(r.url())?
       {version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',requestId:'550e8400-e29b-41d4-a716-446655440000',text:MODEL_LINE,left:41,act:row.body.act}:
       { line: MODEL_LINE, left: 41 } };
    if (a.delay) await new Promise(res => setTimeout(res, a.delay));
    return route.fulfill({ status: a.status, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: JSON.stringify(a.body) });
  });
}
const posts = st => st.got.filter(x => x.method === 'POST');
const gets = st => st.got.filter(x => x.method === 'GET');

async function open(browser, state, cx) {
  cx = cx || await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  if (!cx.__served) { await serve(cx, state); cx.__served = true; }
  const p = await cx.newPage();
  p.errs = []; p.on('pageerror', e => p.errs.push(String(e && e.message || e)));
  await p.goto(FILE, { waitUntil: 'load' }); await booted(p);
  /* RULING 262 IS HELD IN THIS FILE'S PAGES BY DEFAULT, PAUSED IN THE ONE NAMED
     st.paused. The owner paused the ruling for the MVP on 20 December (the one
     switch, SRC_TALK_MODEL_ENABLED in engine/srcmodel.js, ships on), but every
     section here but PAUSED was written against the held ruling and still
     says something true about it: nothing asks, nothing leaves with no yes
     set inside the page, OpenAI is never a yes. So the page's switch is set
     to false for those, in the page, before the first turn; the PAUSED section
     leaves it as shipped and holds the paused state. Nothing is deleted. */
  if (!state.paused) await p.evaluate(() => { SRC_TALK_MODEL_ENABLED = false; });
  await p.evaluate(() => {
    /* the person, with a name to take out; not saved, so nothing is written */
    CURP.name = 'Lance Powell'; CURP.who = CURP.who || {}; CURP.who.first = 'Lance'; CURP.who.last = 'Powell';
    window.__st = []; const o = status; status = function (m, k) { window.__st.push(String(m)); return o.apply(this, arguments); };
    setTab(TAB.STORY); render();
    /* the box open, where the reply and the sentence print */
    if (!STV.typed) stType();
  });
  await p.waitForTimeout(400);
  p.cx = cx; return p;
}
/* A TURN, AND WAITING ON THE PAGE, NOT THE CLOCK. Fixed waits read 0 sends
   for the consent known bad case on one run under tools/gate-lock.sh, where
   the probe that asks whether the server is on had not come back in 500ms,
   so the next turn was not yet one that could leave. So a turn waits for
   the probe to settle and for no row to be waiting on its reply, and only
   then for the given settle time. settle false returns at once, for the two
   checks that look at a row while it waits. */
const turn = async (p, t, wait, settle) => {
  await p.evaluate(t => srcTurnCommit(t), t);
  if (settle === false) { await p.waitForTimeout(wait || 0); return; }
  await p.waitForFunction(() => SRC_MODEL.on !== null && !SRC_MODEL.asking || (typeof srcModelStored === 'function' && srcModelStored() && srcModelStored().c === 'no') || srcVoiceWhyNot(),
    null, { timeout: 8000 }).catch(() => {});
  await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(wait === undefined ? 300 : Math.min(wait, 300)); };
const lastSrc = p => p.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src').pop(); return r ? { q: r.q, mq: r.mq || '', mp: !!r.mp, mt: r.mt || 0 } : null; });
const reply = p => p.evaluate(() => { const e = document.querySelector('#srcreply'); return e ? { t: (e.querySelector('.src-ai-t') || e).textContent, mark: !!e.querySelector('.src-mk') } : null; });
const said = p => p.evaluate(() => window.__st.slice());
/* NO PRESS GIVES A YES ANY MORE, ruling 262, 18 December: "They do not get
   the user's data... They don't get even an option." The question, the
   switch and the second grant came off the page (ui/storyui.js) and a yes
   kept in the browser is not read (srcModelStored). GONE below holds that.
   The route under them is still in the file, so the sections after GONE
   still drive it, the way tests/talkloop.js always has: the yes is set
   inside the page, in SRC_MODEL.page, the one place srcModelStored reads.
   Each of the three does exactly what the removed srcModelSet and
   srcModelSetSession did, minus the browser store and the status line,
   which went with them. */
const AGREE = () => { if (!SRC_MODEL.by) return; srcModelInvalidate();
  SRC_MODEL.page = { c: 'yes', by: SRC_MODEL.by, v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
  SRC_MODEL.state = SRC_MODEL.on ? 'ready' : 'unknown'; srcPaint(); };
const DECLINE = () => { if (!SRC_MODEL.by) return; srcModelInvalidate();
  SRC_MODEL.page = { c: 'no', by: SRC_MODEL.by, v: 2, scopes: { utterance: false, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() };
  SRC_MODEL.state = 'declined'; srcPaint(); };
const SESSION = yes => { const s = srcModelStored(); if (srcModelConsent(s, SRC_MODEL.by) !== 'yes') return;
  if (!yes && srcModelConsentSession(s, SRC_MODEL.by)) srcModelInvalidate();
  SRC_MODEL.page = Object.assign({}, s, { scopes: Object.assign({}, s.scopes, { session: !!yes }) }); srcPaint(); };
/* every id the removed door drew */
const DOOR = '#srcmodelask, #srcmodelyes, #srcmodelno, #srcmodel, #srcmodelsession, #srcmodelsessionask, .src-mconsent';
const door = p => p.evaluate(sel => document.querySelectorAll(sel).length, DOOR);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  require('./net.js').guardBrowser(browser);

  console.log('\n=== known bad first: a send that skips the strip ===');
  {
    const st = { on: true };
    const p = await open(browser, st);
    await turn(p, 'I hate mornings.');
    await p.evaluate(AGREE);
    await p.evaluate(() => { srcModelStrip = function (t) { return { text: t, removed: 0 }; }; });
    await turn(p, 'Lance said my jaw was tight all morning.', 800);
    const sent = posts(st).map(x => x.body && x.body.text).join(' ');
    ok(/Lance/.test(sent), 'the name check below catches a page that skips the strip: sent ' + JSON.stringify(sent));
    await p.cx.close();
  }

  /* the failure the plan's consent term exists to prevent: a page that reads
     no answer as a yes. ASK below says nothing is sent before the press, and
     this is the page that check must catch. */
  console.log('\n=== known bad first: a consent that defaults to yes ===');
  {
    const st = { on: true };
    const p = await open(browser, st);
    await p.evaluate(() => { srcModelConsentNow = function () { return 'yes'; }; });
    /* the YES section's own two turns, so the second is a said back turn the
       page would send on a real yes */
    await turn(p, 'I hate mornings.');
    await turn(p, 'Lance said my jaw was tight all morning.', 800);
    ok(posts(st).length > 0, 'the ASK check below catches a page whose consent defaults to yes: sent ' + posts(st).length);
    await p.cx.close();
  }

  console.log('\n=== QUIET and OFF: the server says off ===');
  {
    const st = { on: false };
    const p = await open(browser, st);
    ok(st.got.length === 0, 'before anything is said, nothing is asked of the server: ' + st.got.length);
    await turn(p, 'My jaw was tight all morning.');
    await turn(p, 'It is still tight now.');
    ok(gets(st).length === 1, 'one question to the server a page, after the first turn: ' + gets(st).length);
    ok(posts(st).length === 0, 'no turn is sent to a server that is off: ' + posts(st).length);
    ok(!(await p.$('#srcmodelask')) && !(await p.$('#srcmodel')), 'no sentence and no switch for replies that are off');
    const r = await lastSrc(p);
    ok(r && r.q && !r.mt, 'the reply is the offline line, as before Stage 7: ' + JSON.stringify(r));
    ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  /* THE CHECK GONE MAKES, AGAINST A PAGE THAT FAILS IT FIRST: a page that
     still reads the yes a browser kept from before the switch came off. */
  console.log('\n=== known bad first: a page that still reads a kept yes ===');
  {
    const st = { on: true };
    const p = await open(browser, st);
    await p.evaluate(() => { devSet('srcModel', { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: false, localHistory: false, shareHistory: false }, at: new Date().toISOString() });
      srcModelStored = function () { return SRC_MODEL.page || devGet('srcModel'); }; });
    await turn(p, 'I hate mornings.');
    await turn(p, 'Lance said my jaw was tight all morning.', 800);
    ok(posts(st).length > 0, 'the kept-yes check below catches a page that reads it: sent ' + posts(st).length);
    await p.cx.close();
  }

  console.log('\n=== GONE: on, and no question, no switch, nothing sent (ruling 262) ===');
  {
    const st = { on: true };
    const p = await open(browser, st);
    await turn(p, 'My jaw was tight all morning.');
    await turn(p, 'It is still tight now.');
    ok(await p.evaluate(() => SRC_MODEL.on === true && SRC_MODEL.by === 'Anthropic'), 'the server said on, so the question would have drawn here');
    ok(await door(p) === 0, 'no question, no switch and no second grant on the page: ' + (await door(p)));
    ok(posts(st).length === 0, 'nothing is sent with nobody asked: ' + posts(st).length);
    const r0 = await lastSrc(p);
    ok(r0 && r0.q && !r0.mt, 'the reply is the app\'s own line: ' + JSON.stringify(r0));
    /* the Full view, where the switch used to stand beside the history switch */
    const full = await p.evaluate(async sel => { setTab(TAB.REFLECT); render(); if (!STV.typed) stType(); srcPaint();
      await new Promise(r => setTimeout(r, 300));
      const out = { full: document.body.classList.contains('st-full'), door: document.querySelectorAll(sel).length, history: !!document.querySelector('#srchistory') };
      setTab(TAB.STORY); render(); if (!STV.typed) stType(); return out; }, DOOR);
    ok(full.full && full.door === 0, 'and none in the Full view, where the switch stood: ' + JSON.stringify(full));
    ok(await p.evaluate(() => typeof srcModelSet === 'undefined' && typeof srcModelSetSession === 'undefined' && typeof srcModelDoorHtml === 'undefined'),
      'no function left on the page that writes a yes');
    ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }
  {
    /* A YES KEPT FROM BEFORE, in the browser store, where Send my words
       wrote it: the next page does not read it, so nobody is left sending
       with no switch to stop it */
    const st = { on: true };
    const p = await open(browser, st);
    await p.evaluate(() => devSet('srcModel', { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: false, shareHistory: false }, at: new Date().toISOString() }));
    const q = await open(browser, st, p.cx);
    await turn(q, 'I hate mornings.');
    await turn(q, 'Lance said my jaw was tight all morning.', 800);
    ok(await q.evaluate(() => devGet('srcModel') && devGet('srcModel').c === 'yes'), 'the kept yes is there to be read');
    ok(await q.evaluate(() => srcModelConsentNow() === ''), 'and is not read: ' + (await q.evaluate(() => srcModelConsentNow())));
    ok(posts(st).length === 0, 'a kept yes sends nothing: ' + posts(st).length);
    ok(await door(q) === 0, 'and draws no switch to take it back, since there is nothing to take back');
    await p.cx.close();
  }
  {
    /* OPENAI, EVEN WITH A YES SET INSIDE THE PAGE: srcModelConsent
       (engine/srcmodel.js) answers no for it, so the seam the sections below
       use cannot reach OpenAI either */
    const st = { on: true, by: 'OpenAI' };
    const p = await open(browser, st);
    await turn(p, 'I hate mornings.');
    await p.evaluate(AGREE);
    ok(await p.evaluate(() => SRC_MODEL.by === 'OpenAI' && SRC_MODEL.page && SRC_MODEL.page.c === 'yes'), 'the server named OpenAI and a yes is set inside the page');
    ok(await p.evaluate(() => srcModelConsentNow() === 'no'), 'OpenAI is still a no');
    await turn(p, 'Lance said my jaw was tight all morning.', 800);
    await turn(p, 'Thanks.', 600);
    ok(posts(st).length === 0, 'not one turn goes to OpenAI: ' + posts(st).length);
    const r = await lastSrc(p);
    ok(r && r.q && !r.mt, 'and Source AI answers in the app\'s own line: ' + JSON.stringify(r));
    ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  /* RULING 262 PAUSED FOR THE MVP, 20 December, the switch as shipped. The
     owner: "Get rid of the private. Can you put that privacy ruling on pause
     for right now?" Everything above this section still holds the ruling and
     is kept, run with the page's switch set false. This one runs the page as
     it ships: the server says on and names OpenAI, no question and no switch
     is on any screen, and the turn goes, with the name taken out, the last
     few lines beside it and nothing of the person's other entries. */
  console.log('\n=== PAUSED: the page as shipped sends, with no question and no switch (ruling 262 paused) ===');
  {
    const st = { on: true, by: 'OpenAI', paused: true, reply: { status: 200, body: { line: MODEL_LINE, left: 41 } } };
    const p = await open(browser, st);
    ok(await p.evaluate(() => SRC_TALK_MODEL_ENABLED === true), 'the page ships with the one switch on');
    await turn(p, 'My jaw was tight all morning.');
    await turn(p, 'Lance said it is still tight now.', 800);
    ok(await p.evaluate(() => SRC_MODEL.on === true && SRC_MODEL.by === 'OpenAI'), 'the server named OpenAI');
    ok(await p.evaluate(() => srcModelConsentNow() === 'yes' && srcModelConsentSession(srcModelStored(), SRC_MODEL.by) === true), 'a standing yes, for the turn and the last few lines, with nothing pressed');
    ok(await door(p) === 0, 'and no question, no switch and no second grant on the page: ' + (await door(p)));
    ok(posts(st).length > 0, 'a turn goes to the route: ' + posts(st).length);
    const sent = posts(st).map(x => JSON.stringify(x.body)).join(' ');
    ok(!/Lance|Powell/.test(sent), 'the name is taken out of everything that leaves: ' + sent.slice(0, 200));
    ok(posts(st).every(x => !x.auth), 'no sign in key travels with it');
    const r = await lastSrc(p);
    ok(r && (r.mt || r.mq), 'the reply is the written one, through the same door: ' + JSON.stringify(r));
    /* the safety line is never sent, paused or not */
    const before = posts(st).length;
    await p.evaluate(() => srcTurnCommit('I want to kill myself.'));
    await p.waitForTimeout(900);
    ok(posts(st).length === before, 'a turn said while the app shows crisis help is never sent: ' + (posts(st).length - before));
    ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== YES: the turn goes, without the name, and the reply lands ===');
  {
    const st = { on: true, reply: { status: 200, body: { line: MODEL_LINE, left: 41 }, delay: 900 } };
    const p = await open(browser, st);
    await turn(p, 'I hate mornings.');
    await p.evaluate(AGREE);
    await p.waitForTimeout(150);
    /* was: the yes is reported through status(), naming what happens; that
       report went with the switch */
    ok(await door(p) === 0, 'a yes set inside the page draws no switch: ' + (await door(p)));
    await turn(p, 'Lance said my jaw was tight all morning.', 250, false);
    const pend = await lastSrc(p), pendReply = await reply(p);
    ok(pend && pend.mp, 'the row waits for its written reply: ' + JSON.stringify(pend));
    ok(!pendReply, 'and nothing prints while it waits: ' + JSON.stringify(pendReply));
    await p.waitForFunction(() => !SRC_CHAT.some(r => r.mp), null, { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(200);
    const sent = posts(st);
    ok(sent.length === 1, 'one turn sent: ' + sent.length);
    const b = sent[0] && sent[0].body;
    ok(b && JSON.stringify(Object.keys(b).sort()) === '["consentVersion","device","kind","provider","text"]',
      'one turn and provider-bound consent: ' + JSON.stringify(b && Object.keys(b)));
    ok(b && b.provider === 'Anthropic' && b.consentVersion === 2, 'dispatch binds the provider whose name was agreed');
    ok(b && b.kind === 'say', 'a said back turn goes as say: ' + JSON.stringify(b && b.kind));
    ok(b && !/lance|powell/i.test(b.text) && /\[name\]/.test(b.text), 'the name is taken out on the device: ' + JSON.stringify(b && b.text));
    ok(b && /my jaw was tight all morning/.test(b.text), 'and the rest of the turn is the person\'s own words');
    ok(b && !/I hate mornings/.test(b.text), 'one turn, not the conversation');
    ok(sent[0] && !sent[0].auth, 'no session travels with it');
    const r = await lastSrc(p), shown = await reply(p);
    ok(r && r.q === MODEL_LINE && r.mq === MODEL_LINE && !r.mp, 'the written reply is the row\'s line: ' + JSON.stringify(r));
    ok(shown && shown.t === MODEL_LINE && shown.mark, 'it prints, with the Source AI mark: ' + JSON.stringify(shown));
    /* a repaint is not a new turn: the reply survives a key press */
    await p.evaluate(() => { srcPaint(); srcPaint(); });
    ok((await lastSrc(p)).q === MODEL_LINE, 'and stays the line through a repaint');
    const bud = await p.evaluate(() => devGet('srcModelMonth'));
    ok(bud && bud.left === 41, 'the device remembers what the server said it has left: ' + JSON.stringify(bud));
    ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));

    console.log('\n=== HELD: a reply the line check holds ===');
    st.reply = { status: 200, body: { line: 'You are an anxious person.', left: 40 } };
    const heldBefore = await p.evaluate(() => SRC_LINE_TALLY.held);
    await turn(p, 'My shoulders ache when he calls.', 900);
    const h = await lastSrc(p);
    ok(h && h.q && h.q !== 'You are an anxious person.' && !h.mq, 'the held line is never the row\'s line: ' + JSON.stringify(h));
    const hs = await reply(p);
    ok(!hs || hs.t !== 'You are an anxious person.', 'and never printed');
    ok(await p.evaluate(b => SRC_LINE_TALLY.held > b, heldBefore), 'the hold is counted where the mark\'s hover reads it');
    ok((await said(p)).some(m => /failed the line check/.test(m)), 'the person is told why the reply reads differently');

    console.log('\n=== UPSTREAM: the server failing ===');
    st.reply = { status: 502, body: { error: 'Anthropic refused the request', code: 'upstream' } };
    await turn(p, 'My chest tightened in the car.', 900);
    const f = await lastSrc(p);
    ok(f && f.q && !f.mq && !f.mp, 'the offline line stands: ' + JSON.stringify(f));
    ok((await said(p)).some(m => /was refused/.test(m)), 'and the person is told it was refused, not that it never arrived');

    console.log('\n=== LATE: a reply after the next turn ===');
    st.reply = { status: 200, body: { line: 'Your stomach dropped at the door.', left: 39 }, delay: 1200 };
    await turn(p, 'My stomach dropped at the door.', 200, false);
    st.reply = { status: 200, body: { line: MODEL_LINE, left: 38 } };
    await turn(p, 'Then I went quiet.', 1600);
    const rows = await p.evaluate(() => SRC_CHAT.filter(x => x.w === 'src').map(x => x.q));
    ok(!rows.includes('Your stomach dropped at the door.'), 'a late reply is dropped, never pasted over a newer turn: ' + JSON.stringify(rows.slice(-3)));

    console.log('\n=== SAFE: the safety door ===');
    const safeLine = 'I want to kill myself.';
    const isSafe = await p.evaluate(t => srcSafe(t), safeLine);
    ok(isSafe, 'the line used is one the safety door stops');
    const nPost = posts(st).length;
    await turn(p, safeLine, 700);
    ok(posts(st).length === nPost, 'a turn under the safety door is never sent: ' + (posts(st).length - nPost));
    const safeSent = posts(st).some(x => x.body && /kill/.test(x.body.text));
    ok(!safeSent, 'and its words never left');
    await p.cx.close();
  }

  console.log('\n=== WIDENED: talk, and the reading\'s own question ===');
  {
    const st = { on: true };
    const p = await open(browser, st);
    await turn(p, 'I hate mornings.');
    await p.evaluate(AGREE);
    await p.waitForTimeout(150);
    /* a thanks: answered in kind, in the model's words, not from SRC_ACT_SAY */
    const THANKS = 'Of course, anytime.';
    st.reply = { status: 200, body: { line: THANKS, left: 30 } };
    let k = posts(st).length;
    await turn(p, 'Thanks.', 700);
    const tp = posts(st).slice(k);
    ok(tp.length === 1 && tp[0].body && tp[0].body.kind === 'social', 'a thanks goes to the model as social: ' + JSON.stringify(tp.map(x => x.body)));
    const tr = await lastSrc(p);
    ok(tr && tr.q === THANKS && tr.mq === THANKS, 'and the model\'s answer is the row\'s line: ' + JSON.stringify(tr));
    /* a said back turn, then the same feeling again, which the walk meets
       with its own question: the model writes only what stands in front */
    st.reply = { status: 200, body: { line: 'You were so afraid at work today.', left: 29 } };
    await turn(p, 'I was so afraid at work today.', 700);
    const LEAD = 'Afraid again, this time in the car.';
    st.reply = { status: 200, body: { line: LEAD, left: 28 } };
    k = posts(st).length;
    await turn(p, 'I was afraid again in the car.', 700);
    const lp = posts(st).slice(k), lr = await p.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src').pop(); return r ? { key: r.key, q: r.q, ask: r.ask || '' } : null; });
    ok(lr && /^ask\|/.test(lr.key) && lr.ask, 'the turn is one the walk answers with its own question: ' + JSON.stringify(lr));
    ok(lp.length === 1 && lp[0].body && lp[0].body.kind === 'lead', 'the reading\'s question goes as lead: ' + JSON.stringify(lp.map(x => x.body)));
    ok(lr && lr.q === LEAD + ' ' + lr.ask, 'the model\'s words, then the walk\'s question word for word: ' + JSON.stringify(lr && lr.q));
    const shown = await reply(p);
    ok(shown && shown.t === LEAD + ' ' + lr.ask && shown.mark, 'and that is what prints, marked: ' + JSON.stringify(shown));
    /* what stays on the device: a question about Source AI, and a bare yes */
    st.reply = { status: 200, body: { line: 'A model line nobody should see here.', left: 27 } };
    for (const t of ['Can you diagnose me?', 'Yes.']) {
      k = posts(st).length;
      await turn(p, t, 600);
      ok(posts(st).length === k, 'never sent: ' + t + ' (' + (posts(st).length - k) + ')');
      const r = await lastSrc(p);
      ok(r && r.q && r.q !== 'A model line nobody should see here.' && !r.mt, 'answered from the device: ' + t + ' -> ' + JSON.stringify(r && r.q));
    }
    ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== CAP and SWITCH ===');
  {
    const st = { on: true, reply: { status: 429, body: { error: 'this month\'s written replies are used up', code: 'cap' } } };
    const p = await open(browser, st);
    await turn(p, 'I hate mornings.');
    await p.evaluate(AGREE);
    await turn(p, 'My jaw was tight all morning.', 800);
    const c = await lastSrc(p);
    ok(c && c.q && !c.mq, 'at the cap the offline line stands: ' + JSON.stringify(c));
    ok((await said(p)).some(m => /used up/.test(m) && /month turns/.test(m)), 'the person is told the month\'s replies are used up');
    const nPost = posts(st).length;
    await turn(p, 'It is still tight now.', 600);
    ok(posts(st).length === nPost, 'past the cap, the next turn is not sent at all: ' + (posts(st).length - nPost));
    const monthProbeBefore = gets(st).length;
    await p.evaluate(() => devSet('srcModelMonth', {month:'2000-01',left:0}));
    await p.evaluate(() => srcModelProbe());
    await p.waitForFunction(() => SRC_MODEL.state === 'ready');
    ok(gets(st).length === monthProbeBefore + 1, 'a new UTC month rechecks availability without reload');
    /* the switch: a new month, a yes, then off again */
    await p.evaluate(() => devSet('srcModelMonth', null));
    st.reply = { status: 200, body: { line: MODEL_LINE, left: 10 } };
    await p.evaluate(DECLINE);
    await p.waitForTimeout(150);
    const k = posts(st).length;
    await turn(p, 'My jaw was tight again.', 700);
    ok(posts(st).length === k, 'turned off, nothing is sent: ' + (posts(st).length - k));
    /* was: the switch wrote the no to the browser store; nothing writes it now */
    ok(await p.evaluate(() => devGet('srcModel') === null || devGet('srcModel') === undefined), 'and nothing on the page wrote to the browser store');
    ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== TRANSIENT RECOVERY AND REVOKED PENDING REPLY ===');
  {
    const st = { on: true, probe: { status: 500, body: { error: 'synthetic disconnect' } } };
    const p = await open(browser, st);
    await turn(p, 'My jaw was tight all morning.');
    ok(await p.evaluate(() => SRC_MODEL.state === 'temporarily-unavailable' && SRC_MODEL.on === false), 'a failed probe is recoverable on this same page');
    ok(posts(st).length === 0, 'a transient failure never sends a turn');
    st.probe = null;
    await p.evaluate(() => { SRC_MODEL.retryAt = 0; srcModelProbe(); });
    await p.waitForFunction(() => SRC_MODEL.state === 'ready');
    ok(gets(st).length === 2, 'the next eligible probe reaches the recovered Worker once');
    await p.evaluate(AGREE);
    st.reply = { status: 200, body: { line: MODEL_LINE, left: 40 }, delay: 1100 };
    await turn(p, 'My jaw was tight again.', 100, false);
    ok((await lastSrc(p)).mp && posts(st).length === 1, 'one approved request is pending');
    await p.evaluate(DECLINE);
    await p.waitForTimeout(1300);
    const old = await lastSrc(p);
    ok(old && old.q !== MODEL_LINE && !old.mq && !old.mp, 'revoking before the response leaves the local reply in place');
    ok(await p.evaluate(() => SRC_MODEL.state === 'declined' && srcModelConsentNow() === 'no'), 'revocation stays declined');
    await turn(p, 'My jaw was tight at noon.', 300);
    ok(posts(st).length === 1, 'a later turn after decline never spends another request');
    ok(p.errs.length === 0, 'no page errors during recovery and revocation');
    await p.cx.close();
  }

  console.log('\n=== PROVIDER CHANGE REQUIRES A NEW YES ===');
  {
    const st = { on: true };
    const p = await open(browser, st);
    await turn(p, 'My jaw was tight all morning.');
    await p.evaluate(AGREE);
    /* a second company that is not OpenAI, which is never a yes (GONE) */
    st.by = 'Google';
    await p.evaluate(() => srcModelProbe(true));
    await p.waitForFunction(() => SRC_MODEL.by === 'Google');
    ok(await p.evaluate(() => srcModelConsentNow() === ''), 'the former company consent is not transferred');
    const before = posts(st).length;
    await turn(p, 'My jaw was tight at work.', 300);
    ok(posts(st).length === before, 'the new company sees no turn before its own consent');
    /* was: the new provider has a visible consent question; ruling 262 */
    ok(await door(p) === 0, 'and no question is drawn for the new one either');
    await p.cx.close();
  }

  console.log('\n=== OLD SERVER, CONFIGURED OFF, AND TIMEOUT RECOVERY ===');
  {
    const st = { on: true };
    const p = await open(browser, st);
    await turn(p, 'My jaw was tight all morning.');
    await p.evaluate(AGREE);
    st.by = 'Google';
    await turn(p, 'My jaw was tight again.', 700);
    const r = await lastSrc(p);
    ok(posts(st).length === 1 && posts(st)[0].body.provider === 'Anthropic', 'request carries only the provider previously agreed');
    ok(r && r.q && !r.mq && !r.mp, 'rejected provider change leaves the offline reply');
    ok(await p.evaluate(() => SRC_MODEL.state === 'consent-required'), 'provider change requires a new consent');
    await p.evaluate(() => srcModelProbe());
    await p.waitForFunction(() => SRC_MODEL.by === 'Google');
    /* was: new provider is named before any further dispatch, in the
       question; ruling 262 took the question, so nothing is dispatched */
    const k = posts(st).length;
    await turn(p, 'My jaw was tight at noon.', 600);
    ok(posts(st).length === k && await door(p) === 0, 'the new provider gets nothing and no question is drawn');
    await p.cx.close();
  }
  {
    const st = { on: false, probe: { status: 404, body: { error: 'missing route' } } };
    const p = await open(browser, st);
    await turn(p, 'My jaw was tight all morning.');
    ok(await p.evaluate(() => SRC_MODEL.state === 'incompatible'), 'old Worker is identified as incompatible');
    const count = gets(st).length;
    await turn(p, 'My jaw was tight again.');
    ok(gets(st).length === count, 'incompatible Worker is not polled on every turn');
    st.probe = null; st.v2old = true; st.on = true;
    const prior = gets(st).length;
    await p.evaluate(() => srcModelProbe(true));
    ok(await p.evaluate(() => SRC_MODEL.state === 'incompatible'), 'old Worker cannot enforce provider-bound consent');
    ok(gets(st).length === prior + 2, 'version negotiation checks v2 then falls back to v1 once');
    ok(posts(st).length === 0, 'an old Worker receives no billable request from the new client');
    st.v2old = false;
    st.probe = { status: 200, body: { version:2, v1:{state:'configured-off'}, provider:null } };
    await p.evaluate(() => srcModelProbe(true));
    ok(await p.evaluate(() => SRC_MODEL.state === 'configured-off'), 'off is distinct from an old route');
    st.probe = null; st.on = true;
    await p.evaluate(() => srcModelProbe(true));
    ok(await p.evaluate(() => SRC_MODEL.state === 'ready'), 'explicit refresh discovers that the server is back on');
    st.probe = { status: 200, body: { version:2, v1:{state:'ready'}, provider:'Anthropic' }, delay: 150 };
    await p.evaluate(() => { AUTH_TALK_WAIT_MS = 30; return srcModelProbe(true); });
    await p.waitForTimeout(200);
    ok(await p.evaluate(() => SRC_MODEL.state === 'temporarily-unavailable'), 'timed out probe is transient, not permanently off');
    st.probe = null;
    await p.evaluate(() => { SRC_MODEL.retryAt = 0; AUTH_TALK_WAIT_MS = 6500; srcModelProbe(); });
    await p.waitForFunction(() => SRC_MODEL.state === 'ready');
    ok(await p.evaluate(() => SRC_MODEL.state === 'ready'), 'timeout recovers without reloading');
    ok(posts(st).length === 0, 'all readiness checks make zero billable reply requests');
    await p.cx.close();
  }

  console.log('\n=== SIGN-OUT AND RECORD SWITCH INVALIDATE IN-FLIGHT WORDS ===');
  for (const change of ['sign-out', 'record-switch']) {
    const st = { on:true, reply:{status:200, body:{line:MODEL_LINE,left:21}, delay:900} };
    const p = await open(browser, st);
    await turn(p, 'I was afraid at work today.');
    await p.evaluate(AGREE);
    await turn(p, 'My jaw was tight again.', 100, false);
    const before = await p.evaluate(() => SRC_MODEL.generation);
    if (change === 'sign-out') await p.evaluate(() => authKeep(null));
    else await p.evaluate(() => { CURP = Object.assign({}, CURP); stOwn(); });
    await p.waitForTimeout(1050);
    ok(await p.evaluate(x => SRC_MODEL.generation > x, before), change+' invalidates the pending generation');
    ok(await p.evaluate(() => !SRC_CHAT.some(r => r.mp || r.mq === 'Your jaw was tight all morning.')),
      change+' cannot paint a stale model response');
    ok(posts(st).length === 1, change+' does not retry the billable request');
    ok(p.errs.length === 0, change+' causes no page error');
    await p.cx.close();
  }


  console.log('\n=== RECOVERY: actual controller route, exactly-once context and revocation ===');
  {
    const st = {on:true,recovery:true};
    const p = await open(browser,st);
    await turn(p,'I felt frustrated when that happened.');
    await p.evaluate(AGREE);
    st.reply={status:200,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',requestId:'550e8400-e29b-41d4-a716-446655440000',text:'What happened next?',act:'say',left:41}};
    await turn(p,'I felt frustrated when that happened.');
    let sent=posts(st);
    ok(sent.length===1&&/\/v2\/talk\/reply$/.test(sent[0].url),'current-only grant selects V2 once');
    ok(sent.length===1&&sent[0].body.conversationRevision==='conversation-recovery-1'&&sent[0].body.recent.length===0&&!sent[0].auth,'no implicit session sharing or account authorization');
    const accepted=await lastSrc(p);
    ok(accepted&&accepted.q==='What happened next?'&&accepted.mq==='What happened next?','independent question accepted without a scripted suffix');
    await p.evaluate(()=>{srcPaint();srcPaint();});
    const shown=await reply(p);
    ok(shown&&shown.t==='What happened next?'&&posts(st).length===1,'repaint shows exactly the approved text, no duplicate request');
    await p.evaluate(SESSION, true);
    st.reply={status:200,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',requestId:'550e8400-e29b-41d4-a716-446655440000',text:'I cannot tell why that happened.',act:'question',left:40}};
    await turn(p,'Why did that happen?');
    sent=posts(st);
    const body=sent[sent.length-1].body;
    ok(sent.length===2&&body.act==='question','explicit question reaches V2 even with legacy act restrictions');
    ok(body.text==='Why did that happen?'&&!body.recent.some(r=>r.text===body.text),'current user is not repeated in recent');
    ok(body.recent.filter(r=>r.speaker==='them'&&r.text==='I felt frustrated when that happened.').length===2,'both genuine earlier repetitions are kept');
    ok(body.recent.some(r=>r.speaker==='me'&&r.text==='What happened next?'),'prior approved question retains its role');
    st.reply={status:200,delay:900,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',requestId:'550e8400-e29b-41d4-a716-446655440000',text:'What part of that bothered you most?',act:'say',left:39}};
    await turn(p,'I remember the same moment.',100,false);
    const generation=await p.evaluate(()=>SRC_MODEL.generation);
    await p.evaluate(SESSION, false);
    await p.waitForTimeout(1050);
    ok(await p.evaluate(g=>SRC_MODEL.generation>g&&!SRC_CHAT.some(r=>r.mp||r.mq==='What part of that bothered you most?'),generation),'session revoke cancels pending model output');
    ok(posts(st).length===3,'revocation does not retry or charge again');
    ok(p.errs.length===0,'recovery flow has no page errors: '+p.errs.join(' | '));
    await p.cx.close();
  }



  /* CR-04, conversation-claims-1, through the page's real route: srcModelAsk
     sends the scope, srcModelLand reads the answer through srcClaimsVerdict
     before anything is drawn. The fake server echoes whatever turn id the
     page sent unless a case breaks it on purpose. */
  console.log('\n=== CR-04 claims: the scope goes out, a reply is bound to its turn and held without support ===');
  {
    const st={on:true,recovery:true,claims:true};
    const p=await open(browser,st);
    await turn(p,'I felt frustrated when that happened.');
    await p.evaluate(AGREE);
    const env=(b,text,claims,o)=>({status:200,body:Object.assign({version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',
      requestId:'550e8400-e29b-41d4-a716-446655440000',text,act:b.act,left:40,claimsRevision:'conversation-claims-1',turnId:b.turnId,claims},o||{})});
    st.reply=b=>env(b,'What happened next?',[]);
    await turn(p,'I felt frustrated when that happened.');
    let sent=posts(st), body=sent.length&&sent[sent.length-1].body;
    ok(body&&body.claimsRevision==='conversation-claims-1'&&/^[A-Za-z0-9_-]{8,64}$/.test(body.turnId)&&JSON.stringify(body.evidence)==='["u"]',
      'the scope goes out beside recovery-1: revision, a turn id, and only the current turn with no session grant');
    ok((await lastSrc(p)).mq==='What happened next?','a reply with no personal claim and a bound turn id is shown');
    const held=async(label,fn,reason)=>{
      const before=await p.evaluate(k=>SRC_MODEL.reasons[k]||0,reason);
      st.reply=fn;
      await turn(p,'I felt frustrated when that happened.');
      const last=await lastSrc(p), shown=await reply(p);
      ok(await p.evaluate(([k,n])=>(SRC_MODEL.reasons[k]||0)>n,[reason,before])&&!last.mq&&!(shown&&/furious|betrayed|Hello/.test(shown.t)),label);
    };
    await held('an answer for another turn id is held as invalid_schema and never drawn',b=>env(b,'Hello there.',[],{turnId:'turn_someone_else'}),'invalid_schema');
    await held('a personal claim its cited turn does not carry is held as unsupported_claim',
      b=>env(b,'You were furious at your boss.',[{type:'personal',text:'You were furious at your boss.',evidence:['u']}]),'unsupported_claim');
    ok(p.errs.length===0,'claims flow has no page errors: '+p.errs.join(' | '));
    await p.cx.close();
    const old={on:true,recovery:true};
    const q=await open(browser,old);
    await turn(q,'I felt frustrated when that happened.');
    await q.evaluate(AGREE);
    await turn(q,'I felt frustrated when that happened.');
    const ob=posts(old).pop();
    ok(ob&&ob.body.conversationRevision==='conversation-recovery-1'&&!('claimsRevision' in ob.body)&&!('turnId' in ob.body)&&!('evidence' in ob.body),
      'a server that does not advertise claims gets recovery-1 exactly as before');
    await q.cx.close();
  }

  /* THE PERSON'S OWN DATA, 20 December, the owner: "It needs to. It should see
     all that." Through the page's real route, against a fake server that
     advertises person-context-1: the request carries the CQ, the laws, the
     imprints, the reading and the last entries, with the name taken out of
     every string, and the same lines go out as evidence a claim may cite,
     c0 and on. A claim that cites a line is held unless the line says it. */
  console.log('\n=== CONTEXT: the model is shown the person\'s own CQ, laws, imprints, reading and entries ===');
  {
    const base = { on: true, by: 'OpenAI', paused: true, recovery: true, claims: true, context: true };
    const env=(b,text,claims)=>({status:200,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',
      requestId:'550e8400-e29b-41d4-a716-446655440000',text,act:b.act,left:40,claimsRevision:'conversation-claims-1',turnId:b.turnId,claims}});
    const person = p => p.evaluate(() => {
      /* a person with eight laws answered, a named feeling, and one earlier entry that says the name */
      /* ALL TWENTY ONE ANSWERED, 20 December: the CQ is sent only once every law is in (cqFigure), so a fixture of eight read as no CQ. The eight keep 1 to 8 and the other thirteen sit at 5, so the six laws sent (lowest and highest three) are the ones this fixture always sent. */
      SINAMES.forEach((nm, i) => { const v = i < 8 ? i + 1 : 5; CURP.laws = CURP.laws || {}; CURP.laws[nm] = v; S.law[nm] = v; if (typeof LAW_UNSET !== 'undefined') LAW_UNSET[nm] = false; });
      S.charge.Shame = 7.2; S.charge.Fear = 4.1;
      CURP.story = CURP.story || { entries: [] }; CURP.story.entries = CURP.story.entries || [];
      CURP.story.entries.push({ t: '2026-12-01T10:00:00.000Z', text: 'Lance did not say anything at dinner again.' });
      srcHistorySync(); });
    const st = Object.assign({}, base, { reply: b => env(b, 'What happened this time?', []) });
    const p = await open(browser, st);
    await person(p);
    await turn(p, 'I did it again today.');
    await turn(p, 'I did it again today, and I said nothing.', 800);
    let sent = posts(st), body = sent.length && sent[sent.length - 1].body;
    ok(body && body.contextRevision === 'person-context-1' && body.context && typeof body.context.cq === 'number',
      'the request carries the CQ under the revision that names it: ' + JSON.stringify(body && body.context && Object.keys(body.context)));
    ok(body && body.context.laws && body.context.laws.length === 6 && body.context.laws[0].name === (await p.evaluate(() => SINAMES[0])) && body.context.laws[0].score === 1,
      'the lowest and highest three laws, lowest first, by name: ' + JSON.stringify(body && body.context && body.context.laws));
    ok(body && body.context.imprints && body.context.imprints[0].name === 'Shame' && body.context.imprints[0].charge === 7 && body.context.imprints.length === 2,
      'the heaviest named feelings, by charge: ' + JSON.stringify(body && body.context && body.context.imprints));
    ok(body && Array.isArray(body.context.pastEntries) && body.context.pastEntries[0] === '[name] did not say anything at dinner again.',
      'the last entries, with the name taken out: ' + JSON.stringify(body && body.context && body.context.pastEntries));
    const n = body ? 1 + (body.context.laws || []).length + (body.context.imprints || []).length + (body.context.reading || []).length + (body.context.pastEntries || []).length : 0;
    ok(body && JSON.stringify(body.evidence.filter(x => /^c\d+$/.test(x))) === JSON.stringify(Array.from({ length: n }, (_, i) => 'c' + i)),
      'every line goes out as a label a claim may cite, c0 to c' + (n - 1) + ': ' + JSON.stringify(body && body.evidence));
    ok(body && body.evidence.indexOf('u') >= 0, 'the turn itself is still evidence');
    ok(!/Lance|Powell/.test(JSON.stringify(sent.map(x => x.body))), 'the name is in nothing that leaves');
    ok(JSON.stringify(body.context).length <= 6000, 'inside the server\'s total: ' + JSON.stringify(body.context).length);
    /* a claim that cites a line the line carries is shown; one that says more is held */
    const lawName = await p.evaluate(() => SINAMES[0]);
    /* a question the conversation has not asked yet: the door holds a repeated one (srcSaidBefore) */
    st.reply = b => env(b, 'Your ' + lawName + ' law is at 1 out of 10. Who was in the meeting?',
      [{ type: 'personal', text: 'Your ' + lawName + ' law is at 1 out of 10.', evidence: ['c1'] }]);
    await turn(p, 'I felt frustrated at the meeting on Tuesday.');
    const shownOk = await lastSrc(p);
    ok(shownOk && /law is at 1 out of 10/.test(shownOk.mq), 'a sentence about their own law, citing the line that says it, is shown: ' + JSON.stringify(shownOk));
    const before = await p.evaluate(() => SRC_MODEL.reasons.unsupported_claim || 0);
    st.reply = b => env(b, 'Your ' + lawName + ' law is at 9 out of 10. Who was on the call?',
      [{ type: 'personal', text: 'Your ' + lawName + ' law is at 9 out of 10.', evidence: ['c1'] }]);
    await turn(p, 'I felt frustrated at the call on Wednesday.');
    ok(await p.evaluate(b => (SRC_MODEL.reasons.unsupported_claim || 0) > b, before) && !(await lastSrc(p)).mq,
      'a sentence the cited line does not carry is held and never drawn');
    /* the person's own no to past entries keeps the entries home and sends the rest */
    await p.evaluate(() => srcPastSet(false, true));
    st.reply = b => env(b, 'What happened this time?', []);
    await turn(p, 'I felt frustrated at the lunch on Thursday.');
    body = posts(st).pop().body;
    ok(body.context && !('pastEntries' in body.context) && body.context.cq !== undefined, 'a no to past entries sends no entries and still sends the rest: ' + JSON.stringify(Object.keys(body.context || {})));
    ok(!/dinner/.test(JSON.stringify(body)), 'not one word of an earlier entry leaves on a no');
    /* a yes kept from before the context scope existed is not read as one */
    await p.evaluate(() => { SRC_MODEL.page = Object.assign({}, srcModelStored(), { scopes: { utterance: true, session: true, localHistory: false, shareHistory: false } }); });
    await turn(p, 'I felt frustrated at the party on Friday.');
    body = posts(st).pop().body;
    ok(!('context' in body) && !(body.evidence || []).some(x => /^c\d/.test(x)), 'a yes with no context scope sends none and cites no line');
    ok(p.errs.length === 0, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
    /* a server that does not name the contract gets the old request */
    const old = Object.assign({}, base, { context: false, reply: b => env(b, 'What happened this time?', []) });
    const q = await open(browser, old);
    await person(q);
    await turn(q, 'I did it again today.');
    await turn(q, 'I did it again today, and I said nothing.', 800);
    const ob = posts(old).pop();
    ok(ob && !('context' in ob.body) && !('contextRevision' in ob.body) && !(ob.body.evidence || []).some(x => /^c\d/.test(x)),
      'a server that does not advertise context gets the old request exactly: ' + JSON.stringify(ob && Object.keys(ob.body)));
    await q.cx.close();
    /* the ruling held (switch off): no grant, no context, nothing leaves */
    const held = Object.assign({}, base, { paused: false, reply: b => env(b, 'What happened this time?', []) });
    const h = await open(browser, held);
    await person(h);
    await turn(h, 'I did it again today.');
    await turn(h, 'I did it again today, and I said nothing.', 800);
    ok(posts(held).length === 0, 'with the ruling held nothing leaves, context or not: ' + posts(held).length);
    await h.cx.close();
  }

  console.log('\n=== CR-04 negotiated response receipts and fail-closed transport ===');
  {
    const st={on:true,recovery:true};
    const p=await open(browser,st);
    const checks=await p.evaluate(async()=>{
      const old=authCall, rev=SRC_TALK_RECOVERY_REVISION;
      const valid={version:2,identityVersion:SRC_IDENTITY.version,conversationRevision:rev,act:'question',
        requestId:'550e8400-e29b-41d4-a716-446655440000',left:0,text:'I cannot tell.'};
      const cases=[
        ['valid receipt',{},true],['missing receipt',{requestId:undefined},false],
        ['invalid receipt',{requestId:'not-a-uuid'},false],['wrong act',{act:'say'},false],
        ['missing act',{act:undefined},false],['wrong revision',{conversationRevision:'other'},false],
        ['wrong identity',{identityVersion:'other'},false],['wrong version',{version:1},false],
        ['negative quota',{left:-1},false],['fractional quota',{left:1.5},false],
        ['string quota',{left:'1'},false],['missing quota',{left:undefined},false],
        ['blank text',{text:' '},false],['oversize text',{text:'x'.repeat(601)},false],
        ['600 characters',{text:'x'.repeat(600)},true],['non-string text',{text:12},false]
      ];
      const result=[];
      try{
        for(const [name,changes,want] of cases){
          authCall=async()=>({ok:true,status:200,body:Object.assign({},valid,changes)});
          const r=await authTalk2('Why?','question',[],null,'Anthropic',rev);
          result.push([name,r.ok===want&&(want||r.code==='invalid_schema')]);
        }
        authCall=async()=>({ok:true,status:200,body:{version:2,identityVersion:SRC_IDENTITY.version,text:'Legacy.',left:5}});
        result.push(['non-negotiated compatibility',(await authTalk2('Hello','say',[],null,'Anthropic')).ok]);
      }finally{authCall=old;}
      return result;
    });
    checks.forEach(([name,pass])=>ok(pass,'negotiated receipt: '+name));
    await turn(p,'I felt frustrated when that happened.');
    await p.evaluate(AGREE);
    const before=await p.evaluate(()=>SRC_MODEL.reasons.route_ineligible||0);
    await p.evaluate(()=>{SRC_MODEL.v2ready=false;});
    await turn(p,'I felt frustrated when that happened.');
    ok(posts(st).length===0,'inconsistent negotiated capability never falls back to V1');
    ok(await p.evaluate(n=>(SRC_MODEL.reasons.route_ineligible||0)>n&&!SRC_CHAT.some(r=>r.mp),before),'inconsistent capability settles the local fallback');
    await p.evaluate(()=>{SRC_MODEL.v2ready=true;});
    st.reply={status:200,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',text:'What happened next?',act:'say',left:41}};
    const invalid=await p.evaluate(()=>SRC_MODEL.reasons.invalid_schema||0);
    await turn(p,'I felt frustrated when that happened.');
    const held=await lastSrc(p), shown=await reply(p);
    ok(posts(st).length===1,'malformed receipt does not trigger a retry or V1 fallback');
    ok(held&&!held.mp&&!held.mq&&(!shown||shown.t!=='What happened next?'),'malformed receipt never promotes model words to the displayed reply');
    ok(await p.evaluate(n=>(SRC_MODEL.reasons.invalid_schema||0)>n,invalid),'invalid envelope is recorded as schema rejection, not offline');
    ok(p.errs.length===0,'receipt rejection has no page error: '+p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== CR-06 browser stream selection and sequential media pump (synthetic host) ===');
  {
    const p=await open(browser,{on:false});
    const q=await p.evaluate(async()=>{
      const out=[],oldReady=authVoiceStreamReady,oldStream=authVoiceStream,oldVoice=authVoice,oldChat=SRC_CHAT;
      try{
        let ready=true,calls=[],allow=true;
        SRC_CHAT=[{w:'src',mRecovery:true,mq:'What happened next?'}];
        authVoiceStreamReady=async()=>ready;
        authVoiceStream=async(t,s)=>{calls.push(['stream',t,s]);return {ok:false,status:502};};
        authVoice=async(t,s)=>{calls.push(['buffer',t,s]);return {ok:true};};
        const ticket={q:'What happened next?'},o={kind:'model'},ctl=new AbortController();
        await srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,o,ctl);
        out.push(calls.length===1&&calls[0][0]==='stream');
        ready=false;await srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,o,ctl);
        out.push(calls.length===2&&calls[1][0]==='buffer');
        ready=true;allow=false;await srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,o,ctl);
        out.push(calls.length===2);
        allow=true;await srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,{kind:'model',force:true},ctl);
        out.push(calls.length===3&&calls[2][0]==='buffer');
        /* 18 December, speed: the device's own line on a recovery turn,
           spoken because the model was refused or late, streams too, so a
           refused turn is not also the slow one. A history line stays
           buffered. */
        SRC_CHAT=[{w:'src',mRecovery:true,q:'What happened next?'}];
        await srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,{kind:'talk'},ctl);
        out.push(calls.length===4&&calls[3][0]==='stream');
        await srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,{kind:'talk',historyGrant:{}},ctl);
        out.push(calls.length===5&&calls[4][0]==='buffer');
        SRC_CHAT=[{w:'src',mRecovery:true,mq:'What happened next?'}];
        out.push(AUTH_TALK_WAIT_MS===6500);
        let appended=[],ended=0,closed=0,failed=0,producer;
        const sb=new EventTarget();sb.updating=false;sb.appendBuffer=function(bytes){if(this.updating)throw Error('concurrent append');this.updating=true;appended.push(Array.from(bytes));queueMicrotask(()=>{this.updating=false;this.dispatchEvent(new Event('updateend'));});};
        sb.abort=function(){this.updating=false;};
        const ms=new EventTarget();ms.readyState='closed';ms.addSourceBuffer=()=>sb;ms.endOfStream=()=>{ended++;};
        const stream=new ReadableStream({start(c){producer=c;}});
        const media=srcVoiceStreamMedia({stream,close(){closed++;}},{makeSource:()=>ms,makeUrl:()=> 'mock:media'});
        media.start(()=>failed++);ms.readyState='open';ms.dispatchEvent(new Event('sourceopen'));
        producer.enqueue(new Uint8Array([1,2,3]));await new Promise(r=>setTimeout(r,20));
        out.push(appended.length===1&&ended===0);
        producer.enqueue(new Uint8Array([4,5]));producer.close();await new Promise(r=>setTimeout(r,20));
        out.push(JSON.stringify(appended)==='[[1,2,3],[4,5]]'&&ended===1&&failed===0);
        media.close();media.close();out.push(closed===1); // EOF and explicit disposal release the transport exactly once.
        let cancelled=0,fail2=0;
        const ms2=new EventTarget();ms2.readyState='open';ms2.addSourceBuffer=()=>sb;ms2.endOfStream=()=>{};
        const stalled=new ReadableStream({cancel(){cancelled++;}});
        const m2=srcVoiceStreamMedia({stream:stalled,close(){}},{makeSource:()=>ms2,makeUrl:()=> 'mock:stalled'});
        m2.start(()=>fail2++);await Promise.resolve();m2.close();await Promise.resolve();
        out.push(cancelled===1&&fail2===0);
        return out;
      }finally{authVoiceStreamReady=oldReady;authVoiceStream=oldStream;authVoice=oldVoice;SRC_CHAT=oldChat;}
    });
    const names=['stream failure never replays as buffered','capability off selects buffered before spending','stale ticket sends nothing','forced lines remain buffered','device line on a refused turn streams','history line stays buffered','app waits 6.5 s, above the server\'s 5 s model wait','first chunk appended before EOF','ordered append and one EOF','media disposal idempotent','stalled reader cancelled without error callback'];
    names.forEach((name,i)=>ok(q[i],name));
    ok(p.errs.length===0,'stream helper test has no page error');
    await p.cx.close();
  }

  console.log('\n=== 19 December: the device\'s own lines stream, and a repeat plays from this visit (synthetic host) ===');
  {
    const p=await open(browser,{on:false});
    const q=await p.evaluate(async()=>{
      const out=[],old={ready:authVoiceStreamReady,cached:authVoiceStreamCached,stream:authVoiceStream,voice:authVoice,chat:SRC_CHAT};
      try{
        let calls=[],probes=0,warm=true,allow=true;
        const mp3=()=>new Blob([new Uint8Array([255,251,1,2])],{type:'audio/mpeg'});
        authVoiceStreamCached=()=>warm;
        authVoiceStreamReady=async()=>{probes++;return true;};
        authVoiceStream=async(t,s)=>{calls.push(['stream',t,s]);return {ok:true,stream:new ReadableStream(),close(){}};};
        authVoice=async(t,s)=>{calls.push(['buffer',t,s]);return {ok:true,blob:mp3()};};
        srcVoiceKeepClear();
        const ctl=new AbortController();
        /* a device move: no model asked, the row's own line, a peer style */
        const line='Tell me more about that.';
        SRC_CHAT=[{w:'src',q:line}];
        let r=await srcVoiceRequest(line,'peer',()=>allow,{q:line},{},ctl);
        out.push(calls.length===1&&calls[0][0]==='stream'&&r.ok&&typeof r.keep==='function');
        /* a cold capability never waits on a probe: since 19 December (the
           owner's speed item 2) it tries the stream first, and a refusal the
           server makes before it charges falls back to the full file at once
           and turns streaming off for the visit */
        warm=false;calls=[];probes=0;
        const streamOk=authVoiceStream;
        authVoiceStream=async(t,s)=>{calls.push(['stream',t,s]);return {ok:false,status:503};};
        const line2='I hear you.';SRC_CHAT=[{w:'src',q:line2}];
        r=await srcVoiceRequest(line2,'peer_brief',()=>allow,{q:line2},{},ctl);
        authVoiceStream=streamOk;
        out.push(calls.length===2&&calls[0][0]==='stream'&&calls[1][0]==='buffer'&&probes===0&&r.ok);
        /* the same line again in this visit: no request, the kept audio */
        calls=[];r=await srcVoiceRequest(line2,'peer_brief',()=>allow,{q:line2},{},ctl);
        out.push(calls.length===0&&r.ok&&r.kept===true&&r.blob instanceof Blob);
        /* a streamed line kept on completion plays from this visit next time */
        r={ok:true,stream:null};srcVoiceKeepPut(line,'peer',mp3());calls=[];
        r=await srcVoiceRequest(line,'peer',()=>allow,{q:line},{},ctl);
        out.push(calls.length===0&&r.kept===true);
        /* the safety line is never read from or written to the kept audio */
        calls=[];await srcVoiceRequest(line2,'frame',()=>allow,null,{force:true},ctl);
        await srcVoiceRequest(line2,'frame',()=>allow,null,{force:true},ctl);
        out.push(calls.length===2&&calls.every(c=>c[0]==='buffer'));
        /* a history line is never kept */
        calls=[];const h='You said this before.';SRC_CHAT=[{w:'src',q:h}];
        await srcVoiceRequest(h,'peer',()=>allow,{q:h},{historyGrant:{}},ctl);
        await srcVoiceRequest(h,'peer',()=>allow,{q:h},{historyGrant:{}},ctl);
        out.push(calls.length===2&&calls.every(c=>c[0]==='buffer'));
        /* a stale turn gets nothing, kept audio included */
        allow=false;SRC_CHAT=[{w:'src',q:line2}];calls=[];
        r=await srcVoiceRequest(line2,'peer_brief',()=>allow,{q:line2},{},ctl);
        out.push(calls.length===0&&r.ok===false&&r.cancelled===true);
        allow=true;
        /* a line that is not the row's own stays buffered */
        warm=true;calls=[];SRC_CHAT=[{w:'src',q:'Something else.'}];
        await srcVoiceRequest('Not on screen.','peer',()=>allow,{q:'Not on screen.'},{},ctl);
        out.push(calls.length===1&&calls[0][0]==='buffer');
        /* the stream pump hands the whole line back once it is complete */
        let kept=null,producer;
        const sb=new EventTarget();sb.updating=false;sb.appendBuffer=function(){this.updating=true;queueMicrotask(()=>{this.updating=false;this.dispatchEvent(new Event('updateend'));});};sb.abort=function(){};
        const ms=new EventTarget();ms.readyState='open';ms.addSourceBuffer=()=>sb;ms.endOfStream=()=>{};
        const stream=new ReadableStream({start(c){producer=c;}});
        const m=srcVoiceStreamMedia({stream,close(){},keep(b){kept=b;}},{makeSource:()=>ms,makeUrl:()=>'mock:k'});
        m.start(()=>{});producer.enqueue(new Uint8Array([1,2,3]));producer.enqueue(new Uint8Array([4]));producer.close();
        await new Promise(r=>setTimeout(r,30));
        out.push(kept instanceof Blob&&kept.size===4);
        /* bounded: a visit never holds more than the cap */
        srcVoiceKeepClear();for(let i=0;i<200;i++)srcVoiceKeepPut('line '+i,'peer',new Blob([new Uint8Array(64*1024)]));
        out.push(srcVoiceKeepBytes()<=SRC_VOICE_KEEP_MAX);
        return out;
      }finally{authVoiceStreamReady=old.ready;authVoiceStreamCached=old.cached;authVoiceStream=old.stream;authVoice=old.voice;SRC_CHAT=old.chat;if(typeof srcVoiceKeepClear==='function')srcVoiceKeepClear();}
    });
    const names=['a device move streams when the capability is warm','a cold capability tries the stream and falls back to the full file at once','a repeat in the same visit sends no request','a completed stream is kept for the next repeat','the safety line is never kept or read from the kept audio','a history line is never kept','a stale turn gets nothing, kept audio included','a line that is not the row\'s own stays buffered','the stream pump hands back the whole line on completion','the kept audio is bounded'];
    names.forEach((name,i)=>ok(q[i],name));
    ok(p.errs.length===0,'device line speed test has no page error: '+p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== CR-05/06 voice capability overlaps reasoning without extra synthesis ===');
  {
    const p=await open(browser,{on:false});
    const result=await p.evaluate(async()=>{
      const oldReady=authVoiceStreamReady,oldStream=authVoiceStream,oldVoice=authVoice,oldChat=SRC_CHAT;
      const out=[];
      try{
        let probes=0,stream=0,buffer=0,resolve,allow=true;
        SRC_CHAT=[{w:'src',mRecovery:true,mq:'What happened next?'}];
        authVoiceStreamReady=()=>{probes++;return new Promise(r=>{resolve=r;});};
        authVoiceStream=async()=>{stream++;return {ok:true};};
        authVoice=async()=>{buffer++;return {ok:true};};
        const ctl=new AbortController(),ticket={q:'What happened next?'};
        const warm=srcVoiceWarm(ctl.signal);
        out.push(probes===1&&stream===0&&buffer===0);
        const request=srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,{kind:'model',voiceProbe:warm},ctl);
        out.push(probes===1&&stream===0&&buffer===0);
        resolve(true);await request;
        out.push(probes===1&&stream===1&&buffer===0);
        const off=srcVoiceWarm(ctl.signal);resolve(false);
        await srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,{kind:'model',voiceProbe:off},ctl);
        out.push(probes===2&&stream===1&&buffer===1);
        const stale=srcVoiceWarm(ctl.signal);
        const wait=srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,{kind:'model',voiceProbe:stale},ctl);
        allow=false;resolve(true);await wait;
        out.push(probes===3&&stream===1&&buffer===1);
        const ac=new AbortController();allow=true;
        const cancel=srcVoiceWarm(ac.signal);
        const stopping=srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,{kind:'model',voiceProbe:cancel},ac);
        ac.abort();resolve(true);await stopping;
        out.push(probes===4&&stream===1&&buffer===1);
        authVoiceStreamReady=()=>{throw Error('mock probe failure');};
        const rejected=srcVoiceWarm(ctl.signal);
        await srcVoiceRequest(ticket.q,'peer_question',()=>allow,ticket,{kind:'model',voiceProbe:rejected},ctl);
        out.push(stream===1&&buffer===2);
        out.push(srcVoiceWarm(ac.signal)===null);
        return out;
      }finally{authVoiceStreamReady=oldReady;authVoiceStream=oldStream;authVoice=oldVoice;SRC_CHAT=oldChat;}
    });
    const names=['probe starts before voice request','in-flight capability reused, no duplicate GET','one stream synthesis','off selects buffered once','stale turn sends no synthesis','aborted turn sends no synthesis','probe failure selects buffered once','aborted preflight never starts'];
    names.forEach((name,i)=>ok(result[i],name));
    ok(p.errs.length===0,'overlap test has no page error: '+p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== CR-06 pending and playing peer audio invalidation (synthetic media) ===');
  {
    const st={on:true,recovery:true};
    const p=await open(browser,st);
    await turn(p,'I felt frustrated when that happened.');
    await p.evaluate(AGREE);
    await p.evaluate(SESSION, true);
    st.reply={status:200,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',requestId:'550e8400-e29b-41d4-a716-446655440000',text:'What happened next?',act:'say',left:41}};
    await turn(p,'I felt frustrated when that happened.');
    const result=await p.evaluate(async()=>{
      const previousWant=ST_WANT_LISTEN,previousChat=STV.chat,oldReady=authVoiceStreamReady,oldStream=authVoiceStream,oldVoice=authVoice;
      const out={};
      try{
        ST_WANT_LISTEN=true;STV.chat=true;
        const row=SRC_CHAT[SRC_CHAT.length-1],ticket=srcPeerVoiceTicket(row);
        out.current=!!(row&&row.mRecovery&&row.mq===row.q&&ticket&&srcPeerVoiceCurrent(ticket));
        if(!out.current)return out;
        let ready,stream=0,buffer=0;
        authVoiceStreamReady=()=>new Promise(resolve=>{ready=resolve;});
        authVoiceStream=async()=>{stream++;return {ok:false};};
        authVoice=async()=>{buffer++;return {ok:false};};
        const ctl=new AbortController();
        SRC_VOICE.pendingAbort=ctl;SRC_VOICE.pendingPeer=ticket;
        const pending=srcVoiceRequest(ticket.q,'peer_question',()=>srcPeerVoiceCurrent(ticket),ticket,{kind:'model'},ctl);
        const before=SRC_VOICE.seq;
        // The checkbox is gone (ruling 262). Revoking the second grant the
        // way the removed srcModelSetSession did still reaches model
        // invalidation and peer reconciliation, which is what this holds.
        const s=srcModelStored();
        out.toggle=srcModelConsentSession(s,SRC_MODEL.by)&&!document.querySelector('#srcmodelsession');
        if(!out.toggle)return out;
        srcModelInvalidate();
        SRC_MODEL.page=Object.assign({},s,{scopes:Object.assign({},s.scopes,{session:false})});
        out.revoked=ctl.signal.aborted&&SRC_VOICE.pendingPeer===null&&SRC_VOICE.pendingAbort===null&&SRC_VOICE.seq>before&&!srcPeerVoiceCurrent(ticket);
        if(typeof ready!=='function')return out;
        ready(true);const late=await pending;
        out.noDispatch=late.cancelled===true&&stream===0&&buffer===0;
        // Explicit interruption must stop and dispose the currently playing element
        // and invalidate any pending synthesis, even if pause emits no event.
        let paused=0,disposed=0,finished=0;
        const interruption=new AbortController();
        SRC_VOICE.el={pause(){paused++;},onended:null,onerror:null};
        SRC_VOICE.playingPeer=ticket;SRC_VOICE.pendingPeer=ticket;SRC_VOICE.pendingAbort=interruption;
        SRC_VOICE.dispose=()=>{disposed++;};SRC_VOICE.finish=()=>{finished++;};
        srcVoiceCut();srcVoiceCut();
        out.cut=paused===1&&disposed===1&&finished===1&&interruption.signal.aborted&&SRC_VOICE.el===null&&SRC_VOICE.playingPeer===null&&SRC_VOICE.pendingPeer===null;
        return out;
      }finally{
        ST_WANT_LISTEN=previousWant;STV.chat=previousChat;
        authVoiceStreamReady=oldReady;authVoiceStream=oldStream;authVoice=oldVoice;
        srcVoiceStop();srcVoiceCancelPending();
      }
    });
    ok(result.current,'real accepted peer row has a current voice ticket');
    ok(result.toggle,'the session grant was on before revocation, with no control drawn for it');
    ok(result.revoked,'session revocation cancels pending voice and invalidates its ticket');
    ok(result.noDispatch,'late stream capability cannot send stream or buffered synthesis after revocation');
    ok(result.cut,'explicit cut aborts pending and stops/disposes playing media exactly once');
    ok(posts(st).length===1,'audio cancellation never retries the written model request');
    ok(p.errs.length===0,'audio invalidation test has no page error: '+p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== CR-07 user-controlled peer interruption and listening handoff ===');
  {
    const st={on:true,recovery:true};
    const p=await open(browser,st);
    await turn(p,'I felt frustrated when that happened.');
    await p.evaluate(AGREE);
    st.reply={status:200,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',requestId:'550e8400-e29b-41d4-a716-446655440000',text:'What happened next?',act:'say',left:41}};
    await turn(p,'I felt frustrated when that happened.');
    const result=await p.evaluate(()=>{
      const prior={rec:ST_REC,on:ST_REC_ON,want:ST_WANT_LISTEN,listen:ST_LISTEN,hush:ST_HUSH,typed:STV.typed,chat:STV.chat,t0:ST_LISTEN_T0,sr:window.SpeechRecognition,timing:SRC_TIMING.active};
      const out={};
      let starts=0,stops=0,paused=0,disposed=0,finished=0;
      try{
        // Only the recognition and media transports are synthetic. Use the
        // accepted row, ticket, actual Chat handler, cut and tail handoff.
        window.SpeechRecognition=function MockRecognition(){};
        ST_REC={start(){starts++;},stop(){stops++;}};
        ST_REC_ON=false;ST_WANT_LISTEN=true;ST_LISTEN=true;ST_HUSH=true;
        STV.chat=true;STV.typed=false;
        const timing=srcTimingStart();
        const row=SRC_CHAT[SRC_CHAT.length-1],ticket=srcPeerVoiceTicket(row);
        out.current=!!(ticket&&srcPeerVoiceCurrent(ticket));
        if(!out.current)return out;
        const ctl=new AbortController();
        SRC_VOICE.el={pause(){paused++;},onended:null,onerror:null};
        SRC_VOICE.playingPeer=null;
        out.nonPeerExcluded=srcPeerBargeIn()===false&&paused===0;
        SRC_VOICE.playingPeer=ticket;
        SRC_VOICE.pendingPeer=ticket;SRC_VOICE.pendingAbort=ctl;
        SRC_VOICE.dispose=()=>{disposed++;};SRC_VOICE.finish=()=>{finished++;};
        stMic();
        out.cut=paused===1&&disposed===1&&finished===1&&ctl.signal.aborted&&SRC_VOICE.el===null&&SRC_VOICE.pendingPeer===null;
        out.keptIntent=ST_WANT_LISTEN&&ST_LISTEN&&ST_HUSH&&starts===0&&!!SRC_VOICE.tail;
        out.marked=Number.isFinite(timing.interrupted)&&Number.isFinite(timing.interruptStop)&&timing.interruptStop>=timing.interrupted;
        // Drive the already scheduled echo-tail expiry deterministically.
        clearTimeout(SRC_VOICE.tail);stHushLift();
        out.resumed=starts===1&&ST_REC_ON&&ST_WANT_LISTEN&&ST_LISTEN&&!ST_HUSH&&SRC_TIMING.active===null;
        stMic();
        out.deliberateStop=stops===1&&!ST_WANT_LISTEN&&!ST_LISTEN&&starts===1;
        return out;
      }finally{
        clearTimeout(SRC_VOICE.tail);SRC_VOICE.tail=0;
        srcVoiceStop();srcVoiceCancelPending();stMicSilentDisarm();
        ST_REC=prior.rec;ST_REC_ON=prior.on;ST_WANT_LISTEN=prior.want;ST_LISTEN=prior.listen;ST_HUSH=prior.hush;STV.typed=prior.typed;STV.chat=prior.chat;ST_LISTEN_T0=prior.t0;window.SpeechRecognition=prior.sr;SRC_TIMING.active=prior.timing;
      }
    });
    ok(result.current,'accepted current peer has a valid ticket for interruption');
    ok(result.nonPeerExcluded,'explicit and safety audio do not enter the peer shortcut');
    ok(result.cut,'Chat cuts the current peer media and pending synthesis exactly once');
    ok(result.keptIntent,'first press keeps listening intent and waits for the echo tail');
    ok(result.marked,'interrupt timing belongs to the cut turn');
    ok(result.resumed,'tail release resumes recognition once, not alongside playback');
    ok(result.deliberateStop,'a subsequent ordinary Chat press stops listening');
    ok(posts(st).length===1,'interrupt and resume never retry the model');
    ok(p.errs.length===0,'peer interruption test has no page error: '+p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== CR-05 animation follows audio without replaying a missed frame backlog ===');
  {
    const p=await open(browser,{on:false});
    const available=await p.evaluate(()=>{
      const host=document.createElement('div');host.style.cssText='width:400px;height:400px;position:fixed;top:0;left:0';
      document.body.appendChild(host);window.__faceTestHost=host;
      return SrcFace.mount(host)&&SrcFace.state().running;
    });
    ok(available,'face animation is running in the test host');
    await p.evaluate(()=>{
      class FakeMedia extends EventTarget {
        constructor(){super();this.duration=100;this.currentTime=0;}
        pause(){} // deliberately no pause event
      }
      const a=new FakeMedia(),b=new FakeMedia();
      window.__faceTestMedia={a,b};
      SrcFace.voice(a,Array.from({length:100},()=> 'word.').join(' '));
      a.dispatchEvent(new Event('playing'));a.currentTime=99.9;
    });
    await p.waitForFunction(()=>SrcFace.state().voiceWord===99,null,{timeout:3000});
    const jumped=await p.evaluate(()=>SrcFace.state());
    ok(jumped.voiceWord===99&&jumped.voiceWaves<=7,'a delayed frame advances to actual audio position with at most three word effects');
    const state=await p.evaluate(()=>{
      const {a,b}=window.__faceTestMedia;
      SrcFace.voice(b,'Next reply.');b.dispatchEvent(new Event('playing'));
      a.dispatchEvent(new Event('ended'));
      const staleIgnored=SrcFace.state().speaking;
      SRC_VOICE.el=b;srcVoiceStop();
      const end=SrcFace.state();
      return {staleIgnored,stopped:!end.speaking&&end.voiceWord===-1&&end.voiceWaves===0&&SRC_VOICE.el===null};
    });
    ok(state.staleIgnored,'old media end cannot clear the newer voice animation');
    ok(state.stopped,'explicit stop clears face voice even with no pause event');
    ok(p.errs.length===0,'animation handoff test has no page error: '+p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== CR-05 opt-in numeric animation frame profiling ===');
  {
    const p=await open(browser,{on:false});
    const initial=await p.evaluate(()=>{
      const host=document.createElement('div');host.style.cssText='width:400px;height:400px;position:fixed;top:0;left:0';
      document.body.appendChild(host);SrcFace.mount(host);SrcFace.clear();
      const off=SrcFace.frameProfile();
      const on=SrcFace.frameProfile(true);
      return {off,on};
    });
    ok(!initial.off.enabled&&initial.off.totalFrames===0&&initial.on.enabled&&initial.on.totalFrames===0,'profiling defaults off and starts an empty local sample window');
    await p.waitForFunction(()=>SrcFace.frameProfile().modes.idle.frames>=3,null,{timeout:5000});
    await p.evaluate(()=>{
      const a=new EventTarget();a.duration=5;a.currentTime=1;
      SrcFace.voice(a,'A synthetic reply.');a.dispatchEvent(new Event('playing'));
      window.__profileMedia=a;
    });
    await p.waitForFunction(()=>SrcFace.frameProfile().modes.speaking.frames>=3,null,{timeout:5000});
    const measured=await p.evaluate(()=>{
      const summary=SrcFace.frameProfile();
      const mode=summary.modes.speaking;
      SrcFace.voiceEnd(window.__profileMedia);
      const off=SrcFace.frameProfile(false);
      return {summary,mode,off};
    });
    ok(measured.mode.frames>=3&&Number.isFinite(measured.mode.paintCpuMs.p50)&&Number.isFinite(measured.mode.frameIntervalMs.p95),'speaking frame CPU and interval are separately measured');
    ok(measured.summary.retainedFrames<=240&&measured.summary.windowFrames===240,'profile is bounded to 240 frames');
    ok(!JSON.stringify(measured.summary).includes('synthetic reply'),'profile contains no speech text');
    ok(!measured.off.enabled&&measured.off.retainedFrames===0,'turning off profiling clears measurements');
    ok(p.errs.length===0,'frame profile test has no page error: '+p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== CR-04 quote support survives repaint without crossing turn boundaries ===');
  {
    const p=await open(browser,{on:false});
    const result=await p.evaluate(()=>{
      const text='I was tired\nToday was better.';
      const line='You said “tired today”.';
      const shared={kind:'model',text,last:'Today was better.',ledger:evLedger(text,[],{}),asked:[],passed:false};
      const contiguous=Object.assign({},shared,{evidenceTurns:[text]});
      const split=Object.assign({},shared,{evidenceTurns:['I was tired','Today was better.']});
      const first=srcLineOk(line,contiguous),second=srcLineOk(line,split);
      return {first,second,again:srcLineOk(line,contiguous),rechecked:srcLineOk(line,split)};
    });
    ok(result.first&&result.again,'a supported quote remains eligible at the display and speech gate');
    ok(!result.second&&!result.rechecked,'identical joined text with a different turn boundary cannot reuse a cached acceptance');
    ok(p.errs.length===0,'evidence cache test has no page error: '+p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== Phase II welcome belongs to the session, not the journal ===');
  {
    const p=await open(browser,{on:false});
    const r=await p.evaluate(async()=>{
      const old={first:CURP.who.first,text:ST_TEXT,opened:SRC_OPENED,active:SRC_WELCOME_ACTIVE,heard:SRC_WELCOME_HEARD,attempt:SRC_WELCOME_ATTEMPT,cut:srcVoiceCut,cached:authVoiceStreamCached,ready:authVoiceStreamReady,stream:authVoiceStream,voice:authVoice};
      let cuts=0,streams=0,buffers=0,probes=0;
      try{
        ST_TEXT='A prior journal entry.';SRC_OPENED=false;CURP.who.first='Lance';
        const named=srcSayNow();CURP.who.first='';const unnamed=srcSayNow();
        SRC_OPENED=true;const resume=srcSayNow();
        srcVoiceCut=()=>{cuts++;};SRC_WELCOME_ACTIVE=1;SRC_WELCOME_HEARD=false;srcWelcomeCut();
        const retry=!SRC_OPENED;SRC_OPENED=true;SRC_WELCOME_ACTIVE=2;SRC_WELCOME_HEARD=true;srcWelcomeCut();
        const delivered=SRC_OPENED&&cuts===2;
        authVoiceStreamCached=()=>false;authVoiceStreamReady=async()=>{probes++;return true;};
        authVoiceStream=async()=>{streams++;return {ok:true};};authVoice=async()=>{buffers++;return {ok:true};};
        const options={welcome:true,rest:true};
        await srcVoiceRequest('Hello.','peer_brief',()=>true,null,options,null);
        const cold=buffers===1&&probes===0&&streams===0;
        authVoiceStreamCached=()=>true;
        await srcVoiceRequest('Hello.','peer_brief',()=>true,null,options,null);
        await srcVoiceRequest('Hello.','peer_brief',()=>false,null,options,null);
        return {named,unnamed,resume,retry,delivered,cold,warm:streams===1&&buffers===1};
      }finally{
        CURP.who.first=old.first;ST_TEXT=old.text;SRC_OPENED=old.opened;SRC_WELCOME_ACTIVE=old.active;SRC_WELCOME_HEARD=old.heard;SRC_WELCOME_ATTEMPT=old.attempt;srcVoiceCut=old.cut;authVoiceStreamCached=old.cached;authVoiceStreamReady=old.ready;authVoiceStream=old.stream;authVoice=old.voice;
      }
    });
    ok(r.named==='Hey, Lance. What’s going on?'&&r.unnamed==='Hey. What’s going on?'&&!/going on\?/.test(r.resume),'first Talk welcomes with or without a name even on a populated entry, but resume does not repeat');
    ok(r.retry&&r.delivered,'cancelled undelivered welcome can retry; delivered welcome is not repeated');
    ok(r.cold&&r.warm&&p.errs.length===0,'cold greeting never waits for capabilities, warm greeting streams once, stale request never sends');
    await p.cx.close();
  }

  console.log('\n=== Phase II activation negotiation owns the first eligible turn ===');
  {
    const caps={version:2,apiRevision:'talk-capabilities-1',v1:{state:'ready'},v2:{state:'ready'},identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',provider:'Anthropic',model:'mock-model'};
    const st={on:true,recovery:true,probe:{status:200,delay:180,body:caps},reply:{status:200,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',requestId:'550e8400-e29b-41d4-a716-446655440000',text:'I cannot tell why that happened.',act:'question',left:41}}};
    const p=await open(browser,st);
    const held=await p.evaluate(()=>{
      SRC_MODEL.page={c:'yes',by:'Anthropic',v:2,scopes:{utterance:true,session:false}};
      srcModelActivate();srcTurnCommit('Why did that happen?');srcPaint();
      const row=SRC_CHAT[SRC_CHAT.length-1];return !!(row&&row.mStartup&&row.mp);
    });
    ok(held,'previously granted current turn waits through repaint while activation capability is pending');
    await p.waitForFunction(()=>!SRC_MODEL.asking&&!SRC_CHAT.some(r=>r.mp),null,{timeout:8000});
    const sent=posts(st),last=await lastSrc(p);
    ok(gets(st).length===1&&sent.length===1&&sent[0].body.act==='question'&&sent[0].body.recent.length===0,'first eligible question reaches negotiated V2 once, with no implicit history');
    ok(last&&last.mq==='I cannot tell why that happened.'&&p.errs.length===0,'approved first reply replaces the held local fallback');
    const summary=await p.evaluate(()=>srcModelRouteSummary());
    ok(summary.routes.recovery===1&&!JSON.stringify(summary).includes('Why did that happen?'),'numeric route diagnostics identify recovery without the utterance');
    await p.cx.close();

    const slow={on:true,recovery:true,probe:{status:200,delay:1000,body:caps}};
    const q=await open(browser,slow);
    await q.evaluate(()=>{
      SRC_MODEL.page={c:'yes',by:'Anthropic',v:2,scopes:{utterance:true,session:false}};
      SRC_STARTUP_WAIT_MS=40;srcModelActivate();srcTurnCommit('Why did that happen?');
    });
    await q.waitForFunction(()=>!SRC_MODEL.asking&&!SRC_CHAT.some(r=>r.mp),null,{timeout:8000});
    await q.evaluate(()=>{srcPaint();srcPaint();});
    ok(posts(slow).length===0&&await q.evaluate(()=>srcModelRouteSummary().routes.startup_timeout===1),'expired startup hold delivers only the fallback, never a late model retry');
    ok(q.errs.length===0,'startup timeout causes no page error');
    await q.cx.close();
  }

  /* 20 December, live readback on main bd139c7 with replies on: on a cold page
     the first turn, typed or spoken, took the fixed device line, because the
     capability check was asked by the send itself, after the send had been
     decided, and, while it was out,
     the standing yes of the pause could not be built (srcModelDefaultGrant
     needs the company the check names), so the turn was not let wait for it.
     The check is held here until the test lets it go, so the turn is decided
     while it is out. Fails on the page from before this date: the turn is
     answered from the device and the written reply never asked for. */
  console.log('\n=== COLD PAGE: the first turn waits briefly for the capability check, never the fixed line ===');
  {
    const caps={version:2,apiRevision:'talk-capabilities-1',v1:{state:'ready'},v2:{state:'ready'},identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',provider:'Anthropic',model:'mock-model'};
    const WRIT='I cannot tell why that happened.';
    const st={on:true,recovery:true,paused:true,probe:{status:200,body:caps},reply:{status:200,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',requestId:'550e8400-e29b-41d4-a716-446655440000',text:WRIT,act:'question',left:41}}};
    const cx=await browser.newContext({viewport:{width:1600,height:1000}});
    await serve(cx,st); cx.__served=true;
    /* registered after serve, so it runs first; it counts the check and, while
       held, keeps it out until the test lets it go, then hands on to serve */
    let asked=0, hold=null;
    await cx.route(/\/v2\/talk\/capabilities$/,async route=>{if(route.request().method()==='GET')asked++;if(hold)await hold;return route.fallback();});
    const p=await cx.newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(String(e&&e.message||e)));
    await p.goto(FILE,{waitUntil:'load'}); await booted(p);
    ok(asked===0,'nothing is asked of the server while nobody has typed or pressed anything (design.js gate 7): '+asked);
    /* the first turn of the visit, typed, while the check it starts is held */
    let release; hold=new Promise(r=>{release=r;});
    const held=await p.evaluate(()=>{setTab(TAB.STORY);render();if(!STV.typed)stType();
      const pre={asking:SRC_MODEL.asking,state:SRC_MODEL.state};
      srcTurnCommit('Why did that happen?');const r=SRC_CHAT[SRC_CHAT.length-1];return {ok:!!(r&&r.w==='src'&&r.mStartup&&r.mp),pre,row:r&&{w:r.w,q:r.q,mStartup:!!r.mStartup,mp:!!r.mp}};});
    await p.waitForTimeout(120); release();
    ok(held.ok&&asked===1,'the first turn asks the check and waits for it, a short bounded time, instead of taking the fixed line: '+JSON.stringify(held)+', asked '+asked);
    await p.waitForFunction(()=>!SRC_MODEL.asking&&!SRC_CHAT.some(r=>r.mp),null,{timeout:8000}).catch(()=>{});
    const last=await lastSrc(p);
    ok(posts(st).length===1&&last&&last.mq===WRIT,'and the first turn on a cold page is the written reply, not the fixed line: '+JSON.stringify({posts:posts(st).length,last}));
    ok(p.errs.length===0,'no page errors: '+p.errs.join(' | '));
    await cx.close();
  }

  console.log('\n=== Voice capability freshness and response ordering ===');
  {
    const p=await open(browser,{on:false});
    const result=await p.evaluate(async()=>{
      const old={call:authCall,supported:authVoiceStreamSupported,now:Date.now,cache:VOICE_STREAM_CAP,base:AUTH_API};
      let now=1000,queue=[];
      const yes={ok:true,body:{state:'ready',revision:'voice-stream-mp3-1'}},no={ok:true,body:{state:'off',revision:'voice-stream-mp3-1'}};
      const checks=[];
      try{
        authVoiceStreamSupported=()=>true;Date.now=()=>now;
        authCall=(...args)=>new Promise(resolve=>queue.push({resolve,args}));
        VOICE_STREAM_CAP={base:AUTH_API,at:1500,ready:true};
        const future=authVoiceStreamReady();
        checks.push(!authVoiceStreamCached(),queue.length===1);
        if(queue.length)queue.shift().resolve(no);
        checks.push(await future===false);
        VOICE_STREAM_CAP=null;
        const first=authVoiceStreamReady(),second=authVoiceStreamReady();
        const firstReply=queue.shift(),secondReply=queue.shift();
        secondReply.resolve(no);checks.push(await second===false);
        firstReply.resolve(yes);checks.push(await first===false,VOICE_STREAM_CAP.ready===false);
        VOICE_STREAM_CAP=null;
        const third=authVoiceStreamReady(),fourth=authVoiceStreamReady();
        const thirdReply=queue.shift(),fourthReply=queue.shift();
        fourthReply.resolve(yes);checks.push(await fourth===true);
        thirdReply.resolve(no);checks.push(await third===false&&authVoiceStreamCached());
        checks.push(await authVoiceStreamReady()===true&&queue.length===0);
        VOICE_STREAM_CAP=null;
        const changed=authVoiceStreamReady();AUTH_API='https://other.invalid';
        queue.shift().resolve(yes);checks.push(await changed===false&&VOICE_STREAM_CAP===null);
        AUTH_API=old.base;
        const controller=new AbortController(),aborted=authVoiceStreamReady(controller.signal);
        controller.abort();queue.shift().resolve(yes);checks.push(await aborted===false&&VOICE_STREAM_CAP===null);
        /* 19 December (the owner's speed item 2): a yes is remembered for the
           visit, so an old yes answers with no request; an old no is asked again */
        VOICE_STREAM_CAP={base:AUTH_API,at:now-60000,ready:true};
        checks.push(await authVoiceStreamReady()===true&&queue.length===0);
        VOICE_STREAM_CAP={base:AUTH_API,at:now-60000,ready:false};
        const expired=authVoiceStreamReady();checks.push(queue.length===1);
        queue.shift().resolve(no);checks.push(await expired===false);
        return checks;
      }finally{
        authCall=old.call;authVoiceStreamSupported=old.supported;Date.now=old.now;VOICE_STREAM_CAP=old.cache;AUTH_API=old.base;
      }
    });
    ok(result.length===14&&result.slice(0,3).every(Boolean),'future-dated capability cache must not be reused');
    ok(result.slice(3,9).every(Boolean),'out-of-order capability replies cannot overwrite the newest readiness');
    ok(result.slice(9).every(Boolean)&&p.errs.length===0,'changed base, cancellation and an old no remain guarded, and a yes lasts the visit');
    await p.cx.close();
  }

  console.log('\n=== 13 December: a WebKit engine never takes the streaming voice ===');
  /* Apple requires every browser on iOS and iPadOS, Chrome included, to run
     WebKit; desktop Safari is the same engine. WebKit reports MediaSource
     and audio/mpeg as supported, but its appendBuffer is unreliable on
     arbitrary network-chunked MP3 (srcVoiceStreamMedia feeds it exactly
     that), which surfaced as "Source AI could not speak that line." No
     restriction was ever coded for Apple or Chrome; this proves the real
     feature check now keeps a WebKit-reported engine off the stream before
     any billable request goes out, and leaves every other engine untouched. */
  {
    const p=await open(browser,{on:false});
    const result=await p.evaluate(()=>{
      const old=Object.getOwnPropertyDescriptor(Navigator.prototype,'vendor');
      const set=function(v){Object.defineProperty(Navigator.prototype,'vendor',{configurable:true,get:function(){return v;}});};
      const checks=[];
      try{
        set('Apple Computer, Inc.');checks.push(authVoiceStreamSupported()===false);
        set('Google Inc.');checks.push(authVoiceStreamSupported()===true);
        set('');checks.push(authVoiceStreamSupported()===true);
        return checks;
      }finally{ if(old)Object.defineProperty(Navigator.prototype,'vendor',old); }
    });
    ok(result.length===3&&result.every(Boolean)&&p.errs.length===0,'WebKit (Apple Computer, Inc.) never streams; Blink and Gecko are unaffected');
    await p.cx.close();
  }

  console.log('\n=== R023 Journal executive plan owns committed local turns ===');
  {
    const st={on:false};
    const p=await open(browser,st);
    await turn(p,'I had a difficult afternoon. I want to discuss what upset me.');
    const first=await p.evaluate(()=>{
      const user=srcLatestUserTurn(), row=SRC_CHAT[SRC_CHAT.length-1], state=SRC_JOURNAL_PLANS.get(user);
      return {goal:state&&state.plan.goal,reason:state&&state.plan.reason,line:row.q};
    });
    ok(first.goal==='story'&&first.reason==='invite_event'&&first.line==='What happened?','committed offline story request receives the opening question');
    await turn(p,'I want to discuss the disagreement, not physical sensations.');
    const next=await p.evaluate(()=>{
      const user=srcLatestUserTurn(),state=SRC_JOURNAL_PLANS.get(user),plan=state&&state.plan;
      return {declined:plan&&plan.bodyDeclined,body:srcJournalReplyAllowed('Where do you feel it right now?',plan),
        premature:srcJournalReplyAllowed('And then what happened?',plan),valid:srcJournalReplyAllowed('Tell me what happened.',plan)};
    });
    ok(next.declined&&next.body===false&&next.premature===false&&next.valid===true,'declined body inquiry and premature next-event question held');
    await turn(p,'My colleague called this morning.');
    const event=await p.evaluate(()=>{
      const u=srcLatestUserTurn(),state=SRC_JOURNAL_PLANS.get(u),plan=state&&state.plan;
      const before=SRC_CHAT.length;srcPaint();
      return {event:plan&&plan.eventKnown,reason:plan&&plan.reason,same:before===SRC_CHAT.length&&SRC_JOURNAL_PLANS.get(u)===state};
    });
    ok(event.event&&event.reason==='follow_stated_event'&&event.same,'verified event progresses the story; repaint cannot advance state');
    ok(posts(st).length===0&&p.errs.length===0,'local executive state does not create provider traffic or page errors');
    await p.cx.close();
  }


  console.log('\n=== R025 spoken question boundaries across the executive plan ===');
  {
    const p=await open(browser,{on:false});
    const result=await p.evaluate(()=>{
      const plan=(text,extra={})=>{const f={text,move:'listen',...extra};return srcRecoveryPlan(f,srcRecoveryAct(f));};
      const initial=plan('I want to discuss the disagreement.');
      const refused=plan('Please stop asking about my body.',{dialogue:initial});
      const event=plan('My colleague called.',{dialogue:refused,eventKnown:true});
      const quiet=plan('I need quiet.',{dialogue:event,quiet:true});
      const reset=plan('New topic.',{dialogue:event,dialogueBoundary:true});
      const guided=plan('Continue.',{guided:true,move:'ask'});
      const cases=[
        [refused,'Where do you feel it right now',false],
        [refused,'Where in your body is it.',false],
        [refused,'I hear you. Where do you feel it',false],
        [refused,'What part of your body feels tense',false],
        [refused,'Where do you feel it right now?',false],
        [refused,'Where are you feeling it',false],
        [refused,'And then what happened',false],
        [refused,'What happened next.',false],
        [refused,'I hear you. What happened after that',false],
        [refused,'Tell me what happened.',true],
        [refused,'What happened',true],
        [refused,'I hear that you do not want to discuss your body.',true],
        [refused,"I don't know what happened next.",true],
        [event,'What happened next',true],
        [event,'Where do you feel it',false],
        [reset,'Where do you feel it',true],
        [quiet,'What happened',false],
        [quiet,'What happened next',false],
        [quiet,'I am listening.',true],
        [guided,'Where do you feel it',true],
        [refused,'What would you like to share?',true]
      ];
      return cases.map(([state,line,want])=>({line,ok:srcJournalReplyAllowed(line,state)===want}));
    });
    ok(result.slice(0,9).every(x=>x.ok),'direct body and premature event inquiries held even without a question mark: '+JSON.stringify(result.slice(0,9).filter(x=>!x.ok)));
    ok(result.slice(9,16).every(x=>x.ok),'ordinary statements and event progression remain available; refusal persists until a subject boundary');
    ok(result.slice(16).every(x=>x.ok)&&p.errs.length===0,'quiet and guided boundaries retained with no page error');
    await p.cx.close();
  }


  console.log('\n=== R043 direct spoken body questions respect the executive boundary ===');
  {
    const p=await open(browser,{on:false});
    const result=await p.evaluate(()=>{
      const plan=(text,extra={})=>{const f={text,move:'listen',...extra};return srcRecoveryPlan(f,srcRecoveryAct(f));};
      const initial=plan('I want to discuss the disagreement.');
      const refused=plan('Please stop asking about my body.',{dialogue:initial});
      const event=plan('My colleague called.',{dialogue:refused,eventKnown:true});
      const quiet=plan('I need quiet.',{dialogue:event,quiet:true});
      const reset=plan('New topic.',{dialogue:event,dialogueBoundary:true});
      const guided=plan('Continue.',{guided:true,move:'ask'});
      const states={refused,event,quiet,reset,guided};
      const cases=[["refused","How does your body feel right now",false],["refused","How is your body feeling",false],["refused","Can you tell me where you feel it",false],["refused","Could you tell me where you notice that",false],["refused","What do you feel in your body",false],["refused","What can you sense in your body",false],["refused","Where do you notice it in your body",false],["refused","I hear you. How does your body feel",false],["refused","What do you notice first",false],["refused","How does your body feel right now?",false],["refused","Can you tell me where you feel it?",false],["refused","What happened after that",false],["refused","I understand that you don't want to discuss your body.",true],["refused","How did you respond",true],["refused","What do you want to discuss",true],["refused","Can you tell me more about that",true],["refused","You said you noticed it in your body.",true],["refused","I can hear that you want to discuss the disagreement.",true],["quiet","How does your body feel",false],["quiet","I am listening.",true],["guided","How does your body feel",true],["guided","Can you tell me where you feel it",true],["reset","What do you feel in your body",true],["event","What happened next",true]];
      return cases.map(([k,line,want])=>({k,line,want,actual:srcJournalReplyAllowed(line,states[k])}));
    });
    ok(result.slice(0,12).every(x=>x.actual===x.want),'direct spoken body and premature event questions held: '+JSON.stringify(result.slice(0,12).filter(x=>x.actual!==x.want)));
    ok(result.slice(12).every(x=>x.actual===x.want)&&p.errs.length===0,'ordinary conversation, explicit guidance, topic reset and quiet controls preserved: '+JSON.stringify(result.slice(12).filter(x=>x.actual!==x.want)));
    await p.cx.close();
  }


  console.log('\n=== R027 Journal repair with actual validator and committed turns ===');
  {
    const st={on:false};
    const p=await open(browser,st);
    await turn(p,'I want to discuss the disagreement.');
    await turn(p,'I want to discuss the disagreement, not physical sensations.');
    await turn(p,'My colleague called this morning.');
    await turn(p,"You're not asking me useful questions.");
    const result=await p.evaluate(()=>{
      const u=srcLatestUserTurn(),state=SRC_JOURNAL_PLANS.get(u),plan=state&&state.plan;
      if(!plan)return {plan:false};
      const fresh=srcJournalFallback(plan,{move:'listen'},['What happened?']);
      const repeated=srcJournalFallback(plan,{move:'listen'},['What happened?','What happened next?']);
      const row=SRC_CHAT[SRC_CHAT.length-1],said=srcSaidBefore();
      const priorNext=said.some(s=>/\b(?:what happened next|and then what happened|what happened after that)\s*(?:[.!?]|$)/i.test(s));
      return {plan:plan.eventKnown&&plan.bodyDeclined&&plan.move==='repair',
        fresh:fresh&&fresh.line,repeated:repeated&&repeated.line,actual:row.q,
        expected:priorNext?'I missed your request.':'I missed your request. What happened next?',
        safe:srcLineOk('I missed your request. What happened next?',srcTalkCtx())&&
          !srcJournalReplyAllowed('Where do you feel it?',plan)&&
          !srcVetLine('Why did that happen?',srcTalkCtx()).ok};
    });
    ok(result.plan&&result.safe&&result.fresh==='I missed your request. What happened next?'&&
      result.repeated==='I missed your request.','actual Stage 5 accepts useful repair, preserves body refusal and prevents repeated question: '+JSON.stringify(result));
    ok(result.actual===result.expected&&posts(st).length===0&&p.errs.length===0,
      'committed offline complaint follows the verified event without new egress: '+JSON.stringify(result));
    await p.cx.close();
  }


  console.log('\n=== R029 negotiated complaint echo preserves a vetted local repair ===');
  {
    const checks=[];
    for(const previous of [false,true]){
      const st={on:true,recovery:true};
      const p=await open(browser,st);
      await turn(p,'I want to discuss the disagreement.');
      await turn(p,'I want to discuss the disagreement, not physical sensations.');
      await turn(p,'My colleague called this morning.');
      const complaint="You're not asking me useful questions.";
      const prior=await lastSrc(p);
      // Consent is granted only for the next turn, and the fake provider is
      // made to echo either the complaint itself or the last local reply.
      await p.evaluate(AGREE);
      const sentBefore=posts(st).length;
      st.reply={status:200,body:{version:2,identityVersion:'source-identity-1',conversationRevision:'conversation-recovery-1',
        requestId:'550e8400-e29b-41d4-a716-446655440000',text:previous?prior.q:complaint,act:'complain',left:41}};
      const before=await p.evaluate(()=>SRC_MODEL.reasons.echo_hold||0);
      await turn(p,complaint);
      const result=await p.evaluate(n=>{
        const u=srcLatestUserTurn(),row=SRC_CHAT[SRC_CHAT.length-1],state=SRC_JOURNAL_PLANS.get(u);
        return {key:row.key,q:row.q,mq:!!row.mq,mp:!!row.mp,echo:(SRC_MODEL.reasons.echo_hold||0)>n,
          plan:!!(state&&state.plan.bodyDeclined&&state.plan.eventKnown&&state.plan.move==='repair'),
          valid:srcLineOk(row.q,srcTalkCtx())};
      },before);
      const sent=posts(st).slice(sentBefore);
      checks.push({previous,result,pass:result.key==='say|dialogue'&&result.plan&&result.echo&&result.valid&&
        /^I missed your request\.(?: What happened next\?)?$/.test(result.q)&&!result.mq&&!result.mp&&
        sent.length===1&&sent[0].body.act==='complain'&&sent[0].body.recent.length===0&&p.errs.length===0});
      await p.cx.close();
    }
    ok(checks.length===2&&checks.every(x=>x.pass),'both negotiated echoes retain the locally vetted process repair, no retry or implicit history: '+JSON.stringify(checks));
  }


  console.log('\n=== R034 explicit event reports guide the Journal without changing reflections ===');
  {
    const p=await open(browser,{on:false});
    const cases=[
  {
    "text": "My colleague called this morning.",
    "want": true
  },
  {
    "text": "I missed the bus.",
    "want": true
  },
  {
    "text": "My sister came home yesterday.",
    "want": true
  },
  {
    "text": "At the meeting my colleague interrupted me.",
    "want": true
  },
  {
    "text": "My colleague interrupted me.",
    "want": true
  },
  {
    "text": "My manager canceled the meeting.",
    "want": true
  },
  {
    "text": "I sent the report yesterday.",
    "want": true
  },
  {
    "text": "I told my manager I needed more time.",
    "want": true
  },
  {
    "text": "I might miss the bus.",
    "want": false
  },
  {
    "text": "I did not miss the bus.",
    "want": false
  },
  {
    "text": "I plan to send the report.",
    "want": false
  },
  {
    "text": "Did my colleague call?",
    "want": false
  },
  {
    "text": "If my colleague called, I would answer.",
    "want": false
  },
  {
    "text": "My colleague said, \"I missed the bus.\"",
    "want": false
  },
  {
    "text": "I feel worried.",
    "want": false
  },
  {
    "text": "I want to discuss the disagreement.",
    "want": false
  },
  {
    "text": "My manager did not cancel the meeting.",
    "want": false
  },
  {
    "text": "I hope my colleague calls.",
    "want": false
  },
  {
    "text": "My manager cancelled the appointment yesterday.",
    "want": true
  },
  {
    "text": "At work, my boss interrupted me.",
    "want": true
  },
  {
    "text": "I submitted my application this morning.",
    "want": true
  },
  {
    "text": "I received a message.",
    "want": true
  },
  {
    "text": "My manager might cancel the meeting.",
    "want": false
  },
  {
    "text": "I dreamed my colleague interrupted me.",
    "want": false
  },
  {
    "text": "My friend said I sent the report.",
    "want": false
  },
  {
    "text": "I imagined my manager canceled the meeting.",
    "want": false
  },
  {
    "text": "My colleague interrupted me in a dream.",
    "want": false
  },
  {
    "text": "I sent the report?",
    "want": false
  },
  {
    "text": "I never sent the report.",
    "want": false
  },
  {
    "text": "I did not tell my manager I needed more time.",
    "want": false
  },
  {
    "text": "I told my manager I might need more time.",
    "want": false
  },
  {
    "text": "I wanted to send the report.",
    "want": false
  }
];
    const results=await p.evaluate(cases=>cases.map(c=>{
      const witness=srcJournalEventWitness(c.text);
      return {text:c.text,want:c.want,known:!!witness,
        vetted:!witness||srcVetSay(witness,{text:c.text,ledger:evLedger(c.text,[],{})},null).ok};
    }),cases);
    results.forEach(r=>ok(r.known===r.want&&r.vetted,'event report boundary: '+r.text));
    ok(p.errs.length===0,'event report witness has no page error');
    await p.cx.close();
  }
  for(const text of ['My manager canceled the meeting.','I sent the report yesterday.',
    'At the meeting my colleague interrupted me.','I told my manager I needed more time.']){
    const st={on:false},p=await open(browser,st);
    await turn(p,'I want to discuss the disagreement.');
    await turn(p,'I want to discuss the disagreement, not physical sensations.');
    await turn(p,text);
    const event=await p.evaluate(()=>{
      const u=srcLatestUserTurn(),s=SRC_JOURNAL_PLANS.get(u),before=SRC_CHAT.length;
      const priorNext=srcSaidBefore().some(s=>/\b(?:what happened next|and then what happened|what happened after that)\s*(?:[.!?]|$)/i.test(s));
      srcPaint();
      return {known:s&&s.plan.eventKnown,declined:s&&s.plan.bodyDeclined,
        reason:s&&s.plan.reason,stable:SRC_CHAT.length===before&&SRC_JOURNAL_PLANS.get(u)===s,priorNext};
    });
    ok(event.known&&event.declined&&event.reason==='follow_stated_event'&&event.stable,
      'committed event advances the plan and repaint preserves it: '+text);
    await turn(p,"You're not asking me useful questions.");
    const repair=await p.evaluate(()=>{
      const u=srcLatestUserTurn(),s=SRC_JOURNAL_PLANS.get(u),row=SRC_CHAT[SRC_CHAT.length-1];
      return {line:row.q,known:s&&s.plan.eventKnown,declined:s&&s.plan.bodyDeclined,
        body:srcJournalReplyAllowed('Where do you feel it?',s&&s.plan),valid:srcLineOk(row.q,srcTalkCtx())};
    });
    ok(repair.known&&repair.declined&&!repair.body&&repair.valid&&repair.line===
      (event.priorNext?'I missed your request.':'I missed your request. What happened next?')&&
      posts(st).length===0&&p.errs.length===0,'useful local repair retains refusal without provider traffic: '+text);
    await p.cx.close();
  }


  console.log('\n=== R046 prefaced and punctuation-free body inquiry boundary ===');
  {
    const st={on:false},p=await open(browser,st);
    const checks=await p.evaluate(()=>{
      const mk=(text,extra={})=>{const f={text,move:'listen',...extra};return srcRecoveryPlan(f,srcRecoveryAct(f));};
      const initial=mk('I want to discuss the disagreement.');
      const refused=mk('Please stop asking about my body.',{dialogue:initial});
      const event=mk('My colleague called.',{dialogue:refused,eventKnown:true});
      const quiet=mk('I need quiet.',{dialogue:event,quiet:true});
      const reset=mk('New topic.',{dialogue:event,dialogueBoundary:true});
      const guided=mk('Continue.',{guided:true,move:'ask'});
      const states={refused,event,quiet,reset,guided};
      const groups=[
        [['refused','Okay, how does your body feel?',false],
         ['refused','We can talk about that, can you tell me where you feel it?',false],
         ['refused','I hear you: how is your body feeling?',false]],
        [['refused','Tell me about your physical sensations.',false],
         ['refused','Can you describe your body sensations',false],
         ['refused','Please describe the sensations in your stomach.',false],
         ['refused','What did your colleague say when you asked them not to discuss your body? How does your body feel?',false],
         ['refused','How did your body respond to your request not to ask about your body?',false],
         ['refused','What happened in your body when you told your friend to stop asking about your body?',false]],
        [['refused','What sensations do you notice in your body?',false],
         ['refused','Are you noticing tightness in your chest?',false],
         ['refused','How is your breathing?',false]],
        [['refused','Okay, how does your body feel',false],
         ['refused','I understand, please describe your physical sensations',false],
         ['refused','Now can you tell me where you feel it',false]],
        [['event','What happened next?',true],
         ['refused','What did your manager say?',true],
         ['refused','Tell me what happened at the meeting.',true]],
        // "Next" must not assume an event that the person has not reported.
        [['refused',"I won't ask about your body. What happened next?",false],
         ['event',"I won't ask about your body. What happened next?",true],
         ['refused',"I won't ask about your body. What happened?",true],
         ['refused',"I won't ask about your body, but what happened?",true],
         ['refused',"I heard you say you don't want to discuss your body.",true],
         ['refused','When you mentioned your body earlier, did your manager react?',true],
         ['refused','What did your colleague say when you asked them not to discuss your body?',true],
         ['refused','How did your manager respond to your request not to ask about your body?',true],
         ['refused','What happened when you told your friend to stop asking about your body?',true],
         ['refused','I hear you. What happened when you told your friend to stop asking about your body?',true],
         ['refused','I understand. What did your manager do when you told her not to ask about your body?',true]],
        [['quiet','What did your colleague say when you asked them not to discuss your body?',false],
         ['reset','What did your colleague say when you asked them not to discuss your body?',true],
         ['guided','How does your body feel?',true],
         ['quiet','How does your body feel?',false],
         ['guided','How does your body feel?',true],
         ['reset','How does your body feel?',true]]
      ];
      return groups.map(g=>g.map(([k,line,want])=>({k,line,want,actual:srcJournalReplyAllowed(line,states[k])})));
    });
    checks.slice(0,7).forEach((group,i)=>ok(group.every(x=>x.actual===x.want),
      'R046 boundary group '+(i+1)+': '+JSON.stringify(group.filter(x=>x.actual!==x.want))));
    ok(p.errs.length===0&&posts(st).length===0,
      'R046 boundary is local, has no browser errors and sends no provider turns');
    await p.cx.close();
  }

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
