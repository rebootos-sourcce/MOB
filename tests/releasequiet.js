#!/usr/bin/env node
/* ============================================================
   A RELEASE BY VOICE, 28 December. node tests/releasequiet.js

   The owner. Asked by voice, with read aloud on, no pop-up opens: the card is
   walked unseen and one quiet ring stays, a tap or a spoken stop ends it, and
   the receipt is the one the card would have written. Read aloud off, or an
   ask that was not by voice, shows the card as before. The tone's beat starts
   at 10, drifts toward 6 as the lines go, lower for a heavier pattern, and
   lifts back to 10 at the end.

        NODE_PATH=<playwright> node tests/releasequiet.js
   ============================================================ */
'use strict';
/* the walk, the stubbed microphone and the model that never answers are tests/hub.js's own */
const HUBT = require('fs').readFileSync(require('path').join(__dirname, 'hub.js'), 'utf8');
const H = new Function('require', '__dirname', HUBT.slice(HUBT.indexOf("'use strict';") + 13, HUBT.indexOf('(async () => {'))
  + 'return { open, start, say, said, rel, ok, g, chromium, guardBrowser, fails, count: () => n };')(require, __dirname);
const { open, start, say, said, rel, ok, g, chromium, guardBrowser, fails } = H;

const seen = p => p.evaluate(() => { const r = document.getElementById('rel'), c = r && r.querySelector('.qpop-card,.rel-card');
  const ring = document.getElementById('relring');
  return { open: RUN.open, card: !!c && getComputedStyle(c).visibility === 'visible' && getComputedStyle(r).display !== 'none', ring: !!ring && ring.offsetParent !== undefined && ring.getBoundingClientRect().width >= 44 }; });
