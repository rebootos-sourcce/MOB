#!/usr/bin/env node
/* THE DIALS, THE WORDS, THE SEAT TONES AND THE SLEEPSCAPE, 28 December.
   node tests/hubdials.js. SeaQ answers from the app's own numbers, one plain
   sentence and one offer; says what a word means; names a seat's tone and
   plays it only when asked; asks how long before a journey; and changes no
   record. Real Chromium, the network shut. */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const E = require(path.resolve(__dirname, '..', 'engine.js'));
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const is = (t, intent, arg) => { const r = E.hubIntent('hey SeaQ, ' + t, {}); ok(r && r.intent === intent && (arg === undefined || r.arg === arg), '"' + t + '" got ' + JSON.stringify(r)); };

(async () => {
  g('what is asked for, by name');
  ['balance', 'radiance', 'vitality', 'awareness', 'will', 'energy', 'flow', 'orientation', 'compass'].forEach(k => is('how is my ' + k, 'dial', k));
  is("how's my balance", 'dial', 'balance'); is('what does my compass say', 'dial', 'compass'); is('what is my heaviest point', 'heaviest');
  ['radiance', 'balance', 'vitality', 'flow', 'will', 'coherence', 'release', 'saboteur', 'chakra'].forEach(w => { is('what does ' + w + ' mean', 'word', w); });
  is('what is radiance', 'word', 'radiance'); is('explain what a release is', 'word', 'release'); is('set up a release', 'qr');
  is('talk about my rituals', 'ritlist', '');
  is('what are my rituals for the day', 'ritlist', ''); is('what are my rituals for this morning', 'ritlist', 'morning');
  is('what are my rituals this evening', 'ritlist', 'evening'); is('what are my rituals for tonight', 'ritlist', 'evening');
  is('what is the harmonic register of my heart chakra', 'seattone', 'heart'); is('play my heart tone', 'seattone', 'heart|play');
  is('what tone is my third eye', 'seattone', 'eye');
  is('i want to play a sleepscape', 'medplay', 'sleepscape|0'); is('play a sleepscape for 15 minutes', 'medplay', 'sleepscape|15');
  is('play sleep sounds', 'medplay', 'sleepscape|0'); is('start a meditative journey', 'medplay', 'any|0'); is('play a meditation', 'medplay', 'any|0');
  ['what does he mean', 'what is wrong with him', 'my balance at the bank is gone', 'he said my radiance was gone', 'she lost her will to live',
    'the flow of the river calmed me', 'i could not sleep so i started a journey to see him', 'what is my heart telling me about him'].forEach(t => {
      const r = E.hubIntent(t, {}); ok(r === null, 'stays a story: "' + t + '" got ' + JSON.stringify(r)); });
  ok(E.cqNets().length <= 48, 'the reply model is given 48 names or fewer: ' + E.cqNets().length);
  ok(E.nodeStateOf ? E.nodeStateOf(0).nm === 'flowing' && E.nodeStateOf(6.3).nm === 'moderately impaired' : true, 'the five words start at flowing');

  g('what it is for, by name, and never a story');
  E.SEAQ_SELF.filter(r => r.ref && !r.strict).forEach(r => is('what is the ' + r.ref.split('|')[0].replace(/s\?$/, '') + ' for', 'self', r.k));
  ['why does this always happen to me', 'will it come back', 'why can\'t i let it go', 'my body is for me', 'he asked what the story was', 'what is the body doing in the garage', 'who are you to tell me that', 'i do not know who i am', 'tell me about the bank', 'is it permanent'].forEach(t => { const r = E.hubIntent(t, {}); ok(r === null || r.intent !== 'self', 'stays a story: "' + t + '" got ' + JSON.stringify(r)); });
  ok(E.hubIntent('will it come back', { self: 'last' }).arg === 'last', 'and right after an answer it is a question');
  E.SEAQ_SELF.forEach(r => ok((r.more || []).every(k => E.SEAQ_SELF.some(x => x.k === k)), r.k + ' leads somewhere real'));

  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.route(/\.workers\.dev\//, r => r.abort());
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    window.ASK = t => { HUB.log.length = 0; const took = hubTry(t); return { took, line: HUB.log.length ? HUB.log[HUB.log.length - 1].line : '' }; }; });
  const say = t => p.evaluate(t => ASK(t), t);

  g('the dials, on a worked example');
  await p.evaluate(() => { loadP(2); setTab(TAB.STORY); render(); });
  const rec = () => p.evaluate(() => JSON.stringify([CURP.story, CURP.practice, CURP.laws]));
  const was = await rec();
  for (const k of ['balance', 'radiance', 'vitality', 'awareness', 'will', 'energy', 'flow', 'orientation', 'compass']) {
    const a = await say('how is my ' + k);
    ok(a.took && /\d|even|masculine|feminine/.test(a.line) && !/impaired|blocked/.test(a.line), k + ': ' + a.line);
    if (/Would you like to talk/.test(a.line)) { const y = await say('yes'); ok(y.line.length > 30 && y.line !== 'Okay.', k + ', the yes: ' + y.line); }
  }
  const b = await p.evaluate(() => compute().balance.lean);
  const bl = (await say('how is my balance')).line;
  ok(Math.abs(b) < .05 ? /even/.test(bl) : bl.indexOf(b > 0 ? 'masculine' : 'feminine') > 0, 'balance says the side the page holds: ' + bl);
  await say('no');

  g('words, the heaviest, tones');
  let a = await say('what does radiance mean'); ok(/field|vitality/i.test(a.line) && /around \d+ percent/.test(a.line), a.line);
  a = await say('what does saboteur mean'); ok(a.line.length > 30, a.line);
  a = await say('what is heaviest'); ok(/impaired|blocked/.test(a.line) && /around \d+ percent/.test(a.line) && !/blocked at/.test(a.line), a.line);
  a = await say('what is the harmonic register of my heart chakra'); ok(/639 hertz/.test(a.line) && /not a measure/.test(a.line) && /Want to hear it\?/.test(a.line), a.line);
  ok(await p.evaluate(() => !HUB.toned), 'and nothing sounds until asked');
  a = await say('yes'); await p.waitForTimeout(1600); ok(/Here it is|Sound is off/.test(a.line), a.line);
  ok(/Sound is off/.test(a.line) || await p.evaluate(() => HUB.toned === 639), 'the heart tone is the one played');
  await p.evaluate(() => { CURP.ui = CURP.ui || {}; CURP.ui.quiet = true; HUB.toned = 0; });
  a = await say('play my heart tone'); await p.waitForTimeout(1600);
  ok(/Sound is off/.test(a.line) && await p.evaluate(() => !HUB.toned), 'quiet is quiet: ' + a.line);
  await p.evaluate(() => { CURP.ui.quiet = false; });

  g('a sleepscape and a journey');
  const med = () => p.evaluate(() => ({ on: MEDP.on, nm: MEDP.spec && MEDP.spec.nm, len: MEDV.len }));
  await p.evaluate(() => { devSet('medcare', '1'); });
  a = await say('i want to play a sleepscape'); ok(/For how long/.test(a.line) && !(await med()).on, a.line);
  a = await say('ten minutes'); let m = await med(); ok(m.on && m.nm === 'Sleep' && m.len === 10, 'then ten minutes of sleep ' + JSON.stringify(m));
  a = await say('stop'); ok(/Stopped/.test(a.line) && !(await med()).on, a.line);
  a = await say('play a sleepscape for 15 minutes'); m = await med(); ok(m.on && m.len === 15 && !/how long/i.test(a.line), 'a length said is not asked again: ' + a.line);
  await say('stop');
  a = await say('start a meditative journey'); ok(/Which one/.test(a.line), a.line);
  a = await say('calm'); ok(/For how long/.test(a.line), a.line);
  a = await say('five minutes'); m = await med(); ok(m.on && m.nm === 'Calm' && m.len === 5, 'calm for five ' + JSON.stringify(m));
  await say('stop');

  g('what she does, and why she is here');
  a = await say('what do you do'); ok(/The mind is sticky/.test(a.line) && /best version of you/.test(a.line), a.line);
  a = await say('what do you do'); ok(/^I help you catch the story/.test(a.line), 'asked again it is the short one: ' + a.line);
  a = await say('tell me more'); ok(/^You talk, and I listen/.test(a.line), 'and more goes deeper: ' + a.line);
  await p.evaluate(() => { HUB.selfAt = 0; });
  a = await say('who are you'); ok(/^I'm SeaQ\. Something happens to you/.test(a.line), a.line);
  for (const [t, k] of [['what is the avatar for', 'AVATAR'], ['what is the purpose of the compass', 'COMPASS'], ['what is the field', 'FIELD'], ['what is the body for', 'ENERGY'], ['what is the knowledge base for', 'KNOW'], ['what is the ritual page for', 'RITUAL'], ['what is the summary for', 'SUMMARY'], ['what are the points for', 'ACHIEVE'], ['what is the journal for', 'IMPRINTS'], ['what are the meditative journeys for', 'JOURNEY'], ['what is the intake for', 'QUESTIONS'], ['what is analytics for', 'ANALYTICS']]) {
    await p.evaluate(() => { HUB.armed = null; setTab(TAB.STORY); STV.dash = false; });
    a = await say(t); const y = await say('yes'); const at = await p.evaluate(() => S.tab); const st = await p.evaluate(() => TABREAL(TAB.STORY));
    ok(a.line.length > 100 && a.line !== 'Okay.' && (at !== st || k === 'IMPRINTS' && await p.evaluate(() => STV.dash)), t + ', and a yes opens it: ' + y.line + ' at ' + at); }
  await p.evaluate(() => { HUB.armed = null; setTab(TAB.STORY); });
  a = await p.evaluate(() => SEAQ_SELF.filter(r => !srcLineOk(r.t, { kind: 'define' }) || (r.short && !srcLineOk(r.short, { kind: 'define' }))).map(r => r.k)); ok(!a.length, 'every answer passes the line check: ' + a.join());
  a = await say('what can you do'); ok(/check your avatar, run a quick release/.test(a.line), 'the menu is still the menu: ' + a.line);
  ok(await rec() === was, 'asking what a thing is for writes nothing');

  g('the challenges on the week');
  const W = ['remind me of my challenges', 'remind me of my challenges for the week', 'remind me of my challenges this week', 'what are my challenges this week', 'what are my challenges', 'what are my weekly challenges', 'what challenges do I have this week', 'remind me what my challenges are this week'];
  W.forEach(t => is(t, 'weekchal'));
  is('what are my avatar challenges', 'challenges');
  ['my challenges at work this week broke me', 'remind me why I stay'].forEach(t => ok(E.hubIntent(t, {}) === null, 'stays a story: "' + t + '"'));
  a = await say('remind me of my challenges for the week'); ok(/No challenge is on your week yet\. Want to set one up\?/.test(a.line), a.line);
  ok(await rec() === was, 'asking writes nothing');
  a = await say('yes'); ok(await p.evaluate(() => S.tab === TABREAL(TAB.RITUAL)), 'a yes opens the Ritual page: ' + a.line);
  await p.evaluate(() => { setTab(TAB.STORY); window.RS = ritSched; ritSched = () => [{ id: 'ch:st:IL', kind: 'chal', from: ritToday0(), rep: 7, on: null, at: '', days: null, ex: [] }, { id: 'ch:st:TR', kind: 'chal', from: ritToday0(), rep: 7, on: null, at: '', days: null, ex: [] }]; });
  a = await say('what are my challenges this week'); ok(/^Your challenges this week are Self-love and Compassion of others\./.test(a.line), a.line);
  await p.evaluate(() => { ritSched = window.RS; });

  g('the rituals, then one offer to start');
  await p.evaluate(() => { window.RI = ritsayItems; window.RC = ritsayCant; window.SO = showOnly; showOnly = () => false; ritsayCant = () => ''; ritsayItems = () => [{ nm: 'Box breathing', at: '07:00', part: 'morning', done: false, min: 3, rel: null, kind: 'med', steps: [{ nm: 'Box breathing', min: 3, say: ['Box breathing.'] }] }]; });
  a = await say('what are my rituals for this morning'); ok(/^This morning: Box breathing at 7:00\. Want to start\?$/.test(a.line), a.line);
  a = await say('no'); ok(a.line === 'Okay. Nothing has started.' && await p.evaluate(() => !HUB.rit), 'a no starts nothing: ' + a.line);
  a = await say('what are my rituals for tonight'); ok(a.line === 'Nothing is set for tonight.', 'none for tonight, so no offer: ' + a.line);
  a = await say('what are my rituals for this morning'); a = await say('yes'); ok(a.line === 'Starting.', 'a yes starts it: ' + a.line);
  await p.evaluate(() => { ritsayEnd(); HUB.armed = null; ritsayItems = window.RI; ritsayCant = window.RC; showOnly = window.SO; });

  g('how a dial is lifted, the owner\'s question, 29 December');
  await p.evaluate(() => { loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'mine'; o.name = 'Ana'; PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; setTab(TAB.STORY); render(); });
  const mine = await rec();
  a = await say('What would help me improve my radiance?'); const rad = await p.evaluate(() => Math.round(100 * computeSeen().radiance));
  ok(a.took && a.line.indexOf('around ' + rad + ' percent') > 0 && /is the lowest at \d+ percent/.test(a.line) && /Do you want a quick release\?$/.test(a.line), a.line);
  ok((a.line.match(/\?/g) || []).length === 1, 'one question');
  a = await say('no'); ok(await p.evaluate(() => !(RUN && RUN.open)), 'a no opens nothing: ' + a.line);
  for (const t of ['why is my radiance low', 'how can I raise my awareness', 'how do I improve my will', 'why is my flow impaired', 'how do I raise my vitality', 'why is my energy low', 'why am I so stressed', 'what can I do about my stress', 'why is my dq high']) {
    a = await say(t); ok(a.took && /\d percent/.test(a.line) && /Releasing .*(lifts?|brings)/.test(a.line) && /quick release\?$/.test(a.line), t + ': ' + a.line); await say('no'); }
  a = await say('how do I improve my cq'); ok(/^Your CQ is \d+ percent\..*Your lowest law is \w+/.test(a.line) && (a.line.match(/\?/g) || []).length === 1, a.line);
  a = await say('how do I improve my balance'); ok(/Neither side is better/.test(a.line), a.line); await say('no');
  a = await say('what is stress'); ok(/charge you carry\. Yours reads \d+ percent\.$/.test(a.line), a.line);
  for (const w of ['blocked', 'moderately impaired', 'heavily impaired', 'flowing', 'sleepscape']) { a = await say('what does ' + w + ' mean'); ok(a.took && a.line.toLowerCase().indexOf(w) >= 0 && !/\d/.test(a.line), w + ': ' + a.line); }
  ['why is he so stressed', 'how do i help my son with his stress', 'why am i so stressed when my boss calls me into the room'].forEach(t => ok(E.hubIntent(t, {}) === null, 'stays a story: "' + t + '"'));
  ok(await rec() === mine, 'asking writes nothing');
  await say('how do I improve my radiance'); a = await say('yes');
  ok(a.took && await p.evaluate(() => (RUN && RUN.open) || !!HUB.armed || (HUB.set && HUB.set.k === 'rel')), 'a yes goes to the quick release: ' + a.line);
  await p.evaluate(() => { if (RUN && RUN.open) relClose(); HUB.armed = null; HUB.set = null; });

  g('nothing written, nothing read says so');
  await p.evaluate(() => { loadP(2); setTab(TAB.STORY); render(); });
  ok(await rec() === was, 'the record is as it was');
  await p.evaluate(() => { loadP(0); setTab(TAB.STORY); render(); });
  for (const k of ['balance', 'radiance', 'compass']) { a = await say('how is my ' + k); ok(/Nothing is read yet/.test(a.line) && !/\d/.test(a.line), k + ' blank: ' + a.line); }
  a = await say('what would help me improve my radiance'); ok(/Nothing is read yet/.test(a.line), 'blank: ' + a.line);
  ok(!errs.length, 'no page error ' + JSON.stringify(errs));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
