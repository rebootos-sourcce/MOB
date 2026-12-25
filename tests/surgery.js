#!/usr/bin/env node
/* ============================================================
   THE SURGERY, 25 December. node tests/surgery.js

   engine/surgery.js, headless. Asked where their resistance is, CQ answers
   from the record: place, chakra, pattern, then one layer to a "go deeper".

   THE READ     every row null or marked story, answers or app; who they want
                to become leads it where they said it, and nothing where not
   THE LINES    every line, over every address and every saboteur, passes the
                line check; no clinical word, no doctor, no figure but the tone
   THE ASKS     loose wordings land; ordinary talk does not
   ============================================================ */
'use strict';
const E = require(require('path').resolve(process.env.ENGINE || 'engine.js'));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) { fails.push(m); if (fails.length < 25) console.log('  FAIL  ' + m); } };
const g = t => console.log('\n' + t);
if (typeof E.surgeryRead !== 'function') { console.log('  FAIL  surgeryRead is not in the engine'); process.exit(1); }
const passes = (s, where) => ok(E.srcVetLine(s, { kind: 'reading' }).ok, where + ' held by the line check: ' + s + ' ' + E.srcVetLine(s, { kind: 'reading' }).fails.map(f => f.why).join('; '));
const BANNED = /psychopath|disorder|disease|diagnos|doctor|therap|symptom|heal|cure|\bintention\b|[\u2014]/i;

g('a blank record is unread');
E.loadProfile(E.blankProfile('blank'));
ok(E.surgeryRead(E.blankProfile('blank'), E.compute()) === null, 'blank reads null');
ok(E.surgeryLayers(null).length === 0, 'and has no layers');

g('a story, then the rows');
const P = E.blankProfile('story');
E.loadProfile(P);
E.applyStory('I am furious and ashamed and terrified of my boss. I feel humiliated, angry and afraid.');
E.saveProfile(P);
const text = 'I am furious and ashamed and terrified of my boss.';
P.story = { entries: [{ text, moved: null }] };
let r = E.compute(), x = E.surgeryRead(P, r);
ok(!!x, 'a read');
ok(x.src === 'story', 'their words are marked story, got ' + x.src);
ok(x.place && x.chakra && x.pattern && x.feeling && x.state, 'place, chakra, pattern, state');
ok(x.toneHz && x.toneHz.v === E.seatHz(E.FIELD_SEAT[E.BY[x.i].b] || E.BY[x.i].b), 'the tone is the seat tone');
ok(x.becoming === null && x.holding === null, 'nothing said about becoming when they said none');
ok(!/become/i.test(E.surgFirst(x)), 'and the first line does not mention it');
ok(x.birth === null, 'no birth date, no birth row');
Object.keys(x).filter(k => k !== 'i' && k !== 'src').forEach(k => ok(x[k] === null || /^(story|answers|app)$/.test(x[k].src), k + ' is marked'));
const before = JSON.stringify([P, E.S]);
E.surgeryRead(P, r); E.surgeryLayers(x); E.surgerySabs(P, r);
ok(JSON.stringify([P, E.S]) === before, 'reading changes nothing');
P.story = { entries: [] };
ok(E.surgeryRead(P, r).src === 'answers', 'with no story it is from their answers');
ok(/from your answers, not from a story yet/.test(E.surgFirst(E.surgeryRead(P, r))), 'and says so');

