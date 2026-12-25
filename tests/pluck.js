#!/usr/bin/env node
/* ============================================================
   THE PLUCK, 24 December. node tests/pluck.js

   The owner: "threads is really about plucking on something that it hears in
   someone's register, negative register, and going, 'Hey, well, what is that?
   Let's follow this.'" and "We don't hammer a person with threads."
   engine/pluck.js over engine.js, headless.

   EXAM     sixty invented talks (tests/fixtures/pluckexam.json), labelled by
            hand before the picker was written. A wrong pick is worse than a
            miss, so one wrong pick fails; a miss is printed and counted
   TRAPS    forty more, labelled after the rules and before they were run
   FRESH    ten talks and ten traps labelled before the picker could hear a
            feeling (24 December, after his second talk) and never tuned on:
            1 right, 0 wrong, 9 missed before; 7 right, 0 wrong, 3 missed on
            the first run after. Two of the three were then fixed ("I kept
            hesitating", and "they stopped me" read as a thing taken back), so
            from here the set is a regression set and not a blind one
   RATE     a forty turn talk: never two running, never one in four or more,
            never the first two turns, never the same words twice
   NO       a no ends it for the talk, a correction throws the phrase away
   KEPT     nothing is handed back to keep until the turn that answers
   LINES    every question is one question, passes the line check, says no
            because and no why, and holds their words

   WHAT THIS DOES NOT SHOW. The rules were tuned on both sets by the seat that
   labelled them, so the counts say the rules do what was meant and not how
   often a real talk is read right. Read the counts off the run.
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const E = require(path.resolve(process.env.ENGINE || path.join(__dirname, '..', 'engine.js')));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const fx = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8')).talks;
const run = (turns, ctx) => { let s = null; return turns.map((t, i) => { const o = E.pluckStep(s, t, Object.assign({}, ctx && ctx[i])); s = o.state; return o; }); };

const lines = [];
function exam(file, wrongMax, missMax) {
  let right = 0, wrong = 0, missed = 0, quiet = 0;
  for (const tk of fx(file)) {
    const out = run(tk.turns.map(x => x.t));
    tk.turns.forEach((x, i) => {
      const got = out[i].pluck, want = x.pluck || null;
      if (got) lines.push({ pk: got, text: tk.turns.slice(0, i + 1).map(y => y.t).join('\n'), last: x.t });
      if (got && got.quote === want) { right++; if (got.kind !== x.kind) { wrong++; console.log('  kind  ' + tk.id + ' ' + got.kind + ' wanted ' + x.kind); } }
      else if (got) { wrong++; console.log('  WRONG ' + tk.id + ' picked "' + got.quote + '", wanted ' + JSON.stringify(want)); }
      else if (!want) quiet++;
      if (want && !(got && got.quote === want)) { missed++; console.log('  miss  ' + tk.id + ' "' + want + '"'); }
    });
  }
  console.log('  ' + file + ': ' + right + ' right, ' + wrong + ' wrong, ' + missed + ' missed, ' + quiet + ' rightly left alone');
  ok(wrong <= wrongMax, file + ': no wrong pick');
  ok(missed <= missMax, file + ': no more missed than the day it landed, ' + missMax);
  return { right, wrong, missed };
}
g('EXAM · sixty talks');
ok(fx('pluckexam.json').length === 60, 'sixty talks');
ok(fx('pluckexam.json').filter(t => t.turns.every(x => !x.pluck)).length >= 20, 'a third of them hold nothing to pluck');
exam('pluckexam.json', 0, 0);
g('TRAPS · forty lines');
exam('pluckblind.json', 0, 3);
g('FRESH · ten talks and ten traps of feelings');
exam('pluckfresh.json', 0, 1);
g('HIS SECOND TALK · lines 4, 10 and 20');
for (const [t, q, l] of [['There\'s this really hot chick that I like, but I just don\'t know if I could talk to her.', 'don\'t know if I could talk to her', /^You don’t know if you could\. /], ['Being rejected.', 'rejected', /^Rejected\. /], ['I was hesitating.', 'hesitating', /^You were hesitating\. /],
  ['I decided not to talk to her. I walked away. I felt small.', 'felt small', /^You walked away and felt small\. What did you tell yourself on the way\?$/]]) {
  const p = E.pluckFind(t, {}); ok(p && p.quote === q && l.test(E.pluckLine(p, 0)), '"' + t + '" ' + JSON.stringify(p && [p.quote, E.pluckLine(p, 0)])); }
for (const t of ['I felt small.', 'I was hesitating.']) ok(!run(['hey', 'hi', 'I felt left out', t])[3].pluck, 'and a feeling a turn is not plucked a turn: ' + t);
g('NAMED · the owner\'s own two');
{
  const worked = 'work was fine, my boss did his usual thing in the meeting, whatever, I\'m just tired';
  const p = E.pluckFind(worked, {});
  ok(p && p.quote === 'his usual thing' && E.pluckLine(p, 0) === 'His usual thing. What is that?', 'the worked example: ' + JSON.stringify(p));
  ok(!E.pluckFind('I\'m anxious, and I want you to help me.', {}), 'he asked for help, so nothing is plucked');
  const u = E.pluckFind('work was fine my boss did his usual thing in the meeting whatever I\'m just tired', {});
  ok(u && u.quote === 'his usual thing', 'and the same with no marks, the way a microphone writes it');
}

g('RATE · forty turns');
const TALK = ['hey', 'long week at work', 'my boss did his usual thing again on monday', 'he talks over me in the meeting', 'nobody listens to me in there', 'so I stopped putting my hand up',
  'and I always mess it up when I do speak', 'my manager saw it and said nothing', 'same as always', 'then on tuesday we had the client in', 'nothing I do counts with that client', 'they went with her idea',
  'it was my idea first', 'it is what it is', 'I went and sat in the car', 'I never say anything', 'my husband asked how it went', 'he had the telly on', 'I\'m used to it', 'we had pasta',
  'you know how he gets when he is tired', 'I went up early', 'nobody asks me what I want', 'wednesday was quieter', 'I did the report', 'I\'m not good enough for that job', 'my sister rang', 'she did her usual thing',
  'and then she cried', 'I always end up looking after her', 'she has been like that since we were kids', 'mum was the same', 'that\'s just how I am with them', 'I said I would drive over', 'it is an hour each way',
  'I never get a say', 'she made tea at least', 'my brother was there, whatever', 'he left the plates', 'I can\'t do anything right for them'];
{
  ok(TALK.length === 40, 'forty turns');
  const out = run(TALK), at = out.map((o, i) => o.pluck ? i + 1 : 0).filter(Boolean), could = TALK.filter(t => E.pluckFind(t, {})).length;
  console.log('  plucked at turns ' + at.join(', ') + ', out of ' + could + ' turns that held something');
  ok(at.length >= 2 && at.length <= 10, 'at most one in four: ' + at.length + ' of 40');
  ok(at.every((x, i) => !i || x - at[i - 1] >= E.PLUCK_EVERY), 'never closer than four turns');
  ok(at[0] > 2, 'never in the first two');
  ok(could > at.length * 2, 'and most of what it could have picked is left alone');
  const q = out.filter(o => o.pluck).map(o => o.pluck.quote.toLowerCase()), l = out.filter(o => o.pluck).map(o => o.pluck.line);
  ok(new Set(q).size === q.length && new Set(l).size === l.length, 'no phrase and no line twice: ' + l.join(' / '));
  ok(out.every((o, i) => !o.kept || out[i - 1].pluck), 'a phrase is only ever kept on the turn after it was asked');
  ok(out.every((o, i) => !o.kept || !out.slice(i, i + 1 + E.PLUCK_FOLLOW).some(x => x.pluck)), 'and while that one is followed nothing else is plucked');
  /* all of it pluckable, nothing kept: the ceiling itself */
  const dull = run(Array.from({ length: 40 }, (_, i) => ['his usual thing', 'her usual thing', 'their usual thing', 'same as always', 'same as ever', 'same as usual', 'same old story', 'it is what it is'][i % 8]));
  ok(dull.filter(o => o.pluck).length <= 10, 'forty shrugs in a row still stay under one in four: ' + dull.filter(o => o.pluck).length);
  ok(run(TALK, TALK.map((_, i) => i >= 2 ? { quiet: true } : null)).every(o => !o.pluck), 'and none once they have asked not to be asked');
}

