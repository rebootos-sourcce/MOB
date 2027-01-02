/* ============================================================
   THE DAILY, the Summary's first view. node tests/thedaily.js

   The owner, on the design he approved, 2 January: "All right. For the
   summary, let's go with this... it should just be one person. They shouldn't
   have their name. They're already logged in."

   Six panels that turn over, from the loaded person's own record. This holds
   that no name is on it, that the signs are the right ones and never guessed,
   that every sign, animal and number has words, that nothing heavy is ever
   printed, that nothing is cut off, and that the old page is still reachable
   behind the one button. Not tests/daily.js, which belongs to another feature.
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + (process.env.ATUNED_FILE || path.resolve(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; console.log((c ? '  ok    ' : '  FAIL  ') + m); if (!c) fails.push(m); };
const LABELS = ['Sun sign', 'Moon sign', 'Rising sign', 'Chinese sign', 'Life path number', 'All together'];
/* the test's own list and not the engine's, so a hole in the engine's shows */
const HEAVY = /\b(die[ds]?|dying|dead|death|funeral|grief|griev|shame|ashamed|abus|assault|rape|suicid|kill|divorce|miscarr|cancer|diagnos|fracture|surgery|hospital|overdose|violence|hate[ds]?|mother|father|mom\b|dad\b)/i;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const errs = [];
  const open = async (w, h, extra) => {
    const cx = await browser.newContext(Object.assign({ viewport: { width: w, height: h } }, extra));
    await cx.route(/^https?:/, r => r.abort());
    const p = await cx.newPage(); p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); if (typeof pagePopSeenAll === 'function') pagePopSeenAll(); });
    return p;
  };
  const go = async (p, who) => { await p.evaluate(who => { loadP(who ? PEOPLE.findIndex(x => x.nm === who) : 0); setTab(TAB.SUMMARY); render(); }, who); await p.waitForTimeout(800); };
  const cards = p => p.evaluate(() => [...document.querySelectorAll('#tdy .tdy-c')].map(c => {
    const t = s => { const e = c.querySelector(s); return e ? e.textContent : ''; };
    return { h: t('.tdy-f .tdy-h'), name: t('.tdy-n'), front: t('.tdy-l'), back: t('.tdy-k') }; }));
  /* every face that is cut off, by panel */
  const clipped = p => p.evaluate(() => [...document.querySelectorAll('#tdy .tdy-f,#tdy .tdy-k')].filter(f => {
    if (f.scrollHeight > f.clientHeight + 1 || f.scrollWidth > f.clientWidth + 1) return true;
    const b = f.getBoundingClientRect();
    return [...f.querySelectorAll('.tdy-h,.tdy-w,.tdy-n,.tdy-l,.tdy-e,.tdy-t')].some(e => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().width > b.width);
  }).map(f => f.closest('.tdy-c').dataset.k + (f.classList.contains('tdy-k') ? ' back' : ' front')));
  const overlap = p => p.evaluate(() => [...document.querySelectorAll('#tdy .tdy-f')].filter(f => {
    const art = f.querySelector(':scope>.tdy-art'), nm = f.querySelector('.tdy-n'); if (!art || !nm) return false;
    /* the words themselves and not their block, which runs the panel's width */
    const a = art.getBoundingClientRect(), b = nm.getBoundingClientRect();
    const words = [...f.querySelectorAll('.tdy-h,.tdy-w')].flatMap(e => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()]; });
    return a.bottom > b.top + 2 || words.some(w => w.right > a.left + 2 && w.bottom > a.top + 2 && w.top < a.bottom);
  }).map(f => f.closest('.tdy-c').dataset.k));

  const p = await open(1440, 900);

  console.log('\n=== the words ===');
  await go(p, 'Derek');
  const T = await p.evaluate(() => {
    const signs = Object.keys(TDY_SIGN), animals = Object.keys(TDY_ANIMAL), nums = Object.keys(TDY_PATH).map(Number);
    return { signs: signs.length, animals: animals.length, nums,
      fronts: ['sun', 'moon', 'rising'].map(k => new Set(signs.map(s => TDY_SIGN[s][k][0])).size),
      af: new Set(animals.map(a => TDY_ANIMAL[a].front)).size, art: animals.filter(a => TDY_ART[a]).length,
      pf: new Set(nums.map(x => TDY_PATH[x].front)).size,
      few: signs.filter(s => new Set(TDY_SIGN[s].go).size < 3).concat(animals.filter(a => TDY_ANIMAL[a].go.length < 3), nums.filter(x => TDY_PATH[x].go.length < 3)),
      all: JSON.stringify([TDY_SIGN, TDY_ANIMAL, TDY_PATH]) };
  });
  ok(T.signs === 12 && T.fronts.join() === '12,12,12', 'all twelve signs have their own front line as sun, moon and rising: ' + T.fronts);
  ok(T.animals === 12 && T.af === 12 && T.art === 12, 'twelve animals, each with its own line and drawing: ' + [T.animals, T.af, T.art]);
  ok(T.nums.join() === '1,2,3,4,5,6,7,8,9,11,22,33' && T.pf === 12, 'life paths 1 to 9, 11, 22 and 33 each have a line');
  ok(!T.few.length, 'every one has several actions to try: ' + T.few);
  const soft = (T.all.match(/\b(energy|vibration|universe|soul|sacred|aligned|destiny|magic|heal\w*|doctor|cure)\b|\u2014|\d\s?%/gi) || []);
  ok(!soft.length, 'no banned word, percent or long dash in the tables: ' + soft.slice(0, 6));

  console.log('\n=== Derek and Sofia ===');
  const WANT = { Derek: { names: ['Capricorn', 'Virgo', 'Capricorn', 'Fire Tiger', 'Nine'], fronts: ['You keep going when other people stop.', 'You notice what\u2019s wrong first.', 'You look like you\u2019ve got it handled.', 'You jump first and think after.', 'You finish what other people drop.'], all: 'You start fast, you don\u2019t quit, and you see every flaw.' },
    Sofia: { names: ['Pisces', 'Capricorn', 'Aquarius', 'Wood Ox', 'Four'], fronts: ['You soak up how everyone feels.', 'You keep it in and keep working.', 'You stand a little outside and watch.', 'You carry the weight and don\u2019t complain.', 'You build things that last.'], all: 'You feel it all, carry it, and keep quiet.' } };
  for (const who of ['Derek', 'Sofia']) {
    await go(p, who);
    const c = await cards(p);
    ok(c.map(x => x.h).join() === LABELS.join(), who + ': six panels in order: ' + c.map(x => x.h));
    ok(c.slice(0, 5).map(x => x.name).join() === WANT[who].names.join(), who + ': the right signs and number: ' + c.slice(0, 5).map(x => x.name));
    ok(c.slice(0, 5).map(x => x.front).join('|') === WANT[who].fronts.join('|') && c[5].name === WANT[who].all, who + ': the front lines the mock showed: ' + c[5].name);
    const lives = await p.evaluate(() => { const rec = JSON.stringify([CURP.purpose, CURP.avatar]);
      return [...document.querySelectorAll('#tdy .tdy-k .tdy-s:first-of-type .tdy-t, #tdy .tdy-k .tdy-s .tdy-t[data-say]')].map(e => e.textContent)
        .filter(t => (t.match(/\u201c([^\u201d]+)\u201d/) || [])[1] && !rec.toLowerCase().includes(t.match(/\u201c([^\u201d]+)\u201d/)[1].toLowerCase())); });
    ok(!lives.length, who + ': everything quoted back is in their own record: ' + lives);
  }

  console.log('\n=== no name on the page ===');
  const names = await p.evaluate(() => PEOPLE.flatMap(x => [x.nm, x.full].filter(Boolean).join(' ').split(/\s+/)).filter(w => w.length > 2 && w !== 'You'));
  for (const who of ['Derek', 'Sofia']) {
    await go(p, who);
    const text = await p.evaluate(() => document.getElementById('sum').innerText + ' ' + [...document.querySelectorAll('#tdy *')].map(e => [e.getAttribute('aria-label'), e.title, e.dataset.tip].join(' ')).join(' '));
    const seen = [...new Set(names.filter(w => new RegExp('\\b' + w + '\\b').test(text)))];
    const shown = await p.evaluate(() => document.getElementById('sum').innerText);
    ok(!seen.length && !/example/i.test(shown), who + ': no name and no "example" on the page: ' + seen);
  }
  ok(await p.evaluate(() => document.querySelector('#tdy h1').textContent === 'The Daily' && document.querySelector('#tdy time').textContent === new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })), 'titled The Daily, with today\u2019s date');
  ok(await p.evaluate(() => document.querySelectorAll('#sumtalkb').length === 1 && document.querySelectorAll('#sumtalk').length === 1 && document.getElementById('sumtalkb').getClientRects().length === 1), 'one SeaQ button, on the page, and one place for the talk');
  ok(await p.evaluate(() => !document.getElementById('lcol').getClientRects().length && !document.getElementById('sumbody').getClientRects().length), 'the old page and its rail are off the first view');

  console.log('\n=== turning a card ===');
  await go(p, 'Derek');
  const face = () => p.evaluate(() => { const c = document.querySelector('#tdy .tdy-c'), f = c.querySelector('.tdy-f'), k = c.querySelector('.tdy-k');
    return { on: c.classList.contains('on'), f: f.inert, k: k.inert, exp: f.getAttribute('aria-expanded'), focus: document.activeElement === k ? 'back' : document.activeElement === f ? 'front' : 'other', text: k.innerText }; });
  let s = await face();
  ok(!s.on && !s.f && s.k, 'at rest the back is inert');
  await p.click('#tdy .tdy-c .tdy-f'); await p.waitForTimeout(800); s = await face();
  ok(s.on && s.f && !s.k && s.exp === 'true' && s.focus === 'back', 'a press turns it, the front goes inert and focus follows: ' + JSON.stringify([s.on, s.f, s.k, s.focus]));
  ok(/Sun sign: Capricorn/.test(s.text) && /In your life/i.test(s.text) && /Try this today/i.test(s.text), 'the back has the name, In your life and Try this today');
  await p.evaluate(() => render()); await p.waitForTimeout(300);
  ok((await face()).on, 'a repaint leaves it turned');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.focus('#tdy .tdy-c .tdy-f');
  await p.keyboard.press('Enter'); await p.waitForTimeout(700);
  ok((await face()).on, 'Enter turns it');
  await p.keyboard.press('Escape'); await p.waitForTimeout(700); s = await face();
  ok(!s.on && s.k && s.focus === 'front', 'Escape turns it back and focus returns');
  const day = await p.evaluate(() => { const sp = sumBirth().sp, d = tdyDay(), t = x => tdyRead(CURP, sp, x).map(c => c.today);
    return { same: t(d).join() === t(d).join() && tdyDay(new Date(2027, 0, 2, 0, 1)) === tdyDay(new Date(2027, 0, 2, 23, 59)), next: t(d).filter((a, i) => a !== t(d + 1)[i]).length }; });
  ok(day.same && day.next === 6, 'today\u2019s action holds all day and all six change tomorrow: ' + JSON.stringify(day));

  console.log('\n=== nothing heavy ===');
  const said = await p.evaluate(() => { const out = [];
    for (let i = 0; i < PEOPLE.length; i++) { loadP(i); const sp = sumBirth().sp;
      for (let d = 0; d < 4; d++) tdyRead(CURP, sp, tdyDay() + d).forEach(c => out.push(PEOPLE[i].nm + ': ' + [c.name, c.front, c.life, c.today].filter(Boolean).join(' / '))); }
    return { out, people: PEOPLE.length }; });
  const heavy = said.out.filter(t => HEAVY.test(t.slice(t.indexOf(':') + 1).replace(/\bCancer\b/g, '')));
  ok(said.people > 2 && !heavy.length, 'across every example person nothing heavy is printed: ' + heavy.slice(0, 3));
  const held = await p.evaluate(() => tdyFacts({ purpose: { soul: [], ego: ['to stop the grief', 'I want to die', 'a garden'], sides: { family: ['call before my mother dies'] } } }));
  ok(held.length === 1 && /a garden/.test(held[0]), 'a heavy answer is left out and a plain one kept: ' + held);

  console.log('\n=== nothing cut off ===');
  for (const [w, h] of [[1440, 900], [1920, 1000], [390, 844]]) {
    await p.setViewportSize({ width: w, height: h });
    const bad = [];
    for (const who of ['Derek', 'Sofia', null]) { await go(p, who); bad.push(...(await clipped(p)).map(x => (who || 'blank') + ' ' + x)); bad.push(...(await overlap(p)).map(x => (who || 'blank') + ' art ' + x)); }
    /* every sign, animal and number, painted through the same card */
    await go(p, 'Derek');
    for (let i = 0; i < 12; i++) {
      await p.evaluate(i => { const sp = Object.assign({}, sumBirth().sp, { sun: Object.keys(ZGLYPH)[i], moon: Object.keys(ZGLYPH)[(i + 4) % 12], rising: Object.keys(ZGLYPH)[(i + 8) % 12], chinese: CHINESE[i], celem: 'Metal', lp: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33][i] });
        const c = tdyRead(CURP, sp, tdyDay() + i); document.querySelector('#tdy .tdy-row').innerHTML = c.map((x, j) => tdyCard(x, j, c, false)).join(''); }, i).catch(async () => { throw new Error('paint ' + i); });
      bad.push(...(await clipped(p)).map(x => 'set ' + i + ' ' + x)); bad.push(...(await overlap(p)).map(x => 'set ' + i + ' art ' + x));
    }
    ok(!bad.length, w + ': no panel is cut off or drawn over itself: ' + bad.slice(0, 8));
    await go(p, 'Sofia');
    const g = await p.evaluate(() => { const r = [...document.querySelectorAll('#tdy .tdy-c')].map(c => c.getBoundingClientRect());
      return { cols: new Set(r.map(x => Math.round(x.left))).size, bottom: Math.max(...r.map(x => x.bottom)), right: Math.max(...r.map(x => x.right)), wide: Math.max(...r.map(x => x.right)) - Math.min(...r.map(x => x.left)), sx: document.documentElement.scrollWidth }; });
    ok(w < 900 ? g.cols === 1 && g.sx <= w : g.cols === 3 && g.bottom <= h + 1 && g.wide > w * 0.85, w + ': ' + (w < 900 ? 'one column, no sideways scroll' : 'three by two filling the screen') + ': ' + JSON.stringify(g));
  }
  await p.setViewportSize({ width: 1440, height: 900 });

  console.log('\n=== the full reading ===');
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    await p.setViewportSize({ width: w, height: h }); await go(p, 'Derek');
    await p.click('#tdymore-b'); await p.waitForTimeout(600);
    const m = await p.evaluate(() => { const c = document.querySelector('#tdymore .pp-card'); if (!c) return null; const r = c.getBoundingClientRect(), b = document.getElementById('sumbody'), rl = document.getElementById('sumstack');
      return { w: r.width, h: r.height, in: r.left >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1, body: c.contains(b) && b.getClientRects().length > 0 && /Derek/.test(b.innerText), rail: c.contains(rl) && rl.querySelectorAll('.ss-bar').length,
        one: document.querySelectorAll('#sumbody').length + document.querySelectorAll('#sumstack').length, sx: c.scrollWidth - c.clientWidth }; });
    ok(m && m.in && m.body && m.rail > 3 && m.one === 2 && m.sx <= 1 && (w < 900 || Math.abs(m.w - m.h) < 2), w + ': the button opens the old page and its index in a pop-up: ' + JSON.stringify(m));
    ok(await p.evaluate(() => { const c = document.querySelector('#tdymore .pp-card').getBoundingClientRect(); return [[c.left + 20, c.top + 4], [c.right - 20, c.top + 20], [c.left + c.width / 2, c.top + 30]].every(a => document.elementFromPoint(a[0], a[1]).closest('#tdymore .pp-card')); }), w + ': nothing stands over the pop-up');
    await p.click('#tdymore #sumstackl .ss-bar >> nth=2'); await p.waitForTimeout(600);
    ok(await p.evaluate(() => !!document.querySelector('#tdymore #sumbody .sm-page, #tdymore #sumbody .sum-wrap')), w + ': a row of the index still turns its page in there');
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !document.getElementById('tdymore') && document.getElementById('sumbody').parentNode.id === 'sum' && !!document.getElementById('sumstack').closest('#lpanel') && document.activeElement.id === 'tdymore-b'), w + ': Escape shuts it, both go home and focus returns');
  }
  await p.setViewportSize({ width: 1440, height: 900 }); await go(p, 'Derek');
  await p.click('#tdymore-b'); await p.waitForTimeout(400);
  await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(400);
  ok(await p.evaluate(() => !document.getElementById('tdymore') && !!document.getElementById('sumstack').closest('#lpanel') && document.getElementById('sumbody').innerHTML === ''), 'leaving the page shuts it and empties the old page');

  console.log('\n=== missing birth details ===');
  await go(p, null);
  await p.evaluate(() => { CURP.who.born = { date: '', time: '', place: '', zone: '', timeUnknown: false }; render(); }); await p.waitForTimeout(500);
  let c = await cards(p);
  ok(c.every(x => x.name === 'Add your birth date' && !x.back), 'a blank profile names no sign and asks for the date: ' + c.map(x => x.name));
  await p.evaluate(() => { CURP.who.born = { date: '1991-08-23', time: '', place: '', zone: '', timeUnknown: true }; render(); }); await p.waitForTimeout(500);
  c = await cards(p);
  ok(c[2].name === 'Add your birth time' && !c[2].back && c[3].name === 'Metal Goat' && c[4].name === 'Thirty-three', 'with no time, rising asks for it and the year and number still read: ' + c.map(x => x.name));
  await p.click('#tdy .tdy-c[data-k=rising] .tdy-f'); await p.waitForTimeout(600);
  ok(await p.evaluate(() => S.tab === TABREAL(TAB.QUESTIONS) && ['wdate', 'wtime'].every(i => { const e = document.getElementById(i); return e && e.getClientRects().length > 0; })), 'pressing it goes to where the birth details are typed');
  await p.context().close();

  console.log('\n=== reduced motion ===');
  const q = await open(1440, 900, { reducedMotion: 'reduce' });
  await go(q, 'Derek');
  ok(await q.evaluate(() => { const i = getComputedStyle(document.querySelector('#tdy .tdy-i')), c = getComputedStyle(document.querySelector('#tdy .tdy-c')); return i.transitionDuration === '0s' && c.animationName === 'none'; }), 'nothing slides or spins');
  await q.context().close();

  ok(!errs.length, 'no page errors ' + errs.slice(0, 3).join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.log('  FAIL  the run threw: ' + e.message); process.exit(1); });
