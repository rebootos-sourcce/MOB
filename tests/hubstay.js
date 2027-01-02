#!/usr/bin/env node
/* ============================================================
   THE SETUP KEEPS ITS PLACE, 31 December. node tests/hubstay.js

   The owner's own talk with SeaQ on the avatar, in order, and then twenty loose
   ways to say yes and twenty ways to wander off, at each of the four setups,
   on a blank person and on one carrying stories and charge. A turn taken here
   never reaches the open talk (hubTake answers true), the setup is still the
   one waiting, nothing is saved without a yes, and no line is said twice
   running.

        NODE_PATH=<playwright> node tests/hubstay.js
        ATUNED_FILE=other.html node tests/hubstay.js
        SHOW=1 prints his talk line by line
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); if (!c || process.env.SHOW) console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;

const YES = ['Yeah', 'Yep.', 'Yeah, dude.', "Yeah sure let's do it", 'yeah okay', 'Yes please', 'sure, why not', "okay let's go", 'Uh huh', "Absolutely, I'm ready",
  'yeah go for it man', 'Yep, pick it up', 'ok do it', 'yes I would love to', 'for sure', 'alright then', "yeah that's right", 'mhm', 'please do', 'sounds good',
  'yeah lets do this', 'Yeah, I guess so', 'hell yeah', 'yup, set it up'];
const WANDER = ['What do you mean?', 'huh', 'wait', 'hold on', 'um', 'Where are we?', 'Are we setting it up?', 'What did you say?', 'why do you ask', 'who are you',
  'Oh my God, dude.', 'Jesus Christ.', 'Where are you?', 'How long is this going to take?', 'Sorry, I got mixed up. What were you telling me about?',
  'What happened right after you said it?', 'You asked what the first thing you said was.', 'can you hear me', 'this is stupid', 'dude', 'say that again',
  "Hold on. We stopped at what's holding.", 'are you listening', 'does this cost money?'];
const HIS = ["Yeah, what's the first thing I said?", 'Yep.', 'What do you mean?', 'What is my avatar first thing?', 'Avatar? Are we setting it up?', 'Yeah, dude.', "We stopped at what's holding me back."];

(async () => {
  g('THE WORDS · what a turn is');
  {
    const E = require('../engine.js');
    YES.forEach(s => { const y = E.hubSetYes(s); ok(y && !y.rest, 'a yes and nothing else: ' + J(s) + ' ' + J(y)); });
    ['yeah but not today', "okay I don't want to", 'no', 'not now', 'someone calm', 'I give up too fast'].forEach(s => ok(E.hubSetYes(s) === null, 'not a yes: ' + J(s)));
    const q = E.hubSetYes("Yeah, what's the first thing I said?"); ok(q && q.q === true, 'a yes and a question: ' + J(q));
    ['someone calm', 'I give up too fast', 'My dad. I freeze when he calls.', 'who I was before the job'].forEach(s => ok(E.hubSetKind(s) === '' && !E.hubSetNope(s), 'an answer is left alone: ' + J(s) + ' ' + J(E.hubSetKind(s))));
    ['no', 'nah dude'].forEach(s => ok(E.hubSetNope(s) === 'no', 'a no: ' + J(s)));
    ['stop', 'not now', 'never mind', "I don't want to", 'forget it'].forEach(s => ok(E.hubSetNope(s) === 'stop', 'a stop: ' + J(s)));
  }

  const browser = guardBrowser(await chromium.launch());
  const cx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await cx.route(/\.workers\.dev\//, r => r.abort());
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load', timeout: 180000 });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof LOGIN !== 'undefined' && LOGIN.open) loginClose(); if (typeof OB !== 'undefined' && OB.open) obClose();
    /* CHANGED 2 January: a first setup is now the seven talks (tests/avatarseven.js); these walks read the two questions */
    window.hubAvNew = () => false;
    window.__said = []; window.__held = []; const say = hubSay;
    hubSay = function (l) { __said.push(String(l)); return say.apply(this, arguments); };
    const ok = srcLineOk; srcLineOk = function (l, c) { const r = ok(l, c); if (!r && c && c.kind === 'reading') __held.push(l); return r; };
    window.__n = 0;
    /* a new person each time: blank, or carrying stories and the charge of the heaviest on the roster */
    window.__fresh = loaded => {
      if (RUN.open) relClose();
      let q = blankProfile('full');
      if (loaded) { loadP(8); q = JSON.parse(JSON.stringify(pExport ? CURP : CURP)); q.story = q.story || { entries: [] }; q.story.entries = (q.story.entries || []).concat([{ t: new Date().toISOString(), text: 'My boss went through my report in front of everyone and I froze and said nothing. I was so angry.' }]); }
      q.id = 'stay' + (++__n); q.name = 'Test'; q.who = q.who || {};
      q.avatar = Object.assign(avatarBlank(), { description: 'someone calm' });
      if (q.practice) q.practice.plans = []; if (q.meter) delete q.meter.qr;
      PROFILES.push(q); CURP = q; loadProfile(q); S.who = 0; setTab(TAB.STORY); render(); ST_TEXT = ''; SRC_CHAT.length = 0;
      HUB.armed = null; HUB.set = null; HUB.held = null; HUB.story = null; HUB.done = null; HUB.log = []; HUB.rit = null; __said.length = 0;
      hrFirst(); hubSetFirst('source.ritualhello'); hubSetFirst('source.avatarhello');
    };
    window.__turn = v => { HUB.done = null; const was = __said.length; const took = hubTry(v); return { took, said: __said.slice(was) }; };
    window.__state = () => ({ set: HUB.set && HUB.set.pid === CURP.id ? HUB.set.k + ':' + HUB.set.step : '', armed: HUB.armed ? HUB.armed.kind : '',
      saved: J([CURP.avatar.description, CURP.avatar.shedDescription, ((CURP.practice || {}).plans || []).length, thrRows(CURP.id).length]), run: RUN.open });
    const J = JSON.stringify;
  });
  const fresh = l => p.evaluate(l => __fresh(l), l);
  const turn = v => p.evaluate(v => __turn(v), v);
  const state = () => p.evaluate(() => __state());
  const press = k => p.evaluate(k => { const was = __said.length; fvPress(k); return __said.slice(was)[0] || ''; }, k);
  const waiting = s => !!(s.set || /^(?:five|set|count|relwhat|qr)$/.test(s.armed));

  /* each setup, stood at its own first question */
  const STAND = {
    avatar: async () => { const a = await press('avatar'); return a; },
    release: async () => { await press('release'); return (await turn('yes')).said[0]; },
    thread: async () => { await press('thread'); return (await turn('yes')).said[0]; },
    ritual: async () => { await press('ritual'); return (await turn('yes')).said[0]; }
  };

  for (const loaded of [false, true]) {
    const who = loaded ? 'loaded' : 'blank';
    g('HIS TALK · ' + who);
    await fresh(loaded);
    let prev = await press('avatar');
    if (process.env.SHOW) console.log('  SeaQ: ' + prev);
    ok(/^You want to become \u201csomeone calm\u201d\. One question left: what holds you back\?$/.test(prev), who + ': picking up says what they said: ' + J(prev));
    for (const v of HIS) {
      const r = await turn(v), s = await state(), line = r.said[0] || '';
      if (process.env.SHOW) console.log('  YOU:  ' + v + '\n  SeaQ: ' + line);
      ok(r.took === true && s.set === 'avatar:shed', who + ': the setup holds through ' + J(v) + ' ' + J(s));
      ok(line && line !== prev && line !== 'Okay.', who + ': and SeaQ answers it, not the same line twice: ' + J(line)); prev = line;
    }
    const log = await p.evaluate(() => srcTalkWithHub([], HUB.log).filter(x => x.w === 'src').map(x => x.q).join(' | '));
    ok(log.indexOf('someone calm') < 0, who + ': their saved words are not laid into the next request to the model');

    for (const k of Object.keys(STAND)) {
      g(k.toUpperCase() + ' · ' + who + ' · loose yes at the offer');
      for (const y of YES) {
        await fresh(loaded); if (k === 'avatar') await p.evaluate(() => { CURP.avatar = avatarBlank(); });
        await press(k); const r = await turn(y), s = await state(), line = r.said[0] || '';
        ok(r.took === true && waiting(s) && s.armed !== 'five' && line && line !== 'Okay.', k + ' ' + who + ' yes ' + J(y) + ': ' + J([line, s.set, s.armed]));
      }
      g(k.toUpperCase() + ' · ' + who + ' · wandering off');
      await fresh(loaded); let line = await STAND[k](); const at = await state();
      for (const w of WANDER) {
        /* JOINED 1 January: a question back or an ask to lead, while a thread question waits, is the thread's to
           read (tests/talkpickup.js), and it goes on from there */
        if (k === 'thread' && await p.evaluate(w => /^(?:talk|open)$/.test((HUB.set || {}).step || '') && (hubNotAnswer(w) || !!(hubThreadMeant(w) && hubThrFresh()) || /^(?:lead|thread)$/.test((hubIntent(w, { underway: hubThrUnder() }) || {}).intent || '')), w)) continue;
        const r = await turn(w), s = await state(), now = r.said[0] || '';
        ok(r.took === true && s.set === at.set && s.armed === at.armed && s.saved === at.saved && !s.run, k + ' ' + who + ' holds through ' + J(w) + ': ' + J([now, s.set, s.armed]));
        /* CHANGED 1 January: a hush, a bare swear or words to somebody else get silence, and the question waits */
        if (await p.evaluate(w => hubSetHush(w), w)) ok(now === '', k + ' ' + who + ' says nothing to ' + J(w) + ': ' + J(now));
        else { ok(now && now !== 'Okay.' && now !== line && !/or longer, or shorter/.test(now), k + ' ' + who + ' answers ' + J(w) + ' and not twice running: ' + J(now)); line = now; }
      }
      const r = await turn('stop'); ok(r.took === true && !waiting(await state()), k + ' ' + who + ': a stop leaves it: ' + J(r.said));
    }

    g('THE KEEP QUESTION · ' + who + ' · nothing saved without a plain yes');
    await fresh(loaded); await press('avatar'); await turn('I give up too fast');
    let at = await state(); ok(at.armed === 'set', J(at));
    for (const w of WANDER.concat(['yeah what does keep mean', 'yeah but wait'])) { const r = await turn(w), s = await state(); ok(r.took === true && s.armed === 'set' && s.saved === at.saved, who + ' nothing kept on ' + J(w) + ': ' + J([r.said, s.armed])); }
    await turn('Yeah, dude.'); ok(/I give up too fast/.test((await state()).saved), who + ': a loose yes keeps it');

    g('THE RELEASE · ' + who + ' · what before how long');
    await fresh(loaded);
    if (loaded) {
      let r = await turn('quick release'); ok(/(?:we\u2019re releasing|let that (?:one )?go)\?$/.test(r.said[0]) && !/or longer, or shorter/.test(r.said[0]) && (await state()).armed === 'relwhat', 'nothing named, so it asks what: ' + J(r.said));
      r = await turn('what are we releasing?'); ok(r.took && (await state()).armed === 'relwhat' && !/or longer, or shorter/.test(r.said[0]), 'asked back, it says, and waits: ' + J(r.said));
      r = await turn('Yeah, dude.'); ok(/or longer, or shorter/.test(r.said[0]) && (await state()).armed === 'count', 'a yes, and now how long: ' + J(r.said));
      await fresh(loaded); await turn('quick release'); r = await turn('no'); ok(/(?:releasing|right now)\?$/.test(r.said[0]) && !/or longer, or shorter/.test(r.said[0]) && (await state()).set === 'rel:story', 'a no asks what instead: ' + J(r.said));
      await fresh(loaded); await turn('quick release'); r = await turn('My dad called and I froze and felt so small'); /* CHANGED 1 January: a telling beats a yes or no */ ok(!r.took && !r.said.length && (await state()).armed === '', 'a story told at the offer goes to the talk, and the offer is dropped without a word: ' + J(r.said));
      await fresh(loaded); await p.evaluate(() => { ST_TEXT = 'I froze in a meeting and I was so ashamed'; }); r = await turn('quick release');
      ok(/(?:we\u2019re releasing|let that (?:one )?go)\?$/.test(r.said[0]) && !/or longer, or shorter/.test(r.said[0]), 'words from the open talk are named first: ' + J(r.said));
    } else {
      let r = await turn('quick release'); ok(!/or longer, or shorter/.test(r.said[0]) && (await state()).set === 'rel:story', 'it asks what: ' + J(r.said));
      r = await turn('what are we releasing?'); ok(r.took && (await state()).set === 'rel:story', 'asked back, it says, and waits: ' + J(r.said));
      r = await turn('My boss yelled at me and I was so angry'); ok(/or longer, or shorter/.test(r.said[0]), 'then how long: ' + J(r.said));
    }
  }
  g('THE LINES · variants, their words back, and the worked example');
  {
    await fresh(true);
    const L = await p.evaluate(() => {
      const bad = [], twice = [];
      for (const k in HUB_LINES) {
        let last = '';
        for (const l of HUB_LINES[k]) { const s = l.replace('{q}', 'someone calm'); if (!srcLineOk(s.charAt(0).toUpperCase() + s.slice(1), { kind: 'reading' })) bad.push(k + ': ' + s); }
        for (let i = 0; i < 9; i++) { const s = hubLn(k, 'someone calm'); if (s === last) twice.push(k + ': ' + s); last = s; }
      }
      return { bad, twice, kept: Object.keys(localStorage).filter(k => /source\.lines/.test(k)) };
    });
    ok(!L.bad.length, 'every variant passes the line check: ' + J(L.bad));
    ok(!L.twice.length, 'no line is said twice running: ' + J(L.twice.slice(0, 4)));
    ok(!L.kept.length, 'nothing about which line was said is written on the device: ' + J(L.kept));

    await fresh(true); await press('avatar'); await turn('yes');
    let r = await turn('someone calm');
    ok(/\u201csomeone calm\u201d/.test(r.said[0]) && /\?$/.test(r.said[0]), 'the keep question says their words back: ' + J(r.said));
    const hushed = await p.evaluate(l => hubHush(l), r.said[0] || '');
    ok(!/someone calm/.test(hushed), 'and they are swapped out on the way into the talk: ' + J(hushed));

    await fresh(true); await press('thread'); await turn('yes');
    r = await turn('my boss went through my report');
    ok(/^\u201cmy boss went through my report\u201d\. .+\?$/.test(r.said[0] || ''), 'the thread ladder says a few of their words, then asks one thing: ' + J(r.said));

    const X = await p.evaluate(() => {
      loadP(PEOPLE.findIndex(q => q.nm === 'Sofia')); render(); HUB.armed = null; HUB.set = null;
      const line = hubExample();
      return { ex: showOnly(), line, spoken: authVoiceText(line), old: authVoiceText('That\'s ' + CURP.name + '\'s record. Switch to yours first.'), armed: HUB.armed && HUB.armed.kind };
    });
    ok(X.ex && X.spoken === X.line && X.old === 'That\'s your record. Switch to yours first.' && X.armed === 'toyou', 'a worked example: the voice says the line as written, and the switch is offered: ' + J(X));
    r = await turn('yeah sure');
    ok(await p.evaluate(() => !showOnly()) && /your own record/.test(r.said.join(' ')), 'a loose yes switches to their own record: ' + J(r.said));
  }
  g('HIS SECOND TALK · quiet, the button that asked, and the avatar first');
  {
    await fresh(true);
    await p.evaluate(() => { HUB.held = { pid: CURP.id, step: 'shed', text: 'I shut down when she gets upset' }; fvMark('avatar'); });
    const first = await press('avatar');
    ok(/^You want to become \u201csomeone calm\u201d\. And you said \u201cI shut down when she gets upset\u201d\. Keep that as something holding you back\?$/.test(first), 'the avatar button opens with what they filled in, and the keep question holds their words: ' + J(first));
    for (const w of ['Shh.', 'Shut up.', 'Shut the fuck up.', 'Jesus Christ.', 'There\u2019s no association with the button, send that to the design team.']) {
      const r = await turn(w), t = await state();
      ok(r.took === true && !r.said.length && t.armed === 'set', 'silence, and the question waits: ' + J([w, r.said, t.armed]));
    }
    let r = await turn('yes'); ok(/holding you back\?|more\?/.test(r.said[0] || ''), 'and a yes still answers it: ' + J(r.said));
    const S2 = await p.evaluate(() => ['my dad told me to shut up', 'I fucking hate my boss', 'I hit a wall', 'someone calm', 'Yeah, dude.'].filter(v => hubSetHush(v)));
    ok(!S2.length, 'a story or an answer is never taken for a hush: ' + J(S2));
    await fresh(false);
    const ask = await press('ritual');
    await p.waitForTimeout(300);
    const B = await p.evaluate(() => { const box = document.getElementById('fbask'), own = document.getElementById('stcd-ritual'); if (!box || !own) return null;
      const b = box.getBoundingClientRect(), o = own.getBoundingClientRect(), x = b.left + parseFloat(box.style.getPropertyValue('--fbx'));
      return { off: Math.abs(x - (o.left + o.width / 2)), names: [...box.querySelectorAll('button')].map(q => q.getAttribute('aria-label')), in: b.left >= 0 && b.right <= innerWidth }; });
    ok(B && B.off < 2 && B.in && B.names.every(n => /\?$/.test(n) && /^(?:Yes|Not now)\. /.test(n)), 'the check and the X stand over the button that asked and carry its question: ' + J([ask, B]));
  }
  g('THE REVIEW, 1 January · stories kept, an unclear word saves nothing');
  {
    const KEEP = ['My design team got laid off today.', 'You guys never listen, that is what I said to my parents.', 'She is not acting like herself since the surgery.', 'Fuck, that was hard.', 'It is fucking hard to say this.',
      'Jesus, my brother overdosed.', 'Oh my god my dad showed up drunk.', 'What happened was my boss fired me.', 'What the hell was my mother thinking.', 'I already said sorry to her a hundred times.', 'This is stupid but I miss him.',
      'How he looked at me that day.', 'Is it my fault, I kept asking myself.', 'Do I even want this job?'];
    const STAGE = { 'avatar be': async () => { await p.evaluate(() => { CURP.avatar = avatarBlank(); }); await press('avatar'); await turn('yes'); },
      'release story': async () => { await p.evaluate(() => { HUB.set = { k: 'rel', step: 'story', pid: CURP.id, at: Date.now(), line: 'What is the story?' }; }); },
      'thread': async () => { await press('thread'); await turn('yes'); } };
    for (const st of Object.keys(STAGE)) {
      for (const v of KEEP) {
        await fresh(false); await STAGE[st](); const b = await state();
        const R = await p.evaluate(v => { const was = __said.length, r = hubStay(v, HUB.armed); return { done: !!(r && r.done), said: __said.slice(was) }; }, v);
        ok(!R.done && !R.said.length, st + ': a story is handed on as the answer, not brushed off: ' + J([v, b.set, R]));
      }
    }
    await fresh(false); await STAGE['avatar be'](); let s = await state(); ok(s.set === 'avatar:be', 'the walk reaches "who do you want to become": ' + J(s));
    let r = await turn('Someone who does not quit on people'); ok(/Keep that as who you want to become\?$/.test(r.said[0] || '') && (await state()).armed === 'set', 'and an answer there is asked about: ' + J(r.said));
    for (const v of ['maybe', 'I guess so', 'go on', 'continue', 'please', 'ready', 'cool', 'yes?', 'so', 'well', 'is that right', 'what', 'my dad', 'sounds right',
      'not really', 'I do not think so', "I don't think so", 'that is not it', 'no that is wrong', 'no not that one', 'nope not that', 'uh no', 'not right now', 'let us stop', 'I am done', 'can we do this later']) {
      await fresh(false); await STAGE['avatar be'](); await turn('Someone who does not quit on people'); const b = await state(); r = await turn(v); const a = await state();
      ok(a.saved === b.saved, 'keep question, ' + J(v) + ' saves nothing: ' + J([r.said, a.saved]));
    }
    for (const v of ['yes', 'Yeah, dude.', 'yep', 'sure', 'okay', 'right', 'correct', 'fine', 'keep it', 'save it', 'that is right']) {
      await fresh(false); await STAGE['avatar be'](); await turn('Someone who does not quit on people'); const b = await state(); await turn(v);
      ok((await state()).saved !== b.saved, 'keep question, ' + J(v) + ' saves');
    }
    for (const v of ['maybe', 'I guess so', 'not really', 'uh no']) {
      await fresh(false); await STAGE['avatar be'](); r = await turn(v);
      ok((await state()).armed !== 'set', J(v) + ' is never offered for keeping: ' + J(r.said));
    }
    const W = await p.evaluate(() => ({ hush: ['enough talking', 'shut it', 'silence', "I'm not talking to you", "hang on I'm talking to my wife"].filter(v => !hubSetHush(v)),
      yes: ["yeah that's the one", 'that works', 'sounds right'].filter(v => !hubSetYes(v)), two: [hubSetPhrase('my dad'), hubSetPhrase('my dad left')] }));
    ok(!W.hush.length && !W.yes.length && W.two[0] === '' && W.two[1] === 'my dad left', 'hushes are heard, the yeses are yeses, and two words are not echoed: ' + J(W));
    await fresh(false); await press('ritual'); await p.waitForTimeout(300);
    const N = await p.evaluate(() => [...document.querySelectorAll('#fbask button')].map(q => q.getAttribute('aria-label')));
    ok(J(N) === J(['Yes. Want to build your first ritual now?', 'Not now. Want to build your first ritual now?']), 'the check and the X name the thing: ' + J(N));
  }
  g('A STORY BEATS THE OFFER · every yes or no, said and typed');
  {
    const TOLD = ['My design team got laid off today.', 'My boss fired me this morning.', 'I yelled at my brother last night.', "I can't stop thinking about her.", 'My dad called.'];
    const blank = () => p.evaluate(() => { CURP.avatar = avatarBlank(); });
    const AT = { avatar: async () => { await blank(); await press('avatar'); }, release: () => press('release'), thread: () => press('thread'), ritual: () => press('ritual'),
      audio: () => p.evaluate(() => fvPress('audio')), 'is it X': () => turn('quick release'), 'switch to yours': () => p.evaluate(() => hubSay(hubExample())) };
    for (const k of Object.keys(AT)) {
      for (const typed of [false, true]) {
        for (const v of TOLD) {
          await fresh(true); await AT[k](); const b = await state();
          if (!/^(?:five|relwhat|toyou)$/.test(b.armed) && !b.set) { ok(false, k + ': the offer is standing: ' + J(b)); continue; }
          const r = await p.evaluate(([v, typed]) => { const was = __said.length; HUB.done = null; const took = typed ? hubTypedAsk(v) : hubTry(v); return { took, said: __said.slice(was) }; }, [v, typed]), a = await state();
          ok(!r.took && !r.said.length && a.armed === '' && !a.set && a.saved === b.saved && !a.run, k + (typed ? ' typed ' : ' said ') + J(v) + ': to the talk as a telling, the offer dropped quietly: ' + J([r, a.armed, a.set]));
        }
      }
    }
    await fresh(false); await blank(); await press('avatar'); let r = await turn('this is taking forever'), t = await state();
    ok(r.took && r.said.length === 1 && t.armed === 'five', 'a stray remark keeps the offer: ' + J(r.said));
    for (const v of ["one sec, someone's at the door", 'hang on, my phone is ringing', 'let me get the door']) {
      r = await turn(v); t = await state(); ok(r.took && !r.said.length && t.armed === 'five', 'someone else wants them: held, and nothing said: ' + J([v, r.said, t.armed]));
    }
  }
  const held = await p.evaluate(() => __held);
  ok(held.length === 0, 'every line passed the line check: ' + J(held.slice(0, 6)));
  ok(!errs.length, 'no page error: ' + J(errs.slice(0, 3)));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  fails.slice(0, 40).forEach(f => console.log('  FAIL  ' + f));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.log(e); process.exit(1); });
