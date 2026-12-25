#!/usr/bin/env node
/* ============================================================
   WHAT CQ REMEMBERS BETWEEN TALKS, 25 December. node tests/memory.js

   Slices 2 and 3 of the mirror (engine/memory.js), headless, over engine.js.

   HEARS    a person needs a name and who they are; a place, what it is to them;
            a want, a verb about a life. Read on lines it was written for and on
            lines that must give nothing
   YES      nothing is in the record before a yes; a no leaves a mark that holds
            none of the words, and the thing is never asked about again
   RECORD   the memory goes through validateProfile, an older record is filled
            from the blank, a wrong one is refused by name, two tabs join
   HELLO    the last kept thread as one question with a way out; never one that
            was let go, dropped, resting or said no to
   TODAY    a kept thread beside today's sentence is a question, never a claim
   SENT     only what today's words name goes to the reply model, and taking one
            out takes it out of what goes
   REPLY    the right word for who somebody is, a name not said twice running,
            nothing they had taken out
   LINES    every line it can say passes the check every CQ line passes

   Read the counts off the run. No count is typed into this file.
   ============================================================ */
'use strict';
const path = require('path');
const E = require(path.resolve(process.env.ENGINE || path.join(__dirname, '..', 'engine.js')));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
if (!E.memHears) { console.log('  FAIL  engine/memory.js is in the engine\n\n===== 0 passed, 1 failed ====='); process.exit(1); }
const T0 = Date.parse('2026-12-25T09:00:00Z'), DAY = 864e5;
let mem = {}; E.bindStore(k => (mem[k] === undefined ? null : mem[k]), (k, v) => { mem[k] = String(v); }, k => { delete mem[k]; });
const P = () => E.blankProfile('You'), J = JSON.stringify;
const DANA = { k: 'person', p: 'Dana', r: 'sister' }, COUNT = { k: 'thread', p: 'nothing I do counts', ref: 't1' }, BOSS = { k: 'thread', p: 'the boss thing', ref: 't2' }, BOOK = { k: 'want', p: 'write a book' };
const keep = (p, x, t) => E.memKeep(p, x, t == null ? T0 : t).row;

g('HEARS');
const hears = [
 ['My sister Dana is visiting.', 'person', 'Dana', 'sister'], ['my older brother Tom called', 'person', 'Tom', 'brother'], ['Dana is my sister.', 'person', 'Dana', 'sister'],
 ['I had lunch with Rick, my boss.', 'person', 'Rick', 'boss'], ['My boss is called Rick.', 'person', 'Rick', 'boss'], ['My best friend Jo and I went out.', 'person', 'Jo', 'best friend'],
 ['My dog Biscuit slept all day.', 'person', 'Biscuit', 'dog'], ['I took my sister Dana\u2019s car.', 'person', 'Dana', 'sister'],
 ['I work at Harrow Books.', 'place', 'Harrow Books', 'work'], ['I work at a school.', 'place', 'a school', 'work'], ['I live in Leeds.', 'place', 'Leeds', 'home'], ['I moved to New York.', 'place', 'New York', 'home'], ['I grew up in Cork.', 'place', 'Cork', 'from'],
 ['I want to write a book.', 'want', 'write a book'], ['I\u2019ve always wanted to learn the piano.', 'want', 'learn the piano'], ['I want to quit my job and I know it.', 'want', 'quit my job']];
hears.forEach(([t, k, p, r]) => { const x = E.memHears(t); ok(x && x.k === k && x.p === p && x.r === r, '"' + t + '" gives ' + [k, p, r].filter(Boolean).join(', ') + ', got ' + J(x)); });
const none = ['My sister is visiting.', 'Dana is visiting.', 'She is my sister.', 'I saw my boss Friday.', 'my sister Christmas shopping', 'What is my boss doing?', 'That is my boss.', 'This is my friend.', 'Work is my friend.', 'My dad Frank died last year.',
 'I want to go to bed.', 'I want to talk about the thread.', 'I want to be alone.', 'I want to be better.', 'I want to be dead.', 'I want to find out.', 'I want to have a coffee.', 'I want to start a new thread.', 'I live in a flat.', 'I work in the morning.', 'I work at night.', 'I felt it in my chest.',
 'My sister called Mum.', 'Should I tell my sister Dana?', 'Everyone wants to write a book.', 'I moved to the kitchen.'];
