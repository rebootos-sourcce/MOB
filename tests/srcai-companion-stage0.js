#!/usr/bin/env node
/* ============================================================
   SOURCE AI AS A FRIEND, ONE CONVERSATION, JUDGED TURN BY TURN. Stage 0 of
   the companion plan, 4 December. The owner's six example sentences (stage
   fright, dad spanked me, afraid of heights, don't like clowns, never liked
   the gym, don't know how to beat my negotiator) went through the live build
   and came back as a fixed family question asked over and over, because
   srcTurn's ask move (engine/sourceai.js) outranked every composer srcHeardLines
   carries once any seat reached two mentions, and mentions only ever grow.
   The natural composers (srcPeerContrast, srcPeerRelation, the discourse
   family, srcPeerSpeakableContrast, srcPeerEvent, srcPeerWhole) were built and
   never reached.

   The scratchpad probe that found this (coverage2.js) talked to production,
   tagged replies by path and asserted nothing. This one runs the local build,
   one continuous conversation the way a person uses it, and judges every
   reply against the turn it answers:

     canned     a bare acknowledgement from the SRC_HEARD pool ("Got it.")
     parrot     a quoted fragment with nothing added ("You said “x”.")
     repeat     the exact words of an earlier reply in this conversation
     unanswered a direct question from the person met by a question back,
                a canned line or nothing
     twice      two questions from Source AI in a row
     not theirs a line that hears "I am not afraid of heights" or "my sister
                is afraid of heights" as the person's own fear
     silent     no reply at all

   NODE_PATH=/opt/node22/lib/node_modules CHROME=/path/to/chromium node tests/srcai-companion-stage0.js
   ATUNED_FILE=path runs it against another build, which is how the before
   number is read: against the build from before the ask-mode change.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';

/* the six are his, verbatim in meaning; the rest are a friend talking around
   them, rewordings of the same six, and the acts the ask move must step
   aside for: a question of their own, an apology, a change of subject, a
   goodbye. `notMine` marks the two that are about a fear the person does not
   hold. */
const TURNS = [
  { t: 'Hey, how is it going?' },
  { t: 'I have really bad stage fright.' },
  { t: 'Every time I present at work my hands shake.' },
  { t: 'When I was little my dad spanked me.' },
  { t: 'He did it whenever I cried, so I stopped crying.' },
  { t: 'I am afraid of heights.' },
  { t: 'Even a ladder makes my stomach drop.' },
  { t: 'I am not afraid of heights.', notMine: true },
  { t: 'My sister is afraid of heights.', notMine: true },
  { t: 'I don’t like clowns.' },
  { t: 'Clowns have creeped me out since a birthday party.' },
  { t: 'Do you think that is weird?' },
  { t: 'I never liked the gym.' },
  { t: 'I hate going to the gym because everyone watches.' },
  { t: 'Sorry, I am rambling.' },
  { t: 'I don’t know how to beat my negotiator.' },
  { t: 'That voice in my head that bargains me out of everything.' },
  { t: 'Why do I keep doing that?' },
  { t: 'Anyway, different topic. Work has been fine.' },
  { t: 'Stage fright again, I have a talk next week.' },
  { t: 'My father used to hit me when I was a kid.' },
  { t: 'Heights freak me out.' },
  { t: 'Thanks for listening.' },
  { t: 'Okay, I gotta go, talk later.' }
];

/* SRC_HEARD, SRC_QUIET_HEARD and SRC_SPACE in ui/storyui.js: lines that say
   nothing about what was just said */
const CANNED = /^(?:I hear you|I’m with you|Okay|Got it|I’m following|Understood|I hear what you’re saying|I’m here|I’m listening|Thanks for telling me|Okay, I’ve got that|I’m following you|Thanks for sharing that|I’m listening\. Say as much as you want|Yeah|Right|Go for it\. I’m listening)\.?$/;
const PARROT = /^You said “[^”]+”\.?$/;
const isQ = q => /\?\s*$/.test(q || '');
/* a reply that takes the fear as the person's own: their word back as theirs,
   a placement, or a question about the seat */
const OWNS = (q, key) => /^ask\|/.test(key || '') || /You said “[^”]*(?:afraid|heights)[^”]*”/i.test(q || '') ||
  /My guess is it sits|It lands /.test(q || '') || /\byou(?:’re| are) (?:afraid|scared)\b/i.test(q || '');

function path_(sp, key) {
  if (/^ask\|/.test(key || '')) return 'ask';
  if (/^act\|/.test(key || '')) return 'act';
  if (sp && sp.indexOf('contrast|discourse|') === 0) return 'discourse';
  if (sp && sp.indexOf('contrast|') === 0) return 'contrast';
  if (sp && sp.indexOf('event|') === 0) return 'event';
  if (sp && sp.indexOf('whole|') === 0) return 'whole';
  if (/^say\|./.test(key || '')) return 'seat-mirror';
  return 'other';
}

