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
   EXPIRY   thirty days for a finished or dropped row; an unfinished one stays
            (27 December)
   OFFER    one thread, once a day, in the friend voice; never in the first
            twenty seconds of a mic open if the person has started talking;
            never a loss thread unless the person raised it
   NO       a no (not now, no) rests that one thread for seven days and "drop
            it" drops that one until they raise it (24 December); a yes does neither
   DAY      the person's own day, in every zone, across both midnights
   TWO      two stories about one person are two rows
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

g('EXPIRY · thirty days, for what is finished or dropped');
bind();
rec('a', [row('the boss thing')], T0);
ok(E.thrLive('a', T0 + 29 * DAY).length === 1, 'day 29 is live');
ok(E.thrLive('a', T0 + 31 * DAY).length === 1, 'day 31, still unfinished, is still there (27 December)');
E.thrDrop('a', 'the boss thing', T0 + 1000, true);
ok(E.thrOffer('a', T0 + 31 * DAY, {}) === null, 'a dropped one is never offered');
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

g('DAY · one offer a day at every hour, in every zone, 24 December');
/* off is what the page passes: minutes to add to UTC (storyui.js srcThrOff). A visit every five minutes for three
   days, each one offered if the ledger allows it and spent when it is, from every half hour start in every zone. */
{
  const HM = 36e5, local = (t, off) => new Date(t + off * 6e4).toISOString().slice(0, 10), Z0 = Date.parse('2026-12-24T00:00:00Z');
  const zones = [-720, -600, -480, -300, -210, 0, 60, 330, 345, 540, 720, 765, 840];
  let twice = [], soon = [], dry = [];
  zones.forEach(off => { for (let h = 0; h < 48; h++) {
    bind(); rec('a', [row('the boss thing')], Z0 - DAY);
    const at = [], from = Z0 + h * HM / 2;
    for (let t = from; t < from + 3 * DAY; t += 3e5) if (E.thrOffer('a', t, { off })) { E.thrOffered('a', t, true, off); at.push(t); }
    const days = at.map(t => local(t, off));
    if (new Set(days).size !== days.length) twice.push(off + '@' + h / 2);
    if (at.some((t, i) => i && t - at[i - 1] < 6 * HM)) soon.push(off + '@' + h / 2);
    if (at.length < 3) dry.push(off + '@' + h / 2); } });
  ok(!twice.length, 'never two on one of the person\'s own days: ' + twice.length + ' starts broke it ' + twice.slice(0, 4));
  ok(!soon.length, 'never two inside six hours, across local midnight and across UTC midnight: ' + soon.length + ' ' + soon.slice(0, 4));
  ok(!dry.length, 'and the next day it is offered again: ' + dry.length + ' starts went quiet ' + dry.slice(0, 4));
  const six = Date.parse('2026-12-25T02:00:00Z'); /* 6 pm on the 24th in Oakland */
  bind(); rec('a', [row('the boss thing')], six - 1000);
  E.thrOffered('a', six, true, -480);
  ok(E.thrOffer('a', six + 3e5, { off: -480 }) === null, 'Oakland, 6 pm: a spent offer does not come back at five past');
  const noon = six - 6 * HM;
  bind(); rec('a', [row('the boss thing')], noon - 1000);
  E.thrOffered('a', noon, true, -480);
  ok(E.thrOffer('a', noon + 3e5, { off: -480 }) === null, 'Oakland, noon: nor at five past twelve');
  bind(); rec('a', [row('the boss thing'), row('the sister thing')], noon - 1000);
  E.thrDecline('a', noon, true, E.thrLive('a', noon)[0], -480);
  ok(E.thrOffer('a', noon + 3e5, { off: -480 }) === null, 'nor does a no buy the next thread five minutes later');
  bind(); rec('a', [row('the boss thing')], six - 1000);
  E.thrAccept('a', E.thrLive('a', six)[0], six, true, -480);
  ok(E.thrOffer('a', six + 3e5, { off: -480 }) === null, 'and a yes said over the offer spends the day too');
  bind(); rec('a', [row('the boss thing')], six - 1000);
  E.thrOffered('a', Date.parse('2026-12-24T23:00:00Z'), true, 540); /* 8 am on the 25th in Tokyo, then 5 pm on the 24th in Oakland */
  ok(E.thrOffer('a', Date.parse('2026-12-25T08:30:00Z'), { off: -480 }) === null, 'flying west does not buy a second one');
}

