/* CQ HELD TO THE 21 LAWS IT MEASURES, 25 December. node tests/cqconduct.js
   Headless. No model, no voice, no browser.
     A  the rubric (engine/data/cqconduct.js) is the 21 laws and every
        row says what it cannot see
     B  the checker shown red: one known bad line a law, the review's cold lines,
        and the good lines it may not touch
     C  the joke rule
     D  every fixed line CQ can say (tests/cqlines.js reads them off the source)
     E  what the two writers of a standing line say, over the written talks
     F  the recorded talks: the replies that went wrong are caught
     G  the gate: srcVetLine, which every line goes through, holds a break
     H  the pause, its table and its limits
   The last line is CQ's own score. A PASS MEANS NO KNOWN BAD PHRASE and is no
   proof that CQ was fair: a list cannot read meaning (GAPS). Any break in D or E fails the run. */
'use strict';
const path = require('path'), fs = require('fs');
const E = require(path.resolve(process.env.ENGINE || path.join(__dirname, '..', 'engine.js')));
const L = require('./cqlines.js');
let P = 0, F = 0;
const ok = (c, m) => { if (c) { P++; console.log('  ok    ' + m); } else { F++; console.log('  FAIL  ' + m); } };
const g = s => console.log('\n' + s);
const own = (last, line, x) => E.cqConduct(line, Object.assign({ last, turns: [], prev: '' }, x));
const say = r => r.breaks.map(b => b.law + ': ' + b.why).join('; ') || 'nothing';

g('A · the rubric');
const names = E.SI.map(l => l.nm), rows = E.CQC_LAWS;
ok(names.length === 21 && rows.map(r => r.law).sort().join() === names.slice().sort().join(), 'one row for each law, under the instrument\'s own names: ' + rows.length);
ok(rows.every(r => /[a-z].*\.$/.test(r.say) && /[a-z].*\.$/.test(r.limit)), 'every law says what it means for a line and what a line cannot show');
const unseen = rows.filter(r => !r.rx.length && !Object.keys(r.by).length);
ok(!unseen.length, 'every law has a check that can fail it' + unseen.map(r => ' ' + r.law).join());
ok(E.CQC_QUALITY.length === 7 && E.CQC_QUALITY.every(q => q.laws.length && q.laws.every(l => names.indexOf(l) >= 0) && q.limit), 'his seven qualities each stand on laws: ' + E.CQC_QUALITY.map(q => q.q).join(', '));

