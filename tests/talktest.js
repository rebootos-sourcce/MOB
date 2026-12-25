#!/usr/bin/env node
/* ============================================================
   THE TALK TEST PANEL, IN A REAL BROWSER. 18 December, the owner's order:
   no support page, no support key, three buttons inside the app that run
   one fixed sentence each, show what came back as plain text, and speak the
   reply through the real voice path so he can hear it.

        NODE_PATH=$(npm root -g) tools/gate-lock.sh node tests/talktest.js
        TALKTEST_HTML=file      runs against another build, for checking the checker

   The live Worker is never reached: every route is answered from this file,
   so the gate spends nothing. What it holds:

     DOOR      the profile menu carries the row and it opens the panel, two
               presses from anywhere, with the three buttons and their hovers
     PLAIN     the button sends a test name and the device code to
               /v2/talk/probe and nothing else, and shows the status, the
               time, the model and the reply, then hands the reply to the
               product's own speak function, which reaches the voice route
     RULES     the same, under the rules' test name
     FULL      the real /v2/talk/reply claims body the Talk button sends, on
               the fixed sentence, and on a refusal the reason word and code
     CAP       a 429 from the server is shown as its status and code, and
               nothing is spoken
     WIDTH     at 1600 and at 390 the three buttons are one even row and the
               page does not scroll sideways

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST, the standing
   rule: run with TALKTEST_HTML at main's 1deb147ad build it fails at DOOR,
   by name, because the row does not exist there.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const NET = require('./net.js');
const SRC = process.env.TALKTEST_HTML ? path.resolve(process.env.TALKTEST_HTML) : path.resolve(__dirname, '..', 'source.html');
const CHROME = process.env.CHROME || chromium.executablePath();
let P = 0, F = 0;
const g = n => console.log('\n' + n);
const ok = (c, m) => { if (c) { P++; console.log('  ok    ' + m); } else { F++; console.log('  FAIL  ' + m); } };

const SAY = 'hello, can you hear me';
const TIGHT = 'I feel tight in my chest when she goes quiet.';
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);

/* the stand-in Worker. mode.cap makes the probe answer 429; mode.held makes
   the claims route refuse with a reason word, the way the real one does */
function standin(seen, mode) {
  return r => {
    const q = r.request(), u = q.url();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    let body = null; try { body = JSON.parse(q.postData() || 'null'); } catch (e) {}
    seen.push({ url: u, method: q.method(), body });
    if (/\/v2\/talk\/probe$/.test(u)) {
      if (mode.cap) return r.fulfill({ status: 429, headers: JSONH, body: JSON.stringify({ error: 'the model tests are used up for today', code: 'cap' }) });
      return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ test: body.test, provider: 'OpenAI', model: 'gpt-test-mini',
        model_reported: 'gpt-test-mini-2026-01-01', status: 200, ms: 640, outcome: 'ok', left: 4,
        text: body.test === 'rules' ? 'Yes, I can hear you clearly.' : 'Yes, I can hear you.' }) });
    }
    if (/\/v2\/talk\/capabilities$/.test(u)) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2,
      apiRevision: 'talk-capabilities-1', identityVersion: mode.identity, conversationRevision: mode.revision, claimsRevision: mode.claims,
      v1: { state: 'ready' }, v2: { state: 'ready' }, provider: 'OpenAI', model: 'gpt-test-mini', quota: { window: 'utc-month', deviceLimit: 300 } }) });
    if (/\/v2\/talk\/reply$/.test(u)) {
      if (mode.held) return r.fulfill({ status: 502, headers: JSONH, body: JSON.stringify({ error: 'OpenAI answered outside the claims contract', code: 'invalid_schema', reason: 'undeclared' }) });
      return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: mode.identity,
        requestId: '0b0e2f9a-1c2d-4e5f-8a9b-0c1d2e3f4a5b', text: 'That tightness sounds like it arrives with her silence.', act: body.act,
        left: 299, conversationRevision: mode.revision, claimsRevision: mode.claims, turnId: body.turnId, claims: [] }) });
    }
    if (/\/v1\/voice\/synthesize$/.test(u)) return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: NET.WAV });
    return r.fulfill({ status: 404, headers: JSONH, body: '{}' });
  };
}

