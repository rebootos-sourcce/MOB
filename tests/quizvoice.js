/* SHE ASKS OUT LOUD, 26 December. "CQ should be able to talk through the
   question, ask you the question." Her lines for the spoken quiz are recorded
   files beside the page, funnel/voice/<id>.mp3. Held here:

     words    every question of round 1 has a recording, and voice/lines.json
              says the same words as the engine, so a reworded question fails
              until it is recorded again
     order    the opening, the first beat, then the question, one player
     mic      shut while she talks, open after
     press    a number pressed stops her at once and the next one is asked
     off      sound off stops her and is remembered; pause stops her
     file     a line that will not play is passed over and the text stands

   Browser gate: needs NODE_PATH at a playwright install. Run from the repo root. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const E = require(path.resolve(process.env.ENGINE || 'engine.js'));
let P = 0, F = 0; const ok = (c, m) => { if (c) P++; else { F++; console.log('  FAIL  ' + m); } };
/* the first set's recorded lines; the live set's are held in tests/quizset2.js */
const DIST = 'file://' + require('./lib/quizold.js').oldSetPage('quiz-set1-voice.html');
const V = path.resolve(__dirname, '..', 'funnel/voice'), W = JSON.parse(fs.readFileSync(path.join(V, 'lines.json'), 'utf8'));
const QF = E.QZ_FIXED, S = E.QZ_LIGHT_SAY;
const want = { light_flat: S.FLAT, light_mid: S.MID, light_none: S.NONE, account: S.ACCOUNT, invite: S.MORE };
/* 27 December, the owner: a hello before the questions. OPEN and the first
   beat line are gone, five opening lines, three practice answers and six
   reactions are new */
