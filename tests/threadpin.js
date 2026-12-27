#!/usr/bin/env node
/* ============================================================
   ONE STORY IS ONE THREAD, 22 December. node tests/threadpin.js

   The CQ intelligence review (step 3): "Each new name starts a new thread:
   boss, husband, dad became three. The model sees six past messages. The boss
   is gone when dad arrives." engine/threads.js now pins the thread id when a
   story starts (thrPin) and tests/threads.js holds that half headless. This is
   the page's half, in real Chromium, through the same functions a turn calls:

     PIN    srcThrRecord on a boss turn, a husband turn and a dad turn writes
            ONE row, under the phrase the story opened with; a person who says
            "different thing" gets a second; a worked example writes nothing
     STORY  srcThreadStory hands the model the person's earlier turns of that
            pinned thread, in order, past the recent window and without the
            turn being answered
     BRIEF  those turns ride in the person brief, name taken out, inside the
            1200 character cap

   Checked red first against the build from before this change: the page has
   no thrPin there and each name is its own row.

        NODE_PATH=<playwright> node tests/threadpin.js
        ATUNED_FILE=other.html node tests/threadpin.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.addInitScript(() => { window.PERSON = nm => { for (let i = 0; i < PEOPLE.length; i++) if (PEOPLE[i].nm === nm) return i; throw new Error(nm + ' is no one'); }; });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  /* 25 December: nothing is kept without a yes. LIVE says yes to whatever waits and reads the ledger. */
  await p.evaluate(() => { window.LIVE = (id, now) => { srcThrKeep(SRC_THR.wait); return thrLive(id, now); }; });

  g('PIN · boss, husband and dad are one row');
  const r = await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    loadP(PERSON('Lance 15')); setTab(TAB.STORY); render();
    /* a worked example never writes, so the page is told this one is the person's own, the way a loaded record is */
    avOwn = () => true;
    const who = { names: [], emails: [], ids: [] };
    const out = {}; const say = [];
    SRC_CHAT = []; SRC_THR.pin = null; SRC_THR.first = null;
    srcLatestUserTurn = () => { for (let i = SRC_CHAT.length - 1; i >= 0; i--) if (SRC_CHAT[i].w === 'me') return SRC_CHAT[i]; return null; };
    const turns = ['My boss cut me off again in front of everyone.', 'I went quiet and stared at the table.', 'Then at home my husband got loud the same way.',
      'I just froze and said nothing at all.', 'It was my dad who used to do it, I was seven.'];
    /* CHANGED 24 December: a thread is written when the person answers CQ, so CQ asks between the turns */
    turns.forEach((t, i) => {
      if (i) { SRC_CHAT.push({ w: 'src', q: 'What happened next?', key: '' }); srcThrTurn(t); }
      SRC_CHAT.push({ w: 'me', t, a: 0, b: t.length });
      srcThrRecord(turns.slice(0, i + 1).join(' '), t, 'moment', who);
      say.push(LIVE(CURP.id, Date.now()).map(x => x.p)); });
    out.say = say; out.rows = LIVE(CURP.id, Date.now());
    out.pinId = SRC_THR.pin && SRC_THR.pin.id;
    SRC_CHAT.push({ w: 'me', t: 'Different thing. My sister borrowed money again.', a: 0, b: 50 });
    srcThrRecord('Different thing. My sister borrowed money again.', 'Different thing. My sister borrowed money again.', 'moment', who);
    SRC_CHAT.push({ w: 'src', q: 'What did she want it for?', key: '' }); srcThrTurn('She never says, she just asks for more.');
    out.after = LIVE(CURP.id, Date.now()).map(x => ({ p: x.p, id: x.id }));
    return out; });
  ok(r.rows.length === 1, 'five turns, three names, one row: ' + JSON.stringify(r.say));
  ok(r.rows[0] && r.rows[0].p === 'the boss thing' && r.rows[0].id && r.rows[0].id === r.pinId, 'under the phrase the story opened with, and the id the page pinned: ' + JSON.stringify(r.rows[0]));
  ok(r.after.length === 2 && r.after[0].id !== r.after[1].id, 'a person who says "different thing" gets a second thread: ' + JSON.stringify(r.after));

  g('STORY · the model is handed the whole pinned thread, not the last few messages');
  const s = await p.evaluate(() => {
    const who = { names: [], emails: [], ids: [] };
    SRC_THR.pin = null; SRC_THR.first = null; SRC_CHAT = [];
    const turns = ['My boss cut me off again in front of everyone.', 'I went quiet and stared at the table.', 'Then at home my husband got loud the same way.',
      'I just froze and said nothing at all.', 'It was my dad who used to do it, I was seven.'];
    turns.forEach((t, i) => { SRC_CHAT.push({ w: 'me', t, a: 0, b: t.length }); srcThrRecord(turns.slice(0, i + 1).join(' '), t, 'moment', who); });
    const recent = [{ speaker: 'them', text: turns[3] }];
    const story = srcThreadStory(recent, who);
    const allOfIt = srcThreadStory([], who);
    const brief = srcPersonBriefNow(who, turns[4], story);
    return { story, allOfIt, brief: brief && brief.text, none: (SRC_THR.pin = null, SRC_THR.first = null, srcThreadStory([], who)) }; });
  ok(JSON.stringify(s.story) === JSON.stringify(['My boss cut me off again in front of everyone.', 'I went quiet and stared at the table.', 'Then at home my husband got loud the same way.']),
    'the earlier turns, in order, without the turn being answered and without what the recent window already holds: ' + JSON.stringify(s.story));
  ok(s.allOfIt.length === 4, 'with an empty window all four earlier turns: ' + s.allOfIt.length);
  ok(s.none.length === 0, 'no pinned thread, no story');
  ok(s.brief && /Earlier in this story/.test(s.brief) && s.brief.indexOf('My boss cut me off again') >= 0, 'the person brief carries them');
  ok(s.brief && s.brief.length <= 1200, 'inside the 1200 character cap: ' + (s.brief || '').length);

  g('QUIET · a no and a drop it, read as the turn lands, 24 December');
  const q = await p.evaluate(() => {
    const who = { names: [], emails: [], ids: [] }, out = {}, now = Date.now(), DAYMS = 864e5;
    const at = d => { const o = thrOffer(CURP.id, now + d * DAYMS, { off: -new Date().getTimezoneOffset() }); return o && o.row.p; };
    const start = () => { thrForget(CURP.id); ST_TEXT = ''; srcFresh(); };
    const say = (t, conv, q) => { srcTurnCommit(t); srcThrRecord(conv || t, t, 'moment', who); SRC_CHAT.push({ w: 'src', q: q === undefined ? 'What did he say?' : q, key: '' }); };
    const rows = () => LIVE(CURP.id, now).map(x => x.p);
    const heard = (a, q) => { start(); say('My boss cut me off again in front of everyone.', null, q); const h = rows().length; srcTurnCommit(a); return [h, rows().length]; };
    out.heard = { answered: heard('He said my idea was stupid.'), no: heard('No, he just walked out of the room.'), bare: heard('no'), off: heard("I don't want to talk about it."), drop: heard('drop it'),
      other: heard('Different thing. My sister called.'), unasked: heard('He said my idea was stupid.', 'That is a lot.') };
    start(); say('My boss cut me off again in front of everyone.'); srcFresh(); out.heard.left = rows().length; srcTurnCommit('He said my idea was stupid.'); out.heard.after = rows().length;
    start(); say('My dad called me at work.'); srcTurnCommit('He told me my mum died last night.'); out.heard.loss = LIVE(CURP.id, now).map(x => x.loss);
    const offer = () => { SRC_THR.awaiting = SRC_THR.pending = { pid: CURP.id, row: LIVE(CURP.id, now)[0], say: 'x' }; };
    start(); thrRecord(CURP.id, [{ p: 'the sister thing' }], { now: now - 9000, own: true }); thrRecord(CURP.id, [{ p: 'the boss thing', id: 'tq1' }], { now: now - 5000, own: true });
    offer(); srcTurnCommit('Not now.');
    out.no = [at(2), at(8)]; out.noRows = LIVE(CURP.id, now).length;
    start(); say('My boss cut me off again in front of everyone.'); say('He said my idea was stupid.', 'My boss cut me off again in front of everyone. He said my idea was stupid.');
    out.pinned = LIVE(CURP.id, now).map(x => x.p);
    say('Drop it.', 'My boss cut me off again in front of everyone. Drop it.');
    say('I went to the shops and then I came home.', 'My boss cut me off again in front of everyone. Drop it. I went to the shops and then I came home.');
    out.drop = [LIVE(CURP.id, now).map(x => x.p), at(2)];
    say('So my boss called me again last night.'); say('He wanted the report by nine.');
    out.raised = LIVE(CURP.id, now).map(x => x.p);
    start(); thrRecord(CURP.id, [{ p: 'the boss thing', id: 'tq2' }], { now: now - 5000, own: true });
    offer(); srcTurnCommit('The bus was late today.'); srcTurnCommit('no');
    out.late = LIVE(CURP.id, now).some(x => x.n);
    start(); thrRecord(CURP.id, [{ p: 'the boss thing', id: 'tq3' }], { now: now - 5000, own: true });
    offer(); const was = STORE.set, line = document.getElementById('status');
    line.textContent = ''; STORE.set = (k, v) => { if (k === THR_KEY) throw new Error('QuotaExceededError'); return was(k, v); };
    srcTurnCommit('no'); out.told = line.textContent; STORE.set = was;
    start(); say('My boss cut me off again in front of everyone.'); say('He said my idea was stupid.'); const born = LIVE(CURP.id, now)[0];
    /* a refused save names no story: the profile here is an example, which is not in the list, so its save is refused */
    showRefuse = () => null; const no = stCommit(); out.refused = [no.saved, (LIVE(CURP.id, now)[0] || {}).s || ''];
    /* and the person's own record is one that is in the list */
    PROFILES.push(CURP); CURP.story = { entries: [] }; ST_TEXT = ''; srcFresh();
    say('My boss cut me off again in front of everyone.'); say('He said my idea was stupid.');
    LIVE(CURP.id, now); stCommit(); const e = CURP.story.entries[CURP.story.entries.length - 1], row = LIVE(CURP.id, now)[0];
    out.story = { k: born && born.k, w: born && born.w, before: born && born.s || '', same: !!row && !!row.s && !!e && row.s === e.t };
    start(); return out; });
  const H = q.heard;
  ok(H.answered[0] === 0 && H.answered[1] === 1, 'a phrase CQ only heard is not written, and the answer to its question and a yes write it: ' + JSON.stringify(H.answered));
  ok(H.no[1] === 1, 'no with a sentence after it is an answer: ' + JSON.stringify(H.no));
  ok([H.bare, H.off, H.drop, H.other].every(x => x[0] === 0 && x[1] === 0), 'a no, a not that, a drop it and another subject write nothing: ' + JSON.stringify([H.bare, H.off, H.drop, H.other]));
  ok(H.unasked[1] === 0, 'a turn after a reply that asked nothing is not an answer: ' + JSON.stringify(H.unasked));
  ok(H.left === 0 && H.after === 0, 'a phrase never answered goes when the talk does');
  ok(H.loss.length === 1 && H.loss[0] === true, 'a loss said in the answer marks the thread: ' + JSON.stringify(H.loss));
  ok(q.story.k === 'who' && q.story.w === 'boss' && !q.story.before && q.story.same, 'the row knows how it was said and the role, and names its entry once that is kept: ' + JSON.stringify(q.story));
  ok(q.refused[0] === false && q.refused[1] === '', 'and a refused save names none: ' + JSON.stringify(q.refused));
  ok(q.no[0] === 'the sister thing' && q.no[1] === 'the boss thing' && q.noRows === 2, 'not now rests the thread that was offered for seven days and leaves the other: ' + JSON.stringify(q.no));
  ok(q.pinned.length === 1 && q.drop[0].length === 0 && q.drop[1] === null, 'drop it mid talk drops that thread, and the next turn does not open it again from the words before: ' + JSON.stringify([q.pinned, q.drop]));
  ok(q.raised.length === 1 && q.raised[0] === 'the boss thing', 'the person raising it does: ' + JSON.stringify(q.raised));
  ok(q.late === false, 'a no to a later question is not a no to the offer');
  ok(/^Not saved\./.test(q.told), 'a no the browser refuses to keep is said on screen: ' + JSON.stringify(q.told));

  g('PIECES · the talk pulls them, the yes keeps them, 27 December');
  const w = await p.evaluate(() => {
    const who = { names: [], emails: [], ids: [] }, out = {}, now = Date.now();
    const start = () => { thrForget(CURP.id); ST_TEXT = ''; srcFresh(); };
    const say = (t, q) => { srcTurnCommit(t); srcThrRecord(t, t, 'moment', who); SRC_CHAT.push({ w: 'src', q: q || 'What did he say?', key: '' }); };
    start(); say('My boss shouted at me.'); srcTurnCommit('I kept my mouth shut.'); SRC_CHAT.push({ w: 'src', q: 'What are you keeping safe there?', key: '' });
    out.before = thrRows(CURP.id).length;
    srcThrKeep(SRC_THR.wait);
    const row = thrRows(CURP.id)[0];
    out.pc = row && row.pc && row.pc.map(x => [x.p, x.l, x.u, x.s]);
    out.last = row && SRC_THR.last[row.id];
    const brief = srcPersonBriefNow(who, 'My boss again today.', []);
    out.brief = brief && brief.text;
    thrFinish(CURP.id, { id: row.id, p: row.p }, SRC_THR.last[row.id], now, true);
    out.trim = thrRows(CURP.id)[0].pc.map(x => x.s); out.open = thrRows(CURP.id)[0].open !== false;
    start(); say('My boss shouted at me.'); srcTurnCommit('I kept my mouth shut.'); catchDone(false, null); out.no = thrRows(CURP.id).length + SRC_THR.wait.length;
    /* the thread symbol: keep, then the one guess about what it goes with */
    start(); thrRecord(CURP.id, [{ id: 'tsis', p: 'the sister thing' }], { now: now - 5000, own: true });
    thrAddPiece(CURP.id, { id: 'tsis', p: 'the sister thing' }, { p: 'I am never good enough', l: 4 }, now - 4000, true);
    out.ask = hubThrRun({ text: 'I am never good enough', x: { k: 'thread' } });
    out.unsure = thrMeasure(CURP.id, { id: 'tsis' }).links;
    const link = thrLinkSuggest(CURP.id, now)[0];
    hubThrHear('yes', 'yes', { k: 'thread', step: 'link', link: link });
    out.yes = thrMeasure(CURP.id, { id: 'tsis' }).links;
    const was = STORE.get(THR_KEY), line = document.getElementById('status'); line.textContent = '';
    STORE.set(THR_KEY, 'not json {');
    say('My boss shouted at me.'); srcTurnCommit('I kept my mouth shut.'); srcThrKeep(SRC_THR.wait);
    out.broken = [line.textContent, STORE.get(THR_KEY), thrWhere(CURP.id, now).line];
    STORE.set(THR_KEY, was); start(); return out; });
  ok(w.before === 0, 'nothing is kept before the yes');
  ok(JSON.stringify(w.pc) === JSON.stringify([['My boss shouted at me', 1, 0, 'open'], ['I kept my mouth shut', 2, 1, 'open']]) || (w.pc && w.pc.length === 2 && w.pc[1][2] === 1),
    'the story and the answer are two pieces, the second pulled from the first: ' + JSON.stringify(w.pc));
  ok(w.last === 2 && w.brief && /Open thread: the boss thing, depth \d of 4, 2 left\./.test(w.brief), 'the brief carries the thread and its depth: ' + (w.brief || '').slice(-260));
  ok(JSON.stringify(w.trim) === JSON.stringify(['open', 'released']) && w.open, 'a finished release trims the newest piece of the talk and leaves the thread open: ' + JSON.stringify(w.trim));
  ok(w.no === 0, 'a no to keeping writes and holds nothing');
  ok(/Does it belong with "the sister thing"\?/.test(w.ask) && w.unsure === 0, 'after a keep from the symbol, one guess is asked and joins nothing: ' + w.ask);
  ok(w.yes === 1, 'their yes joins the two');
  ok(/could not be read/.test(w.broken[0]) && w.broken[1] === 'not json {' && /couldn.t read your saved threads/.test(w.broken[2]), 'an unreadable ledger is said as unreadable and left as it is: ' + JSON.stringify(w.broken));

  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
