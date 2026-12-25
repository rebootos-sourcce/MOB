// The graph: what lets one lane hand its work, and its "why", to the next.
// Pure data and rules. No screen, no storage, no network. Runs in the browser and in node.
//
// Rulings this file implements (DECISIONS.md, 24 December 2026):
//   - Pieces are reviewed in a queue and each piece gets its own schedule.
//   - A piece can be kicked back a step or two without breaking anything.
//   - Only the owner kicks a piece back. The guide may suggest it, never do it.
//   - The guide starts supervised and goes on its own only on the owner's word,
//     given in any words, for everything or lane by lane. He can take it back.
//   - Every change he makes while supervised is kept, so the lanes can learn from it.

export const VERSION = 2;

// opt: the route switch that turns the lane on or off for a piece.
// auto: the guide may run it alone after go.
export const LANES = [
  { id: 'vision', name: 'Vision', level: 'campaign' },
  { id: 'arc', name: 'Arc', level: 'campaign' },
  { id: 'route', name: 'Route' },
  { id: 'idea', name: 'Idea', opt: 'idea' },
  { id: 'setup', name: 'Setup', opt: 'capture' },
  { id: 'capture', name: 'Capture', opt: 'capture' },
  { id: 'edit', name: 'Edit', opt: 'edit', auto: true },
  { id: 'clips', name: 'Clips', opt: 'clips', auto: true },
  { id: 'package', name: 'Package', opt: 'package', auto: true },
  { id: 'images', name: 'Images', opt: 'images', auto: true },
  { id: 'schedule', name: 'Schedule', opt: 'schedule', auto: true },
  { id: 'review', name: 'Review' },
  { id: 'publish', name: 'Publish', opt: 'publish' },
  { id: 'reply', name: 'Reply', opt: 'publish' },
  { id: 'learn', name: 'Learn' }
];
export const PIECE_LANES = LANES.filter(l => l.level !== 'campaign');
export const ROUTE_OPTIONS = [
  ['idea', 'Idea'], ['capture', 'Capture'], ['edit', 'Edit and captions'], ['clips', 'Clips and shorts'],
  ['package', 'Package'], ['images', 'Images'], ['schedule', 'Schedule'], ['publish', 'Publish and reply']
];
export const KINDS = [
  ['Full video', {}], ['Short only', {}],
  ['Written post', { capture: false, edit: false, clips: false }],
  ['Image post', { capture: false, edit: false, clips: false }]
];
export const PLATFORMS = ['Share link', 'YouTube', 'TikTok', 'LinkedIn'];

let seq = 0;
export function uid() { return Date.now().toString(36) + (seq++).toString(36) + Math.random().toString(36).slice(2, 6); }
export function lane(id) { return LANES.find(l => l.id === id) || null; }
function idx(id) { return PIECE_LANES.findIndex(l => l.id === id); }
function fail(msg) { const e = new Error(msg); e.graph = true; throw e; }

export function newState() {
  return {
    v: VERSION, camps: [], pieces: {},
    cur: { camp: null, piece: null, view: 'vision', lib: 'pieces' },
    mode: 'run',
    rules: {},                         // lane id -> [text]. What each lane has been taught.
    release: { all: null, lanes: {} }, // who may post without him looking. null means supervised.
    changes: [],                       // what he changed after the guide made it
    suggestions: [],                   // what the guide thinks should go back. It never moves a piece.
    q: ''
  };
}
export function newCamp() {
  return { id: uid(), name: '', intent: '', who: '', dest: '', span: 1, pieces: [], archived: false };
}
export function newPiece(campId, beat, desc) {
  return {
    id: uid(), camp: campId, beat, desc, idea: '', kind: 0,
    lanes: {}, plats: { 'Share link': true, YouTube: true, TikTok: true, LinkedIn: false },
    state: {},      // lane id -> { s: 'done' | 'stale', rev, at }. Missing means not done yet.
    history: [],    // every move forward or back, oldest first
    kicks: 0,
    angle: 0, hook: '', outline: ['', '', ''], setup: [false, false, false, false],
    rec: null, words: null, wordsFrom: null,
    cuts: null, captions: null, chapters: null, dial: { b: 50, c: 50, w: 50 }, capsOn: true,
    clips: null, titleA: '', titleB: '', titlePick: 0, descr: '', tags: [], variants: null,
    thumbs: [], thumb: 0,
    sound: null, bal: null, dialByHand: false,
    outs: {},       // deliverable name -> the rendered file made for it, with what it was made from
    plan: {},       // deliverable name -> 'YYYY-MM-DD'
    inPlan: false,  // placed in a strategy session's plan
    hold: false, watched: false, approved: false, approvedBy: null, learned: false
  };
}

