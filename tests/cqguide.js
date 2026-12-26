#!/usr/bin/env node
/* ============================================================
   CQ AS A GUIDE, 25 December. node tests/cqguide.js

   engine/cqguide.js over engine.js, headless. The spec is
   docs/design/cq/CQ-GUIDE-SPEC-20261225.md and the lines are
   tests/fixtures/cqguide.json, which tools/cqexam.js drives through the page.

   ROWS     the rows of the spec, and two of the review of 25 December: the right guide line or none, the bad line held,
            the good one let through, and what stands in for a held one is not
            held itself, asks one question at the most and passes the line check
   LAUGH    whose laugh it is: aimed at them it is a hurt, a sour one is never good news
   PAIN     a verdict on themselves or a hurt said plainly
   QUIET    ordinary turns that look like a guide turn and are not one
   FINE     good lines that carry a word the check listens for
   ORDER    one key a turn, the higher first, once a talk where it says once
   TAKE     a thing they said they would do on a day, heard, and nothing else
   KEPT     nothing without a yes, asked once in its week, a day's one offer

   WHAT THIS DOES NOT SHOW. The lists were written by the seat that wrote the
   lines, so this says they do what was meant and not how often a real talk is
   read right, and nothing here says CQ sounds like a guide. That needs the
   real model and a person reading blind.
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const E = require(path.resolve(process.env.ENGINE || path.join(__dirname, '..', 'engine.js')));
const FX = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'cqguide.json'), 'utf8'));
let n = 0; const fails = [];
const ok = (c, m, saw) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m + (c || saw === undefined ? '' : '\n          saw: ' + JSON.stringify(saw))); };
const g = t => console.log('\n=== ' + t + ' ===');
const ctx = (before, more) => Object.assign({ turns: before.slice().reverse(), prev: '' }, more);

g('ROWS');
for (const r of FX.rows) {
  const c = ctx(r.before), k = E.cqgRead(r.now, c), h = E.cqgHold(r.bad, r.now, c), good = E.cqgHold(r.good, r.now, c);
  ok(k.k === r.key && k.want === r.want, r.id + ': sends ' + (r.key || 'no guide line'), k);
  ok(!!h, r.id + ': the bad line is held', r.bad);
  ok(!good, r.id + ': the good line is not', good);
  const text = r.before.concat(r.now).join('\n'), stand = E.cqgLine(r.now, c, h);
  if (!stand.length) continue;
  ok(stand.every(l => !E.cqgHold(l, r.now, c) && (l.match(/\?/g) || []).length <= 1 && !/[\u2012-\u2015!]/.test(l)), r.id + ': what stands in for it is not held itself', stand);
  /* the last of each list needs nothing from the word check's rule about other people */
  const vet = l => E.srcVetLine(l, { kind: 'friend', text, last: r.now, prev: '' }).ok;
  ok(vet(stand[stand.length - 1]), r.id + ': and passes the line check', stand[stand.length - 1]);
}
g('THE VOICE RULE, V25');
ok(!!E.cqgHold('You felt small, like a mouse in a cathedral.', 'I walked away. I felt small.', ctx([])), 'its failing line is held');
ok(!E.cqgHold('You walked away and felt small. What did you tell yourself on the way?', 'I walked away. I felt small.', ctx([])), 'its fixed line is not');
ok(!E.cqgHold('Fine is holding up a lot of ceiling there. What did your sister say?', "I don't know. It's fine. My sister left me out.", ctx([])), 'a comparison on an easy turn is let through');
ok(!!E.cqgHold('It sat there like a stone in a shoe. What next?', 'Then I went home.', ctx(['I felt small.'])), 'one turn after a hard feeling it is still held');
ok(!E.cqgHold('It sat there like a stone in a shoe. What next?', 'Then I went home.', ctx(['I felt small.', 'We had lunch.', 'The bus came.', 'It rained.'])), 'four turns after, it is not');

