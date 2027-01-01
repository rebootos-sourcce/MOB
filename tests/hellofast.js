#!/usr/bin/env node
/* ============================================================
   THE HELLO IS NOT WAITED FOR. node tests/hellofast.js

   1 January, the owner pressed Talk and waited two to three seconds for
   hello: the sound was made after the press, whole, and a hello with a name
   in it was never kept for the next time. Real Chromium, the real press and
   the real player, with only the voice server stood in for and made slow.
   What was sent to it is what is counted.

        NODE_PATH=<playwright> node tests/hellofast.js
   ============================================================ */
'use strict';
const E = require('../engine.js');
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const BUILD = fs.readFileSync(path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')));
const FILE = 'http://localhost:9/source.html?dev=1';
const SLOW = 3000;
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const WAV = (() => { const k = 4000, b = Buffer.alloc(44 + k * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + k * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(k * 2, 40);
  for (let i = 0; i < k; i++) b.writeInt16LE(Math.round(Math.sin(i / 3) * 3000), 44 + i * 2); return b; })();
const isHello = t => E.cqHelloIs(t);
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] }));
  const errs = [];
  /* a person with a name, on the Story page, the voice server slow or refusing */
  async function visit(o) {
    o = o || {};
    const cx = o.cx || await browser.newContext({ viewport: { width: o.w || 1600, height: o.w ? 844 : 1000 }, hasTouch: !!o.w });
    const srv = cx.srv || (cx.srv = { mode: 'ok', got: [] });
    if (!o.cx) {
      await cx.route(/\.workers\.dev\//, async r => {
        const q = r.request(), h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
        if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h });
        if (!/\/voice\/synthesize$/.test(q.url())) return r.fulfill({ status: 404, headers: h, contentType: 'application/json', body: '{}' });
        const mode = srv.mode; srv.got.push(JSON.parse(q.postData()).text);
        if (mode === 'offline') return r.abort();
        if (mode !== 'ok') return r.fulfill({ status: +mode, headers: h, contentType: 'application/json', body: '{"error":"no"}' });
        await sleep(SLOW);
        return r.fulfill({ status: 200, headers: h, contentType: 'audio/wav', body: WAV }).catch(() => {});
      });
      await cx.route('http://localhost:9/**', r => r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: BUILD }));
      await cx.addInitScript(() => {
        localStorage.setItem('source.intro.seen', '1');
        /* this gate stands in for the server, so the early asks are let through (srcHelloFetch) */
        window.SRC_HELLO_STANDIN = true;
        /* a recogniser that starts and hears nothing */
        window.SpeechRecognition = window.webkitSpeechRecognition = function () {
          this.onaudiostart = null; this.start = () => setTimeout(() => { if (this.onstart) this.onstart(); if (this.onaudiostart) this.onaudiostart(); }, 20);
          this.stop = this.abort = () => setTimeout(() => { if (this.onend) this.onend(); }, 5); };
        const play = HTMLMediaElement.prototype.play;
        window.__heard = 0;
        HTMLMediaElement.prototype.play = function () {
          this.addEventListener('playing', () => { if (this.duration > 0.4 && !window.__heard) window.__heard = performance.now(); }, { once: true });
          return play.call(this); };
      });
    }
    const p = o.page || await cx.newPage(); p.cx = cx; p.srv = srv;
    if (!o.page) p.on('pageerror', e => errs.push(e.message));
    srv.got.length = 0;
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 });
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); CURP.who.first = 'Dana'; pSave(); cqNameSpend(); setTab(TAB.STORY); });
    await p.mouse.move(2, 2);
    await p.waitForTimeout(500);
    return p;
  }
  const hellos = p => p.srv.got.filter(isHello);
  const at = p => p.evaluate(() => { const r = document.querySelector('.st-glow').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  const enter = async p => { const c = await at(p); await p.mouse.move(c.x, c.y); await p.waitForTimeout(150); };
  const leave = async p => { await p.mouse.move(2, 2); await p.waitForTimeout(100); };
  /* a press with no pointer behind it, timed from the press to the first sound */
  const press = async p => {
    const marked = await p.evaluate(() => { window.__heard = 0; window.__t0 = performance.now(); const g = () => document.querySelector('.st-glow'); g().click(); return g().classList.contains('on'); });
    const ms = await p.waitForFunction(() => window.__heard && window.__heard - window.__t0, null, { timeout: 12000 }).then(h => h.jsonValue(), () => -1);
    return { marked, ms: Math.round(ms) };
  };
  const line = p => p.evaluate(() => SRC_HELLO);
  const status = p => p.evaluate(() => document.getElementById('status').textContent);
  /* SeaQ's screen carries no text: a line it could not say is the mute mark on Talk */
  const muted = p => p.evaluate(() => !!STV.mute);
  const spoken = p => p.waitForFunction(() => !SRC_VOICE.el && !SRC_VOICE.pendingAbort, null, { timeout: 12000 }).catch(() => {});

  console.log('\n=== nothing on load, one on the pointer, and the press joins it ===');
  let p = await visit();
  ok(p.srv.got.length === 0, 'nothing is asked of the voice on load: ' + JSON.stringify(p.srv.got));
  await enter(p);
  ok(p.srv.got.length === 1 && hellos(p).length === 1, 'the pointer on the circle asks for the hello, once: ' + JSON.stringify(p.srv.got));
  ok(!/Dana/.test(p.srv.got.join()), 'and the name is not sent');
  await leave(p); await enter(p); await p.waitForTimeout(700);
  ok(hellos(p).length === 1, 'a second pass over it asks nothing more');
  let r = await press(p);
  ok(r.marked, 'SeaQ is drawn listening in the press itself, before any sound');
  ok(hellos(p).filter(t => t === p.srv.got[0]).length === 1, 'the press under way joins that request and sends no second: ' + JSON.stringify(p.srv.got));
  ok(r.ms >= 0 && r.ms < SLOW - 500, 'and is heard sooner by the head start, ' + r.ms + ' ms of ' + SLOW);
  const first = await line(p);
  await spoken(p); await p.waitForTimeout(SLOW + 500);
  console.log('\n=== after it was heard, one more for next time ===');
  ok(hellos(p).length === 2, 'one more hello is fetched after it: ' + JSON.stringify(hellos(p)));
  const next = hellos(p)[1] || '';
  ok(next && next !== hellos(p)[0] && !/Dana/.test(next), 'a different line, without the name: ' + next);
  const store = await p.evaluate(() => JSON.stringify(Object.keys(localStorage).filter(k => k.indexOf('source.fixv2.') === 0).map(k => k)));
  ok((JSON.parse(store).length >= 3) && !/Dana/.test(store), 'both are kept on the device under no name: ' + store);

  console.log('\n=== the next visit ===');
  await visit({ cx: p.cx, page: p });
  const second = await line(p);
  ok(second !== first, 'not last visit\u2019s line: ' + second);
  ok(E.cqHelloSay(second, '') === next, 'the one that was fetched is picked');
  await enter(p);
  ok(hellos(p).length === 0, 'and the pointer asks nothing, it is already here: ' + JSON.stringify(hellos(p)));
  r = await press(p);
  ok(r.ms >= 0 && r.ms < 1200, 'heard at once, ' + r.ms + ' ms');
  ok(p.srv.got.indexOf(E.cqHelloSay(second, '')) < 0, 'with nothing sent for it');
  await p.cx.close();

  console.log('\n=== the keyboard, and a finger ===');
  p = await visit();
  await p.evaluate(() => { const g = document.querySelector('.st-glow'); g.focus(); });
  await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.activeElement.classList.contains('st-glow')) && hellos(p).length === 1, 'the keyboard arriving on the circle asks, once: ' + JSON.stringify(p.srv.got));
  await p.cx.close();
  p = await visit({ w: 390 });
  const c = await at(p); await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(SLOW + 800);
  ok(hellos(p).length >= 1 && hellos(p).filter(t => t === hellos(p)[0]).length === 1, 'a tap on a phone sends the hello once: ' + JSON.stringify(hellos(p)));
  await p.cx.close();

  console.log('\n=== only a line the app wrote ===');
  p = await visit();
  await p.evaluate(() => { const o = { pid: CURP.id, say: 'Hey. Last time you were on the boss thing.', ctx: { kind: 'friend', text: 'the boss thing', last: '' } }; srcThrOffer = () => o; });
  await enter(p); await p.waitForTimeout(400);
  ok(p.srv.got.length === 0, 'a thread as the first line is not fetched early: ' + JSON.stringify(p.srv.got));
  await p.cx.close();

  console.log('\n=== refused, and offline ===');
  for (const mode of ['429', '402', 'offline']) {
    p = await visit(); p.srv.mode = mode;
    const before = await status(p);
    await enter(p); await p.waitForTimeout(600);
    await leave(p); await enter(p); await p.waitForTimeout(400);
    ok(hellos(p).length === 1 && await status(p) === before && !(await muted(p)), mode + ': one early ask, and nothing said about it: ' + hellos(p).length);
    p.srv.got.length = 0;
    await p.evaluate(() => document.querySelector('.st-glow').click()); await p.waitForTimeout(1500);
    const want = mode === 'offline' ? 2 : 1;
    ok(hellos(p).length === want, mode + ': the press asks as it always has, ' + hellos(p).length + ' of ' + want);
    ok(await muted(p), mode + ': and the press shows it could not speak');
    await p.cx.close();
  }
  console.log('\n=== refused while the press is waiting on it ===');
  p = await visit(); p.srv.mode = '429';
  await p.evaluate(() => { const g = document.querySelector('.st-glow'); g.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); g.click(); });
  await p.waitForTimeout(1500);
  ok(hellos(p).length === 1 && await muted(p), 'one request, and the press shows the refusal: ' + hellos(p).length);
  await p.cx.close();

  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