export function on(p, l) { return !l.opt || !p || p.lanes[l.opt] !== false; }
export function laneState(p, id) {
  const l = lane(id);
  if (!l || !p) return 'todo';
  if (!on(p, l)) return 'off';
  const st = p.state[id];
  return st ? st.s : 'todo';
}
export function isDone(p, id) { return laneState(p, id) === 'done'; }
export function staleLanes(p) { return PIECE_LANES.filter(l => laneState(p, l.id) === 'stale').map(l => l.id); }

// Where the piece stands: the first lane that is on and not done.
export function position(p) {
  const l = PIECE_LANES.find(x => on(p, x) && laneState(p, x.id) !== 'done');
  return l ? l.id : null;
}
export function nextOf(p, from) {
  const i = idx(from);
  for (let j = i + 1; j < PIECE_LANES.length; j++) if (on(p, PIECE_LANES[j])) return PIECE_LANES[j].id;
  return 'learn';
}

function log(p, entry) { p.history.push(Object.assign({ at: new Date().toISOString() }, entry)); }

// Mark a lane done. Work that sits after it and was already done goes out of date,
// because it was made from the old version. It is kept, not deleted.
export function complete(S, p, id, by = 'guide') {
  const l = lane(id);
  if (!l || l.level === 'campaign') fail('Not a lane a piece moves through: ' + id);
  const prev = p.state[id];
  const redo = !!prev;
  p.state[id] = { s: 'done', rev: (prev ? prev.rev : 0) + 1, at: new Date().toISOString() };
  log(p, { type: redo ? 'redone' : 'done', lane: id, by });
  if (redo && prev.s === 'done') invalidateAfter(p, id, by);
  return p.state[id];
}
export function invalidateAfter(p, id, by = 'guide') {
  const out = [];
  for (let j = idx(id) + 1; j < PIECE_LANES.length; j++) {
    const l = PIECE_LANES[j];
    const st = p.state[l.id];
    if (st && st.s === 'done' && on(p, l)) { st.s = 'stale'; out.push(l.id); }
  }
  if (out.length) {
    if (p.approved) { p.approved = false; p.approvedBy = null; }
    log(p, { type: 'stale', lanes: out, by });
  }
  return out;
}

// The recording is being replaced or thrown away. Everything timed against the
// old take goes; typed titles and text stay, flagged out of date.
export function newTake(p, by = 'owner') {
  Object.assign(p, { words: null, wordsFrom: null, cuts: null, captions: null, chapters: null, clips: null, sound: null, bal: null, thumbs: [], thumb: 0, outs: {} });
  const st = p.state.capture;
  if (st && st.s === 'done') {
    st.s = 'stale';
    invalidateAfter(p, 'capture', by);
  }
}

