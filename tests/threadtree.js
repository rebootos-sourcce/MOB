#!/usr/bin/env node
/* ============================================================
   THREADS THAT GO DOWN TO THE ROOT, 27 December. node tests/threadtree.js

   The owner: "as she pulls on the thread and the threads get longer, she sees
   not only the length but what they're connected to... when a person
   acknowledges or releases, then she can start trimming." Headless, over
   engine.js. Every person and story here is invented.

   Read the counts off the run. No count is typed into this file.
   ============================================================ */
'use strict';
const path = require('path');
const E = require(path.resolve(process.env.ENGINE || 'engine.js'));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = x => JSON.stringify(x);
const DAY = 864e5, T0 = Date.parse('2026-12-27T09:00:00Z');
let mem = {};
const bind = () => { mem = {}; E.bindStore(k => (mem[k] === undefined ? null : mem[k]), (k, v) => { mem[k] = String(v); }, k => { delete mem[k]; }); };
const state = pid => JSON.parse(mem[E.THR_KEY]).by[pid || 'a'];
const stored = (id, pid) => state(pid).rows.filter(r => r.id === id)[0];
const open = (id, p, extra) => E.thrRecord('a', [Object.assign({ id, p, a: 'moment' }, extra)], { now: T0, own: true });
const add = (id, p, extra, at) => E.thrAddPiece('a', { id, p: '' }, Object.assign({ p }, extra), at || T0 + 1000, true);
const R = id => ({ id, p: '' });
/* one invented thread, story to program */
const chain = () => {
  bind(); open('tchoir', 'the teacher thing');
  add('tchoir', 'the teacher stopped my solo');
  add('tchoir', 'I mouth the words now');
  add('tchoir', 'so nobody hears me get it wrong');
  add('tchoir', 'if I am heard I will be laughed at');
};

g('OLD · a ledger saved before pieces loads as it was');
bind();
const old = { by: { a: { rows: [{ p: 'the boss thing', t: T0, a: 'person', open: true, loss: false, id: 'tboss', lv: 3 }, { p: 'the exam thing', t: T0 - DAY, a: 'moment', open: true, loss: false }], offered: '', at: 0 } } };
mem[E.THR_KEY] = J(old);
ok(J(E.thrRows('a')) === J(old.by.a.rows), 'every row reads as written, with nothing added');
ok(E.thrLive('a', T0).length === 2 && mem[E.THR_KEY] === J(old), 'and reading rewrites nothing');
ok(J(E.thrMeasure('a', { id: 'tboss' })) === J({ id: 'tboss', p: 'the boss thing', length: 0, depth: 0, root: 0, left: 0, links: 0, complete: false }), 'a row with no pieces measures as nothing and is not complete');
const late = E.thrAddPiece('a', { p: 'the exam thing' }, { p: 'I never checked my answers' }, T0 + 5, true);
ok(late.ok && late.id && late.piece === 1, 'a row from before ids is given one the first time it is pulled on: ' + J(late));
ok(E.thrMeasure('a', { p: 'the exam thing' }).id === late.id && E.thrMeasure('a', { id: late.id }).length === 1, 'and is still found by its phrase, and by the id that now lasts');

g('BROKEN · refused, never written over');
['not json {', '[1,2]', '{"by":7}', 'null'].forEach(bad => {
  bind(); mem[E.THR_KEY] = bad;
  const w = E.thrRecord('a', [{ p: 'the boss thing' }], { now: T0, own: true });
  ok(!w.ok && w.err === 'Broken' && mem[E.THR_KEY] === bad && E.thrLive('a', T0).length === 0, 'stored ' + bad + ' reads empty and no write lands on it: ' + J(w));
});
bind(); mem[E.THR_KEY] = 'not json {';
ok(!add('tx', 'anything').ok && mem[E.THR_KEY] === 'not json {', 'nor does a piece');
ok(/couldn.t read your saved threads/.test(E.thrWhere('a', T0).line), 'asked where we were, it says they could not be read');
ok(E.thrForget('a').ok && mem[E.THR_KEY] === J({ by: {} }), 'deleting a profile clears an unreadable ledger, so no words stay behind');
bind();
mem[E.THR_KEY] = J({ by: { a: { rows: [{ p: 'the boss thing', t: T0, open: true, id: 'tb', pc: [null, 7, { i: 1, p: 'he shouted', l: 1, u: 9, t: T0, s: 'open' }, { i: 1, p: 'twice', l: 1, t: T0, s: 'open' }, { i: 2, p: 'x', l: 9, t: T0, s: 'open' }, { i: 3, p: 'y', l: 2, t: T0, s: 'gone' }, { i: 4, p: 'call 5551234', l: 2, t: T0, s: 'open' }] }], ln: 'junk' } } });
const bm = E.thrMeasure('a', { id: 'tb' });
ok(bm.length === 1 && bm.depth === 1 && bm.links === 0, 'a broken piece and a broken link list are left out, not trusted: ' + J(bm));
ok(E.thrGroup('a', { id: 'tb' }, T0).threads[0].pieces[0].u === 0, 'and a parent that is not there is no parent');