let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const booted = async p => {
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); }).catch(() => {});
  await p.waitForTimeout(120); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  require('./net.js').guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  /* no voice is spoken from a file: the reply rows are what is judged */
  await cx.addInitScript(() => { window.authVoice = () => Promise.resolve({ ok: false }); });
  const p = await cx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e && e.message || e)));
  await p.goto(FILE, { waitUntil: 'load' }); await booted(p);
  await p.evaluate(() => { setTab(TAB.STORY); render(); });
  await p.waitForTimeout(300);

  console.log('\n=== one conversation, ' + TURNS.length + ' turns, each reply judged against the turn it answers ===');
  const said = [], paths = {}; let prevQ = false;
  for (const turn of TURNS) {
    const r = await p.evaluate(t => {
      const before = SRC_CHAT.filter(x => x.w === 'src').length;
      srcTurnCommit(t);
      const src = SRC_CHAT.filter(x => x.w === 'src');
      const last = src[src.length - 1];
      return src.length > before && last ? { q: last.q || '', sp: last.sp || '', key: last.key || '' } : null;
    }, turn.t);
    await p.waitForTimeout(60);
    const q = r ? r.q : '', why = [];
    if (!r || !q) why.push('silent');
    else {
      if (CANNED.test(q)) why.push('canned');
      if (PARROT.test(q)) why.push('parrot');
      if (said.indexOf(q) >= 0) why.push('repeat');
      /* 19 December: an answer that then asks one what or when question back is answered; a question alone is not */
      if (/\?/.test(turn.t) && ((isQ(q) && !/[.!]\s+\S/.test(q)) || CANNED.test(q))) why.push('unanswered');
      if (prevQ && isQ(q)) why.push('twice');
      if (turn.notMine && OWNS(q, r.key)) why.push('not theirs');
    }
    const kind = r ? path_(r.sp, r.key) : 'none';
    paths[kind] = (paths[kind] || 0) + 1;
    ok(!why.length, JSON.stringify(turn.t) + ' -> ' + JSON.stringify(q) + '  [' + kind + ']' + (why.length ? '  ' + why.join(', ') : ''));
    if (q) said.push(q);
    prevQ = isQ(q);
  }
  ok(!errs.length, 'no page errors: ' + errs.join(' | '));

  console.log('\n--- which path answered, out of ' + TURNS.length + ' turns ---');
  Object.keys(paths).sort().forEach(k => console.log('  ' + paths[k] + '  ' + k));

  /* THE SIX, AND WAYS OF SAYING THEM THE RECOGNISER WAS NOT WRITTEN FROM, 4
     December. Each line opens its own conversation, so nothing said before
     it decides the reply. `held` marks the rewordings written down before
     srcPeerStance (ui/storyui.js) was run on any of them, so the tally for
     those is a measure of how far its grammar reaches and not of what it
     was fitted to. A 2 marks the few that were probed, word for word or
     near enough, while it was being written, so they are not counted as
     held. A reply counts as a composer only when it comes from
     contrast, discourse, event or whole; the body seat's own mirror is named
     as such and the generic pool fails, the way the conversation above
     judges it. */
  const SIX = [
    ['I have stage fright.', 0], ['I have really bad stage fright.', 0], ['I get really nervous on stage.', 1],
    ['Public speaking terrifies me.', 2], ['I’ve got terrible stage fright.', 1], ['Speaking in front of people scares me.', 1],
    ['My dad spanked me.', 0], ['My dad used to spank me.', 1], ['My father hit me when I was little.', 2],
    ['Growing up my mom slapped me.', 1], ['When I was a kid my dad would beat me.', 1],
    ['I’m afraid of heights.', 0], ['Heights scare me.', 1], ['I am terrified of high places.', 1],
    ['I have a fear of heights.', 2], ['Being up high makes me dizzy.', 1],
    ['I don’t like clowns.', 0], ['I can’t stand clowns.', 2], ['Clowns creep me out.', 2], ['I hate clowns.', 1], ['I’ve never liked clowns.', 1],
    ['I never really liked going to the gym.', 0], ['I don’t enjoy the gym.', 1], ['I hate working out at the gym.', 1],
    ['I avoid the gym.', 1], ['The gym makes me anxious.', 1],
    ['I don’t know how to beat my negotiator.', 0], ['I can’t beat my negotiator.', 1], ['I can’t figure out how to stop my negotiator.', 1],
    ['My negotiator always wins.', 1], ['I never know how to deal with my negotiator.', 1]
  ];
  console.log('\n=== the six and their rewordings, each in a conversation of its own ===');
  const tally = { composer: [0, 0, 0], seat: [0, 0, 0], generic: [0, 0, 0] };
  for (const [t, held] of SIX) {
    const r = await p.evaluate(t => {
      ST_TEXT = ''; srcFresh(); SRC_PASSED = false; ST_PARSED = parseStory(ST_TEXT); stRefresh();
      srcTurnCommit(t);
      const src = SRC_CHAT.filter(x => x.w === 'src'), last = src[src.length - 1] || {};
      return { q: last.q || '', sp: last.sp || '', key: last.key || '', mine: SRC_CHAT.filter(x => x.w === 'me').length };
    }, t);
    const kind = path_(r.sp, r.key);
    const cls = /^(?:contrast|discourse|event|whole)$/.test(kind) ? 'composer' : (/^(?:seat-mirror|ask)$/.test(kind) && !CANNED.test(r.q) ? 'seat' : 'generic');
    tally[cls][held]++;
    ok(r.mine === 1 && cls === 'composer', (['his   ', 'held  ', 'probed'][held]) + JSON.stringify(t) + ' -> ' + JSON.stringify(r.q) + '  [' + kind + ']');
  }
  console.log('\n--- of the six as he said them, the held rewordings, and the probed ones ---');
  ['composer', 'seat', 'generic'].forEach(k => console.log('  ' + k + ': his ' + tally[k][0] + ', held ' + tally[k][1] + ', probed while written ' + tally[k][2]));

  /* THE COMPOSER GAPS, 5 December (board item sourceai-composer-gaps). Each
     kind the conversation above met with the generic pool or misread, in a
     conversation of its own, judged on what the reply must be and not only
     on what it must not be. Written against the build before the fix first:
     every one of these failed there. `want` is the reply's own test, and
     every reply is read once more through the one line check (srcVetLine,
     as srcLineOk reads it), the way every Source AI line is. */
  const GAPS = [
    ['an apology', 'Sorry, I am rambling.', r => r.key === 'act|sorry'],
    ['a goodbye behind "okay"', 'Okay, I gotta go, talk later.', r => r.key === 'act|bye'],
    ['their own question back, a grade', 'Do you think that is weird?', r => r.key === 'act|ask' && !/weird/i.test(r.q)],
    ['their own question back, a cause', 'Why do I keep doing that?', r => r.key === 'act|ask' && !/\bwhy\b|because/i.test(r.q)],
    ['a fear denied', 'I am not afraid of heights.', r => /^You(?:’re| are) not afraid of heights\.$/.test(r.q)],
    ['a fear that is someone else’s', 'My sister is afraid of heights.', r => /^Your sister is afraid of heights\.$/.test(r.q)],
    ['a seat-heavy stance', 'I get really nervous on stage.', r => r.q.indexOf('You get really nervous on stage.') === 0 && /^whole\|/.test(r.sp)],
    ['a stance the line check held', 'I’m afraid of heights.', r => r.q.indexOf('You’re afraid of heights.') === 0],
    ['a "makes me" the line check held', 'The gym makes me anxious.', r => r.q.indexOf('The gym makes you anxious.') === 0],
    ['a "never" the line check held', 'I never really liked going to the gym.', r => r.q === 'You never really liked going to the gym.']
  ];
  console.log('\n=== the composer gaps, each in a conversation of its own ===');
  for (const [what, t, want] of GAPS) {
    const r = await p.evaluate(t => {
      ST_TEXT = ''; srcFresh(); SRC_PASSED = false; ST_PARSED = parseStory(ST_TEXT); stRefresh();
      srcTurnCommit(t);
      const src = SRC_CHAT.filter(x => x.w === 'src'), last = src[src.length - 1] || {};
      const q = last.q || '', v = q ? srcVetLine(q, srcTalkCtx()) : { ok: false, fails: [] };
      return { q, sp: last.sp || '', key: last.key || '', vet: v.ok, why: v.fails.map(f => f.n + ' ' + f.why) };
    }, t);
    const why = [];
    if (!r.q) why.push('silent');
    if (CANNED.test(r.q)) why.push('canned');
    if (PARROT.test(r.q)) why.push('parrot');
    /* 19 December: an answer followed by one what or when question is an answer; a question alone is not */
    if (isQ(r.q) && !/[.!]\s+\S/.test(r.q)) why.push('a question back');
    if (r.q && !r.vet) why.push('fails the line check: ' + r.why.join('; '));
    if (r.q && !want(r)) why.push('not the reply it should be');
    ok(!why.length, what + ': ' + JSON.stringify(t) + ' -> ' + JSON.stringify(r.q) + '  [' + r.key + (r.sp ? ' ' + r.sp.split('|')[0] : '') + ']' + (why.length ? '  ' + why.join(', ') : ''));
  }
  await cx.close(); await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
