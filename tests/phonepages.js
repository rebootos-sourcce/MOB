#!/usr/bin/env node
/* ============================================================
   EVERY PAGE, ON A PHONE. 25 December. node tests/phonepages.js
   Real Chromium at 390 by 844 with touch, from the repo root.
   ATUNED_FILE=path  runs against another build, for checking the checker.
   LOG=1             prints what each page holds

   tests/phone390.js and tests/phoneout.js hold named faults. This walks every
   page the app has, read off TAB at run time, with a read person and with a
   person who has entered nothing, and holds on each one:
     DRAWN    the page is open and something is drawn on it
     WIDTH    the page does not scroll sideways, and no words run off an edge
              or are cut, unless the box they are in scrolls that way
     PRESS    every control can be reached, and a press on its middle lands on
              it and not on something over it. Where finger sized targets lie
              over each other the press itself is made and what opened is read
     SIZE     nothing pressed is smaller than 24 by 24, but for a word inside a
              sentence, which is as tall as its line
     QUIET    no page error and no console error
   and the faults this walk found on trunk at c97195ffa, each red there:
     IMPRINTS the patterns to release have height and Release now is whole
     STATIONS a press on the middle of each Compass station opens that station
     DOTS     a click on each dot of the Compass card turns to its own page
     MARK     the failure mark leaves the profile button's middle to it
     ROWS     a Knowledge base row is 44 tall
   THE METER FIRST: a control is covered, words are pushed off the edge and a
   button is shrunk on purpose, and each has to be reported.
   What it does not say: whether a page looks right. That is a person's.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { FULL_SIGHT } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let P = 0, F = 0; const ok = (c, m) => { if (c) P++; else F++; console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const say = a => a.length ? a.length + ': ' + a.slice(0, 6).join(' ; ') : 'none';

/* runs in the page */
const WALK = () => {
  const vis = e => { if (!e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false; const q = e.getBoundingClientRect(); return q.width > 1 && q.height > 1; };
  const name = e => (e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className).split(' ')[0]) + ' ' + (e.innerText || e.getAttribute('aria-label') || '').slice(0, 26).replace(/\s+/g, ' ');
  const scrolls = (a, x) => { const s = getComputedStyle(a)[x ? 'overflowX' : 'overflowY']; return (s === 'auto' || s === 'scroll') && (x ? a.scrollWidth > a.clientWidth + 1 : a.scrollHeight > a.clientHeight + 1); };
  /* folded away: a box above it that does not scroll has shut it out in height */
  const folded = e => { const q = e.getBoundingClientRect(), y = q.top + q.height / 2;
    for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { if (scrolls(a, false) && a.clientHeight > 8) return false;
      const s = getComputedStyle(a).overflowY; if (s !== 'visible') { const R = a.getBoundingClientRect(); if (y > R.bottom || y < R.top) return a; } } return false; };
  const out = { wide: document.documentElement.scrollWidth, off: [], cut: [], cover: [], small: [], n: 0, words: 0 };
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = tw.nextNode())) {
    const e = n.parentElement; if (!n.data.trim() || !e || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.tagName) || !vis(e) || folded(e)) continue;
    const g = document.createRange(); g.selectNodeContents(n); const q = g.getBoundingClientRect(); if (q.width < 2) continue; out.words++;
    let a = e, side = false;
    for (; a && a !== document.documentElement; a = a.parentElement) {
      if (scrolls(a, true)) { side = true; break; }
      const s = getComputedStyle(a); if (s.overflowX === 'visible' || s.textOverflow === 'ellipsis') continue;
      const R = a.getBoundingClientRect(); if (R.width > 4 && (q.right > R.right + 1.5 || q.left < R.left - 1.5)) { out.cut.push(name(e)); side = true; break; } }
    if (!side && (q.left < -1 || q.right > innerWidth + 1)) out.off.push(name(e) + ' ' + Math.round(q.left) + ' to ' + Math.round(q.right)); }
  for (const e of document.querySelectorAll('button,a[href],input,select,textarea,[role=button],[role=switch],[role=tab]')) {
    if (!vis(e) || e.disabled || e.type === 'hidden' || e.type === 'file' || folded(e)) continue;
    e.scrollIntoView({ block: 'center', inline: 'center' }); out.n++;
    const q = e.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2;
    if (!e.ownerSVGElement && getComputedStyle(e).display !== 'inline' && (q.width < 23.5 || q.height < 23.5)) { const l = e.closest('label'), L = l && l.getBoundingClientRect(); if (!(L && L.height >= 24)) out.small.push(name(e) + ' ' + Math.round(q.width) + 'x' + Math.round(q.height)); }
    if (e.matches('.cb-hit,.cp-dot') || e.ownerSVGElement) continue;   /* lie over each other: pressed below, or a drawn shape whose middle may be a hole */
    if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) { out.cover.push('off the screen, ' + name(e)); continue; }
    const t = document.elementFromPoint(x, y), l = e.closest('label') || (e.id && document.querySelector('label[for="' + e.id + '"]'));
    if (!t || !(e.contains(t) || t.contains(e) || (l && l.contains(t)))) out.cover.push(name(e) + ' under ' + (t ? name(t) : 'nothing')); }
  scrollTo(0, 0); return out; };

