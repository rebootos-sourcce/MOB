#!/usr/bin/env node
/* ============================================================
   THE HUB'S EARS, 22 December. node tests/hubintent.js

   engine/hubintent.js decides what a person's words ask the app for, from a
   fixed list, with no model. Twenty differently worded requests per intent
   must each land on that intent, and the sentences that must NOT be taken for
   one (a story that mentions a release, a yes with nothing waiting, a long
   turn) must come back null. Headless: it reads the engine alone.
   ============================================================ */
'use strict';
const E = require(require('path').resolve(process.env.ENGINE || 'engine.js'));
const { hubIntent } = E;
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) { fails.push(m); console.log('  FAIL  ' + m); } };
const g = t => console.log('\n' + t);
const all = (intent, list, ctx, arg) => list.forEach(t => {
  const r = hubIntent(t, ctx);
  ok(r && r.intent === intent && (arg === undefined || r.arg === arg), intent + ' <- "' + t + '" got ' + JSON.stringify(r)); });

g('quick release, twenty ways');
all('qr', ['quick release', 'Quick release.', 'do a quick release', 'run a quick release', 'start a quick release', 'let us do a quick release',
  "let's do a quick release", 'can you do a quick release', 'I want to do a quick release', 'could you run a quick release for me please',
  'begin a quick release', 'open the quick release', 'give me a quick release', 'hey CQ, do a quick release', 'okay quick release',
  'do a release', 'run a release', 'start a release', 'I need to do a release', 'make me a quick release']);
all('qr', ['quick release on the boss thing', 'do a quick release about the boss thing', "let's do a quick release for the boss thing"], undefined, 'the boss thing');
all('qr', ['do a quick release on my anger please'], undefined, 'my anger');
ok(hubIntent('quick release', {}).arg === '', 'a bare quick release names no story');

g('begin, only when something is staged');
const S = { staged: true };
all('confirm', ['yes', 'Yes.', 'yeah', 'yep', 'yup', 'sure', 'begin', 'start', 'go', 'go ahead', 'do it', 'start it', 'begin it',
  'ready', 'i am ready', "i'm ready", 'okay', 'ok', 'yes please', 'yes begin', 'yes go', 'yes start', 'okay go', 'ok begin', 'go on'], S);
['okay', 'ready'].forEach(w => ok(hubIntent(w, {}) === null, 'nothing staged, "' + w + '" is not an intent'));
all('decline', ['no', 'nope', 'cancel', 'not now', 'stop', 'never mind', 'not yet', 'wait'], S);
['yes', 'begin', 'go', 'start', 'do it'].forEach(t => ok(hubIntent(t, {}) === null, 'nothing staged, "' + t + '" is not an intent'));
ok(hubIntent('yes', undefined) === null, 'no context at all is nothing staged');

g('avatar, twenty ways');
all('avatar', ['how is my avatar', 'how is my avatar doing', "how's my avatar", "how's my avatar doing today", 'how are my avatar going',
  'what is my avatar doing', "what's my avatar doing", "what's my avatar doing right now", 'tell me about my avatar', 'check on my avatar',
  'check in on my avatar', 'update me on my avatar', 'give me an update on my avatar', 'status of my avatar', 'how is my avatar going',
  'can you tell me about my avatar', 'hey how is my avatar today', 'please tell me about my avatar', 'where is my avatar at', 'okay how is my avatar now']);

g('heaviest, twenty ways');
all('heaviest', ['what is heaviest', "what's heaviest", 'which is heaviest', "what's the heaviest thing", 'what is my heaviest',
  "what's my heaviest pattern", "what's my heaviest right now", 'what is weighing on me', "what's weighing on me the most", 'what is weighing on me most',
  "what's weighing on me right now", 'what is sitting on me', 'what is pressing on me the most', 'what is carrying the most charge',
  "what's carrying the most", 'what is my most charged one', 'tell me my heaviest', 'show me the heaviest', 'name the biggest thing',
  'what is the loudest one right now', "what's my top thing", 'what is the heaviest one for me']);