g('CHAIN · down to the root');
chain();
let m = E.thrMeasure('a', R('tchoir'));
ok(m.length === 4 && m.depth === 4 && m.root === 4 && m.left === 4 && !m.complete, 'four pieces, each pulled from the last: ' + J(m));
ok(J(stored('tchoir').pc.map(x => [x.i, x.l, x.u, x.s])) === J([[1, 1, 0, 'open'], [2, 2, 1, 'open'], [3, 3, 2, 'open'], [4, 4, 3, 'open']]), 'level and parent follow');
const five = add('tchoir', 'my voice is welcome', { u: 4, l: 5 });
m = E.thrMeasure('a', R('tchoir'));
ok(five.ok && m.depth === 4 && m.root === 4 && m.left === 4 && m.length === 5, 'the opposite is kept beside it, never counted as left and never the root: ' + J(m));
ok(add('tchoir', 'deeper still').ok && stored('tchoir').pc[5].l === 4 && stored('tchoir').pc[5].u === 4, 'a deeper pull under the program is still the program, never an opposite by default');
const again = add('tchoir', 'I mouth the words now');
ok(again.ok && again.same && again.piece === 2 && stored('tchoir').pc.length === 6, 'the same words are the same piece: ' + J(again));
ok(add('tchoir', 'a side branch', { u: 1, l: 2 }).ok && stored('tchoir').pc[6].u === 1, 'a piece may be pulled from any piece');
ok(add('tchoir', 'x y', { u: 99 }).err === 'NoParent' && add('tchoir', 'x y', { l: 6 }).err === 'BadLevel', 'a parent or a level that is not there is refused by name');
ok(add('tchoir', '[name] laughed').err === 'Nothing' && add('tchoir', 'dial 0215551234').err === 'Nothing', 'a stripped name or a number is not a piece');
ok(add('tchoir', 'I want to kill myself').err === 'Held', 'and a crisis line is never kept');
ok(add('tnone', 'hello there').err === 'NoThread', 'a piece needs its thread');
add('tchoir', 'w'.repeat(30) + ' ' + 'z'.repeat(40));
ok(stored('tchoir').pc.every(x => x.p.length <= 48), 'a long phrase is cut to 48');

g('SEEN AND TRIM');
chain();
ok(E.thrSee('a', R('tchoir'), 2, true).state === 'seen' && stored('tchoir').pc[1].s === 'seen', 'a yes marks a piece seen');
const tr = E.thrTrim('a', R('tchoir'), 3, true);
ok(tr.ok && tr.left === 3 && !tr.complete, 'a release trims one piece: ' + J(tr));
ok(J(stored('tchoir').pc.map(x => x.s)) === J(['open', 'seen', 'released', 'open']), 'and only that one: ' + J(stored('tchoir').pc.map(x => x.s)));
ok(E.thrSee('a', R('tchoir'), 3, true).state === 'released', 'seeing it after does not bring it back');
ok(E.thrTrim('a', R('tchoir'), 42, true).err === 'NoPiece', 'trimming no piece says so');
[1, 2, 3].forEach(i => E.thrTrim('a', R('tchoir'), i, true));
m = E.thrMeasure('a', R('tchoir'));
ok(!m.complete && m.left === 1 && E.thrLive('a', T0 + 2000).length === 1, 'all but the root is not complete: ' + J(m));
const last = E.thrTrim('a', R('tchoir'), 4, true);
ok(last.complete && last.left === 0 && stored('tchoir').open === false, 'the root released too, it is complete');
ok(E.thrLive('a', T0 + 2000).length === 0 && E.thrOffer('a', T0 + 2 * DAY, {}) === null, 'and is never offered');