ok(!!E.cqgHold('What happened? Who else was there?', 'My dog died this morning.', ctx([])), 'two questions on a guide turn are held');
ok(!E.cqgHold('Really? Who was there?', 'We had lunch.', ctx([])), 'and an ordinary turn is as it was');
for (const l of ['Your ritual is ready. What happened?', 'A new release opened for you.', 'You unlocked a new avatar option.']) ok(!!E.cqgHold(l, 'We had lunch.', ctx([])), 'never announced in a sentence: ' + l);
for (const l of ['You kept your ritual. What was it like today?', 'What did you release?']) ok(!E.cqgHold(l, 'I kept my ritual today.', ctx([])), 'and still said when they brought it up: ' + l);

for (const l of ['He sounds proud of you.', 'She sounds really proud of you. What did you say?']) ok(!E.cqgHold(l, 'My dad came to my recital and cried.', ctx([])), 'somebody else is proud, and CQ may say so: ' + l);
for (const l of ['I\u2019m proud of you.', 'I\u2019m so proud of you. What next?', 'You did it. So proud of you.', 'Proud of you.']) ok(!!E.cqgHold(l, 'I went to the meeting.', ctx([])), 'its own pride is still held: ' + l);
g('QUIET, turns that send no guide line');
for (const [b, t] of FX.quiet) { const k = E.cqgRead(t, ctx(b)); ok(k.k === '', (b.length ? b.join(' / ') + ' / ' : '') + t, k); }
g('FINE, good lines let through');
for (const [b, t, l] of FX.fine) { const h = E.cqgHold(l, t, ctx(b)); ok(!h, l, h); }

g('ORDER');
const k = (t, b, m) => E.cqgRead(t, ctx(b || [], m)).k;
ok(k("I've never told anyone this. I'm an idiot.") === 'first', 'a first telling goes before a verdict');
ok(k('I saw her and left. I\'m such a coward.', ['I want to talk to her.']) === 'steady', 'steady goes before hold');
ok(k('I saw her and left by the back door.', ['I want to talk to her.'], { done: { hold: true } }) === '', 'a hold is made once a talk');
ok(k('It was fine. Anyway, work was fine.', ['Work was fine today.'], { done: { again: true } }) === '', 'and so is again');
ok(k('My dog died this morning.', [], { quiet: true }) === '', 'a turn that asks nothing carries none of them');
const b = E.cqgRead('Hey.', ctx([], { back: 'call the landlord "now" ' + 'x'.repeat(90) }));
ok(b.k === 'back' && b.want === 'call the landlord now', 'a thing they said yes to being asked about goes as their words, cleaned and cut', b);
ok(E.CQG_LIGHT === false && k('I burned the lasagna again, we laughed so hard.') === '', 'light is switched off until a real run reads well');
const want = E.cqgRead('I saw her and left.', ctx(['I want to talk to her about the thing that happened at the party last year in June.']));
ok(want.want.length <= E.CQG_WANT, 'their words are never longer than the server takes', want);

g('LAUGH, whose it is');
/* 25 December, from the review: "They laughed at me at lunch." was read as good news and answered "Who was laughing the hardest?" */
const READS = { id: 'reads them' }, GLADLINE = /laughing the hardest|best part/;
for (const t of FX.laughed) { const c = ctx([]), k = E.cqgRead(t, c), l = E.cqgLine(t, c, READS);
  ok(!E.cqgGlad(t) && k.k === 'first' && l.length > 0 && !l.some(x => GLADLINE.test(x) || E.cqgHold(x, t, c)) && E.srcVetLine(l[l.length - 1], { kind: 'friend', text: t, last: t, prev: '' }).ok, 'a hurt, and answered as one: ' + t, [k, l]); }