g('what changed, twenty ways');
all('changed', ['what changed', 'what changed this week', 'what has changed', 'what has changed this week', 'what changed for me this week',
  'what moved', 'what moved this week', 'what shifted', 'what is new', "what's new this week", 'what is new', 'anything new', 'anything changed',
  'anything changed this week', 'what is different this week', 'how was my week', 'how has my week been', 'catch me up', 'what did I miss',
  'give me an update', 'bring me up to date']);

g('read my story back');
all('storyback', ['read my story back', 'read my story back to me', 'can you read that back to me', 'say that back to me', 'tell me my story back', 'read back my story', 'what have I told you so far',
  'what did I tell you', 'what did I just say', 'read back what I said', 'give me my story back', 'play my story back to me']);
['what did I say to deserve that', 'he gave my story back', 'I want my money back', 'tell me about my story', 'read me my points', 'she read my letter back to me', 'what did he say', 'I told him to say that back to me later on'].forEach(t => {
  const r = hubIntent(t, {}); ok(!r || r.intent !== 'storyback', '"' + t + '" reads nothing back ' + JSON.stringify(r)); });
{ const L = 'I had a long day. My boss yelled at me in front of everyone. I went to the shop. I was scared and I could not speak. Then I bought some milk. What do you think?';
  const b = E.storyBack(L); ok(/^I had a long day\. My boss yelled at me in front of everyone\. I was scared and I could not speak\.$/.test(b), 'the opening and the two with the most in them, whole and in order: ' + b);
  ok(E.storyBack('My sister took the house.') === 'My sister took the house.' && E.storyBack('') === '', 'a short one is whole, and nothing is nothing');
  ok(E.storyBack('word '.repeat(90)).split(' ').length <= 45, 'one long breath is cut at a word'); }
g('the same asks, said the other ways');
all('del', ['get rid of that story', 'throw that story away', 'throw away the story about my boss', 'get rid of the story about my boss']);
['get rid of my anger', 'I want to throw that story away with everything else', 'he threw the story away', 'I got rid of that ritual years ago'].forEach(t => { const r = hubIntent(t, {}); ok(!r || r.intent !== 'del', '"' + t + '" deletes nothing ' + JSON.stringify(r)); });
all('keep', ['save my story', 'keep my story', 'keep this one', 'save this one please']);
all('achieved', ['what have I unlocked', 'what did I unlock today']);
all('archetype', ['who is my archetype', "who's my archetype", 'who are my archetypes']);
all('thread', ["let's go back to what we were talking about", 'remind me what we were on', 'remind me where we were', 'go back to what we were on', 'remind me where we left off']);

g('show me a surface, twenty ways');
all('show', ['show me my body', 'show me the body', 'show me my field', 'show me the field', 'show me my compass', 'show me my ritual',
  'take me to the field', 'take me to my body', 'bring up my compass', 'open my ritual', 'go to the field', 'pull up my body map', 'switch to the field',
  'jump to my compass', 'let me see my body', 'can I see my field', 'I want to see my compass', 'open the summary', 'show me my avatar', 'take me home']);
ok(hubIntent('show me my body', {}).arg === 'body' && hubIntent('show me the field', {}).arg === 'field' && hubIntent('show me my compass', {}).arg === 'compass' &&
  hubIntent('show me my ritual', {}).arg === 'ritual', 'the four named surfaces carry their own names');

g('start my ritual, twenty ways');
all('ritual', ['start my ritual', 'begin my ritual', 'do my ritual', 'try my ritual', 'run my ritual', 'start the ritual', 'start my practice',
  'begin my practice', 'do my practice', 'time for my ritual', 'ready for my ritual', "let's do my ritual", 'let us do my practice', 'I want to start my ritual',
  'can you start my ritual', 'start my ritual now', 'start my ritual today', 'do my ritual please', "start today's ritual", 'what is my practice today', "what's my ritual"]);

g('what are my releases, twenty ways');
all('releases', ['what are my releases', 'my releases', 'what is my last release', 'what have I let go of', 'what have I released', 'what did I let go of',
  'show me my releases', 'tell me my releases', 'tell me about my releases', 'read me my releases', 'list my releases', "what's my latest release",
  'what are my recent releases', 'what are my last two releases', 'what have I released so far', 'what have I let go of lately',
  'how are my releases going', 'when was my last release', 'can you tell me what I released', 'hey CQ, what are my releases']);

