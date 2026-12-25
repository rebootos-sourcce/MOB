// Pairing a phone: short-lived single-use codes, guessing limits, and nothing but the handshake passes through.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../server/pair.js';
import { checkNumber } from '../src/link.js';

function world() {
  const stores = new Map(); let now = 1000;
  const call = async (name, msg) => { const r = P.step(stores.get(name), msg, now); if (r.state === null) stores.delete(name); else if (r.state) stores.set(name, r.state); return r.out; };
  return { stores, at: ms => { now += ms; }, go: (op, body, ip = '1.1.1.1') => P.handle(op, body, ip, call, () => now) };
}
const OFFER = { type: 'offer', sdp: 'v=0\r\na=fingerprint:sha-256 AA:BB:CC\r\n' };
const ANSWER = { type: 'answer', sdp: 'v=0\r\n' };

test('codes are long, from a clear alphabet and not repeated', async () => {
  const seen = new Set();
  for (let i = 0; i < 300; i++) seen.add(P.makeCode());
  assert.equal(seen.size, 300);
  for (const c of seen) assert.match(c, /^[2-9A-HJKMNP-Z]{8}$/);
  assert.equal(P.normalize(' ab2d-ef3h '), 'AB2DEF3H');
});

test('the whole handshake: open, join once, the computer allows, the phone collects, the room is gone', async () => {
  const w = world();
  const a = await w.go('new', {}); assert.equal(a.status, 200);
  const { code, hostKey } = a.body;
  assert.equal((await w.go('status', { code, hostKey })).body.offer, null);
  const j = await w.go('join', { code, offer: OFFER }, '2.2.2.2'); assert.equal(j.status, 200);
  assert.equal((await w.go('join', { code, offer: OFFER }, '3.3.3.3')).status, 409, 'single use');
  assert.equal((await w.go('poll', { code, guestKey: j.body.guestKey })).body.answer, null, 'nothing before he allows it');
  assert.deepEqual((await w.go('status', { code, hostKey })).body.offer, OFFER);
  assert.equal((await w.go('answer', { code, hostKey, answer: ANSWER })).status, 200);
  assert.deepEqual((await w.go('poll', { code, guestKey: j.body.guestKey })).body.answer, ANSWER);
  assert.equal(w.stores.has('room:' + code), false);
});

test('only the computer can read the offer or answer, and only the phone can collect', async () => {
  const w = world(); const { code, hostKey } = (await w.go('new', {})).body;
  await w.go('join', { code, offer: OFFER });
  assert.equal((await w.go('status', { code, hostKey: 'nope' })).status, 403);
  assert.equal((await w.go('answer', { code, hostKey: 'nope', answer: ANSWER })).status, 403);
  assert.equal((await w.go('poll', { code, guestKey: 'nope' })).status, 403);
  assert.ok((await w.go('status', { code, hostKey })).body.offer);
});

test('a refusal reaches the phone and no answer can follow', async () => {
  const w = world(); const { code, hostKey } = (await w.go('new', {})).body;
  const { guestKey } = (await w.go('join', { code, offer: OFFER })).body;
  await w.go('deny', { code, hostKey });
  assert.equal((await w.go('answer', { code, hostKey, answer: ANSWER })).status, 409);
  assert.equal((await w.go('poll', { code, guestKey })).body.denied, true);
});

test('codes expire in minutes', async () => {
  const w = world(); const { code } = (await w.go('new', {})).body;
  w.at(P.TTL_MS + 1);
  assert.equal((await w.go('join', { code, offer: OFFER })).status, 404);
});

test('guessing is cut off, and so is opening rooms in bulk', async () => {
  const w = world(); const { code } = (await w.go('new', {}, 'good')).body;
  let last;
  for (let i = 0; i < 20; i++) last = await w.go('join', { code: 'AAAAAAA' + (2 + i % 7), offer: OFFER }, 'bad');
  assert.equal(last.status, 429);
  assert.equal((await w.go('join', { code, offer: OFFER }, 'bad')).status, 429, 'even the right code is refused now');
  assert.equal((await w.go('join', { code, offer: OFFER }, 'phone')).status, 200);
  for (let i = 0; i < 25; i++) last = await w.go('new', {}, 'flood');
  assert.equal(last.status, 429);
});

test('five wrong keys close a room', async () => {
  const w = world(); const { code, hostKey } = (await w.go('new', {})).body;
  for (let i = 0; i < 5; i++) await w.go('status', { code, hostKey: 'x' }, 'ip' + i);
  assert.equal((await w.go('status', { code, hostKey })).status, 404);
});

test('only a handshake gets through: no video, no junk, no unknown moves', async () => {
  const w = world(); const { code } = (await w.go('new', {})).body;
  assert.equal((await w.go('join', { code, offer: { type: 'offer', sdp: 'x'.repeat(P.MAX_SDP + 1) } })).status, 400);
  assert.equal((await w.go('join', { code, offer: 'video bytes' })).status, 400);
  assert.equal((await w.go('dump', { code })).status, 404);
});

test('both ends show the same four digits for the same phone', async () => {
  const a = await checkNumber(OFFER.sdp), b = await checkNumber(OFFER.sdp), c = await checkNumber(OFFER.sdp.replace('AA', 'AB'));
  assert.match(a, /^\d{4}$/); assert.equal(a, b); assert.notEqual(a, c);
});