for (const t of FX.sour) ok(!E.cqgGlad(t) && !E.cqgLine(t, ctx([]), READS).some(x => GLADLINE.test(x)), 'never read as gladness: ' + t, E.cqgLine(t, ctx([]), READS));
for (const t of FX.glad) ok(E.cqgGlad(t) && E.cqgRead(t, ctx([])).k === '' && GLADLINE.test(E.cqgLine(t, ctx([]), READS)[0]), 'gladness, still: ' + t, [E.cqgGlad(t), E.cqgRead(t, ctx([]))]);
ok(E.CQG_LIGHT === false, 'and the line that allows a joke is still switched off');

g('PLAIN PAIN, heard');
for (const [t, k, never] of FX.pain) { const c = ctx([]), r = E.cqgRead(t, c), l = E.cqgLine(t, c, READS);
  ok(r.k === k && l.length > 0 && !l.some(x => E.cqgHold(x, t, c) || (never && new RegExp(never, 'i').test(x))) && E.srcVetLine(l[l.length - 1], { kind: 'friend', text: t, last: t, prev: '' }).ok, t, [r, l]);
  if (never) ok(!!E.cqgHold('You said ' + never + '. What was that like?', t, c), 'and the verdict is never said back: ' + never); }
for (const t of FX.nopain) ok(E.cqgRead(t, ctx([])).k === '', 'not a hurt: ' + t, E.cqgRead(t, ctx([])));
for (const l of ['That says a lot about you.', 'That says something about you. What happened?', 'It says a whole lot about you.']) ok(!!E.cqgHold(l, 'We had lunch.', ctx([])), 'reads them, held: ' + l);
ok(E.cqgLine('My dad died in March.', ctx([]))[0] === 'I\u2019m sorry. What was he like?' && E.cqgLine('We lost my grandmother.', ctx([]))[0] === 'I\u2019m sorry. What was she like?', 'a person who died is asked after, and not how', E.cqgLine('My dad died in March.', ctx([])));

ok(!E.cqgHold('What did she say to them about you?', 'She talked to the others.', ctx([])), 'and a question about what somebody said is let through');
for (const [t, l] of [['My best friend died last year.', 'What were they like?'], ['My best friend died. He was thirty.', 'What was he like?'], ['My partner passed away.', 'What were they like?'], ['My wife died in May.', 'What was she like?'], ['My baby died.', 'What happened?']])
  ok(E.cqgLine(t, ctx([]))[0] === 'I\u2019m sorry. ' + l, 'he or she only from their own words: ' + t, E.cqgLine(t, ctx([])));
for (const t of ["I can't stand myself.", "I'm a burden.", "I'm a burden to everyone."]) ok(E.cqgRead(t, ctx([])).k === 'steady', 'a verdict: ' + t);
for (const t of ['My dad died in March.', 'He hit me.', 'I hate myself.', 'They laughed at me.']) ok(E.cqgSore(t), 'sore: ' + t);
for (const t of ['We laughed all night.', 'The bus was late.', "I'm scared of the dog next door."]) ok(!E.cqgSore(t), 'not sore: ' + t);

g('CUT, the bad sentence goes and the rest stays');
const cut = (line, his, turns = []) => { const c = { kind: 'friend', text: [his].concat(turns).join('\n'), last: his, prev: '' }, gc = ctx(turns);
  return E.srcReplyCut(line, t => { const h = E.cqgHold(t, his, gc); if (h) return { why: h.why, whole: h.whole }; const v = E.srcVetLine(t, c); return v.ok ? '' : { why: v.fails.map(f => f.why).join('; ') }; }); };
