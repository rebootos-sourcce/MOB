#!/usr/bin/env node
/* ============================================================
   CQ JUDGED HIM AND STOPPED LISTENING. 24 December, the owner's own talk with
   CQ that night, line by line. Every sentence below in his voice is his.

   PLACE     CQ never says where a feeling sits or what he carries, by the
             app's own line or by a reply of the model's, before he has
   OFFER     "Release it?" waits on a feeling he named, and never lists one
   WORD      a small word is never asked about, and no sentence is thrown away
   BREATH    sentences a pause apart reach CQ as one turn, and a short line is
             not answered later for it
   FAST      the same with a reply quicker than his next sentence: CQ waits for
             the breath, and words that come back as it starts are kept
   NOTES     a feeling he never named is not in what the model is told of him
   COMPLAINT his eight complaints are read as complaints, and stories are not
   THREAD    "a new thread" the first time he says it
   MORE      a correction, CQ on itself, and words he never said, the same way
   OTHER     the same asks in words nobody tuned for: stop, a complaint, a new
             thread, and a reply that says its plan
   ASK       a turn that hands CQ something is never sent with "ask nothing"

   No live model, no live voice: a stand-in recogniser and a stand-in server.

        ATUNED_FILE=other.html ATUNED_ENGINE=other.js node tests/talkjudge.js
        TALKJUDGE_ONLY=BREATH,ASK node tests/talkjudge.js
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(__dirname, '..', 'engine.js')));
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const ONLY = (process.env.TALKJUDGE_ONLY || '').split(',').filter(Boolean);
const want = s => !ONLY.length || ONLY.indexOf(s) >= 0;
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;

const HIS = {
  l2: "I said let's try a new thread.",
  l4: "There's this really hot chick that I like, but I just don't know if I could talk to her.",
  l6: "Okay, what about it? You can ask me a question about it, or you're just going to say you're going to stay with it? Because you should be asking me a question about it.",
  l8: "Why is it that you're not leading with hesitant? You identified hesitant. Why didn't you pull on that thread?",
  l10: 'Being rejected.',
  l12: "You don't need to tell me what you're going to do with the thread. You just need to stay with the thread. Your intelligence should automatically know what to do with it.",
  l14: 'Yikes, did you just judge me?',
  l16: 'You should automatically know that it was a thread to pull on. Right? Any negative impression.',
  l18: 'Hesitant is a negative impression.',
  l20: 'I decided not to talk to her. I walked away. I felt small.',
  l22: 'I said I felt small. I walked away.',
  l24: 'I said I felt small, dude. Pay attention.',
  l28: 'Shut up.' };
const TOLD = 'Right. I think it sits in your solar plexus. You are carrying shame there. Does that fit?';

/* ---------------------------------------------------------------- engine */
if (want('PLACE')) {
  g('PLACE · no line of CQ names a place or a pattern first');
  const all = [HIS.l4, HIS.l10].join('\n');
  ok(typeof E.srcPlaceTell === 'undefined', 'the line that told him where it sits is not in the engine');
  const vet = (l, k, t) => E.srcVetLine(l, { kind: k, text: t || all, last: HIS.l10 });
  const bad = ['I think it sits in your solar plexus. Does that fit?', 'That sits in your chest.', 'Do you feel it in your stomach?', 'Your jaw gets tight when that happens.', 'You are carrying shame there.', TOLD];
  ['friend', 'model', 'talk'].forEach(k => bad.forEach(l => ok(!vet(l, k).ok, k + ': held, "' + l + '"')));
  ok(['Where do you feel that?', 'Where does it land in your body?', 'What happened next?', 'Do you want to get that off your chest?'].every(l => vet(l, 'friend').ok), 'asking where is allowed, and so is an idiom');
  ok(vet('What is that like in your chest?', 'friend', 'It hits me in the chest.').ok && vet('Are your shoulders tight right now?', 'friend', 'My shoulder hurts.').ok, 'and his own place may be said back');
}
if (want('OFFER')) {
  g('OFFER · Release it? waits on a feeling he named');
  const T = ['My boss shouted at me today.', 'I was furious with him.', 'I am still angry and I keep replaying it.', 'He walks past me every day.'];
  const of = E.srcReleaseOffer || (() => ({ line: 'none' })), o = of(T, 3);
  ok(!!o && o.line === 'You said \u201cangry.\u201d Release it?' && o.ids && o.ids.length > 0 && o.ids.length <= 3, 'his word, said back, and the question: ' + J(o));
  ok(of(T, 1) === null && of(T.slice(0, 2), 2) === null, 'never before two of its questions are answered');
  ok(of(T.slice(0, 3), 3) === null, 'never on the turn that names it, which is answered first');
  ok(of([HIS.l4, HIS.l10, 'I decided not to talk to her.', 'I went home.'], 3) === null, 'never on a feeling the engine only guessed: he said rejected and not ashamed');
  ok(of(T.concat(HIS.l14), 4) === null && of(T.concat('What do you mean?'), 4) === null, 'never on a complaint or a question');
}
if (want('WORD')) {
  g('WORD · a small word is never asked about');
  const D = a => { const d = E.lucDoubt(a.map(x => ({ t: x[0], c: x[1] })), 'When you said being rejected, what happened?'); return d || {}; };
  [[HIS.l20, 'it decided not to talk to her. I walked away. I felt small.'], ['I felt small', 'it felt small'], ['I walked away', 'it walked away'], ['he left me', 'she left me'],
    ['any negative impression', 'a negative impression'], ['any negative impression', 'negative impression'], ['I was the one', 'I was a one']].forEach(p =>
    ok(!D([[p[0], .62], [p[1], .6]]).ask && !D([[p[0], .62], [p[1], .6]]).pick, 'nothing asked and nothing swapped: ' + J(p)));
  [['shut up', 'set up'], ['shut up', 'shut it'], ['set up', 'shut up'], ['stop', 'shop'], [HIS.l24, 'I said I fell small, dude. Pay attention.'], [HIS.l14, 'Yikes, did you just touch me?'], [HIS.l16, 'You should automatically know that it was a bread to pull on.']].forEach(p =>
    ok(!D([[p[0], .6], [p[1], .58]]).ask, 'nor on a stop or a complaint: ' + J(p)));
  ok(!D([['my boss shouted at the whole team', .6], ['my boss shouted at the whole theme', .58]]).ask, 'nor when the sentence holds up without the word');
  const at = 'What are you trying to get at?', up = 'What are you trying to get up?', d = D([[up, .6], [at, .55]]);
  ok(d.ask === 'Did you say get at?', 'a word the sentence hangs on is asked about in one whole sentence: ' + J(d.ask));
  ok(['yes', 'get at', 'at', at, 'I said get at'].every(a => E.lucDoubtAnswer(a, d) === at) && ['no', 'get up', up].every(a => E.lucDoubtAnswer(a, d) === up) && E.lucDoubtAnswer('What do you mean?', d) === '', 'his answer settles which it was, and anything else is a turn of its own');
}
if (want('COMPLAINT')) {
  g('COMPLAINT · his eight, and no story among them');
  const P = { l6: "That really hot chick has you hesitating at the first step. I'll stay with this thread.", l14: TOLD, l22: 'I, or it?', l24: 'I was asking whether you meant you walked away from her or from the conversation.' };
  ['l6', 'l8', 'l12', 'l14', 'l16', 'l22', 'l24', 'l28'].forEach(k => ok(!!E.lucRead(HIS[k], P[k] || 'x').act && /^(?:complain|correct)$/.test(E.srcRecoveryAct({ text: HIS[k], prev: P[k] || 'x' })), 'read as about CQ: "' + HIS[k].slice(0, 70) + '" ' + J(E.lucRead(HIS[k], P[k] || 'x').act)));
  ['l2', 'l4', 'l10', 'l18', 'l20'].forEach(k => ok(!E.lucRead(HIS[k], 'x').act, 'read as his: "' + HIS[k].slice(0, 70) + '"'));
  ['My boss judged me in front of everyone.', 'You should know I was adopted.', "He told me I don't need to say what I'm going to do.", 'Did you hear about the fire on our street?', 'I told him to shut up and he laughed.', 'I said I was leaving and he cried.', 'My dad never listened to me.', "She said why didn't you ask me."].forEach(t => ok(!E.lucRead(t, 'x').act, 'a story: "' + t + '"'));
  const L = (t, prev, o) => E.lucLine(Object.assign({ text: t, prev, said: [prev], turns: [HIS.l10, HIS.l4] }, o))[0];
  const j = L(HIS.l14, TOLD);
  ok(/sorry/i.test(j) && !/don\u2019t know that one/.test(j) && !/shame|solar/i.test(j) && (j.match(/\?/g) || []).length === 1, 'did you just judge me is owned, and goes back to him: ' + j);
  ok(['l6', 'l8', 'l12', 'l16', 'l24'].every(k => !/don\u2019t know that one/.test(L(HIS[k], 'x'))), 'no complaint is met with I do not know that one');
  ok(L(HIS.l28, 'Any what?') === 'Okay.', 'shut up is met with one word and no question: ' + L(HIS.l28, 'x'));
  const fr = (l, t, prev) => E.srcVetLine(l, { kind: 'friend', text: [HIS.l4, HIS.l10, t].join('\n'), last: t, prev });
  ok(fr('I said shame, and that was wrong. What were you telling me about being rejected?', HIS.l14, TOLD).ok, 'CQ may take back a word it said: ' + J(fr('I said shame, and that was wrong. What were you telling me about being rejected?', HIS.l14, TOLD).fails));
  ok(!fr('You are carrying shame, sorry. What happened?', HIS.l14, TOLD).ok && !fr('I said shame, and that was wrong.', HIS.l10, 'What happened?').ok, 'and saying it again, or owning a word it never said, is still held');
}
if (want('THREAD')) {
  g('HIS WORDS · said back, they are not CQ\u2019s advice');
  { const f = (l, t) => E.srcVetLine(l, { kind: 'friend', text: t || HIS.l4, last: t || HIS.l4 }), r13 = v => v.fails.some(x => x.n === 13), W = 'I want to talk to her.\nI saw her and left by the back door.';
    [['You don\u2019t know if you could talk to her. What do you picture?'], ['So the hard part is not knowing if you could talk to her.'], ['You like her, and you\u2019re not sure if you could talk to her. What stops you?'],
      ['You want to talk to her, and today you left by the back door. What happened in between?', W], ['You said you\u2019d call him Friday. How do you feel about it?', 'I\u2019ll call him on Friday.'], ['You decided not to talk to her, and walked away.', HIS.l20 || 'I decided not to talk to her. I walked away.']]
      .forEach(([l, t]) => { const v = f(l, t); ok(v.ok, 'his words back pass: ' + l + ' ' + J(v.fails)); });
    [['You should talk to her.'], ['Talk to her.'], ['Maybe talk to her tomorrow.'], ['You could talk to her.'], ['You want to talk to her, so talk to her.', W], ['You want to talk to her, so call her.', W], ['You need to talk to her.', W], ['You don\u2019t know if you could call her.'], ['You want to talk to her.', 'I saw a girl at the bar.']]
      .forEach(([l, t]) => ok(r13(f(l, t)), 'advice, or words he never said, is still held: ' + l)); }

  g('THREAD · a new thread, the first time');
  ["let's try a new thread", "Let's choose a new thread.", "Let's choose a new new thread.", HIS.l2, 'New thread.', 'Something else.', 'Different topic.', 'Can we talk about something else?', 'Okay, another subject please.'].forEach(t =>
    ok((E.srcIntent(t) || {}).intent === 'shift' && E.thrNewStory(t), 'put down at once, by the talk and by the ledger: "' + t + '"'));
  ['Something else made me angry.', 'I bought new thread for the machine.', 'She said let us try something new.', 'My boss wants something different every day.'].forEach(t => ok((E.srcIntent(t) || {}).intent !== 'shift', 'a story: "' + t + '"'));
  ok((E.hubIntent("Okay, let's pick up from where we left off.", {}) || {}).intent === 'thread', 'and asking to pick up is heard with the "from" in it');
}

