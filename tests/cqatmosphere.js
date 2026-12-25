#!/usr/bin/env node
/* ============================================================
   THE PERSON'S OWN ATMOSPHERE BEHIND CQ, on the Story and Journal pages. Owner, 24 December:
   "I asked for the atmosphere of the person's CQ to be added to the background of CQ several
   times, and it's still not there", and on the mock-up: "just make sure that the atmosphere
   element is at the very background, not overlaid on top of the other elements."

        node tests/cqatmosphere.js
        ATUNED_FILE=/path/to/other.html     runs it against another build, which is how each
                                            check is shown red on the build before this change

   WHAT IT HOLDS (Story and Journal; 1920, 1280 and 390 wide)
     A1  a person with a reading has lit atmosphere pixels and they reach the screen
     A2  the blank profile has none
     A3  it is the backmost thing in the centre panel: first child of #stage, under the zero
         plane of the panel's own stacking context, no sibling lower, and with its hit testing
         forced on, no point over the dial, a button or a line of text returns it
     A4  the dial is identical with the atmosphere forced off and on: the face canvas's own
         pixels, and the screen inside the disc and inside every white button
     A5  no pixel outside the centre panel's box changes with it, rail open and closed, and
         the page-wide wash is off on Story and Journal
     A6  no edge and no band: nothing lit on the canvas's outermost pixels, no step over 3 of
         255 between neighbouring screen pixels of the bare ground
     A7  two people with different readings read as different colours
     A8  reduced motion paints once per reading
     A9  the Field and Energy tabs never show it
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE_PATH = path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html'));
const FILE = 'file://' + FILE_PATH + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const SIZES = [[1920, 1080], [1280, 800], [390, 844]];
const PAGES = [['Story', 'STORY'], ['Journal', 'REFLECT']];

async function open(browser, W, H) {
  const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message)));
  await p.goto(FILE);
  try { await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 }); } catch (e) {}
  await p.waitForTimeout(500);
  p.cx = cx; return p;
}
async function show(p, who, tab) {
  await p.evaluate(([nm, t]) => { const i = nm === '@blank' ? 0 : PEOPLE.findIndex(x => x.nm === nm); if (i < 0) throw new Error('no one called ' + nm); loadP(i); render(); setTab(TAB[t]); render(); scrollTo(0, 0); }, [who, tab]);
  await p.waitForTimeout(2500);
}
const canvasRead = p => p.evaluate(() => {
  const c = document.getElementById('stair');
  if (!c) return { there: false, lit: 0, border: 0 };
  const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data;
  let lit = 0, border = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = d[(y * w + x) * 4 + 3]; if (a > 0) lit++; if (x === 0 || y === 0 || x === w - 1 || y === h - 1) border = Math.max(border, a); }
  return { there: true, lit, border, shown: getComputedStyle(c).display !== 'none', op: +getComputedStyle(c).opacity, url: c.toDataURL() };
});
/* off and on keep the same layer and change only its pixels: hiding the element changes how
   Chromium composites the face over it, a few levels of rounding that no colour behind causes */
const force = (p, off) => p.evaluate(o => { const c = document.getElementById('stair'); if (!c) return; const x = c.getContext('2d');
  if (o) { window.__air = x.getImageData(0, 0, c.width, c.height); x.clearRect(0, 0, c.width, c.height); } else x.putImageData(window.__air, 0, 0); }, off);
