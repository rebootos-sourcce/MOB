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
async function walkV3(page, opts) {
  opts = opts || {};
  const valueOf = typeof opts.values === 'function' ? opts.values : (opts.values ? (i => opts.values[i]) : (i => (i * 7 + 3) % 11));
  await page.click('#qz3-ready');
  let pressed = 0;
  for (let i = 0; i < 60; i++) {
    const open = await page.evaluate(() => { const l = document.getElementById('qz3-line'); const a = document.getElementById('qz3-ask'); return !a.hidden && !!l.textContent; });
    if (!open) {
      const done = await page.evaluate(() => !document.getElementById('qz3-end').hidden);
      if (done) break;
      await page.waitForTimeout(150); continue;
    }
    const v = valueOf(pressed);
    await page.click('#qz3-stops .qz3-stop[data-v="' + v + '"]');
    pressed++;
    await page.waitForTimeout(opts.settle == null ? 360 : opts.settle);
    if (opts.stopAfter && pressed >= opts.stopAfter) break;
  }
  return { pressed };
}
module.exports = { walkOld, walkV3 };
