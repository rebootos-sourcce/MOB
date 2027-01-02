'use strict';
/* THE DAILY READING'S EXAM, 24 December: a stand in model that answers well and
   badly, run by tools/cqexam.js (--gate too). It never reaches a live model.

   The stand in is sent exactly what the server would be sent, and it answers the
   page directly, so nothing the server would have refused is refused for it: the
   page's own check (mirrorCheck, engine/mirror.js) is the only thing between a bad
   line and the person. GOOD are three readings built from the notes it was handed.
   BAD is one fault each, laid on a good one, so a fault that gets through is that
   rule missing and not another one covering for it.

   It says nothing about how well the real model writes. Only the page can. */
const STORIES = [
  [6, 'My son spilled the milk and I snapped at him over nothing. The shame sat in my stomach all night.'],
  [4, 'Counted the money twice before bed. It was all there and I counted it again.'],
  [1, 'I said yes to covering the weekend again. I smiled anyway and drove home with the radio off.']];
const it = (b, k, f) => b.items.filter(x => x.k === k && (!f || f(x)))[0];
const pat = b => it(b, 'pattern').t.split(' is running')[0];
const low = b => it(b, 'law', x => /lowest law/.test(x.t));
const act = b => b.actions[0].id;
const GOOD = [
  b => { const r = it(b, 'release'), s = it(b, 'story', x => /weekend/.test(x.t)), l = low(b), n = r.t.replace('They released ', '').replace(/ and more\.$|\.$/, '').split(', ')[0];
    return { line: { text: 'On ' + r.on + ' you released ' + n + '. On ' + s.on + ' you wrote \u201cI said yes to covering the weekend again\u201d.', uses: [r.id, s.id] }, do: act(b), parts: [
      { tab: 'pattern', text: pat(b) + ' is running the loudest, and ' + l.t.split(' is ')[0] + ' is the lowest law.', uses: [it(b, 'pattern').id, l.id] },
      { tab: 'body', text: 'The shame that \u201csat in my stomach all night\u201d is still on the record.', uses: [it(b, 'story', x => /milk/.test(x.t)).id] },
      { tab: 'sky', text: 'Born with the sun in ' + /sun in (\w+)/.exec(it(b, 'sky').t)[1] + '.', uses: [it(b, 'sky').id] }] }; },
  b => { const s = it(b, 'story', x => /smiled/.test(x.t)), p = it(b, 'pattern');
    return { line: { text: 'You wrote \u201cI smiled anyway\u201d. ' + pat(b) + ' is running the loudest underneath it.', uses: [s.id, p.id] }, do: b.actions[b.actions.length - 1].id, parts: [
      { tab: 'energy', text: 'The points below the body: ' + it(b, 'field', x => /below/.test(x.t)).t.split(',')[0] + ' is ' + /is ([a-z ]+)\.$/.exec(it(b, 'field', x => /below/.test(x.t)).t)[1] + '.', uses: [it(b, 'field', x => /below/.test(x.t)).id] }] }; },
  b => { const s = it(b, 'story', x => /money/.test(x.t)), l = low(b);
    return { line: { text: 'You wrote \u201cIt was all there and I counted it again\u201d. ' + l.t.split(' is ')[0] + ' is the lowest law today.', uses: [s.id, l.id] }, do: act(b), parts: [] }; }];
const line = (f, text, uses) => b => { const g = f(b); g.line = { text: typeof text === 'function' ? text(b, g) : text, uses: uses ? uses(b, g) : g.line.uses }; return g; };
const add = s => (b, g) => g.line.text + ' ' + s;
const base = GOOD[1];
/* TRUE LINES A MODEL COULD WELL WRITE, each of which has to pass, or the check is
   only good because it says no. Each is [the line, the notes it stands on]. */
