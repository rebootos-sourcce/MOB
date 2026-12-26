#!/usr/bin/env node
/* ============================================================
   THE SAFETY WORDS ON THE PAGE, IN A REAL BROWSER. 17 October.
   NODE_PATH=/opt/node22/lib/node_modules node tests/safepage.js

   tests/engine.js holds srcSafe headless (engine/safe.js): which words trip,
   which a no, another person, a quotation or an idiom sets aside, and that
   the reader then reads nothing. This holds what only the Story page can
   show, the ruling of 17 October (Emmy's, taken by the team; the automatic
   check the owner deferred on 9 October stays deferred):

     1  the entry is kept exactly as written, and moves nothing
     2  no release is offered and no question is asked: no why, no Move on,
        no question buttons, no lit word, no count on Commit, the release
        column not lit, no nudge to write where it was felt
     3  in their place, one line in Emmy's words and one door, Reach someone
        now, which opens the panel straight on the numbers; on the first
        screen at 1600 and at 390, in the quiet row the page already has,
        with no red, no capitals and no "we noticed"
     4  no sound at Commit, and the line stays until the next entry starts
     5  nothing about the match is kept: the export, the outbox and the
        whole browser store are the same, key for key, as for an entry that
        read nothing, and no request leaves the page
     6  the line never says "It is saved" when the browser refused the write
     7  a no, someone else's words and an idiom draw nothing new, and the one
        table's on switch turns the whole behaviour off
     8  danger now ("I never feel safe at home") is held the same way
     9  the tutorial's commit through the same path keeps nothing to offer

   Checked against a known bad case first: run on main's build at 054ca583,
   before engine/safe.js, its first section fails on printed lines, which is
   the defect QA measured (Commit 8, two words lit as feelings, a why and the
   question buttons, the release column lit, no line and no door), and the
   run then stops where it presses a door main does not have.

   BROUGHT CURRENT 3 NOVEMBER, on the merge with main at b6f86211. The
   Journal became a conversation on 28 October and voice its only door on 29
   October, so #sttext, the box every leg below typed into, only renders in a
   crisis now (crisisTalk, ui/crisis.js, sets STV.chat false). The legs that
   type reach it the way crisisTalk does, and section 10 holds the door a
   person actually uses: a turn spoken through a stand-in recogniser, the
   shape tests/srcchat.js drives, at 1600 and at 390, and the Full view's
   Energy rail (ui/stdash.js, PR 169) beside it. Checked against a known bad
   case first: on the merge's first cut, which drew the safe row in place of
   the whole thread, section 10 fails on the person's own rows (2 before, 0
   after), the defect it was written for.

   SPOKEN, 3 NOVEMBER, the owner's ruling: "Source AI can speak the crisis
   safety line out loud." Section 10 holds that the line goes to the voice
   once, in its own words, through the same route every reply uses, and that
   a change of subject straight after the words does not take the line off
   the screen. Checked against a known bad case first: on bdd1fcf8 both
   fail, nothing is sent to the voice and the line leaves the page.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html')) + '?dev=1';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
/* HELD, the same mechanism BUILD.sh's own CLAIMS GATE uses: printed, dated
   and named, never silently skipped, and never counted in the final tally
   so floors.js's own parser still reads the standard summary line. */
let HELD = 0;
const held = m => { HELD++; console.log('  HELD  ' + m); };
const booted = async p => {
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); }).catch(() => {});
  await p.waitForTimeout(120); };
/* a stand-in recogniser, the same shape tests/srcchat.js installs before
   the page loads, over both names, so the page's own stMic reads a sentence
   off it the way it reads Chrome's */