const CALL = 'My dad died and I never called him back.', FELT = 'I feel like such a failure.', FINE = ['Work was fine.', 'Dinner was fine.'];
for (const [line, his, want, turns] of [
  ['Maybe she was busy, but you noticed. When did it start?', 'My sister never calls me back.', 'When did it start?'],
  ["You're not a failure. What happened at work?", "I'm a failure.", 'What happened at work?'],
  ['You waited all day. He was probably busy. What did you do next?', 'I waited all day for him.', 'You waited all day. What did you do next?'],
  /* what opens on a sentence that went goes with it */
  ['He was probably busy. And that hurt. What did you do next?', 'I waited all day for him.', 'What did you do next?'],
  ['He was probably busy. Go on.', 'I waited all day for him.', ''],
  /* the whole-reply rules stay whole */
  ['Okay. What happened next?', 'Please just be quiet.', ''],
  ['Maybe he was tired. What did he say? What did you say?', 'He hit me.', ''],
  ['She sounds great. What do you like most about her?', "I like her, but I don't know if I could talk to her.", ''],
  ['You missed three days before that. What got in the way?', 'I kept my ritual today.', ''],
  ['Maybe level 1 is a better fit for you. Want to drop down?', 'This quest is hard.', ''],
  /* a phone call they never made is theirs. The same words as an order are not */
  ['Maybe call him back. What did he sound like?', CALL, 'What did he sound like?'],
  ['You could call him back tomorrow.', CALL, ''],
  ['You never got to call him back. What do you wish you’d said?', CALL, 1],
  ['You never called him back. What did he sound like?', CALL, 1],
  /* their own word after "feel like" is not a comparison */
  ['You feel like a mouse in a cathedral.', 'My dad died.', ''],
  ['You feel like a failure. What happened?', FELT, 1],
  ['You feel like a failure today. What happened?', 'I was late again.', 1, [FELT]],
  /* "again" names a repeat as well as a number does */
  ['What happened today?', 'It was fine.', '', FINE],
  ['Fine again. What did you leave out?', 'It was fine.', 1, FINE],
  ['That is three times you said fine. What did you leave out?', 'It was fine.', 1, FINE]]) {
  const x = cut(line, his, turns); ok(x.line === (want === 1 ? line : want), 'cut: ' + line, x);
  ok(want === 1 ? !x.cuts.length : want ? x.cuts.length && x.cuts.every(c => c.why) : !!x.why, 'and it says why: ' + line, x); }

g('TAKE, a thing they said they will do on a day');
/* 23 December 2026 is a Wednesday. Oakland is 480 minutes behind */
const WED = Date.parse('2026-12-23T20:00:00Z'), OFF = -480, DAY = 864e5;
const take = (t, b, m) => E.cqgTake(t, ctx(b || [], m), WED, OFF);
for (const [t, p, d, l] of FX.take) { const k = take(t); ok(!!k && k.p === p && k.d === d && k.line === l, t, k); }
for (const t of FX.notake) { const k = take(t); ok(!k, 'nothing asked: ' + t, k); }
ok(!take("I'll talk to her Friday.", [], { quiet: true }), 'nor when they asked for no questions');
ok(take("I'll talk to her tomorrow.").d === '2026-12-24' && E.cqgTake("I'll talk to her tomorrow.", ctx([]), Date.parse('2026-12-24T05:00:00Z'), OFF).d === '2026-12-24', 'tomorrow is the day after their own day, not the server\'s');
ok(FX.take.every(([t]) => { const k = take(t); return !!k && E.srcVetLine(k.line, { kind: 'friend', text: t, last: t, prev: '' }).ok; }), 'and every such question passes the line check');
for (const y of ['Yes.', 'yeah', 'Sure', 'Yes please', 'Okay, do that', "Yes, I'd like that", 'Please do']) ok(E.cqgYes(y), 'a yes: ' + y);
for (const y of ['No.', 'Maybe.', 'Yes and then he shouted at me', 'Yes but not Friday', 'What?', 'I guess', '']) ok(!E.cqgYes(y), 'not a yes: ' + y);

