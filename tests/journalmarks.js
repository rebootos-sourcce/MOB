#!/usr/bin/env node
/* ============================================================
   THE JOURNAL'S MARKS, 21 December, owner ruling: "merge the today with the imprint. So imprints will just be today
   ... it should also capture the story kind of core theme, like highlight, bold. Voice small and ashamed. Tired of
   asking family permission to live. So when I hit the generate run, it will look at those bold words, which is
   effectively the adjective, maybe the intensity modifier, like really pissed or a little pissed, and then the
   subject, because that is precisely what goes into the quick release." Later the same day: intensity is the 0 to 10
   axis, never "a little / plain / really"; the subject is the person's exact words; the bar design is rejected and
   the first mock-up (a Today column, a pop-up with Feeling, How much, About, Bank and Generate) is the one.

        node tests/journalmarks.js [engine.js]
        ATUNED_FILE=/path/to/other.html     runs the page checks against another build
        ATUNED_ENGINE=/path/to/engine.js    runs the engine checks against another engine

   WHAT IT HOLDS
     M1  the sniffer: "pissed", "really pissed", "a little pissed" are caught as anger; "really angry" scores above
         "angry" above "a little angry" and in the range of "really ashamed" (anger is not under-weighted)
     M2  marksOf carries the degree word, its factor, its letters and the 0 to 10 the engine read
     M3  subjectOf: the person's verbatim words the feeling is about, inside its own clause: the two owner sentences
         give exactly "voice small" and "asking my family for permission to live"; always a slice of what was typed
     M4  the generator takes the person's 0 to 10 as the peak band (qrPeakOf, qrBandOf, qrCompose, qrRuleCheck)
     M5  the Journal's Today column: today only, no Imprints plate, the marks drawn in the sentence
     M6  the pop-up sets feeling, 0 to 10 and About, and the person's edits win
     M7  Generate: disabled until a feeling is marked, opens Quick release with the marks
     M8  Bank carries the marks to the Quick page; Quick release receives feeling, score and subject, and its peak
         band follows the score
     M10 a feeling the engine guessed ("I felt small" read as Sad) is scored and never drawn on a card
     M9  the ready pop-up and the closing card show the colour bar with the score
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ENGINE = path.resolve(process.argv[2] || process.env.ATUNED_ENGINE || path.join(__dirname, '..', 'engine.js'));
const E = require(ENGINE);
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

/* ---------- M1 to M4: the engine ---------- */
const marks = s => E.marksOf(s, E.parseStory(s));
const top = s => { const m = marks(s).filter(x => x.seat); return m.length ? m[0] : null; };
const subj = s => { const m = top(s); const r = m && E.subjectOf(s, m); return r ? r.text : ''; };

g('M1 the sniffer');
['I am pissed', 'I am really pissed', 'I am a little pissed'].forEach(s => {
  const m = top(s);
  ok(m && m.charge === 'anger' && s.slice(m.s, m.e) === 'pissed', 'M1: "' + s + '" is caught as anger on the word "pissed", ' + JSON.stringify(m && { w: s.slice(m.s, m.e), c: m.charge, a: m.amt }));
});
const sc = s => { const m = top(s); return m ? m.score : null; };
ok(sc('I am really angry') > sc('I am angry') && sc('I am angry') > sc('I am a little angry'), 'M1: really angry (' + sc('I am really angry') + ') scores above angry (' + sc('I am angry') + ') above a little angry (' + sc('I am a little angry') + ')');
ok(Math.abs(sc('I am really angry') - sc('I am really ashamed')) <= 0.5 && Math.abs(sc('I am angry') - sc('I am ashamed')) <= 0.5, 'M1: anger sits in the range of the other feelings: really angry ' + sc('I am really angry') + ' against really ashamed ' + sc('I am really ashamed') + ', angry ' + sc('I am angry') + ' against ashamed ' + sc('I am ashamed'));
ok(sc('I am really pissed') > sc('I am pissed') && sc('I am pissed') > sc('I am a little pissed'), 'M1: really pissed ' + sc('I am really pissed') + ' above pissed ' + sc('I am pissed') + ' above a little pissed ' + sc('I am a little pissed'));
ok(E.LEX.angry[1] === E.LEX.ashamed[1], 'M1: the word weight of angry (' + E.LEX.angry[1] + ') is the word weight of ashamed (' + E.LEX.ashamed[1] + ')');

