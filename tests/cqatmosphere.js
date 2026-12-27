#!/usr/bin/env node
/* ============================================================
   THE PERSON'S ATMOSPHERE IS BEHIND EVERYTHING IN THE DIAL AND NOWHERE ELSE, on the Story and Journal pages.

   CHANGED 25 December, owner ruling: "I don't want the blue showing through at all. ... I said the haze,
   the atmosphere goes in the background. Period. Underneath the stars, underneath the center orb,
   underneath the gold ring, underneath all that. In the background. Like a nebula. As detail. Background.
   Not foreground. Not over the rest of the website." This gate held the 24 December page atmosphere
   (#stair, 171 checks on its stacking order). Stacking order was the wrong question: it passed while the
   eye saw a veil. It now asks what the eye sees: two screenshots, the cloud on and the cloud left out of
   the draw call (SrcFace.air, a switch for this gate).

        node tests/cqatmosphere.js
        ATUNED_FILE=/path/to/other.html     runs it against another build, which is how each
                                            check is shown red on the build before this change

   NAMED CHANGE, 27 December: the Journal's CQ is a 200px circle in the left rail. The probe distances follow
   the circle's size, the ground is the first painted one behind it, and on that circle the orb is read only
   on pixels it fills. No check and no limit moved.

   WHAT IT HOLDS (Story and Journal; 1920, 1280 and 390 wide; three people)
     E1  each star's core is at least as bright with the cloud on as off and within 4 of 255 (40 stars or more)
     E2  the centre orb the same (20 points or more)
     E3  the gold ring's line the same (20 points or more)
     E10 no pit and no halo: the cloud's light 6 to 14 px from a star is within 6 of 255 of its light in
         the star-free sky beside it, 16 to 24 px out. Added 25 December, after the first cut held E1 by
         punching a dark hole round every star
     E11 a star on the cloud keeps at least 85 per cent of the contrast it has on bare black, Sofia and Ana
     E4  the dark sky between the stars does change: the cloud is there, behind
     E5  every point outside the dial's ring is the plain page ground, rail open and shut
     E6  reduced motion holds it still
     E7  two different readings colour the sky differently
     E8  CHANGED 25 December: a profile with no reading has the resting cloud and claims no number. It had none,
         and he saw a bare black disc: "Where's the atmosphere in the back of CQ?"
     E12 after an example was loaded the last person's does not stay: the resting cloud, or none with the face parked
     E9  no page atmosphere canvas is left, and no page error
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
const SAME = 4;      // levels of 255 a foreground pixel may gain from the cloud; it may lose none

async function open(browser, W, H) {
  const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message)));
  await p.goto(FILE);
  try { await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }); } catch (e) {}
  await p.waitForTimeout(500);
  p.cx = cx; return p;
}
async function show(p, who, tab) {
  await p.evaluate(([nm, t]) => { const i = nm === '@blank' ? 0 : PEOPLE.findIndex(x => x.nm === nm); if (i < 0) throw new Error('no one called ' + nm); loadP(i); render(); setTab(TAB[t]); render(); scrollTo(0, 0); }, [who, tab]);
  await p.waitForTimeout(1500);
  if (who !== '@blank') await p.waitForFunction(() => { const f = SrcFace.fog(), r = computeSeen(), k = f.key.split('|'); return f.on && k[1] === (+r.CQ).toFixed(2) && k[2] === (+r.DQ).toFixed(2); }, null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(1500);
}
const air = (p, on) => p.evaluate(o => { if (SrcFace.air) SrcFace.air(o); }, on);
const shot = async p => (await p.screenshot()).toString('base64');
/* points outside the dial's ring, on bare ground: not on a control and not on a word */
const outsidePoints = p => p.evaluate(() => {
  const cv = document.getElementById('srcface'), b = cv.getBoundingClientRect(), m = SrcFace.rim(), st = document.getElementById('stage').getBoundingClientRect();
  const cx = b.left + b.width / 2, cy = b.top + b.height / 2, edge = (m.on ? m.r2 : m.rf) + 6, pts = [];
  const painted = e => { while (e && /rgba\(.*, 0\)$|transparent/.test(getComputedStyle(e).backgroundColor) && getComputedStyle(e).backgroundImage === 'none') e = e.parentElement; return e; };
  /* a divider is drawn as a line, not as the ground */
  const rules = [...document.body.querySelectorAll('*')].flatMap(e => { const c = getComputedStyle(e), q = e.getBoundingClientRect(); if (!q.width) return [];
    const thin = q.height <= 2 ? [[q.left, q.right, q.top]] : [];
    for (const side of ['::before', '::after']) { const p = getComputedStyle(e, side); if (p.content !== 'none' && parseFloat(p.height) <= 2) thin.push([q.left, q.right, q.top + q.height / 2, q.height / 2]); }
    return thin.concat([['borderTopWidth', q.top], ['borderBottomWidth', q.bottom]].filter(k => parseFloat(c[k[0]]) > 0).map(k => [q.left, q.right, k[1]])); });
  const bare = (x, y) => {
    if (rules.some(r => x >= r[0] - 2 && x <= r[1] + 2 && Math.abs(y - r[2]) <= (r[3] || 0) + 3)) return false; if (x < Math.max(2, st.left + 3) || y < Math.max(2, st.top + 3) || x > Math.min(innerWidth, st.right) - 3 || y > Math.min(innerHeight, st.bottom) - 3) return false;
    if (Math.hypot(x - cx, y - cy) < edge) return false;
    /* and on the same ground as the circle: another pane or a disc beside a small circle is not the cloud */
    for (const [dx, dy] of [[0, 0], [-3, 0], [3, 0], [0, -3], [0, 3]]) { const e = document.elementFromPoint(x + dx, y + dy); if (!e || painted(e) !== painted(cv) || e.closest('button,input,textarea') || [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) return false; }
    return true; };
  for (const d of [1, 14, 34, 70]) for (let k = 0; k < 36; k++) { const a = k / 36 * 6.2832, x = Math.round(cx + Math.cos(a) * (edge + d)), y = Math.round(cy + Math.sin(a) * (edge + d)); if (bare(x, y)) pts.push([x, y]); }
  /* the colour the page shows there: the stage's own, or the first painted one behind the circle. Since 25
     December the Journal's CQ is a small circle in the left rail and the stage paints nothing */
  let gr = 'rgba(0, 0, 0, 0)', e = cv;
  while (e && /rgba\(.*, 0\)$|transparent/.test(gr)) { e = e.parentElement; gr = e ? getComputedStyle(e).backgroundColor : 'rgb(255, 255, 255)'; }
  const ground = (gr.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
  return { pts, ground };
});
const pixels = (p, b64, pts) => p.evaluate(async ([s, pts]) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0);
  return pts.map(q => Array.from(x.getImageData(q[0], q[1], 1, 1).data).slice(0, 3)); }, [b64, pts]);
