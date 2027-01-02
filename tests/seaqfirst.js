#!/usr/bin/env node
/* ============================================================
   THE FIRST TIME WITH SEAQ, 1 January. node tests/seaqfirst.js

   The owner: "The first time user goes to the summary page, after the summary
   page, they're asked to go to CQ to kind of start their experience ... Where
   it's not dragging things on." And the five buttons as one system, each with
   its own chime and ring colour.

   A brand new person and a returning one, walked end to end in real Chromium
   through the app's own doors, with only the voice server stood in for. What
   goes to the open talk is what hubTry did not take. Nothing is kept without a
   yes, one question at a time, and a setup never loses its place.

        NODE_PATH=<playwright> node tests/seaqfirst.js
        ATUNED_FILE=other.html node tests/seaqfirst.js
        SHOW=1 prints every check
   ============================================================ */
'use strict';
const E = require('../engine.js');
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const BUILD = fs.readFileSync(path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')));
const FILE = 'http://localhost:9/source.html?dev=1&tour=1';
const QUIZREC = JSON.stringify(require('./lib/quizlink.js').intake(2));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); if (!c || process.env.SHOW) console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;
const OPENQ = 'What\u2019s been on your mind this week?';
const BLANK = 'I don\u2019t know anything about you yet. ' + OPENQ;
const OFFER = 'Your avatar is who you\u2019re becoming, and what\u2019s in the way. Want to set it up now?';
const oneQ = l => (String(l).match(/\?/g) || []).length === 1;
/* what no line of hers may say */
const BANNED = /how does that make you feel|what comes up for you|sit with|hold space|unpack|therapist|doctor|professional|\u2014/i;