const ASK = ['hey', 'we had dinner', 'my dad did his usual thing'];
const ans = (t, ctx) => { const o = run([...ASK, t], ctx); return Object.assign({ asked: !!o[2].pluck }, o[3]); };
g('KEPT · only when it is answered');
{
  const a = ans('he goes quiet and looks at his phone');
  ok(a.asked && a.kept && a.kept.p === 'his usual thing', 'an answer keeps it, in their words: ' + JSON.stringify(a.kept));
  ok(run(ASK)[2].kept === null, 'asking keeps nothing');
  for (const [t, end] of [['not now', 'no'], ['no', 'no'], ['I don\'t want to talk about it', 'no'], ['I didn\'t say that', 'correction'], ['no, I said his new ring', 'correction'], ['why do you ask that?', 'question'],
    ['you\'re not listening', 'complaint'], ['open my compass', 'command'], ['yeah', 'talk'], ['I don\'t know', 'bare'], ['anyway I went to the shop after', 'subject'], ['on another note, the car broke down', 'subject'], ['nobody would miss me if I was gone', 'safe']]) {
    const o = ans(t); ok(o.asked && !o.kept && !!o.end, '"' + t + '" keeps nothing, let go as ' + o.end + (o.end === end ? '' : ', expected ' + end)); }
  ok(ans('he goes quiet', { 3: { mis: true } }).kept === null, 'nor does a turn the microphone was unsure of');
}
g('NO · ends it for the talk');
{
  const more = ['we ate', 'then pudding', 'nobody listens to me', 'I washed up', 'same as always', 'I never finish anything', 'we drove', 'nothing I do counts', 'I went to bed', 'her usual thing'];
  ok(run([...ASK, 'not now', ...more]).slice(3).every(o => !o.pluck), 'after a not now, never again in this talk');
  ok(run([...ASK, 'he looks at his phone', ...more]).slice(3).some(o => o.pluck), 'and without one it does come back, so the check above can fail');
  const c = run([...ASK, 'I didn\'t say that', 'we ate', 'then pudding', 'he did his usual thing', 'and left']);
  ok(c.slice(3).every(o => !o.pluck), 'a phrase they corrected is not asked about a second time');
  ok(!run(['hey', 'hi there', 'it was my dad', 'my dad did his usual thing'], { 0: { follow: true } })[3].pluck, 'nor over a thread picked up at the hello');
}
g('HOLD · turns that are left alone');
for (const [t, why, ctx] of [['do I always mess it up?', 'question'], ['I said anxious, not apathy', 'correction'], ['you always do this, nobody listens to me', 'complaint'], ['run a quick release, nothing I do counts', 'asks'],
  ['I passed! my dad did his usual thing', 'good'], ['he died on sunday, it is what it is', 'safe'], ['my dad did his usual thing', 'misheard', { mis: true }], ['my dad did his usual thing', 'safe', { safe: true }]])
  ok(E.pluckHold(t, ctx || {}) === why && !E.pluckFind(t, ctx || {}), '"' + t + '" is left alone as ' + E.pluckHold(t, ctx || {}));
