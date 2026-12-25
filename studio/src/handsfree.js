// Hands-free, the listening and speaking part. It is never open while it talks, and silent during a take.
// Everything it touches is handed in, so the rules can be tested without a microphone.
import { next, parse, questions } from './core/voice.js';

export function createVoice(io) {
  const wait = io.wait || ((f, ms) => setTimeout(f, ms)), clear = io.clear || clearTimeout;
  let on = false, paused = false, speaking = false, rec = null, asked = null, last = null, forced = null, errors = 0, timer = null, state = 'off', writing = false;
  const skipped = new Set();
  const set = s => { if (s !== state) { state = s; io.state(s); } };
  const where = x => x.view + ':' + (x.p ? x.p.id : '') + ':' + (x.c ? x.c.id : '');
  function deafen() { const r = rec; rec = null; if (r) { try { r.abort(); } catch (e) { /* already stopped */ } } }
  function question(x) { if (forced && forced.where === where(x)) return forced.q; return next(x.view, x.c, x.p, skipped); }

  function listen() {
    if (!on || speaking || rec || io.context().busy) return;
    const r = io.recognizer();
    r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 1; r.continuous = false;
    r.onresult = e => { if (rec !== r) return; rec = null; errors = 0; heard(e.results[0][0].transcript); };
    r.onerror = e => {
      if (rec !== r) return;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { off(); set('refused'); }
      else if (e.error !== 'no-speech' && e.error !== 'aborted' && ++errors >= 3) { off(); set('failed'); }
    };
    // A browser ends each listen after a sentence or a silence: open the next one.
    r.onend = () => { if (rec !== r) return; rec = null; clear(timer); timer = wait(listen, 250); };
    rec = r;
    set(paused ? 'paused' : 'listening');
    try { r.start(); } catch (e) { rec = null; clear(timer); timer = wait(listen, 500); }
  }
  function say(text) {
    if (!on || io.context().busy || !text) return;
    deafen(); speaking = true; set('speaking');
    let done = false;
    const end = () => { if (done) return; done = true; speaking = false; refresh(); };
    io.speak(text, end);
  }
  // Call whenever the screen changes.
  function refresh() {
    if (!on) return;
    const x = io.context();
    if (x.busy) { deafen(); if (speaking) { speaking = false; io.hush(); } asked = null; return set('held'); }
    if (speaking || writing) return;
    if (!paused) {
      const q = question(x), key = q ? where(x) + q.path : null;
      if (q && key !== asked) { asked = key; return say(q.ask); }
      if (!q) asked = null;
    }
    if (rec) set(paused ? 'paused' : 'listening'); else listen();
  }
  function write(x, q, value, readback) {
    last = { q, where: where(x) }; forced = null; asked = null;
    skipped.add(q.path);
    writing = true; try { io.write(q.path, value); } finally { writing = false; }
    say(readback);
  }
  function heard(text) {
    const x = io.context();
    if (x.busy) return refresh();
    const q = asked ? question(x) : null, c = parse(text, !!q && !q.yesno);
    if (paused) { if (c.type === 'start') { paused = false; asked = null; return say('Listening.'); } return listen(); }
    if (c.type === 'stop') { paused = true; asked = null; return say('Paused. Say start listening.'); }
    if (c.type === 'start') return listen();
    if (c.type === 'blocked') return say('Press the button for that.');
    if (c.type === 'change') {
      if (!last || last.where !== where(x)) return say('Nothing to change.');
      forced = last; asked = null; return refresh();
    }
    if (q && c.type === 'skip') { skipped.add(q.path); forced = null; asked = null; return refresh(); }
    if (q && q.yesno && (c.type === 'yes' || c.type === 'no')) return write(x, q, c.type === 'yes', c.type === 'yes' ? 'Ticked.' : 'Left open.');
    if (q && !q.yesno && (c.type === 'answer' || c.type === 'yes' || c.type === 'no')) return write(x, q, c.text, c.text + '.');
    if (c.type === 'unknown' || c.type === 'answer' || (q && q.yesno && c.type === 'unknown')) return say(q ? 'Say yes, no, or skip.' : 'Missed that.');
    asked = null;
    let reply; writing = true; try { reply = io.command(c); } finally { writing = false; }
    if (reply) say(reply); else refresh();
  }
  function off() { on = false; paused = false; speaking = false; deafen(); clear(timer); io.hush(); asked = null; forced = null; set('off'); }
  return {
    on() { if (on) return; on = true; paused = false; errors = 0; asked = null; skipped.clear(); refresh(); },
    off, refresh, say,
    hold() { if (on) { deafen(); if (speaking) { speaking = false; io.hush(); } set('held'); } },
    isOn: () => on, state: () => state,
    // the question on screen, for the panel
    asking() { if (!on || paused) return null; const x = io.context(); return questions(x.view, x.c, x.p).length ? question(x) : null; }
  };
}
