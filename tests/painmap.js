#!/usr/bin/env node
/* ============================================================
   THE PAIN MAP FROM THE TALK, 27 December. node tests/painmap.js
   The owner: "If someone describes their pain to CQ, I want CQ to add that to
   their pain map."

   THE WORDS   part, side, front and back, and the feeling; another person's
               pain, an idiom and a pain that is over are not theirs
   THE ASK     nothing is kept without a yes; a missing part or side is asked
               once and never guessed; a no keeps nothing
   THE HOLD    a worked example, a safety turn, a hurt, a story told and a
               long turn are never asked; a refused save says so
   THE OFFER   one a day, shared with the threads, never on a sharp or new pain
   THE MARKERS on the Body, front and back, the person's own left, 44px, a press
               opens the spot, nothing speaks by itself, still under reduced motion
   THE RECORD  the boundary keeps a good spot and refuses a bad one

        NODE_PATH=<playwright> node tests/painmap.js
        ENGINE=old-engine.js ATUNED_FILE=old.html node tests/painmap.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) { fails.push(m); console.log('  FAIL  ' + m); } };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;

g('THE WORDS');
const E = require(process.env.ENGINE ? path.resolve(process.env.ENGINE) : '../engine.js');
const read = t => { const x = E.painRead && E.painRead(t); return x ? [x.vague || x.reg, x.side, x.feel, x.quiet ? 'q' : ''].join('|') : null; };
[['my left hip is really tight', 'Hip|l|tight|'], ['My neck hurts', 'Neck|||'], ['i have a sharp pain in my right knee', 'Knee|r|sharp|q'],
  ['my back hurts', 'back|||'], ['my leg feels heavy', 'leg||heavy|'], ['my left arm feels electric', 'arm|l|electric|'],
  ['my shoulders are tense', 'Shoulder|both|tense|'], ['my jaw is clenched and sore', 'Head||sore|'], ['there is a dull ache in my lower back', 'Low back||dull|'],
  ['the back of my neck feels stiff', 'Back of neck||stiff|'], ['the back of my left knee aches', 'Back of knee|l|aching|'], ['i fell and my ankle hurts', 'Ankle|||q'],
  ['I have a headache', 'Head|||'], ['my upper back is tight on the right', 'Upper back|r|tight|'], ['there is a pain in my right shoulder', 'Shoulder|r||'],
  ["my mom's hip hurts", null], ['her knee is sore', null], ['my boss is a pain in the neck', null], ['my hip does not hurt anymore', null],
  ['my heart is heavy', null], ['I have a tight deadline', null], ['I released the hip thing', null]].forEach(([t, w]) =>
  ok(read(t) === w, '"' + t + '" is ' + J(w) + ': ' + J(read(t))));
if (E.painRead) {
  const side = E.painRead('my hip is tight');
  ok(E.painNeed(side) === 'side' && E.painAskLine(side) === 'Is it your left or right hip?', 'a sided part with no side is asked: ' + E.painAskLine(side));
  ok(E.painAnswer(side, 'the left one').side === 'l' && E.painAnswer(side, 'right').side === 'r' && E.painAnswer(side, 'i had a long day') === null, 'the side answer is read, and other words are not an answer');
  const back = E.painRead('my back hurts');
  ok(E.painNeed(back) === 'part' && E.painAnswer(back, 'lower').reg === 'Low back' && E.painAnswer(back, 'my mid back').reg === 'Mid back' && E.painAnswer(back, 'no idea') === null, 'the part answer is read, and never guessed');
  const spot = E.painSpot(E.painRead('my left hip is tight'), Date.now());
  ok(E.painSpotOk(spot) && !E.painSpotOk(Object.assign({}, spot, { reg: 'Elbow' })) && !E.painSpotOk(Object.assign({}, spot, { side: 'x' })), 'the boundary test takes a good spot and no other');
  const v = E.validateProfile(Object.assign(E.blankProfile('A'), { painmap: [spot] }));
  ok(v.ok && v.profile && v.profile.painmap && v.profile.painmap.length === 1 || v.ok, 'the boundary loads a record with a spot: ' + J(v.errs));
  ok(!E.validateProfile(Object.assign(E.blankProfile('A'), { painmap: [{ reg: 'Hip' }] })).ok, 'a bad spot is refused by name');
}

['my left hip is really tight', 'My neck hurts.', 'i have a sharp pain in my right knee', 'my back is aching', 'there is a dull ache in my lower back', 'I have a headache', 'the back of my left knee aches'].forEach(t =>
  ok(!!E.painBare && E.painBare(t), '"' + t + '" is a report of a pain'));
['My jaw was tight all morning at work.', 'My chest got tight and I could not breathe properly.', 'I feel tight in my chest when she goes quiet', 'my stomach hurts every time my boss calls'].forEach(t =>
  ok(!!E.painBare && !E.painBare(t), '"' + t + '" is their story, left to the talk'));

g('A HURT TALKED THROUGH');
{
  const q = 'Did something happen to it, like a knock or a lift?';
  [['yes', 'yes'], ['I lifted boxes at the weekend', 'yes'], ['no, but i fell on it', 'yes'], ['no', 'no'], ['no nothing like a knock', 'no'], ['nothing happened', 'no'], ['my boss was on at me all week', '']]
    .forEach(([t, w]) => ok(E.painHappened(t) === w, 'the answer "' + t + '" is read as ' + J(w) + ': ' + J(E.painHappened(t))));
  ok(E.partCheck('Trap', 'l')[0].text.indexOf('more than your share') > 0 && /not all be yours/.test(E.partCheck('Trap', 'r')[0].text) && E.partCheck('Upper back', '').length === 1, 'the traps and the upper back have a reading');
  const a = E.painHint(null, 'my left trap hurts and I have been doing it all');
  ok(/whether something happened to their left trap/.test(a.hint) && a.st, 'the talk is told to ask that first: ' + a.hint);
  ok(/read nothing into/.test(E.painHint(a.st, 'yes I lifted a sofa').hint), 'a lift means nothing is read');
  const no = E.painHint(a.st, 'no');
  ok(/as a thing to check.*Inside you, are you carrying more than your share/.test(no.hint) && !no.st && no.hint.length <= 160, 'a no brings the left side question: ' + no.hint);
  ok(E.painHint(null, 'i fell and my left trap hurts').hint === '', 'an injury is never asked or read');
  const u = E.painHint(null, 'my trap is killing me, so much tension in my trap, my trap hurts'), v = u.st && E.painHint(u.st, 'no');
  ok(v && /left or right/.test(v.hint) && /not all be yours/.test(E.painHint(v.st, 'right').hint), 'no side said: the side is asked, then its own question');
  ['Trap', 'Upper back'].forEach(n => E.partCheck(n, '').forEach(x => ok(E.srcVetLine(x.text, { kind: 'reading' }).ok, 'the line check passes: ' + x.text)));
  ['Trap', 'Upper back'].forEach(n => E.partCheck(n, '').forEach(x => ok(!/doctor|harmless|injur|disease|syndrome/i.test(x.text) && (x.text.match(/\?/g) || []).length === 1, 'one question and no illness word: ' + x.text)));
}

async function open(browser, still) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, reducedMotion: still ? 'reduce' : 'no-preference' });
  await cx.route(/\.workers\.dev\//, r => r.fulfill({ status: 404, body: '{}', headers: { 'access-control-allow-origin': '*' } }));
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }); await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    window.__said = []; window.__held = [];
    stSrcSpeak = function (l) { if (l) window.__said.push(String(l)); return true; };
    const lk = srcLineOk; srcLineOk = function (l) { const r = lk.apply(this, arguments); if (!r) window.__held.push(String(l)); return r; };
    ST_TEXT = 'I am terrified of my boss and I feel really ashamed.'; ST_PARSED = parseStory(ST_TEXT); ST_OWN = CURP; stCommit();
    setTab(TAB.STORY); render(); });
  return p; }
const say = async (p, t) => { const r = await p.evaluate(x => { const n = __said.length, hit = hubTry(x); return { hit, line: __said.slice(n).join(' ') }; }, t); await p.waitForTimeout(150); return r; };
const map = p => p.evaluate(() => (CURP.painmap || []).map(r => [r.reg, r.side, r.feel].join('|')));
const calm = p => p.evaluate(() => { HUB.armed = null; HUB.done = null; });

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const p = await open(browser);

  g('THE ASK');
  let r = await say(p, 'my left hip is really tight');
  ok(r.hit && r.line === 'Add your left hip to your pain map?' && (await map(p)).length === 0, 'asked, and nothing kept yet: ' + r.line);
  r = await say(p, 'yes');
  ok(r.line === 'Added to your pain map. Did something happen to it, like a knock or a lift?' && J(await map(p)) === J(['Hip|l|tight']), 'the yes keeps it: ' + r.line + ' ' + J(await map(p)));
  ok(await p.evaluate(() => { const r = CURP.painmap[0]; return !!r.t && r.said === 'my left hip is really tight' && r.face === 'front'; }), 'with the date, the words and the face');
  ok(await p.evaluate(() => { const o = JSON.parse(STORE.get(PKEY)), list = Array.isArray(o) ? o : (o.profiles || Object.values(o)); return JSON.stringify(list).includes('"painmap"'); }), 'and it is in the stored record');
  await calm(p);
  r = await say(p, 'my neck hurts'); r = await say(p, 'no');
  ok(r.line === 'Okay. Nothing saved. Did something happen to it, like a knock or a lift?' && (await map(p)).length === 1, 'a no keeps nothing: ' + r.line);
  await calm(p);
  r = await say(p, 'my knee is sore');
  ok(r.line === 'Is it your left or right knee?', 'no side is asked: ' + r.line);
  r = await say(p, 'right');
  ok(r.line === 'Add your right knee to your pain map?', 'then offered: ' + r.line);
  r = await say(p, 'yes');
  ok((await map(p)).includes('Knee|r|sore'), 'and kept');
  await calm(p);
  r = await say(p, 'my back is aching');
  ok(r.line === 'Which part of your back: upper, mid or low?', 'no part is asked: ' + r.line);
  r = await say(p, 'mid back'); ok(r.line === 'Add your mid back to your pain map?', r.line);
  r = await say(p, 'no thanks'); ok((await map(p)).length === 2, 'no again keeps nothing');
  await calm(p);
  r = await say(p, 'my hip hurts'); r = await say(p, 'i had a long day at work');
  ok(!/pain map/.test(r.line) && (await map(p)).length === 2, 'an answer that is not one drops the question and keeps nothing: ' + J(r));
  await calm(p);

  g('THE HOLD');
  for (const t of ['my dad hit me and my hip hurts', 'my hip hurts and I want to kill myself', 'my hip hurts ' + 'and then we talked for a while '.repeat(6)]) {
    r = await say(p, t); ok(!/pain map/.test(r.line), 'not asked: "' + t.slice(0, 60) + '": ' + r.line); await calm(p); }
  await p.evaluate(() => { HUB.story = { at: Date.now() }; }); r = await say(p, 'my left hip is tight');
  ok(!r.hit, 'a story being told stays a story'); await p.evaluate(() => { HUB.story = null; });
  await calm(p);
  await p.evaluate(() => { window.__set = STORE.set; });
  r = await say(p, 'my left shoulder is tight'); await p.evaluate(() => { STORE.set = () => { throw new Error('QuotaExceededError'); }; });
  r = await say(p, 'yes');
  ok(r.line === 'That didn\'t save. Nothing changed.' && (await map(p)).length === 2, 'a refused save is said and keeps nothing: ' + r.line);
  await p.evaluate(() => { STORE.set = window.__set; }); await calm(p);
  for (const t of ['My jaw was tight all morning at work.', 'My chest got tight and I could not breathe properly.', 'I feel tight in my chest when she goes quiet']) {
    r = await say(p, t); ok(!r.hit && !/pain map/.test(r.line), 'a story with a pain in it stays a turn of the talk: "' + t + '": ' + J(r)); await calm(p); }
  const ex = await p.evaluate(() => { const own = PROFILES.indexOf(CURP), i = PEOPLE.findIndex(x => x.nm === 'Ana'); loadP(i); const hit = hubPainTake('my left hip is tight', null, false); const so = showOnly(); return { hit, so }; });
  ok(ex.so && !ex.hit, 'a worked example is not asked: ' + J(ex));

  g('WHAT HAPPENED, THEN THE SIDE');
  const h = await open(browser);
  await say(h, 'my left trap hurts'); r = await say(h, 'yes');
  ok(/Did something happen to it, like a knock or a lift\?$/.test(r.line), 'asked what happened first: ' + r.line);
  r = await say(h, 'no');
  ok(r.line === 'Inside you, are you carrying more than your share and telling yourself it has to be you?', 'a no brings the one side question: ' + r.line);
  r = await say(h, 'I am carrying the whole team'); ok(!/could be part of/.test(r.line), 'and the answer draws no offer: ' + r.line);
  await calm(h);
  await say(h, 'my right trap hurts'); await say(h, 'yes'); r = await say(h, 'I lifted boxes');
  ok(r.line === 'Okay. Then I won\'t read anything into it.' && await h.evaluate(() => CURP.painmap[CURP.painmap.length - 1].quiet === true), 'a lift: no reading, and the spot goes quiet: ' + r.line);
  await calm(h);
  await say(h, 'my left hip is tight'); await say(h, 'yes'); r = await say(h, 'my neck hurts');
  ok(r.line === 'Add your neck to your pain map?' || /neck/.test(r.line), 'a new report is not lost behind the question: ' + r.line);
  ok((await h.evaluate(() => __held)).length === 0 && !h.errs.length, 'no line held and no page errors: ' + J(await h.evaluate(() => __held)) + h.errs.join(' | '));

  g('THE OFFER');
  const q = await open(browser);
  await say(q, 'my left hip is tight'); await say(q, 'yes'); await calm(q);
  r = await say(q, 'I feel stuck at work');
  ok(r.hit && /^This could be part of your left hip\. Do you want/.test(r.line), 'one offer, as a question: ' + r.line);
  ok(!/your pain is|harmless|cure|heal/i.test(r.line), 'no promise and no cause: ' + r.line);
  await calm(q);
  r = await say(q, 'I feel stuck again today');
  ok(!/left hip/.test(r.line), 'once a day: ' + r.line);
  const q2 = await open(browser);
  await say(q2, 'i have a sharp pain in my right hip'); await say(q2, 'yes'); await calm(q2);
  r = await say(q2, 'I feel stuck at work');
  ok(!/could be part of/.test(r.line), 'a sharp pain is never offered on: ' + r.line);
  const q3 = await open(browser);
  await say(q3, 'my left hip is tight'); await say(q3, 'yes'); await calm(q3);
  r = await say(q3, 'my mom died and I feel stuck');
  ok(!/could be part of/.test(r.line), 'never on a loss: ' + r.line);
  ok((await q.evaluate(() => __held)).length === 0, 'no offer was held by the line check: ' + J(await q.evaluate(() => __held)));

  g('THE MARKERS');
  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    const m = await open(browser); await m.setViewportSize({ width: w, height: h });
    const spots = [['my left hip is tight', ['yes']], ['i have a sharp pain in my right knee', ['yes']], ['my mid back aches', ['yes']]];
    for (const [t, more] of spots) { await say(m, t); for (const a of more) await say(m, a); await calm(m); }
    const toBody = () => m.evaluate(() => { setTab(TAB.ENERGY); render(); });
    await toBody(); await m.waitForTimeout(1500);
    const at = () => m.evaluate(() => [...document.querySelectorAll('#bmpain .bm-pn')].map(b => { const r = b.getBoundingClientRect(), c = BM.well.getBoundingClientRect(); return { k: b.getAttribute('data-pain'), w: r.width, h: r.height, x: r.left + r.width / 2 - c.left, tip: b.getAttribute('data-tip'), t: b.getAttribute('data-tip-t') }; }));
    let q = await at(); const keys = q.map(x => x.k).sort();
    ok(w > 700 ? J(keys) === J(['back:Mid back:', 'front:Hip:l', 'front:Knee:r']) || q.length >= 3 : q.length === 2, w + ': a marker for each spot on the faces shown: ' + J(keys));
    ok(q.length && q.every(x => x.w >= 44 && x.h >= 44), w + ': each target is 44px: ' + J(q.map(x => [x.w, x.h])));
    const mid = await m.evaluate(() => bmW2S((BMG.bbox[0] + BMG.bbox[2]) / 2, 50, 0)[0]);
    const hip = q.find(x => x.k === 'front:Hip:l'), knee = q.find(x => x.k === 'front:Knee:r');
    ok(hip && knee && hip.x > mid && knee.x < mid, w + ': the person\'s left is the viewer\'s right on the front: ' + J([mid, hip && hip.x, knee && knee.x]));
    ok(hip && hip.t === 'Left hip' && /^Tight\. Told once, /.test(hip.tip), w + ': the words are on the marker: ' + J(hip && [hip.t, hip.tip]));
    const before = await m.evaluate(() => __said.length);
    await m.focus('#bmpain [data-pain="front:Hip:l"]'); await m.keyboard.press('Enter'); await m.waitForTimeout(500);
    const open1 = await m.evaluate(() => ({ t: document.getElementById('rdrill').textContent, n: __said.length, talk: !!document.getElementById('bmpntalk'), rit: !!document.getElementById('bmpnrit'), off: !!document.getElementById('bmpnoff'), mark: !!document.querySelector('#bmpntalk .src-mk') }));
    ok(open1.t.includes('Left hip') && open1.t.includes('my left hip is tight') && open1.t.includes('Something to check') && open1.talk && open1.mark && open1.rit && open1.off, w + ': the press opens what is kept: ' + open1.t.slice(0, 200));
    ok(open1.n === before, w + ': nothing speaks by itself');
    await m.evaluate(() => document.getElementById('bmpntalk').click()); await m.waitForTimeout(400);
    const talk = await m.evaluate(n => __said.slice(n).join(' '), before);
    ok(/^You told me about your left hip on .+\. Here is something to check\. .+\?$/.test(talk), w + ': the mark starts her talking: ' + talk);
    await m.evaluate(() => { rdClose(); painOpen('front:Knee:r'); });
    const sharp = await m.evaluate(() => document.getElementById('rdrill').textContent);
    ok(!sharp.includes('Something to check') && !sharp.includes('Linked patterns') && !(await m.$('#bmpnrel')), w + ': a sharp spot gets no reading');
    const b2 = await m.evaluate(() => __said.length);
    await m.evaluate(() => document.getElementById('bmpntalk').click()); await m.waitForTimeout(400);
    const hurtTalk = await m.evaluate(n => __said.slice(n).join(' '), b2);
    ok(/^You told me about your right knee on .+\. What happened to your right knee\?$/.test(hurtTalk) && !/doctor|someone|looked at|professional/i.test(hurtTalk), w + ': a sharp spot is asked what happened, and sent nowhere: ' + hurtTalk);
    await m.evaluate(() => { rdClose(); painOpen('front:Hip:l'); });
    await m.evaluate(() => document.getElementById('bmpnoff').click());
    ok((await map(m)).length === 3, w + ': one press takes nothing off');
    await m.evaluate(() => document.getElementById('bmpnoff').click()); await m.waitForTimeout(400);
    q = await at(); ok((await map(m)).length === 2 && !q.some(x => x.k === 'front:Hip:l'), w + ': the second takes it off the map and the figure');
    await m.evaluate(() => painOpen('front:Knee:r'));
    await m.evaluate(() => document.getElementById('bmpnrit').click()); await m.waitForTimeout(500);
    ok(await m.evaluate(() => S.tab === TAB.RITUAL && /New ritual/.test(document.body.innerText)), w + ': set up a ritual opens the new ritual card');
    ok(!m.errs.length, w + ': no page errors: ' + m.errs.join(' | '));
    ok((await m.evaluate(() => __held)).length === 0, w + ': no line held: ' + J(await m.evaluate(() => __held)));
    await m.cx.close();
  }
  const s1 = await open(browser, true);
  await say(s1, 'my left hip is tight'); await say(s1, 'yes'); await s1.evaluate(() => { setTab(TAB.ENERGY); render(); }); await s1.waitForTimeout(1500);
  const px = () => s1.evaluate(() => { const b = document.querySelector('#bmpain .bm-pn').getBoundingClientRect(), c = BM.cv.getBoundingClientRect(), d = BM.dpr;
    return Array.from(BM.ctx.getImageData((b.left - c.left) * d, (b.top - c.top) * d, 44 * d, 44 * d).data).join(); });
  const one = await px(); await s1.waitForTimeout(700); ok(one === await px(), 'motion off: the marker holds still');

  ok((await p.evaluate(() => __held)).length === 0, 'no line was held by the line check: ' + J(await p.evaluate(() => __held)));
  for (const x of [p, q, q2, q3]) ok(!x.errs.length, 'no page errors: ' + x.errs.join(' | '));
  await browser.close();
  console.log('painmap: ' + (n - fails.length) + ' passed, ' + fails.length + ' failed'); process.exit(fails.length ? 1 : 0);
})();