const runs = p => p.evaluate(() => ((CURP.meter.qr && CURP.meter.qr.runs) || []).length);
const running = p => p.waitForFunction(() => !!(REL_REVIEWED_VIEW && REL_REVIEWED_VIEW.at), null, { timeout: 30000 }).then(() => true, () => false);
const settled = p => p.waitForFunction(() => window.__said.some(x => /Congratulations|You ended early|nothing was saved|didn't save/i.test(x)), null, { timeout: 30000 }).then(() => true, () => false);
const ask = async p => { await say(p, 'quick release on the boss thing, 20 lines'); };
const go = async p => { await p.evaluate(() => { window.QR_WALK_OFF = true; }); await ask(p); await say(p, 'yes'); return running(p); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('ASKED BY VOICE · no pop-up, one ring, the same run underneath');
  {
    const p = await start(browser);
    await ask(p);
    let s = await seen(p);
    ok(s.open && !s.card && s.ring, 'the ready screen is not shown, the ring is: ' + JSON.stringify(s));
    await p.evaluate(() => { window.QR_WALK_OFF = true; });
    await say(p, 'yes');
    ok(await running(p), 'the yes starts the run');
    s = await seen(p);
    ok(!s.card && s.ring, 'and it runs with no pop-up: ' + JSON.stringify(s));
    const before = await runs(p);
    await p.evaluate(() => { window.__said.length = 0; const h = REL_REVIEWED_VIEW.host; let n = 0; while (n++ < 400 && !REL_REVIEWED_VIEW.ended && h.next()) {} });
    ok(await settled(p), 'SeaQ closes it aloud: ' + JSON.stringify(await said(p)));
    ok(await runs(p) === before + 1, 'and the receipt is kept as ever');
    s = await seen(p);
    ok(!s.card && s.ring, 'the rest is quiet too: ' + JSON.stringify(s));
    await p.evaluate(() => { window.__said.length = 0; });
    await p.click('#relring');
    await p.waitForTimeout(600);
    s = await seen(p);
    ok(!s.open && !s.card && !s.ring, 'a tap ends the rest, with no results pop-up: ' + JSON.stringify(s));
    ok((await said(p))[0] === 'What changed?', 'then what changed: ' + JSON.stringify(await said(p)));
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await ask(p);
    await p.click('#relring');
    let s = await seen(p);
    ok(!s.open && !s.ring && (await said(p)).slice(-1)[0] === 'Okay. Nothing has started.', 'a tap before the yes starts nothing: ' + JSON.stringify([s, await said(p)]));
    await ask(p);
    await say(p, 'my father called me in again');
    await p.waitForTimeout(1500);
    s = await seen(p);
    ok(!s.open && !s.ring, 'a ready screen nobody is asked about any more does not wait unseen: ' + JSON.stringify(s));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    ok(await go(p), 'running');
    const before = await runs(p);
    await p.evaluate(() => { window.__said.length = 0; const h = REL_REVIEWED_VIEW.host; h.next(); h.next(); h.next(); });
    await p.click('#relring');
    ok(await settled(p), 'the ring stops it: ' + JSON.stringify(await said(p)));
    ok((await said(p)).some(x => /You ended early/.test(x)) && await runs(p) === before + 1, 'what was reached is saved: ' + JSON.stringify(await said(p)));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    ok(await go(p), 'running');
    await p.evaluate(() => { window.__said.length = 0; const h = REL_REVIEWED_VIEW.host; h.next(); h.next(); relLvHeard('stop', 0.95); });
    ok(await settled(p), 'and so does the word stop: ' + JSON.stringify(await said(p)));
    await p.cx.close();
  }

  g('THE CARD IS SHOWN · read aloud off, an ask not by voice, a voice that fails');
  {
    const p = await start(browser);
    await p.evaluate(() => relAudioSet('voice', false));
    await ask(p);
    const s = await seen(p);
    ok(s.open && s.card && !s.ring, 'read aloud off: the card as before: ' + JSON.stringify(s));
    await p.cx.close();
  }
  {
    const p = await open(browser);
    await p.evaluate(() => hubTry('quick release on the boss thing, 20 lines'));
    await p.waitForTimeout(500);
    const s = await seen(p);
    ok(s.open && s.card && !s.ring, 'typed, with no microphone on: the card as before: ' + JSON.stringify(s));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await p.cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, r => r.fulfill({ status: r.request().method() === 'OPTIONS' ? 204 : 503, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: '' }));
    await go(p);
    await p.waitForFunction(() => !document.getElementById('relring'), null, { timeout: 30000 }).catch(() => {});
    const s = await seen(p);
    ok(s.open && s.card && !s.ring, 'a voice that fails shows the card: ' + JSON.stringify(s));
    await p.cx.close();
  }

  g('THE TONE · 10, down toward 6, back to 10, lower for the heavy');
  {
    const p = await open(browser);
    const t = await p.evaluate(() => {
      const at = (sq, f) => { RUN.phase = 'run'; RUN.plan = new Array(10).fill('x'); RUN.dose = 10; RUN.pick = [{ sq: sq }]; const i = Math.round(f * 99); RUN.idx = Math.floor(i / 10); RUN.pass = i % 10; return relToneBeat(); };
      const out = { light: [0, 0.3, 0.6, 0.75, 1].map(f => at(4, f)), heavy: [0, 0.6, 1].map(f => at(10, f)) };
      RUN.phase = 'idle'; RUN.plan = []; return out; });
    ok(t.light[0] === 10 && t.light[1] < 10 && t.light[2] === 6 && t.light[3] === 6 && t.light[4] === 10, 'starts at 10, drifts to 6, lifts to 10: ' + JSON.stringify(t.light));
    ok(t.heavy[0] === 10 && t.heavy[1] < 6 && t.heavy[2] === 10, 'deeper for a heavier pattern: ' + JSON.stringify(t.heavy));
    await p.cx.close();
  }
  {
    const p = await start(browser);
    await p.evaluate(() => { CURP.ui = CURP.ui || {}; CURP.ui.tone = true; CURP.ui.audioV2 = true; CURP.ui.voice = true; });
    ok(await go(p), 'running with the tone on');
    await p.waitForTimeout(1500);
    const a = await p.evaluate(() => bedState());
    await p.evaluate(() => { const h = REL_REVIEWED_VIEW.host; for (let i = 0; i < 12; i++) h.next(); });
    await p.waitForTimeout(1500);
    const b = await p.evaluate(() => bedState());
    ok(a.on && b.on && a.beat > b.beat && b.beat < 10, 'the beat moves down as the lines go: ' + JSON.stringify([a.beat, b.beat]));
    await p.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (H.count() - fails.length) + ' passed, ' + fails.length + ' failed =====');
  process.exit(fails.length ? 1 : 0);
})();
