/* THE OBSERVER TEST, ANSWERED THE WAY A PERSON ANSWERS IT. Since 24 December
   it stands between Begin and a person's first release (ftBefore,
   atuned_src/ui/firsttests.js), and a walk that pressed Begin and waited read
   "phase welcome" for ever and said the release never finishes. The product
   was right and the walk was stale. This presses the test's own controls to
   its end, whose last press starts the release. tests/firsttests.js owns the
   test itself: its clock, its words, its refusals.

   Returns how many presses it took: 0 when no test stood there, -1 when it
   never came to its end, so a caller can hold both. */
const answerObserver = async page => {
  await page.waitForTimeout(150);
  if (!await page.$('#ft')) return 0;
  for (let n = 1; n <= 60; n++) {
    const a = await page.evaluate(() => {
      const e = document.getElementById('ft'); if (!e) return '';
      const b = ['done', 'answer', 'begin', 'next'].map(k => e.querySelector('[data-fta="' + k + '"]')).find(x => x && !x.disabled);
      return b ? b.getAttribute('data-fta') : ''; });
    if (!a) return -1;
    await page.click('#ft [data-fta="' + a + '"]', { timeout: 5000 });
    if (a === 'done') return await page.$('#ft') ? -1 : n;
  }
  return -1; };
module.exports = { answerObserver };