g('who they want to become leads it, in their words');
P.avatar.description = 'Someone who speaks up and stays calm';
P.avatar.shedDescription = 'I go quiet when people push';
x = E.surgeryRead(P, r);
const first = E.surgFirst(x);
ok(first.indexOf('You want to become: \u201cSomeone who speaks up and stays calm\u201d') === 0, 'leads with it: ' + first);
ok(/Does that fit\?$/.test(first), 'and asks');
passes(first, 'first with becoming');
ok(E.surgeryLayers(x).some(l => l.k === 'holding' && /I go quiet when people push/.test(l.say)), 'what holds them back is a layer');
P.avatar.description = 'Someone "free". ' + 'and then more '.repeat(20);
x = E.surgeryRead(P, r);
ok(x.becoming.v.length <= 140 && !/["\u201c]/.test(x.becoming.v), 'a long answer is cut at a word and carries no quote marks');
passes(E.surgFirst(x), 'first with a long becoming');

g('every address, every layer, every line');
P.avatar.description = ''; P.avatar.shedDescription = '';
P.who.born = { date: '1981-03-14', time: '08:30', place: '', zone: '', timeUnknown: false };
E.loadProfile(P);
['Fear', 'Anger', 'Shame', 'Disgust', 'Apathy', 'Shock', 'Sad', 'Surprise', 'Anticipation'].forEach(c => { E.S.charge[c] = 9; });
r = E.compute();
const seen = {};
r.carrying.filter(a => a.cf).forEach(a => {
  const v = E.surgeryRead(P, r, a.i);
  const lines = [E.surgFirst(v), E.surgTone(v)].concat(E.surgeryLayers(v).map(l => { seen[l.k] = 1; return l.say; }));
  lines.filter(Boolean).forEach(s => { passes(s, 'address ' + a.i); ok(!BANNED.test(s), 'banned word at ' + a.i + ': ' + s);
    ok(!/undefined|null|NaN|\[object/.test(s), 'hole at ' + a.i + ': ' + s); });
});
['nerve', 'tone', 'saboteur', 'complex', 'mask', 'birth', 'end'].forEach(k => ok(seen[k], 'a ' + k + ' layer is reached somewhere'));
const s = E.surgerySabs(P, r);
ok(s.names.length > 0 && s.at !== null, 'saboteurs are named and one is located');
passes(s.say, 'saboteurs');
r.sabs.forEach(q => passes('The map shows a saboteur there, the ' + q.nm + '. Does that sound like you?', 'saboteur ' + q.nm));
r.hys.concat(r.sups).filter(h => !h.over).forEach(h => passes('The map files that under a wider pattern it names ' + h.nm + '. Does that word fit?', 'wider ' + h.nm));
ok(/plan/.test(E.surgerySabs(P, Object.assign({}, r, { sabs: [], locked: ['sab'] })).say), 'a locked plan is said, not called none');

g('asks that land');
const is = (want, list, ctx) => list.forEach(t => { const h = E.hubIntent(t, ctx || {}); ok(h && h.intent === want, want + ' <- "' + t + '" got ' + JSON.stringify(h)); });
is('heaviest', ['where is my resistance', "where's my resistance?", 'where is my resistance right now', 'what is my resistance', 'show me my resistance',
  'where am I holding it', 'where am I stuck', 'where in my body am I holding the most', "what's weighing on me", 'what is weighing me down',
  'what is holding me back', 'which chakra is weighed down', 'what chakra is blocked', 'what am I resisting', 'what part of my body is carrying the most',
  'hey CQ, where is my SQ']);
is('sabs', ['what are my saboteurs', 'who are my saboteurs', 'show me my saboteurs', 'what saboteurs am I running', 'do I have any saboteurs', 'tell me about my saboteurs', 'list my saboteurs']);
const open = { surg: true };
is('surgdeep', ['go deeper', 'go deeper please', 'deeper', 'tell me more', 'what else', 'keep going', "what's under that", 'more', 'can we go deeper on that'], open);
is('surgtone', ['what is the tone', "what's my frequency", 'what hertz is that'], open);
is('surgfit', ['yes', 'that fits', 'yeah that sounds like me', 'no', "that doesn't fit", 'not really'], open);
ok((E.hubIntent('go deeper', {}) || {}).intent === 'deeper', 'go deeper with nothing open is the talk\'s');

g('ordinary talk is not taken');
["what's weighing on me is my mom", 'where is my phone', 'where did we get stuck', 'I was stuck in traffic', 'my boss is blocking me', 'he keeps holding me back',
 'where am I supposed to go', 'I want to know where my resistance to him comes from because he yells', 'the resistance is strong at work',
 'my saboteurs were loud when she called', 'what is weighing on her', 'where is my head at with this job', 'tell me more about him', 'what else did she say',
 'I am carrying a lot today', 'what am I doing wrong', 'there is more', 'yes', 'no', 'that fits'].forEach(t => {
  const h = E.hubIntent(t, {}); ok(!h || !/^(heaviest|sabs|surg)/.test(h.intent), '"' + t + '" taken as ' + (h && h.intent)); });
['tell me more about him', 'what else did she say', 'I went deeper into debt', 'yes but he did it again', 'no one listens to me'].forEach(t => {
  const h = E.hubIntent(t, open); ok(!h || !/^surg/.test(h.intent), 'open, "' + t + '" taken as ' + (h && h.intent)); });

g('two lines that were false under the formula');
const fsx = require('fs'), px = require('path');
const src = f => fsx.readFileSync(px.join(__dirname, '..', 'atuned_src', f), 'utf8');
const canon = src('engine/data/canon.js'), at = canon.indexOf('TIERDEF=[');
const tiers = canon.slice(at, canon.indexOf("{at:0, nm:'Contracted'", at) + 700).replace(/\/\*[\s\S]*?\*\//g, '');
ok(!/\bheld\b|nothing from the past|load still/i.test(tiers), 'no tier, read off the laws alone, says how much is held');
const say = /var KBX_BOOKSAY=.*$/m.exec(src('ui/kbtable.js'))[0];
ok(!/nothing divides|This product reads it as/.test(say) && /gets through/.test(say), 'the formula line says what runs');

console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
process.exit(fails.length ? 1 : 0);
