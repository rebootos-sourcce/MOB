#!/usr/bin/env node
/* ============================================================
   FROM TALK TO RELEASE, 24 December. node tests/storyname.js

   The owner: "Without judgment. It's just capturing the stories so they can
   serve those stories up as a release. As I need them." Real Chromium.

   LINES    a talk of two turns or more is saved with a line break in it and is
            still found by its name and by its words; a hidden character is
            still refused; an unsafe story is never opened by a safe part of it
   NAME     a story is called by the phrase it opened with and the feeling
            they said, at every door that names one, and never by an address
   READY    a kept story is in the avatar's release list, by weight, and
            leaves when its receipt lands, not before

   Red first on 1e1a4042b: ATUNED_FILE=<that source.html> node tests/storyname.js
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
const TALK = "My boss humiliated me in front of everyone\nI was so ashamed I went and sat in my car\nI'm terrified I'm going to lose this job";

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.route(/\.workers\.dev\//, r => r.fulfill({ status: 502, headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' }, body: '{}' }));
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    /* the same record each time, its stories, receipts and talk put back to none */
    window.FRESH = () => { if (RUN.open) relClose(); CURP.story = { entries: [] }; localStorage.removeItem(RCPT_KEY); STORE.set(RCPT_KEY, JSON.stringify({ v: RCPT_V, rows: [] }));
      HUB.armed = null; HUB.story = null; HUB.done = null; HUB.log.length = 0; ST_TEXT = ''; if (typeof srcFresh === 'function') srcFresh(); };
    window.KEEP = t => { ST_TEXT = t; ST_PARSED = parseStory(t); const r = stCommit(); HUB.armed = null; return !!(r && r.ok && r.saved); };
    window.HEAR = t => { const s = stSrcSpeak, out = []; HUB.done = null; stSrcSpeak = l => { out.push(String(l)); return false; }; const hit = hubTry(t); stSrcSpeak = s; return hit ? out.join(' ') : ''; };
    /* every address name the words reach that the words themselves do not hold. A few addresses are
       called by a feeling itself (Anger, Shame), and the feeling they said may be named */
    window.LABELS = t => parseStory(t).imprints.map(i => String(BY[i.node].k).replace(/\s*\([^)]*\)/g, '').toLowerCase()).filter(k => t.toLowerCase().indexOf(k) < 0 && !Object.keys(CHG2FET).some(c => CHG2FET[c].toLowerCase() === k));
    setTab(TAB.STORY); render(); });
  const hear = t => p.evaluate(t => HEAR(t), t);
  const fresh = (...ts) => p.evaluate(ts => { FRESH(); return ts.map(t => KEEP(t)); }, ts);
  const clean = (line, t) => p.evaluate(([l, t]) => LABELS(t).filter(k => new RegExp('\\b' + k.replace(/[^a-z ]/g, '.') + '\\b').test(l.toLowerCase())), [line, t]);

  g('LINES · a saved talk of three turns is releasable');
  {
    ok((await fresh(TALK))[0] && await p.evaluate(() => /\n/.test(CURP.story.entries[0].text)), 'the saved talk has its line breaks');
    let l = await hear('quick release of the boss thing');
    ok(/(?:Shall we take [\d.]+ minutes?|Same [\d.]+ minutes? as last time), or longer, or shorter\?$/.test(l), 'found by its name: ' + l);
    l = await hear('quick release on the car thing');
    ok(/(?:Shall we take [\d.]+ minutes?|Same [\d.]+ minutes? as last time), or longer, or shorter\?$/.test(l), 'found by a word in its second turn: ' + l);
    l = await hear('20');
    const r = await p.evaluate(() => ({ open: RUN.open, q: RUN.qrReady && RUN.qrReady.text, t: RUN.storyT, e: CURP.story.entries[0].t }));
    ok(r.open && /everyone\. I was so ashamed/.test(r.q || ''), 'its ready screen stands on their words, each turn its own sentence: ' + JSON.stringify(r.q));
    ok(r.t && r.t === r.e, 'and the run names the story');
    for (const [nm, br] of [['a Windows break', '\r\n'], ['a blank line', '\n\n'], ['the Unicode line mark', '\u2028'], ['a tab', '\t']]) {
      await fresh('My boss humiliated me' + br + 'I was so ashamed');
      l = await hear('quick release of the boss thing'); ok(/or longer, or shorter/.test(l), nm + ' is read too: ' + l); }
    const filler = 'We drove home and the road was long and it was raining that night. '.repeat(30);
    await fresh('My boss humiliated me in front of everyone. ' + filler + '\nI was so ashamed.');
    l = await hear('quick release of the boss thing'); ok(/or longer, or shorter/.test(l), 'a talk longer than the box is read too: ' + l);
    await hear('20');
    const lq = await p.evaluate(() => (RUN.qrReady || {}).text || ''), lt = await p.evaluate(() => RUN.storyT === CURP.story.entries[0].t);
    ok(lq.length > 0 && lq.length <= 1200 && /humiliated/.test(lq) && /ashamed/.test(lq) && lt, 'by the sentences that carry weight, as they said them: ' + lq.slice(0, 90));
    await fresh('My wife left me and I was furious.', 'My boss shouted at my wife.');
    l = await hear('quick release of my wife left me'); ok(/My wife left me/.test(l), 'asked for by its own phrase, the story holding most of it wins over a newer one: ' + l);
  }

  g('LINES · what the strict read protects still holds');
  {
    const r = await p.evaluate(() => ({ tail: qrPlain('one\ntwo', 160), scope: qrPlain('a\nb', 256), hid: qrFoundFromText('I am fur\u200bious at my \u202eboss').length,
      ctl: qrFoundFromText('I am furious\u0007').length, long: qrFoundFromText('I am furious. ' + 'a '.repeat(700)).length }));
    ok(r.tail === null && r.scope === null, 'a written line or an id with a break in it is still refused');
    ok(r.hid === 0 && r.ctl === 0 && r.long === 0, 'a hidden character, a control character and a box over its length are still refused: ' + JSON.stringify(r));
    await p.evaluate(() => { FRESH(); CURP.story.entries.push({ t: new Date().toISOString(), text: 'My boss humiliated me.\nI want to kill myself.' }); });
    const l = await hear('quick release of the boss thing');
    ok(l === 'I can\u2019t find that one. Which story do you mean?' && await p.evaluate(() => !RUN.open), 'an unsafe story is not opened by its safe half: ' + l);
  }

  g('NAME · their words and their feeling, at every door');
  const CASES = [["My wife's having an affair.", 'wife', "My wife's having an affair"], ['We lost the baby at eleven weeks.', 'baby', 'We lost the baby at eleven weeks'],
    ["I'm not good enough for her.", 'good enough', "I'm not good enough for her"], ['I hate my body.', 'body', 'I hate my body'],
    [TALK, 'boss', 'My boss humiliated me in front of everyone'], ['So, um, I had a long day. My brother cheated me and I was furious.', 'brother', 'My brother cheated me and I was furious']];
  for (const [t, hint, open] of CASES) {
    await fresh(t);
    const lines = {};
    lines.offer = await hear('quick release of the ' + hint + ' thing');
    lines.staged = await hear('20');
    lines.del = await hear('delete my story about ' + hint); await hear('no');
    /* set up, or it asks who they are becoming (owner, 24 December, tests/hubsetup.js), as tests/hub.js and hubtalk.js do. No feeling in either half, or that feeling is rightly first */
    await p.evaluate(() => { CURP.avatar = Object.assign(avatarBlank(), CURP.avatar, { description: 'Someone new', shedDescription: 'The old version of me' }); });
    lines.avatar = await hear('how is my avatar');
    await p.evaluate(t => { FRESH(); ST_TEXT = t; ST_PARSED = parseStory(t); }, t);
    lines.keep = await hear('keep that');
    await p.evaluate(t => { FRESH(); KEEP(t); const e = CURP.story.entries[0]; rcptWrite(CURP, { id: relRunId(), pid: CURP.id, t: new Date().toISOString(), origin: 'quick', addr: parseStory(t).imprints.map(i => i.node).filter((x, i, a) => a.indexOf(x) === i),
      lines: 4, said: 4, put: 0, fresh: 0, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: e.t }); }, t);
    lines.last = await hear('what are my releases');
    for (const k of Object.keys(lines)) {
      const bad = await clean(lines[k], t);
      /* the delete question is held by tests/hubdel.js to never speak the sentence, so it has the day and the short name */
      ok((k === 'del' ? /^That's your story from today[.,]/.test(lines[k]) : k === 'keep' ? /^Okay\. That's your story(?:, about the [^\u201c]+ thing)?(?:, and you said \u201c[^\u201d]+\u201d)?\. Keep this\?$/.test(lines[k]) : lines[k].indexOf('\u201c' + open + '\u201d') >= 0) && !bad.length, k + ': ' + lines[k] + (bad.length ? ' [' + bad.join(', ') + ']' : '')); }
    /* the first sentence of a story said again after CQ asks is the person and not CQ's own voice */
    ok(await p.evaluate(([o, l]) => !srcEcho(o, l, ''), [open, lines.keep]), 'said again after Keep this? it is still heard: ' + open);
  }
  {
    await fresh(TALK);
    const l = await hear('quick release of the car thing');
    ok(/humiliated/.test(l) && !/and you said/.test(l), 'a feeling already in the phrase is not said twice: ' + l);
    await fresh('My sister took the house. I am so angry.');
    const a = await hear('quick release of the sister thing');
    ok(/\u201cMy sister took the house\u201d, and you said \u201cangry\u201d/.test(a), 'and one said later is, in their word: ' + a);
    const w = await p.evaluate(() => ({ wife: typeof storyFelt === 'function' ? storyFelt("My wife's having an affair.") : 'none', no: typeof storyFelt === 'function' ? storyFelt('I am not angry with him.') : 'none' }));
    ok(w.wife === '' && w.no === '', 'a feeling only guessed, or said with a no, is never put on them: ' + JSON.stringify(w));
    await p.evaluate(() => { FRESH(); });
    const f = await p.evaluate(() => { hrFirst(); const q = qpgIds, i = Object.keys(BY).map(k => BY[k]).filter(n => /^(Pride|Arrogance)$/.test(n.k)).map(n => n.i); qpgIds = () => i; const l = HEAR('quick release'); qpgIds = q; return [i.length, l]; });
    ok(f[0] === 2 && /weighing most is anger\. Want to let that go\?/.test(f[1]), 'a release with no story named is said by its feeling: ' + f[1]);
    /* REPLACED 24 December, owner: "did you just judge me?" The line that told him a place and a feeling is gone; the offer says his own word */
    const tell = await p.evaluate(() => srcReleaseOffer(['I am furious at my brother.', 'He lied to me.', 'I shouted.'], 2));
    ok(tell && tell.line === 'You said \u201cfurious.\u201d Release it?', 'the line that offers a release says the word he used and no pattern: ' + (tell && tell.line));
  }
  {
    await fresh(TALK); await hear('quick release of the boss thing'); await hear('no');
    const L = await p.evaluate(() => HUB.log.map(x => x.line)), f = await p.evaluate(() => JSON.stringify(cqCard('receipts').read.releases().facts));
    ok(L.length && L.every(x => x.indexOf('humiliated') < 0) && /the boss thing/.test(L[0]), 'what goes to the model with the next turn has the short name and not the sentence: ' + JSON.stringify(L[0]));
    ok(f.indexOf('humiliated') < 0, 'nor do the facts: ' + f);
  }

  g('READY · a kept story is in the release list, and leaves on its receipt');
  {
    const q = () => p.evaluate(() => avQueueAll(true).map(n => ({ s: !!n.story, k: n.k, sq: n.sq, p: avatarPull(n, avMarksNow()) })));
    await p.evaluate(() => { FRESH(); CURP.avatar = null; });
    ok((await q()).filter(x => x.s).length === 0, 'none before anything is kept');
    ok(await p.evaluate(() => KEEP('My boss humiliated me in front of everyone\nI was so ashamed')), 'a story is kept');
    let L = await q();
    ok(L.length === 1 && L[0].s && L[0].k === 'My boss humiliated me in front of everyone', 'it is ready to release, by its own phrase: ' + JSON.stringify(L));
    await p.evaluate(() => KEEP("I am furious at my brother. I hate him. I am so angry I could scream.\nI'm livid."));
    L = await q();
    ok(L.length === 2 && L.every((x, i) => !i || L[i - 1].p > x.p || (L[i - 1].p === x.p && L[i - 1].sq >= x.sq)), 'two stand in the order the list keeps, the pull and then the weight: ' + JSON.stringify(L));
    ok(await p.evaluate(() => { const e = CURP.story.entries[0], t = e.text; CURP.story.entries.push({ t: '2026-08-01T10:00:00.000Z', text: 'My father hit me and I was terrified.' }); const k = avQueueAll(true).some(n => n.story && /^My father hit me/.test(n.k)); CURP.story.entries.pop(); return k && e.text === t; }), 'a story from an older record, with only its date and words, is there too');
    const door = await p.evaluate(() => { const d = avhNext({ first: avQueueAll() }); return d && { nm: d.nm, ids: (d.ids || []).length, t: d.t }; });
    ok(door && /^Release \u201c/.test(door.nm) && door.ids > 0 && door.t, 'the avatar\'s own door offers it by that name: ' + JSON.stringify(door));
    ok(!/tagged|undefined/.test(await p.evaluate(() => String((srcPersonBriefNow({ names: [], emails: [], ids: [] }, '') || {}).text))) , 'and the notes the model gets hold no story row');

    const run = (hint, full) => p.evaluate(async ([hint, full]) => {
      REL_REVIEWED_CLOCK.set = fn => setTimeout(fn, full ? 10 : 100); const beat = ms => new Promise(z => setTimeout(z, ms || 600));
      HEAR('quick release of the ' + hint + ' thing'); await beat(); HEAR('20'); await beat(); HEAR('yes'); const id = RUN.id;
      if (!full) { let h = null; for (let i = 0; i < 200 && !(h = document.getElementById('relqrstop')); i++) await beat(20); await beat(250); h = document.getElementById('relqrstop'); if (h) h.click(); }
      let r = null; for (let i = 0; i < 300 && !r; i++) { await beat(100); r = rcptOf(CURP.id, false).filter(x => x.id === id)[0]; }
      if (RUN.open) relClose(); HUB.armed = null; HUB.run = null; return r; }, [hint, full]);
    const names = () => p.evaluate(() => avQueueAll(true).filter(n => n.story).map(n => n.k));
    const part = await run('boss', false);
    ok(part && part.halted === true && (await names()).some(k => /boss/.test(k)), 'ended early, the receipt says so and the story stays: ' + JSON.stringify([part && part.halted, await names()]));
    const r = await run('boss', true), e = await p.evaluate(() => CURP.story.entries[0]);
    ok(r && r.entry === e.t && r.halted === false, 'run to its end, the receipt names the story: ' + JSON.stringify(r && [r.entry, e.t, r.halted]));
    const left = await names();
    ok(!left.some(k => /boss/.test(k)) && left.some(k => /brother/.test(k)), 'it has left the list and the other has not: ' + JSON.stringify(left));
    ok(!/humiliated/.test(JSON.stringify(r)) && !('released' in e), 'the receipt holds no words, and nothing new is stored on the story');
    await p.evaluate(() => { const L = JSON.parse(STORE.get(RCPT_KEY)); L.rows.forEach(x => { x.entry = null; }); STORE.set(RCPT_KEY, JSON.stringify(L)); });
    const old = await hear('what are my releases');
    ok(/^Your last release was [a-z]/.test(old), 'a receipt from before still reads: ' + old);
  }

  ok(errs.length === 0, 'no page error: ' + JSON.stringify(errs));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
