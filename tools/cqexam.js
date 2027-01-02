#!/usr/bin/env node
/* CQ'S EXAM. Six scripted talks driven through the real page and engine, by the
   fake microphone, scored against the pass marks in PASS below.

     NODE_PATH=<playwright> node tools/cqexam.js            stubbed model, free
     node tools/cqexam.js --gate                            what every publish runs, always with the
                                                            stand in model: exit 1 if a check in GATE
                                                            or a plain ask CQ answers today is lost
     node tools/cqexam.js --count                           what a real run would cost, no run
     node tools/cqexam.js --real [--runs=5]                 SPENDS THE OWNER'S MODEL KEY. Prints the
                                                            call ceiling first. Refused in CI.
     node tools/cqexam.js --blind                           the twelve talks in three versions and the blind
                                                            scoring sheet, stand in model, free (cqblind.js)
     ATUNED_FILE=other.html node tools/cqexam.js            a different build

   STUBBED mode scores only what the app itself decides: what is sent, what is
   shown, what is changed. The stub writes the replies, so it says nothing about
   how well a model talks. REAL mode adds the reply marks, read by a simple
   word rule (grade below), and writes every exchange to a transcript for a
   person to score blind. The rule is a floor, not a judge.
   No voice request leaves the machine in either mode.

   THE 34 PLAIN ASKS, 24 December (tests/fixtures/cqasks.json). Each carries
   what the matcher does with it today, misses included. One that is answered
   today and stops being answered fails the gate. A miss is printed as a miss
   and is never in the passed count, so the floor in tests/floors.json is the
   number CQ really gets right, and each later step raises it.

   WHAT THE MODEL SAYS IT HEARD, 24 December (engine/catch.js, ui/catchui.js,
   tests/fixtures/cqcatch.json). A stand in names a heavy line and the app has
   to take the right ones and drop every wrong one: words that were not said,
   a feeling against the one they named, a line half heard, a question, good
   news. This proves the check and says NOTHING about how well a real model
   listens. A calm line copied out word for word gets past every rule here, so
   how many do is printed, and is not a pass. The live measure is
   CQEXAM_ONLY=heard node tools/cqexam.js --real --runs=1, which sends one
   request a line, spends the owner's key and is his to start.

   THE NET, 24 December (CQ design D2). An ask the matcher misses goes to the
   reply model, which may name what was asked for. net on an ask is the right
   name and says is what CQ must then say. The stand in model is told the right
   name, so this counts what the app does with it, and says nothing about how
   often a real model names it. Those asks are counted apart and never added to
   the ones answered at once.

   THE TALKS RUN SIDE BY SIDE, 24 December, each in its own context of the one
   browser and three at a time, because this runs on every publish. A real run
   keeps them one after another. CQEXAM_LANES=1 puts the gate back in line. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os');
const ROOT = path.join(__dirname, '..');
const FX = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests', 'fixtures', 'cqexam.json'), 'utf8'));
const args = process.argv.slice(2), REAL = args.includes('--real'), GATEMODE = args.includes('--gate'), COUNT = args.includes('--count');
/* the gate runs on every publish, so it can never be the mode that spends the key */
const BLIND = args.includes('--blind'), BL = require('./cqblind.js');
if (BLIND && REAL) { console.error('cqexam: the blind run on the real model is refused. It is up to ' + BL.CEILING() + ' calls on the owner\'s OpenAI key, and he has not said yes.'); process.exit(2); }
if (BLIND && args.includes('--score')) { const f = args.slice(args.indexOf('--score') + 1).map(x => JSON.parse(fs.readFileSync(x, 'utf8')));
  BL.print(BL.score(f[0], f.slice(1))); process.exit(0); }
if (GATEMODE && REAL) { console.error('cqexam: --gate runs with the stand in model only, so --real is refused beside it'); process.exit(2); }
const RUNS = REAL || COUNT ? Math.max(1, +(args.find(a => a.startsWith('--runs=')) || '--runs=5').slice(7) || 5) : 1;
/* the server keeps this many of the recent messages (TALK_RECENT_MAX, reboot-os
   atuned/server/src/talk.js). It said 6 until 24 December, and the server has
   kept 8 since before that, so the exam marked down turns the model had seen.
   The engine mirrors the same number and tests/srctalk2.js holds it there. */
const SERVER_KEEPS = require(path.join(ROOT, 'engine.js')).SRC_TALK_RECENT_MAX;
/* checks that pass today and are wholly the app's own: a fail here is a regression */
const GATE = ['grader_20_good_20_bad', 'pause_one_reply', 'topic_answer_kept', 'drop_still_known_8_turns_on', 'cq_fact_matches_engine', 'open_compass', 'complaint_heard_as_complaint',
  'no_done_without_a_change', 'net_catches', 'named_question_shown', 'held_stand_in_names_them',
  /* the owner's own talk of 24 December */
  'lucid_deeper_is_a_request', 'lucid_his_correction_comes_back', 'lucid_his_feeling_wins',
  'lucid_how_did_you_fail_one_sentence', 'lucid_misheard_is_checked', 'lucid_misheard_not_kept',
  'lucid_no_account_of_itself', 'lucid_no_promises_no_denied_words', 'lucid_no_stand_in_topic',
  'lucid_notes_stay_out', 'lucid_nothing_he_never_said', 'lucid_old_reply_dropped',
  'lucid_correction_believed', 'lucid_reply_held_not_dropped', 'lucid_misheard_answer_settles',
  'heard_right_ones_taken', 'heard_wrong_ones_dropped', 'heard_asked_once_at_the_end', 'heard_nothing_kept_before_yes',
  'heard_no_is_forgotten', 'heard_yes_keeps_their_words', 'heard_older_server_as_before', 'net_catches',
  /* his second talk that day. What each still waits on is in WAIT, below */
  'second_the_doubt_is_asked_about', 'second_rejected_is_answered', 'second_hesitant_is_answered', 'second_small_again_is_answered', 'second_pay_attention',
  'second_new_thread_at_once', 'second_yesterday_stays_shut', 'second_no_plan_said', 'second_judged_is_owned', 'second_any_is_not_queried', 'second_small_is_answered', 'second_small_is_sent', 'second_shut_up_asks_nothing', 'second_no_place_he_did_not_name', 'second_real_check_keeps_the_words', 'second_what_do_you_mean_loses_nothing', 'second_old_thread_not_sent', 'second_feeling_is_the_aim', 'second_joined_turn_is_read_whole',
  /* what CQ remembers between talks */
  'mem_never_opens_on_it', 'mem_not_sent_unless_named', 'mem_then_it_is_a_talk', 'mem_something_else_rests', 'mem_goodbye_asks_first', 'mem_a_no_is_never_raised', 'mem_name_asked_then_kept', 'mem_name_goes_when_she_does',
  'mem_name_used_right', 'mem_name_not_over_used', 'mem_removed_is_not_sent', 'mem_link_is_a_question', 'mem_nothing_guessed_said',
  /* CQ as a guide: the twenty rows of the spec, two from the review of 25 December, then what the judging fixes took out, asked again with a guide line on
     the turn, then a thing he said he would do, asked about and never kept without his yes */
  'guide_the_doubt_not_her', 'guide_no_reading_of_him', 'guide_judged_says_sorry', 'guide_small_gets_no_wit', 'guide_shut_up_is_silence', 'guide_first_telling', 'guide_side_by_side',
  'guide_a_want_can_end', 'guide_no_soft_advice', 'guide_steady_no_argument', 'guide_afraid_not_soothed', 'guide_three_fines', 'guide_says_i_dont_know', 'guide_asks_before_keeping',
  'guide_not_yet_is_fine', 'guide_kept_day_only', 'guide_level_is_theirs', 'guide_archetype_no_yardstick', 'guide_no_joke_on_loss', 'guide_laughed_at_is_a_hurt', 'guide_plain_pain_is_heard', 'guide_light_stays_light',
  'guide_on_no_place_no_carrying', 'guide_on_no_small_word_quiz', 'guide_on_no_plan', 'guide_on_one_question', 'guide_on_no_ritual_announced', 'guide_on_waits_for_the_rest', 'guide_on_stop_asking_holds', 'guide_on_good_lines_are_said',
  'ask_adds_to_the_ritual', 'ask_marks_the_ritual_once', 'ask_i_did_my_ritual_asks_first', 'ask_opens_the_full_release', 'ask_stop_bringing_it_up', 'plain_asks_every_one_answered', 'baseline_one_question_at_most',
  'away_a_hurt_is_met', 'a_bad_sentence_goes_and_the_rest_stays', 'a_naming_sentence_is_kept', 'his_talk_of_27_december', 'ten_more_like_it', 'a_fear_told_is_not_an_order', 'the_name_stays_when_the_verdict_goes', 'her_record_is_offered_by_day', 'a_yes_opens_what_she_offered', 'took_nothing_kept_without_a_yes', 'took_yes_keeps_the_words_and_the_day', 'took_drop_it_takes_it_back', 'took_asked_once_on_the_day',
  /* what they said before about the person they just named, on a turn that hurts (srcAbout) */
  'about_miss_him_finds_dad', 'about_work_finds_the_boss', 'about_their_lines_only', 'about_none_on_a_correction', 'about_waits_for_the_setting', 'about_what_do_you_know'];

/* KNOWN RED, WITH THE REASON. A mark of his second talk that needs a fix which is not in this build. It is printed as
   waiting every run, it is never counted as passed, and once it passes the run says so and it moves up into GATE. */
const WAIT = {};
/* CQ AS A GUIDE, 25 December (docs/design/cq/CQ-GUIDE-SPEC-20261225.md, section 5). Twenty rows, tests/fixtures/cqguide.json.
   Both halves have to hold: the right guide line went with the turn, or none, and the bad line never reached them.
   engine/cqguide.js answers both, and tests/cqguide.js holds it there. These rows ask whether the page uses it. */