none.forEach(t => ok(E.memHears(t) === null, '"' + t + '" gives nothing, got ' + J(E.memHears(t))));
ok(E.memCalm('My sister Dana is visiting.') && !E.memCalm('My sister Dana makes me feel ashamed.') && !E.memCalm('My boss Rick ignored me and I felt small.') && !E.memCalm('Is she?'), 'a turn that weighs something is not one to be asked about keeping a name');

g('YES');
let p = P();
ok(J(p.memory) === J({ kept: [], no: [] }), 'a new record remembers nothing');
ok(E.memFresh(p, DANA), 'a name never asked about may be asked about');
E.memHears('My sister Dana is visiting.'); E.memAsk(DANA);
ok(J(p.memory) === J({ kept: [], no: [] }), 'hearing it and asking about it keep nothing');
const d = keep(p, DANA);
ok(p.memory.kept.length === 1 && d.p === 'Dana' && d.r === 'sister', 'a yes keeps the name and who it is');
ok(!E.memFresh(p, DANA), 'and it is not asked about again');
keep(p, DANA, T0 + 5); ok(p.memory.kept.length === 1, 'the same name is one row');
p = P(); E.memNo(p, DANA); E.memNo(p, COUNT);
ok(!p.memory.kept.length && !/dana|sister|counts/i.test(J(p.memory)), 'a no keeps none of the words, ' + J(p.memory));
ok(!E.memFresh(p, DANA) && !E.memFresh(p, COUNT), 'and neither is asked about again');
keep(p, DANA); ok(p.memory.kept.length === 1 && p.memory.no.length === 1, 'they can still ask for it to be kept later');
ok(!E.memKeep(p, { k: 'person', p: 'Dana 07700900123', r: 'sister' }, T0).ok && !E.memKeep(p, { k: 'feeling', p: 'shame' }, T0).ok && !E.memKeep(p, { k: 'person', p: 'Dana', r: 'enemy' }, T0).ok, 'a number, a feeling and a word that is nobody are refused');
p = P(); keep(p, DANA); keep(p, BOOK);
ok(J(E.memTold('Remember that Rick is my boss.', p)) === J({ do: 'keep', x: { k: 'person', p: 'Rick', r: 'boss' } }), 'asked out loud to remember, it is a yes');
ok(E.memTold('Forget Dana.', p).id === p.memory.kept[1].id && E.memTold('Please forget my sister', p).do === 'drop' && E.memTold('forget that I want to write a book', p).id === p.memory.kept[0].id, 'and to forget one, by its name, who they are, or what it was');
ok(E.memTold('Forget it.', p) === null && E.memTold('Remember when we talked?', p) === null && E.memTold('I forget things.', p) === null && E.memTold('Forget Rick.', p) === null, 'forget it on its own, and a line that is only talk, do nothing');
ok(E.memTold('Forget that.', p, p.memory.kept[0].id).id === p.memory.kept[0].id, 'forget that, straight after a keep, is the one just kept');
ok(E.memTold('What do you remember about me?', p).do === 'list' && /Dana is your sister\./.test(E.memList(p)) && /write a book/.test(E.memList(p)), 'asked what it remembers, it says: ' + E.memList(p));

g('RECORD');
p = P(); keep(p, DANA); keep(p, COUNT); E.memNo(p, BOOK);
let v = E.validateProfile(JSON.parse(J(p)));
ok(v.ok && J(v.profile.memory) === J(p.memory), 'it goes out and comes back the same, ' + J(v.errs));
let old = JSON.parse(J(p)); delete old.memory; v = E.validateProfile(old);
ok(v.ok && J(v.profile.memory) === J({ kept: [], no: [] }), 'an older record is filled from the blank');
[[{ kept: 5 }, 'memory.kept'], [{ kept: [{ id: 'm1', k: 'person', p: 'Dana', r: 'sister', t: 'now' }] }, '.t'], [{ kept: [{ id: 'm1', k: 'shame', p: 'x', t: 1 }] }, '.k'], [{ kept: [{ id: 'm1', k: 'want', p: 'x', t: 1, seat: 'root' }] }, 'seat'], [{ kept: [], feelings: [] }, 'feelings'], [{ no: ['Dana Smith'] }, 'memory.no'], [[], 'memory'],
 [{ kept: [{ id: 'm1', k: 'want', p: 'call 07700900123', t: 1 }] }, '.p']].forEach(([m, w]) => { const o = JSON.parse(J(p)); o.memory = m; const r = E.validateProfile(o); ok(!r.ok && r.errs.some(e => e.indexOf('memory') === 0 && e.includes(w)), 'refused by name: ' + J(m) + ', ' + J(r.errs)); });
