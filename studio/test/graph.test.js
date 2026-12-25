import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/core/graph.js';

function setup() {
  const S = G.newState();
  const c = G.newCamp(); S.camps.push(c);
  const p = G.newPiece(c.id, 'Opening', 'Say why this matters');
  S.pieces[p.id] = p; c.pieces.push(p.id);
  return { S, c, p };
}
function runTo(S, p, last) {
  for (const l of G.PIECE_LANES) {
    if (G.on(p, l)) G.complete(S, p, l.id);
    if (l.id === last) break;
  }
}
function ready(S, p) {
  p.clips = [{ name: 'Short 1', type: 'short', on: true }];
  runTo(S, p, 'schedule');
  G.proposePlan(p, '2026-12-28');
}

test('a piece stands at its first lane that is not done', () => {
  const { S, p } = setup();
  assert.equal(G.position(p), 'route');
  runTo(S, p, 'capture');
  assert.equal(G.position(p), 'edit');
});

test('lanes turned off are skipped and never block the piece', () => {
  const { S, p } = setup();
  p.kind = 2; p.lanes = { capture: false, edit: false, clips: false };
  runTo(S, p, 'idea');
  assert.equal(G.position(p), 'package');
  assert.equal(G.laneState(p, 'capture'), 'off');
});

test('the guide cannot send a piece back', () => {
  const { S, p } = setup();
  runTo(S, p, 'schedule');
  assert.throws(() => G.kickBack(S, p.id, 'edit', 'tighter', 'guide'), /Only the owner/);
  assert.equal(G.laneState(p, 'edit'), 'done');
});

test('kicking back reopens the lane and marks later work out of date, kept', () => {
  const { S, p } = setup();
  ready(S, p);
  p.captions = [{ text: 'kept' }];
  const r = G.kickBack(S, p.id, 'edit', 'The middle drags', 'owner');
  assert.equal(r.to, 'edit');
  assert.deepEqual(r.stale, ['clips', 'package', 'images', 'schedule']);
  assert.equal(G.laneState(p, 'edit'), 'todo');
  assert.equal(G.laneState(p, 'capture'), 'done');
  assert.equal(G.laneState(p, 'package'), 'stale');
  assert.equal(G.position(p), 'edit');
  assert.deepEqual(p.captions, [{ text: 'kept' }]);
  assert.deepEqual(S.rules.edit, ['The middle drags']);
  assert.equal(p.kicks, 1);
  assert.equal(p.history.at(-1).type, 'kicked');
});

test('a kicked piece flows forward again and comes back clean', () => {
  const { S, p } = setup();
  ready(S, p);
  G.kickBack(S, p.id, 'edit', '', 'owner');
  assert.equal(G.readyForReview(p), false);
  for (const id of ['edit', 'clips', 'package', 'images', 'schedule']) G.complete(S, p, id);
  assert.deepEqual(G.staleLanes(p), []);
  assert.equal(G.readyForReview(p), true);
  assert.equal(p.state.edit.rev, 1);
  assert.equal(p.state.clips.rev, 2);
});

test('a piece can go back two steps or all the way to capture', () => {
  const { S, p } = setup();
  ready(S, p);
  const r = G.kickBack(S, p.id, 'capture', 'Record it again', 'owner');
  assert.deepEqual(r.stale, ['edit', 'clips', 'package', 'images', 'schedule']);
  assert.equal(G.position(p), 'capture');
});

test('a piece cannot be sent forward or to a lane that is off', () => {
  const { S, p } = setup();
  runTo(S, p, 'capture');
  assert.throws(() => G.kickBack(S, p.id, 'package', '', 'owner'), /ahead/);
  p.lanes.idea = false;
  assert.throws(() => G.kickBack(S, p.id, 'idea', '', 'owner'), /off for this piece/);
});

test('kicking back an approved piece pulls its approval', () => {
  const { S, p } = setup();
  ready(S, p);
  G.approve(S, p.id, 'owner');
  assert.equal(p.approved, true);
  G.kickBack(S, p.id, 'package', 'New title', 'owner');
  assert.equal(p.approved, false);
  assert.deepEqual(G.due(S, '2027-01-31'), []);
});

test('redoing a done lane marks what follows out of date', () => {
  const { S, p } = setup();
  ready(S, p);
  G.complete(S, p, 'edit');
  assert.deepEqual(G.staleLanes(p), ['clips', 'package', 'images', 'schedule']);
});

test('the guide may suggest a kick back and nothing moves', () => {
  const { S, p } = setup();
  ready(S, p);
  G.suggestKickBack(S, p.id, 'edit', 'Sound drops at the end');
  assert.equal(S.suggestions.length, 1);
  assert.equal(G.laneState(p, 'edit'), 'done');
  G.kickBack(S, p.id, 'edit', '', 'owner');
  assert.equal(S.suggestions.length, 0);
});

test('the review queue holds ready pieces, earliest date first, each with its own schedule', () => {
  const { S, c, p } = setup();
  const q = G.newPiece(c.id, 'Build', 'Show the first step'); S.pieces[q.id] = q;
  ready(S, p); ready(S, q);
  G.setWhen(S, q, 'Main video', '2026-12-26');
  assert.deepEqual(G.reviewQueue(S).map(x => x.id), [q.id, p.id]);
  assert.equal(p.plan['Main video'], '2026-12-28');
  assert.equal(p.plan['Short 1'], '2026-12-29');
  assert.throws(() => G.setWhen(S, p, 'Short 9', '2026-12-30'), /Not something/);
  assert.throws(() => G.setWhen(S, p, 'Short 1', 'Friday'), /date looks like/);
});

