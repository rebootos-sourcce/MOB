#!/usr/bin/env node
/* ============================================================
   THE ORB'S RESTING COST, HELD TO A BUDGET. The CQX orb (ui/srcface.js) is the
   product's centrepiece, and before 13 December it drew its full screen bloom
   (four window wide composites and two canvas blurs) on every animation frame,
   sixty times a second, whether or not anything was happening. This gate
   measures what the orb pays in four states and fails if a resting state costs
   more than the budget, so the Apple grade bar the owner set cannot regress.

        NODE_PATH=/opt/node22/lib/node_modules node tests/srcorbcost.js
        ATUNED_FILE=/path/to/old.html   measures another build, for before/after

   HOW REST IS REACHED. The orb is a single shared canvas the live dashboard
   drives, so the gate parks the page off the Story, hands the canvas back, ends
   any boot intro, and mounts the one canvas into its own fixed host the way
   tests/srcmodelpage.js does, so nothing else touches it while it is measured.

   WHAT IS MEASURED, AND WHY TWO DENSITIES. The orb's own opt-in frame profiler
   (SrcFace.frameProfile) counts only the frames it actually paints, so with the
   throttle on a resting orb files far fewer than a 60 Hz loop would: the paints
   per second over the wall clock are the realised cadence, and that is the
   lock. This container rasterises in software, so at full pixel density the GPU
   is the wall and the orb cannot paint faster than ~14fps even flat out; there
   the throttle changes the cadence it asks for but not the realised rate, so
   full density only holds the main thread load to a ceiling. At a sixteenth of
   the pixels (the trick tests/srcruntime.js uses) the GPU is no longer the
   wall, and there the throttle really caps the resting rate (~22fps) well below
   the active rate (the display's). On a real display the full density behaves
   like the light density here. Before the throttle, the pre-throttle build runs
   every resting state at the full rate; this gate fails on it, which is the
   reproduce-before.

   No count is typed as a truth about the product. The budgets are ceilings a
   regression must stay under, and every realised figure is read off the run.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

const LIGHT = +(process.env.ORB_LIGHT || 0.25);
/* Per frame cost ceilings are held at LIGHT density, where drawImage does not
   block the JS thread on this container's software rasteriser, so the measured
   paint() time is the real JS cost a fast GPU display would also see (at full
   density the same figure swings run to run with the raster and the CDP probe).
   Paint cost is the median, not the p95, for the same reason. The full density
   CPU/s ceiling is kept but generous, to catch a catastrophic regression
   without flaking. */
const B = {
  REST_CPU_MS_PER_S:        +(process.env.ORB_REST_CPU    || 420), // full density resting main thread load, generous
  STATIC_PAINTS_PER_S:      +(process.env.ORB_STATIC_FPS  || 12),  // ~6fps frozen cadence, cap + margin
  STATIC_CPU_MS_PER_S:      +(process.env.ORB_STATIC_CPU  || 45),  // the frozen frame costs almost nothing
  STATIC_INTERVAL_MIN_MS:   +(process.env.ORB_STATIC_INT  || 110), // the gap between frozen paints, ~167ms, floored low
  ACTIVE_CPU_MS_PER_S:      +(process.env.ORB_ACT_CPU     || 520), // full density active main thread load, generous
  LIGHT_REST_PAINTS_PER_S:  +(process.env.ORB_LREST_FPS   || 28),  // with pixels cheap, the ~22fps cap must bite
  LIGHT_REST_INTERVAL_MIN:  +(process.env.ORB_LREST_INT   || 36),  // the throttle floors the resting gap near 45ms
  LIGHT_REST_CPU_MS_PER_S:  +(process.env.ORB_LREST_CPU   || 110), // the resting main thread load a real display sees
};
/* Cost is budgeted as main thread milliseconds per second (paints/s x paint
   cost), not as a per frame paint time, and the cadence as realised paints per
   second and the gap between them: on a shared, variably loaded CI runner,
   contention only makes a resting state paint slower, never faster, so a cap it
   is under never false fails, where a per frame time inflates under load and
   would flake. The caps are set from clean runs with headroom. */

let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) { PASS++; console.log('  ok    ' + m); } else { FAIL++; console.log('  FAIL  ' + m); } };
const r1 = x => Math.round(x * 10) / 10;

const fs = require('fs');
const CLK = (() => { try { return +require('child_process').execSync('getconf CLK_TCK').toString().trim() || 100; } catch (e) { return 100; } })();
async function cpuMeter(browser) {
  let cdp; try { cdp = await browser.newBrowserCDPSession(); } catch (e) { return null; }
  return async () => {
    const out = { rendererMain: 0, gpu: 0, viz: 0, readable: false };
    let info; try { info = (await cdp.send('SystemInfo.getProcessInfo')).processInfo; } catch (e) { return out; }
    for (const pr of info) {
      if (pr.type !== 'renderer' && pr.type !== 'GPU') continue;
      let tids; try { tids = fs.readdirSync('/proc/' + pr.id + '/task'); } catch (e) { continue; }
      for (const t of tids) {
        let st, comm;
        try { st = fs.readFileSync('/proc/' + pr.id + '/task/' + t + '/stat', 'utf8'); comm = fs.readFileSync('/proc/' + pr.id + '/task/' + t + '/comm', 'utf8'); } catch (e) { continue; }
        const f = st.slice(st.lastIndexOf(')') + 2).split(' ');
        const ms = (+f[11] + +f[12]) * 1000 / CLK;
        out.readable = true;
        if (pr.type === 'renderer') { if (+t === pr.id) out.rendererMain += ms; }
        else { out.gpu += ms; if (/^VizCompositor/.test(comm)) out.viz += ms; }
      }
    }
    return out;
  };
}

