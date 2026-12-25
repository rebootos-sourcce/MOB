// Hands-free: which question comes next, what a sentence means, and when it may listen or speak.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as V from '../src/core/voice.js';
import { createVoice } from '../src/handsfree.js';
import * as G from '../src/core/graph.js';

const piece = () => { const c = G.newCamp(); const p = G.newPiece(c.id, 'Opening', 'd'); return { c, p }; };

test('each step asks for its empty fields, in order', () => {
  const { c, p } = piece();
  assert.deepEqual(V.questions('vision', c, p).map(q => q.path), ['c.intent', 'c.name', 'c.who', 'c.dest']);
  assert.equal(V.next('vision', c, p, new Set()).path, 'c.intent');
  c.intent = 'Better coffee';
  assert.equal(V.next('vision', c, p, new Set()).path, 'c.name');
  assert.equal(V.next('vision', c, p, new Set(['c.name'])).path, 'c.who');
  assert.equal(V.next('route', c, p, new Set()).path, 'p.idea');
  assert.deepEqual(V.questions('idea', c, p).map(q => q.path), ['p.hook', 'p.outline.0', 'p.outline.1', 'p.outline.2']);
  assert.deepEqual(V.questions('setup', c, p).map(q => [q.path, q.yesno]), [0, 1, 2, 3].map(i => ['p.setup.' + i, true]));
  assert.deepEqual(V.questions('package', c, p).map(q => q.path), ['p.titleA', 'p.titleB', 'p.descr']);
  for (const v of ['arc', 'capture', 'edit', 'review', 'publish', 'library']) assert.equal(V.next(v, c, p, new Set()), null, v);
  assert.equal(V.next('idea', c, null, new Set()), null);
});

test('short words are commands only when they are the whole sentence', () => {
  const t = s => V.parse(s, true).type;
  assert.deepEqual(['Next.', 'back', 'skip', 'skip it', 'change that', 'stop listening', 'Start listening'].map(t), ['next', 'back', 'skip', 'skip', 'change', 'stop', 'start']);
  assert.equal(t('next time you brew, grind coarser'), 'answer');
  assert.equal(t('make the first cup count'), 'answer');
  assert.equal(t('keep it simple'), 'answer');
  assert.equal(t('skip LinkedIn'), 'command');
  assert.equal(t('open clips'), 'command');
  assert.equal(t('send it back to edit, the middle drags'), 'command');
  assert.equal(V.parse('Make the first cup count.', true).text, 'Make the first cup count');
  assert.equal(V.parse('yes', false).type, 'yes');
});

test('voice alone never approves, and stray talk is not stored as a rule', () => {
  assert.equal(V.parse('approve', true).type, 'blocked');
  assert.equal(V.parse('approve it', false).type, 'blocked');
  assert.equal(V.parse('make me a sandwich', false).type, 'unknown');
  assert.equal(V.parse('keep going', false).type, 'unknown');
  assert.equal(V.parse('always cut the ums', false).type, 'command');
  for (const s of ['next', 'go', 'ok', 'yes', 'do it']) assert.equal(V.mayAdvance('review'), false, s);
  assert.equal(V.mayAdvance('route'), true);
});

function rig(view = 'vision') {
  const { c, p } = piece();
  const w = { c, p, view, take: false, said: [], listening: 0, rec: null, states: [], commands: [] };
  const voice = createVoice({
    recognizer: () => { const r = { start() { w.listening++; w.rec = r; }, abort() { if (w.rec === r) w.rec = null; } }; return r; },
    speak: (text, done) => { w.said.push(text); w.done = done; },
    hush: () => { w.done = null; },
    context: () => ({ view: w.view, c: w.c, p: w.p, busy: w.take }),
    write: (path, value) => { const parts = path.split('.'); let o = parts[0] === 'p' ? w.p : w.c; for (let i = 1; i < parts.length - 1; i++) o = o[parts[i]]; o[parts.at(-1)] = value; if (w.redraw) w.redraw(); },
    command: cmd => { w.commands.push(cmd.type); },
    state: s => w.states.push(s),
    wait: () => 0, clear: () => {}
  });
  const finish = () => { const d = w.done; w.done = null; if (d) d(); };
  const hear = s => { const r = w.rec; assert.ok(r, 'should be listening to hear "' + s + '"'); w.rec = null; r.onresult({ results: [[{ transcript: s }]] }); r.onend && r.onend(); };
  w.redraw = () => voice.refresh(); // the app redraws while it writes
  return { w, voice, finish, hear };
}

test('it asks, stays deaf while speaking, writes the answer, reads it back and moves on', () => {
  const { w, voice, finish, hear } = rig();
  voice.on();
  assert.equal(w.said.at(-1), 'What is it for?');
  assert.equal(w.rec, null, 'not listening while speaking');
  finish(); assert.ok(w.rec);
  hear('Better coffee at home.');
  assert.equal(w.c.intent, 'Better coffee at home');
  assert.match(w.said.at(-1), /^Better coffee at home\./);
  assert.equal(w.rec, null);
  finish();
  assert.match(w.said.at(-1), /campaign/i);
  finish(); hear('skip'); assert.match(w.said.at(-1), /who/i);
  finish(); hear('baristas'); finish(); finish();
  hear('change that'); assert.match(w.said.at(-1), /who/i);
  finish(); hear('home brewers'); assert.equal(w.c.who, 'home brewers');
});

test('yes ticks a check, no leaves it and moves on', () => {
  const { w, voice, finish, hear } = rig('setup');
  voice.on(); finish(); hear('yes');
  assert.equal(w.p.setup[0], true);
  finish(); finish(); hear('no'); assert.equal(w.p.setup[1], false);
  finish();
  assert.match(w.said.at(-1), /light/i);
});

test('nothing is heard or said during a take, and it comes back after', () => {
  const { w, voice, finish } = rig();
  voice.on(); finish();
  w.take = true; voice.refresh();
  assert.equal(w.rec, null); assert.equal(w.states.at(-1), 'held');
  const n = w.said.length; voice.refresh(); voice.say('hello');
  assert.equal(w.said.length, n);
  w.take = false; voice.refresh();
  assert.ok(w.rec || w.said.length > n);
});

test('stop listening pauses it until told to start, and off is off', () => {
  const { w, voice, finish, hear } = rig();
  voice.on(); finish(); hear('stop listening');
  assert.equal(w.states.at(-1), 'speaking'); finish(); assert.equal(w.states.at(-1), 'paused');
  hear('better coffee'); assert.equal(w.c.intent, '', 'paused: nothing is written');
  hear('start listening'); finish(); finish(); assert.equal(w.states.at(-1), 'listening');
  voice.off(); assert.equal(w.rec, null); assert.equal(w.states.at(-1), 'off');
});

test('a refused mic turns it off and says why', () => {
  const { w, voice, finish } = rig();
  voice.on(); finish(); w.rec.onerror({ error: 'not-allowed' });
  assert.equal(w.states.at(-1), 'refused'); assert.equal(voice.isOn(), false);
});

test('the redraw that follows an answer does not talk over the next question', () => {
  const { w, voice, finish, hear } = rig();
  voice.on(); finish(); hear('Better coffee');
  assert.match(w.said.at(-1), /^Better coffee\./);
  finish();
  assert.match(w.said.at(-1), /campaign/i, 'the next question is spoken after the read back');
});
