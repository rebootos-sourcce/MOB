#!/usr/bin/env node
/* ============================================================
   NOTHING ON THE FUNNEL SITS ON ANYTHING ELSE. node tests/funnelfit.js

   26 December, read off the published files: the slide dots sat on the Tiers
   and Privacy links, "Before you start" was printed over the wordmark, the
   wordmark's two dots floated clear of its u on the three legal pages, and on
   a phone the figure was drawn through the arrows. Every one passed every
   gate. Real Chromium, the built pages in funnel/dist, nothing on the network.

        NODE_PATH=<playwright> node tests/funnelfit.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const DIST = path.resolve(process.env.FUNNEL_DIST || path.join(__dirname, '..', 'funnel', 'dist'));
const url = f => 'file://' + path.join(DIST, f);
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  for (const [W, H] of [[1440, 900], [1280, 720], [390, 844]]) {
    console.log('\n=== ' + W + 'x' + H + ' ===');
    const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
    const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));

    await p.goto(url('atuned-funnel.html'), { waitUntil: 'load' });
    for (let s = 1; s <= 6; s++) {
      await p.waitForTimeout(900);
      const r = await p.evaluate(() => {
        const seen = e => e && getComputedStyle(e).visibility !== 'hidden' && e.getBoundingClientRect().width > 0;
        const box = e => e.getBoundingClientRect();
        const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
        const links = [...document.querySelectorAll('footer.hint nav a')].filter(seen);
        const dots = [...document.querySelectorAll('#stageFunnel .progress .dot')].filter(seen);
        const on = dots.filter(d => links.some(a => hit(box(d), box(a)))).length;
        const ctl = [...document.querySelectorAll('.nav-btn, .primary-cta, #stageFunnel .progress .dot')].filter(seen);
        const art = document.querySelector('[data-scene].active .scene-visual');
        const top = Math.min(...[...dots, ...document.querySelectorAll('.edge-nav .nav-btn, .primary-cta')].filter(seen).map(e => box(e).top));
        return { at: document.querySelector('[data-scene].active').dataset.scene, on, links: links.length,
          art: Math.round(box(art).bottom), top: Math.round(top), h: Math.round(box(art).height), ctl: ctl.length };
      });
      ok(r.on === 0 && r.links >= 5, 'slide ' + r.at + ': no dot sits on a footer link (' + r.on + ' of ' + r.links + ')');
      if (W < 880) ok(r.art <= r.top && r.h > 80, 'slide ' + r.at + ': the art ends above the controls (' + r.art + ' over ' + r.top + ', ' + r.h + ' tall)');
      if (s < 6) await p.evaluate(() => document.getElementById('nextBtn').click());
    }

    await p.goto(url('atuned-quiz.html'), { waitUntil: 'load' }); await p.waitForTimeout(900);
    const q = await p.evaluate(() => {
      const a = document.querySelector('#intro .wm').getBoundingClientRect(), b = document.querySelector('#intro .intro-head');
      const g = document.createRange(); g.selectNodeContents(b); const t = g.getBoundingClientRect();
      return { hit: a.left < t.right && t.left < a.right && a.top < t.bottom && t.top < a.bottom, wm: Math.round(a.bottom), head: Math.round(t.top) };
    });
    ok(!q.hit, 'the quiz: "Before you start" is clear of the wordmark (wordmark ends ' + q.wm + ', title starts ' + q.head + ')');

    for (const f of ['privacy.html', 'terms.html', 'consumer-health-data.html']) {
      await p.goto(url(f), { waitUntil: 'load' });
      const d = await p.evaluate(() => { const u = document.querySelector('.wm .um'), s = getComputedStyle(u, '::before'), fs = parseFloat(getComputedStyle(u).fontSize);
        return parseFloat(s.top) / fs; });
      ok(d >= 0 && d < 0.3, f + ': the wordmark dots sit on the u (' + d.toFixed(2) + ' of the type size down)');
    }
    await p.goto(url('atuned-about.html'), { waitUntil: 'load' });
    ok(await p.evaluate(() => [...document.querySelectorAll('a')].every(a => getComputedStyle(a).color !== 'rgb(0, 0, 238)')), 'about: no link is left the browser\'s dark blue');
    ok(!errs.length, 'no page errors: ' + errs.join(' | '));
    await cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})();
