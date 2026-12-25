#!/usr/bin/env node
/* ============================================================
   THE JOURNAL, ROUND 3 (the Full view, TAB.REFLECT). The owner approved the comp: "Let's ship it."
   Rules 261 to 266 and 284 (one to one with the approved comp). 1920 by 1080 and 1440 by 900, Sofia.

        node tests/journal3.js
        ATUNED_FILE=/path/to/other.html     runs it against another build, which is how each check is
                                            shown red on the build before this change

   WHAT IT HOLDS
     J1  the rail is the six sections in the comp's order (Energy, Emotions, Integrity, Action, Psyche,
         Patterns), Integrity folded, and every tile is a mark with its word under it
     J2  a count pill sits on the lower right of a mark, and each number is the one an independent
         recount of the page's own captures gives; a tile in no capture has no pill (rule 6)
     J3  Action: the three positive gates on top, the three negative underneath, column by column
     J4  there is no Insight panel: its host and its words are not on the page; the plate on the right
         is the imprints, headed Imprints
     J5  an imprint is its capsule and its tags and nothing else: no sentence under it, and the
         example carries one with more than one tag (rule 266)
     J6  CQ sits in the middle of a white room, dial dark, and no text field is on the page beside it
     J7  the keyboard turns the column into a journal page: a line to type into, a prompt, and CQ out
         of the column; the page and its line sit between the rail and the plate
     J8  a line typed and sent with Enter lands on the page and in the list with its tags, from the
         person's own words; throwing it out takes it off the page, so it is not banked
     J9  rule 262: no OpenAI consent box or session text on the Journal, and "Use my past entries to
         connect patterns" is not on it either (it is at sign-up)
     (21 December, owner ruling: Journal Today merged with Imprints, marked core theme. J4, J5 and J13 now read the one Today
      column in the plate: headed Today, today's sentences with the feeling chip and the tags, no second column beside the
      centre. tests/journalmarks.js holds the marks, the pop-up, Generate and Bank.)
     J13 the story-capture column (restored 21 December, owner ruling) stands beside the centre in talk and keyboard mode, holds the sentences the sniffer caught
         and the imprint each files into, shows one empty line when nothing is said; the keyboard button toggles the modes
     J14 exactly one voice button sits beside the keyboard button, nothing overlaps (owner report, 21 December)
     J10 the list scrolls: many captures overflow the plate, which scrolls, and the Bank button stays
     (22 December, owner ruling: Discover menu stacked like Field. J1, J2 and J3 now read rows, not a grid.)
     J15 the left menu is stacked rows in the Field menu's own style: one row per item, one left edge, the Field's
         own row height, type and icon box, the count badge at the row's right end, no bar (the menu measures
         none), no sideways scroll, no scrollbar, the menu scrolls inside itself
     J16 every row still opens what it opened before, by a real pointer press on the row
   Discover's other two pages have no menu of this kind: Story has no left menu and Imprints was already rows.
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const FILE_PATH = path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html'));
const FILE = 'file://' + FILE_PATH + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const SIZES = [[1920, 1080], [1440, 900]];


/* J13 / J14 helpers: the story-capture column and the voice corner */
/* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme */
/* the Today column is the plate: one column of today's cards, and no second column beside the centre */
const colGeo = p => p.evaluate(() => {
  const vis = e => !!e && !!(e.offsetWidth || e.offsetHeight);
  const c = document.getElementById('stimps'), st = document.getElementById('stjr'), pl = document.getElementById('rpanel'), lp = document.getElementById('lpanel');
  const r = e => e.getBoundingClientRect();
  const cr = c ? r(c) : null, sc = document.querySelector('#j3host .st-ls-scroll');
  return { shown: vis(c) && !document.getElementById('j3cols'), between: !!cr && cr.left >= r(st).right - 1 && cr.right <= r(pl).right,
    notGrey: !!pl && (getComputedStyle(pl).backgroundImage.indexOf('EEF1F2') >= 0 || getComputedStyle(pl).backgroundImage.indexOf('rgb(238, 241, 242)') >= 0),
    sw: document.documentElement.scrollWidth, iw: innerWidth, sbw: sc ? getComputedStyle(sc).scrollbarWidth : '',
    sents: [...document.querySelectorAll('#stimps .j3-card')].map(x => ({ text: x.querySelector('.j3-tx').textContent, chip: (x.querySelector('.j3-fc') || { childNodes: [0, { textContent: 'none' }] }).childNodes[1].textContent })),
    empty: (document.querySelector('#stimps .j3-none') || {}).textContent || '' };
});
const voiceGeo = p => p.evaluate(() => {
  const els = [...document.querySelectorAll('#stjr button')].filter(e => e.offsetParent && e.getBoundingClientRect().top < 260 && e.getBoundingClientRect().left > document.getElementById('stjr').getBoundingClientRect().left + 200);
  const rs = els.map(e => ({ id: e.id, r: e.getBoundingClientRect() }));
  let overlap = false;
  for (let i = 0; i < rs.length; i++) for (let k = i + 1; k < rs.length; k++) {
    const a = rs[i].r, b = rs[k].r; if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) overlap = true; }
  return { ids: rs.map(x => x.id), voice: rs.filter(x => x.id === 'j3talk' || x.id === 'strtalk' || x.id === 'j3mic' || x.id === 'stmic').length, overlap };
});