// Send a piece back down the chain. Owner only.
export function kickBack(S, pieceId, toLane, note, by) {
  if (by !== 'owner') fail('Only the owner sends a piece back.');
  const p = S.pieces[pieceId];
  if (!p) fail('No such piece.');
  const l = lane(toLane);
  if (!l || l.level === 'campaign') fail('Not a lane a piece can go back to: ' + toLane);
  if (!on(p, l)) fail(l.name + ' is off for this piece.');
  const here = position(p);
  const hereIdx = here ? idx(here) : PIECE_LANES.length;
  if (idx(toLane) > hereIdx) fail('That lane is ahead of where the piece stands.');
  const from = here;
  delete p.state[toLane];
  const stale = [];
  for (let j = idx(toLane) + 1; j < PIECE_LANES.length; j++) {
    const x = PIECE_LANES[j];
    const st = p.state[x.id];
    if (st && st.s === 'done' && on(p, x)) { st.s = 'stale'; stale.push(x.id); }
  }
  p.approved = false; p.approvedBy = null; p.watched = false; p.kicks++;
  const text = (note || '').trim();
  if (text) addRule(S, toLane, text);
  log(p, { type: 'kicked', from, to: toLane, stale, note: text, by });
  S.suggestions = S.suggestions.filter(s => s.piece !== pieceId);
  return { to: toLane, stale };
}
// The guide may point at a piece and say why. It does not move it.
export function suggestKickBack(S, pieceId, toLane, why) {
  const p = S.pieces[pieceId];
  if (!p || !lane(toLane)) fail('Nothing to suggest.');
  const s = { id: uid(), piece: pieceId, to: toLane, why: (why || '').trim(), at: new Date().toISOString() };
  S.suggestions.push(s);
  return s;
}

export function addRule(S, laneId, text) { (S.rules[laneId] = S.rules[laneId] || []).push(text); }

// What a piece sends out: the main item, then shorts and segments in turn.
export function mainName(p) { return ['Main video', null, 'Written post', 'Image post'][p.kind]; }
export function items(p) {
  const a = [], m = mainName(p);
  if (m) a.push(m);
  const sh = [], sg = [];
  (p.clips || []).forEach(k => { if (k.on) (k.type === 'short' ? sh : sg).push(k.name); });
  for (let i = 0; i < Math.max(sh.length, sg.length); i++) { if (sh[i]) a.push(sh[i]); if (sg[i]) a.push(sg[i]); }
  return a;
}
export function addDays(iso, n) {
  const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
// Propose a date for every item that has none. Dates he already set are kept.
export function proposePlan(p, startIso) {
  const pl = {};
  items(p).forEach((n, i) => { pl[n] = p.plan[n] || addDays(startIso, i); });
  p.plan = pl;
  return pl;
}
export function setWhen(S, p, item, iso) {
  if (!items(p).includes(item)) fail('Not something this piece sends out: ' + item);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) fail('A date looks like 2026-12-28.');
  const before = p.plan[item];
  p.plan[item] = iso;
  if (before && before !== iso) logChange(S, p.id, 'schedule', item, before, iso);
}

// He changed something in a finished step. What was made after it is kept and marked out of date.
export function edited(S, p, id, by = 'owner') { return isDone(p, id) ? invalidateAfter(p, id, by) : []; }
// A new date from anywhere. An approved piece with a moved date goes back through review.
export function reschedule(S, p, item, iso) {
  const before = p.plan[item];
  setWhen(S, p, item, iso);
  return before && before !== iso ? edited(S, p, 'schedule') : [];
}
// What a rerun may do on its own: redo the automatic steps in order, up to the first one that needs him.
export function rerunPlan(p) {
  const run = [], lanes = PIECE_LANES.filter(l => on(p, l));
  for (let i = 0; i < lanes.length; i++) {
    const l = lanes[i], st = laneState(p, l.id);
    if (st === 'done') continue;
    const outdated = st === 'stale' || lanes.slice(i + 1).some(x => laneState(p, x.id) === 'stale');
    if (!l.auto || !outdated) return { run, stop: l.id };
    run.push(l.id);
  }
  return { run, stop: null };
}

// A piece is ready for the queue when every lane before Review that is on is done.
export function readyForReview(p) {
  if (p.approved || p.learned) return false;
  const r = idx('review');
  for (let j = 0; j < r; j++) { const l = PIECE_LANES[j]; if (on(p, l) && laneState(p, l.id) !== 'done') return false; }
  return items(p).length > 0;
}
export function firstDate(p) { const d = items(p).map(n => p.plan[n]).filter(Boolean).sort(); return d[0] || '9999-12-31'; }
export function reviewQueue(S) {
  return Object.values(S.pieces).filter(readyForReview).sort((a, b) => firstDate(a).localeCompare(firstDate(b)));
}
export function checks(p) {
  const it = items(p), wantsRec = on(p, lane('capture'));
  return [
    ['A recording is kept', !wantsRec || !!p.rec],
    ['A transcript is kept', !wantsRec || !on(p, lane('edit')) || !!(p.words && p.words.length)],
    ['Every item has a date', it.length > 0 && it.every(n => !!p.plan[n])],
    ['The title fits (100 characters or fewer)', !on(p, lane('package')) || ((p.titlePick ? p.titleB : p.titleA) || '').length <= 100],
    ['Nothing is out of date', staleLanes(p).length === 0],
    ['Played back', !wantsRec || !!p.watched]
  ];
}

