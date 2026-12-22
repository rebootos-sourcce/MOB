#!/usr/bin/env node
/* ============================================================
   THE THREADS LEDGER, 22 December. node tests/threads.js

   The owner: "picking up the thread is good." A thread is one short plain
   phrase the person said (or CQ named and they said yes to), like "the boss
   thing", kept on this device so the next visit can offer to go back to it.
   docs/cq-hub/FINAL-CQ-HUB-SPEC.md section 2 (Memory) and
   docs/cq-hub/ADDENDUM-curiosity.md section 4 (Threads) are the spec.

   These are the promises of engine/threads.js, headless, over engine.js:

   RECORD   newest first, at most three a turn, twelve in all, one row per
            phrase, a phrase that carries a number or an email is not a row
   EXPIRY   thirty days, and an expired row is never offered or briefed
   OFFER    one thread, once a day, in the friend voice; never in the first
            twenty seconds of a mic open if the person has started talking;
            never a loss thread unless the person raised it
   NO       a no (not now, no) closes the offer for seven days, a yes does not
   ANSWER   what a yes and a no are, and that a story is not one
   FORGET   profDelete takes the profile's threads with it
   EXAMPLE  a worked example never writes
   BRIEF    "Open thread: <phrase>" is in the person brief, inside the cap
   HUB      "what were we on" is an intent, answered from the ledger, and
            "nothing open" when there is none

   Read the counts off the run. No count is typed into this file.
   ============================================================ */
'use strict';
const path = require('path');
const E = require(path.resolve(process.env.ENGINE || 'engine.js'));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const DAY = 864e5, T0 = Date.parse('2026-12-22T09:00:00Z');
let mem = {};
const bind = () => { mem = {}; E.bindStore(k => (mem[k] === undefined ? null : mem[k]), (k, v) => { mem[k] = String(v); }, k => { delete mem[k]; }); };
const rec = (pid, items, now, own) => E.thrRecord(pid, items, { now: now == null ? T0 : now, own: own !== false });
const row = (p, a, loss) => ({ p, a: a || 'moment', loss: !!loss });

g('RECORD · newest first, three a turn, twelve in all');
bind();
ok(rec('a', [row('the boss thing', 'person')]).ok, 'a thread is written');
ok(E.thrLive('a', T0).length === 1 && E.thrLive('a', T0)[0].p === 'the boss thing', 'and read back, phrase first');
ok(E.thrLive('a', T0)[0].a === 'person', 'with the angle last used');
ok(E.thrLive('a', T0)[0].open === true, 'and left open');
rec('a', [row('the sister thing'), row('the money thing'), row('the move'), row('the exam thing')], T0 + 1000);
const lv = E.thrLive('a', T0 + 1000).map(x => x.p);
ok(lv.length === 4, 'four turns of threads, three taken from the last turn of four: ' + JSON.stringify(lv));
ok(lv[0] === 'the sister thing' && lv.indexOf('the exam thing') < 0, 'the first three of a turn are kept, newest first: ' + JSON.stringify(lv));
rec('a', [row('The Boss Thing', 'first')], T0 + 2000);
const lv2 = E.thrLive('a', T0 + 2000);
ok(lv2.filter(x => x.p.toLowerCase() === 'the boss thing').length === 1, 'one row per phrase, whatever its case');
ok(lv2[0].p.toLowerCase() === 'the boss thing' && lv2[0].a === 'first', 'a phrase said again moves to the front with its new angle');
for (let i = 0; i < 20; i++) rec('a', [row('thread number ' + String.fromCharCode(97 + i))], T0 + 3000 + i);
ok(E.thrLive('a', T0 + 4000).length === 12, 'twelve at most: ' + E.thrLive('a', T0 + 4000).length);
ok(E.thrLive('a', T0 + 4000)[0].p === 'thread number t', 'and the newest is first');
bind();
rec('b', [row('call me on 0211234567'), row('write to sam@example.com'), row('')]);
ok(E.thrLive('b', T0).length === 0, 'a phrase with a number, an email or nothing in it is not a thread');
rec('b', [row('x'.repeat(200))]);
ok(E.thrLive('b', T0).every(x => x.p.length <= 48), 'a long phrase is cut short');
bind();
rec('p1', [row('the boss thing')]); rec('p2', [row('the sister thing')]);
ok(E.thrLive('p1', T0).length === 1 && E.thrLive('p2', T0)[0].p === 'the sister thing', 'each profile keeps its own');
ok(Object.keys(mem).every(k => k.indexOf('source.profiles') === 0), 'and only under source.profiles: ' + Object.keys(mem));

g('EXPIRY · thirty days');
bind();
rec('a', [row('the boss thing')], T0);
ok(E.thrLive('a', T0 + 29 * DAY).length === 1, 'day 29 is live');
ok(E.thrLive('a', T0 + 31 * DAY).length === 0, 'day 31 is gone');
ok(E.thrOffer('a', T0 + 31 * DAY, {}) === null, 'and is never offered');
rec('a', [row('the sister thing')], T0 + 31 * DAY);
ok(JSON.stringify(mem).indexOf('boss') < 0, 'an expired row is dropped from the store on the next write');