const base = JSON.parse(J(p)), a = JSON.parse(J(p)), b = JSON.parse(J(p)); E.memDrop(a, a.memory.kept.find(x => x.k === 'person').id); E.memKeep(b, BOSS, T0 + 9);
const jn = E.recJoin && E.recJoin(a, b, base);
ok(!E.recJoin || (!jn.memory.kept.some(x => x.p === 'Dana') && jn.memory.kept.some(x => x.p === 'the boss thing')), 'taken out in one tab and added in the other, both stand, ' + J(jn && jn.memory));
ok(E.JOURNEY_CLAIM_SEND === undefined || !E.JOURNEY_CLAIM_SEND.includes('memory'), 'the copy handed over with a record does not carry it');

g('HELLO');
p = P(); ok(E.memOffer(p, T0) === null, 'nothing kept, nothing offered');
keep(p, COUNT); let o = E.memOffer(p, T0 + DAY, { name: 'Sam' });
ok(o && o.line === 'Hey, Sam. Last time you said \u201cnothing I do counts.\u201d Do you want to go back to that, or is today something else?', 'the last thread, their words, one question: ' + (o && o.line));
keep(p, BOSS, T0 + 60); o = E.memOffer(p, T0 + DAY); ok(/^Hey\. Last time you were on the boss thing\. .*\?$/.test(o.line) && (o.line.match(/\?/g) || []).length === 1, 'the newest one, and only one: ' + o.line);
ok(!E.memOffer(p, T0 + DAY, { said: true }) && !E.memOffer(p, T0 + DAY, { spent: true }), 'not once they have begun, and once a day');
E.memRest(p, o.row.id, T0 + DAY); ok(/counts/.test(E.memOffer(p, T0 + 2 * DAY).line), 'one they passed over rests, and the other may be offered');
ok(/boss/.test(E.memOffer(p, T0 + 9 * DAY).line), 'for a week');
const rows = x => ({ rows: [Object.assign({ id: 't2', p: 'the boss thing', t: T0, open: true }, x)] });
[['let go in a release', { open: false }], ['dropped', { d: T0 + 5 }], ['resting', { n: T0 + 2 * DAY }], ['about a loss', { loss: true }]].forEach(([w, x]) => { const q = P(); keep(q, BOSS); ok(E.memOffer(q, T0 + 3 * DAY, rows(x)) === null, 'a thread ' + w + ' is not offered'); });
p = P(); E.memNo(p, COUNT); ok(E.memOffer(p, T0 + DAY) === null, 'a thread they said no to keeping is never offered');
p = P(); keep(p, BOOK); ok(E.memOffer(p, T0 + 60) === null && E.memOffer(p, T0 + DAY).line === 'Hey. You said you want to write a book. Where are you with that?', 'with no thread, what they said they want, on a later day: ' + E.memOffer(p, T0 + DAY).line);
p = P(); keep(p, DANA); ok(E.memOffer(p, T0 + DAY) === null, 'a name on its own is no reason to open on it');
[['yes', 'yes'], ['Yeah, let\u2019s go back to that.', 'yes'], ['No.', 'no'], ['Something else.', 'no'], ['Today is something else', 'no'], ['drop it', 'drop'], ['I went to the shop and it rained.', '']].forEach(([t, w]) => ok(E.memAnswer(t) === w, '"' + t + '" is ' + (w || 'the talk going on') + ', got ' + E.memAnswer(t)));

g('TODAY');
p = P(); keep(p, BOSS); keep(p, COUNT); keep(p, BOOK);
let c = E.memTouches(p, 'My boss did it again.', T0 + DAY); ok(c && c.line === 'You were on the boss thing before. Is this part of that?', 'the same person, asked and not told: ' + (c && c.line));
c = E.memTouches(p, 'I tried and nothing counts there.', T0 + DAY); ok(c && /^You told me before: .*nothing I do counts\.\u201d Is this part of that\?$/.test(c.line), 'the same word: ' + (c && c.line));
['I went for a run.', 'Is my boss right?', 'My boss died on Monday.', 'I do what I do.'].forEach(t => ok(E.memTouches(p, t, T0 + DAY) === null, '"' + t + '" is set beside nothing'));
ok(E.memTouches(p, 'My boss did it again.', T0 + 60) === null, 'nor in the talk it came from');
ok(E.memTouches(p, 'My boss did it again.', T0 + DAY, { not: [p.memory.kept.find(x => x.ref === 't2').id] }) === null, 'nor when the hello has just asked about it');

