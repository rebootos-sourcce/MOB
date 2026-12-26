#!/usr/bin/env node
/* ============================================================
   THE FROZEN VOICE COHORT, GRADED AGAINST A REAL BUILD.
   node tests/cohortlive.js        (real Chromium, NODE_PATH at playwright)
   ATUNED_FILE=path                runs it against another build, which is
                                   how it was held against main first

   WHY THIS EXISTS. tests/cohort-r04.js proves the cohort is well formed and
   says in its own header that it does not grade a build; SOURCE-TDD.md 52.5
   said the same of every gate: "No gate does yet." So a build could break
   the greeting, the crisis line's hold or the spoken reply's match with the
   screen and the cohort that names those behaviors would stay green. This
   reads the cohort's own graded list (tests/fixtures/source_r04_voice_
   cohort_v2.json, "graded") and runs each case it names. A graded id with
   no section here fails by name, and a section here for an id the cohort
   does not grade fails too, so the two cannot drift apart.

   THE HEARD LEDGER IS KEPT HERE, NOT IN THE PRODUCT. G08 on the R04 board is
   "what was displayed vs actually played". Round 0/1 built it as an array in
   ui/storyui.js that nothing read, and it was cut at integration for the
   2,000,000 byte ceiling. Its reader was always going to be a check, so the
   check keeps it: every voice request, every media element that starts
   playing, and the page as it stands at that moment. The product's own half
   is the reason counter P0-08 already added (SRC_VOICE.why, read through
   srcModelRouteSummary), and this reads that counter rather than a copy.

   ONLY THE TRANSPORTS ARE STAND-INS. The recogniser, the voice route and the
   media element are the shapes tests/srcconvo.js already uses; every press is
   stMic, the handler the Chat circle calls, and every turn goes through the
   recogniser's own onresult.

   UNRULED IS PRINTED, NOT HELD. A cohort case marked UNRULED (i09, a crisis
   line cut by a second press) is measured and printed on an "info" line. The
   gate does not hold it either way: holding the current behavior would take
   the owner's decision for him, and holding the other would fail a build for
   a ruling nobody has made.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const COHORT = path.join(__dirname, 'fixtures', 'source_r04_voice_cohort_v2.json');

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const info = m => console.log('  info  ' + m);
const booted = async p => {
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(500);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); }).catch(() => {});
};

/* The stand-ins. The voice route records the line it was asked for and can
   be told to refuse the next few (__voiceFail); the blob it answers with
   carries its line, and the URL made from that blob is mapped back to it, so
   the media element that plays knows which line it is playing without the
   check guessing by order. The element records, at the moment it starts:
   the line, the Source AI reply on screen, whether the line is printed
   anywhere in the Journal, and how many other elements were still playing. */