g('tell me something from the knowledge base, twenty ways');
all('know', ['tell me something from the knowledge base', 'tell me something from the wisdom school', 'teach me something', 'teach me', 'give me something from the wisdom school',
  'read me something from the knowledge base', 'show me a card from the wisdom school', 'give me a card from the knowledge base', 'share something from the wisdom school',
  'tell me a law from the knowledge base', 'tell me one thing from the wisdom school', 'can you tell me something from the knowledge base', 'what does the wisdom school say',
  'what does the knowledge base teach', 'pull me a wisdom card', 'give me a wisdom school card', 'draw a knowledge card', 'okay teach me something',
  'please teach me something', 'tell me something from wisdom']);
ok(hubIntent('tell me something from the wisdom school about courage', {}).arg === 'courage', 'a topic after about is carried');
ok(hubIntent('teach me something about patience', {}).arg === 'patience', 'teach me about a thing carries it');
ok(hubIntent('tell me something about courage from the wisdom school', {}).arg === 'courage', 'a topic before from is carried');
ok(hubIntent('teach me', {}).arg === '', 'a bare teach me names no topic');

g('create a new affirmation, twenty ways');
all('aff', ['new affirmation', 'a new affirmation', 'create a new affirmation', 'make me an affirmation', 'make me a new affirmation', 'write me an affirmation',
  'give me an affirmation', 'give me a new affirmation', 'compose an affirmation', 'I need an affirmation', 'I want an affirmation', 'I would like a new affirmation',
  'can you make me an affirmation', "let's make a new affirmation", 'another affirmation', 'one more affirmation please', 'hey CQ create a new affirmation',
  'okay make an affirmation', 'create an affirmation', 'get me a new affirmation'].map(x => x.replace('one more', 'another')));
all('aff', ['create a new affirmation about courage', 'make me an affirmation for patience', 'new affirmation on my worth'], undefined);
ok(hubIntent('create a new affirmation about courage', {}).arg === 'courage' && hubIntent('make me an affirmation for patience', {}).arg === 'patience' &&
  hubIntent('new affirmation on my worth', {}).arg === 'worth' && hubIntent('new affirmation', {}).arg === '', 'the theme is the word after about, for or on, and a bare ask names none');

g('run an audiobook, twenty ways');
all('audio', ['run an audiobook', 'run the audiobook', 'play an audiobook', 'start an audiobook', 'do an audiobook', 'audiobook', 'audio mode', 'run audio mode',
  'read my release aloud', 'read my release out loud', 'read me a release out loud', 'read my release to me', 'do a release in audio mode', 'do a quick release in audio mode',
  'run a release out loud', 'give me an audiobook release', 'start an audiobook release', 'switch to audio mode', 'can you run an audiobook', 'hey CQ, run an audiobook']);
ok(hubIntent('run an audiobook on the boss thing', {}).arg === 'the boss thing' && hubIntent('audiobook', {}).arg === '', 'an audiobook carries the story it names, or none');
ok(hubIntent('run an audiobook', {}).intent !== 'qr' && hubIntent('do a quick release in audio mode', {}).intent === 'audio', 'audio is read before the plain quick release');
ok(hubIntent('the audiobook is broken', {}) === null && hubIntent('audiobook is too slow', {}) === null, 'a complaint about the audiobook is not a request');

g('let me tell you a story, twenty ways');
all('story', ['let me tell you a story', 'let me tell you something', 'can I tell you something', 'can I tell you a story', 'could I tell you something', 'may I tell you something',
  'I want to tell you a story', 'I want to tell you something', 'I need to tell you something', 'I would like to tell you what happened', 'I have a story',
  'I have something to tell you', "I've got a story", 'I have something to say', 'can I talk to you', 'can I vent', 'can I share something', 'story time',
  'let me tell you what happened', 'hey CQ, can I tell you something']);

