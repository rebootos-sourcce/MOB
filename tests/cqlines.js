/* EVERY FIXED LINE CQ CAN SAY, read off the source, for tests/cqconduct.js.
   Not a gate. A line is a string in a function or a table that speaks for CQ
   (SAYS below), that starts like a sentence and ends like one, so a line added
   tomorrow is read tomorrow and no list has to be told. Two halves of one string
   round a run time value are joined with a plain word in the gap. What a person
   reads and CQ does not say (a status, a button, a tooltip) is left out by OUT. */
'use strict';
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '..', 'atuned_src');
/* file, and the names in it that speak for CQ */
const SAYS = {
  'ui/storyui.js': /^(?:src|SRC_)/, 'ui/hub.js': /^hub/, 'ui/hubdel.js': /./, 'ui/hubsetup.js': /./, 'ui/catchui.js': /./,
  'ui/srcnod.js': /./, 'ui/sumtalk.js': /./, 'ui/morning.js': /./, 'ui/firsttests.js': /./,
  'engine/srclucid.js': /./, 'engine/cqguide.js': /^(?:cqgLine|cqgTake|cqgTrue|CQG_TAKE_ASK)$/, 'engine/threads.js': /./, 'engine/pluck.js': /./,
  'engine/catch.js': /./, 'engine/hubdel.js': /./, 'engine/hubsetup.js': /./, 'engine/hubintent.js': /./, 'engine/storyname.js': /./,
  'engine/qcheck.js': /^(?:SRC_FAMILY|SRC_RESTATE|srcFamilyCands|srcRestate|srcClarify)$/, 'engine/cqplug.js': /./, 'engine/srcthread.js': /./,
  'engine/data/quizcq.js': /^$/ };
/* names whose strings a person reads and CQ never says */
const OUT = /^(?:SRC_MARK_TIP|srcMark|srcLineTallySay|CRISIS_SAY|SRC_MODEL_SAY|srcConsent\w*|src\w*(?:Css|Html|Paint|Wire)|hub\w*(?:Css|Paint)|SRC_LINE_RULE|SRC_VOICE_SAY|morn\w*Html|srcStatus\w*)$/;
function strings(code) {
  const out = []; let i = 0, name = '', prev = '', line = 1, last = null;
  const word = () => { let j = i - 1; while (j >= 0 && /\s/.test(code[j])) j--; let k = j; while (k >= 0 && /[\w$]/.test(code[k])) k--; return code.slice(k + 1, j + 1); };
  while (i < code.length) {
    const c = code[i];
    if (c === '\n') { line++; const m = /^\s?(?:function|var|const|let) ([\w$]+)/.exec(code.slice(i + 1, i + 90)); if (m && !/^\s/.test(code[i + 1])) name = m[1]; i++; continue; }
    if (c === '/' && code[i + 1] === '*') { const j = code.indexOf('*/', i + 2); line += code.slice(i, j).split('\n').length - 1; i = j + 2; continue; }
    if (c === '/' && code[i + 1] === '/') { i = code.indexOf('\n', i); continue; }
    if (c === '/' && (/[(,=:[!&|?{};+\n]/.test(prev) || !prev || /^(?:return|typeof|case)$/.test(word()))) {
      let j = i + 1, cls = false; while (j < code.length && (cls || code[j] !== '/')) { if (code[j] === '\\') j++; else if (code[j] === '[') cls = true; else if (code[j] === ']') cls = false; j++; }
      i = j + 1; prev = '/'; last = null; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1; while (code[j] !== c) { if (code[j] === '\\') j++; j++; }
      let v; try { v = JSON.parse('"' + code.slice(i + 1, j).replace(/\\'/g, "'").replace(/\\x([0-9a-f]{2})/gi, '\\u00$1').replace(/(^|[^\\])"/g, '$1\\"') + '"'); } catch (e) { v = ''; }
      const before = code.slice(Math.max(0, i - 60), i), row = { v, name, line, before };
      /* 'Your '+x+' is waiting.' : the gap is short and holds no other string */
      if (last && /^\s*\+[^'";]{1,90}\+\s*$/.test(code.slice(last.end, i)) && last.name === name) { last.v += 'work' + v; last.end = j + 1; }
      else if (last && /^\s*\+\s*$/.test(code.slice(last.end, i)) && last.name === name) { last.v += v; last.end = j + 1; }
      else { row.end = j + 1; out.push(row); last = row; }
      i = j + 1; prev = "'"; continue; }
    if (!/\s/.test(c)) prev = c;
    i++;
  }
  return out;
}
const spoken = s => /^(?:[A-Z\u201c]|I\u2019)/.test(s) && /[.?]$/.test(s) && !/[<>{}=]|https?:|^\W*$/.test(s) && /[a-z]/.test(s) && s.length < 600;
function fixedLines() {
  const seen = {}, out = [];
  for (const f of Object.keys(SAYS)) {
    const p = path.join(SRC, f); if (!fs.existsSync(p)) continue;
    for (const r of strings(fs.readFileSync(p, 'utf8'))) {
      const v = r.v.replace(/\s+/g, ' ').trim();
      if (!SAYS[f].test(r.name) || OUT.test(r.name) || !spoken(v) || /(?:status|Tell|tip|title|label|unpAttr|unp|RegExp)\([^)]*$/.test(r.before) || seen[v]) continue;
      seen[v] = 1; out.push({ line: v, at: f + ':' + r.line, by: r.name });
    }
  }
  return out;
}
module.exports = { fixedLines, strings };
if (require.main === module) fixedLines().forEach(r => console.log(r.at + ' ' + r.by + '\t' + r.line));