g('TWO STORIES · one person, two rows, 24 December');
bind();
rec('a', [{ p: 'the boss thing', a: 'moment', id: 'tone' }], T0);
rec('a', [{ p: 'the boss thing', a: 'person', id: 'ttwo' }], T0 + DAY);
{
  let two = E.thrLive('a', T0 + DAY);
  ok(two.length === 2 && two.some(x => x.id === 'tone' && x.t === T0) && two.some(x => x.id === 'ttwo'), 'a second boss story leaves the first where it was: ' + JSON.stringify(two.map(x => x.id)));
  E.thrDecline('a', T0 + DAY + 1000, true, two[0], 0);
  two = E.thrLive('a', T0 + DAY + 2000);
  ok(two.length === 2 && two.filter(x => x.n).length === 1 && two.filter(x => x.n)[0].id === 'ttwo', 'a no marks the one that was offered and not the other: ' + JSON.stringify(two));
  ok(E.thrOffer('a', T0 + 3 * DAY, {}) === null, 'and the same words are not asked again through the older row');
  rec('a', [row('the boss thing', 'why')], T0 + DAY + 3000);
  ok(E.thrLive('a', T0 + DAY + 4000).length === 2, 'the bare phrase said again freshens one of them and loses neither');
  bind(); rec('a', [{ p: 'the boss thing', a: 'moment', id: 'tone' }], T0); rec('a', [{ p: 'the boss thing', a: 'person', id: 'ttwo' }], T0 + DAY);
  E.thrAccept('a', { id: 'tone', p: 'the boss thing' }, T0 + 2 * DAY, true, 0);
  ok(E.thrLive('a', T0 + 2 * DAY)[0].id === 'tone' && E.thrLive('a', T0 + 2 * DAY).filter(x => x.t === T0 + 2 * DAY).length === 1, 'a yes takes up the one that was offered');
  bind(); rec('a', [row('the boss thing')], T0); rec('a', [{ p: 'the boss thing', a: 'person', id: 'ttwo' }], T0 + DAY);
  ok(E.thrLive('a', T0 + DAY).length === 2, 'a row with no id from another day is not swallowed by a new story');
  bind(); rec('a', [{ p: 'the dad thing', a: 'moment', id: 'tone' }], T0); rec('a', [{ p: 'the dad thing', a: 'moment', id: 'ttwo', loss: true }], T0 + 1000);
  ok(E.thrOffer('a', T0 + 2 * DAY, {}) === null, 'a loss under the same words keeps the older row from being offered cold');
}