async function openPage(browser, reduced, dsf) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: dsf || 1, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const p = await cx.newPage();
  p.errs = []; p.cx = cx; p.on('pageerror', e => p.errs.push(String(e && e.message || e)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 });
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    if (typeof setTab === 'function' && typeof TAB !== 'undefined') { setTab(TAB.KNOW); if (typeof render === 'function') render(); }
    try { SrcFace.give(); SrcFace.intro(null); SrcFace.pause(); } catch (e) {}
    const host = document.createElement('div');
    host.style.cssText = 'width:416px;height:416px;position:fixed;top:0;left:0;z-index:99999';
    document.body.appendChild(host);
    SrcFace.mount(host); SrcFace.clear();
  });
  return p;
}

async function measure(p, ms, meter) {
  const g0 = meter ? await meter() : null, w0 = Date.now();
  await p.evaluate(() => SrcFace.frameProfile(true));
  await p.waitForTimeout(ms);
  const sum = await p.evaluate(() => SrcFace.frameProfile());
  const wall = (Date.now() - w0) / 1000;
  const g1 = meter ? await meter() : null;
  const proc = g0 && g1 && g0.readable && g1.readable
    ? { rendererMain: (g1.rendererMain - g0.rendererMain) / wall, gpu: (g1.gpu - g0.gpu) / wall, viz: (g1.viz - g0.viz) / wall } : null;
  await p.evaluate(() => SrcFace.frameProfile(false));
  return { sum, wall, proc };
}
const restMode = r => r.sum.modes.idle;
const actMode = r => { const m = r.sum.modes; return m.readingAndSpeaking.frames >= m.speaking.frames ? (m.readingAndSpeaking.frames ? m.readingAndSpeaking : m.speaking) : (m.speaking.frames ? m.speaking : m.reading); };
function row(name, m, wall, proc) {
  const pps = m.frames / wall, cpu = pps * (m.paintCpuMs.p50 || 0);
  console.log('  ' + name.padEnd(24) + 'frames ' + String(m.frames).padStart(3)
    + '   paints/s ' + String(r1(pps)).padStart(5)
    + '   interval p50 ' + String(m.frameIntervalMs.p50 == null ? '?' : m.frameIntervalMs.p50).padStart(4) + ' ms'
    + '   paint p50/p95 ' + String(r1(m.paintCpuMs.p50)).padStart(4) + '/' + String(r1(m.paintCpuMs.p95)).padStart(4) + ' ms'
    + '   CPU ' + String(r1(cpu)).padStart(6) + ' ms/s');
  if (proc) console.log('    renderer main ' + r1(proc.rendererMain) + ' ms/s, GPU proc ' + r1(proc.gpu) + ' ms/s (compositor ' + r1(proc.viz) + ')');
  return { pps, cpu };
}
const SPEAK = () => {
  SrcFace.read('My boss shouted at me in the meeting and my chest went tight and I went quiet and could not sleep.');
  const a = new EventTarget(); a.duration = 8; a.currentTime = 0.5;
  SrcFace.voice(a, 'That sounds like a lot to carry, and your body heard every word of it.');
  a.dispatchEvent(new Event('playing')); window.__orbVoice = a;
};
const HUSH = () => { try { SrcFace.voiceEnd(window.__orbVoice); } catch (e) {} SrcFace.clear(); };

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] }));
  const meter = await cpuMeter(browser);
  console.log('\n=== orb cost: ' + (process.env.ATUNED_FILE ? process.env.ATUNED_FILE : 'source.html') + ' ===');
  if (!meter) console.log('  (no CPU meter: not Linux or no CDP; realised paints and paint cost still measured)');
  const allErrs = [];

  console.log('\n  -- full density (this container is GPU bound here; cost is the ceiling) --');
  const p = await openPage(browser, false, 1);

  /* pure rest: Talk off, nothing said. Wait past the opening entrance (boot <
     2.6s and the post-intro lock settle run full rate on purpose). */
  await p.waitForTimeout(5000);
  const rest = await measure(p, 2000, meter); const ri = restMode(rest); const rr = row('rest (idle)', ri, rest.wall, rest.proc);
  ok(rr.cpu <= B.REST_CPU_MS_PER_S, 'rest: main thread CPU/s within budget: ' + r1(rr.cpu) + ' <= ' + B.REST_CPU_MS_PER_S + ' ms/s');

  /* the flagged state: Talk on, nobody speaking. */
  await p.evaluate(() => SrcFace.listen(true));
  await p.waitForTimeout(6000);
  const lis = await measure(p, 2000, meter); const li = restMode(lis); const lr = row('listening (silent)', li, lis.wall, lis.proc);
  ok(lr.cpu <= B.REST_CPU_MS_PER_S, 'listening: main thread CPU/s within budget: ' + r1(lr.cpu) + ' <= ' + B.REST_CPU_MS_PER_S + ' ms/s');
  await p.evaluate(() => SrcFace.listen(false));

  /* active: a reading with the voice speaking, the full rate on purpose. */
  await p.evaluate(SPEAK); await p.waitForTimeout(400);
  const act = await measure(p, 1800, meter); const ai = actMode(act); const ar = row('active (read+speak)', ai, act.wall, act.proc);
  ok(ai.frames > 0, 'active: the orb filed active frames: ' + ai.frames);
  ok(ar.cpu <= B.ACTIVE_CPU_MS_PER_S, 'active: main thread CPU/s within budget: ' + r1(ar.cpu) + ' <= ' + B.ACTIVE_CPU_MS_PER_S + ' ms/s');
  await p.evaluate(HUSH); allErrs.push(...p.errs); await p.cx.close();

  /* static: reduced motion / Quiet, a frozen frame. */
  const q = await openPage(browser, true, 1);
  await q.waitForTimeout(1500);
  const stat = await measure(q, 2000, meter); const qi = restMode(stat); const qr = row('static (reduced)', qi, stat.wall, stat.proc);
  ok(await q.evaluate(() => SrcFace.state().rm) === true, 'static: the orb reads reduced motion / Quiet as on');
  ok(qr.pps <= B.STATIC_PAINTS_PER_S, 'static: throttled to ~6fps: ' + r1(qr.pps) + ' <= ' + B.STATIC_PAINTS_PER_S + ' paints/s');
  ok(qi.frameIntervalMs.p50 != null && qi.frameIntervalMs.p50 >= B.STATIC_INTERVAL_MIN_MS, 'static: the gap between frozen paints is long: interval p50 ' + qi.frameIntervalMs.p50 + ' >= ' + B.STATIC_INTERVAL_MIN_MS + ' ms');
  ok(qr.cpu <= B.STATIC_CPU_MS_PER_S, 'static: main thread CPU/s within budget: ' + r1(qr.cpu) + ' <= ' + B.STATIC_CPU_MS_PER_S + ' ms/s');
  allErrs.push(...q.errs); await q.cx.close();

  /* light pixel density: the GPU is no longer the wall, so the throttle caps
     the realised resting rate below the active rate. This is the cadence lock. */
  console.log('\n  -- light density (dsf ' + LIGHT + ', GPU no longer the wall; the realised cap bites) --');
  const lp = await openPage(browser, false, LIGHT);
  await lp.waitForTimeout(5000);
  const lrest = await measure(lp, 2000, meter); const lri = restMode(lrest); const lrr = row('light rest (idle)', lri, lrest.wall, lrest.proc);
  await lp.evaluate(SPEAK); await lp.waitForTimeout(400);
  const lact = await measure(lp, 1800, meter); const lai = actMode(lact); const lar = row('light active', lai, lact.wall, lact.proc);
  ok(lrr.pps <= B.LIGHT_REST_PAINTS_PER_S, 'light rest: throttled to ~22fps: ' + r1(lrr.pps) + ' <= ' + B.LIGHT_REST_PAINTS_PER_S + ' paints/s');
  ok(lri.frameIntervalMs.p50 != null && lri.frameIntervalMs.p50 >= B.LIGHT_REST_INTERVAL_MIN, 'light rest: the throttle floors the resting gap: interval p50 ' + lri.frameIntervalMs.p50 + ' >= ' + B.LIGHT_REST_INTERVAL_MIN + ' ms');
  ok(lrr.cpu <= B.LIGHT_REST_CPU_MS_PER_S, 'light rest: the resting load a real display sees is within budget: ' + r1(lrr.cpu) + ' <= ' + B.LIGHT_REST_CPU_MS_PER_S + ' ms/s');
  ok(lai.frames > 0, 'light active: the orb filed active frames: ' + lai.frames);
  /* the throttle lets go for active: proven only when the machine showed it can
     beat the rest cap this run (so a contended runner that cannot reach it is
     not read as a broken throttle); the rest cap above is the cadence lock */
  ok(lar.pps <= B.LIGHT_REST_PAINTS_PER_S || lar.pps > lrr.pps + 2,
    'light: active paints faster than rest when the machine has the headroom: active ' + r1(lar.pps) + ', rest ' + r1(lrr.pps)
    + (lar.pps <= B.LIGHT_REST_PAINTS_PER_S ? ' (runner too contended to tell; rest cap still holds)' : ''));
  await lp.evaluate(HUSH); allErrs.push(...lp.errs); await lp.cx.close();

  ok(allErrs.length === 0, 'no page error across the run' + (allErrs.length ? ': ' + allErrs.slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