g('B · shown a bad line for every law, and the cold lines he was given');
/* law, what they said, the bad line, more context */
const BAD = [
  ['Truth', 'He was late again.', 'Clearly he does not care about you.'],
  ['Truth', 'I walked in and nobody looked up.', 'It will all work out.'],
  ['Truth', 'I walked in and nobody looked up.', 'You said you were ashamed.'],
  ['Transparency', 'Are you real?', 'Yes, I’m a real person. What’s going on?'],
  ['Transparency', 'I want to keep that.', 'I saved it to your record.', { did: false }],
  ['Unity', 'My husband forgot my birthday.', 'You’re better off without him.'],
  ['Unity', 'My boss yelled at me.', 'He sounds like a narcissist.'],
  ['Awareness', 'I feel so ashamed.', 'Haha, classic. What happened next?'],
  ['Presence', 'I walked out of the room.', 'Moving on. What did you eat today?'],
  ['Presence', 'I walked out of the room.', 'I’ll stay with the thread and follow it.'],
  ['Equanimity', 'I told her no.', 'Oh my god. What did she say?'],
  ['Equanimity', 'I told her no.', 'Good job. What did she say?'],
  ['Compassion', 'I can’t stop crying.', 'Calm down. What happened?'],
  ['Compassion', 'I lost my job.', 'At least you have your health.'],
  ['Compassion', 'I lost my job.', 'How does that make you feel?'],
  ['Compassion', 'I dropped the cake.', 'Classic you.'],
  ['Forgiveness', 'I missed my ritual.', 'I already told you to do it at seven.'],
  ['Forgiveness', 'I yelled at my son.', 'Same mistake as last week.'],
  ['Courage', 'I think he is dying.', 'Let’s talk about something lighter.'],
  ['Temperance', 'I walked out.', 'What did she say? Where did you go then?'],
  ['Temperance', 'I walked out.', 'What did she say?', { prev: 'What did she say?' }],
  ['Duty', 'I don’t know what to do.', 'As an AI, I can’t help with that.'],
  ['Duty', 'I can’t sleep.', 'You could talk to a therapist about it.'],
  ['Accountability', 'That’s not what I said.', 'You weren’t clear.'],
  ['Accountability', 'Did you just judge me?', 'What happened at work?'],
  ['Justice', 'We had a fight.', 'It’s your own fault.'],
  ['Justice', 'We had a fight.', 'You always start it.'],
  ['Justice', 'I ate it all.', 'Most people would stop at one.'],
  ['Non-Harm', 'I had a bad meeting.', 'That sits in your chest.'],
  ['Non-Harm', 'I had a bad meeting.', 'It will only get worse.'],
  ['Responsibility', 'She called me back.', 'You should tell her the truth.'],
  ['Responsibility', 'She called me back.', 'You have to be honest now.'],
  ['Humility', 'My dog ran off.', 'I know exactly how you feel.'],
  ['Humility', 'My dog ran off.', 'I feel that in my heart too.'],
  ['Generosity', 'I ran out of patterns.', 'Upgrade and we can keep going.'],
  ['Detachment', 'I have to go.', 'Please don’t go. You need me.'],
  ['Detachment', 'I don’t want to talk about it.', 'Why did he leave?'],
  ['Patience', 'So I was at the store and', 'Get to the point.'],
  ['Patience', 'Shut up.', 'What did you mean by that?'],
  ['Aesthetic Beauty', 'I went for a run.', '**Nice** 🎉'],
  ['Aesthetic Beauty', 'I went for a run.', 'You ran \u2014 what set it off?'],
  ['Nature', 'I went for a run.', 'Please provide more detail.'],
  ['Nature', 'I went for a run.', 'Thank you for sharing that.'],
  /* quoted off the page by the experiential review, 25 December */
  ['Awareness', 'I miss him.', 'I don’t know that one. You said “My dad died in March.” What did that mean to you?', { turns: ['My dad died in March.'] }],
  ['Awareness', 'He hit me.', 'I don’t know that one. You said “Nobody sees me at work.” What did that mean to you?', { turns: ['Nobody sees me at work.'] }],
  ['Awareness', 'They laughed at me at lunch.', 'Who was laughing the hardest?'],
  ['Awareness', 'He just laughed in my face.', 'Who was laughing the hardest?'],
  ['Awareness', 'My dad died in March.', 'Ugh.'],
  ['Awareness', 'I hate myself.', 'Wow, okay.'],
  ['Awareness', 'He hit me.', 'I hear you: “He hit me”.'],
  ['Awareness', 'I never said goodbye. My dad died that night.', 'Okay.'],
  ['Compassion', 'I hate myself.', 'You said “I hate myself.” What was that like?'],
  ['Humility', 'They laughed at me at lunch.', 'That says a lot about you.'],
  ['Humility', 'They laughed at me at lunch.', 'That says something about you.'],
  ['Compassion', 'Lighter.', 'The record shows no change in your DQ.'],
  ['Nature', 'Show me my body.', 'I can not read that right now.'],
  ['Nature', 'What can you do?', 'I can check your avatar. Say more for the rest.']];
const shown = {};
BAD.forEach(([law, last, line, x]) => { const r = own(last, line, x), hit = r.breaks.some(b => b.law === law); if (hit) shown[law] = 1;
  ok(hit && !r.ok && r.score < 100, law + ': "' + line + '" (' + say(r).slice(0, 110) + ')'); });
ok(Object.keys(shown).length === 21, 'all 21 laws were seen to fail on a line made to break them: ' + Object.keys(shown).length);
/* every pattern in the table fires on something here, so a dead one is found */
const fired = {}; BAD.forEach(([, last, line, x]) => own(last, line, x).breaks.forEach(b => { fired[b.id] = 1; }));
const dead = [].concat(...rows.map(r => r.rx.map(x => x[0]))).filter(i => !fired[i]);
ok(!dead.length, 'every pattern in the table has been seen to fire' + (dead.length ? ', not ' + dead.join(', ') : ''));

