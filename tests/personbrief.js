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
  { const w0 = { names: [], emails: [], ids: [] }, base = { cq: 62, band: 'Gaining', laws: ['Patience'] };
    const f = { ready: true, score: 62, held: 10, notBuilt: 38, cause: 'laws', law: { nm: 'Patience', gap: 7 },
      place: { i: 3, k: 'Grief', b: 'Heart', sq: 7 }, kept: { said: 5, did: 3 } };
    const off = eng.srcPersonBrief(Object.assign({ formula: f }, base), w0), was = eng.srcPersonBrief(base, w0);
    ok(off.text === was.text && eng.srcBriefRevision() === 'person-brief-2', 'switch off: the same bytes and revision 2');
    eng.SRC_BRIEF_FORMULA.on = true;
    const on = eng.srcPersonBrief(Object.assign({ formula: f }, base), w0), add = on.parts.filter(x => x.k === 'formula');
    ok(add.length === 1 && on.parts.length === was.parts.length + 1 && add[0].g === 'rec' && !/\d|intention/i.test(add[0].t),
      'switch on: one record line, no figure, never called intention: ' + (add[0] || {}).t);
    ok(/in their chest, at the heart chakra, where the pattern is grief/.test(on.text) && /some of the rituals/.test(on.text) && eng.srcBriefRevision() === 'person-brief-3', 'it carries the place, the kept word and revision 3');
    ok(eng.srcPersonBrief(Object.assign({ formula: { ready: false } }, base), w0).text === was.text, 'an unread profile adds nothing');
    eng.SRC_BRIEF_FORMULA.on = false; }
  /* NO HOLE IN A ROW, 31 December: an address with no nerve name went to the server as "mapped to the null" */
  { const bare = eng.W.filter(w => !w.n), rec = eng.blankProfile('hole'); eng.loadProfile(rec);
    bare.forEach(w => { eng.S.charge[w.cf] = 10; eng.S.addr[w.i] = 10; });
    const rows = eng.mirrorRead(rec, { r: eng.compute(), who: { names: [], emails: [], ids: [] } }).filter(x => x.k === 'address');
    ok(bare.length > 0 && bare.every(w => rows.some(x => x.t.indexOf(w.k + ', ') === 0 && /mapped to the crown\.$/.test(x.t))), 'an address with no nerve name says its seat: ' + rows.slice(0, 2).map(x => x.t).join(' | '));
    ok(rows.every(x => !/\b(null|undefined|NaN)\b/.test(x.t)), 'no row sent to the server says null'); }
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
  /* WHO OR WHAT IT IS ABOUT, 25 December: their own older lines, found with no word in common, and none about the wrong person */
  { const D = 864e5, E = [{ text: 'My dad died in March. I did not cry.', t: 9 * D }, { text: 'My boss makes me feel tiny.', t: 12 * D }, { text: 'The bus was late.', t: 14 * D }], T = r => r.map(x => x.text).join(' / ');
    const a = (s, t, x) => T(eng.srcAbout(s, t || [], x || E));
    ok(a('I miss him.') === 'My dad died in March. I did not cry.', 'I miss him finds the dad line: ' + a('I miss him.'));
    ok(a('Work is great.') === 'My boss makes me feel tiny.', 'Work is great finds the boss line: ' + a('Work is great.'));
    ok(a('I miss her.') === '' && a('I feel sad.') === '', 'nobody who fits, and nobody named, finds nothing');
    ok(a('I miss him.', [], E.concat({ text: 'My brother moved away.', t: 20 * D })) === '', 'two people who fit is nobody');
    ok(a('I miss him.', ['My brother came over.'], E) === '', 'the person named in this talk is who he is, and dad is not him');
    ok(a('I hate my mum.', [], [{ text: 'Mum shouted at me.', t: 1 }, { text: 'My mother left.', t: 2 }, { text: 'Mom rang.', t: 3 }]) === 'Mom rang. / My mother left.', 'two at most, newest first, mum and mother one person');
    ok(eng.srcNamesFeeling('I miss him.', { feel: [] }) && eng.srcNamesFeeling('I miss Dana.', { feel: [] }) && !eng.srcNamesFeeling('I missed the bus.', { feel: [] }) && !eng.srcNamesFeeling('I missed my train.', { feel: [] }), 'missing a person is a feeling and missing a bus is not');
    ok(eng.srcPutsRight("That's not what I said, you got it wrong.") && eng.srcPutsRight('No, that is not what I meant.') && !eng.srcPutsRight('What did I say last week?') && !eng.srcPutsRight('He is not who I thought.'), 'a correction is told from asking for the past'); }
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

  /* THREE LABELLED GROUPS, 24 December (CQ design D3, T6). The server called every note true, and some
     are what the engine made of a story, so a guess came back as a fact. */
  g('GROUPS · what they told, what is measured, and what is only a guess');
  const T3 = ['They told you:', 'From their record:', 'Guesses, not confirmed:'];
  const groups = t => { const at = T3.map(l => t.indexOf(l)); return { at, told: t.slice(at[0], at[1]), rec: t.slice(at[1], at[2]), guess: t.slice(at[2]) }; };
  const full = eng.srcPersonBrief(Object.assign({}, o, { first: 'Marisol', thread: 'the boss thing', week: 'The Heart point carried the most weight in 3 saved readings.', story: tale.slice(0, 1) }), who), G3 = groups(full.text);
  ok(full.text.indexOf('What you know about this person, in labelled groups') === 0, 'it opens with the words the server knows grouped notes by');
  ok(G3.at[0] > 0 && G3.at[0] < G3.at[1] && G3.at[1] < G3.at[2] && T3.every(l => full.text.split(l).length === 2), 'the three labels are there once each, guesses last: ' + JSON.stringify(G3.at));
  ok(['Avatar: becoming', 'The mask they wear', 'Open thread:', 'archetype is', 'Earlier in this story'].every(x => G3.told.indexOf(x) >= 0), 'their words and choices are under what they told: ' + G3.told);
  ok(['Their CQ is 62', 'Lowest laws', 'Last release', 'Practice:', 'ritual: The Emotional Scan'].every(x => G3.rec.indexOf(x) >= 0) && G3.rec.indexOf('Letting Go law rose') >= 0, 'measured values are under their record: ' + G3.rec);
  ok(['Heaviest feelings: grief', 'mostly at the heart', 'last entry landed at the throat', 'The Heart point'].every(x => G3.guess.indexOf(x) >= 0) && !/CQ|Practice|Avatar:/.test(G3.guess), 'readings the app inferred are under guesses: ' + G3.guess);
  const rl = h => groups(eng.srcPersonBrief(Object.assign({}, o, { week: 'x' }, h ? { heard: 'grief' } : {}), who).text);
  ok(rl(false).told.indexOf('releases first') >= 0 && rl(true).guess.indexOf('releases first') >= 0 && rl(true).told.indexOf('releases first') < 0, 'a tag on the avatar is their choice, a feeling heard in its words is a guess');
  ok(full.chars === full.text.length, 'the count is the length, labels and all: ' + full.chars + ' of ' + full.text.length);
  ok(full.sure && full.sure.indexOf(T3[2]) < 0 && !/Heaviest|landed at|Heart point/.test(full.sure) && full.sure.indexOf('Their CQ is 62') > 0, 'the notes for a server that knows no labels carry no guess');
  ok(eng.srcPersonBrief({ feelings: ['grief'] }, who).sure === '', 'and are empty when a guess was all there was');
  const crowd = eng.srcPersonBrief(Object.assign({}, o, { story: tale, excerpts: ['alpha '.repeat(60), 'bravo '.repeat(60), 'delta '.repeat(60)], change: 'w'.repeat(155), stack: 'z'.repeat(150) }), who);
  ok(crowd.text.length <= 1200 && crowd.text.indexOf('Heaviest') < 0 && crowd.text.indexOf(T3[2]) < 0 && ['Their CQ is 62', 'Lowest laws', 'Practice:', 'My boss cut me off'].every(x => crowd.text.indexOf(x) >= 0), 'over the cap the guesses go first, label and all: ' + crowd.text.length);
  ok(eng.srcPersonBrief({ cq: 62 }, who).text.indexOf('They told you:') < 0, 'an empty group has no label');
  const D = eng.srcBriefDeclined, txt = 'I am so ashamed of what I did, my chest is tight.', at0 = eng.parseStory(txt).imprints[0], sk0 = eng.B2K[at0.band];
  const no1 = D([{ text: txt, verdicts: [{ seat: sk0, v: 'no' }] }]), fx1 = D([{ text: txt, verdicts: [{ seat: sk0, v: 'fix', fix: 'my hands' }] }]);
  ok(no1.seats[sk0] === 'no' && no1.feelings[at0.fetter] === true, 'a no turns down the seat and the feeling read there: ' + JSON.stringify(no1));
  ok(fx1.seats[sk0] === 'fix' && fx1.feelings[at0.fetter] === true, 'and so does a correction');
  const yes1 = D([{ text: txt, verdicts: [{ seat: sk0, v: 'no' }] }, { text: txt, verdicts: [{ seat: sk0, v: 'yes' }] }]);
  ok(!yes1.seats[sk0] && !Object.keys(yes1.feelings).length && !Object.keys(D([{ text: txt }]).seats).length, 'a later yes reopens it, and no answer turns down nothing');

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

  /* A READING TURNED DOWN IS NEVER SENT AGAIN (D3): the next turn, after a reload, after the entry is kept,
     and with somebody else opened in between. */
  g('TURNED DOWN · a no holds through the next turn, a reload, a commit and a profile switch');
  {
    const p = await open(browser, CAPS, []);
    const lib = () => {
      window.__b = () => { SRC_BRIEF_USED = []; SRC_BRIEF_LAST = null; const b = srcPersonBriefNow({ names: [], emails: [], ids: [] }, ''); return b ? b.text : ''; };
      window.__use = id => { CURP = PROFILES.filter(x => x.id === id)[0]; loadProfile(CURP); S.who = 0; render(); };
    };
    await p.addInitScript(lib); await p.evaluate(lib);
    const a = await p.evaluate(() => {
      const own = (id, name) => { loadP(PERSON('Lance 15')); const o = JSON.parse(JSON.stringify(CURP)); o.id = id; o.name = name; delete o.ex; delete o.example; delete o.showonly; o.story = { entries: [] }; PROFILES.push(o); return o; };
      own('downa', 'Ana'); own('downb', 'Ben'); __use('downa');
      /* a reading of the engine's that is in the notes today: a story that lands where the notes say the charge is */
      const text = 'I am so ashamed of what I did, my chest is tight. I am ashamed again.', im = parseStory(text).imprints[0], seat = B2K[im.band];
      const put = () => { CHARGES.forEach(c => { S.charge[c] = 0; }); S.charge[im.fetter] = 9; saveProfile(CURP); };
      put(); __use('downb'); put(); /* Ben has said it himself, on another day: a feeling is sent only when he named it, 24 December */ CURP.story.entries.push({ t: '2026-12-01T10:00:00Z', text: 'I am so ashamed.' }); __use('downa'); setTab(TAB.STORY); render();
      ST_TEXT = text; ST_PARSED = parseStory(text); ST_OWN = CURP;
      /* a place is sent only when the person named it or agreed to it, 24 December, so they agree to the heaviest two first */
      const top = []; W.filter(n => n.sq > 0).sort((x, y) => y.sq - x.sq).forEach(n => { if (AV_THE[n.b] && top.indexOf(n.b) < 0) top.push(n.b); });
      let y = SRC_VERDICTS; top.slice(0, 2).forEach(x => { y = evVerdict(y, B2K[x], 'yes').verdicts; }); srcLandVerdicts(y);
      const first = __b(), places = /mostly at ([^.]*)\./.exec(first);
      /* the seats the notes name, turned down the way the page does it */
      const said = Object.keys(AV_THE).filter(b => places && places[1].indexOf(AV_THE[b]) >= 0).map(b => B2K[b]);
      let v = SRC_VERDICTS; [seat].concat(said).forEach(k => { v = evVerdict(v, k, 'no').verdicts; }); srcLandVerdicts(v); pPersist();
      return { feel: im.fetter, seat: AV_THE[im.band], places: places && places[1], said: said.map(k => AV_THE[K2BAND[k]]), first, next: __b() };
    });
    const bad = (t, x) => { const q = t.slice(t.indexOf('Guesses, not confirmed:') < 0 ? t.length : t.indexOf('Guesses, not confirmed:')); return /Heaviest/.test(t) && t.indexOf('Heaviest feelings: ' + x.feel) >= 0 || q.indexOf(x.seat) >= 0; };
    ok(a.first.indexOf('Heaviest feelings: ' + a.feel) > a.first.indexOf('Guesses, not confirmed:') && a.first.indexOf('Guesses, not confirmed:') > 0, 'before the no it is sent, as a guess: ' + a.first.slice(-140));
    ok(a.said.length > 0 && !bad(a.next, a), 'the next turn does not carry it: ' + a.next.slice(-140));
    await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }); await p.waitForTimeout(500);
    const b = await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); __use('downa'); setTab(TAB.STORY); render(); return { v: SRC_VERDICTS.length, t: __b() }; });
    ok(b.v > 0 && b.t && !bad(b.t, a), 'nor after a reload, with the words still in the box: ' + b.v + ' answers, ' + b.t.slice(-140));
    const c = await p.evaluate(feel => { ST_PARSED = parseStory(ST_TEXT); stCommit(); S.charge[feel] = 9; saveProfile(CURP); pPersist(); const e = CURP.story.entries; return { n: e.length, v: e.length && (e[e.length - 1].verdicts || []).length, page: SRC_VERDICTS.length, t: __b() }; }, a.feel);
    ok(c.n === 1 && c.v > 0 && c.page === 0 && !bad(c.t, a), 'nor once the entry is kept and the page has let go of the answer: ' + JSON.stringify([c.n, c.v, c.page]) + ' ' + c.t.slice(-140));
    const d = await p.evaluate(() => { __use('downb'); const other = __b(); __use('downa'); return { other, back: __b() }; });
    ok(d.other.indexOf('Heaviest feelings: ' + a.feel) > 0, 'one person\'s no is not another\'s: Ben is still asked');
    ok(!bad(d.back, a), 'and coming back, it is still turned down');
    await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }); await p.waitForTimeout(500);
    const e = await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); __use('downa'); return __b(); });
    ok(e && !bad(e, a), 'and after another reload, from the saved entry');
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }

  /* A PLACE THEY NEVER NAMED IS NEVER SENT, 24 December: the standing ruling is that CQ says a body place only when
     the person named it or agreed. The notes sent the heaviest two, the release line's, the last entry's and the week's. */
  g('PLACES · a body place goes only when it is theirs');
  {
    const p = await open(browser, CAPS, []);
    const r = await p.evaluate(() => {
      loadP(PERSON('Lance 15')); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'placea'; o.name = 'Ana'; delete o.ex; delete o.example; delete o.showonly; PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; render();
      const said = t => { SRC_BRIEF_USED = []; SRC_BRIEF_LAST = null; const b = srcPersonBriefNow({ names: [], emails: [], ids: [] }, t || 'what did I say in my journal'); return b ? b.text : ''; };
      const named = t => Object.keys(AV_THE).filter(b => t.replace(/they tagged [^.]*\./g, '').indexOf(' at ' + AV_THE[b]) >= 0 || new RegExp('The ' + b + ' point', 'i').test(t));
      const at = new Date().toISOString(), bare = 'Argued with my boss about the deadline and I just took it, I was so ashamed and afraid.';
      const put = x => { CURP.story.entries = [Object.assign({ t: at, text: bare, imprints: [], bands: { solar: 3, heart: 6, sacral: 5 }, lex: LEX_VERSION }, x)]; };
      const seat = W.filter(n => n.sq > 0).sort((a, b) => b.sq - a.sq)[0].b;
      put({}); const none = said(); put({ verdicts: [{ seat: B2K[seat], v: 'yes' }] }); const yes = said(); put({ placed: [{ seat: B2K[seat], at: B2K[seat], w: 'there' }] }); const told = said();
      put({ placed: [{ seat: B2K[seat], at: B2K[seat], w: 'there' }], verdicts: [{ seat: B2K[seat], v: 'no' }] }); const no = said();
      return { seat, none: [none.length, named(none)], yes: named(yes), told: named(told), no: named(no), t: none.slice(-220) };
    });
    ok(r.none[0] > 0 && !r.none[1].length, 'a place nobody named is not in the notes: ' + r.none[1] + ' ' + r.t);
    ok(r.yes.length === 1 && r.yes[0] === r.seat, 'one they agreed to is, and no other: ' + r.yes);
    ok(r.told.length === 1 && r.told[0] === r.seat, 'one they named is, and no other: ' + r.told);
    ok(!r.no.length, 'and one they named and then turned down is not: ' + r.no);
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }

  g('SERVER · a guess goes only to a server that knows one from a fact');
  for (const rev of ['', 'person-brief-2']) {
    const bodies = [], p = await open(browser, Object.assign({ brief: true }, CAPS, rev ? { briefRevision: rev } : {}), bodies);
    await p.evaluate(async () => {
      loadP(PERSON('Lance 15')); const o = JSON.parse(JSON.stringify(CURP)); o.id = 'wire'; o.name = 'Ana'; delete o.ex; delete o.example; delete o.showonly; /* she named them herself, on another day: only a feeling in her own words is sent, 24 December */ o.story = { entries: [{ t: '2026-12-01T10:00:00Z', text: 'I am so ashamed. I feel guilty. I am angry. I feel afraid. I am sad. I feel numb. I am grieving.' }] }; PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0;
      setTab(TAB.STORY); render();
      SRC_MODEL.page = { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true }, at: new Date().toISOString() };
      await srcModelProbe(true); SRC_MODEL.page = SRC_MODEL.page || { c: 'yes', by: 'Anthropic', v: 2, scopes: { utterance: true, session: true }, at: new Date().toISOString() };
      srcTurnCommit('I had a long day at the shop today.'); });
    for (let i = 0; i < 30 && !bodies.length; i++) await p.waitForTimeout(200);
    const t = (bodies[0] || {}).brief || '';
    ok(/labelled groups/.test(t) && /Their CQ is/.test(t), (rev || 'an older server') + ': the notes are sent: ' + t.length);
    ok(rev ? /Guesses, not confirmed: Heaviest feelings/.test(t) : t && !/Guesses|Heaviest/.test(t), rev ? 'with the guesses under their label' : 'with no guess in them');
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
...(() => { const b = srcPersonBrief({ cq: 50, mask: 'The Peacekeeper', feelings: ['Shame'], places: ['the heart'] }, { names: [], emails: [], ids: [] }), c = (l, said) => srcGuessCut(l, b, said || 'I had a bad day');
        return { h: c('That is shame. Is some of this shame?'), h1: c('It sits at the heart.'), h3: c('You said shame, and it stuck.', 'I felt shame today'), h4: c('You wear The Peacekeeper.'), h2: srcVetLine('Is some of this shame?', { text: 'I had a bad day\n' + b.text, kind: 'friend' }) }; })(),
      e: srcFriendNeutral({ brief: { parts: [{ k: 'feel', w: ['Grief'] }] }, hint: 'where else it happens' }, srcTalkCtx({ kind: 'friend', last: 'I had a long day at work.' })) }));
    ok(!/^It (sounds|seems)/i.test(r.a) && !/^It (sounds|seems)/i.test(r.b), 'It sounds like and It seems like openers are cut: ' + JSON.stringify([r.a, r.b]));
    ok(r.c === 'You let go of shame on Tuesday.', 'a line the brief backs is kept when the brief is part of the text');
    ok(r.f2 && /Lance/.test(r.f2), 'a reply that says the first name is not stripped by the stock cut: ' + r.f2);
    ok(r.f && r.f.ok === true && r.f0.ok === true, 'a reply that says the first name is not held by the vet: ' + JSON.stringify(r.f && r.f.reasons));
    ok(r.h === 'Is some of this shame?' && r.h1 === '' && r.h2.ok === true, 'a guess stated is cut and the same guess asked is kept: ' + JSON.stringify([r.h, r.h1, r.h2.reasons]));
    ok(r.h3 === 'You said shame, and it stuck.' && r.h4 === 'You wear The Peacekeeper.', 'their own word and a sure note may be stated: ' + JSON.stringify([r.h3, r.h4]));
    /* 24 December: it was built from the heaviest feeling in the notes and the topic, which said "the apathy" to a man who said anxious */
    ok(r.e && r.e !== 'Tell me more.' && /long day at work|^What (?:happened(?: next)?|was that like)\?$/.test(r.e) && !/grief|where else/i.test(r.e), 'the line that stands in is his own words, never the notes or the topic: ' + r.e);
    await p.cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { fails.forEach(f => console.log('  FAIL ' + f)); process.exit(1); }
})();
