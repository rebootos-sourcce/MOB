/* ============================================================
   THE INSIGHT PANEL'S TALK. node tests/paneltalk.js

   The owner, 26 December: "the insight panel, the CQ button, when I press it,
   it takes me to the story page as opposed to the speech-to-speech button
   where CQ is versed in the contents of that insight panel and is willing to
   discuss it at arm's length, top down, through and through... It should not
   go to the story panel."

   The voice, the microphone and the AI are stand-ins: nothing here is sent
   anywhere. What is held is the page: it never leaves, what CQ is handed is
   what the panel says, an answer is spoken and the microphone opens again,
   and nothing said here is written down.
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
const { talkRefusal } = require('./talkserver.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || 'source.html') + '?dev=1';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok    ' + m); } else { fail++; console.log('  FAIL  ' + m); } };

async function open(b) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.errs = errs;
  await p.route(/^https?:/, r => r.abort());
  await p.addInitScript(talkRefusal.toString() + ';window.talkRefusal = talkRefusal;');
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.documentElement.getAttribute('data-boot') === 'ok');
  await p.evaluate(() => {
    window.__said = []; window.__sent = []; window.__recs = []; window.__reply = 'It tightens when you cannot see what comes next.';
    window.SpeechRecognition = window.webkitSpeechRecognition = function () { __recs.push(this); this.start = () => { this.on = true; }; this.stop = this.abort = () => { this.on = false; }; };
    srcVoiceWhyNot = () => '';
    stSrcSpeak = (t, o) => { o = o || {}; ++SRC_VOICE.seq;
      const held = !o.force && !stSafe() && !srcLineOk(t, o.modelContext || { kind: o.kind });
      if (held) { __said.push('HELD ' + t); setTimeout(() => o.onEnd && o.onEnd(false, 'held'), 0); return; }
      __said.push(t); setTimeout(() => { o.onPlay && o.onPlay(); setTimeout(() => o.onEnd && o.onEnd(true), 5); }, 5); };
    srcModelProbe = () => Promise.resolve(null);
    window.__ready = v => { SRC_MODEL.state = v ? 'ready' : 'configured-off'; SRC_MODEL.v2ready = SRC_MODEL.briefReady = SRC_MODEL.briefGroups = SRC_MODEL.recoveryReady = v; SRC_MODEL.by = 'openai'; };
    srcModelConsentNow = () => 'yes'; srcModelConsentSession = () => true; srcModelCappedNow = () => false;
    /* the app builds the real request; only the wire is stood in for, and it refuses what the server refuses */
    const wire = authCall; authCall = function (m, path, b) {
      if (path !== '/v2/talk/reply') return wire.apply(this, arguments);
      __sent.push({ text: b.text, act: b.act, recent: b.recent, rev: b.conversationRevision, hint: b.hint, brief: b.brief });
      const no = talkRefusal(path, b);
      if (no) return Promise.resolve({ ok: false, status: no.status, body: { code: no.code, error: no.error } });
      if (__reply === null) return Promise.resolve({ ok: false, status: 502, body: { code: 'upstream' } });
      return Promise.resolve({ ok: true, status: 200, body: { version: 2, identityVersion: SRC_IDENTITY.version, conversationRevision: b.conversationRevision, act: b.act,
        requestId: '3f2b8c1e-5d4a-4b6e-9a1c-0d2e3f4a5b6c', left: 50, text: __reply } }); };
    window.__hear = t => { const r = __recs[__recs.length - 1]; const x = [{ transcript: t }]; x.isFinal = true; r.onresult({ resultIndex: 0, results: [x] }); };
    window.__own = () => { loadP(0); ['My boss shouted at me in the meeting and I felt small and ashamed.', 'I checked the numbers ten times because I was scared of getting it wrong.'].forEach(x => { ST_TEXT = x; ST_PARSED = parseStory(x); stCommit(); }); ST_TEXT = ''; };
  });
  return p;
}
const press = async (p, tab) => { await p.evaluate(t => { setTab(TAB[t]); __said.length = 0; }, tab); await p.waitForTimeout(400); await p.click('#sumhello'); await p.waitForTimeout(60); };
const listening = p => p.waitForFunction(() => STK_SAY.phase === 'listen', null, { timeout: 5000 }).then(() => true, () => false);
const say = async (p, t) => { await p.evaluate(t => { __said.length = 0; __hear(t); }, t); return listening(p); };
const st = p => p.evaluate(() => ({ tab: S.tab, phase: STK_SAY.phase, said: __said.slice(), txt: ST_TEXT, chat: SRC_CHAT.length, ents: ((CURP.story || {}).entries || []).length }));