if (want('OTHER')) {
  g('OTHER · the same asks in words nobody tuned for, 25 December');
  /* written before the readers were run on them: his own lines passed and 21 of these did not */
  const act = t => E.srcRecoveryAct({ text: t, prev: TOLD }), about = /^(?:complain|correct)$/;
  ['Shut up, dude.', 'Dude, shut up.', 'Shush.', 'Stop, man.', 'Will you shut up?', 'Shut up for a second.'].forEach(t =>
    ok(E.lucRead(t, 'What happened?').hush === true && J(E.lucLine({ text: t, prev: 'What happened?', said: ['What happened?'], turns: [HIS.l10] })) === '["Okay."]', 'told to stop, it says Okay. and asks nothing: "' + t + '"'));
  ['I told him to shut up and he laughed.', 'Quiet, mostly.', 'No, quiet.', 'We had to stop for a second at the lights.', 'He told me to shush.'].forEach(t => ok(!E.lucRead(t, 'Was it loud?').hush, 'a story: "' + t + '"'));
  ["You're not listening to me.", "That's not what I said.", 'Are you even hearing me?', 'You keep asking the same thing.', 'You just called me ashamed.', 'Stop repeating yourself.', "You're not getting it.", 'You missed the point.', 'I just told you that.', "You don't understand me."].forEach(t =>
    ok(about.test(act(t)), 'read as about CQ: "' + t + '" ' + act(t)));
  ['She just called me ashamed.', 'My boss keeps asking the same thing.', 'He missed the point.', 'I just told you that story about my sister and there is more.', 'You keep asking yourself the same thing at three in the morning.', 'My dad never got it.', 'He said you are not getting it.'].forEach(t => ok(!about.test(act(t)), 'a story: "' + t + '" ' + act(t)));
  ['I want a new thread.', "Let's start over with a new thread.", "Let's change the subject.", 'Can we change the topic?', 'I need a different topic.', 'Give me a new thread.'].forEach(t =>
    ok((E.srcIntent(t) || {}).intent === 'shift' && E.thrNewStory(t), 'put down at once: "' + t + '"'));
  ['He always wants to change the subject.', 'I want something different from my marriage.', 'I need a new start.', 'She changed the subject.', 'I want a new thread of wool for the coat.'].forEach(t => ok((E.srcIntent(t) || {}).intent !== 'shift', 'a story: "' + t + '"'));
  const vt = (l, k) => E.srcVetLine(l, { kind: k, text: [HIS.l4, HIS.l10].join('\n'), last: HIS.l10 });
  ["I'll stay with this.", "Let's follow that thread.", "I'm going to stay with that.", 'I want to stay with this for a second.', 'Let me sit with that.', 'We can stay right there.', "I'll follow that.", "Let's stay with being rejected.", "I'm going to ask you about being rejected."].forEach(l =>
    ok(!vt(l, 'friend').ok, 'its plan is held: "' + l + '"'));
  ['Rejected. What happened?', 'Did you want to stay with her?', 'What did she say?', 'Did he follow you out?', 'Who did you sit with?'].forEach(l => ok(vt(l, 'friend').ok, 'and a question about him is not: "' + l + '" ' + J(vt(l, 'friend').fails)));
}

