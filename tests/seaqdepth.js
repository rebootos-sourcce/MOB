#!/usr/bin/env node
/* ============================================================
   SEAQ'S CIRCLE HAS DEPTH, 31 December. His words: "a galaxy that you're looking into? Or a universe? Very
   subtle. Very subtle." and "when you look at it that there's something there, that there's an intelligence
   there that's, mm, it's me." THE CIRCLE HAS DEPTH in ui/srcface.js.

        node tests/seaqdepth.js
        ATUNED_FILE=/path/to/other.html     runs it against another build, which is how it is shown red

   D1  far and middle stars are at most half the size and a third of the light of the smallest real point, the near
      ones at most three quarters and half (his second ruling, "way more depth")
  D2  none is on a ring or a real point, and none reads the data (the same strength for two people)
  D11 back to front: ground, the person's cloud, the galaxy, the stars, then the data; a ring stays as clear,
      and the cloud's colour still tells a low, a middle and a high reading apart with the galaxy over it
  D3  no pixel outside the circle changes
   D4  the 108 points do not move and, with the gold arc, look the same with it on and off
   D5  reduced motion: one still frame, nothing leans, nothing drifts
   D6  only the SeaQ circle at 120 px and up: not another host, not a little one
   D7  left alone it looks every 12 to 25 s, never on a beat, at a real heavy point
   D8  it leans after a rest and not a twitch, lets go slowly, and stays inside its drift
   D9  thinking draws it in and quiets it; nothing wakes the beat or the trace
   D10 cost
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };

async function open(browser, o, who, clock) {
  const cx = await browser.newContext(Object.assign({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }, o));
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message)));
  if (clock) await p.clock.install();
  await p.goto(FILE);
  try { await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }); } catch (e) {}
  const wait = ms => clock ? p.clock.runFor(ms) : p.waitForTimeout(ms);
  await wait(800);
  await p.evaluate(nm => { loadP(PEOPLE.findIndex(x => x.nm === nm)); render(); setTab(TAB.STORY); render(); scrollTo(0, 0); }, who || 'Sofia');
  await wait(clock ? 1000 : 4000);
  p.cx = cx; return p;
}
const has = p => p.evaluate(() => typeof SrcFace.depth === 'function');
const D = p => p.evaluate(() => SrcFace.depth());
const centre = p => p.evaluate(() => { const b = document.getElementById('srcface').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, rf: SrcFace.rim().rf }; });
/* the same still frame painted with the depth on and off, compared on the canvas's own pixels */
const still = p => p.evaluate(() => {
  const cv = document.getElementById('srcface'), g = cv.getContext('2d'), W = cv.width, H = cv.height;
  const take = v => { SrcFace.depth(v); SrcFace.depth(v); return g.getImageData(0, 0, W, H).data; };
  const pts0 = (take(false), SrcFace.stars()), B = take(false);
  const A = take(true), d = SrcFace.depth(), pts = SrcFace.stars(), m = SrcFace.rim(), dpr = d.dpr;
  const cx = W / 2, cy = H / 2, Rf = m.rf * dpr;
  const max = (X, x, y) => { let v = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const k = ((Math.round(y) + j) * W + Math.round(x) + i) * 4; v = Math.max(v, X[k], X[k + 1], X[k + 2]); } return v; };
  const delta = (x, y) => { const k = (Math.floor(y) * W + Math.floor(x)) * 4; return Math.max(Math.abs(A[k] - B[k]), Math.abs(A[k + 1] - B[k + 1]), Math.abs(A[k + 2] - B[k + 2])); };
  let outside = 0, changed = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = (y * W + x) * 4; if (A[k] === B[k] && A[k + 1] === B[k + 1] && A[k + 2] === B[k + 2] && A[k + 3] === B[k + 3]) continue;
    if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) > Rf + 1) outside++; else changed++; }
  const lit = d.stars.filter(s => s.a > 0.004);
  const faint = Math.min(...pts.map(q => max(B, q.x, q.y)));
  /* the stars' own light, measured with the galaxy left out so it is not counted as theirs */
  SrcFace.depth({ galaxy: false }); SrcFace.depth(true); const C = g.getImageData(0, 0, W, H).data, sd = SrcFace.depth(); SrcFace.depth({ galaxy: true });
  const only = s => { const k = (Math.floor(s.y) * W + Math.floor(s.x)) * 4; return Math.max(C[k] - B[k], C[k + 1] - B[k + 1], C[k + 2] - B[k + 2]); };
  const light = ls => { const v = sd.stars.filter(s => s.a > 0.004 && ls.includes(s.l)).map(only).sort((a, b) => a - b); return v[Math.floor(v.length * 0.99)]; };
  const size = ls => Math.max(...lit.filter(s => ls.includes(s.l)).map(s => 2 * s.r));
  const ringR = [0, 1, 2, 3, 4, 5, 6].map(i => m.rf * dpr * 0.8 * (i + 1.6) / 8);
  const onRing = lit.filter(s => ringR.some(r => Math.abs(Math.hypot(s.x - cx, s.y - cy) - r) < s.r + 1)).length;
  /* a real point's contrast against the sky round it, with the depth and without */
  const lum = (X, x, y) => { const k = (Math.floor(y) * W + Math.floor(x)) * 4; return 0.2126 * X[k] + 0.7152 * X[k + 1] + 0.0722 * X[k + 2]; };
  const contrast = X => pts.map(q => { const ring = []; for (let j = 0; j < 16; j++) ring.push(lum(X, q.x + Math.cos(j * 0.3927) * 20, q.y + Math.sin(j * 0.3927) * 20)); ring.sort((a, b) => a - b);
    return (max(X, q.x, q.y) + 12) / (ring[8] + 12); });
  const co = contrast(B), cn = contrast(A), kept = cn.map((v, i) => v / co[i]).sort((a, b) => a - b)[Math.floor(cn.length * 0.1)];
  /* and as a plain contrast ratio, the measure a page is held to */
  const rel = (X, x, y) => { const k = (Math.floor(y) * W + Math.floor(x)) * 4, f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(X[k]) + 0.7152 * f(X[k + 1]) + 0.0722 * f(X[k + 2]); };
  const ratios = pts.map(q => { const ring = []; for (let j = 0; j < 16; j++) ring.push(rel(A, q.x + Math.cos(j * 0.3927) * 20, q.y + Math.sin(j * 0.3927) * 20)); ring.sort((a, b) => a - b);
    let top = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) top = Math.max(top, rel(A, q.x + i, q.y + j)); return (top + 0.05) / (ring[8] + 0.05); }).sort((a, b) => a - b);
  const ratio = ratios[Math.floor(ratios.length * 0.1)];
  const layers = [0, 1, 2].map(l => lit.filter(s => s.l === l).length);
  const onPoint = lit.filter(s => pts.some(q => Math.hypot(s.x - q.x, s.y - q.y) < q.r + s.r)).length;
  const moved = pts.length === pts0.length ? Math.max(...pts.map((q, i) => Math.hypot(q.x - pts0[i].x, q.y - pts0[i].y))) : 1e9;
  const point = Math.max(...pts.map(q => max(B, q.x, q.y) - max(A, q.x, q.y)));
  const cq = SrcFace.state().cq, R = Rf * 0.8 * 1; let arc = 0, arcN = 0;
  for (let k = 0; k < cq / 100 * 360; k += 2) { const an = k * Math.PI / 180 - Math.PI / 2; let best = 0, bx = 0, by = 0;
    for (let r = R * 1.07; r <= R * 1.11; r += 0.5) { const x = cx + Math.cos(an) * r, y = cy + Math.sin(an) * r, i = (Math.floor(y) * W + Math.floor(x)) * 4, v = B[i] + B[i + 1] - B[i + 2]; if (v > best) { best = v; bx = x; by = y; } }
    if (best > 250) { arcN++; arc = Math.max(arc, delta(bx, by)); } }
  return { n: lit.length, layers, onRing, kept, ratio, sizeFar: size([0, 1]), sizeNear: size([2]), lightFar: light([0]), lightMid: light([1]), lightNear: light([2]), sizePoint: Math.min(...pts.map(q => 2 * q.r)), aMax: Math.max(...lit.map(s => s.a)), amax: d.amax,
    faint, onPoint, outside, changed, moved, point, arc, arcN, points: pts.length,
    off: d.off, flower: d.flower, gaze: d.gaze, rare: d.rare };
});

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  let p = await open(browser, { reducedMotion: 'reduce' });
  if (!await has(p)) { ok(false, 'D0: there is no depth in this build (SrcFace.depth)'); await browser.close(); console.log('\n0 passed, 1 failed'); process.exit(1); }
  const tops = {};
  for (const [W, H] of [[1440, 900], [390, 844]]) for (const who of ['Sofia', 'Derek']) {
    const q = await open(browser, { reducedMotion: 'reduce', viewport: { width: W, height: H } }, who), s = await still(q), T = W + ' ' + who + ': ';
    ok(s.layers[0] > 300 && s.layers[1] >= 30 && s.layers[1] < s.layers[0] / 3 && s.layers[2] >= 5 && s.layers[2] <= 32, 'D1: ' + T + 'hundreds far, dozens middle, a few near: ' + s.layers.join(', '));
    ok(s.sizeFar <= s.sizePoint / 2 && s.sizeNear <= s.sizePoint * 0.75, 'D1: ' + T + 'far and middle up to ' + s.sizeFar.toFixed(2) + ' device px, near ' + s.sizeNear.toFixed(2) + ', the smallest real point ' + s.sizePoint.toFixed(2));
    ok(s.lightFar <= s.faint / 3 && s.lightMid <= s.faint / 3 && s.lightNear <= s.faint / 2, 'D1: ' + T + 'light added far ' + s.lightFar + ', middle ' + s.lightMid + ', near ' + s.lightNear + ' of 255, the faintest real point is ' + s.faint);
    ok(s.onPoint === 0 && s.onRing === 0, 'D2: ' + T + s.onPoint + ' stars on a real point, ' + s.onRing + ' on a ring');
    ok(s.ratio >= 3, 'D4: ' + T + 'nine points in ten stand ' + s.ratio.toFixed(1) + ' to 1 or better over the sky round them (' + s.kept.toFixed(2) + ' of what they had on the cloud alone)');
    ok(s.outside === 0 && s.changed > 1000, 'D3: ' + T + s.outside + ' pixels change outside the circle, ' + s.changed + ' inside');
    ok(s.points === 108 && s.moved === 0, 'D4: ' + T + s.points + ' points, moved ' + s.moved);
    ok(s.point <= 6, 'D4: ' + T + 'no point is dimmer with it on, the most any loses is ' + s.point);
    ok(s.arcN > 40 && s.arc <= 6, 'D4: ' + T + 'the gold arc, ' + s.arcN + ' places, changes by at most ' + s.arc);
    ok(s.off.every(o => !o[0] && !o[1]) && !s.flower[0] && !s.flower[1] && s.gaze.mode === 'rest' && !s.rare, 'D5: ' + T + 'reduced motion: nothing has drifted or leant');
    tops[W + who] = s.aMax;
    await q.cx.close();
  }
  ok(Math.abs(tops['1440Sofia'] - tops['1440Derek']) < 0.03, 'D2: the strongest star is the same for two people, ' + tops['1440Sofia'].toFixed(3) + ' and ' + tops['1440Derek'].toFixed(3));
  { const c = await centre(p); await p.mouse.move(c.x + 60, c.y + 40); await p.waitForTimeout(1200);
    const a = await p.evaluate(() => document.getElementById('srcface').toDataURL()); await p.waitForTimeout(1500);
    const b = await p.evaluate(() => document.getElementById('srcface').toDataURL()), d = await D(p);
    ok(a === b && d.gaze.mode === 'rest', 'D5: reduced motion holds one still frame with a resting pointer on the circle'); }
  /* D11 */
  const order = await p.evaluate(() => { SrcFace.depth({ log: true }); SrcFace.depth(true); const o = SrcFace.depth().order; SrcFace.depth({ log: false }); return o; });
  ok(order.join() === 'ground,fog,galaxy,stars,data', 'D11: drawn back to front: ' + order.join(', '));
  const rings = await p.evaluate(() => { const cv = document.getElementById('srcface'), g = cv.getContext('2d'), W = cv.width, H = cv.height;
    const take = v => { SrcFace.depth(v); SrcFace.depth(v); return g.getImageData(0, 0, W, H).data; };
    const B = take(false), A = take(true), m = SrcFace.rim(), dpr = SrcFace.depth().dpr, Rf = m.rf * dpr;
    const lum = (X, r, an) => { const k = (Math.round(H / 2 + Math.sin(an) * r) * W + Math.round(W / 2 + Math.cos(an) * r)) * 4; return 0.2126 * X[k] + 0.7152 * X[k + 1] + 0.0722 * X[k + 2]; };
    /* each ring: its brightest pixel across 3 px, over the sky 3 css px to either side */
    const clear = X => [0, 1, 2, 3, 4, 5, 6].map(i => { const R = Rf * 0.8 * (i + 1.6) / 8, v = [];
      for (let k = 0; k < 90; k++) { const an = k * Math.PI / 45 + 0.013; let top = 0; for (let d = -3; d <= 3; d++) top = Math.max(top, lum(X, R + d, an)); v.push(top - (lum(X, R - 6, an) + lum(X, R + 6, an)) / 2); }
      v.sort((a, b) => a - b); return v[45]; });
    const b = clear(B), a = clear(A); return { off: b.map(Math.round), on: a.map(Math.round), kept: Math.min(...a.map((v, i) => v / Math.max(1, b[i]))) }; });
  ok(rings.kept >= 0.6 && Math.min(...rings.on) >= 7, 'D11: every ring still reads over it, ' + rings.kept.toFixed(2) + ' of its lift at worst: ' + rings.on.join(' ') + ' against ' + rings.off.join(' '));
  const rooms = {};
  for (const who of ['Ana', 'Diane', 'Rosa']) rooms[who] = await (async () => { await p.evaluate(nm => { loadP(PEOPLE.findIndex(x => x.nm === nm)); render(); setTab(TAB.STORY); render(); }, who); await p.waitForTimeout(3500);
    return p.evaluate(() => { const cv = document.getElementById('srcface'), g = cv.getContext('2d'), Rf = SrcFace.rim().rf * SrcFace.depth().dpr; SrcFace.depth(true); const D = g.getImageData(0, 0, cv.width, cv.height).data, sum = [0, 0, 0]; let c = 0;
      for (let y = 0; y < cv.height; y += 2) for (let x = 0; x < cv.width; x += 2) { const r = Math.hypot(x - cv.width / 2, y - cv.height / 2) / Rf, k = (y * cv.width + x) * 4; if (r < 0.2 || r > 0.75 || Math.max(D[k], D[k + 1], D[k + 2]) > 110) continue; c++; for (let j = 0; j < 3; j++) sum[j] += D[k + j]; }
      return sum.map(v => +(v / c).toFixed(1)); }); })();
  const apart = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
  ok(apart(rooms.Ana, rooms.Diane) >= 1 && apart(rooms.Diane, rooms.Rosa) >= 1 && apart(rooms.Ana, rooms.Rosa) >= 1, 'D11: the room still differs, low, middle, high: ' + JSON.stringify(rooms));
  /* D6 */
  const shown = () => p.evaluate(() => { SrcFace.depth(true); const d = SrcFace.depth(); return { shown: d.shown, rf: d.rf }; });
  const sized = px => p.evaluate(px => { const c = document.getElementById('srcface'); ['width', 'height'].forEach(k => px ? c.style.setProperty(k, px + 'px', 'important') : c.style.removeProperty(k)); }, px);
  await sized(100); let h = await shown(); ok(!h.shown && h.rf < 60, 'D6: a 100 px circle has none ' + JSON.stringify(h));
  await sized(200); h = await shown(); ok(h.shown && h.rf < 101, 'D6: a 200 px circle (the Journal rail) has it ' + JSON.stringify(h));
  await sized(0);
  const away = await p.evaluate(() => { const e = document.createElement('div'); e.style.cssText = 'position:fixed;left:0;top:0;z-index:99;width:400px;height:400px'; document.body.appendChild(e); SrcFace.take(e); SrcFace.depth(true); const d = SrcFace.depth().shown; SrcFace.give(); e.remove(); return d; });
  ok(away === false, 'D6: a face off the SeaQ circle (quiz, compass board, the intro example) has none');
  ok(p.errs.length === 0, 'no page error, ' + JSON.stringify(p.errs.slice(0, 2)));
  await p.cx.close();

  /* D7, on a driven clock */
  p = await open(browser, {}, 'Sofia', true);
  const heavy = await p.evaluate(() => { const lo = Math.min(...W.map(n => n.sq)); return W.filter(n => n.sq > lo).sort((a, b) => b.sq - a.sq).slice(0, 8).map(n => n.i); });
  let toward = 0, seen = 0, last = 0;
  for (let i = 0; i < 280 && seen < 6; i++) { await p.clock.runFor(500); const d = await D(p); if (d.looks.length > seen) seen = d.looks.length;
    if (d.gaze.mode === 'look' && d.looks.length && d.looks[d.looks.length - 1].t !== last) { await p.clock.runFor(1800); last = d.looks[d.looks.length - 1].t;
      const e = await D(p); if (Math.hypot(e.gaze.x, e.gaze.y) > 0.2) toward++; } }
  const looks = (await D(p)).looks, gaps = looks.slice(1).map((l, i) => (l.t - looks[i].t) / 1000);
  ok(looks.length >= 5, 'D7: ' + looks.length + ' idle looks');
  ok(gaps.length >= 4 && gaps.every(g => g >= 11.9 && g <= 25.3), 'D7: they come 12 to 25 s apart: ' + gaps.map(g => g.toFixed(1)).join(', '));
  ok(Math.max(...gaps) - Math.min(...gaps) > 2, 'D7: never on a beat');
  ok(looks.every(l => heavy.includes(l.addr)), 'D7: each is at one of this reading\'s heaviest points: ' + looks.map(l => l.addr).join(', '));
  ok(toward >= 4, 'D7: the depth really turns (' + toward + ' looks seen turned)');
  ok(await p.evaluate(() => !SrcFace.state().engaged), 'D9: looking wakes no beat and no trace');
  await p.cx.close();

  /* D8, D9, D10 */
  p = await open(browser, {});
  const c = await centre(p), s = c.rf / 208;
  const inDrift = d => d.off.every((o, l) => Math.hypot(o[0], o[1]) <= d.drift[l] * s + 0.01) && Math.hypot(d.flower[0], d.flower[1]) <= 1.5 * s + 0.01;
  let leant = false, inside = true;
  for (let i = 0; i < 20; i++) { await p.mouse.move(c.x + 90 + (i % 2) * 40, c.y - 40 + (i % 3) * 20); await p.waitForTimeout(100); const d = await D(p); if (d.gaze.mode === 'lean') leant = true; inside = inside && inDrift(d); }
  ok(!leant, 'D8: two seconds of twitching get no lean');
  await p.mouse.move(c.x + 130, c.y); await p.waitForTimeout(2000);
  let d = await D(p); inside = inside && inDrift(d);
  ok(d.gaze.mode === 'lean' && d.gaze.x > 0.3, 'D8: a rest gets one, toward the pointer: ' + d.gaze.x.toFixed(2));
  ok(d.off[2][0] > d.off[0][0] && d.off[0][0] > 0 && d.flower[0] > 0, 'D8: the near layer leans most, the far least, the centre flower a little: ' + d.off.map(o => o[0].toFixed(2)).join(', ') + ', flower ' + d.flower[0].toFixed(2));
  await p.mouse.move(c.x - 900, c.y - 300); await p.waitForTimeout(700); d = await D(p);
  ok(d.gaze.mode === 'rest' && d.gaze.x > 0.12, 'D8: it lets go slowly, still ' + d.gaze.x.toFixed(2) + ' after 0.7 s');
  await p.waitForTimeout(3600); d = await D(p);
  ok(Math.abs(d.gaze.x) < 0.08, 'D8: and is back within 4 s: ' + d.gaze.x.toFixed(2));
  ok(inside, 'D8: never past 1, 2.5 and 5 px, the flower never past 1.5');
  await p.evaluate(() => SrcFace.think(true)); await p.waitForTimeout(1600); d = await D(p);
  ok(d.quiet > 0.8 && d.scale < 0.99, 'D9: thinking draws it in (' + d.scale.toFixed(3) + ') and quiets it');
  await p.evaluate(() => SrcFace.think(false)); await p.waitForTimeout(2600); d = await D(p);
  ok(d.quiet < 0.1 && d.scale > 0.995, 'D9: and it opens again');
  ok(await p.evaluate(() => !SrcFace.state().engaged), 'D9: no beat, no trace');
  /* D10: the same frame painted on and off by turns, flushed, so the load on the machine falls on both */
  const cost = await p.evaluate(() => { const g = document.getElementById('srcface').getContext('2d'), on = [], off = [];
    const one = v => { g.getImageData(0, 0, 1, 1); const t = performance.now(); SrcFace.depth(v); g.getImageData(0, 0, 1, 1); return performance.now() - t; };
    for (let i = 0; i < 60; i++) { off.push(one(false)); on.push(one(true)); }
    const med = a => a.sort((x, y) => x - y)[a.length >> 1]; return { on: med(on), off: med(off) }; });
  ok(cost.on - cost.off < 15, 'D10: a frame costs ' + cost.on.toFixed(1) + ' ms with it, ' + cost.off.toFixed(1) + ' without, software drawing');
  ok(p.errs.length === 0, 'no page error, ' + JSON.stringify(p.errs.slice(0, 2)));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  fails.forEach(f => console.log('  ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
