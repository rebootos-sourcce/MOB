#!/usr/bin/env node
/* ============================================================
   LETTING GO OF THE GRIP, 31 December. node tests/grip.js

   His words: "when someone tries to release an addiction from the quick release
   or from the release, it uses that chain as the escalation", and "it should
   use those words as the ladder, but fill in between with the other kind of
   like escalation words."

   EARS     the person's own grip on a named thing is heard; somebody else's, a
            no, a past, an everyday need or want and every line of
            tests/fixtures/cqstories.json start nothing
   LINES    all 200 and the close pass the line check with five things in them
   LADDER   at every dose from 5 to 50, both sides, the five words are said in
            order with their paired truth; a shorter dose splits them
   DOORS    in a real browser at 1440 and 390: said then yes, asked outright,
            the Quick box and the story's Release, at every size. Nothing runs
            before a yes and nothing is sent

        NODE_PATH=<playwright> node tests/grip.js
   SHOTS=<dir> keeps a picture of the question, a rung and the close.
   ============================================================ */
'use strict';
const path = require('path');
const E = require(path.join(__dirname, '..', 'engine.js'));
const STORIES = require('./fixtures/cqstories.json').lines;
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) { fails.push(m); console.log('  FAIL  ' + m); } };
const g = t => console.log('\n=== ' + t + ' ===');
const RUNGS = [9, 19, 29, 39, 49];
const THINGS = ['sugar', 'drinking', 'my phone', 'gambling', 'it'];
/* the five words by the line that carries each, off the rung lines themselves */
const WORDS = [/addicted/, /dependent/, /crav/, /need/, /want/];
const done = () => { console.log('\ngrip: ' + (n - fails.length) + '/' + n + ' passed'); process.exit(fails.length ? 1 : 0); };

g('the engine is there');
ok(typeof E.gripRead === 'function' && typeof E.gripCard === 'function', 'engine.js exports the ears and the composer');
if (fails.length) done();
const { gripRead, gripIn, gripHint, gripThing, gripCard, gripRung, hubIntent, GRIP_LINES, GRIP_NODE } = E;

g('EARS · their own grip');
[["I'm addicted to sugar", 'sugar', 'say'], ['I am so addicted to my phone.', 'my phone', 'say'], ["I can't stop drinking", 'drinking', 'say'],
 ['I cannot stop checking my phone', 'checking my phone', 'say'], ['I depend on weed', 'weed', 'say'], ['I crave salt', 'salt', 'say'],
 ['I have a gambling addiction', 'gambling', 'say'], ["I'm hooked on vaping and it costs me", 'vaping', 'say'], ["um, I've been dependent on pills since June", 'pills', 'say'],
 ['release my sugar addiction', 'sugar', 'ask'], ['I want to release my addiction to alcohol', 'alcohol', 'ask'], ['quick release my food addiction please', 'food', 'ask'],
 ['release my addiction', 'it', 'ask'], ['can you release my craving for cigarettes', 'cigarettes', 'ask']
].forEach(([t, thing, how]) => { const r = gripRead(t); ok(r && r.thing === thing && r.how === how, 'heard "' + t + '" as ' + thing + ', ' + how + ': ' + JSON.stringify(r));
  const h = hubIntent(t, {}); ok(h && h.intent === 'grip' && h.arg === thing && h.how === how, 'the hub takes "' + t + '": ' + JSON.stringify(h)); });