g('ONE THREAD · a no rests one, drop it drops one, 24 December');
bind();
rec('a', [row('the sister thing')], T0 - 1000); rec('a', [row('the boss thing')], T0);
E.thrDecline('a', T0 + 1000, true, { p: 'the boss thing' }, 0);
{
  const at = d => { const o = E.thrOffer('a', T0 + d * DAY, {}); return o && o.row.p; };
  ok(at(2) === 'the sister thing', 'two days after a no to the boss, the sister is still on offer: ' + at(2));
  ok(at(6.9) === 'the sister thing' && at(7.1) === 'the boss thing', 'and the boss comes back after seven days and not before');
  ok(E.thrLive('a', T0 + 2 * DAY).length === 2, 'both are kept');
  ok(E.thrWhere('a', T0 + DAY).row.p === 'the sister thing', 'asked where we were, the resting one is not the first answer');
  rec('a', [row('the boss thing')], T0 + 3 * DAY);
  ok(at(4) === 'the boss thing', 'a person who raises it again has ended its rest: ' + at(4));
  const drop = typeof E.thrDrop === 'function' ? E.thrDrop('a', { p: 'the boss thing' }, T0 + 4 * DAY) : {};
  ok(drop.ok && drop.row, 'drop it lands on a row: ' + JSON.stringify(drop));
  ok(at(5) === 'the sister thing' && at(20) === 'the sister thing', 'a dropped thread is not offered, not even past seven days, and the other is: ' + at(20));
  ok(E.thrLive('a', T0 + 5 * DAY).every(x => x.p !== 'the boss thing') && E.thrWhere('a', T0 + 5 * DAY).row.p === 'the sister thing', 'nor handed to the model, nor named when asked');
  ok(JSON.parse(mem[E.THR_KEY]).by.a.rows.length === 2, 'and its row is still in the store');
  rec('a', [row('the boss thing')], T0 + 6 * DAY);
  ok(at(7) === 'the boss thing', 'until the person raises it');
  ['drop it', 'Drop it.', 'no, drop it', 'just drop it', 'please drop that'].forEach(t => ok(E.thrAnswer(t) === 'drop', '"' + t + '" is a drop'));
  ['I had to drop it off at school', 'he told me to drop it', 'drop it in the sea'].forEach(t => ok(E.thrAnswer(t) === '', '"' + t + '" is not'));
}

g('LAST MONTH · an older list loads and no row is lost, 24 December');
{
  const old = { by: { a: { rows: [{ p: 'the boss thing', t: T0, a: 'moment', open: true, loss: false }, { p: 'the sister thing', t: T0 - 5000, a: 'person', open: true, loss: false, id: 'told', lv: 2 },
    { p: 'the funeral', t: T0 - 9000, a: '', open: true, loss: true }], offered: '2026-12-22', no: T0 + 1000 } } };
  bind(); mem[E.THR_KEY] = JSON.stringify(old);
  const l = E.thrLive('a', T0 + 2 * DAY);
  ok(JSON.stringify(l.map(x => [x.p, x.t, x.a, x.id, x.lv])) === JSON.stringify(old.by.a.rows.map(x => [x.p, x.t, x.a, x.id, x.lv])), 'every row reads as it was written');
  ok(mem[E.THR_KEY] === JSON.stringify(old), 'and reading rewrote nothing');
  ok((E.thrOffer('a', T0 + 3 * DAY, {}) || { row: {} }).row.p === 'the sister thing', 'its old no rests the row it was about and frees the others');
  ok(E.thrOffer('a', T0 + 3600e3, { off: 780 }) === null, 'and its old offer still counts, in a zone where the date had already turned');
  rec('a', [row('the exam thing')], T0 + 3 * DAY);
  ok(E.thrLive('a', T0 + 3 * DAY).length === 4, 'a write on top keeps all three');
  let held = false; const before = mem[E.THR_KEY];
  E.bindStore(k => (mem[k] === undefined ? null : mem[k]), () => { throw new Error('QuotaExceededError'); });
  const d = E.thrDecline('a', T0 + 3 * DAY, true, { p: 'the exam thing' }, 0); held = d.ok === false && mem[E.THR_KEY] === before;
  ok(held, 'a no the browser refuses to keep says so and changes nothing: ' + JSON.stringify(d));
}

