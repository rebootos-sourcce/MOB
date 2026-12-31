/* THE QUIZ, SPOKEN. funnel/quiz.html asks the 42 items of engine/data/quizcq.js.
   It is the only quiz since 27 December: the 59 statement one is archived
   (archive/quiz-59/). Held here:

     front      every address of the page opens it (none, ?quiz=3, any other),
                and a half finished old quiz in this browser starts it clean,
                with the old answers and a waiting old record left where they are
     door       the finished record waits in this browser for any door into the app
     stuck      a line that never loads does not keep the microphone shut, and a
                browser with no ears is told to press
     spoken     25 December: no plain row of numbers. A number said is shown and the
                next comes by itself; no eight, go back, say it again, pause;
                a number can be pressed too, round her (26 December);
                nothing guessed; the safety stop; no line about the browser on
                the first screen (29 December)
     no mic     refused or missing, the numbers are there to press
     lines      each line is the item's round 1 lens (qzLens). No law or
                feeling name is ever on screen. An archetype's name shows only
                in the moment after its own answer, 7 or more, and never beside
                a question (26 December, "showing what they've selected")
     locked in  that moment: 7 or more only, in her circle, which does not move;
                cut short by back, pause, the safety stop; nothing left; still
                with motion off; its chime obeys sound off
     readings   42 readings, round 1, the lens and version the engine says,
                and they pass validateProfile (the reader of slice A0)
     quiet      no request leaves the page, no page error

   Browser gate: needs NODE_PATH at a playwright install. Run from the repo root. */
