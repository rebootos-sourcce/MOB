#!/usr/bin/env node
/* ============================================================
   CQ WELCOMES A FIRST ARRIVAL, ONCE. node tests/cqwelcome.js

   The owner, 28 December (DECISIONS.md): "Welcome to Attuned. The name of the
   user. You've taken a big step ... I'm CQ, your guide." Real Chromium at
   1600 and 390, the real landing (tabLandFirst), the real speech door, with
   only the voice server stood in for: what was asked of it is what is read.

        NODE_PATH=<playwright> node tests/cqwelcome.js
   ============================================================ */
'use strict';
const E = require('../engine.js');
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const BUILD = fs.readFileSync(path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')));
const FILE = 'http://localhost:9/source.html?dev=1&tour=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const BODY = '. You\u2019ve taken a big step into seeing what\u2019s been secretly running you. I\u2019m SeaQ, your guide. Together we\u2019ll find the stories running your life, name them, and see how they work across your whole system.';
const HI = name => 'Welcome to At\u00fcned' + (name ? ', ' + name : '') + BODY;
/* CHANGED 1 January, the owner: "she greets them ... asks one question, and from the answer leads to one first
   thing". The welcome ends on one open question, and the avatar is offered after the answer (tests/seaqfirst.js) */
const PICK = 'I don\u2019t know anything about you yet. What\u2019s been on your mind this week?';
/* a finished quiz with one law low, as the quiz saves it */
const QUIZREC = JSON.stringify(require('./lib/quizlink.js').intake(2));
const STORY = 'Tell me one true story. Something that happened.', LATER = 'Okay. It\u2019s here when you want it.';

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] }));
  const errs = [];
  for (const W of [1600, 390]) {
    console.log('\n=== at ' + W + ' ===');
    const page = async () => {
      const cx = await browser.newContext({ viewport: { width: W, height: W === 390 ? 844 : 1000 } });
      await cx.route(/\.workers\.dev\//, r => r.abort());
      await cx.route('http://localhost:9/**', r => r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: BUILD }));
      const p = await cx.newPage(); p.cx = cx; p.on('pageerror', e => errs.push(e.message));
      await p.goto(FILE, { waitUntil: 'load' }); await stand(p); return p;
    };
    /* the voice server: a fifth of a second of silence, and what it was asked */
    const stand = async p => {
      await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
      await p.evaluate(() => {
        const b = new Uint8Array(44 + 1600), v = new DataView(b.buffer), s = (at, t) => [...t].forEach((c, i) => b[at + i] = c.charCodeAt(0));
        s(0, 'RIFF'); v.setUint32(4, 1636, true); s(8, 'WAVE'); s(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); s(36, 'data'); v.setUint32(40, 1600, true); b.fill(128, 44);
        window.__said = []; window.__voice = [];
        /* CHANGED 2 January: a first setup is now the seven talks (tests/avatarseven.js); this walk reads the two questions */
        window.hubAvNew = () => false;
        srcVoiceWhyNot = () => '';
        srcVoiceRequest = (text, style) => { __said.push({ text, style }); __voice.push(authVoiceText(text)); return Promise.resolve({ ok: true, blob: new Blob([b], { type: 'audio/wav' }) }); };
        if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); });
      await p.waitForTimeout(300);
    };
    const arrive = async (o) => { const p = await page();
      await p.evaluate(o => { if (o.name) { CURP.who.first = o.name; pSave(); } if (o.story) CURP.story.entries.push({ t: 'a day', d: new Date().toISOString() }); if (o.landed) STORE.set('source.landed', '1');
        setTab(TAB.BODY); tabLandFirst(); if (o.landed) setTab(TAB.STORY); }, o || {});
      await p.waitForTimeout(900); return p; };
    const quiet = p => p.waitForFunction(() => !SRC_VOICE.el && !SRC_VOICE.pendingAbort, null, { timeout: 10000 }).catch(() => {});
    const tap = async p => { await p.mouse.click(5, 300); await p.waitForTimeout(900); await quiet(p); };
    const skip = async p => { await p.evaluate(() => { const e = document.getElementById('ftutskip'); if (e) e.click(); }); await p.waitForTimeout(200); };
    const said = p => p.evaluate(() => __said.map(x => x.text));
    const say = async (p, t) => { const took = await p.evaluate(v => hubTry(v), t); await p.waitForTimeout(700); await quiet(p); return took; };
    const kept = p => p.evaluate(() => JSON.stringify([CURP.avatar || null, (CURP.story.entries || []).length]));

    /* a name CQ knows */
    let p = await arrive({ name: 'Lance' });
    ok(await p.evaluate(() => !!document.getElementById('ftut')), 'the three step card is up');
    await tap(p);
    ok((await said(p)).length === 0, 'the hello says nothing over the card');
    await skip(p);
    ok((await said(p)).length === 0, 'closing the card says nothing');
    const before = await kept(p);
    await tap(p);
    let s = await p.evaluate(() => __said.slice());
    const want = HI('Lance') + ' ' + PICK;
    ok(s.length === 1 && s[0].text === want, 'the first tap after it says the welcome, with the name: ' + JSON.stringify(s));
    ok(s[0] && s[0].style === 'peer_reflect', 'delivery ' + (s[0] && s[0].style));
    ok(await p.evaluate(a => a.every(t => srcVetLine(t, { kind: 'friend' }).ok), [HI('Lance'), PICK]), 'his welcome and the first question each pass the friend check');
    ok(await p.evaluate(t => __voice[0] === t, HI('') + ' ' + PICK), 'the voice never gets the name: ' + await p.evaluate(() => __voice[0]));
    ok(await p.evaluate(() => { const c = document.getElementById('hubcard'); return !c || c.hidden; }), 'nothing pops up on the screen for the question');
    ok(await p.evaluate(() => { const y = e => document.querySelector(e).getBoundingClientRect(), f = y('#srcface'), ids = ['#stcd-avatar', '#stqrlaunch', '#stcd-ritual'].map(y);
      return ids.every(r => r.top >= f.bottom - 1 && r.bottom <= innerHeight) && ids[0].left < ids[1].left && ids[1].left < ids[2].left; }), 'the setup buttons are on the screen, under the lens');
    await tap(p);
    ok((await said(p)).length === 1, 'once: another tap says nothing');
    ok(await say(p, 'yes') === true, 'a yes to an open question is held, not taken for an answer');
    s = await said(p);
    ok(s[s.length - 1] === 'Take your time. What\u2019s been on your mind this week?', 'asked once more: ' + s[s.length - 1]);
    ok(await kept(p) === before, 'nothing is saved by it');
    await p.reload({ waitUntil: 'load' }); await stand(p); await skip(p); await tap(p);
    s = await said(p);
    /* CHANGED 1 January: "somebody coming back picks up where they left off and is not greeted as new" */
    ok(s.length === 1 && s[0] === 'Welcome back, Lance. Your avatar isn\u2019t set up yet. It\u2019s two questions. Want to do it now?', 'after a reload, the avatar they never began, and no welcome twice: ' + JSON.stringify(s));
    await p.cx.close();

    /* the three answers, said */
    for (const [said1, back] of [['not now', LATER], ['no thanks', LATER], ['talk', STORY], ['my story', STORY], ['start my story', STORY], ['set up', null], ['set up my avatar', null]]) {
      p = await arrive({ name: 'Lance' }); await skip(p); await tap(p);
      const b2 = await kept(p);
      ok(await say(p, said1) === true, '"' + said1 + '" is understood'); s = await said(p);
      ok((back ? s[s.length - 1] === back : /^Welcome to setting up your avatar\./.test(s[s.length - 1])) && await kept(p) === b2, 'and answered, nothing saved: ' + s[s.length - 1].slice(0, 60));
      await p.cx.close(); }

    /* pressed: the person starts the setup and is not asked a second time */
    p = await arrive({ name: 'Lance' }); await skip(p); await tap(p);
    await p.click('#stcd-avatar'); await p.waitForTimeout(900); await quiet(p); s = await said(p);
    /* CHANGED 31 December (tests/fivebuttons.js): the press is the yes, and the long welcome waits for "what is this" */
    /* 2 January: the press shows the avatar's two choices, and the one they pick asks its question */
    ok(s[s.length - 1] === 'Your avatar is who you want to be. Two answers build it. Which first?', 'the person button after the offer opens the avatar: ' + s[s.length - 1].slice(0, 60));
    await p.click('#fvband button:text-is("Who I want to be")'); await p.waitForTimeout(900); await quiet(p); s = await said(p);
    ok(s[s.length - 1] === 'Who do you want to become?', 'and its first choice starts the setup: ' + s[s.length - 1].slice(0, 60));
    await p.cx.close();

    /* anything else is their story */
    p = await arrive({ name: 'Lance' }); await skip(p); await tap(p);
    ok(await say(p, 'My boss shouted at me in front of everyone today') === false, 'a story told instead goes on to the talk');
    ok(await p.evaluate(() => !HUB.armed && !HUB.set), 'with no offer left waiting over it');
    ok(!/avatar|set it up/i.test((await said(p)).slice(-1)[0]), 'and no setup pitched on it');
    await p.cx.close();

    /* no name */
    p = await arrive({}); await skip(p); await tap(p); s = await said(p);
    ok(s.length === 1 && s[0] === HI('') + ' What should I call you?', 'no name: the welcome asks what to call them: ' + JSON.stringify(s));
    ok(await say(p, "I'm Lance") === true, 'the answer is read as the name');
    s = await said(p);
    ok(await p.evaluate(() => CURP.who.first) === 'Lance' && s[s.length - 1] === 'Good to meet you, Lance. ' + PICK, 'the name is kept and the first question asked: ' + s[s.length - 1]);
    await say(p, 'set up'); s = await said(p);
    ok(/^Welcome to setting up your avatar\./.test(s[s.length - 1]), 'asked for, the setup begins: ' + s[s.length - 1]);
    await p.cx.close();

    p = await arrive({}); await skip(p); await tap(p);
    await say(p, 'no thanks'); s = await said(p);
    ok(!(await p.evaluate(() => CURP.who.first)) && s[s.length - 1] === 'That\u2019s fine. ' + PICK, 'a no to the name keeps none and moves on: ' + s[s.length - 1]);
    await p.cx.close();

    /* after the questions: the welcome ends on the lowest law, in the Summary's words, and the talk takes the answer */
    p = await page();
    const tell = await p.evaluate(rec => { pImport(rec); rec = CURP.intake; CURP.who.first = 'Lance'; pSave(); setTab(TAB.BODY); tabLandFirst(); return { tab: S.tab === TAB.SUMMARY, t: cqWelcomeTell(), f: qzFull(rec.reads).first, all: SINAMES.map(n => { const q = qzFull; qzFull = r => Object.assign(q(r), { first: n, low: { names: [n] } }); const t = cqWelcomeTell(); qzFull = q; return [n, t, srcVetLine(t.slice(t.indexOf('Tell me about')), { kind: 'friend' }).ok, t.indexOf(QZ2_LIGHT[n][1]) < 0]; }) }; }, QUIZREC);
    ok(tell.tab, 'answers from the quiz land on Summary first');
    ok(/^Tell me about one recent .*, and we\u2019ll start there\.$/.test(tell.t), tell.f + ': ' + tell.t);
    ok(tell.all.every(x => x[2] && x[3] && x[1].length > 40 && !/undefined/.test(x[1])), 'and all ' + tell.all.length + ' laws ask for one time without reading their answer back, in a line that passes the friend check: ' + JSON.stringify(tell.all.filter(x => !x[2] || !x[3])));
    await p.click('#tdymore-b'); await p.click('#sumbody [data-sumdo]'); await p.waitForTimeout(1500); await skip(p); await tap(p); s = await said(p);
    ok(s.length === 1 && s[0] === HI('Lance') + ' ' + tell.t, 'the Summary button, then the first tap on Story, says it: ' + JSON.stringify(s));
    ok(s[0].split(/\s+/).length <= 55, 'and the whole of it is about 20 seconds said, not half a minute: ' + s[0].split(/\s+/).length + ' words');
    await say(p, 'yes'); s = await said(p);
    ok(!/avatar/i.test(s[s.length - 1]) && /Tell me about one /.test(s[s.length - 1]), 'and a yes starts no avatar setup behind it: ' + s[s.length - 1]);
    await p.cx.close();

    /* who is never welcomed */
    for (const [o, who] of [[{ name: 'Lance', landed: true }, 'a returning person'], [{ name: 'Lance', story: true }, 'a record that holds a story']]) {
      p = await arrive(o); await skip(p); await tap(p); s = await said(p);
      ok(s.every(x => x.indexOf('Welcome') < 0) && await p.evaluate(() => srcOpen().indexOf('Welcome') < 0), who + ' gets the usual opener: ' + JSON.stringify(s));
      await p.cx.close(); }
    p = await page();
    ok(await p.evaluate(() => { const was = showOnly; showOnly = () => true; setTab(TAB.BODY); tabLandFirst(); const due = STORE.get('source.welcome'), l = cqWelcomeLine(); showOnly = was; return !due && !l; }), 'a worked example is never welcomed');
    await p.cx.close();
  }
  ok(!errs.length, 'no page errors: ' + errs.slice(0, 3).join(' | '));
  await browser.close();
  console.log('\n  ' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
