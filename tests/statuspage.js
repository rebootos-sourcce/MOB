#!/usr/bin/env node
/* ============================================================
   THE STATUS PAGE GATE, atuned.world/status. 12 December.

   tools/status-page.js draws boards/status.json into a page anyone with the
   address can open, so this holds what reaches it. The internal board,
   WHATS-RUNNING.md, carries pull request numbers, the names of the seats
   and reviewers, and what is waiting on the owner, and the Discord digest
   was built as a separate curated file for exactly that reason. This page
   is the same discipline: a module name, a status word and a count.

     1  the refusals are trusted first. Each planted bad module (a pull
        request number, a deny list term, a person's name, an unknown key,
        a status outside the five words, a count that does not add up, an
        em dash) must be refused, or nothing after it is believed. The
        house rule: check the tool against a known bad case first.
     2  the deny list is the Discord digest's own. DENY is read out of
        .github/workflows/whats-running-discord.yml at run time, and every
        term in it must be in the page's list, so the two cannot drift.
     3  the real file passes and draws. Every module is one card, named
        once, its percent worked out from its own count, no "undefined" or
        "NaN" anywhere, which is what the old board showed.
     4  the rendered text leaks nothing: no pull request number, no deny
        term, no person's name but the owner's first, read off the persona
        files and git's own author list, no dash the voice bans.
     5  the page fetches nothing and asks not to be indexed.
     6  the command refuses loudly: a bad file exits non zero and writes no
        page at all, so a refusal can never leave a half page live.

     node tests/statuspage.js
   ============================================================ */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const {spawnSync} = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const S = require(path.join(ROOT, 'tools', 'status-page.js'));

let PASS = 0, FAIL = 0;
const ok = (c, why) => { if (c) PASS++; else { FAIL++; console.log('  FAIL ' + why); } };

/* Names to refuse: the generator's own list, plus every author git can see.
   A shallow checkout sees few authors, so the persona files carry the floor. */
const names = new Set(S.personNames(ROOT));
const log = spawnSync('git', ['log', '--format=%an'], {cwd: ROOT, encoding: 'utf8'});
for (const a of (log.stdout || '').split('\n')) {
  for (const part of a.split(/[\s\[\]-]+/)) if (/^[A-Z][a-z]{2,}$/.test(part) && part !== 'Lance') names.add(part);
}
const NAMES = [...names];

console.log('--- 1. the refusals, against planted bad modules ---');
const good = {name: 'Body map', status: 'held', done: 16, total: 23};
const one = m => ({updated: '2026-12-12', modules: [m]});
const PLANTS = [
  ['a pull request number', {...good, name: 'Accounts #311'}],
  ['a PR number spelled out', {...good, name: 'Accounts PR 311'}],
  ['a deny term', {...good, name: 'Billing consent'}],
  ['a deny term across a gap', {...good, name: 'Reboot OS sync'}],
  ['a waiting on phrase', {...good, name: 'Waiting on review'}],
  ['a person', {...good, name: "Jim's somatic review"}],
  ['a persona', {...good, name: 'Priya pass'}],
  ['the surname', {...good, name: 'Powell queue'}],
  ['an unknown key', {...good, note: 'merged tonight'}],
  ['a status outside the five', {...good, status: 'done'}],
  ['done past total', {...good, done: 24}],
  ['done without total', {name: 'Body map', status: 'held', done: 3}],
  ['a fraction', {...good, done: 1.5}],
  ['an em dash', {...good, name: 'Body map \u2014 nerves'}],
  ['markup', {...good, name: '<b>Body</b>'}],
];
for (const [what, m] of PLANTS) {
  const bad = S.check(one(m), NAMES);
  ok(bad.length > 0, 'the check passed a module carrying ' + what + ', so it is not trusted');
}
ok(S.check({updated: '12 Dec', modules: [good]}, NAMES).length > 0, 'the check passed an updated date that is not YYYY-MM-DD');
ok(S.check({updated: '2026-12-12', modules: [good, good]}, NAMES).length > 0, 'the check passed two modules with one name');
ok(S.check({updated: '2026-12-12', modules: [good], extra: 1}, NAMES).length > 0, 'the check passed an unknown top level key');
ok(S.check(one(good), NAMES).length === 0, 'the check refused a clean module: ' + S.check(one(good), NAMES).join('; '));
console.log('  ' + PLANTS.length + ' planted modules and 3 planted files, each refused');

