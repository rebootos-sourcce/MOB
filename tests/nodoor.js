#!/usr/bin/env node
/* ============================================================
   NO WAY PAST THE DOOR, ON ANY ORIGIN A STRANGER CAN REACH.
   NODE_PATH=/usr/local/lib/node_modules_global node tests/nodoor.js
   ATUNED_FILE=path  runs another build, which is how it is shown red

   The owner ruled the skip out on 21 December: every new person goes through
   the funnel, the quiz and an account. Two things used to open the instrument
   with no account on atuned.world, and the same flag opened the graph editor:
   the Skip button in the boot sheet's corner (#devskip), and ?dev=1 on the
   address. The flag is kept for the gate suite, tools/monitor.js and
   tools/shots.js, which open the build from a file or a local server, so it
   is read only on a file, localhost and 127.0.0.1 (DEV_SKIP, ui/login.js).

   What this holds, in a real Chromium, with nothing on the network but the
   page itself (every other request is refused, so no account call can answer):

     on a non local origin, served at the address a stranger would use:
       no #devskip is in the document, before or after the boot sheet goes;
       ?dev=1 does not pass the door: it is open, with its two ways in;
       a press on the sheet's corner, where the button was, does not pass it;
       the graph editor is not on, and geOpen() does not open it.
     on a file, localhost and 127.0.0.1 with ?dev=1: the door is not shown and
       the instrument is reached, which is what every other gate stands on.
     on a host that only contains the word localhost: treated as a stranger.

   CHECKED AGAINST THE BUILD BEFORE THE CHANGE FIRST, the standing rule: run
   with ATUNED_FILE on source.html from origin/main at 611821189 it fails the
   non local checks by name and passes the local ones.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html'));
const HTML = fs.readFileSync(SRC);

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
/* the opening film waits for a press (25 December): press Skip, the way a person does, and then wait for the boot.
   A page the film does not stop (the ?dev=1 door) goes straight through */
const booted = async pg => {
  await pg.waitForFunction(() => (typeof isBooted === 'function' && isBooted()) || !!(window.ATU_INTRO && window.ATU_INTRO.state === 'wait'), null, { timeout: 30000 });
  if (await pg.evaluate(() => !!(window.ATU_INTRO && window.ATU_INTRO.state === 'wait'))) await pg.click('#intro-skip');
  await pg.waitForFunction(() => typeof isBooted === 'function' && isBooted(), null, { timeout: 30000 });
};

/* a context that serves the build at any http(s) address and refuses
   everything else, so the origin is whatever the test says it is and no
   account call can answer */