g('M2 marksOf carries the degree word and the score');
[['I am really angry', 'really', 1.4], ['I am a little ashamed', 'a little', 0.6], ['I am really scared', 'really', 1.4], ['I am so scared', 'so', 1.35]].forEach(([s, w, f]) => {
  const m = top(s);
  ok(m && m.modw === w && m.mod === f && s.slice(m.modS, m.modE) === w && typeof m.score === 'number' && m.score >= 0 && m.score <= 10,
    'M2: "' + s + '" carries modw ' + w + ', mod ' + f + ', the degree word\'s own letters and a 0 to 10 score, ' + JSON.stringify(m && { modw: m.modw, mod: m.mod, at: m.modS, score: m.score }));
});
ok(top('I am angry').mod == null && top('I am angry').modw == null && top('I am angry').modS == null, 'M2: a word said plain carries no degree word');
ok(Math.abs(top('I am really ashamed').score - Math.min(10, top('I am really ashamed').amt / 3)) < 0.06, 'M2: the score is the engine\'s own amount over three, capped at ten (parseStory\'s seat reading)');

g('M3 what the feeling is about, verbatim');
const OWN1 = 'I keep my voice small and feel ashamed', OWN2 = "I'm really tired of asking my family for permission to live";
ok(subj(OWN1) === 'voice small', 'M3: "' + OWN1 + '" is about "voice small", got "' + subj(OWN1) + '"');
ok(subj(OWN2) === 'asking my family for permission to live', 'M3: "' + OWN2 + '" is about "asking my family for permission to live", got "' + subj(OWN2) + '"');
ok(subj('I kept my voice small, the way I did when I was nine, and I felt really ashamed.') === 'voice small', 'M3: a feeling at the end of a long sentence still gives "voice small", got "' + subj('I kept my voice small, the way I did when I was nine, and I felt really ashamed.') + '"');
ok(subj('I am so scared when my boss decides for me') === 'my boss decides for me', 'M3: a "when" clause is what it is about, got "' + subj('I am so scared when my boss decides for me') + '"');
ok(['I am ashamed', 'I feel really angry', 'I am so tired'].every(s => subj(s) === ''), 'M3: a feeling with nothing it is about gives nothing, never a guess');
const lot = [OWN1, OWN2, 'I am furious about the rent.', 'Nobody in my family asked me what I wanted and I was angry.', 'I was scared of letting her down.', 'Part of me is scared that if I leave, I will be the one who broke the family.'];
ok(lot.every(s => { const m = top(s); const r = m && E.subjectOf(s, m); return !r || (s.slice(r.s, r.e) === r.text && r.text.length > 0); }), 'M3: whatever it returns is exactly a slice of what was typed, never a rewrite');
ok(lot.every(s => { const m = top(s); const r = m && E.subjectOf(s, m); return !r || (r.e <= m.s || r.s >= m.e); }), 'M3: what it is about never overlaps the feeling word');
ok(typeof E.subjectOf === 'function' && read('atuned_src/ui/journal3.js').indexOf('subjectOf(sent,m)') > 0, 'M3: rule 2: a caller of subjectOf exists in the Journal (j3Marks1), not just a definition');