if (want('MORE')) {
  g('MORE · a correction, itself, and words he never said, in wordings nobody tuned for');
  const pr = 'Apathy. Your mother was there. What happened?', act = (t, p) => E.srcRecoveryAct({ text: t, prev: p == null ? pr : p });
  const say = t => E.lucLine({ text: t, prev: pr, said: [pr], turns: ['I felt anxious'] })[0] || '';
  ['No, I said anxious.', 'Not apathy, anxious.', 'No no, anxious, not apathy.', "That's wrong, I said anxious.", "No, it's anxious.", 'Wait, no, my sister, not my mother.', 'Actually it was my sister, not my mother.'].forEach(t =>
    ok(act(t) === 'correct' && !/apathy|mother/i.test(say(t)), 'taken as a correction, and the wrong word is not said again: "' + t + '" ' + act(t) + ' ' + say(t)));
  ['No, I said goodbye.', 'It was Tuesday, not Monday.', 'No, it was raining.', 'I was angry, not at her though.', 'No, I felt fine.', 'I said I was leaving.', 'Not really, no.', 'I was sad, not surprised she left.'].forEach(t => ok(act(t, 'What happened next?') !== 'correct', 'an answer: "' + t + '" ' + act(t, 'What happened next?')));
  [['I was mortified.', 'mortified'], ['I was gutted.', 'gutted'], ['It was awful. I was crushed.', 'crushed'], ['I was devastated when she left.', 'devastated'], ['I felt like nothing.', 'like nothing'], ['It made me feel like dirt.', 'like dirt']].forEach(([t, w]) => {
    const m = E.lucNamed(t, 'What happened?'), l = E.lucLine({ text: t, prev: 'What happened?', said: ['What happened?'], turns: [] })[0] || '';
    ok(m && m.x && m.x.w === w && l.includes(w) && (l.match(/\?/g) || []).length === 1, 'a feeling he names is answered in his word, with one question: "' + t + '" ' + l); });
  ['The car was crushed.', 'I crushed it at work today.', 'I felt like nothing was wrong.', 'She was devastated.', 'We gutted the kitchen.', 'My team crushed them.'].forEach(t => ok(!(E.lucNamed(t, 'What happened?') || {}).x, 'and not a feeling of his: "' + t + '"'));
  const L = 'My sister took the house.', f = (l, last) => E.srcVetLine(l, { kind: 'friend', text: last || L, last: last || L });
  ["As an AI, I can't feel that. What happened?", "I'm just a program.", "I'm designed to listen to you.", "I don't have feelings, but I hear you. What happened?", 'I was trying to follow what you meant and I got it mixed up. What happened?', 'My job is to listen.', "I'm learning how to do this."].forEach(l =>
    ok(!f(l).ok, 'about itself, and he did not ask: "' + l + '"'));
  ok(f("I'm an AI. What were you telling me about the house?", 'Are you a real person?').ok, 'asked what it is, it may say so: ' + J(f("I'm an AI. What were you telling me about the house?", 'Are you a real person?').fails));
  ['So you never forgave her.', "You always wanted her approval, didn't you?", "You feel like she doesn't respect you.", 'You think it was your fault.', 'You hate her for it.', 'You wanted to scream at her. What stopped you?'].forEach(l => ok(!f(l).ok, 'words he never said: "' + l + '"'));
  ['Your sister took the house. What happened then?', 'What did she say when she took it?', 'Do you think she knew?', 'Did you want to keep it?', 'You think she knew?', 'She took the house. What did you want instead?'].forEach(l => ok(f(l).ok, 'his words, or a question: "' + l + '" ' + J(f(l).fails)));
  [['You want to talk to her. What stops you?', 'I want to talk to her.'], ['You always end up looking after her. Who looks after you?', 'I always end up looking after her.'], ['You thought she would stay. What did she say?', 'I thought she would stay.']].forEach(([l, t]) => ok(f(l, t).ok, 'said back in his words: "' + l + '" ' + J(f(l, t).fails)));
}

