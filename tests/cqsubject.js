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
  let named = 0, miss = [], broken = [];
  for (let i = 0; i < TURNS.length; i++) {
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); try { tutClose('used'); } catch (e) {}
      loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'w' + Math.random().toString(36).slice(2, 8); o.name = 'Reader'; o.story = { text: '', entries: [] }; PROFILES.push(o);
      CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; SRC_CHAT = []; srcFresh(); HUB.armed = null; setTab(TAB.STORY); render(); });
    if (!(await p.isVisible('#hubline').catch(() => false))) { await p.click('#stkey').catch(() => {}); await p.waitForTimeout(250); }
    await p.fill('#hubline', TURNS[i]); await p.press('#hubline', 'Enter'); await p.waitForTimeout(150);
    await p.waitForFunction(() => { const r = SRC_CHAT[SRC_CHAT.length - 1]; return r && !r.mp && !r.mStartup; }, null, { timeout: 8000 }).catch(() => {});
    const r = await p.evaluate(() => { const x = SRC_CHAT.filter(x => x.w === 'src' && x.q).pop(); return x ? x.q : ''; });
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
  ok(!broken.length, 'no broken sentence: ' + JSON.stringify(broken.slice(0, 5)));
  ok(!errs.length, 'no page error ' + errs.slice(0, 2));
  console.log('===== ' + pass + ' passed, ' + fail + ' failed ====='); await b.close(); process.exit(fail ? 1 : 0);
})();