test('approval is per piece and needs every item dated', () => {
  const { S, c, p } = setup();
  const q = G.newPiece(c.id, 'Build', ''); S.pieces[q.id] = q;
  ready(S, p); ready(S, q);
  delete q.plan['Short 1'];
  assert.throws(() => G.approve(S, q.id, 'owner'), /needs a date/);
  G.approve(S, p.id, 'owner');
  assert.equal(p.approved, true);
  assert.equal(q.approved, false);
  assert.deepEqual(G.reviewQueue(S).map(x => x.id), [q.id]);
});

test('supervised: the guide cannot approve', () => {
  const { S, p } = setup();
  ready(S, p); p.inPlan = true;
  assert.throws(() => G.approve(S, p.id, 'guide'), /supervised/);
});

test('released: the guide approves only what the plan holds, and he can take it back', () => {
  const { S, c, p } = setup();
  const q = G.newPiece(c.id, 'Off plan', ''); S.pieces[q.id] = q;
  ready(S, p); ready(S, q); p.inPlan = true;
  assert.throws(() => G.grant(S, 'publish', 'go', 'guide'), /Only the owner/);
  G.grant(S, 'publish', 'okay you run posting now', 'owner');
  assert.equal(S.release.lanes.publish.words, 'okay you run posting now');
  G.approve(S, p.id, 'guide');
  assert.equal(p.approvedBy, 'guide');
  assert.throws(() => G.approve(S, q.id, 'guide'), /off the plan/);
  G.revoke(S, 'publish', 'owner');
  assert.equal(G.released(S, 'publish'), false);
});

test('release can be given for everything or lane by lane', () => {
  const { S } = setup();
  G.grant(S, 'package', 'titles are yours', 'owner');
  assert.equal(G.released(S, 'package'), true);
  assert.equal(G.released(S, 'publish'), false);
  G.grant(S, 'all', 'take all of it', 'owner');
  assert.equal(G.released(S, 'publish'), true);
  G.revoke(S, 'all', 'owner');
  assert.equal(G.released(S, 'package'), false);
});

test('what he changes while supervised is kept', () => {
  const { S, p } = setup();
  G.logChange(S, p.id, 'package', 'titleA', 'Old title', 'New title');
  assert.equal(G.logChange(S, p.id, 'package', 'titleA', 'Same', 'Same'), null);
  assert.equal(S.changes.length, 1);
  assert.equal(S.changes[0].supervised, true);
  assert.equal(S.changes[0].before, 'Old title');
});

test('due lists approved items by date and respects a hold', () => {
  const { S, p } = setup();
  ready(S, p);
  G.approve(S, p.id, 'owner');
  assert.deepEqual(G.due(S, '2026-12-28').map(x => x.item), ['Main video']);
  assert.equal(G.due(S, '2026-12-29').length, 2);
  p.hold = true;
  assert.equal(G.due(S, '2026-12-29').length, 0);
});

test('checks fail a piece with out of date work', () => {
  const { S, p } = setup();
  ready(S, p);
  p.rec = { name: 'r', ms: 1000 }; p.words = [{ word: 'hi', start: 0, end: 1 }]; p.watched = true;
  assert.ok(G.checks(p).every(c => c[1]));
  G.complete(S, p, 'edit');
  assert.equal(G.checks(p).find(c => c[0] === 'Nothing is out of date')[1], false);
});

test('a Build 1 save is carried forward without loss', () => {
  const old = { v: 1, camps: [{ id: 'c1', name: 'Coffee', intent: 'x', pieces: ['p1'] }], pieces: { p1: { id: 'p1', camp: 'c1', beat: 'Opening', desc: 'd', idea: 'Bitter cup', kind: 0, lanes: {}, done: { route: true, idea: true }, plan: { 'Main video': 1 } } }, cur: { camp: 'c1' }, rules: { edit: ['tighter'] } };
  const S = G.migrate(old);
  assert.equal(S.v, G.VERSION);
  assert.equal(S.pieces.p1.idea, 'Bitter cup');
  assert.equal(G.laneState(S.pieces.p1, 'idea'), 'done');
  assert.deepEqual(S.pieces.p1.plan, {});
  assert.deepEqual(S.rules.edit, ['tighter']);
  assert.equal(G.position(S.pieces.p1), 'setup');
});

test('a new take clears what was made from the old one and marks later work out of date', () => {
  const { S, p } = setup();
  ready(S, p);
  G.approve(S, p.id, 'owner');
  Object.assign(p, { words: [{ w: 'old' }], cuts: { list: [] }, captions: [], chapters: [], thumbs: ['t'], sound: {}, bal: {}, outs: { a: 1 }, titleA: 'Mine' });
  G.newTake(p, 'owner');
  for (const k of ['words', 'cuts', 'captions', 'chapters', 'clips', 'sound', 'bal']) assert.equal(p[k], null, k);
  assert.deepEqual(p.thumbs, []);
  assert.deepEqual(p.outs, {});
  assert.equal(p.titleA, 'Mine');
  assert.equal(p.approved, false);
  assert.equal(G.position(p), 'capture');
  for (const l of ['capture', 'edit', 'clips']) assert.equal(G.laneState(p, l), 'stale', l);
});

test('a first take marks nothing out of date', () => {
  const { S, p } = setup();
  runTo(S, p, 'setup');
  G.newTake(p, 'owner');
  assert.deepEqual(G.staleLanes(p), []);
});