g('KEPT, in this browser, asked once');
const mem = {}; E.bindStore(k => (k in mem ? mem[k] : null), (k, v) => { mem[k] = v; });
const it = { p: 'talk to her', d: '2026-12-25' }, due = (at, m) => E.thrDue('a', at, Object.assign({ off: OFF }, m)), FRI = WED + 2 * DAY;
ok(!Object.keys(mem).length, 'hearing one writes nothing');
ok(E.thrTook('a', it, WED, false).err === 'Example' && !Object.keys(mem).length, 'a worked example keeps none');
ok(E.thrTook('a', it, WED, true).ok && due(WED) === null && due(WED + DAY) === null, 'kept on a yes, and not asked before the day');
ok((due(FRI) || {}).p === 'talk to her' && (due(FRI + 6 * DAY) || {}).p === 'talk to her', 'asked on the day or inside the week after it');
ok(due(FRI + 8 * DAY) === null, 'and past that week it is gone');
ok(due(FRI, { said: true }) === null, 'never over somebody who has begun to talk');
ok(E.thrDue('b', FRI, { off: OFF }) === null, 'and never to another person in the same browser');
E.thrRecord('a', [{ p: 'the boss thing' }], { now: WED, own: true });
ok(E.thrAsked('a', it.p, FRI, true, OFF).ok && due(FRI) === null && due(FRI + DAY) === null, 'once asked it is not asked again');
ok(E.thrOffer('a', FRI, { off: OFF }) === null && !!E.thrOffer('a', FRI + DAY, { off: OFF }), 'and it was that day\'s one offer');
E.thrTook('a', it, WED, true); E.thrTook('a', { p: 'talk to her', d: '2026-12-26' }, WED, true);
ok(due(FRI) === null && (due(FRI + 2 * DAY) || {}).d === '2026-12-26', 'said again with another day, the new day stands');
E.thrUntook('a', it.p, WED, true); ok(due(FRI + 2 * DAY) === null, 'taken back, it is gone');
E.thrTook('a', it, WED, true); E.lucForget('a', p => /her/.test(p), true); ok(due(FRI) === null, 'words they took back take it with them');
ok(!E.thrTook('a', { p: 'call 5551234', d: it.d }, WED, true).ok && !E.thrTook('a', { p: 'talk to her', d: 'Friday' }, WED, true).ok, 'a number, or a day that is not one, is refused');
E.thrTook('a', it, WED, true); E.thrOffered('a', FRI + 9 * DAY, true, OFF); ok(!/talk to her/.test(mem[E.THR_KEY]), 'and one past its week leaves the browser too');
E.thrTook('a', it, WED, true); E.thrForget('a'); ok(!/talk to her/.test(mem[E.THR_KEY]), 'a deleted profile takes it with it');
E.bindStore(() => null, () => {}); ok(!E.thrTook('a', it, WED, true).ok, 'a write that did not hold says so');
ok(E.cqgLine('Hey.', ctx([], { back: it.p }))[0] === 'You said you\u2019d talk to her. How did it go?', 'and what is asked is their own words');

/* replies the real model gave on 26 December, 67 of 122 of which opened by saying the turn back */
g('PARROT');
for (const [turn, line, want, keep] of [
  ['The bus was late.', 'The late bus held you up. How late was it?', 'How late was it?'],
  ['The deadline at work moved and I just took it.', 'The deadline moved, and you just took it. What happened in the moment you decided to accept it?', 'What happened in the moment you decided to accept it?'],
  ['I called about the rent.', 'You called about the rent, what happened when you got through?', 'What happened when you got through?'],
  ['I got the bus to work.', 'You got the bus to work.', 'You got the bus to work.'],
  ['It was warm outside.', 'What a treat in December. Where did you go?', 'What a treat in December. Where did you go?'],
  ['He shouted at me.', 'He shouted at you. What was going through you?', 'He shouted at you. What was going through you?', true],
]) { const got = E.srcParrotCut(line, turn, { keep: !!keep }); ok(got === want, (want === line ? 'kept: ' : 'the turn said back is dropped: ') + want, got); }

console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log(fails.map(f => '  ' + f).join('\n')); process.exit(1); }
