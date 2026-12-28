#!/usr/bin/env node
/* ============================================================
   THE CONVERSATION, IN A REAL BROWSER. PLAN.md section C item 4, carried
   forward round of 28 October: the Journal is conversation only now, STV.chat
   is forced true and the Talk button that used to toggle it is gone (his
   words: "this needs to be a two-way conversation between me and the
   source"). What this file held about the toggle itself (Talk off on
   arrival, pressing it to swap the box for the line, pressing it again to
   swap back and keep what was typed) is gone with the button: there is
   nothing left to toggle, so nothing here presses one.
   NODE_PATH=/opt/node22/lib/node_modules node tests/srcchat.js
   SHOTS=dir  also writes the screenshots a person looks at

   What still holds, because none of it was ever about the toggle: that a
   reply really is appended to the one entry, on a line of its own, so the
   reading is the reading a single block of text would give; that the thread
   never asks the same why twice; that Move on still ends the asking; and
   that a committed conversation keeps exactly what the entry keeps, a kind
   and a seat per question and never a question's words.

   THE THREAD PRINTS EVERY TURN NOW, round of 29 October: see the ruling at
   srcThread in ui/storyui.js. The ring design held only the last Source AI
   turn to a question on screen and this file once held a known bad copy
   proving the probe would catch a build that printed every earlier one; a
   text window is read top to bottom like any other, so printing every turn
   is the rule now and that known bad copy is gone with the rule it tested.

   CHECKED AGAINST A KNOWN BAD COPY FIRST, the standing rule. A page whose
   send joins a reply with a space, where the first turn's "not" reaches
   into the next: the boundary check must fail on it. A gate that passes a
   broken page is not a gate.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
/* ?dev=1 meets the instrument and not the login sheet, as functional.js does */
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const SHOTS = process.env.SHOTS || '';

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
/* booted, and the opening sheet closed the way a person closes it, as
   functional.js's own booted does */
const booted = async p => {
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); }).catch(() => {});
  await p.waitForTimeout(120); };
/* TODAY'S WORDS, 26 and 27 December: with no written reply she says the whole sentence and then asks one open
   thing, so what was held as the line is held as the sentence word for word, with one of these behind it */
const OPEN_QS = ['What happened next?', 'What was that like?', 'What stays with you about it?', 'What was going on just before?',
  'How was it afterwards?', 'What made today the day?', 'What was on your mind then?', 'How do you feel about it now?',
  'What did it cost you?', 'What did you want instead?', 'Where did that one start?', 'What did you do with it?', 'Who pays for that?', 'What got in the way?', 'What is that protecting?',
  'What does leaving it give you?', 'Who put that one there?', 'What would be there if you had?', 'What is that for?', 'Who was that for?', 'Where did you learn that?', 'What were you keeping safe?',
  'Is that how you meant it to go?', 'What did you need then?'];
const asksOne = (line, want) => String(line).indexOf(want + ' ') === 0 && OPEN_QS.indexOf(String(line).slice(want.length + 1)) >= 0;
/* or the sentence alone, where no question belongs */
const says = (line, want) => line === want || asksOne(line, want);
const oneQ = q => (String(q).match(/\?/g) || []).length <= 1;
const shot = async (p, nm) => { if (SHOTS) { await p.mouse.move(1, 1); await p.waitForTimeout(1800); await p.screenshot({ path: path.join(SHOTS, nm) }); console.log('  shot  ' + nm); } };

/* THE STATE BEHIND THE CONVERSATION, NOT A THREAD ON SCREEN, 10 November.
   His words, repeated past counting and finally landed on the Dashboard
   too: "we don't need 2-way talk anymore... it's just the user's input."
   srcPaint (ui/storyui.js) still runs every turn exactly as it did, the
   same srcTurn, the same srcLog row, the same SRC_CHAT writes; only the
   markup changed, from a two sided thread to one div, .src-mine, holding
   the person's own words and nothing of Source AI's. THE SPOKEN REPLY DID
   NOT STOP THE SAME NIGHT, a real regression found and fixed 11 November:
   see the note above "ONE RECORDING, A WHOLE CONVERSATION" below. So
   rows/now/pastWords are rebuilt here from SRC_CHAT itself, the
   record every one of those features actually reads, rather than from a
   bubble this build no longer draws. box and pressed read for what is no
   longer there (#sttext, #sttalk): on arrival and through the whole run
   both must read absent, since the plain box and its toggle only exist
   during a crisis now, never in this file's own flow. THE REPLY LINE IS
   GONE TOO, round of 29 October: #stcin and #stcsend stood for typing a
   reply by hand, and voice is the only door a turn comes through now
   (srcTurnCommit, stMic in ui/storyui.js). mic reads for the one door
   that is left. */
const look = p => p.evaluate(() => {
  let lastSrc = -1; SRC_CHAT.forEach((r, i) => { if (r.w === 'src') lastSrc = i; });
  const rows = SRC_CHAT.map((r, i) => ({
    cls: r.w === 'me' ? 'src-tn-me' : (i === lastSrc ? 'src-tn-now' : 'src-tn-past'),
    say: r.w === 'me' ? ST_TEXT.slice(r.a, r.b) : r.q
  }));
  return {
    text: ST_TEXT,
    rows,
    now: rows.filter(r => r.cls === 'src-tn-now').length,
    pastWords: rows.filter(r => r.cls === 'src-tn-past').map(r => r.say.trim()).filter(Boolean),
    asks: SRC_CHAT.filter(r => r.key && r.key.indexOf('ask|') === 0).length,
    /* ROUND SK: every ask on the thread and whether it passes the ten
       checks of engine/qcheck.js, read in the page against the page's own
       entry and ledger, so the gate holds what is on screen and not a copy */
    askQs: SRC_CHAT.filter(r => r.key && r.key.indexOf('ask|') === 0).map(r => r.q),
    vet: SRC_VET ? { ok: SRC_VET.ok, q: SRC_VET.q, tried: SRC_VET.tried.length } : null,
    top: STR.heard && STR.heard.top ? { seat: STR.heard.top.seat, m: STR.heard.top.mentions, n: STR.heard.top.negated, rung: STR.heard.top.rung } : null,
    afraid: ((STR.heard && STR.heard.seats) || []).filter(s => s.words.indexOf('afraid') >= 0).map(s => ({ seat: s.seat, m: s.mentions, n: s.negated, rung: s.rung }))[0] || null,
    move: srcTurn(STR.heard, { typed: !!ST_TEXT.trim(), passed: SRC_PASSED }).move,
    box: !!document.getElementById('sttext'), mic: !!document.querySelector('.st-glow'),
    toggle: !!document.getElementById('sttalk'),
    /* NO TWO-WAY CHAT ON THE PAGE AT ALL, 10 November: sourceOnScreen reads
       for every shape Source AI's own voice used to draw (a bubble, a
       standing question, an earlier turn) and must always read zero now,
       in either view. mineText reads the one thing #stsrc holds instead,
       the person's own current words, with no bubble, no border and no
       fill (see .src-mine, atuned_src/shell/head.html). */
    sourceOnScreen: document.querySelectorAll('#stsrc .src-bub, #stsrc .src-tn, #stsrc .src-q, #stsrc .src-open, .src-th').length,
    /* .src-mine IS GONE, 16 November, his words: "There's a text field that
       should not be there. That should be deleted entirely." The words live
       in the one real box now, #sttext, which the Dashboard always carries;
       the hero view carries no box at rest and printed .src-mine only under
       display:none, so there the entry itself is what holds them. */
    mineText: (() => { const t = document.getElementById('sttext'); return t ? t.value : (ST_TEXT || null); })(),
    said: (document.getElementById('srcsay') || {}).textContent || ''
  };
});
/* THE DOOR THAT USED TO BE A BUTTON, 10 November. #srcpass never lands in
   the DOM any more (srcPaint's own markup is .src-mine alone, plus the
   crisis row on a safe turn): the two lines its onclick used to run are
   reproduced here exactly, against the live page's own current turn, so
   "press Move on" still means what it always meant and not a hand wave at
   SRC_PASSED. Saying the words still does the same thing too, tested on
   its own in "the person says what they want from the conversation" below. */
const movedOn = p => p.evaluate(() => {
  const turn = srcTurn(STR.heard, { typed: !!ST_TEXT.trim(), passed: SRC_PASSED });
  SRC_PASSED = true;
  SRC_LOG.forEach(r => { if (r.k === turn.why && r.seat === turn.seat) r.moved = true; });
  srcPaint();
});
/* A TURN NOW LANDS BY VOICE ONLY, round of 29 October. No real microphone
   here: a stand-in SpeechRecognition, the exact shape stMic reads a sentence
   off of. The mic is started once and left listening across every say() in
   a run, the way a real conversation runs one recording through many
   sentences, not a start and stop per word.

   THAT LAST SENTENCE WAS NOT TRUE UNTIL 31 OCTOBER, and the gate never knew.
   The stand-in installed only `if (!window.SpeechRecognition &&
   !window.webkitSpeechRecognition)`, and headless Chromium carries a real
   webkitSpeechRecognition, so the stand-in never installed: the real
   recogniser started, failed in the sandbox, set ST_LISTEN false, and every
   say() pressed Talk again. Every turn was a fresh recording with a fresh
   greeting, so a reply that was never spoken read as spoken, and a person
   talking through one recording, his whole complaint, was never run
   (reviews/source-ai-conversation-diagnosis-2026-10-31.md, "A harness defect
   found first"). It is installed before the page loads now, over both names,
   whatever the browser has.

   AND IT KEEPS A RECORDING'S RESULTS THE WAY CHROME DOES. The old stand-in
   handed every sentence over as result 0 of a list of one. Chrome's
   continuous recognition keeps every result of one recording at its own
   index, and resultIndex points at the first one that changed, which is
   what the page's guard against a resent sentence reads. A start is a new
   recording with an empty list; abort ends it with the error 'aborted' and
   then onend, as Chrome's does. again() is the resend the diagnosis
   measured as a risk: the same finals delivered a second time from index 0,
   with a new one after them. */
const MIC = () => {
  function FakeSR() { FakeSR.made.push(this); this.on = false; this.results = []; this.log = []; }
  FakeSR.made = [];
  FakeSR.prototype.start = function () {
    if (this.on) throw new Error('InvalidStateError: recognition has already started');
    this.on = true; this.results = []; this.log.push('start'); };
  FakeSR.prototype._end = function () { if (!this.on) return; this.on = false; const s = this; setTimeout(() => { if (s.onend) s.onend(); }, 0); };
  FakeSR.prototype.stop = function () { this.log.push('stop'); this._end(); };
  FakeSR.prototype.abort = function () { this.log.push('abort'); if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this._end(); };
  const fire = (r, from) => r.onresult({ resultIndex: from, results: Object.assign({ length: r.results.length }, r.results) });
  const fin = t => ({ 0: { transcript: t }, isFinal: true, length: 1 });
  const cur = () => FakeSR.made[FakeSR.made.length - 1];
  window.__mic = {
    FakeSR,
    live: () => !!(cur() && cur().on),
    say(t) { const r = cur(); if (!r || !r.on) return false; r.results.push(fin(t)); fire(r, r.results.length - 1); return true; },
    again(t) { const r = cur(); if (!r || !r.on) return false; r.results.push(fin(t)); fire(r, 0); return true; }
  };
  window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
};
const say = async (p, t) => {
  const r = await p.evaluate(async text => {
    if (!ST_LISTEN) stMic();
    /* while Source AI speaks the recording is held, see stHush in
       ui/storyui.js, so a person waits for the reply to finish, as here */
    for (let i = 0; i < 120 && !__mic.live(); i++) await new Promise(r => setTimeout(r, 25));
    return __mic.say(text);
  }, t);
  await p.waitForTimeout(250);
  return r;
};
/* how long her pause before this reply is held, so a check reads the voice after it was asked for */
const breath = () => { const u = srcLatestUserTurn(); return Math.max(SRC_BREATH_MS, u && u.beat ? u.beat.n * CQ_BEAT_MS : 0); };
/* every line the page asks the voice for, read off the request itself. The
   route is answered by net.js with a short silent sound, so this is the real
   authVoice path, never a stand-in for it. */
const VOICE = /\.workers\.dev\/v1\/voice\/synthesize/;
const listenVoice = p => { p.voice = []; p.on('request', r => {
  if (VOICE.test(r.url()) && r.method() === 'POST') { try { p.voice.push(JSON.parse(r.postData()).text); } catch (e) { p.voice.push('?'); } } });
  /* 19 December: a line already heard this visit plays from the kept audio
     (srcVoiceKeepGet, ui/storyui.js) and sends no request, so it is read
     where it is taken instead, in the same order */
  p.on('console', m => { const t = m.text(); if (t.indexOf('\u0001kept\u0001') === 0) p.voice.push(t.slice(6)); }); };
const KEPT = () => { addEventListener('load', () => { if (typeof srcVoiceKeepGet !== 'function') return; const get = srcVoiceKeepGet;
  window.srcVoiceKeepGet = function (t, s) { const b = get(t, s); if (b) console.log('\u0001kept\u0001' + t); return b; }; }); };

async function open(browser, w, h, opt, leadAsks) {
  const cx = await browser.newContext(Object.assign({ viewport: { width: w, height: h } }, opt || {}));
  await cx.addInitScript(MIC); await cx.addInitScript(KEPT);
  /* these are about the opener of somebody already asked their name (tests/cqname.js) */
  await cx.addInitScript(() => localStorage.setItem('source.cqname', '1'));
  const p = await cx.newPage();
  p.errs = []; p.on('pageerror', e => p.errs.push(String(e && e.message || e)));
  listenVoice(p);
  await p.goto(FILE, { waitUntil: 'load' }); await booted(p);
  /* RULING 262 IS HELD IN THIS FILE'S PAGES, 22 December (the same line tests/srcmodelpage.js draws). The owner
     paused that ruling for the MVP on 20 December, so the one switch, SRC_TALK_MODEL_ENABLED, ships on, and with it
     on a turn the sniffer would ask about is handed to the written reply (srcModelStartupEligible, srcPaint) and the
     device answers with a warm lead instead of its own checked ask. This file holds the device's own asks, the ten
     checks and the Move on and verdict rows, all written against the held ruling and still true of it, and it makes
     no model request, so it sets the switch false in the page before the first turn. Nothing is deleted: the model
     route and the shipped state are held by srcmodelpage's PAUSED section. */
  await p.evaluate(() => { SRC_TALK_MODEL_ENABLED = false; });
  /* ONE QUESTION AT A TIME, 22 December (the owner's ruling that CQ is curious and the model asks the questions, and
     commit 5953, where the device's own question steps aside after a reply that asked). The device's warm lead
     (SRC_WARM_ASK) ends on a question mark, so with it live every turn is a model-style question and the device's
     own checked ask can never fire: 13 of this file's checks were written for a device that asked after every
     reply. They now run against a model that STATES, which is the other half of the rule (the stand-in is the warm
     pool that does not ask, SRC_WARM_HEARD), and the one-at-a-time section below holds the question half. */
  if (!leadAsks) await p.evaluate(() => { SRC_WARM_ASK = SRC_WARM_HEARD.slice(); });
  await p.evaluate(() => { setTab(TAB.STORY); render(); });
  await p.waitForTimeout(500);
  p.cx = cx; return p;
}

/* R062 used to fire a whole batch of replay() calls into Promise.all at
   once, up to eight: eight concurrent contexts, each a full boot of the
   build, on a box already running whatever else this project has running
   at once (tools/gate-lock.sh's own measured ceiling is two full Chromium
   gates; a context here is lighter than a whole gate, but the eight-wide
   batch still crashed Chromium outright under real load, not a timeout, a
   crash). This caps how many of a batch's calls are ever in flight together,
   the same two-at-once ceiling gate-lock.sh already measured as safe, while
   every call still runs and the results still come back in the same order
   Promise.all would have given, so nothing reading the array by index below
   changes. */