(async () => {
  const b = require('./net.js').guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' }); await c.addInitScript(FULL_SIGHT);
  const p = await c.newPage(); p.setDefaultTimeout(120000); let errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load|favicon/.test(m.text())) errs.push(m.text().slice(0, 160)); });
  await p.goto(FILE, { waitUntil: 'load' }); await p.waitForFunction(() => typeof isBooted === 'function' && isBooted(), null, { timeout: 120000 }); await p.waitForTimeout(800);
  const go = async (who, k) => { await p.evaluate(([w, k]) => { try { obClose(); } catch (e) {} const i = w ? PEOPLE.findIndex(x => x.nm === w) : 0; if (S.who !== i) loadP(i); setTab(k); render(); scrollTo(0, 0); }, [who, k]); await p.waitForTimeout(900); };
  const TAB = await p.evaluate(() => Object.assign({}, TAB));

  console.log('\n=== the meter ===');
  await go('Sofia', TAB.SETTINGS);
  const m = await p.evaluate(W => { const d = document.createElement('div'); d.id = 'zz'; d.style.cssText = 'position:absolute;top:0;left:0;z-index:99999;width:390px';
    d.innerHTML = '<button id="zzc" style="width:60px;height:44px">Covered</button><b style="position:absolute;left:0;top:0;width:60px;height:44px;background:red"></b><button id="zzs" style="width:18px;height:18px;margin-left:80px"></button><span id="zzo" style="position:absolute;left:360px;white-space:nowrap">words off the edge</span>';
    document.body.appendChild(d); const r = eval('(' + W + ')')(); d.remove(); return r; }, WALK.toString());
  ok(m.cover.some(x => /#zzc/.test(x)) && m.small.some(x => /#zzs/.test(x)) && (m.off.concat(m.cut).some(x => /#zzo/.test(x)) || m.wide > 390), 'a covered button, a small one and words off the edge are each reported');

  for (const who of ['Sofia', '']) { console.log('\n=== ' + (who || 'nothing entered') + ' ===');
    const seen = {};
    for (const [nm, k] of Object.entries(TAB)) {
      errs = []; await go(who, k); const at = await p.evaluate(() => S.tab + (document.body.classList.contains('st-full') ? ' full' : '')); if (seen[at]) continue; seen[at] = 1;
      const r = await p.evaluate(WALK), T = nm + ': ';
      if (process.env.LOG) console.log(JSON.stringify([nm, r.n, r.words, await p.evaluate(() => FM.on ? FM.msg : '')]));
      ok(r.words > 0 && r.n > 0, T + 'DRAWN, ' + r.words + ' pieces of text and ' + r.n + ' controls');
      ok(r.wide <= 390 && !r.off.length && !r.cut.length, T + 'WIDTH, ' + r.wide + ', off the edge ' + say(r.off) + ', cut ' + say(r.cut));
      ok(!r.cover.length, T + 'PRESS, covered ' + say(r.cover));
      ok(!r.small.length, T + 'SIZE, under 24 ' + say(r.small));
      ok(!errs.length, T + 'QUIET, ' + say(errs)); } }

  console.log('\n=== found on the walk ===');
  await go('Sofia', TAB.IMPRINTS);
  const im = await p.evaluate(() => { const R = s => { const e = document.querySelector(s); return e && e.getBoundingClientRect(); }, c = R('#strel'), l = R('#strel .st-rlmid'), a = R('#strel .st-rings'), g = R('#strel .st-go');
    return { n: document.querySelectorAll('#strel .r11-x').length, list: l && Math.round(l.height), all: a && Math.round(a.height), go: g && Math.round(g.height), past: g && c && Math.round(g.bottom - c.bottom) }; });
  ok(im.n > 0 && im.list >= im.all && im.all > 0, 'IMPRINTS: the patterns to release are all shown, ' + JSON.stringify(im));
  ok(im.go >= 44 && im.past <= 0, 'IMPRINTS: Release is whole inside its card, ' + JSON.stringify(im));
  await go('Sofia', TAB.COMPASS);
  const tap = async (sel, mouse) => { const q = await p.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel); if (mouse) await p.mouse.click(q[0], q[1]); else await p.touchscreen.tap(q[0], q[1]); await p.waitForTimeout(120); };
  const st = await p.evaluate(() => [...document.querySelectorAll('.cb-hit[data-cs]')].map(e => +e.getAttribute('data-cs'))), miss = [];
  for (const i of st) { await tap('.cb-hit[data-cs="' + i + '"]'); const g = await p.evaluate(() => CONE.circle ? 'circle ' + CONE.circle : CONE.cs); if (g !== i) miss.push((i + 1) + ' opened ' + (typeof g === 'number' ? g + 1 : g)); }
  ok(st.length > 0 && !miss.length, 'STATIONS: each of the ' + st.length + ' opens itself, wrong ' + say(miss));
  const ci = await p.evaluate(() => [...document.querySelectorAll('.cb-hit[data-circ]')].map(e => +e.getAttribute('data-circ'))), cm = [];
  for (const i of ci) { await tap('.cb-hit[data-circ="' + i + '"]'); const g = await p.evaluate(() => CONE.circle); if (g !== i) cm.push(i + ' opened ' + g); }
  ok(ci.length > 0 && !cm.length, 'STATIONS: and each of the ' + ci.length + ' circles, wrong ' + say(cm));
  await tap('.cb-hit[data-cs="4"]');
  const dn = await p.evaluate(() => document.querySelectorAll('#cpdots .cp-dot').length), dm = [];
  for (let i = dn - 1; i >= 0; i--) { await tap('#cpdots [data-pt="' + i + '"]', 1); const g = await p.evaluate(() => CONE.csPg); if (g !== i) dm.push((i + 1) + ' opened ' + (g + 1)); }
  ok(dn > 1 && !dm.length, 'DOTS: each of the ' + dn + ' turns to its own page, wrong ' + say(dm));
  await go('Sofia', TAB.KNOW);
  const kb = await p.evaluate(() => [...document.querySelectorAll('.kbx-r1,.kbx-sh')].map(e => Math.round(e.getBoundingClientRect().height)).filter(h => h > 0));
  ok(kb.length > 0 && Math.min(...kb) >= 44, 'ROWS: ' + kb.length + ' rows, the shortest ' + Math.min(...kb));
  const mk = await p.evaluate(() => { scrollTo(0, 0); CTL.el = null; CTL.at = 0; fmShow('Not saved, for the gate.', ''); const e = document.getElementById('profbtn'), r = e.getBoundingClientRect(), m = document.getElementById('failmark'), q = m.getBoundingClientRect();
    const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2), u = document.elementFromPoint(q.left + 22, q.top + 22); const o = { prof: !!t && e.contains(t), mark: !!u && m.contains(u), w: q.width }; fmClear(); return o; });
  ok(mk.prof && mk.mark && mk.w >= 44, 'MARK: a failure can be opened and the profile button still pressed, ' + JSON.stringify(mk));
  await b.close(); console.log('\n===== phonepages: ' + P + ' passed, ' + F + ' failed =====\n'); process.exit(F ? 1 : 0);
})().catch(e => { console.log('  FAIL  the gate stopped: ' + e.message); process.exit(1); });
