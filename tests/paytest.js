#!/usr/bin/env node
/* ============================================================
   THE OWNER'S 50 CENT TEST LINK, atuned.html#paytest, 21 December.

   env NODE_PATH=/usr/local/lib/node_modules_global node tests/paytest.js
   PAYTEST_HTML=file   runs against another build, for checking the checker

   The owner opened the link and "it did not work". Opened signed in as him it
   worked end to end. It failed silently in two real cases, and this file holds
   both in a real Chromium, with the Worker answered by stubs and no network:

     the link opened while signed OUT, then a sign in: the hash was taken off at
     load and the request dropped because there was no session, so nothing
     happened after the sign in. It stays armed now, in page memory and in the
     tab's own sessionStorage, and fires once the server has said yes to a
     session, whichever path made it;
     the link opened signed in as an account the server refuses (403): the
     refusal was swallowed, so nothing at all happened and he could not tell
     why. It says one plain line now, naming the email it refused.

   And what must not move: no hash does nothing, the request carries the test
   flag and the one tier, it goes once and a reload does not send a second,
   and nothing is ever drawn for a person who did not open the link.

   Checked against a known bad case first: on the build from before this
   change (PAYTEST_HTML at it) the signed out then sign in case and the 403
   line fail by name, and the signed in, no hash and reload cases pass.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const SRC = process.env.PAYTEST_HTML ? path.resolve(process.env.PAYTEST_HTML) : path.join(ROOT, 'source.html');
const CHROME = process.env.CHROME || chromium.executablePath();
const CHECKOUT_URL = 'https://checkout.stripe.com/c/pay/test_fake';
const MAIL = 'someone@example.com';

let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAIL++; console.log('  FAIL  ' + m); } };
const booted = pg => pg.waitForFunction(() => typeof isBooted === 'function' && isBooted(), null, { timeout: 30000 });

/* One fresh browser context per case: the Worker answered by stubs, the
   checkout page answered by a stub, and every request counted. signed:true
   puts a session in the browser before the page loads; checkout is the status
   the checkout route answers with. */
async function open(browser, o) {
  const cx = await browser.newContext({ viewport: { width: 1400, height: 900 } });
  if (o.signed) await cx.addInitScript(m => {
    try { if (!sessionStorage.getItem('__seeded')) { sessionStorage.setItem('__seeded', '1');
      localStorage.setItem('source.session', JSON.stringify({ token: 'T', email: m, accountId: 'acc1' })); } } catch (e) {}
  }, o.mail || MAIL);
  const seen = [];
  const H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'content-type': 'application/json' };
  await cx.route(/atuned-api\.lance-o-powell\.workers\.dev/, r => {
    const u = new URL(r.request().url()), m = r.request().method();
    if (m === 'OPTIONS') return r.fulfill({ status: 204, headers: H });
    seen.push(m + ' ' + u.pathname + ' ' + (r.request().postData() || ''));
    const mail = o.mail || MAIL;
    if (u.pathname === '/v1/me') return r.fulfill({ status: 200, headers: H, body: JSON.stringify({ account: { id: 'acc1', email: mail }, billing: { tier: 0 } }) });
    if (u.pathname === '/v1/auth/signin') return r.fulfill({ status: 200, headers: H, body: JSON.stringify({ token: 'T', account: { id: 'acc1', email: mail } }) });
    if (u.pathname === '/v1/billing/checkout') {
      const st = o.checkout || 200;
      return r.fulfill({ status: st, headers: H, body: st === 200 ? JSON.stringify({ url: CHECKOUT_URL }) : JSON.stringify({ error: 'forbidden' }) }); }
    return r.fulfill({ status: 200, headers: H, body: '{}' });
  });
  await cx.route(/checkout\.stripe\.com/, r => r.fulfill({ status: 200, contentType: 'text/html', body: 'STRIPE PAGE' }));
  const pg = await cx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + SRC + (o.hash === undefined ? '#paytest' : o.hash), { waitUntil: 'load' });
  return { cx, pg, seen, errs };
}
const posts = seen => seen.filter(s => s.startsWith('POST /v1/billing/checkout'));
const lines = pg => pg.evaluate(() => (typeof MSG_LOG !== 'undefined' ? MSG_LOG : []).map(x => x.msg));