console.log('--- 2. the deny list is the digest\'s own ---');
const wf = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'whats-running-discord.yml'), 'utf8');
const dm = wf.match(/^\s*DENY:\s*"([^"]+)"/m);
ok(!!dm, 'whats-running-discord.yml has no DENY line to read');
if (dm) {
  const theirs = dm[1].split(',').map(s => s.trim()).filter(Boolean);
  const lost = theirs.filter(t => !S.DENY.some(m => m.toLowerCase() === t.toLowerCase()));
  ok(lost.length === 0, 'the page\'s DENY is missing the digest\'s ' + lost.join(', '));
  console.log('  ' + theirs.length + ' digest terms, all carried');
}

console.log('--- 3. the real file passes and draws ---');
const file = path.join(ROOT, 'boards', 'status.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const issues = S.check(data, NAMES);
ok(issues.length === 0, 'boards/status.json is refused: ' + issues.join('; '));
const html = S.render(data, {build: 'abcdef0123456789abcdef0123456789abcdef01', when: '2026-12-12T21:00:00Z'});
const cards = html.match(/<article class="mod"/g) || [];
ok(cards.length === data.modules.length, 'the page draws ' + cards.length + ' cards for ' + data.modules.length + ' modules');
for (const m of data.modules) {
  const esc = m.name.replace(/&/g, '&amp;').replace(/'/g, '&#39;');
  const n = html.split('<h2>' + esc + '</h2>').length - 1;
  ok(n === 1, m.name + ' is drawn ' + n + ' times');
  if ('done' in m) {
    const pct = Math.round(100 * m.done / m.total);
    ok(html.includes('<h2>' + esc + '</h2>') && new RegExp('<h2>' + esc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</h2>[\\s\\S]*?<span class="pct">' + pct + '%</span><span class="of">' + m.done + ' of ' + m.total + '</span>').test(html),
      m.name + ' does not show ' + pct + '% and ' + m.done + ' of ' + m.total);
  }
}
const text = S.visibleText(html);
ok(!/undefined|NaN|null/.test(text), 'the page prints undefined, NaN or null: ' + (text.match(/.{0,30}(undefined|NaN|null).{0,30}/) || [''])[0]);
ok(text.includes('Updated ') && text.includes('Build abcdef0'), 'the page does not say when it was updated and which build it is');
console.log('  ' + data.modules.length + ' modules, each one card, updated ' + data.updated);

console.log('--- 4. the rendered text leaks nothing ---');
const leaks = S.leaks(text, NAMES);
ok(leaks.length === 0, 'the page text carries ' + leaks.join(', '));
ok(!/#\d/.test(text), 'the page text carries a # followed by a digit');
ok(!/[\u2014\u2013]/.test(html), 'the page carries an em or en dash');
for (const f of ['tools/status-page.js', 'tests/statuspage.js', 'boards/status.json']) {
  ok(!/[\u2014\u2013]/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')), f + ' carries an em or en dash');
}
console.log('  ' + NAMES.length + ' names and ' + S.DENY.length + ' deny terms, none in ' + text.length + ' characters');

console.log('--- 5. the page fetches nothing and is not indexed ---');
const outside = html.replace(/<svg[\s\S]*?<\/svg>/g, '').match(/(?:src|href)\s*=\s*"(?!data:|#)[^"]*"|url\((?!data:)[^)]*\)|@import/g) || [];
ok(outside.length === 0, 'the page reaches outside itself: ' + outside.join(', '));
ok(/<meta name="robots" content="noindex,nofollow">/.test(html), 'the page does not ask search engines to leave it out');
ok(/Content-Security-Policy" content="default-src 'none'/.test(html), 'the page carries no content security policy refusing the network');

console.log('--- 6. the command refuses loudly and writes nothing ---');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'statuspage-'));
try {
  const badIn = path.join(tmp, 'bad.json'), badOut = path.join(tmp, 'bad.html');
  fs.writeFileSync(badIn, JSON.stringify(one({...good, name: 'Accounts #311'})));
  const r = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'status-page.js'), '--in', badIn, '--out', badOut], {encoding: 'utf8'});
  ok(r.status !== 0, 'the command exited 0 on a file carrying a pull request number');
  ok(!fs.existsSync(badOut), 'the command wrote a page from a refused file');
  const goodOut = path.join(tmp, 'status.html');
  const g = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'status-page.js'), '--out', goodOut, '--build', 'abcdef0123', '--when', '2026-12-12T21:00:00Z'], {encoding: 'utf8'});
  ok(g.status === 0 && fs.existsSync(goodOut) && fs.statSync(goodOut).size > 0, 'the command did not draw the real file: ' + (g.stderr || '').trim());
} finally {
  fs.rmSync(tmp, {recursive: true, force: true});
}

console.log('\nstatuspage: ' + PASS + ' passed, ' + FAIL + ' failed');
process.exit(FAIL ? 1 : 0);
