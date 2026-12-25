// The four phases of the top menu, and the two library moves: rerun and reschedule.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/core/graph.js';
import * as P from '../src/core/phases.js';

function setup() {
  const S = G.newState(); const c = G.newCamp(); S.camps.push(c);
  const p = G.newPiece(c.id, 'Opening', 'd'); S.pieces[p.id] = p; c.pieces.push(p.id);
  return { S, c, p };
}
const runTo = (S, p, last) => { for (const l of G.PIECE_LANES) { if (G.on(p, l)) G.complete(S, p, l.id); if (l.id === last) break; } };
const approved = () => { const x = setup(); runTo(x.S, x.p, 'schedule'); G.proposePlan(x.p, '2026-12-28'); G.approve(x.S, x.p.id, 'owner'); return x; };

test('every lane sits in exactly one phase, in the graph order', () => {
  assert.deepEqual(P.PHASES.map(x => x.name), ['Pre-production', 'Production', 'Deploy', 'Feedback']);
  assert.deepEqual(P.PHASES.map(x => x.color), ['root', 'solar', 'heart', 'throat']);
  assert.deepEqual(P.PHASES.flatMap(x => x.lanes), G.LANES.map(l => l.id));
  assert.equal(P.phaseOf('images').id, 'production');
  assert.equal(P.phaseOf('learn').id, 'feedback');
  assert.equal(P.phaseOf('library'), null);
});

test('a phase counts its done lanes and leaves skipped lanes out', () => {
  const { S, c, p } = setup();
  assert.deepEqual(P.count(c, p, 'pre'), { done: 2, total: 5 });
  runTo(S, p, 'idea');
  assert.deepEqual(P.count(c, p, 'pre'), { done: 4, total: 5 });
  p.lanes = { capture: false, clips: false };
  assert.deepEqual(P.count(c, p, 'production'), { done: 0, total: 3 });
  assert.deepEqual(P.count(c, null, 'production'), { done: 0, total: 5 });
});

test('tapping a phase opens its first unfinished lane', () => {
  const { S, c, p } = setup();
  assert.equal(P.target(c, p, 'pre'), 'route');
  runTo(S, p, 'capture');
  assert.equal(P.target(c, p, 'production'), 'edit');
  assert.equal(P.target(c, p, 'pre'), 'vision', 'a finished phase opens at its start');
  assert.equal(P.target({ pieces: [] }, null, 'pre'), 'vision');
});

test('a new date on an approved piece sends it back to the review queue', () => {
  const { S, p } = approved();
  G.reschedule(S, p, 'Main video', '2027-01-05');
  assert.equal(p.plan['Main video'], '2027-01-05');
  assert.equal(p.approved, false);
  assert.equal(G.laneState(p, 'review'), 'stale');
  assert.deepEqual(G.reviewQueue(S).map(x => x.id), [p.id]);
});

test('the same date again changes nothing', () => {
  const { S, p } = approved();
  G.reschedule(S, p, 'Main video', p.plan['Main video']);
  assert.equal(p.approved, true);
});

test('editing a finished step marks later work out of date and keeps it', () => {
  const { S, p } = approved();
  p.titleA = 'Kept';
  G.edited(S, p, 'package');
  assert.equal(G.laneState(p, 'package'), 'done');
  assert.deepEqual(G.staleLanes(p), ['images', 'schedule', 'review']);
  assert.equal(p.titleA, 'Kept');
  assert.equal(p.approved, false);
  const before = p.history.length;
  G.edited(S, p, 'publish');
  assert.equal(p.history.length, before, 'a step that is not done has nothing made from it');
});

test('rerun redoes the automatic steps in order and stops at the first that needs him', () => {
  const { S, p } = approved();
  G.edited(S, p, 'package');
  assert.deepEqual(G.rerunPlan(p), { run: ['images', 'schedule'], stop: 'review' });
  G.kickBack(S, p.id, 'edit', '', 'owner');
  assert.deepEqual(G.rerunPlan(p).run, ['edit', 'clips', 'package', 'images', 'schedule']);
  G.newTake(p);
  assert.deepEqual(G.rerunPlan(p), { run: [], stop: 'capture' });
  const fresh = setup(); runTo(fresh.S, fresh.p, 'capture');
  assert.deepEqual(G.rerunPlan(fresh.p), { run: [], stop: 'edit' }, 'nothing out of date, nothing to rerun');
});

test('old saved campaigns load without an archive mark and count as live', () => {
  const { S } = setup(); delete S.camps[0].archived;
  const o = G.migrate(JSON.parse(JSON.stringify(S)));
  assert.equal(!!o.camps[0].archived, false);
});