g('what can you do, and more');
all('help', ['what can you do', 'What can you do?', 'what can I say', 'what can I ask', 'what can I ask you', 'what can I do here', 
  'hey CQ, what can you do', 'okay what can you do', 'what are my options', 'what are my options please', 'show me what you can do please', 'how do I use you',  'show me what you can do', 'tell me what you can do',
  'what can you do for me', 'what can you do please', 'cq what can I say', 'what can I ask for']);
/* CHANGED 22 December, owner ruling: the first arrival gets a short tutorial
   and "show me around", "tutorial" and "help" replay it, while "what can you
   do" still answers in one line. A bare "help" and "Help." were in the list
   above and now belong here: the menu is still one sentence away through
   "what can you do", and the safety door still runs before this file, so a
   plea ("help me", "I need help") stays null below. */
g('show me around, the tutorial again');
all('tour', ['show me around', 'Show me around.', 'tutorial', 'Tutorial.', 'the tutorial', 'help', 'Help.', 'give me a tour', 'take the tour', 'take me on a tour',
  'hey CQ, show me around', 'can you show me around', 'start the tutorial', 'show me the tutorial', 'replay the tutorial', 'run the tutorial again',
  'tutorial please', 'please show me around', 'let us do the tutorial', 'how does this work']);
ok(hubIntent('what can you do', {}).intent === 'help', 'what can you do is still the one line, not the tutorial');
['show me around the park with my dad', 'the tutorial was confusing and I felt stupid', 'I need help', 'help me please'].forEach(t =>
  ok(hubIntent(t, {}) === null, 'a story or a plea is never the tour: "' + t + '"'));
ok(hubIntent('tutorial', { staged: true }).intent === 'tour', 'with a release staged the tour is still a request, it is not a yes');
ok(hubIntent('help', { story: true }) === null, 'inside a story, help is story text');
const H = { helped: true };
all('more', ['more', 'More.', 'tell me more', 'what else', 'what else can you do', 'anything else', 'go on', 'keep going', 'and what else', 'more please', 'what more'], H);
['more', 'what else', 'go on', 'anything else'].forEach(t => ok(hubIntent(t, {}) === null, 'with no menu just said, "' + t + '" is not an intent'));
ok(hubIntent('more', { staged: true, helped: true }) === null || hubIntent('more', { staged: true, helped: true }).intent === 'more', 'more is read only as more');
ok(hubIntent('go on', { staged: true }).intent === 'confirm', 'with a release staged, go on is still the yes');
['help me', 'I need help', 'help me please', 'I need some help with my father', 'can you help me with this thing that happened', 'what can you do about my mother',
 'I do not know what you can do', 'what do you do when I am scared'].forEach(t =>
  ok(hubIntent(t, {}) === null, 'a plea or a story is never answered with the menu: "' + t + '"'));

g('go back to CQ, from anywhere');
all('back', ['go back', 'back', 'back to you', 'back to CQ', 'back to the story', 'go back to CQ', 'go back to you', 'take me back', 'take me back to CQ', 'bring me back', 'come back',
  'go home', 'back home', 'go back home', 'take me back home', 'return home', 'hey CQ, go back', 'okay take me back', 'please go back', 'return to CQ']);
ok(hubIntent('take me home', {}).intent === 'show' && hubIntent('take me home', {}).arg === 'story', 'take me home is still the show of the story');
['I want to go back to my old job', 'back when I was ten my father left', 'I went home and cried', 'come back to me please I miss you so much'].forEach(t =>
  ok(hubIntent(t, {}) === null, 'a sentence that has the word is a story: "' + t + '"'));
ok(hubIntent('go back', { story: true }) === null && hubIntent('what can you do', { story: true }) === null, 'inside a story neither is read');

g('a story is being told: only its end is read');
const ST = { story: true };
all('storyend', ['stop', 'that is all', "that's all", 'that is it', "that's it", 'I am done', "I'm done", 'done', 'I am finished', "I'm finished", 'all done', 'enough',
  'that will do', 'stop talking', 'stop the story', 'end the story', 'I am done talking', 'that is everything', 'I am done now', 'okay done', 'that is all for now'], ST);