g('ROW · how it was said, the role, its story, 24 December');
{
  const iso = '2026-12-24T09:00:00.000Z';
  bind();
  const a = rec('a', [{ p: 'the boss thing', id: 'tr1', k: 'who', w: 'boss' }], T0);
  let r0 = E.thrLive('a', T0)[0];
  ok(a.ok && r0.k === 'who' && r0.w === 'boss' && r0.s === undefined, 'how and who are kept, and no story until there is one: ' + JSON.stringify(r0));
  rec('a', [{ p: 'the husband thing', id: 'tr1', k: 'did', w: 'husband' }], T0 + 1000); r0 = E.thrLive('a', T0 + 1000)[0];
  ok(r0.k === 'who' && r0.w === 'boss', 'a later turn of the same story does not change how it opened');
  const st = typeof E.thrStory === 'function' ? E.thrStory('a', ['tr1'], iso) : {}; r0 = E.thrLive('a', T0 + 2000)[0];
  ok(st.ok && st.rows === 1 && r0.s === iso, 'its entry is named once that is kept: ' + JSON.stringify(st));
  bind();
  const b = rec('a', [{ p: 'his usual thing', id: 'tr2', k: 'past', w: 'Marisol', s: 'yesterday' }], T0); r0 = E.thrLive('a', T0)[0];
  ok(b.ok && JSON.stringify(b.left) === '["w","s"]' && r0.w === undefined && r0.s === undefined && r0.k === 'past', 'a name is refused as a role, a word as a date, each by name, and the thread is kept: ' + JSON.stringify(b));
  const c = rec('a', [{ p: 'the exam thing', id: 'tr3', k: 'sad' }], T0 + 1); 
  ok(JSON.stringify(c.left) === '["k"]' && E.thrLive('a', T0 + 1)[0].k === undefined, 'a guessed feeling is not a way of saying it');
  const d = rec('a', [{ p: 'the move', id: 'tr4', k: 'did', score: 7, feeling: 'fear', released: true }], T0 + 2);
  ok(d.ok && ['score', 'feeling', 'released'].every(x => !(x in E.thrLive('a', T0 + 2)[0])), 'a score, a feeling and a released mark are never written');
  bind(); const x = typeof E.thrStory === 'function' ? E.thrStory('ex', ['tr1'], iso, false) : { ok: true };
  ok(x.ok === false && !Object.keys(mem).length, 'a worked example writes no story');
}

g('ANSWER · what a yes and a no are');
['yes', 'Yes.', 'yeah', 'sure', 'okay', 'yes please', 'let us', 'go on', 'yep', 'please'].forEach(t => ok(E.thrAnswer(t) === 'yes', '"' + t + '" is a yes'));
['no', 'No.', 'nope', 'not now', 'not today', 'no thanks', 'nah', 'later', 'maybe later'].forEach(t => ok(E.thrAnswer(t) === 'no', '"' + t + '" is a no'));
/* wordings nobody tuned for, 25 December: a no said any of these ways was not kept, so the offer came back the next day */
["nah not right now", 'not tonight', 'leave it', 'forget it', 'skip it', 'I would rather not', "I'd rather not", "I don't feel like it", 'not in the mood', 'no, something else', 'no, not yet'].forEach(t => ok(E.thrAnswer(t) === 'no', '"' + t + '" is a no too'));
["yeah let's do that", "yes let's", 'sure, go ahead', "okay let's go", 'why not', 'absolutely', 'of course', 'I guess so', 'yeah sure'].forEach(t => ok(E.thrAnswer(t) === 'yes', '"' + t + '" is a yes too'));
['I forget it sometimes', 'leave it to my dad', 'he said forget it', 'why not me', "let's see him try", 'tonight was not good', 'something else happened', 'alright'].forEach(t => ok(E.thrAnswer(t) === '', '"' + t + '" is a turn of its own'));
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

g('PIN · one story is one thread, 22 December (CQ review step 3)');
/* the owner's story: boss, then husband, then dad was three threads, and the model lost the boss by the
   time dad came. The id is pinned when the story starts and later turns attach to it. */