g('SENT');
p = P(); keep(p, DANA); keep(p, { k: 'person', p: 'Rick', r: 'boss' }); keep(p, { k: 'place', p: 'Leeds', r: 'home' }); keep(p, COUNT); keep(p, BOOK);
const sent = t => { const m = E.memBrief(p, t), b = E.srcPersonBrief({ first: 'Sam', memory: m }, { names: ['Sam Poe'] }, []); return b ? b.text : ''; };
ok(sent('It rained today.') === '', 'a turn that names nothing kept sends nothing of it');
ok(/Dana is their sister/.test(sent('My sister rang.')) && !/Rick|Leeds|book|counts/.test(sent('My sister rang.')), 'my sister brings Dana and nobody else: ' + sent('My sister rang.').slice(-190));
ok(/Rick is their boss/.test(sent('Rick was late')) && !/Dana/.test(sent('Rick was late')), 'his name brings who he is');
ok(/ask if it is, never say it is/.test(sent('My sister rang.')), 'and the model is told to ask');
ok(E.memBrief(p, 'my sister and my boss, who counts, in the city, with a book').length <= 3, 'three at the most');
const did = p.memory.kept.find(x => x.p === 'Dana').id; E.memDrop(p, did);
ok(!/Dana/.test(sent('My sister Dana rang.')) && !p.memory.kept.some(x => x.p === 'Dana') && !/Dana/.test(J(p.memory)), 'taken out, it is in nothing that is sent and nowhere in the memory');
ok(E.memHides(p, 'Went to see Dana on Sunday.', 'My sister rang.') && !E.memHides(p, 'Went to see Dana on Sunday.', 'Dana rang.') && !E.memHides(p, 'Went to see Rick.', ''), 'an old entry that names her stays behind too, until they bring her up');

g('REPLY');
p = P(); keep(p, DANA);
const R = (l, o) => E.memReply(p, l, o || {});
ok(R('Your boss Dana said that?', { now: 'Dana said that.' }) === 'Your sister Dana said that?', 'the wrong word for her is put right');
ok(R('What did Dana say?', { now: 'My sister rang.' }) === 'What did Dana say?', 'her name is used when my sister is what they said');
ok(R('And then what did Dana do?', { now: 'She left.', prev: 'What did Dana say?' }) === 'And then what did your sister do?', 'and not twice running: ' + R('And then what did Dana do?', { now: 'She left.', prev: 'What did Dana say?' }));
ok(R('Dana was late. Why?', { now: 'She left.', prev: 'What did Dana say?' }) === 'Your sister was late. Why?', 'nor at the front of a sentence');
ok(R('Dana again. What now?', { now: 'Dana rang again.', prev: 'What did Dana say?' }) === 'Dana again. What now?', 'unless they said it themselves');
E.memDrop(p, p.memory.kept[0].id); ok(R('What about Dana? What happened next?', { talk: 'It rained.' }) === 'What happened next?', 'and once taken out it is not said: ' + R('What about Dana? What happened next?', { talk: 'It rained.' }));

g('LINES');
const vet = (l, t) => E.srcVetLine(l, { kind: 'friend', text: t, last: '' });
[DANA, { k: 'place', p: 'Leeds', r: 'home' }, { k: 'place', p: 'a school', r: 'work' }, { k: 'place', p: 'Cork', r: 'from' }, BOOK, COUNT, BOSS].forEach(x => {
  const q = P(); keep(q, x); const ls = [E.memAsk(x)], f = E.memOffer(q, T0 + 2 * DAY, { name: 'Sam' }); if (f) ls.push(f.line);
  const t = E.memTouches(q, x.p + ' ' + x.p, T0 + 2 * DAY); if (t) ls.push(t.line);
  ls.forEach(l => { const r = vet(l, x.p); ok(r && r.ok && (l.match(/\?/g) || []).length === 1 && !/\u2014|pluck|doctor/i.test(l), '"' + l + '" may be said, one question, ' + J(r && !r.ok ? r : '')); }); });

console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
