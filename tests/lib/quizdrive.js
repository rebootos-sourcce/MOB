/* THE ONE WAY A TEST WALKS THE QUIZ, 21 December (quiz v3 slice 0a/A3). Three
   gates each carried their own copy of the walk, and each copy clicked
   #intake-skip, so removing the skip (slice 0b) would have reddened all of them
   at once. They call this instead, and the skip lives in one place.

     walkOld(page, opts)   the 59 statements quiz: answers each with its own
                           button, passes the interstitials, and either skips the
                           intake (intake:'skip', the default until slice 0b) or
                           fills it in (intake:'fill', name and date).
     walkV3(page, opts)    ?quiz=3: Ready, then 42 taps. opts.values is a list
                           or a function of the item index.

   Both return what they did, and never throw on a screen they do not know:
   the gate that called them decides whether the walk was right. */
async function walkOld(page, opts) {
  opts = opts || {};
  const valueOf = opts.value || (() => 7);
  const intake = opts.intake || 'skip';
  const max = opts.maxSteps || 200;
  let steps = 0, pressed = 0, fell = false, reached = false;
  for (;;) {
    const step = await page.evaluate(() => { const s = STEPS[state.screen]; return s ? { type: s.type, qIndex: s.qIndex } : null; });
    if (!step) { fell = true; break; }
    if (step.type === 'results') { reached = true; break; }
    if (++steps > max) break;
    if (step.type === 'q') {
      const v = valueOf(pressed, step.qIndex);
      try { await page.click('.scale-stop[data-i="' + step.qIndex + '"][data-v="' + v + '"]', { timeout: 3000 }); pressed++; }
      catch (e) { break; }
      await page.click('#quizNextBtn').catch(() => {});
    } else if (step.type === 'interstitial') {
      await page.evaluate(() => { const s = STEPS[state.screen]; const el = document.getElementById('int-' + s.afterBlock); if (el) el.click(); });
    } else if (step.type === 'intake') {
      if (intake === 'fill') {
        await page.fill('#in-first', opts.first || 'Test');
        await page.fill('#in-last', opts.last || 'Person');
        if (opts.date) await page.fill('#in-date', opts.date);
        await page.click('#intake-continue');
      } else {
        await page.click('#intake-skip').catch(() => {});
      }
    } else break;
  }
  return { steps, pressed, fell, reached };
}
/* typed through the keyboard button, 25 December: the row of eleven is gone
   and the 42 are said out loud (tests/quizv3.js drives the voice). */
async function walkV3(page, opts) {
  opts = opts || {};
  const valueOf = typeof opts.values === 'function' ? opts.values : (opts.values ? (i => opts.values[i]) : (i => (i * 7 + 3) % 11));
  const ready = () => page.waitForFunction(() => { const q = window.QZ3.state; return q.on === 'show' ? 'show' : q.on === 'end' ? 'end' : q.on === 'ask' && !q.beating && !q.showing ? 'ask' : false; }, null, { timeout: 20000 }).then(h => h.jsonValue());
  await page.click('#qz3-ready');
  let pressed = 0;
  while (pressed < 60) {
    const on = await ready();
    if (on === 'end') break;
    /* a clip may end or fail on its own between the look and the press */
    if (on === 'show') { await page.click('#qz3-skip', { timeout: 2000 }).catch(() => {}); continue; }
    if (await page.isHidden('#qz3-type')) await page.click('#qz3-key');
    await page.fill('#qz3-num', String(valueOf(pressed)));
    await page.press('#qz3-num', 'Enter');
    pressed++;
    if (opts.stopAfter && pressed >= opts.stopAfter) { await ready(); break; }
  }
  return { pressed };
}
module.exports = { walkOld, walkV3 };
