#!/usr/bin/env node
/* ============================================================
   CQ AS A GUIDE, 25 December. node tests/cqguide.js

   engine/cqguide.js over engine.js, headless. The spec is
   docs/design/cq/CQ-GUIDE-SPEC-20261225.md and the lines are
   tests/fixtures/cqguide.json, which tools/cqexam.js drives through the page.

   ROWS     the twenty rows: the right guide line or none, the bad line held,
            the good one let through, and what stands in for a held one is not
            held itself, asks one question at the most and passes the line check
   QUIET    ordinary turns that look like a guide turn and are not one
   FINE     good lines that carry a word the check listens for
   ORDER    one key a turn, the higher first, once a talk where it says once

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

g('ROWS, the twenty');
for (const r of FX.rows) {
  const c = ctx(r.before), k = E.cqgRead(r.now, c), h = E.cqgHold(r.bad, r.now, c), good = E.cqgHold(r.good, r.now, c);
  ok(k.k === r.key && k.want === r.want, r.id + ': sends ' + (r.key || 'no guide line'), k);
  /* printed and not counted until the reader hears it, then it counts by itself */
  if (r.needs && !(r.needs in E.lucRead(r.now))) console.log('  waiting: ' + r.id + ', nothing hears "' + r.now + '" yet');
  else ok(!!h, r.id + ': the bad line is held', r.bad);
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

console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log(fails.map(f => '  ' + f).join('\n')); process.exit(1); }