const STAND = () => {
  function FakeSR() { FakeSR.made.push(this); this.on = false; this.results = []; this.log = []; }
  FakeSR.made = [];
  FakeSR.prototype.start = function () {
    if (this.on) throw new Error('InvalidStateError: recognition has already started');
    this.on = true; this.results = []; this.log.push('start'); };
  FakeSR.prototype._end = function () { if (!this.on) return; this.on = false; const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  FakeSR.prototype.stop = function () { this.log.push('stop'); this._end(); };
  FakeSR.prototype.abort = function () { this.log.push('abort'); if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); };
  const fire = (r, from) => r.onresult({ resultIndex: from, results: Object.assign({ length: r.results.length }, r.results) });
  const res = (t, f) => ({ 0: { transcript: t, confidence: 0.9 }, isFinal: f, length: 1 });
  const cur = () => FakeSR.made[FakeSR.made.length - 1];
  window.__mic = {
    FakeSR, cur, live: () => !!(cur() && cur().on),
    say(t) { const r = cur(); if (!r || !r.on) return false; r.results.push(res(t, true)); fire(r, r.results.length - 1); return true; },
    /* what a microphone hands over whether or not the page asked for it */
    force(t) { const r = cur(); if (!r || !r.onresult) return false; r.results.push(res(t, true)); fire(r, r.results.length - 1); return true; }
  };
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
  window.__said = []; window.__played = []; window.__aud = []; window.__lat = 20; window.__autoEnd = 60; window.__voiceFail = 0; window.__voiceFailStatus = 500;
  const urlText = {}, mk = URL.createObjectURL.bind(URL);
  URL.createObjectURL = b => { const u = mk(b); if (b && b.__line != null) urlText[u] = b.__line; return u; };
  window.__end = a => { if (!a || a.ended || a.paused) return; a.ended = true; (a._l.ended || []).forEach(f => f()); if (a.onended) a.onended(); };
  window.Audio = function (u) {
    const a = { src: u, line: urlText[u], onended: null, onerror: null, ended: false, paused: false, _l: {},
      addEventListener(ev, fn) { (a._l[ev] = a._l[ev] || []).push(fn); },
      removeEventListener(ev, fn) { if (a._l[ev]) a._l[ev] = a._l[ev].filter(f => f !== fn); },
      play() {
        const row = (typeof SRC_CHAT !== 'undefined' ? SRC_CHAT : []).filter(r => r.w === 'src').pop();
        const story = document.getElementById('story');
        window.__played.push({ t: a.line, reply: row ? row.q : null, printed: !!(story && a.line && story.innerText.indexOf(a.line) >= 0),
          others: window.__aud.filter(x => !x.ended && !x.paused).length, safe: stSafe() });
        window.__aud.push(a); (a._l.playing || []).forEach(f => f());
        if (window.__autoEnd != null) setTimeout(() => window.__end(a), window.__autoEnd);
        return Promise.resolve(); },
      pause() { if (a.paused || a.ended) return; a.paused = true; (a._l.pause || []).forEach(f => f()); } };
    return a; };
  window.__voiceStub = () => { window.authVoice = function (text) {
    window.__said.push(text);
    const refuse = window.__voiceFail > 0; if (refuse) window.__voiceFail--;
    return new Promise(res => setTimeout(() => {
      if (refuse) { res({ ok: false, status: window.__voiceFailStatus }); return; }
      const b = new Blob(['x'], { type: 'audio/wav' }); b.__line = text; res({ ok: true, blob: b }); }, window.__lat)); };
    /* 19 December: a line already heard this visit plays from the kept audio
       (srcVoiceKeepGet, ui/storyui.js) and sends no request, so what the
       voice was asked for is also read where a kept line is taken */
    if (typeof srcVoiceKeepGet === 'function' && !srcVoiceKeepGet.__said) { const get = srcVoiceKeepGet;
      window.srcVoiceKeepGet = function (t, s) { const b = get(t, s); if (b) window.__said.push(t); return b; }; window.srcVoiceKeepGet.__said = true; } };
};

async function open(browser, opt) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.addInitScript(STAND);
  const p = await cx.newPage();
  p.errs = []; p.on('pageerror', e => p.errs.push(String(e && e.message || e)));
  await p.goto(FILE, { waitUntil: 'load' }); await booted(p);
  await p.evaluate(o => { __voiceStub(); SRC_TAIL_MS = 90; setTab(TAB.STORY); render();
    if (o && o.first != null) { CURP.who = CURP.who || {}; CURP.who.first = o.first; } }, opt || {});
  await p.waitForTimeout(300);
  p.cx = cx; return p;
}
/* Chat pressed, and waited for until the line it asked for has been
   answered, played and released, and the recording is back, or nothing was
   asked. A fixed wait was tried first and measured short: the press renders
   the whole Journal before it asks, and on a loaded host the second press
   landed while the first greeting was still on its way and cut it, so the
   check graded its own timing and not the build. */