async function open(browser, width, height) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(String(e.message)));
  await pg.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' });
  await pg.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await pg.waitForTimeout(500);
  await pg.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); });
  const mode = await pg.evaluate(() => ({ identity: SRC_IDENTITY.version, revision: SRC_TALK_RECOVERY_REVISION, claims: SRC_TALK_CLAIMS_REVISION }));
  pg.seen = []; pg.mode = mode;
  await pg.route(/\.workers\.dev\//, standin(pg.seen, mode));
  /* the product's own speak function, wrapped so the gate can see it was
     asked, and still called through so the voice route is really reached */
  await pg.evaluate(() => { window.__spoke = []; const real = window.speakStudio;
    window.speakStudio = function (text) { window.__spoke.push(String(text)); return real.apply(this, arguments); }; });
  return pg;
}
async function door(pg) {
  await pg.click('#profbtn');
  const row = await pg.$('#profmenu [data-pmtalk]');
  if (!row) return false;
  await row.click();
  await pg.waitForSelector('#sheet-card [data-tt="plain"]', { timeout: 5000 }).catch(() => {});
  return true;
}
const slot = (pg, k) => pg.evaluate(k => { const s = document.querySelector('#sheet-card [data-ttres="' + k + '"]');
  if (!s) return null; const o = {}; s.querySelectorAll('[data-ttk]').forEach(r => { o[r.getAttribute('data-ttk')] = r.querySelector('b').textContent; });
  return o; }, k);
