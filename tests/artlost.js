/* PICTURES THAT COME BACK. The owner, 1 January: the journeys page went white
   for about three seconds, then every picture was a black box. The browser's
   graphics process restarting does exactly that: every canvas comes back
   empty, and a kept copy stayed empty. This gate empties the copies by hand,
   which works everywhere, then crashes the real graphics process where the
   machine lets it. ui/artkeep.js. */
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + (process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) PASS++; else { FAIL++; console.log('  FAIL  ' + m); } };

(async () => {
  const b = await chromium.launch({ args: ['--enable-gpu', '--enable-gpu-rasterization', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-accelerated-2d-canvas'] });
  const cdp = await b.newBrowserCDPSession();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await p.route(/^https?:/, r => r.abort());
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(FILE);
  await p.waitForFunction(() => document.body.classList.contains('booted'));
  await p.waitForTimeout(1500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    window.__blank = c => { if (!c.width || !c.height) return true; const t = document.createElement('canvas'); t.width = 40; t.height = 14;
      const x = t.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0, 40, 14); const d = x.getImageData(0, 0, 40, 14).data;
      for (let i = 4; i < d.length; i++) if (d[i] !== d[i % 4]) return false; return true; };
    window.__med = () => { const a = [...document.querySelectorAll('#jrny canvas[data-medart]')]; return { n: a.length, blank: a.filter(__blank).length }; };
    window.__empty = () => { Object.keys(MED_ART).forEach(k => { const c = MED_ART[k]; c.getContext('2d').clearRect(0, 0, c.width, c.height); });
      document.querySelectorAll('#jrny canvas[data-medart]').forEach(c => c.getContext('2d').clearRect(0, 0, c.width, c.height)); };
  });
  const go = async (t, w) => { await p.evaluate(t => { setTab(TAB[t]); render(); }, t); await p.waitForTimeout(w || 1200); };
  const med = () => p.evaluate(() => __med());
  const good = (m, why) => ok(m.n === 6 && m.blank === 0, why + ' ' + JSON.stringify(m));

  await go('JOURNEY'); good(await med(), 'journeys opens with six pictures');
  await go('FIELD'); await p.evaluate(() => __empty()); await go('JOURNEY');
  good(await med(), 'a lost copy is drawn again on the next visit');
  await p.evaluate(() => { __empty(); document.body.appendChild(document.createElement('canvas')).dispatchEvent(new Event('contextrestored')); });
  await p.waitForTimeout(900);
  good(await med(), 'canvases coming back repaint the page in front of you');

  /* achievement banners left behind give their memory back, and return */
  await go('ACHIEVE', 2000);
  const banners = () => p.evaluate(() => { const a = [...document.querySelectorAll('#ach canvas.bdg-c')]; window.__ban = window.__ban && window.__ban.length ? window.__ban : a;
    return { n: a.length, drawn: a.filter(c => c.getBoundingClientRect().top < innerHeight && !__blank(c)).length }; });
  const one = await banners();
  await go('FIELD');
  const held = await p.evaluate(() => (window.__ban || []).reduce((s, c) => s + c.width * c.height, 0));
  ok(!one.n || held === 0, 'banners off the page hold no pixels ' + held);
  await go('ACHIEVE', 2000);
  const two = await banners();
  ok(two.n === one.n && two.drawn === one.drawn, 'and are drawn again on return ' + JSON.stringify([one, two]));

  /* the real thing */
  await go('JOURNEY');
  await p.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 600; document.body.appendChild(c); c.style.cssText = 'position:fixed;left:0;top:0;width:4px;height:4px'; const x = c.getContext('2d'); x.fillStyle = 'red'; x.fillRect(0, 0, 600, 600); window.__canary = c; });
  await p.waitForTimeout(300);
  let crashed = false;
  try { await cdp.send('Browser.crashGpuProcess'); await p.waitForTimeout(2500); crashed = await p.evaluate(() => __blank(window.__canary)); } catch (e) {}
  if (crashed) {
    good(await med(), 'after the graphics process restarts, on the page');
    await go('FIELD'); await go('JOURNEY'); good(await med(), 'and on the next visit');
  } else console.log('  note  this machine would not lose a canvas, the real restart was not run');
  ok(errs.length === 0, 'no page error ' + errs.slice(0, 2));

  await b.close();
  console.log('\n===== ' + PASS + ' passed, ' + FAIL + ' failed' + (crashed ? ', real restart run' : '') + ' =====');
  process.exit(FAIL ? 1 : 0);
})();