g('EARS · near misses start nothing');
['my dad was addicted to drink', 'my brother is addicted to sugar', "I'm not addicted to sugar", "I don't crave it", 'I was addicted to smoking',
 "I'm addicted to this song", 'I am hooked on that show', 'I need a nap', 'I want coffee', 'I need to stop', "I can't stop crying", "I can't stop thinking about her",
 'I depend on you to tell me', 'she said I am addicted to my phone', 'am I addicted to sugar?', 'joking, I am addicted to chocolate', 'I used to be hooked on gambling',
 'release the boss thing', 'quick release', 'release my anger', 'my addiction counsellor moved away', 'he has a drinking addiction',
 /* a feeling or a thought is not a habit */
 "I can't stop overthinking", "I can't stop over thinking", "I can't stop worrying", "I can't stop thinking", "I can't stop crying", "I can't stop shaking",
 "I can't stop caring", "I can't stop loving him", "I can't stop feeling this way", "I can't stop ruminating", "I can't stop second guessing", "I'm addicted to overthinking"
].forEach(t => ok(gripRead(t) === null, 'nothing from "' + t + '": ' + JSON.stringify(gripRead(t))));
ok(STORIES.length > 50, 'the story fixture is there: ' + STORIES.length);
STORIES.forEach(t => ok(gripRead(t) === null && gripIn(t) === null, 'a cq story starts none: ' + t));
ok(hubIntent("I'm addicted to sugar", { story: true }) === null, 'inside a story it stays the story');
ok(hubIntent("I'm addicted to sugar", { running: true }) === null, 'and a release already on screen is not interrupted');
ok(gripRead('I want to die, I am addicted to pills') === null && gripIn('I am addicted to pills. I want to kill myself.') === null, 'safety comes first: nothing is read past it');
ok((gripIn('The shop shut. I am addicted to my phone and I hate it.') || {}).thing === 'my phone', 'a story names it in one sentence of many');
ok(gripHint('sugar addiction').thing === 'sugar' && gripHint('my addiction to sugar').thing === 'sugar' && gripHint('the boss thing') === null, 'a release asked about a thing');
ok(gripThing('watching videos of people fixing things all night') === 'it' && gripThing('him') === 'it' && gripThing('  Sugar. ') === 'sugar' && gripThing('a drink lately') === 'drink', 'the thing is short and their word, or it is "it"');

g('LINES · the card, and every line through the check');
ok(['rL', 'rR', 'tL', 'tR'].every(k => GRIP_LINES[k].length === 50) && GRIP_LINES.close.length === 4, 'fifty a side and four to close');
const C = gripCard('sugar');
ok(['Llimit', 'Rlimit', 'Ltruth', 'Rtruth'].every(k => C.lines[k].length === 50 && !C.lines[k].some(x => /\{t\}/.test(x))), 'the card is relwRead\u2019s shape with the thing filled in');
WORDS.forEach((w, i) => ok(w.test(C.lines.Llimit[RUNGS[i]]), 'left rung ' + (i + 1) + ' says its word: ' + C.lines.Llimit[RUNGS[i]].slice(0, 60)));

g('LADDER · all five, in order, at every dose');
let bad = [];
for (let d = 5; d <= 50; d++) for (const side of ['L', 'R']) {
  const s = Array.from({ length: d }, (_, p) => gripRung(p, d, side));
  if (s.length !== d || !s.every((v, i) => !i || v > s[i - 1]) || !RUNGS.every(r => s.includes(r))) bad.push(d + side + ':' + s);
}
ok(!bad.length, 'every dose from 5 to 50 climbs and holds lines 10, 20, 30, 40, 50: ' + bad.slice(0, 3));
ok([0, 1, 2, 3, 4].map(p => gripRung(p, 5, 'L')).join() === RUNGS.join(), 'five passes are the five rungs');
for (let d = 3; d < 5; d++) { const s = new Set(); ['L', 'R'].forEach(x => { for (let p = 0; p < d; p++) s.add(gripRung(p, d, x)); });
  ok(RUNGS.every(r => s.has(r)), 'at a dose of ' + d + ', in a longer release, the two sides together carry all five'); }