async function press(pg, k) {
  /* by selector and not by handle: the panel draws itself again when the
     voice ends, so a handle taken a moment earlier can be gone */
  if (!(await pg.$('#sheet-card [data-tt="' + k + '"]'))) return null;
  await pg.click('#sheet-card [data-tt="' + k + '"]');
  await pg.waitForFunction(k => !!document.querySelector('#sheet-card [data-ttres="' + k + '"] [data-ttk="status"]'), k, { timeout: 15000 }).catch(() => {});
  return slot(pg, k);
}

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME });
  NET.guardBrowser(browser);
  try {
    g('DOOR · the profile menu carries the row, and it opens the panel');
    const pg = await open(browser, 1600, 1000);
    const there = await door(pg);
    ok(there, 'the profile menu has a Talk test row');
    const btns = await pg.$$eval('#sheet-card [data-tt]', a => a.map(b => ({ k: b.getAttribute('data-tt'), t: b.textContent.trim(), tip: b.getAttribute('data-tip') || '', ring: !!b.querySelector('svg circle') })));
    ok(btns.map(b => b.k).join() === 'plain,rules,claims', 'three buttons, in order: ' + btns.map(b => b.t).join(' | '));
    ok(btns.length === 3 && btns.every(b => b.tip.length > 10), 'each button carries its meaning on hover and tap');
    ok(btns.length === 3 && btns.every(b => b.ring), 'each button wears a ring icon');
    ok(await pg.$$eval('#sheet-card [data-ttres]', a => a.length === 0), 'no result is drawn before a press');
    const coh = () => pg.evaluate(() => { const b = document.querySelector('#sheet-card [data-ttk="coh"]'); return b ? [b.querySelector('b').textContent, !!b.querySelector('[data-tip], .unp')] : null; });
    const was = await coh(); await pg.evaluate(() => { window.__chat = SRC_CHAT; SRC_CHAT = [{ w: 'src', q: 'Hey. What\u2019s going on?' }, { w: 'me', t: 'I hate myself.' }, { w: 'src', q: 'Wow, okay.' }]; ttDraw(); });
    const now = await coh(); await pg.evaluate(() => { SRC_CHAT = window.__chat; ttDraw(); });
    ok(was && was[1] && now[0] === '97.6, 2 lines, 1 known bad phrase', 'CQ\'s own coherence is one row, a dash or a figure before a talk and counted after one: ' + JSON.stringify([was, now]));

    g('PLAIN · a test name and the device code, and the reply shown and spoken');
    const a = await press(pg, 'plain');
    const sent = pg.seen.filter(s => /\/v2\/talk\/probe$/.test(s.url));
    ok(sent.length === 1 && sent[0].body && Object.keys(sent[0].body).sort().join() === 'device,test' && sent[0].body.test === 'plain'
      && /^[A-Za-z0-9_-]{16,64}$/.test(sent[0].body.device), 'one request, {test, device} and nothing else: ' + JSON.stringify(sent[0] && Object.keys(sent[0].body || {})));
    ok(a && a.status === '200', 'status shown: ' + (a && a.status));
    ok(a && /^\d+ ms$/.test(a.time || ''), 'time shown in ms: ' + (a && a.time));
    ok(a && a.model === 'gpt-test-mini-2026-01-01', 'model shown: ' + (a && a.model));
    ok(a && a.reply === 'Yes, I can hear you.', 'reply shown as plain text: ' + (a && a.reply));
    await pg.waitForFunction(() => window.__spoke.length > 0, null, { timeout: 5000 }).catch(() => {});
    ok((await pg.evaluate(() => window.__spoke)).join() === 'Yes, I can hear you.', 'the reply was handed to speakStudio');
    await pg.waitForTimeout(400);
    ok(pg.seen.some(s => /\/v1\/voice\/synthesize$/.test(s.url) && s.body && s.body.text === 'Yes, I can hear you.'), 'and it reached the voice route, /v1/voice/synthesize');

    g('RULES · the same, under its own test name');
    const b = await press(pg, 'rules');
    ok(pg.seen.filter(s => /\/v2\/talk\/probe$/.test(s.url)).map(s => s.body.test).join() === 'plain,rules', 'the second request named rules');
    ok(b && b.status === '200' && b.reply === 'Yes, I can hear you clearly.' && b.model, 'status, model and reply shown');
    ok(await slot(pg, 'plain') !== null, 'the plain result is still there beside it');

    g('FULL · the real claims body the Talk button sends, on the fixed sentence');
    const c = await press(pg, 'claims');
    const rep = pg.seen.filter(s => /\/v2\/talk\/reply$/.test(s.url));
    const rb = rep[0] && rep[0].body || {};
    ok(rep.length === 1 && rb.text === TIGHT && rb.act === 'say' && rb.conversationRevision === pg.mode.revision
      && rb.claimsRevision === pg.mode.claims && JSON.stringify(rb.evidence) === '["u"]' && /^[A-Za-z0-9_-]{8,64}$/.test(rb.turnId || '')
      && /^[A-Za-z0-9_-]{16,64}$/.test(rb.device || '') && Array.isArray(rb.recent) && rb.recent.length === 0 && rb.identityVersion === pg.mode.identity,
      'POST /v2/talk/reply with the fixed sentence and the claims scope: ' + JSON.stringify(Object.keys(rb)));
    ok(pg.seen.some(s => /\/v2\/talk\/capabilities$/.test(s.url)), 'the route was discovered the way the Talk button discovers it');
    ok(c && c.status === '200' && c.model === 'gpt-test-mini' && c.reply === 'That tightness sounds like it arrives with her silence.', 'status, model and reply shown: ' + JSON.stringify(c));
    await pg.waitForFunction(() => window.__spoke.length > 2, null, { timeout: 5000 }).catch(() => {});
    ok((await pg.evaluate(() => window.__spoke)).slice(-1)[0] === 'That tightness sounds like it arrives with her silence.', 'the full route\'s reply was spoken');

    pg.mode.held = true;
    await pg.unroute(/\.workers\.dev\//); await pg.route(/\.workers\.dev\//, standin(pg.seen, pg.mode));
    const spokeBefore = (await pg.evaluate(() => window.__spoke)).length;
    await pg.evaluate(() => { const s = document.querySelector('#sheet-card [data-ttres="claims"]'); if (s) s.remove(); });
    const d = await press(pg, 'claims');
    ok(d && d.status === '502' && d.reason === 'undeclared' && d.code === 'invalid_schema', 'a refusal shows its status, reason word and code: ' + JSON.stringify(d));
    ok(d && d.reply === undefined, 'and no reply row');
    ok((await pg.evaluate(() => window.__spoke)).length === spokeBefore, 'and nothing is spoken');
    ok(pg.errs.length === 0, 'no page errors: ' + pg.errs.join(' | '));

    g('CAP · a 429 is shown as itself');
    const pc = await open(browser, 1600, 1000);
    pc.mode.cap = true;
    await pc.unroute(/\.workers\.dev\//); await pc.route(/\.workers\.dev\//, standin(pc.seen, pc.mode));
    await door(pc);
    const e = await press(pc, 'plain');
    ok(e && e.status === '429' && e.code === 'cap', 'status 429 and code cap: ' + JSON.stringify(e));
    ok((await pc.evaluate(() => window.__spoke)).length === 0, 'nothing spoken');
    await pc.context().close();

    g('WIDTH · one even row of three, and no sideways scroll');
    for (const [w, h] of [[1600, 1000], [390, 844]]) {
      const pw = w === 1600 ? pg : await open(browser, w, h);
      if (w !== 1600) { await door(pw); await press(pw, 'plain'); }
      const m = await pw.evaluate(() => {
        const bs = [...document.querySelectorAll('#sheet-card [data-tt]')].map(b => b.getBoundingClientRect());
        return { ws: bs.map(r => Math.round(r.width)), ys: bs.map(r => Math.round(r.top)), gaps: bs.slice(1).map((r, i) => Math.round(r.left - bs[i].right)),
          over: document.documentElement.scrollWidth - document.documentElement.clientWidth };
      });
      ok(m.ws.length === 3 && Math.max(...m.ws) - Math.min(...m.ws) <= 1 && new Set(m.ys).size === 1, w + ': equal widths on one line: ' + m.ws.join(','));
      ok(m.gaps.length === 2 && Math.abs(m.gaps[0] - m.gaps[1]) <= 1, w + ': even gaps: ' + m.gaps.join(','));
      ok(m.over <= 0, w + ': no sideways scroll: ' + m.over);
      if (process.env.TALKTEST_SHOTS) await pw.screenshot({ path: path.join(process.env.TALKTEST_SHOTS, 'talktest-' + w + '.png') });
      if (w !== 1600) await pw.context().close();
    }
    await pg.context().close();
  } finally { await browser.close(); }
  console.log('\n' + P + ' passed, ' + F + ' failed');
  process.exitCode = F ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
