#!/usr/bin/env node
/* ============================================================
   THE LOOP BY TALK, 24 December (CQ design D5, T4 and S1 to S4).
   node tests/hubloop.js

   A talk is kept, a pattern is offered, the release knows its story, the
   thread rests, and a later day asks once. Real Chromium, a stand in model,
   the voice shut.

   KEEP      T4: "I'm done", "save this", "remember that", "keep that" ask
             Keep this?; a yes saves one entry, a no none, twice is still one
   OFFER     S1: once he has named a feeling himself CQ asks Release it? once; a
             yes, a size and a yes start the release of that pattern, any no
             starts nothing and it is not asked again in that talk
   RECEIPT   S2: the talk is kept first and the receipt holds that story's time;
             a run settled twice writes one, a refused save starts nothing
   RESTS     S3: a release that ends closes the thread it was on, one stopped
             early leaves it open, and "What were we on?" is right in both
   LATER     S4: on a later day CQ asks once how the released thing is now;
             never the same day, after a no, for another record's receipt, or
             under the safety line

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
  const own = id => p.evaluate(id => { if (RUN.open) relClose(); HUB.armed = null; HUB.set = null; HUB.run = null; HUB.story = null; HUB.done = null; HUB.log.length = 0; srcFresh(); if (id !== 'mine') OWN(id, 'Ann');
    /* the runs that finish are on the browser's own record, emptied */
    else { MINE.story = { text: '', entries: [] }; rcptForget(MINE.id); thrForget(MINE.id); USE(MINE); }
    /* the voice closes a run when it first sees a new record, so it sees it before one opens */
    studioScopeSync(); }, id);
  await p.evaluate(() => { window.MINE = CURP; });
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
    const r = await p.evaluate(() => { qpgRun('I am furious at my boss', null, null, 20); const open = RUN.open, hit = hubTry("I'm done"), kind = HUB.armed && HUB.armed.kind; relClose(); return { open, hit, kind }; });
    ok(r.open && !r.hit && !r.kind, 'with a release open the words are not taken: ' + JSON.stringify(r));
    const q = await p.evaluate(() => { const was = stSafe; stSafe = () => true; const hit = hubTry('save this'), kind = HUB.armed && HUB.armed.kind; stSafe = was; return { hit, kind }; });
    ok(!q.hit && !q.kind, 'nor while the safety line is up: ' + JSON.stringify(q));
    for (const t of ["I'm done with him", 'I said save this for later and she laughed', 'remember that night at the lake', 'I want to keep this', 'I keep that inside and it hurts', 'I told him I am done talking']) {
      const x = await hub(t); ok(!x.hit && !await armed(), 'a story line starts nothing: "' + t + '"'); }
  }

  /* a talk CQ has asked two questions in, as far as Release it?. REPLACED 24 December, owner: "did you just judge
     me?" It came after a yes to a place CQ named for him; it comes now after a feeling he named himself. */
  const rowNow = () => p.evaluate(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return r && r.w === 'src' ? { key: r.key, q: r.q, ids: r.ids } : null; });
  const line = async t => { await p.evaluate(t => { SRC_CDRAFT = t; srcChatSend(); }, t); await p.waitForTimeout(700); return rowNow(); };
  const TALK = ['My boss shouted at me today.', 'I was furious with him.', 'Yes. I am still angry and I keep replaying it.', 'He walks past my desk every day.', 'He did it again on Friday.'];
  /* offered only after two answered questions, on a line that names no new feeling */
  const fit = async id => { await own(id); let r = null; for (let i = 0; i < TALK.length; i++) { reply = i === 1 ? 'Is that it, or is a thread missing?' : i < 2 ? 'What stands out to you in that?' : 'That took a lot out of you.'; await turn(TALK[i]); r = await rowNow(); if (r && /^offer\|/.test(r.key)) break; } return r; };
  const clip = () => p.evaluate(() => { stSrcSpeak = function () { return false; }; REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 10); });
  await clip();

  g('NEVER THE SAME LINE TWICE, and words aimed at her reach the model, 27 December');
  {
    await own('mine'); reply = 'Your story, then. What happened?'; const rows = [], was = sent.length;
    await turn('Why are we talking about this? We should be talking about my story.'); rows.push(((await rowNow()) || {}).q);
    /* she answers this one herself, from what they have told (hubAskThread) */
    const th = await hub('Ask me a thread.');
    ok(th.hit && th.line && th.line !== rows[0], 'asked for a thread, she says something of her own: ' + JSON.stringify(th));
    await turn('Beers?'); rows.push(((await rowNow()) || {}).q);
    ok(sent.length >= was + 2, 'the other two reach the model: ' + (sent.length - was));
    ok(rows.every((q, i) => q && (!i || q !== rows[i - 1])), 'and no line is said twice running: ' + JSON.stringify(rows));
  }

  g('OFFER · held while SeaQ is still pulling threads, 27 December');
  {
    await own('mine'); const seen = [], was = sent.length;
    const LINES = ['What is down there for you?', 'What would the water do?', 'And under that pull?'];
    const talk = ['Let us talk about deep water.', 'I am scared of it.', 'Being pulled under.'];
    for (let i = 0; i < talk.length; i++) { reply = LINES[i]; await turn(talk[i]); seen.push(((await rowNow()) || {}).q); }
    ok(!seen.some(q => /Release it\?$/.test(q || '')) && sent.length >= was + 3, 'the charged word reaches the model, with no offer: ' + JSON.stringify([seen, sent.length - was]));
    const asked = await hub('release it');
    ok(asked && /\S/.test(asked.line) && LINES.indexOf(asked.line) < 0, 'and asking for a release is still honored: ' + JSON.stringify(asked && asked.line));
    await hub('no');
  }

  g('OFFER · Release it?, once, for the pattern CQ named');
  {
    const f = await fit('mine'); ok(f && f.q === 'You said \u201cangry.\u201d Release it?' && f.ids.length > 0, 'CQ says his own word back and asks: ' + JSON.stringify(f));
    const k = sent.length, o = await rowNow();
    ok(o && /Release it\?$/.test(o.q) && await armed() === 'offer' && !/walks past/.test(sent[k - 1].text), 'and it is the answer to that turn, with no model: ' + JSON.stringify([o, await armed()]));
    ok(await p.evaluate(() => /every day\.$/.test(ST_TEXT) && stPlacedNow().length === 0), 'and no place is kept, because he named none');
    await p.evaluate(() => { stRender(); render(); }); ok(/Release it\?$/.test((await rowNow()).q) && await p.evaluate(() => SRC_CHAT.filter(r => /Release it\?$/.test(r.q)).length) === 1, 'a repaint does not ask it again');
    const a = await hub('yes'), names = await p.evaluate(ids => ids.map(i => BY[i].k.toLowerCase().replace(/\s*\([^)]*\)/g, '')).filter(k => k !== BY[ids[0]].cf.toLowerCase()), f.ids);
    /* REPLACED 24 December, owner: "without judgment". This held the line to the names of the patterns ("pride,
       arrogance and competition"). It is held to the person's own phrase, and to none of those names. The ids are
       still held to the ones CQ found, three checks down. */
    ok(/^That's \u201cMy boss shouted at me today\u201d(?:, and you said \u201c[^\u201d]+\u201d)?\. (?:Shall we take [\d.]+ minutes?|Same [\d.]+ minutes? as last time), or longer, or shorter\?$/.test(a.line) && names.length > 0 && names.every(k => a.line.toLowerCase().indexOf(k) < 0), 'the yes asks how many, by his own phrase and by no pattern: ' + JSON.stringify([a.line, names]));
    const b = await hub('20'), st = await p.evaluate(() => ({ ids: RUN.qrReady && RUN.qrReady.ids, going: !!(RUN.qrReady && RUN.qrReady.going), n: CURP.story.entries.length }));
    ok(/up to 20 lines\. I'll keep your story first\. This is a release\. .*Start\?$/.test(b.line) && JSON.stringify(st.ids) === JSON.stringify(f.ids) && !st.going && st.n === 0, 'the size stages exactly it, and says the story is kept first: ' + JSON.stringify([b.line, st]));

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
    const l1 = await hub('quick release on the boss thing, 20 lines'), l2 = await hub('yes');
    const r = await p.evaluate(async () => { for (let i = 0; i < 400 && !rcptOf(CURP.id, false).length; i++) await new Promise(z => setTimeout(z, 100)); return { e: (rcptOf(CURP.id, false)[0] || {}).entry, n: CURP.story.entries.length }; });
    ok(r.e === '2026-12-20T09:00:00.000Z' && r.n === 1, 'a release of a saved story names that one and writes no other: ' + JSON.stringify([r, l1.line, l2.line]));
  }
  for (const [no, id] of [['no', 'offer2'], ['not now', 'offer3']]) {
    await fit(id); const r = await hub(no);
    ok(r.line === 'Okay. Nothing has started.' && await p.evaluate(() => !RUN.open && !CURP.story.entries.length), '"' + no + '" starts nothing and saves nothing: ' + JSON.stringify(r));
    await hub('yes'); await line('He walked past me again today and I was angry.'); await line('I am angry at him.');
    ok(await p.evaluate(() => !RUN.open && SRC_CHAT.filter(x => /Release it\?$/.test(x.q)).length === 1) && await armed() === null, 'and it is not asked again in that talk');
  }
  {
    await own('offer4'); reply = 'What stands out to you in that?'; let r = null; for (const t of ['My boss shouted at me today.', 'He said I was too slow.', 'I went back to my desk.', 'He walks past my desk every day.']) { await turn(t); r = await rowNow(); } ok(r && !/Release it\?$/.test(r.q) && await armed() === null, 'a talk where he named no feeling is offered nothing: ' + JSON.stringify(r));
    await fit('offer5'); await hub('yes'); await hub('20'); const n = await hub('no');
    ok(n.line === 'Okay. Nothing has started.' && await p.evaluate(() => !(RUN.qrReady && RUN.qrReady.going) && !CURP.story.entries.length), 'a no at Start starts nothing and keeps nothing: ' + JSON.stringify(n));
    await fit('offer6'); await hub('release it'); await hub('20'); await p.evaluate(() => { window.SAVE = pSave; pSave = function () { return false; }; });
    const x = await hub('yes'); const s = await p.evaluate(() => { pSave = window.SAVE; return { going: !!(RUN.qrReady && RUN.qrReady.going), said: /My boss/.test(ST_TEXT) }; });
    ok(/didn't save/.test(x.line) && !s.going && s.said, 'a story the browser would not keep starts no run and keeps his words: ' + JSON.stringify([x.line, s]));
  }
  {
    await own('offer8'); await turn('My boss shouted at me.'); await turn('I was furious.');
    const q = await p.evaluate(() => { hubTry('quick release on the boss thing'); return { ids: HUB.armed && HUB.armed.ids, want: parseStory(ST_TEXT).imprints.map(i => i.node).filter(i => BY[i].cf) }; });
    ok(q.ids && q.ids.every(i => q.want.indexOf(i) >= 0), 'a talk of two turns is read whole, and not taken as naming nothing: ' + JSON.stringify(q));
  }

  g('RESTS · the thread it was on, only when it ends');
  for (const early of [false, true]) {
    await own('mine'); await p.evaluate(slow => { REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, slow ? 400 : 10);
      thrRecord(CURP.id, [{ id: 'tdad', p: 'the dad thing' }], { now: Date.now() - 864e5, own: true }); }, early);
    /* CHANGED 24 December: a thread is written when the person answers CQ, so CQ asks and he does (srcThrSettle).
       The page notes the phrase as it asks the model, and a busy machine can lose that ask, so when it was lost
       the page's own function notes it here, and CQ's question is put on the talk */
    reply = 'What did he say to you?'; await turn('My boss shouted at me and I was furious.');
    await p.evaluate(() => { if (!SRC_THR.pin) srcThrRecord(ST_TEXT, ST_TEXT, 'person', { names: [], emails: [], ids: [] });
      const l = SRC_CHAT[SRC_CHAT.length - 1]; if (!/\?/.test(l.q || '')) SRC_CHAT.push({ w: 'src', q: 'What did he say to you?', key: '' }); });
    const heard = await p.evaluate(() => thrLive(CURP.id, Date.now()).map(x => x.p)), w00 = await hub('What were we on?');
    ok(heard.join() === 'the dad thing' && /the boss thing/.test(w00.line), 'one turn writes no thread, and what we are on is still the talk in hand: ' + JSON.stringify([heard, w00.line]));
    await turn('He said I was too slow and I was furious.');
    /* 25 December: nothing is kept without a yes, so this is the yes */
    await p.evaluate(() => srcThrKeep(SRC_THR.wait)); const w0 = await hub('What were we on?');
    await hub('quick release on the boss thing, 20 lines'); const y = await hub('yes');
    const r = await p.evaluate(async early => { const id = CURP.id;
      if (early) { /* the cross, with a few lines heard */ await new Promise(z => setTimeout(z, 6000)); const x = document.getElementById('relx'); if (x) x.click(); }
      for (let i = 0; i < 300 && !rcptOf(id, false).length; i++) await new Promise(z => setTimeout(z, 100));
      const rc = rcptOf(id, false)[0]; if (RUN.open) relClose(); HUB.armed = null; return { halted: rc && rc.halted, reach: rc && rc.lines, say: HUB.log.slice(-3).map(x => x.line) }; }, early);
    const w1 = await hub('What were we on?');
    ok(/the boss thing|too slow and I was furious/.test(w0.line) && /Starting\.$/.test(y.line) && r.halted === early, (early ? 'stopped early: ' : 'finished: ') + JSON.stringify([w0.line, y.line, r]));
    ok(early ? /the boss thing|too slow and I was furious/.test(w1.line) : /the dad thing/.test(w1.line), (early ? 'it is still open: ' : 'it rests, and the next open one is the answer: ') + w1.line);
  }
  await clip();

  g('LATER · asked once, on a later day');
  {
    /* one receipt, three days old; the welcome is what the first press of Talk says */
    const R = (id, o) => p.evaluate(([id, o]) => { const d = new Date(); d.setDate(d.getDate() - (o.days === undefined ? 3 : o.days));
      const a = Object.keys(BY).map(Number).find(i => /^resentment/i.test(BY[i].k)); if (o.entry) CURP.story.entries.push({ t: d.toISOString(), text: o.entry, bands: {}, imprints: 1 });
      return rcptWrite({ id: o.pid || CURP.id }, { id: 'release_' + crypto.randomUUID(), pid: o.pid || CURP.id, t: d.toISOString(), origin: 'quick', addr: o.addr || [a], lines: 12, said: 12, put: 0, fresh: 1, halted: !!o.halted, cq0: null, cq1: null, dq0: null, dq1: null, entry: o.entry ? d.toISOString() : null }); }, [id, o || {}]);
    const hello = () => p.evaluate(() => { SRC_OPENED = false; SRC_THR.pending = null; SRC_THR.awaiting = null; return srcSayNow(); });
    const heard = () => p.evaluate(() => { const o = SRC_THR.pending; if (o) thrBacked(o.pid, o.back, Date.now(), true); });
    /* by the feeling, 24 December: an address can be a flaw, so no address is said */
    const back = /^Hey\. Last time you released anger\. How is it now\?$/;
    await own('back1'); const w = await R('r1'); const a = await hello();
    ok(w.ok && back.test(a), 'three days later CQ asks: ' + JSON.stringify([w, a]));
    ok(await hello() === a, 'drawing it does not spend it'); await heard();
    ok(!/Last time you released/.test(await hello()), 'heard once, it is not asked again: ' + await hello());
    await p.evaluate(() => { const n = Date.now; window.NOW = n; Date.now = () => n() + 2 * 864e5; });
    ok(!/Last time you released/.test(await hello()), 'nor two days on');
    await p.evaluate(() => { Date.now = window.NOW; });
    await own('back2'); await R('r2', { days: 0 }); ok(!/released/.test(await hello()), 'never on the same day: ' + await hello());
    await own('back3'); await R('r3'); await p.evaluate(() => thrBacked(CURP.id, 'release_older', Date.now() - 2 * 864e5, true, 0, true)); ok(!/released/.test(await hello()), 'silent after a no');
    await own('back4'); await R('r4', { pid: 'somebody' }); ok(!/released/.test(await hello()), "never another record's receipt");
    await own('back5'); await R('r5', { halted: true }); ok(!/released/.test(await hello()), 'nor one stopped early');
    await own('back6'); await R('r6', { days: 40 }); ok(!/released/.test(await hello()), 'nor one past thirty days');
    await own('back7'); await R('r7', { entry: 'My mum died last year and I was full of resentment.' }); ok(!/released/.test(await hello()), 'nor one that came out of a loss');
    await own('back8'); await R('r8'); const s = await p.evaluate(() => { const was = stSafe; stSafe = () => true; SRC_OPENED = false; SRC_THR.pending = null; const o = srcThrOffer(); stSafe = was; return o; }); ok(s === null, 'nor under the safety line');
    await own('back9'); await R('r9', { addr: [1, 2, 6, 36] }); const m = await hello(), nm = await p.evaluate(() => hubFeels([1]));
    ok(m === 'Hey. Last time you released ' + nm + '. How is it now?', 'a release of many asks about one: ' + m);
    const b = await p.evaluate(() => { const d = new Date(); d.setDate(d.getDate() - 1); CURP.story.entries.push({ t: d.toISOString(), text: 'My boss shouted at me and I was furious.', bands: {}, imprints: 1 }); const x = traceReturnCheck(CURP, rcptOf(CURP.id, false), new Date().toISOString()).filter(r => r.state === 'came_back').map(r => r.addr); return { x, nm: hubFeels(x.length > 3 ? x.slice(0, 1) : x) }; });
    ok(b.x.length > 0 && b.nm !== nm && await hello() === 'Hey. Last time you released ' + b.nm + '. How is it now?', 'and about the one his words went back to: ' + JSON.stringify([b, await hello()]));
    /* the answer, through the turn a person sends */
    await own('back10'); await R('r10'); await hello(); await heard(); await p.evaluate(() => { SRC_OPENED = true; SRC_THR.awaiting = SRC_THR.pending; });
    await turn('no'); const no = await p.evaluate(() => ({ aw: SRC_THR.awaiting, no: JSON.parse(STORE.get(THR_KEY)).by[CURP.id].backNo }));
    /* read on the turn itself, and gone with the next one (srcThrTurn) */
    ok((!no.aw || no.aw.read) && no.no > 0, 'a no is taken as a no: ' + JSON.stringify(no));
  }

  ok(errs.length === 0, 'no page error: ' + JSON.stringify(errs));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