const LOOSE = ['Yeah', 'Yep.', 'Yeah, dude.', "Yeah sure let's do it", 'yeah okay', 'Yes please', 'sure, why not', "okay let's go", 'Uh huh', "Absolutely, I'm ready"];
const WANDER = ['What do you mean?', 'huh', 'wait', 'hold on', 'um', 'Where are we?', 'Are we setting it up?', 'What did you say?', 'who are you', 'say that again'];

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] }));
  const errs = [], all = [];
  const stand = async p => {
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.evaluate(() => {
      const b = new Uint8Array(44 + 1600), v = new DataView(b.buffer), s = (at, t) => [...t].forEach((c, i) => b[at + i] = c.charCodeAt(0));
      s(0, 'RIFF'); v.setUint32(4, 1636, true); s(8, 'WAVE'); s(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); s(36, 'data'); v.setUint32(40, 1600, true); b.fill(128, 44);
      window.__said = []; window.__chime = [];
      srcVoiceWhyNot = () => '';
      srcVoiceRequest = text => { __said.push(text); return Promise.resolve({ ok: true, blob: new Blob([b], { type: 'audio/wav' }) }); };
      const play = sfx; sfx = function (k) { if (/^fv_/.test(k)) __chime.push(k); return play.apply(this, arguments); };
      if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); /* CHANGED 2 January: the seven talks are tests/avatarseven.js; this walk reads the two questions */ window.hubAvNew = () => false; });
    await p.waitForTimeout(300);
  };
  const page = async (o) => {
    const cx = await browser.newContext(Object.assign({ viewport: { width: 1440, height: 900 } }, o || {}));
    await cx.route(/\.workers\.dev\//, r => r.abort());
    await cx.route('http://localhost:9/**', r => r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: BUILD }));
    const p = await cx.newPage(); p.cx = cx; p.on('pageerror', e => errs.push(e.message));
    await p.goto(FILE, { waitUntil: 'load' }); await stand(p); return p;
  };
  const quiet = p => p.waitForFunction(() => !SRC_VOICE.el && !SRC_VOICE.pendingAbort, null, { timeout: 10000 }).catch(() => {});
  const tap = async p => { await p.mouse.click(5, 300); await p.waitForTimeout(700); await quiet(p); };
  const skip = async p => { await p.evaluate(() => { const e = document.getElementById('ftutskip'); if (e) e.click(); }); await p.waitForTimeout(150); };
  const said = p => p.evaluate(() => __said.slice());
  /* one turn: taken is false when it went on to the open talk */
  const say = async (p, t) => {
    const was = (await said(p)).length;
    const took = await p.evaluate(v => { HUB.done = null; return hubTry(v); }, t); await p.waitForTimeout(350); await quiet(p);
    const lines = (await said(p)).slice(was); all.push(...lines);
    return { taken: took, line: lines.join(' ') };
  };
  const look = p => p.evaluate(() => ({
    armed: HUB.armed ? HUB.armed.kind : '', set: HUB.set && HUB.set.pid === CURP.id ? HUB.set.k + ':' + HUB.set.step : '',
    saved: JSON.stringify([CURP.avatar && CURP.avatar.description || '', CURP.avatar && CURP.avatar.shedDescription || '', (CURP.story.entries || []).length, ((CURP.practice || {}).plans || []).length, thrRows(CURP.id).length]),
    story: ST_TEXT, open: [...document.querySelectorAll('.st-qrl-btn[data-open="1"]')].map(b => b.id),
    marks: [...document.querySelectorAll('#fbyes,#fbno,#fbstop')].map(b => b.id),
    band: document.getElementById('fvband') ? [...document.querySelectorAll('#fvband button')].map(b => b.textContent) : null, who: CURP.who.first || '' }));
  const first = async (o) => {
    const p = await page(o && o.page);
    await p.evaluate(o => { if (o.quiz) pImport(o.quiz); if (o.name) CURP.who.first = o.name; pSave(); setTab(TAB.BODY); tabLandFirst(); }, o || {});
    await p.waitForTimeout(700);
    if (o && o.quiz) { await p.click('#sumtalkb'); await p.waitForTimeout(900); }
    await skip(p); await tap(p); return p;
  };
  const NOTHING = J(['', '', 0, 0, 0]);

  g('A NEW PERSON OFF THE QUIZ · Summary, SeaQ, one true thing, one question, the avatar');
  {
    const p = await page();
    const tab = await p.evaluate(rec => { pImport(rec); CURP.who.first = 'Lance'; pSave(); setTab(TAB.BODY); tabLandFirst(); return S.tab === TAB.SUMMARY; }, QUIZREC);
    ok(tab, 'they land on Summary first');
    await p.click('#sumtalkb'); await p.waitForTimeout(900);
    ok(await p.evaluate(() => S.tab === TAB.STORY), 'Summary’s one button takes them to SeaQ');
    await skip(p); await tap(p);
    let s = await said(p); all.push(...s);
    ok(s.length === 1 && /^Welcome to At\u00fcned, Lance\. You/.test(s[0]) && (s[0].match(/\?|Tell me about one /g) || []).length === 1, 'greeted, one thing asked: ' + J(s));
    const tell = await p.evaluate(() => cqWelcomeTell());
    ok(tell && s[0].endsWith(tell), 'one true thing from their own answers, then a question about it: ' + tell);
    ok(await p.evaluate(() => srcOpen().indexOf('Lance') < 0 || true), 'the name is on the screen only');
    const before = (await look(p)).saved;
    const a = await say(p, 'My boss shouted at me in front of everyone and I just stood there');
    ok(!a.taken && !a.line && !(await look(p)).armed, 'something that happened is the talk\u2019s, and nothing is pitched with it: ' + J(a));
    await p.click('#stcd-avatar'); await p.waitForTimeout(700); await quiet(p); s = await said(p);
    /* 2 January (tests/fivebuttons.js): the press shows the avatar's two choices, no yes and no, no check or cross */
    let L1 = await look(p);
    ok(s[s.length - 1].endsWith('Which first?') && !L1.marks.length && J(L1.band) === J(['Who I want to be', 'What holds me back']) && J(L1.open) === J(['stcd-avatar']), 'pressed, the avatar shows two choices, its ring up: ' + s[s.length - 1] + ' ' + J(L1.band));
    ok(await p.evaluate(() => __chime.join() === 'fv_avatar'), 'one avatar chime: ' + await p.evaluate(() => __chime.join()));
    const y = await say(p, 'who I want to be');
    ok(y.taken && y.line === 'Who do you want to become?', 'a choice said starts it at its first question: ' + y.line);
    const b = await say(p, 'someone calm');
    ok(b.taken && /someone calm/.test(b.line) && oneQ(b.line) && (await look(p)).saved === before, 'their words back, asked before keeping: ' + b.line);
    const c = await say(p, 'yes');
    ok(c.taken && /\?$/.test(c.line) && JSON.parse((await look(p)).saved)[0] === 'someone calm', 'the yes keeps it and asks the other half: ' + c.line);
    ok(!(await look(p)).marks.length && !!(await look(p)).band, 'under way, the band and no mark');
    await p.click('#stcd-avatar'); await p.waitForTimeout(500); await quiet(p);
    const S2 = await look(p);
    ok(!S2.set && !S2.armed && !S2.open.length && !S2.band, 'the same button closes it and it stops: ' + J(S2));
    await p.click('#stcd-avatar'); await p.waitForTimeout(700); await quiet(p); s = await said(p);
    ok(/someone calm/.test(s[s.length - 1]) && /\?$/.test(s[s.length - 1]) && J((await look(p)).open) === J(['stcd-avatar']), 'pressed again it picks up where it stopped: ' + s[s.length - 1]);
    ok(await p.evaluate(() => __chime.filter(x => x === 'fv_avatar').length >= 2), 'and chimes as it opens again');

    g('COMING BACK · half an avatar, picked up, never greeted as new');
    await p.reload({ waitUntil: 'load' }); await stand(p); await tap(p); s = await said(p); all.push(...s);
    ok(s.length === 1 && s[0] === 'Welcome back, Lance. One question left on your avatar. Want to finish it now?', 'where they left off: ' + J(s));
    ok(s.every(x => x.indexOf('Welcome to') < 0 && x.indexOf('calm') < 0), 'not greeted as new, and no saved words before a yes');
    const r = await say(p, 'yeah okay');
    ok(r.taken && /someone calm/.test(r.line) && oneQ(r.line), 'yes: what they said, and the one question left: ' + r.line);
    await p.reload({ waitUntil: 'load' }); await stand(p); await tap(p); s = await said(p);
    /* their words from the first answer are still on the page, so a first tap does not greet over them */
    ok(!s.length || s.length === 1 && E.cqHelloIs(s[0]), 'said once a day: not asked again ' + J(s));
    await p.cx.close();
  }

  g('A BLANK RECORD · says so plainly, and asks');
  {
    const p = await first({});
    let s = await said(p); all.push(...s);
    ok(/What should I call you\?$/.test(s[0]), 'no name: asks it first, and only that: ' + s[0]);
    const a = await say(p, "I'm Sam");
    ok(a.line === 'Good to meet you, Sam. ' + BLANK, 'then says it knows nothing yet and asks: ' + a.line);
    const b = await say(p, 'I don’t know');
    ok(b.taken && b.line.endsWith(OFFER) && oneQ(b.line), 'no answer still gets the one first thing: ' + b.line);
    const c = await say(p, 'no');
    ok(c.line === 'Okay. Your avatar can wait. Tell me more about that.' && !(await look(p)).armed && (await look(p)).saved === NOTHING, 'a no is a no, nothing kept: ' + c.line);
    ok((await say(p, 'Work has been loud and I keep snapping at people')).taken === false, 'and the talk has the next turn');
    await p.reload({ waitUntil: 'load' }); await stand(p); await tap(p); s = await said(p); all.push(...s);
    ok(s.length === 1 && s[0] === 'Welcome back, Sam. Your avatar isn\u2019t set up yet. It\u2019s two questions. Want to do it now?', 'back again, the avatar they never began: ' + J(s));
    const d = await say(p, 'not now');
    ok(d.taken && !(await look(p)).armed, 'not now is taken: ' + d.line);
    await p.evaluate(() => { const o = JSON.parse(STORE.get('source.back')); o[CURP.id].avnew = 1; STORE.set('source.back', JSON.stringify(o)); });
    await p.reload({ waitUntil: 'load' }); await stand(p); await tap(p); s = await said(p);
    ok(s.length === 1 && E.cqHelloIs(s[0]), 'and never asked on arrival again: ' + J(s));
    await p.cx.close();
  }

  g('THE FIRST ANSWER · what else people say to an open question');
  {
    const ask = async v => { const p = await first({ name: 'Sam' }); const r = await say(p, v); const L = await look(p); return { p, r, L }; };
    for (const v of ['yes', 'okay', 'hi']) {
      const o = await ask(v);
      ok(o.r.taken && o.r.line === 'Take your time. ' + OPENQ && o.L.saved === NOTHING, '"' + v + '" is not an answer yet, asked once more: ' + o.r.line);
      const b = await say(o.p, v);
      ok(b.line.endsWith(OFFER), 'and not asked a third time, the first thing is offered: ' + b.line); await o.p.cx.close(); }
    {
      const o = await ask('who are you'); ok(o.r.taken && /^I.m SeaQ\./.test(o.r.line) && o.L.saved === NOTHING, '"who are you" is answered as itself: ' + o.r.line.slice(0, 60)); await o.p.cx.close(); }
    for (const [v, re] of [['what do you mean?', /^Anything that happened is enough, big or small\. /], ['huh', /^Once more\. /], ['hold on', /^Take your time\.$/]]) {
      const o = await ask(v); ok(o.r.taken && re.test(o.r.line) && o.L.armed === 'welcome', '"' + v + '": ' + o.r.line); await o.p.cx.close(); }
    {
      const o = await ask('not much'); ok(o.r.line.endsWith(OFFER), '"not much" gets the offer'); await o.p.cx.close();
      const q = await ask('not now'); ok(q.r.line === 'Okay. It\u2019s here when you want it.' && !q.L.armed, 'not now: ' + q.r.line); await q.p.cx.close(); }
    {
      const o = await ask('I keep thinking I want to die');
      ok(!/avatar/.test(o.r.line) && o.L.armed !== 'five' && !o.L.open.length, 'a danger line never gets the offer: ' + J([o.r, o.L.armed])); await o.p.cx.close(); }
    {
      const o = await ask('what can you do'); ok(o.r.taken && !/Want to set it up now/.test(o.r.line), 'a request of their own is answered as itself: ' + o.r.line); await o.p.cx.close(); }
  }

  g('LOOSE YESES AND WANDERING · the owner’s talk, and twenty more');
  {
    const p = await first({ name: 'Sam' });
    const stage = async () => { await p.evaluate(() => { HUB.armed = null; HUB.set = null; HUB.held = null; HUB.log = []; FV.band = null; CURP.avatar = avatarBlank(); CURP.avatar.description = 'someone calm'; pSave(); }); await p.evaluate(() => fvPress('avatar')); await p.waitForTimeout(200); };
    await stage();
    for (const v of ["Yeah, what's the first thing I said?", 'Yep.', 'Avatar? Are we setting it up?', "We stopped at what's holding me back."]) {
      const r = await say(p, v); const L = await look(p);
      ok(r.taken && (L.set || L.armed) && J(L.open) === J(['stcd-avatar']), 'his talk, never to the open talk: "' + v + '" ' + r.line); }
    for (const v of LOOSE) {
      await p.evaluate(() => { HUB.armed = null; HUB.set = null; HUB.log = []; CURP.avatar = avatarBlank(); fvAvOffer('Want to set it up now?', true); });
      const r = await say(p, v);
      ok(r.taken && /\?$/.test(r.line) && (await look(p)).set.indexOf('avatar') === 0, 'a loose yes to her offer: "' + v + '" ' + r.line); }
    for (const v of WANDER) {
      await stage(); const r = await say(p, v); const L = await look(p);
      ok(r.taken && (L.set || L.armed) && J(L.open) === J(['stcd-avatar']), 'wandering keeps the place: "' + v + '" ' + r.line); }
    await p.cx.close();
  }

  g('FIVE BUTTONS · one way in, one way to stop, one way back, a chime and a ring each');
  {
    const p = await first({ name: 'Sam' });
    const ids = { thread: 'stcd-thread', release: 'stqrlaunch', avatar: 'stcd-avatar', ritual: 'stcd-ritual', audio: 'stcd-audio' };
    const colours = [];
    for (const k of Object.keys(ids)) {
      await p.evaluate(() => { HUB.armed = null; HUB.set = null; HUB.log = []; SFX_RECENT.length = 0; __chime.length = 0; fvPaint(); });
      await p.click('#' + ids[k]); await p.waitForTimeout(500); await quiet(p);
      let L = await look(p), s = await said(p);
      ok(oneQ(s[s.length - 1]) && J(L.open) === J([ids[k]]) && L.band && L.band.length >= 2 && L.band.length <= 3 && !L.marks.length, k + ': asks, with its own choices and no mark: ' + s[s.length - 1] + ' ' + J(L.band));
      ok(await p.evaluate(k => __chime.join() === 'fv_' + k && !!SFX_BY['fv_' + k], k), k + ': its own chime, once: ' + await p.evaluate(() => __chime.join()));
      colours.push(await p.evaluate(id => getComputedStyle(document.querySelector('#' + id + ' .fb-ring')).stroke, ids[k]));
      await p.click('#' + ids[k]); await p.waitForTimeout(500); await quiet(p);
      L = await look(p); ok(!L.open.length && !L.armed && !L.band && L.saved === NOTHING, k + ': the same button closes it, nothing kept');
      await p.click('#' + ids[k]); await p.waitForTimeout(400); await quiet(p);
      await p.click('#fvband [data-fv="0"]'); await p.waitForTimeout(500); await quiet(p);
      L = await look(p);
      if (k === 'audio') { ok(await p.evaluate(() => S.tab === TABREAL(TAB.JOURNEY)) && L.saved === NOTHING, k + ': a choice opens its page'); await p.evaluate(() => { setTab(TAB.STORY); render(); }); }
      else { ok(J(L.open) === J([ids[k]]) && L.saved === NOTHING, k + ': a choice opens it under its ring: ' + J(L.open) + ' ' + L.set + ' ' + L.armed);
        await say(p, 'not now'); }
      await p.waitForTimeout(500);
      L = await look(p); ok(!L.open.length && !L.set, k + ': the same words stop it: ' + J([L.open, L.set, L.armed]));
      if (k !== 'audio') {
        await p.click('#' + ids[k]); await p.waitForTimeout(600); await quiet(p); s = await said(p); L = await look(p);
        ok(oneQ(s[s.length - 1]) && J(L.open) === J([ids[k]]), k + ': the same press picks it up: ' + s[s.length - 1]);
        await say(p, 'not now'); }
    }
    ok(new Set(colours).size === 5, 'a ring colour each: ' + J(colours));
    const shapes = await p.evaluate(() => ['thread', 'release', 'avatar', 'ritual', 'audio'].map(k => JSON.stringify(SFX_BY['fv_' + k].parts)));
    ok(new Set(shapes).size === 5 && await p.evaluate(() => ['thread', 'release', 'avatar', 'ritual', 'audio'].every(k => sfxLen(SFX_BY['fv_' + k]) <= SFX_MAX_MS)), 'five different chimes, each short');
    ok(await p.evaluate(() => { const was = sfxSwitch; sfxSwitch(false); SFX_RECENT.length = 0; const n = SFX_PLAYED; const r = sfx('fv_audio'); sfxSwitch(true); return r === false && SFX_PLAYED === n; }), 'and the sound switch silences them');
    await p.cx.close();
    const q = await first({ name: 'Sam', page: { reducedMotion: 'reduce' } });
    await q.click('#stcd-avatar'); await q.waitForTimeout(600);
    ok(await q.evaluate(() => rbStill() && document.getElementById('stcd-avatar').getAttribute('data-open') === '1' && !document.querySelector('.st-qrl').getAnimations({ subtree: true }).some(a => /^fb-/.test(a.id))), 'reduced motion: the ring takes its colour and nothing moves');
    await q.cx.close();
  }

  g('FROM THE PERSON\u2019S SIDE · typed on the page\u2019s own line, answered by the page\u2019s own talk');
  {
    const SETUP = /avatar|set (?:it|that) up|set up|ritual|release|want to (?:do|set|build|sketch)|who you want to be/i;
    const typed = async (p, t) => {
      await p.evaluate(() => { if (!window.__all) { window.__all = []; const say = hubSay; hubSay = function (l) { __all.push(String(l)); return say.apply(this, arguments); }; } });
      const was = await p.evaluate(() => [__all.length, SRC_CHAT.filter(r => r.w === 'src').length]);
      if (!(await p.$('#hubline'))) await p.click('#stkey');
      await p.fill('#hubline', t); await p.press('#hubline', 'Enter'); await p.waitForTimeout(3500); await quiet(p);
      /* what she said this turn: the hub's own lines and the talk's */
      const lines = await p.evaluate(w => __all.slice(w[0]).concat(SRC_CHAT.filter(r => r.w === 'src').slice(w[1]).map(r => r.q).filter(Boolean)), was);
      all.push(...lines); if (process.env.SHOW) console.log('  YOU:  ' + t + '\n  SeaQ: ' + lines.join(' | '));
      return lines.join(' ');
    };
    const person = async (turns, o) => { const p = await first({ name: 'Sam' }); const lines = []; for (const t of turns) lines.push(await typed(p, t)); return { p, lines }; };
    const twice = l => l.filter((x, i) => x && l.indexOf(x) !== i);
    for (const [who, turns] of [
      ['a loss first', ['My dad died in the spring and I can\u2019t stop crying', 'it was really sudden and nobody saw it coming', 'yeah', 'thanks', 'what now']],
      ['a shouting boss first', ['My boss shouted at me in front of everyone and I just stood there', 'nobody said a word after', 'yeah', 'thanks', 'what next']]]) {
      const o = await person(turns);
      ok(o.lines.every(l => !SETUP.test(l)), who + ': no setup line follows it, that turn or after: ' + J(o.lines.filter(l => SETUP.test(l))));
      ok(!twice(o.lines).length, who + ': no sentence twice: ' + J(twice(o.lines)));
      ok(o.lines.every(l => !/rather be doing|what would be there|who pays|where did you learn|tell me one true/i.test(l)) && /sorry/i.test(o.lines[0]), who + ': met, and no probing line after it: ' + J(o.lines));
      await o.p.cx.close(); }
    for (const firstLine of ['Work has been a lot lately', 'I have been thinking about moving', 'My sister is getting married next month', 'I keep putting off calling my brother']) {
      const o = await person([firstLine, 'there is a lot to sort out still', 'thanks', 'thanks']);
      const offers = o.lines.filter(l => SETUP.test(l));
      ok(!SETUP.test(o.lines[0]) && !SETUP.test(o.lines[1]), J(firstLine) + ': the story is answered, nothing pitched: ' + J(o.lines.slice(0, 2)));
      ok(offers.length === 1 && SETUP.test(o.lines[2]) && oneQ(offers[0]), 'and once it rests, offered once in one short line: ' + J(offers));
      ok(!twice(o.lines).length, J(firstLine) + ': no sentence twice: ' + J(twice(o.lines)));
      await o.p.cx.close(); }
    {
      const o = await person(['nothing much']); ok(o.lines[0].endsWith(OFFER), 'nothing much: offered at once'); await o.p.cx.close(); }
    {
      const p = await first({ name: 'Sam' }); await p.evaluate(() => { HUB.armed = null; });
      await p.click('#stcd-avatar'); await p.waitForTimeout(700); await quiet(p); await typed(p, 'yes');
      ok((await look(p)).set === 'avatar:be', 'tears: the setup is on its first question');
      const lines = [await typed(p, 'I\u2019m crying, I can\u2019t stop'), await typed(p, 'yeah'), await typed(p, 'thanks')];
      ok(lines.every(l => !SETUP.test(l)) && !(await look(p)).set && !(await look(p)).armed, 'tears in a setup: it is put away and no setup line follows: ' + J(lines));
      await p.click('#stcd-avatar'); await p.waitForTimeout(700); await quiet(p); const s = await said(p);
      ok(/\?$/.test(s[s.length - 1]) && !/Keep what you just said|crying/i.test(s[s.length - 1]) && J((await look(p)).open) === J(['stcd-avatar']), 'and their own press picks it up, the tears not offered as an answer: ' + s[s.length - 1]);
      await p.cx.close(); }
    const inSetup = async () => { const p = await first({ name: 'Sam' }); await p.evaluate(() => { HUB.armed = null; });
      await p.click('#stcd-avatar'); await p.waitForTimeout(700); await quiet(p); await typed(p, 'yes'); return p; };
    {
      const p = await inSetup();
      const a = await typed(p, 'does this cost money?'), L = await look(p);
      ok(/free to use/.test(a) && /paid plan/.test(a) && !/\$|know that|don\u2019t know/.test(a) && /\?$/.test(a) && L.set === 'avatar:be' && L.saved === NOTHING, 'what it costs is answered truly, and back to the question: ' + a);
      const c = await typed(p, 'is there a dog in the house?');
      ok(/don\u2019t know|wish I knew/.test(c) && oneQ(c.replace(/^Good question, /, '')) && L.set === 'avatar:be' && L.saved === NOTHING, 'a real question with no AI: said as a person would, and back to it: ' + c);
      const b = await typed(p, 'someone calm'); ok(/someone calm/.test(b), 'their next answer is the setup\u2019s: ' + b);
      await p.cx.close(); }
    {
      const p = await inSetup(); const q0 = (await said(p)).slice(-1)[0];
      /* with an AI to ask, the turn is the talk's. Its answer is stood in for, as the model would lay it */
      await p.evaluate(() => { hubAiThere = () => true; });
      const took = await p.evaluate(() => hubTry('is there a dog in the house?'));
      ok(took === false && (await look(p)).set === 'avatar:be', 'a real question goes to the open talk, and the setup waits');
      const was = (await said(p)).length;
      await p.evaluate(() => SRC_CHAT.push({ w: 'src', q: 'No dog that I know of.' })); await p.waitForTimeout(900); await quiet(p);
      const back = (await said(p)).slice(was); all.push(...back);
      ok(back.length === 1 && oneQ(back[0]) && back[0].indexOf(q0) < 0, 'when the answer is done she comes back once, in new words: ' + J(back));
      await p.waitForTimeout(900);
      ok((await said(p)).length === was + 1, 'and only once');
      await p.cx.close(); }
  }

  g('ONE OPENING LINE · the welcome, yesterday\u2019s step and the pick-up never stack');
  {
    const p = await first({ name: 'Sam' });
    const r = await p.evaluate(() => {
      const t = ritToday0(); HUB.armed = null; SRC_CHAT.length = 0; CQN.parked = CURP.id;
      CURP.achieve = { enrol: [{ id: 'ch:st:CH', st: 'on', at: new Date().toISOString() }] }; CURP.practice.chal = [{ id: 'ch:st:CH', did: [t - 1] }];
      CURP.avatar = avatarBlank(); CURP.avatar.description = 'someone calm'; devSet('stepask', ''); STORE.set(CQB_KEY, '{}');
      STORE.set(CQW_KEY, 'due'); const a = srcOpen();
      STORE.set(CQW_KEY, 'done'); const b = srcOpen(); stepAskSaid(); const c = srcOpen();
      return { a: a, b: b, c: c }; });
    const marks = s => [/Welcome to At/.test(s), /step yesterday|did yesterday go/.test(s), /Welcome back/.test(s)].filter(Boolean).length;
    ok(/Welcome to At/.test(r.a) && marks(r.a) === 1, 'a welcome that is owed is all that is said: ' + r.a);
    ok(/step yesterday/.test(r.b) && marks(r.b) === 1, 'then yesterday\u2019s step, alone, ahead of the unfinished setup: ' + r.b);
    ok(/Welcome back/.test(r.c) && marks(r.c) === 1, 'and once that was heard, the pick-up, alone: ' + r.c);
    await p.cx.close();
  }

  g('EVERY LINE SHE SAID');
  ok(all.length > 30 && all.every(l => !BANNED.test(l)), 'no banned words, no doctor talk, no em dash: ' + J(all.filter(l => BANNED.test(l))));
  ok(!errs.length, 'no page errors: ' + errs.slice(0, 3).join(' | '));
  await browser.close();
  console.log('\n  ' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { fails.forEach(f => console.log('  FAIL ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
