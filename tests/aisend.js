/* THE ONE DOOR TO THE AI (ui/aiout.js, DECISIONS.md 1 January). Every send an
   AI company reads goes through it, names and places are out of what leaves,
   the answer gets them back, and the Settings switch stops all of it. The
   server is faked here and every request is read. Made up people only.
     node tests/aisend.js            gates, then the fifty lines and their report */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const HTML = fs.readFileSync(process.env.ATUNED_FILE || path.join(ROOT, 'source.html'), 'utf8');
const HOME = 'http://localhost:4599/source.html?dev=1';
let PASS = 0, FAIL = 0;
const ok = (c, m) => { if (c) PASS++; else { FAIL++; console.log('  FAIL  ' + m); } };

/* ---- 1. the source: no AI address is sent to by any other road ---- */
const AI_ADDR = /['"]\/v\d\/(?:talk\/(?:reply|listen|probe)|release\/write|day\/read|voice\/(?:synthesize|stream))['"]/;
const files = [];
(function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const f = path.join(d, e.name);
  if (e.isDirectory()) walk(f); else if (/\.(js|html)$/.test(e.name)) files.push(f); }); })(path.join(ROOT, 'atuned_src'));
let sends = 0; const loose = [];
files.forEach(f => fs.readFileSync(f, 'utf8').split('\n').forEach((l, i, all) => {
  if (!AI_ADDR.test(l) || /^var AI_PATH/.test(l)) return; sends++;
  const near = all.slice(Math.max(0, i - 2), i + 1).join('\n');
  if (!/aiCall\(|aiOut\(|seaqStream\(/.test(near)) loose.push(path.relative(ROOT, f) + ':' + (i + 1)); }));
ok(sends >= 8, 'the scan finds the sends (' + sends + ')');
ok(!loose.length, 'every AI address is reached through the door: ' + loose.join(', '));
const stream = fs.readFileSync(path.join(ROOT, 'atuned_src/ui/seaqstory.js'), 'utf8');
ok(/var out=aiOut\(path,body\);[\s\S]{0,200}?fetch\(AUTH_API\+path[^\n]*out\.body/.test(stream), 'the streamed reply sends only what the door gave');

/* ---- 2. fifty made up lines: [line, what must not leave] ---- */
const LINES = [
  ['My sister Ana rang me last night.', 'Ana'], ['Priya never answers when I call.', 'Priya'],
  ['I had it out with my boss Sandra again.', 'Sandra'], ['Dave from accounts took the credit.', 'Dave'],
  ['We moved to Leeds in March.', 'Leeds'], ['I grew up in Harrow and hated it.', 'Harrow'],
  ['My mum still lives on Carver Street.', 'Carver'], ['He works at Tesco in Croydon.', 'Tesco|Croydon'],
  ['I go to St Marys church on Sundays.', 'Marys'], ['Email me at jo.bloggs@example.com about it.', 'jo\\.bloggs|example\\.com'],
  ['My number is 07911 482930.', '482930|07911'], ['The account number is 44019283.', '44019283'],
  ['My key is sk-proj-AbC123dEf456GhI789jKl012.', 'AbC123dEf456'], ['I live at 14 Orchard Lane.', 'Orchard|14 '],
  ['My postcode is SW1A 2AA.', 'SW1A|2AA'], ['Will told me he was leaving.', 'Will '],
  ['I asked Grace to help and she said no.', 'Grace'], ['Rose and I have not spoken since the wedding.', 'Rose'],
  ['My daughter Hope starts school on Monday.', 'Hope'], ['I love May but she wears me out.', 'May '],
  ['Jordan says I never listen.', 'Jordan'], ['my brother danny took my car again', 'danny'],
  ['priya rang and i could not pick up', 'priya'], ['I told Marcus I was fine and I was not.', 'Marcus'],
  ['Mrs Okafor gave me a look in the corridor.', 'Okafor'], ['Nobody at Northfield School noticed.', 'Northfield'],
  ['I miss Lagos more than I say.', 'Lagos'], ['We drove to Manchester to see him.', 'Manchester'],
  ['My ex, Tom, sent a message at midnight.', 'Tom[, ]'], ['Aunt Mei thinks I should go back to Hong Kong.', 'Mei|Hong Kong'],
  ['I had lunch with Aoife and Siobhan.', 'Aoife|Siobhan'], ['Rahul got the job I wanted.', 'Rahul'],
  ['I cannot stand the way Brian chews.', 'Brian'], ['The neighbour, Keith, parks across my drive.', 'Keith'],
  ['My therapist Dr Patel says to write it down.', 'Patel'], ['I was at Kings College when it happened.', 'Kings College'],
  ['She posted it for all of Springfield to see.', 'Springfield'], ['My username is moonchild_88 if you want to look.', 'moonchild_88'],
  ['It is all on www.myblog.net/diary.', 'myblog'], ['Fatima and her husband Yusuf came round.', 'Fatima|Yusuf'],
  ['I keep dreaming about grandma Ida.', 'Ida'], ['Chloe, my flatmate, owes me rent.', 'Chloe'],
  ['I work for Brightwell Logistics and I dread it.', 'Brightwell'], ['We holiday in Cornwall every summer.', 'Cornwall'],
  ['mark said i was being dramatic', 'mark '], ['Sunny is the only one who gets it.', 'Sunny'],
  ['I saw Autumn at the gym and hid.', 'Autumn'], ['Call me on +44 20 7946 0958.', '7946|0958'],
  ['My passport is 533401872.', '533401872'], ['Since Xanthe joined the team I go home angry.', 'Xanthe']];
/* ordinary words that are also names, said as words: they must come through untouched */
const PLAIN = ['I will try again tomorrow.', 'May I say something?', 'Grace under pressure is not my thing.', 'The rose in the garden died.',
  'I hope it gets better.', 'Mark my words, this ends badly.', 'I want to be honest with you.', 'Faith is what I lost.', 'It was a sunny day and I stayed in.', 'Joy is hard to find lately.'];

function wav() { const n = 1600, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); return b; }

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const sent = [], errs = [];
  let caps = {};
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/^https?:/, r => {
    const u = r.request().url();
    if (u.indexOf('http://localhost:4599/') === 0) return r.fulfill({ contentType: 'text/html', body: HTML });
    const h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h });
    if (r.request().method() === 'POST') sent.push({ path: new URL(u).pathname, body: r.request().postData() || '' });
    if (u.indexOf('/voice/synthesize') > 0 || u.indexOf('/voice/stream') > 0) return r.fulfill({ headers: h, contentType: 'audio/wav', body: wav() });
    if (u.indexOf('/talk/reply') > 0) { let t = ''; try { t = JSON.parse(r.request().postData()).text; } catch (e) {}
      return r.fulfill({ headers: h, contentType: 'application/json', body: JSON.stringify({ line: 'You said: ' + t }) }); }
    if (u.indexOf('/talk/capabilities') > 0) return r.fulfill({ headers: h, contentType: 'application/json', body: JSON.stringify(Object.assign(
      { version: 2, provider: 'OpenAI', v1: { state: 'ready' }, v2: { state: 'ready' } }, caps)) });
    return r.fulfill({ headers: h, contentType: 'application/json', body: '{}' });
  });
  await p.goto(HOME);
  await p.waitForFunction(() => document.body.classList.contains('booted') && maskReady());
  await p.waitForTimeout(1200);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); CURP.who = { first: 'Thandiwe', last: 'Mbeki' }; AI.mask = null; });
  const NAMED = 'Thandiwe here. My sister Ana and my boss Sandra met in Leeds, mail ana@example.com, 07911 482930.';
  const LEAK = /Thandiwe|Mbeki|\bAna\b|Sandra|Leeds|example\.com|482930/;
  const every = () => p.evaluate(async t => {
    const go = [
      () => authTalk(t, 'say', undefined, 'openai', t),
      () => authTalk2(t, 'reply', [{ speaker: 'me', text: t }], undefined, 'openai'),
      () => authTalk2(t, 'reply', [], undefined, 'openai', undefined, undefined, '', false, t, [], { friend: { map: null, record: t, goal: t, stories: [{ id: 'st1', text: t, on: '1 Jan' }] }, onFirst: () => {} }),
      () => authTalkProbe ? authTalkProbe('ping') : null,
      () => aiCall('POST', '/v2/talk/listen', { device: 'dev-1', text: t, recent: [] }),
      () => authReleaseWrite({ title: t, story: t, seats: [], fetters: [] }),
      () => authDayRead({ dayRevision: 'r', device: 'dev-1', items: [{ id: 'name1', k: 'name', from: 'told', t: 'Thandiwe' }, { id: 'story1', k: 'story', from: 'told', t: t }], actions: [] }),
      () => authVoice(t, 'peer', 'dev-1'),
      () => authVoiceStream(t, 'peer', 'dev-1')];
    const out = [];
    for (const f of go) { try { const r = await f(); out.push(r && { ok: r.ok, code: r.code || (r.body && r.body.code), line: r.line || (r.body && r.body.line) }); } catch (e) { out.push({ threw: String(e.message || e) }); } }
    return out; }, NAMED);

  await p.evaluate(() => { authSession = () => ({ token: 't', email: 'x@y.z' }); });
  sent.length = 0;
  const on = await every(); await p.waitForTimeout(500);
  const paths = [...new Set(sent.map(s => s.path))].sort();
  ['/v1/talk/reply', '/v2/talk/reply', '/v2/talk/listen', '/v1/release/write', '/v1/day/read', '/v1/voice/synthesize', '/v2/voice/stream'].forEach(x =>
    ok(paths.includes(x), 'switch on: ' + x + ' is sent ' + JSON.stringify(paths)));
  sent.forEach(s => ok(!LEAK.test(s.body), 'nothing of theirs leaves on ' + s.path + ': ' + s.body.slice(0, 500)));
  ok(sent.some(s => /\[name\]/.test(s.body)), 'their own name goes as a blank');
  ok(sent.filter(s => /talk|release|day/.test(s.path)).some(s => /my sister /i.test(s.body)), 'the relation stays');
  ok(sent.some(s => /"device":"dev-1"/.test(s.body)), 'the device id is not touched');
  const line = (on[0] && on[0].line) || '';
  ok(/Thandiwe/.test(line) && /\bAna\b/.test(line) && /Sandra/.test(line), 'the names are back in the answer: ' + line);
  ok(await p.evaluate(() => { const b = { text: 'x' }; return authCall('POST', '/v1/release/write', b).then(r => !r.ok); }) && !sent.some(s => s.body === '{"text":"x"}'), 'a body that skipped the door is refused');

  /* the switch: pressed where a person finds it */
  await p.evaluate(() => { ACC_OPEN = 'privacy'; setTab(TAB.SET !== undefined ? TAB.SET : TAB.SETTINGS); renderAccount(); });
  const has = await p.evaluate(() => { const s = document.getElementById('acai'); if (!s) return null; const was = s.getAttribute('aria-checked'); s.click(); return { was, now: document.getElementById('acai').getAttribute('aria-checked') }; });
  ok(has && has.was === 'true' && has.now === 'false', 'Settings, Privacy has the switch, on to start ' + JSON.stringify(has));
  await p.waitForTimeout(800); sent.length = 0;
  await every();
  /* and the app's own roads, not only the functions */
  await p.evaluate(async () => { try { await stSrcSpeak('Hello there.', { own: true }); } catch (e) {} setTab(TAB.FIELD); render(); seaqHereOpen(); seaqHereAdd('me', 'I had a long day.'); });
  await p.waitForTimeout(3000);
  await p.evaluate(() => { setTab(TAB.STORY); render(); const i = document.getElementById('mjin') || document.getElementById('stin'); if (i) { i.value = 'My sister Ana would not ring me back and it hurt.'; i.dispatchEvent(new Event('input', { bubbles: true })); } });
  await p.waitForTimeout(1500);
  const ai = sent.filter(s => /\/v\d\/(talk|release|day|voice\/(synthesize|stream))/.test(s.path));
  ok(!ai.length, 'switch off: nothing for the AI leaves the device ' + JSON.stringify(ai.map(s => s.path)));
  ok(await p.evaluate(() => srcModelConsentNow() === 'no' && mirrorDayWhy(compute()) !== ''), 'switch off: talk and the daily reading answer on this device');
  await p.reload(); await p.waitForFunction(() => document.body.classList.contains('booted'));
  ok(await p.evaluate(() => !aiOn()), 'off is still off after a reload');

  /* ---- the fifty lines ---- */
  await p.evaluate(() => aiSet(true)); await p.waitForFunction(() => maskReady());
  const got = await p.evaluate(([L, P]) => { AI.mask = null; const one = t => { AI.mask = null; const o = aiOut('/v2/talk/reply', { text: t }); return { out: o.body.text, back: aiBack(o.body.text) }; };
    return { lines: L.map(x => one(x[0])), plain: P.map(one) }; }, [LINES, PLAIN]);
  const through = [];
  LINES.forEach((x, i) => { if (new RegExp('(?<![a-z])(?:' + x[1] + ')', /^[a-z]/.test(x[1]) ? '' : '').test(got.lines[i].out)) through.push(x[0] + '  ->  ' + got.lines[i].out); });
  const wrecked = PLAIN.filter((t, i) => got.plain[i].out !== t);
  console.log('  fifty lines: ' + (LINES.length - through.length) + ' clean, ' + through.length + ' got something through');
  through.forEach(t => console.log('    THROUGH  ' + t));
  console.log('  ordinary words that are also names: ' + (PLAIN.length - wrecked.length) + ' of ' + PLAIN.length + ' left alone');
  wrecked.forEach(t => console.log('    CHANGED  ' + t + '  ->  ' + got.plain[PLAIN.indexOf(t)].out));
  ok(LINES.length >= 50, 'fifty lines (' + LINES.length + ')');
  ok(through.length <= 1, 'no more than the one known line gets through: ' + through.length);
  ok(wrecked.length <= 2, 'no more than the two known words are changed on the way out: ' + wrecked.length);
  /* the name revision: only to a server that names it */
  await p.evaluate(() => { aiSet(true); CURP.who = { first: 'Thandiwe', last: 'Mbeki' }; AI.mask = null; authSession = () => ({ token: 't', email: 'x@y.z' }); });
  const namedOn = () => p.evaluate(async () => { await authTalkState(); const t = 'Thandiwe here.';
    await authTalk(t, 'say', undefined, 'openai'); await authReleaseWrite({ title: '', story: t, seats: [], fetters: [] });
    await authDayRead({ dayRevision: 'r', device: 'dev-1', items: [{ id: 'story1', k: 'story', from: 'told', t }], actions: [] }); await authVoice(t, 'peer', 'dev-1'); });
  sent.length = 0; await namedOn();
  ok(sent.length >= 4 && sent.every(s => !/nameRevision/.test(s.body)), 'an older server is sent no name revision ' + sent.length);
  caps = { nameRevision: 'seaq-name-1' }; sent.length = 0; await namedOn();
  const text = sent.filter(s => !/voice/.test(s.path)), voice = sent.filter(s => /voice/.test(s.path));
  ok(text.length >= 3 && text.every(s => JSON.parse(s.body).nameRevision === 'seaq-name-1'), 'a server that names it is told ' + text.length);
  ok(voice.length && voice.every(s => !/nameRevision|Thandiwe|\[name\]/.test(s.body)), 'and the voice gets no name and no blank');

  /* a quote of a swapped place is read against what was sent */
  const q = await p.evaluate(() => { CURP.who = { first: 'Thandiwe', last: '' }; AI.mask = null;
    const view = [{ id: 'story1', k: 'story', from: 'told', t: 'I counted the tins in Leeds twice.' }, { id: 'law1', k: 'law', from: 'record', t: 'Patience is the lowest law.' }];
    const acts = [{ id: 'do1', t: 'Write one line in the Journal.' }];
    const items = aiOut('/v1/day/read', { items: view.map(mirrorSend), actions: acts }).body.items;
    const said = { line: { text: 'You wrote \u201c' + items[0].t.replace(/\.$/, '') + '\u201d. Patience is the lowest law.', uses: ['story1', 'law1'] }, do: 'do1', parts: [] };
    return { sent: items[0].t, old: mirrorCheck(aiBack(said), view, acts), now: mirrorCheck(said, mirrorAsSent(view, items), acts) }; });
  ok(!/Leeds/.test(q.sent) && !q.old.ok && q.now.ok, 'a quote with a swapped place passes against what was sent ' + JSON.stringify(q));

  /* their own name when it is also a word, and what their birth gives away */
  const own = await p.evaluate(() => { CURP.who = { first: 'Will', last: '', born: { date: '1987-04-03', time: '04:15', place: 'Durban, South Africa' } };
    const one = t => { AI.mask = null; return aiOut('/v2/talk/reply', { text: t }).body.text; };
    return { word: one('I will try. Will you help me?'), named: one('I am will and I am tired.'), born: one('I was born at 04:15 in durban.'),
      said: (AI.mask = null, aiOut('/v1/voice/synthesize', { text: 'Well done, Will. I will stay.' }).body.text) }; });
  ok(own.word === 'I will try. Will you help me?', 'the word will is left alone ' + own.word);
  ok(own.named === 'I am [name] and I am tired.', 'their name, said as theirs, is a blank ' + own.named);
  ok(!/04:15|durban/i.test(own.born), 'a birth time and place written out are left out ' + own.born);
  ok(own.said === 'Well done. I will stay.', 'a spoken line leaves the name out ' + own.said);
  ok(errs.length === 0, 'no page error ' + errs);
  await b.close();
  console.log('===== ' + PASS + ' passed, ' + FAIL + ' failed =====');
  process.exit(FAIL ? 1 : 0);
})();
