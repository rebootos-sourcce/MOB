// The top menu, in four phases. The lanes and their order are the graph's; this only groups and colours them.
import * as G from './graph.js';

// The colours run left to right with the work: red, yellow, green, blue.
export const PHASES = [
  { id: 'pre', name: 'Pre-production', color: 'root', lanes: ['vision', 'arc', 'route', 'idea', 'setup'] },
  { id: 'production', name: 'Production', color: 'solar', lanes: ['capture', 'edit', 'clips', 'package', 'images'] },
  { id: 'deploy', name: 'Deploy', color: 'heart', lanes: ['schedule', 'review', 'publish'] },
  { id: 'feedback', name: 'Feedback', color: 'throat', lanes: ['reply', 'learn'] }
];
export const phaseOf = lane => PHASES.find(x => x.lanes.includes(lane)) || null;
const byId = id => PHASES.find(x => x.id === id);
// Vision and Arc belong to the campaign: both are finished once its pieces exist.
function state(c, p, id) {
  if (G.lane(id).level === 'campaign') return c && c.pieces.length ? 'done' : 'todo';
  return p ? G.laneState(p, id) : 'todo';
}
export function count(c, p, phase) {
  const on = byId(phase).lanes.filter(id => state(c, p, id) !== 'off');
  return { done: on.filter(id => state(c, p, id) === 'done').length, total: on.length };
}
export function target(c, p, phase) {
  const on = byId(phase).lanes.filter(id => state(c, p, id) !== 'off');
  return on.find(id => state(c, p, id) !== 'done') || on[0] || byId(phase).lanes[0];
}