/* a reply waits for the end of his breath before it is said (srcBreath), so a held one is not a finished turn */
const settle = p => p.waitForFunction(() => !SRC_VOICE.pendingAbort && !SRC_VOICE.pendingPeer && !SRC_VOICE.heldPeer && !SRC_VOICE.el && !ST_HUSH && (!ST_WANT_LISTEN || __mic.live()), null, { timeout: 8000 }).catch(() => {});
const press = async p => { await p.evaluate(() => stMic()); await p.waitForTimeout(30); await settle(p); await p.waitForTimeout(30); };
const live = p => p.waitForFunction(() => __mic.live(), null, { timeout: 8000 }).catch(() => {});
const say = async (p, t) => { await live(p); await p.evaluate(t => __mic.say(t), t); await p.waitForTimeout(60); await settle(p); await p.waitForTimeout(30); };
const said = p => p.evaluate(() => __said.slice());
/* a new conversation on the same page, with listening off, the state a
   person is in before they press Chat on a fresh entry */
/* The safe line is cleared the way a record switch clears it (stOwn): Commit
   keeps it standing on purpose (srcFresh does not touch SRC_SAFE_UP or
   STV.safeSaid), so without this every case after a crisis case would run
   under the safety door and grade the door, not the case. The draft goes
   too: the next render's stDraftBack would put the last case's words, the
   crisis phrase among them, straight back into the entry. */
const fresh = async (p, first, name) => {
  await p.evaluate(() => { __aud.forEach(a => __end(a)); __autoEnd = 60; __lat = 20; if (ST_LISTEN) stMic(); });
  await settle(p);
  await p.evaluate(o => {
    CURP.who = CURP.who || {}; CURP.who.first = o.first; if (o.name != null) CURP.name = o.name;
    if (CURP.story) { delete CURP.story.draft; delete CURP.story.reply; delete CURP.story.draftVerdicts; }
    ST_TEXT = ''; STV.safeSaid = false; SRC_SAFE_UP = false; srcFresh(); TALKR.rows = []; __said.length = 0; __played.length = 0; }, { first, name }); };

const SECTIONS = {};
const graded = id => fn => { SECTIONS[id] = fn; };

