#!/usr/bin/env node
/* ============================================================
   THE LONGER MEMORY ON THE PAGE, 26 December. node tests/memorypage.js

   engine/memory.js picks and words, tests/memory.js holds that. This is the
   page's half, real Chromium with a stand in model that keeps every request
   and, as the server does, takes a brief of 1200 characters and no more.

   OPENING    what was remembered is in no first line. The older follow-up after a
              release is its own feature and is not held here
   SENT       what was released goes only when today's words name it, and not
              with Use my past entries off
   OUT LOUD   "forget" asks first and then it is gone from what is sent
   SETTINGS   every row is listed where the memory already was, with a Remove;
              Remove takes a released feeling out and leaves the receipt
   DELETED    a deleted profile leaves nothing to remember

        NODE_PATH=<playwright> node tests/memorypage.js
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
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stand-in', brief: true, briefMax: 1200 };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const sent = []; let tooBig = 0;
  await cx.route(/\.workers\.dev\/v[12]\/voice\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (!/reply$/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
    const b = JSON.parse(rq.postData()); sent.push(b);
    if (b.brief && String(b.brief).length > 1200) { tooBig++; return r.fulfill({ status: 400, headers: JSONH, body: '{"error":"brief"}' }); }
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
      act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: 'Oh, okay.', line: 'Oh, okay.', claims: [] }) }).catch(() => {}); });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });

  /* Ann: two releases that reached one feeling and one that reached another, a kept thread from yesterday */
  const set = await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
    loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'pmem'; o.name = 'Ann'; o.story = { text: '', entries: [] }; delete o.memory; o.memory = memBlank();
    PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0;
    const at = {}; for (let i = 0; i < 400; i++) { const f = memRelName(i); if (f && at[f] === undefined) at[f] = i; }
    const [a, b] = Object.keys(at), day = d => new Date(Date.now() - d * 864e5).toISOString();
    const put = (id, d, f) => rcptWrite(CURP, { id: 'release_' + id, pid: CURP.id, t: day(d), origin: 'release', addr: [at[f]], lines: 1, said: 1, put: 1, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }).ok;
    const wrote = [put('aaaa0001', 40, a), put('aaaa0002', 20, a), put('aaaa0003', 2, b)];
    memKeep(CURP, { k: 'thread', p: 'the boss thing' }, Date.now() - 2 * 864e5); pSave();
    ST_TEXT = ''; srcFresh(); setTab(TAB.STORY); render(); srcPastSet(true, true); ST_WANT_LISTEN = true;
    return { a, b, wrote }; });
  ok(set.wrote.every(Boolean), 'three releases are on the ledger, by ' + set.a + ' and ' + set.b);
  await p.waitForTimeout(400);
  const turn = async t => { const k = sent.length;
    await p.evaluate(t => { ST_WANT_LISTEN = true; STV.typed = false; srcTurnCommit(t); }, t);
    await p.waitForTimeout(600); await p.waitForFunction(() => !SRC_MODEL.pending, null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(200);
    return { body: sent.length > k ? sent[sent.length - 1] : null, brief: sent.length > k ? String(sent[sent.length - 1].brief || '') : '',
      said: await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => r.q)) }; };
  const fresh = () => p.evaluate(() => { srcFresh(); SRC_BRIEF_USED = []; SRC_BRIEF_LAST = null; render(); });

  g('OPENING');
  const open = await p.evaluate(() => { const o = srcThrOffer(); return o ? { say: o.say, mem: !!o.mem } : null; });
  ok(!open || (!open.mem && !/boss/i.test(open.say)), 'a new day does not open on a remembered thread: ' + JSON.stringify(open));
  await fresh();
  const first = await turn('it was a long week at work');
  ok(first.body && !/released .* times|boss thing/.test(first.brief), 'a turn that names none of it sends none of it');
  ok(!first.said.some(q => /boss thing|you released/i.test(q || '')), 'and SeaQ does not bring it up: ' + JSON.stringify(first.said));

  g('SENT');
  await fresh();
  const named = await turn('there is so much ' + set.a + ' in me today');
  ok(new RegExp('they have released ' + set.a + ' 2 times, last on ').test(named.brief), 'named today, it goes with how often: ' + (named.brief.match(/You remember[^;.]*/) || [''])[0]);
  ok(!new RegExp('released ' + set.b + ' ').test(named.brief.split('You remember')[1] || ''), 'and the one they did not name stays');
  ok(named.brief.length <= 1200 && !tooBig, 'inside what the server takes: ' + named.brief.length);
  await p.evaluate(() => srcPastSet(false, true)); await fresh();
  const off = await turn('there is so much ' + set.a + ' in me today');
  ok(!/they have released/.test(off.brief), 'with Use my past entries off, no release is remembered to the model');
  await p.evaluate(() => srcPastSet(true, true));

  g('SETTINGS');
  const rows = () => p.evaluate(() => { ACC_OPEN = 'privacy'; setTab(TAB.SETTINGS); renderAccount(); return [...document.querySelectorAll('#settings [data-memdrop]')].map(b => b.parentNode.querySelector('.ac-rl').textContent); });
  let list = await rows();
  ok(list.indexOf('You released ' + set.a) >= 0 && list.indexOf('You released ' + set.b) >= 0 && list.some(t => /boss thing/.test(t)), 'every row is listed, with a Remove: ' + JSON.stringify(list));
  await p.click('#settings [data-memdrop="r:' + set.a + '"]'); await p.waitForTimeout(200);
  list = await rows();
  ok(list.indexOf('You released ' + set.a) < 0 && list.indexOf('You released ' + set.b) >= 0, 'Remove takes that one out and no other: ' + JSON.stringify(list));
  const kept = await p.evaluate(() => ({ receipts: rcptOf('pmem', false).length, saved: JSON.stringify(JSON.parse(localStorage.getItem(PKEY)).find(x => x.id === 'pmem').memory) }));
  ok(kept.receipts === 3 && kept.saved.indexOf(set.a) < 0, 'the receipts stay, and the record keeps no word of it: ' + kept.saved);
  await p.evaluate(() => { setTab(TAB.STORY); render(); }); await fresh();
  const gone = await turn('there is so much ' + set.a + ' in me today');
  ok(!new RegExp('they have released ' + set.a).test(gone.brief) && !new RegExp('Last release: [^.]*' + set.a).test(gone.brief), 'and it is not sent again');

  const follow = await p.evaluate(a => { const f = cqCard('receipts').read.follow({ said: 0 }); return f ? f.nm : ''; }, set.a);
  ok(follow.indexOf(set.a) < 0, 'nor does the follow-up after a release name it: ' + follow);

  g('OUT LOUD');
  await fresh();
  await turn('forget ' + set.b);
  const asked = await p.evaluate(() => SRC_CHAT[SRC_CHAT.length - 1].q);
  ok(/forget that for good\?$/.test(asked), 'asked to forget, it asks first: ' + asked);
  await turn('yes');
  list = await rows();
  ok(list.indexOf('You released ' + set.b) < 0, 'and then it is gone: ' + JSON.stringify(list));

  g('DELETED');
  const after = await p.evaluate(() => { window.confirm = () => true; accProfDelete('pmem');
    return { rec: localStorage.getItem(PKEY).indexOf('pmem'), receipts: rcptOf('pmem', true).length }; });
  ok(after.rec < 0 && after.receipts === 0, 'a deleted profile takes its memory and its releases with it ' + JSON.stringify(after));
  ok(!tooBig && !errs.length, 'nothing too big was sent and nothing threw: ' + tooBig + ' ' + JSON.stringify(errs.slice(0, 3)));

  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) console.log('FAILED:\n  ' + fails.join('\n  '));
  await browser.close();
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.log('FAILED: ' + (e && e.stack || e)); process.exit(1); });