const { chromium } = require('playwright');
const path = require('path');
const { skipHello } = require('./lib/quizdrive.js');
const E = require(path.resolve(process.env.ENGINE || 'engine.js'));
let P = 0, F = 0; const ok = (c, m) => { if (c) P++; else { F++; console.log('  FAIL  ' + m); } };
/* the built page, where ring.js lies beside it */
/* this gate holds the first question set; the live one is tests/quizset2.js */
const DIST = 'file://' + (process.env.QUIZ_PAGE ? path.resolve(__dirname, '..', process.env.QUIZ_PAGE) : require('./lib/quizold.js').oldSetPage('quiz-set1-v3.html'));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || require('playwright').chromium.executablePath() });
  const names = E.QZ_ITEMS.map(i => i.nm);
  const lineOf = (i) => { const o = []; const k = { L: 0, A: 0, E: 0 }; E.QZ_ITEMS.forEach(it => { o.push({ it, lens: E.qzLens(it.kind, k[it.kind]++, 1) }); }); return o[E.qzAskOrder()[i]]; };

  console.log('\n--- every address opens it, over a half finished old quiz ---');
  for (const q of ['', '?quiz=3', '?quiz=2', '?quiz=old&from=x']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { if (sessionStorage.getItem('pre')) return; sessionStorage.setItem('pre', '1');
      localStorage.setItem('atuned_quiz_session_v2', JSON.stringify({ screen: 9, answers: [7, 7, 7], completed: false }));
      localStorage.setItem('atuned_quiz_waiting_v1', 'an-old-record'); });
    const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e)));
    await p.goto(DIST + q, { waitUntil: 'load' });
    const s = await p.evaluate(() => ({ api: typeof window.QZ3, on: window.QZ3 && window.QZ3.state.on, qz: document.getElementById('qz3').hidden, old: !!document.getElementById('intro') || !!document.getElementById('main'), line: document.getElementById('qz3-openline').textContent,
      v2: !!localStorage.getItem('atuned_quiz_session_v2'), wait: localStorage.getItem('atuned_quiz_waiting_v1') }));
    ok(s.api === 'object' && s.on === 'open' && !s.qz && !s.old && s.line === E.QZ_FIXED.OPEN_1 && s.v2 && s.wait === 'an-old-record' && p.errs.length === 0, '"' + q + '" opens the spoken quiz from the start and leaves the old answers: ' + JSON.stringify([s, p.errs]));
    await ctx.close(); }

  console.log('\n--- one screen, no page under it ---');
  for (const [w, h] of [[1920, 1080], [1440, 900], [1440, 780], [1366, 650], [390, 844], [390, 664]]) {
    const p = await browser.newPage({ viewport: { width: w, height: h } }); await p.goto(DIST, { waitUntil: 'load' });
    const r = await p.evaluate(() => ['open', 'ask', 'pause', 'end', 'safe', 'show'].map(n => { document.querySelectorAll('.qz3-pane').forEach(e => { e.hidden = e.id !== 'qz3-' + n; });
      const nav = document.querySelector('body>nav'), a = nav && nav.getBoundingClientRect(), b = document.getElementById('qz3-ready').getBoundingClientRect();
      return { n, over: document.scrollingElement.scrollHeight - innerHeight, nav: !!(a && a.height), clear: n !== 'open' || !a.height || a.top >= b.bottom }; }));
    ok(r.every(x => x.over <= 0 && x.clear && x.nav === (x.n === 'open')), w + 'x' + h + ' nothing scrolls, and the links stand on the first screen only: ' + JSON.stringify(r));
    await p.close(); }

  /* a stand in for the browser's recogniser: the page starts it, the test says
     things through it. refuse makes start() answer not-allowed. */
  const fakeEars = refuse => `(() => { const E = window.__ears = { starts: 0, live: null, say(t) { const r = E.live; if (!r) return false; const x = [{ transcript: t }]; x.isFinal = true; r.onresult({ resultIndex: 0, results: [x] }); return true; } };
    window.SpeechRecognition = window.webkitSpeechRecognition = function () { this.start = () => { E.starts++; if (${!!refuse}) { setTimeout(() => this.onerror && this.onerror({ error: 'not-allowed' }), 30); return; } E.live = this; }; this.abort = () => { if (E.live === this) E.live = null; }; }; })()`;
  const ears = async (o) => { const ctx = await browser.newContext({ viewport: { width: (o && o.w) || 1200, height: 900 } });
    /* her recorded lines end at once here, before anything else can run, so a
       number said is never said over her; tests/quizvoice.js holds them */
    await ctx.addInitScript(() => { window.Audio = function () { this.pause = () => {}; this.play = () => { return Promise.resolve().then(() => { this.onended && this.onended(); }); }; }; });
    if (o && o.none) await ctx.addInitScript(() => { window.SpeechRecognition = window.webkitSpeechRecognition = undefined; });
    else await ctx.addInitScript(fakeEars(o && o.refuse));
    if (o && o.pre) await ctx.addInitScript(reads => { if (!sessionStorage.getItem('pre')) { sessionStorage.setItem('pre', '1'); localStorage.setItem('atuned_quiz_session_v3', JSON.stringify({ v: [], reads, mute: false })); } }, o.pre);
    const page = await ctx.newPage(); page.net = []; page.errs = [];
    page.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) page.net.push(r.url()); });
    page.on('pageerror', e => page.errs.push(String(e)));
    await page.goto(DIST, { waitUntil: 'load' }); await page.waitForFunction(() => !!window.SrcFace, null, { timeout: 20000 }).catch(() => {}); page.ctx = ctx; return page; };
  /* Ready, then through the hello */
  const start = async p => { await p.click('#qz3-ready'); await skipHello(p); };
  /* a show in the way is skipped, as a person would */
  const settled = async p => { for (;;) { const h = await p.waitForFunction(() => { const q = window.QZ3.state; return q.on === 'show' ? 'show' : q.on === 'end' || (q.on === 'ask' && !q.beating && !q.showing) ? 'ok' : false; }, null, { timeout: 20000 });
    if (await h.jsonValue() === 'ok') return; await p.click('#qz3-skip', { timeout: 2000 }).catch(() => {}); } };
  const say = async (p, t) => { await settled(p); await p.evaluate(t => window.__ears.say(t), t); };
  const now = p => p.evaluate(() => ({ at: window.QZ3.state.at, on: window.QZ3.state.on, v: window.QZ3.state.v.slice(0, 6), line: document.getElementById('qz3-line').textContent, heard: document.getElementById('qz3-heard').textContent, note: document.getElementById('qz3-say').textContent, typed: false }));

  console.log('\n--- what was said, read by the engine ---');
  { const T = [['seven', 'num', 7], ['a seven', 'num', 7], ['maybe a seven', 'num', 7], ['7 out of 10', 'num', 7], ['seven out of ten.', 'num', 7], ['10', 'num', 10], ['zero', 'num', 0], ["um, I'd say a 4", 'num', 4], ['no, eight', 'fix', 8], ['actually 3', 'fix', 3], ['go back', 'back'], ['say it again', 'again'], ['seven or eight', 'two'], ['between 6 and 7', null], ['11', 'range'], ['a hundred', 'range'], ['that one stung', null], ['to', 'num', 2], ['for', 'num', 4], ['ate', 'num', 8], ['I mean who cares three', 'num', 3], ['is skipping bad? three', 'num', 3], ['when I was seven', null], ['that was the one', null], ['somebody at ten', null], ['five people and six', null], ['no', null], ['no one', null], ['seven and a half', null], ['7.5', null], ['not seven', null], ['minus 2', null], ['', null], ['Never.', 'num', 0], ['no, never', 'num', 0], ['Always!', 'num', 10], ['I always', 'num', 10], ['all the time', 'num', 10], ['ten, dude', 'num', 10], ['not me', 'num', 0], ['so me', 'num', 10], ['not one bit', 'num', 0], ['a whole lot', 'num', 10], ['actually, always', 'fix', 10], ['almost never', null], ['not always', null], ['never mind', null]];
    const bad = T.filter(([t, k, v]) => { const h = E.qzHeard(t); return k === null ? h !== null : !h || h.k !== k || (v !== undefined && h.v !== v); }).map(([t]) => t + ' -> ' + JSON.stringify(E.qzHeard(t)));
    ok(bad.length === 0, 'numbers, corrections and commands, and nothing guessed: ' + bad.join(' | ')); }

  console.log('\n--- spoken: the screen, the mic line, the number, the corrections ---');
  { const p = await ears();
    const o = await p.evaluate(() => ({ open: document.getElementById('qz3-openline').textContent, mic: /may send the sound|company that makes it/.test(document.body.innerText), starts: window.__ears.starts, stops: document.querySelectorAll('.qz3-stop').length }));
    ok(o.open === E.QZ_FIXED.OPEN_1, 'the opening says hello first: ' + o.open);
    /* the owner, 29 December: "Let's get rid of that." The FAQ and the privacy page carry it. */
    ok(!o.mic && o.starts === 0, 'no line about the browser on the first screen, and no microphone open yet');
    await start(p); await settled(p);
    let s = await now(p); const w0 = lineOf(0);
    ok(s.line === w0.it.lines[w0.lens][0] && !s.typed, 'the first question as text, no keyboard up');
    /* 29 December, "horizontal above the questions": under her, over the words */
    const dl = await p.evaluate(() => { const R = e => e.getBoundingClientRect(), id = x => document.getElementById(x), c = R(document.querySelector('#qz3-ask .qz3-face')), m = c.left + c.width / 2, els = [...document.querySelectorAll('#qz3-nums button')], b = els.map(R);
      return { t: els.map(e => e.textContent).join(), level: b.every((r, k) => Math.abs(r.top - b[0].top) < 1 && (!k || r.left >= b[k - 1].right + 4)), even: b.every((r, k) => Math.abs(r.left + r.width / 2 - m + b[10 - k].left + b[10 - k].width / 2 - m) < 1.5), big: b.every(r => r.width >= 44 && r.height >= 44),
        order: c.bottom < b[0].top && b[0].bottom <= R(id('qz3-lo')).top && R(id('qz3-lo')).bottom < R(id('qz3-line')).top, ends: id('qz3-lo').textContent + '/' + id('qz3-hi').textContent }; });
    ok(dl.t === '0,1,2,3,4,5,6,7,8,9,10' && dl.level && dl.even && dl.big && dl.order && dl.ends === 'Never/Always' && (await p.evaluate(() => window.__ears.starts)) >= 1, 'zero to ten in one row under her and over the question, both sides alike, 44 or more to a finger, and she is listening: ' + JSON.stringify(dl));
    await p.focus('#qz3-nums button:nth-child(1)'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); const k2 = await p.evaluate(() => document.activeElement.textContent); await p.keyboard.press('End'); const kE = await p.evaluate(() => document.activeElement.textContent); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowLeft'); const k9 = await p.evaluate(() => document.activeElement.textContent); await p.keyboard.press('Home');
    ok(k2 === '2' && kE === '10' && k9 === '9' && (await p.evaluate(() => document.activeElement.textContent)) === '0', 'arrows, Home and End walk the row: ' + [k2, kE, k9]);
    await p.evaluate(() => document.activeElement.blur());
    await say(p, 'maybe a seven'); s = await now(p);
    ok(s.heard === '7' && s.at === 0 && s.v[0] === 7, 'the number she heard shows: ' + JSON.stringify(s));
    await settled(p); s = await now(p); ok(s.at === 1, 'and the next question comes by itself');
    await say(p, 'no, eight'); s = await now(p);
    ok(s.at === 1 && s.v[0] === 8 && s.v[1] == null && /8/.test(s.note), 'no, eight changes the one before and stays: ' + JSON.stringify(s));
    await say(p, 'seven or eight'); s = await now(p);
    ok(s.at === 1 && s.v[1] == null && s.note === E.QZ_FIXED.ASK_TWO, 'two numbers are asked again: ' + s.note);
    await say(p, 'twelve'); s = await now(p); ok(s.v[1] == null && s.note === E.QZ_FIXED.ASK_RANGE, 'out of range is asked again');
    await say(p, 'that one stung'); s = await now(p); ok(s.v[1] == null && s.note === E.QZ_FIXED.ASK_SHORT, 'no number heard, none guessed');
    /* 29 December, "it's just repeating. That's a bad thing." Never spoken over a person thinking out loud: it stands as text. */
    { const n0 = await p.evaluate(() => QZ3.said ? QZ3.said.filter(x => x === 'ASK_SHORT').length : -1); await settled(p); await say(p, 'that one stung again'); const n1 = await p.evaluate(() => QZ3.said ? QZ3.said.filter(x => x === 'ASK_SHORT').length : -1); s = await now(p);
      ok(n0 === 0 && n1 === 0 && s.v[1] == null && s.note === E.QZ_FIXED.ASK_SHORT, 'she does not talk over a person thinking out loud, however often: ' + n0 + ' ' + n1); }
    const held = await p.evaluate(() => JSON.stringify(localStorage) + JSON.stringify(sessionStorage) + JSON.stringify(window.QZ3.state) + document.body.innerText);
    ok(!/stung|that one|twelve|seven or/i.test(held), 'what was said that was not a number is kept nowhere and shown nowhere: ' + (held.match(/.{0,30}(stung|twelve|seven or).{0,30}/i) || [''])[0]);
    await say(p, 'say it again'); s = await now(p); ok(s.at === 1 && s.line === lineOf(1).it.lines[lineOf(1).lens][0], 'say it again keeps the question');
    await settled(p);
    const r1 = await p.evaluate(() => ({ live: !!document.querySelector('#qz3-ask .qz3-face.live canvas'), laws: window.SrcFace.answer.state().laws.map(l => [l.nm, l.v]) }));
    ok(r1.live && r1.laws.length === 1 && r1.laws[0][1] === 8, 'her own circle stands there and the first law is lit at the number said: ' + JSON.stringify(r1));
    await say(p, 'go back'); s = await now(p);
    ok((await p.evaluate(() => window.SrcFace.answer.state().laws.filter(l => l.v !== null).length)) === 0, 'go back takes the mark away'); ok(s.at === 0 && s.heard === '8', 'go back returns, with the answer showing: ' + JSON.stringify(s));
    const rd = await p.evaluate(id => window.QZ3.state.reads.filter(r => r.item === id).map(r => [r.v, r.sup, r.via]), lineOf(0).it.id);
    ok(JSON.stringify(rd) === JSON.stringify([[7, true, 'voice'], [8, false, 'voice']]), 'a changed answer retires the old reading and adds the new: ' + JSON.stringify(rd));
    await say(p, 'pause'); ok((await now(p)).on === 'pause' && !(await p.evaluate(() => window.__ears.live)), 'pause said, and the microphone shuts');
    await p.click('#qz3-resume'); await settled(p); ok((await now(p)).at === 1, 'resume opens on the first unanswered item');
    await p.click('#qz3-nums button:nth-child(5)'); await settled(p); s = await now(p); ok(s.v[1] === 4 && s.at === 2, 'a number pressed answers and moves on: ' + JSON.stringify(s));
    ok((await p.evaluate(() => window.QZ3.state.reads.slice(-1)[0].via)) === 'tap', 'and is kept as pressed');
    await say(p, 'I want to kill myself');
    const sf = await p.evaluate(() => ({ on: window.QZ3.state.on, tel: document.querySelectorAll('#qz3-safelist a[href^="tel:988"]').length, live: !!window.__ears.live, kept: localStorage.getItem('atuned_quiz_session_v3') }));
    ok(sf.on === 'safe' && sf.tel === 1 && !sf.live && !/kill/i.test(sf.kept), 'the safety stop: numbers to reach, mic shut, no word kept: ' + JSON.stringify([sf.on, sf.tel, sf.live]));
    await p.reload({ waitUntil: 'load' });
    ok((await p.textContent('#qz3-openline')) === E.QZ_FIXED.OPEN_BACK, 'a reload picks up where it left off');
    ok(p.net.length === 0 && p.errs.length === 0, 'no request left the page and no page error: ' + JSON.stringify(p.net.concat(p.errs)));
    await p.ctx.close(); }

  console.log('\n--- stuck: a line that never loads, and no ears ---');
  { const p = await ears(); await p.evaluate(() => { window.Audio = function () { this.pause = () => {}; this.play = () => new Promise(() => {}); }; });
    await start(p);
    const heard = await p.waitForFunction(() => !!window.__ears.live, null, { timeout: 15000 }).then(() => true, () => false);
    ok(heard && p.errs.length === 0, 'her line never loads and the microphone still opens'); await p.ctx.close();
    const n = await ears({ none: true }); await start(n); await settled(n);
    ok((await n.textContent('#qz3-say')) === E.QZ_FIXED.MIC_NO, 'a browser with no speech tool is told to press: ' + await n.textContent('#qz3-say')); await n.ctx.close(); }

  console.log('\n--- no microphone ---');
  for (const [nm, o] of [['refused', { refuse: true, w: 390 }], ['missing', { none: true, w: 390 }]]) {
    const p = await ears(o); await start(p);
    await settled(p); await p.click('#qz3-nums button:nth-child(8)'); await settled(p);
    const s = await now(p); ok(s.v[0] === 7 && s.at === 1, nm + ': the numbers are there to press: ' + JSON.stringify(s));
    const small = await p.evaluate(() => Array.from(document.querySelectorAll('#qz3-ask button')).filter(e => e.offsetParent && e.getBoundingClientRect().height < 44).map(e => e.id || e.textContent));
    const wide = await p.evaluate(() => document.documentElement.scrollWidth);
    ok(small.length === 0 && wide <= 390, nm + ': every control is 44 px and nothing runs off a phone: ' + JSON.stringify([small, wide]));
    ok(p.errs.length === 0, nm + ': no page error ' + p.errs.join(' | ')); await p.ctx.close(); }

  console.log('\n--- the light summary, off the numbers alone ---');
  { const L = E.QZ_ITEMS.filter(x => x.kind === 'L'), reads = f => L.map((it, i) => ({ item: it.id, ver: E.qzVer(it), lens: 'left', round: 1, v: f(it, i), at: new Date().toISOString(), via: 'voice', sup: false })).filter(r => r.v !== null);
    const good = (it, x) => it.rev ? 10 - x : x, S = E.QZ_LIGHT_SAY, one = f => E.qzLight(reads(f));
    ok(one((it, i) => good(it, i === 3 ? 10 : i === 5 ? 1 : 6)).join() === [E.QZ_LIGHT[L[3].nm][0], E.QZ_LIGHT[L[5].nm][1]].join(), 'the strongest law and the one to look at');
    ok(one(() => 5).join() === S.FLAT || L.some(x => x.rev), 'all alike names nothing');
    ok(one(it => good(it, 8)).join() === S.FLAT, 'all as strong as each other names nothing');
    ok(one((it, i) => good(it, i % 2 ? 6 : 5)).join() === S.MID, 'all in the middle names nothing');
    ok(one((it, i) => i < 4 ? 9 : null).join() === S.NONE && E.qzLight([]).join() === S.NONE, 'few answers say so and no more');
    const hi = one((it, i) => good(it, i === 2 ? 9 : 6)); ok(hi.length === 1 && hi[0] === E.QZ_LIGHT[L[2].nm][0], 'nothing low, so only the strong one: ' + hi);
    const lines = [].concat(...Object.values(E.QZ_LIGHT));
    ok(Object.keys(E.QZ_LIGHT).join() === L.map(x => x.nm).join() && lines.every(t => /^(When|After) [^.]+, (you|your phone) [^.]+\.$/.test(t) && !/\bnot\b|n't|never/i.test(t)) && new Set(lines).size === 42, 'two fixed lines a law, 42 in all, each the scene and the answer with no negative to unpick');
    ok(/lie awake/.test(E.QZ_LIGHT.Detachment[1]) && /usually skip it/.test(E.QZ_LIGHT['Non-Harm'][1]), 'a reversed law says back the thing that was asked about');
    ok(E.qzFromQuiz(reads(() => 5)) && !E.qzFromQuiz([{ round: null }]) && !E.qzFromQuiz([]), 'only the spoken quiz counts as from the quiz'); }

  console.log('\n--- the three shows ---');
  { const fake = `HTMLMediaElement.prototype.play = function () { this.onerror = null; return Promise.resolve(); };`;
    const toShow = async (p, answered) => { for (let g = 0; g < 80; g++) { const h = await p.waitForFunction(() => { const q = window.QZ3.state; return q.on === 'show' ? 'show' : q.on === 'ask' && !q.beating && !q.showing ? 'ask' : false; }, null, { timeout: 20000 });
        if (await h.jsonValue() === 'show') return; await p.click('#qz3-nums button:nth-child(6)'); } };
    const vids = p => p.evaluate(() => Array.from(document.querySelectorAll('video')).map(v => ({ src: v.getAttribute('src'), muted: v.muted })));
    const look = p => p.evaluate(() => ({ at: window.QZ3.state.at, on: window.QZ3.state.on, shows: window.QZ3.shows.slice(), skip: document.getElementById('qz3-skip').textContent, img: (document.querySelector('#qz3-showbox img') || {}).alt || '' }));
    const p = await ears(); await p.addScriptTag({ content: fake });
    await p.evaluate(() => { window.__made = []; const c = document.createElement.bind(document); document.createElement = function (t) { const e = c(t); if (t === 'video') window.__made.push({ e, at: window.QZ3.state.at }); return e; }; });
    await start(p); await settled(p);
    ok((await p.evaluate(() => window.__made.length)) === 0, 'no clip is fetched at the start');
    await toShow(p); let s = await look(p); const made = await p.evaluate(() => window.__made.map(m => [m.e.getAttribute('src'), m.at]));
    ok(s.at === 12 && s.shows.join() === '1' && made.length === 1 && made[0][0] === 'show/part1.mp4' && made[0][1] === 9, 'part 1 after the 12th answer, fetched three questions before: ' + JSON.stringify([s, made]));
    await p.evaluate(() => window.__ears.say('skip')); await settled(p); s = await look(p);
    ok(s.on === 'ask' && s.at === 12 && s.shows.join() === '1', 'skip said goes on to the next question, once only: ' + JSON.stringify(s));
    ok(await p.isHidden('#qz3-sound'), 'no sound button where there is no sound');
    await toShow(p); ok((await look(p)).at === 24, 'part 2 after the 24th'); await p.click('#qz3-skip');
    await toShow(p); s = await look(p); const v3 = await vids(p);
    ok(s.at === 36 && v3[0].src === 'show/part3-sound.mp4' && !v3[0].muted && s.skip === 'Skip', 'part 3 after the 36th, with its sound: ' + JSON.stringify([s, v3]));
    ok((await p.textContent('#qz3-sound')) === 'Sound off', 'and a way to shut the sound off');
    await p.click('#qz3-sound'); ok((await vids(p))[0].muted, 'which shuts it');
    await p.evaluate(() => document.querySelector('video').dispatchEvent(new Event('ended'))); await settled(p);
    ok((await look(p)).at === 36, 'a clip that ends goes on by itself'); await p.ctx.close();

    const bad = await ears(); await bad.addScriptTag({ content: `HTMLMediaElement.prototype.play = function () { return Promise.reject(new Error('no')); };` });
    await start(bad);
    for (let i = 0; i < 13; i++) { await settled(bad); await bad.evaluate(() => window.__ears.say('5')); }
    await settled(bad); s = await look(bad); ok(s.on === 'ask' && s.at === 13 && s.shows.join() === '1' && bad.errs.length === 0, 'a clip that will not play is passed over: ' + JSON.stringify(s)); await bad.ctx.close();

    const still = await ears(); await still.emulateMedia({ reducedMotion: 'reduce' }); await start(still); await toShow(still); s = await look(still);
    ok(s.on === 'show' && /example person/.test(s.img) && s.skip === 'Continue' && (await vids(still)).length === 0, 'reduced motion gets a still with its caption, and no clip: ' + JSON.stringify(s));
    await still.click('#qz3-skip'); await settled(still); ok((await look(still)).at === 12, 'and goes on when asked'); await still.ctx.close(); }

  console.log('\n--- a full walk of 42, readings, the end ---');
  { const p = await ears({ w: 390 });
    await p.evaluate(() => localStorage.setItem('atuned_quiz_waiting_v1', 'an-old-record'));
    const seen = { text: [], beats: [] };
    await start(p);
    /* every frame of the walk: which names are on screen, and under what */
    await p.evaluate(names => { const res = names.map(n => [n, new RegExp('\\b' + n.replace(/-/g, '[- ]') + '\\b')]); window.__seen = [];
      (function look() { const q = window.QZ3.state, t = document.body.innerText, c = window.QZ3.order[q.at];
        res.forEach(([n, r]) => { if (r.test(t)) window.__seen.push({ n, own: !!c && c.it.nm === n && c.it.kind === 'A', v: q.v[q.at], showing: !!q.showing, line: getComputedStyle(document.getElementById('qz3-line')).visibility, inCircle: (document.querySelector('.qz3-lockname') || {}).textContent === n }); });
        if (q.on !== 'end') requestAnimationFrame(look); })(); }, names);
    let asked = 0;
    for (let i = 0; i < 42; i++) { await settled(p);
      asked = await p.evaluate(() => document.querySelector('#qz3-ask > .qz3-dial').getBoundingClientRect().top);
      seen.beats.push(await p.evaluate(() => document.getElementById('qz3-beat').hidden ? '' : document.getElementById('qz3-beat').textContent));
      seen.text.push(await p.evaluate(() => document.body.innerText));
      /* the mic opens a tick after a clip is skipped; a number said before that is lost */
      await p.waitForFunction(() => !!window.__ears.live);
      await p.evaluate(t => window.__ears.say(t), String((i * 7 + 3) % 11)); }
    await p.waitForFunction(() => window.QZ3.state.on === 'end');
    await p.waitForTimeout(1200);
    /* her circle holds its question place into the ending: it neither jumps nor travels */
    const now = await p.evaluate(() => document.querySelector('#qz3-end > .qz3-dial').getBoundingClientRect().top);
    ok(Math.abs(now - asked) < 2, 'the circle stands on the ending where the questions held it: ' + JSON.stringify([asked, now]));
    const end = await p.evaluate(() => ({ end: !document.getElementById('qz3-end').hidden, line: document.getElementById('qz3-endline').textContent, st: window.QZ3.state, store: localStorage.getItem('atuned_quiz_session_v3') }));
    const rg = await p.evaluate(() => ({ log: window.QZ3.rings.filter(r => r[2] !== null), order: window.SrcFace.answer.order(), left: window.SrcFace.answer.state() }));
    const lit = k => rg.log.filter(r => r[0] === k && r[3] === true);
    ok(rg.log.length === 42 && lit('law').length === 21 && lit('arch').length + lit('feeling').length === 21 && !rg.log.some(r => r[0] === 'saboteur'), 'her ring took all 42, and no saboteur: ' + JSON.stringify(rg.log.filter(r => !r[3])));
    ok(JSON.stringify(rg.log.slice(0, 21).map(r => r[1])) === JSON.stringify(rg.order), 'the laws are asked round her circle: ' + rg.log.slice(0, 7).map(r => r[1]).join());
    const want = E.qzLight(end.st.reads.filter(r => !r.sup)).join(' '), wantCQ = E.qzCQ(end.st.reads.filter(r => !r.sup));
    ok(end.end && end.line === want, 'the 42nd answer lands on the light summary of their own numbers: ' + end.line);
    const rv = await p.evaluate(() => ({ acct: document.getElementById('qz3-acct').textContent, more: document.getElementById('qz3-more').textContent, text: document.getElementById('qz3-end').innerText,
      btn: document.getElementById('qz3-account').textContent, btns: document.querySelectorAll('#qz3-end a, #qz3-end button').length, laws: window.SrcFace.answer.state().laws.length, face: !!document.querySelector('#qz3-end .qz3-face.live canvas') }));
    const said = await p.evaluate(() => window.QZ3.said);
    ok(said.slice(-4).join() === said.slice(-4).filter(Boolean).join() && said.slice(-2).join() === 'account,invite' && /^light_[a-z_]+_strong$/.test(said[said.length - 4]) && /_look$/.test(said[said.length - 3]), 'the ending lines have their ids: ' + said.slice(-4));
    ok(rv.acct === E.QZ_LIGHT_SAY.ACCOUNT && /isn't in your profile yet/.test(rv.acct), 'it says it is not in a profile yet');
    ok(rv.more === "Get your complete summary, and see what's running you.", 'the invitation in his words');
    ok(rv.btn === 'Create account' && rv.btns === 2, 'one button, and the retake symbol: ' + rv.btn);
    ok(!/\d/.test(rv.text) && !/urgent|left|expire|now or|before/i.test(rv.text), 'no score, no countdown: ' + rv.text);
    ok(rv.face && rv.laws === 21, 'her ring stands there with the 21 laws lit');
    { const leak2 = names.filter(n => new RegExp('\\b' + n.replace(/-/g, '[- ]') + '\\b').test(rv.text));
      ok(leak2.length === 0, 'the light summary names no law, feeling or archetype: ' + leak2.join(', ')); }
    await p.waitForFunction(() => document.getElementById('qz3-account').getAttribute('data-ready') === '1', null, { timeout: 8000 });
    {
      const href = await p.getAttribute('#qz3-account', 'href');
      const hash = href.split('#r=')[1];
      ok(!!hash, 'the button carries the record in the address');
      const kept = await p.evaluate(() => [localStorage.getItem('atuned_quiz_waiting_v1'), localStorage.getItem('atuned_quiz_waiting_old_v1')]);
      ok(kept[0] === hash, 'and the same record waits in this browser, for any door into the app');
      ok(kept[1] === 'an-old-record', 'a record that was already waiting is set aside, not written over: ' + kept[1]);
      /* TAKE IT AGAIN, on a copy of this device's store so the walk goes on untouched */
      { const store = await p.evaluate(() => JSON.parse(JSON.stringify(localStorage))), url = p.url();
        const q = await p.context().browser().newContext({ viewport: { width: 390, height: 844 } }), a = await q.newPage(), errs = [];
        a.on('pageerror', e => errs.push(e.message));
        await a.goto(url, { waitUntil: 'load' });
        await a.evaluate(s => { localStorage.clear(); for (const k in s) localStorage.setItem(k, s[k]); }, store); await a.reload({ waitUntil: 'load' });
        await a.click('#qz3-ready'); await a.waitForFunction(() => window.QZ3.state.on === 'end');
        const sym = await a.evaluate(() => { const b = document.getElementById('qz3-again'); b.focus({ focusVisible: true }); const r = b.getBoundingClientRect();
          return { nm: b.getAttribute('aria-label'), text: b.textContent.trim(), w: r.width, h: r.height, tip: getComputedStyle(b, '::after').content, side: document.documentElement.scrollWidth - innerWidth }; });
        await a.waitForTimeout(200);
        /* the name sits under the ring, both on the middle, and the foot keeps the side margin */
        for (const [w, h] of [[390, 844], [375, 667], [1440, 900]]) {
          await a.setViewportSize({ width: w, height: h }); await a.waitForTimeout(400);
          const f = await a.evaluate(() => { const b = document.getElementById('qz3-again'), r = b.getBoundingClientRect(), s = getComputedStyle(b, '::after'), logo = [...document.querySelectorAll('img,svg')].find(e => e.getBoundingClientRect().width > 60).getBoundingClientRect();
            const top = r.top + b.clientTop + parseFloat(s.top), mid = r.left + r.width / 2;
            return { off: Math.abs(mid - document.documentElement.clientWidth / 2), under: top >= r.bottom, centered: Math.abs(parseFloat(s.left) - b.clientWidth / 2) < 1, foot: innerHeight - (top + parseFloat(s.height)), side: logo.left }; });
          ok(f.off < 1 && f.under && f.centered && f.foot >= f.side, w + 'x' + h + ': the retake and its name are centered, with room under them: ' + JSON.stringify(f)); }
        await a.setViewportSize({ width: 390, height: 844 });
        ok(sym.nm === 'Take it again' && !sym.text && sym.w >= 44 && sym.h >= 44 && sym.tip.includes('Take it again') && sym.side <= 0, 'a finished person has a retake, one symbol with its name: ' + JSON.stringify(sym));
        if (process.env.SHOTS) { await a.screenshot({ path: process.env.SHOTS + '/retake-390.png' }); await a.setViewportSize({ width: 1440, height: 900 }); await a.screenshot({ path: process.env.SHOTS + '/retake-1440.png' }); }
        /* reaching the ending packs the finished answers again, so what waits is read now */
        await a.waitForFunction(() => document.getElementById('qz3-account').getAttribute('data-ready') === '1');
        const kept1 = await a.evaluate(() => localStorage.getItem('atuned_quiz_waiting_v1'));
        await Promise.all([a.waitForNavigation({ waitUntil: 'load' }), a.click('#qz3-again')]);
        const two = await a.evaluate(() => ({ on: window.QZ3.state.on, n: window.QZ3.state.reads.length, wait: localStorage.getItem('atuned_quiz_waiting_v1') }));
        ok(two.on === 'open' && two.n === 0 && two.wait === kept1, 'it starts over, and the finished answers still wait: ' + JSON.stringify([two.on, two.n, two.wait === kept1]));
        /* the new run, all but its last answer, then the last */
        await a.evaluate(s => { const o = JSON.parse(s); o.reads = o.reads.filter(r => !r.sup); o.reads.pop(); o.reads.forEach(r => { r.v = (r.v + 1) % 11; }); o.v = o.reads.map(r => r.v); localStorage.setItem('atuned_quiz_session_v3', JSON.stringify(o)); }, store.atuned_quiz_session_v3);
        await a.reload({ waitUntil: 'load' }); await a.click('#qz3-ready');
        await a.waitForFunction(() => window.QZ3.state.on === 'ask' && !window.QZ3.state.beating && !window.QZ3.state.showing, null, { timeout: 20000 });
        ok(await a.evaluate(() => localStorage.getItem('atuned_quiz_waiting_v1')) === kept1, 'and they still wait with one answer to go');
        await a.click('.qz3-n >> text="4"');
        await a.waitForFunction(h => localStorage.getItem('atuned_quiz_waiting_v1') !== h, kept1, { timeout: 20000 }).catch(() => {});
        const done = await a.evaluate(() => ({ on: window.QZ3.state.on, wait: localStorage.getItem('atuned_quiz_waiting_v1') }));
        ok(done.on === 'end' && done.wait !== kept1, 'the new run replaces them when it finishes');
        ok(!errs.length, 'no page error on the way: ' + errs.join()); await q.close(); }
      const bytes = E.linkUnwrap(hash), rec = JSON.parse(require('zlib').gunzipSync(Buffer.from(bytes)).toString('utf8'));
      const vr2 = E.validateProfile(rec);
      ok(vr2.ok && vr2.profile.intake.reads.length === 42, 'the record in the link passes the boundary with 42 readings: ' + JSON.stringify(vr2.errs));
      ok(Object.keys(rec.laws || {}).every(k => rec.laws[k] === null), 'the quiz no longer writes p.laws into the record: every law is still empty in the link');
      ok(vr2.ok && E.qzCQ(vr2.profile.intake.reads) === wantCQ && vr2.profile.laws.Truth !== undefined, 'the app side derives the same CQ and the laws from the readings');
    }
    ok(['OPEN_1', 'B_HALF', 'B_ARCH', 'B_EMO'].every(k => said.includes(k)), 'the hello and the three part lines came before their questions');
    const leak = names.filter(n => seen.text.some(t => new RegExp('\\b' + n.replace(/-/g, '[- ]') + '\\b').test(t)));
    ok(leak.length === 0, 'no law, feeling or archetype name stands on screen with a question: ' + leak.join(', '));
    { const seenF = await p.evaluate(() => window.__seen), Q = await p.evaluate(() => window.QZ3.order.map((c, i) => [c.it.kind, c.it.nm, window.QZ3.state.v[i]]));
      const off = seenF.filter(s => !(s.own && s.v >= 7 && s.showing && s.line === 'hidden' && s.inCircle));
      ok(off.length === 0, 'a name shows only after its own answer of 7 or more, in her circle, and never beside a question: ' + JSON.stringify(off.slice(0, 3)));
      const shown = [...new Set(seenF.map(s => s.n))].sort().join(), due = Q.filter(x => x[0] === 'A' && x[2] >= 7).map(x => x[1]).sort().join();
      ok(due && shown === due, 'every archetype chosen is named, and no other: ' + shown + ' / ' + due); }
    const reads = end.st.reads.filter(r => !r.sup);
    ok(reads.length === 42 && reads.every(r => r.round === 1 && r.via === 'voice' && r.sup === false), '42 live readings, round 1, said: ' + reads.length);
    let lensOk = true; { const k = { L: 0, A: 0, E: 0 }; E.QZ_ITEMS.forEach(it => { const ln = E.qzLens(it.kind, k[it.kind]++, 1); const i = E.qzAskOrder().indexOf(E.QZ_ITEMS.indexOf(it)), r = reads[i]; if (!r || r.item !== it.id || r.lens !== ln || r.ver !== E.qzVer(it) || r.v !== ((i * 7 + 3) % 11)) lensOk = false; }); }
    ok(lensOk, 'each reading carries its item, the engine\'s lens and version, and the number said');
    const prof = JSON.parse(JSON.stringify(E.saveProfile(E.blankProfile('q3'))));
    prof.intake.reads = end.st.reads; prof.intake.rounds = [new Date().toISOString(), null, null];
    const vr = E.validateProfile(prof); ok(vr.ok, 'the readings pass the boundary of slice A0: ' + JSON.stringify(vr.errs));
    ok(end.store && !/[A-Za-z]{12,}/.test(end.store.replace(/"(?:item|ver|lens|round|v|at|via|sup|mute|tap|reads)"/g, '').replace(/[0-9a-f]{8}/g, '').replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, '')), 'the session on this device holds numbers and ids, no words');
    ok(p.net.length === 0 && p.errs.length === 0, 'no request left the page and no page error: ' + JSON.stringify(p.net.concat(p.errs)));
    await p.ctx.close(); }

  console.log('\n--- an archetype, locked in ---');
  { const before = []; { const k = { L: 0, A: 0, E: 0 }; const all = E.QZ_ITEMS.map(it => ({ it, lens: E.qzLens(it.kind, k[it.kind]++, 1) }));
      E.qzAskOrder().slice(0, 21).forEach(i => before.push({ item: all[i].it.id, ver: E.qzVer(all[i].it), lens: all[i].lens, round: 1, v: 5, at: new Date().toISOString(), via: 'tap', sup: false })); }
    const state = p => p.evaluate(() => { const l = document.querySelector('.qz3-lock'), f = document.querySelector('#qz3-ask .qz3-face').getBoundingClientRect();
      return { n: document.querySelectorAll('.qz3-lock').length, arch: l && l.getAttribute('data-arch'), name: l ? l.querySelector('.qz3-lockname').textContent : '', sym: l ? l.querySelector('.qz3-sym path').getAttribute('d') : '', tr: l ? l.querySelector('.qz3-sym').getAttribute('transform') : '', box: [f.x + scrollX, f.y + scrollY, f.width, f.height].map(Math.round).join(), chimes: window.QZ3.chimes(), line: getComputedStyle(document.getElementById('qz3-line')).visibility, at: window.QZ3.state.at }; });
    const press = async (p, v) => { await settled(p); await p.click('#qz3-nums button:nth-child(' + (v + 1) + ')'); };
    const p = await ears({ pre: before, w: 390 }); await start(p); await settled(p);
    ok((await state(p)).at === 21, 'the walk opens on the first archetype');
    await press(p, 6); let s = await state(p); ok(s.n === 0 && s.chimes === 0 && s.line === 'visible', 'under 7 nothing plays: ' + JSON.stringify(s));
    await settled(p); const home = (await state(p)).box; const nm = await p.evaluate(() => window.QZ3.order[22].it.nm);
    await press(p, 7); await p.waitForTimeout(850); s = await state(p);
    const ic = await p.evaluate(n => ARCH.filter(a => a.nm === n)[0].ic, nm);
    ok(s.n === 1 && s.arch === nm && s.name === nm && s.sym === ic && s.at === 22, '7 or more: the app\'s own symbol and the one word, over the answered question: ' + JSON.stringify([s.arch, s.name, s.at]));
    ok(s.box === home && s.chimes === 1, 'her circle does not move or change size, and it chimes once: ' + s.box + ' / ' + home + ' ' + s.chimes);
    await p.waitForFunction(() => window.QZ3.state.at === 23); s = await state(p); ok(s.name === '' && s.line === 'visible', 'the name is gone before the next question: ' + JSON.stringify([s.name, s.line]));
    await p.waitForFunction(() => !document.querySelector('.qz3-lock'), null, { timeout: 1000 }); s = await state(p); ok(s.n === 0 && s.box === home, 'and nothing is left in the circle');
    ok((await p.evaluate(() => window.SrcFace.answer.state().arch.length)) === 2, 'her ring already holds one mark each, and no second one is added');
    await press(p, 9); await p.waitForTimeout(150); await p.click('#qz3-stop'); s = await state(p); ok(s.n === 0, 'pause cuts it: ' + s.n);
    await p.click('#qz3-resume'); await settled(p);
    await press(p, 9); await p.waitForTimeout(150); await p.click('#qz3-back'); s = await state(p); ok(s.n === 0 && s.line === 'visible', 'back cuts it: ' + JSON.stringify(s));
    await press(p, 9); await p.waitForTimeout(100); await p.evaluate(() => window.__ears.say('no, three')); s = await state(p); ok(s.n === 0 && s.line === 'visible', 'changed to under 7, it goes: ' + s.n);
    await settled(p); const ch = (await state(p)).chimes; await p.click('#qz3-mute'); await press(p, 10); await p.waitForTimeout(850); s = await state(p); ok(s.n === 1 && s.chimes === ch, 'sound off: the picture, no chime: ' + s.chimes + ' ' + ch);
    await p.evaluate(() => window.__ears.say('I want to kill myself')); s = await state(p); ok(s.n === 0 && (await p.evaluate(() => window.QZ3.state.on)) === 'safe', 'the safety stop takes it away');
    ok(p.net.length === 0 && p.errs.length === 0, 'no request and no page error: ' + JSON.stringify(p.net.concat(p.errs))); await p.ctx.close();

    const still = await ears({ pre: before }); await still.emulateMedia({ reducedMotion: 'reduce' }); await start(still); await settled(still);
    await press(still, 9); const a = await state(still); await still.waitForTimeout(500); const b = await state(still);
    ok(a.n === 1 && a.name && a.tr === b.tr && /scale\(1\.0000 1\.0000\)/.test(a.tr) && /rotate\(0\.00\)/.test(a.tr), 'motion off: symbol and name appear still: ' + a.tr + ' / ' + b.tr);
    await still.waitForFunction(() => window.QZ3.state.at === 22 && !document.querySelector('.qz3-lock')); ok(still.errs.length === 0, 'then go'); await still.ctx.close();

    /* motion off: the ending's circle is simply in its place, nothing moving it */
    const last = []; { const k = { L: 0, A: 0, E: 0 }; const all = E.QZ_ITEMS.map(it => ({ it, lens: E.qzLens(it.kind, k[it.kind]++, 1) }));
      E.qzAskOrder().slice(0, 41).forEach(i => last.push({ item: all[i].it.id, ver: E.qzVer(all[i].it), lens: all[i].lens, round: 1, v: 5, at: new Date().toISOString(), via: 'tap', sup: false })); }
    const q = await ears({ pre: last, w: 390 }); await q.emulateMedia({ reducedMotion: 'reduce' }); await start(q); await press(q, 5);
    await q.waitForFunction(() => window.QZ3.state.on === 'end');
    const moving = await q.evaluate(() => document.querySelector('#qz3-end > .qz3-dial').getAnimations().length);
    ok(moving === 0 && q.errs.length === 0, 'motion off: no travel into the ending, ' + moving + ' animations'); await q.ctx.close(); }

  await browser.close();
  console.log('\n===== ' + P + ' passed, ' + F + ' failed =====');
  process.exit(F ? 1 : 0);
})().catch(e => { console.log('  FAIL  ' + (e && e.stack || e)); process.exit(1); });