/* the two screenshots compared in the page */
const compare = (p, on, off) => p.evaluate(async ([a, b]) => {
  const load = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return x.getImageData(0, 0, c.width, c.height); };
  const A = await load(a), B = await load(b), w = A.width, h = A.height;
  const cv = document.getElementById('srcface'), r = cv.getBoundingClientRect(), m = SrcFace.rim(), dpr = cv.width / r.width;
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2, Rf = m.rf;
  const at = (x, y) => (Math.round(y) * w + Math.round(x)) * 4, seen = (x, y) => x >= 0 && y >= 0 && x < w - 1 && y < h - 1;
  const diff = (x, y) => { const i = at(x, y); return Math.max(Math.abs(A.data[i] - B.data[i]), Math.abs(A.data[i + 1] - B.data[i + 1]), Math.abs(A.data[i + 2] - B.data[i + 2])); };
  const signed = (x, y) => { const i = at(x, y); let lo = 999, hi = -999; for (let k = 0; k < 3; k++) { const v = A.data[i + k] - B.data[i + k]; lo = Math.min(lo, v); hi = Math.max(hi, v); } return [lo, hi]; };
  const tally = pts => { let lo = 999, hi = -999, k = 0; pts.forEach(t => { if (!seen(t[0], t[1])) return; const q = signed(t[0], t[1]); k++; lo = Math.min(lo, q[0]); hi = Math.max(hi, q[1]); }); return { n: k, lo: k ? lo : 0, hi: k ? hi : 0 }; };
  /* EVERY PROBE DISTANCE FOLLOWS THE CIRCLE. They were whole pixels measured on the big dial; on the 200px one
     (Rf 98) they reached off the face and no star was ever measured */
  const S = Rf < 120 ? Rf / 250 : 1;
  const stars = SrcFace.stars ? SrcFace.stars().map(s => [r.left + s.x / dpr, r.top + s.y / dpr]) : [];
  const core = m.core, orb = [];
  /* on the small circle the orb's lines are about a pixel, and a half covered pixel shows what is behind it, as it
     should. So it is walked finely there and only the pixels the orb itself fills are counted */
  for (let k = 0; k < 7; k++) { const a0 = core.rot + k * Math.PI * 2 / 7; for (let j = 0; j < (S < 1 ? 60 : 3); j++) { const t = S < 1 ? j * Math.PI / 30 : j - 1;
      const q = [cx + Math.cos(a0) * core.pr + Math.cos(a0 + t) * core.pr * .98, cy + Math.sin(a0) * core.pr + Math.sin(a0 + t) * core.pr * .98];
      if (S < 1) { const i = at(q[0], q[1]); if (Math.max(B.data[i], B.data[i + 1], B.data[i + 2]) < 250 || orb.some(o => at(o[0], o[1]) === i)) continue; }
      orb.push(q); } }
  /* the gold line itself: the radius that is gold at the most angles is the arc's; at each angle, its brightest pixel there.
     Not the law ticks inside it, which glow gold at a high CQ */
  const isGold = i => B.data[i] > 200 && B.data[i + 1] > 160 && B.data[i] - B.data[i + 2] > 40;
  let Ra = 0, most = 0;
  for (let d = .7; d < .97; d += .002) { let c = 0; for (let k = 0; k < 360; k += 2) { const an = k * Math.PI / 180, x = cx + Math.cos(an) * Rf * d, y = cy + Math.sin(an) * Rf * d; if (seen(x, y) && isGold(at(x, y))) c++; } if (c > most) { most = c; Ra = d; } }
  const ring = [];
  for (let k = 0; k < 360; k += 2) { const an = k * Math.PI / 180; let best = null, bv = 0;
    for (let d = Ra - .006; d <= Ra + .006; d += .002) { const x = cx + Math.cos(an) * Rf * d, y = cy + Math.sin(an) * Rf * d; if (!seen(x, y)) continue; const i = at(x, y), v = B.data[i] + B.data[i + 1];
      if (isGold(i) && v > bv) { bv = v; best = [x, y]; } }
    if (best) ring.push(best); }
  /* round each star: how much light the cloud adds near it, against how much it adds a little further out */
  const near = new Set(); stars.forEach(q => { const R5 = Math.max(2, Math.round(5 * S)); for (let dy = -R5; dy <= R5; dy++) for (let dx = -R5; dx <= R5; dx++) if (dx * dx + dy * dy <= R5 * R5) near.add(at(q[0] + dx, q[1] + dy)); });
  const med = a => { a.sort((x, y) => x - y); return a.length ? a[a.length >> 1] : 0; };
  const lit = i => (A.data[i] + A.data[i + 1] + A.data[i + 2] - B.data[i] - B.data[i + 1] - B.data[i + 2]) / 3;
  const lum = (D, i) => { const f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(D[i]) + .7152 * f(D[i + 1]) + .0722 * f(D[i + 2]); };
  /* one sample, or null where it is off the face, under the orb or the gold ring, or on another star */
  const sky1 = (q, an, d) => { const x = q[0] + Math.cos(an) * d, y = q[1] + Math.sin(an) * d, rr = Math.hypot(x - cx, y - cy); if (!seen(x, y) || rr > Rf * .76 || rr < core.pr * 2.3) return null; const i = at(x, y); return near.has(i) ? null : i; };
  let pit = 0, pitN = 0; const each = [];
  stars.forEach(q => { const diffs = [], sa = [], sb = [], far = [];
    /* opposite directions are taken together, so the cloud's own slope cancels and only a pit or a halo, which is round, is left */
    for (let k = 0; k < 16; k++) { const an = k * Math.PI / 16, I = [], O = [];
      for (const a of [an, an + Math.PI]) { for (const d of [7, 10, 13]) I.push(sky1(q, a, d * S)); for (const d of [17, 20, 23]) O.push(sky1(q, a, d * S)); }
      if (I.includes(null) || O.includes(null)) continue;
      const mean = v => v.reduce((s, i) => s + lit(i), 0) / v.length;
      diffs.push(mean(I) - mean(O)); I.forEach(i => { sa.push(lum(A.data, i)); sb.push(lum(B.data, i)); }); O.forEach(i => far.push(lit(i))); }
    if (diffs.length < 4) return;
    pit = Math.max(pit, Math.abs(med(diffs))); pitN++;
    let ca = 0, cb = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const i = at(q[0] + dx, q[1] + dy); ca = Math.max(ca, lum(A.data, i)); cb = Math.max(cb, lum(B.data, i)); }
    each.push({ cloud: med(far), ratio: ((ca + .05) / (med(sa) + .05)) / ((cb + .05) / (med(sb) + .05)) }); });
  each.sort((x, y) => y.cloud - x.cloud);
  const contrast = +med(each.slice(0, Math.ceil(each.length / 3)).map(e => e.ratio)).toFixed(3);
  let sky = 0, moved = 0; const sum = [0, 0, 0];
  for (let y = Math.ceil(cy - Rf); y < cy + Rf; y += 2) for (let x = Math.ceil(cx - Rf); x < cx + Rf; x += 2) { if (!seen(x, y)) continue; const d = Math.hypot(x - cx, y - cy) / Rf; if (d < .15 || d > .9) continue; const i = at(x, y);
    if (Math.max(B.data[i], B.data[i + 1], B.data[i + 2]) > 45) continue; sky++; if (diff(x, y) >= 4) moved++; for (let k = 0; k < 3; k++) sum[k] += A.data[i + k] - B.data[i + k]; }
  return { stars: tally(stars), orb: tally(orb), ring: tally(ring), pit: +pit.toFixed(1), pitN, contrast, sky, moved, tint: sum.map(v => +(v / Math.max(1, sky)).toFixed(2)) };
}, [on, off]);

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  for (const [W, H] of SIZES) {
    const p = await open(browser, W, H);
    for (const [nm, tab] of PAGES) {
      const T = W + ' ' + nm + ': ';
      console.log('\n=== ' + T);
      const tints = {};
      for (const who of ['Sofia', 'Ana', 'Derek', 'Rosa']) {
        await show(p, who, tab);
        await air(p, false); await p.waitForTimeout(250); const off = await shot(p);
        await air(p, true); await p.waitForTimeout(250); const on = await shot(p);
        const d = await compare(p, on, off), R = T + who + ', ';
        tints[who] = d.tint;
        const held = (q, k) => q.n >= k && q.lo >= 0 && q.hi <= SAME, say = q => q.n + ' points, the cloud adds ' + q.lo + ' to ' + q.hi;
        ok(held(d.stars, 40), 'E1: ' + R + 'star cores, ' + say(d.stars));
        ok(held(d.orb, 20), 'E2: ' + R + 'the centre orb, ' + say(d.orb));
        ok(held(d.ring, 20), 'E3: ' + R + 'the gold ring, ' + say(d.ring));
        ok(d.pitN >= 40 && d.pit <= 6, 'E10: ' + R + 'no pit and no halo round ' + d.pitN + ' stars, the worst differs from the sky beside it by ' + d.pit);
        if (who === 'Sofia' || who === 'Ana') ok(d.contrast >= .85, 'E11: ' + R + 'a star on the cloud keeps ' + d.contrast + ' of its contrast on bare black');
        ok(d.sky > 500 && d.moved >= d.sky * .10, 'E4: ' + R + 'the cloud is there behind them: ' + d.moved + ' of ' + d.sky + ' sampled dark sky pixels change');
        const rail = await p.evaluate(() => document.body.classList.contains('lshut'));
        for (const shut of [rail, !rail]) {
          await p.evaluate(s => document.body.classList.toggle('lshut', s), shut); await p.waitForTimeout(1200);
          const q = await outsidePoints(p), px = await pixels(p, await shot(p), q.pts);
          let worst = 0; px.forEach(v => v.forEach((c, k) => { worst = Math.max(worst, Math.abs(c - q.ground[k])); }));
          ok(q.ground.length === 3 && px.length >= 12 && worst <= 1, 'E5: ' + R + (shut ? 'rail shut, ' : 'rail open, ') + px.length + ' points outside the ring are the page ground ' + q.ground.join(',') + ', furthest ' + worst);
        }
        await p.evaluate(s => document.body.classList.toggle('lshut', s), rail); await p.waitForTimeout(800);
        if (who === 'Sofia') {
          const a = await p.evaluate(() => document.getElementById('srcface').toDataURL()); await p.waitForTimeout(1500);
          const b = await p.evaluate(() => document.getElementById('srcface').toDataURL());
          ok(a === b, 'E6: ' + T + 'reduced motion holds the dial still over 1.5 s');
        }
      }
      const far = (a, b) => Math.max(...a.map((v, k) => Math.abs(v - b[k])));
      ok(far(tints.Sofia, tints.Derek) >= 1 && tints.Sofia[2] > tints.Sofia[0], 'E7: ' + T + 'Sofia\'s sky leans blue and is not Derek\'s: ' + JSON.stringify(tints));
      /* E12: and after an example, on the same page: nothing of theirs stays on the dial */
      await show(p, 'Sofia', tab); const theirs = await p.evaluate(() => SrcFace.fog().key);
      await show(p, '@blank', tab);
      const kept = await p.evaluate(() => ({ key: SrcFace.fog().key, cq: SrcFace.fog().cq }));
      /* a fresh load: what a new person sees */
      const q = await open(browser, W, H); await show(q, '@blank', tab);
      await q.waitForFunction(() => SrcFace.fog().on && SrcFace.nebula().on, null, { timeout: 30000 }).catch(() => {});
      const blank = await q.evaluate(() => ({ on: SrcFace.fog().on && SrcFace.nebula().on, key: SrcFace.fog().key, cq: SrcFace.fog().cq })); await q.cx.close();
      ok(blank.on && blank.cq == null, 'E8: ' + T + 'the blank profile has the resting cloud and no number, ' + JSON.stringify(blank));
      ok(!!theirs && kept.cq == null && (!kept.key || kept.key === blank.key), 'E12: ' + T + 'switching to You drops the last person\'s cloud, ' + JSON.stringify([theirs, kept]));
    }
    const left = await p.evaluate(() => !!document.getElementById('stair'));
    ok(!left, 'E9: ' + W + ': no page atmosphere canvas is left');
    ok(p.errs.length === 0, 'E9: ' + W + ': no page errors, ' + JSON.stringify(p.errs.slice(0, 3)));
    await p.cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  fails.forEach(f => console.log('  ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