chain(); add('tchoir', 'my voice is welcome', { l: 5 });
ok(E.thrTrim('a', R('tchoir'), 5, true).err === 'Opposite' && !E.thrFinish('a', R('tchoir'), 5, T0, true).trimmed && stored('tchoir').pc[4].s === 'open', 'an opposite is never released');
[1, 2, 3].forEach(i => E.thrTrim('a', R('tchoir'), i, true));
ok(E.thrTrim('a', R('tchoir'), 4, true).complete && stored('tchoir').open === false && E.thrMeasure('a', R('tchoir')).left === 0, 'and does not block complete');
chain(); [1, 2, 3, 4].forEach(i => E.thrTrim('a', R('tchoir'), i, true));

g('SAID · a piece out of a turn');
const sd = E.thrSaid('So I kept my mouth shut.', '');
ok(sd && sd.p === 'I kept my mouth shut' && sd.l < 4, 'a short turn is the piece, in their words: ' + J(sd));
ok(E.thrSaid('I have to be perfect', '').l === 4 && E.thrSaid('the quiet one at dinner', 'What is that protecting?').l === 3, 'a belief is the program, an answer about what it protects is level 3');
ok([' yes', 'no thanks', 'what do you mean?', 'open the map', 'I want to kill myself', 'the dog'].every(t => E.thrSaid(t, '') === null), 'a yes, a question, a command, a crisis line or two words is no piece');
ok(E.thrSaid('well there was a great deal going on that afternoon and the bus was late and nobody rang', '') === null, 'a long turn with no phrase to take is never cut in half');

g('REOPEN · a new piece on the same thread');
const re = E.thrReopen('a', R('tchoir'), { p: 'it came back at the party' }, T0 + 3 * DAY, true);
ok(re.ok && re.piece === 5 && !E.thrMeasure('a', R('tchoir')).complete && E.thrMeasure('a', R('tchoir')).left === 1, 'the new piece is open and the old stay released: ' + J(re));
ok(E.thrOffer('a', T0 + 4 * DAY, {}).row.id === 'tchoir' && state().rows.length === 1, 'the same thread, offered again');
chain(); [1, 2, 3, 4].forEach(i => E.thrTrim('a', R('tchoir'), i, true));
open('tchoir', 'the teacher thing');
ok(E.thrOffer('a', T0 + 2 * DAY, {}) === null, 'said again with nothing new on it, a finished thread is still not offered');

g('FINISH · what a finished release calls');
chain();
let f = E.thrFinish('a', R('tchoir'), undefined, T0 + 2000, true);
ok(f.ok && !f.trimmed && stored('tchoir').open !== false && E.thrMeasure('a', R('tchoir')).left === 4, 'with no piece named nothing is trimmed and nothing closed');
ok(E.thrOffer('a', T0 + DAY, {}) === null, 'and it rests all the same');
f = E.thrFinish('a', R('tchoir'), 1, T0 + 2000, true);
ok(f.ok && f.trimmed && f.left === 3, 'with one named, that one: ' + J(f));
ok(E.thrOffer('a', T0 + DAY, {}) === null && E.thrOffer('a', T0 + 8 * DAY, {}).row.id === 'tchoir', 'the thing just let go rests a week, then the rest of the thread is still there');
open('tplain', 'the neighbour thing');
ok(E.thrFinish('a', R('tplain'), undefined, T0 + 2000, true).row === true && stored('tplain').open === false, 'a thread with no pieces closes as it always did');

g('REFRAME · the opposite, on a yes');
chain();
ok(E.thrReframe('a', R('tchoir'), 4, 'my voice is welcome', 'not entirely', true).err === 'NoYes' && stored('tchoir').pc[3].o === undefined, '"not entirely" keeps nothing');
ok(E.thrReframe('a', R('tchoir'), 4, 'my voice is welcome', 'yes', true).ok && stored('tchoir').pc[3].o === 'my voice is welcome', 'a yes keeps the opposite on that piece');

