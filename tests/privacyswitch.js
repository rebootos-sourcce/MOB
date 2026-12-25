#!/usr/bin/env node
/* ============================================================
   THE PRIVACY PAGES AND THE CODE CAN NEVER DISAGREE. 20 December.

        node tests/privacyswitch.js
        REBOOT_OS_TALK=/path/to/atuned/server/src/talk.js node tests/privacyswitch.js

   Ruling 262 (18 December, MOB PR #365): "They do not get the user's data...
   They don't get even an option." The owner paused it for the MVP on 20
   December: "Get rid of the private. Can you put that privacy ruling on pause
   for right now?" Paused, not repealed, so the ruling is one switch on each
   side and this gate reads both against every public page that says what is
   sent:

     CLIENT   SRC_TALK_MODEL_ENABLED in atuned_src/engine/srcmodel.js
     SERVER   TALK_MODEL_ENABLED in Reboot-OS atuned/server/src/talk.js, read
              when REBOOT_OS_TALK names the file or a sibling checkout holds
              it, and said out loud as not read when neither does, never
              passed over in silence
     PAGES    funnel/privacy.html and the built copy in funnel/dist, the
              plain text copy PRIVACY-POLICY.md, funnel/consumer-health-data
              .html, and the in-app What is sent group (ui/account.js)

   The rule it holds: switch ON, every page says what you say or type to SeaQ
   in Talk is sent to OpenAI to write her reply, and none says it is not;
   switch OFF, every page says the opposite, as #365 wrote it. The two sides
   must also agree with each other. A page that says one thing over a switch
   that does the other fails here by name, which is the whole point: the owner
   paused the ruling, he did not ask for a false page.

   Checked against a known bad case first, the standing rule: each page's text
   is run through the same reader with the sentence the other state needs, and
   the reader must call it wrong.

   No count is typed into this file. Read the counts off the run.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path');
const R = p => fs.readFileSync(path.resolve(__dirname, '..', p), 'utf8');
let P = 0, F = 0;
const g = n => console.log('\n' + n);
const ok = (c, m) => { if (c) { P++; console.log('  ok    ' + m); } else { F++; console.log('  FAIL  ' + m); } };

const plain = h => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
/* what a page says about written replies, read as a verdict: 'sent', 'not sent',
   or '' when it says neither or both */
function verdict(text) {
  const t = plain(text);
  const sent = /(?:say|type)s? to (?:SeaQ|Source AI)[^.]{0,80}(?:is|are) sent to OpenAI|(?<!not )(?<!never )sent to OpenAI[^.]{0,60}(?:write|writes)/i.test(t)
    || /OpenAI[^.]{0,40}writes? (?:SeaQ|her|Source AI)/i.test(t);
  const notSent = /(?:never|not) sent to OpenAI to write|no switch that sends it|does not write Source AI|no setting turns that on/i.test(t);
  return sent && notSent ? '' : sent ? 'sent' : notSent ? 'not sent' : '';
}

g('THE SWITCHES');
const cm = R('atuned_src/engine/srcmodel.js').match(/var SRC_TALK_MODEL_ENABLED=(true|false);/);
ok(!!cm, 'the client has exactly one named switch, SRC_TALK_MODEL_ENABLED');
const client = cm && cm[1] === 'true';
ok(R('atuned_src/engine/srcmodel.js').split('SRC_TALK_MODEL_ENABLED=').length === 2, 'and it is assigned in one place only');
let server = null, serverWhere = '';
const cand = [process.env.REBOOT_OS_TALK, path.resolve(__dirname, '..', '..', 'Reboot-OS', 'atuned', 'server', 'src', 'talk.js')].filter(Boolean);
for (const f of cand) { try { const s = fs.readFileSync(f, 'utf8'); const m = s.match(/export const TALK_MODEL_ENABLED = (true|false);/); if (m) { server = m[1] === 'true'; serverWhere = f; break; } } catch (e) { /* not here */ } }
if (server === null) console.log('  note  the server file was not found, so the server switch was NOT read this run (set REBOOT_OS_TALK); the Reboot-OS suite holds it on that side');
else ok(server === client, 'the server switch (' + serverWhere + ') agrees with the client: server ' + server + ', client ' + client);

g('THE READER, CHECKED AGAINST BOTH WRONG PAGES FIRST');
ok(verdict('<p>What you say or type to SeaQ in Talk is sent to OpenAI to write her reply.</p>') === 'sent', 'a page that says it is sent reads as sent');
ok(verdict('<p>What you say or type to it is not sent to OpenAI to write a reply, and there is no switch that sends it.</p>') === 'not sent', 'a page that says it is not sent reads as not sent');
ok(verdict('<p>Voice goes to OpenAI.</p>') === '', 'a page that says neither reads as neither');