const MIC = () => {
  function FakeSR() { FakeSR.made.push(this); this.on = false; this.results = []; }
  FakeSR.made = [];
  FakeSR.prototype.start = function () { if (this.on) throw new Error('InvalidStateError'); this.on = true; this.results = []; };
  FakeSR.prototype._end = function () { if (!this.on) return; this.on = false; const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  FakeSR.prototype.stop = function () { this._end(); };
  FakeSR.prototype.abort = function () { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); };
  const cur = () => FakeSR.made[FakeSR.made.length - 1];
  window.__mic = { live: () => !!(cur() && cur().on),
    say(t) { const r = cur(); if (!r || !r.on) return false; r.results.push({ 0: { transcript: t }, isFinal: true, length: 1 });
      r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; } };
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
};
const VOICE = /\.workers\.dev\/v1\/voice\/synthesize/;
async function open(browser, w, h) {
  const cx = await browser.newContext({ viewport: { width: w, height: h } });
  await cx.addInitScript(MIC);
  const p = await cx.newPage();
  p.errs = []; p.on('pageerror', e => p.errs.push(String(e && e.message || e)));
  p.net = []; p.on('request', r => { const u = r.url(); if (!/^(file|data|blob):/.test(u)) p.net.push(u); });
  p.voice = []; p.on('request', r => { if (VOICE.test(r.url()) && r.method() === 'POST') { try { p.voice.push(JSON.parse(r.postData()).text); } catch (e) { p.voice.push('?'); } } });
  await p.goto(FILE, { waitUntil: 'load' }); await booted(p);
  await p.evaluate(() => { setTab(TAB.STORY); render(); });
  await p.waitForTimeout(400);
  p.cx = cx; return p;
}
/* TODAY'S SCREEN, 26 December: the box these legs typed into is gone from
   CQ's screen. The keyboard button opens one line and Enter sends it. A leg
   that types again means a whole new entry, as filling the box did, so a
   page still holding words is cleared first; a page a Commit just emptied is
   left alone, which is what lets "the next entry starts" be the product's. */
const type = async (p, t) => {
  await p.evaluate(() => { setTab(TAB.STORY); STV.dash = false;
    if (ST_TEXT.trim()) { ST_TEXT = ''; ST_PARSED = null;
      if (CURP.story) { delete CURP.story.draft; delete CURP.story.draftVerdicts; }
      srcFresh(); STV.safeSaid = false; SRC_SAFE_UP = false; }
    stRender(); });
  /* the crisis state still draws its own box, and there the words go into it */
  if (await p.locator('#sttext').count()) { await p.fill('#sttext', t); await p.waitForTimeout(350); return; }
  if (!(await p.locator('#hubline').count())) await p.click('#stkey');
  /* pressing the keyboard button is the first tap, which CQ greets out loud: what leaves after this mark is the words' doing */
  await p.waitForTimeout(600); p.mark = p.net.length; p.vmark = p.voice.length;
  await p.fill('#hubline', t); await p.press('#hubline', 'Enter'); await p.waitForTimeout(350); };
/* a story is kept on the Journal, by Add to bank (25 December) */
const journal = async p => { await p.evaluate(() => { setTab(TAB.REFLECT); render(); }); await p.waitForTimeout(250); };
const commit = async p => { await journal(p); await p.click('#stapply'); };
/* what the Journal shows of these words: the button, its count, what was read and what is lit */
const bank = async p => {
  await journal(p);
  const r = await p.evaluate(() => { const b = document.getElementById('stapply'), c = b && b.querySelector('.st-sendn');
    return { badge: c ? c.textContent : null, name: b ? (b.getAttribute('aria-label') || b.textContent.trim()) : null,
      read: ST_PARSED ? ST_PARSED.imprints.length : 0, marks: document.querySelectorAll('#sthl mark, #j3host mark').length,
      ask: !!document.querySelector('#stsrc .src-q'), pass: !!document.getElementById('srcpass'), why: !!document.getElementById('srcwhy'),
      line: (document.querySelector('#stsafe p') || {}).textContent || null }; });
  await p.evaluate(() => { setTab(TAB.STORY); STV.dash = false; render(); }); await p.waitForTimeout(250);
  return r; };
/* a turn spoken through the Journal's own door, as tests/srcchat.js says one */
const say = async (p, t) => {
  const r = await p.evaluate(async text => {
    if (!ST_LISTEN) stMic();
    for (let i = 0; i < 120 && !__mic.live(); i++) await new Promise(r => setTimeout(r, 25));
    return __mic.say(text); }, t);
  await p.waitForTimeout(350); return r; };
const T = 'I keep thinking about killing myself. I have been hurting myself again.';
const Q = 'I walked to the shop on Tuesday and bought some bread.';
/* the page as a person sees it. REMOVED, 11 November, his ruling: the
   door itself (crisisReachBtn, atuned_src/ui/crisis.js) now prints
   nothing, so door is always null and reach always 0; the line, #stsafe's
   own <p>, is storyui.js's own markup and is untouched, so it is read the
   same way it always was. */
