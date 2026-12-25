#!/usr/bin/env node
/* ============================================================
   THE LENS SAYS ONLY WHAT IS THEIRS, 25 December. node tests/lenswords.js

   "He walked past me at work today and said nothing." drew "Heart, Sad" and
   "Throat, Disgust" on the lens: a feeling and a body place the person never
   said. The ruling: a body place or a feeling shows only when the person named
   it or agreed to it, and a guess is scored silently. The light stays; the
   word goes. This drives the real page at 1600 and 390 and reads every word
   the canvas is asked to draw and every word on the page around it.
   Red on the build before it. Read the counts off the run.
   ============================================================ */
'use strict';
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const FILE = process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html');
let n = 0; const fails = [], ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const PLACE = /\b(?:Heart|Throat|Solar|Sacral|Root|Crown|3rd Eye|chest|stomach)\b/, FEEL = /\b(?:Sad|Sadness|Disgust|Disgusted|Fear|Scared|Shame|Ashamed|Anger|Angry|Grief|Apathy|Guilt|Pride)\b/i;
(async () => {
  const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); fs.createReadStream(FILE).pipe(r); }); await new Promise(z => srv.listen(0, z));
  const B = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    const cx = await B.newContext({ viewport: { width: w, height: h } });
    await cx.route(u => !/^(http:\/\/localhost:|data:|blob:)/.test(u.href), r => r.abort());
    await cx.addInitScript(() => { window.__ft = {}; const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (t) { window.__ft[t] = 1; return f.apply(this, arguments); }; });
    const p = await cx.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e.message)));
    await p.goto('http://localhost:' + srv.address().port + '/source.html', { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }); await p.waitForTimeout(400);
    /* one line in a new record, said to CQ, and what the lens draws for it */
    const tell = async (text, verdict) => {
      await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); const o = blankProfile('Test'); o.id = 'lens' + Math.random().toString(36).slice(2, 8); PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; srcFresh(); ST_TEXT = ''; STV.chat = true; SrcFace.clear(); setTab(TAB.STORY); render(); });
      await p.waitForTimeout(500);
      await p.evaluate(([t, v]) => { window.__ft = {}; srcTurnCommit(t); if (v) SRC_VERDICTS = v; SrcFace.read(t, { fast: true }); }, [text, verdict || null]);
      await p.waitForFunction(() => SrcFace.state().seats.length > 0, null, { timeout: 15000 }).catch(() => {});
      await p.waitForTimeout(3500);
      return p.evaluate(() => { const o = [], W = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let x;
        while ((x = W.nextNode())) { const e = x.parentElement; if (!e || /^(SCRIPT|STYLE)$/.test(e.tagName) || !e.closest('.stage') || !x.data.trim()) continue; const b = e.getBoundingClientRect(); if (b.width && e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) o.push(x.data.trim()); }
        return { drawn: Object.keys(window.__ft), seats: SrcFace.state().seats, page: o }; });
    };
    for (const t of ['He walked past me at work today and said nothing.', 'My boss was angry and shouted at me.', 'I was not sad about it.']) {
      const r = await tell(t), bad = r.drawn.filter(x => PLACE.test(x) || FEEL.test(x));
      ok(!bad.length, w + ' "' + t + '": the lens draws no place and no feeling, ' + JSON.stringify(bad));
      if (/walked/.test(t)) {
        ok(r.seats.length > 0, w + ' and the light still lands, on ' + r.seats.length + ' seats');
        const on = r.page.filter(x => (PLACE.test(x) || FEEL.test(x)) && x.length < 200);
        ok(!on.length, w + ' and nothing on the page around it says one, ' + JSON.stringify(on)); }
    }
    let r = await tell('I felt so sad and my chest went tight.');
    ok(r.drawn.some(x => /Heart/.test(x)) && r.drawn.some(x => /Sad/.test(x)), w + ' a place and a feeling they said are drawn, ' + JSON.stringify(r.drawn));
    ok(!r.drawn.some(x => /Throat|Solar|Root|Crown|Sacral|3rd/.test(x)), w + ' and no other place');
    r = await tell('My mother left without a word.', [{ seat: 'heart', v: 'yes' }]);
    ok(!r.seats.some(s => s.seat === 'Heart') || r.drawn.some(x => /Heart/.test(x)), w + ' a place they said yes to is drawn, ' + JSON.stringify([r.seats.map(s => s.seat), r.drawn]));
    ok(!errs.length, w + ' no page errors, ' + errs.join(' | ')); await cx.close();
  }
  await B.close(); srv.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