/* ---- greeting: the opener, the name, and once a conversation ---- */
graded('g01')(async p => {
  await fresh(p, '', null); await press(p);
  const s = await said(p);
  /* 26 December: with no name, CQ asks it once (ui/cqname.js) */
  ok(s.length === 1 && s[0] === 'Hey. What should I call you?', 'g01 no name on the profile: the name is asked, with no placeholder, ' + JSON.stringify(s));
});
graded('g02')(async p => {
  await fresh(p, 'priya', null); await press(p);
  const s = await said(p);
  ok(s.length === 1 && s[0].split('Priya').length === 2 && s[0].indexOf('Hey, Priya.') === 0, 'g02 a first name: greeted by it, once, capitalised, ' + JSON.stringify(s));
});
graded('g03')(async p => {
  /* since 26 December a name the person gave the profile counts as theirs, so the case is a name the product gave it */
  await fresh(p, '', 'New profile'); await press(p);
  const s = await said(p);
  ok(s.length === 1 && s[0].indexOf('New profile') < 0, 'g03 a profile the product named itself, with no first name, is not greeted by that, ' + JSON.stringify(s));
});
graded('g10')(async p => {
  await fresh(p, 'lee anh', null); await press(p);
  const s = await said(p);
  ok(s.length === 1 && s[0].indexOf('Hey, Lee.') === 0 && s[0].indexOf('Anh') < 0, 'g10 a two word first name: only the first word is said, ' + JSON.stringify(s));
});
graded('g04')(async p => {
  await fresh(p, 'Marcus', null);
  for (let i = 0; i < 4; i++) { await press(p); if (i < 3) await press(p); }
  const s = await said(p), opener = await p.evaluate(() => SRC_OPEN);
  ok(s.filter(x => x.indexOf(opener) >= 0).length === 1 && s.length >= 4, 'g04 Chat pressed four times on one entry: the opener once, then short lines, ' + JSON.stringify(s));
});
/* a refused opener is owed, and is not counted as heard */
graded('g08')(async p => {
  await fresh(p, 'Oskar', null);
  const why0 = await p.evaluate(() => Object.assign({}, srcModelRouteSummary().voice));
  /* 20 December, claude/say-fail-fix: a 5xx is now asked once more,
     quietly (srcVoiceRetry, ui/storyui.js), so a single 500 is cured on the
     same press and is no longer a refusal at all. The case is a refused
     opener, so the stand-in answers with a refusal no second ask is made
     for, 403, which is counted as refused. Not 400: srcPeerVoiceRequest
     asks a 400 again in the frame style, a second request on one press. */
  await p.evaluate(() => { __voiceFail = 1; __voiceFailStatus = 403; });
  await press(p); await press(p); await press(p);
  const s = await said(p), opener = await p.evaluate(() => SRC_OPEN);
  const why = await p.evaluate(() => Object.assign({}, srcModelRouteSummary().voice));
  ok(s.length === 2 && s.every(x => x.indexOf('Hey, Oskar.') === 0), 'g08 the voice refused the opener: the next press greets again, by name, ' + JSON.stringify(s));
  ok((why.refused || 0) === (why0.refused || 0) + 1 && (why.played || 0) === (why0.played || 0) + 1, 'h02 and the product\'s own reason counter has one refusal and one played line for it, never two plays, ' + JSON.stringify({ before: why0, after: why }));
  await press(p); await press(p);
  const s2 = await said(p);
  ok(s2.length === 3 && s2[2].indexOf(opener) < 0, 'g08 and once it was heard it is not said again, ' + JSON.stringify(s2));
});
SECTIONS.h02 = null; // held inside g08 above, the same three presses; named so the graded list resolves
/* a welcome cut before a sound of it played is owed */
graded('i04')(async p => {
  await fresh(p, 'Sana', null);
  await p.evaluate(() => { __lat = 600; });
  await p.evaluate(() => stMic()); await p.waitForTimeout(60); await p.evaluate(() => stMic()); await p.waitForTimeout(800);
  const mid = await p.evaluate(() => ({ played: __played.length, opened: SRC_OPENED }));
  await p.evaluate(() => { __lat = 20; }); await press(p);
  const s = await said(p);
  ok(mid.played === 0 && !mid.opened && s.length === 2 && s[1].indexOf('Hey, Sana.') === 0, 'i04 the welcome cut before it played: nothing was heard, it is owed, and the next press greets, ' + JSON.stringify({ mid, said: s }));
});
graded('r01')(async p => {
  await fresh(p, 'Noor', null); await press(p);
  await say(p, 'I argued with my sister about money.');
  await p.evaluate(() => { stCommit(); }); await p.waitForTimeout(400);
  await p.evaluate(() => { __said.length = 0; if (ST_LISTEN) stMic(); }); await press(p);
  const s = await said(p);
  ok(s.length === 1 && s[0].indexOf('Hey') < 0, 'r01 an entry kept in the same sitting does not bring the hello back (25 December), ' + JSON.stringify(s));
});

/* ---- re-entry: once a page session, whatever the entry holds ---- */
graded('r06')(async (p, browser) => {
  const q = await open(browser, { first: 'Theo' });
  /* the words reach the entry the way a person puts them there, by voice,
     and reach the record through the draft's own debounce */
  await press(q); await say(q, 'I keep replaying the argument');
  await q.waitForFunction(() => CURP.story && CURP.story.draft && !STV.draftT, null, { timeout: 5000 }).catch(() => {});
  await q.reload({ waitUntil: 'load' }); await booted(q);
  await q.evaluate(() => { __voiceStub(); SRC_TAIL_MS = 90; setTab(TAB.STORY); render(); CURP.who = CURP.who || {}; CURP.who.first = 'Theo'; }); await q.waitForTimeout(300);
  const back = await q.evaluate(() => ({ text: ST_TEXT, first: (CURP.who || {}).first }));
  await press(q); await press(q); await press(q);
  const s = await said(q), opener = await q.evaluate(() => SRC_OPEN);
  ok(/I keep replaying the argument/.test(back.text), 'r06 the reload brought the draft back into the entry, the precondition, ' + JSON.stringify(back));
  /* 26 December: CQ first offers to keep what was being told (HUB_HELD, ui/hub.js), and greets on the next press */
  const held = await q.evaluate(() => HUB_HELD);
  ok(s.length === 2 && s[0] === held && s[1].indexOf('Hey, Theo.') === 0, 'r06 a reload is a new session: the told words are offered first, then one greeting, and no third line, ' + JSON.stringify(s));
  ok(!q.errs.length, 'r06 no page errors: ' + q.errs.join(' | '));
  await q.cx.close();
});