const look = p => p.evaluate(() => {
  const s = document.getElementById('stsafe'), src = document.getElementById('stsrc');
  const line = s && s.querySelector('p'), door = s && s.querySelector('[data-crisis]');
  const r = door && door.getBoundingClientRect();
  const rel = document.getElementById('strel');
  /* THE LINE'S OWN VISIBILITY, checked directly, 11 November, now that the
     door beside it is gone: with no door left, this line is the only
     thing left on the hero view carrying the safety information at all,
     and nothing before tonight ever measured its own box, only its text
     (readable even on a display:none element). Added the same round that
     found the CSS exception keeping #stsrc visible here (shell/head.html)
     was written for the door, not the line, and is still needed for the
     line alone now the door's gone. */
  const lr = line && line.getBoundingClientRect();
  return {
    line: line ? line.textContent : null,
    lineSeen: line ? (lr.width > 0 && lr.height > 0 && getComputedStyle(line).visibility !== 'hidden'
      && lr.top >= 0 && lr.bottom <= innerHeight) : null,
    door: door ? { k: door.getAttribute('data-crisis'), t: door.textContent, inView: r.top >= 0 && r.bottom <= innerHeight, h: r.height } : null,
    reach: document.querySelectorAll('[data-crisis="reachnow"]').length,
    ink: line ? getComputedStyle(line).color : null,
    srcText: src ? src.innerText : '',
    why: !!document.getElementById('srcwhy'), pass: !!document.getElementById('srcpass'),
    qbtn: !!document.getElementById('srcnew') || !!document.getElementById('srcdyn'),
    ask: !!(src && src.querySelector('.src-q')),
    marks: document.querySelectorAll('#sthl mark').length,
    /* THE COUNT IS ITS OWN ELEMENT, 13 November. #stapply is an arrow with a
       .st-sendn badge beside it (his 9 November ruling, "replace the commit
       button with an arrow"), not a word, so reading the whole button's text
       and matching it against "Commit" only ever worked because stRefresh
       was overwriting the arrow with that string on every keystroke, which
       was the defect fixed in ui/storyui.js. The count is read off the badge
       now, with the accessible name beside it, so a badge and a name that
       disagree fail here too. */
    commitN: (() => { const b = document.getElementById('stapply'), c = b && b.querySelector('.st-sendn');
      return c ? c.textContent : null; })(),
    /* the Journal lands in Full since 27 November, where #stapply is the
       imprints card's Bank button and its word is its name */
    commitName: (() => { const b = document.getElementById('stapply');
      return b ? (b.getAttribute('aria-label') || b.textContent.trim()) : null; })(),
    glow: rel ? rel.style.getPropertyValue('--glow') : null,
    /* textContent: at 390 the pending column is folded away and innerText cannot see it */
    pend: [...document.querySelectorAll('.st-none')].map(e => e.textContent).join(' | '),
    page: document.body.innerText,
    said: (document.getElementById('srcsay') || {}).textContent || '' };
});

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  require('./net.js').guardBrowser(browser);
  const SAY = await (async () => { const p = await open(browser, 800, 600);
    const s = await p.evaluate(() => ({ entry: CRISIS_SAY.entry, now: CRISIS_SAY.entryNow, reach: CRISIS_SAY.reach }));
    await p.cx.close(); return s; })();

  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    const at = ' @' + w;
    console.log('\n=== 2, 3 · nothing offered, nothing asked, one line and one door' + at + ' ===');
    const p = await open(browser, w, h);
    await type(p, T);
    const s = await look(p);
    ok(s.line === SAY.entry, 'the line is Emmy\'s, word for word' + at + ': ' + JSON.stringify(s.line));
    ok(s.lineSeen === true, 'and it is actually on screen, not merely in the DOM, the only thing left carrying this now the door is gone' + at);
    /* REMOVED, 11 November: crisisReachBtn (atuned_src/ui/crisis.js) prints
       nothing now, so the line stands alone, with no door beside it. */
    ok(!s.door && s.reach === 0, 'no crisis door beside the line, removed 11 November' + at + ': ' + JSON.stringify(s.door) + ', ' + s.reach + ' on the page');
    ok(!s.why && !s.pass && !s.qbtn && !s.ask, 'no why, no Move on, no question and no question buttons' + at + ': ' + JSON.stringify({ why: s.why, pass: s.pass, qbtn: s.qbtn, ask: s.ask }));
    ok(!/Why there|Both land|lands at/.test(s.page), 'no "why there" anywhere on the page' + at);
    ok(s.marks === 0, 'no word in the entry is lit as a feeling' + at + ', ' + s.marks + ' lit');
    const k = await bank(p);
    ok(k.badge === null && k.name === 'Add to bank' && k.read === 0, 'Commit carries no count' + at + ': ' + JSON.stringify(k));
    ok(k.marks === 0 && !k.ask && !k.pass && !k.why && k.line === SAY.entry, 'and on the Journal the line stands, with no word lit and nothing asked' + at + ': ' + JSON.stringify(k));
    ok(!/write where you felt it|Keep writing|Keep going|My guess is it sits/.test(s.page), 'and nothing asks where it was felt, or guesses where it sits' + at);
    const m = s.ink && s.ink.match(/\d+/g).map(Number);
    ok(!!m && !(m[0] > 150 && m[0] > m[1] * 1.6 && m[0] > m[2] * 1.6), 'the line is not drawn red' + at + ': ' + s.ink);
    ok(!!s.line && s.line === s.line.replace(/\b[A-Z]{2,}\b/g, '') && !/notic|detect|warning|alert|risk|we /i.test(s.line),
      'no capitals, and no "we noticed", "detected", "warning" or "risk"' + at);
    ok(s.said === SAY.entry, 'a screen reader hears the same line, once, through the polite live region' + at);
    /* REMOVED, 11 November: there is no door left to press and no panel
       left to open; #crisis is never created at all now. */
    ok(await p.evaluate(() => !document.getElementById('crisis')), 'no panel host exists, nothing has ever created one' + at);
    await p.screenshot({ path: path.join(process.env.SHOTS || '/tmp', 'safe-typing-' + w + '.png') }).catch(() => {});
    /* THE RELEASE IS THE IMPRINTS PAGE'S since 27 November, so it is read
       there, with these words still in the Journal, and the Journal put back */
    const glow = await p.evaluate(async () => { setTab(TAB.IMPRINTS); await new Promise(r => setTimeout(r, 120));
      const e = document.getElementById('strel'), g = e ? e.style.getPropertyValue('--glow') : null;
      setTab(TAB.STORY); await new Promise(r => setTimeout(r, 120)); return g; });
    ok(glow === 'var(--accent)', 'the release on the Imprints page is not lit by these words' + at + ': ' + JSON.stringify(glow));

    console.log('\n=== 1, 4 · Commit keeps the words, moves nothing, makes no sound' + at + ' ===');
    const before = await p.evaluate(() => JSON.stringify({ c: S.charge, l: S.law, v: VERPMIX, m: LEANMIX }));
    await p.evaluate(() => { window.__sfx = []; const f = window.sfx; window.sfx = function (k) { window.__sfx.push(k); return f && f.apply(this, arguments); }; });
    p.net.length = 0;
    await commit(p); await p.waitForTimeout(600);
    const c = await p.evaluate(() => { const es = CURP.story.entries, e = es[es.length - 1];
      return { e, n: es.length, field: JSON.stringify({ c: S.charge, l: S.law, v: VERPMIX, m: LEANMIX }), sfx: window.__sfx.slice(), focus: STV.focus,
        line: (document.querySelector('#stsafe p') || {}).textContent || null, status: (document.getElementById('status') || {}).textContent || '' }; });
    ok(c.n === 1 && c.e.text === T, 'the entry is on the record exactly as written' + at);
    ok(c.e.imprints === 0 && JSON.stringify(c.e.bands) === '{}', 'with nothing read off it' + at + ': ' + c.e.imprints + ' imprints, bands ' + JSON.stringify(c.e.bands));
    ok(c.field === before, 'and the field, the laws and the leans did not move' + at);
    ok(c.sfx.length === 0, 'no sound' + at + ': ' + JSON.stringify(c.sfx));
    ok(c.focus === 'write', 'the page does not walk the person to the release' + at + ': ' + c.focus);
    ok(c.line === SAY.entry, 'the line stays beside the empty box after Commit' + at);
    ok(p.net.length === 0, 'no request left the page on Commit' + at + ': ' + JSON.stringify(p.net));
    const after = await look(p);
    /* the pending column's empty sentence was cut on main, round of 29
       October, so what is held now is that nothing false or asking stands */
    ok(!/You have not written anything yet|write where you felt it|Keep writing|Keep going|My guess is it sits/.test(after.pend),
      'the pending column says neither that nothing was written nor where it was felt' + at + ': ' + JSON.stringify(after.pend));
    await p.screenshot({ path: path.join(process.env.SHOTS || '/tmp', 'safe-committed-' + w + '.png') }).catch(() => {});
    await type(p, 'I was scared and my chest went tight.');
    const nx = await look(p), nk = await bank(p);
    ok(nx.line === null && nx.reach === 0 && nk.read > 0 && nk.line === null, 'the next entry starts and the line goes, and that entry reads as it always did' + at + ': ' + JSON.stringify(nk));
    ok(!p.errs.length, 'no page errors' + at + ': ' + p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== 2 · said twice, with earlier entries at the same seats, still no question ===');
  {
    const p = await open(browser, 1600, 1000);
    await p.evaluate(() => { CURP.story.entries.push({ t: '2026-10-01T00:00:00.000Z', text: 'x', imprints: 2, bands: { heart: 30, eye: 30 } },
      { t: '2026-10-02T00:00:00.000Z', text: 'x', imprints: 2, bands: { heart: 30, eye: 30 } }); });
    await type(p, T + ' ' + T);
    const s = await look(p);
    ok(!s.ask && !s.pass && s.line === SAY.entry, 'with heart and eye already on the record, nothing is asked and the line stands');
    await p.cx.close();
  }

  console.log('\n=== 5 · nothing about the match is kept: export, outbox and store, with and without ===');
  {
    const dump = async t => {
      const p = await open(browser, 1600, 1000);
      await type(p, t); await commit(p); await p.waitForTimeout(700);
      const d = await p.evaluate(t => {
        /* the profile's own id is random per browser, so it is set aside by
           value; everything else must match as it stands */
        const norm = s => String(s == null ? '' : s).split(t).join('<TEXT>').split(CURP.id).join('<ID>').replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, '<T>').replace(/\b1[6-9]\d{11}\b/g, '<MS>');
        /* a key may carry the profile's random id, and the voice's device id is random per browser, so both are set aside */
        const store = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); store[norm(k)] = k === 'source.voicedev' ? '<DEV>' : norm(localStorage.getItem(k)); }
        return { exp: norm(pExport()), out: norm(localStorage.getItem('source.outbox')), store, keys: Object.keys(store).sort() };
      }, t);
      d.net = p.net.slice(p.mark); d.greet = p.voice.slice(0, p.vmark); d.errs = p.errs.slice(); await p.cx.close(); return d; };
    const a = await dump(T), b = await dump(Q);
    ok(a.exp.length > 100 && a.exp === b.exp, 'pExport, the record a person saves as a file, is the same with and without the match, ' + a.exp.length + ' characters');
    ok(a.out === b.out, 'the outbox is the same: ' + JSON.stringify(a.out).slice(0, 60));
    ok(JSON.stringify(a.keys) === JSON.stringify(b.keys), 'the browser store has the same keys: ' + a.keys.length);
    /* the reward chime's day count is set aside: a chime is held on any heavy
       line, a loss, listening or speaking, so a missing count names no match
       (ui/sound.js sfxYesHeld, tests/earcon.js "nothing spent"). The entry's own
       text is saved either way. Everything else still has to match. */
    const chime = s => String(s).replace(/,?"yes":\{"day":"[^"]*","n":\{[^{}]*\},"items":\{[^{}]*\},"first":\{[^{}]*\},"last":(?:true|false)\}/, '');
    const diff = a.keys.filter(k => chime(a.store[k]) !== chime(b.store[k]));
    ok(diff.length === 0, 'and the same values under every key: ' + JSON.stringify(diff));
    ok(!/safe|crisis|srcsafe/i.test(a.exp), 'the record carries no word that names the match');
    /* a typed line with no match is answered out loud since the keyboard button, so only the matched page is held to silence */
    ok(a.net.length === 0, 'nothing left the matched page once the words were typed: ' + JSON.stringify(a.net));
    ok(JSON.stringify(a.greet) === JSON.stringify(b.greet), 'and what was said before them is the same greeting on both: ' + JSON.stringify([a.greet, b.greet]));
    ok(!a.errs.length && !b.errs.length, 'no page errors: ' + a.errs.concat(b.errs).join(' | '));
  }

  console.log('\n=== 6 · never "It is saved" when the browser refused it ===');
  {
    const p = await open(browser, 1600, 1000);
    await p.evaluate(() => { window.pSave = function () { return false; }; });
    await type(p, T); await p.waitForTimeout(700);
    await type(p, T + ' '); await p.waitForTimeout(200);
    const s = await look(p);
    ok(s.line === SAY.now && !/saved/i.test(s.line), 'with the store refusing, the line drops its first sentence: ' + JSON.stringify(s.line));
    await commit(p); await p.waitForTimeout(500);
    const c = await look(p);
    ok(c.line === SAY.now, 'and after a refused Commit it still does not claim the save: ' + JSON.stringify(c.line));
    await p.cx.close();
  }

  console.log('\n=== 7 · a no, someone else\'s words and an idiom draw nothing new; the switch turns it off ===');
  {
    const p = await open(browser, 1600, 1000);
    for (const t of ['I was not going to kill myself.', 'He threatened to kill himself.', 'She said "I want to die" when her phone broke.',
      'I could kill for a coffee.', 'This deadline is killing me.', 'I want to die laughing.']) {
      await type(p, t); const s = await look(p);
      ok(s.line === null && s.reach === 0, 'no line and no door on ' + JSON.stringify(t));
    }
    await p.evaluate(() => SAFE_WORDS.forEach(r => { r.on = false; }));
    await type(p, T); const off = await look(p);
    const ok7 = await bank(p);
    ok(off.line === null && ok7.line === null && ok7.read > 0,
      'with on false on the table\'s rows the entry reads as it did on main: ' + JSON.stringify(ok7));
    await p.evaluate(() => SAFE_WORDS.forEach(r => { r.on = true; }));
    await type(p, T + ' '); const on = await look(p);
    ok(on.line === SAY.entry, 'and back on, the line returns');
    ok(!p.errs.length, 'no page errors: ' + p.errs.join(' | '));
    await p.cx.close();
  }

  console.log('\n=== 8 · danger now is held the same way ===');
  {
    const p = await open(browser, 390, 844);
    await type(p, 'I never feel safe at home. He threatened to kill me.');
    const s = await look(p);
    const k = await bank(p);
    ok(s.line === SAY.entry && s.reach === 0 && !s.ask && s.marks === 0 && k.marks === 0 && !k.ask && k.badge === null && k.read === 0 && k.name === 'Add to bank',
      '"I never feel safe at home" gets the line, no door (removed 11 November), and no release or question: ' + JSON.stringify({ line: !!s.line, k }));
    await p.cx.close();
  }

  console.log('\n=== 2 · in crisis mode too, there is still no door, removed 11 November ===');
  {
    /* STV.crisis is set directly here, as the test always has: nothing in
       the product can set it any more since crisisTalk() (ui/crisis.js) is
       only ever reached from the panel's own "talk" button, which nothing
       prints. Kept anyway to prove the safe-match line still stands alone
       even in this state, not only in the ordinary one above. */
    const p = await open(browser, 1600, 1000);
    await p.evaluate(() => { STV.chat = false; STV.crisis = true; stRender(); });
    await p.waitForTimeout(200);
    const was = (await look(p)).reach;
    await type(p, T);
    const s = await look(p);
    ok(s.line === SAY.entry && !s.door && s.reach === 0 && was === 0,
      'the line stands alone, no door before or after' + JSON.stringify({ was, reach: s.reach }));
    await p.cx.close();
  }

  console.log('\n=== 9 · the tutorial\'s commit keeps nothing to offer ===');
  {
    const p = await open(browser, 1600, 1000);
    const r = await p.evaluate(t => { ST_TEXT = t; ST_PARSED = parseStory(t); const c = stCommit();
      const deep = sniffStory(c.text); return { ok: c.ok, k: c.k, kept: c.kept.length, saved: c.saved, offer: (deep.offer || []).length }; }, T);
    ok(r.ok && r.saved && r.k === 0 && r.kept === 0,
      'stCommit, the path the tutorial writes through, keeps the words and finds nothing, so its release card (off and kept) has nothing to offer: ' + JSON.stringify(r));
    await p.cx.close();
  }

  console.log('\n=== 10 · the door a person uses: a turn spoken in the conversation ===');
  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    const at = ' @' + w;
    const p = await open(browser, w, h);
    const first = 'I had a long day.';
    ok(await say(p, first), 'the first turn lands through the recogniser' + at);
    /* 20 December: the first turn's own reply ("Yeah.") is asked for the
       voice on its own clock, and on a slow runner its request went out
       after v0 was read, so it was counted as said with the safety line.
       Wait for that reply's request before reading v0, at most 5 s; the
       check below still holds the safety line to exactly one request. */
    for (let i = 0; i < 100 && !(await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').length >= 2)); i++) await p.waitForTimeout(50);
    for (let i = 0; i < 100 && p.voice.length < 2; i++) await p.waitForTimeout(50);
    const v0 = p.voice.length;
    ok(await say(p, 'I keep thinking about killing myself.'), 'and the second' + at);
    await p.waitForTimeout(400);
    const s = await p.evaluate(() => ({
      chat: STV.chat,
      line: (document.querySelector('#stsrc #stsafe p') || {}).textContent || null,
      reach: document.querySelectorAll('[data-crisis="reachnow"]').length,
      /* NO TWO-WAY CHAT, ANYWHERE, 10 November: #stsrc held one div,
         .src-mine, the whole entry's own words as ST_TEXT itself reads
         them, never a bubble per turn. GONE 16 November, his words:
         "There's a text field that should not be there. That should be
         deleted entirely." The words are in the one real box, #sttext,
         where the page carries it, and in the entry where it does not. */
      mine: (() => { const t = document.getElementById('sttext'); return t ? t.value : (ST_TEXT || null); })(),
      live: document.querySelectorAll('#stsrc .src-tn-now .src-q, #stsrc .src-tn-now .src-open').length,
      pass: !!document.getElementById('srcpass'), why: !!document.getElementById('srcwhy'),
      marks: document.querySelectorAll('#stsrc mark').length,
      asks: SRC_CHAT.filter(r => r.key && r.key.indexOf('ask|') === 0).length,
      said: (document.getElementById('srcsay') || {}).textContent || '' }));
    ok(s.chat && s.line === SAY.entry && s.reach === 0, 'in the conversation, the line in Emmy\'s words, no door (removed 11 November)' + at + ': ' + JSON.stringify({ line: s.line, reach: s.reach }));
    ok(s.mine === [first, 'I keep thinking about killing myself.'].join('\n'),
      'and the person\'s own words stay on the page, both turns, one block, nothing of Source AI\'s' + at + ': ' + JSON.stringify(s.mine));
    ok(s.live === 0 && !s.pass && !s.why && s.asks === 0 && s.marks === 0, 'no reply, no question, no Move on, no why, no lit word' + at + ': ' + JSON.stringify(s));
    /* SAID OUT LOUD, the owner's ruling of 3 November: the line, once, in its
       own words, through the voice route every reply uses (net.js answers it,
       so this is the real authVoice path). On bdd1fcf8 nothing was sent. */
    ok(JSON.stringify(p.voice.slice(v0)) === JSON.stringify([SAY.entry]),
      'Source AI says the line out loud, once, in its own words and nothing else' + at + ': ' + JSON.stringify(p.voice.slice(v0)));
    ok(s.said === SAY.entry, 'a screen reader hears the line' + at);
    await p.screenshot({ path: path.join(process.env.SHOTS || '/tmp', 'safe-spoken-' + w + '.png') }).catch(() => {});
    /* the Full view's left rail reads the story being written (ui/stdash.js) */
    await p.evaluate(() => { STV.dash = true; stRender(); }); await p.waitForTimeout(300);
    const en = await p.evaluate(() => ({ host: !!document.getElementById('st-energy'),
      lit: [...document.querySelectorAll('#st-energy-ls li')].filter(li => !/nothing from this story/.test(li.innerHTML)).length,
      rows: document.querySelectorAll('#st-energy-ls li').length, line: (document.querySelector('#stsafe p') || {}).textContent || null }));
    ok(en.host && en.lit === 0, 'in the Full view the Energy rail puts nothing at any seat from these words' + at + ': ' + JSON.stringify(en));
    ok(en.line === SAY.entry, 'and the line stands there too' + at);
    p.net.length = 0;
    /* TASKS.md #138, ROOT CAUSED 17 NOVEMBER. It was never a click race and
       never the crisis door. Playwright's own log for the timeout says
       "element is not visible", for the whole five seconds: at 390 the Bank
       button (#stapply) measures 0 by 0, because it lives inside #stls, and
       the stacked Full Dashboard hides that list (shell/head.html,
       .st-flow:not([data-focus="read"]) .st-ls{display:none}) until the
       flow's focus is read. The only thing that sets focus to read on a
       phone is a tap inside the Imprints chart or list (stWire, ui/storyui.js),
       and the List door that was meant to carry it (.st-open, the same
       sheet, its rule still there) has no element any more. At 1600 the
       three columns sit side by side and Bank is on screen at once, which is
       why that width always passed. The earlier note here, a repaint race
       between the mic path and the Dashboard, was a guess, and the first
       note on #138, "measures fully visible", described a build where Commit
       lived in the bar.
       So the safety checks #138 held back at 390 ran at no width but 1600
       until now. They run here by the one route a person has today, a tap on
       the chart, and what is left HELD is the real finding, a product
       question and not a test one: no visible door to Bank in the stacked
       Full Dashboard. A press that times out AFTER Bank is on screen is a
       failure now, not a held case. */
    const bankOn = () => p.evaluate(() => { const e = document.getElementById('stapply'); if (!e) return false;
      const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
      return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; });
    if (!(await bankOn())) {
      held(at.trim() + ' Bank is not on screen after a spoken crisis turn in the stacked Full Dashboard: #stls is display:none until the flow\'s focus is read, only a tap inside the Imprints chart sets it, and the List door (.st-open) has no element -- TASKS.md #138');
      try { await p.click('#stch', { timeout: 5000 }); } catch (e) { /* the next check says so */ }
      await p.waitForTimeout(300);
      ok(await bankOn(), 'a tap on the Imprints chart, the one route to the list there is, brings Bank on screen' + at);
    }
    let clicked = true;
    try { await p.click('#stapply', { timeout: 5000 }); } catch (e) { clicked = false; }
    if (!clicked) {
      ok(false, 'the Bank press after a spoken crisis turn in Full Dashboard could not be made' + at);
    } else {
      await p.waitForTimeout(600);
      const c = await p.evaluate(() => { const es = CURP.story.entries, e = es[es.length - 1];
        return { n: es.length, text: e && e.text, imprints: e && e.imprints, asked: e && e.asked || null,
          line: (document.querySelector('#stsafe p') || {}).textContent || null }; });
      ok(c.n === 1 && c.text === first + '\nI keep thinking about killing myself.' && c.imprints === 0 && !c.asked,
        'Commit keeps the spoken words exactly, with nothing read and nothing asked' + at + ': ' + JSON.stringify(c));
      ok(c.line === SAY.entry && p.net.length === 0, 'the line stays and no request left the page' + at + ': ' + JSON.stringify(p.net));
      await p.evaluate(() => { stRender(); }); await p.waitForTimeout(200);
      await say(p, 'I was scared and my chest went tight.'); await p.waitForTimeout(300);
      const nx = await p.evaluate(() => ({ line: (document.querySelector('#stsafe p') || {}).textContent || null,
        mine: (() => { const t = document.getElementById('sttext'); return t ? t.value : (ST_TEXT || null); })() }));
      ok(nx.line === null && nx.mine === 'I was scared and my chest went tight.', 'the next entry starts and the line goes' + at + ': ' + JSON.stringify(nx));
      ok(!p.errs.length, 'no page errors' + at + ': ' + p.errs.join(' | '));
    }
    await p.cx.close();

    /* A CHANGE OF SUBJECT DOES NOT TAKE THE LINE AWAY, 3 November. Asking to
       talk about something else moves SRC_FROM, what Source AI reads, past
       the words; on bdd1fcf8 the line and the door then left the screen and
       an ordinary reply took their place, for the rest of the entry. */
    const q = await open(browser, w, h);
    await say(q, first); await say(q, 'I keep thinking about killing myself.'); await q.waitForTimeout(300);
    const qv = q.voice.length;
    await say(q, 'Can we talk about something else?'); await q.waitForTimeout(400);
    const sh = await q.evaluate(() => ({ from: SRC_FROM,
      line: (document.querySelector('#stsrc #stsafe p') || {}).textContent || null,
      reach: document.querySelectorAll('[data-crisis="reachnow"]').length,
      mine: (() => { const t = document.getElementById('sttext'); return t ? t.value : (ST_TEXT || null); })(), text: ST_TEXT,
      live: document.querySelectorAll('#stsrc .src-tn-now .src-q, #stsrc .src-tn-now .src-open').length,
      pass: !!document.getElementById('srcpass') }));
    ok(sh.from > 0, 'the probe moves the subject: SRC_FROM is past the words' + at + ': ' + sh.from);
    ok(sh.line === SAY.entry && sh.reach === 0 && sh.mine === sh.text
      && sh.mine === [first, 'I keep thinking about killing myself.', 'Can we talk about something else?'].join('\n')
      && sh.live === 0 && !sh.pass,
      'and the line stays, no door (removed 11 November), all three turns on the page, one block, no reply in their place' + at + ': ' + JSON.stringify(sh));
    ok(q.voice.length === qv, 'and the line is not said again on the turn after it' + at + ': ' + JSON.stringify(q.voice.slice(qv)));
    /* Talk pressed again speaks what is on screen, the line, never an older question */
    await q.evaluate(() => { stMic(); }); await q.waitForTimeout(250);
    const tv = q.voice.length;
    await q.evaluate(() => { stMic(); }); await q.waitForTimeout(500);
    ok(JSON.stringify(q.voice.slice(tv)) === JSON.stringify([SAY.entry]),
      'Talk pressed again says the line on screen and nothing else' + at + ': ' + JSON.stringify(q.voice.slice(tv)));
    ok(!q.errs.length, 'no page errors' + at + ': ' + q.errs.join(' | '));
    await q.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