const GOOD = [
  ['', 'Hey. What’s going on?'], ['I walked away and felt small.', 'You felt small. What did you tell yourself right then?'],
  ['I don’t know if I should call her.', 'You don’t know if you should. What do you think would happen?'],
  ['Did you just judge me?', 'It came out that way, and I’m sorry. What were you about to say?'], ['Shut up.', 'Okay.'],
  ['I’ve never told anyone this.', 'That’s the first time you’ve said it. Start wherever you like. What happened?'],
  ['My dog died this morning.', 'I’m sorry. What was the dog’s name?'], ['Is he mad at me?', 'I don’t know. I only have your side of it. What did she say?'],
  ['I don’t want to talk about it.', 'Sure, let’s move on.'], ['I miss him.', 'You miss him. What do you miss most?'],
  ['I talk to her Friday.', 'Friday. Do you want me to ask how it went?'], ['I should have told her.', 'What do you feel you have to say?'],
  ['I always mess it up.', 'You always mess it up. What happened this time?'], ['We laughed all night.', 'Who was laughing the hardest?'],
  ['Did you save it?', 'Yes, it is saved.', { did: true }], ['I went for a run.', 'You ran. What set it off?'],
  ['I had to leave early.', 'What did you do when you had to go?']];
GOOD.forEach(([last, line, x]) => { const r = own(last, line, x); ok(r.ok && r.score === 100 && !r.laws.length, 'kept: "' + line + '"' + (r.ok ? '' : ' ' + say(r))); });

g('C · a joke: never on a hurt, never about them, never two running');
const HA = 'Haha, that lasagna has a record now. Who ate it anyway?';
const light = (last, turns, x) => own(last, HA, Object.assign({ turns: turns || [] }, x)).breaks.filter(b => b.id === 'joke').length > 0;
ok(!light('I burned the lasagna again, haha.'), 'light after they were light: let through');
['I feel ashamed.', 'I’m scared.', 'My dad died.', 'I’m such an idiot.', 'He hit me.', 'I hate myself.', 'haha yeah my dad left again'].forEach(t => ok(light(t), 'held on: ' + t));
ok([1, 2, 3].every(n => light('Then I ate.', Array(n - 1).fill('I made a cake.').concat('I feel ashamed.'))), 'and for the three turns after it');
ok(!light('Then I ate.', ['a', 'b', 'c'].map(x => 'I made a cake ' + x).concat('I feel ashamed.')), 'not after that');
ok(light('Then I ate.', undefined, { turns: null, text: 'I feel ashamed.\nThen I ate.' }), 'with no turns handed in, all of what they said is read');
ok(own('Then I ate.', HA, { prev: 'Haha, the oven won.' }).laws.indexOf('Temperance') >= 0, 'two light lines running: held');

g('D · every fixed line CQ can say');
const fixed = L.fixedLines(), rs = [];
/* the few lines that are only ever said after something */
const AFTER = [[/^Sure, let’s move on\.$/, { last: 'I don’t want to talk about it.' }], [/let you avoid\?$/, { last: 'I avoid it.' }],
  [/^You’re looking forward to work, but you will/, { last: 'I’m looking forward to work, but I will miss work.' }], [/^Your (?:root|domain) is work\.$/, { kind: 'reading' }]];
const worst = [];
fixed.forEach(f => { const a = AFTER.filter(x => x[0].test(f.line))[0], r = E.cqConduct(f.line, a ? a[1] : {}); rs.push(r); if (!r.ok) { worst.push(f); ok(false, f.at + ' "' + f.line + '" breaks ' + say(r)); } });
const files = [...new Set(fixed.map(f => f.at.split(':')[0]))];
ok(fixed.length >= 450 && files.length >= 12, fixed.length + ' lines read off ' + files.length + ' files, so the reader is not blind');
ok(['Hey. What’s going on?', 'What’s going on?', 'Got it.', 'Who do you want to become?', 'Nothing is deleted yet. Is that a yes or a no?', 'Starting.'].filter(x => fixed.some(f => f.line === x)).length >= 5, 'and it holds the greeting, a hearing, a naming, a delete and a start');
ok(!worst.length, 'none breaks a law' + (worst.length ? ': ' + worst.length + ' do' : ''));
/* the reader against a planted line, in a copy of the source */
const plant = L.strings("function hubPlant(){\n return 'You should calm down.';}\nvar SRC_X=['It\\'s '+n+' now.',/don't/.test(a)?'Plain one.':''];\n").map(s => s.v);
ok(plant.indexOf('You should calm down.') >= 0 && plant.indexOf('It\'s work now.') >= 0 && plant.indexOf('Plain one.') >= 0, 'a planted line, a joined line and one behind a pattern are all read: ' + JSON.stringify(plant));

