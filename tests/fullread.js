#!/usr/bin/env node
/* ============================================================
   THE FULL READ, headless. node tests/fullread.js (engine/fullread.js)
   Invented people only. A blank record, one story and nothing else, a birth
   date and nothing else, and the heaviest samples: every rung is read, asked,
   or "not read yet", a default is never said, a place only when they named
   it, and every line said aloud passes the Source AI line check.
   ============================================================ */
'use strict';
const path = require('path');
const E = require(path.resolve(process.env.ENGINE || path.join(__dirname, '..', 'engine.js')));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) { fails.push(m); console.log('  FAIL  ' + m); } };

function person(who, story, extra) {
  const p = E.blankProfile('full'); p.who = who || {}; Object.assign(p, extra || {});
  E.loadProfile(p);
  if (story) { E.applyStory(story); p.story = { entries: [{ t: '2026-12-30T10:00:00Z', text: story }] }; }
  return p;
}
const by = rs => rs.reduce((o, x) => (o[x.k] = x, o), {});
const BANNED = /\bnull\b|undefined|NaN|\u2014|\brelease|let (it|this) go|doctor|therap|disorder|narciss|psychopath|sociopath|you will|promise/i;
function walk(rs) { const out = []; let at = -1; for (let i = 0; i < 20; i++) { const x = E.fullNext(rs, at); out.push(x.say); at = x.at; if (!x.more) break; } return out; }
function honest(name, rs) {
  ok(rs.length === E.FULL_RUNGS.length && rs.every((x, i) => x.k === E.FULL_RUNGS[i] && ['read', 'guess', 'none'].includes(x.s) && x.say), name + ': every rung answers');
  ok(rs.filter(x => x.s === 'guess').every(x => /\?$/.test(x.say) && x.from === 'guess'), name + ': a guess is a question');
  ok(rs.filter(x => x.sym).every(x => /sound like you\?$/.test(x.say)), name + ': a symbolic rung is an offer');
  walk(rs).forEach(t => {
    ok(!BANNED.test(t), name + ': nothing banned in "' + t + '"');
    ok((t.match(/\?/g) || []).length <= 1, name + ': one question at most in "' + t + '"');
    const v = E.srcVetLine(t, { kind: 'reading' });
    ok(v.ok, name + ': the line check passes "' + t + '" ' + JSON.stringify((v.fails || []).map(f => f.why)));
  });
}
const STORY = 'My boss moved the deadline again and I said yes like I always do. I stayed late and told everyone it was fine. I am so angry at myself and ashamed that I never say no. My chest gets tight.';

let rs = E.fullRead(person()); let r = by(rs);
honest('blank', rs);
ok(rs.every(x => x.s === 'none'), 'blank: nothing is read');
ok(walk(rs).length === 1 && walk(rs)[0] === E.FULL_BLANK, 'blank: one plain line says what would read them');

rs = E.fullRead(person({}, STORY)); r = by(rs);
honest('one story', rs);
ok(r.fetter.s === 'read' && /angry and ashamed/.test(r.fetter.say), 'one story: their own feelings are read: ' + r.fetter.say);
ok(r.nerve.s === 'guess' && r.nerve.say === 'Do you feel it in your chest?', 'one story: a place from a story is asked, never stated: ' + r.nerve.say);
ok(r.mask.s === 'guess', 'one story: the mask is asked');
ok(r.domain.s === 'none' && r.archetype.s === 'none', 'one story: the domain and archetypes every record is born with are not said');
ok(r.sky.s === 'none' && r.character.s === 'none', 'one story: no sky without a birth date, no character figure');
ok(!walk(rs).some(t => /Knowledge|Warrior|Sage|Architect|plexus|nerve|sacral/i.test(t)), 'one story: no default and no map place is said');