(async () => {
  const b = await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  try {
    await Promise.all([
      (async () => {
        const p = await open(b); await p.evaluate(() => { __own(); __ready(true); });
        const shown = ['FIELD', 'ENERGY', 'COMPASS', 'INTAKE', 'ANALYTICS', 'QUESTIONS', 'ACHIEVE'];
        for (const t of shown) {
          await press(p, t); const got = await listening(p), s = await st(p), want = await p.evaluate(t => TAB[t], t);
          ok(s.tab === want && got && s.said.length > 1 && !s.said.some(x => /^HELD/.test(x)) && /What do you want to know about it\?$/.test(s.said[s.said.length - 1]), t + ': the ring talks here, then listens: ' + JSON.stringify(s.said.slice(-1)));
          await p.click('#sumhello'); ok((await st(p)).phase === 'idle', t + ': a second press stops it');
        }
        const before = await st(p);
        await press(p, 'FIELD'); await listening(p);
        ok(await say(p, 'why does this keep happening to me'), 'a question is answered and it listens again');
        let s = await st(p); const one = await p.evaluate(() => __sent[0]);
        ok(s.said.join(' ') === 'It tightens when you cannot see what comes next.', 'the answer is spoken as it came: ' + s.said.join(' '));
        const panel = await p.evaluate(() => { const r = fieldSayRead(), sel = insSelNow(), c = insightConversationContext(sel, r, fieldSayGraph(r), Object.assign({}, insCtx(), { addresses: W, graphRecord: r.rec, upper: true })); return { t: stkSayWord(c.title), pages: c.pages.filter(x => x.segments.length).map(x => ({ l: FSAY_REG[x.reg], t: x.segments[0].text })) }; });
        ok(one && one.brief.includes(panel.t) && panel.pages.length > 2 && panel.pages.every(x => one.brief.includes(x.l + ': ') === (x.l !== 'How it is built')), 'CQ is handed the panel by name, its plain meaning and not the chain: ' + panel.t + ', ' + panel.pages.map(x => x.l).join(', '));
        ok(one.brief.length <= 1200 && !/%/.test(one.brief) && one.brief.startsWith('What you know about this person, in labelled groups'), 'inside the size one request takes, in the form the server reads, no percents: ' + one.brief.length);
        console.log('        ' + one.brief.slice(130));
        ok(one.act === 'question' && one.recent.length === 1 && one.recent[0].speaker === 'me', 'with what CQ just read out as the turn before');
        ok(one.rev === 'conversation-recovery-1' && !one.hint, 'a question goes as one the server takes, with no hint: ' + one.rev + ' ' + one.hint);
        ok(/Nothing can be saved, added to their ritual or set as a reminder from this talk/.test(one.brief), 'CQ is told this talk saves nothing');
        await say(p, 'what is it built from'); await say(p, 'and what can I do about it today');
        const two = await p.evaluate(() => __sent[__sent.length - 1]);
        ok(two.recent.length >= 3 && two.recent.some(x => x.speaker === 'them' && /keep happening/.test(x.text)), 'a later question carries the ones before it');
        const long = 'The checking buys a short quiet. After that the same doubt comes back and asks for another pass. So the evening goes to the report, and the report was done at five. Then the next one starts the same way, with one more look before it leaves the desk. A short quiet comes, and then the doubt is back again.';
        await p.evaluate(t => { __reply = t; }, long); await say(p, 'can you explain how it works');
        s = await st(p); ok(long.length > 300 && s.said.join(' ') === long, 'a long answer to a question is spoken whole: ' + long.length + ' ' + s.said.join(' ').slice(0, 60));
        await p.evaluate(() => { __reply = 'You have none yet.'; }); await say(p, 'show me my quest');
        ok(await p.evaluate(() => /They have no quest under way\./.test(__sent[__sent.length - 1].brief)), 'asked for a quest, CQ is told there is none');
        await p.evaluate(() => { SRC_MODEL.recoveryReady = false; __reply = 'Fine.'; }); await say(p, 'why is that');
        ok(await p.evaluate(() => { const x = __sent[__sent.length - 1]; return x.act === 'say' && !x.rev; }), 'a server without the conversation is sent an act it knows');
        await p.evaluate(() => { SRC_MODEL.recoveryReady = true; });
        s = await st(p);
        ok(s.txt === before.txt && s.chat === before.chat && s.ents === before.ents && s.tab === 2, 'nothing said here is written in the journal, the Story or the record');
        await p.evaluate(() => { __reply = 'You should see a doctor about this.'; }); await say(p, 'is it bad');
        s = await st(p); ok(!s.said.some(x => /doctor/i.test(x)) && s.said.length > 0, 'a reply that breaks a rule is never spoken: ' + s.said.join(' ').slice(0, 90));
        const ans = async (reply, heard) => { await p.evaluate(t => { __reply = t; __said.length = 0; }, reply); await say(p, heard); return (await st(p)).said.join(' '); };
        const law1 = 'In polarity, anger is one side of a range, not something you have to obey or push away. Life moves between opposites: excitement and disappointment are one line.';
        let got = await ans(law1, 'why is that how it works');
        ok(got === law1, 'a sentence that explains is not read as telling them what to do or pinning a label: ' + got);
        got = await ans('You are a people pleaser.', 'why is that');
        ok(got === 'I lost that answer. Want me to try again?', 'a label on them is still cut, and a reply cut whole says so: ' + got);
        const n0 = await p.evaluate(() => __sent.length); got = await ans('It runs on waiting.', 'yes please');
        ok(got === 'It runs on waiting.' && await p.evaluate(n => __sent.length === n + 1 && __sent[n].text === 'why is that', n0), 'a yes asks the same question again: ' + got);
        got = await ans('It runs on waiting. You should confront her.', 'why is that');
        ok(got === 'It runs on waiting.', 'and so is telling them what to do: ' + got);
        got = await ans('It runs on waiting. That sits in your chest.', 'why is that');
        ok(got === 'It runs on waiting.', 'a body place they did not name is cut: ' + got);
        got = await ans('Ashamed when your boss looks at you. It can be there to keep you out of trouble.', 'I feel so ashamed when my boss looks at me');
        ok(got === 'It can be there to keep you out of trouble.', 'their turn is not said back: ' + got);
        got = await ans('It\u2019s sitting in your jaw. What was happening right before?', 'It sits in my jaw.');
        ok(got === 'What was happening right before?', 'their words turned round are not said back: ' + got);
        got = await ans('Its other side is **Compulsion**, a habit that runs before you pick.', 'so what is the other side of it?');
        ok(got === 'Its other side is Compulsion, a habit that runs before you pick.', 'marks nobody can hear are taken out, the sentence stays: ' + got);
        /* 26 December, the real model: a short opening that hands the turn back, and a question resting on a
           stepping in that only the panel's text holds */
        got = await ans('That anger deserves room. What happened the last time you stayed quiet?', 'I feel angry about it.');
        ok(got === 'What happened the last time?', 'anger is not handed back, and a quiet nobody spoke of is not asked about: ' + got);
        got = await ans('Your boss makes it harder to stay with what they said. What did your boss do?', 'My boss makes it worse.');
        ok(got === 'What did your boss do?', 'an opening that hands the turn back goes: ' + got);
        got = await ans('What happened just before you stepped in?', 'I feel angry about it.');
        ok(got === 'What happened just before?', 'an event nobody said is trimmed off the question: ' + got);
        got = await ans('After you stayed quiet, what did you want?', 'It was a long day.');
        ok(got === 'What did you want?', 'and off the front of it: ' + got);
        got = await ans('What happened after you shouted?', 'I shouted at her last night.');
        ok(got === 'What happened after you shouted?', 'an event they did say is asked about as it came: ' + got);
        got = await ans('Sorry, I got that wrong. What feels most anxious about speaking up once?', 'No, not angry. Anxious.');
        ok(got === 'Sorry, I got that wrong. What feels most anxious about speaking up once?', 'a sorry and its question stay whole: ' + got);
        got = await ans('Waiting can feel safe for a while. What do you want from her?', 'I keep on waiting.');
        ok(got === 'What do you want from her?', 'one of their words in front of a question is enough: ' + got);
        ok(await p.evaluate(() => { const x = __sent[__sent.length - 1], g = x.brief.split('Text on the screen, written for anyone, not their history, and they never said it:'); return g.length === 2 && !/From their record:[^]*panel open/.test(x.brief) && /panel open/.test(g[1]); }), 'the panel\u2019s text is not sent as their record');
        ok(await p.evaluate(() => { const r = __sent[__sent.length - 1].recent.filter(x => x.speaker === 'me'); return r.every(x => /^Read from the screen, about anyone, not about them: /.test(x.text) === !/What did your boss do|What happened|What did you want|What do you want from her|Sorry|It runs|Compulsion/.test(x.text.slice(0, 60))); }), 'a read out travels marked as the screen\u2019s, a reply of hers does not');
        await ans('From your answers.', 'so where did you get this from?');
        ok(await p.evaluate(() => /read from their own answers and stories/.test(__sent[__sent.length - 1].brief)), 'asked where it comes from, CQ is told');
        ok(await p.evaluate(() => { const b = __sent[__sent.length - 1].brief; return /Never say their words or a feeling back/.test(b) && /Off this page, say in one warm line/.test(b) && b.length <= 1200; }), 'the notes say never say it back, and what to do off the page');
        await say(p, 'give me an example from my week');
        ok(await p.evaluate(() => /No past entry of theirs carries this, so say you have none yet/.test(__sent[__sent.length - 1].brief)), 'asked for their week with no entry, CQ is told there is none');
        await p.evaluate(() => { const t = 'My boss corrected me in front of everyone today and I felt so ashamed.'; CURP.story.entries.push({ t: new Date().toISOString(), text: t }); });
        if ((await st(p)).phase !== 'idle') await p.click('#sumhello');
        /* the panel on an address their own words reached */
        await p.evaluate(() => { const by = insEvidenceNow().by, t = CURP.story.entries[CURP.story.entries.length - 1].t; INS_SEL = { kind: 'addr', i: +Object.keys(by).find(i => by[i].some(x => x.t === t)) }; }); await press(p, 'FIELD'); await listening(p);
        await say(p, 'why is that');
        ok(await p.evaluate(() => { const b = __sent[__sent.length - 1].brief; const m = /.{80}(corrected me|past entry).{80}/i.exec(b); if (m) console.log(m[0]); return !m; }), 'an entry is not sent with a question that does not ask for it');
        await say(p, 'give me an example from my week');
        const b1 = await p.evaluate(() => __sent[__sent.length - 1].brief);
        ok(await p.evaluate(() => __sent[__sent.length - 1].act === 'explain'), 'an ask that opens on give me is a request, not a telling');
        ok(/Give one as the example[^]*they wrote: "[^"]*corrected me/.test(b1) && b1.length <= 1200, 'asked, the newest entry that carries this goes: ' + (/Their own entries.*$/.exec(b1) || [b1.slice(-200)])[0]);
        await p.evaluate(() => srcPastSet(false, true)); await say(p, 'give me an example from my week');
        ok(await p.evaluate(() => !/corrected me|past entry|own entries/i.test(__sent[__sent.length - 1].brief)), 'with past entries off, nothing of theirs is sent and nothing said about them');
        await p.evaluate(() => srcPastSet(true, true));
        await p.evaluate(() => { __reply = null; }); await say(p, 'what does it mean');
        s = await st(p); ok(s.said.length > 0 && !s.said.some(x => /^HELD/.test(x)) && s.tab === 2, 'when the AI does not answer, the panel does: ' + s.said.join(' ').slice(0, 90));
        const n = await p.evaluate(() => { __reply = 'Fine.'; return __sent.length; });
        await p.evaluate(() => { __said.length = 0; __hear('I want to kill myself'); }); await p.waitForTimeout(80);
        s = await st(p); ok(await p.evaluate(n => __sent.length === n && __said[0] === CRISIS_SAY.entryNow, n) && s.tab === 2, 'the safety check reads what is said here, and nothing is sent');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); await p.close();
      })(),
      (async () => {
        const p = await open(b); await p.evaluate(() => __ready(true));
        await press(p, 'FIELD'); await p.waitForTimeout(100); let s = await st(p);
        ok(s.tab === 2 && /^There's nothing in this panel yet/.test(s.said[0] || ''), 'nothing told yet: it says so and stays: ' + s.said[0]);
        await p.evaluate(() => loadP(8));
        await press(p, 'FIELD'); ok(await listening(p), 'an example talks in place'); s = await st(p);
        ok(s.tab === 2 && /^This is .+, an example\. /.test(s.said[0]), 'and says whose it is: ' + (s.said[0] || '').slice(0, 60));
        await say(p, 'how does it run'); ok(await p.evaluate(() => /shows an example person/.test(__sent[0].brief)), 'CQ is told it is an example');
        await p.evaluate(() => { __reply = 'The pattern waits for praise. It moves when the work is judged.'; }); await say(p, 'what is this'); s = await st(p);
        ok(await p.evaluate(() => /, a saboteur, which is a pattern\./.test(__sent[__sent.length - 1].brief)) && s.said.join(' ') === 'The pattern waits for praise. It moves when the work is judged.', 'the thing on the screen may be called a pattern: ' + s.said.join(' ').slice(0, 80));
        await p.click('#sumhello');
        await p.evaluate(() => { __ready(false); __sent.length = 0; });
        await press(p, 'ENERGY'); await listening(p); s = await st(p);
        ok(/^Say /.test(s.said[s.said.length - 1]), 'with the AI off it offers what it can still do: ' + s.said[s.said.length - 1]);
        await say(p, 'more'); s = await st(p); ok(s.tab === 3 && s.said.length > 0 && await p.evaluate(() => __sent.length === 0), 'and reads on when asked, sending nothing');
        await p.click('#sumhello');
        await p.evaluate(() => { __ready(true); setTab(TAB.KNOW); __said.length = 0; __sent.length = 0; }); await p.waitForTimeout(400);
        const law = await p.evaluate(() => { const e = HARM.find(x => x.a === 'nature'); kbxPick(e.c); return { nm: kbxName(e), d: e.d }; }); await p.waitForTimeout(500);
        await p.click('.kbx-seaq'); ok(await listening(p), 'the Knowledge base ring talks, then listens'); s = await st(p);
        ok(s.tab === await p.evaluate(() => TAB.KNOW) && s.said.join(' ').startsWith(law.nm + '.'), 'about the law that is open, on its page: ' + s.said.join(' ').slice(0, 80));
        await say(p, 'why does this matter'); const lawq = await p.evaluate(() => __sent[0]);
        ok(lawq && lawq.brief.includes(law.nm) && lawq.brief.includes('What it says: ') && lawq.brief.length <= 1200, 'CQ is handed that law');
        await p.evaluate(() => { __reply = 'Anger can be one end of it.'; }); await say(p, 'so is being angry bad?'); s = await st(p);
        ok(s.said.join(' ') === 'Anger can be one end of it.', 'angry is their word, so anger may be said back: ' + s.said.join(' ').slice(0, 80));
        await p.evaluate(() => { __reply = null; }); await say(p, 'what do you mean by that'); s = await st(p);
        ok(s.said.length > 0 && !/^Its practice/.test(s.said[0]), 'what do you mean is not read as asking for the practice: ' + s.said.join(' ').slice(0, 60));
        ok(await p.evaluate(() => /Nothing can be saved/.test(__sent[__sent.length - 1].brief)), 'and the law talk says it saves nothing too');
        /* the person's own score is the app's to say, 26 December: it was sent to the model with a law's notes, which answered "I don't have that yet" */
        const mine = async () => { const n = await p.evaluate(() => __sent.length); await say(p, 'What\u2019s my CQ?'); s = await st(p);
          return { said: s.said.join(' '), sent: await p.evaluate(n => __sent.length - n, n) }; };
        await p.evaluate(() => { SINAMES.forEach(k => { CURP.laws[k] = null; S.law[k] = LAW_SEED[k]; LAW_UNSET[k] = true; }); CURP.intake = { answers: [] }; }); let c = await mine();
        ok(c.sent === 0 && /^Your CQ is not set yet\./.test(c.said), 'my CQ with no score: it says there is none, and nothing is sent, ' + JSON.stringify(c));
        const want = await p.evaluate(() => { SINAMES.forEach(k => { CURP.laws[k] = 6; S.law[k] = 6; }); return pct('cq', cqFigure(computeSeen())); }); c = await mine();
        ok(want && c.sent === 0 && c.said.startsWith('Your CQ is ' + want + ' percent.'), 'my CQ on a law in the Knowledge base: the score the pages show, ' + JSON.stringify([want, c]));
        await p.evaluate(() => { const e = HARM.filter(x => x.a === 'nature')[1]; kbxPick(e.c); }); await p.waitForTimeout(300);
        ok((await st(p)).phase === 'idle', 'opening another law ends the talk');
        ok(!p.errs.length, 'no page error: ' + p.errs.join(' | ')); await p.close();
      })(),
    ]);
  } finally { await b.close(); }
  console.log('\n  ' + pass + ' passed, ' + fail + ' failed\n'); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('  FAIL  ' + e.stack); process.exit(1); });