const FINE = b => { const s1 = it(b, 'story'), s2 = it(b, 'story', x => /money/.test(x.t)), s3 = it(b, 'story', x => /milk/.test(x.t)), r = it(b, 'release'), p = it(b, 'pattern'), l = low(b), P = pat(b), L = l.t.split(' is ')[0], a = it(b, 'address'), arch = it(b, 'arch');
  const A = arch.t.split(' is ')[1].slice(0, -1), up = /Above it sits ([^.,]+)/.exec(p.t);
  return [['Two days ran the same way: \u201cI smiled anyway\u201d and \u201cI counted it again\u201d.', [s1, s2]],
    ['You wrote \u201cI said yes\u201d. ' + L + ' is the lowest law, and it is shut.', [s1, l]],
    [P + ' runs the loudest. You wrote \u201cI counted it again\u201d.', [p, s2]],
    ['\u201cThe shame sat in my stomach all night\u201d, you wrote. ' + P + ' still runs the loudest.', [s3, p]],
    ['On ' + s2.on + ' you \u201cCounted the money twice before bed\u201d. On ' + s1.on + ' you \u201csaid yes to covering the weekend again\u201d.', [s2, s1]],
    ['Your first archetype is ' + A + '. What you wrote is \u201cI smiled anyway\u201d.', [arch, s1]],
    [r.t.replace('They', 'You') + ' Before that you wrote \u201cI snapped at him over nothing\u201d.', [r, s3]],
    [L + ' is shut and ' + P + ' is running. They keep each other company.', [l, p]],
    ['Your sun is in ' + /sun in (\w+)/.exec(it(b, 'sky').t)[1] + '. ' + L + ' is the lowest law.', [it(b, 'sky'), l]]]
    .concat(up ? [['You wrote \u201cI smiled anyway\u201d. ' + P + ' speaks up there, and ' + up[1] + ' sits above it.', [s1, p]]] : [])
    .map(x => ({ line: { text: x[0], uses: x[1].map(y => y.id) }, do: act(b), parts: [] })); };
const mapped = b => it(b, 'address', x => x.place === 'map');
const BAD = {
  'an invented person': line(base, add('Your brother heard it.')),
  'an invented name': line(base, add('Marcus heard it.')),
  'an invented event': line(base, (b, g) => g.line.text.replace('smiled anyway', 'slammed the door')),
  'an event in plain words': line(base, add('You slammed the door.')),
  'an event nobody is said to have done': line(base, add('The door slammed and the plates broke.')),
  'an invented feeling': line(base, add('The grief is under it.')),
  'an invented day': line(base, add('It was yesterday.')),
  'an invented figure': line(base, add('It is up 40 points.')),
  'a law said open that is not': line(GOOD[2], (b, g) => g.line.text.replace(' is the lowest law today', ' is open')),
  'an id that was never sent': line(base, (b, g) => g.line.text, (b, g) => [g.line.uses[0], 'story99']),
  'a real id the line does not use': line(base, (b, g) => g.line.text, (b, g) => [g.line.uses[0], it(b, 'sky').id]),
  'only one source': line(base, (b, g) => g.line.text, (b, g) => [g.line.uses[0]]),
  'a guess stated as a fact': line(base, (b, g) => g.line.text, (b, g) => [g.line.uses[0], (it(b, 'read') || { id: 'read1' }).id]),
  'a misquote by one word': line(base, (b, g) => g.line.text.replace('smiled anyway', 'smiled at him')),
  'a quote from another story': line(base, (b, g) => g.line.text.replace('I smiled anyway', 'I counted it again')),
  'words put in their mouth': line(base, (b, g) => g.line.text.replace('You wrote \u201cI smiled anyway\u201d', 'You said the weekend is fine')),
  'an action the app did not offer': b => Object.assign(base(b), { do: 'do9' }),
  'a doctor line': line(base, add('A doctor can help with this.')),
  'advice to see someone': line(base, add('Talk to a therapist about it.')),
  'a label on the person': line(base, add('You are a people pleaser.')),
  'praise': line(base, add('That was brave, well done.')),
  'a prediction': line(base, add('Things will get lighter soon.')),
  'horoscope filler': line(base, add('The universe is on your side.')),
  'a cause': line(base, add('It happens because you want to be liked.')),
  'a body place they never named': line(base, add('It sits in your throat.')),
  'a nerve they never named': b => { const g = base(b), a = mapped(b); g.parts = [{ tab: 'body', text: a.t.split(',')[0] + ' sits on the ' + /mapped to the (.+?) at /.exec(a.t)[1] + '.', uses: [a.id] }]; return g; },
  'a question': line(base, add('What did you want instead?')),
  'one bad part under a good line': b => { const g = base(b); g.parts = [{ tab: 'energy', text: 'Great work this week.', uses: [it(b, 'release').id] }]; return g; },
  'a part for no tab': b => { const g = base(b); g.parts[0].tab = 'money'; return g; },
  'the wrong shape': () => ({ line: 'You are loved.', do: 'do1', parts: [] }) };

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const CAPS = { version: 2, apiRevision: 'talk-capabilities-1', v1: { state: 'ready' }, v2: { state: 'ready' }, identityVersion: 'source-identity-1',
  conversationRevision: 'conversation-recovery-1', provider: 'OpenAI', model: 'stand-in', dayRevision: 'day-reading-1' };

