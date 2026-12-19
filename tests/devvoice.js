/* A STAND-IN FOR THE DEVICE'S OWN VOICE, 19 December. Since ruling 262's
   team pick, a say-back line is spoken by speechSynthesis and never sent to
   the voice server (tests/voicesayback.js holds that). A gate whose stand-in
   voice counted every line through authVoice would stop hearing those lines,
   so this hands each one to the gate's own stand-in Audio instead: it is
   recorded in window.__said like any other line, it plays and ends the way
   that gate's Audio does (__end, __autoEnd, __aud), and a cancel pauses it.
   Load it with page or context addInitScript after the gate's own STAND. */
module.exports = () => {
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  let cur = null;
  const synth = {
    getVoices() { return []; },
    cancel() { const c = cur; cur = null; if (c && !c.done) { c.done = true; try { c.a.pause(); } catch (e) {} if (c.u.onerror) c.u.onerror({ error: 'interrupted' }); } },
    speak(u) {
      if (Array.isArray(window.__said)) window.__said.push(u.text);
      if (Array.isArray(window.__device)) window.__device.push(u.text);
      const a = new window.Audio('blob:device-voice'); a.line = u.text;
      const c = { u, a, done: false }; cur = c;
      a.addEventListener('playing', () => { if (!c.done && u.onstart) u.onstart({}); });
      a.addEventListener('ended', () => { if (c.done) return; c.done = true; if (cur === c) cur = null; if (u.onend) u.onend({}); });
      setTimeout(() => { if (!c.done) a.play(); }, window.__lat || 0);
    }
  };
  try { Object.defineProperty(window, 'speechSynthesis', { configurable: true, get: () => synth }); } catch (e) {}
};
/* The same stand-in for a gate that plays real audio and lists what the
   voice was asked through an exposed function (window.__keptSay): each
   device line is put in that list, starts, and ends a moment later. */
module.exports.listed = () => {
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  let cur = null;
  const synth = {
    getVoices() { return []; },
    cancel() { const u = cur; cur = null; if (u && !u.done) { u.done = true; if (u.onerror) u.onerror({ error: 'interrupted' }); } },
    speak(u) {
      if (typeof window.__keptSay === 'function') window.__keptSay(u.text); else console.log('\u0001kept\u0001' + u.text);
      cur = u;
      setTimeout(() => { if (u.done) return; if (u.onstart) u.onstart({});
        setTimeout(() => { if (u.done) return; u.done = true; if (cur === u) cur = null; if (u.onend) u.onend({}); }, 60); }, 5);
    }
  };
  try { Object.defineProperty(window, 'speechSynthesis', { configurable: true, get: () => synth }); } catch (e) {}
};
