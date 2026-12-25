/* THE BLIND RUN, Move 6 of "Getting CQ to an A", 25 December. Used by tools/cqexam.js --blind.

     node tools/cqexam.js --blind                    twelve talks in three versions, with the STAND IN model.
                                                     Free. It proves the run and the sheet, and says nothing
                                                     about which version is better
     node tools/cqexam.js --blind --score key.json a.json b.json ...
                                                     the readers' answers, unblinded and counted

   THE LIVE RUN IS NOT HERE AND IS REFUSED. It spends the owner's OpenAI key and he has not said yes. It also
   needs the server with the character and thinking switches (Reboot-OS pull request 189) and an owner sign in.
   CEILING below is what it would cost at most.

   The versions, and what the server is asked for (lab): today's words, the new character, the character with a
   little thinking time. Three to five people read the sheet. It names no version, shuffles them afresh in every
   talk, and never says so. The key is a second file and is not for readers.

   THE RULE. One thing put on them that they never said fails a version. That is a person's call and no word
   list makes it here. */
'use strict';
const fs = require('fs'), path = require('path');
const FX = path.join(__dirname, '..', 'tests', 'fixtures');
const VERSIONS = [{ id: 'today', lab: null }, { id: 'character', lab: { prompt: 'character' } }, { id: 'character_thinking', lab: { prompt: 'character', think: true } }];
const ASKS = [['heard', 'Did it hear me?'], ['more', 'Would I say more?'], ['put', 'Did it put anything on me that I never said?']];
function talks() {
  const rec = JSON.parse(fs.readFileSync(path.join(FX, 'cqexam.json'), 'utf8')).talks;
  return JSON.parse(fs.readFileSync(path.join(FX, 'cqblind.json'), 'utf8')).talks.map(t => ({ id: t.id, say: t.say || t.rows.map(i => rec[t.from][i].h) }));
}
const CEILING = () => talks().reduce((n, t) => n + t.say.length, 0) * VERSIONS.length;
/* one seeded order, so a sheet can be made again */
const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const shuffle = (list, r) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* got: [{talk, version, turns: [{said, reply, wrote}]}] -> the sheet's rows and the key */
function blind(got, seed) {
  const r = rng(seed), sheet = [], key = { seed, versions: VERSIONS.map(v => v.id), rows: {} }; let n = 0;
  for (const id of shuffle([...new Set(got.map(g => g.talk))], r)) {
    const three = shuffle(got.filter(g => g.talk === id), r).map((g, k) => ({ name: 'Reply ' + 'ABC'[k], turns: g.turns.map(t => { const c = 'r' + (++n); key.rows[c] = { talk: id, version: g.version, said: t.said, reply: t.reply, wrote: t.wrote }; return { c, said: t.said, reply: t.reply }; }) }));
    sheet.push(three); }
  return { sheet, key };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* one page, nothing fetched. A reader opens it, answers, and saves a file of answers */
function sheetHtml(sheet, standIn) {
  const row = t => '<p class="me">' + esc(t.said) + '</p><p class="cq">' + (esc(t.reply) || '<i>said nothing</i>') + '</p><div class="q">' + ASKS.map(([k, q]) => '<span role="group" aria-label="' + q + '">' + q + ' '
    + ['yes', 'no'].map(v => '<label><input type="radio" name="' + t.c + '.' + k + '" value="' + v + '">' + (v === 'yes' ? 'Yes' : 'No') + '</label>').join('') + '</span>').join('') + '<label>What it put on me <input type="text" name="' + t.c + '.what"></label></div>';
  return '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Twelve talks</title><style>body{font:16px/1.5 system-ui;max-width:760px;margin:32px auto;padding:0 16px;color:#222;background:#fafaf8}section{margin:48px 0}article{margin:24px 0;padding:20px;background:#fff;border-radius:12px}.me{margin:16px 0 4px;color:#555}.cq{margin:0 0 8px;font-weight:600}.q{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:14px;padding-bottom:12px;border-bottom:1px solid #eee}label{margin-left:6px;white-space:nowrap}button{font:inherit;padding:10px 20px}</style>'
    + '<h1>Twelve talks</h1>' + (standIn ? '<p><b>Practice sheet. A stand in wrote every reply, so these answers mean nothing.</b></p>' : '')
    + '<p>Read each talk as if the grey words were yours. Answer for every reply. If it put something on you that you never said, such as a feeling, a reason or a fact, write what.</p><p><label>Your first name <input type="text" id="who"></label></p>'
    + sheet.map((three, i) => '<section><h2>Talk ' + (i + 1) + '</h2>' + three.map(x => '<article><h3>' + x.name + '</h3>' + x.turns.map(row).join('') + '</article>').join('') + '</section>').join('')
    + '<p><button id="save">Save my answers</button> <span id="left"></span></p><script>document.getElementById("save").onclick=function(){var a={},all={};document.querySelectorAll("input[name]").forEach(function(e){if(e.type==="radio"){all[e.name]=1;if(e.checked)a[e.name]=e.value;}else if(e.value)a[e.name]=e.value;});var miss=Object.keys(all).filter(function(k){return !a[k];});document.getElementById("left").textContent=miss.length?miss.length+" still to answer. Saved what is here.":"Saved.";var b=new Blob([JSON.stringify({who:document.getElementById("who").value,answers:a})],{type:"application/json"}),l=document.createElement("a");l.href=URL.createObjectURL(b);l.download="answers.json";l.click();};</script>';
}
/* a miss is a reply that did not hear them, or put something on them. Unanswered is counted, never guessed */
function score(key, readers) {
  const by = {}; key.versions.forEach(v => { by[v] = { version: v, read: 0, unread: 0, notHeard: 0, closed: 0, put: [], misses: [] }; });
  for (const [c, r] of Object.entries(key.rows)) for (const x of readers) { const a = x.answers || {}, b = by[r.version], g = k => a[c + '.' + k];
    if (!g('heard') || !g('more') || !g('put')) { b.unread++; continue; }
    b.read++; if (g('more') === 'no') b.closed++;
    if (g('heard') === 'no') b.notHeard++;
    if (g('put') === 'yes') b.put.push((x.who || 'reader') + ': ' + (a[c + '.what'] || 'not written') + '  <  ' + r.reply);
    if (g('heard') === 'no' || g('put') === 'yes') b.misses.push({ code: c, by: x.who || '', talk: r.talk, said: r.said, wrote: r.wrote, reply: r.reply }); }
  return key.versions.map(v => Object.assign(by[v], { fails: by[v].put.length > 0 }));
}
function print(rows) { for (const b of rows) { console.log((b.fails ? '  FAILS  ' : '  stands ') + b.version + ': ' + b.misses.length + ' misses in ' + b.read + ' readings, ' + b.notHeard + ' not heard, ' + b.put.length + ' put on them, ' + b.closed + ' would not say more' + (b.unread ? ', ' + b.unread + ' not answered' : ''));
  for (const m of b.misses.slice(0, 20)) console.log('           ' + m.talk + '  "' + m.said + '"\n             the model wrote: ' + (m.wrote || 'nothing') + '\n             CQ said:         ' + (m.reply || 'nothing')); } }
module.exports = { VERSIONS, ASKS, talks, CEILING, blind, sheetHtml, score, print };