g('LINKS · a guess until they say yes');
const three = () => {
  chain();
  open('tfather', 'the dad thing', { w: 'dad' });
  add('tfather', 'I felt ashamed at dinner');
  open('twork', 'the manager thing', { w: 'manager' });
  add('twork', 'I felt so ashamed in the review');
  open('tsis', 'the sister thing', { w: 'sister' });
  add('tsis', 'if I am heard I will be laughed at', { l: 4 });
};
three();
const sug = E.thrLinkSuggest('a', T0 + 2000);
const find = (x, y) => sug.filter(s => [s.a.id, s.b.id].sort().join() === [x, y].sort().join())[0];
ok(find('tchoir', 'tsis') && find('tchoir', 'tsis').why === 'belief', 'the same belief is suggested: ' + J(find('tchoir', 'tsis')));
ok(find('tfather', 'twork') && find('tfather', 'twork').why === 'feel', 'the same feeling: ' + J(find('tfather', 'twork')));
ok(!find('tfather', 'tsis'), 'two threads that share nothing are not');
open('tdad2', 'the father thing', { w: 'father' });
ok(E.thrLinkSuggest('a', T0 + 2000).some(s => s.why === 'who' && s.on === 'father'), 'dad and father are one person');
const before = mem[E.THR_KEY];
E.thrLinkOffer('a', T0 + 2000, {});
ok(mem[E.THR_KEY] === before && E.thrMeasure('a', R('tchoir')).links === 0 && E.thrGroup('a', R('tchoir'), T0 + 2000).threads.length === 1, 'suggesting writes nothing, counts nothing, joins nothing');
const L = find('tchoir', 'tsis');
ok(E.thrLinkAnswer('a', L, 'not entirely', T0 + 2000, true).link === '' && mem[E.THR_KEY] === before, '"not entirely" is not a yes and not a no');
ok(E.thrLinkAnswer('a', L, 'yes', T0 + 2000, true).link === 'yes' && E.thrMeasure('a', R('tchoir')).links === 1, 'a yes joins them');
ok(E.thrLinkOffer('a', T0 + 3000, {}) === null && E.thrOffer('a', T0 + 3000, {}) === null, 'and that was the day\'s one offer');
ok(E.thrLinkOffer('a', T0 + 2 * DAY, {}) !== null, 'the next day there may be another');
const no = find('tfather', 'twork');
ok(E.thrLinkRefuse('a', no, T0 + 2 * DAY, true).ok, 'a no is kept');
ok(!E.thrLinkSuggest('a', T0 + 20 * DAY).some(s => [s.a.id, s.b.id].sort().join() === 'tfather,twork'), 'and that link is never suggested again, though both are still there');
ok(E.thrLinkAccept('a', no, T0 + 3 * DAY, true).err === 'Refused' && E.thrMeasure('a', R('tfather')).links === 0, 'nor written over by a later yes');

g('GROUP · joined by agreed links');
three();
ok(E.thrGroup('a', R('tchoir'), T0).enough === false, 'one thread is not enough, root or no root');
E.thrLinkAccept('a', { a: R('tfather'), b: R('twork'), why: 'feel', on: 'ashamed' }, T0, true);
let G = E.thrGroup('a', R('tfather'), T0);
ok(G.threads.length === 2 && !G.enough && G.left === 2, 'two shallow ones are not: ' + J([G.ids, G.enough, G.left]));
E.thrLinkAccept('a', { a: R('twork'), b: R('tchoir'), why: 'who', on: 'x' }, T0, true);
E.thrReframe('a', R('tchoir'), 4, 'my voice is welcome', 'yes', true);
G = E.thrGroup('a', R('tfather'), T0);
ok(G.enough && G.threads.length === 3 && G.left === 6 && G.ids[0] === 'tfather', 'a chain of links is one group, and one root is enough: ' + J([G.ids, G.enough, G.left]));
const gp = G.threads.filter(t => t.id === 'tchoir')[0].pieces[3];
ok(J(gp) === J({ id: 4, p: 'if I am heard I will be laughed at', l: 4, u: 3, s: 'open', o: 'my voice is welcome' }), 'each piece with its id, phrase, level, state and opposite: ' + J(gp));
E.thrTrim('a', R('tchoir'), 4, true);
ok(E.thrGroup('a', R('tfather'), T0).left === 5, 'a release counts down what is left');
E.thrDrop('a', R('twork'), T0 + DAY, true);
ok(E.thrGroup('a', R('tfather'), T0 + DAY).threads.length === 1, 'a dropped thread joins nothing');