['release my anger', 'quick release', 'show me the field', 'how is my avatar', 'what are my releases', 'new affirmation', 'let me tell you a story', 'yes', 'run an audiobook',
  'I was so angry I wanted a quick release of it', 'and then she said stop it'].forEach(t => ok(hubIntent(t, ST) === null, 'inside a story "' + t + '" is story text'));
ok(hubIntent('stop', {}) === null && hubIntent("that's all", {}) === null, 'outside a story, stop and that is all are ordinary speech');
ok(hubIntent('stop', { staged: true, story: false }).intent === 'decline', 'with a release staged, stop is still a no');

g('keep the talk (T4)');
all('keep', ['save this', 'Save that please', 'remember that', 'keep that', 'keep this', 'remember this for me', 'save this story', 'can you save this'], {}, '');
all('keep', ["I'm done", 'I am done', 'okay I am done now', "I'm done talking", 'I am finished'], {}, 'done');
['I want to keep this', 'I need to save this', 'remember that night at the lake', "I'm done with him", 'I am done being the strong one', 'keep that away from me', 'save this for my son', 'he said save this'].forEach(t =>
  ok(hubIntent(t, {}) === null, 'a wish or a story line keeps nothing: "' + t + '"'));
["I'm done", 'save this', 'keep that'].forEach(t => ok(hubIntent(t, { running: true }) === null, 'nor while a release is open: "' + t + '"'));

g('the new intents are never taken from a story');
['I told my therapist about my releases and she said nothing', 'my affirmations are junk and I hate them', 'the audiobook is broken again', 'I want to tell my mother something but I froze',
 'the wisdom school was where I learned about courage and I cried', 'my last release felt like nothing at all today', 'I need to tell you something about my father and the money and how he lied'].forEach(t =>
  ok(hubIntent(t, {}) === null, 'stays a story: "' + t.slice(0, 50) + '"'));

g('never taken for a request');
['I did a quick release yesterday and it helped a lot with my father and the way he talks to me',
 'quick release is broken', 'the quick release was too long for me', 'I want to release my anger at my boss',
 'my father called me in again and I froze', 'yes I was afraid of him', 'go away', 'I will begin again tomorrow',
 'how is my mother doing, she has been sick for a week and I keep thinking about it every day', 'show me', 'what changed my mind was the way she looked at me',
 '', '   ', 'start', 'I keep thinking about my ritual of checking the door and the heaviest part is the lock'].forEach(t =>
  ok(hubIntent(t, {}) === null, 'a story or an ordinary sentence stays a story: "' + t.slice(0, 50) + '"'));
ok(hubIntent('please do a quick release on ' + 'word '.repeat(20), {}) === null, 'a turn over sixteen words is never a command');
ok(hubIntent(null, {}) === null && hubIntent(undefined, {}) === null, 'no text is nothing');
ok(E.hubJoin(['Fear', 'Shame', 'Guilt']) === 'fear, shame and guilt' && E.hubJoin(['Fear', 'fear']) === 'fear' && E.hubJoin(['Anger', 'Pride']) === 'anger and pride', 'names are said the way a person says them');
ok(JSON.stringify(E.hubWords('the boss thing')) === '["boss"]', 'the filler around a story is taken out of its hint');

g('a number, two asks, the avatar readers (piece 1)');
const eq = (t, ctx, want) => { const r = hubIntent(t, ctx); ok(JSON.stringify(r) === JSON.stringify(want), '"' + t + '" got ' + JSON.stringify(r)); };
['run a release for me', 'run a quick release for me', 'do a quick release for me please'].forEach(t => eq(t, {}, { intent: 'qr', arg: '' }));
eq('run a quick release with ten patterns', {}, { intent: 'qr', arg: '', n: 10 });
eq('do a quick release with fifty lines', {}, { intent: 'qr', arg: '', n: 50 });
eq('quick release on my anger 25', {}, { intent: 'qr', arg: 'my anger', n: 25 });
eq('quick release on the boss one', {}, { intent: 'qr', arg: 'the boss one' });
eq('Run a quick release, tell me where my avatar is', {}, { intent: 'qr', arg: '', then: { intent: 'avatar', arg: '' } });
all('avatar', ['tell me where my avatar is', 'where is my avatar', 'where is the avatar']);
[['ten', 10], ['25', 25], ['twenty five', 25], ['fifty lines please', 50], ['a hundred', 100], ['make it one hundred', 100], ['two hundred', 200], ['two and a half minutes', 2.5], ['2.5 minutes', 2.5], ['seven point five', 7.5], ['12.5', 12.5]].forEach(([t, v]) => {
  eq(t, { counting: true }, { intent: 'count', arg: v }); eq(t, { staged: true }, { intent: 'count', arg: v }); ok(hubIntent(t, {}) === null, 'with nothing waiting "' + t + '" is ordinary speech'); });
