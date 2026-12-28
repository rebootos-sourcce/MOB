#!/usr/bin/env node
/* ============================================================
   A CQ YOU CAN READ, 24 December. node tests/talkread.js

   A new person on the live site typed to CQ and saw nothing back: the reply
   was in #srcsay and #status, which only a screen reader gets, and CQ's own
   questions were voice only. Real Chromium at 1600 and 390, the real keyboard
   button, the real line, a stand in model, no voice asked for.

   TYPED     a turn and its reply are both on the screen, theirs and CQ's
   ASKED     CQ's own question is on the screen, typed or pressed
   IN ORDER  the talk reads in the order it happened, and stays after the entry
             is kept
   HELD      a line the check holds is not drawn
   MARKED    CQ's lines wear the SeaQ mark with its meaning, theirs do not
   QUIET     with Talk on and the keyboard shut the circle carries no words
  JOURNAL   a request typed on the Journal's line is answered there and is not
            written into the day

        NODE_PATH=<playwright> node tests/talkread.js [--shots DIR]
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const SHOTS = process.argv.indexOf('--shots') > 0 ? process.argv[process.argv.indexOf('--shots') + 1] : '';
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'stand-in', brief: true };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  for (const [w, h] of [[1600, 1000], [390, 844]]) {
    console.log('\n=== ' + w + ' by ' + h + ' ===');
    const cx = await browser.newContext({ viewport: { width: w, height: h } });
    let reply = 'What stands out to you in that?', failing = false;
    await cx.route(/\.workers\.dev\/v[12]\/voice\//, r => { return r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }); });
    await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, r => {
      const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
      if (!/reply$/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(CAPS) });
      const b = JSON.parse(rq.postData());
      if (failing === 'half') return r.fulfill({ status: 200, headers: JSONH, body: '{"version":2,"te' }).catch(() => {});
      if (failing === 'slow') return new Promise(z => setTimeout(z, 2500)).then(() => r.abort()).catch(() => {});
      if (failing) return r.fulfill({ status: failing === 500 ? 500 : 502, headers: JSONH, body: JSON.stringify({ error: 'x', code: 'upstream' }) }).catch(() => {});
      return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify({ version: 2, identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1',
        act: b.act, requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 500, text: reply, line: reply, claims: [] }) }).catch(() => {}); });
    await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
    const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
    await p.waitForTimeout(500);
    await p.evaluate(() => {
      if (typeof OB !== 'undefined' && OB.open) obClose();
      if (typeof tutClose === 'function') { try { tutClose('used'); } catch (e) { /* not up */ } }
      SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true, localHistory: true, shareHistory: true }, at: new Date().toISOString() };
      loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'reader'; o.name = 'Reader'; o.story = { text: '', entries: [] }; PROFILES.push(o);
      CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; SRC_CHAT = []; setTab(TAB.STORY); render(); srcModelProbe(); });
    await p.waitForTimeout(2500);
    /* what a person can see, and only that: drawn, on the page, and not clipped to a pixel */
    const seen = () => p.evaluate(() => { const h = document.getElementById('cqread'); if (!h || h.hidden) return [];
      return [...h.querySelectorAll('p')].filter(e => e.getBoundingClientRect().height > 8).map(e => (e.classList.contains('cq-me') ? 'me: ' : 'cq: ') + e.textContent.trim()); });
    const type = async t => { await p.fill('#hubline', t); await p.press('#hubline', 'Enter');
      await p.waitForTimeout(600); await p.waitForFunction(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return !SRC_MODEL.pending && !(r && (r.mp || r.mStartup)); }, null, { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(400); };
    const shot = async k => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, 'talkread-' + w + '-' + k + '.png') }); };

    ok(!(await seen()).length, 'at rest the circle carries no words');
    /* a press with no sound on */
    await p.click('#stcd-ritual'); await p.waitForTimeout(500);
    let s = await seen();
    /* CHANGED 25 December, owner ruling ("Don't put text there"): a press draws no talk. This voice cannot
       play, so CQ's one line stands in the gap above the symbols (tests/cqpress.js holds the pixels) */
    /* CHANGED again 25 December (516dfa6d0, "No text on CQ's screen"): that one line went too, and a voice that cannot play is a mark on Talk */
    ok(!s.length && !(await p.$('#hubline')) && !(await p.$('#sttap')) && await p.evaluate(() => document.getElementById('strtalk').classList.contains('mute')),
      'pressing a symbol draws no talk and opens no field, and marks Talk where sound cannot: ' + JSON.stringify(s));
    if (!(await p.$('#hubline'))) await p.click('#stkey'); await p.waitForTimeout(400);
    await type('My boss shouted at me in front of everyone today');
    s = await seen();
    /* 25 December, his picture: on CQ's screen only CQ's latest answer is drawn under the open line, never the talk before it */
    /* 27 December, the owner: a reply names its subject, so what they told stands before the reply's "that" */
    ok(s.length === 1 && s[0].startsWith('cq: ') && s[0].endsWith(reply) && /boss|^cq: /.test(s[0]), 'CQ\'s reply to the typed words is on the screen, alone: ' + JSON.stringify(s));
    ok(await p.evaluate(() => TALKR.rows.some(x => x.w === 'me' && talkrText(x) === 'My boss shouted at me in front of everyone today')), 'and the typed words are held in the talk');
    await shot('typed');
    await type('quick release');
    s = await seen();
    ok(s.length === 1 && /^cq: .*\?$/.test(s[0]), 'CQ\'s own question is on the screen: ' + JSON.stringify(s));
    await shot('asked');
    /* 25 December: how long is asked first. No card is drawn on CQ's screen (516dfa6d0), so the length is typed */
    ok(!(await p.$('.hubsz')), 'no card of lengths is drawn on CQ\'s screen');
    /* CHANGED 28 December: release speed 1 is now the old 0.8 (owner, DECISIONS.md), so the sizes read 2.5, 5, 7.5, 10 and 12.5 minutes */
    await type('5 minutes');
    s = await seen();
    ok(s.length === 1 && /^cq: .*\?$/.test(s[0]), 'and what CQ asks next after a press is there: ' + JSON.stringify(s));
    /* the release card is up over the page by now, and closing it ends the question */
    await p.click('#relx'); await p.waitForTimeout(400);
    ok(!(await p.$('#hubyes')) && !(await p.$('#hubno')), 'a yes and a no that would answer nothing are not left behind');
    reply = 'You are a coward and you will always be one.';
    await type('I said nothing back to him');
    s = await seen();
    ok(!s.some(x => /coward/.test(x)) && s.length <= 1, 'a line the check holds is not drawn: ' + JSON.stringify(s));
    const mine = await p.evaluate(() => TALKR.rows.filter(x => x.w === 'me').map(x => talkrText(x)));
    ok(mine[0] === 'My boss shouted at me in front of everyone today' && mine[mine.length - 1] === 'I said nothing back to him' && new Set(mine).size === mine.length, 'every turn of theirs is held once, in order: ' + JSON.stringify(mine));
    reply = 'That is a hard thing to sit through.';
    await type('I went home after');
    const g = await p.evaluate(() => { const h = document.getElementById('cqread'), r = h.getBoundingClientRect(), cq = [...h.querySelectorAll('.cq-cq')], me = [...h.querySelectorAll('.cq-me')], ln = document.getElementById('hubline').getBoundingClientRect();
      const L = h.lastElementChild.getBoundingClientRect();
      return { l: r.left, r: r.right, vw: innerWidth, sw: document.documentElement.scrollWidth, over: h.scrollWidth > h.clientWidth + 1, lastIn: L.bottom <= r.bottom + 1 && L.top >= r.top - 1, above: r.bottom <= ln.top, lineIn: ln.bottom <= innerHeight,
        mk: cq.every(e => e.querySelector('.src-mk[data-tip][tabindex]')), nomk: me.every(e => !e.querySelector('.src-mk')), fs: parseFloat(getComputedStyle(h).fontSize), tab: h.tabIndex }; });
    ok(g.mk && g.nomk, 'CQ\'s line wears the mark and its meaning');
    ok(g.l >= 0 && g.r <= g.vw && g.sw <= g.vw && !g.over, 'it fits the width: ' + JSON.stringify([g.l, g.r, g.sw]));
    ok(g.lastIn && g.above && g.lineIn, 'the newest line is in view, and the line to type in is under it and on the screen');
    ok(g.fs >= 16 && g.tab === 0, 'it is big enough to read and a keyboard can scroll it');
    ok(await p.evaluate(() => { const h = document.getElementById('cqread'); h.scrollTop = 0; const a = h.querySelector('p').getBoundingClientRect(), r = h.getBoundingClientRect(); const v = a.top >= r.top - 1; h.scrollTop = 9e9; return v; }), 'and the first line can still be scrolled back to');
    await shot('talk');
    const had = await seen();
    const kept = await p.evaluate(() => { stCommit(); return { n: CURP.story.entries.length, t: ST_TEXT }; }); await p.waitForTimeout(300);
    s = await seen();
    ok(kept.n === 1 && !kept.t, 'the entry is kept: ' + JSON.stringify(kept));
    ok(had.every((x, i) => s[i] === x), 'keeping the entry does not take the talk off the screen' + (had.every((x, i) => s[i] === x) ? '' : ': ' + JSON.stringify([had, s])));
    /* Talk on, keyboard shut */
    await p.evaluate(() => { HUB.typing = false; ST_WANT_LISTEN = true; stRender(); });
    ok(!(await seen()).length, 'with Talk on and the keyboard shut the circle carries no words');
    await p.evaluate(() => { ST_WANT_LISTEN = false; });
    /* A STRAIGHT QUESTION GETS ITS ANSWER, 26 December, the owner on the live app: "the CQ is acting retarded". Saved
       real replies replayed: answers to his own questions were cut for naming the thing he asked about, and some
       came out as "Tell me more." */
    if (w === 390) {
      const answer = async (me, raw) => { reply = 'Okay.';
        await p.evaluate(() => { ST_TEXT = ''; SRC_CHAT = []; srcFresh(); HUB.armed = null; setTab(TAB.STORY); render(); }); await p.waitForTimeout(900); reply = raw;
        if (!(await p.$('#hubline'))) { await p.click('#stkey'); await p.waitForTimeout(300); }
        await type(me); return p.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src' && x.q).pop(); return r ? r.q : ''; }); };
      for (const [me, raw] of [
        ['So is being angry bad?', 'Polarity does not say anger is bad. It is one side of a range.'],
        ['What is its opposite?', 'Its opposite is Compulsion: a pattern that runs before choice.'],
        ['So where did you get this from?', 'It comes from the notes for this page, which describe Restless as joy.'],
        ['I feel angry about it.', 'That anger deserves room. Who was there when you held it in?']]) {
        const got = await answer(me, raw); ok(got === raw, 'answered as written, "' + me + '": ' + JSON.stringify(got)); }
      let got = await answer('Why am I like this?', 'That is depression. What happened before it?');
      ok(!/depression/i.test(got) && got, 'asked why, a heavy word they never said is still cut: ' + JSON.stringify(got));
      got = await answer('Why am I like this?', 'It is shame. What happened before it?');
      ok(!/shame/i.test(got) && got, 'asked why, a feeling stated as fact is still cut: ' + JSON.stringify(got));
      got = await answer('My boss moved my desk.', 'That sounds like shame. What did you find there?');
      ok(!/shame/i.test(got) && got, 'a feeling they did not name is still cut on a telling: ' + JSON.stringify(got));
      got = await answer('Why do I do this?', 'You are a narcissist.');
      ok(got && !/narcissist|tell me more/i.test(got), 'a held answer to a question is never "Tell me more.": ' + JSON.stringify(got));
      /* a reply that does not arrive is said so: the stand in was their own turn back, or an answer to nothing */
      failing = true;
      got = await answer('What should I say to him?', 'x'); ok(/^(That did not come through\. Say it once more\?|Still not coming through on my side\.)$/.test(got), 'a question whose reply failed: ' + JSON.stringify(got));
      failing = false;
      /* NO REPLY FROM THE MODEL, 26 December: a hard first line got "I'm sorry." and silence, a plain one was said back */
      const wait0 = await p.evaluate(() => AUTH_TALK_WAIT_MS);
      for (const mode of ['off', 'slow', 'half', true]) {
        const used = [];
        await p.evaluate(() => { ST_TEXT = ''; SRC_CHAT = []; srcFresh(); HUB.armed = null; setTab(TAB.STORY); render(); }); await p.waitForTimeout(900);
        if (!(await p.$('#hubline'))) { await p.click('#stkey'); await p.waitForTimeout(300); }
        failing = mode === 'off' ? false : mode;
        await p.evaluate(([m]) => { if (m === 'off') { SRC_MODEL.state = 'configured-off'; SRC_MODEL.on = false; SRC_MODEL.probe = Promise.resolve(); } if (m === 'slow') AUTH_TALK_WAIT_MS = 900; }, [mode]);
        for (const me of ['My boss shouted at me in front of everyone, and I felt ashamed', 'Then I went back to my desk and worked late', 'My sister rang about the weekend']) {
          await type(me); await p.waitForTimeout(mode === 'slow' ? 2200 : 200);
          const [q, key] = await p.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src' && x.q).pop(); return r ? [r.q, r.key] : ['', '']; });
          if (/^offer\|/.test(key)) continue; /* the release offer is its own line, said with a model too */
          const st = q.match(/[^.!?]+[.!?]+/g) || [];
          /* 27 December, OVERRIDES 26: the subject is named, turned to "you", and never their message word for word */
          const back = q.toLowerCase().includes(me.toLowerCase());
          ok(st.length >= 2 && (q.match(/\?/g) || []).length === 1 && !back && used.indexOf(q) < 0 && !/\b(chest|jaw|stomach|angry|anger|afraid|sad)\b/i.test(q), 'no reply (' + mode + '), a caring line then one question, "' + me.slice(0, 20) + '": ' + JSON.stringify(q));
          used.push(q); }
        failing = false; await p.evaluate(w => { AUTH_TALK_WAIT_MS = w; SRC_MODEL.state = 'ready'; SRC_MODEL.on = true; }, wait0);
      }
      /* 27 December, his walk with the written reply answering 500: "Your boss and the whole..." */
      {
        await p.evaluate(() => { ST_TEXT = ''; SRC_CHAT = []; srcFresh(); HUB.armed = null; setTab(TAB.STORY); render(); }); await p.waitForTimeout(900);
        if (!(await p.$('#hubline'))) { await p.click('#stkey'); await p.waitForTimeout(300); }
        failing = 500;
        await type('Yesterday my boss shouted at me in front of the whole team and my chest went tight.'); await p.waitForTimeout(600);
        const q = await p.evaluate(() => { const r = SRC_CHAT.filter(x => x.w === 'src' && x.q).pop(); return r ? r.q : ''; });
        ok(/^I\u2019m sorry\. Your boss shouted at you in front of the whole team\. [^.!?]+\?$/.test(q), 'the written reply fails with 500, the whole sentence and one question: ' + JSON.stringify(q));
        failing = false;
      }
      /* WHAT A CUT LEAVES IS A WHOLE REPLY: a bare question, a stump or a lost question is not one */
      got = await answer('The bus was late.', 'The late bus held you up. How late was it?');
      /* 27 December, the owner: a sentence that names what they told is kept, OVERRIDES the cut held here */
      ok(got === 'The late bus held you up. How late was it?', 'a sentence that names it is kept: ' + JSON.stringify(got));
      got = await answer('I read two pages.', 'Two pages still count. What were you reading?');
      ok(got === 'Two pages still count. What were you reading?', 'a sentence that adds something is kept: ' + JSON.stringify(got));
      got = await answer('I planted tomatoes on the balcony this morning.', 'Tomatoes on the balcony, what a lovely start to the morning. What made you choose them?');
      ok(got === 'Tomatoes on the balcony, what a lovely start to the morning. What made you choose them?', 'the naming half stays too: ' + JSON.stringify(got));
      got = await answer('That isn\u2019t me.', 'You\u2019re right. I got that wrong. What about Restless doesn\u2019t fit you?');
      ok(/I got that wrong\. .+\?$/.test(got) && !/Restless/.test(got), 'a held question is replaced by a plain one: ' + JSON.stringify(got));
      got = await answer('I burned the lasagna again, we laughed so hard.', 'I hear you: \u201cI burned the lasagna again, we laughed so hard\u201d.');
      ok(/\?$/.test(got) && !got.includes('I burned'), 'a reply that was only their words is never "Go on.": ' + JSON.stringify(got));
      got = await p.evaluate(() => srcGuessCut('Try asking, \u201cWhat happened next?\u201d It helps.', { sure: '', parts: [] }, ''));
      ok(got === 'Try asking, \u201cWhat happened next?\u201d It helps.', 'the guess cut leaves a closing quote where it was: ' + JSON.stringify(got));
    }
    /* THE JOURNAL'S OWN LINE, 25 December. The same words typed there were filed
       as a day in the Journal and answered nowhere. A request is asked and its
       answer drawn; anything else is still a line of the day. */
    await p.evaluate(() => { SRC_CHAT = []; TALKR.rows = []; HUB.armed = null; HUB.done = null; HUB.set = null; HUB.typing = false; ST_TEXT = ''; setTab(TAB.REFLECT); render(); }); await p.waitForTimeout(700);
    if (!(await p.$('#j3line'))) { await p.click('#sttype'); await p.waitForTimeout(500); }
    const line = async t => { await p.fill('#j3line', t); await p.press('#j3line', 'Enter'); await p.waitForTimeout(600);
      return p.evaluate(() => ({ text: ST_TEXT, line: document.getElementById('j3line').value, ids: document.querySelectorAll('#cqread').length })); };
    let j = await line('We argued about the rent again');
    ok(/argued about the rent/.test(j.text) && !j.line && !(await seen()).length, 'journal: a line of the day is written on the page and CQ says nothing: ' + JSON.stringify(j));
    const day = j.text;
    j = await line('quick release'); s = await seen();
    ok(j.text === day && !j.line && j.ids <= 1, 'journal: a request is not written into the day: ' + JSON.stringify(j));
    ok(s[s.length - 2] === 'me: quick release' && /^cq: .*\?$/.test(s[s.length - 1] || ''), 'journal: CQ\'s answer about a release is on the screen: ' + JSON.stringify(s));
    ok(await p.evaluate(() => { const h = document.getElementById('cqread'), c = h.querySelector('.cq-cq'), m = h.querySelector('.cq-me'); return !!c && !!m && !m.querySelector('.src-mk') && getComputedStyle(c).color !== getComputedStyle(m).color; }), 'journal: CQ\'s lines wear their own colour, and theirs no mark');
    const jg = await p.evaluate(() => { const v = e => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { w: r.width, h: r.height, in: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth, hit: !!t && (t === e || e.contains(t)) }; };
      const L = document.getElementById('cqread'), l = L && L.lastElementChild; return { last: v(l), yes: v(document.querySelector('.hubsz')), no: v(document.getElementById('hubno')), box: v(document.getElementById('j3line')), sw: document.documentElement.scrollWidth <= innerWidth }; });
    ok(jg.sw && [jg.last, jg.yes, jg.no, jg.box].every(x => x && x.in && x.hit), 'journal: the answer, its five lengths, the cross and the line to write on are all in view with nothing over them: ' + JSON.stringify(jg));
    await shot('journal');
    await p.click('.hubsz[data-n="20"]'); await p.waitForTimeout(300);
    s = await seen(); ok(/^me: \d+(\.5)? minutes?/.test(s[s.length - 2]) && /^cq: .*\?$/.test(s[s.length - 1] || ''), 'journal: and the answer to a press is there: ' + JSON.stringify(s.slice(-2)));
    if (await p.$('#relx')) { await p.click('#relx'); await p.waitForTimeout(400); }
    j = await line('start my ritual'); s = await seen();
    ok(j.text === day && s.some(x => x === 'me: start my ritual') && /^cq: /.test(s[s.length - 1] || ''), 'journal: and so is the ritual\'s: ' + JSON.stringify(s.slice(-2)));
    ok(!errs.length, 'no page error' + (errs.length ? ': ' + errs.join(' | ') : ''));
    await cx.close();
  }
  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed ====='); if (fails.length) { console.log(fails.map(f => '  ' + f).join('\n')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
