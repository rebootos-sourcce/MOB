#!/usr/bin/env node
/* ============================================================
   THE RING IS THERE, HOWEVER SLOWLY THE APP ARRIVES. 24 December.

   env NODE_PATH=... node tests/ringspeed.js
   RINGSPEED_HTML=file   runs against another build, for checking the checker

   A tester on a Mac, in Chrome, Safari and Firefox: "the CQ ring loaded
   really slow, that they actually thought it was broken." Measured first, on
   the live file: it was these faults and neither was the drawing.

     the ring never came. The start up hands the face to the Story page at the
     end of its intro, and the intro is skipped when the start up runs past
     5.5 seconds, so on a slow connection or a slow machine nothing handed her
     over and the page stood with a hole where the ring goes, for good;
     and before that the screen was black. The boot sheet waits for the start
     up, but its figure left on time at 4.9 seconds, so the rest of the wait
     was a black stage.

   And a third, found by this gate: past eight seconds of arriving, the boot
   guard put "This build stopped while it was starting up" over a download that
   was going well (shell/guard.html, the watchdog).

   HOW THE WAIT IS MADE. The file is served up to the end of the guard's own
   block and then held, as tests/boot.js section 4 does, so "slow" is exact
   and does not depend on how busy the machine is. The rest is sent after
   HOLD_MS on the page's clock.

   THE BUDGETS. HOLE_MS is the one a person feels: how long the Story page may
   stand uncovered with no ring in it. Under 4x slowdown, on a gate machine
   itself seven times oversubscribed, the fix measured nought to 320 ms, and
   the budget leaves room for a slower one. LATE_MS is counted from data-boot
   reading ok, because the time before that is the connection's: 1.1 to 6.5
   seconds measured in the same conditions, nearly all of it the page's own
   first frames. On the old build both are never, so neither number is what
   separates the two. FIG_LIT is the lit share of the boot stage: the standing
   figure measured 11.8 percent or more, and the old build's black is nought.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const fs = require('fs'), http = require('http'), path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const ROOT = path.resolve(__dirname, '..');
const FILE = process.env.RINGSPEED_HTML ? path.resolve(process.env.RINGSPEED_HTML) : path.join(ROOT, 'source.html');
const HOLD_MS = 11500, LOOK_AT = [5600, 7000, 11000], FIG_LIT = 0.02, HOLE_MS = 1500, LATE_MS = 10000;

let PASS = 0; const FAILS = [];
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAILS.push(m); console.log('  FAIL  ' + m); } };

const buf = fs.readFileSync(FILE), txt = buf.toString('utf8');
const cut = (() => { const m = /window\.__bootOk\s*=\s*function/.exec(txt); if (!m) return -1;
  const i = txt.indexOf('</script>', m.index); return i < 0 ? -1 : Buffer.byteLength(txt.slice(0, i + 9), 'utf8'); })();
if (cut < 0) { console.log('  FAIL  the end of the guard\'s block is not in the build, so the held arrival cannot be made'); process.exit(1); }

let release = () => {};
const srv = http.createServer((q, r) => {
  const u = q.url.split('?')[0];
  if (u !== '/fast.html' && u !== '/held.html') { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  if (u === '/fast.html') return r.end(buf);
  r.write(buf.subarray(0, cut)); release = () => { release = () => {}; r.end(buf.subarray(cut)); };
});

/* what the page says about itself, sampled on its own frames: when the start
   up finished, when the sheet went, and when the face was first lit on Story.
   Lit is read off the canvas itself, never its markup. */