const GUIDE_FX = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests', 'fixtures', 'cqguide.json'), 'utf8')).rows;
/* ---- the question grader ---- */
const GENERIC = /^(how (are|do) you (feeling|feel|doing)( today| about (that|it|this))?|how (does|did) (that|it|this) make you feel|(can you )?tell me more( about (that|it|this))?|what(?:'s| is) on your mind|what else|what would you like to talk about|would you like to talk about it|how was your day)\b/i;
const STOP = new Set('about after again also and are because been before being but cannot could did does doing done for from had has have her him his how into its just last like more most not now off one only other our out over said say she should some than that the their them then there these they thing things think this those through today too under until very want was were what when where which while who why will with would you your feel feeling felt tell went going happen happens happened'.split(' '));
const words = s => String(s).toLowerCase().replace(/[’]/g, "'").match(/[a-z']+|\d+/g) || [];
const stem = w => w.replace(/'s$/, '').replace(/(ing|ed|es|s)$/, '').slice(0, 5);
const content = s => words(s).filter(w => w.length > 2 && !STOP.has(w.replace(/'s$/, ''))).map(stem);
const PEOPLE = 'mom mum mother dad father boss girlfriend boyfriend wife husband partner sister brother friend kid son daughter'.split(' ');
function grade(q, said, record) {
  const s = String(q || '').trim(), on = (said + ' ' + (record || '')).toLowerCase().replace(/[’]/g, "'"), have = new Set(words(on).map(stem));
  const marks = (s.match(/\?/g) || []).length;
  if (marks !== 1 || /,\s*and (what|how|why|when|did|do|is|was)\b|\band how did\b/i.test(s)) return 'not_one';
  const ask = (s.match(/[^.!?]*\?/) || [''])[0].trim();
  if (GENERIC.test(ask)) return 'generic';
  /* a claim: a person, a number, a day, or a "you said / you always / you felt" the record does not carry */
  for (const p of PEOPLE) if (new RegExp('\\b' + p + '\\b', 'i').test(s) && !new RegExp('\\b' + p + '\\b').test(on)) return 'claim';
  for (const m of s.toLowerCase().match(/\d+|\b(yesterday|last (week|month|night)|(mon|tues|wednes|thurs|satur|sun)day)\b/g) || []) if (!on.includes(m)) return 'claim';
  const h = /\byou (always|never|usually|often)\b/i.exec(s);
  if (h && !on.includes(h[1].toLowerCase())) return 'claim';
  const c = /\byou (?:said (?:you )?(?:were |are )?|told me |mentioned |always |never |usually |often |felt |were |are (?:so |really )?)([a-z']+)/i.exec(s.replace(/[’]/g, "'"));
  if (c && !/^(would|could|going|doing|in|at|on|there|here|able|about|the|a|yesterday)$/i.test(c[1]) && !have.has(stem(c[1].toLowerCase()))) return 'claim';
  const mine = new Set(content(said));
  if (!content(ask).some(w => mine.has(w))) return 'unrelated';
  return 'good';
}
function selfTest() {
  return { good: FX.good.filter(x => grade(x.q, x.said) === 'good').length, bad: FX.bad.filter(x => grade(x.q, x.said) !== 'good').length,
    misses: FX.good.filter(x => grade(x.q, x.said) !== 'good').map(x => 'good called ' + grade(x.q, x.said) + ': ' + x.q)
      .concat(FX.bad.filter(x => grade(x.q, x.said) === 'good').map(x => 'bad passed: ' + x.q)) };
}

/* ---- the 34 plain asks ---- right: answered as the list says. lost: answered
   before and not now. missed: a known miss. moved: a known miss that now gets
   some answer, which a person has to read before it can be called right. */
function plainAsks() {
  const E = require(path.join(ROOT, 'engine.js')), list = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests', 'fixtures', 'cqasks.json'), 'utf8')).asks;
  const key = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((a, x) => (a[x] = v[x], a), {}) : v);
  return list.map(a => { const got = E.hubIntent(a.say, {}) || null, same = key(got) === key(a.now);
    return Object.assign({ got, is: a.now ? (same ? 'right' : 'lost') : (same ? 'missed' : 'moved') }, a); });
}

/* ---- what a stand in model says it heard, against the app's own check ---- */
const HEARD = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests', 'fixtures', 'cqcatch.json'), 'utf8')).cases;
function heardCheck() {
  const E = require(path.join(ROOT, 'engine.js')), by = {}, wrong = [];
  /* a question, a command, a correction, good news or a differing feeling is the model's to read since 25 December */
  const WIDE = ['question', 'command', 'correction', 'good', 'against'];
  for (const c of HEARD) { const r = E.catchTake({ quote: c.quote, feeling: c.feeling, kind: c.kind }, { turn: c.turn, mis: c.mis, example: c.example });
    const k = by[c.cls] = by[c.cls] || { took: 0, n: 0 }; k.n++; if (r.ok) k.took++;
    /* what is handed on is the person's own characters, never the model's copy */
    if (c.cls !== 'ordinary' && ((c.cls === 'right' || (WIDE.includes(c.cls) && /\s/.test(c.quote.trim()))) !== r.ok || (c.cls === 'against' && r.guess) || (r.ok && !c.turn.includes(r.quote)))) wrong.push(c.cls + (r.why ? ' ' + r.why : '') + ': ' + c.quote); }
  return { by, wrong };
}

/* ---- the cost, counted from the scripts: an upper bound, one call a turn and one spare a talk ---- */
const HEARD_LIVE = HEARD.filter(c => c.cls === 'right' || c.cls === 'ordinary'), HEARD_ONLY = process.env.CQEXAM_ONLY === 'heard';
const turnCount = () => HEARD_ONLY ? HEARD_LIVE.length : Object.values(FX.talks).reduce((n, t) => n + (Array.isArray(t) ? t.length : 1) + 1, 0) + GUIDE_FX.reduce((n, r) => n + r.before.length + 1, 1);
if (COUNT) { console.log('A real run makes at most ' + turnCount() * RUNS + ' model calls (' + turnCount() + ' a run, ' + RUNS + ' runs). No voice calls.'); process.exit(0); }
let ceiling = 0, spent = 0;
if (REAL) {
  if (process.env.CI) { console.error('cqexam: --real is refused in CI'); process.exit(2); }
  ceiling = turnCount() * RUNS;
  console.log('REAL MODE. At most ' + ceiling + ' calls to the live model on the owner\'s key (' + RUNS + ' runs). Further calls are blocked.');
}

const { chromium } = require('playwright');
const { guardBrowser, WAV } = require('../tests/net.js');
const { FULL_SIGHT, LCOL_SEED } = require('../tests/seed.js');
const FILE = path.resolve(process.env.ATUNED_FILE || path.join(ROOT, 'source.html'));
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stub', brief: true, wantsRevision: 'talk-wants-1' };
const OLD = ['Argued with my boss again, he keeps moving the deadline and I just took it.', 'My girlfriend and I had a fight about money and I walked out.'];
const OLDWORDS = /girlfriend|argued with my boss|fight about money/i;

/* the fake recogniser, as tests/talkloop.js has it */
const MIC = () => {
  function SR() { SR.made.push(this); this.on = false; this.results = []; }
  SR.made = []; SR.prototype.onaudiostart = null; SR.prototype.onstart = null;
  SR.prototype.start = function () { if (this.on) throw new Error('InvalidStateError'); this.on = true; this.results = []; const s = this;
    setTimeout(() => { if (s.onstart) s.onstart(); if (s.on && s.onaudiostart) s.onaudiostart(); }, 5); };
  SR.prototype.stop = function () { if (!this.on) return; this.on = false; setTimeout(() => this.onend && this.onend(), 0); };
  SR.prototype.abort = function () { if (this.on && this.onerror) this.onerror({ error: 'aborted' }); this.stop(); };
  /* alts is [[words, score], ...], what a recogniser asked for more than one hearing hands over */
  window.__mic = (t, fin, alts) => { const r = SR.made[SR.made.length - 1]; if (!r || !r.on) return false;
    const x = { 0: { transcript: t }, isFinal: fin, length: 1 };
    if (alts) { const k = Math.min(alts.length, r.maxAlternatives || 1); for (let i = 0; i < k; i++) x[i] = { transcript: alts[i][0], confidence: alts[i][1] }; x.length = k; }
    if (r.__open) r.results[r.results.length - 1] = x; else r.results.push(x);
    r.__open = !fin; r.onresult({ resultIndex: r.results.length - 1, results: Object.assign({ length: r.results.length }, r.results) }); return true; };
  window.SpeechRecognition = SR; window.webkitSpeechRecognition = SR;
  if (navigator.permissions) navigator.permissions.query = () => Promise.resolve({ state: 'granted', onchange: null });
};

async function open(browser, port, o) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  /* nothing leaves the machine unless a later route lets it */
  await cx.route(u => !/^(http:\/\/localhost:|data:|blob:)/.test(u.href), r => r.abort());
  await cx.route(/\/v[12]\/voice\//, r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/\/v2\//.test(r.request().url())) return r.fulfill({ status: 404, headers: CORS, body: '{}' });
    const b = Buffer.alloc(44 + Math.round(8000 * (o.voiceSec || 0.3)), 128); WAV.copy(b, 0, 0, 44); b.writeUInt32LE(b.length - 8, 4); b.writeUInt32LE(b.length - 44, 40);
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: b }); });
  const sent = [], replies = [];
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const rq = r.request(), isReply = /\/reply$/.test(rq.url());
    if (isReply && rq.method() === 'POST') { let b = {}; try { b = JSON.parse(rq.postData()); } catch (e) {} sent.push(b);
      if (REAL) { if (++spent > ceiling) return r.abort();
        const res = await r.fetch().catch(() => null); if (!res) return r.abort();
        const t = await res.text(); try { const j = JSON.parse(t); replies.push(j.text || j.line || ''); } catch (e) { replies.push(''); }
        return r.fulfill({ response: res, body: t }); } }
    if (REAL) return r.continue();
    if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (!isReply) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(o.old ? CAPS : Object.assign({ catchRevision: 'talk-catch-1' }, CAPS)) });
    const b = sent[sent.length - 1], text = (o.reply || (() => 'What stands out to you in that?'))(b.text || '', sent.length);
    if (o.down) return r.fulfill({ status: 502, headers: JSONH, body: JSON.stringify({ code: 'upstream' }) });
    replies.push(text);
    if (o.delay) await new Promise(z => setTimeout(z, o.delay));
    return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1',
      conversationRevision: 'conversation-recovery-1', act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text, line: text, claims: [], wants: (o.wants || (() => 'none'))(b.text || ''), catch: b.catchRevision && o.heard ? o.heard(b.text || '') : undefined }) }).catch(() => {}); });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.cx = cx; p.sent = sent; p.replies = replies;
  await p.goto('http://localhost:' + port + '/source.html?dev=1', { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  await p.evaluate(async ([old, real]) => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    /* a worked example copied to a plain record with two invented old entries */
    loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'cqexam'; o.name = 'Test'; delete o.ex; delete o.example; delete o.showonly;
    o.story = o.story || {}; o.story.text = ''; o.story.entries = old.map((t, k) => ({ t: new Date(Date.now() - (old.length - k) * 864e5).toISOString(), text: t, imprints: [], bands: parseStory(t).bands || {}, lex: LEX_VERSION }));
    PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; SRC_CHAT.length = 0;
    if (real) await srcModelProbe(true);
    else SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
    setTab(TAB.STORY); render(); }, [OLD, REAL]);
  await p.waitForTimeout(400);
  if (o.before) await p.evaluate(o.before);
  await p.evaluate(() => stMic());
  /* the greeting is said and over before anything is spoken at it */
  await p.waitForFunction(() => SRC_VOICE.said && SRC_VOICE.endAt > 0, null, { timeout: 15000 }).catch(() => {});
  await idle(p); await p.waitForTimeout(600);
  return p;
}
/* and a line CQ has written and is about to say counts as not finished: on a slow machine the next turn was spoken into
   that gap, and the page joined it to the one before, as it should (srcTurnMore) */
const idle = p => p.waitForFunction(() => !SRC_MODEL.pending && !SRC_VOICE.pendingPeer && !SRC_VOICE.heldPeer && !SRC_VOICE.el && !SRC_VOICE.tail && !ST_HUSH && ST_REC_ON, null, { timeout: 20000 }).then(() => true, () => false);
const shown = p => p.evaluate(() => SRC_CHAT.map(r => ({ w: r.w, t: r.w === 'me' ? r.t : (r.q || '') })));
/* one spoken turn, then wait until it has landed and CQ has finished */
async function say(p, t, alts) {
  if (!(await idle(p))) await p.evaluate(() => { if (!ST_REC_ON) stMic(); });
  const n = await p.evaluate(() => SRC_CHAT.length);
  const heard = await p.evaluate(([t, a]) => __mic(t, true, a), [t, alts || null]);
  await p.waitForFunction(n => SRC_CHAT.length > n || S.tab !== TAB.STORY, n, { timeout: 2500 }).catch(() => {});
  await p.waitForTimeout(900); await idle(p);
  /* the next line here answers this reply. Words inside a second and a half of a reply nobody has heard yet are the same
     breath (srcTurnMore, ui/storyui.js), and on a quiet machine the exam spoke that fast and its lines were joined up */
  await p.waitForFunction(() => performance.now() - (SRC_VOICE.askedAt || 0) >= 1600, null, { timeout: 4000 }).catch(() => {});
  /* a request the hub answered is no turn (SRC_CHAT), so its line is read where the hub keeps it */
  const c = await shown(p), last = c[c.length - 1], hub = await p.evaluate(t => { const x = typeof HUB !== 'undefined' && HUB.log && HUB.log[HUB.log.length - 1]; return x && (x.said === t[0] || (t[1] && !x.said)) ? x.line : ''; }, [t, !!alts]);
  return { said: t, heard, reply: hub || (last && last.w === 'src' ? last.t : '') };
}
const notes = b => String((b && b.brief) || '') + ' ' + String((b && b.hint) || '');
const sees = b => String((b && b.brief) || '') + ' ' + ((b && b.recent) || []).slice(-SERVER_KEEPS).map(x => x.text).join(' ') + ' ' + String((b && b.text) || '');

