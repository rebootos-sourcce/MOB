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
   (25 December, owner: "Build merged page". The Journal and Imprints are one page. CHECKS BROUGHT TO IT, 27 December:
   the left column is CQ, Bank over Vault and the views, so J1, J2, J15 and J16 read those rows; the six sections
   J3 read are listed on the Field, so J3 reads them there; Today is in the middle, so J4, J6, J13 and J14 read it
   there; the keyboard opens a writing page whose box is #mjin, so J7, J8 and J10 type into it.)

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
  const c = document.getElementById('stimps'), r = e => e.getBoundingClientRect();
  const cr = vis(c) ? r(c) : null, sc = document.querySelector('.imps-l'), card = document.querySelector('#stimps .j3-card');
  return { shown: !!cr, between: !!cr && cr.left >= r(document.getElementById('mjcq')).right - 1 && cr.right <= r(document.getElementById('strel')).left + 1,
    white: card ? getComputedStyle(card).backgroundColor : '', sw: document.documentElement.scrollWidth, iw: innerWidth, sbw: sc ? getComputedStyle(sc).scrollbarWidth : '',
    sents: [...document.querySelectorAll('#stimps .j3-card')].map(x => ({ text: x.querySelector('.j3-tx').textContent, chip: (x.querySelector('.j3-fc') || { childNodes: [0, { textContent: 'none' }] }).childNodes[1].textContent })),
    empty: (document.querySelector('#stimps .j3-none') || {}).textContent || '' };
});
const voiceGeo = p => p.evaluate(() => {
  const els = [...document.querySelectorAll('.mid button')].filter(e => e.checkVisibility() && e.getBoundingClientRect().width);
  const rs = els.map(e => ({ id: e.id, r: e.getBoundingClientRect() }));
  const mine = rs.filter(x => /^(sttype|j3talk|strtalk|j3mic|stmic|mjmic)$/.test(x.id));
  const overlap = mine.some(a => rs.some(b => a !== b && a.id !== b.id && a.r.left < b.r.right - 1 && b.r.left < a.r.right - 1 && a.r.top < b.r.bottom - 1 && b.r.top < a.r.bottom - 1));
  return { ids: mine.map(x => x.id), voice: mine.filter(x => x.id !== 'sttype').length, overlap };
});
/* the left column's rows: Bank over Vault, then the views */
const ROWS = '#impsw button, #imprail .ir-row:not(.ir-hub)';
const rowsOf = p => p.evaluate(sel => [...document.querySelectorAll(sel)].filter(e => e.offsetParent).map(e => {
  const r = e.getBoundingClientRect(), c = getComputedStyle(e), ic = e.querySelector('svg'), nm = [...e.childNodes].find(k => k.nodeType === 3 && k.textContent.trim()) || e.querySelector('.ir-nm, :scope > span:not([class])');
  const num = e.querySelector('.ir-n, b'), rg = document.createRange(); rg.selectNodeContents(nm);
  const ir = ic.getBoundingClientRect(), nr = rg.getBoundingClientRect(), cr = num.getBoundingClientRect();
  return { name: nm.textContent.trim(), x: Math.round(r.left), w: Math.round(r.width), y: r.top, h: r.height, font: c.fontSize + ' ' + c.fontFamily, iw: ir.width,
    beside: ir.width >= 16 && nr.left >= ir.right - 1 && Math.abs((nr.top + nr.height / 2) - (ir.top + ir.height / 2)) <= 3,
    n: num.textContent.trim(), end: cr.left >= nr.right && r.right - cr.right <= 14, mute: e.classList.contains('mute') };
}), ROWS);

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

    /* J1 / J2 */
    const rail = await rowsOf(p);
    const names = ['Bank', 'Vault', 'Story', 'Hub', 'Fetter', 'Saboteur', 'Mask', 'Expression'];
    ok(JSON.stringify(rail.map(r => r.name)) === JSON.stringify(names) && rail.every((r, i) => !i || r.y > rail[i - 1].y),
      'J1: ' + T + 'the left column is Bank over Vault then the views, in that order, ' + JSON.stringify(rail.map(r => r.name)));
    const bad = rail.filter(r => !r.beside);
    ok(rail.length === 8 && bad.length === 0, 'J1: ' + T + 'every one of the ' + rail.length + ' rows is a mark with its word beside it (' + bad.map(b => b.name).join(',') + ')');
    const badPill = rail.filter(r => !r.end);
    ok(badPill.length === 0, 'J2: ' + T + 'each count is on the right end of its row (' + badPill.map(b => b.name).join(',') + ')');
    /* recounted off the record and off what each view itself lists */
    const want = { Story: await p.evaluate(() => CURP.story.entries.length) };
    await p.click('#imprail [data-ig="band"]'); await p.waitForTimeout(400);
    want.Hub = await p.evaluate(() => [...document.querySelectorAll('#imprail .ir-hub:not(.ir-all) .ir-n')].filter(e => +e.textContent > 0).length);
    await p.click('#imprail [data-ig="story"]'); await p.waitForTimeout(400);
    const got = {}; rail.forEach(r => { got[r.name] = r.n; });
    ok(want.Story > 0 && +got.Story === want.Story && want.Hub > 0 && +got.Hub === want.Hub, 'J2: ' + T + 'the counts are the record\'s own, ' + JSON.stringify(want) + ' against ' + JSON.stringify(got));

    /* J3: the three positive gates and then the three negative, in the engine's order, where they are listed now */
    await p.evaluate(() => { setTab(TAB.FIELD); render(); }); await p.waitForTimeout(700);
    const gates = ['Awareness', 'Detachment', 'Intention', 'Ignorance', 'Attachment', 'Aversion'];
    const at = await p.evaluate(g => { const n = [...document.querySelectorAll('#frows .fr-n')].filter(e => e.offsetParent).map(e => e.textContent.trim());
      return g.map(k => n.lastIndexOf(k)); }, gates);
    ok(at.every((v, i) => v >= 0 && (!i || v > at[i - 1])), 'J3: ' + T + 'the Field lists the three positive gates and then the three negative underneath, in the engine\'s order, ' + JSON.stringify(at));
    await p.evaluate(() => { setTab(TAB.REFLECT); render(); }); await p.waitForTimeout(900);

    /* J15: one list, one row */
    ok(rail.every(r => Math.abs(r.x - rail[0].x) <= 1 && Math.abs(r.w - rail[0].w) <= 1), 'J15: ' + T + 'stacked rows, one left edge and one width, ' + JSON.stringify(rail.map(r => [r.x, r.w])));
    ok(rail.every(r => Math.abs(r.h - 44) < 0.5 && r.font === rail[0].font && Math.abs(r.iw - rail[0].iw) <= 4),
      'J15: ' + T + 'every row is the same row: height, type and icon box, ' + JSON.stringify(rail.map(r => [r.h, r.font.split(' ')[0], r.iw])));
    const sc0 = await p.evaluate(() => { const e = document.getElementById('imprl'), r = e.getBoundingClientRect();
      return { sw: e.scrollWidth, cw: e.clientWidth, bar: e.offsetWidth - e.clientWidth, over: e.scrollHeight > e.clientHeight + 1, ov: getComputedStyle(e).overflowY, bottom: r.bottom, ih: innerHeight, page: document.documentElement.scrollWidth - innerWidth }; });
    ok(sc0.sw <= sc0.cw && sc0.page <= 0 && sc0.bar === 0 && (!sc0.over || /auto|scroll/.test(sc0.ov)) && sc0.bottom <= sc0.ih, 'J15: ' + T + 'no sideways scroll and no scrollbar, and a long menu scrolls inside itself, ' + JSON.stringify(sc0));

    /* J16: a real press on each row */
    const wrong = [];
    const sels = ['#impsw [data-impsw="vault"]', '#impsw [data-impsw="bank"]'].concat(['band', 'charge', 'sab', 'mask', 'expression', 'story'].map(k => '#imprail [data-ig="' + k + '"]'));
    for (const q of sels) {
      await p.click(q); await p.waitForTimeout(400);
      const got = await p.evaluate(q => ({ on: document.querySelector(q).getAttribute('aria-pressed'), view: /vault/.test(q) ? !!document.getElementById('impvault').offsetHeight : /impsw/.test(q) ? !!document.getElementById('imp').offsetHeight : IMP_GROUP === /"(\w+)"/.exec(q)[1] }), q);
      if (got.on !== 'true' || !got.view) wrong.push(q + ' ' + JSON.stringify(got));
    }
    ok(wrong.length === 0, 'J16: ' + T + 'a press on each of the ' + sels.length + ' rows opens its own view, ' + JSON.stringify(wrong));
    await p.evaluate(() => { document.querySelector('.imps-l').scrollTop = 0; });

    /* J4 / J5 / J9 */
    const plate = await p.evaluate(() => {
      const ins = document.getElementById('insight'), rp = document.getElementById('imps'), host = document.getElementById('j3host');
      const vis = e => !!e && !!(e.offsetWidth || e.offsetHeight) && getComputedStyle(e).visibility !== 'hidden';
      const caps = [...document.querySelectorAll('#j3host .j3-card')].map(c => ({
        text: c.innerText.replace(/\s+/g, ' ').trim(), sentence: c.querySelector('.j3-tx').textContent, chips: [...c.querySelectorAll('.j3-fc')].map(t => t.textContent), tags: [...c.querySelectorAll('.j3-tag')].map(t => t.textContent) }));
      const hd = host.querySelector('.j3-hd');
      return { insightShown: vis(ins), head: hd && hd.firstChild.textContent.trim(), caps,
        hasInsightWord: /\bInsight\b/.test(rp.innerText), page: document.body.innerText };
    });
    ok(!plate.insightShown && !plate.hasInsightWord, 'J4: ' + T + 'no Insight panel on the page');
/* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme */
    ok(plate.head === 'Today' && plate.caps.length >= 4, 'J4: ' + T + 'the middle is headed Today and lists ' + plate.caps.length + ' of today\'s captures');
    ok(plate.caps.every(c => c.sentence && c.text.indexOf(c.sentence) === 0), 'J5: ' + T + 'each card is the person\'s own sentence first, then its feeling chip and its tags, ' + JSON.stringify(plate.caps.map(c => c.text)));
    ok(plate.caps.some(c => c.tags.length >= 1) && JSON.stringify(await p.evaluate(() => j3Tags('My mother called'))) === '["Mother","Family"]', 'J5: ' + T + 'a card carries the tags read from its words and a mother is filed under Family too (rule 266), ' + JSON.stringify(plate.caps.map(c => c.tags)));
    ok(!/Let OpenAI|OpenAI|Use my past entries|connect patterns|Send my words/i.test(plate.page) && !(await p.$('#srchistory')), 'J9: ' + T + 'no OpenAI consent box and no past-entries switch on the Journal');

    /* J6 */
    const room = await p.evaluate(() => {
      const j = document.getElementById('mjcq'), cv = document.getElementById('srcface');
      const jr = j.getBoundingClientRect(), cr = cv.getBoundingClientRect(), u = document.getElementById('stuni').getBoundingClientRect();
      const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d'); x.drawImage(cv, 0, 0);
      const px = x.getImageData(Math.floor(cv.width / 2 + cv.width * .3), Math.floor(cv.height / 2), 1, 1).data;
      let sb = 'none'; for (let e = j; e && sb === 'none'; e = e.parentElement) { const b = getComputedStyle(e).backgroundColor; if (b !== 'rgba(0, 0, 0, 0)') sb = b; }
      return { sb, dx: Math.abs((u.left + u.width / 2) - (jr.left + jr.width / 2)), dial: Math.min(u.width, u.height),
        inputs: [...document.querySelectorAll('#mjcq textarea, #mjcq input[type=text]')].some(e => e.checkVisibility()), px: [px[0], px[1], px[2]] };
    });
