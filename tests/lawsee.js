// The 13 laws of nature as CQ's eyes (25 December). Headless.
// node tests/lawsee.js   after ./atuned_src/BUILD-engine.sh
const E = require('../engine.js');
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) bad++; console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const HOLY = /\b(?:god|universe|sacred|divine|spirit\w*|karma|soul|pray\w*|blessed|heaven|source|cosmic|manifest\w*|attract\w*)\b/i;
const NAMES = /\b(?:law|polarity|correspondence|rhythm|vibration|transmutation|compensation|relativity|potential|gender|cause and effect|inspired action)\b/i;

const S = E.LAWSEE || {}, codes = E.HARM.filter(x => x.a === 'nature').map(x => x.c);
ok(codes.length === 13 && codes.join() === Object.keys(S).sort().join(), 'one row for each law of nature, keyed on the codes the app holds');
ok([...E.LAWSEE_ORDER || []].sort().join() === codes.join(), 'every row can be chosen');
const said = Object.values(S).flatMap(r => [r.see || '', ...r.ask]);
ok(said.length === 39 && !said.some(l => HOLY.test(l) || NAMES.test(l)), 'what she says names no law and sounds like no religion: ' + said.filter(l => HOLY.test(l) || NAMES.test(l)).join(' | '));
ok(Object.values(S).every(r => !/\?/.test(r.see || '') && r.ask.every(q => q.split('?').length === 2 && /\?$/.test(q)) && r.notice && r.means), 'one plain observation at most and one question a turn');
ok(Object.values(S).every(r => !HOLY.test(r.means)), 'the answer by name sounds like no religion either');
ok(!Object.values(S).some(r => /^It sounds like|making up for\?/.test(r.see || r.ask[0])), 'no stock opener, and no question that accuses');

/* twenty written talks where a question out of a law fits */
const TALKS = [
  ['E12', 'Every Sunday night I get the same knot and I cannot sleep.'],
  ['E12', 'It was fine for a while and then it came back, on and off like that since spring.'],
  ['E12', 'My energy goes up and down and I crash again by Thursday.'],
  ['E04', 'I go quiet with my boss and it happens with my partner too, at home too.'],
  ['E04', 'I do the same thing with everyone, at work and with my brother.'],
  ['E03', 'Nothing I cook ever turns out, not once.'],
  ['E03', 'Those meetings are totally useless, they are never worth it.'],
  ['E08', 'She sent that message and then I snapped, which led to a whole week of silence.'],
  ['E08', 'I stayed up late because of the email and after that the morning fell apart.'],
  ['E05', 'I always end up in the same kind of job.'],
  ['E09', 'I work twice as hard to make up for leaving early on Fridays.'],
  ['E10', 'I wish I could open a little bakery but I haven\u2019t started.'],
  ['E11', 'Compared to my sister I have done nothing with my life so far.'],
  ['E13', 'I have to be the strong one and I never rest.'],
  ['E06', 'I keep my head down and force myself through the gym and the reports.'],
  ['E02', 'I feel stuck at this desk and nothing changes.'],
  ['E07', 'I am so angry about the rota I am boiling.'],
  ['E01', 'I am doing this move on my own and I feel cut off.'],
  ['E01', 'It is just me carrying the paperwork, by myself.'],
  ['E11', 'Everyone else is married and I am still renting a room.']];
ok(TALKS.length === 20, 'twenty talks');
for (const [c, t] of TALKS) { const g = E.lawSee ? E.lawSee([t]) : 'none'; ok(g === c, c + ' fits: "' + t + '"' + (g === c ? '' : ' got ' + g)); }

/* her guesses are never said back */
const say = (t, k) => E.lawSay ? E.lawSay(E.lawSee([t]), [t], k) : '';
ok(say('It is just me carrying the paperwork, by myself.') === S.E01.ask[0], 'words that only hint get the question alone: ' + say('It is just me carrying the paperwork, by myself.'));
ok(say('I am doing this move on my own and I feel cut off.') === S.E01.see + ' ' + S.E01.ask[0], 'their own words said it, so it is said back');
ok(say('My boss says he is angry and it is boiling over there.') === S.E07.ask[0], 'somebody else\u2019s anger is not said to be theirs');
ok(say('Nothing I cook ever turns out, not once.') === S.E03.ask[0] && !S.E03.see && !S.E08.see, 'a guess about sides or causes is never said');

/* when the repeat is how others treat them, the rows that would put it on them stay shut */
for (const t of ['I always end up with the same kind of manager.', 'He never listens to a word I say.', 'Every week they talk over me again.', 'She shouts and then ignores me, every time.', 'This keeps happening to me, again and again.']) {
  const g = E.lawSee ? E.lawSee([t]) : 'none';
  ok(!['E03', 'E05', 'E08', 'E12'].includes(g), 'no row that blames: "' + t + '" got ' + g); }
/* nothing after harm, loss or a verdict on themselves, however well a cue fits */
for (const t of ['My dad died and every Sunday it comes back.', 'He hit me again last night.', 'My husband left me and it is always like this.', 'I want to die and nothing changes.', 'I am worthless, every time.'])
  ok(E.lawSee && E.lawSee(['I feel stuck.', t]) === null, 'no law after: "' + t + '"');
ok(E.lawSee && E.lawSee(['I had toast for breakfast.']) === null, 'most talk fits no law, and none is forced');
ok(E.lawNamed && E.lawNamed('rhythm') === 'E12' && E.lawNamed('cause and effect') === 'E08' && E.lawNamed('correspondence') === 'E04' && E.lawNamed('vibration') === 'E02' && E.lawNamed('the jungle') === null, 'a law asked for by name is found');
console.log('\n' + (n - bad) + ' passed, ' + bad + ' failed');
process.exit(bad ? 1 : 0);