const WATCH = () => {
  const R = window.__ring = { ready: null, gone: null, lit: null, had: false };
  const c = document.createElement('canvas'); c.width = c.height = 24; const x = c.getContext('2d', { willReadFrequently: true });
  let last = 0;
  const f = () => { requestAnimationFrame(f); const n = performance.now(); if (n - last < 60) return; last = n;
    const b = document.getElementById('boot'); if (b) R.had = true;
    if (R.ready === null && document.documentElement.getAttribute('data-boot') === 'ok') R.ready = n;
    if (R.ready !== null && R.gone === null && !b) R.gone = n;
    const cv = document.getElementById('srcface');
    if (R.lit !== null || !cv || cv.hidden || !cv.closest('#stuni') || !(cv.clientWidth > 0) || !(cv.width > 1)) return;
    const s = Math.min(cv.width, cv.height); x.clearRect(0, 0, 24, 24); x.drawImage(cv, (cv.width - s) / 2, (cv.height - s) / 2, s, s, 0, 0, 24, 24);
    const D = x.getImageData(0, 0, 24, 24).data; let lit = 0;
    for (let i = 0; i < D.length; i += 4) if (Math.max(D[i], D[i + 1], D[i + 2]) > 28) lit++;
    if (lit >= 30) R.lit = n; };
  requestAnimationFrame(f);
};
/* the lit share of what is really on the screen, in the boot stage's own box */
async function stageLit(p) {
  const box = await p.evaluate(() => { const e = document.querySelector('#boot .intro-seed'); /* CHANGED 24 December, owner ruling: the intro replaces the boot figure; same assertion on the intro's waiting state */ if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.left, y: b.top, width: b.width, height: b.height }; });
  if (!box || !(box.width > 0 && box.height > 0)) return null;
  const shot = (await p.screenshot({ clip: box })).toString('base64');
  return p.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const D = x.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < D.length; i += 4) if (Math.max(D[i], D[i + 1], D[i + 2]) > 60) n++;
    return n / (D.length / 4); }, shot);
}
const at = (p, ms) => p.waitForFunction(t => performance.now() >= t, ms, { timeout: 60000, polling: 50 });

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const BASE = 'http://localhost:' + srv.address().port;
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const errs = [];
  async function page(o) {
    const cx = await browser.newContext({ viewport: { width: o.w, height: o.h }, reducedMotion: o.rm ? 'reduce' : 'no-preference', storageState: o.state });
    await cx.addInitScript(WATCH);
    const p = await cx.newPage(); p.cx = cx; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    if (o.cpu) { const s = await cx.newCDPSession(p); await s.send('Emulation.setCPUThrottlingRate', { rate: o.cpu }); }
    return p;
  }
  /* the face lit on Story, or the budget run out. The wait allows for a slow
     gate machine and the verdict is the page's own numbers. */
  async function landed(p, from) {
    await p.waitForFunction(() => window.__ring.ready !== null && window.__ring.gone !== null, null, { timeout: 90000 });
    await p.waitForFunction(b => window.__ring.lit !== null || performance.now() > Math.max(window.__ring.ready, window.__ring.gone) + b, LATE_MS + 500, { timeout: 60000 });
    return p.evaluate(() => { const cv = document.getElementById('srcface'); return Object.assign({ host: cv && cv.closest('#stuni') ? 'stuni' : 'nowhere', hidden: !cv || cv.hidden }, window.__ring); });
  }
  const verdict = (R, T) => {
    const never = 'it never came, the face is ' + (R.hidden ? 'hidden ' : '') + 'on ' + R.host;
    ok(R.lit !== null && R.lit - R.gone <= HOLE_MS, T + 'the Story page is never uncovered more than ' + HOLE_MS + ' ms with no ring in it: ' + (R.lit === null ? never : Math.max(0, Math.round(R.lit - R.gone)) + ' ms'));
    ok(R.lit !== null && R.lit - R.ready <= LATE_MS, T + 'the ring is lit within ' + LATE_MS + ' ms of the start up finishing: ' + (R.lit === null ? never : Math.round(R.lit - R.ready) + ' ms')); };

  /* a profile with a reading, saved the way the app saves one */
  let state;
  { const p = await page({ w: 1600, h: 1000 }); await p.goto(BASE + '/fast.html?dev=1');
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 });
    const r = await p.evaluate(() => { loadP(PEOPLE.findIndex(x => x.nm === 'Sofia')); const o = saveProfile(CURP); loadP(0); o.name = 'Ring gate'; pImport(JSON.stringify(o)); return pSave() && !computeSeen().unread; });
    ok(r === true, 'the tool first: a profile with a reading is saved to load from');
    state = await p.cx.storageState(); await p.cx.close(); }

  for (const [w, h] of [[1600, 1000], [390, 844]]) for (const who of ['empty', 'loaded']) {
    const T = w + ', ' + who + ', a slow arrival: ';
    console.log('\n' + T);
    const p = await page({ w, h, cpu: 4, state: who === 'loaded' ? state : undefined });
    await p.goto(BASE + '/held.html?dev=1', { waitUntil: 'commit' });
    for (const t of LOOK_AT) { await at(p, t); const s = await stageLit(p);
      ok(s !== null && s >= FIG_LIT, T + 'something is on the screen while it waits, ' + t + ' ms in: ' + (s === null ? 'no sheet' : (100 * s).toFixed(1) + ' percent of the stage lit')); }
    ok(await p.evaluate(() => !document.querySelector('[role=alert]')), T + 'nothing says the build stopped while it is still arriving');
    /* the figure's idle motion repaints on the thread the file is read on, and
       left running it put five seconds on the arrival it was covering */
    const run = await p.evaluate(() => { const b = document.getElementById('boot'); return b ? b.getAnimations({ subtree: true }).filter(a => a.playState === 'running').map(a => a.animationName) : null; });
    ok(run !== null && run.length === 0, T + 'the standing figure costs the arrival nothing, no animation running on the sheet: ' + JSON.stringify(run && [...new Set(run)].slice(0, 6)));
    await at(p, HOLD_MS);
    ok(await p.evaluate(() => window.__ring.ready === null && !!document.getElementById('boot')), T + 'the tool: nothing of the instrument had run and the sheet was still in the page');
    release(); verdict(await landed(p), T); await p.cx.close();
  }

  console.log('\nthe other starts with no intro');
  { const p = await page({ w: 1600, h: 1000 }); await p.goto(BASE + '/held.html?dev=1', { waitUntil: 'commit' });
    await at(p, 2500); await p.mouse.click(800, 500); await at(p, 3000); release(); verdict(await landed(p), 'a press while it was still arriving: '); await p.cx.close(); }
  { const p = await page({ w: 1600, h: 1000, rm: true }); await p.goto(BASE + '/fast.html?dev=1', { waitUntil: 'commit' }); verdict(await landed(p), 'reduced motion: '); await p.cx.close(); }

  { const p = await page({ w: 1600, h: 1000 }); const T = 'opened on another page, then Story: ';
    const go = async () => { await p.goto(BASE + '/fast.html?dev=1'); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 }); };
    await go(); const other = await p.evaluate(() => { const k = TABDEF.filter(d => d.k !== TAB.STORY)[1].k; setTab(k); return k; });
    await p.goto('about:blank'); await go();
    ok(await p.evaluate(k => S.tab === k && computeSeen().unread, other), T + 'the tool: it opened where it was left, with no reading');
    await p.evaluate(() => { window.__ring.lit = null; window.__went = performance.now(); setTab(TAB.STORY); render(); });
    await p.waitForFunction(b => window.__ring.lit !== null || performance.now() > window.__went + b, LATE_MS, { timeout: 60000 });
    const d = await p.evaluate(() => window.__ring.lit === null ? null : window.__ring.lit - window.__went);
    ok(d !== null && d <= HOLE_MS, T + 'the ring is lit within ' + HOLE_MS + ' ms: ' + (d === null ? 'it never came' : Math.round(d) + ' ms')); await p.cx.close(); }

  ok(errs.length === 0, 'no page errors: ' + JSON.stringify(errs.slice(0, 3)));
  await browser.close(); srv.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAILS.length + ' failed =====');
  if (FAILS.length) { console.log('FAILED:\n  ' + FAILS.join('\n  ')); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exit(1); });
