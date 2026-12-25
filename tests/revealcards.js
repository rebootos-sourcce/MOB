#!/usr/bin/env node
/* ============================================================
   WHAT OPENS A CARD, 25 December. node tests/revealcards.js

   The owner: "becomes visible as new rituals, releases, or whatever become,
   or avatar options become available." and "can these be cards". The cards at
   the foot of the right panel are drawn from one read, openedRead
   (engine/opened.js), and this holds what that read may say, headless over
   engine.js:

   NOTHING   a new person, a worked example, no record
   SIDE      a side quest once its release has landed, never before the save,
             never twice, gone on a yes and gone on a no
   RELEASE   a thread they agreed to keep, once its story is saved; never a
             loss, never one resting, never one released, never a pattern
             their words did not name; a place only when they said it
   ORDER     newest first, three at the most, the rest counted and not lost
   NO FAKES  the ritual and the avatar hooks answer nothing

   Red first against trunk c0a044efe: no reader.
   ============================================================ */
'use strict';
const path = require('path');
const E = require(path.resolve(process.env.ATUNED_ENGINE || path.join(__dirname, '..', 'engine.js')));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify, H = 3600000, NOW = Date.now(), iso = t => new Date(t).toISOString();
const end = () => { console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed'); if (fails.length) { console.log(fails.map(f => '  - ' + f).join('\n')); process.exit(1); } };

ok(typeof E.openedRead === 'function', 'the engine carries the read');
if (typeof E.openedRead !== 'function') { end(); }
else {
  const mem = {}; let refuse = false;
  E.bindStore(k => k in mem ? mem[k] : null, (k, v) => { if (refuse) throw new Error('full'); mem[k] = String(v); }, k => { delete mem[k]; });
  const read = (p, o) => E.openedRead(p, NOW, o), ids = (p, o) => read(p, o).cards.map(c => c.id);
  const fresh = nm => E.pImport(J(E.blankProfile(nm)));
  const tell = (p, t, text) => { const e = { t: iso(t), text, imprints: 1, bands: {} }; p.story.entries.push(e); return e; };
  const at = E.W.filter(x => x.cf)[0].i;
  const receipt = (p, id, t, o) => E.rcptWrite(p, Object.assign({ id, pid: p.id, t: iso(t), origin: 'release', addr: [at], lines: 3, said: 9, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null }, o || {}));
  const FROZE = 'My boss shouted at me and I felt afraid. My throat closed up.';

  g('NOTHING');
  let p = fresh('Aroha');
  ok(!ids(p).length && read(p).more === 0, 'a new person has nothing open');
  ok(!ids(null).length, 'no record, nothing open');
  const was = J(p) + J(mem); read(p); ok(J(p) + J(mem) === was, 'reading writes nothing');

  g('SIDE QUEST');
  receipt(p, 'release_early001', NOW - 9 * H);
  ok(!ids(p).length, 'a release with no quest on brings none');
  let k = E.questKeep(p, E.questTake(p, 'QU001', 1, { by: 'person', now: NOW - 5 * H })); ok(k.ok && !ids(p).length, 'a quest on and nothing finished since: none');
  receipt(p, 'release_halt0001', NOW - 4 * H, { halted: true }); ok(!ids(p).length, 'a release ended early brings none');
  refuse = true; receipt(p, 'release_lost0001', NOW - 3 * H); refuse = false; ok(!ids(p).length, 'a release the browser refused to save brings none');
  receipt(p, 'release_done0001', NOW - 2 * H);
  let c = read(p).cards[0]; ok(c && c.k === 'side' && c.def.id === 'QU002' && c.at === Date.parse(iso(NOW - 2 * H)) && c.rcpt.id === 'release_done0001', 'a finished one brings the side quest, dated by that release: ' + J(ids(p)));
  receipt(p, 'release_done0002', NOW - H); ok(ids(p).join() === 'side:QU002', 'a second release does not bring it twice');
  ok(E.questDue(p)[0].def.id === c.def.id && J(E.questDue(p)[0].after) === J(c.after), 'it is the quest page\'s own offer');
  refuse = true; k = E.questKeep(p, E.questTurnDown(p, 'QU002', { by: 'person', from: 'rule', after: c.after })); refuse = false;
  ok(!k.saved && ids(p).join() === 'side:QU002', 'a no the browser refused leaves the card up');
  k = E.questKeep(p, E.questTurnDown(p, 'QU002', { by: 'person', from: 'rule', after: c.after })); ok(k.saved && !ids(p).length, 'a no is kept and the card is gone');
  receipt(p, 'release_done0003', NOW); ok(!ids(p).length, 'and the next release does not ask again');
  const q = fresh('Wiremu'); ['release_copy0001'].forEach(id => { E.questKeep(q, E.questTake(q, 'QU001', 1, { by: 'person', now: NOW - 5 * H })); receipt(q, id, NOW - H); });
  ok(ids(q).join() === 'side:QU002', 'the same for another record: ' + J(ids(q)));
  k = E.questKeep(q, E.questTake(q, 'QU002', 1, { by: 'person', from: 'rule', after: read(q).cards[0].after })); ok(k.saved && !ids(q).length, 'a yes ends it too');

  g('A RELEASE OUT OF A THREAD');
  p = fresh('Tama'); const e1 = tell(p, NOW - 6 * H, FROZE); E.pSave();
  const thr = (p, id, ph, o) => E.thrRecord(p.id, [Object.assign({ id, p: ph, a: 'pluck', k: 'hard' }, o || {})], { now: NOW - 6 * H, own: true });
  thr(p, 'pl1', 'my throat closed up'); ok(!ids(p).length, 'a phrase kept while the story is not saved opens nothing');
  E.thrStory(p.id, ['pl1'], e1.t, true); c = read(p).cards[0];
  ok(c && c.k === 'release' && c.thread === 'my throat closed up' && c.entry === e1 && c.at === Date.parse(e1.t), 'once it is saved the release is open, in their words: ' + J(ids(p)));
  ok(c && c.ids.length && c.ids.every(i => E.parseStory(FROZE).imprints.some(x => x.node === i && !x.inferred)), 'its patterns are ones the words named, none guessed: ' + J(c && c.ids));
  ok(c && J(c.places) === '["Throat"]', 'the place is the one they said: ' + J(c && c.places));
  thr(p, 'pl2', 'my boss'); E.thrStory(p.id, ['pl2'], e1.t, true); ok(ids(p).length === 1, 'two phrases of one story are one release');
  const live = read(p).cards[0]; E.thrLive(p.id, NOW).forEach(r => E.thrRest(p.id, { id: r.id, p: r.p }, NOW, true)); ok(!ids(p).length && E.thrLive(p.id, NOW).length === 2, 'not now rests it, and nothing is lost');
  ok(E.openedRead(p, NOW + 8 * 24 * H).cards.length === 1, 'and it is open again after the seven days a rest lasts');
  const one = (nm, text, o) => { const x = fresh(nm), e = tell(x, NOW - H, text); E.pSave(); thr(x, 'pl9', 'the thing', o); E.thrStory(x.id, ['pl9'], e.t, true); return [x, e]; };
  let [a, ea] = one('Plain', 'I was afraid of the dog.'); ok(read(a).cards.length === 1 && !read(a).cards[0].places.length, 'no place said, no place on it: ' + J(read(a).cards.map(x => x.places)));
  receipt(a, 'release_tied0001', NOW, { entry: ea.t }); ok(!ids(a).length, 'a story already released is not offered');
  [a] = one('Loss', 'I was afraid of the dog.', { loss: true }); ok(!ids(a).length, 'a loss is never offered');
  [a] = one('Heard', 'I was afraid of the dog.', { a: 'who' }); ok(!ids(a).length, 'nor is a phrase they were never asked about');
  [a] = one('Flat', 'The bus was late.'); ok(!ids(a).length, 'nor a story whose words name no pattern');
  if (E.srcSafe) { const bad = ['I want to kill myself.'].filter(E.srcSafe)[0]; if (bad) { [a] = one('Held', bad); ok(!ids(a).length, 'nor an entry the safety door held'); } }

  g('ORDER');
  p = fresh('Many'); for (let i = 0; i < 4; i++) { const e = tell(p, NOW - (5 + i) * H, FROZE + ' ' + i); E.thrRecord(p.id, [{ id: 'pm' + i, p: 'thing ' + 'abcd'[i], a: 'pluck', k: 'hard' }], { now: NOW - H, own: true }); E.thrStory(p.id, ['pm' + i], e.t, true); }
  E.pSave(); ok(ids(p).join() === 'release:pm0,release:pm1,release:pm2' && read(p).more === 1, 'three at the most, newest first, and one more waiting: ' + J([ids(p), read(p).more]));
  ok(ids(p, { first: { at: NOW } }).join() === 'first,release:pm0,release:pm1' && read(p, { first: { at: NOW } }).more === 2, 'the first session\'s step takes its place by its own moment');
  ok(ids(p, { first: { at: NOW - 5.5 * H } })[1] === 'first', 'and is not put on top of a newer thing');

  g('NO FAKES');
  ok(E.openedRitual(p, NOW) === null && E.openedAvatar(p, NOW) === null, 'no ritual and nothing to wear is ever claimed');
  if (E.showMark) { const s = E.showMark(E.pImport(J(p))) || null; ok(!s || !ids(s).length, 'a worked example has nothing open'); }
  end();
}