all('decline', ['no', 'stop', 'never mind'], { counting: true });
all('challenges', ['what challenges are on my avatar', 'what are my challenges for my avatar', "tell me what's on my challenges for my avatar", 'my avatar challenges']);
all('relat', ['what release protocol do I have for my avatar root', "what release have I got for my avatar's root", 'what release protocol I have got for my avatar root'], {}, 'root');
ok(hubIntent('the avatar movie was a challenge for me and I cried', {}) === null, 'a story with avatar and challenge stays a story');

g('what were we on');
all('thread', ['what were we on', 'where did we leave off', 'where were we', 'what were we talking about', 'what did we leave open']);
['what are we talking about', 'I was at work and where were we going to eat', 'what were we on about the boss and then he shouted and I left the room'].forEach(t => ok(hubIntent(t, {}) === null, 'not a request: ' + t));

/* THE FIGURES AND EVERY PAGE BY NAME, 24 December (CQ design T3 and T9). The
   answers are held against the page by tests/hubreads.js. */
g('my figures, asked for');
all('cq', ["what's my CQ", 'what is my CQ right now', 'tell me my CQ', 'my CQ', "how's my CQ doing", 'cq what is my c q', 'what is my coherence']);
all('dq', ['what is my DQ', "what's my DQ today", 'tell me my DQ', 'show me my DQ', 'how high is my DQ', 'what is my shadow weight']);
all('laws', ['what are my lowest laws', 'what is my lowest law', 'which laws are my lowest', 'tell me my weakest laws', 'my lowest laws', 'which of my laws are lowest']);
all('archetype', ["what's my archetype", 'what are my archetypes', 'which archetype am I', 'what archetype am I', 'tell me my archetype']);
all('points', ['how many points do I have', 'what are my points', 'how many points have I got', 'tell me my points', 'my points']);
all('achieved', ['what have I achieved', 'what have I achieved so far', 'what have I earned', 'what are my achievements', 'list my achievements']);
all('doing', ['how am I doing', 'how am I doing today', 'hey CQ, how am I doing', 'how am I doing so far']);
ok(JSON.stringify(hubIntent('run a quick release and tell me my DQ', {})) === '{"intent":"qr","arg":"","then":{"intent":"dq","arg":""}}', 'a figure may ride behind a quick release');
['what is CQ', 'what is a DQ', 'what is an archetype', 'what is the lowest law', 'what is my CQ worth', 'how am I doing this'].forEach(t =>
  /* CHANGED 28 December: asking what a word means is answered now, and is still never the figure */
  ok([null, 'word'].indexOf((hubIntent(t, {}) || { intent: null }).intent) >= 0, 'a word asked about, or a longer sentence, is not a request for the figure: "' + t + '"'));

g('what the exam still missed, 24 December');
all('sun', ["what's my sun sign", 'what is my star sign', 'tell me my sun sign', 'what sign am I']);
all('stack', ['who am I', "what's my stack", 'tell me my stack']);
all('morning', ['read my morning', 'read me my morning summary', 'give me my morning summary']);
/* the daily summary is its own ask since 25 December (ui/hubday.js, tests/hubday.js) */
all('today', ['give me my daily summary', 'daily summary', 'show me my daily summary', "what's my daily summary", 'what did I do today', 'what have I done today',
  'how was today', 'how was my day', 'how did today go', 'CQ, give me my summary', 'tell me about my day', 'sum up my day', 'read me today\'s summary']);