rs = E.fullRead(person({}, 'Her chest was tight and my sister said she was angry.'));
ok(by(rs).nerve.s === 'none' && by(rs).fetter.s === 'none', 'somebody else\'s chest and anger are not theirs');
/* SENTENCES THAT FOOL IT: reported speech, denials, objects, other bodies, old jokes, idiom, illness */
const FOOL = [
  'My mother said my chest of drawers was ugly.', 'The doctor told me my heart was fine.',
  'My husband says I am jealous and angry all the time. I am not.', 'He told me I was depressed.',
  'She said I am always angry.', 'My boss thinks I am scared of him.', 'I am not angry.', 'I was never ashamed of it.',
  'I\'m afraid the shop is closed on Sundays.', 'I\'m afraid we have to leave early.',
  'He asked if I was sad.', 'My heart goes out to her family.', 'My chest infection cleared last week.',
  'My chest was tight with the flu.', 'Her chest gets tight and she is so sad.', 'My dad clutched his chest and his stomach hurts.',
  'My brother broke my heart shaped box.', 'The old joke was that I am furious before coffee.',
  'My friends joke that my stomach is heavy. I am anxious, they laugh.', 'I am afraid I cannot make Tuesday.',
  'I used to be so ashamed.', 'People call me numb. I was angry? No.', '"I am so guilty," he wrote on the card.',
  'I am angry at nothing.', 'If I am sad my stomach hurts, she reckons.', 'I wish my throat was not the thing they talked about.',
  'My back door is heavy and my head office is cold.'];

ok(FOOL.length === 25, 'twenty five that fool it: ' + FOOL.length);
FOOL.push('My kids say I am sad.', 'They all say I am lonely and my chest hurts.');
FOOL.forEach(t => { const x = by(E.fullRead(person({}, t)));
  ok(x.fetter.s === 'none' && x.nerve.s === 'none', 'nothing is theirs in "' + t + '": ' + [x.fetter, x.nerve].filter(v => v.s !== 'none').map(v => v.say).join(' ')); });
{ const p = person({}, STORY); p.story.entries[0].placed = [{ at: 'heart' }]; const x = by(E.fullRead(p));
  ok(x.nerve.s === 'read' && x.nerve.say === 'You said you feel it in your chest.', 'their answer to where they feel it is stated: ' + x.nerve.say); }
rs = E.fullRead(person({}, STORY), { past: false });
ok(by(rs).fetter.s === 'none' && by(rs).nerve.s === 'none', 'past entries switched off: no story is read');

rs = E.fullRead(person({ born: { date: '1990-03-14' } })); r = by(rs);
honest('birth date only', rs);
ok(r.sky.s === 'read' && r.sky.sym && /Pisces/.test(r.sky.say), 'birth only: the sky is offered: ' + r.sky.say);
ok(r.root.s === 'read' && r.root.sym, 'birth only: the root is offered');
ok(['domain', 'archetype', 'mask', 'saboteur', 'fetter', 'nerve'].every(k => r[k].s === 'none'), 'birth only: nothing under it is read');
ok(/Tell me one story/.test(walk(rs).pop()), 'birth only: the walk ends by asking for a story');

rs = E.fullRead(person({ first: 'Nora', born: { date: '1990-03-14', time: '08:30', zone: 'Pacific/Auckland' } }, STORY, { soul: { doms: [10], arcs: [3, 4], roots: [], from: 'picked' } })); r = by(rs);
honest('story, birth, name, picks', rs);
ok(r.name.s === 'read' && /honor/.test(r.name.say), 'the name is read');
ok(r.domain.s === 'read' && r.archetype.s === 'read', 'a picked domain and archetype are said');

/* the sample people, loaded the way the cascade gate loads them */
let knots = 0;
E.PEOPLE.forEach(q => {
  E.loadProfile(E.blankProfile(q.nm));
  E.S.doms = [q.dom]; E.S.arcs = [q.a1, q.a2]; E.S.roots = []; E.buildSoul();
  E.CHARGES.forEach(c => { E.S.charge[c] = q.c[c] || 0; E.S.replace[c] = (q.rep && q.rep[c]) || 0; });
  const x = E.fullRead({});
  honest(q.nm, x);
  if (by(x).super.s === 'guess' || by(x).hyper.s === 'guess') knots++;
});
ok(knots > 0, 'a heavy sample reaches the knot rungs: ' + knots);

console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
process.exit(fails.length ? 1 : 0);