/* CHANGED 24 December, owner ruling: the person's atmosphere lies at the very back of the room, on the panel's
   white, so the column over it is clear and no longer white itself (tests/cqatmosphere.js holds the atmosphere) */
    ok(room.sb === 'rgb(255, 255, 255)', 'J6: ' + T + 'CQ sits on a white room, ' + room.sb);
    ok(room.dx <= 4 && room.dial >= 200, 'J6: ' + T + 'CQ is centred in the column (off by ' + Math.round(room.dx) + ' across; dial ' + Math.round(room.dial) + ')');
    ok(Math.max(...room.px) < 90, 'J6: ' + T + 'the dial itself stays dark, a point on it reads ' + room.px);
    ok(!room.inputs, 'J6: ' + T + 'no text field is on the page beside CQ');

    /* J13 / J14: talk mode (the default) has the story-capture column and exactly one voice button */
    /* CHANGED 21 December, owner ruling: story-capture column restored beside the centre */
    const cT = await colGeo(p), vT = await voiceGeo(p);
/* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme */
    ok(cT.shown && cT.between && cT.sents.length >= 4 && cT.sents.every(x => x.text && x.chip), 'J13: ' + T + 'talk mode: the one Today column stands right of the centre with its sentences and the feeling each carries, ' + JSON.stringify(cT.sents.map(x => x.chip)));
    ok(cT.white === 'rgb(255, 255, 255)' && cT.sbw === 'none' && cT.sw <= cT.iw, 'J13: ' + T + 'the lines are on white cards, shows no scrollbar and the page does not scroll sideways, ' + JSON.stringify({ sw: cT.sw, iw: cT.iw, sbw: cT.sbw }));
    ok(vT.ids.indexOf('sttype') >= 0 && vT.ids.indexOf('j3talk') >= 0 && vT.ids.length === 2 && vT.voice === 1 && !vT.overlap, 'J14: ' + T + 'exactly one voice button and one keyboard button and nothing overlaps them, ' + JSON.stringify(vT));
    /* J7: the keyboard (an example cannot be written on, but the page still opens) */
    const dial0 = await p.evaluate(() => Math.round(document.getElementById('stuni').getBoundingClientRect().width));
    await p.click('#sttype'); await p.waitForTimeout(500);
    const pg = await p.evaluate(() => {
      const l = document.getElementById('mjin'), q = document.querySelector('#mjtype .j3-q');
      const lcol = document.getElementById('imprl').getBoundingClientRect(), rcol = document.getElementById('strel').getBoundingClientRect(), lr = l ? l.getBoundingClientRect() : null;
      return { page: document.body.classList.contains('mjwrite'), line: !!l && l.checkVisibility(), prompt: q && q.checkVisibility() ? q.textContent : '', dial: Math.round(document.getElementById('stuni').getBoundingClientRect().width),
        between: !!lr && lr.left >= lcol.right - 1 && lr.right <= rcol.left + 1, keyOn: document.getElementById('sttype').getAttribute('aria-expanded'), placeholder: l ? l.placeholder : '' };
    });
    ok(pg.page && pg.line && pg.placeholder === 'Type here', 'J7: ' + T + 'the keyboard turns the middle into one page with a line to write on, ' + JSON.stringify(pg));
    ok(pg.dial === dial0 && pg.between && pg.keyOn === 'true', 'J7: ' + T + 'CQ keeps its size, and the line sits between the two side columns, ' + JSON.stringify([dial0, pg.dial]));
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
        const e = document.body.classList.contains('mj') ? document.getElementById('imprl') : document.getElementById('lpanel'); if (!e) return null;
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
    const say = async t => { await q.fill('#mjin', t); await q.press('#mjin', 'Enter'); await q.waitForTimeout(250); };
    await say('My mother called this morning and I let it ring.');
    await say('I felt ashamed when I told my family.');
    await say('I am so tired of my boss and I am scared of Thursday.');
    const w1 = await q.evaluate(() => ({ text: ST_TEXT, line: document.getElementById('mjin').value,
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
    await q.click('#sttype'); await q.waitForTimeout(400);
    /* the middle is one scroll: to the foot of Today's list, with the button still on the screen */
    const sc = await q.evaluate(() => { const sb = document.querySelector('.imps-l'), list = document.getElementById('j3host'), bank = document.getElementById('stapply');
      sb.scrollTop = list.offsetTop + list.offsetHeight - sb.clientHeight;
      const br = bank.getBoundingClientRect(), pr = sb.getBoundingClientRect(), hit = document.elementFromPoint(br.left + br.width / 2, br.top + br.height / 2);
      return { over: sb.scrollHeight > sb.clientHeight + 4, moved: sb.scrollTop, ov: getComputedStyle(sb).overflowY, bankIn: br.bottom <= pr.bottom + 1 && br.top >= pr.top - 1 && !!hit && bank.contains(hit), bankText: bank.textContent.trim() }; });
    ok(sc.over && sc.moved > 0 && /auto|scroll/.test(sc.ov), 'J10: ' + T + 'a long list scrolls inside the middle, ' + JSON.stringify(sc));
    ok(sc.bankIn && sc.bankText === 'Add to bank', 'J10: ' + T + 'Add to bank stays in view over a long list, ' + JSON.stringify(sc));
    ok(q.errs.length === 0, T + 'no page errors on the written entry: ' + q.errs.join(' | '));
    await q.cx.close();
  }
  /* J17, 21 December, owner: "if they're thin or light, it feels like they need to be a tiny smidge thicker" */
  {
    const p = await open(browser, 1920, 1080, 'Sofia');
    g('J17 the small weights');
    const w = await p.evaluate(() => { const fw = q => [...new Set([...document.querySelectorAll(q)].filter(e => e.offsetParent).map(e => +getComputedStyle(e).fontWeight))].join();
      return { nav: fw('.top .secb .sn, .top .qkb .sn, .top .tabtop .n'), rows: fw('#impsw .imps-swb:not([aria-pressed="true"]), #imprail .ir-row:not(.ir-hub):not(.on)'), text: fw('#j3host .j3-tx') }; });
    ok(w.nav === '550' && w.rows === '550', 'J17: the top menu, the sub tabs and the left menu rows are 550, ' + JSON.stringify(w));
    ok(w.text === '450', 'J17: the Journal\'s own sentences are 450, ' + JSON.stringify(w));
    await p.cx.close();
  }
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