g('M4 the person\'s 0 to 10 is the peak band');
ok([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(E.qrPeakOf).join() === '1,1,1,1,2,2,3,3,4,4,4' && E.qrPeakOf(null) == null && E.qrPeakOf(11) == null && E.qrPeakOf(-1) == null, 'M4: qrPeakOf maps 0 to 10 onto bands 1 to 4 and nothing onto no score');
ok([20, 25, 40, 50, 60, 80, 100].every(d => { let a = [], b = []; for (let p = 0; p < d; p++) { a.push(E.qrBandOf(p, d)); b.push(E.qrBandOf(p, d, 2)); } return a[0] === 0 && b[0] === 0 && Math.max(...a) === 4 && Math.max(...b) === 2 && b.every((x, i) => i === 0 || x >= b[i - 1]); }), 'M4: with a peak a session opens in band 0, climbs and stops at the peak; with none it climbs all five bands as it did');
const seats = {}; Object.values(E.BY).forEach(x => { if (x && x.cf) (seats[x.b] = seats[x.b] || []).push(x); });
const pick = seats[Object.keys(seats)[0]].slice(0, 3);
const stepsFor = dose => { const st = []; for (let pass = 0; pass < dose; pass++) pick.forEach(x => ['L', 'R'].forEach(sd => ['limit', 'truth'].forEach(ph => st.push({ key: x.i + ':' + sd + ph + ':' + pass, pass, line: pass })))); return st; };
/* the runs the sizes make, 24 December: each size shared over one to three addresses, at every peak */
{
  const text = 'really tired of asking my family for permission to live', bad = [];
  let runs = 0;
  E.CQ_SIZES.forEach(size => [1, 2, 3].forEach(k => [undefined, 1, 2, 3, 4].forEach(pk => {
    const dose = Math.floor(size / (k * 4)), keep = new Set(pick.slice(0, k).map(x => String(x.i)));
    const steps = stepsFor(dose).filter(s => keep.has(s.key.split(':')[0]));
    const out = E.qrCompose({ version: 2, requestId: 'm', text, dose, steps }, { mode: 'text', peak: pk }); runs++;
    if (!out) { bad.push([size, k, pk, 'null']); return; }
    const tails = out.response.lines.map(l => l.tail.toLowerCase());
    if (tails.length > size || new Set(tails).size !== tails.length) bad.push([size, k, pk, 'repeat']);
    if (out.response.lines.some(l => !E.qrRuleCheck({ key: l.key, pass: l.pass, tail: l.tail }, out.prov[l.key + '|' + l.pass], dose, 'text', pk))) bad.push([size, k, pk, 'rule']);
  })));
  ok(runs === 75 && bad.length === 0, 'M4: every size from 20 to 100, over one to three addresses at every peak, composes, says no line twice and passes its own rule check, ' + JSON.stringify(bad.slice(0, 5)));
}
[20, 25, 40, 50, 100].forEach(dose => {
  const text = 'really tired of asking my family for permission to live';
  const res = [undefined, 1, 2, 3, 4].map(pk => {
    const out = E.qrCompose({ version: 2, requestId: 'm', text, dose, steps: stepsFor(dose) }, { mode: 'text', peak: pk });
    if (!out) return { pk, null: true };
    const bands = Object.values(out.prov).map(p => p.band), tails = out.response.lines.map(l => l.tail.toLowerCase());
    let bad = 0; out.response.lines.forEach(l => { if (!E.qrRuleCheck({ key: l.key, pass: l.pass, tail: l.tail }, out.prov[l.key + '|' + l.pass], dose, 'text', pk)) bad++; });
    return { pk, max: Math.max(...bands), min: Math.min(...bands), dup: tails.length - new Set(tails).size, bad };
  });
  ok(res.every(r => !r.null && r.min === 0 && r.dup === 0 && r.bad === 0 && r.max === (r.pk == null ? 4 : r.pk)), 'M4: dose ' + dose + ': every peak composes, opens in band 0, tops out at its peak, says no line twice and passes its own rule check, ' + JSON.stringify(res));
  const low = E.qrCompose({ version: 2, requestId: 'm', text, dose, steps: stepsFor(dose) }, { mode: 'text', peak: 1 });
  let loose = 0; low.response.lines.forEach(l => { if (!E.qrRuleCheck({ key: l.key, pass: l.pass, tail: l.tail }, low.prov[l.key + '|' + l.pass], dose, 'text')) loose++; });
  ok(loose > 0, 'M4: dose ' + dose + ': a peak-1 run is not a run of the five-band climb (' + loose + ' rows refuse the rule check without the peak)');
});
ok(E.qrCompose({ version: 2, requestId: 'm', text: 'ashamed', dose: 25, steps: stepsFor(25) }, { mode: 'text', peak: 7 }) === null, 'M4: a peak outside the five bands is refused, never clamped');
const qrSrc = read('atuned_src/ui/quickrelease.js');
ok(qrSrc.indexOf('qrLocalTransport(mode,null,peak)') > 0 && qrSrc.indexOf('qrRuleReviewer(mode,null,peak)') > 0 && /peak=qrPeakOf\(\(qrTopMark/.test(qrSrc), 'M4: rule 2: qrGo binds the peak into both the generator and the reviewer from the strongest mark\'s score');

/* ---------- the page ---------- */
const OPEN = async (browser, who) => {
  const cx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message)));
  await p.goto(FILE);
  try { await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 20000 }); } catch (e) {}
  await p.waitForTimeout(500);
  await p.evaluate(w => { const i = w === 0 ? 0 : PEOPLE.findIndex(q => q.nm === w); loadP(i); render(); setTab(TAB.REFLECT); render(); }, who);
  await p.waitForTimeout(900); p.cx = cx; return p;
};
const cards = p => p.evaluate(() => [...document.querySelectorAll('#j3host .j3-card')].map(c => ({
  text: c.querySelector('.j3-tx').textContent,
  fl: [...c.querySelectorAll('.j3-fl')].map(x => x.textContent), md: [...c.querySelectorAll('.j3-md')].map(x => x.textContent.trim()), sj: [...c.querySelectorAll('.j3-sj')].map(x => x.textContent),
  chips: [...c.querySelectorAll('.j3-fc')].map(x => ({ label: x.childNodes[1].textContent, score: x.querySelector('b') ? x.querySelector('b').textContent : null })), plus: !!c.querySelector('.j3-plus') })));
