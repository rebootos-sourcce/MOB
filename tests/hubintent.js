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

console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
process.exit(fails.length ? 1 : 0);