['OPEN_1', 'OPEN_2', 'OPEN_3', 'OPEN_4', 'OPEN_5', 'WARM_LOW', 'WARM_MIDDLE', 'WARM_HIGH', 'REACT_1', 'REACT_2', 'REACT_3', 'REACT_4', 'REACT_5', 'REACT_6', 'OPEN_BACK', 'B_HALF', 'B_ARCH', 'B_EMO', 'ASK_TWO', 'ASK_RANGE', 'ASK_SHORT'].forEach(k => { want[k] = QF[k]; });
{ const k = { L: 0, A: 0, E: 0 }; E.QZ_ITEMS.forEach(it => { const l = E.qzLens(it.kind, k[it.kind]++, 1); want['q_' + it.id + '_' + l] = it.lines[l][0]; }); }
(async () => {
  const wrong = Object.keys(want).filter(id => W[id] !== want[id]);
  ok(wrong.length === 0 && Object.keys(want).length === 68, 'the recorded words are the words on screen: ' + wrong.join(', '));
  const thin = Object.keys(want).filter(id => { try { return fs.statSync(path.join(V, id + '.mp3')).size < (/^REACT_/.test(id) ? 2500 : 4000); /* a reaction is two words, half a second */ } catch (e) { return true; } });
  ok(thin.length === 0, 'every line has its recording: ' + thin.join(', '));
  const b = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  const open = async (bad) => { const c = await b.newContext({ viewport: { width: 390, height: 844 } });
    await c.addInitScript(bad => { const A = window.__a = { made: 0, log: [], cur: null };
      window.Audio = function () { let src = ''; A.made++; Object.defineProperty(this, 'src', { get: () => src, set: v => { src = v; } });
        this.play = () => { A.log.push(src); if (bad) return Promise.reject(new Error('no')); A.cur = this; return Promise.resolve(); }; this.pause = () => { if (A.cur === this) A.cur = null; }; };
      A.end = () => { const x = A.cur; A.cur = null; x && x.onended(); };
      const R = window.__r = { live: null }; window.SpeechRecognition = window.webkitSpeechRecognition = function () { this.start = () => { R.live = this; }; this.abort = () => { if (R.live === this) R.live = null; }; }; }, bad);
    const p = await c.newPage(); p.errs = []; p.net = []; p.on('pageerror', e => p.errs.push(String(e))); p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) p.net.push(r.url()); });
    await p.goto(DIST + '?quiz=3', { waitUntil: 'load' }); return p; };
  const look = p => p.evaluate(() => ({ log: window.__a.log.map(s => s.replace('voice/', '').replace('.mp3', '')), talks: !!window.__a.cur, mic: !!window.__r.live, at: window.QZ3.state.at, answered: window.QZ3.state.v.filter(v => typeof v === 'number').length + window.QZ3.state.reads.length, on: window.QZ3.state.on, muted: window.QZ3.state.mute, sound: !document.getElementById('qz3-mute').hidden }));
  const calm = p => p.waitForFunction(() => { const s = window.QZ3.state; return s.on === 'ask' && !s.beating && !s.showing; }, null, { timeout: 15000 });
  { const p = await open(); ok((await look(p)).log.length === 0, 'silent until Ready is pressed');
    const ids = await p.evaluate(() => window.QZ3.order.slice(0, 4).map(c => 'q_' + c.it.id + '_' + c.lens));
    await p.click('#qz3-ready'); let s = await look(p); ok(s.talks && !s.mic && s.log.join() === 'OPEN_1', 'Ready starts her, the microphone shut: ' + JSON.stringify(s));
    const heard = id => p.waitForFunction(id => window.__a.log[window.__a.log.length - 1] === 'voice/' + id + '.mp3', id, { timeout: 8000 });
    const shown = () => p.evaluate(() => document.getElementById('qz3-line').textContent);
    const nums = () => p.evaluate(() => getComputedStyle(document.getElementById('qz3-nums')).visibility);
    ok(await shown() === QF.OPEN_1 && await nums() === 'hidden', 'the hello stands alone, no numbers yet');
    await p.evaluate(() => __a.end()); await heard('OPEN_2'); ok(await shown() === QF.OPEN_2, 'the next line eases in when she finishes');
    await p.click('#qz3-next'); await heard('OPEN_3'); await p.waitForTimeout(450); ok(await shown() === QF.OPEN_3 && await nums() === 'visible', 'a press moves on, and the numbers come as she explains them');
    await p.click('#qz3-next'); await heard('OPEN_4');
    await p.click('#qz3-nums button:nth-child(3)'); await heard('WARM_LOW'); s = await look(p);
    ok(await shown() === QF.WARM_LOW && s.answered === 0, 'the practice number gets her answer and is never kept: ' + JSON.stringify(s));
    await p.evaluate(() => __a.end()); await heard('OPEN_5'); await p.evaluate(() => __a.end()); await heard(ids[0]);
    s = await look(p); ok(s.at === 0 && s.talks && !s.mic && s.answered === 0 && !s.log.includes('B_LAWS'), 'then question one, with nothing between: ' + s.log);
    await calm(p); await p.evaluate(() => __a.end()); s = await look(p); ok(!s.talks && s.mic, 'she finishes and the microphone opens');
    await p.click('#qz3-nums button:nth-child(8)'); await p.waitForFunction(() => window.QZ3.state.at === 1); await calm(p);
    s = await look(p); ok(s.talks && !s.mic && s.log[s.log.length - 1] === ids[1], 'the next question is asked by itself: ' + s.log);
    await p.click('#qz3-nums button:nth-child(3)'); s = await look(p); ok(!s.talks, 'a number pressed stops her at once');
    await p.waitForFunction(() => window.QZ3.state.at === 2); await calm(p); s = await look(p); ok(s.log[s.log.length - 1] === ids[2] && s.log[s.log.length - 2] === ids[1], 'and only the next question follows: ' + s.log);
    await p.click('#qz3-stop'); s = await look(p); ok(!s.talks && !s.mic && s.on === 'pause', 'pause stops her');
    await p.click('#qz3-resume'); await calm(p); ok((await look(p)).talks, 'continue asks again');
    await p.click('#qz3-mute'); s = await look(p); ok(!s.talks && s.mic && s.muted && s.sound, 'sound off stops her and she still listens: ' + JSON.stringify(s)); const n = s.log.length;
    await p.click('#qz3-nums button:nth-child(5)'); await p.waitForFunction(() => window.QZ3.state.at === 3); await calm(p); ok((await look(p)).log.length === n, 'and stays off');
    await p.click('#qz3-mute'); s = await look(p); ok(s.talks && s.log[n] === ids[3], 'sound on asks the question standing there');
    ok(p.errs.length === 0 && p.net.length === 0, 'no page error, and nothing leaves the page: ' + p.errs.concat(p.net)); await p.context().close(); }
  { const p = await open(true); await p.click('#qz3-ready'); for (let i = 0; i < 6; i++) { if (await p.evaluate(() => !!document.querySelector('#qz3-ask.qz3-hello'))) await p.click('#qz3-nums button:nth-child(5)', { force: true }).catch(() => {}); if (await p.isVisible('#qz3-next')) await p.click('#qz3-next'); } await calm(p); await p.waitForTimeout(100); const s = await look(p);
    ok(!s.talks && s.mic && (await p.textContent('#qz3-line')).length > 20 && p.errs.length === 0, 'lines that will not play are passed over, and the question stands: ' + JSON.stringify(s)); await p.context().close(); }
  await b.close(); console.log('\n===== ' + P + ' passed, ' + F + ' failed ====='); process.exit(F ? 1 : 0);
})().catch(e => { console.log('  FAIL  ' + (e && e.stack || e)); process.exit(1); });
