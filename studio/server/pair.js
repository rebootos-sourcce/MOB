// Signaling for "Use phone": the computer and the phone swap one handshake each and then talk directly.
// No video ever comes through here. Pure rules, so they run in the Worker, the local server and the tests.
export const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // no 0, 1, I, L or O
export const CODE_LEN = 8, TTL_MS = 3 * 60000, MAX_SDP = 20000, MAX_WRONG = 5;
const WINDOW = 10 * 60000;
const LIMIT = { new: 20, bad: 15 }; // per address per ten minutes

function random(n) { return crypto.getRandomValues(new Uint8Array(n)); }
export function makeCode() {
  let out = '';
  while (out.length < CODE_LEN) for (const b of random(CODE_LEN)) if (b < ALPHABET.length * 8 && out.length < CODE_LEN) out += ALPHABET[b % ALPHABET.length];
  return out;
}
const secret = () => Array.from(random(16), b => b.toString(16).padStart(2, '0')).join('');
export const normalize = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const sdp = (d, type) => d && d.type === type && typeof d.sdp === 'string' && d.sdp.length <= MAX_SDP ? { type, sdp: d.sdp } : null;

// One stored thing, one message. state undefined: nothing stored. A returned state of null deletes it.
export function step(state, m, now) {
  if (m.kind === 'limit') {
    const s = state && state.until > now ? { ...state } : { n: 0, until: now + WINDOW };
    if (m.add) s.n++;
    return { state: s, out: { ok: s.n <= m.max, full: s.n >= m.max } };
  }
  const live = state && state.until > now ? state : null;
  const say = (status, body, next) => ({ state: next, out: { status, body } });
  if (m.op === 'open') return live ? say(409, {}) : say(200, { expires: now + TTL_MS }, { hostKey: m.hostKey, guestKey: null, offer: null, answer: null, denied: false, wrong: 0, until: now + TTL_MS });
  if (!live) return say(404, { error: 'gone' }, state ? null : undefined);
  const s = { ...live };
  if (m.op === 'join') {
    if (s.guestKey) return say(409, { error: 'used' });
    return say(200, {}, Object.assign(s, { guestKey: m.guestKey, offer: m.offer }));
  }
  const key = m.op === 'poll' ? 'guestKey' : 'hostKey';
  if (!s[key] || m.key !== s[key]) { s.wrong++; return say(403, { error: 'no' }, s.wrong >= MAX_WRONG ? null : s); }
  if (m.op === 'status') return say(200, { offer: s.offer }, undefined);
  if (m.op === 'deny') return say(200, {}, Object.assign(s, { denied: true, answer: null }));
  if (m.op === 'close') return say(200, {}, null);
  if (m.op === 'answer') {
    if (!s.offer || s.denied || s.answer) return say(409, {});
    return say(200, {}, Object.assign(s, { answer: m.answer }));
  }
  if (m.op === 'poll') return say(200, { answer: s.answer, denied: s.denied }, s.answer || s.denied ? null : undefined); // collected: the room is done
  return say(404, {});
}

// call(name, message) runs step() on the named store, one message at a time.
export async function handle(op, body, ip, call, clock = Date.now) {
  const res = (status, b = {}) => ({ status, body: b });
  if (op === 'ping') return res(200, { ok: true });
  if (!['new', 'join', 'status', 'answer', 'deny', 'close', 'poll'].includes(op)) return res(404);
  const b = body && typeof body === 'object' ? body : {};
  const limit = (what, add) => call(what + ':' + ip, { kind: 'limit', add, max: LIMIT[what] });
  if (op === 'new') {
    if (!(await limit('new', true)).ok) return res(429, { error: 'slow' });
    const code = makeCode(), hostKey = secret();
    const r = await call('room:' + code, { kind: 'room', op: 'open', hostKey });
    return r.status === 200 ? res(200, { code, hostKey, expires: r.body.expires }) : res(503);
  }
  if ((await limit('bad', false)).full) return res(429, { error: 'slow' });
  const code = normalize(b.code);
  const msg = { kind: 'room', op, key: String(op === 'poll' ? b.guestKey || '' : b.hostKey || '') };
  if (op === 'join') { msg.offer = sdp(b.offer, 'offer'); if (!msg.offer) return res(400); msg.guestKey = secret(); }
  if (op === 'answer') { msg.answer = sdp(b.answer, 'answer'); if (!msg.answer) return res(400); }
  const r = code.length === CODE_LEN ? await call('room:' + code, msg) : { status: 404, body: { error: 'gone' } };
  if (r.status === 404 || r.status === 403 || r.status === 409) await limit('bad', true);
  return res(r.status, op === 'join' && r.status === 200 ? { guestKey: msg.guestKey } : r.body);
}