const turn = (st, text, ph, now) => { const r = E.thrPin(st, text, ph, now); if (r && r.item) rec('a', [r.item], now); return r; };
bind();
const t1 = turn(null, 'My boss cut me off again.', 'the boss thing', T0);
ok(t1 && t1.state && t1.state.id && t1.item.id === t1.state.id && t1.item.p === 'the boss thing', 'the first turn of a story pins an id and the phrase: ' + JSON.stringify(t1 && t1.state));
const t2 = turn(t1.state, 'Then at home my husband does the same.', 'the husband thing', T0 + 60e3);
const t3 = turn(t2.state, 'It was my dad who started it, I was seven.', 'the dad thing', T0 + 120e3);
ok(t2.item.id === t1.state.id && t3.item.id === t1.state.id, 'a new name in the same story keeps the pinned id');
ok(t3.item.p === 'the boss thing', 'and the thread keeps the phrase it was opened with: ' + t3.item.p);
const lvp = E.thrLive('a', T0 + 130e3);
ok(lvp.length === 1 && lvp[0].p === 'the boss thing' && lvp[0].id === t1.state.id, 'boss, husband and dad are one row: ' + JSON.stringify(lvp.map(x => x.p)));
ok(lvp[0].t === T0 + 120e3, 'its time is the last turn that touched it');
const t4 = turn(t3.state, 'Different thing. My sister borrowed money again.', 'the sister thing', T0 + 180e3);
ok(t4.item.id !== t1.state.id && t4.item.p === 'the sister thing', 'a person who clearly starts a new story gets a new thread');
ok(E.thrLive('a', T0 + 190e3).length === 2, 'and the old one is still there');
['something else', 'on another note', 'a different story', 'new topic', 'unrelated but', 'can I tell you about something else', 'switching gears'].forEach(x =>
  ok(E.thrNewStory(x + ' my mum called') === true, 'a clear new story: "' + x + '"'));
['my husband said the same thing', 'it was a different day at the office', 'and then my dad called', 'something else made me angry too in the meeting with my boss'].forEach(x =>
  ok(E.thrNewStory(x) === false, 'not a new story: "' + x + '"'));
const t5 = turn(t3.state, 'Ages later, my boss again.', 'the boss thing', T0 + 120e3 + E.THR_PIN_MS + 1000);
ok(t5.item.id !== t3.state.id, 'a story left alone past the pin window starts again');
ok(E.thrPin(null, 'hello there', '', T0) === null, 'no phrase and nothing pinned is no thread');
const t6 = E.thrPin(t1.state, 'and then nothing happened', '', T0 + 5e3);
ok(t6 && t6.item.id === t1.state.id && t6.item.p === 'the boss thing', 'a turn with no phrase of its own still belongs to the pinned thread');
/* thrRecord must MERGE: a row rewritten from the item alone drops every field it was not handed */
bind();
rec('a', [{ p: 'the boss thing', a: 'person', id: 'tpin1' }], T0);
const rawk = JSON.parse(mem[E.THR_KEY]); rawk.by.a.rows[0].lv = 3; rawk.by.a.rows[0].ans = ['moment']; mem[E.THR_KEY] = JSON.stringify(rawk);
rec('a', [{ p: 'the husband thing', a: 'feeling', id: 'tpin1' }], T0 + 1000);
const mg = JSON.parse(mem[E.THR_KEY]).by.a.rows;
ok(mg.length === 1 && mg[0].lv === 3 && JSON.stringify(mg[0].ans) === '["moment"]', 'a merge keeps the fields it was not handed: ' + JSON.stringify(mg[0]));
ok(mg[0].p === 'the boss thing' && mg[0].a === 'feeling' && mg[0].t === T0 + 1000, 'under the pinned phrase, with the new angle and time');
bind();
rec('a', [{ p: 'the boss thing', a: 'person' }], T0);
rec('a', [{ p: 'the boss thing', a: 'moment', id: 'tpin2' }], T0 + 1000);
const lg = E.thrLive('a', T0 + 2000);
ok(lg.length === 1 && lg[0].id === 'tpin2', 'a row from before ids existed is matched by its phrase and given the id: ' + JSON.stringify(lg));
bind();
rec('a', [{ p: 'the funeral', a: 'moment', id: 'tpin3', loss: true }], T0);
rec('a', [{ p: 'the funeral', a: 'moment', id: 'tpin3', loss: false }], T0 + 1000);
ok(E.thrLive('a', T0 + 2000)[0].loss === true, 'a loss flag set once stays set through a merge');

g('HUB · what were we on');
['what were we on', 'where did we leave off', 'what was I on', 'what were we talking about', 'where were we', 'what did we leave open', 'what is open'].forEach(t => {
  const r = E.hubIntent(t, {}); ok(r && r.intent === 'thread', '"' + t + '" is the thread intent: ' + JSON.stringify(r)); });