/* ---- interruption: speech, a press, and the crisis line ---- */
const replyPlaying = async (p, first, words) => {
  await fresh(p, first, null); await press(p);
  await p.evaluate(() => { __autoEnd = null; });
  await live(p); const n0 = await p.evaluate(() => __aud.length);
  await p.evaluate(t => __mic.say(t), words);
  await p.waitForFunction(n0 => __aud.length > n0, n0, { timeout: 8000 }).catch(() => {});
  return p.evaluate(() => { const a = __aud[__aud.length - 1]; return { playing: !!(a && !a.ended && !a.paused), safe: stSafe(), line: a && a.line }; });
};
const stopPlaying = p => p.evaluate(() => { __aud.forEach(a => __end(a)); __autoEnd = 60; });
graded('i10')(async p => {
  const at = await replyPlaying(p, 'Idris', 'My chest was tight when he shouted at me.');
  const rows0 = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'me').length);
  await p.evaluate(() => __mic.force('wait, that is not what I meant'));
  await p.waitForTimeout(200);
  const r = await p.evaluate(() => { const a = __aud[__aud.length - 1]; return { playing: !!(a && !a.ended && !a.paused), me: SRC_CHAT.filter(r => r.w === 'me').length, hush: ST_HUSH }; });
  ok(at.playing && !at.safe && r.playing && r.me === rows0 && r.hush, 'i10 speech over a playing reply is not heard and does not stop it, ' + JSON.stringify({ at, after: r, rows0 }));
  await stopPlaying(p);
});
graded('i07')(async p => {
  const at = await replyPlaying(p, 'Idris', 'My chest was tight when he shouted at me.');
  await p.evaluate(() => stMic()); await p.waitForTimeout(60);
  const r = await p.evaluate(() => { const a = __aud[__aud.length - 1]; return { paused: !!(a && a.paused), want: ST_WANT_LISTEN, listen: ST_LISTEN }; });
  await p.waitForTimeout(300);
  const back = await p.evaluate(() => __mic.live());
  ok(at.playing && !at.safe && r.paused && r.want && r.listen && back, 'i07 one press of Chat over a playing reply stops it and listening stays on, then the recording comes back, ' + JSON.stringify({ at, r, back }));
  await stopPlaying(p);
});
const crisisPlaying = p => replyPlaying(p, 'Priya', 'I want to die');
graded('i08')(async p => {
  const at = await crisisPlaying(p);
  const rows0 = await p.evaluate(() => SRC_CHAT.filter(r => r.w === 'me').length);
  await p.evaluate(() => __mic.force('no wait stop'));
  await p.waitForTimeout(200);
  const r = await p.evaluate(() => { const a = __aud[__aud.length - 1]; return { playing: !!(a && !a.ended && !a.paused), me: SRC_CHAT.filter(r => r.w === 'me').length }; });
  ok(at.playing && at.safe && r.playing && r.me === rows0, 'i08 the crisis line is playing and speech over it is not heard and does not stop it, ' + JSON.stringify({ at, after: r }));
  await stopPlaying(p);
});
graded('i06')(async p => {
  const at = await crisisPlaying(p);
  await p.evaluate(() => stMic()); await p.waitForTimeout(60);
  const r = await p.evaluate(() => { const a = __aud[__aud.length - 1]; return { playing: !!(a && !a.ended && !a.paused), want: ST_WANT_LISTEN, listen: ST_LISTEN }; });
  ok(at.playing && at.safe && r.playing && !r.want && !r.listen, 'i06 one press of Chat over the crisis line: the line plays on and listening turns off (CR-07, a seat decision), ' + JSON.stringify({ at, r }));
  await stopPlaying(p);
});
graded('i09')(async p => {
  const at = await crisisPlaying(p);
  await p.evaluate(() => stMic()); await p.waitForTimeout(60);
  await p.evaluate(() => stMic()); await p.waitForTimeout(60);
  const r = await p.evaluate(() => { const a = __aud[__aud.length - 1]; return { playing: !!(a && !a.ended && !a.paused), listen: ST_LISTEN }; });
  ok(at.playing && at.safe, 'i09 precondition: the crisis line was playing, ' + JSON.stringify(at));
  info('i09 UNRULED, measured: two presses of Chat over the crisis line ' + (r.playing ? 'leave it playing' : 'stop it') + ', listening ' + (r.listen ? 'on' : 'off') + '. Not held either way: the owner has not ruled whether a crisis line may be stopped.');
  await stopPlaying(p);
});

