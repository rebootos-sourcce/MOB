#!/usr/bin/env node
/* ============================================================
   THE LOOP BY TALK, 24 December (CQ design D5, T4 and S1 to S4).
   node tests/hubloop.js

   A talk is kept, a pattern is offered, the release knows its story, the
   thread rests, and a later day asks once. Real Chromium, a stand in model,
   the voice shut.

   KEEP      T4: "I'm done", "save this", "remember that", "keep that" ask
             Keep this?; a yes saves one entry, a no none, twice is still one

   Red first on 5fedbfb7e, the trunk before it.

        NODE_PATH=<playwright> node tests/hubloop.js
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
  const sent = []; let reply = 'What stands out to you in that?';
  await cx.route(/\.workers\.dev\/v[12]\/voice\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (!/reply$/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    const b = JSON.parse(rq.postData()); sent.push(b);
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
      act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: reply, line: reply, claims: [] }) }).catch(() => {}); });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
    window.OWN = (id, name) => { loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = id; o.name = name; o.story = { text: '', entries: [] }; PROFILES.push(o); window.USE(o); return o; };
    window.USE = o => { /* a second person on the same browser */ CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; SRC_CHAT.length = 0; setTab(TAB.STORY); render(); };
    /* the first person is the browser's own profile, the one a release will run on */
    setTab(TAB.STORY); render(); });
  await p.waitForTimeout(400);
  /* one typed turn, answered; {body, shown} */
  const turn = async t => { const k = sent.length;
    await p.evaluate(t => { SRC_CDRAFT = t; srcChatSend(); }, t);
    for (let i = 0; i < 80 && sent.length === k; i++) await p.waitForTimeout(100);
    await p.waitForFunction(() => !SRC_MODEL.pending, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(150);
    return { body: sent.length > k ? sent[sent.length - 1] : { recent: [] }, shown: await p.evaluate(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return r && r.w === 'src' ? r.q : ''; }) }; };
  const hub = async t => p.evaluate(t => { const s = stSrcSpeak, out = []; stSrcSpeak = function (l) { out.push(String(l)); return false; }; const hit = hubTry(t); stSrcSpeak = s; return { hit, line: out.join(' ') }; }, t);
  const mine = b => (b.recent || []).filter(r => r.speaker === 'me').map(r => r.text), all = b => JSON.stringify(b.recent);

  /* every turn below is the person's own record, new and empty */
  const own = id => p.evaluate(id => { if (RUN.open) relClose(); HUB.armed = null; HUB.story = null; HUB.done = null; HUB.log.length = 0; srcFresh(); OWN(id, 'Ann'); }, id);
  const ents = () => p.evaluate(() => CURP.story.entries.length);
  const armed = () => p.evaluate(() => HUB.armed && HUB.armed.kind);

  g('KEEP · the four ways to ask, one entry on a yes');
  let k = 0;
  for (const t of ["I'm done", 'save this', 'remember that', 'keep that']) {
    /* a story of its own each time, so the count on disk is this record's */
    const told = 'My boss shouted at me at ' + ['one', 'two', 'three', 'four'][k] + ' and I was furious.';
    await own('keep' + (k++)); await turn(told);
    const a = await hub(t), n0 = await ents();
    ok(a.hit && /Keep this\?$/.test(a.line) && n0 === 0, '"' + t + '" asks and saves nothing: ' + JSON.stringify(a));
    const y = await hub('yes');
    ok(y.line === 'Saved.' && await ents() === 1, 'a yes saves one: ' + JSON.stringify([y, await ents()]));
    const e = await p.evaluate(told => ({ mem: (CURP.story.entries[0] || {}).text, disk: String(localStorage.getItem('source.profiles')).split(told).length - 1 }), told);
    ok(e.mem === told && e.disk === 1, 'it is what was said, on the record: ' + JSON.stringify(e));
    const b = await hub(t); await hub('yes');
    ok(b.hit && await ents() === 1, 'said twice is still one: ' + JSON.stringify([b, await ents()]));
  }
  {
    await own('keepno'); await turn('My boss shouted at me and I was furious.');
    await hub('save this'); const r = await hub('no');
    ok(r.line === 'Okay. Nothing saved.' && await ents() === 0, 'a no saves none: ' + JSON.stringify(r));
    await hub('yes'); ok(await ents() === 0, 'and a yes after it saves none');
    ok(await p.evaluate(() => /My boss/.test(ST_TEXT)), 'and the talk is still there');
  }

  g('KEEP · a refused save is said, and the next yes writes one');
  {
    await own('keepbad'); await turn('My boss shouted at me and I was furious.');
    await p.evaluate(() => { window.SAVE = pSave; pSave = function () { return false; }; });
    await hub('save this'); const r = await hub('yes');
    ok(/didn't save/.test(r.line), 'CQ does not say Saved: ' + JSON.stringify(r));
    await p.evaluate(() => { pSave = window.SAVE; HUB.done = null; });
    await hub('save this'); const s = await hub('yes');
    ok(s.line === 'Saved.' && await ents() === 1, 'one entry, not two: ' + JSON.stringify([s, await ents()]));
  }

  g('KEEP · never in a release, under the safety line, or out of a story');
  {
    await own('keeprun'); await turn('My boss shouted at me and I was furious.');
    const r = await p.evaluate(() => { qpgRun('I am furious at my boss', null, null, 25); const open = RUN.open, hit = hubTry("I'm done"), kind = HUB.armed && HUB.armed.kind; relClose(); return { open, hit, kind }; });
    ok(r.open && !r.hit && !r.kind, 'with a release open the words are not taken: ' + JSON.stringify(r));
    const q = await p.evaluate(() => { const was = stSafe; stSafe = () => true; const hit = hubTry('save this'), kind = HUB.armed && HUB.armed.kind; stSafe = was; return { hit, kind }; });
    ok(!q.hit && !q.kind, 'nor while the safety line is up: ' + JSON.stringify(q));
    for (const t of ["I'm done with him", 'I said save this for later and she laughed', 'remember that night at the lake', 'I want to keep this', 'I keep that inside and it hurts', 'I told him I am done talking']) {
      const x = await hub(t); ok(!x.hit && !await armed(), 'a story line starts nothing: "' + t + '"'); }
  }

  ok(errs.length === 0, 'no page error: ' + JSON.stringify(errs));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