async function open(browser, W, H, who) {
  const cx = await browser.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message)));
  await p.goto(FILE);
  try { await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 }); } catch (e) {}
  await p.waitForTimeout(500);
  await p.evaluate(w => { const i = typeof w === 'number' ? w : PEOPLE.findIndex(q => q.nm === w); loadP(i); render(); setTab(TAB.REFLECT); render(); }, who);
  await p.waitForTimeout(900);
  p.cx = cx; return p;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  for (const [W, H] of SIZES) {
    const T = W + 'x' + H + ': ';
    const p = await open(browser, W, H, 'Sofia');
    g('Sofia at ' + T);

    /* J1 / J3 / J2 */
    const rail = await p.evaluate(() => {
      const secs = [...document.querySelectorAll('#stleft section.st-en')];
      const tiles = [...document.querySelectorAll('#stleft .st-pl.j3t')].filter(t => t.offsetParent);
      const geo = t => { const r = t.getBoundingClientRect(), ic = t.querySelector('.ico svg'), lb = t.querySelector('.j3-lb'), cp = t.querySelector('.cp');
        const ir = ic && ic.getBoundingClientRect(), lr = lb && lb.getBoundingClientRect(), cr = cp && cp.getBoundingClientRect();
/* CHANGED 22 December, owner ruling: Discover menu stacked like Field */
        return { name: lb ? lb.textContent : '', x: r.left, y: r.top, icon: !!ic && ir.width >= 18, labelBeside: !!lr && lr.left >= ir.right - 1 && Math.abs((lr.top + lr.height / 2) - (ir.top + ir.height / 2)) <= 3,
          pill: cp ? +cp.textContent : null, pillRightEnd: !!cr && !!lr && cr.left >= lr.right && Math.abs(cr.right - r.right) <= 1 && Math.abs((cr.top + cr.height / 2) - (ir.top + ir.height / 2)) <= 3,
          dim: t.classList.contains('dim') }; };
      const named = {}; tiles.forEach(t => { const o = geo(t); named[o.name] = o; });
      return { order: secs.map(s => s.querySelector('h2').textContent.trim()), shut: secs.filter(s => s.classList.contains('j3shut')).map(s => s.id),
        tiles: tiles.map(geo), named,
        counts: (() => { const c = j3Counts(j3Captures()); return c; })() };
    });
    ok(JSON.stringify(rail.order) === JSON.stringify(['Energy', 'Emotions', 'Integrity', 'Action', 'Psyche', 'Patterns']), 'J1: ' + T + 'the rail is Energy, Emotions, Integrity, Action, Psyche, Patterns in that order, ' + JSON.stringify(rail.order));
    ok(rail.shut.length === 1 && rail.shut[0] === 'st-integrity', 'J1: ' + T + 'Integrity is folded and nothing else is, ' + JSON.stringify(rail.shut));
    const bad = rail.tiles.filter(t => !t.icon || !t.labelBeside);
    ok(rail.tiles.length >= 28 && bad.length === 0, 'J1: ' + T + 'every one of the ' + rail.tiles.length + ' rows is a mark with its word beside it (' + bad.map(b => b.name).join(',') + ')');
    const badPill = rail.tiles.filter(t => t.pill != null && !t.pillRightEnd);
    ok(rail.tiles.some(t => t.pill != null) && badPill.length === 0, 'J2: ' + T + 'each count pill is on the right end of its row (' + badPill.map(b => b.name).join(',') + ')');
    const want = { Root: rail.counts.seat.Root, Solar: rail.counts.seat.Solar, Fear: rail.counts.emo.Fear, Shame: rail.counts.emo.Shame, Apathy: rail.counts.emo.Apathy };
    const mism = Object.keys(want).filter(k => (want[k] || null) !== (rail.named[k] ? rail.named[k].pill : undefined));
    ok(mism.length === 0, 'J2: ' + T + 'the pills read the captures\' own recount, ' + JSON.stringify(want) + ' against ' + JSON.stringify(Object.keys(want).map(k => rail.named[k] && rail.named[k].pill)));
    const dimWithPill = rail.tiles.filter(t => t.dim && t.pill != null);
    ok(dimWithPill.length === 0 && rail.tiles.some(t => t.dim), 'J2: ' + T + 'a tile in no capture rests dim and shows no pill');
    const nm = rail.named;
/* CHANGED 22 December, owner ruling: Discover menu stacked like Field (was: a 3 by 2 grid) */
    const gates = ['Awareness', 'Detachment', 'Intention', 'Ignorance', 'Attachment', 'Aversion'];
    ok(gates.every(k => nm[k]) && gates.every((k, i) => !i || nm[k].y > nm[gates[i - 1]].y),
      'J3: ' + T + 'Action lists the three positive gates and then the three negative underneath, in the engine\'s order');

    /* J15: the Field's own rows, measured on the Field and then on the Journal */
    const rowOf = p => p.evaluate(sel => { const e = [...document.querySelectorAll(sel)].filter(x => x.offsetParent);
      return e.map(x => { const r = x.getBoundingClientRect(), c = getComputedStyle(x), i = x.querySelector('.fr-i'), n = x.querySelector('.fr-n');
        return { x: Math.round(r.left), w: Math.round(r.width), h: r.height, font: n ? getComputedStyle(n).font : '', disp: c.display, pad: c.padding, mar: c.marginTop, iw: i ? i.getBoundingClientRect().width : 0 }; }); }, p.sel);
    await p.evaluate(() => { setTab(TAB.FIELD); render(); }); await p.waitForTimeout(700);
    p.sel = '#frows .fr-s:not(.fr-fl) > .fr-r'; const fr = (await rowOf(p))[1];
    await p.evaluate(() => { setTab(TAB.REFLECT); render(); }); await p.waitForTimeout(700);
    const groups = await p.evaluate(() => [...document.querySelectorAll('#stleft section.st-en')].map(s => {
      const shut = s.classList.contains('j3shut'); s.classList.remove('j3shut');
      const rows = [...s.querySelectorAll('.st-pl')].map(x => { const r = x.getBoundingClientRect(), n = x.querySelector('.fr-n'), c = getComputedStyle(x), i = x.querySelector('.fr-i');
        return { cls: x.classList.contains('fr-r'), x: Math.round(r.left), w: Math.round(r.width), y: r.top, h: r.height, font: n ? getComputedStyle(n).font : '', disp: c.display, pad: c.padding, mar: c.marginTop, iw: i ? i.getBoundingClientRect().width : 0, bar: !!x.querySelector('.fr-b') }; });
      const out = { id: s.id, frs: s.classList.contains('fr-s') && !!s.querySelector('h2.fr-h'), rows }; if (shut) s.classList.add('j3shut'); return out; }));
    const all = groups.reduce((a, q) => a.concat(q.rows), []);
    const stacked = q => q.rows.length > 1 && q.rows.every((r, i) => r.cls && Math.abs(r.x - q.rows[0].x) <= 1 && (!i || (r.y >= q.rows[i - 1].y + 24 && r.y <= q.rows[i - 1].y + 32)));
    ok(groups.length === 6 && groups.every(q => q.frs && stacked(q)), 'J15: ' + T + 'each group is stacked rows, one per item, one left edge, ' + JSON.stringify(groups.map(q => [q.id, q.rows.length, stacked(q)])));
    /* CHANGED 25 December, owner ruling: "the left panel to move in about 20% more". The Journal's rail is 1.2 of the
       Field's, so its rows are 1.2 as wide; height, type, padding, icon box and left edge are still the Field's. */
    ok(!!fr && all.length >= 49 && all.every(r => Math.abs(r.h - fr.h) < 0.5 && r.font === fr.font && r.disp === fr.disp && r.pad === fr.pad && Math.abs(r.iw - fr.iw) < 0.5 && !r.bar) && all.every(r => Math.abs(r.w - Math.round(fr.w * 1.2)) <= 1 && Math.abs(r.x - fr.x) <= 1),
      'J15: ' + T + 'every row is the Field\'s row: its height, type, padding, icon box, width and left edge, and no bar, ' + JSON.stringify({ field: fr, journal: all[0], n: all.length }));
    const sc0 = await p.evaluate(() => { const e = document.getElementById('lpanel'), r = e.getBoundingClientRect(); e.scrollTop = 1e6; const moved = e.scrollTop; e.scrollTop = 0;
      return { sw: e.scrollWidth, cw: e.clientWidth, sbw: getComputedStyle(e).scrollbarWidth, bar: e.offsetWidth - e.clientWidth, over: e.scrollHeight > e.clientHeight, moved, bottom: r.bottom, ih: innerHeight, page: document.documentElement.scrollWidth - innerWidth }; });
    ok(sc0.sw <= sc0.cw && sc0.page <= 0 && sc0.sbw === 'none' && sc0.bar === 0 && (!sc0.over || sc0.moved > 0) && sc0.bottom <= sc0.ih, 'J15: ' + T + 'no sideways scroll and no scrollbar, and a long menu scrolls inside itself, ' + JSON.stringify(sc0));

    /* J16 */
    const ids = await p.evaluate(() => { document.querySelectorAll('#stleft section.st-en').forEach(s => s.classList.remove('j3shut'));
      window.__op = []; const keep = window.__keep = { anaGo: window.anaGo, stOpenPattern: window.stOpenPattern, stOpenVerp: window.stOpenVerp, stOpenPsyche: window.stOpenPsyche };
      window.anaGo = (k, n) => __op.push(k + '|' + n); window.stOpenPattern = n => __op.push('pat|' + n); window.stOpenVerp = n => __op.push('verp|' + n); window.stOpenPsyche = n => __op.push('psy|' + n);
      return [...document.querySelectorAll('#stleft [data-stdrill]')].map(x => x.getAttribute('data-stdrill')); });
    const shutWrong = [];
    for (let i = 0; i < ids.length; i++) {
      const at = await p.evaluate(i => { const e = document.querySelectorAll('#stleft [data-stdrill]')[i]; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); window.__op.length = 0; return { x: r.left + 60, y: r.top + r.height / 2 }; }, i);
      await p.mouse.click(at.x, at.y);
      const got = await p.evaluate(() => __op.join(','));
      if (got !== ids[i]) shutWrong.push(ids[i] + ' opened ' + (got || 'nothing'));
    }
    ok(ids.length >= 49 && shutWrong.length === 0, 'J16: ' + T + 'a press on each of the ' + ids.length + ' rows opens its own item, ' + JSON.stringify(shutWrong.slice(0, 6)));
    await p.evaluate(() => { Object.assign(window, window.__keep); document.getElementById('lpanel').scrollTop = 0; stDashLeft(); });

    /* J4 / J5 / J9 */
    const plate = await p.evaluate(() => {
      const ins = document.getElementById('insight'), rp = document.getElementById('rpanel'), host = document.getElementById('j3host');
      const vis = e => !!e && !!(e.offsetWidth || e.offsetHeight) && getComputedStyle(e).visibility !== 'hidden';
      const caps = [...document.querySelectorAll('#j3host .j3-card')].map(c => ({
        text: c.innerText.replace(/\s+/g, ' ').trim(), sentence: c.querySelector('.j3-tx').textContent, chips: [...c.querySelectorAll('.j3-fc')].map(t => t.textContent), tags: [...c.querySelectorAll('.j3-tag')].map(t => t.textContent) }));
      const shown = [...rp.children].filter(vis).map(e => e.id || e.className);
      return { insightShown: vis(ins), shown, head: host.querySelector('.j3-hd') && host.querySelector('.j3-hd').textContent.trim(), caps,
        hasInsightWord: /\bInsight\b/.test(rp.innerText), page: document.body.innerText };
    });
    ok(!plate.insightShown && plate.shown.length === 1 && plate.shown[0] === 'j3host' && !plate.hasInsightWord, 'J4: ' + T + 'no Insight panel: the plate\'s only content is the imprints host, ' + JSON.stringify(plate.shown));
/* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme */
    ok(plate.head === 'Today' && plate.caps.length >= 4, 'J4: ' + T + 'the plate is headed Today and lists ' + plate.caps.length + ' of today\'s captures');
    ok(plate.caps.every(c => c.sentence && c.text.indexOf(c.sentence) === 0), 'J5: ' + T + 'each card is the person\'s own sentence first, then its feeling chip and its tags, ' + JSON.stringify(plate.caps.map(c => c.text)));
    ok(plate.caps.some(c => c.tags.length >= 1) && JSON.stringify(await p.evaluate(() => j3Tags('My mother called'))) === '["Mother","Family"]', 'J5: ' + T + 'a card carries the tags read from its words and a mother is filed under Family too (rule 266), ' + JSON.stringify(plate.caps.map(c => c.tags)));
    ok(!/Let OpenAI|OpenAI|Use my past entries|connect patterns|Send my words/i.test(plate.page) && !(await p.$('#srchistory')), 'J9: ' + T + 'no OpenAI consent box and no past-entries switch on the Journal');

    /* J6 */
    const room = await p.evaluate(() => {
      const st = document.getElementById('stage'), j = document.getElementById('stjr'), cv = document.getElementById('srcface');
      const jr = j.getBoundingClientRect(), cr = cv.getBoundingClientRect();
      const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d'); x.drawImage(cv, 0, 0);
      const px = x.getImageData(Math.floor(cv.width / 2 + cv.width * .3), Math.floor(cv.height / 2), 1, 1).data;
      const bg = getComputedStyle(j).backgroundColor, sb = getComputedStyle(st).backgroundColor;
      return { bg, sb, dx: Math.abs((cr.left + cr.width / 2) - (jr.left + jr.width / 2)), dy: Math.abs((cr.top + cr.height / 2) - (jr.top + jr.height / 2)), dial: Math.min(cr.width, cr.height),
        col: jr.height, inputs: !!document.querySelector('#stjr textarea, #stjr input[type=text], #j3line'), px: [px[0], px[1], px[2]] };
    });