(async () => {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
  const SHOTS = process.env.SHOTS || '';
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  async function open(w, h) {
    const cx = await browser.newContext({ viewport: { width: w, height: h } });
    const sent = [];
    await cx.route(/\.workers\.dev\//, r => { if (r.request().method() === 'POST') sent.push(r.request().url() + ' ' + (r.request().postData() || '')); r.fulfill({ status: 404, headers: { 'access-control-allow-origin': '*' }, body: '{}' }); });
    await cx.addInitScript(() => { try { localStorage.setItem('source.session', JSON.stringify({ token: 'test', email: 'someone@example.test', accountId: 'a' })); } catch (e) {} });
    const p = await cx.newPage(); p.errs = []; p.sent = sent; p.cx = cx;
    p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
    await p.waitForTimeout(400);
    /* the observer test stands before a first release (ui/firsttests.js) and is not what this gate reads */
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); ftBefore = () => false;
      REL_WORD_S = 0.0004; REL_GAP_S = 0.001; REL_HEAD_S = 0; REL_FRAME_S = 0; });
    return p;
  }
  /* the run as it stands: what every pass of every lane would say */
  const script = p => p.evaluate(() => ({ plan: RUN.plan.map(k => k.split(':').slice(0, 2).join(':')), dose: RUN.dose, phase: RUN.phase,
    thing: RUN.relw && RUN.relw.thing, lanes: RUN.plan.map((k, i) => Array.from({ length: RUN.dose }, (_, pass) => relStepAt(relAt(i), pass).text)),
    close: relClosing({ said: 1, put: 1, ref: [{ nm: 'Addiction', opp: 'joy' }] }, false), welcome: relWelcome()[0] }));
  const shut = p => p.evaluate(() => { try { relClose(); } catch (e) {} HUB.armed = null; });
  function ladder(s, thing, where) {
    const c = gripCard(thing), keys = s.plan.map(k => k.split(':')[1]);
    ok(s.thing === c.thing && keys.join() === 'Llimit,Rlimit,Ltruth,Rtruth', where + ': the Addiction address, both sides then their truths: ' + s.thing + ' ' + keys);
    ok(s.dose >= 5, where + ': never under five a side: ' + s.dose);
    const whole = s.lanes.every((lane, i) => {
      const want = Array.from({ length: s.dose }, (_, p) => c.lines[keys[i]][gripRung(p, s.dose, keys[i][0])]);
      return lane.every((t, p) => t.endsWith(want[p] + '.')) && RUNGS.every(r => want.includes(c.lines[keys[i]][r]));
    });
    ok(whole, where + ': all five words in order, each with its paired truth: ' + (s.lanes[0] || [])[0]);
    ok(c.close.every(l => s.close.includes(l)) && !s.close.some(l => /reframed/.test(l)), where + ': the impulse closes it: ' + JSON.stringify(s.close));
    ok(!/addict/i.test(s.welcome) && s.welcome === 'You are letting go of the grip ' + c.thing + ' has.', where + ': nobody is called it: ' + s.welcome);
  }
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    g('DOORS · ' + w);
    const p = await open(w, h);
    const shot = async name => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, name + '-' + w + '.png') }); };
    const lines = await p.evaluate(things => { const bad = []; things.forEach(t => { const c = gripCard(t);
      Object.keys(c.lines).forEach(k => c.lines[k].forEach((x, i) => { const tr = /truth/.test(k);
        if (!srcLineOk(relwHeadText(tr, x), { kind: 'card' }) || !srcLineOk(relwPassText(tr, x), { kind: 'card' })) bad.push(t + ' ' + k + ' ' + (i + 1)); }));
      c.close.forEach(x => { if (!srcLineOk(x, { kind: 'card' })) bad.push('close: ' + x); });
      ['Do you want to let go of the grip ' + t + ' has?', 'That\u2019s the grip ' + t + ' has. ' + hubHowLong()].forEach(x => { if (!srcLineOk(x, { kind: 'reading' })) bad.push(x); }); });
      return bad; }, THINGS);
    ok(!lines.length, 'all 200 lines and the close pass the check with five things: ' + lines.length + ' held, ' + lines.slice(0, 4).join(' | '));
    /* an ordinary release that carries the Addiction address says the ladder there, and nowhere else */
    const card = await p.evaluate(id => { relOpen([id]); const s = { grip: !!gripRun(), L: relStepAt(relAt(0), 0).text, want: gripCard('it').lines.Llimit[gripRung(0, RUN.dose, 'L')],
      other: (() => { relClose(); relOpen([1]); const t = relStepAt(relAt(0), 0).text; relClose(); return t; })(), kept: RELEASE_SAY[BY[id].k] }; return s; }, GRIP_NODE);
    ok(!card.grip && card.L.endsWith(card.want + '.') && card.kept === 'I\u2019m addicted to {t}.', 'the Addiction card says these lines and keeps its place in the catalog: ' + JSON.stringify(card));
    ok(!GRIP_LINES.rL.some(l => card.other.includes(l.split('{t}')[0])), 'and another address says its own: ' + card.other);
    await p.evaluate(() => { qpgRun('sugar addiction', null, null); });
    ok(await p.evaluate(() => !!gripRun() && gripRun().thing === 'sugar' && RUN.phase === 'welcome'), 'two words in the Quick box are enough to name it');
    await shut(p);

    /* said, asked, yes, how long, start */
    await p.evaluate(() => setTab(TAB.STORY)); await p.waitForTimeout(300);
    /* the Story screen draws no talk until the keyboard is open, so the question is pictured typed */
    await p.evaluate(() => { HUB.typing = true; HUB.typePid = CURP.id; HUB.draft = "I'm addicted to sugar"; stRender(); hubLineSend(); }); await p.waitForTimeout(800);
    ok(await p.evaluate(() => (HUB.log[HUB.log.length - 1] || {}).line === 'Do you want to let go of the grip sugar has?' && !RUN.open), 'typed on the Story screen, the question is asked');
    await shot('1-question');
    await p.evaluate(() => { HUB.typing = false; HUB.armed = null; stRender(); });
    const say = t => p.evaluate(v => { const took = hubTry(v); return { took, line: (HUB.log[HUB.log.length - 1] || {}).line, kind: HUB.armed && HUB.armed.kind, open: !!RUN.open, phase: RUN.phase }; }, t);
    let r = await say("I'm addicted to sugar");
    ok(r.took && r.line === 'Do you want to let go of the grip sugar has?' && r.kind === 'gripq' && !r.open, 'said, then asked, and nothing starts: ' + JSON.stringify(r));
    r = await say('no');
    ok(r.took && !r.open && !r.kind, 'a no starts nothing: ' + JSON.stringify(r));
    await say("I'm addicted to sugar"); r = await say('yes');
    ok(r.kind === 'count' && !r.open && /grip sugar has\. (?:Shall we take|Same [\d.]+ minutes)/.test(r.line), 'a yes asks how long: ' + r.line);
    r = await say('20');
    ok(r.kind === 'grip' && r.open && r.phase === 'welcome' && /Start\?$/.test(r.line), 'then the welcome, waiting on Start: ' + JSON.stringify(r));
    r = await say('yes');
    ok(r.phase === 'opening' || r.phase === 'run', 'the yes starts it: ' + JSON.stringify(r));
    ladder(await script(p), 'sugar', 'voice and typing at ' + w);
    /* one rung on the card, then the close */
    await p.evaluate(() => { RUN.phase = 'run'; RUN.idx = 0; RUN.pass = RUN.dose - 1; RUN.paused = true; clearTimeout(RUN.timer); relRender(); });
    await p.waitForTimeout(600); await shot('2-rung');
    /* every line, in the row it is drawn in, with a short thing and a long one */
    const tall = await p.evaluate(max => { const e = document.querySelector('.rel-line .rel-tail'), was = e.textContent, out = [];
      ['sugar', 'checking my phone at night'].forEach(t => { const c = gripCard(t); Object.keys(c.lines).forEach(k => c.lines[k].forEach((x, i) => {
        e.textContent = relwPassText(/truth/.test(k), x);
        const rows = Math.round(e.parentElement.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight));
        if (rows > max) out.push(k + ' ' + (i + 1) + ': ' + rows); })); });
      e.textContent = was; return out; }, w > 1000 ? 2 : 4);
    ok(!tall.length, 'every line of both ladders fits ' + (w > 1000 ? 'two rows' : 'four rows') + ' at ' + w + ': ' + tall.slice(0, 4).join(', '));
    const seen = await p.evaluate(() => document.body.innerText);
    ok(seen.indexOf('wanting it, as if the want') >= 0, 'the rung line is drawn on the card');
    ok(await p.evaluate(() => { const b = document.querySelector('.rel-addr .rel-an'); return !!b && b.textContent === 'Letting go of the grip' && b.getBoundingClientRect().height < 30; }), 'under its own name, on one row');
    await p.evaluate(() => { RUN.idx = RUN.plan.length; RUN.pass = 0; RUN.paused = false; relCoolDown(); RUN.cool = 3; RUN.paused = true; clearTimeout(RUN.timer); relRender(); });
    await p.waitForTimeout(600); await shot('3-close');
    ok(await p.evaluate(() => gripCard('sugar').close.every(l => COOLING.includes(l)) && COOLING[RUN.cool] === GRIP_LINES.close[2] && document.body.innerText.indexOf(GRIP_LINES.close[2]) >= 0), 'the close is on the screen after the run');
    ok(await p.evaluate(() => !/\baddiction\b/i.test((document.querySelector('.rel-card') || document.body).innerText)), 'the run never labels the person');
    const after = await p.evaluate(() => ({ last: (HUB.log[HUB.log.length - 1] || {}).line, kept: rcptOf(CURP.id, false).some(r => r.id === RUN.id) }));
    ok(after.kept && !/didn\u2019t save|didn't save|nothing was saved/i.test(String(after.last)), 'the run is kept and SeaQ does not say it was lost: ' + JSON.stringify(after));
    await p.evaluate(() => relRestSkip()); await p.waitForTimeout(400);
    ok(await p.evaluate(() => { const c = document.querySelector('.rel-card').innerText; return c.indexOf('Letting go of the grip') >= 0 && !/addiction/i.test(c) && c.indexOf(GRIP_LINES.close[3]) >= 0; }), 'the results carry the close and the name, and no label');
    await shut(p);

    /* a grip only said, committed on the journal's box, is the entry; a request is taken */
    ok(await p.evaluate(() => { const was = ST_TEXT; ST_TEXT = "I'm addicted to sugar"; const a = hubTypedBox(), kept = ST_TEXT; ST_TEXT = was; return !a && kept === "I'm addicted to sugar"; }), 'the journal keeps the person\u2019s own sentence');

    /* every size, both doors */
    for (const size of [20, 40, 60, 80, 100]) {
      r = await say('release my drinking addiction'); r = await say(String(size) + ' lines');
      ladder(await script(p), 'drinking', 'quick, asked, size ' + size + ' at ' + w);
      await shut(p);
      await p.evaluate(s => { QPG.total = s; qpgRun('I keep craving my phone', null, null); }, size); await p.waitForTimeout(100);
      r = await p.evaluate(() => ({ phase: RUN.phase, go: !!document.getElementById('relbegin') }));
      ok(r.phase === 'welcome' && r.go, 'the Quick box waits on Begin at ' + size + ': ' + JSON.stringify(r));
      ladder(await script(p), 'my phone', 'quick box, size ' + size + ' at ' + w);
      await shut(p);
      await p.evaluate(s => { STV.relTotal = s; gripOpen('gambling', impRelTotal()); }, size);
      ladder(await script(p), 'gambling', 'release, size ' + size + ' at ' + w);
      await shut(p);
    }
    /* the story's own Release button, and no server */
    await p.evaluate(() => { setTab(TAB.REFLECT); STV.relTotal = 100; }); await p.waitForTimeout(300);
    await p.evaluate(() => srcTurnCommit('I am addicted to sugar and I feel ashamed and afraid when the house goes quiet.')); await p.waitForTimeout(900);
    await p.evaluate(() => { const b = document.querySelector('#stapply'); if (b && !b.disabled) b.click(); }); await p.waitForTimeout(600);
    await p.evaluate(() => { setTab(TAB.IMPRINTS); [].slice.call(document.querySelectorAll('#strel [data-rq]')).forEach(b => b.click()); }); await p.waitForTimeout(300);
    const pressed = await p.evaluate(() => { const b = document.getElementById('strun'); if (b && !b.disabled) { b.click(); return true; } return false; });
    await p.waitForTimeout(500);
    r = await p.evaluate(() => ({ grip: !!gripRun(), phase: RUN.phase, ids: (RUN.queue || []).map(x => x.i) }));
    ok(pressed && r.grip && r.phase === 'welcome' && r.ids.join() === String(GRIP_NODE), 'the story\u2019s Release opens the grip ladder and waits on Begin: ' + pressed + ' ' + JSON.stringify(r));
    if (r.grip) ladder(await script(p), 'sugar', 'the story\u2019s Release at ' + w);
    ok(!p.sent.some(u => /release\/write/.test(u)), 'the writer on the server is never asked');
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  await browser.close();
  done();
})().catch(e => { console.log(e); process.exit(1); });
