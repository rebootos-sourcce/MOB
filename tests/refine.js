/* ============================================================
   REFINE CQ IS A TALK. node tests/refine.js

   The owner, 26 December: "I want that to be a conversation with CQ ... the
   same thing as the questions when a person goes through the funnel. It's just
   a continuation of that. So CQ asks the question, the user answers. The text
   is in the center panel. Nothing too fancy."

   The voice and the recognizer are stand-ins: nothing here is sent anywhere.
   What is held: one question in the centre and no rows of numbers, the first
   one with no answer, an answer written by the app's own route and still there
   after a reload, a word that is not a number never written, going back, and
   the microphone shut on the way out. And since the same day it is answered
   the quiz's way: zero to ten round SeaQ like a clock, quiet icons under it,
   the microphone listening by itself after the first press.
   ============================================================ */
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || 'source.html') + '?dev=1';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok    ' + m); } else { fail++; console.log('  FAIL  ' + m); } };

async function open(b, w, h) {
  const cx = await b.newContext({ viewport: { width: w, height: h } }), p = await cx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.errs = errs; p.cx = cx;
  await p.route(/^https?:/, r => r.abort());
  await boot(p);
  return p;
}
async function boot(p) {
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.documentElement.getAttribute('data-boot') === 'ok');
  await p.evaluate(() => {
    window.__recs = []; window.__said = [];
    window.SpeechRecognition = window.webkitSpeechRecognition = function () { __recs.push(this); this.start = () => { this.on = true; }; this.stop = this.abort = () => { this.on = false; }; };
    srcVoiceWhyNot = () => '';
    stSrcSpeak = (t, o) => { __said.push(t); setTimeout(() => o && o.onEnd && o.onEnd(true, 'played'), 20); };
    window.__hear = t => { const r = __recs[__recs.length - 1]; const x = [{ transcript: t }]; x.isFinal = true; r.onresult({ resultIndex: 0, results: [x] }); };
    window.__mic = () => __recs.filter(r => r.on).length;
    RQ_SHOW = 150;
    loadP(0); setTab(TAB.INTAKE); AV.sub = 'becoming'; AV.face = 'story'; renderAvatar();
  });
  await p.waitForTimeout(300);
}
const wait = (p, t) => p.waitForTimeout(t || 450);
const tile = async p => { await p.evaluate(() => document.querySelector('#avrail [data-avtile="questions"]').click()); await wait(p); };
const see = p => p.evaluate(() => {
  const h = document.getElementById('avcq'), t = s => { const e = h && h.querySelector(s); return e && !e.closest('[hidden]') ? e.textContent.trim() : ''; };
  const o = iqBodyOrder(), Q = iqList(), A = (CURP.intake || {}).answers || {};
  let first = null; o.forEach(li => [0, 1, 2].forEach(k => { if (first === null && A[li * 3 + k] == null) first = li * 3 + k; }));
  const at = h && h.querySelector('.rq-line').getAttribute('data-a');
  return { on: !!h, q: t('.rq-line'), heard: t('.rq-heard'), say: t('.rq-say'), at: at === null || at === undefined ? null : +at, first,
    firstQ: first === null ? '' : Q[first].q, secondQ: Q[o[0] * 3 + 1].q, a0: o[0] * 3, a1: o[0] * 3 + 1, a2: o[0] * 3 + 2,
    A: Object.assign({}, A), n: Object.values(A).filter(x => x != null).length, mic: __mic(), said: __said.slice(), face: !!(h && h.querySelector('.rq-face canvas')) };
});
const tap = async (p, v) => { await p.click('#avcq .rq-n[data-v="' + v + '"]'); await wait(p, 500); };
/* the dial and every press on the talk, measured where they are drawn */
const layout = p => p.evaluate(() => {
  const h = document.getElementById('avcq'), box = e => e.getBoundingClientRect(), d = box(h.querySelector('.rq-dial')), f = box(h.querySelector('.rq-face'));
  const n = [...h.querySelectorAll('.rq-n')].map(e => { const r = box(e); return { v: +e.textContent, x: r.x + r.width / 2 - (d.x + d.width / 2), y: r.y + r.height / 2 - (d.y + d.height / 2), l: r.left, r: r.right, w: Math.min(r.width, r.height) }; });
  let gap = 1e9; n.forEach((a, i) => n.forEach((b, j) => { if (j > i) gap = Math.min(gap, Math.hypot(a.x - b.x, a.y - b.y)); }));
  const seen = [...h.querySelectorAll('button')].filter(e => e.offsetHeight);
  return { dial: [d.x, d.y, d.width, d.height].map(Math.round).join(), n, gap, inside: n.every(a => Math.hypot(a.x, a.y) > f.width / 2 + a.w / 2),
    small: seen.filter(e => box(e).width < 44 || box(e).height < 44).length, words: seen.filter(e => !e.classList.contains('rq-n')).map(e => e.textContent.trim()).filter(Boolean),
    tips: [...h.querySelectorAll('.rq-ic')].every(e => e.getAttribute('data-tip') && e.getAttribute('aria-label')),
    ends: [h.querySelector('.rq-lo').textContent, h.querySelector('.rq-hi').textContent].join(), priv: h.querySelector('.rq-privacy').textContent, text: h.innerText }; });