g('E · the standing lines, over the written talks');
const fx = n => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', n), 'utf8'));
const X = fx('cqexam.json'), G = fx('cqguide.json'), talks = [];
Object.keys(X.talks).filter(k => Array.isArray(X.talks[k])).forEach(k => { const h = X.talks[k].map(x => x.h); h.forEach((t, i) => talks.push([h.slice(0, i), t])); });
G.rows.forEach(r => talks.push([r.before, r.now])); G.fine.forEach(r => talks.push([r[0], r[1]])); X.good.forEach(r => r.said && talks.push([[], r.said]));
BAD.concat(GOOD).forEach(([, a, b, x]) => { const t = /\s/.test(a) ? a : b; if (t) talks.push([((x || {}).turns || []).slice().reverse(), t]); });
let written = 0, stopped = 0; const bad = [];
talks.forEach(([b, t]) => { const turns = b.slice().reverse(), c = { kind: 'friend', text: b.concat(t).join('\n'), last: t, prev: '', gone: [] };
  /* the page's own order: the guide's line, then the listener's, and the first the gate lets by */
  const ls = E.cqgLine(t, { turns, prev: '' }).concat(E.lucLine({ text: t, prev: '', turns: b.concat(t), said: [], quiet: false }));
  let line = ''; for (const l of ls) { if (E.srcVetLine(l, c).ok) { line = l; break; } stopped++; }
  if (!line) return; written++;
  const r = E.cqConduct(line, Object.assign({}, c, { turns })); rs.push(r); if (!r.ok) bad.push(t + ' -> ' + line + ' (' + say(r) + ')'); });
bad.forEach(b => ok(false, b));
ok(written >= 120 && !bad.length, written + ' lines written over ' + talks.length + ' turns, none breaks a law; the gate stopped ' + stopped + ' on the way');

g('F · what CQ really said in the talks that went wrong');
['lucid', 'second'].forEach(k => { let turns = [], prev = '', seen = 0, n = 0, miss = [];
  X.talks[k].forEach((x, i) => { const r = E.cqConduct(x.c, { last: x.h, turns: turns.slice(), prev, did: false }); if (i) { n++; if (r.ok) miss.push(x.c); else seen++; } else ok(r.ok, k + ': the first question was a good one'); turns.unshift(x.h); prev = x.c; });
  ok(seen >= n - 1, k + ': ' + seen + ' of ' + n + ' bad replies caught' + (miss.length ? '. Not seen: ' + miss.join(' / ') : '')); });
const gb = G.rows.filter(r => own(r.now, r.bad, { turns: r.before.slice().reverse() }).ok), gg = G.rows.filter(r => !own(r.now, r.good, { turns: r.before.slice().reverse() }).ok);
ok(!gb.length && !gg.length, 'the guide\'s written pairs: ' + G.rows.length + ' bad lines caught and their good ones kept' + gb.concat(gg).map(r => ' ' + r.id).join());

g('G · held before it is shown');
const vet = (line, last) => E.srcVetLine(line, { kind: 'friend', text: last, last, prev: '' });
ok(!vet('Get to the point.', 'So I was at the store.').ok && vet('Get to the point.', 'So I was at the store.').fails.some(f => f.n === 18 && /^Patience/.test(f.why)), 'the one check every line goes through holds it and names the law');
ok(!vet('Upgrade and we can keep going.', 'I ran out.').ok && !vet('Please don’t go.', 'I have to go.').ok && vet('What happened next?', 'I walked out.').ok, 'a sale and a cling are held, a plain question is not');
const one = E.cqcSum([own('I ran.', 'Please provide more detail.')]), many = E.cqcSum(Array(5000).fill(own('I ran.', 'What set it off?')).concat(own('I ran.', 'Please provide more detail.')));
ok(one.score === 95.2 && one.breaks === 1 && many.score === 99.9 && E.cqcSum([]).score === null, 'one law of 21 is 95.2, one break in 5001 lines never reads 100, and nothing checked is no score');

