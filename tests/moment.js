#!/usr/bin/env node
/* THE MOMENT A RELEASE LANDS, 26 December (ui/moment.js). Only the released
   places are drawn in CQ's own circle; notes only when something moved; the
   card comes back; heavier gets nothing;
   a press skips it and every button stays live; sound off and reduced motion
   are honoured; nothing is written on the Story page.
   env NODE_PATH=$(npm root -g) node tests/moment.js */
const path = require('path');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('  FAIL ' + m); } };
const J = x => JSON.stringify(x);
(async () => {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  try {
    for (const [W, H, rm] of (process.env.ONE ? [[1600, 1000, false]] : [[1600, 1000, false], [390, 844, false], [1600, 1000, true]])) {
      const tag = '@' + W + (rm ? ' reduced' : '') + ' ';
      const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: rm ? 'reduce' : 'no-preference' });
      const p = await cx.newPage();
      const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(FILE, { waitUntil: 'load' });
      await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
      await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function (l, o) { window.SAID.push(l); if (o && o.onEnd) o.onEnd(true); return true; }; window.SAID = [];
        relVoiceWanted = () => true; srcVoiceWhyNot = () => ''; REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, 5);
        window.NOTES = 0; const was = momentSound; momentSound = function () { const k = was(); if (k) NOTES++; return k; }; });
      await p.mouse.click(5, H - 5);
      await p.evaluate(() => { setTab(TAB.STORY); ST_TEXT = 'My boss shouted at me and I was furious and ashamed and afraid.'; ST_PARSED = parseStory(ST_TEXT); stCommit(); fsClose(); SFX_HEAVY_UNTIL = 0; });
      const run = async () => {
        await p.evaluate(() => { try { rdClose(); } catch (e) {} CHEER.at = 0; relPick(W.filter(n => n.cf).sort((a, b) => b.sq - a.sq).slice(0, 4).map(n => n.i)); relBegin(); });
        await p.waitForFunction(() => RUN.phase === 'run', null, { timeout: 30000 }).catch(() => {});
        await p.evaluate(() => { RUN.halted = false; RUN.idx = RUN.plan.length; relCoolDown(); const k = document.getElementById('relrest'); if (k) k.click(); });
        await p.waitForTimeout(150); await p.evaluate(() => { NOTES = 0; SAID.length = 0; });
      };
      const state = () => p.evaluate(() => { const c = document.getElementById('moment'); if (!c) return { on: false, card: RUN.open, hidden: document.getElementById('rel').style.visibility === 'hidden' };
        const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let lit = 0; for (let i = 0; i < d.length; i += 16) if (d[i + 3] > 100 && d[i] + d[i + 1] + d[i + 2] > 200) lit++;
        return { on: true, card: RUN.open, hidden: document.getElementById('rel').style.visibility === 'hidden', lit, through: getComputedStyle(c).pointerEvents, words: document.getElementById('story').innerText.length }; });
      /* on a loaded runner the answer's 300 ms and the first frame come late, so
         each look waits for the thing and not for a count of milliseconds */
      const flying = () => p.waitForFunction(() => !!document.getElementById('moment'), null, { timeout: 15000 }).catch(() => {});
      const until = async f => { for (let i = 0; i < 150; i++) { if (await f()) return; await p.waitForTimeout(100); } };
      await run();
      ok(!(await state()).on, tag + 'nothing plays while the card waits for an answer');
      await p.evaluate(() => relAnswer('something_moved')); await until(async () => (await state()).lit > 5);
      let s = await state();
      await p.waitForTimeout(300);
      ok(s.on && s.card && s.hidden && s.lit > 5 && s.through === 'none', tag + 'an answer sets the card aside and the released places are lit, the pointer passing through ' + J(s));
      const circle = await p.evaluate(() => { const f = document.getElementById('srcface'), q = f.getBoundingClientRect(), m = SrcFace.rim(), cq = m.rf * q.width / m.w, d = momentDisc(),
        c = document.getElementById('moment'), k = c.width / innerWidth, a = r => c.getContext('2d').getImageData(Math.round(d.x * k), Math.round((d.y - r) * k), 1, 1).data[3];
        return { cq: +cq.toFixed(1), r: +d.r.toFixed(1), dx: Math.round(d.x - q.left - q.width / 2), inside: a(cq - 3), outside: a(cq + 3) }; });
      ok(Math.abs(circle.r - circle.cq) < 1 && circle.dx === 0 && circle.inside > 200 && circle.outside === 0, tag + "the circle is CQ's own, size and place " + J(circle));
      ok((await p.evaluate(() => NOTES)) === 1, tag + 'something moved: the three notes, once');
      await until(() => p.evaluate(() => SAID.filter(Boolean).length > 0));
      const said = await p.evaluate(() => SAID);
      ok(said.length === 1 && /You did that\.$|your work\.$/.test(said[0]), tag + 'and one line from CQ ' + J(said));
      await until(async () => !(await state()).on);
      s = await state();
      const back = await p.evaluate(() => ({ said: !!document.getElementById('relsaid'), badge: document.querySelectorAll('.rel-mark-pic').length, lr: /Left and right/.test(document.getElementById('rel').textContent) }));
      ok(!s.on && s.card && !s.hidden && back.said && back.lr, tag + 'then quiet, and the card is back with its results ' + J(back));
      ok(back.badge >= 1, tag + 'the badge this release earned shows with its picture ' + J(back));

      await run(); await p.evaluate(() => relAnswer('something_moved')); await flying();
      await p.mouse.click(5, H - 5);
      s = await state();
      ok(!s.on && s.card && !s.hidden, tag + 'a press skips it and the card is back ' + J(s));
      await p.waitForTimeout(3200);
      const q = await p.evaluate(() => SAID.filter(Boolean)); ok(!q.length, tag + 'and a skipped one says nothing after ' + J(q));

      for (const k of ['heavier', 'nothing_changed', 'not_sure']) {
        await run(); await p.evaluate(k => relAnswer(k), k); await p.waitForTimeout(600);
        s = await state();
        ok(!s.on && s.card && !s.hidden, tag + k + ': no moment, and the card stays ' + J(s));
        await p.evaluate(() => relClose()); await p.waitForTimeout(400);
        ok(!(await state()).on && !(await p.evaluate(() => NOTES)), tag + k + ': nor on Done');
      }
      /* the picture is for a saboteur gone whole, never for lighter */
      const pics = await p.evaluate(async () => { const ev = (gone, lighter) => ({ id: 'x', left: 3, places: [{ i: W.filter(n => n.cf)[0].i, from: 5, to: 2 }], aimed: ['Judge'], sab: { gone, lighter, heavier: [], new: [] } });
        const out = {}; momentPlay(ev(['Judge'], []), false); out.gone = MOM.run.badge; momentStop(); momentPlay(ev([], [{ nm: 'Judge', from: 3, to: 2 }]), false); out.lighter = MOM.run.badge; momentStop();
        momentPlay(ev([], []), false, document.getElementById('rel')); await new Promise(r => setTimeout(r, 400)); out.shows = [...document.querySelectorAll('#rel *')].filter(e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true })).length; momentStop();
        const b = momentBadge(ev(['Judge'], [])), c = document.createElement('canvas'); c.width = innerWidth; c.height = innerHeight; const g = c.getContext('2d'), T = [];
        for (let t = 2.5; t < 5; t += 0.1) { const a = performance.now(); momentFrame(g, momentDisc(), [], 1, t, false, b); g.getImageData(0, 0, 1, 1); T.push(performance.now() - a); }
        T.sort((a, b) => a - b); out.p95 = +T[Math.floor(T.length * 0.95)].toFixed(1); return out; });
      ok(pics.gone === 'ch:sab:judge' && !pics.lighter, tag + 'a gone saboteur gets its picture and a lighter one does not ' + J(pics));
      ok(pics.shows === 0, tag + 'nothing of the card shows while it stands aside ' + pics.shows);
      ok(pics.p95 < 33, tag + 'a picture frame fits thirty a second ' + pics.p95);

      for (const how of ['Done', 'Skip then Done']) {
        await run(); await p.evaluate(h => { if (h !== 'Done') relAskSkip(); relClose(); }, how); await p.waitForTimeout(700);
        s = await state();
        ok(!s.on && !(await p.evaluate(() => NOTES)), tag + 'no answer, ' + how + ': no flight ' + J(s));
      }

      await run(); await p.evaluate(() => { sfxSwitch(false); relAnswer('something_moved'); }); await flying();
      ok((await state()).on && !(await p.evaluate(() => NOTES)), tag + 'sound off: light and no notes');
      /* on the same run: one more release would outrun the gift's patterns */
      if (rm) ok(await p.evaluate(() => new Promise(done => { const c = document.getElementById('moment'), a = c && c.toDataURL();
        setTimeout(() => done(!!c && a === c.toDataURL()), 900); })), tag + 'motion off: one still, start to end');
      await p.evaluate(() => { momentStop(); sfxSwitch(true); });

      /* the curves and the circle: hand drawn motion uses the four named
         curves, none of them straight, and the dark disc is CQ's size in
         every frame while it is there */
      const m = await p.evaluate(() => {
        const bent = ['out', 'in', 'move', 'breath'].every(k => { const f = MOTION[k]; let last = 0, up = true, off = 0; for (let i = 0; i <= 100; i++) { const v = f(i / 100); if (v < last - 1e-9) up = false; last = v; off = Math.max(off, Math.abs(v - i / 100)); } return up && f(0) === 0 && f(1) === 1 && off > 0.05 && /^cubic-bezier/.test(MOTION.css[k]); });
        const c = document.createElement('canvas'); c.width = innerWidth; c.height = innerHeight; const g = c.getContext('2d'), d = momentDisc(), grew = [];
        for (const end of [MOM_END, MOM_END_BADGE]) { const badge = end === MOM_END_BADGE ? momentBadge({ aimed: ['Judge'], sab: { gone: ['Judge'] } }) : null;
          for (let t = 0; t < end; t += 0.1) { momentFrame(g, d, [], 1, t, false, badge); for (let a = 0; a < 6.28; a += 0.8) if (g.getImageData(Math.round(d.x + (d.r + 3) * Math.cos(a)), Math.round(d.y + (d.r + 3) * Math.sin(a)), 1, 1).data[3]) grew.push(+t.toFixed(1)); } }
        momentFrame(g, d, [], 1, MOM_END - 0.6, false); const at = k => g.getImageData(Math.round(d.x + d.r * k), Math.round(d.y), 1, 1).data[3];
        return { bent, grew: grew.slice(0, 5), middle: at(0.1), edge: at(0.8) }; });
      ok(m.bent, tag + 'the four named curves rise from 0 to 1 and none is a straight line');
      ok(!m.grew.length, tag + 'the circle never grows ' + J(m.grew));
      ok(m.middle < m.edge, tag + "CQ's light returns from the middle out " + J(m));
      if (!rm) { await run(); await p.evaluate(() => relAnswer('something_moved')); await flying(); await p.evaluate(() => momentStop());
        const e = await p.evaluate(() => document.getElementById('rel').getAnimations().map(a => a.effect.getTiming().easing).filter(x => /cubic/.test(x)));
        ok(e.length >= 1, tag + 'the card comes back on a curve ' + J(e)); }
      const cost = await p.evaluate(() => { const c = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1); c.width = innerWidth * dpr; c.height = innerHeight * dpr; const g = c.getContext('2d'); g.scale(dpr, dpr);
        const places = momentPlaces({ places: W.filter(n => n.cf).slice(0, 12).map(n => ({ i: n.i, from: 5, to: 3 })) }), d = momentDisc(), T = [];
        for (let t = 0; t < MOM_END; t += 0.1) { const a = performance.now(); momentFrame(g, d, places, 1, t, false); g.getImageData(0, 0, 1, 1); T.push(performance.now() - a); }
        T.sort((a, b) => a - b); return { p50: +T[T.length >> 1].toFixed(1), p95: +T[Math.floor(T.length * 0.95)].toFixed(1) }; });
      console.log('  ' + tag + 'frame time ms ' + J(cost));
      ok(cost.p95 < 33, tag + 'a frame fits thirty a second ' + J(cost));
      ok(!errs.length, tag + 'no page errors ' + J(errs));
      await cx.close();
    }
  } catch (e) { fail++; console.log('  FAIL ' + e.message); }
  await browser.close();
  console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
  process.exit(fail ? 1 : 0);
})();
