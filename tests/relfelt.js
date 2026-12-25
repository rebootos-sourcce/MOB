#!/usr/bin/env node
/* ============================================================
   THE ANSWER TO "WHAT CHANGED?", 25 December. node tests/relfelt.js

   The sentences were written down before the reader was run against them.
   Headless: five plain answers, a sentence that pulls two ways, denials,
   somebody else's feeling, and every line said back: no score, no figure, no
   claim of a move the receipt does not hold, and each passes the line check.
   Red first against trunk 7147d9506: no reader, and the closed list keeps none
   of the sentences.
   ============================================================ */
'use strict';
const path = require('path'), E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(__dirname, '..', 'engine.js')));
let n = 0; const fails = []; const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
if (typeof E.relFelt !== 'function') { ok(false, 'the engine carries the reader'); console.log('\n0 passed, 1 failed'); process.exit(1); }
const S = {
  light: ['I feel lighter.', 'lighter', 'a bit lighter actually', 'Honestly I feel so much lighter', 'it feels like a weight has lifted', 'there is some relief', 'less heavy', 'not as heavy', 'my chest feels looser', "I'm lighter than before", 'oh wow lighter for sure', 'my shoulders feel lighter'],
  better: ['I feel better.', 'better', 'a little better I think', 'I feel calmer.', 'kind of calm', 'I am more relaxed now', 'yeah it got easier', 'my head is clearer', 'better than when we started', 'my breathing is easier', 'I actually do feel better'],
  same: ['the same', 'I feel the same', 'nothing changed', 'nothing really', 'no different', "I don't feel any different", "I don't feel better", 'not much changed', "honestly I didn't notice anything", 'no change', 'about the same as before', 'not lighter', 'no better', 'I still feel the same', "it didn't change anything", 'nope, nothing', 'no real change to be honest', "I don't see any difference"],
  worse: ['worse', 'I feel worse', 'I feel heavier', 'kind of sad', "I'm more anxious now", 'it hurts', 'I feel awful', 'actually I got angry', 'a lot worse honestly', 'I am pretty upset'],
  unsure: ["I don't know", 'not sure', "I'm not really sure", 'no idea', "I can't tell", 'hard to say', 'dunno', "I honestly don't know yet", "couldn't say"],
  null: ['I cried.', 'I feel nothing', 'I feel sad but okay', 'lighter but my chest hurts', 'better and worse', 'my sister is better', 'I wish I felt lighter', 'not worse', 'I thought about my dad', 'hmm', '', 'I want to feel better', 'tears came', 'the same but sadder', "he's calmer when I leave", 'I should feel better', 'I remembered the kitchen'] };
for (const k in S) for (const t of S[k]) { const r = E.relFelt(t); ok(String(r.k) === k, '"' + t + '" is ' + k + ': ' + JSON.stringify(r)); }
ok(E.relFelt('I feel calmer').word === 'calmer' && E.relFelt('I cried').rv === null, 'the person\'s own word is held, and a guess is never kept');
ok(Object.keys(S).filter(k => k !== 'null').every(k => E.RV_ANSWERS.indexOf(E.relFelt(S[k][0]).rv) >= 0), 'each is kept as one of the answers the buttons write');
ok(E.relFeltMove(4, 3) === -1 && E.relFeltMove(3, 3.04) === 0 && E.relFeltMove(3, 4) === 1 && E.relFeltMove(null, 3) === null, 'a move too small to print is no move');
for (const k in S) for (const mv of [-1, 0, 1, null]) { const f = E.relFelt(S[k][0]), l = E.relFeltSay(f, mv), v = E.srcVetLine(l, { kind: 'reading' });
  ok(!/\bDQ\b|\bCQ\b|\d|score|no change/i.test(l) && v.ok, k + ' at ' + mv + ' is plain and passes the line check: ' + l + (v.ok ? '' : ' ' + JSON.stringify(v.fails)));
  if (mv !== -1) ok(!/came down/.test(l), '  and claims no move that is not on the record'); }
ok(/^Lighter\./.test(E.relFeltSay(E.relFelt('I feel lighter'), 0)) && /hasn\u2019t moved yet/.test(E.relFeltSay(E.relFelt('I feel lighter'), 0)), 'lighter with nothing moved: their word, then the truth');
ok(!/record/.test(E.relFeltSay(E.relFelt('I feel worse'), -1)), 'worse is never answered with a better record');
console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed'); if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); }
