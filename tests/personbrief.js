#!/usr/bin/env node
/* ============================================================
   THE PERSON BRIEF, 22 December. node tests/personbrief.js

   The owner (mayday): "Why can it not communicate to me about me?" The model
   was sent the turn and a few lines and nothing of the person. These are the
   promises of the brief that now travels in the request's top level `brief`.

   ENGINE   pure, host free: under 1200 characters whatever is handed in, the
            name is a bracket, a part the last reply used is left out, a
            number or a weekday in neither the brief nor his words holds a line
   WIRE     real Chromium, stubbed model: a loaded profile sends a `brief` in
            the v2 request body, a blank profile sends none, a server that
            does not name it is never sent the field, and the worked example
            is not written to by it
   FILTER   a true personal line the brief carries is not cut by the friend
            door; "It sounds like" and "It seems like" openers are cut

        NODE_PATH=<playwright> node tests/personbrief.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' },
  identityVersion: 'source-identity-1', conversationRevision: 'conversation-recovery-1', provider: 'Anthropic', model: 'mock-model' };

async function open(browser, caps, bodies) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.route(/\.workers\.dev\/(?:v1\/talk(?:\/reply)?|v2\/talk\/(?:capabilities|reply))$/, async r => {
    const rq = r.request(); if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/capabilities/.test(rq.url())) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(caps) });
    try { bodies.push(JSON.parse(rq.postData())); } catch (e) {}
    return r.fulfill({ status: 502, headers: JSONH, body: '{"code":"upstream"}' }).catch(() => {}); });
  await cx.route(/\.workers\.dev\/(v1|v2)\/voice\//, r => r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: CORS }) : r.fulfill({ status: 404, headers: CORS, body: '{}' }));
  await cx.addInitScript(() => { window.PERSON = nm => { for (let i = 0; i < PEOPLE.length; i++) if (PEOPLE[i].nm === nm) return i; throw new Error(nm + ' is not in the roster'); }; });
  await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); p.cx = cx;
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(600);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); });
  return p;
}

(async () => {
  g('ENGINE · the brief is bounded, stripped, and does not repeat');
  const eng = require(path.join(__dirname, '..', 'engine.js'));
  const who = { names: ['Marisol'], emails: [], ids: [] };
  const o = { cq: 62, band: 'Embodied', laws: ['Letting Go', 'Honesty'], feelings: ['grief', 'guilt'], places: ['the heart'],
    becoming: 'someone who speaks first, Marisol', mask: 'The Peacekeeper', releasing: 'First, because your avatar is releasing grief at the heart.',
    lastRelease: 'Tuesday, grief', practice: '4 days running, today not done', ritual: 'The Emotional Scan',
    stack: 'Your root is Fire. Your first archetype is The Healer.', change: 'Your Letting Go law rose.', topic: 'the throat' };
  const b = eng.srcPersonBrief(o, who);
  ok(b && b.text.length <= eng.SRC_BRIEF_MAX, 'the brief fits the server limit: ' + (b && b.text.length));
  ok(b && b.text.indexOf('Marisol') < 0 && /\[name\]/.test(b.text), 'the name is a bracket');
  ok(b && b.text.indexOf(eng.SRC_BRIEF_LEAD) === 0, 'the leading line is first');
  ok(b && /Their CQ is 62 of 100/.test(b.text) && /Lowest laws: Letting Go, Honesty/.test(b.text), 'CQ and the lowest laws are in it');
  /* THE FIRST NAME, 22 December, the owner: "The AI should know my fucking name.
     It is the brain of the entire system." One first token only, the first
     line after the lead, and the line itself asks for sparing use. */
  const NAMELINE = 'Their name is Marisol. Use it rarely, about once a conversation, never in every reply.';
  const bn = eng.srcPersonBrief(Object.assign({}, o, { first: 'Marisol' }), who);
  ok(bn && bn.text.indexOf(eng.SRC_BRIEF_LEAD + ' ' + NAMELINE) === 0, 'the name line is the first line after the lead: ' + (bn && bn.text.slice(0, 220)));
  ok(bn && /someone who speaks first, \[name\]/.test(bn.text), 'a name inside another part is still a bracket');
  ok(eng.srcPersonBrief(o, who).text.indexOf('Their name is') < 0, 'no first name handed in, no name line');
  const surn = eng.srcPersonBrief(Object.assign({}, o, { first: 'Marisol Quintana-Reyes' }), who);
  ok(/Their name is Marisol\./.test(surn.text) && surn.text.indexOf('Quintana') < 0, 'only the first token is ever sent, never a surname');
  ok(eng.srcPersonBrief(Object.assign({}, o, { first: 'a@b.co' }), who).text.indexOf('a@b.co') < 0 && eng.srcPersonBrief(Object.assign({}, o, { first: 'acct_1234567890abcdef' }), who).text.indexOf('acct_') < 0, 'an email or an id is never a first name');
  ok(eng.srcPersonBrief({ first: 'Marisol' }, who) === null, 'a name alone is not a brief');
  const skipAll = eng.srcPersonBrief(Object.assign({}, o, { first: 'Marisol' }), who, ['cq', 'laws', 'feel', 'name']);
  ok(skipAll && skipAll.text.indexOf(NAMELINE) >= 0, 'what the last reply used never drops the name line');
  const big = {}; for (const k in o) big[k] = o[k];
  big.first = 'Marisol'; big.change = 'x'.repeat(5000); big.stack = 'y'.repeat(5000); big.releasing = 'z'.repeat(5000);
  ok(eng.srcPersonBrief(big, who).text.length <= eng.SRC_BRIEF_MAX && eng.srcPersonBrief(big, who).text.indexOf(NAMELINE) >= 0, 'oversize inputs still fit, name line inside the cap');
  ok(eng.srcPersonBrief({}, who) === null && eng.srcPersonBrief(null, who) === null, 'a blank profile has no brief');
  const used = eng.srcBriefSaid('You let go of grief on Tuesday, that took something.', b);
  ok(used.indexOf('feel') >= 0 && used.indexOf('last') >= 0, 'a reply that says grief used the feelings part and the release: ' + JSON.stringify(used));
  const b2 = eng.srcPersonBrief(o, who, used);
  ok(b2.text.indexOf('Heaviest feelings') < 0 && b2.text.indexOf('Last release') < 0 && b2.text.indexOf('Lowest laws') >= 0, 'the next turn leaves out what the last used');
  const ex = eng.srcPersonBrief(Object.assign({}, o, { excerpts: ['I told Marisol I was tired of pretending. '.repeat(8), 'Short one.', 'Third one about the garden.', 'fourth never'] }), who);
  ok(ex.text.length <= eng.SRC_BRIEF_MAX && /newest first/.test(ex.text) && ex.text.indexOf('Marisol') < 0, 'excerpts ride in the brief, name stripped, under the limit: ' + ex.text.length);
  ok(ex.text.indexOf('fourth never') < 0 && /Third one/.test(ex.text), 'at most three entries, newest first');
  const tight = eng.srcPersonBrief(Object.assign({}, big, { excerpts: ['a '.repeat(150), 'b '.repeat(150), 'c '.repeat(150)] }), who);
  ok(tight.text.length <= eng.SRC_BRIEF_MAX, 'excerpts shrink first when the rest is large: ' + tight.text.length);
  ok(eng.srcPersonBrief(o, who).text.indexOf('newest first') < 0, 'no excerpts handed in, none sent (the person said no to past entries)');
  ok(eng.srcBriefGround('You let go of shame on Tuesday.', '', b.text), 'a day that is in the brief stands');
  /* THE STORY SO FAR, 22 December (CQ review, step 3): the model saw the last few messages and the
     boss was gone by the time dad arrived. The earlier turns of the one pinned thread ride in the
     brief, in the order told, name taken out, and the cap of 1200 is never the price. */
  const tale = ['My boss cut me off again, in front of everyone.', 'I went quiet and stared at the table and Marisol saw.', 'Then my husband did the same thing at home.'];
  const st = eng.srcPersonBrief(Object.assign({}, o, { story: tale }), who);
  ok(st && /Earlier in this story/.test(st.text) && st.text.indexOf('My boss cut me off again') >= 0 && st.text.indexOf('my husband did the same') >= 0, 'the earlier turns of the thread ride in the brief');
  ok(st && st.text.indexOf('Marisol') < 0 && st.text.indexOf('My boss cut me off') < st.text.indexOf('my husband did the same'), 'name stripped, and in the order they were told');
  const stBig = eng.srcPersonBrief(Object.assign({}, big, { story: tale.concat(['x '.repeat(300)]), excerpts: ['a '.repeat(150), 'b '.repeat(150), 'c '.repeat(150)] }), who);
  ok(stBig.text.length <= eng.SRC_BRIEF_MAX, 'story, entries and oversize parts together still fit the cap: ' + stBig.text.length);
  const stTight = eng.srcPersonBrief(Object.assign({}, o, { story: tale, excerpts: ['a '.repeat(150), 'b '.repeat(150), 'c '.repeat(150)] }), who);
  ok(stTight.text.indexOf('My boss cut me off again') >= 0 && stTight.text.length <= eng.SRC_BRIEF_MAX, 'the story is kept ahead of past entries when room is short: ' + stTight.text.length);
  ok(eng.srcPersonBrief(o, who).text.indexOf('Earlier in this story') < 0 && eng.srcPersonBrief(Object.assign({}, o, { story: [] }), who).text.indexOf('Earlier in this story') < 0, 'no story, none sent');

  ok(!eng.srcBriefGround('You let go of shame on Thursday.', '', b.text), 'a day not in the brief holds the line');
  ok(!eng.srcBriefGround('Your CQ is 71.', '', b.text) && eng.srcBriefGround('Your CQ is 62.', '', b.text), 'a number not in the brief holds the line');

  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);

  g('WIRE · a loaded profile sends a brief; a blank one sends none');
  {
    const bodies = [];
    const p = await open(browser, Object.assign({ briefRevision: 'person-brief-1', briefMax: 1200 }, CAPS), bodies);
    const r = await p.evaluate(async () => {
      loadP(PERSON('Lance 15')); setTab(TAB.STORY); render();
      const before = JSON.stringify(CURP);
      SRC_MODEL.briefReady = true;
      const heavy = srcPersonBriefNow({ names: [], emails: [], ids: [] }, '');
      const st = await authTalkState();
      const sent = await authTalk2('hello there', 'say', [], undefined, 'Anthropic', undefined, undefined, undefined, false, heavy && heavy.text);
      const none = await authTalk2('hello there', 'say', [], undefined, 'Anthropic', undefined, undefined, undefined, false, '');
      const after = JSON.stringify(CURP);
      return { text: heavy && heavy.text, ready: st.briefReady, same: before === after };
    });
    ok(r.ready === true, 'the capabilities naming a brief limit turn briefReady on');
    ok(r.text && r.text.length <= 1200, 'the heaviest example\'s brief is under 1200: ' + (r.text || '').length);
    ok(bodies.length === 2 && typeof bodies[0].brief === 'string' && bodies[0].brief === r.text, 'the request carries the brief in the top level brief field');
    ok(bodies[1] && !('brief' in bodies[1]), 'an empty brief is not sent at all');
    ok(r.same, 'the example profile is not written to by building it');
    /* the heaviest example is named Lance 15, so its first token is Lance */
    ok(r.text && r.text.indexOf('What you know about this person') === 0 && /^[^]{0,200}Their name is Lance\. Use it rarely, about once a conversation, never in every reply\./.test(r.text), 'the loaded profile\'s first name leads the brief');
    ok(r.text && !/Lance 15|Lance\s+\d/.test(r.text.replace(/Their name is Lance\./, '')), 'the surname or label is not sent, only the first token');
    console.log('\n--- BRIEF (heaviest example) ---\n' + r.text + '\n--- ' + (r.text || '').length + ' characters ---');
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    const bodies = [];
    const p = await open(browser, CAPS, bodies);
    const r = await p.evaluate(async () => {
      const st = await authTalkState();
      loadP(PERSON('Lance 15')); setTab(TAB.STORY); render();
      return { ready: st.briefReady };
    });
    ok(r.ready === false, 'a server that does not name the brief is not sent one');
    await p.cx.close();
  }
  {
    const bodies = [];
    const p = await open(browser, Object.assign({ briefMax: 1200 }, CAPS), bodies);
    const r = await p.evaluate(() => {
      const names = PEOPLE.map(x => x.nm); const out = [];
      SRC_MODEL.briefReady = true;
      let top = ''; for (const nm of names) { try { loadP(PERSON(nm)); const b = srcPersonBriefNow({ names: [], emails: [], ids: [] }, ''); out.push([nm, b ? b.text.length : 0]); if (b && b.text.length > top.length) top = b.text; } catch (e) { out.push([nm, -1]); } }
      window.__top = top; return out;
    });
    console.log('\n--- HEAVIEST OF THE ROSTER ---\n' + await p.evaluate(() => window.__top) + '\n---');
    ok(r.every(x => x[1] <= 1200 && x[1] !== -1), 'every worked example builds without error and under 1200: ' + JSON.stringify(r.filter(x => x[1] > 1200 || x[1] === -1)));
    await p.cx.close();
  }

  /* THE NOTES ARE TRUE, 24 December (CQ design, step 1). Four things the model
     was told that the record does not say. Read in code on 24 December and
     each one seen here first: the last release was the newest receipt in the
     browser, whoever made it; a receipt holds a list of places and the list
     was looked up as one; laws that all tie still gave three lowest; and the
     domain and archetypes every record is born with went out as chosen. */
  g('TRUE · the notes say only what is on this person\'s record');
  {
    const p = await open(browser, CAPS, []);
    const r = await p.evaluate(() => {
      const W0 = { names: [], emails: [], ids: [] }, brief = () => { const b = srcPersonBriefNow(W0, ''); return b ? b.text : ''; };
      const last = t => (/Last release: [^.]*\./.exec(t) || [''])[0], laws = t => (/Lowest laws: [^.]*\./.exec(t) || [''])[0];
      const own = (id, name) => { loadP(PERSON('Lance 15')); const o = JSON.parse(JSON.stringify(CURP)); o.id = id; o.name = name; delete o.ex; delete o.example; delete o.showonly; PROFILES.push(o); return o; };
      const use = o => { CURP = o; loadProfile(o); S.who = 0; SRC_BRIEF_USED = []; SRC_BRIEF_LAST = null; render(); };
      const A = own('briefa', 'Ana'), B = own('briefb', 'Ben');
      const at = nm => W.filter(n => String(n.k).toLowerCase() === nm)[0] || null;
      const pick = [], seen = {}; W.forEach(n => { const k = avTagNm(n.k).toLowerCase(); if (!seen[k] && !/\s/.test(k)) { seen[k] = 1; pick.push(n); } });
      const rc = (o, id, ns, ago) => rcptWrite(o, { id, pid: o.id, t: new Date(Date.now() - ago).toISOString(), origin: 'quick', addr: ns.map(n => n.i), lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
      const out = { nm: pick.slice(0, 7).map(n => avTagNm(n.k).toLowerCase()) };
      out.w = [rc(A, 'release_aaaaaaaaaaaaaaaa', [pick[0]], 60000), rc(B, 'release_bbbbbbbbbbbbbbbb', [pick[1]], 30000)];
      use(A); out.a = last(brief()); use(B); out.b = last(brief());
      const C = own('briefc', 'Cy'); use(C); out.c = last(brief());
      out.w.push(rc(A, 'release_cccccccccccccccc', [pick[2], pick[3], pick[4]], 20000), rc(B, 'release_dddddddddddddddd', pick.slice(2, 7), 10000));
      use(A); out.three = last(brief()); use(B); out.five = last(brief());
      /* laws */
      const real = lawNow, set = {}; use(A);
      const lay = v => { SINAMES.forEach((n, i) => { set[n] = v[i] === undefined ? v[v.length - 1] : v[i]; }); };
      lawNow = n => set[n]; lay([5]); out.tied = laws(brief()); lay([2, 5]); out.one = laws(brief()); lay([2, 3, 4, 5]); out.three3 = laws(brief()); lay([2, 3, 3, 3, 5]); out.cut = laws(brief()); lawNow = real;
      out.names = SINAMES.slice(0, 3);
      /* the stack nobody chose, then one that was */
      const d = own('briefd', 'Di'); d.soul = { doms: [0], arcs: [0, 1], roots: [], from: 'default' }; d.archSeed = null; delete d.who.born; use(d);
      out.def = brief(); out.defSay = sumTalkStack(true);
      S.doms = [2]; buildSoul(); saveProfile(d); out.half = brief();
      const e = own('briefe', 'Ed'); e.soul = { doms: [0], arcs: [0, 1], roots: [], from: 'default' }; e.archSeed = null; delete e.who.born;
      const v = ARCH.map((x, i) => i === 5 ? 1 : i === 3 ? 0.9 : 0.1); archSeedApply(e, v); use(e); out.seed = brief();
      out.arch = [ARCH[0].nm, ARCH[1].nm, ARCH[5].nm]; out.dom = [DOMAINS[0].nm, DOMAINS[2].nm];
      return out;
    });
    ok(r.w.every(x => x && x.ok), 'the receipts were written: ' + JSON.stringify(r.w.map(x => x && (x.ok || x.err))));
    ok(r.a.indexOf(r.nm[0]) >= 0 && r.a.indexOf(r.nm[1]) < 0, 'two people in one browser: the first is told their own release and not the second\'s: ' + r.a);
    ok(r.b.indexOf(r.nm[1]) >= 0 && r.b.indexOf(r.nm[0]) < 0, 'and the second is told theirs: ' + r.b);
    ok(r.c === '', 'a person who has released nothing is told of no release: ' + JSON.stringify(r.c));
    ok([2, 3, 4].every(i => r.three.indexOf(r.nm[i]) >= 0), 'a release of three patterns names all three: ' + r.three);
    ok([2, 3, 4].every(i => r.five.indexOf(r.nm[i]) >= 0) && /two more/.test(r.five), 'a release of five names three and says two more: ' + r.five);
    ok(r.tied === '', 'laws that all tie have no lowest: ' + JSON.stringify(r.tied));
    ok(r.one === 'Lowest laws: ' + r.names[0] + '.', 'one law below the rest is the only one named: ' + r.one);
    ok(r.three3 === 'Lowest laws: ' + r.names.join(', ') + '.', 'three below the rest are all named: ' + r.three3);
    ok(r.cut === 'Lowest laws: ' + r.names[0] + '.', 'a tie across the third place names none of the tied: ' + r.cut);
    ok(r.def && !r.arch.slice(0, 2).some(a => r.def.indexOf(a) >= 0) && !/domain is|root is|archetype is/.test(r.def), 'a stack nobody chose is not in the notes: ' + (/Their (?:root|domain|first)[^]*$/.exec(r.def) || ['none'])[0].slice(0, 160));
    ok(r.defSay === 'Nothing in your stack is chosen yet.', 'and asked for what was chosen, the reader says so: ' + r.defSay);
    ok(r.half.indexOf('domain is ' + r.dom[1]) >= 0 && r.half.indexOf(r.arch[0]) < 0, 'a chosen domain is told, the archetypes still at their defaults are not');
    ok(r.seed.indexOf('first archetype is ' + r.arch[2]) >= 0 && r.seed.indexOf('domain is') < 0, 'archetypes the person rated themselves are told');
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }

  g('FILTER · true personal lines survive, stock openers go');
  {
    const bodies = [];
    const p = await open(browser, CAPS, bodies);
    const r = await p.evaluate(() => ({
      a: srcStockCut('It sounds like that was heavy, and you carried it alone for years.'),
      b: srcStockCut('It seems like a lot, and it has been building for a while now.'),
      c: srcFriendCut('You let go of shame on Tuesday.', 'Last release: Tuesday, shame.'),
      d: srcFriendCut('You let go of shame on Tuesday.', 'I had a bad day'),
      f: srcVetLine('Heavy, yes. Glad you said it, Lance.', { text: 'it has been heavy', kind: 'friend' }), f0: srcVetLine('Heavy, yes. Glad you said it.', { text: 'it has been heavy', kind: 'friend' }), f2: srcStockCut('Lance, that was a lot to carry for so long.'),
      e: srcFriendNeutral({ brief: { parts: [{ k: 'feel', w: ['Grief'] }] } }, srcTalkCtx({ kind: 'friend' })) }));
    ok(!/^It (sounds|seems)/i.test(r.a) && !/^It (sounds|seems)/i.test(r.b), 'It sounds like and It seems like openers are cut: ' + JSON.stringify([r.a, r.b]));
    ok(r.c === 'You let go of shame on Tuesday.', 'a line the brief backs is kept when the brief is part of the text');
    ok(r.f2 && /Lance/.test(r.f2), 'a reply that says the first name is not stripped by the stock cut: ' + r.f2);
    ok(r.f && r.f.ok === true && r.f0.ok === true, 'a reply that says the first name is not held by the vet: ' + JSON.stringify(r.f && r.f.reasons));
    ok(r.e && r.e !== 'Tell me more.', 'the neutral line is built from the brief when it can be: ' + r.e);
    await p.cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { fails.forEach(f => console.log('  FAIL ' + f)); process.exit(1); }
})();