/* two screenshots compared in the page: every pixel that differs, and samples inside the boxes asked for */
async function compare(p, a, b, boxes) {
  return p.evaluate(async ([a, b, boxes]) => {
    const load = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return x.getImageData(0, 0, c.width, c.height); };
    const A = await load(a), B = await load(b), w = A.width, h = A.height;
    const st = document.getElementById('stage').getBoundingClientRect();
    let changed = 0, outside = 0, most = 0; const inBox = boxes.map(() => 0);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, d = Math.max(Math.abs(A.data[i] - B.data[i]), Math.abs(A.data[i + 1] - B.data[i + 1]), Math.abs(A.data[i + 2] - B.data[i + 2]));
      if (!d) continue; changed++; if (d > most) most = d;
      if (x < Math.floor(st.left) || y < Math.floor(st.top) || x >= Math.ceil(st.right) || y >= Math.ceil(st.bottom)) outside++;
      boxes.forEach((r, k) => { const dx = x + .5 - r.cx, dy = y + .5 - r.cy; if (dx * dx + dy * dy <= r.r * r.r) inBox[k]++; });
    }
    return { changed, outside, most, inBox };
  }, [a, b, boxes]);
}
/* the largest step between neighbouring pixels of the bare ground: the panel with everything in it hidden */
async function steps(p) {
  await p.evaluate(() => { document.getElementById('story').style.visibility = 'hidden'; });
  const shot = (await p.screenshot()).toString('base64');
  const r = await p.evaluate(async s => {
    const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0);
    const st = document.getElementById('stage').getBoundingClientRect();
    const x0 = Math.ceil(st.left) + 20, y0 = Math.ceil(st.top) + 20, w = Math.floor(Math.min(st.right, i.width) - 20) - x0, h = Math.floor(Math.min(st.bottom, i.height) - 20) - y0;
    const d = x.getImageData(x0, y0, w, h).data; let m = 0;
    for (let yy = 0; yy < h - 1; yy++) for (let xx = 0; xx < w - 1; xx++) for (let k = 0; k < 3; k++) { const at = (yy * w + xx) * 4 + k; m = Math.max(m, Math.abs(d[at] - d[at + 4]), Math.abs(d[at] - d[at + w * 4])); }
    return m;
  }, shot);
  await p.evaluate(() => { document.getElementById('story').style.visibility = ''; });
  return r;
}

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  for (const [W, H] of SIZES) {
    const p = await open(browser, W, H);
    for (const [nm, tab] of PAGES) {
      const T = W + ' ' + nm + ': ';
      console.log('\n=== ' + T);
      const means = {};
      for (const who of ['Sofia', 'Derek', 'Rosa']) {
        await show(p, who, tab);
        const c = await canvasRead(p);
        ok(c.there && c.shown && c.lit > 100, 'A1: ' + T + who + ' has atmosphere, ' + c.lit + ' lit pixels');
        const rail = await p.evaluate(() => document.body.classList.contains('lshut'));
        for (const shut of [rail, !rail]) {
          await p.evaluate(s => document.body.classList.toggle('lshut', s), shut); await p.waitForTimeout(1200);
          const geo = await p.evaluate(() => {
            const cv = document.getElementById('srcface'), st = document.getElementById('stage').getBoundingClientRect(), r = cv.getBoundingClientRect();
            const boxes = [{ cx: r.left + r.width / 2, cy: r.top + r.height / 2, r: Math.min(r.width, st.height) * .22 }];
            [...document.querySelectorAll('#stage button')].forEach(b => { const q = b.getBoundingClientRect(), m = /rgba?\(([^)]+)\)/.exec(getComputedStyle(b).backgroundColor), a = m ? m[1].split(',') : [];
              if (q.width >= 24 && q.height >= 24 && a.length && (a.length < 4 || +a[3] === 1) && getComputedStyle(b).visibility !== 'hidden') boxes.push({ cx: q.left + q.width / 2, cy: q.top + q.height / 2, r: Math.min(q.width, q.height) * .34 }); });
            return { boxes, face: cv.toDataURL() };
          });
          await force(p, true); await p.waitForTimeout(250);
          const off = (await p.screenshot()).toString('base64'), faceOff = await p.evaluate(() => document.getElementById('srcface').toDataURL());
          await force(p, false); await p.waitForTimeout(250);
          const on = (await p.screenshot()).toString('base64'), faceOn = await p.evaluate(() => document.getElementById('srcface').toDataURL());
          const d = await compare(p, off, on, geo.boxes);
          const R = who + (shut ? ', rail shut' : ', rail open');
          ok(c.there && d.changed > 2000, 'A1: ' + T + R + ', it reaches the screen: ' + d.changed + ' pixels differ, most by ' + d.most);
          ok(c.there && faceOff === faceOn && d.inBox.every(v => v === 0), 'A4: ' + T + R + ', the dial and ' + (geo.boxes.length - 1) + ' white buttons are identical with it off and on, ' + JSON.stringify(d.inBox));
          ok(c.there && d.outside === 0, 'A5: ' + T + R + ', nothing outside the centre panel changes, ' + d.outside + ' pixels');
        }
        await p.evaluate(s => document.body.classList.toggle('lshut', s), rail); await p.waitForTimeout(800);
        if (who === 'Sofia') {
          const back = await p.evaluate(() => {
            const c = document.getElementById('stair'), st = document.getElementById('stage'); if (!c) return { first: false };
            const kids = [...st.children].filter(e => e !== c && getComputedStyle(e).display !== 'none');
            const cz = +getComputedStyle(c).zIndex || 0, ss = getComputedStyle(st);
            const under = kids.filter(e => { const s = getComputedStyle(e); return (s.position !== 'static' && (+s.zIndex || 0) <= cz) || (s.position === 'static' && cz >= 0); }).map(e => e.id || e.className);
            const held = ss.isolation === 'isolate';
            c.style.pointerEvents = 'auto';
            const pts = [];
            const add = e => { const r = e.getBoundingClientRect(); if (r.width && r.height) for (const fx of [.25, .5, .75]) for (const fy of [.25, .5, .75]) pts.push([r.left + r.width * fx, r.top + r.height * fy]); };
            const cv = document.getElementById('srcface'); add(cv);
            st.querySelectorAll('button,textarea,h1,h2,h3,p,span,.st-hl').forEach(add);
            const hits = pts.filter(q => document.elementFromPoint(q[0], q[1]) === c).length;
            c.style.pointerEvents = '';
            return { first: st.firstElementChild === c, z: cz, held, under, hits, points: pts.length };
          });
          ok(back.first && back.z < 0 && back.held && back.under.length === 0 && back.hits === 0 && back.points >= 9, 'A3: ' + T + 'it is the backmost thing in the panel, ' + JSON.stringify(back));
          const wash = await p.evaluate(() => getComputedStyle(document.getElementById('bgaura')).display);
          ok(wash === 'none', 'A5: ' + T + 'the page-wide wash is off, display ' + wash);
          const max = await steps(p);
          ok(c.there && c.border <= 3 && max <= 3, 'A6: ' + T + 'no edge (outermost alpha ' + c.border + ') and no band (largest step ' + max + ')');
          const a0 = await p.evaluate(() => [typeof AIR !== 'undefined' && AIR ? AIR.paints : -1, (document.getElementById('stair') || { toDataURL: () => '' }).toDataURL()]);
          await p.waitForTimeout(1500);
          const a1 = await p.evaluate(() => [typeof AIR !== 'undefined' && AIR ? AIR.paints : -1, (document.getElementById('stair') || { toDataURL: () => '' }).toDataURL()]);
          ok(c.there && a0[0] > 0 && a0[0] === a1[0] && a0[1] === a1[1], 'A8: ' + T + 'reduced motion paints once and holds, ' + a0[0] + ' then ' + a1[0]);
        }
        means[who] = await p.evaluate(() => { const c = document.getElementById('stair'); if (!c) return [255, 255, 255];
          const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, op = +getComputedStyle(c).opacity, s = [0, 0, 0];
          for (let i = 0; i < d.length; i += 4) { const a = d[i + 3] / 255 * op; for (let k = 0; k < 3; k++) s[k] += d[i + k] * a + 255 * (1 - a); }
          return s.map(v => +(v / (d.length / 4)).toFixed(1)); });
      }
      const far = (a, b) => Math.max(...a.map((v, k) => Math.abs(v - b[k])));
      ok(far(means.Sofia, means.Derek) >= 3 && means.Sofia[2] - means.Sofia[0] > 3 && means.Rosa[2] - means.Rosa[0] > 3 && means.Derek[0] - means.Derek[2] > 1,
        'A7: ' + T + 'Sofia and Rosa read blue, Derek warm, ' + JSON.stringify(means));
      await show(p, '@blank', tab);
      const b = await canvasRead(p);
      ok(b.there && b.lit === 0, 'A2: ' + T + 'the blank profile has none, ' + b.lit + ' lit pixels');
    }
    for (const t of ['FIELD', 'ENERGY']) {
      await show(p, 'Sofia', t);
      const shown = await p.evaluate(() => { const c = document.getElementById('stair'); return c ? getComputedStyle(c).display : 'absent'; });
      ok(shown === 'none', 'A9: ' + W + ' ' + t + ': the atmosphere canvas is not shown, ' + shown);
    }
    ok(p.errs.length === 0, W + ': no page errors, ' + JSON.stringify(p.errs.slice(0, 3)));
    await p.cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  fails.forEach(f => console.log('  ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