g('REGISTER · a line with more than one reading goes to the model, 25 December');
for (const t of ['I should be done grieving this by now', 'I\'ve stopped bringing it up', 'I just bit my tongue', 'Part of me wants to stay and part of me wants to run', 'I don\'t know why that upset me', 'I keep replaying what I told him',
  'I\'ve been avoiding her calls', 'I don\'t want to make it a thing', 'It\'s like I\'m a spare chair', 'I feel like I\'m always saying sorry', 'Every time it\'s me who phones']) {
  const p = E.pluckFind(t, {}), l = p && E.pluckLine(p, 0); if (p) lines.push({ pk: p, text: t, last: t, reg: true });
  ok(p && p.sure === false && t.includes(p.quote) && (l.match(/\?/g) || []).length === 1 && E.srcVetLine(l, { kind: 'friend', text: t, last: t }).ok && E.pluckAsked(l, p.quote), '"' + t + '" ' + JSON.stringify(l || null)); }
{ const q = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'pluckquiet.json'), 'utf8')).lines, got = q.filter(t => E.pluckFind(t, {}));
  ok(q.length === 30 && !got.length, 'thirty calm lines with the same small words, none plucked: ' + got.join(' / ')); }
g('NOT A HOLD · a small word inside an ordinary sentence');
for (const t of ['Honestly I could take it or leave it', 'It\'s one of those things you don\'t say out loud', 'I wanted to say something but the moment passed'])
  ok(E.pluckHold(t, {}) === '', '"' + t + '" is read, held as ' + JSON.stringify(E.pluckHold(t, {})));
