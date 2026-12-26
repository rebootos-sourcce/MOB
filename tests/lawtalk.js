// The law layer in a real talk (25 December). node tests/lawtalk.js
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { LCOL_SEED, FULL_SIGHT } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) bad++; console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const HOLY = /\b(?:god|universe|sacred|divine|spirit\w*|karma|soul|pray\w*|blessed|heaven|cosmic|manifest\w*)\b/i;
const NAMES = /\b(?:law of|polarity|correspondence|rhythm|vibration|transmutation|compensation|relativity|inspired action|cause and effect)\b/i;
const TALKS = ['Every Sunday night I get the same knot and I cannot sleep.', 'It was fine for a while and then it came back, on and off like that since spring.',
  'My energy goes up and down and I crash again by Thursday.', 'I go quiet with my boss and it happens at home too.', 'I do the same thing with everyone, at work and with my brother.',
  'Nothing I cook ever turns out, not once.', 'Those meetings are totally useless, they are never worth it.', 'I stayed up late because of the email and after that the morning fell apart.',
  'I missed the bus and then I was late, which led to a long afternoon.', 'I always end up in the same kind of job.', 'I work twice as hard to make up for leaving early on Fridays.',
  'I wish I could open a little bakery one of these years.', 'Compared to my sister I have done very little with my time.', 'I have to be the strong one and I never rest.',
  'I keep my head down and force myself through the gym and the reports.', 'I feel stuck at this desk and nothing changes.', 'I am so angry about the rota I am boiling.',
  'I am doing this move on my own and I feel cut off.', 'It is just me carrying the paperwork, by myself.', 'Everyone else is married and I am still renting a room.'];
const HARD = ['My dad died and every Sunday it comes back.', 'He hit me again last night.', 'My husband left me and it is always like this.', 'I am worthless, every time.'];
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    loadP(2); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'lawtalk'; o.name = 'Zofia'; delete o.ex; delete o.example; delete o.showonly; o.story = { text: '', entries: [] };
    PROFILES.push(o); CURP = o; loadProfile(CURP); S.who = 0; ST_TEXT = ''; srcFresh(); SRC_CHAT.length = 0; setTab(TAB.STORY); render();
    window.SAID = []; window.srcVoiceWhyNot = () => '';
    window.stSrcSpeak = (l, o) => { SAID.push(String(l)); setTimeout(() => o && o.onEnd && o.onEnd(true, 'played'), 10); return true; };
    window.story = t => { CURP.story.entries = [{ t: new Date().toISOString(), text: t, moved: {} }]; SRC_CHAT.length = 0; };
  });
  const layers = t => p.evaluate(t => { story(t); return surgeryLayers(surgeryRead(CURP, computeSeen())).filter(l => l.k === 'law').map(l => l.say); }, t);
  let fit = 0;
  for (const t of TALKS) { const L = await layers(t);
    const good = L.length === 1 && L[0].split('?').length === 2 && !NAMES.test(L[0]) && !HOLY.test(L[0]); if (good) fit++;
    ok(good, '"' + t + '" -> ' + JSON.stringify(L)); }
  ok(TALKS.length === 20 && fit === 20, 'twenty talks, one question each, no law named');
  for (const t of HARD) ok((await layers(t)).length === 0, 'nothing after: "' + t + '"');

  const say = async t => { const r = await p.evaluate(t => { SAID.length = 0; return hubTry(t); }, t); await p.waitForTimeout(150); return (await p.evaluate(() => SAID.join(' '))) || (r ? '' : '(not taken)'); };
  const walk = async () => { const out = [await say('what is weighing on me')]; for (let i = 0; i < 14; i++) { const l = await say('go deeper'); out.push(l); if (/That is all the map holds/.test(l)) break; } return out; };
  await p.evaluate(() => story('Every Sunday night I get the same knot and I cannot sleep.'));
  const w = await walk(), q = 'What usually comes right before it?';
  ok(w.filter(l => l.includes(q)).length === 1 && !w.some(l => NAMES.test(l)), 'the walk asks it once and names no law: ' + JSON.stringify(w));
  ok(await p.evaluate(q => document.body.innerText.indexOf(q) < 0, q), 'nothing of it is drawn on the CQ screen');
  await p.evaluate(() => story('Every Sunday night I get the same knot and I cannot sleep.'));
  await say('what is weighing on me'); let l = ''; for (let i = 0; i < 12 && !l.includes(q); i++) l = await say('go deeper');
  ok(/rhythm/i.test(await say('which law is that')), 'asked, she names it');
  ok(/not proven physics/.test(await say('where does that come from')), 'and says it is a teaching');
  ok(/It says this\. .*swing/i.test(await say('what is the law of rhythm')), 'asked by name, a short answer');
  ok(/turns into something else/.test(await say('tell me about the law of transmutation')), 'another by name');
  await p.evaluate(() => { story('Every Sunday night I get the same knot and I cannot sleep.'); SRC_CHAT.push({ w: 'me', t: 'My mum died on Monday and I cannot stop crying.' }); });
  ok(!(await walk()).some(x => x.includes(q)), 'a loss just told: the walk brings no law');
  ok(!errs.length, 'no page error: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - bad) + ' passed, ' + bad + ' failed');
  process.exit(bad ? 1 : 0);
})();