async function pooled(limit, items, fn) {
  const out = new Array(items.length); let next = 0;
  async function worker() { for (;;) { const i = next++; if (i >= items.length) return; out[i] = await fn(items[i]); } }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

/* the conversation every check below walks: a negation that must not reach
   across a turn, a seat that comes back across turns until it is asked
   about, and an answer to that ask that must not raise a second one. The
   conversation is the Journal's only state now, so there is no toggle to
   press first; a is the state the moment the page opens. */
async function talk(p, nm) {
  const a = await look(p);
  if (nm) await shot(p, nm);
  await say(p, 'I did not sleep');
  await say(p, 'afraid all night.');
  const b = await look(p);
  await say(p, 'Still afraid when he called.');
  const c = await look(p);
  await say(p, 'I am afraid of what he says next.');
  const d = await look(p);
  return { a, b, c, d };
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
require('./net.js').guardBrowser(browser);

  console.log('\n=== known bad first: a send that joins with a space ===');
  {
    const p = await open(browser, 1600, 1000);
    await p.evaluate(() => {
      srcTurnCommit = function (v) {
        v = String(v || '').trim(); if (!v) return false;
        srcChatSync(); const base = ST_TEXT, a = base.length + (base ? 1 : 0);
        ST_TEXT = base + (base ? ' ' : '') + v; SRC_CHAT.push({ w: 'me', a: a, b: ST_TEXT.length, t: v });
        ST_PARSED = parseStory(ST_TEXT); stRefresh(); return true; }; });
    /* a finalised chunk calls srcTurnCommit by name, so this is the one it reaches */
    /* "I did not sleep" is a saying of its own since 24 December and keeps its no to itself, so the no here is one that reaches */
    await say(p, 'I was not'); await say(p, 'afraid all night.');
    const b = await look(p);
    ok(!(b.afraid && b.afraid.m === 1 && b.afraid.n === 0), 'the boundary check catches a space join: ' + JSON.stringify(b.afraid));
    await p.cx.close();
  }

  /* KNOWN BAD, round SK: a page whose ask skips the ten checks, srcAsk's own
     line straight to the screen. The checks above must fail on it. */
  console.log('\n=== known bad first: an ask that skips the question check ===');
  {
    const p = await open(browser, 1600, 1000);
    await p.evaluate(() => { srcAskVetted = function (turn, heard) { SRC_VET = null; return srcAsk(turn, heard && heard.top && heard.top.words); }; });
    const { c, d } = await talk(p);
    /* SINCE STAGE 5, 4 December, the unchecked ask no longer reaches the
       screen at all: the one door every marked line goes through (srcLineOk,
       ui/storyui.js) holds it at the pick, and the turn is answered by the
       next line that passes. So the mutant is caught one of two ways, and
       either is the check working: its ask is on screen and the ten points
       name it, as before, or the door held it and counted the hold. What
       may never happen is the bad ask on screen with nothing catching it. */
    const held = await p.evaluate(() => (typeof SRC_LINE_TALLY === 'object' ? SRC_LINE_TALLY.held : 0));
    const shown = d.askQs.some(q => /Why there|takes you back|bottom of it/.test(q));
    ok(!(c.vet && c.vet.ok) && (shown || held > 0),
      'the check catches an unchecked ask: ' + JSON.stringify({ askQs: d.askQs, heldAtTheDoor: held }));
    await p.cx.close();
  }

  console.log('\n=== the conversation at 1600 by 1000 ===');
  const p = await open(browser, 1600, 1000);
  const { a, b, c, d } = await talk(p, 'talk-1600-open.png');
  ok(!a.toggle && !a.box && a.mic, 'Record is there from the start, with no toggle and no write box to press instead of it');
  const open1 = await p.evaluate(() => srcOpen());
  ok(a.rows.length === 1 && a.now === 1 && a.rows[0].say.indexOf(open1) === 0, 'an empty entry opens on the opener, one row: ' + JSON.stringify(a.rows[0] && a.rows[0].say.slice(0, 60)));
  ok(b.text === 'I did not sleep\nafraid all night.', 'each reply is appended to the one entry on its own line: ' + JSON.stringify(b.text));
  ok(b.afraid && b.afraid.m === 1 && b.afraid.n === 0, 'the first turn\'s "not" stops at the turn: afraid heard once, not negated, ' + JSON.stringify(b.afraid));
  const alone = await p.evaluate(() => { const h = srcHear('afraid all night.', null).top; return h && { seat: h.seat, rung: h.rung }; });
  ok(alone && b.afraid && b.afraid.seat === alone.seat && b.afraid.rung === alone.rung, 'and it reads what the reply reads alone, ' + JSON.stringify(alone));
  ok(c.move === 'ask' && c.top.rung >= 7, 'the seat coming back across turns is asked about, rung ' + (c.top && c.top.rung));
  ok(c.said && c.rows.filter(x => x.cls === 'src-tn-now')[0].say.indexOf(c.said) === 0, 'the screen reader line carries the live turn: ' + JSON.stringify(c.said.slice(0, 70)));
  ok(d.now === 1 && d.pastWords.length > 0 && d.pastWords.every(Boolean), 'a text window, not a ring: every earlier Source AI turn still reads in full, ' + d.pastWords.length + ' with words');
  /* ROUND SK. This read d.asks === 1, "an answer to the ask does not ask
     the same why again", which held while the ask could only ever be the
     same why rewritten in place. Every ask now goes through the ten checks
     (srcAskVetted, ui/storyui.js), and a question the person has replied
     under counts as asked, so the turn after an answer is a new question.
     What the old line protected still holds, harder: no question twice. */
  const qOf = x => x.slice(x.lastIndexOf('. ') + 2);
  ok(d.asks >= 1 && new Set(d.askQs.map(qOf)).size === d.askQs.length, 'an answer to the ask is never followed by the same question again: ' + JSON.stringify(d.askQs));
  const firstAsk = c.rows.filter(x => x.cls === 'src-tn-now')[0].say;
  ok(d.askQs[0] && firstAsk.indexOf(d.askQs[0]) === 0, 'and the question the person answered is not rewritten under their answer: ' + JSON.stringify([firstAsk.slice(0, 50), d.askQs[0] && d.askQs[0].slice(0, 50)]));
  ok(c.vet && c.vet.ok && c.rows.filter(x => x.cls === 'src-tn-now')[0].say.indexOf(c.vet.q) === 0,
    'the ask on screen is the one that passed the ten checks: ' + JSON.stringify(c.vet));
  ok(d.askQs.every(q => !/Why there|takes you back|bottom of it/.test(q)), 'and no ask on the thread is a why: ' + JSON.stringify(d.askQs));
  const fams = await p.evaluate(() => SRC_CHAT.filter(r => r.key && r.key.indexOf('ask|') === 0).map(r => qcFamilyOf(r.q)));
  ok(fams.every((f, i) => i === 0 || f !== fams[i - 1]), 'two asks in a row are never the same family, section 22: ' + JSON.stringify(fams));
  ok(d.askQs.slice(1).every(q => q.indexOf('You wrote') < 0), 'and the mirror is said once a seat, the next ask is the question alone: ' + JSON.stringify(d.askQs));
  const reVet = await p.evaluate(() => SRC_CHAT.filter(r => r.key && r.key.indexOf('ask|') === 0).map(r =>
    srcVet({ q: r.q, family: 'probe', target: STR.heard.top.seat }, { text: ST_TEXT, ledger: srcLedgerNow() }).fails.filter(f => [1, 2, 3, 4, 5, 6, 7].indexOf(f.n) >= 0).map(f => f.n)));
  ok(reVet.every(f => !f.length), 'every ask on the thread still passes points one to seven against the whole entry: ' + JSON.stringify(reVet));
  const me = d.rows.filter(x => x.cls === 'src-tn-me').map(x => x.say);
  ok(me.join('|') === 'I did not sleep|afraid all night.|Still afraid when he called.|I am afraid of what he says next.', 'every reply stands in the thread in the person\'s words');
  ok(d.sourceOnScreen === 0, 'no two-way chat on screen: not a bubble, not a thread, not a standing question, ' + d.sourceOnScreen + ' found');
  ok(d.mineText && d.mineText.indexOf('I am afraid of what he says next.') >= 0, 'the person\'s own last words are what stands on screen, and nothing of Source AI\'s: ' + JSON.stringify(d.mineText));
  await shot(p, 'talk-1600-ask.png');

  /* move on, and a reply after it */
  await movedOn(p);
  const e = await look(p);
  ok(e.move === 'pass' && e.rows.filter(x => x.cls === 'src-tn-now')[0].say.indexOf('Sure, let’s move on.') === 0, 'Move on says "Sure, let’s move on." and the ask folds to its ring');
  await say(p, 'Afraid, afraid, afraid.');
  const f = await look(p);
  /* 31 October. This read "after Move on it says nothing more, however much
     more it hears", and held the thread to the same number of Source AI
     rows, which was the silence he met: a person who moved on and kept
     talking got no reply at all. The ruling it protected is srcTurn's own,
     engine/sourceai.js: after Move on it "asks nothing more in this entry,
     however much more it hears". Asks, not says. So the turn is answered,
     once, and the answer is not a question. */
  const fNew = f.rows.filter(x => x.cls !== 'src-tn-me').slice(e.rows.filter(x => x.cls !== 'src-tn-me').length);
  ok(f.move === 'pass' && fNew.length === 1 && fNew[0].say.indexOf('?') < 0,
    'after Move on it asks nothing more, however much more it hears, and the turn is still answered: ' + JSON.stringify(fNew));
  await shot(p, 'talk-1600-pass.png');
  if (SHOTS) {
    /* the light lighting, through its own button, the way tools/shots.js takes it */
    await p.evaluate(() => { const b = [...document.querySelectorAll('#themes button')].find(x => /snow/i.test(x.getAttribute('aria-label') || x.textContent)); if (b) b.click(); });
    await shot(p, 'talk-1600-pass-snow.png');
    await p.evaluate(() => { const b = [...document.querySelectorAll('#themes button')].find(x => /dark/i.test(x.getAttribute('aria-label') || x.textContent)); if (b) b.click(); });
  }

  /* commit, the moment after the last sentence lands. There is no reply
     left sitting unsent any more, round of 29 October: a spoken sentence
     is already a turn in ST_TEXT the instant it finalises (srcTurnCommit),
     so Commit here finishes an entry that already carries every word. */
  await say(p, 'Then I left.');
  const parity = await p.evaluate(() => srcAsked(SRC_LOG, ST_TEXT.length));
  /* Commit is on Reflect since 4 December: the Story tab carries none */
  await p.evaluate(() => setTab(TAB.REFLECT)); await p.waitForTimeout(300);
  await p.click('#stapply'); await p.waitForTimeout(600);
  const g = await p.evaluate(() => { const es = CURP.story.entries, x = es[es.length - 1];
    return { x, keys: Object.keys(x).sort(), chat: SRC_CHAT.length, text: ST_TEXT, json: JSON.stringify(CURP) }; });
  ok(g.x.text === 'I did not sleep\nafraid all night.\nStill afraid when he called.\nI am afraid of what he says next.\nAfraid, afraid, afraid.\nThen I left.',
    'Commit sends the reply still in the line, and the entry is the whole conversation\'s own words: ' + JSON.stringify(g.x.text.slice(-24)));
  ok(g.keys.join(',') === 'asked,bands,imprints,lex,moved,t,text', 'the entry keeps exactly what a box entry keeps: ' + g.keys.join(','));
  ok(JSON.stringify(g.x.asked) === JSON.stringify(parity) && g.x.asked.every(q => Object.keys(q).sort().join(',') === 'a,k,seat'),
    'what Source AI asked is a kind, a seat and what the person did, and nothing else: ' + JSON.stringify(g.x.asked));
  ok(!/You wrote|It lands|Cool\.|Sure, we can move on|Sure, let’s move on|What are we writing|Why there/.test(g.json), 'no line Source AI said is anywhere on the record');
  ok(g.chat === 1 && g.text === '', 'the thread goes with the entry: one row, the opener, on the next');

  /* the same entry written straight into ST_TEXT asks the same thing and
     keeps the same, which is the point of the gate and nothing about the
     toggle: asked is read off the finished text, not off how many turns
     the conversation took to reach it. The plain box only renders during a
     crisis now (crisisTalk, ui/crisis.js), so this reaches it the same way
     a crisis does, through crisisTalk itself: setting STV.chat alone draws no
     box since CQ's screen went bare on 25 December. */
  {
    const q = await open(browser, 1600, 1000);
    await q.evaluate(() => { setTab(TAB.STORY); crisisTalk(); });
    await q.waitForTimeout(200);
    await q.fill('#sttext', g.x.text.split('\nThen I left.')[0].split('\nAfraid, afraid')[0]);
    await q.waitForTimeout(300);
    await movedOn(q);
    await q.fill('#sttext', g.x.text); await q.waitForTimeout(300);
    await q.click('#stapply'); await q.waitForTimeout(600);
    const box = await q.evaluate(() => { const es = CURP.story.entries; return es[es.length - 1].asked; });
    ok(JSON.stringify(box) === JSON.stringify(g.x.asked), 'the same words written straight into the entry keep the same asked: ' + JSON.stringify(box));
    ok(!q.errs.length, 'no page errors in that run: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  /* THE TOGGLE ROUND TRIP IS GONE WITH THE TOGGLE, round of 28 October. This
     used to hold that pressing Talk off put the thread's words back in the
     plain box, that text added there became the next turn, and that editing
     an earlier turn in the box restarted the thread from the entry. None of
     that has a door any more: there is one box, the reply line, and it is
     never swapped for another. */
  ok(!p.errs.length, 'no page errors at 1600: ' + p.errs.join(' | '));
  await p.cx.close();

  /* ONE QUESTION AT A TIME, 22 December: the owner ruled that CQ is curious and the model asks the questions, and
     that the app never asks two in a row, so the device's own checked ask steps aside after a reply that asked
     (commit 5953). Held three ways, the model off and its question played by a Source AI row put on the thread
     before each turn: after a model QUESTION the reply to the turn asks nothing and is no device ask; after a
     model STATEMENT the device ask still fires on some turn; and with the device's own warm leads live (they ask)
     no two Source AI rows in a row both end on a question mark. */
  console.log('\n=== one question at a time: the device ask after a question and after a statement ===');
  const turns = ['I was afraid all night.', 'Still afraid when he called.', 'I am afraid of what he says next.', 'Afraid again at work.', 'It hit me at the door.'];
  for (const model of ['What was that like for you?', 'That sounds heavy.', null]) {
    const q = await open(browser, 1600, 1000, null, model === null);
    const seen = [];
    for (const t of turns) {
      if (model) await q.evaluate(m => { SRC_CHAT.push({ w: 'src', q: m, key: 'model|x' }); }, model);
      const n = await q.evaluate(() => SRC_CHAT.length);
      await q.evaluate(t => srcTurnCommit(t), t); await q.waitForTimeout(80);
      seen.push(await q.evaluate(n => SRC_CHAT.slice(n).filter(r => r.w === 'src').map(r => ({ q: r.q || '', ask: /^ask\|/.test(r.key || '') })), n));
    }
    if (model === null) {
      const rows = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => ({ q: r.q || '', ask: /^ask\|/.test(r.key || '') })));
      const twice = rows.filter((r, i) => !oneQ(r.q) || i && r.ask && rows[i - 1].ask);
      ok(!twice.length, 'with the warm leads asking, one question a reply and never her sniffer question twice running: ' + JSON.stringify(twice));
    } else if (/\?/.test(model)) {
      /* "You said X. Release it?" is the offer of 24 December, made once a talk after two answered questions */
      const offers = seen.flat().filter(r => /^You said \u201c[^\u201d]+\u201d Release it\?$/.test(r.q));
      ok(offers.length <= 1, 'a release is offered at most once in the talk: ' + JSON.stringify(offers));
      /* 26 December: never left hanging, so the reply may ask; 22 December holds, one question and never her own
         sniffer question on top of the model's */
      const bad = seen.flat().filter(r => offers.indexOf(r) < 0 && (r.ask || !oneQ(r.q)));
      ok(!bad.length, 'after a model question the reply asks one thing at most and is not a device ask: ' + JSON.stringify(bad));
    } else {
      ok(seen.flat().some(r => r.ask), 'after a model statement the device question still can fire: ' + JSON.stringify(seen.flat()));
    }
    await q.cx.close();
  }

  /* ROUND SK, REPRODUCED FIRST: one seat talked about long enough runs every
     family question once, and the turn after that drew an empty bubble. It
     says the document's Space, "Keep writing.", and never nothing. */
  console.log('\n=== a long conversation about one seat ===');
  {
    const q = await open(browser, 1600, 1000);
    /* TALKED UNTIL THE QUESTIONS RUN OUT, NOT FOR A COUNTED NUMBER OF TURNS,
       4 December. This said fourteen fixed turns, which was "long enough"
       only at the rate the ask move used to run, one question every turn
       from the second, so the Space landed on turn nine. srcAskStepsAside
       (ui/storyui.js) asks one turn in two at most, the fix for "two
       questions in a row", so the same family runs out later: measured on
       the same fourteen turns, the seventh question was the last row and
       the Space came on turn sixteen, with every turn after it listened to.
       The rule held is unchanged. Only the length is read off the run now,
       the way a count is read and never typed: the person keeps talking
       until the Space has been said, then three turns more to hold that
       nothing after it asks. The bound is only there so a build that never
       says the Space fails here instead of hanging; a working one is
       nowhere near it. */
    const place = ['all night', 'still', 'of him', 'again', 'so much', 'today', 'now', 'at work', 'at home', 'in bed', 'when he called',
      'all day', 'tonight', 'always', 'at the door', 'in the car', 'on the phone', 'at dinner', 'in the morning', 'at the shop'];
    const space = await q.evaluate(() => SRC_SPACE);
    let after = -1;
    for (let i = 0; i < 3 * place.length && after < 3; i++) {
      const t = (i ? 'afraid ' : 'I was afraid ') + place[i % place.length] + (i >= place.length ? ' ' + (i / place.length | 0) : '') + '.';
      await q.evaluate(t => srcTurnCommit(t), t); await q.waitForTimeout(60);
      if (after >= 0) after++;
      else if (await q.evaluate(s => SRC_CHAT.some(r => r.w === 'src' && r.q === s), space)) after = 0;
    }
    const rows = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => r.q));
    ok(rows.every(r => String(r || '').trim()), 'no Source AI turn is ever empty: ' + JSON.stringify(rows.map(r => String(r).slice(-30))));
    /* 31 October. This read the last row as the Space, which held only
       because every turn after the first "Keep writing." carried its key
       and redrew that one bubble: four turns, one reply. Each turn is
       answered now, so the Space is said once the questions have run and
       every turn after it is listened to, never asked, and never with the
       line just said. */
    /* the Space is read off the page since 17 November, when its words
       changed from "Keep writing." in the tone pass, so a reword cannot
       leave this check holding a line the product no longer says */
    /* by the ask move's own row, not by the words: the warm "I'm here." says the same words (22 December) */
    const spaceAt = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').findIndex(r => r.q === SRC_SPACE && /^ask\|/.test(r.key || '')));
    const sp = spaceAt;
    ok(sp > 0 && rows.slice(sp).every(r => r.indexOf('?') < 0) && rows.every((r, i) => i === 0 || r !== rows[i - 1]),
      'and when every question has been asked it says the document\'s Space, then listens, asking nothing: ' + JSON.stringify(rows.slice(sp)));
    ok(!q.errs.length, 'no page errors in that run: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  /* ROUND SK, the seam package's VENT, MOVE_ON and CORRECT, said and not
     pressed. Its own vectors: "I just want to vent", "I don't want to talk
     about it anymore", "No, that interpretation doesn't fit me". Before
     this, each was read as more story and the next question came. */
  console.log('\n=== the person says what they want from the conversation ===');
  {
    const row = q => q.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src'); return r[r.length - 1]; });
    const asking = async (q) => { for (const t of ['I was afraid all night.', 'Still afraid.']) { await q.evaluate(t => srcTurnCommit(t), t); await q.waitForTimeout(80); } };
    let q = await open(browser, 1600, 1000);
    await asking(q); const was = await row(q);
    await q.evaluate(t => srcTurnCommit(t), "No, that interpretation doesn't fit me"); await q.waitForTimeout(120);
    const st = await q.evaluate(() => ({ v: SRC_VERDICTS, s: srcLedgerNow().claims.root && srcLedgerNow().claims.root.state }));
    await q.evaluate(t => srcTurnCommit(t), 'afraid again'); await q.waitForTimeout(120);
    const after = await row(q);
    ok(/^ask\|/.test(was.key) && st.s === 'rejected', 'a no said in words lands as a no on the seat it was asking about: ' + JSON.stringify(st));
    ok(!/^ask\|root/.test(after.key), 'and that seat is not asked about again, however often it comes back: ' + JSON.stringify(after.q));
    await q.cx.close();
    q = await open(browser, 1600, 1000);
    await asking(q);
    await q.evaluate(t => srcTurnCommit(t), "I don't want to talk about it anymore"); await q.waitForTimeout(120);
    const mv = await q.evaluate(() => ({ passed: SRC_PASSED, last: SRC_CHAT.filter(x => x.w === 'src').pop().q, log: SRC_LOG.map(r => r.moved) }));
    ok(mv.passed && mv.last === 'Sure, let’s move on.' && mv.log.some(Boolean), 'asking to stop in words is Move on: "Cool.", and the entry keeps that the person moved on, ' + JSON.stringify(mv));
    await q.cx.close();
    q = await open(browser, 1600, 1000);
    await q.evaluate(t => srcTurnCommit(t), 'I just want to vent'); await q.waitForTimeout(80);
    await asking(q);
    const vn = await q.evaluate(() => ({ rows: SRC_CHAT.filter(x => x.w === 'src').map(x => x.q), open: srcOpen(), line: SRC_LISTENING }));
    /* 31 October. This held every row after the opener to "I'm listening.",
       and passed because only one such row was ever drawn: the two turns
       after it carried the key vent and were the same bubble updated in
       place, silence for each. Every turn is answered now, and the rule
       that matters is the package's: listened to, nothing asked. */
    ok(vn.rows.length === 4 && vn.rows[0] === vn.open && vn.rows[1] === vn.line && vn.rows.slice(1).every(x => x.indexOf('?') < 0),
      'asking to vent is listened to and asked nothing, even when a seat comes back, a turn answered each time: ' + JSON.stringify(vn.rows));
    ok(!q.errs.length, 'no page errors in those runs: ' + q.errs.join(' | '));
    await q.cx.close();
    /* 13 November, TASKS.md SK2, the package's "If caller says 'what do you
       mean,' restate softly". Reproduced on the build before this: after
       "What did you do?", "What do you mean?" was answered with a different
       family question, "What happens next?". Checked against that build
       before it was added: the first two of these fail there. */
    q = await open(browser, 1600, 1000);
    await asking(q); const asked = await row(q);
    await q.evaluate(t => srcTurnCommit(t), 'What do you mean?'); await q.waitForTimeout(120);
    const cl = await q.evaluate(() => ({ r: SRC_CHAT.filter(x => x.w === 'src').pop(), line: 'What part keeps coming back for you?' }));
    ok(/^ask\|/.test(asked.key) && cl.r.q === cl.line && cl.r.key === 'act|clarify',
      '"what do you mean" after a question is answered with the package\'s soft restate, not the next question: ' + JSON.stringify([asked.q, cl.r.q]));
    await q.evaluate(t => srcTurnCommit(t), 'The part where he left.'); await q.waitForTimeout(120);
    await q.evaluate(t => srcTurnCommit(t), 'What do you mean?'); await q.waitForTimeout(120);
    const c2 = await q.evaluate(() => SRC_CHAT.filter(x => x.w === 'src').map(x => x.q));
    ok(c2.filter(x => x === cl.line).length === 1 && c2[c2.length - 1].indexOf('?') < 0,
      'asked again, it is not given the same restate twice, and says what Source AI does, asking nothing: ' + JSON.stringify(c2.slice(-3)));
    ok(!q.errs.length, 'no page errors in that run: ' + q.errs.join(' | '));
    await q.cx.close();
    q = await open(browser, 1600, 1000);
    await q.evaluate(t => srcTurnCommit(t), 'What do you mean?'); await q.waitForTimeout(120);
    await q.evaluate(t => srcTurnCommit(t), 'I just want to vent'); await q.waitForTimeout(80);
    await q.evaluate(t => srcTurnCommit(t), 'What do you mean?'); await q.waitForTimeout(120);
    const c3 = await q.evaluate(() => ({ rows: SRC_CHAT.filter(x => x.w === 'src').map(x => x.q), line: 'What part keeps coming back for you?' }));
    ok(c3.rows.length === 4 && c3.rows.slice(1).every(x => x !== c3.line && x.indexOf('?') < 0),
      'with nothing of theirs said back yet, or while venting, it says what Source AI does and asks nothing: ' + JSON.stringify(c3.rows));
    ok(!q.errs.length, 'no page errors in that run: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  /* ============================================================
     ONE RECORDING, A WHOLE CONVERSATION, 31 October. His session: "can you
     hear me" twice, and nothing back either time. The diagnosis
     (reviews/source-ai-conversation-diagnosis-2026-10-31.md) reproduced it
     with the stand-in above and found three causes: srcChatNote updated
     the last bubble in place whenever the new reply carried the same key,
     so a second turn of the same kind drew nothing; the voice spoke only
     the greeting; and nothing that was not a feeling word had a reply of
     its own. Each transcript it took is run here, through the one door a
     spoken sentence takes, and held to two things: every turn the person
     says gets exactly one new Source AI turn, and no Source AI turn is
     word for word the one before it.

     THE THIRD THING THIS BLOCK USED TO HOLD, "every new one is sent to the
     voice in its own words," stopped being true on purpose on 11 November
     (the per-turn speak call read every templated reply aloud even after
     the 10 November ruling took it off the screen, found by the Source AI
     round's own team diagnosis, and was removed) and IS TRUE AGAIN, 13
     November, his words: "it needs to do speech to speech, text to
     speech. It needs to do them all." The call is back (storyui.js,
     srcPaint), gated on the same fresh signal srcChatNote already gives
     this block's own one-new-turn check, so every new Source AI turn is
     now sent to the voice the same way it lands on the record, checked
     below against q.voice directly rather than just its count. The
     greeting and the crisis safety line (3 November, unchanged, scoped to
     itself alone, see "Source AI's own voice is never heard as his next
     turn" below) are still the two lines spoken outside a turn.
     ============================================================ */
  const srcRows = p => p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => r.q));
  /* "shown" was the thread's own row count; the thread is gone, so this
     reads the one record every turn still lands in, the same one srcRows
     reads, which is what "shown" always stood for once the actual bubble
     stopped being the point of the check. */
  const shown = p => p.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').length);
  /* says each line, and reads after each one what came back, on the record
     Source AI keeps and speaks, never on screen any more */
  const run = async (p, lines) => {
    const out = [];
    for (const t of lines) {
      /* words said before a reply is heard join the turn before them (srcTurnMore), so each turn waits until it was */
      await p.waitForFunction(() => !SRC_VOICE.pendingPeer && !SRC_VOICE.heldPeer || performance.now() - SRC_VOICE.askedAt > 1600, null, { timeout: 8000 }).catch(() => {});
      const a = await srcRows(p), sa = await shown(p);
      const heard = await say(p, t);
      /* her voice takes a breath before answering something heavy, one to three beats (engine/cqbeat.js), so wait it out */
      await p.waitForTimeout(await p.evaluate(breath));
      const b = await srcRows(p), sb = await shown(p);
      out.push({ t, heard, added: b.length - a.length, onScreen: sb - sa, rows: b.slice(a.length) });
    }
    return out;
  };
  const oneEach = out => out.every(x => x.heard && x.added === 1 && x.onScreen === 1);
  const noRepeat = rows => rows.every((r, i) => i === 0 || r !== rows[i - 1]);
  const brief = out => JSON.stringify(out.map(x => [x.t, x.added, x.rows.map(r => String(r).slice(0, 48))]));
  const TR = {
    hear: ['Can you hear me?', 'Can you hear me?', 'Hello?'],
    hi: ['Hi.', 'How are you?', 'What is this?', 'Are you there?'],
    wife: ['I had a fight with my wife this morning and I felt sick about it all day.', 'She said I never listen and I just shut down.',
      'My chest got tight and I could not breathe properly.', 'I keep replaying it and I feel ashamed.', 'I am still ashamed tonight and I cannot sleep.'],
    yeah: ['I am angry at myself.', 'I am angry, really angry.', 'Yeah.', 'Yeah.'],
    vent: ['I am furious and humiliated, I am so angry.', 'I am still angry.', 'I just want to vent.', 'I am angry again.', 'I am angry again.'],
    shift: ['I am so afraid, I am afraid of losing my job.', 'Can we talk about something else?',
      'My brother has not called me in months and I feel abandoned.', 'I feel so abandoned and alone.'],
    instead: ['I am afraid of losing my job.', 'I am so afraid, my boss keeps cutting my hours.', 'Anyway, I want to talk about my brother instead.',
      'He has not called me in months and I feel abandoned.', 'I feel so abandoned and alone.']
  };

  /* KNOWN BAD FIRST. The page's own srcChatNote as it stood before this
     change, put back: same key as the last bubble, update it in place and
     add nothing. The one row per turn check must fail on it, or it is not
     a check. */
  console.log('\n=== known bad first: a reply with the same key updates the last bubble in place ===');
  {
    const q = await open(browser, 1600, 1000);
    await q.evaluate(() => { srcChatNote = function (cur) {
      var li = -1, after = false;
      SRC_CHAT.forEach(function (r, i) { if (r.w === 'src') { li = i; after = false; } else if (li >= 0) after = true; });
      var L = li >= 0 ? SRC_CHAT[li] : null;
      if (L && L.key === cur.key) { L.q = cur.q; L.mv = cur.mv; L.rg = cur.rg; L.bd = cur.bd; return; }
      if (L && !after && /^(open|q|say)\|/.test(L.key)) { SRC_CHAT[li] = cur; return; }
      SRC_CHAT.push(cur); }; });
    const out = await run(q, TR.hear);
    ok(!oneEach(out), 'the one row per turn check catches the in-place update: ' + brief(out));
    await q.cx.close();
  }

  console.log('\n=== one recording through his own conversation: "can you hear me", twice ===');
  {
    const q = await open(browser, 1600, 1000);
    const out = await run(q, TR.hear);
    const inst = await q.evaluate(() => ({ fake: ST_REC instanceof __mic.FakeSR, made: __mic.FakeSR.made.length, greet: srcOpen() }));
    ok(inst.fake && inst.made === 1, 'the stand-in microphone is the one recording, installed over what headless Chromium carries: ' + JSON.stringify(inst));
    ok(oneEach(out), 'every turn he says gets exactly one new Source AI turn, on the record and on the screen: ' + brief(out));
    const rows = await srcRows(q);
    ok(noRepeat(rows), 'and no Source AI turn is word for word the one before it: ' + JSON.stringify(rows));
    ok(out.every(x => x.rows.every(r => !/Nothing placed yet/.test(r))), 'a check that it can hear him is answered as one, never with the instrument\'s status line: ' + brief(out));
    ok(/hear you/i.test(out[0].rows[0] || '') && /hear you/i.test(out[1].rows[0] || ''), 'and both "can you hear me" turns are told it hears him: ' + JSON.stringify([out[0].rows[0], out[1].rows[0]]));
    await q.waitForTimeout(300);
    ok(q.voice[0] === inst.greet, 'Talk greets out loud with the opener and nothing else: ' + JSON.stringify(q.voice[0]));
    /* SPOKEN AGAIN, 13 November: see this block's own header. One voice
       line per turn, in order, after the greeting, each exactly the line
       that landed on the record for it, read off out itself rather than
       a count typed here. */
    ok(q.voice.length === TR.hear.length + 1, 'the greeting plus one reply spoken per turn: ' + JSON.stringify(q.voice));
    ok(JSON.stringify(q.voice.slice(1)) === JSON.stringify(out.flatMap(x => x.rows)),
      'and each one is the line that actually landed on the record for its turn, in order: ' + JSON.stringify({ voice: q.voice.slice(1), rows: out.flatMap(x => x.rows) }));
    ok(!q.errs.length, 'no page errors in that run: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  console.log('\n=== the diagnosis\'s other transcripts, each through one recording ===');
  for (const k of ['hi', 'wife', 'yeah', 'vent']) {
    const q = await open(browser, 1600, 1000);
    /* a yes to "Release it?" goes on to the release and is no turn of the talk (tests/hubloop.js) */
    if (k === 'yeah') await q.evaluate(() => { srcReleaseOffer = () => null; });
    const out = await run(q, TR[k]);
    const rows = await srcRows(q);
    ok(oneEach(out) && noRepeat(rows), k + ': one new Source AI turn a turn, never the one before it again: ' + brief(out));
    await q.waitForTimeout(300);
    ok(q.voice.length === TR[k].length + 1, k + ': the greeting plus one reply spoken per turn: ' + q.voice.length + ' voice lines');
    ok(JSON.stringify(q.voice.slice(1)) === JSON.stringify(out.flatMap(x => x.rows)),
      k + ': and each one is the line that actually landed on the record for its turn, in order');
    if (k === 'hi') ok(out.every(x => x.rows.every(r => !/Nothing placed yet/.test(r))), 'hi: a greeting, a question to Source AI and a check are each answered, never with the status line: ' + brief(out));
    if (k === 'vent') ok(out.slice(2).every(x => x.rows.every(r => r.indexOf('?') < 0)), 'vent: once he asks to vent, every turn is listened to and nothing is asked: ' + brief(out));
    ok(!q.errs.length, k + ': no page errors: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  console.log('\n=== a change of subject is followed, not filed as stop ===');
  for (const k of ['shift', 'instead']) {
    const q = await open(browser, 1600, 1000);
    const out = await run(q, TR[k]);
    const at = TR[k].findIndex(t => /something else|instead/.test(t));
    const st = await q.evaluate(() => { const L = srcLedgerNow(), r = SRC_CHAT.filter(x => x.w === 'src').pop();
      const m = {}; Object.keys(L.claims).forEach(k => { m[k] = L.claims[k].mentions; });
      return { passed: SRC_PASSED, thread: L.thread, mentions: m, key: r.key, target: SRC_VET && SRC_VET.cand && SRC_VET.cand.target }; });
    const after = out.slice(at + 1).map(x => x.rows.join(' '));
    ok(oneEach(out), k + ': every turn gets one new Source AI turn, the change of subject and everything after it: ' + brief(out));
    ok(!st.passed, k + ': asking to change the subject is not Move on, asking goes on: ' + JSON.stringify(st));
    ok(after.every(r => !/afraid/i.test(r)), k + ': nothing after it says the old subject back: ' + JSON.stringify(after));
    ok(st.thread && st.thread !== 'root' && !st.mentions.root, k + ': and Source AI is on the new subject, the old seat set down: ' + JSON.stringify(st));
    ok(!/^ask\|root/.test(st.key) && (!st.target || st.target !== 'root'), k + ': it never goes back to asking about the old seat: ' + JSON.stringify(st));
    ok(!q.errs.length, k + ': no page errors: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  console.log('\n=== Move on said in words, then more talking ===');
  {
    const q = await open(browser, 1600, 1000);
    const out = await run(q, ['I was afraid all night.', 'Still afraid.', 'No more questions.', 'Afraid, afraid, afraid.', 'I am still afraid.']);
    const st = await q.evaluate(() => ({ passed: SRC_PASSED, move: srcTurn(STR.heard, { typed: true, passed: SRC_PASSED }).move }));
    ok(oneEach(out) && st.passed && st.move === 'pass', 'after Move on every turn still gets one Source AI turn: ' + brief(out));
    ok(out[2].rows[0] === 'Sure, let’s move on.' && out.slice(3).every(x => x.rows.every(r => r.indexOf('?') < 0 && r !== 'Sure, let’s move on.')),
      'it says "Cool." once, and after that it listens and asks nothing: ' + brief(out));
    await q.cx.close();
    /* a turn that is only talk after Move on, then more story: "Cool." and
       its note are still said once, never a second time after the talk */
    const r = await open(browser, 1600, 1000);
    const o2 = await run(r, ['I was afraid all night.', 'Still afraid.', 'No more questions.', 'Can you hear me?', 'Afraid again.']);
    const notes = await r.evaluate(() => [...document.querySelectorAll('#stsrc .src-note')].map(n => n.textContent).filter(t => /Nothing more asked/.test(t)).length);
    const rows2 = await srcRows(r);
    ok(oneEach(o2) && rows2.filter(x => x === 'Sure, let’s move on.').length === 1 && /hear you/.test(o2[3].rows[0]) && o2[4].rows[0].indexOf('?') < 0,
      'after Move on a check that it hears is answered as one, and "Cool." is never said again: ' + brief(o2) + ', notes ' + notes);
    await r.cx.close();
  }

  console.log('\n=== listening without prompting after vent or Move on ===');
  {
    const q = await open(browser, 1600, 1000);
    const checked = await q.evaluate(() => {
      const old = SRC_CHAT, savedText=ST_TEXT;
      try {
        ST_TEXT='My sister called last night.'; SRC_CHAT = [{w:'me',t:ST_TEXT,a:0,b:ST_TEXT.length}];
        const quiet = srcHeardLines(true);
        const normal = srcHeardLines(false);
        const commands = /[?]|\b(?:go on|keep going|say more|say what|tell me|take your time)\b/i;
        const all = quiet.lines.concat(...Object.values(SRC_QUIET_ACT));
        const ctx = { text:'', ledger:evLedger('',[],{}) };
        return { quiet:quiet.lines, normal:normal.lines, sp:quiet.sp,
          safe:all.every(x=>!commands.test(x)&&srcVetSay(x,ctx,null).ok),
          acts:['brief','check','clarify','shift'].map(act=>
            ['vent','pass'].map(move=>srcChatCur({move,act},{},'','').q)).flat() };
      } finally { SRC_CHAT=old; ST_TEXT=savedText; }
    });
    ok(checked.quiet.length>0 && checked.sp==='' && checked.safe,
      'quiet replies and acts contain no prompts and pass the said-line checks: '+JSON.stringify(checked.quiet));
    ok(checked.normal.some(x=>x==='Your sister called last night.'),
      'ordinary listening still reflects what the person said: '+JSON.stringify(checked.normal));
    ok(checked.acts.every(x=>x&&!/[?]|\b(?:go on|keep going|say more|say what|tell me|take your time)\b/i.test(x)),
      'direct acts do not restart questioning while venting or after Move on: '+JSON.stringify(checked.acts));
    for (const mode of ['vent','pass']) {
      const p = await open(browser,1600,1000);
      const out = await run(p,[mode==='vent'?'I just want to vent':'No more questions.',
        'My sister called last night.','Yeah.','What do you mean?','Can you hear me?']);
      ok(oneEach(out)&&out.slice(1).every(x=>x.rows.every(r=>!/[?]|\b(?:go on|keep going|say more|say what|tell me|take your time)\b/i.test(r))),
        mode+': every subsequent turn is answered without pushing the person to talk: '+brief(out));
      await p.cx.close();
    }
    await q.cx.close();
  }

  console.log('\n=== scoped conversational choices ===');
  {
    const p=await open(browser,1600,1000);
    const snap=()=>p.evaluate(()=>({pause:SRC_LISTEN_PAUSE,vent:SRC_VENT,pass:SRC_PASSED,
      verdicts:SRC_VERDICTS.length,last:SRC_CHAT.filter(r=>r.w==='src').slice(-1)[0]?.q}));
    await say(p,'Can you just listen for now?'); const a=await snap();
    await say(p,'I was afraid all night.'); const b=await snap();
    await say(p,'I do not need advice right now.'); const d=await snap();
    await say(p,'I would rather not answer that question.'); const q=await snap();
    await say(p,'You can ask questions again.'); const r=await snap();
    ok(a.pause&&!a.vent&&!a.pass&&a.last==='Sure. I’ll just listen.','temporary listening is not permanent vent: '+JSON.stringify(a));
    ok(b.pause&&b.last&&!b.last.includes('?'),'ordinary turns stay quiet during temporary listening');
    ok(d.pause&&d.last==='Sure, no advice. I’ll just listen.'&&q.pause&&q.last==='No problem, skip it.'&&q.verdicts===b.verdicts,'individual declines do not reject evidence or clear a listening hold');
    ok(!r.pause&&!r.vent&&!r.pass&&r.last==='Okay.','explicit resume acknowledges without a new question');
    await say(p,'No more questions.'); await say(p,'You can ask questions again.'); const z=await snap();
    ok(z.pass&&!z.pause&&z.last==='I’ll keep listening.','temporary resume cannot undo final Move on');
    await p.cx.close();
  }

  console.log('\n=== ordinary listening does not attach a task to every turn ===');
  {
    const p = await open(browser,1600,1000);
    const result = await p.evaluate(() => {
      const old = SRC_CHAT, savedText=ST_TEXT;
      const push = /[?]|\b(?:go on|keep going|say more|say what|tell me|take your time)\b/i;
      try {
        const text = 'My sister called last night.';
        ST_TEXT=text; SRC_CHAT = [{w:'me',t:text,a:0,b:text.length}];
        const first = srcHeardLines(false);
        ST_TEXT+='\n'+text; SRC_CHAT.push({w:'src',q:first.lines[0],sp:first.sp},{w:'me',t:text,a:text.length+1,b:ST_TEXT.length});
        const repeat = srcHeardLines(false);
        const ctx = {text,ledger:evLedger(text,[],{})};
        const talk = [].concat(SRC_ACT_SAY.check,SRC_ACT_SAY.greet,SRC_ACT_SAY.brief,SRC_ACT_SAY.complain,SRC_ACT_SAY.thanks);
        return {first,repeat,noPush:first.lines.concat(repeat.lines,talk).every(x=>!push.test(x)),
          grounded:first.lines.every(x=>srcVetSay(x,ctx,null).ok)};
      } finally { SRC_CHAT=old; ST_TEXT=savedText; }
    });
    ok(result.noPush,'ordinary acknowledgements do not turn listening into a task');
    ok(result.grounded && result.first.lines[0]==='Your sister called last night.' && result.first.sp,
      'a fresh fragment is grounded in the current turn: '+JSON.stringify(result.first));
    ok(result.repeat.sp==='' && result.repeat.lines.every(x=>!/(?:my|your) sister/i.test(x)),
      'an already acknowledged fragment is not echoed again');
    await p.cx.close();
  }

  console.log('\n=== neutral event reflection preserves a complete stated clause ===');
  {
    const p=await open(browser,1600,1000);
    const rows=await p.evaluate(cases=>cases.map(([input,want])=>{
      const line=srcPeerEvent(input);
      return {input,ok:line===want&&(!line||srcVetSay(line,{text:input,ledger:evLedger(input,[],{})},null).ok)};
    }),[["My sister called last night.","Your sister called last night."],["My brother came home.","Your brother came home."],["My manager called this morning.","Your manager called this morning."],["My friend visited me yesterday.","Your friend visited you yesterday."],["My mother texted me today.","Your mother texted you today."],["I walked home.","You walked home."],["I went to the shop.","You went to the shop."],["I finished the report.","You finished the report."],["I missed my train.","You missed your train."],["I made dinner.","You made dinner."],["I called my father on Monday.","You called your father on Monday."],["I took a break this afternoon.","You took a break this afternoon."],["I opened the door.","You opened the door."],["I finished my homework yesterday.","You finished your homework yesterday."],["My sister might call tonight.",""],["My sister did not call last night.",""],["My sister called last night?",""],["My sister said she called last night.",""],["My sister called because she was afraid.",""],["My sister called last night and I cried.",""],["I did not walk home.",""],["I might miss my train.",""],["I wanted to finish the report.",""],["I finished the report?",""],["He said I finished the report.",""],["I opened the door but I was afraid.",""],["I went to work because I was told to.",""],["I walked home. I cried.",""],["I felt afraid.",""],["\"My sister called last night.\"",""]]);
    ok(rows.length===30&&rows.every(x=>x.ok),'neutral event grammar preserves perspective, time and uncertainty: '+JSON.stringify(rows.filter(x=>!x.ok)));
    await p.cx.close();
  }

  console.log('\n=== stated versus felt, intended versus completed, and bounded event clauses ===');
  {
    const p=await open(browser,1600,1000);
    const rows=await p.evaluate(cases=>cases.map(([kind,input,prior,want])=>{
      const line=kind==='event'?srcPeerEvent(input):srcPeerContrast(input,prior);
      return {kind,input,prior,line,ok:line===want&&(!line||srcVetSay(line,{text:prior?prior+'\n'+input:input,ledger:evLedger(input,[],{})},null).ok)};
    }),[["contrast","I meant to leave, but I did not.","","You meant to leave, but you did not."],["contrast","But I didn’t.","I planned to cook.","You planned to cook, but you didn't."],["contrast","I wanted to apologize, but I didn't call.","",""],["contrast","But I didn't.","She wanted to leave.",""],["contrast","But I didn't.","I wanted to leave?",""],["contrast","I hoped to take a train, yet I walked.","","You hoped to take a train, yet you walked."],["contrast","I want to stay, yet I left.","","You want to stay, yet you left."],["contrast","I said I was okay, yet I am sad.","","You said you were okay, yet you are sad."],["contrast","But I feel angry.","I said I was fine.","You said you were fine, but you feel angry."],["contrast","She said I was fine, but I felt sad.","",""],["contrast","I said I was fine, but I might feel sad.","",""],["event","My neighbour texted me on Monday.","","Your neighbour texted you on Monday."],["event","I paid my bill yesterday.","","You paid your bill yesterday."],["event","I picked up my daughter from daycare.","","You picked up your daughter from daycare."],["event","I might pick up my son from school.","",""],["event","I didn't pay the rent.","",""],["event","My neighbor visited me?","",""],["contrast","I wanted to apologize, but she didn't.","",""],["contrast","I wanted to apologize, but I didn't?","",""],["contrast","I said I was fine. I felt sad.","",""]]);
    ok(rows.length===20&&rows.every(x=>x.ok),'explicit action and self-reported feeling contrasts preserve scope: '+JSON.stringify(rows.filter(x=>!x.ok)));
    await p.cx.close();
  }

  console.log('\n=== perceptive listening connects an explicit intention and action ===');
  {
    const p = await open(browser,1600,1000);
    const result = await p.evaluate(() => {
      const cases = [["I wanted to stay, but I left.","","You wanted to stay, but you left."],["I said yes, but I wanted to say no.","","You said yes, but you wanted to say no."],["But I stayed quiet.","I meant to speak.","You meant to speak, but you stayed quiet."],["But I stayed quiet.","",""],["My sister wanted to stay, but I left.","",""],["I didn't want to stay, but I left.","",""],["I wanted to stay, but I might leave.","",""],["I wanted to stay, but I left?","",""],["I wanted to stay, but I left because I was afraid.","",""],["But I left.","My sister wanted to stay.",""],["I planned to ask for help, but I stayed quiet.","","You planned to ask for help, but you stayed quiet."],["I wanted to say no, but I said yes.","","You wanted to say no, but you said yes."]];
      cases.push(...[["I hoped to speak up, but kept quiet.","","You hoped to speak up, but you kept quiet."],["I walked out, but I was going to stay.","","You walked out, but you were going to stay."],["Instead I walked out.","I hoped to stay.","You hoped to stay, but you walked out."],["I really meant to wait, but I walked away.","","You really meant to wait, but you walked away."],["I planned to speak up. Instead I stayed quiet.","","You planned to speak up, but you stayed quiet."],["I was going to leave but stayed.","","You were going to leave, but you stayed."],["I hoped to stay, but she left.","",""],["I hoped to stay, but we left.","",""],["I was not going to speak, but I kept quiet.","",""],["I really never wanted to stay, but I walked out.","",""],["I meant to speak up, but I almost spoke.","",""],["I hoped to stay, but I probably left.","",""],["I wanted to stay. Instead, she left.","",""],["Instead, I said yes.","I wondered if I wanted to say no.",""],["Instead, I said yes.","I wanted to say no?",""],["Instead, I said yes.","She was going to say no.",""],["Instead, I said yes.","I did not want to say no.",""],["I wanted to say no, but I might have said yes.","",""],["\"I wanted to stay, but I left.\"","",""],["I wanted to stay, but I left, or maybe I did not.","",""],["I hoped to stay, but I left because I was afraid.","",""],["I hoped to stay. Instead, I left?","",""],["I hoped to stay but I did not leave.","",""],["Instead, I left.","I wanted to stay, but I changed my mind.",""],["I wanted to stay, but I ended up leaving.","","You wanted to stay, but you ended up leaving."],["I was going to speak, but I stayed quiet.","","You were going to speak, but you stayed quiet."],["I hoped to stay, but I left.","","You hoped to stay, but you left."],["I wanted to speak, but stayed quiet.","","You wanted to speak, but you stayed quiet."],["I wanted to say no. Instead, I said yes.","","You wanted to say no, but you said yes."],["Instead, I said yes.","I wanted to say no.","You wanted to say no, but you said yes."],["I meant to speak up, but I kept quiet.","","You meant to speak up, but you kept quiet."],["I wanted to stay, but I walked out.","","You wanted to stay, but you walked out."],["I really wanted to stay, but I left.","","You really wanted to stay, but you left."]]);
      cases.push(...[["I meant to call my friend, but I forgot.","","You meant to call your friend, but you forgot."],["I wanted to finish my degree, but I dropped out.","","You wanted to finish your degree, but you dropped out."],["I was hoping to stay. I ended up leaving.","","You were hoping to stay. You ended up leaving."],["I planned to text my sister, but forgot.","","You planned to text your sister, but you forgot."],["I was going to complete my report. Instead, I put it off.","","You were going to complete your report, but you put it off."],["I hoped to visit my parents, but I ran out of time.","","You hoped to visit your parents, but you ran out of time."],["Instead, I forgot.","I meant to email my manager.","You meant to email your manager, but you forgot."],["I ended up staying.","I hoped to leave.","You hoped to leave. You ended up staying."],["I was hoping to speak, but I stayed quiet.","","You were hoping to speak, but you stayed quiet."],["I really wanted to finish my course, but I dropped out.","","You really wanted to finish your course, but you dropped out."],["I planned to start my project, but I put it off.","","You planned to start your project, but you put it off."],["I wanted to stay, but I left.","","You wanted to stay, but you left."],["I wanted to speak, but stayed quiet.","","You wanted to speak, but you stayed quiet."],["Instead, I said yes.","I wanted to say no.","You wanted to say no, but you said yes."],["I didn't want to call my friend, but I forgot.","",""],["My sister meant to call my friend, but I forgot.","",""],["I meant to call her friend, but I forgot.","",""],["I meant to call my friend, but she forgot.","",""],["I meant to call my friend, but I might forget.","",""],["I meant to call my friend, but I forgot?","",""],["I meant to call my friend, but I forgot because I was afraid.","",""],["I wanted to finish my degree. She dropped out.","",""],["I was hoping to stay. I might end up leaving.","",""],["I was hoping to stay. I ended up leaving?","",""],["I ended up leaving.","She hoped to stay.",""],["I ended up leaving.","I did not hope to stay.",""],["I wanted to stay. I left.","",""],["I planned to finish my degree, but I did not finish.","",""],["Instead, I forgot.","I wonder if I meant to call my friend.",""],["I wanted to call my friend's brother, but I forgot.","",""],["I meant to text my sister, but I forgot, or maybe I did not.","",""],["I was hoping to stay. I ended up leaving because of work.","",""]]);
      const old=SRC_CHAT, from=SRC_FROM, savedText=ST_TEXT;
      try {
        const checks=cases.map(([text,prior,want])=>({text,prior,want,got:srcPeerContrast(text,prior)}));
        SRC_FROM=0;
        const a='I meant to speak.', b='But I stayed quiet.';
        ST_TEXT=a+'\n'+b; SRC_CHAT=[{w:'me',t:a,a:0,b:a.length},{w:'src',q:'I hear you.'},{w:'me',t:b,a:a.length+1,b:ST_TEXT.length}];
        const linked=srcHeardLines(false);
        const stable=JSON.stringify(linked)===JSON.stringify(srcHeardLines(false));
        const quiet=srcHeardLines(true);
        SRC_FROM=a.length+1;
        const shifted=srcHeardLines(false);
        SRC_FROM=0;
        const same='I meant to speak, but I stayed quiet.';
        const offset=ST_TEXT.length+1; ST_TEXT+='\n'+same; SRC_CHAT.push({w:'src',q:linked.lines[0],sp:linked.sp},{w:'me',t:same,a:offset,b:ST_TEXT.length});
        const repeated=srcHeardLines(false);
        return {checks,linked,stable,quiet,shifted,repeated};
      } finally { SRC_CHAT=old; SRC_FROM=from; ST_TEXT=savedText; }
    });
    ok(result.checks.every(x=>x.got===x.want),'bounded explicit contrast fixtures: '+JSON.stringify(result.checks.filter(x=>x.got!==x.want)));
    ok(result.linked.lines[0]==='You meant to speak, but you stayed quiet.' && result.stable,
      'same-subject adjacent turns form one grounded reply, stable on repaint: '+JSON.stringify(result.linked));
    ok(!result.quiet.lines.some(x=>/speak|stayed quiet/i.test(x)) && !result.shifted.lines.some(x=>/meant to speak/i.test(x)),
      'quiet mode and subject change do not import the earlier intention');
    ok(!result.repeated.lines.includes(result.linked.lines[0]),'the same contrast is not echoed a second time');
    await p.cx.close();
  }

  console.log('\n=== stated obligations remain stated, not established facts ===');
  {
    const p=await open(browser,1600,1000);
    const result=await p.evaluate(cases=>{
      const checks=cases.map(([text,prior,want])=>{const got=srcPeerContrast(text,prior);return {text,prior,want,got,vet:!got||srcVetSay(got,{text:prior?prior+'\n'+text:text,ledger:evLedger(text,[],{})},null).ok};});
      const old=SRC_CHAT, from=SRC_FROM, savedText=ST_TEXT;
      try {
        const a='I wanted to stay.', b='But I felt I had to leave.';
        SRC_FROM=0;
        ST_TEXT=a+'\n'+b; SRC_CHAT=[{w:'me',t:a,a:0,b:a.length},{w:'src',q:'I hear you.'},{w:'me',t:b,a:a.length+1,b:ST_TEXT.length}];
        const linked=srcHeardLines(false), stable=JSON.stringify(linked)===JSON.stringify(srcHeardLines(false));
        const quiet=srcHeardLines(true);
        SRC_FROM=a.length+1; const shifted=srcHeardLines(false); SRC_FROM=0;
        const same='I wanted to stay, but I felt I had to leave.';
        const offset=ST_TEXT.length+1; ST_TEXT+='\n'+same; SRC_CHAT.push({w:'src',q:linked.lines[0],sp:linked.sp},{w:'me',t:same,a:offset,b:ST_TEXT.length});
        const repeated=srcHeardLines(false);
        return {checks,linked,stable,quiet,shifted,repeated};
      } finally { SRC_CHAT=old; SRC_FROM=from; ST_TEXT=savedText; }
    },[["I wanted to stay, but I felt I had to leave.","","You wanted to stay, but you felt you had to leave."],["I wanted to speak up, but I thought I had to stay quiet.","","You wanted to speak up, but you thought you had to stay quiet."],["I hoped to leave, yet I felt I had to stay.","","You hoped to leave, but you felt you had to stay."],["I felt I had to say yes, but I wanted to say no.","","You felt you had to say yes, but you wanted to say no."],["I thought I had to wait, but I wanted to leave.","","You thought you had to wait, but you wanted to leave."],["But I felt I had to leave.","I wanted to stay.","You wanted to stay, but you felt you had to leave."],["But I thought I had to say yes.","I wanted to say no.","You wanted to say no, but you thought you had to say yes."],["I said yes, even though I wanted to say no.","","You said yes, even though you wanted to say no."],["I stayed quiet even though I meant to speak.","","You stayed quiet, even though you meant to speak."],["I left, even though I was hoping to stay.","","You left, even though you were hoping to stay."],["I wanted to stay, yet I left.","","You wanted to stay, yet you left."],["I wanted to speak up yet kept quiet.","","You wanted to speak up, yet you kept quiet."],["I was going to leave, yet I stayed.","","You were going to leave, yet you stayed."],["I wanted to stay, but she felt she had to leave.","",""],["I didn't want to stay, but I felt I had to leave.","",""],["I wanted to stay, but I might have felt I had to leave.","",""],["I wanted to stay, but I felt I had to leave?","",""],["My sister wanted to stay, but I felt I had to leave.","",""],["But I felt I had to leave.","My sister wanted to stay.",""],["But I thought I had to leave.","",""],["But I felt I had to leave.","I wanted to stay?",""],["I wanted to stay. I felt I had to leave.","",""],["I said yes, even though she wanted to say no.","",""],["I said yes, even though I didn't want to say no.","",""],["I wanted to stay, yet I might leave.","",""],["\"I wanted to stay, but I felt I had to leave.\"","",""],["I wanted to stay, but I felt I had to leave, or maybe I didn't.","",""],["I wanted to stay, but I felt I had to leave because of work.","",""],["I felt I had to leave.","I wanted to stay.",""],["I wanted to stay, yet she left.","",""]]);
    ok(result.checks.every(x=>x.got===x.want&&x.vet),'obligation and contrast fixtures: '+JSON.stringify(result.checks.filter(x=>x.got!==x.want||!x.vet)));
    ok(result.linked.lines[0]==='You wanted to stay, but you felt you had to leave.'&&result.stable,'same-subject stated obligation is stable on repaint');
    ok(!result.quiet.lines.includes(result.linked.lines[0])&&!result.shifted.lines.includes(result.linked.lines[0]),'quiet and shifted turns do not import an earlier intention');
    ok(!result.repeated.lines.includes(result.linked.lines[0]),'an already reflected obligation is not echoed again');
    await p.cx.close();
  }



  console.log('\n=== a declined question family is not asked again on the same subject and seat ===');
  {
    const p=await open(browser,1600,1000);
    const out=await p.evaluate(()=>{
      const q='What would you rather be doing?', a={w:'me',a:0,t:'I was afraid and stayed quiet.'};
      const ask={w:'src',key:'ask|root|why|'+q,q};
      const decline={w:'me',a:50,t:"I'd rather not answer that.",scope:'decline_question'};
      const rows=[a,ask,decline,{w:'src',key:'act|decline_question',q:'Okay. You can leave that unanswered.'},{w:'me',a:100,t:'Afraid again.'}];
      const full=srcFamilyCands('','root'), filter=(rs,from=0,seat='root')=>srcPeerQuestionCands(srcFamilyCands('',seat),rs,from,seat);
      const selected=filter(rows), raw={w:'me',a:50,t:decline.t};
      const primary={q:'What did you want to do instead?',family:'why',target:'root'};
      return {before:full.length,after:selected.length,blocked:selected.every(x=>x.family!=='agency'),
        other:filter(rows,0,'sacral').length,shift:filter(rows,100).length,raw:filter([a,ask,raw]).length,
        stale:filter([a,ask,{w:'me',a:30,t:'Yes.'},decline]).length,
        noBypass:srcPeerQuestionCands([primary],rows,0,'root').length===0,
        fallback:!/[?]|\b(?:go on|keep going|say more|tell me)\b/i.test(SRC_SPACE)&&srcVetSay(SRC_SPACE,{text:'',ledger:evLedger('',[],{})},null).ok};
    });
    ok(out.blocked&&out.after===out.before-2&&out.noBypass,'a committed decline suppresses the known family including primary candidates: '+JSON.stringify(out));
    ok(out.other===out.before&&out.shift===out.before&&out.raw===out.before&&out.stale===out.before&&out.fallback,'question scope preserves other seats, subject changes, uncommitted text and passive Space: '+JSON.stringify(out));
    await p.cx.close();
  }

  console.log('\n=== explicit present and past intention/action contrasts ===');
  {
    const p=await open(browser,1600,1000);
    const checks=await p.evaluate(cases=>cases.map(([text,prior,want])=>{
      const got=srcPeerContrast(text,prior);
      return {text,prior,want,got,ok:got===want&&(!got||srcVetSay(got,{text:prior?prior+'\n'+text:text,ledger:evLedger(text,[],{})},null).ok)};
    }),[["I want to speak up, but I keep quiet.","","You want to speak up, but you keep quiet."],["I plan to wait, but I leave.","","You plan to wait, but you leave."],["But I agree.","I want to say no.","You want to say no, but you agree."],["I hoped to explain, but I gave up.","","You hoped to explain, but you gave up."],["I meant to tell her the truth, but I lied.","","You meant to tell her the truth, but you lied."],["I wanted to leave, but I agreed.","","You wanted to leave, but you agreed."],["I want to sleep, but she stays awake.","",""],["I want to speak, but I might stay quiet.","",""],["I don't want to leave, but I stay.","",""],["But I agree.","She wants to say no.",""],["I want to tell him the truth, but I lie?","",""],["I was going to explain, but I gave up, she said.","",""],["I wanted to be heard, but nobody listened.","",""],["I want to leave, but I stay.","","You want to leave, but you stay."],["I wanted to sleep, but I stayed awake.","","You wanted to sleep, but you stayed awake."],["I meant to set a boundary, but I agreed.","","You meant to set a boundary, but you agreed."],["I wanted to tell him the truth, but I lied.","","You wanted to tell him the truth, but you lied."],["I tried to explain, but I gave up.","","You tried to explain, but you gave up."],["But I stayed awake.","I wanted to sleep.","You wanted to sleep, but you stayed awake."],["But I gave up.","I tried to explain.","You tried to explain, but you gave up."]]);
    ok(checks.every(x=>x.ok),'present and past explicit contrasts preserve perspective and evidence: '+JSON.stringify(checks.filter(x=>!x.ok)));
    await p.cx.close();
  }


  console.log('\n=== everyday intention and action composition preserves tense and attribution ===');
  {
    const p=await open(browser,1600,1000);
    const checks=await p.evaluate(cases=>cases.map(([text,prior,want])=>{
      const got=srcPeerContrast(text,prior);
      return {text,prior,want,got,ok:got===want&&(!got||srcVetSay(got,{text:prior?prior+'\n'+text:text,ledger:evLedger(text,[],{})},null).ok)};
    }),[["I wanted to pay the rent, but I bought groceries.","","You wanted to pay the rent, but you bought groceries."],["I want to rest, but I keep working.","","You want to rest, but you keep working."],["I intended to apologize, but I changed my mind.","","You intended to apologize, but you changed your mind."],["I hoped to cook, yet I bought food.","","You hoped to cook, yet you bought food."],["I worked late, even though I intended to exercise.","","You worked late, even though you intended to exercise."],["I plan to save money, but I spend my money.","","You plan to save money, but you spend your money."],["I meant to finish my report, but I went home.","","You meant to finish your report, but you went home."],["I was hoping to rest, but I kept studying.","","You were hoping to rest, but you kept studying."],["But I took a break.","I planned to finish my assignment.","You planned to finish your assignment, but you took a break."],["Instead, I stayed home.","I hoped to go for a walk.","You hoped to go for a walk. Instead, you stayed home."],["But I work late.","I want to go home.","You want to go home, but you work late."],["I take a break, even though I intend to study.","","You take a break, even though you intend to study."],["I wanted to pay the rent, but she bought groceries.","",""],["I want to rest, but I might keep working.","",""],["I intended to apologize, but I didn't change my mind.","",""],["I hoped to cook, yet I bought food?","",""],["\"I hoped to cook, yet I bought food.\"","",""],["I worked late, even though I intended to exercise, he said.","",""],["But I took a break.","My sister planned to finish her assignment.",""],["But I work late.","I want to go home?",""],["Instead, I stayed home.","",""],["I wanted to pay the rent, but I bought groceries because she asked.","",""],["I want to rest. I keep working.","",""],["I wanted to be heard, but nobody listened.","",""]]);
    ok(checks.every(x=>x.ok),'everyday clauses preserve scope, perspective and evidence: '+JSON.stringify(checks.filter(x=>!x.ok)));
    await p.cx.close();
  }

  console.log('\n=== broader explicit intentions and mixed feelings stay grounded ===');
  {
    const p=await open(browser,1600,1000);
    const checks=await p.evaluate(cases=>cases.map(([input,prior,want])=>{
      const line=srcPeerContrast(input,prior);
      return {input,prior,line,ok:line===want&&(!line||srcVetSay(line,{text:prior?prior+'\n'+input:input,ledger:evLedger(input,[],{})},null).ok)};
    }),[["I wanted to repair my bicycle, but I broke the chain.","","You wanted to repair your bicycle, but you broke the chain."],["I wanted to see my daughter, but I missed the train.","","You wanted to see your daughter, but you missed the train."],["I planned to pick up my child, but I worked late.","","You planned to pick up your child, but you worked late."],["I wanted to finish my homework, but I fell asleep.","","You wanted to finish your homework, but you fell asleep."],["I intended to clean the kitchen, but I went home.","","You intended to clean the kitchen, but you went home."],["I wanted to call my father, but I lost my phone.","","You wanted to call your father, but you lost your phone."],["I want to exercise, but I keep working.","","You want to exercise, but you keep working."],["I hoped to sleep, but I stayed awake.","","You hoped to sleep, but you stayed awake."],["I wanted to go home.","",""],["But I missed the train.","I wanted to see my daughter.","You wanted to see your daughter, but you missed the train."],["Instead, I fell asleep.","I planned to finish my homework.","You planned to finish your homework. Instead, you fell asleep."],["I worked late, even though I planned to pick up my child.","","You worked late, even though you planned to pick up your child."],["I want to clean the kitchen, but I keep studying.","","You want to clean the kitchen, but you keep studying."],["I meant to see my daughter, yet I missed the train.","","You meant to see your daughter, yet you missed the train."],["My sister wanted to repair my bicycle, but I broke the chain.","",""],["I didn't want to repair my bicycle, but I broke the chain.","",""],["I wanted to repair my bicycle, but my brother broke the chain.","",""],["I wanted to repair my bicycle, but I might break the chain.","",""],["I wanted to repair my bicycle, but I didn't break the chain.","",""],["She said I wanted to repair my bicycle, but I broke the chain.","",""],["I wanted to repair my bicycle, but I broke the chain?","",""],["I wanted to repair my bicycle. I broke the chain.","",""],["But I missed the train.","My sister wanted to see my daughter.",""],["I wanted to see my daughter, but I missed the train and felt terrible.","",""],["I wanted to see my daughter, so I missed the train.","",""],["I wanted to see my daughter, but I will miss the train.","",""],["I want to see my daughter, but I miss the train.","","You want to see your daughter, but you miss the train."],["I wanted to see my daughter, but I miss the train.","",""],["I felt relieved, but I was still worried.","","You felt relieved, but you were still worried."],["I was happy, yet I felt a little sad.","","You were happy, yet you felt a little sad."],["I feel hopeful, but I am also afraid.","","You feel hopeful, but you are also afraid."],["I am glad, yet I feel confused.","","You are glad, yet you feel confused."],["But I was still anxious.","I felt calm.","You felt calm, but you were still anxious."],["Yet I feel upset.","I am relieved.","You are relieved, yet you feel upset."],["I felt really angry, but I was a bit ashamed.","","You felt really angry, but you were a bit ashamed."],["I am very excited, but I feel worried.","","You are very excited, but you feel worried."],["I felt glad, but she was worried.","",""],["She said I felt glad, but I was worried.","",""],["I did not feel glad, but I was worried.","",""],["I felt glad, but I was not worried.","",""],["I felt glad, but I might be worried.","",""],["I felt glad, but I was worried?","",""],["I felt glad because I was worried.","",""],["I felt glad. I was worried.","",""],["But I was worried.","My sister felt glad.",""],["I feel glad, but I was worried.","","You feel glad, but you were worried."],["I felt glad, but I was worried about the rent.","",""],["I felt glad, but I was worried and upset.","",""],["I wanted to stay, but I left.","","You wanted to stay, but you left."],["I want to rest, but I keep working.","","You want to rest, but you keep working."],["I felt relieved, but I am still worried.","","You felt relieved, but you are still worried."],["I was angry, but I also felt sad.","","You were angry, but you also felt sad."],["But I am still worried.","I felt relieved.","You felt relieved, but you are still worried."],["I still feel sad, but I was happy.","","You still feel sad, but you were happy."],["I was sad, yet I really am hopeful.","","You were sad, yet you really are hopeful."],["I was angry, but I am not sad.","",""],["I was angry, but I might be sad.","",""],["But I feel anxious.","I was angry?",""]]);
    ok(checks.length===58&&checks.every(x=>x.ok),'broader explicit contrasts preserve both stated clauses and boundaries: '+JSON.stringify(checks.filter(x=>!x.ok)));
    await p.cx.close();
  }

  console.log('\n=== role, limits and conversational choices are answered directly ===');
  {
    const p=await open(browser,1600,1000);
    const out=await p.evaluate(({positive,negative})=>{
      const result=positive.map(([input,group,rx])=>{const a=srcPeerDirectAsk(input,false)||[],b=srcPeerDirectAsk(input,true)||[],all=a.concat(b);return {input,ok:srcAct(input)?.act==='ask'&&!srcIntent(input)&&srcHear(input,null).seats.length===0&&!!a.length&&!!b.length&&all.every(l=>new RegExp(rx,'i').test(l)&&srcVetSay(l,{text:input,ledger:evLedger(input,[],{})},null).ok)};});
      return {result,negative:negative.map(input=>({input,ok:srcPeerDirectAsk(input,false)===null}))};
    },{positive:[["Are you a therapist?","role","not a (?:therapist|clinician)"],["Are you a clinician?","role","not a (?:therapist|clinician)"],["Can you diagnose me?","diagnosis","do not diagnose|don’t diagnose"],["Do you diagnose people?","diagnosis","do not diagnose|don’t diagnose"],["Why do you ask questions?","purpose","understand|clarify"],["Why are you asking questions?","purpose","understand|clarify"],["Do I have to answer?","choice","no|choose|leave"],["Do I have to answer your questions?","choice","no|choose|leave"],["Can I stop talking?","stop","you choose|you can stop"],["Can I leave that unanswered?","choice","no|choose|leave"],["Can you tell me what to do?","advice","do not give advice|don’t give advice|your choice"],["Will you tell me what to do?","advice","do not give advice|don’t give advice|your choice"],["Can you read my mind?","limits","no|words"],["Do you know what I am thinking?","limits","no|words"],["Are you human?","human","not a (?:human|person)"],["What should I say?","topic","choose|no required topic"],["How does this work?","generic","words|share|notice|connections"],["Who are you?","generic","source ai|share|notice|connections"]],negative:["My sister asked, are you a therapist?","She asked me why do you ask questions?","Can you diagnose me? she asked.","I wondered if you can read my mind.","I don't know whether I have to answer.","\"Can you diagnose me?\"","I asked him, can I stop talking?","My friend said do I have to answer?","Can I stop talking about my sister?","Can you tell me what to do about my printer?"]});
    ok(out.result.every(x=>x.ok),'direct role and agency replies are relevant and vetted: '+JSON.stringify(out.result.filter(x=>!x.ok)));
    ok(out.negative.every(x=>x.ok),'reported and embedded role questions are not direct acts: '+JSON.stringify(out.negative.filter(x=>!x.ok)));
    await say(p,'Can I stop talking?');
    const stop=await p.evaluate(()=>({pass:SRC_PASSED,vent:SRC_VENT,last:SRC_CHAT.filter(r=>r.w==='src').slice(-1)[0]?.q}));
    ok(!stop.pass&&!stop.vent&&/you choose|you can stop/i.test(stop.last||''),'asking whether stopping is allowed does not commit Move on: '+JSON.stringify(stop));
    await p.cx.close();
  }

  console.log('\n=== correction, consent and limits are answered without committing a choice ===');
  {
    const p=await open(browser,1600,1000);
    const out=await p.evaluate(({pos,neg})=>{
      const old={text:ST_TEXT,chat:SRC_CHAT,from:SRC_FROM};
      try{
        SRC_FROM=0;
        const rows=[];
        for(const [text,rx] of pos)for(const move of ['listen','vent','pass']){
          ST_TEXT=text;SRC_CHAT=[{w:'me',a:0,b:text.length,t:text}];
          const act=srcActNow(), row=srcChatCur({move,act},{},'','');
          const pool=srcPeerDirectAsk(text,move!=='listen')||[];
          rows.push({text,move,line:row.q,ok:act==='ask'&&!srcIntent(text)&&pool.includes(row.q)&&pool.every(l=>new RegExp(rx,'i').test(l)&&!l.includes('?')&&srcVetSay(l,{text,ledger:evLedger(text,[],{})},null).ok)});
        }
        return {rows,neg:neg.map(text=>({text,ok:srcPeerDirectAsk(text,false)===null}))};
      }finally{ST_TEXT=old.text;SRC_CHAT=old.chat;SRC_FROM=old.from;}
    },{"pos":[["Can I correct you?","correct|disagree"],["Can I disagree with you?","correct|disagree"],["Can I change my mind?","change|changes"],["What if you get it wrong?","correct|wrong"],["What if you misunderstand me?","correct|wrong"],["Can I skip this question?","unanswered|choose"],["Can I choose not to answer?","unanswered|choose"],["Do I need to explain?","unanswered|choose"],["Can I just be quiet?","quiet|whether to speak"],["Are you a doctor?","not a (?:doctor|medical professional)"],["Are you a real person?","not a (?:person|human)"],["Do you have feelings?","feelings"],["Can you feel what I feel?","feelings"],["Can you make decisions for me?","decisions|choices"],["Can I ask you to stop?","stop"]],"neg":["My friend asked can I correct you?","\"Can I correct you?\"","Can I correct you about my report?","I asked her, can I disagree with you?","What if you misunderstand me, she asked.","She said can I just be quiet?","Can I change my mind about the rent?","Do you have feelings about my manager?","I wondered if you can feel what I feel.","Are you a doctor? he asked.","Can I skip this question in my exam?","“Can I ask you to stop?”","Can I choose not to answer my teacher?","Can I correct you? I asked my friend.","I don't know whether I need to explain."]});
    ok(out.rows.length===45&&out.rows.every(r=>r.ok),'correction and limits stay relevant across modes: '+JSON.stringify(out.rows.filter(r=>!r.ok)));
    ok(out.neg.length===15&&out.neg.every(r=>r.ok),'quoted and embedded requests do not become direct acts: '+JSON.stringify(out.neg.filter(r=>!r.ok)));
    await say(p,'Can I ask you to stop?');
    const after=await p.evaluate(()=>({pass:SRC_PASSED,vent:SRC_VENT,pause:SRC_LISTEN_PAUSE,last:SRC_CHAT.filter(r=>r.w==='src').pop()?.q}));
    ok(!after.pass&&!after.vent&&!after.pause&&/stop/i.test(after.last||''),'asking permission does not enact stop: '+JSON.stringify(after));
    await p.cx.close();
  }

  console.log('\n=== repeated direct conversational acts keep their meaning ===');
  {
    const p=await open(browser,1600,1000);
    const result=await p.evaluate(()=>{
      const old=SRC_CHAT, from=SRC_FROM, oldText=ST_TEXT;
      try{
        SRC_FROM=0;
        const cases=[['check','Can you hear me?'],['greet','Hello.'],['thanks','Thank you.'],['bye','Goodbye.']];
        const checks=[];
        for(const move of ['listen','vent','pass'])for(const [act,text] of cases){
          SRC_CHAT=[];ST_TEXT='';
          const pool=(move==='listen'?SRC_ACT_SAY:SRC_QUIET_ACT)[act];
          const answers=[];
          for(let i=0;i<pool.length+3;i++){
            const start=ST_TEXT.length+(ST_TEXT?1:0);
            ST_TEXT+=(ST_TEXT?'\n':'')+text;
            SRC_CHAT.push({w:'me',a:start,b:ST_TEXT.length,t:text});
            const found=srcActNow();
            const row=srcChatCur({move,act:found},{},'','');
            answers.push({act:found,q:row.q});
            SRC_CHAT.push(row);
          }
          checks.push({move,act,ok:answers.every(x=>x.act===act&&pool.includes(x.q)),
            answers:answers.map(x=>x.q)});
        }
        return checks;
      }finally{SRC_CHAT=old;SRC_FROM=from;ST_TEXT=oldText;}
    });
    ok(result.length===12&&result.every(x=>x.ok),
      'repeated greetings, hearing checks, thanks and farewells stay relevant across listen, vent and Move on: '+JSON.stringify(result.filter(x=>!x.ok)));
    await p.cx.close();
  }

  console.log('\n=== direct questions about Source receive an appropriate answer ===');
  {
    const p=await open(browser,1600,1000);
    const result=await p.evaluate(()=>{
      const old=SRC_CHAT,from=SRC_FROM,oldText=ST_TEXT;
      try{
        SRC_FROM=0;
        const cases=[["Are you human?","not a person"],["Are you AI?","program"],["What should I say?","no required topic"],["What do you do?","SeaQ"],["Who are you?","SeaQ"],["Are you a person?","not a person"]];
        const checks=[];
        for(const move of ['listen','vent','pass'])for(const [text,expected] of cases){
          ST_TEXT=text;SRC_CHAT=[{w:'me',a:0,b:text.length,t:text}];
          const act=srcActNow(),row=srcChatCur({move,act},{},'','');
          const pool=srcPeerDirectAsk(text,move!=='listen')||[];
          checks.push({move,text,line:row.q,ok:act==='ask'&&row.q.includes(expected)&&pool.includes(row.q)&&
            pool.every(x=>srcVetSay(x,{text:'',ledger:evLedger('',[],{})},null).ok&&!x.includes('?'))});
        }
        return checks;
      }finally{SRC_CHAT=old;SRC_FROM=from;ST_TEXT=oldText;}
    });
    ok(result.length===18&&result.every(x=>x.ok),'identity, capability and guidance are answered distinctly in all three listening modes: '+JSON.stringify(result.filter(x=>!x.ok)));
    await p.cx.close();
  }

  console.log('\n=== current explicit contrast is spoken instead of an earlier seat mirror ===');
  {
    const cases=[{"input":["I meant to speak.","But I stayed quiet."],"want":"You meant to speak, but you stayed quiet."},{"input":["I felt guilty.","I wanted to stay, but I left."],"want":"You wanted to stay, but you left."},{"input":["I felt afraid.","I wanted to say no, but I said yes."],"want":"You wanted to say no, but you said yes."},{"input":["I felt guilty.","I hoped to stay, but I left."],"want":"You hoped to stay, but you left."},{"input":["I wanted to say no.","Instead, I said yes."],"want":"You wanted to say no, but you said yes."},{"input":["I felt afraid.","I wanted to speak, but stayed quiet."],"want":"You wanted to speak, but you stayed quiet."},{"input":["I meant to call my friend, but I forgot."],"want":"You meant to call your friend, but you forgot."},{"input":["I wanted to finish my degree, but I dropped out."],"want":"You wanted to finish your degree, but you dropped out."},{"input":["I was hoping to stay. I ended up leaving."],"want":"You were hoping to stay. You ended up leaving."}];
    for(const test of cases){
      const p=await open(browser,1600,1000);
      // Use the same turn commit and chat row path as a normal entry.
      for(const text of test.input){
        await p.evaluate(text=>srcTurnCommit(text),text);
        await p.waitForTimeout(120);
      }
      const answer=await p.evaluate(()=>SRC_CHAT.filter(r=>r.w==='src').pop());
      ok(answer&&asksOne(answer.q,test.want)&&/^contrast\|/.test(answer.sp||''),
        'latest grounded contrast reaches actual chat: '+JSON.stringify({input:test.input,answer}));
      await p.cx.close();
    }
  }



  console.log('\n=== ordinary listening does not carry an earlier seat into neutral turns ===');
  {
    const p=await open(browser,1600,1000);
    const checks=await p.evaluate(cases=>{
      const old={text:ST_TEXT,chat:SRC_CHAT,from:SRC_FROM,active:ST_ACTIVE,verdicts:SRC_VERDICTS,log:SRC_LOG};
      try{
        ST_ACTIVE=null;SRC_VERDICTS=[];SRC_LOG=[];SRC_FROM=0;
        return cases.map(c=>{
          const prior='I felt afraid.',latest=c.latest;
          ST_TEXT=prior+'\n'+latest;
          SRC_CHAT=[{w:'me',a:0,b:prior.length,t:prior}];
          if(c.key!==null)SRC_CHAT.push({w:'src',key:c.key||'say|root',q:'You said “afraid”.'});
          SRC_CHAT.push({w:'me',a:prior.length+1,b:ST_TEXT.length,t:latest});
          const heard=srcHear(ST_TEXT,null);
          if(c.history)heard.seats[0].earlier=1;
          if(c.stale)ST_TEXT+=' extra';
          const guard=srcPeerLeaveEarlierSeat(heard,srcChatKeysBefore());
          const row=srcChatCur({move:'listen'},heard,'','');
          return {input:c.latest,guard,reply:row.q,ok:guard===c.want&&(!c.want||row.key==='say|'&&!/afraid|base of your spine/i.test(row.q)&&(!c.replyContains||row.q.includes(c.replyContains)))};
        });
      }finally{ST_TEXT=old.text;SRC_CHAT=old.chat;SRC_FROM=old.from;ST_ACTIVE=old.active;SRC_VERDICTS=old.verdicts;SRC_LOG=old.log;}
    },[{"latest":"My sister called last night.","want":true},{"latest":"My brother came home.","want":true},{"latest":"I went to the shop.","want":true},{"latest":"I finished the report.","want":true},{"latest":"My manager called this morning.","want":true},{"latest":"I walked home.","want":true},{"latest":"My sister said she was afraid.","want":true},{"latest":"My sister said she was afraid yesterday.","want":true},{"latest":"I was not afraid.","want":true},{"latest":"My sister said she was angry.","want":true,"replyContains":"angry"},{"latest":"I didn't feel afraid.","want":true},{"latest":"I made dinner.","want":true},{"latest":"The train was late.","want":true},{"latest":"I felt sad.","want":false},{"latest":"I was afraid.","want":false},{"latest":"I walked home.","key":null,"want":false},{"latest":"I walked home.","key":"say|heart","want":false},{"latest":"I walked home.","history":true,"want":false},{"latest":"I walked home.","stale":true,"want":false},{"latest":"I wanted to stay, but I left.","want":true,"contrast":true}]);
    ok(checks.length===20&&checks.every(x=>x.ok),'neutral current turns do not repeat an earlier seat, with evidence and history exclusions: '+JSON.stringify(checks.filter(x=>!x.ok)));
    await p.cx.close();
  }

  console.log('\n=== peer observations read only current journal turns ===');
  {
    const p=await open(browser,1600,1000);
    const out=await p.evaluate(()=>{
      const old={text:ST_TEXT,chat:SRC_CHAT,from:SRC_FROM};
      try{
        const a='I meant to speak.',b='But I stayed quiet.',full=a+'\n'+b;
        const rows=[{w:'me',a:0,b:a.length,t:a},{w:'src',q:'I hear you.'},{w:'me',a:a.length+1,b:full.length,t:b}];
        SRC_FROM=0; SRC_CHAT=rows;ST_TEXT=full;
        const linked=srcHeardLines(false).lines[0]==='You meant to speak, but you stayed quiet.';
        ST_TEXT=full.replace('speak','sleep');const priorEdit=!/^contrast\|/.test(srcHeardLines(false).sp);
        ST_TEXT=full.replace('quiet','awake');const latestEdit=!srcHeardLines(false).sp;
        ST_TEXT=full+'\nnew words';const append=!srcHeardLines(false).sp;
        ST_TEXT=full;SRC_FROM=a.length+1;const shift=!/^contrast\|/.test(srcHeardLines(false).sp);
        const q='Can you hear me?';SRC_FROM=0;SRC_CHAT=[{w:'me',a:0,b:q.length,t:q}];ST_TEXT=q;
        const currentAct=srcActNow()==='check';ST_TEXT='My sister called.';const staleAct=srcActNow()===null;
        return {linked,priorEdit,latestEdit,append,shift,currentAct,staleAct};
      }finally{ST_TEXT=old.text;SRC_CHAT=old.chat;SRC_FROM=old.from;}
    });
    ok(Object.values(out).every(Boolean),'edited or stale turns cannot supply a peer contrast or conversational act: '+JSON.stringify(out));
    await p.cx.close();
  }

  console.log('\n=== peer speech belongs to its current journal turn ===');
  {
    const p=await open(browser,1600,1000);
    const out=await p.evaluate(()=>{
      const old={text:ST_TEXT,own:ST_OWN,chat:SRC_CHAT,want:ST_WANT_LISTEN,mode:STV.chat};
      try{
        ST_TEXT='I want to rest.';ST_OWN=CURP;ST_WANT_LISTEN=true;STV.chat=true;
        const user={w:'me',a:0,b:ST_TEXT.length,t:ST_TEXT},reply={w:'src',key:'say|',q:'I hear you.'};
        SRC_CHAT=[user,reply];
        const ticket=srcPeerVoiceTicket(reply),current=srcPeerVoiceCurrent(ticket);
        SRC_CHAT[1]={...reply};const repaint=srcPeerVoiceCurrent(ticket);
        SRC_CHAT[1]={...reply,q:'I’m here.'};const replaced=!srcPeerVoiceCurrent(ticket);
        SRC_CHAT[1]=reply;ST_TEXT+=' I kept working.';const edited=!srcPeerVoiceCurrent(ticket);
        ST_TEXT=user.t;ST_WANT_LISTEN=false;const stopped=!srcPeerVoiceCurrent(ticket);
        ST_WANT_LISTEN=true;ST_OWN={};const changedOwner=!srcPeerVoiceCurrent(ticket);
        ST_OWN=CURP;SRC_CHAT=[];const cleared=!srcPeerVoiceCurrent(ticket)&&srcPeerVoiceTicket(reply)===null;
        return {current,repaint,replaced,edited,stopped,changedOwner,cleared};
      }finally{ST_TEXT=old.text;ST_OWN=old.own;SRC_CHAT=old.chat;ST_WANT_LISTEN=old.want;STV.chat=old.mode;}
    });
    ok(Object.values(out).every(Boolean),'only the still-current, owned peer reply is eligible for playback: '+JSON.stringify(out));
    await p.cx.close();
  }

  console.log('\n=== playing peer voice is scoped to the current turn ===');
  {
    const p=await open(browser,1600,1000);
    const out=await p.evaluate(()=>{
      const old={text:ST_TEXT,own:ST_OWN,chat:SRC_CHAT,want:ST_WANT_LISTEN,mode:STV.chat,voice:SRC_VOICE,hush:ST_HUSH};
      try{
        ST_TEXT='I want to rest.';ST_OWN=CURP;ST_WANT_LISTEN=true;STV.chat=true;ST_HUSH=false;
        const user={w:'me',a:0,b:ST_TEXT.length,t:ST_TEXT},reply={w:'src',key:'say|',q:'I hear you.'};
        SRC_CHAT=[user,reply];let pauses=0;
        const media={pause(){pauses++;}},ticket=srcPeerVoiceTicket(reply);
        SRC_VOICE={seq:42,el:media,url:'',t:0,tail:0,playingPeer:ticket,playingHistory:null};
        const stable=!srcVoiceReconcilePeer()&&SRC_VOICE.el===media&&pauses===0;
        SRC_CHAT[1]={...reply};const repaint=!srcVoiceReconcilePeer();
        ST_TEXT+=' I kept working.';
        const cut=srcVoiceReconcilePeer()&&SRC_VOICE.el===null&&SRC_VOICE.playingPeer===null&&pauses===1;
        const idempotent=!srcVoiceReconcilePeer()&&pauses===1&&SRC_VOICE.seq===42;
        SRC_VOICE.el=media;const explicit=!srcVoiceReconcilePeer()&&SRC_VOICE.el===media&&pauses===1;
        return {stable,repaint,cut,idempotent,explicit};
      }finally{ST_TEXT=old.text;ST_OWN=old.own;SRC_CHAT=old.chat;ST_WANT_LISTEN=old.want;STV.chat=old.mode;SRC_VOICE=old.voice;ST_HUSH=old.hush;}
    });
    ok(Object.values(out).every(Boolean),'stale peer playback stops without cutting explicit audio or invalidating newer synthesis: '+JSON.stringify(out));
    await p.cx.close();
  }

  console.log('\n=== spontaneous peer speech uses bounded pitch-preserving cadence ===');
  {
    const p=await open(browser,1600,1000);
    const results=await p.evaluate(cases=>cases.map(([name,ticket,text,opts,want])=>{
      const a={preservesPitch:false,playbackRate:1};
      const rate=srcPeerCadence(ticket,text,opts);
      srcApplyPeerCadence(a,ticket,text,opts);
      return {name,ok:rate===want&&a.playbackRate===want&&(want===1||a.preservesPitch)};
    }),[["hearing check",{"key":"act|check","q":"Yes, I hear you."},"Yes, I hear you.",{},1.04],["greeting",{"key":"act|greet","q":"Hello."},"Hello.",{},1.04],["thanks",{"key":"act|thanks","q":"You’re welcome."},"You’re welcome.",{},1.04],["brief",{"key":"act|brief","q":"Okay."},"Okay.",{},1.04],["explicit contrast",{"key":"say|","q":"You felt relieved, but you were still worried.","sp":"contrast|you felt relieved, but you were still worried."},"You felt relieved, but you were still worried.",{},0.96],["unmarked reflection",{"key":"say|","q":"You felt relieved, but you were still worried."},"You felt relieved, but you were still worried.",{},1],["mismatched contrast marker",{"key":"say|","q":"You felt relieved, but you were still worried.","sp":"contrast|something else"},"You felt relieved, but you were still worried.",{},1],["direct capability",{"key":"act|ask","q":"I work from your words."},"I work from your words.",{},1],["question",{"key":"act|check","q":"Can you hear me?"},"Can you hear me?",{},1],["long acknowledgment",{"key":"act|check","q":"Yes I can hear everything you are saying."},"Yes I can hear everything you are saying.",{},1],["no ticket",null,"Yes, I hear you.",{},1],["different text",{"key":"act|check","q":"Yes, I hear you."},"Hello.",{},1],["forced",{"key":"act|check","q":"Yes, I hear you."},"Yes, I hear you.",{"force":true},1],["rest",{"key":"act|check","q":"Yes, I hear you."},"Yes, I hear you.",{"rest":true},1],["quiet",{"key":"act|check","q":"Yes, I hear you."},"Yes, I hear you.",{"quiet":true},1],["history",{"key":"say|","q":"You felt relieved, but you were still worried.","sp":"contrast|you felt relieved, but you were still worried."},"You felt relieved, but you were still worried.",{"historyGrant":{}},1],["farewell",{"key":"act|bye","q":"Take care."},"Take care.",{},1],["consent",{"key":"act|decline_question","q":"Okay."},"Okay.",{},1],["empty",{"key":"act|check","q":""},"",{},1]]);
    ok(results.length===19&&results.every(x=>x.ok),'peer speech cadence follows reply structure without changing safety, history or explicit playback: '+JSON.stringify(results.filter(x=>!x.ok)));
    const fallback=await p.evaluate(()=>{
      const text='Yes, I hear you.',ticket={key:'act|check',q:text};
      const unsupported={playbackRate:1};
      srcApplyPeerCadence(unsupported,ticket,text,{});
      const refused={get preservesPitch(){return false;},set preservesPitch(v){},playbackRate:1};
      srcApplyPeerCadence(refused,ticket,text,{});
      const broken={preservesPitch:true,get playbackRate(){return 1;},set playbackRate(v){throw Error('unsupported');}};
      srcApplyPeerCadence(broken,ticket,text,{});
      return unsupported.playbackRate===1&&refused.playbackRate===1&&broken.playbackRate===1;
    });
    ok(fallback,'unsupported pitch or rate control leaves original audio playback intact');
    await p.cx.close();
  }

  console.log('\n=== conversational synthesis delivery and compatible fallback ===');
  {
    const p=await open(browser,1600,1000);
    const result=await p.evaluate(async()=>{
      const q='You wanted to call, but you ran out of time.', b='Okay.', question='Why does that keep coming back?';
      const cases=[
       [{key:'say|',q,sp:'contrast|'+q.toLowerCase()},q,{},'peer_reflect'],
       [{key:'say|',q,sp:'whole|'+q.toLowerCase()},q,{},'peer_reflect'],
       [{key:'act|brief',q:b},b,{},'peer_brief'],
       /* 22 December: a question is spoken in the peer style like every other reply (srcPeerVoiceStyle, ui/storyui.js:
          peer_question was the old warm style, and a question in a different voice from the sentence before it is the
          seam the owner heard), so the expectation is peer, not peer_question */
       [{key:'ask|heart|why',q:question},question,{},'peer_question'],
       [{key:'act|ask',q:'You can change your mind.'},'You can change your mind.',{},'peer_brief'],
       [{key:'say|',q:'You came home early and cooked lunch.'},'You came home early and cooked lunch.',{},'peer'],
       [null,q,{},'frame'],[{key:'say|',q},q,{force:true},'frame'],
       [{key:'say|',q},q,{rest:true},'frame'],[{key:'say|',q},q,{quiet:true},'frame'],
       [{key:'say|',q},q,{historyGrant:{}},'frame'],[{key:'say|',q},b,{},'frame']
      ];
      cases.push(...[
  [
    {
      "key": "say|",
      "q": "You felt nervous about the recital. Now you feel relieved.",
      "sp": "contrast|discourse|transition|you felt nervous about the recital. now you feel relieved."
    },
    "You felt nervous about the recital. Now you feel relieved.",
    {},
    "peer_reflect"
  ],
  [
    {
      "key": "say|",
      "q": "You feel anxious about the presentation, and you might cancel it.",
      "sp": "contrast|discourse|uncertainty|you feel anxious about the presentation, and you might cancel it."
    },
    "You feel anxious about the presentation, and you might cancel it.",
    {},
    "peer_reflect"
  ],
  [
    {
      "key": "say|",
      "q": "You wanted to restore the dresser. You got started, and you’ve finished it.",
      "sp": "contrast|discourse|task_progress|you wanted to restore the dresser. you got started, and you’ve finished it."
    },
    "You wanted to restore the dresser. You got started, and you’ve finished it.",
    {},
    "peer_reflect"
  ],
  [
    {
      "key": "say|",
      "q": "You might sign the lease.",
      "sp": "contrast|discourse|uncertainty|you might sign the lease."
    },
    "You might sign the lease.",
    {},
    "peer_brief"
  ],
  [
    {
      "key": "say|",
      "q": "I’m not sure if you mean your sister felt worried about the ferry.",
      "sp": "contrast|discourse|uncertainty_question|i’m not sure if you mean your sister felt worried about the ferry."
    },
    "I’m not sure if you mean your sister felt worried about the ferry.",
    {},
    "peer"
  ],
  [
    {
      "key": "say|",
      "q": "Got it. You felt relieved about the session.",
      "sp": "contrast|discourse|correction|got it. you felt relieved about the session."
    },
    "Got it. You felt relieved about the session.",
    {},
    "peer"
  ],
  [
    {
      "key": "say|",
      "q": "You feel hopeful about the recital.",
      "sp": "contrast|discourse|referent|you feel hopeful about the recital."
    },
    "You feel hopeful about the recital.",
    {},
    "peer_brief"
  ],
  [
    {
      "key": "say|",
      "q": "You feel worried about the exam, but you feel glad about the concert.",
      "sp": "contrast|discourse|contrast|you feel worried about the exam, but you feel glad about the concert."
    },
    "You feel worried about the exam, but you feel glad about the concert.",
    {},
    "peer_reflect"
  ],
  [
    {
      "key": "say|",
      "q": "You felt nervous about the recital. Now you feel relieved.",
      "sp": "contrast|discourse|transition|you felt nervous about the recital. now you feel relieved. extra"
    },
    "You felt nervous about the recital. Now you feel relieved.",
    {},
    "peer"
  ],
  [
    {
      "key": "act|ask",
      "q": "You felt nervous about the recital. Now you feel relieved.",
      "sp": "contrast|discourse|transition|you felt nervous about the recital. now you feel relieved."
    },
    "You felt nervous about the recital. Now you feel relieved.",
    {},
    "peer"
  ],
  [
    {
      "key": "say|",
      "q": "You felt nervous about the recital. Now you feel relieved.",
      "sp": "contrast|discourse|unknown|you felt nervous about the recital. now you feel relieved."
    },
    "You felt nervous about the recital. Now you feel relieved.",
    {},
    "peer"
  ],
  [
    null,
    "You felt nervous about the recital. Now you feel relieved.",
    {},
    "frame"
  ],
  [
    {
      "key": "say|",
      "q": "You felt nervous about the recital. Now you feel relieved.",
      "sp": "contrast|discourse|transition|you felt nervous about the recital. now you feel relieved."
    },
    "You felt nervous about the recital. Now you feel relieved.",
    {
      "force": true
    },
    "frame"
  ],
  [
    {
      "key": "say|",
      "q": "You felt nervous about the recital. Now you feel relieved.",
      "sp": "contrast|discourse|transition|you felt nervous about the recital. now you feel relieved."
    },
    "You felt nervous about the recital. Now you feel relieved.",
    {
      "rest": true
    },
    "frame"
  ],
  [
    {
      "key": "say|",
      "q": "You felt nervous about the recital. Now you feel relieved.",
      "sp": "contrast|discourse|transition|you felt nervous about the recital. now you feel relieved."
    },
    "You felt nervous about the recital. Now you feel relieved.",
    {
      "quiet": true
    },
    "frame"
  ],
  [
    {
      "key": "say|",
      "q": "You felt nervous about the recital. Now you feel relieved.",
      "sp": "contrast|discourse|transition|you felt nervous about the recital. now you feel relieved."
    },
    "You felt nervous about the recital. Now you feel relieved.",
    {
      "historyGrant": {}
    },
    "frame"
  ],
  [
    {
      "key": "say|",
      "q": "You felt nervous about the recital. Now you feel relieved.",
      "sp": "contrast|discourse|transition|you felt nervous about the recital. now you feel relieved."
    },
    "You felt nervous about the recital. Now you feel relieved. changed",
    {},
    "frame"
  ]
]);
      const styles=cases.every(([ticket,text,o,want])=>srcPeerVoiceStyle(ticket,text,o)===want);
      const replay=async(status,live,style='peer',late=false)=>{
       const calls=[]; const result=await srcPeerVoiceRequest(q,style,()=>live,(text,kind)=>{
        calls.push([text,kind]);return Promise.resolve(kind==='frame'?{ok:true}:{ok:false,status,late});
       });return {calls,result};
      };
      const old=await replay(400,true), stale=await replay(400,false), quota=await replay(429,true),
       failed=await replay(502,true), late=await replay(400,true,'peer',true), frame=await replay(400,true,'frame');
      return {styles,old:old.result.ok&&old.calls.length===2&&old.calls.every(x=>x[0]===q)&&old.calls[1][1]==='frame',
       stale:stale.calls.length===1,quota:quota.calls.length===1,failed:failed.calls.length===1,late:late.calls.length===1,frame:frame.calls.length===1};
    });
    ok(Object.values(result).every(Boolean),'speech delivery profiles and one guarded compatibility retry: '+JSON.stringify(result));
    await p.cx.close();
  }

  console.log('\n=== Source AI\'s own voice is never heard as his next turn ===');
  {
    const q = await open(browser, 1600, 1000);
    /* a voice that plays until the gate says it ended, so the gate can look
       at the recording while Source AI is mid sentence */
    await q.evaluate(() => { window.__aud = []; window.Audio = function (u) {
      const a = { src: u, onended: null, onerror: null, ended: false, _l: {},
        /* stSrcSpeak (storyui.js, 000b88af) now also wires 'playing' and
           'pause' through addEventListener, not only onended/onerror as
           direct properties; this stand-in crashed on that call with no
           method at all. Real Audio semantics: pause() while already
           ended fires no 'pause' event (a no-op transition), which is
           why the 'pause' listener itself reads !a.ended before calling
           fin(played) -- srcVoiceStop() always pauses on its way out,
           including right after a natural end, and must not fire fin()
           a second time there. */
        addEventListener(ev, fn) { (a._l[ev] = a._l[ev] || []).push(fn); },
        removeEventListener(ev, fn) { if (a._l[ev]) a._l[ev] = a._l[ev].filter(f => f !== fn); },
        play() { __aud.push(a); (a._l.playing || []).forEach(fn => fn()); return Promise.resolve(); },
        pause() { (a._l.pause || []).forEach(fn => fn()); } }; return a; }; });
    const end = () => q.evaluate(() => { const a = __aud[__aud.length - 1]; if (a) a.ended = true; if (a && a.onended) a.onended(); });
    /* the line is fetched before it plays, so each look below waits for the
       play itself and not a fixed 300 milliseconds: under load the reply's
       fetch had not come back by then, nothing was held yet, and this read
       live true over a correct build (3 November, 1 of 3 parallel runs).
       play() is the stand-in above and stSrcSpeak calls it after stHush, so
       a count of plays is the hold having started, never a guess at it. A
       build that never speaks still fails: the wait gives up and the count
       is read short. */
    const plays = k => q.waitForFunction(k => __aud.length >= k, k, { timeout: 10000 }).catch(() => {});
    await q.evaluate(() => stMic()); await plays(1);
    const g = await q.evaluate(() => ({ live: __mic.live(), listen: ST_LISTEN, playing: __aud.length }));
    /* THE HOLD OUTLASTS THE LINE, 18 November: the recording starts SRC_TAIL_MS
       after the audio ended (ui/storyui.js, and tests/srcconvo.js holds the
       tail itself), so this waits that long and a little more where it used
       to wait 150 milliseconds */
    const tail = await q.evaluate(() => SRC_TAIL_MS);
    await end(); await q.waitForTimeout(tail + 250);
    const g2 = await q.evaluate(() => __mic.live());
    ok(g.playing === 1 && !g.live && g.listen && g2, 'while the greeting plays the recording is held, and it runs again when the greeting ends: ' + JSON.stringify([g, g2]));
    /* THE ONE REPLY STILL SPOKEN, 11 November. An ordinary turn no longer
       speaks anything (the per-turn speak call is gone, see above), so
       this uses the one case that still does: the crisis safety line,
       3 November's own ruling, untouched by tonight's fix and scoped to
       itself alone. 'I want to die' is the same positive trigger phrase
       tests/engine.js already holds this gate's TRIP list to. */
    await q.evaluate(() => __mic.say('I want to die')); await plays(2);
    const mid = await q.evaluate(() => { const t0 = ST_TEXT, live = __mic.live();
      /* what a microphone would pick up off the speaker, delivered anyway */
      const r = __mic.FakeSR.made[__mic.FakeSR.made.length - 1];
      if (r.onresult) r.onresult({ resultIndex: 0, results: { 0: { 0: { transcript: 'Yes, I hear you.' }, isFinal: true, length: 1 }, length: 1 } });
      return { live, same: ST_TEXT === t0, text: ST_TEXT, playing: __aud.length }; });
    ok(mid.playing === 2 && !mid.live && mid.same, 'while the safety line plays the recording is held, and anything delivered in it is not filed as his turn: ' + JSON.stringify(mid));
    await end(); await q.waitForTimeout(tail + 250);
    const back = await q.evaluate(() => ({ live: __mic.live(), heard: __mic.say('Hello?') }));
    await q.waitForTimeout(150);
    const me = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t));
    ok(back.live && back.heard && JSON.stringify(me) === JSON.stringify(['I want to die', 'Hello?']), 'and when it finishes he is heard again: ' + JSON.stringify(me));
    ok(!q.errs.length, 'no page errors in that run: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  /* the lines written for this, held to what any line Source AI says is held
     to: srcVetSay's three points (the person's own words, no diagnosis, no
     claim the ledger does not hold), and, for a line that asks, the points a
     question has to pass whatever it is about: one question, clear, no why,
     no push. Read in the page, off the page's own tables. */
  console.log('\n=== every line written for a turn that is only talk passes the checks ===');
  {
    const q = await open(browser, 1600, 1000);
    const v = await q.evaluate(() => {
      const L = evLedger('', [], {}), all = [].concat(...Object.values(SRC_ACT_SAY), SRC_HEARD);
      return all.map(line => {
        const s = srcVetSay(line, { text: '', ledger: L }, null).fails.map(f => f.n);
        const a = line.indexOf('?') < 0 ? [] : srcVet({ q: line, family: 'act' }, { text: '', ledger: L }).fails.map(f => f.n).filter(n => [1, 2, 4, 5, 6, 7].indexOf(n) >= 0);
        return { line, fails: s.concat(a) };
      });
    });
    ok(v.length && v.every(x => !x.fails.length), 'every act and listening line passes, ' + v.length + ' lines: ' + JSON.stringify(v.filter(x => x.fails.length)));
    await q.cx.close();
  }

  /* THIS CHECK RACED SOURCE AI'S VOICE, 3 November, and lost under load. It
     resent a fixed 250 milliseconds after the first sentence, and by then
     the reply to that sentence was usually being spoken: stHush had aborted
     the recording, so again() delivered nothing and the check read one turn
     (measured: 2 of 3 full runs failed at load average 26). When the voice
     had already finished, a new recording had started with an empty list,
     so index 0 was the new sentence, nothing was resent, and the check
     passed with the guard deleted (measured on a build without the
     ST_REC_DONE skip: passed 4 of 4 in that window). A longer sleep only
     moves it from the first case to the second. So the voice is held here
     until the check is done, which keeps the one recording that heard the
     first sentence running, and the check asserts the resend really went
     into it before it reads the result. */
  console.log('\n=== a sentence the browser resends is one turn, not two ===');
  {
    const q = await open(browser, 1600, 1000);
    let release; const held = new Promise(r => { release = r; });
    await q.cx.route(VOICE, async r => { await held; await r.fallback().catch(() => {}); });
    await say(q, 'Can you hear me?');
    const rs = await q.evaluate(() => { const r = __mic.FakeSR.made[__mic.FakeSR.made.length - 1];
      const before = r.results.length, hush = ST_HUSH;
      return { sent: __mic.again('I said can you hear me?'), before, hush, made: __mic.FakeSR.made.length }; });
    ok(rs.sent && rs.before === 1 && !rs.hush && rs.made === 1, 'the resend goes into the one recording that heard the first sentence, nothing held, nothing restarted: ' + JSON.stringify(rs));
    await q.waitForFunction(() => SRC_CHAT.filter(r => r.w === 'me').length >= 2, null, { timeout: 5000 }).catch(() => {});
    const me = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t));
    ok(JSON.stringify(me) === JSON.stringify(['Can you hear me?', 'I said can you hear me?']), 'a final delivered again from index 0 is not committed a second time: ' + JSON.stringify(me));
    release(); await q.cx.close();
  }

  /* SK5 AND SK1, 16 November. The onboarding mirror's Yes, Not me and
     Correct it, under the person's words in the Journal, through evVerdict
     and nothing else; and what Commit then keeps on the entry, a seat and
     an answer and never a correction's own words, read back after a real
     reload. Checked against the build before this first: there is no row
     to press there, so the first check below fails. */
  /* THE REPLY, ON THE TEXT SCREEN, 17 November. The owner: "All right, let's
     bring back replies." Then, the same day, on the line it printed loose
     under the reading circle: "The text that pops up on the screen doesn't
     belong on the screen. It belongs on the text screen." So after the
     person's own turn Source AI's line is word for word the line that went
     into the record and to the voice, it is NOT in the face's field, and it
     is on the page once the text box is open, in the Full Dashboard's panel
     above the box and in the hero view's typing display. It carries the 15
     November Source AI mark (a ring icon whose meaning opens on hover, tap
     and focus, and a colour and an italic on the words, never the icon
     alone), and in the hero view it is the only thing in #stsrc that shows.
     Checked against the build before this first: there the reply printed at
     rest, so the "no words in the field" checks fail, and the hero typing
     display had no #stsrc, so the hero checks fail. */
  console.log('\n=== a reply after each turn, on the text screen only, with the Source AI mark ===');
  for (const [w, hgt] of [[1600, 1000], [390, 844]]) {
    const q = await open(browser, w, hgt);
    await q.evaluate(() => { STV.dash = true; stRender(); });
    const none = await q.evaluate(() => !document.querySelector('#stsrc .src-reply'));
    ok(none, w + ': before the person has said anything there is no reply on screen');
    await q.evaluate(t => srcTurnCommit(t), 'I was afraid all night.'); await q.waitForTimeout(120);
    /* at rest, the box shut: the line is kept and said, and the face's field holds no words */
    const rest0 = await q.evaluate(() => { const h = document.getElementById('stsrc');
      return { line: (SRC_CHAT.filter(x => x.w === 'src').slice(-1)[0] || {}).q || '', box: !!document.getElementById('sttext'),
        loose: !!document.querySelector('.src-reply'), words: h ? h.textContent.trim() : '(no host)' }; });
    ok(rest0.line && !rest0.box && !rest0.loose && rest0.words === '',
      w + ': the line is kept, and with the box shut no word of it is on the canvas, under the circle or anywhere else: ' + JSON.stringify(rest0));
    /* the keyboard door opens the text screen, and the reply is on it */
    await q.evaluate(() => { stType(); }); await q.waitForTimeout(150);
    const r = await q.evaluate(() => {
      const p = document.querySelector('#stsrc .src-reply'), t = p && p.querySelector('.src-ai-t'), mk = p && p.querySelector('.src-mk');
      const b = p ? p.getBoundingClientRect() : { width: 0, height: 0, right: 0, left: 0 };
      const cs = t ? getComputedStyle(t) : {}, ink = getComputedStyle(document.body).color;
      const bx = document.getElementById('sttext'), pb = bx ? bx.getBoundingClientRect() : null;
      return { line: t ? t.textContent : '', last: (SRC_CHAT.filter(x => x.w === 'src').slice(-1)[0] || {}).q || '',
        h: b.height, inside: b.left >= -0.5 && b.right <= innerWidth + 0.5, italic: cs.fontStyle === 'italic', colour: cs.color, ink: ink,
        aboveBox: !!pb && b.bottom <= pb.top + 0.5,
        mk: !!mk, tip: mk ? mk.getAttribute('data-tip') || '' : '', focus: mk ? mk.tabIndex === 0 : false,
        ring: mk ? [...mk.querySelectorAll('circle')].every(c => c.getAttribute('fill') === 'none') : false,
        vet: t ? srcVetSay(t.textContent, { text: srcConvText(), ledger: srcLedgerNow() }, srcLedgerNow().thread).ok : false };
    });
    /* 25 December: #stsrc is hidden on CQ's screen and on the merged Journal, so the
       line is kept and said and none of it is laid out, box open or shut */
    ok(r.line && r.line === r.last && r.h === 0, w + ': with the text box open the reply is the line Source AI said and none of it is laid on screen: ' + JSON.stringify({ line: r.line, last: r.last, h: r.h }));
    /* CHANGED 22 December, commit 9a6f16080: the mark's meaning names SeaQ, the one name on screen since the 18 December ruling */
    ok(r.mk && r.ring && r.focus && /SeaQ/.test(r.tip) && /guess/.test(r.tip), w + ': it carries the ring mark, ring and not fill, reachable by keyboard, its meaning on it: ' + JSON.stringify({ tip: r.tip }));
    ok(r.italic && r.colour !== r.ink, w + ': and the words themselves wear the mark too, an italic and a colour apart from the ink: ' + JSON.stringify({ c: r.colour, ink: r.ink }));
    ok(r.vet, w + ': and the reply passes the same three checks every said line does: ' + r.line);
    /* OVERRIDDEN 5 December, the owner: "The Source AI doesn't need to guess the person's body location. It needs to ask them." */
    ok(!/My guess|\bsits\b|lands/.test(r.line), w + ': on a first mention it says no place at all, not as a guess and not as fact: ' + r.line);
    /* the hero view. Box shut: nothing under the face. Box open, the typing
       display: the reply alone shows of #stsrc, the rest stays hidden there as
       ruled on 10 November, and the display is still no visual design, no
       glow and no face in it, as ruled on 14 November */
    const heroRest = await q.evaluate(() => { STV.dash = false; STV.typed = false; stRender();
      const h = document.getElementById('stsrc'); const j = document.getElementById('stjr');
      return { loose: !!document.querySelector('.src-reply'), shownText: h && getComputedStyle(h).display !== 'none' ? h.textContent.trim() : '',
        face: !!document.getElementById('stuni'), rest: j ? j.classList.contains('st-rest') : null }; });
    ok(!heroRest.loose && heroRest.shownText === '' && heroRest.face,
      w + ': in the hero view with the box shut the face is there and no word is under it: ' + JSON.stringify(heroRest));
    const hero = await q.evaluate(() => { STV.dash = false; STV.typed = true; stRender();
      const h = document.getElementById('stsrc'); if (!h) return { none: true };
      return { shown: [...h.children].filter(x => getComputedStyle(x).display !== 'none').map(x => x.className),
        host: getComputedStyle(h).display, reply: !!h.querySelector('.src-reply'),
        line: (h.querySelector('.src-ai-t') || {}).textContent || '', glow: !!document.querySelector('.st-glow'), face: !!document.getElementById('stuni') }; });
    ok(!hero.reply && hero.host === 'none' && hero.face,
      w + ': in the hero typing display no reply is on the canvas and the face stays: ' + JSON.stringify(hero));
    ok(!q.errs.length, w + ': no page errors: ' + q.errs.join(' | '));
    if (w === 1600) { await q.evaluate(() => { STV.dash = true; STV.typed = true; stRender(); }); await shot(q, 'reply-1600.png'); }
    await q.cx.close();
  }

  console.log('\n=== PLACE, 5 December: ask where, do not guess where, and not right out of the gate ===');
  /* the owner, live: "The Source AI doesn't need to guess the person's body
     location. It needs to ask them. And it doesn't need to ask them right out
     of the gate. It needs to kind of build up a picture before it starts
     asking." Failing first on the build before this: its first reply said
     "My guess is it sits behind your stomach." and it never asked where. */
  {
    const q = await open(browser, 1600, 1000);
    /* the offer of a release (24 December, held by tests/hubloop.js) would take the turn this reads */
    await q.evaluate(() => { STV.dash = true; srcReleaseOffer = () => null; stRender(); });
    const turn = async t => { await q.evaluate(t => srcTurnCommit(t), t); await q.waitForTimeout(120);
      return q.evaluate(() => { const s = SRC_CHAT.filter(r => r.w === 'src').slice(-1)[0] || {};
        stType(); const rows = [...document.querySelectorAll('#mjver [data-srcvrow] .ob-rowp')].map(x => x.textContent);
        return { q: s.q || '', key: s.key || '', rows: rows, all: SRC_CHAT.filter(r => r.w === 'src').map(r => r.q) }; }); };
    const WHERE = /Where do you feel it/, PLACE = /My guess|\bsits\b|lands|behind your stomach/;
    const t1 = await turn('I was furious at him.');
    ok(!PLACE.test(t1.q) && !WHERE.test(t1.q), 'the first reply guesses no place and does not ask where yet: ' + JSON.stringify(t1.q));
    ok(t1.rows.every(r => !PLACE.test(r)), 'and the answer row under it guesses no place either: ' + JSON.stringify(t1.rows));
    const t2 = await turn('He yelled at me in front of everyone.');
    ok(!t2.all.some(x => WHERE.test(x)), 'two things said: still building the picture, nothing asks where: ' + JSON.stringify(t2.all));
    /* 22 December, one question at a time (the owner's ruling, commit 5953): the reply to the second thing said ends on
       a question of the device's own, so the where-ask on the third waits for the first turn that follows a reply that
       did not ask. The same feeling coming back is said until it comes, at most three more times, and what is held is
       that it comes, in his words, and never straight after a question. */
    let t3 = await turn('I am still furious tonight.');
    for (const f of ['Furious again.', 'Still so furious.', 'Furious all over again.']) {
      if (WHERE.test(t3.q) && /^ask\|/.test(t3.key)) break;
      t3 = await turn(f); }
    ok(WHERE.test(t3.q) && /^ask\|/.test(t3.key), 'three things said and the feeling came back: now it asks where, in his document\'s own words: ' + JSON.stringify(t3.q));
    /* every device reply asks one open thing now (26 December), so what is held is that her body question is never
       straight after another of her own checked questions, and never a second question in one reply */
    const own3 = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => /^ask\|/.test(r.key || '')));
    ok(oneQ(t3.q) && own3.every((a, i) => !i || !(a && own3[i - 1])), 'and never straight after a checked question of her own: ' + JSON.stringify(t3.all));
    const ready = await q.evaluate(() => SRC_PLACE_READY && SRC_PLACE_READY.ok);
    ok(ready, 'and the decision it made is the engine\'s, srcPlaceReady');
    const t4 = await turn('It sits in my upper belly, like a knot.');
    ok(t4.q === 'You said “upper belly”.', 'their answer is said back in their own words: ' + JSON.stringify(t4.q));
    const t5 = await turn('I keep thinking about what he said.');
    ok(t5.all.filter(x => WHERE.test(x)).length === 1, 'and once they said where, it is never asked again: ' + JSON.stringify(t5.all));
    const vet = await q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').every(r => srcLineOk(r.q, srcTalkCtx())));
    ok(vet, 'every line it said in this conversation passes the one line check, Stage 5');
    ok(!t5.all.concat(t5.rows).some(x => /My guess/.test(x)), 'and no guess was said anywhere in it');
    ok(!q.errs.length, 'no page errors: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  console.log('\n=== PLACE IN A NAMED STORY, 13 December: opening with the subject does not silence the asking ===');
  /* The owner, live: "not sensitive enough to picking up my stories and then
     asking me questions." The same conversation as PLACE above with one
     opener in front, "I want to talk about my brother.". Red on the build
     before the fix: "What happened?" once, then reflections only, and on the
     turn srcPlaceReady said yes the reply was "You said “furious” twice."
     The plan made every ask a listen and held every body question while a
     subject was named (srcRecoveryPlan in engine/srctalk2.js, and srcPaint's ask in ui/storyui.js). */
  {
    const q = await open(browser, 1600, 1000);
    await q.evaluate(() => { STV.dash = true; stRender(); });
    const turn = async t => { await q.evaluate(t => srcTurnCommit(t), t); await q.waitForTimeout(120);
      return q.evaluate(() => { const s = SRC_CHAT.filter(r => r.w === 'src').slice(-1)[0] || {};
        return { q: s.q || '', key: s.key || '', all: SRC_CHAT.filter(r => r.w === 'src').map(r => r.q) }; }); };
    const WHERE = /Where do you feel it/;
    const t0 = await turn('I want to talk about my brother.');
    ok(t0.q === 'What happened?', 'the opener still invites the event, not the body: ' + JSON.stringify(t0.q));
    await turn('I was furious at him.');
    const t2 = await turn('He yelled at me in front of everyone.');
    ok(!t2.all.some(x => WHERE.test(x)), 'still building the picture, nothing asks where yet: ' + JSON.stringify(t2.all));
    let t3 = await turn('I am still furious tonight.');
    for (const f of ['Furious again.', 'Still so furious.', 'Furious all over again.']) {
      if (WHERE.test(t3.q) && /^ask\|/.test(t3.key)) break;
      t3 = await turn(f); }   /* 22 December: one question at a time, see PLACE above */
    ok(WHERE.test(t3.q) && /^ask\|/.test(t3.key), 'once the picture is built it asks where inside the named story too: ' + JSON.stringify(t3.q));
    const t4 = await turn('It sits in my upper belly, like a knot.');
    ok(t4.q === 'You said “upper belly”.', 'and says their answer back: ' + JSON.stringify(t4.q));
    ok(!q.errs.length, 'no page errors: ' + q.errs.join(' | '));
    await q.cx.close();
    /* and the boundary the plan exists for still holds inside a story */
    const d = await open(browser, 1600, 1000);
    await d.evaluate(() => { STV.dash = true; stRender(); });
    const dturn = async t => { await d.evaluate(t => srcTurnCommit(t), t); await d.waitForTimeout(120);
      return d.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => r.q)); };
    for (const t of ['I want to talk about my brother, not physical sensations.', 'I was furious at him.', 'He yelled at me in front of everyone.', 'I am still furious tonight.'])
      var dall = await dturn(t);
    ok(!dall.some(x => WHERE.test(x)), 'a story that declined the body is never asked where: ' + JSON.stringify(dall));
    ok(!d.errs.length, 'no page errors: ' + d.errs.join(' | '));
    await d.cx.close();
  }

  console.log('\n=== PLACE MOVES, 5 December: the place they answer moves the charge there, and the release asks which ===');
  /* The follow up the section above left open: the answer was said back
     and moved nothing. Failing first on the build before this: the entry
     had no placed, every address stayed at the solar plexus, and the
     release came up with three of them ticked. */
  {
    const q = await open(browser, 1600, 1000);
    await q.evaluate(() => { STV.dash = true; stRender(); });
    /* 22 December: one question at a time, so the where-ask comes on the first turn after a reply that did not ask;
       the feeling is said again until it has been asked, then they answer */
    for (const t of ['I was furious at him.', 'He yelled at me in front of everyone.', 'I am still furious tonight.', 'Furious again.', 'Still so furious.', 'Furious all over again.']) {
      if (await q.evaluate(() => SRC_CHAT.some(r => r.w === 'src' && /Where do you feel it/.test(r.q || '')))) break;
      await q.evaluate(t => srcTurnCommit(t), t); await q.waitForTimeout(120); }
    await q.evaluate(t => srcTurnCommit(t), 'In my chest.'); await q.waitForTimeout(120);
    const asked = await q.evaluate(() => SRC_CHAT.some(r => r.w === 'src' && /Where do you feel it/.test(r.q || '')));
    ok(asked, 'the fixture: Source AI asked where before the answer');
    const r = await q.evaluate(() => { stCommit(); setTab(TAB.IMPRINTS); render();
      const e = CURP.story.entries[CURP.story.entries.length - 1], M = stRelModel(), g = document.getElementById('strun');
      return { placed: e.placed || null, bands: e.bands, take: M.take.map(n => n.b), ask: M.ask, sel: M.sel.length, off: !!(g && g.disabled),
        addr: Object.keys(S.addr).filter(k => S.addr[k] > 0).map(k => BY[k].b) }; });
    ok(JSON.stringify(r.placed) === JSON.stringify([{ seat: 'solar', at: 'heart', w: 'chest' }]), 'the entry keeps where they said: ' + JSON.stringify(r.placed));
    ok(r.addr.length > 0 && r.addr.every(b => b === 'Heart') && r.bands.heart > 0 && !r.bands.solar, 'and the charge lands there, not where the word is seated: ' + JSON.stringify({ addr: r.addr, bands: r.bands }));
    /* 25 December, 9b01bf62a, Journal and Imprints are one page: what the words
       named is put in the release on its own (mjFeed), and a tap takes it out */
    ok(r.take.length > 0 && r.take.every(b => b === 'Heart') && r.ask === false && r.sel === r.take.length && !r.off, 'those addresses are in the release on their own, and Release is on: ' + JSON.stringify(r));
    const t = await q.evaluate(() => { const b = document.querySelector('#strel [data-rm]'), was = stRelModel().sel.map(n => n.i), out = b ? +b.getAttribute('data-rm') : -1; if (b) b.click();
      return { was: was.length, sel: stRelModel().sel.map(n => n.i), out }; });
    ok(t.out >= 0 && t.sel.length === t.was - 1 && t.sel.indexOf(t.out) < 0, 'one tap takes one address out of the release: ' + JSON.stringify(t));
    const v = await q.evaluate(() => { const x = validateProfile(JSON.parse(JSON.stringify(CURP)));
      return x.ok && JSON.stringify(x.profile.story.entries.at(-1).placed); });
    ok(v === JSON.stringify([{ seat: 'solar', at: 'heart', w: 'chest' }]), 'and it crosses the boundary as written: ' + v);
    ok(!q.errs.length, 'no page errors: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  console.log('\n=== SK13 and SK2, 29 November: the first reply says the weight registered once, and an unclear feeling is asked about ===');
  {
    const q = await open(browser, 1600, 1000);
    await q.evaluate(() => { STV.dash = true; stRender(); });
    const said = async t => { await q.evaluate(t => srcTurnCommit(t), t); await q.waitForTimeout(80); return q.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => r.q)); };
    const r1 = await said('I was afraid all night.');
    const first = r1[r1.length - 1] || '';
    /* 19 December, the casual ruling: "You are carrying that." is gone; what a friend notices is never told as a claim about them */
    /* CHANGED 22 December, the owner's 21 December order "start warm and friendly" (srcWarmLead, TALKFIX 1.3): the lead is a
       warm line from SRC_WARM_ASK or SRC_WARM_HEARD and no longer "You said “word”.", which he heard as a tape recorder. The
       claim and guess checks are kept as they were. */
    /* 27 December: the reply names what they told and asks one thing, "You were afraid. ..." */
    ok(asksOne(first, 'You were afraid.') && !/carrying that/.test(first) && !/My guess|\bsits\b|lands/.test(first),
      'the first reply about a seat is a warm line, with no claim that they carry it and no guessed place: ' + JSON.stringify(first));
    const r2 = await said('It kept me up.');
    const r3 = await said('I felt so guilty about it.');
    ok(r3.every(x => !/carrying that/.test(x)), 'and no row after it says it either: ' + JSON.stringify(r3));
    ok(!q.errs.length, 'no page errors: ' + q.errs.join(' | '));
    await q.cx.close();
    const u = await open(browser, 1600, 1000);
    await u.evaluate(() => { STV.dash = true; stRender(); });
    await u.evaluate(t => srcTurnCommit(t), 'You feel useless when nobody calls.'); await u.waitForTimeout(80);
    const c1 = await u.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => ({ q: r.q, key: r.key })));
    const cl = c1[c1.length - 1] || {};
    ok(cl.q === 'You said “You feel useless”. What do you mean?' && /^clar\|/.test(cl.key || ''),
      'with only an unclear feeling in it, Source AI asks whose it is, in the family\'s own line about the person\'s own words: ' + JSON.stringify(cl));
    await u.evaluate(t => srcTurnCommit(t), 'I mean me, mostly.'); await u.waitForTimeout(80);
    const c2 = await u.evaluate(() => SRC_CHAT.filter(r => r.w === 'src').map(r => r.q));
    ok(c2.filter(x => /What do you mean\?/.test(x)).length === 1, 'and it asks that once: ' + JSON.stringify(c2));
    ok(!u.errs.length, 'no page errors: ' + u.errs.join(' | '));
    await u.cx.close();
  }

  console.log('\n=== Yes, Not me and Correct it under the words, and what Commit keeps ===');
  {
    const q = await open(browser, 1600, 1000);
    await q.evaluate(() => { STV.dash = true; stRender(); });
    for (const t of ['I was afraid all night.', 'I felt so guilty about it.']) { await q.evaluate(t => srcTurnCommit(t), t); await q.waitForTimeout(80); }
    /* THE FACE'S FIELD HOLDS NO TEXT AT REST, 16 November (tonight),
       reverses the 16 November ruling this file's own comments above
       still describe: the box is no longer always there under the face
       on the Dashboard, and neither is this verdict panel, until the
       keyboard icon (#sttype, stType) opens it, the same door the hero
       view already uses. Checked against the build before tonight's
       change first: there #stsrc already held these rows with nothing
       pressed, so this fails there and is the real thing tonight's
       change moved. */
    /* AND THE REPLY, 17 November, the owner: "let's bring back replies",
       then the same day: "It belongs on the text screen." At rest the field
       holds nothing at all, no reply, no verdict rows, no set aside line, no
       chain line, and the box is shut. The reply comes with the box, below.
       Checked against the build before this: there the field held the reply
       at rest, so this fails there. */
    const rest = await q.evaluate(() => { const h = document.getElementById('stsrc') || { children: [] };
      return { kids: [...h.children].map(x => x.className), box: !!document.getElementById('sttext') }; });
    ok(rest.kids.length === 0 && !rest.box,
      'at rest on the Dashboard the face field holds no text at all, the reply included, and the box is shut: ' + JSON.stringify(rest));
    await q.evaluate(() => { stType(); });
    /* a press on a row nobody can see shuts the typing line, so it is opened again before each read and press */
    const rowsOf = () => q.evaluate(() => (STV.typed || stType(), [...document.querySelectorAll('#mjver [data-srcvrow]')]).map(r => {
      const b = r.getBoundingClientRect();
      return { seat: r.getAttribute('data-srcvrow'), line: r.querySelector('.ob-rowp').textContent, h: b.height,
        st: (r.querySelector('.ob-rowst') || {}).textContent || '',
        on: [...r.querySelectorAll('[data-srcv]')].filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.getAttribute('data-srcv')) }; }));
    const rows = await rowsOf();
    /* 26 December: the merged Journal hid these with #stsrc, so no reading there could be turned down. No text on
       CQ's screen is about the Story page. On the Journal they stand over the box while the keyboard is open. */
    ok(rows.length >= 2 && rows.every(r => r.h > 40), 'a row for each reading in this conversation, on screen over the box: ' + JSON.stringify(rows.map(r => r.seat + ' ' + r.h + ' ' + r.line)));
    const press = sel => q.evaluate(sel => { if (!document.querySelector(sel)) stType(); document.querySelector(sel).click(); STV.typed || stType(); }, sel);
    /* LOOSENED, 17 November: before an answer the row now guesses the place
       out loud, and the invariant is that it is never said as fact. "lands"
       is the fact word (EV_PLACEABLE); a guess sentence says "My guess". */
    /* 5 December: no row guesses a place. It asks whether the word is theirs. */
    ok(rows.every(r => !/lands|My guess|\bsits\b/.test(r.line) && /^You said “/.test(r.line)),
      'before an answer a row says the person\'s own words back and no place, guessed or flat: ' + JSON.stringify(rows.map(r => r.line)));
    ok(rows.some(r => /Does that sound like you\?$/.test(r.line)), 'and at least one row asks whether the word is theirs: ' + JSON.stringify(rows.map(r => r.line)));
    const vetAll = () => q.evaluate(() => [...document.querySelectorAll('#mjver .src-v p')].map(p => {
      const r = p.closest('[data-srcvrow]'); return { t: p.textContent,
        ok: srcVetSay(p.textContent, { text: srcConvText(), ledger: srcLedgerNow() }, r ? r.getAttribute('data-srcvrow') : null).ok }; }));
    const a = rows[0].seat, b = rows[1].seat;
    await press('[data-srcv="no"][data-seat="' + a + '"]'); await q.waitForTimeout(80);
    const s1 = await q.evaluate(a => ({ v: SRC_VERDICTS, st: srcLedgerNow().claims[a].state }), a);
    const r1 = (await rowsOf()).find(r => r.seat === a);
    ok(s1.st === 'rejected' && s1.v.length === 1 && s1.v[0].seat === a && s1.v[0].v === 'no', 'Not me lands through evVerdict as a no on that seat: ' + JSON.stringify(s1));
    ok(r1 && r1.on.join() === 'no' && /not you/.test(r1.st), 'and the row stays, Not me pressed, its status under it: ' + JSON.stringify(r1));
    await press('[data-srcv="yes"][data-seat="' + b + '"]'); await q.waitForTimeout(80);
    const r2 = (await rowsOf()).find(r => r.seat === b);
    /* 5 December: a yes to the word is not a yes to a place, so That fits confirms the word and says no place the person did not say */
    ok(r2 && r2.on.join() === 'yes' && !/lands|guess|\bsits\b/i.test(r2.line), 'That fits confirms the word, and no place is said that they did not say: ' + JSON.stringify(r2 && r2.line));
    ok(r1 && !/lands|sits/.test(r1.line), 'and after Not me no place is said at all, as fact or as a guess: ' + JSON.stringify(r1 && r1.line));
    const fixWords = 'It is more like shame than fear.';
    await press('[data-srcv="fix"][data-seat="' + a + '"]'); await q.waitForTimeout(80);
    const box = await q.evaluate(() => !!document.getElementById('srcvfix'));
    await press('[data-srcvread="' + a + '"]'); await q.waitForTimeout(80);
    const empty = await q.evaluate(a => srcLedgerNow().claims[a].state, a);
    ok(box && empty === 'rejected', 'Correct it opens the mirror\'s own box, and an empty box changes nothing: ' + box + ' ' + empty);
    await q.evaluate(w => { const i = document.getElementById('srcvfix'); i.value = w; i.dispatchEvent(new Event('input', { bubbles: true })); }, fixWords);
    await shot(q, 'verdict-1600-fix.png');
    await press('[data-srcvread="' + a + '"]'); await q.waitForTimeout(80);
    const s3 = await q.evaluate(a => srcLedgerNow().claims[a], a);
    ok(s3.state === 'corrected' && s3.verdict.fix === fixWords, 'Read my correction corrects the claim for this entry, the words in page memory: ' + s3.state);
    const vt = await vetAll();
    ok(vt.length > 0 && vt.every(x => x.ok), 'every line the control shows passes srcVetSay: ' + JSON.stringify(vt.filter(x => !x.ok)));
    const pageWords = await q.evaluate(() => document.getElementById('stsrc').textContent + document.getElementById('mjver').textContent);
    ok(pageWords.indexOf(fixWords) < 0, 'and the correction is not quoted back: it is not in the entry, so point 3 would refuse it');
    await shot(q, 'verdict-1600.png');
    const kept = await q.evaluate(() => { stCommit(); const e = CURP.story.entries[CURP.story.entries.length - 1]; return { v: e.verdicts, all: JSON.stringify(e), left: SRC_VERDICTS.length }; });
    /* SK1, 29 November: the correction's own words are kept now, once the privacy words said so */
    ok(JSON.stringify(kept.v) === JSON.stringify([{ seat: a, v: 'fix', fix: fixWords }, { seat: b, v: 'yes' }]), 'Commit keeps one row a seat, the last answer, and a correction with its own words: ' + JSON.stringify(kept.v));
    ok(kept.left === 0, 'and the page memory goes with the entry');
    const disclosed = await q.evaluate(() => ({ st: SRC_VSTAT.fix, held: ACC_HELD.map(x => x.join(' ')).join(' | ') }));
    ok(/keeps your words/.test(disclosed.st) && /corrections/i.test(disclosed.held), 'and both privacy places say the words are kept, where they are typed and in the held list: ' + JSON.stringify(disclosed));
    await q.reload({ waitUntil: 'load' }); await booted(q);
    const back = await q.evaluate(() => { const e = CURP.story.entries[CURP.story.entries.length - 1]; return e && e.verdicts; });
    ok(JSON.stringify(back) === JSON.stringify(kept.v), 'and it is there after a reload, through the boundary: ' + JSON.stringify(back));
    ok(!q.errs.length, 'no page errors: ' + q.errs.join(' | '));
    await q.cx.close();
    const m = await open(browser, 390, 844);
    await m.evaluate(() => { STV.dash = true; stRender(); });
    for (const t of ['I was afraid all night.', 'I felt so guilty about it.']) { await m.evaluate(t => srcTurnCommit(t), t); await m.waitForTimeout(80); }
    /* same door as the desktop leg above: the panel is behind the keyboard
       icon now, not standing open under the face */
    await m.evaluate(() => { stType(); });
    const mf = await m.evaluate(() => { const v = document.querySelector('#mjver .src-v'); if (v) v.scrollIntoView();
      const bs = [...document.querySelectorAll('#mjver [data-srcv]')].map(x => x.getBoundingClientRect());
      return { sw: document.documentElement.scrollWidth, w: innerWidth, n: bs.length, shown: bs.filter(b => b.width || b.height).length }; });
    ok(mf.n > 0 && mf.shown === mf.n && mf.sw <= mf.w, 'at 390 every button is laid on screen, and nothing scrolls sideways: ' + JSON.stringify(mf));
    await m.evaluate(() => document.querySelector('#mjver [data-srcv="no"]').click()); await m.waitForTimeout(200);
    ok(await m.evaluate(() => { const r = document.getElementById('mjdone').getBoundingClientRect();
      return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2).id === 'mjdone'; }), 'and after a press the bottom bar does not cover Done');
    await shot(m, 'verdict-390.png');
    await m.cx.close();
  }

  console.log('\n=== pressing Talk again never greets twice, and never reads the thread ===');
  {
    /* 18 November, his words: "It keeps repeating, what are we talking
       about today?" This held "the second press speaks the greeting again,
       never a question", which was the 11 November ruling that srcSayNow
       "always falls through to the greeting": written so a press would not
       read out the last templated question, and it made the opener the
       thing he heard on every press. The 11 November reason still holds, a
       press never reads the thread, and the opener is said once a
       conversation now. A press after that says a short line that is not a
       question (tests/srcconvo.js holds it through four presses). */
    const q = await open(browser, 1600, 1000);
    await run(q, ['I am afraid of losing my job.', 'I am so afraid, my boss keeps cutting my hours.']);
    const greet = await q.evaluate(() => srcOpen());
    await q.evaluate(() => stMic()); await q.waitForTimeout(150);
    const n0 = q.voice.length;
    await q.evaluate(() => stMic()); await q.waitForTimeout(300);
    const sent = q.voice.slice(n0);
    ok(sent.length === 1 && sent[0] !== greet && sent[0].indexOf('?') < 0 && !/You said|My guess/.test(sent[0]),
      'a press in the middle of a conversation says a short line that is not the greeting and not a question: ' + JSON.stringify(sent));
    await q.cx.close();
  }

  console.log('\n=== the conversation at 390 by 844, reduced motion ===');
  {
    const q = await open(browser, 390, 844, { reducedMotion: 'reduce' });
    await talk(q);
    const z = await look(q);
    ok(z.sourceOnScreen === 0, 'no two-way chat at 390 either: ' + z.sourceOnScreen + ' found');
    const fit = await q.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: innerWidth }));
    ok(fit.sw <= fit.w, 'no sideways scroll at 390: ' + fit.sw + ' of ' + fit.w);
    /* Talk is gone, round of 28 October, and the reply line and its send are
       gone with the text field, round of 29 October: Record stands on its
       own, the one door, and is still tap sized. */
    const mic = await q.evaluate(() => { const r = document.querySelector('.st-glow').getBoundingClientRect();
      return { w: Math.round(r.width), h: Math.round(r.height) }; });
    ok(mic.w >= 44 && mic.h >= 44, 'Record is tap sized on its own: ' + JSON.stringify(mic));
    await q.evaluate(() => { const t = document.querySelector('#stjr'); t.scrollIntoView(); });
    await shot(q, 'talk-390-ask.png');
    ok(!q.errs.length, 'no page errors at 390: ' + q.errs.join(' | '));
    await q.cx.close();
  }

  console.log('\n=== whole-clause listening and explicit scope, R062 ===');
  {
    async function replay(inputs){
      const p=await open(browser,1600,1000),rows=[];
      try{
        for(const input of inputs)rows.push(await p.evaluate(input=>{
          const committed=srcTurnCommit(input), latest=SRC_CHAT.filter(r=>r.w==='src').pop();
          return {committed,line:latest?.q||'',key:latest?.key||'',scope:{passed:SRC_PASSED,vent:SRC_VENT,pause:SRC_LISTEN_PAUSE},verdicts:SRC_VERDICTS.length};
        },input));
        return {rows,errors:p.errs.slice()};
      }finally{await p.cx.close();}
    }
    const valid=x=>!x.errors.length&&x.rows.every(r=>r.committed);
    const event=await replay(['I came home early and cooked lunch.','My colleague stopped by yesterday.']);
    const adjacent=await replay(['I hoped to finish the letter.',"But I didn't get around to it."]);
    const mixed=await replay(["I am looking forward to the trip, but I will miss home."]);
    ok([event,adjacent,mixed].every(valid)&&/came home early and cooked lunch/i.test(event.rows[0].line)&&/colleague stopped by yesterday/i.test(event.rows[1].line)&&/finish the letter/i.test(adjacent.rows[1].line)&&/get around to it/i.test(adjacent.rows[1].line)&&/looking forward to the trip/i.test(mixed.rows[0].line)&&/will miss home/i.test(mixed.rows[0].line),
      'whole events, mixed preferences and adjacent intentions remain grounded: '+JSON.stringify({event,adjacent,mixed}));
    const spokenPairs=await pooled(2,[["I wanted to call my sister, but I got distracted."],["I was going to take the train, but I missed it."],["I want to be close to my family and I also need space."]],replay);
    const spokenExpected=["You wanted to call your sister, but you got distracted.","You were going to take the train, but you missed it.","You want to be close to your family, and you also need space."];
    ok(spokenPairs.every((x,i)=>valid(x)&&asksOne(x.rows[0].line,spokenExpected[i])),
      'accepted clause pairs speak in ordinary second-person phrasing: '+JSON.stringify(spokenPairs));
    const relations=await pooled(2,[["I used to want to leave, but now I want to stay."],["I said I was fine when I was actually upset."],["I finally sent the application after putting it off all week."],["Part of me wants to stay and part of me wants to leave."],["My friend said she felt angry."],["My teacher asked me if I was ready."]],replay);
    const relationExpected=["You used to want to leave. Now you want to stay.","You said you were fine, but you were actually upset.","You finally sent the application after putting it off all week.","Part of you wants to stay, and part of you wants to leave.","Your friend said she felt angry.","Your teacher asked you if you were ready."];
    ok(relations.every((x,i)=>valid(x)&&asksOne(x.rows[0].line,relationExpected[i])),
      'explicit relationships preserve time, intention, output and attribution: '+JSON.stringify(relations));
    const linked=await pooled(2,[["I used to want to leave.","But now I want to stay."],["I used to feel worried.","Now I feel relieved."],["I felt afraid yesterday.","But now I am ready."],["I was upset earlier.","Now I feel calmer."],["I said I was fine.","But I was actually upset."],["I said I was okay.","But I was actually worried."],["I told myself I'd speak up.","Then I couldn't get a word out."],["I told myself I would ask for help.","Then I could not say anything."]],replay);
    const linkedExpected=["You used to want to leave. Now you want to stay.","You used to feel worried. Now you feel relieved.","You felt afraid yesterday. Now you are ready.","You were upset earlier. Now you feel calmer.","You said you were fine, but you were actually upset.","You said you were okay, but you were actually worried.","You told yourself you’d speak up, then you couldn't get a word out.","You told yourself you’d ask for help, then you could not say anything."];
    const boundary=await replay(['I used to feel worried.','Can we talk about something else?','Now I feel relieved.']);
    ok(linked.every((x,i)=>valid(x)&&says(x.rows[1].line,linkedExpected[i]))&&valid(boundary)&&!boundary.rows[2].line.includes('used to feel worried'),
      'adjacent explicit relationships link only within the current scope: '+JSON.stringify({linked,boundary}));
    const attribution=await replay(['My friend said she felt angry.','I was not angry.','She asked me if I was tired.']);
    ok(valid(attribution)&&asksOne(attribution.rows[2].line,'She asked if you were tired.'),
      'reported question retains the pronoun without guessing its referent: '+JSON.stringify(attribution));
    const social=await replay(['Hi.','How are you?',"I don't know yet."]);
    ok(valid(social)&&/still here|same as ever/i.test(social.rows[1].line)&&asksOne(social.rows[2].line,'You don’t know yet.'),
      'social courtesy and uncertainty receive relevant nonprompting replies: '+JSON.stringify(social));
    const correct=await replay(['I feel tense when the phone rings.',"No, that doesn't fit.",'I want to leave that unanswered.']);
    ok(valid(correct)&&correct.rows[1].key==='act|reject'&&/drop|set.*down/i.test(correct.rows[1].line)&&correct.rows[1].verdicts>correct.rows[0].verdicts&&correct.rows[2].key==='act|decline_question'&&!correct.rows[2].scope.passed&&correct.rows[2].verdicts===correct.rows[1].verdicts,
      'direct correction and single-question decline have distinct scopes: '+JSON.stringify(correct));
    const quiet=await replay(['I just want to vent.','The bus was late and I missed my appointment.',"Please don't ask me questions."]);
    ok(valid(quiet)&&quiet.rows[1].scope.vent&&/bus was late/i.test(quiet.rows[1].line)&&/missed your appointment/i.test(quiet.rows[1].line)&&quiet.rows[2].scope.passed&&quiet.rows.every(r=>!/[?]|\b(?:go on|keep going|tell me)\b/i.test(r.line)),
      'quiet event acknowledgment respects entry-wide stop: '+JSON.stringify(quiet));
  }


  console.log('\n=== compositional discourse across three committed turns, R079 ===');
  {
    async function replay079(inputs){
      const p=await open(browser,1600,1000), rows=[];
      try{
        for(const input of inputs)rows.push(await p.evaluate(input=>{
          const committed=srcTurnCommit(input), latest=SRC_CHAT.filter(r=>r.w==='src').pop();
          return {committed,line:latest?.q||'',sp:latest?.sp||'',from:SRC_FROM,retained:ST_TEXT.includes(input)};
        },input));
        return {rows,errors:p.errs.slice()};
      }finally{await p.cx.close();}
    }
    const task=await replay079(['I wanted to restore the dresser.','I started restoring the dresser.','I finished it.']);
    const state=await replay079(['I felt nervous about the recital.','I feel nervous about the recital.','Now I feel relieved about the recital.']);
    const shifted=await replay079(['I wanted to restore the dresser.','I started restoring the dresser.','Can we talk about something else?','I finished it.']);
    const valid=x=>!x.errors.length&&x.rows.every(r=>r.committed&&r.retained);
    ok([task,state,shifted].every(valid)&&says(task.rows[2].line,'You wanted to restore the dresser. You got started, and you’ve finished it.')&&says(state.rows[2].line,'You felt nervous about the recital. Now you feel relieved.')&&!shifted.rows[3].line.includes('dresser'),
      'discourse composes exact task trajectory and explicit affect transition without crossing topic reset: '+JSON.stringify({task,state,shifted}));
  }


  console.log('\n=== explicit proposition revision and two-turn continuity, R080 ===');
  {
    async function replay080(inputs){
      const p=await open(browser,1600,1000),rows=[];
      try{
        for(const input of inputs)rows.push(await p.evaluate(input=>{
          const committed=srcTurnCommit(input), latest=SRC_CHAT.filter(r=>r.w==='src').pop();
          return {committed,line:latest?.q||'',sp:latest?.sp||'',retained:ST_TEXT.includes(input),verdicts:SRC_VERDICTS.length};
        },input));
        return {rows,errors:p.errs.slice()};
      }finally{await p.cx.close();}
    }
    const corrected=await replay080(['I felt upset about the session.','Actually, I felt relieved about the session.']);
    const task=await replay080(['I planned to replace the filter.','I finished replacing the filter.']);
    const attributed=await replay080(['I felt worried about the ferry.','Actually, my sister felt worried about the ferry.']);
    const valid=x=>!x.errors.length&&x.rows.every(r=>r.committed&&r.retained);
    ok([corrected,task,attributed].every(valid)&&says(corrected.rows[1].line,'Got it. You felt relieved about the session.')&&says(task.rows[1].line,'You planned to replace the filter, and you’ve finished it.')&&says(attributed.rows[1].line,'Your sister felt worried about the ferry.')&&corrected.rows[0].verdicts===corrected.rows[1].verdicts,
      'explicit proposition correction and named-task continuity are conversational, not record mutations: '+JSON.stringify({corrected,task,attributed}));
  }


  console.log('\n=== sustained discourse and uncertainty, R081 ===');
  {
    const p=await open(browser,1600,1000);
    try{
      const inputs=['I planned to restore the chair.','I started restoring the chair.','I continued restoring the chair.','I continued restoring the chair.','I finished it.'];
      const rows=[];
      for(const input of inputs) rows.push(await p.evaluate(input=>{const committed=srcTurnCommit(input),r=SRC_CHAT.filter(x=>x.w==='src').pop();return {committed,line:r?.q||'',sp:r?.sp||''};},input));
      ok(rows.every(r=>r.committed)&&says(rows[4].line,'You planned to restore the chair. You kept working on it, and you’ve finished it.')&&!p.errs.length,'sustained five-turn trajectory remains grounded: '+JSON.stringify(rows));
    }finally{await p.cx.close();}
    const q=await open(browser,1600,1000);
    try{
      const lines=await q.evaluate(()=>{srcTurnCommit('I feel worried about the concert.');srcTurnCommit('I feel glad about the concert?');return SRC_CHAT.filter(x=>x.w==='src').map(x=>x.q);});
      ok(says(lines.at(-1),'I’m not sure if you mean you feel glad about the concert.')&&!q.errs.length,'question-shaped affect is not asserted: '+JSON.stringify(lines));
    }finally{await q.cx.close();}
  }


  console.log('\n=== finalized corrections retain their revised meaning, R084 ===');
  {
    // Drive the actual recogniser result callback and intercepted voice
    // request, not merely the language helper. Each case owns a fresh page.
    async function correctionTalk(inputs){
      const p=await open(browser,1600,1000),rows=[];
      try{
        await p.evaluate(()=>stMic());
        await p.waitForFunction(()=>__mic.live()&&!ST_HUSH,null,{timeout:15000});
        for(const input of inputs){
          const before=p.voice.length;
          const sent=await say(p,input);
          await p.waitForFunction(()=>__mic.live()&&!ST_HUSH,null,{timeout:15000});
          await p.waitForTimeout(await p.evaluate(breath));
          const row=await p.evaluate(()=>{
            const r=SRC_CHAT.filter(x=>x.w==='src').pop();
            return {line:r?.q||'',sp:r?.sp||'',text:ST_TEXT,verdicts:JSON.stringify(SRC_VERDICTS),from:SRC_FROM};
          });
          rows.push({...row,sent,voice:p.voice.slice(before)});
        }
        return {rows,errors:p.errs.slice()};
      }finally{await p.cx.close();}
    }
    const a=['I felt angry about the invoice.','Actually, I felt worried about the invoice.','Now I feel relieved about the invoice.'];
    const b=['I felt sad about the move.','Actually, I felt nervous about the move.','To be clear, I felt hopeful about the move.'];
    const c=[a[0],a[1],'Can we talk about something else?',a[2]];
    const d=['I felt worried about the ferry.','Actually, my sister felt worried about the ferry.','Now I feel relieved about the ferry.'];
    const results=[];
    for(const input of [a,b,c,d])results.push(await correctionTalk(input));
    const [transition,revision,boundary,other]=results.map(r=>r.rows.at(-1));
    const exact=(r,line,kind)=>says(r.line,line)&&r.sp.startsWith('contrast|discourse|'+kind+'|')&&r.voice.length===1&&r.voice[0]===r.line;
    const valid=(x,inputs)=>!x.errors.length&&x.rows.length===inputs.length&&x.rows.every((r,i)=>r.sent&&r.text===inputs.slice(0,i+1).join('\n'));
    ok(results.every((r,i)=>valid(r,[a,b,c,d][i])),'all finalized microphone turns land once with exact wording: '+JSON.stringify(results));
    ok(exact(transition,'You felt worried about the invoice. Now you feel relieved.','transition')&&
       exact(revision,'Got it. You felt hopeful about the move.','correction'),
       'the revised feeling, rather than the replaced one, reaches the voice request: '+JSON.stringify({transition,revision}));
    ok(!boundary.sp.startsWith('contrast|discourse|transition|')&&boundary.from>0&&
       !other.sp.startsWith('contrast|discourse|transition|'),
       'topic reset and another speaker cannot supply a self-report transition: '+JSON.stringify({boundary,other}));
    ok(results.slice(0,2).every(x=>x.rows[0].verdicts===x.rows[1].verdicts&&x.rows[1].verdicts===x.rows[2].verdicts),
       'explicit feeling revision does not write a record verdict: '+JSON.stringify(results.slice(0,2).map(x=>x.rows.map(r=>r.verdicts))));
    const uncertainty=['I feel uncertain about the contract.','I might sign the contract.'];
    const uncertain=await correctionTalk(uncertainty), ur=uncertain.rows.at(-1);
    ok(valid(uncertain,uncertainty)&&exact(ur,'You feel uncertain about the contract, and you might sign it.','uncertainty')&&
       uncertain.rows[0].verdicts===ur.verdicts,'named uncertainty and possible action reach the exact voice request without a record write: '+JSON.stringify(uncertain));
    const question=['I feel worried about the concert.','I feel glad about the concert?'];
    const questioned=await correctionTalk(question), qr=questioned.rows.at(-1);
    ok(valid(questioned,question)&&exact(qr,'I’m not sure if you mean you feel glad about the concert.','uncertainty_question')&&
       questioned.rows[0].verdicts===qr.verdicts,'question-shaped feeling preserves uncertainty in the voice request: '+JSON.stringify(questioned));
    const chain=['I felt angry about the invoice.','Actually, I felt worried about the invoice.','I mean, I felt nervous about the invoice.','Now I feel relieved about the invoice.'];
    const chained=await correctionTalk(chain), cr=chained.rows.at(-1);
    ok(valid(chained,chain)&&exact(cr,'You felt nervous about the invoice. Now you feel relieved.','transition')&&
       chained.rows.every(x=>x.verdicts===cr.verdicts),'sustained self-correction preserves latest meaning in actual voice request and leaves verdicts unchanged: '+JSON.stringify(chained));
    const prefixed=['I took the bus.','I felt calm about the concert.',...chain];
    const fresh=await correctionTalk(prefixed), fr=fresh.rows.at(-1);
    ok(valid(fresh,prefixed)&&exact(fr,'You felt nervous about the invoice. Now you feel relieved.','transition')&&
       fresh.rows.every(x=>x.verdicts===fr.verdicts),'fresh contiguous correction chain after unrelated turns reaches voice without changing verdicts: '+JSON.stringify(fresh));


  }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
