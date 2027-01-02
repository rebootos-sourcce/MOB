#!/usr/bin/env node
/* ============================================================
   SET UP IN THE TALK, 24 December. node tests/hubsetup.js

   The owner, on the three symbols under CQ on the Story page: "if I click on
   these buttons, then CQ knows that I'm asking for the avatar stuff. And if
   the avatar hasn't been set up, then I'm prompted to walk through basic
   setup. With the avatar. Same thing with the ritual."

   THE WORDS      days, times, minutes and names read into the builder's own
                  fields, and what is not said is not filled in
   THE AVATAR     a blank profile is walked through both people by typed
                  answers, and the record is the one the Avatar page writes
   THE RITUAL     the same, against the New ritual pop-up
   STOP, RESUME   nothing answered is asked again, across a reload too
   SET UP         a set up profile is told how things stand, never asked
   NOTHING ALONE  no save before the yes, a no and a refused save write nothing
   A TALK         the same by voice, and the words are said back only in the keep question

   CHECKED RED FIRST against the build before this change (68831bf4e): every
   browser group fails there by name.

        NODE_PATH=<playwright> node tests/hubsetup.js
        ATUNED_FILE=other.html node tests/hubsetup.js
   ============================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;
const TA = fs.readFileSync(path.join(__dirname, 'talkack.js'), 'utf8');
const MIC = eval('(' + TA.slice(TA.indexOf('const MIC = () =>') + 12, TA.indexOf('\nasync function open')).replace(/;\s*$/, '') + ')');
const wav = eval(TA.slice(TA.indexOf('const wav = ') + 12, TA.indexOf('const CORS')).replace(/;\s*$/, ''));
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };

/* the words, headless */
g('THE WORDS · read into the builder\'s own fields');
try {
  const E = require('../engine.js');
  const time = (s, p) => { const r = E.hubSetTime(E.hubSetMins(E.hubSetNorm(s)).rest, p, true); return r && (r.at !== undefined ? r.at : r.part); };
  [['seven in the morning', '07:00'], ['7am', '07:00'], ['7 a.m.', '07:00'], ['7:30 pm', '19:30'], ['seven thirty', '07:30'], ['half past six in the evening', '18:30'],
    ['quarter to eight', '07:45'], ['twelve at night', '00:00'], ['noon', '12:00'], ['two', '14:00'], ['19:15', '19:15'], ['nine forty five', '09:45'],
    ['any time', ''], ["it doesn't matter", ''], ['in the morning', 'morning'], ['when I wake up', null], ['99', null]].forEach(([s, w]) =>
    ok(time(s) === w, '"' + s + '" is ' + J(w) + ': ' + J(time(s))));
  ok(time('seven', 'evening') === '19:00', 'an hour after "in the evening" is an evening hour');
  const days = s => E.hubSetDays(E.hubSetNorm(s), true);
  [['every day', null], ['daily', null], ['every morning', null], ['weekdays', [0, 1, 2, 3, 4]], ['monday to friday', [0, 1, 2, 3, 4]], ['weekends', [5, 6]], ['tuesday and thursday', [1, 3]],
    ['Mondays, Wednesdays and Fridays', [0, 2, 4]], ['every day except sunday', [0, 1, 2, 3, 4, 5]], ['friday to monday', [0, 4, 5, 6]], ['sometimes', undefined]].forEach(([s, w]) =>
    ok(J(days(s)) === J(w), '"' + s + '" is ' + J(w) + ': ' + J(days(s))));
  ok(E.hubSetDays('the sun was out and I sat down', false) === undefined, 'sun and sat are not days unless days were asked for');
  const mins = s => E.hubSetMins(E.hubSetNorm(s)).n;
  ok(mins('ten minutes at seven') === 10 && mins('half an hour') === 30 && mins('an hour') === 60 && mins('at seven') === null && mins('600 minutes') === null, 'minutes are read, and one the builder refuses is not');
  const R = [{ k: 'box', nm: 'Box Breathing' }, { k: 'ten', nm: 'Ten Minutes' }, { k: 'pull', nm: 'Pulling Breath' }, { k: 'call', nm: 'Make the Call' }], prac = (s, w) => J(E.hubSetPractice(s, E.hubSetMins(E.hubSetNorm(s)).rest, R, w).map(p => p.k));
  ok(prac('box breathing for ten minutes', true) === '["box"]' && prac('ten minutes', true) === '["ten"]' && prac('eight in the evening for ten minutes', true) === '[]', 'a length is never the practice of that name, and the name alone is');
  ok(prac('breath', false) === '["box","pull"]', 'a part of a name finds what holds it: ' + prac('breath', false));
  ok(prac('make it eight', false) === '[]', '"make it eight" names no practice');
  const I = (s, c) => { const r = E.hubIntent(s, c || {}); return r && r.intent; };
  ['set up my avatar', 'change my avatar', 'edit the avatar', "change who I'm becoming", 'change who I am releasing'].forEach(s => ok(I(s) === 'avset', '"' + s + '" asks for the avatar setup: ' + I(s)));
  ['set up a ritual', 'make me a new ritual', 'new ritual', 'help me build a ritual', "let's set up my ritual"].forEach(s => ok(I(s) === 'ritset', '"' + s + '" asks for a new ritual: ' + I(s)));
  ok(I('start my ritual') === 'ritual' && I('how is my avatar') === 'avatar', 'the two sentences the symbols say are what they were');
  ['I want to change who I am becoming', 'change who I am', 'I want to change', 'we have a ritual every Christmas', 'start a new life', 'my ritual is checking the door', 'she set up my avatar in the game']
    .forEach(s => ok(I(s) !== 'avset' && I(s) !== 'ritset', 'a story starts no setup: ' + s));
  ok(E.HUBS_STOP.test('not now') && E.HUBS_STOP.test('stop') && !E.HUBS_STOP.test('stop being angry at my dad'), 'stop is a whole answer, never the first word of one');
  ok(E.HUBS_ASK.test('why do you want to know') && E.HUBS_ASK.test('what is an avatar') && !E.HUBS_ASK.test('who i was before the job') && !E.HUBS_ASK.test('someone calm'), 'a question back is not an answer');
} catch (e) { ok(false, 'the engine half: ' + e.message); }

