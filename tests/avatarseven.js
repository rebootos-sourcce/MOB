#!/usr/bin/env node
/* THE AVATAR SETUP, SEVEN TALKS, 2 January (ui/hubavatar.js). node tests/avatarseven.js [outdir]
   Real Chromium, answers typed the way a person types them. Every line SeaQ says is collected; with an outdir the
   two sample talks are written there as captured. */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m, got) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m + (c || got === undefined ? '' : ' ' + JSON.stringify(got))); };

(async () => {
  const B = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(B);
  const cx = await B.newContext({ viewport: { width: 1440, height: 900 } });
  const sent = [];
  /* the voice is handed SeaQ's own line, as it is for every line; the talk and everything else must never get their words */
  await cx.route(/\.workers\.dev\//, r => { if (!/voice\/synthesize/.test(r.request().url())) sent.push(r.request().url() + ' ' + (r.request().postData() || '')); return r.abort(); });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const errs = [];
  const open = async () => {
    const p = await cx.newPage(); p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await p.goto(FILE); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); });
    return p; };
  const blank = p => p.evaluate(() => { const r = blankProfile(); r.name = 'Kit'; pImport(JSON.stringify(r)); setTab(TAB.STORY); render();
    window.__said = []; if (!window.__spied) { window.__spied = 1; const was = window.hubSay; window.hubSay = function (l, k, j) { __said.push(String(l)); return was.apply(this, arguments); }; }
    /* a yes from the section before is not this one's echo */
    HUB.done = null; });
  let LOG = [];
  const line = p => p.evaluate(() => __said[__said.length - 1] || '');
  const press = async p => { const l = await p.evaluate(() => { const l = hubSetAvatar(''); hubSay(l); return l; }); LOG.push(['SeaQ', l]); return l; };
  const say = async (p, t) => { LOG.push(['Them', t]); const took = await p.evaluate(t => { __said.length = 0; return hubTry(t); }, t); await p.waitForTimeout(30);
    const l = await p.evaluate(() => __said.join(' ')); LOG.push(['SeaQ', l]); return l; };
  const av = p => p.evaluate(() => { const a = CURP.avatar || {}; return { d: a.description || '', tags: a.tags || {}, pairs: (a.pairs || []).map(x => [x.seat, x.be, x.notbe]), story: ((CURP.story || {}).entries || []).length, at: hubAvAt() }; });

  console.log('\n=== all seven, a stop after the second, a return ===');
  let p = await open(); await blank(p);
  let l = await press(p); ok(/^Welcome to your avatar setup\. .*Ready to begin\?$/.test(l), 'the first press welcomes and asks if they are ready', l);
  l = await say(p, 'yeah'); ok(/^Picture someone you.ve always wanted to become\./.test(l), 'the opening ask', l);
  l = await say(p, 'Somebody steady. Slow to snap, honest, still makes things, shows up for their people.');
  ok(/Keep .* as who you want to become\?$/.test(l) && (await av(p)).d === '', 'asked before it is kept', l);
  l = await say(p, 'yes'); ok(/^Kept\. First part, home and money\./.test(l) && (await av(p)).d.startsWith('Somebody steady'), 'kept on the yes, and Root begins', l);
  l = await say(p, 'They open them the same day and they don\'t panic.'); ok(/what would someone in the house see\?/.test(l), 'the second question', l);
  l = await say(p, 'A calm dad at the table, not snapping at anybody.'); ok(/^I heard .*calm dad at the table.*Keep those\?$/.test(l), 'their words, shown', l);
  let a = await av(p); ok(!a.tags.Root, 'nothing under the point before the yes', a.tags);
  l = await say(p, 'yep'); ok(/Is snapping the thing you.re leaving\?$/.test(l), 'the other side, as a question', l);
  ok((await av(p)).tags.Root.add.includes('a calm dad at the table'), 'kept under the point', (await av(p)).tags);
  l = await say(p, 'yeah'); ok(/Keep going, or stop here\?$/.test(l), 'the end of a part', l);
  a = await av(p); ok(a.pairs.length === 1 && a.pairs[0][0] === 'Root' && a.pairs[0][2] === 'snapping' && a.story === 0, 'the pair is on the avatar and the journal is untouched', a);
  l = await say(p, 'keep going'); ok(/Next, the things you enjoy\./.test(l), 'on to the next', l);
  await say(p, 'Builds furniture. Cooks on Sundays with music on.'); l = await say(p, 'Loose. Not in a hurry.'); ok(/Keep those\?$/.test(l), 'heard', l);
  l = await say(p, 'yes'); ok(/What.s the opposite of that, for you\?$/.test(l), 'an unknown opposite is asked, never guessed', l);
  l = await say(p, 'wound up, checking my phone'); ok(/Is .wound up, checking my phone. the thing you.re leaving\?$/.test(l), 'and said back', l);
  await say(p, 'yes'); l = await say(p, 'stop here'); ok(/^Okay\. Your place is kept\. We.re two parts in, and work is next\.$/.test(l), 'stop keeps the place', l);
  await p.close(); p = await open(); await p.evaluate(() => { setTab(TAB.STORY); render(); window.__said = []; window.__spied = 1; const was = window.hubSay; window.hubSay = function (l) { __said.push(String(l)); return was.apply(this, arguments); }; });
  ok((await p.evaluate(() => CURP.name)) === 'Kit', 'the next visit is the same person');
  LOG.push(['note', 'the next day']);
  l = await press(p); ok(/^Welcome back to your avatar\. We did home and money and the things you enjoy\. Work is next\. Ready\?$/.test(l), 'welcome back', l);
  l = await say(p, 'sure'); ok(/Now work\./.test(l), 'work', l);
  const rest = [['Finishes it. Says no to the extra stuff.', 'Says so. Doesn\'t hide it.'], ['Present. Asks how you are and waits.', 'That he listens.'], ['Straight, and not loud.', 'My wife.'], ['Sleeps on it. Asks one person he trusts.', 'The worst case in my head.'], ['His kids remembering a house that was easy to be in.', 'Doors open, nobody walking on eggshells.']];
  for (let i = 0; i < rest.length; i++) {
    await say(p, rest[i][0]); l = await say(p, rest[i][1]); ok(/Keep th(?:ose|at)/.test(l), 'part ' + (i + 3) + ' heard', l);
    l = await say(p, i === 3 ? 'keep the first two' : 'yes');
    if (/What.s the opposite|What do you want instead/.test(l)) l = await say(p, ['putting it off', 'only when asked', 'mumbling it later', 'spiralling', 'a tense house'][i]), l = await say(p, 'yes');
    else if (/\?$/.test(l) && !/stop here\?$/.test(l) && !/all seven/.test(l)) l = await say(p, 'yes');
    if (i < rest.length - 1) { ok(/Keep going, or stop here\?$/.test(l), 'part ' + (i + 3) + ' ends', l); l = await say(p, 'go on'); } }
  ok(/That.s all seven\. Your avatar is set up/.test(l), 'all seven, and it says so', l);
  a = await av(p); ok(a.at === 7 && Object.keys(a.tags).length === 7, 'words under all seven points', [a.at, Object.keys(a.tags)]);
  const bounds = await p.evaluate(() => { const e = validateProfile(JSON.parse(JSON.stringify(CURP))); return e && (e.errs || e.errors || (Array.isArray(e) ? e : e.ok === false ? e : [])); }); ok(!bounds || !bounds.length, 'the record passes the boundary', bounds);
  const SEVEN = LOG; LOG = [];

  console.log('\n=== only who they are not ===');
  await blank(p); await p.evaluate(() => { STORE.set(HUB_AV7_KEY, '{}'); HUB.set = null; HUB.armed = null; });
  await press(p); await say(p, 'ready');
  l = await say(p, 'Not like my mom. I don\'t want to yell.'); ok(/Is calm the person you want to become\?$/.test(l), 'the opposite is offered as a question', l);
  await say(p, 'yeah'); await say(p, 'doesn\'t avoid it'); l = await say(p, 'not me hiding in the car'); ok(/as things you.re leaving\?$/.test(l), 'kept as things left, not traits', l);
  l = await say(p, 'yes'); ok(/Is facing it what you want instead\?$/.test(l), 'the other side', l);
  l = await say(p, 'yes'); l = await say(p, 'stop'); ok(/We.re one part in, and the things you enjoy are next\.$/.test(l), 'stop', l);
  a = await av(p); ok(a.pairs.length === 1 && a.pairs[0][1] === 'facing it' && !a.tags.Root, 'only the agreed pair is on the record', a);

  console.log('\n=== no, danger, another request ===');
  await blank(p); await p.evaluate(() => { STORE.set(HUB_AV7_KEY, '{}'); HUB.set = null; HUB.armed = null; });
  await press(p); l = await say(p, 'no'); ok(/It.s here when you want it/.test(l), 'a no is fine', l);
  await press(p); await say(p, 'yes'); await say(p, 'someone calm'); l = await say(p, 'no'); ok(/stays out\. Picture someone/.test(l) && (await av(p)).d === '', 'a no keeps nothing', l);
  await blank(p); await p.evaluate(() => { STORE.set(HUB_AV7_KEY, '{}'); HUB.set = null; HUB.armed = null; });
  await press(p); await say(p, 'yes'); await say(p, 'someone calm'); await say(p, 'yes');
  l = await say(p, 'what'); ok(/When the bills come in, what does that person do\?$/.test(l), 'asked what, the question again', l);
  l = await say(p, 'why do you want to know'); ok(/a few words are enough\. .*When the bills come in/.test(l), 'asked why, answered in one line, and the question again', l);
  l = await say(p, 'hold on'); ok(l === '', 'asked to wait, she says nothing', l);
  l = await say(p, 'opens them'); ok(/what would someone in the house see\?/.test(l) && !Object.keys((await av(p)).tags).length, 'none of that was taken as an answer', l);
  const danger = await p.evaluate(() => { HUB.set = { k: 'av7', step: 'q1', i: 0, at: Date.now(), pid: CURP.id, line: 'x' }; return [srcSafe('I keep thinking about killing myself'), hubSetTake('I keep thinking about killing myself', null)]; });
  ok(danger[0] && danger[1] === false, 'danger words are never taken as an answer', danger);
  const leaked = sent.filter(s => /steady|calm dad|furniture|yell/i.test(s)); ok(!leaked.length, 'nothing they said here was sent anywhere', leaked.slice(0, 3));
  ok(!errs.length, 'no page error', errs);

  if (process.argv[2]) {
    const md = rows => rows.map(r => r[0] === 'note' ? '\n*(' + r[1] + ')*\n' : '**' + r[0] + ':** ' + r[1] + '\n').join('\n');
    fs.mkdirSync(process.argv[2], { recursive: true });
    fs.writeFileSync(path.join(process.argv[2], 'CAPTURED.md'), '# Avatar setup, captured from the running app\n\n"Them" is an invented person.\n\n## All seven, with a stop and a return\n\n' + md(SEVEN) + '\n## Only who they are not\n\n' + md(LOG));
  }
  if (process.env.LOGIT) console.log(JSON.stringify(SEVEN.concat(LOG)).split('],[').join('],\n['));
  await B.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
