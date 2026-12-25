#!/usr/bin/env node
/* ============================================================
   ONE PICTURE OF THE PERSON, 25 December. node tests/picture.js

   Headless, over engine.js (engine/picture.js). Whose the words are is asked in
   one place. What CQ says it knows is what they told it and what was counted.
   A guess is in none of it. Read the counts off the run.
   ============================================================ */
'use strict';
const path = require('path'), E = require(path.resolve(process.env.ENGINE || path.join(__dirname, '..', 'engine.js')));
let n = 0; const fails = [], ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); }, J = JSON.stringify;
if (!E.picRead) { console.log('  FAIL  engine/picture.js is in the engine\n\n===== 0 passed, 1 failed ====='); process.exit(1); }
const mem = {}; E.bindStore(k => (mem[k] === undefined ? null : mem[k]), (k, v) => { mem[k] = String(v); }, k => { delete mem[k]; });
const P = (...t) => { const p = E.blankProfile('Sam'); p.story = { entries: t.map((x, i) => Object.assign({ t: new Date(1e12 + i * 864e5).toISOString() }, typeof x === 'string' ? { text: x } : x)) }; return p; };
const say = (p, o) => E.picSay(E.picRead(p, o || {})), CAR = 'My boss walked past me in the car park and said nothing.';

let o = E.picOwn([{ text: CAR }]);
ok(!o.place('heart') && !o.place('throat') && !o.feel('Sad') && !o.feel('Fear'), 'a story that names no place and no feeling owns none');
o = E.picOwn([{ text: 'I was scared and my chest went tight.' }]);
ok(o.place('heart') === 'said' && o.feel('Fear') && !o.feel('Sad') && !o.place('throat'), 'the place and the feeling they said are theirs, and no other');
o = E.picOwn([{ text: CAR, verdicts: [{ seat: 'heart', v: 'yes' }] }]); ok(o.place('heart') === 'agreed', 'a yes makes a place theirs');
o = E.picOwn([{ text: 'My chest went tight.', verdicts: [{ seat: 'heart', v: 'no' }] }]); ok(!o.place('heart') && o.off('heart'), 'and a no takes it out');
ok(!E.picOwn([{ text: 'My boss was angry.' }]).feel('Anger'), 'somebody else\'s feeling is not theirs');

ok(say(P()) === 'Not much yet. What\u2019s been on your mind?', 'somebody new: ' + say(P()));
let p = P(CAR); const one = say(p, { releases: 2 });
ok(/^Your last story was about the boss thing\. You\u2019ve told me one story and finished two releases\. What do you want right now\?$/.test(one), 'what was told, what was counted, then what is missing: ' + one);
E.memKeep(p, { k: 'person', p: 'Dana', r: 'sister' }, 1); E.memKeep(p, { k: 'want', p: 'write a book' }, 2);
const two = say(p); ok(/Dana is your sister\. You want to write a book\./.test(two) && /What did I get wrong\?$/.test(two), 'with a want it asks to be put right: ' + two);
const off = say(p, { past: false }); ok(!/boss/.test(off) && /Dana/.test(off), 'past entries off, no story is quoted, and what they asked it to keep still is: ' + off);
E.memDrop(p, p.memory.kept.find(x => x.p === 'Dana').id); ok(!/Dana/.test(say(p)), 'taken out, it is not said');
const q = P('My dad died in March and I never called him back.'); ok(!/dad/.test(say(q)) && /on your mind today\?$/.test(say(q)), 'a death is not "the dad thing", and nobody is asked what they want straight after it: ' + say(q));
const g = P('I could not get out of bed. Nothing I do counts at that job.', CAR); E.memKeep(g, { k: 'place', p: 'Leeds', r: 'home' }, 1);
[say(g, { releases: 1 }), one, two, off, say(P()), say(q)].forEach(l => {
  const v = E.srcVetLine(l, { kind: 'reading', text: '', last: '' });
  ok(v.ok && (l.match(/\?/g) || []).length === 1 && l.split(/[.?] /).length <= 5 && !/\b(heart|throat|crown|root|shame|grief|apathy|guilt|carry|saboteur|CQ|DQ)\b/i.test(l), 'one question, short, no guess in it: ' + l + J(v.fails)); });
['What do you know about me?', 'what do you remember about me', 'Do you even know me?', 'So what do you actually know about me?', 'tell me what you know about me'].forEach(t => ok((E.hubIntent(t, {}) || {}).intent === 'knowme', '"' + t + '" is asked of the picture'));
['What do you know about grief?', 'He asked me what do you know about me and I froze.', 'You do not know me.', 'Do you know my sister?'].forEach(t => ok((E.hubIntent(t, {}) || {}).intent !== 'knowme', '"' + t + '" is not'));
console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
if (fails.length) { console.log('FAILED:\n  ' + fails.join('\n  ')); process.exit(1); }