async function open(browser, o) {
  o = o || {};
  const cx = o.cx || await browser.newContext({ viewport: { width: o.w || 1600, height: o.h || 1000 } });
  const heard = [];
  if (!o.cx) {
    await cx.route(/\.workers\.dev\//, r => {
      const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
      if (/voice\/synthesize/.test(rq.url())) { heard.push(rq.postData() || ''); return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(0.4, 0.05) }); }
      return r.fulfill({ status: 404, headers: CORS, body: '{}' }).catch(() => {}); });
    await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
    await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  }
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); p.cx = cx; p.heard = heard;
  await p.goto(FILE, { waitUntil: 'load', timeout: 180000 });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 }).catch(() => {});
  /* 31 December: the lines have variants, taken in turn (tests/hubstay.js). This walk reads the first of each */
  await p.evaluate(() => { if (typeof HUB_LINES !== 'undefined') for (const k in HUB_LINES) HUB_LINES[k].length = 1; });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    window.__said = []; const sp = stSrcSpeak;
    stSrcSpeak = function (line, o) { if (o && o.quiet && line) window.__said.push(String(line)); return sp.apply(this, arguments); };
    /* CHANGED 2 January: a first setup is now the seven talks, held by tests/avatarseven.js. The two questions these
       walks read are still what "change my avatar" and a half set up avatar ask, so the walks keep reaching them */
    window.hubAvNew = () => false;
    window.__held = 0; const lk = srcLineOk;
    srcLineOk = function (l, c) { const r = lk(l, c); if (!r && c && c.kind === 'reading' && HUB && (HUB.set || HUB.armed)) window.__held++; return r; };
    setTab(TAB.STORY); render(); /* past the first press's explanation, which tests/releasetalk.js holds */ hrFirst(); });
  /* 28 December: the first press of the ritual builder is introduced once (its own group, o.intro). Every other walk is a later press */
  if (!o.intro) await p.evaluate(() => STORE.set('source.ritualhello', JSON.stringify({ [CURP.id]: 1 })));
  return p;
}
const last = p => p.evaluate(() => window.__said[window.__said.length - 1] || '');
/* 2 January: the same button closes an open band (tests/fivebuttons.js), so a walk that presses after a flow shuts it first */
const shut = p => p.evaluate(() => { FV.band = null; fvPaint(); });
const press = async (p, id) => { await p.click('#' + id, { timeout: 60000 }); await p.waitForTimeout(350); return last(p); };
const type = async (p, t) => { const was = await p.evaluate(() => window.__said.length);
  if (!(await p.$('#hubline'))) await p.click('#stkey', { timeout: 60000 });
  await p.fill('#hubline', t); await p.press('#hubline', 'Enter');
  await p.waitForFunction(k => window.__said.length > k, was, { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(80); return last(p); };
/* CHANGED 31 December (tests/fivebuttons.js): a button not set up asks first. A walk that is about the setup says yes */
/* 2 January (tests/fivebuttons.js): a press shows choices and no yes and no. A new button's typed yes takes the first */
const begin = async (p, id) => { const s = await press(p, id); return (await p.evaluate(() => !!document.getElementById('fvband') && !HUB.set && !HUB.armed && !fvSet(FV.band.k))) ? type(p, 'yes') : s; };
const AVASK = 'Your avatar is who you want to be. Two answers build it. Which first?';
const RITASK = 'A ritual is one small thing you do each day. Which one?';
const THASK = 'A thread is something you keep coming back to. Where do we start?';
const NOT = 'Okay. It\u2019s here when you want it.';
const av = p => p.evaluate(() => { const a = CURP.avatar || {}; return [a.name, a.title, a.description, a.shedName, a.shedDescription, a.built, a.status, (a.pairs || []).length]; });
/* the saved record as the boundary gives it back, less what a clock writes */
const saved = p => p.evaluate(() => { const o = JSON.parse(JSON.stringify(validateProfile(JSON.parse(JSON.stringify(pActive ? pActive() : CURP))).profile || CURP));
  return JSON.stringify({ avatar: Object.assign({}, o.avatar, { movedAt: null }), plans: ((o.practice || {}).plans || []).map(x => Object.assign({}, x, { id: 0, from: String(x.from).slice(0, 10) })),
    rituals: (o.rituals || []).map(x => Object.assign({}, x, { t: String(x.t).slice(0, 10) })) }); }).catch(() => p.evaluate(() => JSON.stringify({ avatar: Object.assign({}, CURP.avatar, { movedAt: null }),
  plans: ((CURP.practice || {}).plans || []).map(x => Object.assign({}, x, { id: 0, from: String(x.from).slice(0, 10) })), rituals: (CURP.rituals || []).map(x => Object.assign({}, x, { t: String(x.t).slice(0, 10) })) })));
/* OVERRIDDEN 25 December, no card on CQ's screen: what stands under an open typing line is her last answer */
const card = p => p.evaluate(() => { const c = [...document.querySelectorAll('#cqread .cq-cq')].pop(); return !c ? null : { t: c.textContent.trim(), mark: !!c.querySelector('.src-mk'), yes: !!document.querySelector('#hubyes') }; });
const BE = 'Someone calm who says the hard thing', SHED = 'The one who panics when it goes quiet';
const DONE = 'Your avatar is set up. It is under Play, then Avatar. Ask me about it here any time.';
/* CHANGED 28 December: a first setup goes on to the point and a ritual, so the closing line leads into that question */
const ENDS = s => s.indexOf(DONE + ' Want me to keep those two side by side') === 0 && /\?$/.test(s);

const body = async browser => {
  let avTalk, ritTalk;
  g('THE AVATAR · a blank profile, both people, typed');
  {
    const p = await open(browser), was = J(await av(p));
    let s = await press(p, 'stcd-avatar');
    /* CHANGED 31 December: the welcome is said when "what is this" is asked (tests/fivebuttons.js) */
    ok(s === AVASK, 'the first press says what it is and asks: ' + J(s));
    ok(await p.evaluate(() => HUB.log.length === 1 && HUB.log[0].said === 'how is my avatar' && /Which first\?$/.test(HUB.log[0].line)), 'and the press is in the talk the model is sent, as the sentence it says');
    /* CHANGED 25 December, owner ruling ("Why if I press these buttons, a text field shows up?"): the press
       draws no card and opens no line. The person's own keyboard button does, and the question is there */
    ok(await p.evaluate(() => { const h = document.getElementById('hubcard'); return !document.getElementById('hubline') && (!h || h.hidden || getComputedStyle(h).visibility === 'hidden'); }), 'the press opens no line to type in and draws no card');
    await p.click('#stkey'); await p.waitForTimeout(300);
    let c = await card(p);
    ok(c === null, 'opening the keyboard draws nothing that was said before it: ' + J(c));
    s = await type(p, 'yes'); ok(s === 'Who do you want to become?', 'ready, and the first question: ' + J(s));
    s = await type(p, BE); c = await card(p);
    ok(s === '\u201c' + BE + '\u201d. Keep that as who you want to become?' && c && !c.yes, 'a yes is asked, with no card and no row: ' + J([s, c]));
    ok(J(await av(p)) === was, 'nothing is saved before it');
    s = await type(p, 'no');
    ok(s === 'Okay, not that one. Who do you want to become?' && J(await av(p)) === was, 'a no saves nothing and asks again: ' + J(s));
    await type(p, BE); s = await type(p, 'yes');
    ok(s === 'Saved. What is holding you back?' && (await av(p))[2] === BE, 'a yes saves it and asks the second: ' + J(s));
    s = await type(p, SHED); ok(s === '\u201c' + SHED + '\u201d. Keep that as something holding you back?', J(s));
    ok((await av(p))[4] === '', 'and it is not kept before the yes');
    s = await type(p, 'yes');
    ok(s === 'Saved. Anything else holding you back?', 'and asks for the next: ' + J(s));
    s = await type(p, 'no');
    ok(ENDS(s), 'a no ends the list, and it says where the avatar is: ' + J(s));
    avTalk = await saved(p);
    ok((await p.evaluate(() => S.tab === TABREAL(TAB.STORY) && !SRC_CHAT.some(x => x.w === 'me') && (CURP.story.entries || []).length === 0)), 'without leaving the Story, and no answer became a story');
    await shut(p); s = await press(p, 'stcd-avatar');
    /* 2 January (tests/fivebuttons.js): set up, the press offers what to do with it */
    ok(s === 'Your avatar is set. What do you want to do?', 'pressed again it says the avatar is set: ' + J(s));
    await p.click('#fvband button:text-is("See my avatar")'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => S.tab === TABREAL(TAB.INTAKE)), 'its choice opens the Avatar page');
    await p.evaluate(() => setTab(TAB.STORY)); await p.waitForTimeout(300);
    s = await type(p, 'change my avatar'); ok(s === 'Who do you want to become?', 'asked to change it, it asks: ' + J(s));
    s = await type(p, 'keep it'); ok(s === 'Okay. What is holding you back?', 'one kept is left alone: ' + J(s));
    await type(p, 'The one who hides'); await type(p, 'yes'); await type(p, "that's all");
    ok(J((await av(p)).slice(2, 5)) === J([BE, '', 'The one who hides']), 'and only the other moved: ' + J(await av(p)));
    ok((await p.evaluate(() => window.__held)) === 0 && !p.errs.length, 'every line passed the line check, no page error: ' + J([await p.evaluate(() => window.__held), p.errs]));
    await p.cx.close();
  }
  {
    const p = await open(browser);
    /* the page's own form and its own Save. The form left the rail on 20 December
       and is kept for the first visit, so it is stood up here the way
       tests/avstage3c.js stands it up */
    await p.evaluate(() => { setTab(TAB.INTAKE); AV.sub = 'becoming'; AV.sig = ''; renderAvatar(); }); await p.waitForTimeout(300);
    await p.evaluate(([a, b]) => {
      const run = (flag, html, fld, v, save) => { AV[flag] = true; const x = document.createElement('div'); x.innerHTML = html(); document.getElementById('avbody').appendChild(x); avIdBind(x);
        x.querySelector(fld).value = v; x.querySelector(save).click(); x.remove(); };
      run('idEdit', avIdHTML, '[data-avid="description"]', a, '[data-avidsave]'); run('shedEdit', avShedForm, '[data-avshed="shedDescription"]', b, '[data-avshedsave]'); }, [BE, SHED]);
    const page = await saved(p);
    ok(page === avTalk && page.indexOf(BE) > 0 && page.indexOf(SHED) > 0, 'the record is the one the Avatar page saves from the same answers' + (page === avTalk ? '' : ': ' + page + ' | ' + avTalk));
    await p.evaluate(() => { setTab(TAB.STORY); render(); }); await p.waitForTimeout(300);
    const s = await press(p, 'stcd-avatar'); ok(!/Who do you|Ready\?/.test(s), 'and an avatar made there is not asked for here: ' + J(s));
    await p.cx.close();
  }

  g('BOTH ANSWERS · several held, and the Avatar page shows them');
  {
    const p = await open(browser);
    /* CHANGED 1 January 2027: the page was redrawn and each side says its own half in Insight (avInsKept, ui/avinsight.js): who
       they want to become on Becoming, what holds them back on Releasing. Each is read on its own side */
    const block = () => p.evaluate(async () => { const o = {}; let w = 1e9, low = 0; setTab(TAB.INTAKE);
      for (const side of ['be', 'rel']) { AV.way = side; AV.sub = 'becoming'; AV.whole = true; AV.seat = null; AV.subav = null; AV.sig = ''; renderAvatar(); await new Promise(r => setTimeout(r, 300));
        const h = document.querySelector('#insight .avi-kept'); if (!h) continue; const box = h.getBoundingClientRect(); w = Math.min(w, box.width, box.height); low = Math.max(low, box.bottom);
        o[h.dataset.avw] = [...h.querySelectorAll('li')].map(x => x.textContent); }
      AV.way = 'be'; setTab(TAB.STORY); render(); return o.be || o.shed ? { be: o.be, shed: o.shed, w, low } : null; });
    ok((await block()) === null, 'nothing kept, nothing drawn');
    await press(p, 'stcd-avatar'); await type(p, 'yes'); await type(p, BE); await type(p, 'yes');
    await type(p, 'I go quiet when it matters.'); await type(p, 'yes');
    /* past the three seconds in which a second yes is the other microphone hearing the first */
    await p.waitForTimeout(3100);
    let s = await type(p, 'yes'); ok(s === 'What is it?', 'a yes to "anything else" asks what: ' + J(s));
    await type(p, 'My fear of looking stupid'); s = await type(p, 'no'); ok(s === 'Okay, not that one. Anything else holding you back?', 'a no to keeping it keeps nothing and asks again: ' + J(s));
    await type(p, 'I please people'); await type(p, 'yes');
    s = await type(p, 'x'.repeat(260)); ok(/^That one\u2019s a bit long to save\. Can you make it shorter\?$/.test(s), 'the cap is for all of them: ' + J(s));
    s = await type(p, 'nothing else'); ok(ENDS(s), J(s));
    ok((await av(p))[4] === 'I go quiet when it matters; I please people', 'only what was agreed, as it was said: ' + J((await av(p))[4]));
    const b = await block();
    ok(b && J(b.be) === J([BE]) && J(b.shed) === J(['I go quiet when it matters', 'I please people']) && b.w > 0 && b.low <= 1000, 'the Avatar page shows both, on the first screen: ' + J(b));
    if (process.env.SHOTS) {
      await p.evaluate(() => { setTab(TAB.INTAKE); AV.sig = ''; renderAvatar(); }); await p.waitForTimeout(2500);
      await p.screenshot({ path: process.env.SHOTS + '/avatar-after-setup-1600.png' });
      await p.evaluate(() => document.querySelector('#insight .avi-kept').scrollIntoView({ block: 'end' })); await p.waitForTimeout(500);
      await p.screenshot({ path: process.env.SHOTS + '/avatar-block-1600.png' });
    }
    ok(!p.errs.length && (await p.evaluate(() => window.__held)) === 0, 'every line passed the line check, no page error: ' + J([p.errs, await p.evaluate(() => window.__held)]));
    await p.cx.close();
  }

  g('THE INTENTION · who they want to become is one field, and it lasts');
  {
    const p = await open(browser);
    await press(p, 'stcd-avatar'); await type(p, 'yes'); await type(p, BE); await type(p, 'yes'); await type(p, 'not now');
    ok((await av(p))[2] === BE, 'kept as said, in avatar.description');
    const back = await p.evaluate(() => { const o = JSON.parse(JSON.stringify(CURP)); const v = validateProfile(o); return v.ok && v.profile.avatar.description; });
    ok(back === BE, 'it goes out and comes back through the import boundary: ' + J(back));
    let s = await type(p, 'change who I want to become'); ok(s === 'Who do you want to become?', 'changed by those words: ' + J(s));
    await type(p, 'Someone who finishes'); ok((await av(p))[2] === BE, 'not before the yes');
    await type(p, 'yes'); ok((await av(p))[2] === 'Someone who finishes', 'and changed on it');
    await type(p, 'not now'); await p.close();
    const q = await open(browser, { cx: p.cx });
    ok((await av(q))[2] === 'Someone who finishes', 'and it is there after a reload');
    await q.cx.close();
  }

  g('THE THREAD SYMBOL · welcomes, asks, keeps only on a yes, offers what is open');
  {
    const p = await open(browser);
    const rows = () => p.evaluate(() => thrLive(CURP.id, Date.now()).map(r => r.p));
    let s = await press(p, 'stcd-thread');
    ok(s === THASK, 'the first press says what it is and asks: ' + J(s));
    s = await type(p, 'yes'); ok(s === 'What\'s been on your mind this week?', 'and a yes asks the first question: ' + J(s));
    s = await type(p, 'my boss went through my report'); ok(s === '\u201cmy boss went through my report\u201d. Take me to one time it happened. Where were you?', 'the first rung: ' + J(s));
    s = await type(p, "at my desk and I thought I'm not good enough for this job"); ok(/^You said ".+"\. What did you mean by that\?$/.test(s), 'their words are asked about, never read: ' + J(s));
    s = await type(p, 'that I will be found out'); ok(s === 'And what did you do?', J(s));
    await type(p, 'I stayed late and said nothing to anyone'); await type(p, 'that I wanted help with it');
    s = await type(p, 'ok');
    for (let i = 0; i < 4 && !/keep that as a thread/.test(s); i++) s = await type(p, 'it has stopped me asking for the next job');
    ok(/^You said ".+"\. Do you want me to keep that as a thread\?$/.test(s), 'the keep is asked: ' + J(s));
    ok((await rows()).length === 0, 'and nothing is kept before the yes');
    s = await type(p, 'yes'); ok(/^Kept\./.test(s) && (await rows()).length === 1, 'kept on the yes: ' + J([s, await rows()]));
    s = await type(p, 'leave it'); ok(s === 'Okay. We can leave it there.', J(s));
    /* 2 January: a press names the thread and offers it; picking it up says where they were */
    await shut(p); s = await press(p, 'stcd-thread'); ok(/^Your last thread was \u201c.+\u201d\. Where to\?$|^You have a thread open\. Where to\?$/.test(s), 'pressed again it offers what is open: ' + J(s));
    await p.click('#fvband button:text-is("Pick it up")'); await p.waitForTimeout(400); s = await last(p);
    ok(/^Last time you were on ".+"\. Start there\?$|^Earlier today\. You said /.test(s), 'picked up, it says where they were: ' + J(s));
    /* a second yes within 3 seconds of a kept one is read as the microphone hearing itself (ui/hub.js) */
    await p.waitForTimeout(3100);
    s = await type(p, 'yes'); ok(s === "What's happened with it since?", 'and talks from there: ' + J(s));
    await shut(p); await press(p, 'stcd-thread'); await p.click('#fvband button:text-is("Pick it up")'); await p.waitForTimeout(400); s = await type(p, 'not now');
    ok(/^Okay\. I'll leave that one for a week\./.test(s), 'not now rests that one: ' + J(s));
    await shut(p); s = await press(p, 'stcd-thread'); ok(s === 'No thread kept yet. Where do we start?', 'with none waiting it asks where to start: ' + J(s));
    ok(!p.errs.length && (await p.evaluate(() => window.__held)) === 0, 'every line passed the line check, no page error: ' + J([p.errs, await p.evaluate(() => window.__held)]));
    await p.cx.close();
  }

  g('THE RITUAL · a blank profile, practice, days and time, typed');
  {
    const p = await open(browser);
    let s = await press(p, 'stcd-ritual');
    ok(s === RITASK && await p.evaluate(() => HUB.log[0].said === 'start my ritual' && document.querySelector('#fvband button').textContent === ritRead().c.called.nm.replace(/^The /, '')), 'the press offers practices, the builder\'s own pick first, and is in the talk: ' + J(s));
    s = await type(p, 'set up a ritual');
    ok(/^(?:You have no ritual yet\. )?Do you want .+, \d+ minutes?, or another\?$/.test(s), 'asked in words, it asks for the practice: ' + J(s));
    ok(await p.evaluate(x => x.indexOf(ritRead().c.called.nm) > 0, s), 'which is the builder\'s own pick');
    s = await type(p, 'another'); ok(/^We\u2019ve got .+, .+ or .+, which sounds right\?$/.test(s), 'another names three: ' + J(s));
    s = await type(p, 'juggling'); ok(/^I can't find that one\. We\u2019ve got /.test(s), 'one that is not in the library is refused, never made up: ' + J(s));
    s = await type(p, 'box breathing'); ok(/Which days, or every day\?$/.test(s), J(s));
    s = await type(p, 'sometimes'); ok(s === 'Say every day, weekdays, or the days by name.', 'a day not said is asked for: ' + J(s));
    s = await type(p, 'weekdays'); ok(/What time, or any time\?$/.test(s), J(s));
    s = await type(p, 'in the morning'); ok(/What time in the morning\?$/.test(s), 'an hour not said is asked for: ' + J(s));
    s = await type(p, 'seven thirty');
    ok(s === 'Box Breathing, weekdays at 7:30 in the morning, 5 minutes, for three weeks. Add it?', 'the whole of it is said back: ' + J(s));
    /* CHANGED 25 December: the talk on screen already holds the line, so the card does not draw it twice */
    const c = await card(p), on = await p.evaluate(() => [...document.querySelectorAll('#cqread .cq-cq, #hubcard .st-hq')].filter(e => /7:30/.test(e.textContent)).length);
    ok(c && !c.yes && on === 1, 'and stands on the page once, with no yes and no row: ' + J([c, on]));
    ok(await p.evaluate(() => ritPlans().length === 0 && !(CURP.rituals || []).length), 'nothing is on the record yet');
    s = await type(p, 'no'); ok(s === 'What should change: the practice, the days or the time?', J(s));
    s = await type(p, 'make it eight in the evening for ten minutes'); ok(s === 'Box Breathing, weekdays at 8 in the evening, 10 minutes, for three weeks. Add it?', 'a change is taken as said: ' + J(s));
    s = await type(p, 'yes'); ok(/^It's in your week\. It starts (today|tomorrow|on [A-Z][a-z]+day)\.$/.test(s), 'the yes adds it: ' + J(s));
    ritTalk = await saved(p);
    const pl = await p.evaluate(() => ritPlans().map(x => [x.steps, x.on, x.at, x.tm, x.days]));
    ok(J(pl) === J([[['box'], [0, 1, 2, 3, 4], '20:00', 10, 21]]), 'as asked for: ' + J(pl));
    await shut(p); s = await press(p, 'stcd-ritual');
    ok(/^(?:Today\u2019s ritual is Box Breathing, 10 minutes\.|Nothing is due today\.)$/.test(s), 'pressed again it says today\'s ritual: ' + J(s));
    await p.click('#fvband button:text-is("See my week")'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => S.tab === TABREAL(TAB.RITUAL)), 'its choice opens the Ritual page');
    ok((await p.evaluate(() => window.__held)) === 0 && !p.errs.length, 'every line passed the line check, no page error: ' + J([await p.evaluate(() => window.__held), p.errs]));
    await p.cx.close();
  }
  {
    const p = await open(browser);
    await p.evaluate(() => { setTab(TAB.RITUAL); rit9PopOpen({}); });
    await p.evaluate(() => { const c = k => document.querySelector('#rit9pop [data-act="' + k + '"]'), v = (i, x) => { document.getElementById(i).value = x; };
      document.querySelector('#rit9pop [data-act="r9-pk"][data-id="med"]').click();
      [0, 1, 2, 3, 4].forEach(d => document.querySelector('#rit9pop [data-act="r9-pd"][data-id="' + d + '"]').click());
      v('ritname', 'Box Breathing'); v('ritat', '20:00'); v('rittm', '10'); v('ritwhere', ''); c('r9-add').click(); });
    const page = await saved(p);
    ok(page === ritTalk && /"box"/.test(page), 'the record is the one the ritual builder saves from the same answers' + (page === ritTalk ? '' : ': ' + page + ' | ' + ritTalk));
    await p.cx.close();
  }
  {
    const p = await open(browser); await begin(p, 'stcd-ritual');
    const s = await type(p, 'box breathing every day at seven in the morning');
    ok(s === 'Box Breathing, every day at 7 in the morning, 5 minutes, for three weeks. Add it?', 'said in one breath, nothing is asked twice: ' + J(s));
    await p.cx.close();
  }

  /* 28 December, his words: the first press of the ritual builder is introduced by SeaQ, once, then the walk goes on */
  g('THE FIRST PRESS OF THE RITUAL BUILDER · introduced once, skippable, never on an example');
  {
    const SAY = 'This is your ritual builder, an engine of becoming. It looks in your story for what\'s holding you back, then gives you releases, affirmations, practices, and awareness challenges that widen how you see yourself and your world. Ten to twenty minutes a day, and you stay in charge. It helps you settle and regulate: upregulation.';
    /* CHANGED 31 December: the press asks in one line, and the introduction, word for word, is what "what is this" says */
    const ASK = 'Want to build your first one?', NOW = 'Want to build your first one now?', FIRST = /(?:Do you want .+, or another\?|Which days, or every day\?)$/;
    let p = await open(browser, { intro: true }), s = await press(p, 'stcd-ritual');
    ok(s === RITASK, 'the first press asks in one line: ' + J(s));
    s = await type(p, 'what is this'); ok(s === SAY, '"what is this" introduces the builder, word for word, past the line check: ' + J(s));
    ok(await p.evaluate(() => !hubSetNow().k && !ritPlans().length), 'and chooses and saves nothing');
    s = await type(p, 'yes'); ok(FIRST.test(s), 'a yes goes on into the builder\'s own first question: ' + J(s));
    await type(p, 'stop'); s = await press(p, 'stcd-ritual');
    /* CHANGED 31 December: the press asks the stopped question, with no "Pick it up?" first */
    ok(FIRST.test(s), 'the next press asks the stopped question: ' + J(s));
    ok((await p.evaluate(() => window.__held)) === 0 && !p.errs.length, 'no held line, no page error: ' + J(p.errs));
    const cx = p.cx; await p.close(); p = await open(browser, { cx: cx, intro: true }); s = await press(p, 'stcd-ritual');
    ok(s.indexOf('This is your ritual builder') < 0, 'nor introduced after a reload: ' + J(s));
    await cx.close();
    for (const say of ['not now', 'skip', 'no']) {
      p = await open(browser, { intro: true }); await press(p, 'stcd-ritual'); s = await type(p, say);
      ok(s === NOT && await p.evaluate(() => !HUB.set && !HUB.armed && !ritPlans().length), '"' + say + '" leaves it: ' + J(s));
      await p.cx.close(); }
    p = await open(browser, { intro: true }); await begin(p, 'stcd-ritual'); s = await type(p, 'box breathing');
    ok(/Which days, or every day\?$/.test(s), 'a practice named is taken: ' + J(s));
    await p.cx.close();
    p = await open(browser, { intro: true }); await press(p, 'stcd-ritual'); await press(p, 'stcd-ritual');
    ok(await p.evaluate(() => !document.getElementById('fvband')), 'pressed again it closes');
    s = await press(p, 'stcd-ritual'); ok(s === RITASK, 'and once more, it asks again: ' + J(s));
    await p.cx.close();
    p = await open(browser, { intro: true });
    await p.evaluate(() => { ritStartPlan({ steps: ['box'], band: '', track: ritPr('box').track, tags: null, at: null, tm: null, where: '', on: null, days: 21, fromDay: ritToday0(), join: true }, 'Added.'); });
    s = await press(p, 'stcd-ritual');
    /* 2 January: the introduction is what "what is this" says; a press says today's */
    ok(s === 'Today\u2019s ritual is Box Breathing, 5 minutes.', 'with a ritual already, no "first one": today\'s: ' + J(s));
    ok((await p.evaluate(() => window.__held)) === 0, 'and that passes the line check');
    await p.cx.close();
    p = await open(browser, { intro: true });
    await p.evaluate(() => { S.who = 1; window.__so = showOnly; showOnly = function () { return true; }; });
    s = await press(p, 'stcd-ritual');
    ok(s.indexOf('This is your ritual builder') < 0, 'a worked example is not introduced: ' + J(s));
    await p.evaluate(() => { showOnly = window.__so; }); await shut(p); s = await press(p, 'stcd-ritual');
    ok(s === RITASK, 'and the person is still asked: ' + J(s));
    await p.cx.close();
  }

  g('STOP AND RESUME · from where it was, across a reload');
  {
    const p = await open(browser);
    await press(p, 'stcd-avatar'); await type(p, 'yes'); await type(p, BE);
    /* the stop straight after the yes, as fast as two words can come: it was once dropped as a second hearing of the yes */
    let s = await p.evaluate(() => { hubTry('yes'); hubTry('not now'); return window.__said[window.__said.length - 1]; });
    ok(s === 'Okay. We can pick this up later.', 'the avatar stops: ' + J(s));
    await begin(p, 'stcd-ritual'); await type(p, 'box breathing'); await type(p, 'every day');
    s = await type(p, 'stop'); ok(s === 'Okay. We can pick this up later.' && await p.evaluate(() => ritPlans().length === 0), 'the ritual stops, and nothing is on the record: ' + J(s));
    await p.close();
    const q = await open(browser, { cx: p.cx });
    s = await press(q, 'stcd-avatar'); /* CHANGED 31 December: one turn, and it says what is already saved */
    ok(/^You want to become \u201c.+\u201d\. One question left: what holds you back\?$/.test(s), 'after a reload the avatar says what is saved and asks only what is left: ' + J(s));
    s = await type(q, SHED); s = await type(q, 'later'); s = await begin(q, 'stcd-avatar');
    ok(/Keep that as something holding you back\?$/.test(s), 'an answer given and not agreed to is held for the yes, not asked again: ' + J(s));
    s = await type(q, 'yes'); ok(s === 'Saved. Anything else holding you back?', J(s));
    s = await type(q, 'not now'); ok(ENDS(s), 'a stop at "anything else" is the end of the list: ' + J(s));
    s = await begin(q, 'stcd-ritual'); ok(/^So far: .+\. What time, or any time\?$/.test(s), 'and the ritual says what it has and asks only the time: ' + J(s));
    s = await type(q, 'any time'); ok(s === 'Box Breathing, every day, 5 minutes, for three weeks. Add it?', J(s));
    await type(q, 'yes'); ok(await q.evaluate(() => ritPlans().length === 1 && ritPlans()[0].at === null && !(CURP.id in JSON.parse(STORE.get('source.ritualsetup') || '{}'))), 'it is added, and the held answers are gone');
    await q.cx.close();
  }

  /* THE RING IS THE RECORD, 25 December. It counted the questions answered since
     the page opened, so an avatar that was finished rang again on a reload. The
     two first tests also hold the ring (tests/firsttests.js), so they are
     skipped here and what is left is the setup alone. */
  /* 28 December, his words: "the avatar builder, when that gets set up, should already tease out the starting rituals" */
  g('FROM THE ANSWERS TO A RITUAL · the point, then the ritual, then the release, each on a yes');
  {
    const two = async p => { await press(p, 'stcd-avatar'); await type(p, 'yes'); await type(p, BE); await type(p, 'yes');
      await type(p, 'I freeze when my boss raises his voice and my throat closes'); await type(p, 'yes'); return type(p, "that's all"); };
    const state = p => p.evaluate(() => ({ pairs: (CURP.avatar.pairs || []).map(x => [x.be, x.notbe, x.seat]), plans: ritPlans().map(x => x.steps),
      kept: validateProfile(JSON.parse(JSON.stringify(CURP))).errors || [] }));
    let p = await open(browser), s = await two(p), r = await state(p);
    ok(ENDS(s) && !r.pairs.length, 'the point is asked and not yet saved: ' + J([s, r.pairs]));
    s = await type(p, 'yes'); r = await state(p);
    ok(r.pairs.length === 1 && r.pairs[0][0] === BE && !!r.pairs[0][2], 'on the yes both are on a point, by the page\'s own writer: ' + J(r.pairs));
    ok(/^Saved\. Want a small ritual to practise it: .+ and .+, \d+ minutes\?$/.test(s) && !r.plans.length, 'and two practices are offered, nothing added: ' + J([s, r.plans]));
    s = await type(p, 'yes'); ok(/Which days, or every day\?$/.test(s), 'days are asked: ' + J(s));
    s = await type(p, 'every day'); ok(/What time/.test(s), 'then the time: ' + J(s));
    s = await type(p, 'seven in the morning'); r = await state(p);
    ok(/ and .+, every day at 7 in the morning, \d+ minutes, for three weeks\. Add it\?$/.test(s) && !r.plans.length, 'all of it is said back first: ' + J(s));
    s = await type(p, 'yes'); r = await state(p);
    ok(/^It's in your week\./.test(s) && r.plans.length === 1 && r.plans[0].length === 2, 'one ritual of two practices, on the yes: ' + J([s, r.plans]));
    ok(!r.kept.length, 'and the record loads again: ' + J(r.kept));
    ok(await p.evaluate(() => !RUN.open), 'no release starts by itself');
    if (/Open it\?$/.test(s)) { s = await type(p, 'no'); ok(await p.evaluate(() => !RUN.open), 'a no to the release starts nothing: ' + J(s)); }
    await p.cx.close();

    p = await open(browser); await two(p); s = await type(p, 'no'); r = await state(p);
    ok(/^Okay, not saved there\. Want a small ritual/.test(s) && !r.pairs.length, 'a no to the point saves no point, and the ritual can still be had: ' + J(s));
    s = await type(p, 'not now'); r = await state(p);
    ok(!r.plans.length && !r.pairs.length, 'not now is respected: ' + J(s));
    await p.cx.close();

    p = await open(browser); await two(p); await type(p, 'yes'); s = await type(p, 'skip'); r = await state(p);
    ok(s === 'Okay. We can pick this up later.' && !r.plans.length, 'skip leaves it: ' + J(s));
    await p.cx.close();
  }

  g('THE RING · finished stays finished, half finished still rings');
  {
    const p = await open(browser);
    const ring = q => q.evaluate(async () => { setTab(TAB.INTAKE); AV.sub = 'becoming'; AV.sig = ''; renderAvatar(); await new Promise(r => setTimeout(r, 300));
      const t = document.querySelector('#avrail [data-avtile="questions"]'), o = [document.getElementById('sumhello').dataset.avq || '', t.dataset.avq || '', document.body.classList.contains('avq-wait')];
      setTab(TAB.STORY); render(); return o; });
    const ON = J(['wait', 'wait', true]), OFF = J(['', '', false]);
    await p.evaluate(() => { FT_ORDER.forEach(k => ftAbandon(CURP.id, k)); });
    let r = J(await ring(p)); ok(r === ON, 'nothing set up, it rings: ' + r);
    await press(p, 'stcd-avatar'); await type(p, 'yes'); await type(p, BE); await type(p, 'yes'); await type(p, 'not now'); await p.close();
    const q = await open(browser, { cx: p.cx });
    r = J(await ring(q)); ok((await av(q))[2] === BE && r === ON, 'half set up and reloaded, it rings: ' + r);
    await begin(q, 'stcd-avatar'); await type(q, SHED); await type(q, 'yes');
    r = J(await ring(q)); ok(r === OFF, 'both people saved, it stops: ' + r); await q.close();
    const z = await open(browser, { cx: p.cx });
    r = J(await ring(z)); ok((await av(z))[4] === SHED && r === OFF, 'and after a reload it has not come back: ' + r);
    r = J(await z.evaluate(async () => { loadP(1); setTab(TAB.INTAKE); AV.sig = ''; renderAvatar(); await new Promise(f => setTimeout(f, 300)); return [document.getElementById('sumhello').dataset.avq || '', document.querySelector('#avrail [data-avtile="questions"]').dataset.avq || '', document.body.classList.contains('avq-wait')]; }));
    ok(r === OFF, 'a worked example cannot be set up, so it never rings: ' + r);
    ok(!p.errs.length && !q.errs.length && !z.errs.length, 'no page error: ' + J([p.errs, q.errs, z.errs]));
    await z.cx.close();
  }

  g('NOTHING ALONE · another ask, a refused save, a worked example');
  {
    const p = await open(browser);
    await begin(p, 'stcd-avatar');
    await p.evaluate(() => { HUB.set && hubTry('why do you want to know'); });
    /* CHANGED 31 December: a setup never loses its place */
    ok(await p.evaluate(() => !!HUB.set && !HUB.armed), 'a question back is answered, the setup waits, and it is never offered for saving');
    await type(p, 'set up a ritual');
    ok(await p.evaluate(() => hubTry('you know the thing from before I guess') && !hubSetNow().k && !!HUB.set && !ritPlans().length), 'a long sentence at a ritual question picks no practice, and the question waits');
    /* CHANGED 25 December: a blank avatar named by the model was answered "nothing queued". It is offered. */
    const g0 = await p.evaluate(() => { const was = CURP.avatar; CURP.avatar = avatarBlank(); HUB.armed = null; HUB.set = null; const r = hubWant('avatar-status', hubAbilities()); const o = [r && r.line, HUB.armed && HUB.armed.kind]; HUB.armed = null; CURP.avatar = was; return o; });
    ok(J(g0) === J(['Want to set up your avatar?', 'ask']), 'a blank avatar named by the model is offered, never "nothing": ' + J(g0));
    await p.evaluate(() => { CURP.avatar = Object.assign(avatarBlank(), { description: 'x', shedDescription: 'y' }); });
    const w = await p.evaluate(() => ['avatar-status', 'todays-ritual'].map(k => { HUB.armed = null; const r = hubWant(k, hubAbilities()); return [r && r.line, !!HUB.set, !!HUB.armed]; }));
    ok(w.every(x => x[0] && !/\?/.test(x[0]) && !x[1] && !x[2]), 'named by the model and not by the person, both are read and nothing is asked: ' + J(w));
    const o = await p.evaluate(() => { CURP.avatar = avatarBlank(); HUB.armed = null; const r = hubWant('set-up-avatar', hubAbilities()); return [r && r.line, HUB.armed && HUB.armed.kind]; });
    ok(J(o) === J(['Want to set up your avatar?', 'ask']), 'the setup itself is offered first: ' + J(o));
    ok((await type(p, 'yes')) === 'Who do you want to become?', 'and a yes starts it, with no second welcome');
    await type(p, 'stop');
    await press(p, 'stcd-avatar');
    let s = await type(p, 'what can you do'); ok(/avatar.+release.+ritual/.test(s), 'another ask in the middle is answered as itself: ' + J(s));
    await p.evaluate(() => { window.__p = pSave; pSave = function () { return false; }; window.__ss = saveState; saveState = function () { return { ok: false }; }; });
    /* CHANGED 31 December: the press resumes at the question, with no yes asked first */
    ok((await begin(p, 'stcd-avatar')) === 'Your avatar has nothing saved in it yet. Who do you want to become?', 'pressed a second time there is no second welcome');
    await type(p, BE); s = await type(p, 'yes');
    ok(s === 'That didn\'t save. Nothing changed.' && (await av(p))[2] === '' && await p.evaluate(() => MSG_LOG.some(m => m.kind === 'fail')), 'a refused save is said, held as a failure, and the record is as it was: ' + J([s, await av(p), await p.evaluate(() => MSG_LOG.slice(-3).map(m => [m.kind, m.msg]))]));
    await begin(p, 'stcd-ritual'); await type(p, 'box breathing daily at noon'); s = await type(p, 'yes');
    ok(s === 'That didn\'t save. Nothing changed.' && await p.evaluate(() => ritPlans().length === 0), 'the ritual the same: ' + J(s));
    await p.evaluate(() => { pSave = window.__p; saveState = window.__ss; });
    s = await begin(p, 'stcd-ritual'); ok(/Add it\?$/.test(s), 'and it is still there to try again: ' + J(s));
    await p.cx.close();
  }
  {
    const p = await open(browser);
    await p.evaluate(() => { S.who = 1; showOnly = function () { return true; }; });
    const s = [await press(p, 'stcd-avatar'), await press(p, 'stcd-ritual')];
    ok(s.every(x => x && !/Who are you|Who do you|Ready\?|Do you want|Start with|Add it/.test(x)), 'a worked example is read and never set up: ' + J(s));
    await p.cx.close();
  }

  g('RELEASE · the middle symbol is as it was');
  {
    const p = await open(browser); await p.evaluate(() => { qpgIds = function () { return [1, 2]; };
      /* CHANGED 31 December: an untried release asks first (tests/fivebuttons.js), so this walk is somebody who has finished one */
      rcptWrite(CURP, { id: 'release_setup_1', pid: CURP.id, t: new Date(Date.now() - 864e5).toISOString(), origin: 'quick', addr: [NODES[0].i], lines: 8, said: 8, put: 0, fresh: 8, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }); });
    const s = await press(p, 'stqrlaunch'); /* CHANGED 31 December: what is released is named and agreed to first */
    ok(/^Your last release .+What now\?$/.test(s) && await p.evaluate(() => !RUN.open), 'done before, it offers what to do and starts nothing: ' + J(s));
    await p.click('#fvband button:text-is("What weighs most")'); await p.waitForTimeout(400); const w = await last(p);
    ok(/(?:we\u2019re releasing|let that (?:one )?go)\?$/.test(w) && await p.evaluate(() => !RUN.open && HUB.armed.kind === 'relwhat'), 'it names what would be released, asks, and starts nothing: ' + J(w));
    await p.cx.close();
  }

  g('BY VOICE · the same walk, and the words are said back only in the keep question');
  {
    const p = await open(browser);
    const live = () => p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 25000 }).then(() => true, () => false);
    const say = async t => { /* twice with a gap: live once, before her question has started to play, is not yet listening for the answer */ await live(); await p.waitForTimeout(800); await live(); const k = await p.evaluate(() => window.__said.length); await p.evaluate(x => __mic.say(x), t); await p.waitForFunction(q => window.__said.length > q, k, { timeout: 20000 }).catch(() => {}); return last(p); };
    await p.evaluate(() => stMic()); await p.waitForFunction(() => ST_HUSH, null, { timeout: 15000 }).catch(() => {}); await live();
    let s = await press(p, 'stcd-avatar'); ok(s === AVASK, 'asked first: ' + J(s));
    s = await say('yes'); ok(s === 'Who do you want to become?', 'asked: ' + J(s));
    s = await say(BE); ok(s === '\u201c' + BE + '\u201d. Keep that as who you want to become?', 'heard: ' + J(s));
    s = await say('yes'); ok(s === 'Saved. What is holding you back?' && (await av(p))[2] === BE, 'saved on a spoken yes: ' + J(s));
    /* CHANGED 31 December: SeaQ says a few of their words back with the keep question, and nowhere else here. This
       overrides 24 December's "never spoken back" for that one line */
    ok((await p.evaluate(() => window.__said)).filter(x => x.indexOf('Someone calm') >= 0).every(x => /Keep that as who you want to become\?$/.test(x)), 'their words are said back in the keep question and in no other line');
    s = await say('set up a ritual'); s = await say('box breathing'); s = await say('every day'); s = await say('seven in the morning');
    ok(s === 'Box Breathing, every day at 7 in the morning, 5 minutes, for three weeks. Add it?', 'a time that came by voice is said back before it is saved: ' + J(s));
    s = await say('yes'); ok(/^It's in your week\./.test(s) && await p.evaluate(() => ritPlans().length === 1), 'and saved on the yes: ' + J(s));
    ok(await p.evaluate(() => !SRC_CHAT.some(x => x.w === 'me')) && !p.errs.length, 'none of it was filed as a story, no page error: ' + J(p.errs));
    await p.cx.close();
  }

  g('ON A PHONE · it fits');
  {
    const p = await open(browser, { w: 390, h: 844 }); await press(p, 'stcd-avatar'); await type(p, 'yes'); await type(p, 'Someone who is calm and steady and says the hard thing out loud even when the whole room goes quiet and nobody is on her side');
    const r = await p.evaluate(() => { const c = document.getElementById('hubline').getBoundingClientRect(); return [c.left, c.right, document.documentElement.scrollWidth, c.top, c.bottom, !!document.getElementById('hubyes')]; });
    ok(r[0] >= 0 && r[1] <= 390 && r[2] <= 391 && r[3] >= 0 && r[4] <= 844 && !r[5], 'the typing line is inside the screen and there is no card: ' + J(r));
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/setup-390.png' });
    await p.cx.close();
  }
};
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);
  try { await body(browser); } catch (e) { ok(false, 'the walk stopped: ' + String(e.message).split('\n')[0]); }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  fails.forEach(f => console.log('  - ' + f));
  process.exit(fails.length ? 1 : 0);
})();