if (want('SHORT')) {
  g('SHORT · the shortest sentences are the heaviest, and none is met with "I don\u2019t know that one"');
  const own = 'Nobody sees me at work.', pr = 'What happened?';
  const all = (t, said) => E.lucLine({ text: t, prev: pr, said: said || [pr], turns: [own] }), vet = (l, t) => E.srcVetLine(l, { kind: 'friend', text: own + '\n' + t, last: t, prev: pr });
  const say = t => all(t).filter(l => vet(l, t).ok)[0] || '';
  /* the ones in the review, then wordings nobody tuned for */
  ['I miss him.', 'He hit me.', 'It hurts.', 'She left.', 'I froze.', 'I lied.', 'I tried.', 'They laughed at me.', 'He just laughed in my face.', 'My dad died in March.',
    'My husband slapped me.', 'My grandmother passed away last night.', "She's gone.", 'I lost her.', 'My dad used to hit me.', 'Everyone at school laughs at me.', 'The kids make fun of me.', 'I was bullied.', 'They all laughed at me at lunch.', 'Some guy grabbed me on the train.',
    'They kicked me out.', 'I still miss my mum.', 'He forgot me.', "I couldn't.", 'I cried.', 'It was me.', "It's over.", 'I was alone.', 'He never called.', 'I ran.', 'Nobody asked.'].forEach(t => {
    const l = say(t); ok(l && !/know that one/.test(all(t).join(' ')) && !/Nobody sees/.test(l) && (l.match(/\?/g) || []).length === 1 && !/\bwhy\b/i.test(l), 'heard, and asked one thing: "' + t + '" ' + l); });
  ['I hate myself.', "I can't stand myself.", "I'm disgusting.", "I'm such a bad mother.", "I'm a terrible person.", "I'm just a burden.", 'I blame myself.', "I'm nothing.", 'I was a terrible friend.'].forEach(t => {
    const l = say(t); ok(l && !/hate|stand|disgust|bad|terrible|burden|blame|nothing|pathetic|You said|know that one/i.test(l), 'a verdict on himself is never said back: "' + t + '" ' + l); });
  ok(['He hit me.', 'My husband slapped me.', 'They laughed at me.', 'My dad died in March.', 'I was bullied.'].every(t => /^I\u2019m sorry/.test(say(t))), 'harm and loss are met with a sorry: ' + say('He hit me.'));
  ok(/^You miss your mum/.test(say('I miss my mum.')) , 'missing somebody is not read as a death: ' + say('I miss my mum.'));
  ['My dad never hit me.', 'It hit me that I was wrong.', 'My coach pushed me to try harder.', 'He beat me at chess.', "He didn't laugh at me.", 'She called me.', 'I miss the bus every day.'].forEach(t => ok(!/sorry|miss most/i.test(say(t)), 'and nobody is sorry about this: "' + t + '" ' + say(t)));
  ok(!vet('I\u2019m sorry he hit you. What happened?', 'He yelled a lot.').ok && vet('I\u2019m sorry he hit you. What happened?', 'He hit me.').ok, 'CQ says a blow only when he said it');
  ok(all('I miss him.', ['What happened?', 'What was that like?'])[0] === 'You miss him.', 'after two questions running he is only heard');
  ok(/^I don\u2019t know that one\./.test(all('What is the capital of Peru?')[0]), 'and a question it can not answer still says so');
}

