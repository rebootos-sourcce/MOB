#!/usr/bin/env node
/* ============================================================
   THE CARDS THAT OPEN, ON THE PAGE. 25 December. node tests/revealcardspage.js

   The owner: "It'll pop up in the right hand panel, and uh, it needs to have
   like, what is this about? And what does this connect to?" and "can these be
   cards instead of taking up this entire whole right panel? That way, the
   functionality remains consistent between some of our other areas."
   Real Chromium at 1600 by 1000 and 390 by 844, real presses, and what the
   browser's own store holds after each answer. tests/revealcards.js holds
   what may open one.

   HIDDEN   nothing new is nothing at all: no element, no pixel, nothing for a
            screen reader. His correction the same day: "I mean like fucking
            invisible", "I didn't even know there was text there"
   PLACE    at the foot of the panel with Insight still above it, over nothing;
            right of the circle on Story; in the page on a phone
   CARD     the same edge, corner, fill, type and padding as the Imprints card
   QUIET    no focus taken, waits while a person types, no movement when they
            asked for none
   ANSWERS  the quest page's own offer answered once; a release opened on its
            own story; not now rests a thread and loses nothing
   MARKS    each one lands on the thing itself and carries its meaning
   KEYS     reached, opened and folded from the keyboard

   Red first against trunk c0a044efe: no card is drawn.
        NODE_PATH=<playwright> node tests/revealcardspage.js
        RV_SHOTS=dir to keep the pictures
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1&turn=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;
const FROZE = 'My boss shouted at me and I felt afraid. My throat closed up.';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }); guardBrowser(browser);
  const open = async (w, h, o) => {
    const cx = await browser.newContext(Object.assign({ viewport: { width: w, height: h } }, o || {})), p = await cx.newPage(); p.errs = []; p.cx = cx;
    p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }); await p.waitForTimeout(500);
    await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function () { return false; }; FS.greeted[CURP.id] = true; fsHush(); setTab(TAB.INTAKE); render(); if (document.activeElement) document.activeElement.blur();
      const at = W.filter(x => x.cf)[0].i;
      window.T = {
        /* a written side quest is never offered since 26 December, so the quest
           card here is the main one, which waits for anybody never asked */
        quest: () => !questRuns(CURP).length,
        rel: (id, t, entry) => { const r = rcptWrite(CURP, { id, pid: CURP.id, t: new Date(t).toISOString(), origin: 'release', addr: [at], lines: 3, said: 9, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: entry || null }); pSave(); return r.ok; },
        story: (t, text) => { const e = { t: new Date(t).toISOString(), text, imprints: 1, bands: {} }; CURP.story.entries.push(e); CURP.achieve = CURP.achieve || { v: 1, marks: [] }; return e; },
        thread: (id, ph, e) => { thrRecord(CURP.id, [{ id, p: ph, a: 'pluck', k: 'hard' }], { now: Date.now(), own: true }); thrStory(CURP.id, [id], e.t, true); pSave(); } }; });
    await p.waitForTimeout(200); return p; };
  /* the first session's own card is held by tests/firstsession.js */
  const hush = p => p.evaluate(() => { FS.got = []; fsHush(); });
  /* every card that is coming has been drawn. On a phone one off the screen waits to be seen, so it is brought there */
  const still = async p => { for (let i = 0, q = 0; i < 80 && q < 3; i++) { q = await p.evaluate(() => { if (RV.run === 'wait') RV.el.scrollIntoView({ block: 'center', behavior: 'instant' }); return !RV.run && !RV.q; }) ? q + 1 : 0; await p.waitForTimeout(100); } };
  const wait = async p => { try { await p.waitForSelector('.rvp .r11-sch', { timeout: 4000 }); await still(p); } catch (e) { return false; } await p.waitForTimeout(250); return true; };
  const look = p => p.evaluate(() => { const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }, el = document.querySelector('.rvp');
    if (!el) return null; const rp = document.getElementById('rpanel');
    return { cls: el.className, pos: getComputedStyle(el).position, r: R(el), rp: R(rp), rc: R(document.getElementById('rcol')), st: R(document.querySelector('.mid>.stage')), vw: document.documentElement.clientWidth, vh: innerHeight, side: document.documentElement.scrollWidth,
      cards: [...el.querySelectorAll('.r11-sch')].map(c => ({ id: c.dataset.rv, open: c.dataset.open === '1', nm: c.querySelector('.rvc-h').textContent, kind: c.querySelector('small').textContent, r: R(c) })),
      btn: [...el.querySelectorAll('button')].map(b => ({ h: R(b).h, w: R(b).w, nm: b.getAttribute('aria-label') || b.textContent, tip: b.dataset.tip || '', act: b.dataset.rvact })), lines: [...el.querySelectorAll('.rvc-l,.rvc-q')].map(x => x.textContent),
      cut: [...el.querySelectorAll('.rvc-l,.rvc-h,.rvc-b button')].filter(x => x.scrollWidth > x.clientWidth + 1).concat([...el.querySelectorAll('.rvc-to button')].filter(x => x.querySelector('span').scrollWidth > x.clientWidth)).map(x => x.textContent), foc: el.contains(document.activeElement),
      ins: R([...rp.querySelectorAll('.lsec-hd')].filter(e => e.textContent.trim() === 'Insight' && e.offsetWidth)[0]) || { h: 0, y: 1e9, b: 1e9 }, anim: getComputedStyle(el).animationName }; });
  const press = (p, act, i) => p.click('.rvp .r11-sch[data-open="1"] [data-rvact="' + act + '"]' + (i === undefined ? '' : '[data-i="' + i + '"]'));
  const shot = async (p, nm) => { if (process.env.RV_SHOTS) await p.screenshot({ path: path.join(process.env.RV_SHOTS, nm + '.png') }); const e = await p.$('.rvp'); if (e && process.env.RV_SHOTS && p.viewportSize().width < 901) { await e.scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(process.env.RV_SHOTS, nm + '-card.png') }); } };

  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    const ph = w < 901;
    g('A QUEST at ' + w); let p = await open(w, h);
    const bare = () => p.evaluate(() => { const q = [...document.querySelectorAll('.rvp,.rvc-card,#fst,[data-rv],[id^="rv"]:not(style)')]; return { n: q.length, on: document.body.classList.contains('rvc-on') || document.body.classList.contains('rvc-under'), new: [...document.querySelectorAll('[aria-label="New"]')].length, kids: [...document.getElementById('rcol').children].map(e => e.id).join(), inl: document.getElementById('rpanel').getAttribute('style') || '' }; });
    const px = () => p.evaluate(() => { const e = document.getElementById('rcol').getBoundingClientRect(); return { x: Math.round(e.x), y: Math.round(e.y), width: Math.round(e.width), height: Math.round(e.height) }; }), pic = async () => { const b = await px(); return b.width && b.y >= 0 && b.y + b.height <= h ? (await p.screenshot({ clip: b, animations: 'disabled' })).toString('base64') : ''; };
    const frozen = () => p.evaluate(() => { const s = document.createElement('style'); s.id = 'stilltest'; s.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}'; document.head.appendChild(s); });
    let a = await bare(); ok(!a.n && !a.on && !a.new && a.kids === 'rpanel' && !/important/.test(a.inl), 'nothing new: no box, no frame, no hint and nothing for a screen reader: ' + J(a));
    await hush(p); await frozen(); /* the notice about this browser may still be on its way down, so the page is let settle first */
    let p0 = '', q0 = ' '; for (let i = 0; i < 12 && p0 !== q0; i++) { q0 = p0; await p.waitForTimeout(500); p0 = await pic(); if (i < 3) q0 = ' '; } await p.evaluate(() => { rvPaint = function () {}; const s = document.getElementById('rvc-css'); if (s) s.remove(); }); const p1 = await pic();
    /* smoothed letters land up to 11 levels apart between two shots of one page, so 16 is the floor. The faintest line this panel draws is 25. */
    const off = await p.evaluate(async P => { const d = await Promise.all(P.map(async b => { const m = new Image(); m.src = 'data:image/png;base64,' + b; await m.decode(); const c = document.createElement('canvas'); c.width = m.width; c.height = m.height; const x = c.getContext('2d'); x.drawImage(m, 0, 0); return x.getImageData(0, 0, c.width, c.height).data; })); if (d[0].length !== d[1].length) return -1; let n = 0; for (let k = 0; k < d[0].length; k++) if (Math.abs(d[0][k] - d[1][k]) > 16) n++; return n; }, p0 && p1 ? [p0, p1] : []).catch(e => p0 === p1 ? 0 : String(e));
    ok(off === 0, 'and the panel is the same with this whole file switched off: ' + off); await shot(p, 'nothing-' + w);
    await p.cx.close(); p = await open(w, h);
    ok(await p.evaluate(() => T.quest()), 'no quest was ever asked'); await p.waitForTimeout(300); ok(!await look(p), 'and nothing has opened yet');
    await p.evaluate(() => { const e = T.story(Date.now() - 6e6, 'My boss shouted at me and I felt afraid. My throat closed up.'); T.rel('release_page0001', Date.now() - 5e6, e.t); }); await hush(p);
    ok(await wait(p), 'a release has landed and a card is there'); let c = await look(p); if (!c) { await p.cx.close(); continue; }
    ok(c.cards.length === 1 && c.cards[0].open && c.cards[0].id === 'side:QU004' && /^Main quest/.test(c.cards[0].kind) && /21 days$/.test(c.cards[0].kind), 'the main quest, open, with its kind and its time: ' + J(c.cards[0]));
    ok(c.lines.length === 3 && /^You mean to start/.test(c.lines[0]) && /^You finished releasing .*boss/.test(c.lines[1]) && c.lines[2] === 'Do you wish to take it?', 'what it is about, why it is here, and the question: ' + J(c.lines));
    ok(c.btn.filter(b => b.act === 'to').map(b => b.nm).join('|').replace(/Story, [^|]+/, 'Story') === 'Story|Archetype, Rebel|Saboteur, Negotiator', 'it connects to the story, the archetype and the saboteur: ' + J(c.btn.map(b => b.nm)));
    ok(c.btn.every(b => b.h >= 44 && b.w >= 44) && c.btn.filter(b => b.act === 'to' || b.act === 'fold').every(b => b.tip.length > 10), 'every press is 44 or more, and every mark has its meaning');
    ok(!c.foc, 'it did not take the focus'); ok(!c.cut.length && c.side <= c.vw, 'no words are cut and nothing runs off the side: ' + J(c.cut));
    if (!ph) {
      ok(/rvc-rail/.test(c.cls) && c.r.y >= c.rp.y + 180 && c.r.b <= c.rp.b + 1 && c.r.x > c.rc.x && c.r.r < c.rc.r, 'at the foot of the right panel, under Insight and inside its frame: ' + J([c.r, c.rp, c.rc]));
      ok(Math.abs((c.r.x - c.rc.x) - (c.rc.r - c.r.r)) <= 1, 'even on both sides'); ok(c.r.y - c.rp.y >= 250 && c.ins.h > 0 && c.ins.y >= c.rp.y && c.ins.b < c.r.y, 'Insight is still there above it, ' + Math.round(c.r.y - c.rp.y) + ' high');
      const lines = () => p.evaluate(() => { const o = [], w = document.createTreeWalker(document.getElementById('rpanel'), 4), R = document.createRange(); let n; while (n = w.nextNode()) { if (!n.data.trim()) continue; R.selectNodeContents(n); const r = R.getBoundingClientRect(); if (r.width) o.push(n.data.trim().slice(0, 12) + [r.x, r.y, r.width, r.height].map(Math.round)); } return o.join('|'); }); await p.evaluate(() => { document.getElementById('rpanel').scrollTop = 0; });
      const l1 = await lines(); await p.evaluate(() => { window.WAS = rvFrame; const w = document.querySelector('.rvw'); w.hidden = true; document.getElementById('rpanel').style.removeProperty('padding-bottom'); }); const l0 = await lines(); ok(l0 === l1, 'and not one line of it has moved'); await p.evaluate(() => { document.querySelector('.rvw').hidden = false; RV.key = ''; rvSoon(); }); await p.waitForTimeout(200);
      ok(Math.abs(c.rc.b - c.st.b) <= 2, 'and the column still ends with the page beside it: ' + J([c.rc.b, c.st.b]));
    } else {
      ok(/rvc-page/.test(c.cls) && c.pos === 'relative' && c.r.y >= c.st.b - 1, 'in the page under the figure, floating over nothing: ' + J([c.pos, c.r, c.st])); ok(Math.abs(c.r.x - (c.vw - c.r.r)) <= 2, 'even on both sides: ' + J([c.r.x, c.vw - c.r.r])); }
    await shot(p, 'side-' + w);
    const same = await p.evaluate(() => { const was = STV.schedOpen; STV.schedOpen = true; const h = document.createElement('div'), old = document.getElementById('strel'); if (old) old.id = 'strel-was'; h.id = 'strel'; h.style.width = '283px'; h.innerHTML = impSchedHtml(); document.body.appendChild(h);
      const P = { '.r11-sch': ['backgroundColor', 'borderTopWidth', 'borderTopColor', 'borderTopStyle', 'borderTopLeftRadius', 'boxShadow', 'opacity', 'animationName', 'clipPath', 'maskImage', 'filter', 'transform'], '.r11-schb': ['display', 'columnGap', 'paddingLeft', 'paddingRight', 'fontSize', 'fontWeight', 'fontFamily', 'color', 'backgroundColor', 'cursor', 'textAlign'], '.r11-schp': ['paddingLeft', 'paddingRight', 'paddingBottom', 'display', 'flexDirection'], '.r11-chev': ['transitionDuration', 'transitionTimingFunction', 'transform'] }, off = [];
      Object.keys(P).forEach(s => { const A = getComputedStyle(h.querySelector(s)), B = getComputedStyle(document.querySelector('.rvp ' + s)); P[s].forEach(k => { if (A[k] !== B[k]) off.push(s + ' ' + k + ' ' + A[k] + ' / ' + B[k]); }); }); h.remove(); if (old) old.id = 'strel'; STV.schedOpen = was; return off; });
    ok(!same.length, 'it has come to rest as the Imprints card: ' + J(same));
    await p.evaluate(() => { render(); if (typeof renderAvatar === 'function') renderAvatar(); }); await p.waitForTimeout(200); ok((await look(p)).cards.length === 1, 'the page is drawn again and the card is still there');
    await p.click('.rvp [data-rvact="fold"]'); await p.waitForTimeout(400); c = await look(p); ok(c.cards.length === 1 && !c.cards[0].open && c.foc, 'its top row folds it, and the keyboard stays on it'); await p.keyboard.press('Enter'); await p.waitForTimeout(400); ok((await look(p)).cards[0].open, 'and Enter opens it');
    await p.keyboard.press('Tab'); ok(await p.evaluate(() => document.activeElement.dataset.rvact === 'to' && getComputedStyle(document.activeElement).outlineStyle !== 'none'), 'Tab goes on to the first mark, with a ring round it');
    /* a mark the keyboard is on shows its meaning, and the first Escape puts that away (ui/tip.js) */
    await p.waitForTimeout(400); if (await p.evaluate(() => !!document.querySelector('#tip.on'))) await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(200); ok(!(await look(p)).cards[0].open, 'Escape folds it'); await p.keyboard.press('Enter'); await p.waitForTimeout(400);

    await press(p, 'to', 0); await p.waitForTimeout(500); ok(await p.evaluate(() => { const o = document.activeElement; return tabLit(S.tab) === TAB.REFLECT && o.classList.contains('j3-old') && /My boss/.test(o.textContent); }), 'the story mark lands on that story in the Journal');
    const again = async () => { await p.evaluate(() => { STV.dash = false; setTab(TAB.INTAKE); if (AV.sub === 'quest') avSub('quest'); render(); }); await wait(p); };
    await again(); await press(p, 'to', 1); await p.waitForTimeout(500); ok(await p.evaluate(() => S.tab === TAB.INTAKE && AV.sub === 'quest' && QST.open === 'Rebel' && !!document.querySelector('[data-qarch="Rebel"][aria-expanded="true"]')), 'the archetype mark opens the Rebel');
    ok(await p.evaluate(() => /Do you wish to take it/.test((document.querySelector('[data-qcard="main"]') || {}).textContent || '')), 'where the quest page is holding the same offer');
    await again(); await press(p, 'to', 2); await p.waitForTimeout(500); ok(await p.evaluate(() => { const t = document.body.innerText; return /Negotiator/.test(t); }), 'the saboteur mark opens the Negotiator'); await shot(p, 'sab-' + w);
    await p.evaluate(() => { if (typeof kbAnsHome === 'function') kbAnsHome(); }); await again();
    await p.evaluate(() => { window.SET = STORE.set; STORE.set = function () { throw new Error('full'); }; }); await press(p, 'no'); await p.waitForTimeout(100); await still(p); await p.waitForTimeout(100); ok((await look(p) || { cards: [] }).cards.length === 1, 'a no the browser could not save leaves the card up');
    await p.evaluate(() => { STORE.set = window.SET; }); await press(p, 'no'); await p.waitForTimeout(100); await still(p); await p.waitForTimeout(100); ok(!await look(p) && await p.evaluate(() => questState(questRuns(CURP).filter(r => r.q === 'QU004')[0]).status === 'declined' && /QU004/.test(localStorage.getItem('source.profiles'))), 'No is on the record and the card is gone');
    ok(await p.evaluate(() => !questWaiting()), 'and the quest page has nothing left to ask'); ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close();

    /* Story too: it has no right panel, so there the card brings its own ground */
    for (const on of ['INTAKE', 'STORY']) { g('IT MATERIALISES on ' + (on === 'STORY' ? 'Story' : 'Avatar') + ' at ' + w); p = await open(w, h); await p.evaluate(on => { setTab(TAB[on]); render(); T.quest(); FS.got = []; fsHush(); window.SEEN = []; const L = [];
      const f = () => { const m = document.querySelector('.rvm'), t = document.querySelector('.rvp .rvc-nm'); if (m && SEEN.length < 400) { const A = document.getAnimations().filter(a => a.id === 'rvm'); SEEN.push({ t: performance.now(), n: A.length, stroke: A.some(a => 'strokeDashoffset' in a.effect.getKeyframes()[0]), slide: A.some(a => /translate/.test(a.effect.getKeyframes()[0].transform || '') && a.effect.target.closest('.r11-sch')), ink: t ? +getComputedStyle(t).opacity : -1, foc: RV.el.contains(document.activeElement), hid: m.getAttribute('aria-hidden'), btn: !!document.querySelector('.rvp [data-rvact="go"],.rvp [data-open="0"] [data-rvact="fold"]') }); } requestAnimationFrame(f); }; f();
      /* Story has no quest card, the quest is the secret panel's there, so a release is drawn */
      if (on === 'STORY') T.thread('plm', 'my throat closed up', T.story(Date.now() - 864e5 * 3, 'My boss shouted at me and I felt afraid. My throat closed up.')); else T.rel('release_page0009', Date.now() - 5e6); }, on); await wait(p);
    const S0 = await p.evaluate(() => SEEN); ok(S0.length > 1 && S0.every(x => x.stroke && !x.slide) && S0[0].ink === 0, 'its lines are drawn first, its words are not there yet, and the card itself never travels: ' + J(S0.slice(0, 1)));
    /* a generous floor: this machine has no graphics card and eight other jobs. A real laptop is the test of how it looks. */
    const ms = S0.length ? S0[S0.length - 1].t - S0[0].t : 0; ok(S0.length >= 2 && ms > 300 && ms < 5000, 'drawn over ' + S0.length + ' frames in ' + Math.round(ms) + ' ms');
    ok(S0.every(x => !x.foc && x.hid === 'true' && x.btn), 'its presses are there from the first moment, the drawing is hidden from a screen reader and the focus is left alone');
    ok(await p.evaluate(() => !document.querySelector('.rvm,.rvm-on,.rvc-hold,.rvp [pathLength]') && !document.getAnimations().some(a => a.id === 'rvm') && getComputedStyle(document.querySelector('.rvp .rvc-nm')).opacity === '1'), 'and when it is done nothing of the drawing is left'); await p.cx.close(); }

    g('YES FROM THE QUEST PAGE at ' + w); p = await open(w, h); await p.evaluate(() => { T.quest(); T.rel('release_page0002', Date.now() - 5e6); }); await hush(p); await wait(p);
    await p.evaluate(() => { if (AV.sub !== 'quest') avSub('quest'); }); await p.waitForTimeout(400); await p.click('[data-qcard="main"] [data-qact="take"]'); await p.waitForTimeout(400); await still(p);
    ok(!await look(p) && await p.evaluate(() => !!questActive(CURP, 'main')[0]), 'answered there, the card goes too'); await p.cx.close();

    g('A RELEASE, AND THREE AT ONCE at ' + w); p = await open(w, h); await p.evaluate(t => { T.thread('pla', 'my throat closed up', T.story(Date.now() - 864e5 * 3, t)); }, FROZE); await hush(p);
    ok(await wait(p), 'a thread they agreed to keep has opened a release'); c = await look(p);
    if (c) { ok(c.cards[0].nm === 'My throat closed up' && /^Release .* min$/.test(c.cards[0].kind) && /^You told this story on /.test(c.lines[1]) && /My boss|My throat/.test(c.lines[2]), 'in their words, with their sentence: ' + J([c.cards[0], c.lines]));
      ok(c.btn.some(b => b.nm === 'Place, Throat') && c.btn.some(b => b.nm === 'Story thread, my throat closed up') && !/pluck/i.test(J(c)), 'its story, its story thread and the place they said: ' + J(c.btn.map(b => b.nm))); await shot(p, 'release-' + w);
      await press(p, 'to', 2); await p.waitForTimeout(500); ok(await p.evaluate(() => S.tab === TAB.ENERGY && PMPICK === 'throat'), 'the place mark opens the Throat on the Body page');
      await p.evaluate(() => { setTab(TAB.INTAKE); render(); }); await wait(p);
      await p.evaluate(t => { T.quest(); T.rel('release_page0003', Date.now() - 6e4); T.thread('plb', 'the dog', T.story(Date.now() - 864e5, 'I was afraid of the dog.')); T.thread('plc', 'the exam', T.story(Date.now() - 864e5 * 2, 'I was angry about the exam.')); }); await hush(p); await p.waitForTimeout(200); await still(p); await p.waitForTimeout(300); c = await look(p);
      ok(c.cards.length === 3 && c.cards.map(x => x.id).join() === 'release:pla,side:QU004,release:plb' && c.cards[0].open && !c.cards[1].open && !c.cards[2].open, 'three: the one being read stays put and open, the new ones come in under it, folded: ' + J(c.cards.map(x => [x.id, x.open])));
      ok(c.cards.slice(1).every((x, i) => Math.abs(x.r.y - c.cards[i].r.b - 8) <= 1), 'even gaps between them'); if (!ph) ok(c.r.y - c.rp.y >= 180 && c.r.b <= c.rp.b + 1, 'and Insight is still above, ' + Math.round(c.r.y - c.rp.y) + ' high'); await shot(p, 'three-' + w);
      await p.click('.rvp [data-rv="release:plb"] [data-rvact="fold"]'); await p.waitForTimeout(400); c = await look(p); ok(c.cards.filter(x => x.open).map(x => x.id).join() === 'release:plb', 'opening one folds the other');
      await press(p, 'no'); await p.waitForTimeout(200); await still(p); c = await look(p); ok(c.cards.map(x => x.id).join() === 'release:pla,side:QU004,release:plc' && !c.cards.some(x => x.open) && c.foc, 'Not now, the rest stay folded, the keyboard is on the next, and the one that was waiting comes in: ' + J([c.cards.map(x => [x.id, x.open]), c.foc]));
      ok(await p.evaluate(() => thrLive(CURP.id, Date.now()).some(r => r.id === 'plb') && CURP.story.entries.some(e => /dog/.test(e.text))), 'and the thread and its story are still kept');
      await p.click('.rvp [data-rv="release:pla"] [data-rvact="fold"]'); await p.waitForTimeout(300); await press(p, 'go'); await p.waitForTimeout(400);
      const r = await p.evaluate(() => ({ open: RUN.open, text: RUN.qrReady && RUN.qrReady.text, ids: RUN.qrReady && RUN.qrReady.ids, tie: RUN.storyT === CURP.story.entries[0].t, rc: rcptOf(CURP.id, false).length, going: !!(RUN.qrReady && RUN.qrReady.going) }));
      ok(r.open && /My throat/.test(r.text || '') && r.tie && r.ids.length && r.rc === 1 && !r.going, 'Release it opens that story\'s release and waits for Begin: ' + J(r)); await shot(p, 'begin-' + w); }
    ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close();

    g('QUIET at ' + w); p = await open(w, h, { reducedMotion: 'reduce' });
    await p.evaluate(() => { const i = document.createElement('input'); i.id = 'typing'; i.type = 'text'; i.style.cssText = 'position:fixed;top:0;left:0'; document.body.appendChild(i); i.focus(); T.quest(); T.rel('release_page0004', Date.now() - 5e6); FS.got = []; fsHush(); }); await p.waitForTimeout(1200);
    ok(!await look(p) && await p.evaluate(() => document.activeElement.id === 'typing'), 'it waits while they type'); await p.evaluate(() => { document.getElementById('typing').remove(); });
    try { await p.waitForSelector('.rvp', { timeout: 3000 }); } catch (e) {} c = await look(p); ok(c && c.anim === 'none' && !await p.evaluate(() => document.querySelector('.rvm') || document.getAnimations().some(a => a.id === 'rvm') || getComputedStyle(document.querySelector('.rvp .r11-sch')).animationName !== 'none'), 'then it is there, with no movement when they asked for none: ' + J(c && c.anim));
    ok(await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.rvp .r11-chev')).transitionDuration) === 0), 'and its arrow does not turn');
    g('STORY at ' + w); await p.evaluate(() => { T.thread('plq', 'my throat closed up', T.story(Date.now() - 864e5 * 3, 'My boss shouted at me and I felt afraid. My throat closed up.')); setTab(TAB.STORY); render(); }); await p.waitForTimeout(500); c = await look(p);
    if (!ph) { ok(c && /rvc-solo/.test(c.cls) && c.r.r <= c.st.r - 15 && c.r.y >= c.st.y && c.r.b <= c.st.b, 'right of the circle and inside the frame: ' + J(c && [c.r, c.st]));
      ok(c && !await p.evaluate(() => { const r = document.querySelector('.rvp').getBoundingClientRect(); return tutHits({ left: r.left, top: r.top }, r.width, r.height, tutBlocks()); }), 'over nothing the page is asking for'); }
    else ok(c && /rvc-under/.test(c.cls) && c.pos === 'relative' && c.r.w > 300 && await p.evaluate(() => { const q = document.querySelector('.st-qrl').getBoundingClientRect(), r = document.querySelector('.rvp').getBoundingClientRect(); return r.top >= q.bottom; }), 'under the three symbols, in the page: ' + J(c && [c.cls, c.r]));
    await shot(p, 'story-' + w); await p.evaluate(() => { stRender(); }); await p.waitForTimeout(200); ok((await look(p) || { cards: [] }).cards.length === 1, 'the Story page is drawn again and it is still there');
    if (ph) { await p.evaluate(() => { setTab(TAB.INTAKE); render(); }); await p.waitForTimeout(200); ok(await p.evaluate(() => document.querySelectorAll('.rvp').length === 1 && !document.body.classList.contains('rvc-under')), 'and moves on with the person'); }
    await p.evaluate(() => { loadP(2); render(); }); await p.waitForTimeout(300); ok(!await look(p), 'a worked example has no card'); ok(!p.errs.length, 'no page error: ' + J(p.errs)); await p.cx.close();
  }
  { g('SHORT AND NARROW SCREENS'); for (const [w, h] of [[1600, 700], [1280, 800], [1024, 768]]) { const p = await open(w, h); await p.evaluate(() => { T.quest(); T.rel('release_page0005', Date.now() - 5e6); }); await hush(p); await wait(p); const c = await look(p);
    ok(c && c.side <= c.vw && (w > 1180 ? c.r.y - c.rp.y >= 150 && c.r.b <= c.rp.b + 1 : c.pos === 'relative' && c.r.y >= c.st.b - 1), w + ' by ' + h + ': Insight and the card share the panel, or the card is in the page: ' + J(c && [c.cls, c.rp.h, c.r, c.rc.h])); await shot(p, 'avatar-' + w + 'x' + h);
    await p.evaluate(() => { T.thread('pls', 'my throat closed up', T.story(Date.now() - 864e5 * 3, 'My boss shouted at me and I felt afraid. My throat closed up.')); setTab(TAB.STORY); render(); }); await p.waitForTimeout(1500); const s = await look(p); ok(s && !await p.evaluate(() => { const r = document.querySelector('.rvp').getBoundingClientRect(); return tutHits({ left: r.left, top: r.top }, r.width, r.height, tutBlocks()); }), w + ' by ' + h + ' on Story: over nothing: ' + J(s && [s.cls, s.r, await p.evaluate(() => { const b = tutBlocks(); return [b.disc, b.rs.map(r => [r.left, r.top, r.right, r.bottom].map(Math.round))]; })])); await shot(p, 'story-' + w + 'x' + h); await p.cx.close(); } }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.log('  FAIL  the run stopped: ' + (e && e.stack || e)); console.log('\n' + (n - fails.length) + ' passed, ' + (fails.length + 1) + ' failed'); process.exit(1); });