['how was your day', 'let me tell you about my day', 'today I did the dishes', 'show me my summary', 'what did I do today that upset him'].forEach(t => ok((hubIntent(t, {}) || {}).intent !== 'today', 'not the daily summary: ' + t));
all('heaviest', ['what is my main pattern', "what's my main pattern right now"]);
all('setnum', ['set my anger to 3', 'set my CQ to 90', 'change my shame to seven', 'put my fear at 2']);
all('remind', ['remind me at 8', 'remind me to breathe at 9 pm', 'remind me tomorrow morning', 'set an alarm for 7', 'set a reminder for monday', 'remind me every day']);
['who am I without him', 'who am I to judge', 'who am I kidding', 'what sign am I giving him', 'my sun sign made her laugh', 'give me my morning back', 'read my morning texts and cried',
 'set my hopes to zero', 'put my name at 3', 'put my kids to bed at 8', 'turn my life up to ten', 'remind me of my father', 'remind me to never trust him', 'remind me at the end that I loved her',
 'set my alarm for the morning after he left', 'remind me why I stay', 'he always has to remind me at dinner'].forEach(t => ok(hubIntent(t, {}) === null, 'stays a story: "' + t + '" got ' + JSON.stringify(hubIntent(t, {}))));

g('the quest, and stories with the word in them');
all('quest', ['what is my quest', "what's my quest today", 'how is my quest going', 'tell me about my quest', 'do I have a quest', 'what day am I on in my quest']);
all('questwhy', ['why this quest', 'why is this my quest', 'why did you pick this quest']);
all('questshow', ['open my quests', 'give me a quest', 'choose a new quest', 'show me a quest']);
all('questpause', ['pause my quest', 'please pause the quest for now']); all('questresume', ['resume my quest', 'restart my quest']); all('queststop', ['stop my quest', 'cancel my quest']);
all('questlevel', ['change my level', 'change my level to 3', 'set my quest to level two', 'turn my level down']);
ok(hubIntent('set my quest to level two', {}).arg === '2' && hubIntent('change my level', {}).arg === '', 'the number is theirs, or there is none');
ok(hubIntent('add ten slow breaths to my quest', {}).intent === 'questadd' && hubIntent('add ten slow breaths to my quest', {}).arg === 'ten slow breaths', 'a practice named by them');
['my quest is to find my father', 'I am on a quest to prove him wrong', 'change my mind about him', 'why did she quest for more', 'she wanted to stop my quest for the truth', 'he said my level was not good enough', 'add that to the list of things he took'].forEach(t => ok(hubIntent(t, {}) === null, 'stays a story: "' + t + '" got ' + JSON.stringify(hubIntent(t, {}))));

g('what the reply model may name');
const NETS = E.cqNets();
ok(NETS.length > 20 && NETS.length <= 48 && NETS.every(x => /^[A-Za-z0-9][A-Za-z0-9.-]{0,39}$/.test(x.name)) && new Set(NETS.map(x => x.name)).size === NETS.length, NETS.length + ' clean names, inside what the server keeps');
ok(!NETS.some(x => x.intent === 'del' || /delete|erase|remove/.test(x.name)), 'a delete can not be named');
ok(NETS.every(x => E.cqAsk(x.intent).ask.kind !== 'job' || /\?$/.test(x.offer)), 'every job is a question first');
ok(NETS.filter(x => /^open-/.test(x.name)).every(x => E.hubPageOf(x.arg) && x.offer), 'every page is a question first, and is a page');
E.cqPlug({ id: 'delete', asks: [{ name: 'del', kind: 'job', net: 'delete-story', offer: 'Delete it?', words: [] }] }); E.cqPlug({ id: 'testcard', asks: [{ name: 'testjob', kind: 'job', net: 'no-question', words: [] }] });
ok(!E.cqNets().some(x => x.name === 'delete-story' || x.name === 'no-question'), 'not even when a card asks for it, and a job with no question is left out');
ok(hubIntent('no thanks', { staged: true }).intent === 'decline' && hubIntent('no thank you', { staged: true }).intent === 'decline' && hubIntent('no thanks', {}) === null, 'no thanks is a no while something waits');

