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

g('WHAT THE REPLY IS SHOWN OF THE PERSON (20 December: "It needs to. It should see all that.")');
/* The pages must say the data goes, as plainly as the switch says it does, and
   the caps on both sides must be the same numbers. Each is read in both
   directions: with the switch off the pages may not say it, so the claim can
   never outlive the code. */
const SAYS = /your CQ[^.]{0,60}your lowest and highest laws[^.]{0,200}your heaviest imprints[^.]{0,200}reading[^.]{0,80}last three entries/i;
const SAYS_SHORT = /your CQ, laws, imprints, reading and recent entries/i;
for (const [n, t] of pages) {
  const x = plain(t);
  ok(client ? SAYS.test(x) : !SAYS.test(x), n + ' says the reply carries the CQ, laws, imprints, reading and entries exactly when the switch is on');
  ok(client ? /OpenAI keeps what it receives for up to its own stated retention/.test(x) && /we do not claim it keeps nothing/i.test(x) : true, n + ' says OpenAI keeps it, and does not claim nothing is kept');
  ok(!/never your other entries, your answers, your readings or your birth details/.test(x), n + ' no longer says the readings and entries never go (the known wrong sentence)');
  ok(!/keeps none of it|keeps nothing and trains on nothing/i.test(x.replace(/Our server[^.]*keeps none of it/gi, '')) || !client, n + ' makes no zero retention claim');
}
const chdAll = plain(R('funnel/consumer-health-data.html')), chdDistAll = plain(R('funnel/dist/consumer-health-data.html'));
for (const [n, x] of [['funnel/consumer-health-data.html', chdAll], ['funnel/dist/consumer-health-data.html', chdDistAll]]) {
  ok(client ? /What you say or type to SeaQ in Talk, with your CQ, your lowest and highest laws and their scores, your heaviest imprints, up to four lines of your reading, and up to your last three entries/.test(x) : !/your lowest and highest laws/.test(x), n + ' has the Talk row in its What we collect table, exactly when the switch is on');
  ok(!client || SAYS_SHORT.test(x), n + ' names the data in the OpenAI line');
}
const accTxt = acc.replace(/'\s*\+\s*'/g, '').replace(/\s+/g, ' ');
ok(client ? SAYS_SHORT.test(accTxt.replace(/So do /, '')) || /So do your CQ, laws, imprints, reading and recent entries/.test(accTxt) : !/your CQ, laws, imprints, reading and recent entries/.test(accTxt), 'the in-app What is sent group names the data exactly when the switch is on');
ok(!client || /Your last three entries also go to OpenAI with each reply while this is on/.test(accTxt), 'the Use my past entries switch says the entries go to OpenAI while it is on');
const sm = R('atuned_src/engine/srcmodel.js');
ok(client ? /scopes:\{utterance:true,session:true,context:true,/.test(sm) : true, 'the standing yes names the context scope');
const mx = sm.match(/var SRC_CONTEXT_MAX=\{([^}]*)\}/);
const cmx = {}; if (mx) mx[1].split(',').forEach(kv => { const [k, v] = kv.split(':'); cmx[k.trim()] = +v; });
ok(cmx.chars === 6000 && cmx.laws === 6 && cmx.imprints === 6 && cmx.reading === 4 && cmx.past === 3, 'the client caps are the ones the pages state: ' + JSON.stringify(cmx));
let ctxServer = null;
for (const f of cand) { try { ctxServer = fs.readFileSync(path.join(path.dirname(f), 'talk-context.js'), 'utf8'); break; } catch (e) { /* not here */ } }
if (ctxServer === null) console.log('  note  the server context file was not found, so its caps were NOT compared this run (set REBOOT_OS_TALK)');
else {
  const sx = ctxServer.match(/TALK_CONTEXT_MAX = Object\.freeze\(\{([^}]*)\}/), scap = ctxServer.match(/TALK_CONTEXT_MAX_CHARS = (\d+)/);
  const S = {}; if (sx) sx[1].split(',').forEach(kv => { const [k, v] = kv.split(':'); S[k.trim()] = +v; });
  ok(scap && +scap[1] === cmx.chars && S.laws === cmx.laws && S.imprints === cmx.imprints && S.reading === cmx.reading && S.pastEntries === cmx.past && S.line === cmx.line && S.entry === cmx.entry && S.name === cmx.name,
    'the server caps agree with the client caps: ' + JSON.stringify(S) + ' and ' + (scap && scap[1]));
  const tk = fs.readFileSync(cand.find(f => fs.existsSync(f)), 'utf8');
  ok(!/keeps and trains on nothing/.test(tk), 'the server header no longer claims the provider keeps nothing');
}

g('THE STAMPS AND THE VOICE');
ok(/Last changed 20 December 2026/.test(plain(R('funnel/privacy.html'))) || !client, 'the privacy page carries the date of the pause');
ok(!/[\u2014\u2013]/.test(R('funnel/privacy.html').replace(/<[^>]*>/g, '')), 'no em or en dash in the privacy page text');
ok(!/Source AI/.test(plain(R('funnel/privacy.html'))) || !client, 'the shown name on the page is SeaQ');

console.log('\n===== ' + P + ' passed, ' + F + ' failed =====');
process.exit(F ? 1 : 0);
