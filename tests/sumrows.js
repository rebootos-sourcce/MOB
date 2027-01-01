/* ============================================================
   THE SUMMARY'S LEFT BARS ANSWER A PRESS. node tests/sumrows.js

   The owner, 1 January: "I'm on my summary page, and I'm clicking on the
   left-hand panel, and nothing's happening, and my right-hand column is doing
   nothing." Held on worked examples and on their own record: the panel is not
   blank on arrival, a press on any bar picks it and the panel says what it is
   and what it means, an old system's claim says whose it is, and the keyboard
   does the same.
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + (process.env.ATUNED_FILE || path.resolve(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; console.log((c ? '  ok    ' : '  FAIL  ') + m); if (!c) fails.push(m); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    console.log('\n=== ' + w + ' ===');
    const cx = await browser.newContext({ viewport: { width: w, height: h } });
    await cx.route(/^https?:/, r => r.abort());
    const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    const see = () => p.evaluate(() => { const i = document.getElementById('insight'), r = i && i.getBoundingClientRect();
      return { text: i ? i.innerText.replace(/\s+/g, ' ').trim() : '', shown: !!r && r.width > 0 && r.height > 100,
        on: [...document.querySelectorAll('#sumstackl .ss-bar[aria-pressed=true]')].map(b => b.getAttribute('data-tip-k')) }; });
    for (const who of [4, 1, 0]) {
      await p.evaluate(who => { if (typeof OB !== 'undefined' && OB.open) obClose(); loadP(who);
        if (!who) ['My boss shouted at me and I felt small and ashamed.'].forEach(x => { ST_TEXT = x; ST_PARSED = parseStory(x); stCommit(); });
        ST_TEXT = ''; insClear(); S.pin = null; setTab(TAB.SUMMARY); render(); }, who);
      await p.waitForTimeout(500);
      const name = await p.evaluate(() => CURP.name || 'their own');
      const keys = await p.$$eval('#sumstackl .ss-bar', a => a.map(b => b.getAttribute('data-tip-k')));
      let s = await see();
      if (w > 700) ok(s.shown && s.text.length > 60 && s.on.length === 1, name + ': on arrival the panel says something, and the bar it reads is marked: ' + s.on + ' | ' + s.text.slice(0, 70));
      const bad = [];
      for (const k of keys) {
        await p.evaluate(k => [...document.querySelectorAll('#sumstackl .ss-bar')].find(b => b.getAttribute('data-tip-k') === k).click(), k);
        await p.waitForTimeout(120); s = await see();
        const claim = /Sun|Moon|Rising|Life path|Expression|Soul|gate|Gene|Profile|Year/.test(k);
        const named = s.text.indexOf(k) >= 0 || /archetype|Domain/.test(k);
        if (!(s.text.length > 60 && named && (!claim || /says|claims|Not read/.test(s.text)))) bad.push(k + ': ' + s.text.slice(0, 80));
      }
      ok(keys.length > 0 && !bad.length, name + ': every one of the ' + keys.length + ' bars answers a press: ' + bad.join(' | '));
      if (keys.length > 2) {
        await p.focus('#sumstackl .ss-bar:nth-child(3)').catch(() => {});
        await p.keyboard.press('Enter'); await p.waitForTimeout(150); s = await see();
        ok(s.on.join() === keys[2] && s.text.indexOf(keys[2]) >= 0, name + ': Enter picks a bar too: ' + s.on);
      }
    }
    ok(!errs.length, 'no page errors ' + errs.join(' | '));
    await cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