const say = async (p, t) => { await p.fill('#j3line', t); await p.press('#j3line', 'Enter'); await p.waitForTimeout(350); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });

  /* ---- M5, M6, M7 on the worked example ---- */
  const p = await OPEN(browser, 'Sofia');
  g('M5 the Today column (Sofia, example, 1920 by 1080)');
  const today = await p.evaluate(() => PEOPLE[S.who].jr.filter(e => !e.ago).map(e => e.text).join(' '));
  const older = await p.evaluate(() => PEOPLE[S.who].jr.filter(e => e.ago).map(e => e.text).join(' '));
  const cs = await cards(p);
  ok(cs.length >= 4 && cs.every(c => today.indexOf(c.text.replace(/\.$/, '')) >= 0 || today.indexOf(c.text) >= 0), 'M5: the column holds today\'s sentences, ' + cs.length + ' of them, each in an entry from today');
  ok(cs.every(c => older.indexOf(c.text) < 0) && !(await p.evaluate(() => /Saturday|Yesterday/.test(document.getElementById('j3host').innerText))), 'M5: no sentence from an earlier day and no day heading in the column');
  const gone = await p.evaluate(() => ({ cols: !!document.getElementById('j3cols'), chip: document.querySelectorAll('#j3host .j3-chip,#j3host .j3-cap').length, /* CHANGED 22 December, owner ruling ("change the bank icon to imprint. Or imprints"): the foot's Bank button
     now reads Imprints (c0f266e09). The word is still refused everywhere else in the column: a plate, a heading, a row */
    word: (() => { const host = document.getElementById('j3host'), w = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
      for (let t; (t = w.nextNode());) { const el = t.parentElement; if (/Imprints/i.test(t.textContent) && el.offsetParent && !el.closest('#stapply')) return true; } return false; })(), head: document.querySelector('#j3host .j3-hd').textContent.trim(),
    stage: document.getElementById('stjr').getBoundingClientRect().width, sw: document.documentElement.scrollWidth, iw: innerWidth }));
  ok(!gone.cols && gone.chip === 0 && !gone.word && /* the head carries Add to bank since the pages merged, 25 December */ /^Today(Add to bank)?$/.test(gone.head), 'M5: the story-capture column and the Imprints plate are gone from the Journal, one column headed Today, ' + JSON.stringify(gone));
  ok(gone.sw <= gone.iw, 'M5: at 1920 the page does not scroll sideways, ' + gone.sw + ' against ' + gone.iw);
  const first = cs[0];
  ok(first.fl.join() === 'ashamed' && first.sj.join() === 'voice small' && first.chips[0].label === 'Ashamed' && /^\d+$/.test(first.chips[0].score), 'M5: "I kept my voice small ... and I felt ashamed": the feeling is bold, what it is about is marked, the chip carries Ashamed and a 0 to 10, ' + JSON.stringify(first));
  const second = cs[1];
  ok(second.sj.join() === 'asking my family for permission to live my own life' && second.chips[0].label === 'Tired', 'M5: "so tired of asking my family ...": about = the person\'s own words, feeling Tired, ' + JSON.stringify(second));
  ok(cs[cs.length - 1].plus && cs[cs.length - 1].chips.length === 0, 'M5: a sentence the sniffer caught but names no feeling shows "+" to mark one by hand');
  const look = await p.evaluate(() => {
    const el = document.querySelector('#j3host .j3-fl'), md = document.querySelector('#j3host .j3-sj'), cs = getComputedStyle(el), cm = getComputedStyle(md);
    const sc = document.querySelector('#j3host .st-ls-scroll');
    return { fw: +cs.fontWeight, bg: cs.backgroundImage.indexOf('gradient') >= 0, sw: +cm.fontWeight, swash: cm.backgroundColor !== 'rgba(0, 0, 0, 0)', sb: getComputedStyle(sc).scrollbarWidth, font: getComputedStyle(document.querySelector('#j3host .j3-tx')).fontFamily };
  });
  ok(look.fw >= 700 && look.bg && look.sw >= 600 && look.sw < look.fw && look.swash && look.sb === 'none' && /Onest/.test(look.font), 'M5: the feeling is bold on an underline band, the subject semibold on a wash, no scrollbar, Onest, ' + JSON.stringify(look));
  const fused = await p.evaluate(() => { const s = 'I felt really ashamed.', t = { text: s, id: 'z', r: { marks: [{ charge: 'shame', feeling: 'Ashamed', band: 'Solar', word: 'ashamed', s: 14, e: 21, mod: 'really', ms: 7, me: 13, score: 9.3, subject: null }], tags: [] } };
    const html = j3Paint(t, j3Eff(t)); const d = document.createElement('div'); d.innerHTML = html; const m = d.querySelector('.j3-md'), f = d.querySelector('.j3-fl'); return { md: m && m.textContent, fl: f && f.textContent, mdw: m && getComputedStyle(m).borderBottomStyle || (m ? 'dotted' : '') }; });
  ok(fused.md === 'really ' && fused.fl === 'ashamed', 'M5: the degree word is drawn fused to the feeling, the dotted line carrying across the space, ' + JSON.stringify(fused));

  g('M6 the pop-up');
  await p.click('#j3host .j3-card:first-child .j3-fl'); await p.waitForTimeout(250);
  const pop = await p.evaluate(() => { const e = document.getElementById('j3pop'); return e && { feel: [...e.querySelectorAll('.j3-ch')].map(b => b.textContent + (b.classList.contains('on') ? '*' : '')), nums: [...e.querySelectorAll('.j3-nb')].map(b => b.textContent + (b.classList.contains('on') ? '*' : '')), about: e.querySelector('.j3-ab').value,
    words: /a little|plain|really/i.test(e.querySelector('.j3-nums').innerText), labels: [...e.querySelectorAll('.j3-pl')].map(x => x.textContent) }; });
  const eng = await p.evaluate(() => { const c = j3Today()[0]; return Math.round(c.r.marks[0].score); });
  ok(pop && pop.feel.indexOf('Ashamed*') >= 0 && pop.nums.length === 11 && pop.nums.join() === ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map(x => x + (+x === eng ? '*' : '')).join() && pop.about === 'voice small' && !pop.words && pop.labels.join() === 'Feeling,How much,About', 'M6: one pop-up with Feeling, How much (a row of 0 to 10, the engine\'s ' + eng + ' selected, no "a little / plain / really") and About ("voice small"), ' + JSON.stringify(pop));
  await p.click('#j3pop .j3-ch[data-f="fear"]'); await p.click('#j3pop .j3-nb[data-n="3"]');
  await p.fill('#j3pop .j3-ab', 'my voice'); await p.waitForTimeout(200);
  const ed = await p.evaluate(() => ({ marks: j3Marks().marks[0], engine: j3Today()[0].r.marks[0].feeling, engScore: j3Today()[0].r.marks[0].score, chip: document.querySelector('#j3host .j3-card .j3-fc').innerText.replace(/\s+/g, ' ').trim(), sj: [...document.querySelectorAll('#j3host .j3-card:first-child .j3-sj')].map(x => x.textContent) }));
  ok(ed.marks.feeling === 'Scared' && ed.marks.score === 3 && ed.marks.subject === 'my voice' && /Scared\s*3/.test(ed.chip) && ed.sj.join() === 'my voice', 'M6: a tap on Scared, on 3 and words typed in About land on the mark and the card, ' + JSON.stringify(ed));
  ok(ed.engine === 'Ashamed' && ed.engScore > 3, 'M6: the engine\'s own reading is not changed by the edit, the person\'s edit wins over it, ' + ed.engine + ' ' + ed.engScore);
  await p.click('#j3pop .j3-nb[data-n="3"]'); await p.waitForTimeout(150);
  const blank = await p.evaluate(() => ({ s: j3Marks().marks[0].score, chip: !!document.querySelector('#j3host .j3-card:first-child .j3-fc b') }));
  ok(blank.s === null && !blank.chip, 'M6: tapping the chosen number again leaves it blank, never a default number, ' + JSON.stringify(blank));
  await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  ok(!(await p.$('#j3pop')), 'M6: Esc closes the pop-up');
  const last = (await p.$$('#j3host .j3-card .j3-plus')).pop(); await last.click(); await p.waitForTimeout(250);
  const hp = await p.evaluate(() => { const e = document.getElementById('j3pop'); return { on: [...e.querySelectorAll('.j3-ch.on,.j3-nb.on')].length, about: e.querySelector('.j3-ab').value }; });
  ok(hp.on === 0 && hp.about === '', 'M6: the pop-up of a sentence marked by hand starts empty: no feeling, no number, no words, ' + JSON.stringify(hp));
  await p.click('#j3pop .j3-ch[data-f="anger"]'); await p.waitForTimeout(200);
  const hand = await p.evaluate(() => { const c = [...document.querySelectorAll('#j3host .j3-card')].pop(); return { chips: [...c.querySelectorAll('.j3-fc')].map(x => x.innerText.replace(/\s+/g, ' ').trim()), plus: !!c.querySelector('.j3-plus'), mk: j3Marks().marks.filter(m => m.feeling === 'Angry') }; });
  ok(hand.chips[0] === 'Angry' && hand.mk.length >= 1 && hand.mk[hand.mk.length - 1].score === null, 'M6: marking by hand sets the feeling and leaves the number blank, ' + JSON.stringify(hand));
  await p.keyboard.press('Escape');
  await p.evaluate(() => { JR3.mk = {}; stListPaint(); });

  g('M7 Generate (example)');
  const gen0 = await p.evaluate(() => { const b = document.getElementById('j3gen'), r = b.getBoundingClientRect(), k = document.getElementById('stapply').getBoundingClientRect(); return { dis: b.disabled, w: Math.round(r.width), bw: Math.round(k.width), op: getComputedStyle(b).opacity, bg: getComputedStyle(b).backgroundColor }; });
  ok(!gen0.dis && gen0.w > gen0.bw * 1.6 && gen0.bg === 'rgb(27, 23, 20)', 'M7: with feelings marked Generate is the larger, dark primary beside Bank, ' + JSON.stringify(gen0));
  await p.click('#j3gen'); await p.waitForTimeout(700);
  const qr = await p.evaluate(() => ({ pop: !!document.querySelector('#rel .qpop-card'), rq: RUN.qrReady && { text: RUN.qrReady.text, marks: RUN.qrReady.marks }, want: j3Marks() }));
  ok(qr.pop && qr.rq && qr.rq.text === qr.want.text && JSON.stringify(qr.rq.marks.map(m => [m.feeling, m.score, m.subject])) === JSON.stringify(qr.want.marks.map(m => [m.feeling, m.score, m.subject])), 'M7: Generate opens the centred Quick release pop-up on the bold words with the marks, ' + JSON.stringify(qr.rq));
  g('M9 the ready pop-up shows the bar');
  const bar = await p.evaluate(() => { const b = document.querySelector('#rel .qpop-card .mk-bar'); if (!b) return null; const q = document.querySelector('#rel .qpop-subj').getBoundingClientRect(), r = b.getBoundingClientRect(), row = document.querySelector('#rel .qpop-rows').getBoundingClientRect();
    const top = qrTopMark(RUN.qrReady.marks); return { label: b.getAttribute('aria-label'), num: b.querySelector('b').textContent, fill: b.querySelector('i').style.getPropertyValue('--w'), col: b.querySelector('i').style.getPropertyValue('--c'), under: r.top >= q.bottom - 1 && r.bottom <= row.top + 1, topScore: top.score, topFeel: top.feeling, seat: seatCol(top.band), text: document.querySelector('#rel .qpop-card').innerText }; });
  ok(bar && bar.label === bar.topFeel + ', ' + bar.topScore && bar.num === String(bar.topScore) && bar.fill === bar.topScore * 10 + '%' && bar.col === bar.seat && bar.under, 'M9: under the person\'s quote a bar in the feeling\'s seat colour filled to its own score with the number beside it, ' + JSON.stringify(bar));
  ok(bar && !/out of 10|of ten|intensity|score/i.test(bar.text), 'M9: and no summary text beside it (rule 7)');
  const closing = await p.evaluate(() => { const h = qrMarkClosing(); const d = document.createElement('div'); d.innerHTML = h; return { has: !!d.querySelector('.rel-mk .mk-bar'), quote: (d.querySelector('.rel-mkq') || {}).textContent, text: RUN.qrMarks && RUN.qrMarks.text }; });
  ok(closing.has && closing.quote === '\u201C' + closing.text + '\u201D', 'M9: the Release closing card carries the same bar under the same quote, ' + JSON.stringify(closing));
  ok(/relEndNote\(\)\+\(typeof qrMarkClosing==='function'\?qrMarkClosing\(\):''\)/.test(read('atuned_src/ui/release.js')), 'M9: rule 2: relResults (the closing card) calls qrMarkClosing');
  await p.evaluate(() => relClose()); await p.waitForTimeout(300);
  ok(p.errs.length === 0, 'no page errors on the example: ' + p.errs.join(' | '));
  await p.cx.close();

  /* ---- a real record: typing, Generate, Bank, Quick ---- */
  const q = await OPEN(browser, 0);
  g('M7 / M8 a real record: the two owner sentences');
  const dis = await q.evaluate(() => { const b = document.getElementById('j3gen'); return { dis: b.disabled, op: getComputedStyle(b).opacity, empty: document.querySelector('#stimps .j3-none').innerText.trim(), glyph: !!document.querySelector('#stimps .j3-none svg') }; });
  ok(dis.dis && +dis.op === 0.4 && dis.empty === 'Nothing said yet.' && dis.glyph, 'M7: nothing said: Generate is disabled at 40% and the column is one glyph and "Nothing said yet.", ' + JSON.stringify(dis));
  await q.click('#sttype'); await q.waitForTimeout(400);
  await say(q, 'I keep my voice small and feel ashamed.');
  await say(q, "I'm really tired of asking my family for permission to live.");
  const rc = await cards(q);
  const ownSj = rc.map(c => c.sj.join('|'));
  ok(rc.some(c => c.sj.join() === 'voice small' && c.fl.join() === 'ashamed') && rc.some(c => c.sj.join() === 'asking my family for permission to live' && c.fl.join() === 'tired of' && c.md.join() === 'really'), 'M5: typed in the Journal, the two owner sentences mark their feeling, degree word and verbatim subject, ' + JSON.stringify(rc));
  const gen1 = await q.evaluate(() => ({ dis: document.getElementById('j3gen').disabled, mk: j3Marks() }));
  ok(!gen1.dis && gen1.mk.marks.length >= 2, 'M7: once one card has a feeling Generate is enabled, ' + JSON.stringify(gen1.mk.marks));
  const own = gen1.mk.marks;
  ok(own.some(m => m.feeling === 'Ashamed' && m.subject === 'voice small' && typeof m.score === 'number') && own.some(m => m.feeling === 'Tired' && m.subject === 'asking my family for permission to live' && m.score === 10), 'M7: the marks the page holds are feeling, the engine\'s 0 to 10 and the verbatim subject, ' + JSON.stringify(own));
  ok(/voice small/.test(gen1.mk.text) && /really tired of asking my family for permission to live/.test(gen1.mk.text) && !/\bI\b/.test(gen1.mk.text.replace(/I'm/g, '')), 'M7: the words that go to Quick release are the person\'s own bold words, ' + gen1.mk.text);

  /* Generate on the real record */
  await q.click('#j3gen'); await q.waitForTimeout(700);
  const real = await q.evaluate(() => {
    const rq = RUN.qrReady, out = { pop: !!document.querySelector('#rel .qpop-card'), text: rq && rq.text, marks: rq && rq.marks, bar: !!document.querySelector('#rel .mk-bar') };
    const plan = qrNativePassPlan(RUN, CURP); out.plan = !!plan;
    if (plan) {
      const topS = qrTopMark(rq.marks).score, run = pk => { const o = qrCompose({ version: 2, requestId: 'm', text: rq.text, dose: plan.dose, steps: plan.steps }, { mode: 'text', peak: pk });
        if (!o) return null; const b = Object.values(o.prov).map(p => p.band); return [Math.min(...b), Math.max(...b)]; };
      out.topScore = topS; out.peak = qrPeakOf(topS); out.bands = run(qrPeakOf(topS)); out.low = run(qrPeakOf(3)); out.none = run(undefined);
    }
    return out;
  });
  ok(real.pop && real.bar && real.marks && real.marks.length >= 2 && real.marks.every(m => m.feeling && m.subject && typeof m.score === 'number'), 'M8: Quick release receives feeling, score and subject for each mark, ' + JSON.stringify(real.marks));
  ok(real.plan && real.peak === 4 && real.bands && real.bands[0] === 0 && real.bands[1] === real.peak && real.low && real.low[1] === 1 && real.none && real.none[1] === 4, 'M8: the run\'s peak band follows the score: ' + real.topScore + ' gives peak ' + real.peak + ' (bands ' + JSON.stringify(real.bands) + '), a 3 gives ' + JSON.stringify(real.low) + ', no score the whole climb ' + JSON.stringify(real.none));
  await q.evaluate(() => relClose()); await q.waitForTimeout(300);

  /* Bank carries the marks */
  const preBank = await q.evaluate(() => ({ marks: j3Marks(), txt: ST_TEXT }));
  await q.click('#stapply'); await q.waitForTimeout(900);
  const banked = await q.evaluate(() => ({ qpg: { text: QPG.text, marksText: QPG.marksText, marks: QPG.marks }, st: ST_TEXT, entries: ((CURP.story || {}).entries || []).length }));
  ok(banked.entries >= 1 && banked.st === '' && banked.qpg.marks && JSON.stringify(banked.qpg.marks) === JSON.stringify(preBank.marks.marks) && banked.qpg.text === preBank.marks.text && banked.qpg.marksText === preBank.marks.text, 'M8: Bank puts the entry away and carries its marks (feeling, score, subject) to the Quick page, ' + JSON.stringify(banked.qpg.marks));
  await q.evaluate(() => { setTab(TAB.QUICK); render(); }); await q.waitForTimeout(700);
  const qp = await q.evaluate(() => ({ box: document.getElementById('qpg-text').value, text: QPG.text }));
  ok(qp.box === preBank.marks.text && qp.box === qp.text, 'M8: the Quick page\'s box is prefilled with those bold words, "' + qp.box + '"');
  await q.click('#qpg-go'); await q.waitForTimeout(800);
  const qk = await q.evaluate(() => ({ pop: !!document.querySelector('#rel .qpop-card'), marks: RUN.qrReady && RUN.qrReady.marks, bar: !!document.querySelector('#rel .mk-bar'), text: RUN.qrReady && RUN.qrReady.text }));
  ok(qk.pop && qk.bar && qk.marks && qk.marks.length === preBank.marks.marks.length && qk.marks.every((m, i) => m.feeling === preBank.marks.marks[i].feeling && m.score === preBank.marks.marks[i].score && m.subject === preBank.marks.marks[i].subject), 'M8: Generate on the Quick page carries the banked feeling, score and subject into the pop-up with its bar, ' + JSON.stringify(qk.marks));
  await q.evaluate(() => relClose()); await q.waitForTimeout(300);
  await q.evaluate(() => { document.getElementById('qpg-text').value += ' and the rent'; QPG.text = document.getElementById('qpg-text').value; });
  await q.click('#qpg-go'); await q.waitForTimeout(800);
  const stale = await q.evaluate(() => ({ marks: RUN.qrReady && RUN.qrReady.marks, bar: !!document.querySelector('#rel .mk-bar') }));
  ok(stale.marks && stale.marks.length === 0 && !stale.bar, 'M8: words changed after Bank no longer carry the old marks, so no bar and no peak is claimed for them, ' + JSON.stringify(stale));
  await q.evaluate(() => relClose());
  /* M10, 25 December: a feeling the engine guessed is scored and never drawn on a card */
  const said = await q.evaluate(() => ['I felt small.', 'I was walking on eggshells all week.', 'I felt small and I was angry.', 'I am ashamed of it.'].map(t => { const r = j3Read(t), p = { id: 'x', text: t, r };
    return { t, ok: r.ok, f: (r.marks || []).map(m => m.feeling), emo: r.emo, html: r.ok ? j3CardHtml(p) : '' }; }));
  said.slice(0, 2).forEach(x => ok(x.ok && !x.f.length && !x.emo && /no feeling marked/.test(x.html) && !/\b(Sad|Scared|Ashamed|Disconnected)\b/.test(x.html) && /j3-plus/.test(x.html), 'M10: "' + x.t + '" is a card with no feeling put on it, ' + JSON.stringify([x.f, x.emo])));
  ok(said[2].f.join() === 'Angry' && !/\bSad\b/.test(said[2].html), 'M10: beside a feeling they did say, only theirs is drawn, ' + said[2].f);
  ok(said[3].f.join() === 'Ashamed', 'M10: a feeling they said is still drawn, ' + said[3].f);
  ok(q.errs.length === 0, 'no page errors on the real record: ' + q.errs.join(' | '));
  await q.cx.close();

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
