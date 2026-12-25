#!/usr/bin/env node
/* ============================================================
   THE PLUCK ON THE PAGE, 24 December. node tests/pluckpage.js

   engine/pluck.js picks and paces, tests/pluck.js holds that. This is the
   page's half, real Chromium with a stand in model that keeps every request.

   ONE VOICE    a phrase the rules are sure of is asked by the device and that
                turn sends nothing; a shrug goes to the model with the phrase
                beside it, and the device says nothing of its own
   THE LINE     printed with the SeaQ mark, through the one line check
   A THREAD     nothing is kept when it is asked or answered; "Keep this?" and
                a yes keep it in their words; a no, no answer, a correction or
                a worked example keeps nothing, and a saved row is not touched
   NEW TALK     clears it
   CATCH        what the model heard opens a thread when its reply asks about
                it, and it is written only on the yes

        NODE_PATH=<playwright> node tests/pluckpage.js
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
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stand-in', brief: true };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const sent = []; let reply = 'Oh, okay.', heard = null;
  await cx.route(/\.workers\.dev\/v[12]\/voice\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (!/reply$/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(Object.assign({ catchRevision: 'talk-catch-1' }, CAPS)) });
    const b = JSON.parse(rq.postData()); sent.push(b);
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
      act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: reply, line: reply, claims: [], catch: b.catchRevision && heard ? heard(b) : undefined }) }).catch(() => {}); });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
    window.TALK = id => { let o = PROFILES.find(x => x.id === id); if (!o) { loadP(2); o = JSON.parse(JSON.stringify(CURP)); o.id = id; o.name = 'Ann'; PROFILES.push(o); }
      o.story = { text: '', entries: [] }; CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; srcFresh(); setTab(TAB.STORY); render(); };
    window.ROWS = () => thrLive(CURP.id, Date.now()).map(r => ({ p: r.p, id: r.id, a: r.a, k: r.k }));
    /* every line handed to the voice, so two answers to one turn would show */
    window.SAID = []; const say = stSrcSpeak; stSrcSpeak = function (l) { SAID.push(String(l == null ? '' : l)); return say.apply(this, arguments); };
    ST_WANT_LISTEN = true; });
  await p.waitForTimeout(300);
  const talk = id => p.evaluate(id => TALK(id), id);
  const turn = async t => { const k = sent.length; await p.evaluate(() => { SAID.length = 0; });
    /* the spoken door, with Talk on, so the line has a voice to reach */
    await p.evaluate(t => { ST_WANT_LISTEN = true; STV.typed = false; srcTurnCommit(t); }, t);
    await p.waitForTimeout(500); await p.waitForFunction(() => !SRC_MODEL.pending, null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(150);
    return Object.assign({ sent: sent.length - k, body: sent.length > k ? sent[sent.length - 1] : null },
      await p.evaluate(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return { q: r && r.w === 'src' ? r.q : '', key: r && r.key || '', said: SAID.slice(), rows: ROWS(), pl: r && r.pluck || '' }; })); };
  /* a goodbye and the answer to it go through the hub's door, as speech does */
  const hub = t => p.evaluate(t => { hubTry(t); return HUB.log.length && HUB.log[HUB.log.length - 1].line; }, t);
  const yes = async () => { const q = await hub('thanks'); await hub('yes'); await p.waitForTimeout(300); return { q: q, rows: await p.evaluate(() => ROWS()) }; };
  const open = async id => { const keep = reply; reply = 'Oh, okay.'; await talk(id); const a = await turn('hey it was a long week at work'), b = await turn('there was a big meeting on tuesday'); reply = keep; return [a, b]; };

  g('ONE VOICE · a phrase the rules are sure of');
  {
    const o = await open('pa');
    ok(o[1].sent === 1 && !o[1].pl, 'the first two turns go to the model as before: ' + JSON.stringify(o.map(x => [x.sent, x.q])));
    const base = o[1].rows.length;
    const r = await turn('my boss did his usual thing in the meeting, whatever, I\'m just tired');
    ok(r.q === 'His usual thing. What is that?' && r.pl === 'his usual thing', 'SeaQ asks in their words: ' + r.q);
    ok(r.sent === 0, 'and that turn sends no request: ' + r.sent);
    ok(r.said.length === 1 && r.said[0] === r.q, 'one line reaches the voice: ' + JSON.stringify(r.said));
    ok(!r.rows.some(x => x.p === 'his usual thing') && r.rows.length === base, 'nothing is kept for having asked');
    const again = await p.evaluate(() => { const k = SRC_CHAT.length, q = SRC_CHAT[k - 1].q; srcPaint(); render(); srcPaint(); const h = srcReplyHtml(SRC_CHAT[SRC_CHAT.length - 1].q, 'talk', SRC_CHAT[SRC_CHAT.length - 1].mCtx); return { same: SRC_CHAT.length === k && SRC_CHAT[k - 1].q === q, mark: /src-mk/.test(h) && /src-ai/.test(h), html: h.length }; });
    ok(again.same, 'a repaint does not ask twice'); ok(again.mark, 'the line prints with the SeaQ mark');
    reply = 'He goes quiet, okay. What did you do then?';
    const a = await turn('he goes quiet and then he takes the credit for it');
    ok(!a.rows.some(x => x.p === 'his usual thing'), 'the answer alone keeps nothing: ' + JSON.stringify(a.rows));
    ok(a.sent === 1 && a.body.hint === 'more about his usual thing' && a.body.pluck === undefined, 'and the model is told to stay on it: ' + (a.body && a.body.hint));
    ok(JSON.stringify(a.body.recent).includes('His usual thing. What is that?'), 'and is shown what was asked');
    ok(a.said.length <= 1, 'still one voice: ' + JSON.stringify(a.said));
    const more = []; for (const t of ['nobody listens to me in there', 'it is what it is', 'I never finish anything']) more.push(await turn(t));
    ok(more.every(x => !x.pl), 'nothing else is plucked while that one is followed');
    const y = await yes();
    ok(/Keep this\?$/.test(y.q), 'at the goodbye CQ asks: ' + y.q);
    ok(y.rows.some(x => x.p === 'his usual thing' && /^pl/.test(x.id)), 'a yes keeps it as a thread, in their words: ' + JSON.stringify(y.rows));
    ok(await p.evaluate(() => { const r = thrLive(CURP.id, Date.now()).find(x => x.p === 'his usual thing'), e = CURP.story.entries[CURP.story.entries.length - 1]; return !!r && !!e && r.s === e.t; }), 'and it names the story it was told in');
    const off = await p.evaluate(() => { SRC_CHAT = []; ST_TEXT = ''; srcFresh(); const t = srcThrOffer(); return t && t.say; });
    ok(off === null || /^Hey\. Last time you said \u201chis usual thing\u201d\. Want to pick that up\?$/.test(off), 'at the next hello it is said as their sentence: ' + off);
  }
  g('ONE VOICE · a shrug goes to the model');
  {
    reply = 'Just tired. Tired how?'; await open('pb');
    const r = await turn('she asked about work and I said good. I\'m just tired.');
    ok(r.sent === 1 && r.body.pluck === 'I\'m just tired' && r.body.hint === 'I\'m just tired', 'the phrase rides beside the turn: ' + JSON.stringify(r.body && [r.body.pluck, r.body.hint]));
    ok(!r.pl && r.said.length === 1 && r.said[0] === reply, 'and the model\'s is the only line said: ' + JSON.stringify(r.said));
    const a = await turn('like I could lie down on the floor');
    ok(!a.rows.some(x => x.p === 'I\'m just tired'), 'it asked about the phrase and they answered, and that keeps nothing: ' + JSON.stringify(a.rows));
    const y = await yes();
    ok(y.rows.some(x => x.p === 'I\'m just tired'), 'the yes keeps it: ' + JSON.stringify(y));
    reply = 'What did she say next?'; await open('pc');
    await turn('she asked about work and I said good. I\'m just tired.');
    const b = await turn('she said she was glad and we ate');
    ok(!b.rows.some(x => x.p === 'I\'m just tired'), 'a reply that asked something else keeps nothing: ' + JSON.stringify(b.rows));
  }
  g('A THREAD THE WORDS FOUND · a no, or no answer, keeps nothing');
  {
    const pick = async id => { await open(id); reply = 'Oh, okay.'; await turn('my dad did his usual thing'); await turn('he goes quiet and leaves the room'); };
    await pick('pm'); await hub('thanks'); await hub('no'); await p.waitForTimeout(300);
    let y = await yes();
    ok(!y.rows.some(x => x.p === 'his usual thing'), 'a no keeps nothing, then or later: ' + JSON.stringify(y));
    await pick('pn'); await hub('thanks'); await turn('and then we had lunch outside');
    ok(!(await p.evaluate(() => ROWS().some(x => x.p === 'his usual thing'))), 'asked and not answered keeps nothing');
    await pick('po'); await p.evaluate(() => { SRC_CHAT = []; ST_TEXT = ''; srcFresh(); });
    ok(!(await p.evaluate(() => ROWS().some(x => x.p === 'his usual thing'))), 'a talk left without the ask keeps nothing');
    /* a row already on the record is not moved by a talk that is not kept */
    await talk('pq'); const was = await p.evaluate(() => { thrRecord(CURP.id, [{ id: 'old2', p: 'the boss thing' }], { now: Date.now() - 864e5, own: true }); SRC_THR.pin = { id: 'old2', p: 'the boss thing', t: Date.now() }; return JSON.stringify(thrLive(CURP.id, Date.now())); });
    reply = 'What did he say?'; await turn('my boss was in the room for all of it'); await turn('my boss sat at the end of the table'); await turn('my boss left before it was over');
    await hub('thanks'); await hub('no'); await p.waitForTimeout(300);
    ok(was === await p.evaluate(() => JSON.stringify(thrLive(CURP.id, Date.now()))), 'a saved thread stays as it was');
  }
  g('A THREAD · only on an answer');
  reply = 'Okay.';
  for (const [id, t] of [['pd', 'not now'], ['pe', 'I didn\'t say that'], ['pf', 'are you listening']]) {
    await open(id); const r = await turn('my dad did his usual thing'), a = await turn(t);
    ok(r.pl === 'his usual thing' && !a.rows.some(x => x.p === 'his usual thing'), '"' + t + '" keeps nothing'); }
  {
    await open('pg'); await turn('my dad did his usual thing');
    await p.evaluate(() => { window.OWNED = avOwn; avOwn = () => false; }); const a = await turn('he goes quiet');
    ok(await p.evaluate(() => { avOwn = OWNED; return !ROWS().some(x => x.p === 'his usual thing'); }) && a, 'a worked example keeps nothing');
    /* a drop it to the pluck is about the pluck, and the thread they were on stays (24 December) */
    await open('pi'); await p.evaluate(() => { thrRecord(CURP.id, [{ id: 'old1', p: 'the boss thing' }], { now: Date.now(), own: true }); SRC_THR.pin = { id: 'old1', p: 'the boss thing', t: Date.now() }; });
    const w = await turn('my dad did his usual thing'), d = await turn('drop it');
    ok(w.pl === 'his usual thing' && d.rows.some(x => x.id === 'old1') && !d.rows.some(x => x.p === 'his usual thing'), '"drop it" said to a pluck leaves the older thread alone: ' + JSON.stringify([w.pl, d.rows]));
    /* one question, one row: a phrase held from an earlier turn is not kept by the answer to a pluck */
    await talk('pj'); reply = 'Oh, okay.'; await turn('my boss was in the room for all of it'); await turn('my boss sat at the end of the table');
    const h0 = await p.evaluate(() => SRC_THR.held && SRC_THR.held.item.p), hp = await turn('my dad did his usual thing'), h1 = await turn('he goes quiet and leaves the room');
    ok(!!h0 && hp.pl === 'his usual thing' && h1.rows.filter(x => x.p === h0).length === 0, 'a phrase held from before (' + h0 + ') is not saved by the answer to a pluck: ' + JSON.stringify(h1.rows));
    const hy = await yes();
    ok(hy.rows.some(x => x.p === 'his usual thing' && x.k === 'past'), 'and on the yes the row says how it was said: ' + JSON.stringify(hy.rows));
    await open('ph'); await turn('my dad did his usual thing');
    await p.evaluate(() => { SRC_CHAT = []; ST_TEXT = ''; srcFresh(); });
    ok(await p.evaluate(() => SRC_PLUCK.row === null && !SRC_PLUCK.st), 'a new talk starts with nothing plucked');
  }
  g('A THREAD THE MODEL HEARD · kept only on a yes');
  {
    heard = b => /nod/.test(b.text) ? { quote: 'I nodded along', feeling: 'none', kind: 'happened' } : null;
    const talkTo = async id => { await open(id); reply = 'You nodded along. What did you want to say?'; await turn('I nodded along even though I disagreed'); reply = 'Okay.';
      return turn('that the plan was never going to work'); };
    let a = await talkTo('pk');
    ok(a.body && !a.rows.some(x => x.p === 'I nodded along'), 'the answer alone keeps nothing: ' + JSON.stringify(a.rows));
    await hub('thanks');
    ok(!(await p.evaluate(() => ROWS().some(x => x.p === 'I nodded along'))), 'nor does being asked');
    await hub('yes'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => ROWS().some(x => x.p === 'I nodded along')), 'a yes keeps the thread: ' + JSON.stringify(await p.evaluate(() => [ROWS(), SRC_CHAT.slice(-4).map(r => r.t || r.q), HUB.log && HUB.log.slice(-2).map(x => x.line)])));
    await talkTo('pl'); await hub('thanks'); await hub('no'); await p.waitForTimeout(300);
    ok(!(await p.evaluate(() => ROWS().some(x => x.p === 'I nodded along'))), 'and a no keeps nothing');
    heard = null;
  }
  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  - ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