// Release: whether the guide may act without him looking first.
export function released(S, laneId) { return !!(S.release.all || S.release.lanes[laneId]); }
export function grant(S, scope, words, by) {
  if (by !== 'owner') fail('Only the owner gives that word.');
  const stamp = { at: new Date().toISOString(), words: (words || '').trim() };
  if (scope === 'all') S.release.all = stamp;
  else if (lane(scope)) S.release.lanes[scope] = stamp;
  else fail('No such lane: ' + scope);
  return stamp;
}
export function revoke(S, scope, by) {
  if (by !== 'owner') fail('Only the owner takes it back.');
  if (scope === 'all') { S.release.all = null; S.release.lanes = {}; } else delete S.release.lanes[scope];
}

// Approve one piece out of the queue. The owner always can. The guide can only when
// released for Publish, and only for a piece the strategy session's plan holds.
export function approve(S, pieceId, by) {
  const p = S.pieces[pieceId];
  if (!p) fail('No such piece.');
  if (!readyForReview(p)) fail('This piece is not ready for review.');
  if (!items(p).every(n => !!p.plan[n])) fail('Every item needs a date first.');
  if (by === 'guide') {
    if (!released(S, 'publish')) fail('The guide is supervised. The owner approves.');
    if (!p.inPlan) fail('This piece is off the plan. It goes to the owner.');
  } else if (by !== 'owner') fail('Unknown approver.');
  p.approved = true; p.approvedBy = by;
  complete(S, p, 'review', by);
  return p;
}
// What is due to go out on or before a day. Nothing in this build posts.
export function due(S, todayIso) {
  const out = [];
  Object.values(S.pieces).forEach(p => {
    if (!p.approved || p.hold) return;
    items(p).forEach(n => { if (p.plan[n] && p.plan[n] <= todayIso) out.push({ piece: p.id, item: n, date: p.plan[n] }); });
  });
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

// Keep what he changed after the guide made it. This is what a lane learns from.
export function logChange(S, pieceId, laneId, field, before, after) {
  if (before === after) return null;
  const c = { at: new Date().toISOString(), piece: pieceId, lane: laneId, field, before, after, supervised: !released(S, laneId) };
  S.changes.push(c);
  return c;
}

export function status(p) {
  if (p.learned) return ['Done', 'line'];
  const st = staleLanes(p);
  if (st.length) return ['Sent back: redo ' + st.map(x => lane(x).name).join(', '), 'dash'];
  if (p.approved) return [p.hold ? 'On hold' : 'Approved, first out ' + firstDate(p), 'solid'];
  if (readyForReview(p)) return ['In the review queue', 'solid'];
  const pos = position(p);
  return pos && Object.keys(p.state).length ? ['At ' + lane(pos).name, 'dash'] : ['Planned', 'dash'];
}

// Bring an older saved state up to this version without losing anything.
export function migrate(o) {
  if (!o || !o.camps || !o.pieces) return null;
  const base = newState();
  Object.keys(base).forEach(k => { if (o[k] === undefined) o[k] = base[k]; });
  Object.values(o.pieces).forEach(p => {
    const fresh = newPiece(p.camp, p.beat, p.desc);
    Object.keys(fresh).forEach(k => { if (p[k] === undefined) p[k] = fresh[k]; });
    if (p.done) { Object.keys(p.done).forEach(k => { if (p.done[k] && !p.state[k]) p.state[k] = { s: 'done', rev: 1, at: new Date().toISOString() }; }); delete p.done; }
    if (!p.plan || typeof Object.values(p.plan)[0] === 'number') p.plan = {};
  });
  o.v = VERSION;
  return o;
}