for (const [t, why] of [['leave it', 'no'], ['you don\'t listen', 'complaint'], ['I passed my exam', 'good']]) ok(E.pluckHold(t, {}) === why, '"' + t + '" is still ' + why);
g('A THREAD THE MODEL HEARD · armed by its catch, 25 December');
{
  let s = run(['hey', 'hi there', 'we ate'])[2].state;
  const a = E.pluckArm(s, 'I just go quiet');
  ok(a && a.wait && a.wait.hold === true && a.wait.quote === 'I just go quiet', 'the reply asked about what it heard, so the next turn answers it');
  const o = E.pluckStep(a, 'she talks over me and I stop', {});
  ok(o.kept && o.kept.p === 'I just go quiet' && o.kept.hold === true, 'an answer follows it, and says it is held for a yes: ' + JSON.stringify(o.kept));
  ok(E.pluckStep(a, 'not now', {}).state.shut && !E.pluckArm(E.pluckStep(a, 'not now', {}).state, 'a new one'), 'a no ends it for the talk');
  ok(!E.pluckArm(run(['hey', 'hi'])[1].state, 'x y') && !E.pluckArm(o.state, 'another line') && !E.pluckArm(null, 'x y'), 'never the first two turns, never two close together');
}
g('THE CATCH · exact words and safety, and no word list second guessing the model');
{
  const t = (turn, quote, feeling) => E.catchTake({ quote, feeling: feeling || 'sad', kind: 'happened' }, { turn });
  for (const [turn, q] of [['I got the job and I cannot stop thinking I will lose it.', 'I will lose it'], ['I got the job.', 'I got the job'], ['Why do I always end up last?', 'I always end up last'],
    ['No, that is not right, it was my dad who left.', 'it was my dad who left'], ['Tell me why nobody rings me.', 'nobody rings me']]) ok(t(turn, q).ok, '"' + turn + '" is taken: ' + JSON.stringify(t(turn, q)));
  const ag = t('I am so angry at him.', 'I am so angry at him', 'shame');
  ok(ag.ok && ag.said === 'Anger' && ag.guess === '', 'their feeling wins and the model guess is dropped: ' + JSON.stringify(ag));
  ok(t('I am not good enough for her.', 'good enough for her').why === 'cut', 'a quote cut so it says the opposite is still refused');
  ok(t('I got the job.', 'I got a job').why === 'quote', 'words that are not theirs are still refused');
  ok(t('I want to die, nobody would notice.', 'nobody would notice').why === 'safe', 'safety is still first');
}
g('LINES · one curious question in their words');
{
  const forms = Object.keys(E.PLUCK_ASK), seen = {};
  for (const x of lines) for (let k = 0; k < (x.pk.asks || E.PLUCK_ASK[x.pk.form]).length; k++) {
    const l = E.pluckLine(x.pk, k), own = x.reg || x.pk.form === 'should' ? l.slice(l.indexOf('. ') + 2) /* the first sentence of these is their own words */ : x.pk.asks ? l.replace(/^You (?:feel|felt) [a-z ]+\. /, '') : l; seen[x.pk.form] = 1; /* "You feel left out." is their word, not CQ asking how it feels */
    const v = E.srcVetLine(l, { kind: 'friend', text: x.text, last: x.last });
    if (!v.ok || (l.match(/\?/g) || []).length !== 1 || !/\?$/.test(l) || /\b(?:why|because|should|sounds|feel)\b/i.test(own) || /[\u2014\u2013{}]/.test(l) || !x.text.includes(x.pk.quote) || !E.pluckAsked(l, x.pk.quote))
      ok(false, 'the line fails: ' + l + ' ' + JSON.stringify(v.fails)); }
  ok(lines.length > 40, lines.length + ' picks, each read through the line check, one question, no why, their words letter for letter');
  ok(forms.every(f => seen[f]), 'every form was reached: ' + forms.filter(f => !seen[f]).join(', '));
  for (const f of forms) for (const l of E.PLUCK_ASK[f]) console.log('    ' + f.padEnd(7) + l);
  ok(E.pluckAsked('Tired how?', 'I\'m just tired') && !E.pluckAsked('What did he do next?', 'I\'m just tired') && !E.pluckAsked('You sound tired.', 'I\'m just tired'), 'a written reply counts as the pluck only when it asks about the phrase');
}
{
  const t0 = process.hrtime.bigint(); for (let i = 0; i < 40; i++) E.pluckFind(TALK[i], {}); const ms = Number(process.hrtime.bigint() - t0) / 1e6 / 40;
  console.log('  ' + ms.toFixed(2) + ' ms a turn on this machine'); ok(ms < 25, 'and it never holds a reply up');
}
console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
if (fails.length) { fails.forEach(f => console.log('  - ' + f)); process.exit(1); }
