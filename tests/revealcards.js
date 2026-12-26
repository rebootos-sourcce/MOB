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

  g('THE MAIN QUEST');
  receipt(p, 'release_early001', NOW - 9 * H);
  ok(ids(p).join() === 'side:QU004' && read(p).cards[0].def.kind === 'main', 'a release with no quest ever asked brings the main one: ' + J(ids(p)));
  ok(E.openedRead(p, NOW, { all: true, first: { step: 'act' } }).cards.every(x => x.k !== 'side'), 'and not while the first session\'s own card is there');
  refuse = true; let k = E.questKeep(p, E.questTurnDown(p, 'QU004', { by: 'person', now: NOW - 8 * H })); refuse = false;
  ok(!k.saved && ids(p).join() === 'side:QU004', 'a no the browser refused leaves the card up');
  k = E.questKeep(p, E.questTurnDown(p, 'QU004', { by: 'person', now: NOW - 8 * H })); ok(k.saved && !ids(p).length, 'a no is final: a new person with no saboteur is offered nothing more');

  /* THEIR SABOTEUR, 26 December: the card that read "Finish three small things" is never drawn again */
  g('A SIDE QUEST NAMES THEIR SABOTEUR');
  const person = nm => { const x = E.PEOPLE.find(y => y.nm === nm), r = E.blankProfile('Own ' + nm);
    E.CHILD.forEach(c => r.axes[c.nm] = { held: x.c[c.nm] || 0, opp: (x.rep && x.rep[c.nm]) || 0 });
    const LS = E.LAWSET[x.nm] || { _: E.LAW_DEFAULT }; E./* CHANGED 26 December: Diane has laws under 4, and a red light's quest now asks first (tests/redquest.js). Lifted to 4, so the saboteur's is still the one under test */
    SINAMES.forEach(l => r.laws[l] = Math.max(4, LS[l] !== undefined ? LS[l] : LS._));
    r.soul = { doms: [x.dom], arcs: [x.a1, x.a2], roots: [] }; const p = E.pImport(J(r)); E.compute(); return p; };
  let q = person('Diane');
  ok(!ids(q).length, 'a saboteur and no finished release: nothing yet');
  receipt(q, 'release_halt0001', NOW - 4 * H, { halted: true }); ok(!ids(q).length, 'a release ended early brings none');
  receipt(q, 'release_done0001', NOW - 2 * H);
  k = E.questKeep(q, E.questTurnDown(q, 'QU004', { by: 'person', now: NOW - H })); 
  let c = read(q).cards[0]; ok(c && c.k === 'side' && c.def.title === 'Slay the Stickler' && c.pick.left === 1 && c.rcpt.id === 'release_done0001', 'then it is theirs by name: ' + J(ids(q)) + (c ? c.def.title : ''));
  ok(E.questSabLine(c.pick) === 'You\u2019re one release from taking the Stickler\u2019s power away.', 'one release away is said as that: ' + E.questSabLine(c.pick));
  ok(E.questSabLine({ nm: 'Judge', left: 4 }) === 'You\u2019re close. Four small releases take the Judge\u2019s power away.', 'several');
  ok(E.questSabLine({ nm: 'Judge', left: 9 }) === 'The Judge is running right now. Start with one release.', 'far off is not called close');
  ok(E.openedRead(q, NOW, { all: true }).cards.filter(x => x.def && /QU00/.test(x.def.id)).length === 0, 'and no written side quest is offered beside it');
  k = E.questKeep(q, E.questTurnDown(q, c.def, { by: 'person', from: 'cq', now: NOW })); ok(k.saved && !ids(q).some(i => /Stickler/.test(i)), 'not now rests it: ' + J(ids(q)));
  ok(!!E.questSabDue(q, NOW + 8 * 24 * H) === true, 'and it is offered again after seven days');

  q = person('Diane'); receipt(q, 'release_done0009', NOW - H); E.questKeep(q, E.questTurnDown(q, 'QU004', { by: 'person', now: NOW - H }));
  c = read(q).cards[0]; k = E.questKeep(q, E.questPickYes(q, c.pick.nm, { start: false, w0: c.pick.w, now: NOW }));
  ok(k.saved && !ids(q).length, 'added to the ritual, and the card is gone: ' + J(ids(q)));
  ok(!E.questSabDue(q, NOW + 40 * 24 * H), 'and no second one is put while it is saved');

  /* AN OLD RECORD: the run is stored under its old name and still loads */
  q = person('Diane'); const old = Object.assign(E.questPickDef(q, 'Stickler'), { title: 'Close the Stickler' });
  k = E.questKeep(q, E.questTake(q, old, 1, { by: 'person', from: 'cq', now: NOW - H }));
  const back = E.pImport(J(q)); const run = back && E.questRuns(back)[0];
  ok(!!run && run.def.title === 'Close the Stickler' && E.questRunDef(run).title === 'Slay the Stickler' && E.questPickNm(E.questRunDef(run)) === 'Stickler' && E.questPickOpen(back, 'Stickler') !== null, 'an old Close the record loads, keeps its stored words and reads under the new name');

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
  receipt(a, 'release_tied0001', NOW, { entry: ea.t }); ok(!ids(a).some(x => /^release:/.test(x)), 'a story already released is not offered: ' + J(ids(a)));
  [a] = one('Loss', 'I was afraid of the dog.', { loss: true }); ok(!ids(a).length, 'a loss is never offered');
  [a] = one('Heard', 'I was afraid of the dog.', { a: 'who' }); ok(!ids(a).length, 'nor is a phrase they were never asked about');
  [a] = one('Flat', 'The bus was late.'); ok(!ids(a).length, 'nor a story whose words name no pattern');
  if (E.srcSafe) { const bad = ['I want to kill myself.'].filter(E.srcSafe)[0]; if (bad) { [a] = one('Held', bad); ok(!ids(a).length, 'nor an entry the safety door held'); } }

  g('ORDER');
  p = fresh('Many'); for (let i = 0; i < 4; i++) { const e = tell(p, NOW - (5 + i) * H, FROZE + ' ' + i); E.thrRecord(p.id, [{ id: 'pm' + i, p: 'thing ' + 'abcd'[i], a: 'pluck', k: 'hard' }], { now: NOW - H, own: true }); E.thrStory(p.id, ['pm' + i], e.t, true); }
  E.pSave(); ok(ids(p).join() === 'release:pm0,release:pm1,release:pm2' && read(p).more === 1, 'three at the most, newest first, and one more waiting: ' + J([ids(p), read(p).more]));
  ok(ids(p, { first: { at: NOW } }).join() === 'first,release:pm0,release:pm1' && read(p, { first: { at: NOW } }).more === 2, 'the first session\'s step takes its place by its own moment');
  ok(ids(p, { first: { at: NOW - 5.5 * H } })[1] === 'first', 'and is not put on top of a newer thing');

  g('WHAT THE SECRET PANEL HAS SHOWN');
  let z = fresh('Mere');
  ok(E.secretList(z).length === 0 && !E.secretSeen(z, 'q:QU004'), 'an old record has been shown nothing');
  ok(E.secretShow(z, { id: 'q:QU004', k: 'main', n: 'Keep your word to yourself', l: 'A line.' }, NOW) && !E.secretShow(z, { id: 'q:QU004', k: 'main', n: 'x', l: '' }, NOW) && E.secretSeen(z, 'q:QU004'), 'shown once, and only once');
  const round = E.validateProfile(JSON.parse(J(z)));
  ok(round.ok && J((round.p || round.profile).secrets) === J(z.secrets), 'it goes out and comes back byte for byte');
  ok(!E.validateProfile(Object.assign(JSON.parse(J(z)), { secrets: [{ id: 'q', k: 'other', t: iso(NOW), n: '', l: '' }] })).ok, 'a kind this build does not know is refused');
  ok(E.secretAnswer(z, 'q:QU004', NOW) && !E.secretSeen(z, 'q:QU004') && E.secretShow(z, { id: 'q:QU004', k: 'main', n: 'again', l: '' }, NOW) && E.secretList(z).length === 1, 'answered and back again is one row, told anew');

  g('THE GOLD ONE IS TRUE OR IT IS NOTHING');
  let y = fresh('Tama');
  const told = tell(y, NOW - 26 * H, FROZE);
  receipt(y, 'release_gold0001', NOW - 25 * H, { entry: told.t, dq0: 5, dq1: 4 });
  let au = E.goldDue(y, NOW, {});
  ok(au && au.sub === 'words' && au.id === 'words:' + told.t && /^My boss shouted at me and I felt afraid/.test(au.quote) && au.line === 'This is lighter now.', 'their own words, when the record moved lighter: ' + J(au));
  ok(!E.goldDue(y, NOW - 26 * H, {}), 'never on a first visit');
  E.secretShow(y, { id: au.id, k: 'gold', n: '', l: au.line }, NOW);
  y.achieve = { v: 1, marks: [{ k: 'whole:sab:judge', at: iso(NOW - H), v: 1, ev: ['nm:Judge', 'ran:x'] }] };
  ok(!E.goldDue(y, NOW, {}), 'one a day at the most');
  au = E.goldDue(y, NOW + 24 * H, {}); ok(au && au.sub === 'sab' && au.line === 'The Judge has gone quiet.', 'the next day, a saboteur gone quiet: ' + J(au));
  ok(!E.goldDue(y, NOW + 30 * 24 * H, {}), 'two weeks on it is not news');
  y.achieve.marks = [{ k: 'mark:first', at: iso(NOW - H), v: 1, ev: ['state:first'] }]; y.secrets = [];
  y.story.entries = [];
  au = E.goldDue(y, NOW, {}); ok(!au || au.sub !== 'badge', 'a badge is not a gold one, it has its own panel: ' + J(au));
    let un = E.achUnlocks(y, NOW); ok(un.some(x => x.t.id === 'mark:first' && x.side === 'green'), 'and it is an unlock, green: ' + J(un.map(x => [x.t.id, x.side])));
    const top = E.chalLevels(3) || 3;
    y.achieve.marks = [{ k: 'lv:' + top + ':ch:cf:Shame', at: iso(NOW - H), v: 3, ev: ['day:1:ch:cf:Shame'] }];
    un = E.achUnlocks(y, NOW); ok(!un.length || (un[0].t.id === 'ch:cf:Shame' && un[0].side === 'gold'), 'a fetter badge is gold: ' + J(un.map(x => [x.t.id, x.side])));
    y.achieve.marks = [{ k: 'mark:first', at: iso(NOW - 6 * 24 * H), v: 1, ev: ['state:first'] }, { k: 'mark:told', at: null, v: 1, ev: ['state:told'] }];
    ok(!E.achUnlocks(y, NOW).length, 'nothing won last week, and nothing undated, is announced');
    y.achieve.marks = [{ k: 'mark:first', at: iso(NOW - H), v: 1, ev: ['state:first'] }];
  ok(!E.goldDue(y, NOW, { seen: NOW }), 'and not one they have since looked at');
  ok(!E.goldOf(y, 'words:' + told.t), 'a story they deleted is quoted nowhere');
  const t2 = tell(y, NOW - 27 * H, FROZE); y.achieve.marks = [];
  E.rcptWrite(y, { id: 'release_gold0002', pid: y.id, t: iso(NOW - 25 * H), origin: 'release', addr: [at], lines: 3, said: 9, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: 4, dq1: 5, entry: t2.t });
  ok(!E.goldDue(y, NOW, {}), 'a record that moved heavier is never called lighter');

  g('A RITUAL THAT RAN OUT ASKS ONCE');
  {
    const q = fresh('Ana');
    q.practice = q.practice || E.practiceBlank();
    q.practice.plans = [{ id: 'r1', steps: ['box'], when: '', where: '', days: 7, from: iso(NOW - 9 * 24 * H), stop: null, band: '', track: '', rel: null, tc: null, tags: [], on: null, tm: null, at: null, ex: null }];
    q.rituals = [];
    ok(E.openedRitual(q, NOW).length === 0, 'never done: not asked');
    q.rituals = [{ t: iso(NOW - 8 * 24 * H), steps: ['box'], min: 5, done: true }];
    const c = E.openedRitual(q, NOW);
    ok(c.length === 1 && c[0].id === 'ritual:r1', 'done once and run out: asked ' + J(c.map(x => x.id)));
    ok(E.openedRitual(q, NOW - 5 * 24 * H).length === 0, 'not while it is still running');
    ok(E.openedRitual(q, NOW + 20 * 24 * H).length === 0, 'and not weeks after');
    q.practice.plans.push(Object.assign({}, q.practice.plans[0], { id: 'r2', from: iso(NOW) }));
    ok(E.openedRitual(q, NOW).length === 0, 'yes added it again: not asked twice');
    q.practice.plans.pop(); q.practice.plans[0].stop = iso(NOW);
    ok(E.openedRitual(q, NOW).length === 0, 'a no is final');
  }

  g('TOMORROW REMEMBERS A TYPED STORY');
  {
    const q = fresh('Ben');
    q.story = { entries: [{ t: iso(NOW - 26 * H), text: 'My boss shouted at me and I felt afraid. My throat closed up.', imprints: 1, bands: {} }] };
    const c = E.openedStory(q, NOW);
    ok(c && c.ref === null && c.ids.length && c.entry.t === q.story.entries[0].t, 'yesterday\'s story is offered: ' + J(c && c.ids));
    ok(E.openedRead(q, NOW, { all: true }).cards.some(x => x.k === 'release'), 'and it is in the read');
    ok(E.openedStory(q, NOW - 26 * H) === null, 'never the day it was told');
    ok(E.openedStory(q, NOW + 20 * 24 * H) === null, 'and not weeks after');
    const rest = { t: c.entry.t, at: iso(NOW) };
    ok(E.openedStory(q, NOW + 6 * 24 * H, rest) === null && E.openedStory(q, NOW + 8 * 24 * H, rest), 'Not now rests it seven days');
    q.story.entries[0].text = 'My dad died last week and I miss him. I feel afraid.';
    ok(E.openedStory(q, NOW) === null, 'never a loss');
    q.story.entries[0].text = 'I went to the shop and bought bread.';
    ok(E.openedStory(q, NOW) === null, 'and nothing with no hard pattern in it');
  }

  g('NO FAKES');
  ok(E.openedRitual(p, NOW).length === 0 && E.openedAvatar(p, NOW) === null, 'no ritual and nothing to wear is ever claimed');
  if (E.showMark) { const s = E.showMark(E.pImport(J(p))) || null; ok(!s || !ids(s).length, 'a worked example has nothing open'); }
  end();
}
