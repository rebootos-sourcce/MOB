/* A badge, unlocked (atuned_src/ui/unlock.js, 26 December). Real Chromium:
   what opens, where, how tall, what it says, both answers kept, one after the
   other, the two sounds, motion off and a phone. */
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + (process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let pass = 0, fail = 0; const bad = [];
const ok = (c, m) => { if (c) { pass++; } else { fail++; bad.push(m); console.log('  FAIL  ' + m); } };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;

async function open(browser, w, h, keys, o) {
  o = o || {};
  const cx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: o.still ? 'reduce' : 'no-preference' });
  const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.route(/^https?:/, r => r.abort());
  await p.goto(FILE); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 120000 });
  await p.evaluate(() => { window.medBestEx = () => 0; window.sxDone = () => true; /* the wait for a first finished thing is meditation.js's too */ }); /* the Compass adventure's own panel (ui/unlock.js) is tests/meditation.js's to hold; here it is turned off so the panel under test stands alone */
  await p.evaluate(keys => { if (typeof OB !== 'undefined' && OB.open) obClose();
    window.__rang = []; const was = sfx; sfx = function (n) { if (/^un|^mark$|^secret$/.test(n)) window.__rang.push(n); return was.apply(this, arguments); };
    const x = PEOPLE.find(y => y.nm === 'Diane'), r = blankProfile(); r.name = 'Kit';
    CHILD.forEach(c => r.axes[c.nm] = { held: x.c[c.nm] || 0, opp: (x.rep && x.rep[c.nm]) || 0 });
    const LS = LAWSET[x.nm] || { _: LAW_DEFAULT }; SINAMES.forEach(l => r.laws[l] = LS[l] !== undefined ? LS[l] : LS._);
    r.soul = { doms: [x.dom], arcs: [x.a1, x.a2], roots: [] }; pImport(JSON.stringify(r));
    const now = new Date().toISOString(), v = achRuleOf(CURP, 'ch:cf:Shame');
    CURP.achieve = { v: 1, marks: keys.map(k => ({ k: k === 'shame' ? 'lv:' + chalLevels(v) + ':ch:cf:Shame' : k, at: now, v: v, ev: ['state:x'] })) };
    setTab(TAB.STORY); render(); }, keys);
  return p; }
const read = p => p.evaluate(() => { const P = document.querySelector('.sxp-ul'); if (!P) return null; const r = P.getBoundingClientRect(), q = sxGeo();
  return { h: Math.round(r.height), circle: Math.floor(2 * q.rf), mid: Math.round(r.left + r.width / 2 - q.cx), top: Math.round(r.top), face: Math.round(q.cy + q.rf),
    text: P.innerText.replace(/\n+/g, '|'), ring: !!document.querySelector('svg.sxr'), n: document.querySelectorAll('.sxp').length }; });
