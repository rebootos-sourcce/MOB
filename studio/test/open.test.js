// Opening a camera can wedge. Once permission is already granted, a silent request is given up on and asked again.
import test from 'node:test';
import assert from 'node:assert/strict';
import { patient } from '../src/core/capture.js';

const stream = () => { const s = { stopped: false, getTracks: () => [{ stop: () => { s.stopped = true; } }] }; return s; };
const never = () => new Promise(() => {});

test('an answer passes straight through', async () => {
  const s = stream();
  assert.equal(await patient(async () => s, 50), s);
});
test('silence is retried once, and a late answer is closed again', async () => {
  const late = stream(), good = stream(); let n = 0, release;
  const out = await patient(() => (++n === 1 ? new Promise(r => { release = r; }) : Promise.resolve(good)), 20);
  assert.equal(out, good); assert.equal(n, 2);
  release(late); await new Promise(r => setTimeout(r, 5));
  assert.equal(late.stopped, true); assert.equal(good.stopped, false);
});
test('twice silent is an error he can retry', async () => {
  await assert.rejects(patient(never, 10), { name: 'TimeoutError' });
});
test('a refusal is not retried', async () => {
  let n = 0;
  await assert.rejects(patient(async () => { n++; throw Object.assign(new Error('no'), { name: 'NotAllowedError' }); }, 20), { name: 'NotAllowedError' });
  assert.equal(n, 1);
});
test('with no limit it waits, so a permission question is never cut off', async () => {
  const s = stream();
  assert.equal(await patient(() => new Promise(r => setTimeout(() => r(s), 30)), 0), s);
});