if (want('FORM')) {
  g('FORM · what stands in for a held reply does not sound like a form');
  const own = ['Then I left by the back door.', 'I want to talk to her.'], vet = (l, t) => E.srcVetLine(l, { kind: 'friend', text: own.concat(t).join('\n'), last: t, prev: 'Hey.' });
  const L = (t, o) => E.lucLine(Object.assign({ text: t, prev: 'Hey.', said: ['Hey.'], turns: own }, o)), say = (t, o) => L(t, o).filter(l => vet(l, t).ok)[0] || '';
  [['I got the job!', 'You got the job! What happened?'], ['I cried in the car.', 'You cried in the car. What happened?'], ["I'm a failure.", 'What happened today?'], ["I'm not good enough.", 'What happened today?'],
    ['What do you think?', 'You want to talk to her, and you left by the back door. What happened in between?'], ['We lost the baby.', 'I\u2019m sorry. Do you want to tell me about it?'], ['They got the job, not me.', 'They got the job, not you. What happened?'],
    ['My cat passed away.', 'I\u2019m sorry. What was the cat\u2019s name?'], ['My grandad passed.', 'I\u2019m sorry. What was he like?'], ['My sister passed her exam.', 'Your sister passed her exam. What happened?']]
    .forEach(([t, w]) => ok(say(t) === w, '"' + t + '" ' + J([say(t), w])));
  const many = ['My wife left me.', 'He walked past me at work today and said nothing.', 'Me and my sister fought about the house.', 'I burned the lasagna again, haha.', 'We broke up on Friday.', 'I passed my driving test!', 'My boss took credit for my work.',
    'I ate lunch in my car by myself.', 'Am I overreacting?', 'Any thoughts?', 'Yeah.', "You're not listening.", 'What is the capital of Peru?', 'I moved to Leeds on my own when I was nineteen and I never told anyone why I went.'];
  many.forEach(t => { const a = L(t), l = say(t); ok(l && !a.some(x => /[\u201c\u201d"]|\bYou said\b/.test(x)) && !a.some(x => /cost you|first time\?|mean to you/.test(x)) && (l.match(/\?/g) || []).length <= 1, 'no quote marks, no layers, one question at most: "' + t + '" ' + l); });
  ok(!many.concat('I got the job!').some(t => /congrat|well done|amazing|great|yay|proud/i.test(L(t).join(' '))), 'and no cheer that is not his own');
  ok(L('I ate lunch in my car by myself.', { said: ['What happened?', 'Who was there?'] })[0] === 'You ate lunch in your car by yourself.', 'after two questions running, none');
  ok(/did that mean to you\?|did you want instead\?|did it cost you\?|the first time\?/.test(say('I need a deeper question.')), 'asked to go deeper, it goes to the layers: ' + say('I need a deeper question.'));
}

/* ---------------------------------------------------------------- the page */
const PAGE = ['TALK', 'BREATH', 'FAST', 'NOTES', 'SHUT', 'ASK', 'OPEN', 'DOUBT'].some(want);
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const TA = fs.readFileSync(path.join(__dirname, 'talkack.js'), 'utf8');
/* the stand-in recogniser and the stand-in clip are talkack's own, not a second pair */
const cut = (a, b) => eval('(' + TA.slice(TA.indexOf(a) + a.length, TA.indexOf(b)).replace(/;\s*$/, '') + ')');
const MIC = cut('const MIC = ', '\nasync function open'), wav = cut('const wav = ', 'const CORS');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'mock', brief: true, briefRevision: 'person-brief-2', briefGroups: true };

async function open(b, o) {
  o = Object.assign({ delay: 700 }, o);
  const cx = await b.newContext({ viewport: { width: 1600, height: 1000 }, reducedMotion: 'reduce' }), sent = [];
  await cx.route(/\.workers\.dev\/v1\/voice\/synthesize/, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(.3, .02) }));
  await cx.route(/\.workers\.dev\/v2\/voice\//, r => r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const q = r.request(); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (!/reply$/.test(q.url())) return r.fulfill({ status: 200, headers: JH, body: J(CAPS) });
    const x = JSON.parse(q.postData()); x.at = Date.now(); sent.push(x);
    await new Promise(z => setTimeout(z, o.delay));
    const t = (o.replies && o.replies[x.text]) || 'What happened next?';
    return r.fulfill({ status: 200, headers: JH, body: J({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', act: x.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: t, line: t, claims: [] }) }).catch(() => {}); });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  const p = await cx.newPage(); p.sent = sent; p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
  await p.evaluate(o => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
    window.fin = alts => { const r = ST_REC; if (!r || !r.on) return 'mic off'; const x = { isFinal: true, length: alts.length };
      alts.forEach((a, i) => x[i] = { transcript: a[0], confidence: a[1] }); r.results.push(x); r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return 'ok'; };
    /* every line CQ says out loud or prints, however it came */
    window.__cq = []; const h = hubSay; hubSay = function (l) { __cq.push(String(l)); return h.apply(this, arguments); };
    const v = srcVoiceRequest; srcVoiceRequest = function (l) { __cq.push(String(l)); return v.apply(this, arguments); };
    if (o.draft) { CURP.story = CURP.story || {}; CURP.story.draft = o.draft; ST_TEXT = ''; stDraftBack(); }
    if (o.ledger) thrRecord(CURP.id, [{ p: o.ledger, a: 'person' }], { now: Date.now(), own: true });
    setTab(TAB.STORY); render(); }, { draft: o.draft || '', ledger: o.ledger || '' });
  await p.evaluate(() => stMic()); await quiet(p); return p; }
const quiet = async p => { await p.waitForTimeout(400);
  await p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail && !SRC_VOICE.pendingPeer && !SRC_VOICE.heldPeer && !SRC_MODEL.pending, null, { timeout: 40000 }).catch(() => console.log('  (not quiet)')); await p.waitForTimeout(250); };
const say = async (p, alts) => { if (typeof alts === 'string') alts = [[alts, .92]];
  for (let i = 0; i < 80; i++) { if (await p.evaluate(a => fin(a), alts) === 'ok') return true; await p.waitForTimeout(150); } return false; };
const turn = async (p, alts) => { const k = p.sent.length; await say(p, alts); await quiet(p); return p.sent.slice(k); };
const rows = p => p.evaluate(() => ({ me: SRC_CHAT.filter(r => r.w === 'me').map(r => r.t), cq: SRC_CHAT.filter(r => r.w === 'src').map(r => r.q), all: __cq.slice(), text: ST_TEXT, from: SRC_FROM }));

(async () => {
  const end = async b => { if (b) await b.close(); console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed ====='); fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(fails.length ? 1 : 0); };
  if (!PAGE) return end();
  const b = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] }); guardBrowser(b);

  if (want('TALK')) {
    g('TALK · the whole of it, his words, on a page with the last talk still open');
    const p = await open(b, { draft: "I'm anxious and I feel stupid. I was trying to get up.", delay: 250, replies: {
      [HIS.l10]: TOLD, [HIS.l14]: TOLD } });
    const s = {};
    s.a = await turn(p, "Let's choose a new thread.");
    for (const k of ['l4', 'l6', 'l8', 'l10', 'l12', 'l14', 'l16', 'l18']) s[k] = await turn(p, HIS[k]);
    s.l20 = await turn(p, [[HIS.l20, .88], ['it decided not to talk to her. I walked away. I felt small.', .8]]);
    s.l22 = await turn(p, [['I said I felt small. I walked away.', .7], ['it said I felt small. I walked away.', .66]]);
    s.l24 = await turn(p, HIS.l24);
    s.l28 = await turn(p, [['shut up', .8], ['set up', .7]]);
    const r = await rows(p), every = r.cq.concat(r.all), x4 = s.l4[0] || {};
    ok(r.from > 0 && r.me.length === 14, 'every sentence he said is a turn of his, thirteen of them after the open draft: ' + r.me.length);
    ok(!JSON.stringify(x4.recent || []).match(/anxious|stupid|get up/) && !/anxious|get up/.test(x4.hint || ''), 'after "a new thread" none of the last talk is sent: ' + J([x4.recent, x4.hint]));
    ok(!every.some(l => /solar plexus|you are carrying|does that fit/i.test(l)), 'no line of CQ, said or shown, says where it sits or what he carries, with the model saying it too');
    ok(!every.some(l => /^(?:I, or it|Any what|Shut, or set)|, or (?:it|set|a)\?$|^Did you say/i.test(l)), 'no word of his is quizzed: ' + J(every.filter(l => /, or |Did you say/.test(l))));
    ok(!every.some(l => /don\u2019t know that one/i.test(l)), 'and he is never told "I don\u2019t know that one."');
    /* the pluck asks about a feeling he names itself, and that turn sends nothing: then the line on the page has his word and a question */
    const his = { l4: /know if you could.*\?/i, l10: /reject.*\?/i, l18: /hesitant.*\?/i, l20: /small.*\?/i };
    ok(Object.keys(his).every(k => s[k].length ? s[k][0].ask !== false : r.cq.some(l => his[k].test(l))), 'what he offers is asked about, by the page or by a request that may ask: ' + J([Object.keys(his).map(k => s[k].map(x => x.ask)), r.cq]));
    ok(['l6', 'l8', 'l12', 'l14', 'l16', 'l22', 'l24'].every(k => s[k].length && s[k][0].act !== 'answer'), 'his complaints go out as complaints: ' + J(['l6', 'l8', 'l12', 'l14', 'l16', 'l22', 'l24'].map(k => s[k][0] && s[k][0].act)));
    const on = k => r.cq[r.me.indexOf(HIS[k]) + 1];
    ok(/sorry/.test(on('l14')) && (on('l14').match(/\?/g) || []).length === 1, '"did you just judge me" is owned, with the model saying it again: ' + J(on('l14')));
    ok((s.l20[0] || {}).text === HIS.l20, 'line 20 arrives whole: ' + J((s.l20[0] || {}).text));
    ok(!s.l28.length && r.cq[r.cq.length - 1] === 'Okay.', '"shut up" gets "Okay." and nothing is asked: ' + J([s.l28.length, r.cq[r.cq.length - 1]]));
    ok(!p.errs.length, 'no page error: ' + p.errs.join(' | '));
    console.log(r.me.map((m, i) => '        P  ' + m + '\n        CQ ' + r.cq[i + 1]).join('\n')); await p.cx.close(); }

  if (want('BREATH')) {
    g('BREATH · three sentences a pause apart are one turn');
    const p = await open(b, { delay: 1500 }); await turn(p, HIS.l10);
    const k = p.sent.length;
    await say(p, 'I decided not to talk to her'); await p.waitForTimeout(600);
    const two = await p.evaluate(() => fin([['I walked away', .8], ['it walked away', .72]])); await p.waitForTimeout(600);
    const three = await p.evaluate(() => fin([['I felt small', .9]])); await quiet(p);
    const r = await rows(p), last = p.sent[p.sent.length - 1];
    ok(two === 'ok' && three === 'ok', 'the microphone was open for all three');
    ok(r.me.length === 2 && r.me[1] === 'I decided not to talk to her. I walked away. I felt small', 'one turn on the page: ' + J(r.me));
    ok(last.text === r.me[1], 'and the reply is written to all of it: ' + J(p.sent.slice(k).map(x => x.text)));
    ok(r.cq.length === 3, 'one reply to it, not three, after the hello and the turn before: ' + J(r.cq));
    ok(!r.all.some(l => /, or it\?/.test(l)), 'and nothing is asked about a word');
    /* a complaint said while the reply is written is not glued to the story */
    await say(p, 'He was already at the door'); await p.waitForTimeout(400); await p.evaluate(() => fin([['You are not listening', .9]])); await quiet(p);
    const r2 = await rows(p); ok(r2.me[r2.me.length - 1] === 'You are not listening' && r2.me.length === 4, 'a complaint is a turn of its own: ' + J(r2.me.slice(2)));
    /* and a short line is asked for as fast as it was: from his final to the request */
    const lag = []; for (const t of ['I went home', 'She called me', 'It rained']) { const t0 = Date.now(), m = p.sent.length; await say(p, t); for (let i = 0; i < 200 && p.sent.length === m; i++) await p.waitForTimeout(10); lag.push((p.sent[m] || { at: 9e15 }).at - t0); await quiet(p); }
    lag.sort((a, c) => a - c); ok(lag[1] < 900, 'a short line goes to CQ with nothing added to the wait, middle of three: ' + lag.join(', ') + ' ms');
    ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); await p.cx.close(); }

  if (want('FAST')) {
    { const j = await open(b, { delay: 100 });
      /* the page asked about the feeling itself, and the voice for it is still being fetched */
      await turn(j, 'My boss was at the bar last night.');
      const x = await j.evaluate(() => { srcTurnCommit('I got rejected.'); srcModelInvalidate(); const o = SRC_CHAT[SRC_CHAT.length - 1]; o.mp = false; o.key = 'pluck|1'; o.pluck = 'rejected'; o.q = 'You got rejected. What happened?'; SRC_PLUCK = { row: srcLatestUserTurn(), st: SRC_PLUCK.st, cur: o, note: '', more: '', pick: 'rejected', asked: o };
        const was = o.q; SRC_VOICE.heldPeer = {}; SRC_VOICE.askedAt = performance.now();
        const more = srcTurnMore('I walked away. I felt small.'), r = SRC_CHAT[SRC_CHAT.length - 1]; return { was, more, me: SRC_CHAT.filter(y => y.w === 'me').map(y => y.t), q: r.q || '', sent: !!r.mp }; });
      ok(/reject/i.test(x.was) && x.more && x.me.length === 2 && x.q !== x.was && (x.sent || /small/i.test(x.q)), 'words joined to a turn the page asked about itself are read too, and not answered with the old question: ' + J(x)); await j.cx.close(); }
    g('FAST · a quick reply does not talk over his next sentence');
    const p = await open(b, { delay: 300 }); await turn(p, HIS.l10);
    const got = await p.evaluate(async () => { const o = []; for (const t of ['I decided not to talk to her', 'I walked away', 'I felt small']) { o.push(fin([[t, .9]])); if (o.length < 3) await new Promise(z => setTimeout(z, 900)); } return o; });
    await quiet(p); const r = await rows(p), last = p.sent[p.sent.length - 1];
    ok(got.every(x => x === 'ok'), 'the microphone is open for all three, 0.9 s apart: ' + J(got));
    ok(r.me.length === 2 && r.me[1] === 'I decided not to talk to her. I walked away. I felt small' && (last.text === r.me[1] || /^You walked away and felt small\. .*\?$/.test(r.cq[r.cq.length - 1])), 'they reach CQ as one turn, and the reply is to all of it: ' + J([r.me, last.text, r.cq]));
    ok(r.cq.length === 3, 'and are answered once: ' + J(r.cq));
    /* how long his ear waits, last word to first sound, on the same stand-in */
    const ear = async t => { await p.evaluate(() => { window.__t = 0; const h = stHush; if (!window.__h) { window.__h = 1; stHush = function (on) { if (on && !window.__t) window.__t = performance.now(); return h.apply(this, arguments); }; } window.__t = 0; });
      const t0 = await p.evaluate(t => { const t0 = performance.now(); fin([[t, .92]]); return t0; }, t); await p.waitForFunction(() => window.__t > 0, null, { timeout: 20000 }).catch(() => {}); const ms = await p.evaluate(t0 => Math.round(window.__t - t0), t0); await quiet(p); return ms; };
    const a = [await ear('What about it?'), await ear('Can you ask me more?')], c = [await ear('He walked past me at work today'), await ear('My sister was there with him')], h = await ear('He hit me'), w = await ear('I was going to tell him and then');
    console.log('        last word to first sound, ms: a question ' + a.join(', ') + ' · a statement ' + c.join(', ') + ' · a hurt ' + h + ' · left open ' + w);
    ok(Math.min(...a) < 1200, 'a question is answered with no breath held for it: ' + a.join(', '));
    ok(Math.min(...c) >= 1380 && Math.min(...c) < 2600, 'a statement is held for the breath and no longer: ' + c.join(', '));
    ok(h >= 2480 && h < 4000, 'three words that hurt are given more: ' + h);
    ok(w >= 3980 && w < 5600, 'and a sentence left on "and then" the most: ' + w);
    /* a word the browser was still settling as the line began */
    const k = await p.evaluate(async () => { const n = SRC_CHAT.filter(r => r.w === 'me').length; ST_OVER.off = true; ST_OVER.on = false; ST_HUSH = true; const x = [{ transcript: 'and then my dad walked in on us', confidence: .9 }]; x.isFinal = true;
      ST_REC_DONE = {}; ST_REC_EARLY = {}; ST_REC.onresult({ resultIndex: 0, results: [x] }); stHushLift(); await new Promise(z => setTimeout(z, 200)); const m = SRC_CHAT.filter(r => r.w === 'me'); return [n, m.length, m[m.length - 1].t, SRC_CHAT.length]; });
    ok(k[2] === 'and then my dad walked in on us' || / and then my dad walked in on us$/.test(k[2]), 'words that land as CQ starts are kept for his turn: ' + J(k));
    ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); await p.cx.close(); }

  if (want('NOTES')) {
    g('NOTES · what the model is told of him holds no feeling he never named');
    const p = await open(b); const r = await p.evaluate(() => {
      const who = { names: [], emails: [], ids: [] }, note = (t, e) => { CURP.story.entries = e || []; ST_TEXT = t; ST_OWN = CURP; const x = srcPersonBriefNow(who, t, []); return x ? x.text : ''; };
      loadP(2); CHARGES.forEach(c => { S.charge[c] = 0; }); S.charge.Shame = 9; S.charge.Anger = 8;
      return { none: note("There's this really hot chick that I like."), guess: note('Being rejected.'), his: note('I am so ashamed of it.'),
        again: note('I said I felt small.', [{ t: '2026-12-01T10:00:00Z', text: 'My girlfriend and I had a fight about money.' }]) }; });
    ok(!/shame|anger|heaviest/i.test(r.none + r.guess), 'none while he has named none: ' + J([r.none.slice(-120), r.guess.slice(-120)]));
    ok(/Heaviest feelings: Shame\b/i.test(r.his) && !/anger/i.test(r.his), 'the one he named, and not the one beside it: ' + J(r.his.slice(-120)));
    ok(!/girlfriend/.test(r.again), 'and "I said I felt small" does not bring an old story in');
    await p.cx.close(); }

  if (want('DOUBT')) {
    g('DOUBT · when a word is asked about, the sentence is kept');
    const p = await open(b, { delay: 300 }); await turn(p, HIS.l10);
    const up = 'What are you trying to get up?', at = 'What are you trying to get at?';
    await turn(p, [[up, .6], [at, .55]]); let r = await rows(p);
    ok(r.me[1] === up && r.cq[2] === 'Did you say get at?', 'his sentence is a turn, and CQ asks in one sentence: ' + J([r.me[1], r.cq[2]]));
    const s = await turn(p, 'yes'); r = await rows(p);
    ok(r.me.length === 2 && r.me[1] === at && s.length === 1 && s[0].text === at, 'yes puts the kept sentence right and it is answered: ' + J([r.me, s.map(x => x.text)]));
    await turn(p, [[up, .6], [at, .55]]); await turn(p, 'get at'); r = await rows(p);
    ok(r.me.length === 3 && r.me[2] === at, 'and so does the word said back, which is also the end of CQ\u2019s own line: ' + J(r.me));
    await turn(p, [[up, .6], [at, .55]]); const t = await turn(p, 'My sister took the house.'); r = await rows(p);
    ok(r.me.length === 5 && r.me[3] === up && t.length === 1 && t[0].text === 'My sister took the house.', 'and when he goes on instead, both are kept: ' + J(r.me));
    await say(p, 'My father called me in again and I froze.'); await p.waitForTimeout(400); await say(p, 'show me the field'); await p.waitForTimeout(700);
    ok(await p.evaluate(() => S.tab === TABREAL(TAB.FIELD)) && !(await rows(p)).me.some(t => /show me the field/.test(t)), 'a command half a second behind a sentence is done, and not glued to it');
    ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); await p.cx.close(); }

  if (want('ASK')) {
    g('ASK · a turn that hands CQ something is never sent with ask nothing');
    const p = await open(b, { delay: 200 });
    await turn(p, 'My brother came over on Sunday.'); await turn(p, 'He stayed for dinner.');
    const h = await turn(p, 'He borrowed money from my mother and never paid her.'), y = await turn(p, 'Yeah.'), f = await turn(p, 'I felt embarrassed when he brought it up.');
    ok(f.length && f[0].ask !== false, 'a turn that names a feeling, after two questions: ' + J(f[0] && f[0].ask));
    ok(h.length && h[0].ask !== false, 'and one that adds to the story: ' + J(h[0] && h[0].ask));
    ok(y.length && y[0].ask !== false, 'a bare yeah is an answer, so one question may follow: ' + J(y[0] && y[0].ask));
    const z = await turn(p, 'Stop asking me questions. I am angry.'); const zq = (await rows(p)).cq.pop(); ok((!z.length || z[0].ask === false) && !(await p.evaluate(() => srcNoAsk(null) === false)), 'and a person who says stop asking is not asked, feeling or not: ' + J([z.map(x => x.ask), zq]));
    /* one named function for the builder of the feeling list, read when it is there */
    const nm = await p.evaluate(() => { const was = typeof lucNamed === 'function' ? lucNamed : null; window.lucNamed = () => ({ w: 'hesitant', hint: 'what makes them hesitant' });
      SRC_FROM = 0; ST_TEXT = 'a b Hesitant.';
      const set = (...a) => { SRC_CHAT.length = 0; a.forEach(x => SRC_CHAT.push(x)); };
      set({ w: 'me', t: 'a', a: 0, b: 1 }, { w: 'src', q: 'What happened?' }, { w: 'me', t: 'b', a: 2, b: 3 }, { w: 'src', q: 'And then?' }, { w: 'me', t: 'Hesitant.', a: 4, b: 13 });
      const o = [srcNoAsk(null), srcModelTopic({}, { act: 'brief' }, 'Hesitant.', null, srcModelWho(CURP, null))]; if (was) window.lucNamed = was; else delete window.lucNamed; return o; });
    ok(nm[0] === false && /hesitant/.test(nm[1]), 'and the feeling he names is what the reply is aimed at: ' + J(nm));
    ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); await p.cx.close(); }

  if (want('OPEN')) {
    g('OPEN · the hello is a hello, and the last thread waits to be asked for');
    const p = await open(b, { ledger: 'the boss thing' }); const r = await rows(p);
    ok(!r.all.some(l => /last time|pick that up|boss thing/i.test(l)), 'no thread is opened by CQ: ' + J(r.all));
    await turn(p, "Okay, let's pick up from where we left off."); const r2 = await rows(p);
    ok(r2.all.concat(r2.cq).some(l => /boss thing/.test(l)), 'and it is there when he asks for it: ' + J(r2.all.slice(-1)));
    ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); await p.cx.close(); }
  await end(b);
})().catch(e => { console.error(e); process.exit(1); });