/* the words are up once the last button is showing */
const landed = p => p.waitForFunction(() => { const b = document.querySelector('.sxp-ul [data-sx=gone]'); return b && b.style.visibility !== 'hidden' && +b.style.opacity > .7; }, null, { timeout: 90000 });

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  g('gold on the left, then green on the right, one after the other');
  { const p = await open(browser, 1440, 900, ['shame', 'mark:aimed']);
    await landed(p);
    let a = await read(p);
    ok(a.mid < 0 && a.text === 'You unlocked|Worth|Shame practice, done on 63 days.|See it|Dismiss', 'a fetter is gold, on the left, named by what comes in its place: ' + J(a));
    ok(a.n === 1 && a.ring && a.h <= a.circle, 'one panel, a ring, never taller than the circle: ' + J(a));
    ok(J(await p.evaluate(() => window.__rang)) === '["ungold"]', 'it rings once, its own sound: ' + J(await p.evaluate(() => window.__rang)));
    await p.click('.sxp-ul [data-sx=gone]');
    await p.waitForFunction(() => /Purpose set/.test((document.querySelector('.sxp-ul') || {}).innerText || ''), null, { timeout: 30000 });
    await landed(p);
    a = await read(p);
    ok(a.mid > 0 && a.n === 1 && a.h <= a.circle, 'then the mark, green, on the right: ' + J(a));
    ok(J(await p.evaluate(() => window.__rang)) === '["ungold","ungreen"]', 'one sound each: ' + J(await p.evaluate(() => window.__rang)));
    await p.click('.sxp-ul [data-sx=seeit]');
    ok(await p.evaluate(() => S.tab === TAB.ACHIEVE && ACH.sel === 'mark:aimed'), 'See it opens Achievements on that badge');
    ok(await p.evaluate(() => secretList(CURP).filter(r => r.k === 'ach' && r.a).length) === 2, 'both answers are on the record');
    await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(2500);
    a = await read(p);
    ok(!a || !/Worth\||Purpose set/.test(a.text), 'and neither comes back: ' + J(a));
    ok(await p.evaluate(() => { const e = []; validateProfile(JSON.parse(JSON.stringify(CURP)), e); return !e.join().includes('secrets'); }), 'the record still loads');
    const past = await p.evaluate(() => sxAll().filter(m => /ach:(ch:cf:Shame|mark:aimed)$/.test(m.id)).length);
    ok(past === 2, 'show me my secrets still holds them: ' + past);
    ok(p.errs.length === 0, 'no error: ' + J(p.errs)); await p.cx.close(); }
  g('Escape is Dismiss; a release holds it');
  { const p = await open(browser, 1280, 800, ['mark:aimed']);
    await landed(p); const a = await read(p);
    ok(a.h <= a.circle, 'inside the circle at 1280: ' + J(a));
    await p.keyboard.press('Escape');
    await p.waitForTimeout(900);
    ok(await p.evaluate(() => !!secretRow(CURP, 'ach:mark:aimed').a), 'Escape answers it');
    ok(await p.evaluate(() => { FS.up = FS.wait = false; RUN.open = true; const x = ulTakes('aimed'); RUN.open = false; return !x && ulTakes('aimed'); }), 'in a release the mark keeps its sound; outside one the panel takes it');
    await p.evaluate(() => { CURP.achieve.marks.push({ k: 'mark:told', at: new Date().toISOString(), v: 1, ev: ['state:told'] }); ulSeen(['told']); render(); });
    await p.waitForTimeout(2500);
    ok(!(await p.evaluate(() => /First story/.test((document.querySelector('.sxp-ul') || {}).innerText || '') || ulNext() && ulNext().ach === 'mark:told')), 'one the release already showed opens no panel');
    ok(p.errs.length === 0, 'no error: ' + J(p.errs)); await p.cx.close(); }
  g('a complex in gold, a finished quest in green, and both on the page');
  { const p = await open(browser, 1440, 900, [], { still: true });
    const first = await p.evaluate(() => {
      const t = achStackRows(achievementsRead(CURP, {})).find(x => x.id === 'cx:dominance_enforcement'), now = new Date().toISOString();
      CURP.achieve.marks = t.parts.map(id => ({ k: 'lv:' + chalLevels(achRuleOf(CURP, id)) + ':' + id, at: now, v: achRuleOf(CURP, id), ev: ['state:x'] }));
      const rows = achRows().filter(x => x.label === 'stack');
      return { n: rows.length, bare: rows.filter(x => !BADGEART.has(x.id)).map(x => x.id).concat(['mark:mainquest', 'mark:sidequest'].filter(x => !BADGEART.has(x))),
        next: achUnlocks(CURP).map(x => x.t.id + ' ' + x.side) }; });
    ok(first.n === 29 && !first.bare.length, 'every complex, hyper complex and quest has a picture: ' + J(first));
    ok(first.next.includes('cx:dominance_enforcement gold'), 'earned through its saboteurs: ' + J(first.next));
    await p.evaluate(() => { render(); });
    await p.waitForFunction(() => !!document.querySelector('.sxp-ul'), null, { timeout: 30000 });
    for (let i = 0; i < 2; i++) { await landed(p); await p.click('.sxp-ul [data-sx=gone]'); await p.waitForTimeout(900); }
    await landed(p); let a = await read(p);
    ok(a.mid < 0 && /Dominance Enforcement\|Every saboteur in this complex is earned\./.test(a.text), 'after its two saboteurs, the complex, in gold: ' + J(a));
    await p.click('.sxp-ul [data-sx=seeit]');
    const page = await p.evaluate(() => { const at = id => document.querySelector('#ach [data-id="' + id + '"]');
      return { earned: !!at('cx:dominance_enforcement').closest('[data-grp=earned]'), seat: at('hy:collapse').closest('.ach-band').getAttribute('data-band'),
        card: document.querySelector('#rdrill').innerText }; });
    ok(page.earned && page.seat === 'Root' && /Its saboteurs/i.test(page.card) && /A complex\. Earned/.test(page.card), 'it stands in Earned, a hyper complex in its seat, and the card names its saboteurs: ' + J(page).slice(0, 400));
    await p.evaluate(() => { if (typeof rdClose === 'function') rdClose(); setTab(TAB.STORY);
      CURP.achieve.marks = [{ k: 'mark:mainquest', at: new Date().toISOString(), v: 1, ev: ['state:mainquest'] }]; render(); });
    await p.waitForFunction(() => /First main quest/.test((document.querySelector('.sxp-ul') || {}).innerText || ''), null, { timeout: 30000 });
    await landed(p); a = await read(p);
    ok(a.mid > 0, 'a finished main quest opens in green: ' + J(a));
    ok(p.errs.length === 0, 'no error: ' + J(p.errs)); await p.cx.close(); }
  g('a teacher, and motion off');
  { const p = await open(browser, 1440, 900, ['lv:' + 3 + ':ch:st:DE'], { still: true });
    await p.waitForTimeout(3000);
    await p.evaluate(() => { const id = 'ch:st:DE'; CURP.achieve.marks = [{ k: 'lv:' + chalLevels(achRuleOf(CURP, id)) + ':' + id, at: new Date().toISOString(), v: achRuleOf(CURP, id), ev: ['state:x'] }]; render(); });
    await landed(p).catch(async () => console.log(J(await p.evaluate(() => [achUnlocks(CURP).map(x => x.t.id), SX.id, SX.step, sxQuiet(), (document.querySelector('.sxp-ul') || {}).outerHTML]))));
    const a = await read(p);
    ok(a && /Temperance/.test(a.text) && a.mid > 0, 'a teacher is green, and with motion off it is simply there: ' + J(a));
    ok(p.errs.length === 0, 'no error: ' + J(p.errs)); await p.cx.close(); }
  g('on a phone');
  { const p = await open(browser, 390, 844, ['shame']);
    await p.waitForSelector('.sxp-ul', { timeout: 90000 });
    await p.evaluate(() => document.querySelector('.sxp-ul').scrollIntoView({ block: 'center' }));
    await landed(p); const a = await read(p);
    ok(a.h <= a.circle && a.top >= a.face - 1 && Math.abs(a.mid) <= 2, 'the same panel under the circle: ' + J(a));
    ok(p.errs.length === 0, 'no error: ' + J(p.errs)); await p.cx.close(); }
  await browser.close();
  console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
  if (fail) { console.log('  FAILED: ' + bad.join('\n  FAILED: ')); process.exit(1); }
})();