['what are we talking about', 'where are we going to eat', 'what were we on about the boss and then he said no and I walked out of the room and cried',
 'the thing is where did we leave off the money'].forEach(t => ok(E.hubIntent(t, {}) === null, 'a story is not the intent: ' + t));
ok(E.hubIntent('what were we on', { story: true }) === null, 'and inside a story it is story text');
bind();
rec('a', [row('the boss thing'), row('the sister thing')], T0);
const w = E.thrWhere('a', T0 + 1000);
ok(w && w.line === 'We were on the boss thing. What\u2019s happened with it since?', 'it answers from the ledger: ' + JSON.stringify(w));
bind();
const w0 = E.thrWhere('a', T0);
ok(w0 && w0.line === 'Nothing is open right now.', 'and says so when there is nothing: ' + JSON.stringify(w0));
ok(E.thrWhere('a', T0, 'the boss thing').line === w.line, 'what the talk is on now comes first, before it is written');
rec('a', [row('the funeral', 'moment', true)], T0);
ok(E.thrWhere('a', T0 + 1000).line.indexOf('the funeral') >= 0, 'a person who asks is told even a loss thread, they raised it');

g('CLOSED and LATER · a finished release, and the day after it');
bind();
rec('r', [row('the dad thing')], T0); E.thrRecord('r', [{ id: 'tboss', p: 'the boss thing' }], { now: T0 + 1000, own: true });
ok(E.thrClose('r', { id: 'tboss', p: 'the boss thing' }, T0 + 2000, true).ok && E.thrWhere('r', T0 + 2000).row.p === 'the dad thing', 'a closed thread is not where we were');
ok(E.thrOffer('r', T0 + DAY, {}).row.p === 'the dad thing', 'and is not offered');
ok(E.thrClose('r', 'the dad thing', T0 + 2000, true).ok && E.thrWhere('r', T0 + 2000).row === null, 'a row with no id closes by its phrase, and then nothing is open');
E.thrRecord('r', [{ id: 'tboss', p: 'the boss thing' }], { now: T0 + 3000, own: true });
ok(E.thrWhere('r', T0 + 3000).row.p === 'the boss thing', 'talked about again, it is open again');
ok(E.thrClose('r', 'nothing here', T0, true).row === false && !E.thrClose('r', '', T0, true).ok, 'closing nothing says so');
ok(!E.thrClose('r', { id: 'tboss', p: 'the boss thing' }, T0 + 4000, false).ok && E.thrWhere('r', T0 + 4000).row, 'a worked example closes nothing');
const rc = { id: 'q1', pid: 'k', t: new Date(T0).toISOString(), addr: [1] }, on = { day: '2026-12-01', today: '2026-12-02' };
ok(E.thrBack('k', rc, T0 + DAY, on) === true, 'the next day a receipt may be asked about');
ok(!E.thrBack('k', rc, T0 + 3600e3, { day: '2026-12-01', today: '2026-12-01' }), 'not on its own day');
ok(!E.thrBack('m', rc, T0 + DAY, on), 'not for another record');
ok(!E.thrBack('k', rc, T0 + DAY, Object.assign({ said: true }, on)), 'not once the person has begun to talk');
ok(!E.thrBack('k', rc, T0 + 31 * DAY, on), 'not past thirty days');
E.thrBacked('k', 'q1', T0 + DAY, true); ok(!E.thrBack('k', rc, T0 + 5 * DAY, on), 'once heard, never again');
ok(E.thrBack('k', Object.assign({}, rc, { id: 'q2' }), T0 + 5 * DAY, on), 'and the next release may be');
E.thrBacked('k', 'q1', T0 + 5 * DAY, true, 0, true); ok(!E.thrBack('k', Object.assign({}, rc, { id: 'q2' }), T0 + 7 * DAY, on), 'but not in the week after a no');
ok(E.thrBack('k', Object.assign({}, rc, { id: 'q2' }), T0 + 12.1 * DAY, on), 'and it may be after that week');

console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('\nFAILED:\n' + fails.join('\n')); process.exit(1); }
