/* THE ONE WAY A TEST WALKS THE QUIZ, 21 December. Several gates walk it, so the
   walk lives in one place.

     walkV3(page, opts)    Ready, then 42 taps. opts.values is a list or a
                           function of the item index, opts.stopAfter ends early.

   It returns what it did. The gate that called it decides whether that was
   right. The walk of the archived 59 statement quiz left with it. */
/* Through the hello, 27 December: Next on each line, any number on the
   practice one. */
async function skipHello(page) {
  for (let i = 0; i < 9; i++) {
    const more = await page.evaluate(() => { const a = document.getElementById('qz3-ask'); if (!a.classList.contains('qz3-hello')) return false;
      (a.classList.contains('qz3-try') ? document.querySelectorAll('.qz3-n')[5] : document.getElementById('qz3-next')).click(); return true; });
    if (!more) break;
    await page.waitForTimeout(30);
  }
}
/* pressed, the numbers in their row (tests/quizv3.js drives the voice). */
async function walkV3(page, opts) {
  opts = opts || {};
  const valueOf = typeof opts.values === 'function' ? opts.values : (opts.values ? (i => opts.values[i]) : (i => (i * 7 + 3) % 11));
  const ready = () => page.waitForFunction(() => { const q = window.QZ3.state; return q.on === 'show' ? 'show' : q.on === 'end' ? 'end' : q.on === 'ask' && !q.beating && !q.showing ? 'ask' : false; }, null, { timeout: 20000 }).then(h => h.jsonValue());
  await page.click('#qz3-ready');
  await skipHello(page);
  let pressed = 0;
  while (pressed < 60) {
    const on = await ready();
    if (on === 'end') break;
    /* a clip may end or fail on its own between the look and the press */
    if (on === 'show') { await page.click('#qz3-skip', { timeout: 2000 }).catch(() => {}); continue; }
    await page.click('#qz3-nums button:nth-child(' + (Number(valueOf(pressed)) + 1) + ')');
    pressed++;
    if (opts.stopAfter && pressed >= opts.stopAfter) { await ready(); break; }
  }
  return { pressed };
}
module.exports = { walkV3, skipHello };