/* CHANGED 24 December, owner ruling: the person's atmosphere lies at the very back of the room, on the panel's
   white, so the column over it is clear and no longer white itself (tests/cqatmosphere.js holds the atmosphere) */
    ok(room.sb === 'rgb(255, 255, 255)' && room.bg === 'rgba(0, 0, 0, 0)', 'J6: ' + T + 'CQ sits on a white room, ' + room.sb + ' / ' + room.bg);
    ok(room.dx <= 4 && room.dy <= 24 && room.dial >= 0.7 * room.col * 0.8, 'J6: ' + T + 'CQ is centred in the column (off by ' + Math.round(room.dx) + ' across, ' + Math.round(room.dy) + ' down; dial ' + Math.round(room.dial) + ' of ' + Math.round(room.col) + ')');
    ok(Math.max(...room.px) < 90, 'J6: ' + T + 'the dial itself stays dark, a point on it reads ' + room.px);
    ok(!room.inputs, 'J6: ' + T + 'no text field is on the page beside CQ');

    /* J13 / J14: talk mode (the default) has the story-capture column and exactly one voice button */
    /* CHANGED 21 December, owner ruling: story-capture column restored beside the centre */
    const cT = await colGeo(p), vT = await voiceGeo(p);
/* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme */
    ok(cT.shown && cT.between && cT.sents.length >= 4 && cT.sents.every(x => x.text && x.chip), 'J13: ' + T + 'talk mode: the one Today column stands right of the centre with its sentences and the feeling each carries, ' + JSON.stringify(cT.sents.map(x => x.chip)));
    ok(cT.notGrey && cT.sbw === 'none' && cT.sw <= cT.iw, 'J13: ' + T + 'the column is plate-styled snow, shows no scrollbar and the page does not scroll sideways, ' + JSON.stringify({ sw: cT.sw, iw: cT.iw, sbw: cT.sbw }));
    ok(vT.ids.indexOf('sttype') >= 0 && vT.ids.indexOf('j3talk') >= 0 && vT.voice === 1 && !vT.overlap, 'J14: ' + T + 'exactly one voice button sits beside the keyboard button and nothing overlaps, ' + JSON.stringify(vT));
    /* J7: the keyboard (an example cannot be written on, but the page still opens) */
    await p.click('#sttype'); await p.waitForTimeout(500);
    const pg = await p.evaluate(() => {
      const j = document.getElementById('stjr'), l = document.getElementById('j3line'), q = document.querySelector('.j3-q');
      const lcol = document.getElementById('lpanel').getBoundingClientRect(), rcol = document.getElementById('rpanel').getBoundingClientRect(), lr = l ? l.getBoundingClientRect() : null;
      return { page: j.classList.contains('j3-page'), line: !!l, prompt: q ? q.textContent : '', cq: (() => { const e = document.querySelector('#stjr .st-glow'); return !!e && !!(e.offsetWidth || e.offsetHeight); })(), between: !!lr && lr.left > lcol.right && lr.right < rcol.left,
        keyOn: document.getElementById('sttype').getAttribute('aria-expanded'), placeholder: l ? l.placeholder : '' };
    });
    ok(pg.page && pg.line && pg.prompt === 'What stayed with you today?' && pg.placeholder === 'Write a line and press Enter', 'J7: ' + T + 'the keyboard turns the column into a journal page with a prompt and a line to write on, ' + JSON.stringify(pg));
    ok(!pg.cq && pg.between && pg.keyOn === 'true', 'J7: ' + T + 'CQ is out of the column while the page is open, and the line sits between the rail and the plate');
    const cK = await colGeo(p);
/* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme */
    ok(cK.shown && cK.between && cK.sents.length >= 4, 'J13: ' + T + 'keyboard mode: the Today column is still there beside the page, ' + cK.sents.length + ' sentences');
    await p.click('#sttype'); await p.waitForTimeout(500);
    const back = await p.evaluate(() => ({ page: document.getElementById('stjr').classList.contains('j3-page'), open: document.getElementById('sttype').getAttribute('aria-expanded') }));
    const cB = await colGeo(p);
    ok(!back.page && back.open === 'false' && cB.shown, 'J13: ' + T + 'the keyboard button toggles back to talking and the column stays, ' + JSON.stringify(back));
    await p.click('#sttype'); await p.waitForTimeout(500);
    /* CHANGED 21 December, owner report: Journal restored / no beige / no scrollbar.
       J11: the left menu shows no scrollbar yet still scrolls; J12: its background is snow, never cream or beige,
       on Story, Journal and Imprints. */
    for (const tb of ['STORY', 'REFLECT', 'IMPRINTS']) {
      await p.evaluate(t => { setTab(TAB[t]); render(); }, tb);
      await p.waitForTimeout(600);
      const lm = await p.evaluate(() => {
        const e = document.getElementById('lpanel'); if (!e) return null;
        const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
        const bgs = []; for (let x = e; x; x = x.parentElement) { const c = getComputedStyle(x).backgroundColor; if (c && c !== 'rgba(0, 0, 0, 0)') bgs.push(c); }
        return { shown: r.width > 0, sbw: cs.scrollbarWidth, bar: e.offsetWidth - e.clientWidth, bgs: bgs.slice(0, 3),
          scrolls: e.scrollHeight <= e.clientHeight + 2 || /auto|scroll/.test(cs.overflowY) };
      });
      if (!lm || !lm.shown) continue;
      const rgb = c => (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
      const warm = lm.bgs.some(c => { const [r, g, b] = rgb(c); return r - b > 3 || (r === g && g === b ? false : Math.abs(r - g) > 6); });
      ok(lm.sbw === 'none' && lm.bar === 0 && lm.scrolls, 'J11: ' + T + tb + ' left menu shows no scrollbar and still scrolls, ' + JSON.stringify(lm));
      ok(!warm, 'J12: ' + T + tb + ' left menu background is snow, not cream or beige, ' + JSON.stringify(lm.bgs));
    }
    ok(p.errs.length === 0, T + 'no page errors on the example: ' + p.errs.join(' | '));
    await p.cx.close();

    /* J8 / J10: a real record, the person\'s own words */
    const q = await open(browser, W, H, 0);
    g('a written entry at ' + T);
    /* J14 on a real record, where the second round dark button used to appear (the white Talk button of Release P2 under the Journal's own) */
    const vR = await voiceGeo(q), cE = await colGeo(q);
    ok(vR.voice === 1 && !vR.overlap && vR.ids.indexOf('strtalk') < 0, 'J14: ' + T + 'on a real record there is one voice button in the corner and no second Talk button, ' + JSON.stringify(vR));
    /* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme */
    ok(cE.shown && cE.sents.length === 0 && cE.empty === 'Nothing said yet.', 'J13: ' + T + 'nothing said yet: the column shows its one empty line and nothing more, ' + JSON.stringify(cE.empty));
    await q.click('#sttype'); await q.waitForTimeout(400);
    const say = async t => { await q.fill('#j3line', t); await q.press('#j3line', 'Enter'); await q.waitForTimeout(250); };
    await say('My mother called this morning and I let it ring.');
    await say('I felt ashamed when I told my family.');
    await say('I am so tired of my boss and I am scared of Thursday.');
    const w1 = await q.evaluate(() => ({ text: ST_TEXT, line: document.getElementById('j3line').value,
/* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme */
      caps: [...document.querySelectorAll('#j3host .j3-card')].map(c => [(c.querySelector('.j3-fc') ? c.querySelector('.j3-fc').childNodes[1].textContent : 'none'), [...c.querySelectorAll('.j3-tag')].map(t => t.textContent)]),
      ul: document.querySelectorAll('#sthl .j3-u').length }));
    ok(w1.text.split('. ').length >= 3 && w1.line === '', 'J8: ' + T + 'each line sent with Enter lands at the end of the page and the line clears, ' + JSON.stringify(w1.text));
    ok(w1.caps.length >= 2 && w1.caps.some(c => c[1].indexOf('Family') >= 0) && w1.ul === w1.caps.length, 'J8: ' + T + 'the captures are in the list with tags read from the words, and each is underlined on the page (' + w1.ul + ' of ' + w1.caps.length + '), ' + JSON.stringify(w1.caps));
    const cW = await colGeo(q);
    ok(cW.shown && cW.sents.some(x => /felt ashamed when I told my family/i.test(x.text)) && cW.sents.length === w1.caps.length && cW.sents.every((x, i) => w1.caps.some(c => c[0] === x.chip)), 'J13: ' + T + 'typing a sentence the sniffer catches puts that sentence into the column, sorted to the imprint it files into (' + JSON.stringify(cW.sents) + ' against the plate ' + JSON.stringify(w1.caps.map(c => c[0])) + ')');
    const before = w1.caps.length;
    /* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme */
    await q.click('#j3host .j3-card .j3-kill'); await q.waitForTimeout(600);
    const w2 = await q.evaluate(() => ({ text: ST_TEXT, caps: document.querySelectorAll('#j3host .j3-card').length, ul: document.querySelectorAll('#sthl .j3-u').length, imps: ST_PARSED ? ST_PARSED.imprints.length : 0 }));
    ok(w2.caps === before - 1 && w2.ul === before - 1 && w2.text.length < w1.text.length, 'J8: ' + T + 'throwing one out takes its sentence off the page and out of the list, ' + before + ' to ' + w2.caps + ', ' + JSON.stringify(w2.text));
    /* J10: a long list scrolls inside the plate, and Bank stays put */
    await q.evaluate(() => { const s = ['I am so scared of my father.', 'I felt ashamed in front of my sister.', 'I am so angry at my boss.', 'I was scared at work.', 'I felt ashamed at home.', 'I am so tired of the rent.', 'I felt sad about my son.', 'I was afraid of my partner.', 'I am angry about the money.', 'I felt ashamed of my body.', 'I was scared of my mother.', 'I am so angry at my dad.', 'I felt ashamed at the meeting.', 'I am so tired of my team.', 'I was afraid of the deadline.', 'I felt sad about my friend.'];
      s.forEach(t => j3AddLine(t)); });
    await q.waitForTimeout(500);
    const sc = await q.evaluate(() => { const sb = document.querySelector('#j3host .st-ls-scroll'), bank = document.getElementById('stapply'), br = bank.getBoundingClientRect(), pr = document.getElementById('rpanel').getBoundingClientRect();
      return { over: sb.scrollHeight > sb.clientHeight + 4, ov: getComputedStyle(sb).overflowY, bankIn: br.bottom <= pr.bottom + 1 && br.top > pr.top, bankText: bank.textContent.trim() }; });
    ok(sc.over && /auto|scroll/.test(sc.ov), 'J10: ' + T + 'a long list scrolls inside the plate, ' + JSON.stringify(sc));
    ok(sc.bankIn && sc.bankText === 'Imprints', 'J10: ' + T + 'the Imprints button stays at the foot of the plate and says Imprints, ' + JSON.stringify(sc));
    ok(q.errs.length === 0, T + 'no page errors on the written entry: ' + q.errs.join(' | '));
    await q.cx.close();
  }
  /* J17, 21 December, owner: "if they're thin or light, it feels like they need to be a tiny smidge thicker" */
  {
    const p = await open(browser, 1920, 1080, 'Sofia');
    g('J17 the small weights');
    const w = await p.evaluate(() => { const fw = q => [...new Set([...document.querySelectorAll(q)].filter(e => e.offsetParent).map(e => +getComputedStyle(e).fontWeight))].join();
      return { nav: fw('.top .secb .sn, .top .qkb .sn, .top .tabtop .n'), rows: fw('#stleft .st-pl.fr-r'), text: fw('#j3host .j3-tx') }; });
    ok(w.nav === '550' && w.rows === '550', 'J17: the top menu, the sub tabs and the left menu rows are 550, ' + JSON.stringify(w));
    ok(w.text === '450', 'J17: the Journal\'s own sentences are 450, ' + JSON.stringify(w));
    await p.cx.close();
  }
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
