#!/usr/bin/env node
/* ============================================================
   THE PROFILE CHIP NAMES THE PERSON, AND AN UNREAD AVATAR NAMES ITS DOOR.
   21 December, owner review of the live site.

   env NODE_PATH=/usr/local/lib/node_modules_global node tests/profchip.js
   ATUNED_FILE=file   runs against another build, for checking the checker

   The owner signed in as lance@atuned.world for the first time, before any
   quiz. The chip at the top right of the bar read the word Profile. The
   chip is #psel's own entry for the person's record (pselOwnName,
   ui/personas.js), and it read the record's name, which a blank record does
   not have (it is called You). A signed in account had no way into it: the
   session holds the address and nothing reaches the label. OVERRIDDEN, 26
   December: CQ asks what to call them now (ui/cqname.js), and the chip is
   that first name, else the record's name, else Profile. Never a piece of
   the address.

   The Avatar on a signed in account with no reading said "Not read yet." in
   its plate and named nothing that puts a reading in. It carries the door
   now, the same Refine CQ press the left rail already has.

   /v1/me is stubbed by a local server and the real host is refused, so this
   asks nothing of the live Worker. No count is typed here. Read it off the run.
   ============================================================ */
const path = require('path'), http = require('http');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const WORKER = 'https://atuned-api.lance-o-powell.workers.dev';
let guard = b => b; try { guard = require('./net.js').guardBrowser; } catch (e) { /* not on this line yet */ }
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type, x-funnel-credential',
  'access-control-allow-methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS' };
let EMAIL = 'lance@atuned.world';
const stub = http.createServer((req, res) => {
  let raw = ''; req.on('data', d => raw += d); req.on('end', () => {
    const send = (st, b) => { res.writeHead(st, Object.assign({ 'content-type': 'application/json' }, CORS)); res.end(JSON.stringify(b)); };
    if (req.method === 'OPTIONS') { res.writeHead(204, CORS); res.end(); return; }
    const k = req.method + ' ' + req.url.split('?')[0];
    if (k === 'GET /v1/me') return send(200, { account: { id: 'acc_chip', email: EMAIL, plan: 0 }, consent: { share: false, at: null, v: 1 }, records: 0, entitlement: null, billing: null });
    send(404, { error: 'no such route' });
  });
});
const SHOT = process.env.PROFCHIP_SHOTS || '';

(async () => {
  await new Promise(r => stub.listen(0, '127.0.0.1', r));
  const API = 'http://127.0.0.1:' + stub.address().port;
  const browser = guard(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const chip = pg => pg.evaluate(() => { const o = document.querySelector('#psel option[value="0"]'); return o ? o.textContent : null; });
  const wait = pg => pg.waitForTimeout(700);
  for (const W of [1600, 390]) {
    const cx = await browser.newContext({ viewport: { width: W, height: W === 390 ? 844 : 1000 } });
    await cx.route(WORKER + '/**', r => r.abort());
    await cx.addInitScript(a => { window.__API = a; }, API);
    const pg = await cx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(FILE, { waitUntil: 'load' });
    await pg.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => null);
    await pg.evaluate(() => { AUTH_API = window.__API; if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); });
    console.log('\n=== at ' + W + ' ===');
    ok(await chip(pg) === 'Profile', 'signed out, a blank record, the chip still reads Profile: ' + await chip(pg));
    const hold = (mail) => pg.evaluate(m => { authHold({ token: 't-chip', account: { id: 'acc_chip', email: m } }, m); }, mail);
    EMAIL = 'lance@atuned.world';
    await hold('lance@atuned.world'); await wait(pg);
    ok(await chip(pg) === 'Profile', 'signed in on a blank record, the chip reads Profile and no part of the address: ' + await chip(pg));
    await pg.evaluate(() => { authForget(); pselOwnSync(); });
    await hold('Maya.Chen+test@example.invalid'); await wait(pg);
    ok(await chip(pg) === 'Profile', 'nor for another address: ' + await chip(pg));
    await pg.evaluate(() => { authForget(); pselOwnSync(); });
    await hold('42@example.invalid'); await wait(pg);
    ok(await chip(pg) === 'Profile', 'an address with no word in it reads Profile: ' + await chip(pg));
    await hold('lance@atuned.world'); await wait(pg);
    await pg.evaluate(() => { CURP.name = 'ana maria'; pSave(); if (typeof accProfSave === 'function' && 0) accProfSave(); pselOwnSync(); });
    ok(await chip(pg) === 'ana maria', 'a record with a name shows it, printed as typed: ' + await chip(pg));
    await pg.evaluate(() => { CURP.name = 'You'; pSave(); pselOwnSync(); });
    ok(await chip(pg) === 'Profile', 'and a record called You is no name: ' + await chip(pg));
    await pg.evaluate(() => { CURP.who.first = 'lance'; pSave(); pselOwnSync(); });
    ok(await chip(pg) === 'Lance', 'the name they gave CQ is on the chip: ' + await chip(pg));
    if (W === 1600) {
      const menu = await pg.evaluate(() => { profMenu(); const m = document.querySelector('#profmenu .pm-who'); return m ? m.textContent : ''; });
      ok(/^Lance/.test(menu), 'the profile menu header agrees with the chip: ' + menu);
    }
    await pg.evaluate(() => { document.dispatchEvent(new Event('click')); if (typeof profMenuShut === 'function') profMenuShut(); });
    if (SHOT) await pg.screenshot({ path: path.join(SHOT, 'header-' + W + '.png'), clip: { x: 0, y: 0, width: W, height: W === 390 ? 200 : 80 } });
    /* the Avatar of an account with no reading */
    await pg.evaluate(() => { setTab(TAB.INTAKE); });
    await wait(pg);
    const av = await pg.evaluate(() => {
      const ins = document.getElementById('insight');
      const door = ins ? ins.querySelector('[data-avdoor]') : null;
      return { unread: !!(CURP && typeof avState === 'function' && avState().r.unread), text: ins ? ins.innerText.replace(/\s+/g, ' ') : '',
        door: !!door, label: door ? door.textContent.trim() : '', tip: door ? door.getAttribute('data-tip') : '' };
    });
    ok(av.unread, 'the signed in blank record is unread');
    if (W === 1600) {
      ok(av.door && av.label === 'Refine CQ' && !!av.tip, 'the unread Avatar plate carries the Refine CQ door, unpacked on hover: "' + av.label + '" / "' + av.tip + '" in "' + av.text + '"');
      if (av.door) {
        await pg.click('#insight [data-avdoor]'); await wait(pg);
        /* 21 December, owner: CQ is a conversation, not a pop-up or a face to read. The door starts Talk on the Journal (tests/cqdoor.js holds the loop). */
        const face = await pg.evaluate(() => ({ iq: AV.face === 'iq', tab: S.tab === TAB.STORY, pop: !!document.getElementById('avpop') }));
        ok(!face.iq && !face.pop && face.tab, 'pressing it starts the conversation, no questions face and no pop-up: ' + JSON.stringify(face));
      }
      if (SHOT) await pg.screenshot({ path: path.join(SHOT, 'avatar-' + W + '.png') });
    } else if (SHOT) await pg.screenshot({ path: path.join(SHOT, 'avatar-' + W + '.png'), fullPage: true });
    ok(errs.length === 0, 'no page error' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
    await cx.close();
  }
  await browser.close(); stub.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