g('BRIEF · one line, names out, capped');
three();
E.thrLinkAccept('a', { a: R('tchoir'), b: R('tsis'), why: 'belief', on: 'x' }, T0, true);
E.thrTrim('a', R('tchoir'), 2, true);
const who = { names: ['Marigold Quill'], emails: [], ids: [] };
let line = E.thrBriefLine('a', R('tchoir'), who, { now: T0 });
ok(/^Open thread: the teacher thing, depth 4 of 4, 3 left\./.test(line) && line.length <= E.THR_LINE_MAX, 'name of it, depth and what is left, inside the cap: ' + line.length + ' ' + line);
ok(line.indexOf('laughed at') > 0 && /Joined to: the sister thing \(same belief\)/.test(line), 'the root and the agreed link: ' + line);
open('tq', 'the friend thing'); add('tq', 'Marigold was left out'); add('tq', 'I wait to be asked');
line = E.thrBriefLine('a', R('tq'), who, { now: T0 });
ok(line.indexOf('Marigold') < 0 && line.indexOf('[name] was left out') > 0 && line.indexOf('was left out') < line.indexOf('I wait'), 'the name is taken out and the pieces run story first: ' + line);
for (let i = 0; i < 20; i++) add('tq', 'a rather long invented piece of words number ' + String.fromCharCode(97 + i), { u: 1, l: 2 });
add('tq', 'the deepest one', { u: 1, l: 4 });
line = E.thrBriefLine('a', R('tq'), who, { now: T0 });
ok(line.length <= E.THR_LINE_MAX && line.indexOf('the deepest one') > 0, 'too long, the shallow pieces go and the root stays: ' + line.length + ' ' + line);
ok(E.thrBriefLine('a', R('tnone'), who, { now: T0 }) === '', 'no thread is no line');

g('TIME · unfinished stays past 30 days, dropped and finished go');
bind();
open('tkeep', 'the teacher thing'); add('tkeep', 'I mouth the words');
open('tbare', 'the landlord thing');
open('tdrop', 'the boss thing'); add('tdrop', 'he talked over me');
open('tshut', 'the neighbour thing');
E.thrDrop('a', R('tdrop'), T0 + 2000, true); E.thrClose('a', R('tshut'), T0 + 2000, true);
const later = T0 + 90 * DAY;
ok(J(E.thrLive('a', later).map(r => r.id).sort()) === J(['tbare', 'tkeep']), 'ninety days on, the unfinished are live: ' + J(E.thrLive('a', later).map(r => r.id)));
E.thrRecord('a', [{ id: 'tnew', p: 'the sister thing' }], { now: later, own: true });
ok(J(state().rows.map(r => r.id).sort()) === J(['tbare', 'tkeep', 'tnew']), 'and the dropped and the closed one leave the store: ' + J(state().rows.map(r => r.id)));
ok(E.thrOffer('a', later + DAY, {}) !== null, 'an old unfinished thread may still be offered');
bind(); open('tno', 'the boss thing'); E.thrDecline('a', T0 + 10, true, R('tno'), 0);
ok(E.thrOffer('a', T0 + 2 * DAY, {}) === null && E.thrLive('a', T0 + 40 * DAY).length === 1, 'a no rests it seven days as before and does not delete it');

g('REMOVE · nothing left behind');
three();
E.thrLinkAccept('a', { a: R('tchoir'), b: R('tsis'), why: 'belief', on: 'laughed' }, T0, true);
E.thrLinkRefuse('a', { a: R('tchoir'), b: R('tfather'), why: 'feel', on: 'x' }, T0, true);
ok(E.thrRemove('a', R('tchoir'), T0, true).row === true, 'removed');
ok(mem[E.THR_KEY].indexOf('tchoir') < 0 && mem[E.THR_KEY].indexOf('mouth the words') < 0 && !state().ln, 'no row, no piece, no link of it in the store');
ok(E.thrForget('a').ok && mem[E.THR_KEY].indexOf('ashamed') < 0, 'and a deleted profile takes all of it');