g('THE PAGES SAY WHAT THE CODE DOES');
const want = client ? 'sent' : 'not sent';
const pages = [
  ['funnel/privacy.html', R('funnel/privacy.html')],
  ['funnel/dist/privacy.html', R('funnel/dist/privacy.html')],
  ['PRIVACY-POLICY.md', R('PRIVACY-POLICY.md')],
];
for (const [n, t] of pages) ok(verdict(t) === want, n + ' says "' + want + '" and the client switch is ' + (client ? 'on' : 'off') + ': read as "' + verdict(t) + '"');
for (const [n, t] of pages) {
  const table = plain(t);
  if (client) {
    ok(/talk or type to SeaQ in Talk/.test(table) && /Our server,? which passes it to OpenAI|Our server, which passes it to OpenAI/.test(table), n + ' has the Talk row in the what leaves your device table, with who gets it');
    ok(/Reply counts/.test(table), n + ' says the server keeps a count of replies, which it does while replies are on');
    ok(!/does not write Source AI|It does not write/.test(table), n + ' no longer says OpenAI does not write replies');
  } else {
    ok(!/talk or type to SeaQ in Talk/.test(table), n + ' has no Talk row while the ruling holds');
  }
}
/* the other companies that hear something, named where the page already says so */
for (const [n, t] of pages) {
  const table = plain(t);
  ok(/Chrome sends it to Google/.test(table), n + ' still names Google for Chrome speech recognition');
  ok(/OpenAI/.test(table) && /turned into sound|generates AI speech|AI narration/.test(table), n + ' still names OpenAI for the voice');
}
const chd = plain(R('funnel/consumer-health-data.html'));
ok(client ? /what you say or type to SeaQ in Talk/i.test(chd) : !/what you say or type to SeaQ in Talk/i.test(chd), 'funnel/consumer-health-data.html matches the switch');
const chdDist = plain(R('funnel/dist/consumer-health-data.html'));
ok(client ? /what you say or type to SeaQ in Talk/i.test(chdDist) : !/what you say or type to SeaQ in Talk/i.test(chdDist), 'funnel/dist/consumer-health-data.html matches the switch');
const acc = R('atuned_src/ui/account.js');
ok(client ? /goes\s*'\s*\+\s*'through our server to OpenAI/.test(acc.replace(/\s+/g, ' ')) || /through our server to OpenAI, which writes her reply/.test(acc.replace(/'\s*\+\s*'/g, '').replace(/\s+/g, ' ')) : !/through our server to OpenAI, which writes/.test(acc.replace(/'\s*\+\s*'/g, '')), 'the in-app What is sent group matches the switch');

g('THE SOUND OF HIS VOICE');
/* 24 December: talking with SeaQ sends the sound to ElevenLabs (ui/ears.js), so
   every page that lists who gets what names them, says what it is, that we do
   not keep it, and where it is turned off. Read against the page from before. */
const hears = t => { const s = plain(t); return /talk with SeaQ out loud/.test(s) && /sound of your voice/.test(s) && /ElevenLabs/.test(s) && /(?:do not (?:keep|store) the sound)/.test(s) && /under Settings, Privacy/.test(s); };
ok(!hears('You press Record to speak a story. The sound of your voice goes to your browser\'s maker. We never get the sound.'), 'the page from before reads as not saying it');
for (const [n, t] of pages) ok(hears(t) && /passes the sound and nothing else to ElevenLabs/.test(plain(t)) && /do not promise that it keeps nothing/.test(plain(t)), n + ' says ElevenLabs gets the sound of his voice, that we do not keep it, and where to turn it off');
for (const n of ['funnel/consumer-health-data.html', 'funnel/dist/consumer-health-data.html']) { const t = plain(R(n)); ok(/sound also goes through our server to ElevenLabs/.test(t) && /do not keep the sound/.test(t) && !/never get the sound/.test(t), n + ' says the same'); }
ok(/ElevenLabs/.test(plain(R('funnel/dist/terms.html'))), 'the terms list ElevenLabs');
ok(/sound of your voice goes through our server to ElevenLabs, which turns it into text\. We do not keep it\./.test(acc) && /'acears'/.test(acc), 'the in-app What is sent group says it, with the switch on the same page');

g('THE STAMPS AND THE VOICE');
/* the pause's day or later: the page said something new on 24 December (the core journey count) and
   its stamp moved with it, so the day is read as a day and an older stamp still fails */
const stamp = Date.parse((/Last changed (\d{1,2} [A-Z][a-z]+ \d{4})/.exec(plain(R('funnel/privacy.html'))) || [])[1] + ' UTC');
ok(stamp >= Date.parse('20 December 2026 UTC') || !client, 'the privacy page carries the date of the pause or a later change');
ok(!/[\u2014\u2013]/.test(R('funnel/privacy.html').replace(/<[^>]*>/g, '')), 'no em or en dash in the privacy page text');
ok(!/Source AI/.test(plain(R('funnel/privacy.html'))) || !client, 'the shown name on the page is SeaQ');

console.log('\n===== ' + P + ' passed, ' + F + ' failed =====');
process.exit(F ? 1 : 0);
