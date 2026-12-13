#!/usr/bin/env node
/* ============================================================
   THE ORB'S RESTING COST, HELD TO A BUDGET. The CQX orb (ui/srcface.js) is
   the product's centrepiece, and before 13 December it drew its full screen
   bloom (four window wide composites and two canvas blurs) on every animation
   frame, sixty times a second, whether or not anything was happening. This
   gate measures what the orb pays in four states and fails if a resting state
   costs more than the budget, so the Apple grade bar the owner set cannot
   quietly regress.

        NODE_PATH=/opt/node22/lib/node_modules node tests/srcorbcost.js
        ATUNED_FILE=/path/to/old.html   measures another build, for before/after

   HOW REST IS REACHED. The orb is a single shared canvas, and the live
   dashboard drives it. So the gate parks the page off the Story, hands the
   canvas back, ends any boot intro, and mounts the one canvas into its own
   fixed host the way tests/srcmodelpage.js does, so nothing else touches it
   while it is measured.

   WHAT IS MEASURED, AND WHY TWO DENSITIES. The orb's own opt-in frame profiler
   (SrcFace.frameProfile) records, per painted frame, the main thread cost of
   paint() and the cadence the scheduler chose (scheduledMs). The hardware
   independent lock is that cadence: ~22fps (SCHED_AMBIENT) at rest and in
   plain listening, ~6fps (SCHED_STATIC) under reduced motion or Quiet, and
   full rate (0) while reading and speaking. This container rasterises in
   software, so at full pixel density the GPU is the wall and the orb cannot
   paint faster than ~14fps even flat out; a throttle to 22fps does not change
   the realised rate here, only the cadence asked for. So the gate also
   measures at a sixteenth of the pixels (the trick tests/srcruntime.js uses),
   where the GPU is no longer the wall and the throttle really caps the resting
   rate below the active rate. On a real display the full density behaves like
   the light density here: rest at ~22fps, active at the display's rate.

   No count is typed as a truth about the product. The budgets are ceilings a
   regression must stay under, and every realised figure is read off the run.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

const SCHED_AMBIENT = 45, SCHED_STATIC = 167;   // the cadences ui/srcface.js ships
const LIGHT = +(process.env.ORB_LIGHT || 0.25);
/* WHERE EACH BUDGET LIVES. The cadence the scheduler chose is the exact,
   hardware independent lock and is held at full density. The per frame cost
   ceilings are held at LIGHT density, because there drawImage does not block
   the JS thread on this container's software rasteriser, so the measured
   paint() time is the real JS cost a fast GPU display would also see; at full
   density the same figure swings run to run with the raster and the CDP probe
   and would only flake. Paint cost is the median, not the p95, for the same
   reason. The full density CPU/s ceiling is kept but generous, to catch a
   catastrophic regression without flaking on the raster. */