async function open(browser, url, w, h) {
  const cx = await browser.newContext({ viewport: { width: w || 1280, height: h || 800 } });
  await cx.route(/^https?:/, r => {
    const u = new URL(r.request().url());
    if (r.request().resourceType() === 'document' && /\/atuned\.html$/.test(u.pathname))
      return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: HTML });
    return r.abort();
  });
  const pg = await cx.newPage();
  /* the boot sheet is gone within a second, so the button is looked for at
     the moment the document is parsed, while the sheet stands */
  await pg.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { window.__sawSkip = !!document.getElementById('devskip'); }); });
  const errs = []; pg.on('pageerror', e => errs.push(String(e && e.message || e)));
  await pg.goto(url, { waitUntil: 'load' });
  await booted(pg);
  /* the door opens at once, under the sheet, and the sheet fades by itself */
  await pg.waitForTimeout(600);
  return { cx, pg, errs };
}
ok(!/id=["']devskip["']/.test(HTML.toString('utf8').replace(/\/\*[\s\S]*?\*\//g, '')),
  'the built page carries no element with id devskip');
const state = pg => pg.evaluate(() => ({
  skipBtn: !!document.getElementById('devskip') || !!window.__sawSkip,
  devSkip: typeof DEV_SKIP !== 'undefined' && !!DEV_SKIP,
  loginOpen: typeof LOGIN !== 'undefined' && !!LOGIN.open,
  loginShown: (() => { const e = document.getElementById('login'); return !!e && getComputedStyle(e).display !== 'none' && e.innerHTML.length > 50; })(),
  buttons: Array.from(document.querySelectorAll('#login button')).map(b => (b.textContent || '').trim()).filter(Boolean),
  geOn: typeof geOn === 'function' ? !!geOn() : null,
  geShown: (() => { const e = document.getElementById('graphed'); return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; })()
}));

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});

  /* ---- a stranger, on the real address, with the flag ---- */
  for (const url of ['https://atuned.world/atuned.html?dev=1', 'https://www.atuned.world/atuned.html?dev=1&graph=1',
    'https://localhost.attacker.test/atuned.html?dev=1', 'https://atuned.world.localhost.test/atuned.html?dev=1']) {
    const { cx, pg, errs } = await open(browser, url);
    const s = await state(pg);
    const tag = url.replace(/^https:\/\//, '').replace('/atuned.html', '');
    ok(!s.skipBtn, tag + ': no #devskip is in the document');
    ok(!s.devSkip, tag + ': ?dev=1 does not set DEV_SKIP');
    ok(s.loginOpen && s.loginShown, tag + ': the door is open and drawn');
    ok(s.buttons.length > 0 && s.buttons.length <= 6 && !s.buttons.some(b => /^(skip|guest|continue)/i.test(b)),
      tag + ': nothing on the door reads Skip, Guest or Continue (' + JSON.stringify(s.buttons) + ')');
    ok(s.geOn === false, tag + ': the graph editor is off');
    await pg.evaluate(() => { try { if (typeof geOpen === 'function') geOpen(); } catch (e) {} });
    await pg.waitForTimeout(150);
    ok(!(await state(pg)).geShown, tag + ': geOpen() does not open it');
    ok(!errs.length, tag + ': no page error ' + JSON.stringify(errs));
    await cx.close();
  }

  /* ---- a stranger who presses where the button was, and everywhere else ---- */
  {
    const cx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await cx.route(/^https?:/, r => {
      const u = new URL(r.request().url());
      if (r.request().resourceType() === 'document' && /\/atuned\.html$/.test(u.pathname))
        return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: HTML });
      return r.abort();
    });
    const pg = await cx.newPage();
    await pg.goto('https://atuned.world/atuned.html', { waitUntil: 'load' });
    /* press the corner at once, while the sheet still stands, then in the gap after it */
    await pg.mouse.click(1280 - 40, 28);
    await booted(pg);
    await pg.waitForTimeout(700);
    await pg.mouse.click(1280 - 40, 28);
    await pg.keyboard.press('Enter');
    await pg.waitForTimeout(400);
    const s = await state(pg);
    ok(!s.skipBtn && !s.devSkip, 'the corner press, on the real address: no flag is set');
    ok(s.loginOpen && s.loginShown, 'the corner press, on the real address: the door is still open');
    await cx.close();
  }

  /* ---- the build's own people: a file, localhost, 127.0.0.1, with the flag ---- */
  {
    const cx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const pg = await cx.newPage();
    await pg.goto('file://' + SRC + '?dev=1', { waitUntil: 'load' });
    await booted(pg); await pg.waitForTimeout(600);
    const s = await state(pg);
    ok(s.devSkip && !s.loginOpen, 'file with ?dev=1: the instrument is reached with no door');
    ok(s.geOn === true, 'file with ?dev=1: the flag still answers geOn, for the gates that use it');
    await cx.close();
    const cy = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const pq = await cy.newPage();
    await pq.goto('file://' + SRC, { waitUntil: 'load' });
    await booted(pq); await pq.waitForTimeout(600);
    const t = await state(pq);
    ok(!t.devSkip && t.loginOpen, 'file with no flag: the door is open as for anybody');
    await cy.close();
  }
  for (const url of ['http://localhost:8123/atuned.html?dev=1', 'http://127.0.0.1:8123/atuned.html?dev=1']) {
    const { cx, pg } = await open(browser, url);
    const s = await state(pg);
    ok(s.devSkip && !s.loginOpen, url.replace(/^http:\/\//, '').replace('/atuned.html', '') + ': ?dev=1 reaches the instrument');
    await cx.close();
  }
  {
    const { cx, pg } = await open(browser, 'http://localhost:8123/atuned.html');
    const s = await state(pg);
    ok(!s.devSkip && s.loginOpen, 'localhost with no flag: the door is open as for anybody');
    await cx.close();
  }

  /* ---- what the door looks like, 28 December: "it makes it feel like it was a record ... a disco" ---- */
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const { cx, pg } = await open(browser, 'https://atuned.world/atuned.html', w, h);
    const a = await pg.evaluate(() => {
      const card = document.querySelector('#login .login-card'), art = card.querySelector('.login-art'),
        form = card.querySelector('.ob-scroll'), paper = getComputedStyle(card).backgroundColor;
      const c = Array.from(art.querySelectorAll('circle')), seats = c.filter(x => getComputedStyle(x).fill === paper);
      const mid = e => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2; };
      return { circles: c.length, seats: seats.length, xs: seats.map(x => +x.getAttribute('cx')),
        dark: c.filter(x => { const m = getComputedStyle(x).fill.match(/[\d.]+/g); return m && +m[0] + +m[1] + +m[2] < 200; }).length,
        moving: art.getAnimations({ subtree: true }).length,
        off: [mid(art) - innerWidth / 2, mid(form) - innerWidth / 2],
        above: art.getBoundingClientRect().bottom <= form.getBoundingClientRect().top,
        wide: card.scrollWidth > innerWidth };
    });
    ok(a.circles === 8 && a.seats === 7, w + ': the door draws one circle and seven open rings, paper inside each (' + a.circles + ', ' + a.seats + ')');
    ok(a.dark === 0, w + ': no dark disc');
    ok(a.moving === 0, w + ': nothing on the circle moves at rest');
    ok(a.xs.length === 7 && a.xs.every(x => a.xs.some(y => Math.abs(x + y - 800) < 0.2)), w + ': the rings are mirrored left to right');
    ok(Math.abs(a.off[0]) < 1.5 && Math.abs(a.off[1]) < 1.5 && !a.wide, w + ': circle and form share the middle line, no sideways scroll ' + JSON.stringify(a.off));
    if (w < 640) ok(a.above, w + ': the circle stands above the form');
    await cx.close();
  }

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { fails.forEach(f => console.log('  FAILED  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(2); });
