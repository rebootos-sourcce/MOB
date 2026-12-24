#!/usr/bin/env node
/* ============================================================
   THE LOOP BY TALK, 24 December (CQ design D5, T4 and S1 to S4).
   node tests/hubloop.js

   A talk is kept, a pattern is offered, the release knows its story, the
   thread rests, and a later day asks once. Real Chromium, a stand in model,
   the voice shut.

   KEEP      T4: "I'm done", "save this", "remember that", "keep that" ask
             Keep this?; a yes saves one entry, a no none, twice is still one
   OFFER     S1: after the yes to "Does that fit?" CQ asks Release it? once; a
             yes, a size and a yes start the release of that pattern, any no
             starts nothing and it is not asked again in that talk
   RECEIPT   S2: the talk is kept first and the receipt holds that story's time;
             a run settled twice writes one, a refused save starts nothing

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
  const own = id => p.evaluate(id => { if (RUN.open) relClose(); HUB.armed = null; HUB.run = null; HUB.story = null; HUB.done = null; HUB.log.length = 0; srcFresh(); if (id !== 'mine') return OWN(id, 'Ann') && 1;
    /* a release runs only on the browser's own profile, so those are its own again, emptied */
    MINE.story = { text: '', entries: [] }; rcptForget(MINE.id); thrForget(MINE.id); USE(MINE); return 1; }, id);
  await p.evaluate(() => { window.MINE = CURP; });
  const ents = () => p.evaluate(() => CURP.story.entries.length);
  const armed = () => p.evaluate(() => HUB.armed && HUB.armed.kind);

  /* a talk CQ has asked two questions in, as far as "Does that fit?" */
  const rowNow = () => p.evaluate(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return r && r.w === 'src' ? { key: r.key, q: r.q, ids: r.ids } : null; });
  const line = async t => { await p.evaluate(t => { SRC_CDRAFT = t; srcChatSend(); }, t); await p.waitForTimeout(700); return rowNow(); };
  const TALK = ['My boss shouted at me today.', 'I was furious with him.', 'I am still angry and I keep replaying it.', 'I am angry every time he walks past.', 'I stay angry all night.'];
  /* CQ names a place only after two answered questions and a line that was not one */
  const fit = async id => { await own(id); let r = null; for (let i = 0; i < TALK.length; i++) { reply = i < 2 ? 'What stands out to you in that?' : 'That took a lot out of you.'; await turn(TALK[i]); r = await rowNow(); if (r && /^place\|/.test(r.key)) break; } return r; };
  const clip = () => p.evaluate(() => { stSrcSpeak = function () { return false; }; REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 10); });
  await clip();

  g('OFFER · Release it?, once, for the pattern CQ named');
  {
    const f = await fit('mine'); ok(f && /Does that fit\?$/.test(f.q) && f.ids.length > 0, 'CQ names the pattern and asks: ' + JSON.stringify(f));
    const k = sent.length, o = await line('yes');
    ok(o && o.q === 'Release it?' && await armed() === 'offer' && sent.length === k, 'the yes is answered with Release it? and no model: ' + JSON.stringify([o, await armed()]));
    ok(await p.evaluate(() => /yes$/.test(ST_TEXT) && stPlacedNow().length > 0), 'and the place he agreed to is still kept');
    await p.evaluate(() => { stRender(); render(); }); ok((await rowNow()).q === 'Release it?' && await p.evaluate(() => SRC_CHAT.filter(r => r.q === 'Release it?').length) === 1, 'a repaint does not ask it again');
    const a = await hub('yes'), names = await p.evaluate(ids => hubNames(ids), f.ids);
    ok(a.line === 'That\'s ' + names + '. How many lines: 25, 50 or 100?', 'the yes asks how many, of that pattern: ' + a.line);
    const b = await hub('25'), st = await p.evaluate(() => ({ ids: RUN.qrReady && RUN.qrReady.ids, going: !!(RUN.qrReady && RUN.qrReady.going), n: CURP.story.entries.length }));
    ok(/up to 25 lines\. I'll keep your story first\. Start\?$/.test(b.line) && JSON.stringify(st.ids) === JSON.stringify(f.ids) && !st.going && st.n === 0, 'the size stages exactly it, and says the story is kept first: ' + JSON.stringify([b.line, st]));

    g('RECEIPT · it holds the story it came from');
    const c = await hub('yes');
    const run = await p.evaluate(async () => { const id = RUN.id, t = (CURP.story.entries[0] || {}).t; for (let i = 0; i < 400 && !rcptOf(CURP.id, false).length; i++) await new Promise(z => setTimeout(z, 100));
      const L = rcptOf(CURP.id, false); return { id, t, n: CURP.story.entries.length, text: (CURP.story.entries[0] || {}).text, rc: L }; });
    ok(c.line === 'Your story is saved. Starting.' && run.n === 1 && /My boss shouted/.test(run.text), 'the talk is kept, once, then it starts: ' + JSON.stringify([c.line, run.n]));
    ok(run.rc.length === 1 && run.rc[0].id === run.id && run.t && run.rc[0].entry === run.t, 'and the receipt names that story: ' + JSON.stringify([run.t, run.rc]));
    const again = await p.evaluate(() => { const r = rcptOf(CURP.id, false)[0]; const w = rcptWrite(CURP, Object.assign({}, r)); return { dup: w.dup, n: rcptOf(CURP.id, false).length, runs: CURP.meter.qr.runs.length }; });
    ok(again.dup === true && again.n === 1 && again.runs === 1, 'a retry writes one receipt: ' + JSON.stringify(again));
  }
  {
    await own('mine'); await p.evaluate(() => { CURP.story.entries.push({ t: '2026-12-20T09:00:00.000Z', text: 'My boss humiliated me and I was furious and ashamed.', imprints: 2, bands: {} }); });
    const l1 = await hub('quick release on the boss thing, 25 lines'), l2 = await hub('yes'); for (let q=0;q<5;q++){ await p.waitForTimeout(1500); console.log(await p.evaluate(()=>JSON.stringify({o:RUN.open,going:RUN.qrReady&&RUN.qrReady.going,ph:RUN.phase,seg:RUN.seg,i:RUN.i,st:document.getElementById('status').textContent,txt:(document.getElementById('relbox')||{}).innerText,rc:rcptOf(CURP.id).length,runs:CURP.meter.qr.runs.length})));}
    const r = await p.evaluate(async () => { for (let i = 0; i < 400 && !rcptOf(CURP.id, false).length; i++) await new Promise(z => setTimeout(z, 100)); return { e: (rcptOf(CURP.id, false)[0] || {}).entry, n: CURP.story.entries.length }; });
    ok(r.e === '2026-12-20T09:00:00.000Z' && r.n === 1, 'a release of a saved story names that one and writes no other: ' + JSON.stringify([r, l1.line, l2.line]));
    await own('offer8'); await turn('My boss shouted at me.'); await turn('I was furious.');
    const q = await p.evaluate(() => { hubTry('quick release on the boss thing'); return { ids: HUB.armed && HUB.armed.ids, want: parseStory(ST_TEXT).imprints.map(i => i.node).filter(i => BY[i].cf) }; });
    ok(q.ids && q.ids.every(i => q.want.indexOf(i) >= 0), 'a talk of two turns is read whole, and not taken as naming nothing: ' + JSON.stringify(q));
  }

  ok(errs.length === 0, 'no page error: ' + JSON.stringify(errs));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
