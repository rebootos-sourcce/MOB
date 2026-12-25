#!/usr/bin/env node
/* ============================================================
   CQ KNOWS WHAT IT DID, 24 December (CQ design D4). node tests/hubtalk.js

   The hub answers a request without the model and files no turn, so the model
   was never shown that CQ had just answered or run anything. Real Chromium, a
   stand in model that keeps every request body and says what it is told to.

   ANSWERED     a hub answer is in the next request, as CQ's own turn, after
                the words that asked for it
   A JOB        a finished release is there from its saved receipt, by name
   NOT SAVED    a refused save is there as a refused save, and a written reply
                that says it was done is not shown
   WHOSE        another profile's talk is never sent

   Red first on 72756a5c2: no request carries a hub line, and "Done, I saved
   it." is shown after a refused save.

        NODE_PATH=<playwright> node tests/hubtalk.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const J = JSON.stringify;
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

  g('ANSWERED');
  {
    /* an avatar that is set up, so the ask is a read and not a setup (tests/hubsetup.js) */
    await p.evaluate(() => { CURP.avatar = Object.assign(avatarBlank(), CURP.avatar, { description: 'Someone calm', shedDescription: 'The one who panics' }); });
    const a = await hub('how is my avatar'), r = await turn('what did you just say');
    ok(a.hit && a.line, 'the hub answered: ' + a.line);
    ok(mine(r.body).indexOf(a.line) >= 0, 'the next request carries it as CQ\'s own turn: ' + all(r.body));
    ok(r.body.recent.length && r.body.recent[0].speaker === 'them', 'and the window opens on the person\'s words, never on a reply');
    ok(r.body.recent.every(x => Object.keys(x).sort().join() === 'speaker,text'), 'nothing but speaker and text goes out');
    ok(await p.evaluate(() => SRC_CHAT.filter(x => x.w === 'me').length === 1 && !/avatar/.test(ST_TEXT)), 'the page\'s thread and the entry do not hold the request');
    const w = await turn('it was a long week at work');
    ok(mine(w.body).indexOf(a.line) >= 0 && mine(w.body).indexOf(a.line) < mine(w.body).length - 1, 'a turn later it is still in its place, before the reply that came after it');
  }

  g('A JOB · from its receipt');
  const names = await p.evaluate(() => [1, 2].map(i => BY[i].k.replace(/\s*\([^)]*\)/g, '').toLowerCase()));
  const run = () => p.evaluate(async () => {
    const say = stSrcSpeak; stSrcSpeak = function () { return false; };
    qpgIds = function () { return [1, 2]; }; REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 10);
    const had = new Set(HUB.log || []); const beat = () => new Promise(z => setTimeout(z, 600));
    hubTry('run a quick release'); await beat(); hubTry('20'); await beat(); hubTry('yes'); const id = RUN.id;
    for (let i = 0; i < 400 && !(HUB.log||[]).some(x => x.job !== undefined && !had.has(x)); i++) await new Promise(z => setTimeout(z, 100));
    const j = (HUB.log||[]).filter(x => x.job !== undefined && !had.has(x)).pop() || {};
    const out = { id, rc: rcptOf(CURP.id, false).filter(r => r.id === id).length, line: j.line, job: j.job };
    if (RUN.open) relClose(); HUB.armed = null; stSrcSpeak = say; setTab(TAB.STORY); render(); return out; });
  {
    const r = await run();
    ok(r.rc === 1 && r.job === true && names.every(x => r.line.indexOf(x) >= 0) && /it saved\.$/.test(r.line), 'a finished release is kept from its receipt, by name: ' + JSON.stringify([names, r]));
    reply = 'I ran a quick release of ' + names.join(' and ') + ' with you.';
    const t = await turn('what did you just do');
    ok(mine(t.body).indexOf(r.line) >= 0, 'the model is shown it: ' + JSON.stringify(mine(t.body)));
    ok(t.shown === reply, 'and may say so: ' + t.shown);
  }

  g('NOT SAVED · never done');
  {
    await p.evaluate(() => { window.SAVE = pSave; });
    const a = await hub('make me an affirmation about courage');
    await p.evaluate(() => { pSave = function () { return false; }; });
    const y = await hub('yes');
    await p.evaluate(() => { pSave = window.SAVE; });
    ok(/Keep this\?/.test(a.line) && y.line === 'That didn\'t save. Nothing changed.', 'the save was refused and CQ said so: ' + JSON.stringify([a.line, y.line]));
    reply = 'Done, I saved it to your ritual.';
    const t = await turn('did you do that');
    ok(mine(t.body).indexOf(y.line) >= 0, 'the model is shown the refusal: ' + JSON.stringify(mine(t.body)));
    ok(t.shown && !/\b(done|saved)\b/i.test(t.shown), 'a written reply that says it was done is not shown: ' + t.shown);
    await hub('make me an affirmation about courage'); const k = await hub('yes'), u = await turn('did you do it this time');
    ok(k.line === 'It\'s in your ritual.' && u.shown === reply, 'once the save lands the same reply stands: ' + JSON.stringify([k.line, u.shown]));
  }
  {
    /* the receipt ledger refuses the write: the run is not called done */
    const r = await p.evaluate(() => { const w = rcptWrite; window.RW = w; rcptWrite = function () { return { ok: false, err: 'NotKept' }; }; return 1; }).then(run);
    await p.evaluate(() => { rcptWrite = window.RW; });
    ok(r.rc === 0 && r.job === false && !/it saved/.test(r.line || ''), 'a run with no receipt is not kept as done: ' + JSON.stringify(r));
  }

  g('A RITUAL · done, by saying so');
  {
    const set = n => p.evaluate(n => { const k = PRACTICE.slice(0, 3), t = ritToday0(); CURP.rituals = [];
      ritPlanPut([0, 1].slice(0, n).map(i => ({ id: 'v' + i, steps: [k[i].k], days: 21, from: ritDayIso(t - 3), on: null }))); pSave(); render();
      return { nm: k.map(x => x.nm), n: ritPlans().length }; }, n);
    const day = off => p.evaluate(off => ritEntries(ritToday0() - off).filter(e => ritIsDone(e.x)).map(e => ritName(e.x.steps)), off);
    const none = await set(0), a = await hub('I did my ritual');
    ok(none.n === 0 && a.hit && /no ritual/.test(a.line) && (await day(0)).length === 0, 'with no ritual it says so and marks nothing: ' + a.line);
    const one = await set(1), b = await hub('I did my ritual'), d1 = await day(0);
    ok(one.n === 1 && b.line.indexOf(one.nm[0]) >= 0 && d1.join() === one.nm[0], 'said once, today is marked and named: ' + J([b.line, d1]));
    const c = await hub('mark my ritual done'), d2 = await day(0);
    ok(/already/.test(c.line) && d2.length === 1, 'said twice, it stays marked and is not taken off: ' + J([c.line, d2]));
    const y = await hub('mark my ritual done for yesterday'), dy = await day(1);
    ok(/yesterday/.test(y.line) && dy.length === 1 && (await day(0)).length === 1, 'yesterday is yesterday: ' + J([y.line, dy]));
    const two = await set(2), w = await hub('I did my ritual'), d3 = await day(0);
    ok(two.nm.slice(0, 2).every(x => w.line.indexOf(x) >= 0) && /\?$/.test(w.line) && !d3.length, 'with two on today it asks which, and marks neither: ' + w.line);
    const x = await hub(two.nm[1]), d4 = await day(0);
    ok(x.hit && d4.join() === two.nm[1], 'and the name said is the one marked: ' + J([x.line, d4]));
    await set(2); await hub('I did my ritual'); const q = await hub('my sister called about the house'), d5 = await day(0);
    ok(!q.hit && !d5.length, 'something else said there is a turn of its own');
    await hub('I did my ritual'); await hub('both of them');
    ok((await day(0)).length === 2, 'both is both');
    await set(1); await p.evaluate(() => { pSave = function () { return false; }; }); const f = await hub('I did my ritual');
    await p.evaluate(() => { pSave = window.SAVE; });
    ok(f.line === 'That didn\'t save. Nothing changed.' && (await day(0)).length === 0, 'a refused save is said, and nothing is marked: ' + f.line);
    const e = await p.evaluate(() => { const was = CURP, so = showOnly; showOnly = () => true; const r = hubRitDone(''); showOnly = so; return r; });
    ok(/Switch to yours/.test(e) && (await day(0)).length === 0, 'a worked example is not written to: ' + e);
  }

  g('HIS STORY, BACK · in his words, then quiet');
  {
    const told = 'My boss yelled at me in front of everyone. I went home and I could not eat.';
    await p.evaluate(t => { ST_TEXT = t; render(); }, told);
    const k = sent.length, b = await hub('read my story back to me');
    ok(b.hit && b.line === 'You said, \u201c' + told + '\u201d', 'it is his own words and no others: ' + b.line);
    await p.waitForTimeout(1500);
    ok(!/\?/.test(b.line) && sent.length === k, 'it asks nothing, and nothing is sent to the model after it');
    ok(await p.evaluate(t => ST_TEXT === t, told), 'and the asking is not added to the story');
    await p.evaluate(() => { ST_TEXT = ''; }); const z = await hub('read my story back');
    ok(z.hit && /not told me/.test(z.line), 'with nothing told, it says so: ' + z.line);
  }

  g('WHOSE');
  {
    reply = 'What stands out to you in that?';
    await p.evaluate(() => { OWN('hubtalkb', 'Ben'); });
    await p.waitForTimeout(300);
    const t = await turn('what did you just do');
    ok(!/release|avatar|affirmation|ritual/i.test(all(t.body)), 'the second person\'s request holds nothing CQ did for the first: ' + all(t.body));
  }
  ok(errs.length === 0, 'no page error: ' + JSON.stringify(errs));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