g('EXAMPLE · a worked example never writes');
three();
const was = mem[E.THR_KEY], link = { a: R('tchoir'), b: R('tsis'), why: 'belief', on: 'x' };
const tries = [E.thrAddPiece('a', R('tchoir'), { p: 'nope' }, T0, false), E.thrSee('a', R('tchoir'), 1, false), E.thrTrim('a', R('tchoir'), 1, false),
  E.thrFinish('a', R('tchoir'), 1, T0, false), E.thrReopen('a', R('tchoir'), null, T0, false), E.thrReframe('a', R('tchoir'), 1, 'nope', 'yes', false),
  E.thrLinkAccept('a', link, T0, false), E.thrLinkRefuse('a', link, T0, false), E.thrRemove('a', R('tchoir'), T0, false)];
ok(tries.every(r => !r.ok && r.err === 'Example') && mem[E.THR_KEY] === was, 'every write refuses and the store is as it was: ' + J(tries.map(r => r.err)));

g('LOSS · never unless they raised it');
bind();
open('tgone', 'the friend thing'); add('tgone', 'I felt ashamed I missed the funeral', { loss: true });
open('tlive', 'the manager thing'); add('tlive', 'I felt ashamed in the meeting');
ok(stored('tgone').loss === true, 'a piece about a loss marks its thread');
ok(E.thrLinkSuggest('a', T0).length === 0 && E.thrLinkSuggest('a', T0, { raised: true }).length === 1, 'no link is suggested to it cold');
ok(E.thrBriefLine('a', R('tgone'), who, { now: T0 }) === '' && E.thrBriefLine('a', R('tgone'), who, { now: T0, raised: true }) !== '', 'no line for the brief');
E.thrLinkAccept('a', { a: R('tgone'), b: R('tlive'), why: 'feel', on: 'ashamed' }, T0, true);
ok(E.thrGroup('a', R('tlive'), T0).threads.length === 1 && E.thrBriefLine('a', R('tlive'), who, { now: T0 }).indexOf('friend') < 0, 'and it is not named through a link');

g('STORE · a failure is said, never called saved');
chain();
const held = mem[E.THR_KEY];
E.bindStore(k => mem[k] === undefined ? null : mem[k], () => { throw new Error('QuotaExceededError'); });
const r1 = add('tchoir', 'one more'), r2 = E.thrTrim('a', R('tchoir'), 1, true), r3 = E.thrRemove('a', R('tchoir'), T0, true);
ok([r1, r2, r3].every(r => r.ok === false && r.err) && mem[E.THR_KEY] === held, 'a throwing store: ' + J([r1.err, r2.err, r3.err]));
E.bindStore(k => mem[k] === undefined ? null : mem[k], () => {});
ok(add('tchoir', 'one more').err === 'NotKept' && E.thrTrim('a', R('tchoir'), 1, true).err === 'NotKept', 'a store that swallows the write');

g('SIZE · it cannot grow without end');
bind();
for (let t = 0; t < 30; t++) {
  const id = 'tz' + t;
  E.thrRecord('a', [{ id, p: 'thread number ' + t + 'q' }], { now: T0 + t * DAY, own: true });
  for (let i = 0; i < 30; i++) add(id, 'an invented phrase of about forty char ' + i, { u: 0 }, T0 + t * DAY + i);
}
ok(state().rows.length === 12, 'twelve threads at most: ' + state().rows.length);
ok(state().rows.every(r => r.pc.length === E.THR_PIECES), E.THR_PIECES + ' pieces at most in one');
ok(add('tz29', 'one too many').err === 'Full', 'a full thread says so and drops nothing');
ok(mem[E.THR_KEY].length < 40000, 'the whole of it is small: ' + mem[E.THR_KEY].length);
bind();
open('tdeep', 'the teacher thing'); add('tdeep', 'I mouth the words');
for (let t = 0; t < 15; t++) E.thrRecord('a', [{ id: 'tb' + t, p: 'bare thread ' + t + 'q' }], { now: T0 + (t + 1) * DAY, own: true });
ok(state().rows.length === 12 && stored('tdeep'), 'when it is full, a thread pulled on outlasts newer ones never pulled on');

console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('\nFAILED:\n' + fails.join('\n')); process.exit(1); }