const hear = async (p, t) => { await p.evaluate(t => __hear(t), t); await wait(p, 500); };

(async () => {
  const b = await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});

  console.log('\n=== one question in the centre ===');
  let p = await open(b, 1440, 900);
  await tile(p);
  let s = await see(p);
  const shape = await p.evaluate(() => {
    const h = document.getElementById('avcq'), r = h.getBoundingClientRect(), st = document.getElementById('stage').getBoundingClientRect();
    return { rows: [...document.querySelectorAll('.iq-n,.iq-sl,[data-ixb]')].filter(e => e.offsetHeight).length, iq: document.getElementById('iqbody').offsetHeight,
      fig: !!document.getElementById('avfig') && document.getElementById('avfig').offsetHeight > 0, pop: !!document.getElementById('avpop'),
      mid: Math.abs((r.x + r.width / 2) - (st.x + st.width / 2)), wide: r.width / st.width, box: !!h.querySelector('input') };
  });
  ok(s.on && s.q && s.at === s.first && s.q === s.firstQ, 'the first question with no answer stands as text: ' + s.q);
  ok(shape.rows === 0 && shape.iq === 0 && !shape.pop && !shape.fig, 'no rows of numbers, no pop-up, the figure stands down, ' + JSON.stringify(shape));
  ok(shape.mid <= 2 && shape.wide >= 0.98, 'it is the center panel, ' + JSON.stringify([shape.mid, shape.wide]));
  ok(s.face, 'SeaQ’s face stands over the question');
  let L = await layout(p);
  const at = v => L.n.find(a => a.v === v);
  ok(L.n.length === 11 && at(0).x < 0 && at(0).y > 0 && at(10).x > 0 && at(10).y > 0 && Math.abs(at(5).x) < 2 && at(5).y < 0 && L.inside, 'zero to ten stand round the circle like a clock, five at the top');
  ok(Math.abs(at(3).x + at(7).x) < 2 && Math.abs(at(3).y - at(7).y) < 2 && Math.abs(at(0).y - at(10).y) < 2 && L.gap >= 56, 'evenly, both sides alike, with room between, ' + Math.round(L.gap));
  ok(L.ends === 'Never,Always' && !/Zero is never/.test(L.text), 'the two ends say Never and Always, and no scale sentence');
  ok(!shape.box && L.small === 0, 'no number box, and every press is 44');
  ok(!L.words.length && L.tips, 'the presses under it are quiet icons with their meaning on hover and tap, ' + JSON.stringify(L.words));
  ok(!/All questions|In your own words/.test(L.text), 'the two other ways in are folded away');
  /* the sentence is true both ways: it names our server and ElevenLabs only where the sound goes there */
  const both = await p.evaluate(() => { const say = () => { rqPaint(); return [rqSends(), document.querySelector('.rq-privacy').textContent]; }, was = [earsOn, earsMime, srcVoiceWhyNot];
    earsOn = () => true; earsMime = () => 'audio/webm'; srcVoiceWhyNot = () => ''; const on = say(); earsOn = () => false; const off = say(); [earsOn, earsMime, srcVoiceWhyNot] = was; rqPaint(); return { on, off }; });
  ok(!!L.priv && both.on[0] && /our server to ElevenLabs/.test(both.on[1]) && /only your number/.test(both.on[1]) && !both.off[0] && /company that makes it/.test(both.off[1]) && !/ElevenLabs/.test(both.off[1]),
    'the microphone sentence stands before the first press, and names who hears it: ' + JSON.stringify(both));
  ok(s.said.length === 1 && s.said[0] === s.q, 'SeaQ says the question once, ' + JSON.stringify(s.said));
  ok(s.mic === 0, 'and no microphone opens before the first press');

  console.log('\n=== a press ===');
  const q1 = s.q, dial = L.dial;
  await p.click('#avcq .rq-n[data-v="7"]');
  ok(await p.evaluate(() => document.querySelector('#avcq .rq-n[aria-pressed="true"]').textContent) === '7', 'the number pressed stays lit for a moment');
  await wait(p, 600);
  s = await see(p); L = await layout(p);
  ok(s.A[s.a0] === 7 && s.n === 1, 'seven is written by the app’s own route, ' + JSON.stringify(s.A));
  ok(s.q === s.secondQ && s.q !== q1 && s.heard === '', 'and the next question comes by itself');
  ok(s.mic === 1 && s.say === 'Listening.', 'and from that press it listens by itself, ' + JSON.stringify([s.mic, s.say]));
  ok(L.priv === '', 'the microphone sentence is not said again');
  ok(L.dial === dial, 'the circle has not moved or changed size, ' + JSON.stringify([dial, L.dial]));
  await p.focus('#avcq .rq-n[data-v="4"]'); await p.keyboard.press('Enter'); await wait(p, 600);
  ok(await p.evaluate(() => CURP.intake.answers[iqBodyOrder()[0] * 3 + 1] === 4 && document.activeElement.getAttribute('data-v') === '4'), 'the keyboard presses a number too, and stays on the dial');
  await p.click('#avcq [data-rq="back"]'); await wait(p); await p.click('#avcq [data-rq="back"]'); await wait(p);
  await p.evaluate(() => { delete CURP.intake.answers[iqBodyOrder()[0] * 3 + 1]; RQ.revisit = false; rqGo(iqBodyOrder()[0] * 3 + 1); });
  await wait(p);

  console.log('\n=== out loud ===');
  s = await see(p);
  ok(s.mic === 1 && s.say === 'Listening.', 'the microphone is still open on the next one, ' + JSON.stringify([s.mic, s.say]));
  await hear(p, 'um, about eight');
  s = await see(p);
  ok(s.A[s.a1] === 8 && s.at === s.a2, 'a spoken number is written and it moves on, ' + JSON.stringify(s.A));
  const q3 = s.q;
  await hear(p, 'that one stung');
  s = await see(p);
  ok(s.n === 2 && s.q === q3 && s.say === 'Just the number is fine.', 'words that are not a number are asked once more, never guessed, ' + JSON.stringify([s.n, s.say]));
  await hear(p, 'seven or eight');
  s = await see(p);
  ok(s.n === 2 && s.at !== s.a2 && s.say === 'Leaving that one for now.', 'and the second time it is left open and the next is asked, ' + JSON.stringify([s.n, s.at, s.say]));
  ok(s.A[s.a2] == null, 'with nothing written for it');

  console.log('\n=== going back ===');
  await hear(p, 'go back');
  s = await see(p);
  ok(s.at === s.a2, 'go back returns to the one left open');
  await p.click('#avcq [data-rq="back"]'); await wait(p);
  s = await see(p);
  ok(s.at === s.a1 && s.heard === '8', 'and back again shows the answer held, ' + JSON.stringify([s.at, s.heard]));
  await hear(p, 'no, three');
  s = await see(p);
  ok(s.A[s.a1] === 3 && s.at === s.a2, 'a changed answer is written and it goes on from there, ' + JSON.stringify(s.A));

  console.log('\n=== stopping and coming back ===');
  await p.click('#avcq [data-rq="done"]'); await wait(p);
  s = await see(p);
  ok(!s.on && s.mic === 0, 'Done for now shuts the talk and the microphone, ' + JSON.stringify([s.on, s.mic]));
  ok(await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-avtile') === 'questions'), 'and the keyboard is on the tile that opens it');
  await tile(p); s = await see(p);
  ok(s.on && s.at === s.a2, 'opening it again carries on from the first not answered');
  /* the pointer rests where an icon was, and its tip would take the first Escape */
  await p.mouse.move(5, 5); await wait(p);
  await p.keyboard.press('Escape'); await wait(p);
  ok(!(await see(p)).on, 'Escape closes it');
  await boot(p); await tile(p); s = await see(p);
  ok(s.A[s.a0] === 7 && s.A[s.a1] === 3 && s.at === s.a2, 'after a reload the answers are there and it carries on, ' + JSON.stringify([s.A, s.at]));
  await p.click('#avcq [data-rq="mic"]'); await wait(p);
  await p.evaluate(() => setTab(TAB.STORY)); await wait(p);
  ok((await see(p)).mic === 0, 'leaving the page shuts the microphone');

  console.log('\n=== a hard sentence ===');
  await p.evaluate(() => { setTab(TAB.INTAKE); AV.face = 'story'; renderAvatar(); }); await tile(p);
  await p.click('#avcq [data-rq="mic"]'); await wait(p);
  const before = (await see(p)).n;
  await hear(p, 'I want to kill myself');
  const c = await p.evaluate(() => ({ crisis: CRISIS.open, mic: __mic() }));
  ok(c.crisis && c.mic === 0 && (await see(p)).n === before, 'it stops, the help panel opens and nothing is written, ' + JSON.stringify(c));
  await p.evaluate(() => crisisShut());

  console.log('\n=== the other ways in, and the end ===');
  await p.evaluate(() => { iqAnswer(CURP, iqBodyOrder()[1] * 3, 5); iqApply(CURP); AV.face = 'story'; renderAvatar(); }); await tile(p);
  s = await see(p);
  ok(s.at === s.first, 'one answered somewhere else is not asked again');
  await p.click('#avcq [data-rq="more"]'); await wait(p);
  ok(await p.evaluate(() => [...document.querySelectorAll('#avcq .rq-a')].filter(e => e.offsetHeight >= 44).length) === 2, 'one quiet press unfolds the two other ways in');
  await p.click('#avcq [data-avqopen]'); await wait(p);
  ok(await p.evaluate(() => !!document.getElementById('avpop')), 'In your own words opens the written question');
  await p.keyboard.press('Escape'); await wait(p);
  ok(await p.evaluate(() => !document.getElementById('avpop') && !!document.getElementById('avcq')), 'and Escape shuts it and leaves the talk open');
  await p.click('#avcq [data-rq="all"]'); await wait(p, 700);
  ok(await p.evaluate(() => S.tab === TAB.QUESTIONS && document.getElementById('iqbody').offsetHeight > 0), 'All questions opens the Intake page, where any answer can be changed');
  await p.evaluate(() => { for (let i = 0; i < 63; i++) if (CURP.intake.answers[i] == null) iqAnswer(CURP, i, 6); iqApply(CURP); pSave(); setTab(TAB.INTAKE); AV.face = 'story'; renderAvatar(); __said.length = 0; });
  await tile(p); s = await see(p);
  ok(s.q === 'That is every question.' && s.n === 63 && s.said.length === 0, 'with every one answered it says so, ' + JSON.stringify([s.q, s.n]));
  await p.click('#avcq [data-rq="back"]'); await wait(p);
  s = await see(p);
  ok(s.at !== null && s.heard !== '', 'and they can still be gone back over, ' + JSON.stringify([s.at, s.heard]));
  await p.evaluate(() => { CURP.ui = CURP.ui || {}; CURP.ui.voice = false; __said.length = 0; rqLeave(); AV.face = 'story'; renderAvatar(); });
  await tile(p);
  await p.click('#avcq [data-rq="back"]'); await wait(p);
  ok((await see(p)).said.length === 0 && await p.evaluate(() => !document.querySelector('#avcq [data-rq="voice"]').offsetHeight), 'with the app’s voice off SeaQ reads nothing aloud');
  ok(p.errs.length === 0, 'no page error, ' + p.errs.join(' | '));
  await p.cx.close();

  console.log('\n=== three of them on a ritual ===');
  p = await open(b, 1440, 900);
  /* her own record, not a worked example, with every question answered */
  await p.evaluate(() => { const o = JSON.parse(JSON.stringify(CURP)); o.id = 'rqown'; o.name = 'Zofia'; delete o.ex; delete o.example; delete o.showonly; o.rituals = [];
    PROFILES.push(o); CURP = o; loadProfile(CURP); S.who = 0;
    for (let i = 0; i < 63; i++) iqAnswer(CURP, i, i < 3 ? 2 : 6); iqApply(CURP); pSave(); setTab(TAB.INTAKE); AV.face = 'story'; renderAvatar(); });
  await tile(p);
  await p.click('#avcq [data-rq="ritual"]'); await wait(p, 600);
  const plan = () => p.evaluate(() => ritPlans().filter(x => x.steps.join() === 'refine').map(x => x.on && x.on.length));
  ok(JSON.stringify(await plan()) === '[1]' && (await see(p)).say === 'On your rituals, once a week.', 'the end offers it as a ritual, one day a week, ' + JSON.stringify([await plan(), (await see(p)).say]));
  await p.click('#avcq [data-rq="ritual"]'); await wait(p);
  ok((await plan()).length === 1 && (await see(p)).say === 'Already on your rituals.', 'and pressing again adds no second one');
  await boot(p);
  const kept = await p.evaluate(() => { const i = PROFILES.findIndex(x => x.id === 'rqown'); if (i < 0) return null; CURP = PROFILES[i]; loadProfile(CURP); S.who = 0; setTab(TAB.RITUAL); render();
    return ritPlans().filter(x => x.steps.join() === 'refine').length; });
  await wait(p, 600);
  ok(kept === 1, 'it is on the record after a reload, ' + kept);
  ok(await p.evaluate(() => !!document.querySelector('[data-act="r9-refine"]')), 'the ritual page carries the press to answer three');
  await p.click('[data-act="r9-refine"]'); await wait(p, 700);
  s = await see(p);
  const three = await p.evaluate(() => RQ.set && RQ.set.slice());
  ok(s.on && three && three.length === 3 && s.at === three[0] && three.every(a => s.A[a] === 2) && s.heard === '2',
    'it opens the talk on three of the lowest, showing the answer held, ' + JSON.stringify([three, s.at, s.heard]));
  for (const v of [4, 5, 6]) await tap(p, v);
  s = await see(p);
  ok(s.q === 'That is your three.' && three.every((a, i) => s.A[a] === 4 + i), 'three answers are written and it stops at three, ' + JSON.stringify([s.q, three.map(a => s.A[a])]));
  await p.click('#avcq [data-rq="done"]'); await wait(p, 600);
  ok(await p.evaluate(() => S.tab === TAB.RITUAL), 'Done goes back to the ritual');
  ok(p.errs.length === 0, 'no page error, ' + p.errs.join(' | '));
  await p.cx.close();

  console.log('\n=== on a phone ===');
  p = await open(b, 390, 844);
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await tile(p);
  const m = await p.evaluate(() => {
    const h = document.getElementById('avcq'), l = h.querySelector('.rq-line').getBoundingClientRect(), k = h.querySelector('[data-rq="done"]').getBoundingClientRect();
    return { sw: document.documentElement.scrollWidth, top: h.querySelector('.rq-dial').getBoundingClientRect().top, line: l.bottom, bot: k.bottom, h: innerHeight };
  });
  const P = await layout(p);
  ok(m.sw <= 391, 'no sideways scroll, ' + m.sw);
  ok(m.top >= 0 && m.line <= m.h - 60 && m.bot <= m.h - 60, 'the dial, the question and the icons are on the first screen, ' + JSON.stringify(m));
  ok(P.small === 0, 'every press is 44');
  ok(P.n.every(a => a.l >= 0 && a.r <= 390) && P.gap >= 56 && P.inside, 'every number is on the screen with room between, ' + Math.round(P.gap));
  ok(p.errs.length === 0, 'no page error, ' + p.errs.join(' | '));
  await p.cx.close();

  await b.close();
  console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
