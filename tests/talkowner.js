#!/usr/bin/env node
/* ============================================================
   THE OWNER'S WRITTEN REPLIES NEED A SESSION, 22 December.

        node tests/talkowner.js

   Reboot-OS PR #167 made OWNER_ACCOUNT_IDS skip the voice and talk ceilings,
   and it reads the owner from the bearer session the route verifies. The voice
   requests already send the session. The written reply did not: authTalk2 and
   authTalk handed authCall a null token on purpose (the old "no session, even
   when signed in" rule), so the server could never know a turn was the
   owner's and the owner's own testing stayed capped. The session now rides
   with a written turn when there is one, the same Authorization header every
   other signed in call uses, and with nothing when signed out.

   Held here, in real Chromium against a stub server:
     SIGNED IN    the header is Bearer plus the stored token, on v2 and v1
     SIGNED OUT   no Authorization header at all, and the request is the same
     SECRECY      the token is in no URL, no request body, no console line, and
                  nowhere in the page's own text
   Checked against a known bad case first: the stub also reports a request
   that carried the token in its URL or body, and that reader must call it a
   failure.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const TOKEN = 'tok_OWNER_0123456789abcdefSECRET';
/* the reader for one recorded request: where, if anywhere, the token leaked */
const leaks = row => [/\?/.test(row.url) && row.url.includes(TOKEN) ? 'url' : '', (row.body || '').includes(TOKEN) ? 'body' : ''].filter(Boolean);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const rows = [], logs = [];
  await cx.route(/\.workers\.dev\/(?:v1\/talk\/reply|v2\/talk\/reply)$/, r => {
    const q = r.request(); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    rows.push({ url: q.url(), auth: q.headers().authorization || null, body: q.postData() || '' });
    return r.fulfill({ status: 502, headers: JSONH, body: '{"code":"upstream"}' }); });
  const p = await cx.newPage(); p.on('console', m => logs.push(m.text())); p.on('pageerror', e => logs.push(String(e.message)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(500);

  console.log('\n=== the reader, against a known bad case ===');
  ok(leaks({ url: 'https://x/v2/talk/reply?t=' + TOKEN, body: '' }).includes('url'), 'a token in the address is called a leak');
  ok(leaks({ url: 'https://x/v2/talk/reply', body: '{"t":"' + TOKEN + '"}' }).includes('body'), 'a token in the body is called a leak');
  ok(leaks({ url: 'https://x/v2/talk/reply', body: '{}' }).length === 0, 'a clean request is not');

  const ask = () => p.evaluate(async () => {
    await authTalk2('My jaw was tight all morning.', 'say', [], undefined, 'Anthropic');
    await authTalk('My jaw was tight all morning.', 'say', undefined, 'Anthropic'); });

  console.log('\n=== signed out: nothing changes ===');
  await p.evaluate(() => authKeep(null));
  rows.length = 0; await ask();
  ok(rows.length === 2, 'both routes were asked: ' + rows.length);
  ok(rows.every(r => r.auth === null), 'no Authorization header on either: ' + JSON.stringify(rows.map(r => r.auth)));

  console.log('\n=== signed in: the session travels, the same way every other call sends it ===');
  await p.evaluate(t => authKeep({ token: t, email: 'owner@example.test', accountId: 'acct_owner' }), TOKEN);
  rows.length = 0; await ask();
  ok(rows.length === 2, 'both routes were asked: ' + rows.length);
  ok(rows.every(r => r.auth === 'Bearer ' + TOKEN), 'v2 and v1 each carry Bearer plus the stored token');
  ok(rows.every(r => leaks(r).length === 0), 'the token is in no address and no body: ' + JSON.stringify(rows.map(leaks)));
  const body = JSON.parse(rows[0].body);
  ok(!('accountId' in body) && !('email' in body) && !('token' in body), 'and no account field joined the body: ' + Object.keys(body).join(','));

  console.log('\n=== the token never reaches the page or the console ===');
  ok(!logs.join('\n').includes(TOKEN), 'no console line or page error holds the token');
  ok(!(await p.evaluate(t => document.documentElement.innerText.includes(t) || document.documentElement.outerHTML.includes(t), TOKEN)), 'the page itself never prints it');

  console.log('\n=== signing out stops it at once ===');
  await p.evaluate(() => authKeep(null));
  rows.length = 0; await ask();
  ok(rows.every(r => r.auth === null), 'after sign out no turn carries it');

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.join('\n')); process.exit(1); }
})();
