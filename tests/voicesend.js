#!/usr/bin/env node
/* ============================================================
   WHAT THE VOICE IS SENT. 19 December, ruling 262: "They do not get the
   user's data."

        NODE_PATH=$(npm root -g) node tests/voicesend.js
        VOICESEND_HTML=file   runs against another build, for checking the checker

   Every spoken line goes to the Worker's voice route, and the Worker hands it
   to OpenAI to be turned into sound. The written replies were taken out that
   morning and the voice was not, and the site audit of the same day found the
   opener "Hey, <first name>. What's going on?" leaving as written on the
   first press of Talk. This gate stands where the Worker is, keeps every body
   the page sends to the voice, and fails if the person's name or a word of
   their earlier journal is in any of them.

     SEAM      authVoice and authVoiceStream, the only two doors a line
               leaves by, send a line with the name taken out, and the line
               still reads: "Hey, <name>." goes as "Hey."
     OPENER    the real first press path (stSrcSpeak with no line, the way
               stMic's greeting calls it) reaches the route, so the check is
               not passing on a page that never spoke, and the body carries
               the question and not the name
     HISTORY   a reply joined to a sentence read off earlier entries is said
               without it (srcVoiceOwn), a reply with a grant and no line
               without it is not said, and no spoken call in the build hands
               a history grant to the voice
     SCREEN    the name is still on screen: srcSayNow still greets by name

   PAUSED 20 December: the owner paused ruling 262 for the MVP. The name stays
   out of the voice in both states, and the earlier-entry sentence is the one
   thing the pause lets through; HISTORY below holds the ruling with the page's
   switch off and the pause as shipped, so no assertion is gone.

   The name is a made up one no line of the product could hold by accident,
   and so is the earlier entry's word, so a hit is a leak and nothing else.

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST, the standing
   rule: run with VOICESEND_HTML at main's 801988a build it fails at SEAM and
   OPENER by name, because the name went out as written.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const NET = require('./net.js');
const SRC = process.env.VOICESEND_HTML ? path.resolve(process.env.VOICESEND_HTML) : path.resolve(__dirname, '..', 'source.html');
const CHROME = process.env.CHROME || chromium.executablePath();
let P = 0, F = 0;
const g = n => console.log('\n' + n);
const ok = (c, m) => { if (c) { P++; console.log('  ok    ' + m); } else { F++; console.log('  FAIL  ' + m); } };

const NAME = 'Zephyrine', LAST = 'Quellwater', EARLIER = 'Brackenmoor';
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const VOICE = /\.workers\.dev\/(?:v1\/voice\/synthesize|v2\/voice\/(?:capabilities|stream))$/;
const leak = t => new RegExp(NAME + '|' + LAST + '|' + EARLIER, 'i').test(String(t || ''));

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME });
  NET.guardBrowser(browser);
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e.message)));
  const sent = [];
  await pg.goto('file://' + SRC, { waitUntil: 'load' });
  await pg.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  await pg.waitForTimeout(400);
  await pg.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); });
  /* registered after guardBrowser's, so this answer wins and every body is kept */
  await pg.route(VOICE, r => {
    const q = r.request(), u = q.url();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    let body = null; try { body = JSON.parse(q.postData() || 'null'); } catch (e) {}
    if (body) sent.push({ url: u, body });
    if (/capabilities$/.test(u)) return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: JSON.stringify({ revision: 'voice-stream-mp3-1', state: 'configured-off' }) });
    if (/stream$/.test(u)) return r.fulfill({ status: 503, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: '{}' });
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: NET.WAV });
  });
  await pg.evaluate(([n, l]) => { CURP.name = n + ' ' + l; CURP.who = CURP.who || {}; CURP.who.first = n; CURP.who.last = l; }, [NAME, LAST]);

  g('SEAM · the two doors a spoken line leaves by');
  sent.length = 0;
  await pg.evaluate(n => Promise.all([
    authVoice('Hey, ' + n + '. What\u2019s going on?', 'peer_brief'),
    authVoiceStream('I hear you, ' + n + ', and that was ' + n + '\u2019s call.', 'peer_brief')]), NAME);
  await pg.waitForTimeout(200);
  const synth = sent.filter(s => /synthesize$/.test(s.url)), stream = sent.filter(s => /stream$/.test(s.url));
  ok(synth.length === 1 && stream.length === 1, 'each door reached its route once (' + synth.length + ' buffered, ' + stream.length + ' streamed)');
  ok(synth[0] && !leak(synth[0].body.text) && synth[0].body.text === 'Hey. What\u2019s going on?', 'the buffered line went without the name, and still reads: ' + JSON.stringify(synth[0] && synth[0].body.text));
  ok(stream[0] && !leak(stream[0].body.text) && stream[0].body.text === 'I hear you, and that was your call.', 'the streamed line went without the name, and still reads: ' + JSON.stringify(stream[0] && stream[0].body.text));

  g('OPENER · the first press of Talk, through the real speak path');
  sent.length = 0;
  const screen = await pg.evaluate(() => { SRC_OPENED = false; SRC_WELCOME_ACTIVE = 0; return srcSayNow(); });
  await pg.evaluate(() => stSrcSpeak(null, { rest: true }));
  for (let i = 0; i < 40 && !sent.some(s => /synthesize$|stream$/.test(s.url)); i++) await pg.waitForTimeout(100);
  const opened = sent.filter(s => /synthesize$|stream$/.test(s.url));
  ok(opened.length >= 1, 'the opener reached the voice route, so this is not passing on a page that never spoke (' + opened.length + ' sent)');
  ok(opened.length >= 1 && opened.every(s => !leak(s.body.text)), 'no opener body carries the name: ' + JSON.stringify(opened.map(s => s.body.text)));
  ok(opened.some(s => /What\u2019s going on\?/.test(s.body.text)), 'and the body is the opener itself');

  g('SCREEN · the name stays on the device');
  ok(new RegExp('^Hey, ' + NAME + '\\.').test(screen), 'srcSayNow still greets by name on screen: ' + JSON.stringify(screen));

  /* RULING 262 PAUSED FOR THE MVP, 20 December (the owner: "Get rid of the
     private. Can you put that privacy ruling on pause for right now?"). The
     earlier-entry sentence is the one thing the pause lets the voice say: the
     page ships with SRC_TALK_MODEL_ENABLED on and srcVoiceOwn then says the
     reply whole. Held below by flipping the page's switch off, so the ruling's
     own assertions still run, unchanged, and a PAUSED block holds the shipped
     state. The NAME is not part of the pause and stays out of every body in
     both states: the SEAM, OPENER and EVERY BODY sections above and below are
     untouched and run on the page as shipped. */
  g('HISTORY · a reply built on earlier entries, the ruling held (switch off in the page)');
  const ownOf = () => pg.evaluate(w => {
    const joined = 'Go for it. I\u2019m listening. Your ' + w + ' came up in other entries, too.';
    return {
      on: SRC_TALK_MODEL_ENABLED,
      joined,
      plain: srcVoiceOwn({ q: 'Go for it. I\u2019m listening.' }),
      said: srcVoiceOwn({ q: joined, historyGrant: {}, withoutHistory: 'Go for it. I\u2019m listening.' }),
      bare: srcVoiceOwn({ q: joined, historyGrant: {} })
    };
  }, EARLIER);
  const shipped = await pg.evaluate(() => SRC_TALK_MODEL_ENABLED);
  await pg.evaluate(() => { SRC_TALK_MODEL_ENABLED = false; });
  const own = await ownOf();
  ok(own.plain === 'Go for it. I\u2019m listening.', 'a reply with no grant is said as it stands');
  ok(own.said === 'Go for it. I\u2019m listening.' && !leak(own.said), 'a reply joined to an earlier entry is said without it');
  ok(own.bare === '', 'a reply with a grant and no line without it is not said at all');
  await pg.evaluate(v => { SRC_TALK_MODEL_ENABLED = v; }, shipped);
  g('HISTORY · the same, paused for the MVP (the switch as shipped)');
  ok(shipped === true, 'the page ships with the one switch on');
  const paused = await ownOf();
  ok(paused.said === paused.joined, 'paused: a reply joined to an earlier entry is said whole, the voice says what the screen shows');
  ok(paused.bare === paused.joined, 'paused: a reply with a grant and no line without it is said whole too');
  ok(paused.plain === 'Go for it. I\u2019m listening.', 'paused: a reply with no grant is said as it stands');
  const html = fs.readFileSync(SRC, 'utf8');
  const calls = (html.match(/stSrcSpeak\([^;]*?\{[^}]*historyGrant\s*:/g) || []);
  ok(/function srcVoiceOwn/.test(html) && calls.length === 0,
    'no spoken call in the build hands a history grant to the voice' + (calls.length ? ': ' + calls.map(c => c.slice(0, 60)).join(' | ') : ''));

  /* THE WRITTEN REPLY IS SHOWN THE PERSON'S OWN DATA, 20 December (the owner:
     "It needs to. It should see all that."), and the NAME is the separate
     ruling that did not move. srcModelContextNow is what srcModelAsk hands to
     the route: built here from a person whose own name sits inside an earlier
     entry, a law answer and a named feeling, it must carry the earlier entry
     (that is the order) and not the name, and nothing of it may reach the
     voice route, which this file keeps every body of. */
  g('CONTEXT · the data a written reply is shown carries the entry and not the name, and rides no voice body');
  const made = await pg.evaluate(([n, l, e]) => {
    CURP.story = CURP.story || { entries: [] }; CURP.story.entries = CURP.story.entries || [];
    CURP.story.entries.push({ t: '2026-12-01T10:00:00.000Z', text: n + ' told ' + l + ' about ' + e + ' at dinner.' });
    /* ALL TWENTY ONE ANSWERED, 20 December: the CQ is sent only once every law is in (cqFigure), so a fixture of eight read as no CQ. The eight keep 1 to 8 and the other thirteen sit at 5, so the six laws sent (lowest and highest three) are the ones this fixture always sent. */
      SINAMES.forEach((nm, i) => { const v = i < 8 ? i + 1 : 5; CURP.laws = CURP.laws || {}; CURP.laws[nm] = v; S.law[nm] = v; if (typeof LAW_UNSET !== 'undefined') LAW_UNSET[nm] = false; });
    srcHistorySync();
    const c = srcModelContextNow(srcModelWho(CURP, authSession()));
    return c && { facts: c.facts, cq: c.context.cq, past: c.context.pastEntries || [], laws: (c.context.laws || []).length };
  }, [NAME, LAST, EARLIER]);
  ok(made && made.laws === 6 && typeof made.cq === 'number', 'the page builds the data from its own record: ' + JSON.stringify(made && { cq: made.cq, laws: made.laws }));
  ok(made && made.past.some(t => new RegExp(EARLIER).test(t)), 'the earlier entry is in what the reply is shown, which is the order');
  ok(made && !new RegExp(NAME + '|' + LAST, 'i').test(JSON.stringify(made)), 'and the name is in none of it: ' + JSON.stringify(made && made.past));
  ok(made && made.past.some(t => /\[name\]/.test(t)), 'the bracket stands where the name was');
  ok(sent.every(s => !/Brackenmoor|\bCQ\b|\blaw is at\b/.test(JSON.stringify(s.body))), 'no voice body carries the data');
  await pg.evaluate(() => { CURP.story.entries.pop(); srcHistorySync(); });

  g('EVERY BODY · nothing the page sent this run carried the name or the earlier entry');
  ok(sent.every(s => !leak(s.body && s.body.text)), 'checked every body kept since the opener');
  ok(errs.length === 0, 'no page error' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));

  await browser.close();
  console.log('\n' + P + ' passed, ' + F + ' failed');
  process.exit(F ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
