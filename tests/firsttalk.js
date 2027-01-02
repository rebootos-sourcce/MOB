#!/usr/bin/env node
/* THE FIRST TALK, TYPED, 25 December, from the walk as a new tester.
   node tests/firsttalk.js

   COMMANDS   a line said to CQ is never a line of the story, drafted or kept
   HELLO      nothing greets a person who has already said something
   HOW LONG   five round lengths in minutes, never a yes or a no
   RELOAD     the held words are shown, asked about once, never doubled, never lost
   Red first on fefa07f31: the draft held "shut up", and "Hey. What's going on?"
   came back after the entry was kept. */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const anaFit = x => x.w >= 44 && x.h >= 44 && x.nm.length * 11 * .56 <= x.w - 12;
const STORY = 'My boss shouted at me and I felt ashamed.';
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const errs = [];
  const boot = async p => { await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 }); await p.waitForTimeout(500); };
  const open = async q => { const cx = await browser.newContext({ viewport: { width: 390, height: 844 } }), p = await cx.newPage(); p.setDefaultTimeout(90000);
    p.on('pageerror', e => errs.push(String(e.message).slice(0, 200))); await p.goto(FILE + (q || '')); await boot(p); await p.click('#stkey'); return p; };
  const type = async (p, t) => { await p.fill('#hubline', t); await p.press('#hubline', 'Enter'); await p.waitForTimeout(1200); };
  const see = p => p.evaluate(() => ({ talk: (document.getElementById('cqread') || {}).innerText || '', draft: CURP.story.draft || '', kept: CURP.story.entries.map(e => e.text), armed: HUB.armed && HUB.armed.kind }));

  let p = await open();
  await type(p, 'shut up'); let s = await see(p); ok(s.draft === '', 'a plea to stop alone drafts nothing: ' + JSON.stringify(s.draft));
  await type(p, STORY); await type(p, 'new thread'); await type(p, 'shut up'); s = await see(p);
  ok(s.draft === STORY, 'the draft is the story and nothing said to CQ: ' + JSON.stringify(s.draft));
  await type(p, 'what is my score'); s = await see(p);
  ok(/CQ/.test(s.talk.split('what is my score').pop()) && s.draft === STORY, 'my score is the CQ and is not drafted');
  await type(p, 'save this story'); await type(p, 'yes'); s = await see(p);
  ok(s.kept.length === 1 && s.kept[0] === STORY && !s.draft, 'the kept entry is the story alone: ' + JSON.stringify(s.kept));
  await p.mouse.click(5, 400); await p.waitForTimeout(800); s = await see(p);
  ok((s.talk.match(/going on\?/g) || []).length <= 1 && !/going on\?/.test(s.talk.split('boss shouted').slice(1).join('')), 'no second hello after they have spoken: ' + JSON.stringify(s.talk.slice(-160)));
  await p.context().close();

  p = await open(); await type(p, STORY); await type(p, 'release it'); s = await see(p);
  /* CHANGED 31 December: what is released is named and agreed to before any length is asked */
  ok(s.armed === 'relwhat' && s.draft === STORY && /we\u2019re releasing\?|we're releasing\?/.test(s.talk), 'release it names the story just told and asks: ' + JSON.stringify([s.armed, s.draft]));
  await type(p, 'yes'); s = await see(p);
  ok(s.armed === 'count', 'a yes opens the quick release on it: ' + JSON.stringify(s.armed));
  /* 25 December, "no text popping up ever" on CQ's screen: the card and its
     five round buttons went with it (hubCardPaint), so the lengths are CQ's
     own question and the answer is said or typed */
  ok(/(?:Shall we take [\d.]+ minutes?|Same [\d.]+ minutes? as last time), or longer, or shorter\?/.test(s.talk), 'how long is asked as five lengths in minutes: ' + JSON.stringify(s.talk.slice(-160)));
  ok(await p.evaluate(() => ![...document.querySelectorAll('.hubsz, #hubyes, #hubno')].some(e => e.getClientRects().length)), 'and no button of the card stands on the CQ screen');
  await type(p, 'two and a half minutes');
  let z = await p.evaluate(() => ({ tot: RUN.qrReady && RUN.qrReady.total, going: RUN.qrReady && RUN.qrReady.going, armed: HUB.armed && HUB.armed.kind }));
  ok(z.tot === 20 && !z.going && z.armed === 'qr', 'two and a half minutes opens the 20 line release and waits for Start: ' + JSON.stringify(z));
  await p.context().close();

  /* IMPRINTS AFTER A RELEASE: the lines it spoke to are marked, the others are not */
  p = await open(); await type(p, 'My boss shouted at me in front of everyone today. I was furious and ashamed and I said nothing.'); await type(p, 'save this story'); await type(p, 'yes');
  const imp = () => p.evaluate(() => { setTab(TAB.IMPRINTS); IMP_GROUP = 'story'; impRender(); return [...document.querySelectorAll('#imp .ip-ql')].map(e => ({ i: +e.dataset.imp, rel: e.classList.contains('rel'), t: e.title })); });
  let im = await imp(); ok(im.length > 1 && im.every(x => !x.rel), 'imprints: nothing is marked before a release: ' + im.length);
  await p.evaluate(i => { const real = rcptOf; rcptOf = (id, u) => real(id, u).concat({ pid: id, t: new Date().toISOString(), addr: [i] }); }, im[0].i); im = await imp();
  ok(im.every((x, k) => x.rel === (x.i === im[0].i)) && /Released\. Press to release it again/.test(im[0].t), 'imprints: the released line is a ring with a tick and says so, the others are as they were: ' + JSON.stringify(im));
  await p.evaluate(() => document.querySelector('.ip-ql').scrollIntoView({ block: 'center' })); await p.waitForTimeout(300);
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '-imp.png' });
  ok(await p.evaluate(() => recDays({ t: '2026-12-25T10:10:00Z' }, { t: '2026-12-25T10:13:00Z' }) === '3 minutes' && recDays({ t: '2026-12-25T10:10:00Z' }, { t: '2026-12-25T11:12:00Z' }) === '1 hour'), 'three minutes apart reads 3 minutes');
  /* ANALYTICS: an empty square says its name, never a dash alone; on a phone and at a desk */
  for (const vp of [{ width: 390, height: 844 }, { width: 1600, height: 1000 }]) {
    await p.setViewportSize(vp); await p.evaluate(() => setTab(TAB.ANALYTICS)); await p.waitForTimeout(900);
    const c = await p.evaluate(() => [...document.querySelectorAll('.ana-tm-cell')].map(e => ({ nm: e.dataset.nm, k: e.dataset.lens, w: e.clientWidth, h: e.clientHeight, t: e.innerText.replace(/\s+/g, ' ').trim() })));
    const bare = c.filter(x => x.t === '\u2013' || x.t === ''), fits = bare.filter(x => anaFit(x));
    console.log('        ' + vp.width + ': ' + c.length + ' squares, no name on ' + c.filter(x => x.t.indexOf(x.nm) < 0).length + ': ' + JSON.stringify(c.filter(x => x.t.indexOf(x.nm) < 0).map(x => [x.nm, x.w, x.h, x.t])));
    ok(c.length > 20 && !fits.length, vp.width + ': no square with room for its name shows a dash alone: ' + JSON.stringify(fits));
    if (process.env.SHOT) { await p.evaluate(() => document.querySelector('[data-lens-panel="axis"]').scrollIntoView()); await p.screenshot({ path: process.env.SHOT + '-ana' + vp.width + '.png' }); }
  }
  /* THE AVATAR ON A PHONE: its reading is one column, whole; the rail's buttons are dressed; the next step is still there */
  await p.context().close(); /* turn=1: a driven browser draws no next step card without it */
  p = await open('?dev=1&turn=1'); await p.setViewportSize({ width: 390, height: 844 });
  await type(p, 'My boss shouted at me in front of everyone today. I was furious and ashamed and I said nothing.'); await type(p, 'save this story'); await type(p, 'yes'); await p.waitForSelector('#fst', { timeout: 30000 }).catch(() => {}); await p.evaluate(() => { setTab(TAB.INTAKE); }); await p.waitForTimeout(1500);
  /* CHANGED 2 January 2027: the five are the three of .avr-sub and the two halves, Becoming and Releasing, rounded at the new
     page's corners (since the left menu became the Field's parts the same day: the three are its tile, corner 10, drawn on the
     button's ::before). The phone's Avatar | Summary switch left with the redraw: the figure, the menu and Insight are one scroll,
     so the reading is read where it stands, under the menu. It is read on Releasing, where a hard story's words belong */
  const sub = await p.evaluate(() => [...document.querySelectorAll('#avrail .avr-sub, #avrail [data-avway]')].map(x => [x.offsetHeight, parseFloat(getComputedStyle(x, x.classList.contains('avr-sub') ? '::before' : null).borderTopLeftRadius)]));
  ok(sub.length === 5 && sub.every(x => x[0] >= 44 && x[1] >= 10), 'the five rail buttons are dressed and a finger tall on a phone: ' + JSON.stringify(sub));
  await p.locator('#avrail [data-avway=rel]').click(); await p.waitForTimeout(1200);
  const rd = await p.evaluate(() => { const e = document.querySelector('#insight #insrd'), R = x => x.getBoundingClientRect(), k = e ? [...e.children].map(R).filter(r => r.height) : [], c = document.querySelector('#fst');
    return { n: k.length, cut: e ? e.scrollHeight - e.clientHeight : 1e9, col: k.every((r, i) => !i || r.top >= k[i - 1].bottom - 1), gap: e ? Math.round(R(e).top - R(document.getElementById('avrail')).bottom) : 1e9, card: !!c && c.offsetHeight > 100, said: ((document.querySelector('#insight .avi-q') || {}).textContent || '') }; });
  ok(rd.n >= 3 && rd.cut <= 1 && rd.col && rd.card, 'the reading is one column, nothing cut, the next step still there: ' + JSON.stringify(rd));
  ok(/boss shouted|furious|said nothing/.test(rd.said), 'and it says their own words back to them: ' + JSON.stringify(rd.said));
  ok(rd.gap >= 0 && rd.gap <= 200, 'and no empty strip stands between the menu and it: ' + rd.gap);
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '-avsum.png' });
  /* SUMMARY opens on the person: their words first, no root, archetype or sign before the body, the blueprint last */
  await p.evaluate(() => setTab(TAB.SUMMARY)); await p.waitForTimeout(900);
  const ps = await p.evaluate(() => [...document.querySelectorAll('#sumbody .s-story .s-p')].map(e => e.innerText.replace(/\s+/g, ' ')));
  ok(ps.length >= 5 && /My boss shouted at me/.test(ps[0]) && !/Architect|Warrior|birth data|blueprint/.test(ps.slice(0, 3).join(' ')) && /birth data/.test(ps[ps.length - 1]), 'Summary opens on the person and the birth sky closes it: ' + JSON.stringify(ps.map(x => x.slice(0, 160))));
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '-sum.png', fullPage: true });
  await p.context().close();

  /* SAID WHILE A QUESTION WAITED: it goes on the story too (hubSetKeepSaid) */
  { const DAY = 'Yesterday my father called and told me he is selling the house.';
    let q = await open(); await type(q, 'set up my ritual'); await type(q, DAY); let r = await see(q);
    ok(r.draft.includes(DAY), 'a day told while the ritual asks is not lost: ' + JSON.stringify(r.draft));
    await type(q, 'in the morning before I leave for work every day'); r = await see(q);
    ok(!/before I leave/.test(r.draft), 'and an answer about when stays off the story: ' + JSON.stringify(r.draft)); await q.context().close();
    q = await open(); await q.click('#stcd-thread'); await q.waitForTimeout(900); await type(q, DAY); r = await see(q);
    ok(r.draft.split(DAY).length === 2, 'and one told to the Thread question is kept once: ' + JSON.stringify(r.draft)); await q.context().close(); }
  /* THE RELOAD. 27 December (4511eb817), the owner's ruling on "You were telling me this. Keep it?": the line is gone.
     Words a reload brought back stay where they are and are not spoken of; they are kept when the person asks. */
  const back = async () => { const q = await open(); await type(q, STORY); await q.reload(); await boot(q);
    await q.evaluate(() => { if (S.tab !== TAB.STORY) setTab(TAB.STORY); });
    await q.click('#stkey'); return q; };
  p = await back(); s = await see(p);
  ok(s.draft === STORY && !s.kept.length, 'a reload keeps the held words, and keeps nothing unasked: ' + JSON.stringify([s.draft, s.kept]));
  /* past the quiet spell that offers a new story, shortened here */
  await p.evaluate(() => { HUB_KEEP_MS = 900; }); await p.waitForTimeout(3000); s = await see(p);
  ok(!/Keep (it|this)\?|telling me this/i.test(s.talk) && !s.armed, 'and CQ does not bring them up: ' + JSON.stringify([s.talk, s.armed]));
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '-held.png' });
  await type(p, STORY); s = await see(p); ok(s.draft === STORY, 'told again it is one story: ' + JSON.stringify(s.draft));
  await type(p, 'Then he left.'); s = await see(p); ok(s.draft === STORY + '\nThen he left.', 'and the next thing said is added: ' + JSON.stringify(s.draft));
  await p.reload(); await boot(p); s = await see(p); ok(s.draft === STORY + '\nThen he left.', 'both are held through another reload');
  await p.context().close();
  p = await back(); await type(p, 'save this story'); s = await see(p);
  ok(s.armed === 'story' && !s.kept.length, 'asked to save them, it asks first: ' + JSON.stringify([s.armed, s.kept]));
  await type(p, 'yes'); s = await see(p);
  ok(s.kept.length === 1 && s.kept[0] === STORY && !s.draft, 'a yes keeps it, once: ' + JSON.stringify([s.kept, s.draft]));
  await p.reload(); await boot(p); s = await see(p); ok(s.kept.length === 1 && !s.draft && !/telling me this/.test(s.talk), 'kept, it is not asked about again');
  await p.context().close();
  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed'); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
