#!/usr/bin/env node
/* ============================================================
   THE STATUS PAGE FITS ONE SCREEN, 24 December. His words: "make sure all
   the stuff is above the fold right now ... I want to be able to see
   everything at a glance." Real Chromium, the real boards/status.json.

     1  at 1600 by 1000 every module row, every line of the owner's list and
        the strip end inside the window, nothing scrolls either way, and no
        name is cut short.
     2  at 390 by 844 the strip and every red row are in the first screen,
        nothing runs off the side, the groups keep the same order, and a
        press target is at least 40 tall.
     3  a row opens on hover, on keyboard focus and on a tap, its panel stays
        inside the window and off the next row on a wide screen, and Escape
        closes it.
     4  the page asks the network for nothing.

   The measure is trusted first: a board with sixty more rows must fail it.

     NODE_PATH=<playwright install> node tests/statuspagefit.js
   ============================================================ */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const {chromium} = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const S = require(path.join(ROOT, 'tools', 'status-page.js'));
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'boards', 'status.json'), 'utf8'));
let PASS = 0, FAIL = 0;
const ok = (c, why) => { if (c) PASS++; else { FAIL++; console.log('  FAIL ' + why); } };

const measure = () => {
  const box = e => { const r = e.getBoundingClientRect(); return {name: (e.querySelector('h3') || e).textContent, group: e.dataset.group || '', top: r.top, bottom: r.bottom, left: r.left, right: r.right, h: r.height}; };
  const all = q => [...document.querySelectorAll(q)];
  return {W: document.documentElement.clientWidth, H: innerHeight, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight,
    rows: all('.mod').map(box), asks: all('.ask').map(box), strip: box(document.querySelector('header')), buttons: all('.row').map(box),
    cut: all('h3').filter(e => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.closest('.row').clientHeight).map(e => e.textContent),
    clash: (k => { const out = []; for (let i = 0; i < k.length; i++) for (let j = i + 1; j < k.length; j++) { const a = k[i], b = k[j]; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) out.push(a.name + ' / ' + b.name); } return out; })(all('header>*>*').map(box).filter(x => x.h)),
    groups: all('.grp').map(e => ({k: e.className.replace('grp ', ''), top: e.getBoundingClientRect().top})).sort((a, b) => a.top - b.top).map(g => g.k)};
};
const outside = m => [...m.rows, ...m.asks, m.strip].filter(b => b.bottom > m.H || b.top < 0 || b.right > m.W || b.left < 0).map(b => b.name);

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'statuspagefit-'));
  const b = await chromium.launch({executablePath: process.env.CHROME || chromium.executablePath()});
  try {
    const write = (n, d) => { const f = path.join(dir, n); fs.writeFileSync(f, S.render(d, {build: 'abcdef0', when: '2026-12-24T12:00:00Z', steps: 28})); return 'file://' + f; };
    const url = write('status.html', data);
    const open = async (w, h, u, touch) => {
      const p = await b.newPage({viewport: {width: w, height: h}, hasTouch: !!touch, isMobile: !!touch});
      const asked = []; p.on('request', r => { if (!/^(file|data):/.test(r.url())) asked.push(r.url()); });
      await p.goto(u); await p.evaluate(() => document.fonts.ready);
      return {p, asked};
    };

    console.log('--- 0. the measure, against a board that is too long ---');
    const long = {...data, modules: data.modules.concat(Array.from({length: 60}, (_, i) => ({name: 'Extra row ' + i, status: 'partial', next: 'Nothing', who: 'team'})))};
    const bad = await open(1600, 1000, write('long.html', long));
    ok(outside(await bad.p.evaluate(measure)).length > 0, 'a board with sixty extra rows passed the fold measure, so it is not trusted');
    await bad.p.close();

    console.log('--- 1. 1600 by 1000, everything at once ---');
    const wide = await open(1600, 1000, url);
    let m = await wide.p.evaluate(measure);
    const front = data.modules.filter(x => x.status !== 'held');
    ok(m.rows.length === front.length, m.rows.length + ' rows for ' + front.length + ' modules');
    const late = m.rows.filter(r => r.bottom > m.H).map(r => r.name + ' ends at ' + Math.round(r.bottom));
    ok(late.length === 0, 'rows past the bottom of the window: ' + late.join(', '));
    ok(outside(m).length === 0, 'outside the window: ' + outside(m).join(', '));
    ok(m.sh <= m.H && m.sw <= m.W, 'the page scrolls at 1600 by 1000, ' + m.sw + ' by ' + m.sh);
    ok(m.cut.length === 0, 'names cut short: ' + m.cut.join(', '));
    ok(m.clash.length === 0, 'the strip draws over itself: ' + m.clash.join(', '));
    ok(m.rows.every(r => r.h <= 40), 'a row is taller than 40');
    console.log('  ' + m.rows.length + ' rows, page ' + m.sw + ' by ' + m.sh);

    console.log('--- 3a. hover, focus and Escape ---');
    const shown = () => wide.p.evaluate(() => [...document.querySelectorAll('.pop')].filter(e => getComputedStyle(e).display !== 'none').map(e => { const r = e.getBoundingClientRect(), a = e.closest('.grp').getBoundingClientRect(); return {id: e.id, inside: r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth, beside: r.left >= a.right - 14 || r.right <= a.left + 14}; }));
    const n = await wide.p.locator('.row').count();
    ok((await shown()).length === 0, 'a panel is open before anything is touched');
    const wrong = [];
    for (let i = 0; i < n; i++) {
      await wide.p.mouse.move(2, 2); /* off the last panel, which may lie over the next column */
      await wide.p.locator('.row').nth(i).hover();
      const s = await shown();
      if (!(s.length === 1 && s[0].inside && s[0].beside)) wrong.push('row ' + (i + 1) + ' ' + JSON.stringify(s));
    }
    ok(n > front.length && wrong.length === 0, n + ' rows, panels wrong on hover: ' + wrong.join(', '));
    await wide.p.mouse.move(2, 2);
    ok((await shown()).length === 0, 'a panel stays open after the pointer has left');
    await wide.p.locator('.mod .row').first().focus();
    ok((await shown()).length === 1, 'a row does not open on keyboard focus');
    await wide.p.keyboard.press('Escape');
    ok((await shown()).length === 0, 'Escape does not close the panel');
    ok(wide.asked.length === 0, 'the page asked for ' + wide.asked.join(', '));
    await wide.p.close();

    console.log('--- 2. 390 by 844, the strip and the red rows first ---');
    const ph = await open(390, 844, url, true);
    m = await ph.p.evaluate(measure);
    ok(m.sw <= 390, 'the page is ' + m.sw + ' wide at 390');
    ok(m.strip.top >= 0 && m.strip.bottom <= m.H, 'the strip is not in the first screen');
    ok(m.clash.length === 0, 'the strip draws over itself at 390: ' + m.clash.join(', '));
    const red = m.rows.filter(r => r.group === 'red');
    const wantRed = data.modules.filter(x => S.groupOf(x, data.updated) === 'red').length;
    ok(red.length === wantRed, red.length + ' red rows drawn for ' + wantRed);
    const low = red.filter(r => r.bottom > m.H).map(r => r.name + ' ends at ' + Math.round(r.bottom));
    ok(low.length === 0, 'red rows below the first screen: ' + low.join(', '));
    ok(m.cut.length === 0, 'names cut short at 390: ' + m.cut.join(', '));
    ok(m.buttons.every(r => r.h >= 40), 'a row is under 40 tall at 390');
    const order = ['red', 'you', 'building', 'partial', 'live', 'later'].filter(k => m.groups.includes(k));
    ok(m.groups.join() === order.join(), 'the groups read ' + m.groups.join(', '));
    await ph.p.locator('.mod .row').first().tap();
    const t = await ph.p.evaluate(() => { const e = [...document.querySelectorAll('.pop')].filter(x => getComputedStyle(x).display !== 'none'); const r = e[0] && e[0].getBoundingClientRect(); return {n: e.length, in: !!r && r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth}; });
    ok(t.n === 1 && t.in, 'a tap does not open one panel inside the window: ' + JSON.stringify(t));
    await ph.p.locator('.mod .row').first().tap();
    ok(await ph.p.evaluate(() => !document.querySelector('.mod.open,.ask.open')), 'a second tap does not close it');
    console.log('  ' + red.length + ' red rows, the last ends at ' + Math.round(Math.max(0, ...red.map(r => r.bottom))));
    await ph.p.close();
  } finally { await b.close(); fs.rmSync(dir, {recursive: true, force: true}); }
  console.log('\nstatuspagefit: ' + PASS + ' passed, ' + FAIL + ' failed');
  process.exit(FAIL ? 1 : 0);
})().catch(e => { console.log('  FAIL ' + e.stack); console.log('\nstatuspagefit: ' + PASS + ' passed, ' + (FAIL + 1) + ' failed'); process.exit(1); });