const B = {
  REST_CPU_MS_PER_S:        +(process.env.ORB_REST_CPU    || 420), // full density resting main thread load, generous
  STATIC_PAINTS_PER_S:      +(process.env.ORB_STATIC_FPS  || 12),  // cap+margin over the ~6fps frozen cadence
  STATIC_CPU_MS_PER_S:      +(process.env.ORB_STATIC_CPU  || 40),  // the frozen frame costs almost nothing
  LIGHT_REST_PAINTS_PER_S:  +(process.env.ORB_LREST_FPS   || 28),  // with pixels cheap, the ~22fps cap must bite
  LIGHT_REST_PAINT_P50_MS:  +(process.env.ORB_LREST_PAINT || 6),   // the real per frame JS cost of a resting paint
  LIGHT_REST_CPU_MS_PER_S:  +(process.env.ORB_LREST_CPU   || 90),  // the resting main thread load a real display sees
  LIGHT_ACT_PAINT_P50_MS:   +(process.env.ORB_LACT_PAINT  || 9),   // the real per frame JS cost of an active paint
};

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
    + '   paint p50/p95 ' + String(r1(m.paintCpuMs.p50)).padStart(4) + '/' + String(r1(m.paintCpuMs.p95)).padStart(4) + ' ms'
    + '   CPU ' + String(r1(cpu)).padStart(6) + ' ms/s'
    + '   sched p50 ' + String(m.scheduledMs ? m.scheduledMs.p50 : '?').padStart(4));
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

  console.log('\n  -- full density (this container is GPU bound here; the cadence is the lock) --');
  const p = await openPage(browser, false, 1);

  /* pure rest: Talk off, nothing said. Wait past the opening entrance
     (boot < 2.6s runs full rate on purpose) so the settled rest is measured. */
  await p.waitForTimeout(5000);
  const rest = await measure(p, 2000, meter); const ri = restMode(rest); const rr = row('rest (idle)', ri, rest.wall, rest.proc);
  ok(ri.scheduledMs && ri.scheduledMs.p50 === SCHED_AMBIENT, 'rest: scheduler chose the ~22fps ambient cadence (' + (ri.scheduledMs ? ri.scheduledMs.p50 + ' ms' : 'no scheduledMs: this build has no throttle') + ')');
  ok(rr.cpu <= B.REST_CPU_MS_PER_S, 'rest: main thread CPU/s within budget: ' + r1(rr.cpu) + ' <= ' + B.REST_CPU_MS_PER_S + ' ms/s');

  /* the flagged state: Talk on, nobody speaking. The listening breath ramps
     at the full rate, then settles and the throttle takes over. */
  await p.evaluate(() => SrcFace.listen(true));
  await p.waitForTimeout(6000);
  const lis = await measure(p, 2000, meter); const li = restMode(lis); const lr = row('listening (silent)', li, lis.wall, lis.proc);
  ok(li.scheduledMs && li.scheduledMs.p50 === SCHED_AMBIENT, 'listening: the flagged state settles to the ambient cadence (' + (li.scheduledMs ? li.scheduledMs.p50 + ' ms' : 'no throttle') + ')');
  ok(lr.cpu <= B.REST_CPU_MS_PER_S, 'listening: main thread CPU/s within budget: ' + r1(lr.cpu) + ' <= ' + B.REST_CPU_MS_PER_S + ' ms/s');
  await p.evaluate(() => SrcFace.listen(false));

  /* active: a reading with the voice speaking, the full rate on purpose. */
  await p.evaluate(SPEAK); await p.waitForTimeout(400);
  const act = await measure(p, 1800, meter); const ai = actMode(act); const ar = row('active (read+speak)', ai, act.wall, act.proc);
  ok(ai.frames > 0 && ai.scheduledMs && ai.scheduledMs.p50 === 0, 'active: scheduler ran the full rate (sched p50 ' + (ai.scheduledMs ? ai.scheduledMs.p50 : '?') + ', ' + ai.frames + ' frames)');
  await p.evaluate(HUSH); allErrs.push(...p.errs); await p.cx.close();

  /* static: reduced motion / Quiet, a frozen frame. */
  const q = await openPage(browser, true, 1);
  await q.waitForTimeout(1500);
  const stat = await measure(q, 2000, meter); const qi = restMode(stat); const qr = row('static (reduced)', qi, stat.wall, stat.proc);
  ok(await q.evaluate(() => SrcFace.state().rm) === true, 'static: the orb reads reduced motion / Quiet as on');
  ok(qi.scheduledMs && qi.scheduledMs.p50 === SCHED_STATIC, 'static: scheduler chose the ~6fps frozen cadence (' + (qi.scheduledMs ? qi.scheduledMs.p50 + ' ms' : 'no scheduledMs') + ')');
  ok(qr.pps <= B.STATIC_PAINTS_PER_S, 'static: paints/s within budget: ' + r1(qr.pps) + ' <= ' + B.STATIC_PAINTS_PER_S);
  ok(qr.cpu <= B.STATIC_CPU_MS_PER_S, 'static: main thread CPU/s within budget: ' + r1(qr.cpu) + ' <= ' + B.STATIC_CPU_MS_PER_S + ' ms/s');
  allErrs.push(...q.errs); await q.cx.close();

  /* light pixel density: the GPU is no longer the wall, so the throttle caps
     the realised resting rate below the active rate. */
  console.log('\n  -- light density (dsf ' + LIGHT + ', GPU no longer the wall; the realised cap bites) --');
  const lp = await openPage(browser, false, LIGHT);
  await lp.waitForTimeout(5000);
  const lrest = await measure(lp, 2000, meter); const lri = restMode(lrest); const lrr = row('light rest (idle)', lri, lrest.wall, lrest.proc);
  await lp.evaluate(SPEAK); await lp.waitForTimeout(400);
  const lact = await measure(lp, 1800, meter); const lai = actMode(lact); const lar = row('light active', lai, lact.wall, lact.proc);
  ok(lri.scheduledMs && lri.scheduledMs.p50 === SCHED_AMBIENT, 'light rest: scheduler chose the ambient cadence');
  ok(lrr.pps <= B.LIGHT_REST_PAINTS_PER_S, 'light rest: the ~22fps cap bit the realised rate: ' + r1(lrr.pps) + ' <= ' + B.LIGHT_REST_PAINTS_PER_S + ' paints/s');
  ok(Number.isFinite(lri.paintCpuMs.p50) && lri.paintCpuMs.p50 <= B.LIGHT_REST_PAINT_P50_MS, 'light rest: a resting paint within budget: p50 ' + r1(lri.paintCpuMs.p50) + ' <= ' + B.LIGHT_REST_PAINT_P50_MS + ' ms');
  ok(lrr.cpu <= B.LIGHT_REST_CPU_MS_PER_S, 'light rest: the resting load a real display sees is within budget: ' + r1(lrr.cpu) + ' <= ' + B.LIGHT_REST_CPU_MS_PER_S + ' ms/s');
  ok(lai.frames > 0 && lai.scheduledMs && lai.scheduledMs.p50 === 0 && Number.isFinite(lai.paintCpuMs.p50) && lai.paintCpuMs.p50 <= B.LIGHT_ACT_PAINT_P50_MS, 'light active: full rate, a paint within budget: p50 ' + r1(lai.paintCpuMs.p50) + ' <= ' + B.LIGHT_ACT_PAINT_P50_MS + ' ms');
  ok(lar.pps > lrr.pps + 2, 'light: active paints faster than rest (throttle lets go): ' + r1(lar.pps) + ' > ' + r1(lrr.pps));
  await lp.evaluate(HUSH); allErrs.push(...lp.errs); await lp.cx.close();

  ok(allErrs.length === 0, 'no page error across the run' + (allErrs.length ? ': ' + allErrs.slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