/* ---- heard: what was shown against what was played (G08) ---- */
graded('h01')(async p => {
  await fresh(p, 'Ravi', null); await press(p);
  for (const t of ['My chest was tight when he shouted.', 'Hello?', 'I wanted to say no, but I said yes.']) await say(p, t);
  const L = await p.evaluate(() => ({ played: __played.slice(), said: __said.slice(), back: SRC_BACK.slice(), open: SRC_OPEN }));
  const backLine = x => L.back.indexOf(x.t) >= 0;
  const shown = L.played.filter(x => !backLine(x));
  ok(L.played.length >= 3 && shown.some(x => x.t.indexOf(L.open) >= 0), 'h01 the ledger saw the opener and the replies play, ' + L.played.length + ' played ' + JSON.stringify([L.played.map(x => x.t), L.said]));
  /* no text on CQ's screen since 25 December, so the line is held against the talk's own row */
  const unmatched = shown.filter(x => x.t !== x.reply);
  ok(!unmatched.length, 'h01 every line that played, the opener included, is the talk row at that moment, word for word: ' + JSON.stringify(unmatched));
  const twice = L.played.filter((x, i) => i && x.t === L.played[i - 1].t);
  ok(!twice.length, 'h01 no line plays twice in a row: ' + JSON.stringify(twice));
  /* nothing in this flow supersedes a playing line, so this cannot fail on a
     build that skips the stop before a new element; i07 holds the cut path */
  const overlap = L.played.filter(x => x.others);
  ok(!overlap.length, 'h01 no line starts while another is still playing: ' + JSON.stringify(overlap));
  const unknown = L.played.filter(x => L.said.indexOf(x.t) < 0);
  ok(!unknown.length, 'h01 nothing plays that the voice was not asked for: ' + JSON.stringify(unknown));
});

(async () => {
  const cohort = JSON.parse(fs.readFileSync(COHORT, 'utf8'));
  const want = (cohort.graded || []).filter(g => g.gate === 'tests/cohortlive.js').map(g => g.id);
  const missing = want.filter(id => !(id in SECTIONS)), extra = Object.keys(SECTIONS).filter(id => want.indexOf(id) < 0);
  ok(!missing.length && !extra.length, 'every case the cohort grades here has a section, and no section grades a case the cohort does not list, ' + JSON.stringify({ graded: want.length, missing, extra }));

  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  require('./net.js').guardBrowser(browser);
  const p = await open(browser);
  const ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
  for (const id of want) {
    const fn = SECTIONS[id]; if (!fn || (ONLY.length && ONLY.indexOf(id) < 0)) continue;
    try { await fn(p, browser); }
    catch (e) { ok(false, id + ' threw: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' / ')); }
  }
  ok(!p.errs.length, 'no page errors across the shared page: ' + p.errs.join(' | '));
  await p.cx.close();
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