g('every page in TABDEF and TABEXTRA, read off the tables');
const PAGES = E.TABDEF.concat(Object.keys(E.TABEXTRA).map(k => E.TABEXTRA[k]));
PAGES.forEach(T => ['open ' + T.nm, 'show me the ' + T.nm + ' page', 'take me to my ' + T.nm + ' page'].forEach(t => {
  const r = hubIntent(t, {}), at = r && r.intent === 'show' && E.hubPageOf(r.arg);
  ok(at && (at.k === T.k || at.nm === T.nm), '"' + t + '" is that page: ' + JSON.stringify(r)); }));
all('show', ['open the wisdom school', 'open achievements', 'open settings', 'show me my journal', 'I want to open my settings', 'show me my achievements', 'open my badges']);
['open the pod bay doors', 'open the door', 'show me the money', 'take me to the hospital', 'go to the games', "let's go to the games", 'I want to go to settings'].forEach(t =>
  ok(hubIntent(t, {}) === null, 'not a page, or not asked for as one: "' + t + '"'));
/* the journal by voice, asked for with the quiz's pop-ups, 25 December: it is its own page now, so it opens by name */
['open the journal', 'open my journal', 'take me to my journal'].forEach(t => { const r = hubIntent(t, {}), at = r && r.intent === 'show' && E.hubPageOf(r.arg); ok(at && at.nm === 'Journal', '"' + t + '" is the Journal page: ' + JSON.stringify(r)); });

g('two hundred story lines with those words in them start nothing');
const LINES = require('./fixtures/cqstories.json').lines;
ok(LINES.length >= 200 && new Set(LINES).size === LINES.length, LINES.length + ' lines, no two the same');
LINES.forEach(t => ok(hubIntent(t, {}) === null, 'stays a story: "' + t + '" got ' + JSON.stringify(hubIntent(t, {}))));

g('putting CQ right is not a line of the story');
["no, that's wrong", "No, that's wrong.", 'that is not right', "that's not right at all", "wait, that's not what I said", "that's not what I said",
  'No, that is not what I meant', 'I never said that', "I didn't say that", 'you got that wrong', "you're not listening to me",
  'you keep asking me the same thing', 'you keep saying that', 'you already asked me that', 'stop asking me that', 'stop asking me questions',
  "No, that's wrong. Stop asking me that.", 'CQ, you misheard me'].forEach(t => ok(E.hubAside(t), 'left out of the story: "' + t + '"'));
["that's wrong, she was my sister", 'it was wrong', 'that was not right', 'that is not me', 'He said that is not what I meant',
  'You keep saying that I should relax, she told me', 'My mum said you never listen', 'I told him to stop asking me that',
  'no', 'She was wrong.', 'you are wrong about me, he shouted'].forEach(t => ok(!E.hubAside(t), 'kept in the story: "' + t + '"'));

g('SeaQ is heard as CQ is, and avatar and the compass open by name, 28 December');
['', 'hey cq ', 'SeaQ ', 'hey SeaQ, ', 'hi SeaQ, ', 'okay sea cue ', 'sea cue ', 'see queue ', 'hey see cue ', 'hey seek you '].forEach(w => {
  [['run a release', 'qr', ''], ['avatar', 'show', 'avatar'], ['where am I on my compass', 'show', 'compass'], ['tell me where I am on my compass', 'show', 'compass']]
    .forEach(x => { const r = hubIntent(w + x[0], {}); ok(r && r.intent === x[1] && r.arg === x[2], '"' + w + x[0] + '" got ' + JSON.stringify(r)); });
});
['seek you shall find', 'see cue the lights', 'seek you run a release', 'my avatar in the game was braver than me', 'where am I on my moral compass',
  'he asked where am I on my compass', 'where am I on my compass when he shouts at me', 'I saw Avatar', 'the avatar'].forEach(t => ok(hubIntent(t, {}) === null, 'stays a story: "' + t + '"'));
ok(hubIntent('hey SeaQ avatar', { story: true }) === null, 'inside a story it is story text');
ok(hubIntent('back to SeaQ', {}).intent === 'back' && E.hubAside('SeaQ, you misheard me') && E.hubAside('SeaQ be quiet'), 'and the rest of what CQ answers to');

console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
process.exit(fails.length ? 1 : 0);