g('OFFER · one thread, in the friend voice, once a day');
bind();
rec('a', [row('the boss thing')], T0);
const o1 = E.thrOffer('a', T0 + DAY / 2, {});
ok(o1 && o1.row.p === 'the boss thing', 'a live thread is offered');
ok(o1 && o1.line === 'Last time you were on the boss thing. Want to pick that up?', 'in the friend voice: ' + (o1 && o1.line));
ok(o1 && o1.line.indexOf('\u2014') < 0 && o1.line.split('?').length === 2, 'no em dash, one question');
ok(E.thrOffer('a', T0 + DAY / 2, {}) !== null, 'an offer not yet said is still on offer (asking does not spend it)');
E.thrOffered('a', T0 + DAY / 2);
ok(E.thrOffer('a', T0 + DAY / 2 + 3600e3, {}) === null, 'said once, it is not offered again the same day');
ok(E.thrOffer('a', T0 + 2 * DAY, {}) !== null, 'and is offered again the next day');
bind();
rec('a', [row('the boss thing')], T0);
ok(E.thrOffer('a', T0 + 1000, { said: true, micMs: 5000 }) === null, 'never in the first twenty seconds of a mic open if the person has started talking');
ok(E.thrOffer('a', T0 + 1000, { said: true, micMs: 25000 }) !== null, 'after twenty seconds it may be');
ok(E.thrOffer('a', T0 + 1000, { said: false, micMs: 5000 }) !== null, 'a person who has said nothing is offered it at once');
bind();
rec('a', [row('the funeral', 'moment', true)], T0);
ok(E.thrOffer('a', T0 + 1000, {}) === null, 'never a thread about a loss');
ok(E.thrOffer('a', T0 + 1000, { raised: true }) !== null, 'unless the person raised it');
rec('a', [row('the boss thing')], T0 + 2000);
ok(E.thrOffer('a', T0 + 3000, {}).row.p === 'the boss thing', 'a loss thread is passed over for the next one');
ok(E.thrLive('a', T0 + 3000).some(x => x.p === 'the funeral'), 'and is kept in the ledger');
bind();
ok(E.thrOffer('a', T0, {}) === null, 'a blank ledger offers nothing');
ok(E.thrOffer('', T0, {}) === null && E.thrOffer(null, T0, {}) === null, 'and a missing profile offers nothing');

g('NO · closes it for seven days');
bind();
rec('a', [row('the boss thing')], T0);
E.thrDecline('a', T0 + 1000);
ok(E.thrOffer('a', T0 + 2 * DAY, {}) === null, 'two days after a no: nothing');
ok(E.thrOffer('a', T0 + 6.9 * DAY, {}) === null, 'six days after a no: nothing');
ok(E.thrOffer('a', T0 + 7.1 * DAY, {}) !== null, 'seven days after a no: offered again');
ok(E.thrLive('a', T0 + 2 * DAY).length === 1, 'and the thread itself is kept');
bind();
rec('a', [row('the boss thing')], T0);
E.thrAccept('a', 'the boss thing', T0 + 1000);
ok(E.thrOffer('a', T0 + 2 * DAY, {}) !== null, 'a yes does not close it');

g('ANSWER · what a yes and a no are');
['yes', 'Yes.', 'yeah', 'sure', 'okay', 'yes please', 'let us', 'go on', 'yep', 'please'].forEach(t => ok(E.thrAnswer(t) === 'yes', '"' + t + '" is a yes'));
['no', 'No.', 'nope', 'not now', 'not today', 'no thanks', 'nah', 'later', 'maybe later'].forEach(t => ok(E.thrAnswer(t) === 'no', '"' + t + '" is a no'));
['my boss yelled at me today and then I yes said nothing', 'I was at the shops', '', 'what were we on', 'yes the boss was there and he shouted at everyone in the room'].forEach(t => ok(E.thrAnswer(t) === '', '"' + t + '" is neither'));

g('FORGET · profDelete takes the threads with it');
bind();
rec('keep', [row('the boss thing')]); rec('gone', [row('the sister thing')]);
ok(E.thrForget('gone').ok && E.thrLive('gone', T0).length === 0, 'thrForget empties the profile');
ok(E.thrLive('keep', T0).length === 1, 'and leaves the others');
ok(E.thrForget('nobody').ok, 'forgetting a profile with nothing is not a failure');
bind();
E.thrForget('x');
ok(Object.keys(mem).length === 0, 'and writes nothing when there was nothing');
{
  bind();
  const p = E.profCreate('Delta'), q = E.profCreate('Echo');
  ok(p && q, 'two profiles exist: ' + JSON.stringify(E.profErr && E.profErr()));
  rec(p.id, [row('the boss thing')]); rec(q.id, [row('the sister thing')]);
  let r = null; try { r = E.profDelete(q.id); } catch (e) { r = { err: e.message }; }
  ok(r && r.id === q.id, 'profDelete ran: ' + JSON.stringify(r));
  ok(E.thrLive(q.id, T0).length === 0, 'and the deleted profile has no threads left');
  ok(E.thrLive(p.id, T0).length === 1, 'while the other profile keeps its own');
}