(async () => {
  if (!fs.existsSync(SRC)) { console.log(path.relative(ROOT, SRC) + ' is missing: build first'); process.exit(1); }
  const browser = await chromium.launch({ executablePath: CHROME }); require('./intro.js').pressFilm(browser);

  console.log('\n=== signed in, the link opens the test checkout once ===');
  {
    const t = await open(browser, { signed: true });
    await t.pg.waitForURL(/checkout\.stripe\.com/, { timeout: 20000 }).catch(() => {});
    ok(/checkout\.stripe\.com/.test(t.pg.url()), 'the page goes to the checkout the server returned: ' + t.pg.url().slice(0, 50));
    const p = posts(t.seen);
    ok(p.length === 1, 'one checkout request, ' + p.length);
    ok(p[0] && JSON.parse(p[0].split(' ').slice(2).join(' ')).test === true && /"tier":"one"/.test(p[0]), 'it carries tier one and the test flag: ' + (p[0] || '').slice(-40));
    ok(t.errs.length === 0, 'no page error: ' + t.errs.join('|').slice(0, 80));
    await t.cx.close();
  }

  console.log('\n=== opened signed out, then a sign in in the same tab: it fires once ===');
  {
    const t = await open(browser, { signed: false });
    await booted(t.pg);
    await t.pg.waitForTimeout(800);
    ok(posts(t.seen).length === 0, 'signed out, no checkout request is sent');
    ok(await t.pg.evaluate(() => location.hash === ''), 'the hash is taken off the address, so a share or a reload never replays it');
    const r = await t.pg.evaluate(() => authEnter('signin', 'someone@example.com', 'correct horse battery 1').then(x => x.ok));
    ok(r === true, 'the sign in itself went through');
    await t.pg.waitForURL(/checkout\.stripe\.com/, { timeout: 20000 }).catch(() => {});
    ok(/checkout\.stripe\.com/.test(t.pg.url()), 'after the sign in the page goes to the checkout: ' + t.pg.url().slice(0, 50));
    ok(posts(t.seen).length === 1, 'exactly one checkout request, ' + posts(t.seen).length);
    await t.cx.close();
  }

  console.log('\n=== opened signed out, closed without signing in: nothing fires, and a new tab starts clean ===');
  {
    const t = await open(browser, { signed: false });
    await booted(t.pg); await t.pg.waitForTimeout(500);
    const kept = await t.pg.evaluate(() => { try { return sessionStorage.getItem('source.paytest'); } catch (e) { return 'x'; } });
    ok(kept === '1', 'the request is held in this tab only, sessionStorage: ' + kept);
    const pg2 = await t.cx.newPage();
    await pg2.goto('file://' + SRC, { waitUntil: 'load' }); await booted(pg2);
    const k2 = await pg2.evaluate(() => { try { return sessionStorage.getItem('source.paytest'); } catch (e) { return 'x'; } });
    ok(k2 === null, 'another tab on the same browser does not inherit it: ' + k2);
    await t.cx.close();
  }

  console.log('\n=== the server refuses this account (403): one plain line, naming the email ===');
  {
    const t = await open(browser, { signed: true, checkout: 403, mail: 'stranger@example.com' });
    await t.pg.waitForFunction(() => typeof MSG_LOG !== 'undefined' && MSG_LOG.some(x => /50 cent/.test(x.msg)), null, { timeout: 20000 }).catch(() => {});
    const l = (await lines(t.pg)).filter(x => /50 cent/.test(x));
    ok(l.length === 1, 'one line is said, ' + l.length);
    ok(l[0] === 'The 50 cent test is not open for stranger@example.com.', 'it reads: ' + l[0]);
    ok(!/checkout\.stripe\.com/.test(t.pg.url()), 'and the page stays where it is');
    ok(posts(t.seen).length === 1, 'one request, no retry');
    await t.cx.close();
  }

  console.log('\n=== no hash: nothing is asked and nothing is said, signed in or out ===');
  for (const signed of [true, false]) {
    const t = await open(browser, { signed, hash: '' });
    await booted(t.pg); await t.pg.waitForTimeout(1500);
    ok(posts(t.seen).length === 0, (signed ? 'signed in' : 'signed out') + ', no checkout request');
    ok(!(await lines(t.pg)).some(x => /50 cent/.test(x)), 'and no line about the test');
    ok(await t.pg.evaluate(() => sessionStorage.getItem('source.paytest')) === null, 'and nothing is armed');
    await t.cx.close();
  }

  console.log('\n=== a reload after it fired does not fire a second time ===');
  {
    const t = await open(browser, { signed: true });
    await t.pg.waitForURL(/checkout\.stripe\.com/, { timeout: 20000 }).catch(() => {});
    ok(posts(t.seen).length === 1, 'the first load sent one request');
    await t.pg.goto('file://' + SRC, { waitUntil: 'load' }); await booted(t.pg); await t.pg.waitForTimeout(2000);
    ok(posts(t.seen).length === 1, 'after a plain reload there is still one, ' + posts(t.seen).length);
    await t.pg.reload({ waitUntil: 'load' }); await booted(t.pg); await t.pg.waitForTimeout(1500);
    ok(posts(t.seen).length === 1, 'and after a second, ' + posts(t.seen).length);
    await t.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})();
