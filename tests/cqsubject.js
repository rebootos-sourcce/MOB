/* A REPLY NAMES ITS SUBJECT, 27 December (the owner: "took care of what?"). Real shaped turns, messy speech
   included, typed into the built page with the written reply off: each reply must name one thing they told. */
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const TURNS = require('./data/cqsubject-turns.json');
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const cx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await cx.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  const { FULL_SIGHT, LCOL_SEED } = require('./seed.js'); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(FILE); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 });
  const fresh = () => p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {}
      loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'w' + Math.random().toString(36).slice(2, 8); o.name = 'Reader'; o.story = { text: '', entries: [] }; PROFILES.push(o);
      CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; SRC_CHAT = []; srcFresh(); HUB.armed = null; setTab(TAB.STORY); render(); });
  const turn = async t => {
    if (!(await p.isVisible('#hubline').catch(() => false))) { await p.click('#stkey').catch(() => {}); await p.waitForTimeout(250); }
    await p.fill('#hubline', t); await p.press('#hubline', 'Enter'); await p.waitForTimeout(150);
    await p.waitForFunction(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return r && !r.mp && !r.mStartup; }, null, { timeout: 8000 }).catch(() => {});
    return p.evaluate(() => { const x = SRC_CHAT.filter(x => x.w === 'src' && x.q).pop(); return x ? x.q : ''; }); };
  let named = 0, miss = [], broken = [];
  for (let i = 0; i < TURNS.length; i++) {
    await fresh(); const r = await turn(TURNS[i]);
    /* named: one word of substance from the turn is in the reply */
    const small = /^(?:i|my|me|you|your|the|a|and|he|she|they|it|that|this|was|is|are|to|of|on|at|in|for|so|like|just|um|uh|mean|know|again|today|when|what|did|didn't|got|get|i've|i'm|yeah)$/;
    const stems = s => s.toLowerCase().replace(/’/g, "'").replace(/[^a-z' ]+/g, ' ').split(' ').filter(w => w.length > 2 && !small.test(w)).map(w => w.replace(/(?:ing|ed|es|s)$/, '').replace(/([b-df-hj-np-tv-z])\1$/, '$1'));
    if (stems(r).some(w => stems(TURNS[i]).includes(w))) named++; else miss.push(TURNS[i] + ' -> ' + r);
    if (/\byou (?:am|was)\b|\.\.|\bwhen (?:no|yes)\b|\b(\w+) \1\b|\bi (?:am|was|said|did)\b/.test(r)) broken.push(r);
    if (process.env.SHOW) console.log(JSON.stringify([TURNS[i], r]));
  }
  console.log('named ' + named + ' of ' + TURNS.length); miss.forEach(m => console.log('  no subject: ' + m));
  let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? '  ok    ' : '  FAIL  ') + m); };
  ok(named >= Math.ceil(TURNS.length * 0.9), 'a reply names its subject, nine in ten or better: ' + named + ' of ' + TURNS.length);
  for (const v of ['I\u2019m such an idiot.', 'I am a failure', 'I hate myself for saying yes']) {
    const s = await p.evaluate(t => cqSubject(t), v); ok(!s, 'a verdict on themselves is never the subject said back: ' + JSON.stringify([v, s])); }
  /* the release says what was let go */
  const let1 = await p.evaluate(() => { CURP.story.entries = [{ t: 7, text: 'I say yes to everything and I am worn out' }]; return ['You let go of ' + hubLetGo({ entry: 7, addr: [] }) + '.', cqLetGo('My boss shouted at me')]; });
  ok(let1[0] === 'You let go of saying yes to everything.' && let1[1] === '', 'a release names what was let go: ' + JSON.stringify(let1));
  const pc = await p.evaluate(() => ['My sister borrowed money again and I said yes', 'Every time she asks I just cave'].map(t => cqCompose(t, false, [], 0)));
  ok(/said yes/.test(pc[0]) && !/borrow/.test(pc[0]), 'the point is what they did, not the first clause: ' + pc[0]);
  ok(/Every time she asks, you cave\./.test(pc[1]), 'the comma: ' + pc[1]);
  /* the four he still saw clipped on the live build, 27 December: each is a whole sentence with "you" in it */
  const seen = [['I sat there and smiled.', 'You sat there and smiled.'],
    ['I am scared she will stop talking to me', 'You are scared she will stop talking to you.'],
    ['Every time she asks I just cave', 'Every time she asks, you cave.'],
    ['My boss gave my work to somebody else.', 'Your boss gave your work to somebody else.']];
  for (const [said, want] of seen) { const line = await p.evaluate(t => cqCompose(t, false, [], 0, []), said);
    ok(line.includes(want) && !/Did I hear that right/.test(line), 'a whole sentence, never a clipped one: ' + JSON.stringify([said, line])); }
  /* three talks of five turns: no opener or question twice together, no question twice at all, never a turn read back whole */
  const TALKS = require('./data/cqsubject-talks.json');
  for (let k = 0; k < TALKS.length; k++) {
    await fresh(); const said = [];
    for (const t of TALKS[k]) { said.push(await turn(t)); if (process.env.SHOW) console.log('TALK' + k, JSON.stringify([t, said[said.length - 1]])); }
    const first = said.map(x => x.split(/(?<=[.?!])\s/)[0]), qs = said.map(x => (x.match(/[^.!?]+\?/g) || ['']).pop().trim()).filter(Boolean);
    ok(said.every((x, i) => !i || (first[i] !== first[i - 1])), 'talk ' + k + ', no two turns open alike: ' + JSON.stringify(first));
    ok(new Set(qs).size === qs.length, 'talk ' + k + ', no question twice: ' + JSON.stringify(qs));
    const flat = s => s.toLowerCase().replace(/[^a-z ]+/g, '').trim();
    ok(said.every((x, i) => /right\?/.test(x) || !flat(x).includes(flat(TALKS[k][i]))), 'talk ' + k + ', never the turn read back whole');
  }
  ok(!broken.length, 'no broken sentence: ' + JSON.stringify(broken.slice(0, 5)));
  ok(!errs.length, 'no page error ' + errs.slice(0, 2));
  console.log('===== ' + pass + ' passed, ' + fail + ' failed ====='); await b.close(); process.exit(fail ? 1 : 0);
})();