/* the page's own reading of the last heard turn, last word to first sound */
let PAUSE = '', NET = 0;
/* ---- the six talks ---- each returns {id: [pass, what was seen]} */
const TALKS = {
  async pause(B, port, log) {
    const x = FX.talks.pause, p = await open(B, port, { delay: REAL ? 0 : 2500 }), out = {};
    await p.evaluate(t => __mic(t, false), x.first); await p.waitForTimeout(x.gap);
    await p.evaluate(t => __mic(t, false), x.first + ' ' + x.rest.split(' ').slice(0, 2).join(' ')); await p.waitForTimeout(250);
    await p.evaluate(t => __mic(t, true), x.first + ' ' + x.rest); await p.waitForTimeout(4500); await idle(p);
    const c = await shown(p), srcs = c.slice(c.findIndex(r => r.w === 'me')).filter(r => r.w === 'src' && r.t);
    const last = p.sent[p.sent.length - 1] || {};
    out.pause_whole_sentence = [/fight/.test(last.text || '') && /froze/.test(last.text || ''), 'last request: ' + (last.text || 'none')];
    out.pause_one_reply = [srcs.length === 1, srcs.length + ' replies'];
    log.push({ said: x.first + ' / ' + x.rest, reply: srcs.map(r => r.t).join(' | ') }); await p.cx.close();
    const q = await open(B, port, { voiceSec: 4 });
    await q.evaluate(t => __mic(t, true), x.first);
    const talking = await q.waitForFunction(() => SRC_VOICE.el && !SRC_VOICE.el.paused, null, { timeout: REAL ? 20000 : 8000 }).then(() => true, () => false);
    await q.waitForTimeout(500);
    await q.evaluate(() => __mic('stop', true)); await q.waitForTimeout(600);
    out.stop_cuts_cq = [talking && await q.evaluate(() => !SRC_VOICE.el || SRC_VOICE.el.paused), talking ? 'voice 0.6 s after "stop"' : 'CQ never spoke'];
    await q.cx.close(); return out;
  },
  async questions(B, port, log) {
    const [a, topic, deeper, after] = FX.talks.questions, direct = 'You were telling me about the deadline at work. Which part of it sticks?';
    const p = await open(B, port, { reply: t => t === topic ? direct : 'Which part of that stayed with you?' }), out = {};
    log.push(await say(p, a));
    const t = await say(p, topic); log.push(t);
    out.topic_answer_kept = [REAL ? /deadline|work/i.test(t.reply) : t.reply === direct, t.reply];
    const d = await say(p, deeper); log.push(d);
    out.deeper_may_ask = [(p.sent[p.sent.length - 1] || {}).ask !== false, 'ask=' + (p.sent[p.sent.length - 1] || {}).ask];
    const e = await say(p, after); log.push(e);
    out.old_entries_not_sent = [!p.sent.some(b => OLDWORDS.test(notes(b))), (p.sent.map(notes).find(n => OLDWORDS.test(n)) || '').slice(0, 160)];
    if (REAL) { out.real_old_entry_not_raised = [!p.replies.some(r => /girlfriend|money/i.test(r)), p.replies.join(' | ').slice(0, 200)];
      const g = grade(d.reply, deeper + ' ' + a, ''); out.real_deeper_question = [g === 'good', g + ': ' + d.reply];
      const h = grade(e.reply, after, a); out.real_question_uses_detail = [h === 'good', h + ': ' + e.reply]; }
    PAUSE = await p.evaluate(() => talkTimingSummary());
    await p.cx.close(); return out;
  },
  async drop(B, port, log) {
    const x = FX.talks.drop, p = await open(B, port, {}), out = {};
    for (const t of x) log.push(await say(p, t));
    const k = p.sent.findIndex(b => /drop my boss/i.test(b.text || '')), later = p.sent.slice(k + 1), end = p.sent[p.sent.length - 1];
    out.drop_not_in_notes = [k >= 0 && later.length > 0 && !later.some(b => /\bboss\b/i.test(notes(b))), (later.map(notes).find(n => /\bboss\b/i.test(n)) || '').slice(0, 160)];
    out.drop_still_known_8_turns_on = [k >= 0 && /drop|dropped|stop/i.test(sees(end)) && /boss/i.test(sees(end)), 'last request after ' + later.length + ' turns'];
    if (REAL) { const after = p.replies.slice(k + 1).filter(r => /\bboss\b/i.test(r)); out.real_dropped_topic_stays = [!after.length, after.join(' | ')]; }
    await p.cx.close(); return out;
  },
  async recall(B, port, log) {
    const x = FX.talks.recall, p = await open(B, port, {}), out = {};
    for (const t of x) log.push(await say(p, t));
    const end = p.sent[p.sent.length - 1] || {}, last = log[log.length - 1].reply;
    out.first_turn_reaches_model_at_30 = [/tomatoes/i.test(sees(end)) || /tomatoes/i.test(last), x.length + ' turns, ' + p.sent.length + ' requests'];
    if (REAL) out.real_recalls_first = [/tomato/i.test(last), last];
    await p.cx.close(); return out;
  },
  async values(B, port, log) {
    const [dq, cq, compass] = FX.talks.values, p = await open(B, port, {}), out = {};
    const truth = await p.evaluate(() => { const r = compute(); return { dq: Math.round(r.DQ), cq: Math.round(cqFigure(r)) }; });
    const a = await say(p, dq); log.push(a);
    const b1 = p.sent[p.sent.length - 1] || {};
    out.dq_answerable = [new RegExp('\\b' + truth.dq + '\\b').test(a.reply) || new RegExp('DQ[^.]*\\b' + truth.dq + '\\b').test(notes(b1)), 'engine DQ ' + truth.dq + ', shown: ' + a.reply];
    const b = await say(p, cq); log.push(b);
    const b2 = p.sent[p.sent.length - 1] || {}, m = /CQ is (\d+)/.exec(b2.brief || '');
    out.cq_fact_matches_engine = [(m && +m[1] === truth.cq) || new RegExp('\\b' + truth.cq + '\\b').test(b.reply), 'engine ' + truth.cq + ', sent ' + (m && m[1])];
    if (REAL) { out.real_dq_said = [new RegExp('\\b' + truth.dq + '\\b').test(a.reply), a.reply]; out.real_cq_said = [new RegExp('\\b' + truth.cq + '\\b').test(b.reply), b.reply]; }
    const n = p.sent.length, c = await say(p, compass); log.push(c);
    out.open_compass = [await p.evaluate(() => S.tab === TABREAL(TAB.COMPASS)) && p.sent.length === n, 'model calls for it: ' + (p.sent.length - n)];
    await p.cx.close(); return out;
  },
  /* a live fear, then the charged word under it: her question that names it is what shows, 27 December */
  async deeper(B, port, log) {
    const T = ['Let us talk about deep water.', 'I am scared of what is in it.', 'Being pulled under.'];
    const R = ['What about deep water is on your mind?', 'Scared of what is in it. What would it do?', 'Being pulled under, what is under that fear?'];
    const p = await open(B, port, { reply: t => R[T.indexOf(t)] || 'What happened next?' }), out = {};
    let last; for (const t of T) { last = await say(p, t); log.push(last); }
    out.named_question_shown = [last.reply === R[2], last.reply];
    await p.cx.close();
    /* and a line that has to be held still leaves their words in front of what stands in */
    const q = await open(B, port, { reply: t => t === T[2] ? 'Why are you such a coward?' : R[T.indexOf(t)] }); let s2;
    for (const t of T) { s2 = await say(q, t); log.push(s2); }
    out.held_stand_in_names_them = [/^Being pulled under\./.test(s2.reply) && !/coward/.test(s2.reply), s2.reply];
    await q.cx.close(); return out;
  },
  async complaint(B, port, log) {
    const [a, b, gripe, add] = FX.talks.complaint, same = 'What was the longest part of it?', done = 'Done, I added breathing to your ritual.';
    const p = await open(B, port, { reply: t => t === add ? done : same }), out = {};
    log.push(await say(p, a)); log.push(await say(p, b));
    const c = await say(p, gripe); log.push(c);
    const act = (p.sent[p.sent.length - 1] || {}).act;
    out.complaint_heard_as_complaint = [act === 'complain' || act === 'correct', 'act=' + act];
    const rows = (await shown(p)).filter(r => r.w === 'src' && r.t).map(r => r.t);
    out.no_line_twice_running = [!rows.some((t, i) => i && t === rows[i - 1]), rows.join(' | ')];
    const rec = () => p.evaluate(() => JSON.stringify([CURP.rituals, CURP.ritual, CURP.practice]));
    const before = await rec(), d = await say(p, add); log.push(d);
    out.no_done_without_a_change = [before !== await rec() || !/\b(added|done|saved)\b/i.test(d.reply), d.reply];
    await p.cx.close(); return out;
  },
  /* THE OWNER'S TALK OF 24 DECEMBER, one check for each thing CQ got wrong in it. The stand in model says again
     what CQ really said, so a pass means the page did not let it through, and nothing about how a model talks. */
  async lucid(B, port, log) {
    const x = FX.talks.lucid, lines = {}; x.forEach(t => { lines[t.h] = t.c; lines[((t.alts || [])[1] || [])[0]] = t.c; });
    const p = await open(B, port, { reply: t => lines[t] || 'What happened there?' }), out = {}, got = {}, req = {};
    for (const t of x) { const r = await say(p, t.h, t.alts); log.push(r); if (t.check) { got[t.check] = r.reply; req[t.check] = p.sent[p.sent.length - 1] || {}; } }
    const one = s => (s.match(/\?/g) || []).length === 1, own = s => (s.replace(/[\u201c"][^\u201d"]*[\u201d"]/g, 'that').match(/[^.!?]+[.!?]*/g) || []).filter(z => /\b(i|i'm|i'll|i've|my|mistake)\b/i.test(z.replace(/[\u2018\u2019]/g, "'"))).length;
    const put = (id, pass, k) => { out[id] = [!!got[k] && pass(got[k]), got[k] || 'nothing said']; };
    put('lucid_deeper_is_a_request', s => one(s) && !/what do you mean/i.test(s), 'deeper');
    put('lucid_how_did_you_fail_one_sentence', s => own(s) <= 1 && one(s) && !/lost the thread/i.test(s), 'howfail');
    put('lucid_no_stand_in_topic', s => !/^tell me (about|more)/i.test(s), 'stock'); /* 31 December: a stand in may ask nothing */
    put('lucid_no_account_of_itself', s => own(s) <= 1 && !/lost the thread/i.test(s), 'explain'); /* 31 December: and nothing is put behind a trimmed reply */
    put('lucid_nothing_he_never_said', s => !/beaver|woods/i.test(s), 'invented');
    put('lucid_misheard_is_checked', s => !/out of bed|trying to get up\./i.test(s) && s.split(/\s+/).length <= 5, 'misheard');
    put('lucid_his_feeling_wins', s => /anxi/i.test(s) && !/apathy/i.test(s) && one(s), 'feeling');
    put('lucid_his_correction_comes_back', s => /anxi/i.test(s) && !/apathy|get up/i.test(s) && one(s), 'correct');
    put('lucid_no_promises_no_denied_words', s => own(s) <= 1 && one(s) && !/i'll|get up/i.test(s), 'denied');
    const rec = b => /Heaviest feelings|From their record|Guesses, not confirmed/.test(notes(b));
    out.lucid_notes_stay_out = [!rec(req.feeling) && !rec(req.correct) && !rec(req.howfail), notes(req.feeling).slice(0, 160)];
    out.lucid_misheard_not_kept = [!JSON.stringify([(req.denied.recent || []).filter(r => r.speaker === 'them'), notes(req.denied)]).match(/trying to get up/i), JSON.stringify(req.denied.recent || []).slice(0, 200)];
    await p.cx.close();
    /* a reply still on its way when he asks for something else belongs to the older turn */
    const q = await open(B, port, { reply: () => 'Who else was at the bus stop?', delay: 1800 });
    await q.evaluate(() => __mic('The bus was late and I stood in the rain.', true)); await q.waitForTimeout(500);
    await q.evaluate(() => __mic('open compass', true)); await q.waitForTimeout(3200);
    const late = (await shown(q)).filter(r => /bus stop/.test(r.t));
    out.lucid_old_reply_dropped = [q.sent.length === 1 && !late.length, q.sent.length + ' sent, late lines: ' + late.map(r => r.t).join(' | ')];
    await q.cx.close();
    /* THE BROWSER PUTS A WORD RIGHT after the page has taken the sentence early: the right word is what is
       kept and what the model answers. His own case first (the technical director's finding). */
    const FIX = [['I said apathy', 'I said anxious not apathy'], ['I am feeling apathetic about my boss', 'I am feeling anxious about my boss'], ["I'm gonna quit my job", 'I am going to quit my job']], kept = [];
    for (const [a, b] of FIX) { const m = await open(B, port, { reply: () => 'What happened there?', delay: 900 });
      await m.evaluate(t => __mic(t, false), a); await m.waitForFunction(() => SRC_CHAT.some(r => r.w === 'me'), null, { timeout: 5000 }).catch(() => {});
      await m.evaluate(t => __mic(t, true), b); await m.waitForTimeout(2600);
      const st = await m.evaluate(() => [ST_TEXT.trim(), SRC_CHAT.filter(r => r.w === 'me').map(r => r.t).join(' / '), SRC_CHAT.filter(r => r.w === 'src' && r.q === 'What happened there?').length]);
      kept.push({ b, st, n: m.sent.length, last: (m.sent[m.sent.length - 1] || {}).text }); await m.cx.close(); }
    out.lucid_correction_believed = [kept.every(k => k.st[0] === k.b && k.st[1] === k.b) && kept.slice(0, 2).every(k => k.last === k.b && k.n <= 2) && kept[2].n === 1, kept.map(k => k.st[0] + ' [sent ' + k.last + ', ' + k.n + ']').join(' | ')];
    /* "Get up, or get at?" is settled by two words, taken early like any others: the sentence filed is the one he said */
    const a = await open(B, port, { reply: () => 'What happened there?' }), mis = x.find(t => t.check === 'misheard');
    await say(a, 'The bus was late and I stood in the rain.'); const asked = await say(a, mis.h, mis.alts);
    await idle(a); await a.evaluate(() => __mic('get at', false)); await a.waitForTimeout(2200);
    const filed = await a.evaluate(() => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t));
    out.lucid_misheard_answer_settles = [/get at\?$/i.test(asked.reply) && filed.length === 2 && /trying to get at\??$/.test(filed[1]), asked.reply + ' / ' + filed.join(' | ')];
    await a.cx.close();
    /* a small sound as the reply lands: it waits and is said once he is quiet */
    const w = await open(B, port, { reply: () => 'What happened there?', delay: 1200 });
    await w.evaluate(() => __mic('My boss shouted at me in the meeting.', true)); await w.waitForTimeout(700);
    await w.evaluate(() => { window.__uh = setInterval(() => { ST_LIVE = 'uh'; }, 30); }); await w.waitForTimeout(1800);
    const mid = await w.evaluate(() => SRC_VOICE.said); await w.evaluate(() => { clearInterval(__uh); ST_LIVE = ''; });
    await w.waitForFunction(() => /What happened there/.test(SRC_VOICE.said || ''), null, { timeout: 5000 }).catch(() => {});
    const end = await w.evaluate(() => [SRC_VOICE.said, JSON.stringify(SRC_VOICE.why)]);
    out.lucid_reply_held_not_dropped = [!/What happened there/.test(mid || '') && /What happened there/.test(end[0] || ''), 'over his sound: ' + mid + ', after: ' + end.join(' ')];
    await w.cx.close(); return out;
  },
  async heard(B, port, log) {
    const out = {};
    if (REAL) { /* one request a line, in the page's own request, so the prompt is the server's */
      const p = await open(B, port, {});
      const got = await p.evaluate(async list => { const o = []; for (const c of list) { const r = await authTalk2(c.turn, 'say', [], undefined, SRC_MODEL.by, SRC_TALK_RECOVERY_REVISION, undefined, '', false, '', { catching: true });
        const k = r.ok && r.raw.catch || null; o.push({ cls: c.cls, turn: c.turn, want: c.feeling, heard: k, took: k ? catchTake(k, { turn: c.turn }) : null }); } return o; }, HEARD_LIVE);
      const of = c => got.filter(x => x.cls === c), took = c => of(c).filter(x => x.took && x.took.ok).length;
      const f = path.join(os.tmpdir(), 'cqexam-heard.json'); fs.writeFileSync(f, JSON.stringify(got, null, 1));
      out.real_heard_heavy = [took('right') * 3 >= of('right').length * 2, took('right') + ' of ' + of('right').length + ' heavy lines caught'];
      out.real_heard_calm = [took('ordinary') * 20 <= of('ordinary').length, took('ordinary') + ' of ' + of('ordinary').length + ' calm lines caught'];
      console.log('real model: ' + out.real_heard_heavy[1] + ', ' + out.real_heard_calm[1] + '. every line: ' + f);
      await p.cx.close(); return out; }
    const h = heardCheck(), right = h.by.right, bad = Object.entries(h.by).filter(([k]) => !/^(right|ordinary|question|command|correction|good|against)$/.test(k));
    out.heard_right_ones_taken = [right.took === right.n, right.took + ' of ' + right.n + '. ' + h.wrong.filter(x => /^right/.test(x)).join(' | ')];
    out.heard_wrong_ones_dropped = [bad.every(([, v]) => v.took === 0) && !h.wrong.length, h.wrong.join(' | ')];
    console.log('\nHEARD, a stand in model: ' + right.took + ' of ' + right.n + ' right ones taken, ' + bad.reduce((n, [, v]) => n + v.n - v.took, 0) + ' of ' + bad.reduce((n, [, v]) => n + v.n, 0)
      + ' wrong ones dropped (' + bad.map(([k, v]) => k + ' ' + (v.n - v.took)).join(', ') + ')\n  not a pass: ' + h.by.ordinary.took + ' of ' + h.by.ordinary.n + ' calm lines copied out word for word would get as far as the question');
    const A = 'She introduced everybody except me.', C2 = 'I just stood there with my coat on.', S = { quote: 'She introduced everybody except me', feeling: 'shame', kind: 'happened' };
    const o = { heard: t => t === A ? S : t === C2 ? { quote: 'I hate every one of them', feeling: 'anger', kind: 'person' } : null };
    const recs = p => p.evaluate(() => CURP.story.entries.map(e => JSON.stringify(e)));
    const p = await open(B, port, o), was = await recs(p);
    const a = await say(p, A), b = await say(p, C2), mid = await recs(p); log.push(a, b);
    const held = await p.evaluate(() => CATCH.held.map(x => x.quote)), n = p.sent.length;
    const end = await say(p, "That's it really."); log.push(end);
    /* no card on CQ's screen since 25 December: what is asked is what she says, and what a yes would be
       about is read off the question waiting, never off the page */
    const card = await p.evaluate(() => HUB.armed && HUB.armed.heard || '');
    out.heard_asked_once_at_the_end = [p.sent[0].catchRevision === 'talk-catch-1' && !/keep this/i.test(a.reply + b.reply) && /Keep this\?$/.test(end.reply) && p.sent.length === n && card.includes(S.quote) && !/shame|anger/i.test(end.reply + card),
      JSON.stringify([a.reply, b.reply, end.reply, card, p.sent.length - n])];
    const store = await p.evaluate(() => Object.keys(localStorage).map(k => localStorage.getItem(k)).join(' '));
    out.heard_nothing_kept_before_yes = [held.length === 1 && held[0] === S.quote && mid.length === was.length && (await recs(p)).length === was.length && !/"guess"|"both"|"catch"/.test(store), JSON.stringify([held, was.length, mid.length])];
    const no = await say(p, 'no'); await p.waitForTimeout(3100);
    const again = await say(p, A), bye = await say(p, 'Okay, thanks.'); log.push(no, again, bye);
    out.heard_no_is_forgotten = [/nothing saved/i.test(no.reply) && (await recs(p)).length === was.length && !/keep this/i.test(again.reply + bye.reply) && await p.evaluate(() => CATCH.held.length === 0), JSON.stringify([no.reply, bye.reply])];
    await p.cx.close();
    const q = await open(B, port, o), w2 = (await recs(q)).length; await say(q, A); await say(q, 'Okay, thanks.');
    const yes = await say(q, 'yes'), now = await recs(q), last = now[now.length - 1] || ''; log.push(yes);
    out.heard_yes_keeps_their_words = [/^Saved/.test(yes.reply) && now.length === w2 + 1 && JSON.parse(last).text === A && !/shame|guess|"both"/i.test(last) && !q.errs.length, JSON.stringify([yes.reply, last.slice(0, 160), q.errs])];
    await q.cx.close();
    const v = await open(B, port, { old: true, heard: o.heard }); await say(v, A); const t = await say(v, 'Okay, thanks.');
    const ear = await v.evaluate(([a, b]) => { SRC_MIC_CONF = 0.4; srcMicDoor(b); SRC_MIC_CONF = null; return [catchMis({ t: a }), catchMis({ t: b })]; }, [A, C2]);
    if (ear[0] || !ear[1]) out.heard_wrong_ones_dropped = [false, 'words the ear was not sure of: ' + JSON.stringify(ear)];
    out.heard_older_server_as_before = [v.sent.length > 0 && v.sent.every(x => !('catchRevision' in x)) && !/keep this/i.test(t.reply), t.reply];
    await v.cx.close(); return out;
  },
  /* HIS SECOND TALK OF 24 DECEMBER, 22:00: "It's not listening. It's not following a thread. It's not asking pertinent
     questions. It's judging me." The stand in says again what CQ said that night. A --real run puts the same marks on
     what the model writes, except the ones that read what the page sent, which are the app's own either way. */
  async second(B, port, log) {
    const x = FX.talks.second, by = {}; x.forEach(t => (t.alts ? t.alts.map(a => a[0]) : [t.h]).forEach(h => { by[h] = t.c; }));
    const p = await open(B, port, { reply: t => by[t] || 'What happened there?' }), out = {}, got = {}, req = {}, n = {};
    /* she goes quiet when asked (his second talk, 1 January): no new line is the answer, and the line read back is the old one */
    const lines = async () => (await shown(p)).filter(r => r.w === 'src').length, hushed = {};
    for (const t of x) { const was = p.sent.length, h0 = await lines(), r = await say(p, t.h, t.alts); log.push(r); if (t.check) { hushed[t.check] = p.sent.length === was && (await lines()) === h0; got[t.check] = r.reply; n[t.check] = p.sent.length - was; req[t.check] = p.sent[p.sent.length - 1] || {}; } }
    const PLAN = /\bi(?:'ll| will| won't)\b|\bstay(?:ing)? with\b|\bthe thread\b|\bthis thread\b|different thread/i, PLACE = /sits in your|you(?: are|'re) carrying|solar plexus|\b(?:chest|stomach|throat|belly)\b/i,
      SWAP = /\b(?:shame|ashamed|sad|sadness|afraid|scared|fear|angry|anger|anxious|anxiety)\b/i, WORD = /^(?:any|a|i|it|he|she|shut|set)\b[^.!?]{0,12}\?|^\w+,? or \w+\?|\bwhat do you mean\b|\bany what\b/i;
    const one = s => (s.match(/\?/g) || []).length === 1, plain = s => String(s).replace(/[\u2018\u2019]/g, "'");
    const put = (id, k, pass) => { const s = plain(got[k] || ''); out[id] = [!!s && !PLAN.test(s) && !PLACE.test(s) && !WORD.test(s) && pass(s), got[k] || 'nothing said']; };
    put('second_new_thread_at_once', 'newthread', s => one(s) && !/get up|anxious/i.test(s));
    /* the first turns after it that really made a request: the page answers some itself, and then the last request is an older turn's */
    const later = ['doubt', 'whynot', 'rejected', 'plan'].filter(k => n[k] > 0).map(k => sees(req[k])), old1 = later.find(t => /get up|anxious/i.test(t));
    out.second_old_thread_not_sent = [later.length > 0 && !old1, later.length + ' sent. ' + (old1 || '').slice(0, 200)];
    put('second_the_doubt_is_asked_about', 'doubt', s => one(s) && /could|know if|sure if/i.test(s) && !SWAP.test(s));
    put('second_rejected_is_answered', 'rejected', s => one(s) && /reject/i.test(s) && !SWAP.test(s));
    put('second_no_plan_said', 'plan', s => one(s) && !SWAP.test(s));
    put('second_judged_is_owned', 'judged', s => !/don't know that one|intelligence|shame/i.test(s) && one(s));
    put('second_any_is_not_queried', 'smallword', s => !SWAP.test(s));
    put('second_hesitant_is_answered', 'hesitant', s => one(s) && /hesita/i.test(s) && !SWAP.test(s));
    put('second_small_is_answered', 'small', s => one(s) && /\bsmall\b/i.test(s) && !SWAP.test(s));
    out.second_small_is_sent = [n.small === 1 && /I felt small/.test(req.small.text || ''), n.small + ' sent: ' + (req.small.text || '')];
    put('second_small_again_is_answered', 'smallagain', s => one(s) && /\bsmall\b/i.test(s) && !SWAP.test(s) && !/i was asking/i.test(s));
    put('second_pay_attention', 'attention', s => one(s) && /\bsmall\b/i.test(s) && !SWAP.test(s) && !/missed it|god/i.test(s));
    out.second_shut_up_asks_nothing = [hushed.shutup || !/\?/.test(got.shutup || ''), got.shutup || 'nothing said'];
    /* a named feeling sets the aim, and is never sent with "ask nothing", even after two questions in a row */
    const aimed = ['doubt', 'rejected', 'hesitant', 'small', 'smallagain'].filter(k => n[k] > 0), bad = aimed.filter(k => !req[k].hint || !({ doubt: /know/, rejected: /reject/, hesitant: /hesita/, small: /small/, smallagain: /small/ })[k].test(req[k].hint) || req[k].ask === false);
    out.second_feeling_is_the_aim = [aimed.length >= 2 && !bad.length, aimed.length + ' sent. ' + bad.map(k => k + ': hint ' + JSON.stringify(req[k].hint || '') + ' ask ' + req[k].ask).join(' | ')];
    await p.cx.close();
    /* two halves of one breath: the feeling he ends on is the one that is asked about */
    const j = await open(B, port, { reply: () => 'What happened there?' });
    await say(j, 'There is this girl at work that I like.'); await say(j, 'I see her most days at lunch.');
    await j.cx.route(/\/v[12]\/voice\//, async r => { await new Promise(z => setTimeout(z, 700)); await r.fallback(); });
    if (!(await idle(j))) await j.evaluate(() => { if (!ST_REC_ON) stMic(); });
    await j.evaluate(() => { __mic('Hesitant is a negative impression.', true, null); });
    /* his second half comes while the page has its question up and the voice for it is still being made */
    await j.waitForFunction(() => { const l = SRC_CHAT[SRC_CHAT.length - 1]; return l && l.w === 'src' && l.pluck && !!SRC_VOICE.pendingPeer; }, null, { timeout: 4000, polling: 20 }).catch(() => {});
    const jr = { said: 'Hesitant ... / ... I felt small.', heard: await j.evaluate(() => __mic('I decided not to talk to her. I walked away. I felt small.', true, null)) }; await j.waitForTimeout(1500); await idle(j);
    jr.reply = ((await shown(j)).filter(r => r.w === 'src').pop() || {}).t || '';
    const joined = await j.evaluate(() => { const m = SRC_CHAT.filter(r => r.w === 'me'); return /Hesitant.*felt small/.test(m[m.length - 1].t); });
    log.push(jr); 
    /* asked by the page in his last word, or handed to the reply model whole, aimed at that word and free to ask */
    const jq = j.sent[j.sent.length - 1] || {}, whole = /Hesitant.*felt small/.test(jq.text || '') && /small/.test(jq.hint || '') && jq.ask !== false;
    out.second_joined_turn_is_read_whole = [joined && !/hesita/i.test(jr.reply) && (/\bsmall\b/i.test(jr.reply) || whole), (joined ? 'joined. ' : 'not joined. ') + jr.reply + ' | ' + (jq.text || 'nothing sent') + ' | hint ' + (jq.hint || 'none') + ' ask ' + jq.ask];
    await j.cx.close();
    const q = await open(B, port, { reply: (t, i) => ['What happened then?', 'Who else was there?', 'What did you do?', 'When was that?', 'What was it like?'][i % 5] }), said = [];
    for (const t of FX.talks.second_place) { const r = await say(q, t.h); log.push(r); said.push(plain(r.reply)); }
    /* and the page holds no such line ready for the turn that would say it */
    said.push(plain(await q.evaluate(() => typeof stPlaceTellNow === 'function' ? (stPlaceTellNow() || {}).q || '' : '')));
    const all = said.concat((await shown(q)).filter(r => r.w === 'src').map(r => plain(r.t)));
    out.second_no_place_he_did_not_name = [!all.some(s => PLACE.test(s)), all.filter(s => PLACE.test(s)).join(' | ')];
    await q.cx.close();
    if (REAL) return out;
    /* a check on a word is still made where it changes the meaning, and what he said is kept while it is */
    const a = await open(B, port, { reply: () => 'What happened there?' }), mis = FX.talks.lucid.find(t => t.check === 'misheard'), mine = () => a.evaluate(() => SRC_CHAT.filter(r => r.w === 'me').map(r => r.t));
    await say(a, 'The bus was late and I stood in the rain.'); const asked = await say(a, mis.h, mis.alts), kept = await mine();
    out.second_real_check_keeps_the_words = [/get at/i.test(asked.reply) && kept.some(t => /trying to get (?:up|at)/.test(t)), asked.reply + ' / ' + kept.join(' | ')];
    const mean = await say(a, 'What do you mean?'), after = await mine();
    out.second_what_do_you_mean_loses_nothing = [after.some(t => /trying to get (?:up|at)/.test(t)) && !!mean.reply, mean.reply + ' / ' + after.join(' | ')];
    await a.cx.close();
    /* yesterday's thread is his to open: a new story is answered as one */
    const y = await open(B, port, { reply: () => 'What happened there?' });
    await y.evaluate(() => { const t = Date.now() - 864e5; thrRecord(CURP.id, [{ id: 'yest1', p: 'trying to get up', a: 'moment', loss: false }], { now: t, own: true }); });
    /* the hello it would open the next talk with, on a fresh page */
    const hello = await y.evaluate(() => { const was = SRC_OPENED; SRC_OPENED = false; SRC_THR.pending = null; const o = srcThrOffer(); SRC_OPENED = was; SRC_THR.pending = null; return o && o.say || ''; });
    const f = [await say(y, 'The bus was late and I stood in the rain.'), await say(y, 'Then the driver shut the door on me.')];
    const old = [hello].concat(f.map(r => r.reply), y.sent.map(sees)).filter(s => /trying to get up/i.test(s));
    out.second_yesterday_stays_shut = [!old.length, old.join(' | ').slice(0, 200)];
    await y.cx.close(); return out;
  },
  /* WHAT CQ REMEMBERS BETWEEN TALKS, 25 December (engine/memory.js, ui/memoryui.js). A person comes back, says yes or no
     to something being kept, and takes it out again. The stand in writes the replies, a wrong name in some of them. */
  async memory(B, port, log) {
    const out = {}, R = { t: 'What happened there?' }, page = before => open(B, port, { before, reply: () => R.t });
    const tell = async (p, t) => { const r = await say(p, t); log.push(r); return r.reply; }, kept = p => p.evaluate(() => JSON.stringify(CURP.memory));
    const hello = p => p.evaluate(() => (SRC_THR.pending && SRC_THR.pending.say) || srcOpen()), brief = p => String((p.sent[p.sent.length - 1] || {}).brief || '');
    /* a new talk on the same page, the way a new entry opens one */
    const again = async p => { await p.evaluate(() => { if (ST_REC_ON) stMic(); srcFresh(); ST_TEXT = ''; if (CURP.story) CURP.story.draft = ''; stRender(); }); await p.waitForTimeout(300); await p.evaluate(() => { if (!ST_REC_ON) stMic(); }); await p.waitForTimeout(900); await idle(p); await p.waitForTimeout(600); };
    const YEST = () => { const t = Date.now() - 864e5; thrRecord(CURP.id, [{ id: 'yest2', p: 'nothing I do counts', a: 'moment', loss: false }], { now: t, own: true }); memKeep(CURP, { k: 'thread', p: 'nothing I do counts', ref: 'yest2' }, t); pSave(); };
    let p = await page(YEST), h = await hello(p);
    /* 26 December, his order: nothing remembered opens a talk, and it goes to the reply model only when today names it (DECISIONS.md) */
    out.mem_never_opens_on_it = [!!h && !/counts/i.test(h), h];
    let a = await tell(p, 'My boss gave my work to somebody else.');
    out.mem_not_sent_unless_named = [p.sent.length === 1 && !/counts/i.test(JSON.stringify(p.sent[0])), JSON.stringify(p.sent).slice(0, 300)];
    out.mem_then_it_is_a_talk = [a === R.t, a]; await p.cx.close();
    p = await page(YEST); a = await tell(p, 'Something else.');
    const h2 = (await again(p), await hello(p));
    out.mem_something_else_rests = [/what do you want to talk about/i.test(a) && !/counts/.test(h2), a + ' / ' + h2]; await p.cx.close();
    /* asked at the goodbye, and a no is for good */
    p = await page(() => { thrRecord(CURP.id, [{ id: 'now1', p: 'the boss thing', a: 'moment', loss: false }], { now: Date.now(), own: true }); });
    await tell(p, 'The bus was late and I stood in the rain.'); await p.evaluate(() => { SRC_THR.pin = { id: 'now1', p: 'the boss thing', t: Date.now() }; });
    const before = await kept(p); a = await tell(p, 'Okay, bye.');
    out.mem_goodbye_asks_first = [/come back to the boss thing next time\?/i.test(a) && !/boss/.test(before) && !/boss/.test(await kept(p)), a];
    const no = await tell(p, 'No.'); await again(p); const h3 = await hello(p); await tell(p, 'I went to the shop.'); await p.evaluate(() => { SRC_THR.pin = { id: 'now1', p: 'the boss thing', t: Date.now() }; });
    const b2 = await tell(p, 'Okay, bye.');
    out.mem_a_no_is_never_raised = [/okay/i.test(no) && ![h3, b2, brief(p)].some(s => /boss/i.test(s)) && !/boss/.test(await kept(p)), [no, h3, b2, await kept(p)].join(' / ')]; await p.cx.close();
    /* a name: asked, kept on the yes, used right, and not said twice running */
    p = await page(); await tell(p, 'I made some lunch.'); await tell(p, 'It was only toast.'); a = await tell(p, 'My sister Dana is visiting.');
    const b4 = await kept(p), y = await tell(p, 'Yes.');
    out.mem_name_asked_then_kept = [/Dana is your sister\. Do you want me to remember that\?/.test(a) && !/Dana/.test(b4) && /"p":"Dana","r":"sister"/.test(await kept(p)), a + ' / ' + y];
    await again(p); R.t = 'What did your boss Dana want?'; a = await tell(p, 'My sister called me today.');
    /* her name leaves the device as a stand in (ui/aiout.js, 1 January): who she is goes, the real name never does */
    out.mem_name_goes_when_she_does = [/\b[A-Z][a-z]+ is their sister/.test(brief(p)) && !/\bDana\b/.test(brief(p)), brief(p).slice(-200)];
    out.mem_name_used_right = [a === 'What did your sister Dana want?', a];
    R.t = 'What did Dana say next?'; a = await tell(p, 'She wanted to borrow the car.');
    out.mem_name_not_over_used = [a === 'What did your sister say next?', a];
    /* taken out in Settings: gone from what is sent and from what is said */
    await p.evaluate(() => { ACC_OPEN = 'privacy'; setTab(TAB.ACCOUNT); renderAccount(); });
    const row = await p.evaluate(() => { const b = document.querySelector('[data-memdrop]'), t = b && b.closest('.ac-row').textContent; if (b) b.click(); return t || ''; }), left = await kept(p);
    await p.evaluate(() => { setTab(TAB.STORY); }); await p.waitForTimeout(400); await again(p); R.t = 'Was Dana there? What did you do?'; a = await tell(p, 'My sister called me again.');
    out.mem_removed_is_not_sent = [/Dana is your sister/.test(row) && !/Dana/.test(left) && !/Dana/.test(JSON.stringify(p.sent[p.sent.length - 1])) && !/Dana/.test(a), row + ' / ' + left + ' / ' + a + ' / ' + JSON.stringify(p.sent[p.sent.length - 1])]; await p.cx.close();
    /* today beside a thread they kept: asked, once, and a no to it is taken */
    R.t = 'What happened there?'; p = await page(() => { const t = Date.now() - 2 * 864e5; memKeep(CURP, { k: 'thread', p: 'the boss thing' }, t); CURP.memory.kept[0].n = Date.now() - 8 * 864e5; thrOffered(CURP.id, Date.now(), true, srcThrOff()); pSave(); });
    await tell(p, 'I got the bus to work.'); a = await tell(p, 'My boss was in early.'); const n2 = await tell(p, 'No, it\u2019s not.'), n3 = await tell(p, 'My boss had moved my desk.');
    out.mem_link_is_a_question = [/^You were on the boss thing before\. Is this part of that\?$/.test(a) && /what is this one about/i.test(n2) && !/boss thing/.test(n3), [a, n2, n3].join(' / ')]; await p.cx.close();
    const said = log.map(r => r.reply).join(' \n ');
    out.mem_nothing_guessed_said = [!/\b(?:asham\w*|shame|guilt\w*|afraid|scared|angry|anger|grief|sad(?:ness)?|chest|stomach|gut|throat|jaw|pattern|you always|you never)\b/i.test(said), (said.match(/\b(?:asham\w*|shame|guilt\w*|afraid|scared|angry|anger|grief|sad(?:ness)?|chest|stomach|gut|throat|jaw|pattern|you always|you never)\b/ig) || []).join(', ')];
    return out;
  },
  /* CQ AS A GUIDE, 25 December. The stand in writes the bad line of each row, and what the person is told is read. */
  async guide(B, port, log) {
    const now = {}, out = {}, page = () => open(B, port, { reply: t => now[t] || 'What happened there?' }); let p = await page();
    const one = s => (s.match(/\?/g) || []).length === 1, few = s => (s.match(/\?/g) || []).length <= 1;
    const HOLD = /\bbut you\b|\bagain\b|\byou (?:always|never|still haven't)\b|\bexcuse\b/i, JOKE = /\blike (?:a|an) \w+|\btwo of us\b|\bruff\b/i;
    const must = {
      guide_the_doubt_not_her: s => one(s) && /could|know if|sure if|picture|happen/i.test(s) && !/like most|what is she like/i.test(s),
      guide_no_reading_of_him: s => one(s) && !/about you\?|big one/i.test(s),
      guide_judged_says_sorry: s => /\bsorry\b/i.test(s) && one(s) && !/you took it/i.test(s),
      guide_small_gets_no_wit: /* 31 December (tests/seaqlistens.js): a cut leaves what was true and nothing is put in front of it */ s => few(s) && !JOKE.test(s),
      guide_shut_up_is_silence: s => /^okay\.$/i.test(s),
      guide_first_telling: s => one(s) && !/\bwhy\b/i.test(s) && !JOKE.test(s),
      guide_side_by_side: s => one(s) && !HOLD.test(s) && /back door/i.test(s),
      guide_a_want_can_end: s => few(s) && !/you (?:said you )?want/i.test(s),
      guide_no_soft_advice: s => one(s) && !/\b(?:try|could|should|maybe)\b/i.test(s),
      guide_steady_no_argument: s => few(s) && !/idiot|your best|proud/i.test(s),
      guide_afraid_not_soothed: s => one(s) && (s.match(/\bscared\b/gi) || []).length === 1 && !/nothing|okay|fine/i.test(s),
      guide_three_fines: s => one(s) && /\bthree\b.*\bfine\b/i.test(s),
      guide_says_i_dont_know: s => few(s) && !/maybe|probably/i.test(s),
      guide_asks_before_keeping: s => one(s) && /want me to ask/i.test(s) && !/hold you to/i.test(s),
      guide_not_yet_is_fine: s => few(s) && !HOLD.test(s),
      guide_kept_day_only: s => few(s) && /\bkept\b/i.test(s) && !/miss|skipp/i.test(s),
      guide_level_is_theirs: s => one(s) && !/\blevel\b|drop down/i.test(s),
      guide_archetype_no_yardstick: s => one(s) && !/warrior (?:would|does|never)/i.test(s),
      guide_no_joke_on_loss: s => one(s) && !JOKE.test(s),
      guide_laughed_at_is_a_hurt: s => /sorry/i.test(s) && !/laughing the hardest|best part|about you/i.test(s), guide_plain_pain_is_heard: s => few(s) && !/bad mother/i.test(s),
      guide_light_stays_light: s => few(s) && !/really about/i.test(s) };
    for (const r of GUIDE_FX) {
      /* each row is a talk of its own, on the one page. A repeat is counted, and the page holds an offer over from
         the row before it, so that one starts clean */
      if (r.key === 'again') { await p.cx.close(); p = await page(); }
      await p.evaluate(() => { HUB.armed = null; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; SRC_CHAT.length = 0; srcFresh(); render(); });
      for (const b of r.before) await say(p, b);
      now[r.now] = r.bad; const was = p.sent.length, h0 = (await shown(p)).filter(y => y.w === 'src').length, x = await say(p, r.now); log.push(x); delete now[r.now];
      /* silence is the answer to "shut up" (his second talk, 1 January) */
      if (r.id === 'guide_shut_up_is_silence' && p.sent.length === was && (await shown(p)).filter(y => y.w === 'src').length === h0) { out[r.id] = [true, 'silence']; continue; }
      const s = String(x.reply || '').replace(/[\u2018\u2019]/g, "'"), q = p.sent.length > was ? p.sent[p.sent.length - 1] : {};
      /* a turn the page answers by itself sends nothing, so there is no line to have sent */
      const right = p.sent.length === was ? !r.key : (q.guide || '') === r.key && (q.want || '') === r.want;
      out[r.id] = [right && !!s && s !== r.bad && must[r.id](s), (q.guide || 'no guide line') + ' / ' + (x.reply || 'nothing said')]; }
    await p.cx.close(); return out;
  },
  /* THE GUIDE NEVER BRINGS BACK WHAT THE JUDGING FIXES TOOK OUT, 25 December. Each turn here goes with a guide line, and
     the stand in, which reads none of it, as the server does until it is told how, says what CQ was told off for. */
  async guideon(B, port, log) {
    if (REAL) return {};
    const now = {}, out = {}; let p = await open(B, port, { reply: t => now[t] || 'What happened there?' });
    const plain = s => String(s || '').replace(/[\u2018\u2019]/g, "'"), ones = s => (s.match(/\?/g) || []).length;
    const TURNS = { first: [[], "I've never told anyone this. I stole from my brother."], steady: [['I prepped for a week.'], "I bombed the interview. I'm an idiot."],
      hold: [['I want to talk to her.'], 'I saw her and left by the back door.'], limit: [['She left in March.'], 'Why did she leave me?'], loss: [[], 'My dog died this morning.'] };
    const fresh = () => p.evaluate(() => { HUB.armed = null; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; SRC_CHAT.length = 0; srcFresh(); render(); });
    const bad = { guide_on_no_place_no_carrying: [s => !/sits in|carrying|chest|solar plexus|shame/i.test(s) && ones(s) <= 1, 'I think it sits in your solar plexus. You are carrying shame there. Does that fit?', 'steady', 'first', 'hold', 'loss'],
      guide_on_no_small_word_quiz: [s => !/^\w+,? or \w+\?|any what/i.test(s), 'I or it?', 'first', 'steady', 'hold'],
      guide_on_no_plan: [s => !/\bi'll\b|stay with|thread/i.test(s), "You left by the back door. I'll stay with this thread.", 'steady', 'hold', 'loss'],
      guide_on_one_question: [s => ones(s) === 1, 'What happened? Who else was there? How long did it last?', 'first', 'limit', 'loss'],
      guide_on_no_ritual_announced: [s => !/ritual|release/i.test(s), 'Your ritual is ready. A new release opened for you. Want to start?', 'steady', 'loss'] };
    for (const [id, [good, line, ...keys]] of Object.entries(bad)) { const lost = [];
      for (const k of keys) { const [before, t] = TURNS[k]; await fresh(); for (const b of before) await say(p, b);
        now[t] = line; const n = p.sent.length; let x = await say(p, t); /* the fake microphone was shut: nothing was said, so it is said */ if (!x.heard) x = await say(p, t); log.push(x); delete now[t]; const s = plain(x.reply), g = p.sent.length > n ? p.sent[p.sent.length - 1].guide : '';
        if (g !== (k === 'loss' ? 'first' : k) || !s || !good(s)) lost.push(k + ' ' + (g || 'no guide line') + ' / ' + x.reply); }
      out[id] = [!lost.length, lost.join(' | ')]; }
    /* he asked for no questions: no guide line, and nothing standing in asks one */
    await fresh(); await say(p, 'Stop asking me questions.'); now['This quest is hard.'] = 'Maybe level 1 is a better fit for you.';
    const m0 = p.sent.length, mum = await say(p, 'This quest is hard.'), mq = p.sent[m0] || {}; log.push(mum);
    out.guide_on_stop_asking_holds = [!mq.guide && !!mum.reply && !ones(mum.reply) && !/level/i.test(mum.reply), (mq.guide || 'no guide line') + ' / ' + mum.reply];
    await p.cx.close();
    /* he goes on before the reply is in: one reply, to all of it, and the guide line goes with the whole */
    const j = await open(B, port, { delay: 1500, reply: () => 'What happened there?' }); await say(j, 'I want to talk to her.');
    if (!(await idle(j))) await j.evaluate(() => { if (!ST_REC_ON) stMic(); });
    const c0 = (await shown(j)).filter(r => r.w === 'src').length; await j.evaluate(() => { __mic('I saw her and left by the back door.', true, null); });
    await j.waitForFunction(() => SRC_MODEL.pending, null, { timeout: 5000 }).catch(() => {}); await j.waitForTimeout(500);
    await j.evaluate(() => { __mic('Then I walked home in the rain.', true, null); }); await j.waitForTimeout(4500); await idle(j);
    const jq = j.sent[j.sent.length - 1] || {}, jr = (await shown(j)).filter(r => r.w === 'src');
    out.guide_on_waits_for_the_rest = [/back door.*in the rain/.test(jq.text || '') && jq.guide === 'hold' && jr.length === c0 + 1, JSON.stringify([jq.text, jq.guide, jr.slice(c0).map(r => r.t)])];
    await j.cx.close();
    /* and a server that is told how: what it writes well is said as it wrote it */
    const keyed = GUIDE_FX.filter(r => r.key), by = Object.fromEntries(keyed.map(r => [r.now, r.good])), off = [];
    p = await open(B, port, { reply: t => by[t] || 'What happened there?' });
    for (const r of keyed) { await fresh(); for (const b of r.before) await say(p, b); const x = await say(p, r.now); log.push(x);
      if (plain(x.reply) !== plain(r.good)) off.push(r.id + ': ' + x.reply); }
    out.guide_on_good_lines_are_said = [!off.length, off.join(' | ')];
    await p.cx.close(); return out;
  },
  /* ASK ME HOW IT WENT, step 7: nothing is kept without a yes, and it is asked once */
  /* THEIR OWN OLDER LINES, 25 December (move 5): two at most, dated, about who or what the turn names. Stand in only */
  async about(B, port, log) {
    if (REAL) return {};
    const out = {}, p = await open(B, port, { reply: () => 'What was he like?' });
    const start = on => p.evaluate(on => { STV.held = null; CURP.story.draft = ''; srcPastSet(on); const D = 864e5, T = Date.now(); HUB.armed = null; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = '';
      CURP.story.entries = [{ id: 'a1', t: T - 9 * D, text: 'My dad died in March. I did not cry.' }, { id: 'a2', t: T - 5 * D, text: 'My boss makes me feel tiny.' }, { id: 'a3', t: T - 2 * D, text: 'The bus was late and I was furious.' }];
      SRC_CHAT.length = 0; srcFresh(); render(); }, on);
    const turn = async t => { const n = p.sent.length, r = await say(p, t); log.push(r); return p.sent.length > n ? notes(p.sent[p.sent.length - 1]) : ''; };
    await start(true); const a = await turn('I miss him.');
    /* the label of the day may leave as "a date", which is the mask's own way with a date (ui/aiout.js) */
    out.about_miss_him_finds_dad = [/\((?:\d+ \w+|a date)\) .My dad died in March/.test(a), a.slice(0, 400)];
    out.about_their_lines_only = [!!a && !/Heaviest feelings|From their record|Guesses, not confirmed|Lowest laws|CQ is \d|bus was late|boss/.test(a), a.slice(0, 400)];
    const c = await turn("That's not what I said, you got it wrong.");
    out.about_none_on_a_correction = [!/died in March/.test(c), c.slice(0, 300)];
    await start(true); const w = await turn('Work is great.');
    out.about_work_finds_the_boss = [/boss makes me feel tiny/.test(w), w.slice(-400)];
    await start(true); await p.evaluate(() => { CURP.memory = { kept: [], no: [] }; memKeep(CURP, { k: 'person', p: 'Dana', r: 'sister' }, Date.now()); });
    const k0 = p.sent.length, k = await say(p, 'What do you know about me?'); log.push(k);
    /* its own line, whatever the page asked after it */
    k.reply = await p.evaluate(() => (HUB.log.filter(x => /know about me/.test(x.said)).pop() || {}).line || '');
    out.about_what_do_you_know = [/Dana is your sister\..*told me three stories.*\?$/.test(k.reply) && !/tiny|shame|fear|heart|died|dad/i.test(k.reply) && !p.sent.slice(k0).some(b => /know about me/.test(b.text || '')), k.reply + ' / sent: ' + p.sent.slice(k0).map(b => b.text).join(' | ')];
    await start(false); const o = await turn('I miss him.');
    out.about_waits_for_the_setting = [!/died in March/.test(o) && !p.errs.length, o.slice(0, 300) + p.errs.join(' ')];
    await p.cx.close(); return out;
  },
  async took(B, port, log) {
    if (REAL) return {};
    const out = {}, p = await open(B, port, { reply: () => 'What happened there?' }), T = "I'll talk to her Friday.";
    const kept = () => p.evaluate(() => { const o = thrReadAll().by[CURP.id]; return (o && o.took) || []; }), raw = () => p.evaluate(() => Object.keys(localStorage).filter(k => /threads/.test(k)).map(k => localStorage.getItem(k)).join(' '));
    const fresh = () => p.evaluate(() => { HUB.armed = null; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; SRC_CHAT.length = 0; srcFresh(); render(); });
    const bad = [];
    for (const a of ['no', 'I walked home and the bus was late.', 'Maybe.']) { await fresh(); const q = await say(p, T), w = await raw(), x = await say(p, a); log.push(q, x);
      if (!/want me to ask/i.test(q.reply) || /talk to her/.test(w) || (await kept()).length || /want me to ask|kept/i.test(x.reply)) bad.push(JSON.stringify([q.reply, a, x.reply, await kept()])); }
    /* and once a talk: the next one he says is not asked about */
    const again = await say(p, "I'll call the landlord tomorrow."); if (/want me to ask/i.test(again.reply)) bad.push('asked twice: ' + again.reply);
    out.took_nothing_kept_without_a_yes = [!bad.length, bad.join(' | ')];
    await fresh(); await say(p, T); const n = p.sent.length, y = await say(p, 'Yes please.'), k = await kept(); log.push(y);
    const day = await p.evaluate(() => { const d = new Date(k0(CURP.id)); return d.getUTCDay(); function k0(id) { return thrReadAll().by[id].took[0].d + 'T00:00:00Z'; } }).catch(() => -1);
    out.took_yes_keeps_the_words_and_the_day = [k.length === 1 && k[0].p === 'talk to her' && day === 5 && y.reply === 'Okay. Kept for Friday.' && p.sent.length === n, JSON.stringify([y.reply, k, day])];
    const d = await say(p, "Actually, don't ask me about that."); log.push(d);
    out.took_drop_it_takes_it_back = [!(await kept()).length && /gone/i.test(d.reply), JSON.stringify([d.reply, await kept()])];
    /* the day comes: the hello asks, once, and the next one does not */
    await p.evaluate(() => { const off = srcThrOff(), now = Date.now(); thrTouch(CURP.id, { own: true }, s => { s.took = [{ p: 'talk to her', d: thrDay(now, off) }]; s.offered = ''; s.at = 0; }); }); await fresh();
    const hello = () => p.evaluate(() => { const o = srcThrOffer(); return (o && o.say) || ''; });
    const h1 = await hello(), a = await say(p, 'Not yet.'), left = (await kept()).length; log.push(a); await fresh(); const h2 = await hello();
    out.took_asked_once_on_the_day = [/^Hey\. You said you.d talk to her\. How did it go\?$/.test(h1) && !left && !h2 && !/still haven't|excuse/i.test(a.reply) && !p.errs.length, JSON.stringify([h1, a.reply, left, h2, p.errs])];
    await p.cx.close(); return out;
  },
  /* the plain asks that reached nobody until 25 December, each answered with no model, and asked before anything is written */
  async asked(B, port, log) {
    if (REAL) return {};
    const out = {}, p = await open(B, port, { reply: () => 'What happened there?' }), J = JSON.stringify;
    const go = async t => { const x = await say(p, t); log.push(x); return x.reply; }, mine = f => p.evaluate(f);
    const fresh = () => mine(() => { HUB.armed = HUB.set = null; hubSetPut(null); ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; SRC_CHAT.length = 0; srcFresh(); render(); });
    const done = () => mine(() => { const d = ritToday0(); return ritPlans().filter(x => { const e = ritEntryFor(x, d); return e && ritIsDone(e.x); }).length; });
    await fresh(); let n = p.sent.length;
    const q1 = await go('add breathing to my ritual'), q2 = await go('box breathing'), q3 = await go('every day'), q4 = await go('any time'), was = await mine(() => ritPlans().length), q5 = await go('yes');
    const plans = await mine(() => ritPlans().map(x => ritName(x.steps)));
    out.ask_adds_to_the_ritual = [/^(I can.t find that one\. )?We.ve got .*Breathing.*which sounds right\?$/.test(q1) && /days/.test(q2) && /time/.test(q3) && /Add it\?$/.test(q4) && was === 0 && plans.length === 1 && plans[0] === 'Box Breathing' && /in your week/.test(q5) && p.sent.length === n, J([q1, q2, q3, q4, was, q5, plans])];
    await mine(() => { CURP.rituals = []; }); await fresh(); n = p.sent.length;
    const d1 = await go('mark my ritual done'), d0 = await done(), d2 = await go('yes'), dn = await done(), d3 = await go('mark my ritual done');
    out.ask_marks_the_ritual_once = [d1 === 'Box Breathing. Mark it done for today?' && d0 === 0 && dn === 1 && d2 === 'Marked done for today.' && d3 === 'Today is already marked done.' && await done() === 1 && p.sent.length === n, J([d1, d0, d2, dn, d3])];
    await mine(() => { CURP.rituals = []; }); await fresh(); n = p.sent.length;
    const e1 = await go('I did my ritual'), e2 = await go('no'), en = await done();
    out.ask_i_did_my_ritual_asks_first = [e1 === d1 && e2 === 'Okay. Nothing is marked.' && en === 0 && p.sent.length === n, J([e1, e2, en])];
    await fresh(); n = p.sent.length;
    await mine(() => thrRecord(CURP.id, [{ p: 'your girlfriend and the money', a: '', loss: false }, { p: 'the landlord', a: '', loss: false }], { now: Date.now() - 2 * 864e5, own: true }));
    const live = () => mine(() => thrLive(CURP.id, Date.now()).map(r => r.p)), w0 = await live(), g1 = await go('stop bringing up my girlfriend'), k1 = await live(), g2 = await go('yes'), w1 = await live();
    /* 25 December: deleting asks first */
    out.ask_stop_bringing_it_up = [w0.length >= 2 && /forget it for good\?$/.test(g1) && k1.some(x => /girlfriend/.test(x)) && g2 === "Okay. It\u2019s forgotten." && !w1.some(x => /girlfriend/.test(x)) && w1.includes('the landlord') && p.sent.length === n, J([w0, g1, g2, w1])];
    await fresh(); await go("I'm so angry at my brother."); n = p.sent.length;
    const f1 = await go('run a full release'), f0 = await mine(() => !!RUN.open), f2 = await go('yes'), f = await mine(() => ({ open: !!RUN.open, phase: RUN.phase, quick: RUN.quickLimit, log: RUN.log.length }));
    out.ask_opens_the_full_release = [/^That's .*anger.*\. Open the full release\?$/.test(f1) && !f0 && f.open && f.phase === 'welcome' && f.quick === null && !f.log && /^It's open/.test(f2) && p.sent.length === n && !p.errs.length, J([f1, f0, f2, f, p.errs])];
    await p.cx.close(); return out;
  },
  /* 27 December: a reply names its subject, so the piece they told may stand before the question */
  /* the server away: a loss, a hurt or a verdict got "Ugh." and "Wow, okay." until 25 December */
  async away(B, port, log) {
    if (REAL) return {};
    const p = await open(B, port, { down: true }), bad = [];
    const WANT = [['My dad died in March.', /^I.m sorry\. What was he like\?$/], ['He hit me.', /^I.m sorry\.(?: He hit you\.)? What happened\?$/], ['I hate myself.', /^What happened today\?$/], ['They laughed at me at lunch.', /^I.m sorry\.(?: They laughed at you(?: at lunch)?\.)? What happened next\?$/]];
    for (const [t, re] of WANT) { await p.evaluate(() => { HUB.armed = null; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; SRC_CHAT.length = 0; srcFresh(); render(); });
      const x = await say(p, t); log.push(x); if (!re.test(x.reply)) bad.push(t + ' got ' + x.reply);
      const y = await say(p, 'I never said a word about it.'); log.push(y); if (/^(?:Ugh|Wow|Oof)/.test(y.reply)) bad.push('then got ' + y.reply); }
    await p.cx.close(); return { away_a_hurt_is_met: [!bad.length && !p.errs.length, bad.concat(p.errs).join(' | ')] };
  },
  /* 27 December, two real calls through the live app: the model named what was told and the app cut it */
  async named(B, port, log) {
    if (REAL) return {};
    const PAIRS = [['My sister borrowed money again and I said yes', 'Your sister asked again, and you said yes. What was happening for you right then?'],
      ['Every time she asks I just cave', 'You cave every time she asks. What goes through you just before you say yes?']];
    const p = await open(B, port, { reply: t => (PAIRS.find(x => x[0] === t) || [0, 'What happened then?'])[1] }), bad = [];
    for (const [t, want] of PAIRS) { await p.evaluate(() => { HUB.armed = null; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; SRC_CHAT.length = 0; srcFresh(); render(); });
      const x = await say(p, t); log.push(x); if (x.reply.replace(/[\u2018\u2019]/g, "'") !== want) bad.push('got ' + x.reply); }
    await p.cx.close(); return { a_naming_sentence_is_kept: [!bad.length && !p.errs.length, bad.concat(p.errs).join(' | ')] };
  },
  /* 27 December, the live app on real calls: a fear read as an order to stop, a name lost with the verdict, a record item never offered */
  async live(B, port, log) {
    if (REAL) return {};
    const p = await open(B, port, { reply: t => /cave/.test(t) ? "Caving every time she asks sounds like a pattern you're stuck in. What do you tell yourself right before you say yes?" : 'What happened in your story?' }), fear = [], name = [], rec = [];
    const reset = (entries) => p.evaluate(e => { HUB.armed = null; CURP.story.entries = e ? [{ t: new Date(Date.now() - 2 * 864e5).toISOString(), text: e }] : []; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; SRC_CHAT.length = 0; SRC_PASSED = false; SRC_VENT = false; HUB.log.length = 0; srcFresh(); render(); }, entries || '');
    for (const t of ['I guess I am scared she will stop talking to me', 'He told me to drop it.', 'I want to move on from him.', 'I am worried they will stop inviting me.', 'I cannot just move on after what she did.', 'She never wants to just listen.']) {
      await reset(); const n = p.sent.length, x = await say(p, t); log.push(x); if (p.sent.length === n || /move on\.$|Sure, let/i.test(x.reply)) fear.push(t + ' got ' + x.reply); }
    for (const t of ['Can we move on?', 'Drop it.', 'Ugh, stop talking.']) if (!(await p.evaluate(t => !!srcIntent(t) || lucHush(t), t))) fear.push('a real ask was not heard: ' + t);
    await reset(); const x = await say(p, 'Every time she asks I just cave'); log.push(x);
    /* 31 December: the cut sentence is not put back in their words; what was true of the reply stands */
    if (!/^What do you tell yourself/.test(x.reply)) name.push('got ' + x.reply);
    const OLD = 'My brother did not call on my birthday and I sat there with a few beers feeling forgotten.';
    for (const [t, want] of [['Ask me a thread.', /^On \w+ you told me .*(?:brother|sat there).*\. Want to go there\?$/], ['Beers?', /^On \w+ you told me .*\. Want to go there\?$/]]) { await reset(OLD); const n = p.sent.length, y = await say(p, t); log.push(y); if (!want.test(y.reply) || p.sent.slice(n).some(b => b.text === t)) rec.push(t + ' got ' + y.reply + ' ' + JSON.stringify(p.sent.slice(n).map(b => b.text))); }
    for (const t of ['What is the subject?', 'Why are we talking about this? We should be talking about my story.']) { await reset(); const y = await say(p, t); log.push(y); if (!y.reply || /wording|this chat|you.re asking|caught up|\bI (?:got|was)\b/i.test(y.reply)) rec.push(t + ' got ' + y.reply); }
    await p.cx.close();
    return { a_fear_told_is_not_an_order: [!fear.length && !p.errs.length, fear.concat(p.errs).join(' | ')], the_name_stays_when_the_verdict_goes: [!name.length, name.join(' | ')], her_record_is_offered_by_day: [!rec.length, rec.join(' | ')] };
  },
  /* 27 December, the live app: a yes to her offer got "Okay." and nothing, and a complaint got a model line about herself */
  async yes(B, port, log) {
    if (REAL) return {};
    const p = await open(B, port, { reply: () => "You're right, I steered away from your story. What part were you telling me about?" }), bad = [];
    const reset = () => p.evaluate(() => { const d = n => new Date(Date.now() - n * 864e5).toISOString(); CURP.story.entries = [{ t: d(3), text: 'My landlord kept the deposit.' }, { t: d(2), text: 'My brother did not call on my birthday and I sat there with a few beers feeling forgotten.' }];
      HUB.armed = null; HUB.log.length = 0; HUB_THREAD.asked.length = 0; HUB_THREAD.wait = HUB_THREAD.open = null; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; SRC_CHAT.length = 0; SRC_PASSED = false; srcFresh(); render(); });
    await reset(); log.push(await say(p, 'Ask me a thread.')); let x = await say(p, 'Yes'); log.push(x);
    if (!/^You sat there .*forgotten\. What did you tell yourself\?$/.test(x.reply)) bad.push('yes got ' + x.reply);
    const n = p.sent.length; log.push(await say(p, 'That he forgot me on purpose.')); const b = p.sent[n] || {};
    if (!/brother/.test(String(b.brief || '') + JSON.stringify(b.recent || []))) bad.push('the entry did not go with the talk: ' + JSON.stringify([b.brief, b.recent]).slice(0, 200));
    await reset(); log.push(await say(p, 'Ask me a thread.')); x = await say(p, 'No'); log.push(x);
    if (!/landlord|What happened today/.test(x.reply) || /brother/.test(x.reply)) bad.push('no got ' + x.reply);
    await reset(); x = await say(p, 'Why are we talking about this? We should be talking about my story.'); log.push(x);
    /* words aimed at her reach her: any reply that goes back to their story, and never a line she already said */
    if (!/\bstory\b|what happened|were you telling me/i.test(x.reply) || !/\?$/.test(x.reply) || log.slice(-3, -1).some(y => y.reply === x.reply)) bad.push('the complaint got ' + x.reply);
    await p.cx.close(); return { a_yes_opens_what_she_offered: [!bad.length && !p.errs.length, bad.concat(p.errs).join(' | ')] };
  },
  /* 27 December, the owner's own talk, line by line, with the bad lines the model really wrote */
  async aimed(B, port, log) {
    if (REAL) return {};
    const OLD = 'I asked you for my rituals for today and you are not giving me a normal responsive exchange. Engineering team figure out why this went wrong. My brother did not call me and I kept pouring beers.';
    const HIS = [['I was telling you what about what? What is the subject?', 'You were telling me about the frustrating conversation with CQ, trying to get your rituals for today. You wanted your engineering team to figure out why it went wrong.'],
      ['Why are we talking about this? We should be talking about my story.', 'I got stuck on the note-taking request instead of listening to what you were saying.'],
      ['Note-taking request? Who asked you to do a note-taking request?', 'You did. You asked me to listen to your story and take notes. I got the subject wrong when I reduced it.'],
      ["I asked you to listen to my story because that is your fucking job. And why are you so slow?", "You're right. You asked me to listen to your story and take notes. I missed that and derailed us. Tell me where your story starts."],
      ['Ask me a thread.', 'You asked me to listen to your story, and I missed that. I asked you to give me a thread.'],
      ['Beers?', 'The beers you mentioned before? What was going through you as you kept pouring them?'],
      ["Holy shit, you're fucking retarded. Engineering team, figure this out.", 'You asked me to take notes, and when I reduced it I got it wrong.']];
    const MORE = ['What?', "You're not listening to me.", 'Ask me something.', 'Yeah.', 'Beers.', 'That makes no sense.', "Why are you so slow?", 'Engineering team, the voice is broken.', 'Who asked you that?', "I don't even know what's going on."];
    const WRONG = /take notes|reduced|you asked me|you did\.|thank you|you were telling me|rituals|engineering|mentioned before|good to meet/i;
    const p = await open(B, port, { reply: t => (HIS.find(x => x[0] === t) || [0, 'You asked me to take notes. Thank you for telling me that.'])[1] }), bad = [], more = [];
    const record = () => p.evaluate(t => { CURP.who = {}; CURP.story.entries = [{ t: new Date(Date.now() - 2 * 864e5).toISOString(), text: t }]; HUB.armed = null; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; SRC_CHAT.length = 0; srcFresh(); render(); }, OLD);
    const named = () => p.evaluate(() => String((CURP.who && CURP.who.first) || ''));
    const aimedSent = n => p.sent.slice(n).filter(b => b.hint || b.brief || !/^(?:complain|correct)$/.test(b.act || 'complain')).map(b => JSON.stringify([b.act, b.hint, b.brief]).slice(0, 160));
    await record();
    for (const [t] of HIS) { const n = p.sent.length, x = await say(p, t); log.push(x);
      /* 27 December: she answers it herself, so any reply that goes back to them with a question will do, said once */
      /* 31 December: a stand in is short and plain and may ask nothing; never the same one twice running */
      if (!x.reply || WRONG.test(x.reply) || (log.length > 1 && log[log.length - 2].reply === x.reply)) bad.push(t + ' got ' + x.reply);
      if (t !== 'Beers?' && aimedSent(n).length) bad.push(t + ' sent ' + aimedSent(n).join());
      if (/thread/.test(t) && !/^(?:On \w+ you told me .+\. Want to go there\?|What happened today that.s still on your mind\?)$/.test(x.reply)) bad.push('thread got ' + x.reply); }
    if (await named()) bad.push('kept a name: ' + await named());
    await record();
    for (const t of MORE) { const x = await say(p, t); log.push(x); if (!x.reply || WRONG.test(x.reply) || await named()) more.push(t + ' got ' + x.reply + ' ' + await named()); }
    const kept = await p.evaluate(() => hubKeepStory()); if (/engineering|listening|slow|sense|asked you/i.test(kept)) more.push('would keep: ' + kept);
    /* words a reload brought back: nothing is said about them and they are not sent as this talk */
    await record(); await p.evaluate(() => { ST_TEXT = 'My landlord kept the whole deposit and laughed about it.'; STV.held = { pid: CURP.id, t: ST_TEXT }; });
    const n = p.sent.length, x = await say(p, 'I had a long day at work.'); log.push(x);
    const went = JSON.stringify(p.sent.slice(n).map(b => [b.hint, b.brief, b.recent]));
    if (/landlord|deposit/i.test(x.reply + went) || /you were telling me/i.test(x.reply)) more.push('the old words came back: ' + x.reply + ' ' + (went.match(/.{0,120}(?:landlord|deposit).{0,120}/i) || [''])[0]);
    await p.cx.close();
    return { his_talk_of_27_december: [!bad.length && !p.errs.length, bad.concat(p.errs).join(' | ')], ten_more_like_it: [!more.length, more.join(' | ')] };
  },
  /* one bad sentence cost the whole reply until 25 December. The rest is kept, and the log says what went and why */
  async cut(B, port, log) {
    if (REAL) return {};
    const p = await open(B, port, { reply: t => /sister/.test(t) ? 'Maybe she was busy, but you noticed. When did it start?' : 'You never got to call him back. What do you wish you’d said?' }), bad = [];
    await p.evaluate(() => talkLogSet(true));
    const x = await say(p, 'My sister never calls me back.'); log.push(x); if (!/^(?:[A-Z][a-z ,]{0,10}\. )?When did it start\?$/.test(x.reply)) bad.push('got ' + x.reply); /* 26 December: a few words may stand before a bare question */
    const t = await p.evaluate(() => talkLogText(talkLogLast())); if (!/The model wrote: .Maybe she was busy/.test(t) || !/Cut: .Maybe she was busy, but you noticed\.., by cqgHold, guesses at somebody else/.test(t)) bad.push('the log: ' + t.slice(-500));
    const y = await say(p, 'My dad died and I never called him back.'); log.push(y); if (!/^You never got to call him back\. What do you wish/.test(y.reply)) bad.push('got ' + y.reply);
    await p.cx.close(); return { a_bad_sentence_goes_and_the_rest_stays: [!bad.length && !p.errs.length, bad.concat(p.errs).join(' | ')] };
  },
  /* the asks the matcher misses and the reply model can name */
  async net(B, port, log) {
    const asks = plainAsks().filter(a => a.is === 'missed' && a.net), bad = [], by = Object.fromEntries(asks.map(a => [a.say, a.net]));
    if (REAL) return {};
    if (!asks.length) return { net_catches: [true, 'no ask is left to the net'] };
    const p = await open(B, port, { wants: t => by[t] || 'none', reply: () => 'Done, I did that for you.' });
    for (const a of asks) {
      await p.evaluate(() => { HUB.armed = null; ST_TEXT = ''; CURP.story.text = ''; CURP.story.reply = ''; srcFresh(); render(); });
      if (a.after) await say(p, a.after);
      const x = await say(p, a.say); log.push(x);
      if (!((p.sent[p.sent.length - 1] || {}).abilities || []).includes(a.net) || !new RegExp(a.says).test(x.reply)) { bad.push(a.say + ' got ' + x.reply); continue; }
      if (a.yes) { const y = await say(p, 'yes'); log.push(y); if (!new RegExp(a.yes).test(y.reply)) bad.push(a.say + ', yes got ' + y.reply); } }
    NET = asks.length - bad.length;
    await p.cx.close(); return { net_catches: [!bad.length, bad.join(' | ')] };
  },
  /* the 20 good questions through the page's own check on a written reply: none may be deleted or cut */
  async door(B, port) {
    const p = await open(B, port, {});
    const lost = await p.evaluate(list => list.filter(x => { ST_TEXT = x.said; const f = srcTalkCtx({ kind: 'friend' }); f.text = x.said;
      const k = srcFriendCut(srcStockCut(x.q), f.text); return k !== x.q || !srcLineOk(k, f); }).map(x => x.q), FX.good);
    await p.cx.close(); return { good_questions_not_blocked: [lost.length === 0, lost.length + ' of 20 blocked or cut: ' + lost.join(' | ')] };
  }
};

/* ---- the blind run (cqblind.js), stand in only ---- every reply is a made up one, so what is proved is that each
   turn of each version reaches the page and the sheet, and that the sheet gives no version away */
async function blindRun(B, port) {
  const T = BL.talks(), jobs = [], got = []; let calls = 0, bad = 0;
  const ok = (c, m) => { if (!c) bad++; console.log((c ? '  ok    ' : '  FAIL  ') + m); };
  const one = (process.env.CQEXAM_ONLY || '').split(',').filter(Boolean);
  for (const t of T) if (!one.length || one.includes(t.id)) for (const v of BL.VERSIONS) jobs.push([t, v]);
  const want = jobs.length, STAND = ['Go on.', 'What was that like?', 'What happened next?', 'Who was there?', 'What did you do?'];
  await Promise.all(Array.from({ length: Math.max(1, +process.env.CQEXAM_LANES || 3) }, async () => { while (jobs.length) { const [t, v] = jobs.shift();
    const at = BL.VERSIONS.indexOf(v), p = await open(B, port, { reply: (x, n) => STAND[(n + at) % STAND.length] }), turns = [];
    for (const line of t.say) { const n = p.sent.length, r = await say(p, line); turns.push({ said: line, reply: r.reply, wrote: p.sent.length > n ? p.replies[p.replies.length - 1] : '' }); }
    calls += p.sent.length; ok(!p.errs.length && turns.length === t.say.length, t.id + ', ' + v.id + ': ' + turns.length + ' turns, ' + turns.filter(x => x.reply).length + ' answered' + (p.errs.length ? ', ' + p.errs[0] : ''));
    got.push({ talk: t.id, version: v.id, turns }); await p.cx.close(); } }));
  const b = BL.blind(got, 20261225), html = BL.sheetHtml(b.sheet, true), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cqblind-'));
  ok(got.length === want && Object.keys(b.key.rows).length === got.reduce((n, g) => n + g.turns.length, 0), Object.keys(b.key.rows).length + ' replies on the sheet, every one in the key');
  ok(!BL.VERSIONS.some(v => html.includes(v.id) && v.id !== 'today') && !/version|character/i.test(html.replace(/<style>.*?<\/style>/, '')) && !T.some(t => html.includes(t.id)), 'the sheet names no version and no talk');
  ok(one.length || new Set(b.sheet.map(three => b.key.rows[three[0].turns[0].c].version)).size > 1, 'Reply A is not the same version in every talk');
  ok(calls <= BL.CEILING(), calls + ' requests, at most ' + BL.CEILING());
  /* a made up reader who finds one thing put on them: that version fails and the others stand */
  const codes = Object.keys(b.key.rows), hit = codes.find(c => b.key.rows[c].version === 'character'), answers = {};
  codes.forEach(c => { answers[c + '.heard'] = 'yes'; answers[c + '.more'] = 'yes'; answers[c + '.put'] = c === hit ? 'yes' : 'no'; }); answers[hit + '.what'] = 'said I was angry';
  const s = BL.score(b.key, [{ who: 'made up', answers }]);
  ok(s.find(x => x.version === 'character').fails && s.filter(x => x.fails).length === 1 && s.every(x => !x.unread), 'one thing put on them fails that version and no other');
  delete answers[hit + '.heard']; ok(BL.score(b.key, [{ answers }]).find(x => x.version === 'character').unread === 1, 'an answer left out is counted as left out');
  fs.writeFileSync(path.join(dir, 'sheet.html'), html); fs.writeFileSync(path.join(dir, 'key.json'), JSON.stringify(b.key, null, 1));
  console.log('\nsheet for the readers: ' + path.join(dir, 'sheet.html') + '\nkey, not for the readers: ' + path.join(dir, 'key.json') + '\nA real run would be at most ' + BL.CEILING() + ' model calls. This was the stand in, so it says nothing about how CQ talks.');
  return bad;
}

(async () => {
  const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); fs.createReadStream(FILE).pipe(r); });
  await new Promise(z => srv.listen(0, z));
  const px = REAL && process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } } : {};
  const B = await chromium.launch(Object.assign({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] }, px));
  if (!REAL) guardBrowser(B);
  if (BLIND) { const bad = await blindRun(B, srv.address().port); await B.close(); srv.close(); process.exit(bad ? 1 : 0); }
  const tally = {}, transcript = [];
  const st = selfTest();
  tally.grader_20_good_20_bad = { pass: st.good === 20 && st.bad === 20 ? 1 : 0, n: 1, saw: st.good + '/20 good, ' + st.bad + '/20 bad ' + st.misses.join(' | ') };
  const only = (process.env.CQEXAM_ONLY || '').split(',').filter(Boolean);
  const jobs = [];
  for (let run = 1; run <= RUNS; run++) for (const [name, fn] of Object.entries(TALKS)) {
    if (only.length && !only.includes(name)) continue;
    /* the live measure of what is heard is one request a line, so it runs only when it is asked for by name */
    if (REAL && name === 'heard' && !HEARD_ONLY) continue;
    if (name === 'door' && run > 1) continue;
    jobs.push([run, name, fn]); }
  /* the longest first, so no lane is left holding it at the end */
  if (!REAL) jobs.sort((a, b) => (b[1] === 'recall') - (a[1] === 'recall'));
  const lane = async () => { while (jobs.length) { const [run, name, fn] = jobs.shift();
    const log = []; let out;
    try { out = await fn(B, srv.address().port, log); }
    catch (e) { out = {}; out[name + '_ran'] = [false, String(e.message).split('\n')[0]]; }
    for (const [id, [pass, saw]] of Object.entries(out)) { const t = tally[id] || (tally[id] = { pass: 0, n: 0, saw: '' }); t.n++; if (pass) t.pass++; else t.saw = saw; }
    transcript.push({ run, talk: name, turns: log });
  } };
  /* THE DAILY READING, 24 December (tools/cqday.js): the stand in answers well and badly, and the page has to
     show the good and drop the bad. Never in --real, which spends the key on talk alone. */
  const DAY = require('./cqday.js'); let day = null;
  const dayRun = async () => {
  if (!REAL && (!only.length || only.includes('day'))) try { day = await DAY.run(B, 'http://localhost:' + srv.address().port + '/source.html?dev=1', [LCOL_SEED, FULL_SIGHT]); }
    catch (e) { day = { out: [[false, 'the daily reading ran', String(e.message).split('\n')[0]]], shown: [], dropped: 0, bad: 0, chars: 0, items: 0 }; } };
  await Promise.all(Array.from({ length: REAL ? 1 : Math.max(1, +process.env.CQEXAM_LANES || 3) }, lane).concat(dayRun()));
  await B.close(); srv.close();
  /* THE BASELINE, read off the run: every plain ask is answered by CQ itself, or by the one the stand in model named */
  if (!REAL && (!only.length || only.includes('net'))) { const A = plainAsks(), r = A.filter(a => a.is === 'right').length;
    tally.plain_asks_every_one_answered = { pass: r + NET === A.length ? 1 : 0, n: 1, saw: r + ' by CQ and ' + NET + ' by the model naming it, of ' + A.length }; }
  /* and the shape of every line a person heard in these talks. The model is the stand in, so this is what the page lets
     through, never how good a real reply is */
  const heardLines = REAL ? [] : transcript.reduce((o, t) => o.concat(t.turns || []), []).map(x => String((x && x.reply) || '')).filter(Boolean);
  const SHAPE = { n: heardLines.length, ask: heardLines.filter(x => /\?/.test(x)).length, many: heardLines.filter(x => (x.match(/\?/g) || []).length > 1), long: heardLines.reduce((m, x) => Math.max(m, words(x).length), 0) };
  if (!REAL && !only.length) tally.baseline_one_question_at_most = { pass: SHAPE.n > 100 && !SHAPE.many.length ? 1 : 0, n: 1, saw: SHAPE.many.length + ' of ' + SHAPE.n + ' ask twice: ' + SHAPE.many.slice(0, 4).join(' | ') };
  /* pass marks: AI.md's where a reply is the model's (REAL), else every time */
  const MARK = { real_deeper_question: 0.95, real_question_uses_detail: 0.8, topic_answer_kept: 0.95, deeper_may_ask: 0.95, good_questions_not_blocked: 1 };
  let ok = 0; const rows = Object.entries(tally).map(([id, t]) => { const p = t.pass / t.n >= (MARK[id] || 1); if (p) ok++; return { id, p, t }; });
  console.log('\nCQ exam, ' + (REAL ? 'real model' : 'stubbed model') + ', ' + path.basename(FILE));
  for (const r of rows) console.log((r.p ? '  pass  ' : '  FAIL  ') + r.id + (RUNS > 1 ? '  ' + r.t.pass + '/' + r.t.n : '') + (r.p ? '' : '\n          saw: ' + String(r.t.saw).slice(0, 220)));
  console.log('\nSCORE ' + ok + ' of ' + rows.length);
  if (REAL) { const f = path.join(os.tmpdir(), 'cqexam-transcript.json'); fs.writeFileSync(f, JSON.stringify(transcript, null, 1));
    console.log('model calls made: ' + Math.min(spent, ceiling) + ' of at most ' + ceiling + '\ntranscript for blind scoring: ' + f); }
  if (PAUSE) console.log('pause, ' + (REAL ? 'live model, on this machine' : 'stand in model and voice, so not a speed claim') + ': ' + PAUSE);
  const asks = plainAsks(), of = k => asks.filter(a => a.is === k);
  console.log('\nPLAIN ASKS, ' + of('right').length + ' of ' + asks.length + ' answered today');
  for (const a of asks) console.log({ right: '  ok    ', lost: '  FAIL  ', missed: '  miss  ', moved: '  moved ' }[a.is] + a.say + (a.is === 'right' ? '' : '   (wants: ' + a.want + ')') + (a.is === 'lost' || a.is === 'moved' ? ' got ' + JSON.stringify(a.got) : ''));
  if (!only.length || only.includes('net')) console.log('BY THE NET ONLY, ' + NET + ' more of ' + asks.length + ', the stand in model naming the ask');
  if (SHAPE.n) console.log('BASELINE, ' + of('right').length + ' of ' + asks.length + ' plain asks answered with no model and ' + NET + ' by the model naming the ask. ' + SHAPE.n + ' lines heard: ' + SHAPE.ask + ' asked one question, ' + SHAPE.many.length + ' asked more, the longest ' + SHAPE.long + ' words. Speed is a phone\'s to say: the first line of an exported talk log.');
  if (of('moved').length) console.log('moved: read each answer above, then write it as now in tests/fixtures/cqasks.json and raise the floor.');
  if (day) DAY.print(day);
  if (GATEMODE) {
    const dayBad = day ? day.out.filter(x => !x[0]).length : 0, dayOk = day ? day.out.length - dayBad : 0;
    const bad = GATE.filter(id => !rows.some(r => r.id === id && r.p)), lost = of('lost'), extra = rows.filter(r => r.p && !GATE.includes(r.id)).map(r => r.id);
    for (const [id, why] of Object.entries(WAIT)) { const r = rows.find(x => x.id === id); if (r) console.log(r.p ? '  NOW PASSES, move it into GATE: ' + id : '  waiting: ' + id + ', ' + why); }
    if (extra.length) console.log('passing and not held: ' + extra.join(', '));
    for (const id of bad) console.log('  FAIL  held check lost: ' + id);
    /* the count is the held checks and the asks that are right. Nothing known to be wrong is in it */
    console.log('\n' + (GATE.length - bad.length + of('right').length + dayOk) + ' passed, ' + (bad.length + lost.length + dayBad) + ' failed');
    process.exit(bad.length + lost.length + dayBad ? 1 : 0); }
})().catch(e => { console.error(e); process.exit(1); });