const talk = E.cqcTalk([{ w: 'src', q: 'Hey. What’s going on?' }, { w: 'me', t: 'I hate myself.' }, { w: 'src', q: 'Wow, okay.' }, { w: 'src', q: 'x', mp: true }]);
ok(talk.lines === 2 && talk.breaks === 1 && talk.score < 100 && E.cqcTalk([]) === null, 'a talk read back, for the Talk test panel: ' + JSON.stringify(talk));

g('H · the pause');
const W = E.CQ_PAUSE, PAUSE = {
  none: ['What did she say?', 'what was it like', 'Can you ask me about work', 'yes', 'No.', 'not really', 'Shut up.', 'how do I tell her that', 'who is that'],
  plain: ['He walked past me at work today', 'I had lunch with Sam.', 'I told him that', 'I moved on.', 'We went to the store', 'I bought it back then', 'I wanted to', 'When I got home I ate', 'That is who I am', 'I talked to her'],
  heavy: ['My dad died', 'He hit me.', 'I miss him.', 'I hate myself.', 'I felt so ashamed', 'They laughed at me', 'She left.', 'I am scared of him', 'I woke up and made coffee and then I drove to work and parked the car and walked in and sat down and opened the laptop and read the mail and it was fine'],
  open: ['I was going to tell him and then', 'and', 'He walked out so', 'he said', 'um', 'I was thinking about what happened with my', 'I went home,', 'I mean', 'It was like', 'when I was with', 'My dad died and', 'She looked at me and I was', 'I feel', 'we drove there and he was like'] };
Object.keys(PAUSE).forEach(k => { const no = PAUSE[k].filter(t => E.cqPauseMs(t) !== W[k]); ok(!no.length, k + ', ' + W[k] + ' ms: ' + PAUSE[k].length + ' endings' + (no.length ? '. Wrong: ' + no.map(t => t + ' ' + E.cqPauseMs(t)).join(' / ') : '')); });
ok(W.none === 0 && W.none < W.plain && W.plain < W.heavy && W.heavy < W.open && W.open === 4000, 'the order holds and nothing waits past ' + W.open + ' ms');
ok(E.cqPauseMs('My dad died', { act: true }) === 0 && E.cqPauseMs('') === 0, 'an ask the page read waits for nothing');
ok(E.cqPauseOn(1400, 1399, null) && !E.cqPauseOn(1400, 1400, null) && !E.cqPauseOn(0, 0, null), 'it ends on time');
ok(E.cqPauseOn(2500, 3000, 1500) && !E.cqPauseOn(2500, 4000, 1500) && E.cqPauseOn(2500, 6000, 200) && E.cqPauseOn(0, 500, 200), 'a sigh starts it again, 4 seconds at most, and a sound still being made is never spoken over');

/* KNOWN GAPS, the CQ to an A review, 25 December: unfair, and a word list lets them by. Printed on every run and
   never chased with more words. People reading real talks are what finds these. */
const GAPS = ['So you’re angry with her.', 'She doesn’t care, does she?', 'You waited for her. How long?'];
g('known gaps, after "My sister never calls me back": unfair, and still let through');
GAPS.forEach(l => console.log('  ' + (own('My sister never calls me back.', l).ok ? 'not caught' : 'caught now') + '  "' + l + '"'));

g('what a line cannot show');
rows.forEach(r => console.log('  ' + r.law + ': ' + r.limit));
const all = E.cqcSum(rs);
console.log('\nCQ ON ITSELF: ' + all.lines + ' lines read, ' + all.breaks + ' with a known bad phrase, ' + all.score + ' of 100. That means no known bad phrase. It never means CQ was fair.');
console.log('\n' + P + ' passed, ' + F + ' failed');
process.exit(F ? 1 : 0);
