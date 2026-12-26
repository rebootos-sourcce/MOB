/* ============================================================
   THE GATES NEVER ASK THE REAL WORKER FOR A VOICE LINE.

   The voice needs no sign in (the owner, 9 October), so any gate that
   runs a release with the voice on, which is the default, sends each
   line to the Worker named in AUTH_API. On a GitHub runner that is the
   live server: the request fails the browser's own CORS check from a
   file address, which tests/functional.js counts as a real JS error,
   and when the ElevenLabs key is set it would spend the owner's money
   and eat the real people's daily ceiling. journey2 met the same
   hazard for the first visit and cut the host.

   guardBrowser(browser) wraps newPage and newContext so every page a
   gate opens answers the voice route itself, with a short silent
   sound, and the real host is never reached. A page that stubs the
   route for itself (tests/voice.js, the voice section of
   tests/functional.js) registers later, and Playwright takes the
   latest registered route first, so its own answer wins.

   CQ's ears (ui/ears.js, 24 December) are on the same route and answered as
   off, so no gate sends a clip to the live server. tests/ears.js answers for
   itself.

   Only the voice route is answered. Nothing else is touched here, except one
   flag: a page opened from file:// in a gate is standing in for the hosted
   copy, because this route answers for the server, so every page it guards
   also carries window.SRC_VOICE_STANDIN = true. Without it the page would
   refuse the voice up front, as a real downloaded copy now does (the voice
   server turns an origin of null away on purpose, CLAUDE.md 29 October;
   ui/storyui.js, srcVoiceWhyNot). A gate that needs the real file case sets
   SRC_VOICE_STANDIN = false after the page has loaded, to reach the real
   file:// case srcVoiceWhyNot refuses by name.
   ============================================================ */
const WAV = (() => {
  const rate = 8000, n = 240, b = Buffer.alloc(44 + n, 128);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(n, 40);
  return b;
})();
const { talkRefusal } = require('./talkserver.js');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const ROUTE = /\.workers\.dev\/(?:v1\/voice\/synthesize|v2\/voice\/(?:capabilities|stream|hear))$/;
function answer(route) {
  if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
  if(/\/v2\/voice\//.test(route.request().url()))return route.fulfill({status:/\/(?:stream|hear)$/.test(route.request().url())?503:200,headers:Object.assign({'content-type':'application/json'},CORS),body:JSON.stringify({revision:'voice-stream-mp3-1',state:'configured-off'})});
  return route.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: WAV });
}
/* AND QUICK'S WALK THROUGH IS SKIPPED, 25 December: Begin is followed by about twenty seconds of spoken set up
   (qrWalk, ui/quickrelease.js) that these gates are not about. tests/releasebegin.js holds it and turns this off. */
const STANDIN = () => { window.SRC_VOICE_STANDIN = true; if (window.QR_WALK_OFF === undefined) window.QR_WALK_OFF = true; };
/* AND NEVER FOR A WRITTEN REPLY, 5 December. Source AI's written replies
   (Stage 7, ui/auth.js authTalkState and authTalk) ask the same Worker
   whether they are on and, on a yes, send it a turn. A guarded page stands
   in for the hosted copy, so it would ask the live server, which is the
   owner's model bill and a real person's month. Answered here as off, the
   state the server is in until he turns it on, so every gate sees the
   product it saw before Stage 7: the offline composers, and no sentence
   asking for consent. tests/srcmodelpage.js registers its own answers after
   this and wins, as tests/voice.js does for the voice. */
const TALK = /\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/;
function talkOff(route) {
  if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
  const reply = /\/reply$/.test(route.request().url());
  return route.fulfill({ status: reply ? 503 : 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS),
    body: JSON.stringify(reply ? { error: 'written replies are not connected (tests/net.js)', code: 'off' } :
      /\/v2\//.test(route.request().url()) ?
       { version:2, apiRevision:'talk-capabilities-1', v1:{state:'configured-off'}, v2:{state:'configured-off'}, provider:null, model:null } : { on:false }) });
}
/* AND A STAND IN REFUSES WHAT THE REAL SERVER REFUSES, 26 December
   (tests/talkserver.js). Every route a gate registers on a checked page or
   context sees a written reply's body first: one the server would refuse is
   answered with that refusal, the gate's own stand in never sees it, and the
   run says so out loud. */
function checkTalk(target) {
  const route = target.route.bind(target), unroute = target.unroute.bind(target), made = new Map();
  target.route = function (url, handler, o) {
    const checked = function (r, rq) {
      const q = r.request();
      if (q.method() === 'POST') {
        let b = null; try { b = JSON.parse(q.postData()); } catch (e) {}
        const no = talkRefusal(new URL(q.url()).pathname, b);
        if (no) { console.log('  stand in refused, as the server would: ' + no.status + ' ' + no.error);
          return r.fulfill({ status: no.status, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: JSON.stringify({ error: no.error, code: no.code }) }); }
      }
      return handler.call(this, r, rq);
    };
    made.set(handler, checked);
    return route(url, checked, o);
  };
  target.unroute = function (url, handler) { return unroute(url, handler && (made.get(handler) || handler)); };
  return target;
}
function guardBrowser(browser) {
  const newPage = browser.newPage.bind(browser), newContext = browser.newContext.bind(browser);
  browser.newPage = async function () { const p = checkTalk(await newPage.apply(null, arguments)); await p.route(ROUTE, answer); await p.route(TALK, talkOff); await p.addInitScript(STANDIN); return p; };
  browser.newContext = async function () { const c = checkTalk(await newContext.apply(null, arguments)), page = c.newPage.bind(c);
    c.newPage = async function () { return checkTalk(await page()); };
    await c.route(ROUTE, answer); await c.route(TALK, talkOff); await c.addInitScript(STANDIN); return c; };
  return browser;
}
module.exports = { guardBrowser, checkTalk, WAV, TALK };
