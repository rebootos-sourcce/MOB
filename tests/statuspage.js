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
        a status outside the vocabulary words, a count that does not add up, an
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
     5  the page fetches nothing and asks not to be indexed. One link
        leaves it, the feedback link, and it must be exactly the product's
        own Discord invite, read out of atuned_src/ui/account.js at run
        time so the two cannot drift, opened with no referrer.
     7  the items behind a count, added 13 December. Every counted module
        that lists items draws them as a list behind a button that says
        whether it is open, exactly total of them, the first done marked
        done and the rest open, and every item name is held to the same
        refusals as a module name, planted bad items first.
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
  ['items without a count', {name: 'Body map', status: 'held', items: ['Charge to body math', 'Nerve paths']}],
  ['fewer items than the total', {...good, done: 1, total: 3, items: ['Charge to body math', 'Nerve paths']}],
  ['items that are not a list', {...good, done: 1, total: 1, items: 'Charge to body math'}],
  ['an item with a pull request number', {...good, done: 1, total: 2, items: ['Nerve paths #311', 'Body legend']}],
  ['an item with a PR number spelled out', {...good, done: 1, total: 2, items: ['Nerve paths PR 311', 'Body legend']}],
  ['an item with a deny term', {...good, done: 1, total: 2, items: ['Nerve paths', 'Billing page']}],
  ['an item with a person', {...good, done: 1, total: 2, items: ['Nerve paths', "Jim's review"]}],
  ['an item with an em dash', {...good, done: 1, total: 2, items: ['Nerve paths \u2014 cited', 'Body legend']}],
  ['an item with markup', {...good, done: 1, total: 2, items: ['<i>Nerve</i> paths', 'Body legend']}],
  ['an item that is not a string', {...good, done: 1, total: 2, items: ['Nerve paths', 7]}],
  ['a repeated item', {...good, done: 1, total: 2, items: ['Nerve paths', 'nerve paths']}],
  ['now that is not a boolean', {...good, now: 'yes'}],
  ['since without a count', {name: 'Body map', status: 'held', since: '2026-12-01'}],
  ['since that is not a date', {...good, since: '1 Dec'}],
  ['since after the board\'s own updated date', {...good, since: '2026-12-13'}],
];
for (const [what, m] of PLANTS) {
  const bad = S.check(one(m), NAMES);
  ok(bad.length > 0, 'the check passed a module carrying ' + what + ', so it is not trusted');
}
ok(S.check({updated: '12 Dec', modules: [good]}, NAMES).length > 0, 'the check passed an updated date that is not YYYY-MM-DD');
ok(S.check({updated: '2026-12-12', modules: [good, good]}, NAMES).length > 0, 'the check passed two modules with one name');
ok(S.check({updated: '2026-12-12', modules: [good], extra: 1}, NAMES).length > 0, 'the check passed an unknown top level key');
ok(S.check(one(good), NAMES).length === 0, 'the check refused a clean module: ' + S.check(one(good), NAMES).join('; '));
const four = {updated: '2026-12-12', modules: [0, 1, 2, 3].map(i => ({...good, name: 'Body map ' + i, now: true}))};
ok(S.check(four, NAMES).length > 0, 'the check passed four modules carrying now true, past the cap of three');
const three = {updated: '2026-12-12', modules: [0, 1, 2].map(i => ({...good, name: 'Body map ' + i, now: true}))};
ok(S.check(three, NAMES).length === 0, 'the check refused three modules carrying now true, which is the cap he set: ' + S.check(three, NAMES).join('; '));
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
const cards = html.match(/<article class="mod[ "]/g) || [];
ok(cards.length === data.modules.length, 'the page draws ' + cards.length + ' cards for ' + data.modules.length + ' modules');
for (const m of data.modules) {
  const esc = m.name.replace(/&/g, '&amp;').replace(/'/g, '&#39;');
  const n = html.split('<h2>' + esc + '</h2>').length - 1;
  ok(n === 1, m.name + ' is drawn ' + n + ' times');
  if ('done' in m) {
    const pct = Math.round(100 * m.done / m.total);
    ok(html.includes('<h2>' + esc + '</h2>') && new RegExp('<h2>' + esc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</h2>[\\s\\S]*?<span class="pct">' + pct + '%</span>(?:<span class="delta[^>]*>[\\s\\S]*?</span>)?(?:<span class="since[^>]*>[\\s\\S]*?</span>)?<span class="of">' + m.done + ' of ' + m.total + '</span>').test(html),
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
const acct = fs.readFileSync(path.join(ROOT, 'atuned_src', 'ui', 'account.js'), 'utf8').match(/COMMUNITY_INVITE\s*=\s*'([^']+)'/);
ok(!!acct && acct[1] === S.FEEDBACK_URL, 'the page\'s feedback link ' + S.FEEDBACK_URL + ' is not the product\'s own invite ' + (acct ? acct[1] : '(not found in account.js)'));
const fbEsc = S.FEEDBACK_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const fb = html.match(new RegExp('<a[^>]* href="' + fbEsc + '"[^>]*>', 'g')) || [];
ok(fb.length === 1, 'the feedback link is drawn ' + fb.length + ' times, and it should be once');
ok(fb.length === 1 && /rel="noopener noreferrer"/.test(fb[0]) && /referrerpolicy="no-referrer"/.test(fb[0]), 'the feedback link does not open with no opener and no referrer');
ok(fb.length === 1 && /<header>[\s\S]*<\/header>/.exec(html)[0].includes(fb[0]), 'the feedback link is not in the header');
const prodEsc = S.PRODUCT_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const prod = html.match(new RegExp('<a[^>]* href="' + prodEsc + '"[^>]*>', 'g')) || [];
ok(prod.length === 1, 'the link back to the live product is drawn ' + prod.length + ' times, and it should be once');
ok(prod.length === 1 && /<header>[\s\S]*<\/header>/.exec(html)[0].includes(prod[0]), 'the link back to the live product is not in the header');
const outside = html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(new RegExp('href="' + fbEsc + '"', 'g'), '').replace(new RegExp('href="' + prodEsc + '"', 'g'), '').match(/(?:src|href)\s*=\s*"(?!data:|#)[^"]*"|url\((?!data:)[^)]*\)|@import/g) || [];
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

console.log('--- 7. the items behind a count ---');
let listed = 0;
data.modules.forEach((m, i) => {
  if (!Array.isArray(m.items)) return;
  listed++;
  const id = 'items-' + S.squash(m.name);
  const btn = new RegExp('<button type="button" class="num open-items" aria-expanded="false" aria-controls="' + id + '"');
  ok(btn.test(html), m.name + ' has items and no button that opens them');
  const pop = html.match(new RegExp('<div class="pop" id="' + id + '"[^>]*><ul>([\\s\\S]*?)</ul></div>'));
  ok(!!pop, m.name + ' has no list behind its count');
  if (!pop) return;
  const lis = pop[1].match(/<li[^>]*>[\s\S]*?<\/li>/g) || [];
  ok(lis.length === m.total, m.name + ' lists ' + lis.length + ' items for ' + m.total);
  const doneLis = lis.filter(l => l.startsWith('<li class="d">'));
  ok(doneLis.length === m.done, m.name + ' marks ' + doneLis.length + ' done for ' + m.done);
  lis.forEach((l, j) => {
    const nm = m.items[j].replace(/&/g, '&amp;').replace(/'/g, '&#39;');
    ok(l.includes(nm), m.name + ' item ' + (j + 1) + ' is not "' + m.items[j] + '"');
    ok((j < m.done) === l.startsWith('<li class="d">') && l.includes(j < m.done ? 'Done: ' : 'Open: '), m.name + ' item ' + (j + 1) + ' is marked the wrong way round');
  });
});
ok(listed > 0, 'no module in the real file lists its items, so nothing here was checked');
ok(/document\.addEventListener\('keydown'[\s\S]*?Escape/.test(html), 'the list has no way to close from the keyboard');
ok(/@media \(hover:hover\)\{\.mod\.has-items[^{]*:hover \.pop\{display:block\}/.test(html) && /button\.num:focus-visible\) \.pop\{display:block\}/.test(html),
  'the list does not open on hover and on keyboard focus as well as on a press');
console.log('  ' + listed + ' modules list their items, each one checked item by item');

console.log('--- 8. right now, capped at three, 17 December ---');
ok(!data.modules.some(m => m.now === true) ? /Nothing pinned to Right now/.test(html) : true,
  'boards/status.json has nothing pinned, and the page does not say so');
const pinnedData = {updated: '2026-12-12', modules: [
  {...good, name: 'Body map', now: true, done: 1, total: 2, since: '2026-12-01', items: ['Nerve paths', 'Body legend']},
  {name: 'Compass', status: 'building', now: true},
  {name: 'Harmonic', status: 'building', now: true, done: 2, total: 2, since: '2026-12-12', items: ['Torus', 'Hum']},
  {name: 'Avatar', status: 'partial'},
]};
ok(S.check(pinnedData, NAMES).length === 0, 'three pinned modules, at the cap, were refused: ' + S.check(pinnedData, NAMES).join('; '));
const pinnedHtml = S.render(pinnedData, {});
const nowSection = (pinnedHtml.match(/<section class="now"[\s\S]*?<\/section>/) || [''])[0];
ok(nowSection.includes('Body map') && nowSection.includes('Compass') && nowSection.includes('Harmonic'), 'the right now strip is missing a pinned module');
ok(!nowSection.includes('Avatar'), 'the right now strip drew a module that was not pinned');
ok(/<span class="pct">50%<\/span>/.test(nowSection), 'a pinned module does not show its own percent in the strip');
ok(!/<p class="step"/.test(nowSection), 'the right now strip still draws the step line, pulled 18 December');
ok(/<span class="since" title="Last moved 1 Dec 2026, 11 days ago\.">11 days<\/span>/.test(nowSection),
  'a pinned module with since does not say how long it has been, his 18 December ask to track it');
ok(/<span class="since" title="Started today, 12 Dec 2026\.">started today<\/span>/.test(nowSection),
  'a pinned module that moved the same day the board was updated does not say it started today');
ok(!/Compass[\s\S]*?<span class="since"/.test(nowSection.slice(0, nowSection.indexOf('Harmonic'))),
  'a pinned module with no since prints a since badge anyway');
const idleHtml = S.render({updated: '2026-12-12', modules: [good]}, {});
ok(/Nothing pinned to Right now/.test(idleHtml), 'a file with nothing pinned does not say so plainly');
ok(!/<section class="now"[\s\S]*?Avatar/.test(idleHtml), 'the idle strip drew a module card');
for (const h of [pinnedHtml, idleHtml]) {
  const t = S.visibleText(h);
  const lk = S.leaks(t, NAMES);
  ok(lk.length === 0, 'the right now strip leaks ' + lk.join(', '));
}
console.log('  at most three pinned, each with its percent, nothing drawn past the cap');

console.log('--- 9. a problem reads first and a stuck module reads red, 24 December ---');
const flagData = {updated: '2026-12-12', modules: [
  {...good, name: 'Harmonic', status: 'partial', done: 9, total: 10, since: '2026-12-11'},
  {...good, name: 'Compass', status: 'building', done: 1, total: 10, since: '2026-12-08'},
  {...good, name: 'Avatar', status: 'live', done: 2, total: 2, since: '2026-11-01'},
  {name: 'Slow ring', status: 'problem', done: 0, total: 3, since: '2026-12-12'},
]};
ok(S.check(flagData, NAMES).length === 0, 'a module marked problem was refused: ' + S.check(flagData, NAMES).join('; '));
ok(S.sortedModules(flagData.modules)[0].name === 'Slow ring', 'a problem is not the first card');
const flagHtml = S.render(flagData, {});
const cardOf = n => (flagHtml.match(/<article class="mod[\s\S]*?<\/article>/g) || []).find(c => c.includes('<h2>' + n + '</h2>')) || '';
ok(/ data-stuck>/.test(cardOf('Compass')) && /<span class="since stuck"[^>]*>stuck 4 days<\/span>/.test(cardOf('Compass')), 'a module that has not moved in ' + S.STUCK_DAYS + ' days is not flagged as stuck');
ok(!/stuck/.test(cardOf('Harmonic')), 'a module that moved yesterday is flagged as stuck');
ok(!/stuck/.test(cardOf('Avatar')), 'a finished module is flagged as stuck');
ok(/\.mod\[data-stuck\]\{border-color:rgba\(224,122,110/.test(flagHtml) && /\.since\.stuck\{color:var\(--flag\)/.test(flagHtml), 'a stuck module is not drawn in the flag colour');

console.log('\nstatuspage: ' + PASS + ' passed, ' + FAIL + ' failed');
process.exit(FAIL ? 1 : 0);