g('EXAMPLE · a worked example never writes');
bind();
const ex = rec('ex', [row('the boss thing')], T0, false);
ok(!ex.ok && Object.keys(mem).length === 0, 'a worked example writes nothing: ' + JSON.stringify(ex));
const no = E.thrDecline('ex', T0, false), oo = E.thrOffered('ex', T0, false);
ok(Object.keys(mem).length === 0, 'and neither does its no nor its offer');

g('STORE · a store that fails is reported and nothing is claimed');
E.bindStore(() => null, () => { throw new Error('QuotaExceededError'); });
ok(rec('a', [row('the boss thing')]).ok === false, 'a refused write says so');
E.bindStore(() => 'not json {', () => {});
ok(E.thrLive('a', T0).length === 0, 'an unreadable ledger reads as empty and does not throw');

g('BRIEF · "Open thread: <phrase>" inside the cap');
const who = { names: [], emails: [], ids: [] };
const b = E.srcPersonBrief({ cq: 62, band: 'Embodied', laws: ['Letting Go'], feelings: ['grief'], places: ['the heart'], thread: 'the boss thing' }, who, []);
ok(b && /Open thread: the boss thing\./.test(b.text), 'the brief carries the line: ' + (b && b.text.slice(-120)));
ok(b.parts.some(x => x.k === 'thread'), 'as its own part');
ok(b.chars <= E.SRC_BRIEF_MAX && b.text.length <= E.SRC_BRIEF_MAX, 'inside the cap');
const big = E.srcPersonBrief({ cq: 62, band: 'Embodied', laws: ['Letting Go', 'Honesty', 'Presence'], feelings: ['grief', 'guilt', 'fear'], places: ['the heart', 'the throat'],
  becoming: 'x'.repeat(100), mask: 'The Peacekeeper', releasing: 'First, because ' + 'y'.repeat(190), lastRelease: 'Tuesday, grief', practice: '4 days running, today not done',
  ritual: 'The Emotional Scan', stack: 'Your root is Fire. ' + 'z'.repeat(140), change: 'w'.repeat(150), topic: 'the throat', thread: 'the boss thing',
  excerpts: ['a '.repeat(100), 'b '.repeat(100), 'c '.repeat(100)] }, who, []);
ok(big.text.length <= E.SRC_BRIEF_MAX, 'a full brief with a thread is still inside the cap: ' + big.text.length);
ok(/Open thread: the boss thing\./.test(big.text), 'and the thread survives the cut');
const sk = E.srcPersonBrief({ cq: 62, thread: 'the boss thing' }, who, ['thread']);
ok(!/Open thread/.test(sk.text), 'a thread the last reply used is left out');
ok(E.srcBriefSaid('How is the boss thing now?', b).indexOf('thread') >= 0, 'and a reply that said it is read as having used it');
const nm = E.srcPersonBrief({ cq: 62, thread: 'call Marisol about it' }, { names: ['Marisol'], emails: [], ids: [] }, []);
ok(!/Marisol/.test(nm.text), 'a name in a phrase is a bracket before it leaves');

g('HUB · what were we on');
['what were we on', 'where did we leave off', 'what was I on', 'what were we talking about', 'where were we', 'what did we leave open', 'what is open'].forEach(t => {
  const r = E.hubIntent(t, {}); ok(r && r.intent === 'thread', '"' + t + '" is the thread intent: ' + JSON.stringify(r)); });
['what are we talking about', 'where are we going to eat', 'what were we on about the boss and then he said no and I walked out of the room and cried',
 'the thing is where did we leave off the money'].forEach(t => ok(E.hubIntent(t, {}) === null, 'a story is not the intent: ' + t));
ok(E.hubIntent('what were we on', { story: true }) === null, 'and inside a story it is story text');
bind();
rec('a', [row('the boss thing'), row('the sister thing')], T0);
const w = E.thrWhere('a', T0 + 1000);
ok(w && w.line === 'We were on the boss thing. Start there whenever you like.', 'it answers from the ledger: ' + JSON.stringify(w));
bind();
const w0 = E.thrWhere('a', T0);
ok(w0 && w0.line === 'Nothing is open right now.', 'and says so when there is nothing: ' + JSON.stringify(w0));
rec('a', [row('the funeral', 'moment', true)], T0);
ok(E.thrWhere('a', T0 + 1000).line.indexOf('the funeral') >= 0, 'a person who asks is told even a loss thread, they raised it');

console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('\nFAILED:\n' + fails.join('\n')); process.exit(1); }