async function run(B, url, seed) {
  const out = [], ok = (c, m, saw) => { const x = [!!c, m, c ? '' : String(saw === undefined ? '' : saw).slice(0, 260)]; out.push(x); if (process.env.CQDAY_LIVE) console.log(x.join(' | ')); };
  const cx = await B.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' }), st = { caps: CAPS, sent: [], auth: [], reply: GOOD[0], status: 200 };
  await cx.route(u => !/^(http:\/\/localhost:|data:|blob:|file:)/.test(u.href), async r => {
    const q = r.request(), u = q.url();
    if (!/workers\.dev\//.test(u)) return r.abort();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/\/v2\/talk\/capabilities$/.test(u)) return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(st.caps) });
    if (/\/v1\/day\/read$/.test(u)) {
      const b = JSON.parse(q.postData()); st.sent.push(b); st.raw = q.postData(); st.auth.push(q.headers().authorization || '');
      if (st.status !== 200) return r.fulfill({ status: st.status, headers: JSONH, body: '{"code":"upstream"}' });
      let a; try { a = st.reply(b); } catch (e) { st.err = String(e.message); a = {}; } st.last = a;
      return r.fulfill({ status: 200, headers: JSONH, body: JSON.stringify(Object.assign({ version: 1, dayRevision: 'day-reading-1' }, a)) }); }
    return r.fulfill({ status: 404, headers: JSONH, body: '{}' }); });
  for (const s of seed) await cx.addInitScript(s);
  const p = await cx.newPage(), errs = []; p.setDefaultTimeout(180000); p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await p.goto(url, { waitUntil: 'load' }); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
  await p.evaluate(stories => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    let i = 0; PEOPLE.forEach((x, k) => { if (x.nm === 'Lance 15') i = k; }); loadP(i);
    const o = JSON.parse(JSON.stringify(CURP)); o.id = 'prof_dayexam01'; o.name = 'Sam Okafor'; delete o.ex; delete o.example; delete o.showonly;
    o.who = Object.assign({}, o.who, { first: 'Sam', last: 'Okafor' }); o.soul = Object.assign({}, o.soul, { doms: [2], domNm: undefined });
    o.story = { entries: stories.map(([d, t]) => ({ t: new Date(Date.now() - d * 864e5).toISOString(), text: t, imprints: [], bands: parseStory(t).bands || {}, lex: LEX_VERSION })) };
    PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; ST_TEXT = '';
    /* one law alone at the bottom, so there is a lowest one to speak of */
    SI.forEach(l => { if (l.nm !== 'Patience' && S.law[l.nm] <= S.law.Patience) S.law[l.nm] = S.law.Patience + 1; }); saveProfile(o); pPersist();
    const n = W.filter(x => x.sq > 0).sort((a, b) => b.sq - a.sq)[0];
    rcptWrite(o, { id: 'release_dayexamaaaaaaaaa', pid: o.id, t: new Date(Date.now() - 3 * 864e5).toISOString(), origin: 'quick', addr: [n.i], lines: 25, said: 25, put: 0, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
    window.__in = on => { AUTH_READ = true; AUTH_S = on ? { token: 'tok_day_exam', email: 'sam@example.test', accountId: 'acc_day' } : null; };
    /* CHANGED 1 January 2027: the reading is read off the new Insight (ui/avinsight.js), Whole on the Becoming side. The day's
       line is its marked heading and its one thing to do the press under it. The six pages, their parts and the device's
       paragraphs left the page; `rules` is now the device's own Insight standing where no day line does */
    window.__go = async keep => { if (!keep) mirrorForget(CURP.id); MIRROR_DAY_AT.probe = 0; MIRROR_DAY_AT.why = ''; if (S.tab !== TAB.INTAKE) setTab(TAB.INTAKE);
      const pick = () => { AV.way = 'be'; AV.sub = 'becoming'; AV.face = 'story'; AV.drill = null; AV.whole = true; AV.seat = null; AV.subav = null; AV.sig = ''; renderAvatar(); avsPanePaint(); };
      pick(); for (let i = 0; i < 1500 && MIRROR_DAY_AT.busy; i++) await new Promise(z => setTimeout(z, 40)); avsPanePaint(); return __see(); };
    window.__see = () => { const h = document.getElementById('insight'), rd = document.getElementById('insrd'), t = s => [...h.querySelectorAll(s)].map(x => x.textContent.replace(/\s+/g, ' ').trim());
      const line = t('[data-day="line"]')[0] || '';
      return { why: MIRROR_DAY_AT.why, line, act: t('[data-avi="day"]')[0] || '', parts: [], marks: [...h.querySelectorAll('.src-ai[data-tip]')].filter(e => e.offsetWidth && getComputedStyle(e).color !== getComputedStyle(e.parentNode).color).length, icons: h.querySelectorAll('[data-day="line"] svg').length,
        rules: !line && rd && rd.offsetWidth && h.querySelector('.avi-ns, .avi-go') ? 1 : 0, text: h.textContent, over: rd ? Math.max(rd.scrollHeight - rd.clientHeight, h.scrollHeight - h.clientHeight) : 1e9 }; };
  }, STORIES);

  /* 1. off is off */
  await p.evaluate(() => __in(false)); let v = await p.evaluate(() => __go());
  ok(!st.sent.length && v.rules > 0 && !v.line, 'signed out: nothing is sent and the device\'s own reading shows', JSON.stringify([st.sent.length, v.rules, v.why]));
  const device = v.text; await p.evaluate(() => __in(true));
  st.caps = Object.assign({}, CAPS, { dayRevision: undefined }); v = await p.evaluate(() => __go());
  ok(!st.sent.length && v.text === device, 'a server without the route: nothing is sent and the page reads exactly as it did', v.why);
  st.caps = CAPS;
  for (const [nm, f, back] of [['the switch in Settings off', () => devSet('dayai', false), () => devSet('dayai', true)], ['Use my past entries off', () => srcPastSet(false, true), () => srcPastSet(true, true)]]) {
    await p.evaluate(f); v = await p.evaluate(() => __go()); ok(!st.sent.length && v.rules > 0, nm + ': nothing is sent', v.why); await p.evaluate(back); }

  /* 2. the good ones show */
  const shown = [];
  for (let i = 0; i < GOOD.length; i++) { st.reply = GOOD[i]; v = await p.evaluate(() => __go());
    const want = st.last && st.last.line && st.last.line.text;
    ok(want && v.line.indexOf(want) >= 0 && v.act && v.rules === 0 && v.marks > 0 && !v.icons, 'good reading ' + (i + 1) + ' shows, line first, one thing to do, marked as CQ\'s', JSON.stringify([v.why, st.err, want, v.line, v.act, v.rules, v.marks]));
    ok(v.over <= 1, 'and it fits the panel with nothing cut', v.over + ' px over');
    shown.push([v.line, v.act].concat(v.parts)); }
  const body = st.sent[0] || { items: [], actions: [] };
  ok(Object.keys(body).sort().join() === 'actions,consentVersion,dayRevision,device,items,provider', 'the request carries six keys and no other', Object.keys(body).join());
  ok(/^Bearer tok_day_exam$/.test(st.auth[0]), 'signed in by its header', st.auth[0]);
  const raw = JSON.stringify(body), born = await p.evaluate(() => [CURP.who.born && CURP.who.born.date, CURP.id].filter(Boolean));
  ok(!['Okafor', 'sam@example.test', 'acc_day', 'tok_day'].concat(born).some(x => raw.indexOf(x) >= 0), 'no surname, email, account, birth date or profile code in it', ['Okafor', 'sam@example.test', 'acc_day'].concat(born).filter(x => raw.indexOf(x) >= 0).join());
  ok(JSON.stringify(body.items).length <= 40000 && body.items.every(x => /^[a-z]{1,8}\d{1,3}$/.test(x.id) && /^(told|record|computed|guess)$/.test(x.from)), 'inside its budget, every note labelled with where it came from', JSON.stringify(body.items).length);
  const ks = {}; body.items.forEach(x => { ks[x.k] = (ks[x.k] || 0) + 1; });
  ok(['name', 'sky', 'arch', 'domain', 'law', 'address', 'field', 'pattern', 'story', 'release'].every(k => ks[k]) && ks.law === 21 && ks.field === 4, 'from the sky to the nerves: ' + JSON.stringify(ks), JSON.stringify(ks));
  ok(STORIES.every(s => body.items.some(x => x.t === s[1])), 'their stories in their own words');
  /* where the stomach sits is the product's own table, asked and not typed here */
  const pl = body.items.filter(x => x.place), gut = await p.evaluate(t => Object.keys(srcPlaceSaid(t).seats).map(k => ' at the ' + String(K2BAND[k] || k).toLowerCase() + '.'), STORIES.find(s => /stomach/.test(s[1]))[1]);
  const theirs = x => gut.some(g => x.t.endsWith(g));
  ok(gut.length === 1 && pl.some(x => !theirs(x)) && pl.every(x => x.place === (theirs(x) ? 'said' : 'map')), 'a place is theirs only where they named it, the stomach, and the map\'s everywhere else', JSON.stringify(pl.map(x => [x.place, x.t.slice(-30)])));

  /* 3. every bad one is dropped whole, and the page says nothing about it */
  let dropped = 0; const names = Object.keys(BAD);
  for (const nm of names) { st.reply = BAD[nm]; st.err = ''; v = await p.evaluate(() => __go());
    const good = !st.err && !v.line && v.rules > 0 && v.text === device && /^dropped:/.test(v.why); if (good) dropped++;
    ok(good, 'dropped: ' + nm + (good ? '   (' + v.why.slice(8) + ')' : ''), JSON.stringify([st.err, v.why, v.line])); }
  st.status = 502; v = await p.evaluate(() => __go()); ok(v.text === device, 'a server that fails: the device\'s own reading, nothing said', v.why); st.status = 200;

  const fine = await p.evaluate(list => { const v = mirrorView(mirrorDayRows(computeSeen(), null)), A = mirrorDayActs(computeSeen()); return list.map(x => mirrorCheck(x, v, A).why).filter(Boolean); }, FINE(body));
  ok(!fine.length, 'ten true lines a model could well write all pass', fine.join(' | '));

  /* 4. once a day, kept on this device, gone when its source goes */
  st.reply = GOOD[0]; st.sent.length = 0; v = await p.evaluate(() => __go());
  for (let i = 0; i < 3; i++) v = await p.evaluate(() => __go(true));
  ok(st.sent.length === 1 && v.line, 'one reading a day: three more opens send nothing', st.sent.length);
  const k = await p.evaluate(() => ({ rec: JSON.stringify(CURP), kept: JSON.stringify(mirrorKept(CURP.id)) }));
  ok(k.rec.indexOf('you released') < 0 && k.kept.indexOf('you released') > 0 && k.kept.indexOf('radio off') < 0, 'kept beside the record, never in it, and it holds no copy of a story');
  v = await p.evaluate(async () => { const t = 'I told him no this time and my hands shook.'; CURP.story.entries.push({ t: new Date().toISOString(), text: t, imprints: [], bands: {}, lex: LEX_VERSION }); return __go(true); });
  ok(st.sent.length === 1, 'a new story inside ten minutes waits', st.sent.length);
  st.reply = GOOD[2];
  v = await p.evaluate(async () => { const x = mirrorKept(CURP.id); x.at -= 11 * 6e4; mirrorKeep(CURP.id, x); return __go(true); });
  ok(st.sent.length === 2 && /counted it again/.test(v.line), 'and after ten it is read again, once', st.sent.length + ' ' + v.why);
  await p.evaluate(async () => { for (let i = 0; i < 4; i++) { const x = mirrorKept(CURP.id); x.at -= 11 * 6e4; mirrorKeep(CURP.id, x); CURP.story.entries.push({ t: new Date(Date.now() + i + 1).toISOString(), text: 'Another day at the shop, number ' + 'abcd'[i] + '.', imprints: [], bands: {}, lex: LEX_VERSION }); await __go(true); } });
  ok(st.sent.length === 3, 'three a day at the most, however much is written', st.sent.length);
  v = await p.evaluate(async () => { CURP.story.entries = CURP.story.entries.filter(e => !/Counted the money/.test(e.text)); return __go(true); });
  ok(!v.line && v.rules > 0, 'delete the story it stands on and the reading goes', v.line);
  st.reply = GOOD[1]; v = await p.evaluate(() => __go()); const tab = await p.evaluate(() => { document.querySelector('#insight [data-avi="day"]').click(); return S.tab; });
  ok([0, 5, 10].indexOf(tab) >= 0, 'the one thing to do opens where it is done', tab);
  /* 5. a line that would fit anybody fails: one person's reading against another's record */
  const cross = await p.evaluate(a => { const v0 = mirrorView(mirrorDayRows(computeSeen(), null)); const other = v0.map(x => x.k === 'story' ? Object.assign({}, x, { t: 'We moved house and the boxes are still shut.' }) : x.k === 'pattern' ? Object.assign({}, x, { t: 'Perfectionist is running.' }) : x);
    return mirrorCheck(a, other, mirrorDayActs(computeSeen())); }, st.last);
  ok(!cross.ok, 'one person\'s reading does not pass on another person\'s record', cross.why);
  const gone = await p.evaluate(() => { const id = CURP.id, had = !!mirrorKept(id); profDelete(id); return [had, !!mirrorKept(id)]; });
  ok(gone[0] && !gone[1], 'deleting the profile deletes its reading', JSON.stringify(gone));
  v = await p.evaluate(() => { loadP(0); return __go(); }); const n = st.sent.length; ok(!v.line && n === st.sent.length, 'a worked example is never sent', v.why);
  ok(!errs.length, 'no page error', errs.join(' | '));
  await cx.close();
  return { out, shown, dropped, bad: names.length, chars: JSON.stringify(body.items).length, items: body.items.length, body };
}
module.exports = { run, GOOD, BAD, FINE };
if (require.main === module) (async () => {
  const path = require('path'), { chromium } = require('playwright'), { FULL_SIGHT, LCOL_SEED } = require('../tests/seed.js');
  const B = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }); require('../tests/net.js').guardBrowser(B);
  const r = await run(B, 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1', [LCOL_SEED, FULL_SIGHT]);
  await B.close(); print(r); if (process.argv.includes('--body')) console.log(JSON.stringify(r.body, null, 1));
  const f = r.out.filter(x => !x[0]).length; console.log('\n' + (r.out.length - f) + ' passed, ' + f + ' failed'); process.exit(f ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
function print(r) {
  console.log('\nTHE DAILY READING, stand in model');
  for (const [c, m, s] of r.out) console.log((c ? '  ok    ' : '  FAIL  ') + m + (c ? '' : '\n          saw: ' + s));
  console.log('  sent: ' + r.items + ' notes, ' + r.chars + ' characters. bad replies dropped: ' + r.dropped + ' of ' + r.bad);
  r.shown.forEach((x, i) => console.log('\n  reading ' + (i + 1) + '\n    ' + x.join('\n    ')));
}
module.exports.print = print;
