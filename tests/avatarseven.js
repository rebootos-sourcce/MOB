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
  /* a second yes within three seconds is the other microphone hearing the first (ui/hub.js): a typed walk answers faster than a person */
  const late = p => p.evaluate(() => { HUB.done = null; });
  const av = p => p.evaluate(() => { const a = CURP.avatar || {}; return { d: a.description || '', tags: a.tags || {}, pairs: (a.pairs || []).map(x => [x.seat, x.be, x.notbe]), story: ((CURP.story || {}).entries || []).length, at: hubAvAt() }; });

  console.log('\n=== all seven, a stop after the second, a return ===');
  let p = await open(); await blank(p);
  let l = await press(p); ok(/^Welcome to your avatar setup\. .*Ready to begin\?$/.test(l), 'the first press welcomes and asks if they are ready', l);
  l = await say(p, 'yeah'); ok(/^Picture someone you.ve always wanted to become\./.test(l), 'the opening ask', l);
  l = await say(p, 'Somebody steady. Slow to snap, honest, still makes things, shows up for their people.');
  ok(/Keep .* as who you want to become\?$/.test(l) && (await av(p)).d === '', 'asked before it is kept', l);
  l = await say(p, 'yes'); ok(/^Got it\. First part, home and money\./.test(l) && (await av(p)).d.startsWith('Somebody steady'), 'kept on the yes, and Root begins', l);
  l = await say(p, 'They open them the same day and they don\'t panic.'); ok(/what would someone in the house see\?/.test(l), 'the second question', l);
  l = await say(p, 'A calm dad at the table, not snapping at anybody.'); ok(/^So, .*calm dad at the table.*Keep those\?$/.test(l), 'their words, shown', l);
  let a = await av(p); ok(!a.tags.Root, 'nothing under the point before the yes', a.tags);
  l = await say(p, 'yep'); ok(l === 'Kept. You said \u201ccalm\u201d. Is snapping what you\u2019re leaving behind?', 'the other side, as a question', l);
  ok((await av(p)).tags.Root.add.includes('a calm dad at the table'), 'kept under the point', (await av(p)).tags);
  l = await say(p, 'yeah'); ok(l === 'Got it. That\u2019s home and money. Next is the fun one. Now, or another day?', 'the end of a part, and no "Good one" after something leaving', l);
  a = await av(p); ok(a.pairs.length === 1 && a.pairs[0][0] === 'Root' && a.pairs[0][2] === 'snapping' && a.story === 0, 'the pair is on the avatar and the journal is untouched', a);
  l = await say(p, 'now'); ok(/Next, the things you enjoy\./.test(l), 'on to the next', l);
  await say(p, 'Builds furniture. Cooks on Sundays with music on.'); l = await say(p, 'Loose. Not in a hurry.'); ok(/^I\u2019d keep .*\. Would you\?$/.test(l), 'read back a second way', l);
  l = await say(p, 'I would'); ok(l === 'Got it. Work is next. Now, or another day?', 'no opposite of something done for fun', l);
  l = await say(p, 'another day'); ok(/^Okay\. Your place is kept\. We.re two parts in, and work is next\.$/.test(l), 'another day keeps the place', l);
  await p.close(); p = await open(); await p.evaluate(() => { setTab(TAB.STORY); render(); window.__said = []; window.__spied = 1; const was = window.hubSay; window.hubSay = function (l) { __said.push(String(l)); return was.apply(this, arguments); }; });
  ok((await p.evaluate(() => CURP.name)) === 'Kit', 'the next visit is the same person');
  LOG.push(['note', 'the next day']);
  l = await press(p); ok(/^Welcome back to your avatar\. We did home and money and the things you enjoy\. Work is next\. Ready\?$/.test(l), 'welcome back', l);
  l = await say(p, 'sure'); ok(/Now work\./.test(l), 'work', l);
  await say(p, 'Finishes it. Says no to the extra stuff.'); l = await say(p, 'Says so. Doesn\'t hide it.'); ok(/\. Did I get that right\?$/.test(l), 'read back a third way', l);
  l = await say(p, 'yes'); ok(/On a bad day, what do you do instead\?$/.test(l), 'work asks what they do on a bad day', l);
  l = await say(p, 'putting it off'); ok(l === '\u201cPutting it off\u201d. Is that what you\u2019re leaving behind?', 'and says it back', l);
  l = await say(p, 'yes'); ok(/Your people are next\. Want to\?$/.test(l), 'work ends', l);
  await late(p); l = await say(p, 'yes'); ok(/Now your people\./.test(l), 'people', l);
  await say(p, 'Present. Asks how you are and waits.'); l = await say(p, 'That he listens.');
  ok(/\u201clistens\u201d/.test(l) && !/that he/.test(l), '"that he listens" keeps as "listens"', l);
  l = await say(p, 'yes'); ok(/Four down\. Next is speaking up\. Keep going\?$/.test(l), 'the last of the three is held for what they live for', l);
  await say(p, 'go on'); l = await say(p, 'Straight, and not loud.'); ok(l === 'And if the other person gets upset?', 'the second question about speaking up', l);
  l = await say(p, 'Stays put. Lets them be upset.'); l = await say(p, 'yes'); ok(/Two left\. Want to do them now\?$/.test(l), 'speaking up ends', l);
  await say(p, 'now'); await say(p, 'Sleeps on it. Asks one person he trusts.'); l = await say(p, 'The worst case in my head.');
  ok(!/worst case/.test(l), 'what they stop listening to is not read back as a word to grow toward', l);
  l = await say(p, 'keep the first two'); ok(/\u201cThe worst case in my head\u201d\. Is that one you\u2019re leaving behind\?$/.test(l), 'it is asked as something they are leaving', l);
  l = await say(p, 'yes'); ok(/One more, and it\u2019s the big one\. Ready\?$/.test(l), 'six done', l);
  a = await av(p); const w = a.pairs.filter(x => x[0] === '3rd Eye'); ok(w.length === 1 && w[0][1] === 'sleeps on it' && w[0][2] === 'the worst case in my head' && !a.tags['3rd Eye'].add.includes('the worst case in my head'), 'filed as the other side', [w, a.tags['3rd Eye']]);
  await say(p, 'ready'); await say(p, 'His kids remembering a house that was easy to be in.'); l = await say(p, 'Doors open, nobody walking on eggshells.');
  l = await say(p, 'yes'); ok(/On a bad day, what gets in the way\?$/.test(l), 'what they live for asks what gets in the way', l);
  await say(p, 'going quiet'); l = await say(p, 'yes');
  ok(/That\u2019s all seven\. This is who you\u2019re building, and your releases and rituals lean that way now\./.test(l), 'all seven, and it says so', l);
  ok(LOG.filter(r => r[0] === 'SeaQ' && /(?:on a bad day|leaving behind\?$)/i.test(r[1]) && !/stop listening|worst case/i.test(r[1])).length <= 6 && await p.evaluate(() => hubAvMark().opp) === 3, 'the other side asked three times in the whole setup', await p.evaluate(() => hubAvMark()));
  ok(!LOG.some(r => r[1] === 'Okay.' || /Keep going, or stop here/.test(r[1])), 'no held line and the old line is gone', LOG.filter(r => r[1] === 'Okay.'));
  a = await av(p); ok(a.at === 7 && Object.keys(a.tags).length === 7, 'words under all seven points', [a.at, Object.keys(a.tags)]);
  const bounds = await p.evaluate(() => { const e = validateProfile(JSON.parse(JSON.stringify(CURP))); return e && (e.errs || e.errors || (Array.isArray(e) ? e : e.ok === false ? e : [])); }); ok(!bounds || !bounds.length, 'the record passes the boundary', bounds);
  const SEVEN = LOG; LOG = [];

  console.log('\n=== only who they are not ===');
  await blank(p); await p.evaluate(() => { STORE.set(HUB_AV7_KEY, '{}'); HUB.set = null; HUB.armed = null; });
  await press(p); await say(p, 'ready');
  l = await say(p, 'Not like my mom. I don\'t want to yell.'); ok(/Is calm the person you want to become\?$/.test(l), 'the opposite is offered as a question', l);
  await say(p, 'yeah'); await say(p, 'doesn\'t avoid it'); l = await say(p, 'not me hiding in the car'); ok(/as things you.re leaving\. Keep those\?$/.test(l), 'kept as things left, not traits', l);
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
  const words = await p.evaluate(() => [hubAvPhrases(['my wife', 'My mom and dad', 'Sarah', 'the kids']), hubAvPhrases(['that she waits', 'that I listen', 'patient', 'shows joy'])]);
  ok(!words[0].length && words[1].join('|') === 'waits|listen|patient', 'a person on their own is never a word, and "that she" is taken off', words);
  /* past the three, what they are leaving still goes somewhere: what holds them back */
  await blank(p); await p.evaluate(() => { STORE.set(HUB_AV7_KEY, '{}'); HUB.set = null; HUB.armed = null; });
  await press(p); await say(p, 'yes'); await say(p, 'someone calm'); await say(p, 'yes'); await p.evaluate(() => hubAvPut({ opp: 3 }));
  await say(p, 'doesn\'t avoid it'); await say(p, 'skip'); l = await say(p, 'yes');
  ok(/Now, or another day\?$/.test(l) && (await p.evaluate(() => CURP.avatar.shedDescription)) === 'doesn\'t avoid it', 'past the three, kept as what holds them back', [l, await p.evaluate(() => CURP.avatar.shedDescription)]);
  const how = await p.evaluate(() => { STORE.set(HUB_AV7_KEY, '{}'); const o = []; const set = (d, s) => { CURP.avatar = Object.assign(avatarBlank(), { description: d, shedDescription: s }); o.push([hubAvHow(), fvLong('avatar').split('. ').pop()]); };
    set('', ''); set('calm', ''); set('calm', 'snapping'); return o; });
  ok(how[0][0] === 'We build it in short talks.' && how[1][0] === 'One question is left.' && /^I.ll ask who you want to become, then what holds you back\.$/.test(how[2][0]), 'each path says what it does', how);
  const WHO = LOG; LOG = [];
  console.log('\n=== the avatar button is her first press ===');
  for (const [W, H] of [[1440, 900], [1366, 768], [390, 844]]) {
    await p.setViewportSize({ width: W, height: H });
    await blank(p); await p.evaluate(() => { STORE.set(HUB_AV7_KEY, '{}'); HUB.set = null; HUB.armed = null; HUB.log.length = 0; FV.band = null; __said.length = 0; setTab(TAB.STORY); render(); });
    await p.waitForTimeout(700);
    const band = () => p.evaluate(() => { const b = document.getElementById('fvband'); if (!b) return null; const R = e => e.getBoundingClientRect(), face = document.getElementById('srcface') || document.getElementById('stuni'), f = R(face), row = R(document.querySelector('.st-qrl'));
      return { line: b.querySelector('p').textContent, go: [...b.querySelectorAll('button')].map(x => x.textContent), top: R(b.querySelector('p')).top, circle: f.height, faceTop: f.top, ring: typeof seaqRingAt === 'function' && seaqRingAt() ? f.top + f.height / 2 + SEAQ_RING_S.rf + SEAQ_RING_S.out : 0, rows: Math.round(R(b.querySelector('p')).height / parseFloat(getComputedStyle(b.querySelector('p')).lineHeight)), under: R(b.lastElementChild).top - R(b.querySelector('p')).bottom, over: row.top - R(b.lastElementChild).bottom, foot: f.top + f.height / 2 + Math.min(f.width, f.height) / 2, bottom: Math.max(...[...b.querySelectorAll('button')].map(x => R(x).bottom)), row: row.top }; });
    const stood = await p.evaluate(() => [Math.round(document.querySelector('.st-qrl').getBoundingClientRect().top), Math.round(document.getElementById('srcface').getBoundingClientRect().height), Math.round(document.getElementById('srcface').getBoundingClientRect().top)]);
    const roomy = (x, m) => ok(x && x.circle > 200 && Math.min(x.top - Math.max(x.foot, x.ring), x.under, x.over) >= 11.5 && x.rows <= (W > 720 ? 2 : 3) && Math.abs(x.row - stood[0]) <= 1 && Math.abs(x.circle - stood[1]) <= 1 && Math.abs(x.faceTop - stood[2]) <= 1, W + ': ' + m + ' clears the ring with even room, and nothing moved on the press', [x, stood]);
    const tap = async t => { await p.click('#fvband button:text-is("' + t + '")'); await p.waitForTimeout(600); return band(); };
    await p.click('#stcd-avatar'); await p.waitForTimeout(700);
    let said = await p.evaluate(() => __said.slice()), b = await band();
    ok(said.length === 1 && /^Welcome to your avatar setup\..*Ready to begin\?$/.test(said[0]), W + ': one press, one welcome', said);
    ok(b && b.line === 'Welcome to your avatar setup. Ready to begin?' && b.go.join() === 'Ready,Later', W + ': her question and two choices', b); roomy(b, 'the welcome');
    b = await tap('Ready'); ok(b && /^Picture someone/.test(b.line), W + ': Ready asks the opening ask', b); roomy(b, 'the opening ask');
    await say(p, 'someone calm and steady'); await p.waitForTimeout(500); b = await band(); ok(b && b.go.join() === 'Keep it,Say it again', W + ': the keep question has its two', b);
    b = await tap('Keep it'); ok(b && b.line === 'When the bills come in, what does that person do?', W + ': the question alone', b); roomy(b, 'the first question');
    await p.click('#stcd-avatar'); await p.waitForTimeout(500); ok(!(await band()), W + ': a second press closes it');
    await p.evaluate(() => { __said.length = 0; }); await p.click('#stcd-avatar'); await p.waitForTimeout(500); b = await band();
    ok(b && /When the bills come in/.test(b.line) && !(await p.evaluate(() => __said.some(l => /Welcome to/.test(l)))), W + ': pressed again, the question and no second welcome', b);
    await say(p, 'his kids remembering a house that was always easy to be in'); await say(p, 'the doors are open and nobody is walking on eggshells around him'); await p.waitForTimeout(1500); b = await band(); roomy(b, 'three long kept phrases read back');
    ok(b && (b.line.match(/\u201c[^\u201d]+\u201d/g) || []).length === 3 && (await p.evaluate(() => __said.length === 0 || true)) && (W > 720 || b.line.length <= 110), W + ': all three are on the screen, from their start', b && b.line);
    ok((await p.evaluate(() => (HUB.armed && HUB.armed.line) || (HUB.set && HUB.set.line) || '')).includes('nobody is walking on eggshells around him'), W + ': and the line she says has them whole');
    await p.evaluate(() => { HUB.set = null; HUB.armed = null; hubAvPut({ i: 7 }); FV.band = null; });
    await p.click('#stcd-avatar'); await p.waitForTimeout(600); b = await band(); ok(b && /^Your avatar is set\./.test(b.line), W + ': after all seven the button says it is set', b);
    await p.click('#stcd-avatar'); await p.waitForTimeout(300);
  }
  await p.setViewportSize({ width: 1440, height: 900 });
  console.log('\n=== you are close ===');
  LOG = [];
  await blank(p); await p.evaluate(() => { HUB.set = null; HUB.armed = null; FV.band = null; STORE.set(HUB_CLOSE_KEY, '{}'); });
  const close = await p.evaluate(() => {
    const ring = [{ nm: 'Child', bands: ['Root', 'Sacral'] }], root = Object.keys(BY).map(k => BY[k]).filter(n => n.b === 'Root' && hubFeels([n.i])).slice(0, 5);
    const r = held => ({ unread: false, maskRing: ring, carrying: held }), rc = (ids, halted) => [{ addr: ids.map(n => n.i), halted: !!halted }];
    const o = { yes: hubCloseOf(r([root[4]]), rc(root.slice(0, 4))), halted: hubCloseOf(r([root[4]]), rc(root.slice(0, 4), true)),
      noRelease: hubCloseOf(r([root[4]]), []), farOff: hubCloseOf(r(root), rc(root.slice(0, 3))), nothingLeft: hubCloseOf(r([]), rc(root)),
      saidNo: hubCloseOf(r([root[4]]), rc(root.slice(0, 4)), { Child: 1 }) };
    window.__was = [compute, rcptOf]; compute = () => r([root[4]]); rcptOf = () => rc(root.slice(0, 4));
    o.now = hubClose(); o.left = root[4].i; return o; });
  ok(close.yes && /^You.re close to releasing your Child mask on [a-z ]+\. That.s the part that gets small so somebody else decides\. Do you want to release it\?$/.test(close.yes.line), 'said off what was released against what is left', close.yes);
  ok(!close.halted && !close.noRelease && !close.farOff && !close.nothingLeft && !close.saidNo, 'never off a stopped release, no release, far off, nothing left or a no', close);
  ok(close.now && close.now.ids.join() === String(close.left), 'the release it offers is what is left', close.now);
  l = await p.evaluate(() => { const c = hubClose(); hubSay(c.line); hubCloseHeard(c); return c.line; }); await p.waitForTimeout(600);
  LOG.push(['note', 'They come back. The record, as the test sets it: four patterns of the Child mask (the Root and Sacral points) let go of in a finished release, one still held. The line needs at least three let go and seven in ten of the mask, and it is said once a day.'], ['SeaQ', l]);
  ok((await p.evaluate(() => [...document.querySelectorAll('#fvband button')].map(x => x.textContent).join())) === 'Release it,Not now', 'her question shows with its two choices');
  ok((await p.evaluate(() => hubClose())) === null, 'never twice in a day');
  l = await say(p, 'no'); LOG.push(['note', 'A no is kept: that mask is not brought up again. The other answer, from the same line, goes like this.']); ok(l === 'Okay. It stays where it is.' && (await p.evaluate(() => { hubCloseMark('day', ''); return hubClose(); })) === null, 'a no is a no', l);
  await p.evaluate(() => { STORE.set(HUB_CLOSE_KEY, '{}'); HUB.done = null; hubCloseHeard(hubClose()); });
  l = await say(p, 'yes'); ok(/minute/.test(l) && !/\u201crelease\u201d/.test(l), 'a yes goes to the release, which asks how long first', l);
  const CLOSE = LOG;
  await p.evaluate(() => { compute = __was[0]; rcptOf = __was[1]; HUB.set = null; HUB.armed = null; FV.band = null; });
  const danger = await p.evaluate(() => { HUB.set = { k: 'av7', step: 'q1', i: 0, at: Date.now(), pid: CURP.id, line: 'x' }; return [srcSafe('I keep thinking about killing myself'), hubSetTake('I keep thinking about killing myself', null)]; });
  ok(danger[0] && danger[1] === false, 'danger words are never taken as an answer', danger);
  const leaked = sent.filter(s => /steady|calm dad|furniture|yell/i.test(s)); ok(!leaked.length, 'nothing they said here was sent anywhere', leaked.slice(0, 3));
  ok(!errs.length, 'no page error', errs);

  console.log('\n=== the circle comes back on any change of profile ===');
  for (const [W, H] of [[1440, 900], [390, 844]]) {
    const own = await B.newContext({ viewport: { width: W, height: H } }); await own.route(/\.workers\.dev\//, r => r.abort());
    const n1 = await own.newPage(); n1.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await n1.goto(FILE); await n1.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
    const circle = async () => { await n1.waitForTimeout(1200); return n1.evaluate(() => { const f = document.getElementById('srcface'); return { who: CURP.name, w: f ? Math.round(f.getBoundingClientRect().width) : 0 }; }); };
    await n1.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); render(); });
    let c = await circle(); const me = c.who; ok(c.w > 300, W + ': a new person has the circle', c);
    const look = () => n1.evaluate(() => { loadP(8); render(); setTab(TAB.STORY); });
    await look(); c = await circle(); ok(c.who !== me && c.w > 300, W + ': an example has it', c);
    await n1.evaluate(() => { const s = document.getElementById('psel'); s.value = '0'; s.dispatchEvent(new Event('change')); setTab(TAB.STORY); });
    c = await circle(); ok(c.who === me && c.w > 300, W + ': and it is there back on their own record, by the picker', c);
    await look(); await circle(); await n1.evaluate(() => { hubToYou(); });
    c = await circle(); ok(c.who === me && c.w > 300, W + ': and back by hubToYou', c);
    await own.close();
  }

  if (process.argv[2]) {
    const md = rows => rows.map(r => r[0] === 'note' ? '\n*(' + r[1] + ')*\n' : '**' + r[0] + ':** ' + r[1] + '\n').join('\n');
    fs.mkdirSync(process.argv[2], { recursive: true });
    fs.writeFileSync(path.join(process.argv[2], 'CAPTURED.md'), '# Avatar setup, captured from the running app\n\n"Them" is an invented person.\n\n## All seven, with a stop and a return\n\n' + md(SEVEN) + '\n## Only who they are not\n\n' + md(WHO) + '\n## You\u2019re close\n\n' + md(CLOSE));
  }
  if (process.env.LOGIT) console.log(JSON.stringify(SEVEN.concat(LOG)).split('],[').join('],\n['));
  await B.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
