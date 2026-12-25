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
        request number, a deny list term, a person's name, an unknown key, a
        state outside the words, an em dash) must be refused, or nothing after
        it is believed. The house rule: a known bad case first.
     2  the deny list is the Discord digest's own, read at run time.
     3  the real file passes and draws. Every module is one row, named once,
        with its percent and its done over total counted here from its own
        items, and no "undefined" or "NaN" anywhere.
     4  the rendered text leaks nothing.
     5  the page fetches nothing and asks not to be indexed. One link leaves
        it, the product's own Discord invite, opened with no referrer.
     6  the command refuses loudly and writes no page from a refused file.
     7  the items behind a count, one by one, each in the right state, with
        its proof, and a way to open them by hover, focus and press.
     8  24 December: no count is ever typed. A typed done or total that its
        items do not add up to is refused, a done with no proof is refused,
        and the alpha number is added up again here.
     9  a problem and a stuck module read first and in red, and the state a
        module claims is the state its items show.
   tests/statuspagefit.js measures the one screen in a real browser.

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
const I = (n, st, p) => Object.assign({n, s: st}, p ? {p} : {});
const base = [I('Charge to body math', 'done', 'abcdef012'), I('Nerve paths', 'try', 'abcdef013'), I('Body legend', 'open')];
const good = {name: 'Body map', status: 'partial', since: '2026-12-12', next: 'Draw the legend', who: 'team', items: base};
const without = (o, ...k) => { const c = {...o}; for (const x of k) delete c[x]; return c; };
const item = it => ({...good, items: [...base, it]});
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
  ['a status outside the words', {...good, status: 'done'}],
  ['an em dash', {...good, name: 'Body map \u2014 nerves'}],
  ['markup', {...good, name: '<b>Body</b>'}],
  ['done past what its items show', {...good, done: 2}],
  ['done under what its items show', {...good, done: 0}],
  ['a total its items do not add up to', {...good, total: 4}],
  ['a typed count with no items', {name: 'Body map', status: 'held', next: 'Wait', who: 'team', done: 3, total: 4}],
  ['a fraction', {...good, done: 1.5}],
  ['items that are not a list', {...good, items: 'Charge to body math'}],
  ['an empty list', {...good, items: []}],
  ['an item with a pull request number', item(I('Nerve pads #311', 'open'))],
  ['an item with a PR number spelled out', item(I('Nerve pads PR 311', 'open'))],
  ['an item with a deny term', item(I('Billing page', 'open'))],
  ['an item with a person', item(I("Jim's review", 'open'))],
  ['an item with an em dash', item(I('Nerve pads \u2014 cited', 'open'))],
  ['an item with markup', item(I('<i>Nerve</i> pads', 'open'))],
  ['an item that is a bare string', item('Nerve pads')],
  ['an item with a state outside the words', item(I('Nerve pads', 'ready'))],
  ['an item with an unknown key', item({n: 'Nerve pads', s: 'open', note: 'x'})],
  ['a repeated item', item(I('nerve paths', 'open'))],
  ['a done item with no proof', item(I('Nerve pads', 'done'))],
  ['a live item with no proof', item(I('Nerve pads', 'try'))],
  ['a pick with no word of what shipped', item(I('Nerve pads', 'pick'))],
  ['a proof with a pull request number', item(I('Nerve pads', 'done', 'merged in #311'))],
  ['a proof with a person', item(I('Nerve pads', 'done', 'read by Priya'))],
  ['a next step with a deny term', {...good, next: 'Rotate the secret'}],
  ['a next step with nobody on it', without(good, 'who')],
  ['open work with no next step', without(good, 'next', 'who')],
  ['a who outside the words', {...good, who: 'later'}],
  ['alpha that is not true or false', {...good, alpha: 'yes'}],
  ['alpha with no items to count', {name: 'Body map', status: 'held', next: 'Wait', who: 'team', alpha: true}],
  ['live with an open item', {...good, status: 'live'}],
  ['partial with every item done', {...good, items: [base[0]]}],
  ['building with nothing being built', {...good, status: 'building'}],
  ['partial while an item is being built', item(I('Nerve pads', 'doing'))],
  ['since without a count', {name: 'Body map', status: 'held', next: 'Wait', who: 'team', since: '2026-12-01'}],
  ['since that is not a date', {...good, since: '1 Dec'}],
  ['since after the board\'s own updated date', {...good, since: '2026-12-13'}],
  ['open work with no since', without(good, 'since')],
];
for (const [what, m] of PLANTS) {
  const bad = S.check(one(m), NAMES);
  ok(bad.length > 0, 'the check passed a module carrying ' + what + ', so it is not trusted');
}
const FILES = [
  ['an updated date that is not YYYY-MM-DD', {...one(good), updated: '12 Dec'}],
  ['two modules with one name', {updated: '2026-12-12', modules: [good, good]}],
  ['an unknown top level key', {...one(good), extra: 1}],
  ['an alpha date that is not a date', {...one(good), alpha: 'January'}],
  ['a line for the owner with a person', {...one(good), you: [{n: 'Call Priya', why: 'She knows'}]}],
  ['a P0 mark that is not true', {...one(good), you: [{n: 'Pay once', why: 'So a card works', p0: 'yes'}]}],
  ['a P0 under a line that is optional', {...one(good), you: [{n: 'Look at it', why: 'If you like'}, {n: 'Pay once', why: 'So a card works', p0: true}]}],
  ['a line for the owner with no reason', {...one(good), you: [{n: 'Pay once'}]}],
  ['a list for the owner that is not short', {...one(good), you: Array.from({length: S.YOU_MAX + 1}, (_, i) => ({n: 'Thing ' + i, why: 'Because'}))}],
];
for (const [what, d] of FILES) ok(S.check(d, NAMES).length > 0, 'the check passed ' + what);
ok(S.check(one(good), NAMES).length === 0, 'the check refused a clean module: ' + S.check(one(good), NAMES).join('; '));
ok(S.check(one({...good, done: 1, total: 3}), NAMES).length === 0, 'the check refused a typed count that agrees with its items');
console.log('  ' + PLANTS.length + ' planted modules and ' + FILES.length + ' planted files, each refused');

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
const ESC = t => t.replace(/&/g, '&amp;').replace(/'/g, '&#39;');
const rows = html.match(/<article class="mod"[\s\S]*?<\/article>/g) || [];
const rowOf = (h, n) => (h.match(/<article class="mod"[\s\S]*?<\/article>/g) || []).filter(r => r.includes('<h3>' + ESC(n) + '</h3>'));
/* the counts again, from the file, by this gate's own arithmetic */
const tally = m => { const c = {done: 0, pick: 0, try: 0, doing: 0, open: 0}; for (const it of m.items || []) c[it.s]++; return {...c, done: c.done + c.pick, total: (m.items || []).length}; };
const front = data.modules.filter(m => m.status !== 'held'), later = data.modules.filter(m => m.status === 'held');
const foot = (html.match(/<section class="grp later"[\s\S]*?<\/section>/) || [''])[0];
ok(foot.includes('<h3>Backlog, ' + later.length + ' cards</h3>') && later.every(m => foot.includes(ESC(m.name)) && foot.includes(ESC(m.about))), 'the backlog line does not hold every held card and where it came from');
for (const m of data.modules) ok(!!m.about, m.name + ' does not say what it is and where it came from');
ok(rows.length === front.length, 'the page draws ' + rows.length + ' rows for ' + data.modules.length + ' modules');
for (const m of front) {
  const mine = rowOf(html, m.name);
  ok(mine.length === 1, m.name + ' is drawn ' + mine.length + ' times');
  if (!m.items || !mine[0]) continue;
  const c = tally(m), pct = Math.floor(100 * c.done / c.total);
  ok(mine[0].includes('<span class="pct">' + pct + '%</span><span class="of">' + c.done + '/' + c.total + '</span>'), m.name + ' does not show ' + pct + '% and ' + c.done + '/' + c.total);
  ok(!('done' in m) && !('total' in m), m.name + ' types a count in boards/status.json, and the page counts it');
}
const text = S.visibleText(html);
ok(!/undefined|NaN|null/.test(text), 'the page prints undefined, NaN or null: ' + (text.match(/.{0,30}(undefined|NaN|null).{0,30}/) || [''])[0]);
ok(text.includes('Updated ') && text.includes('Build abcdef0'), 'the page does not say when it was updated and which build it is');
console.log('  ' + data.modules.length + ' modules, each one row, updated ' + data.updated);

console.log('--- 4. the rendered text leaks nothing ---');
const leaks = S.leaks(text, NAMES);
ok(leaks.length === 0, 'the page text carries ' + leaks.join(', '));
ok(!/#\d/.test(text), 'the page text carries a # followed by a digit');
ok(!/[\u2014\u2013]/.test(html), 'the page carries an em or en dash');
for (const f of ['tools/status-page.js', 'tests/statuspage.js', 'tests/statuspagefit.js', 'boards/status.json']) {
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
for (const m of front) {
  const r = rowOf(html, m.name)[0] || '', id = 'items-' + S.squash(m.name);
  ok(r.includes('<button type="button" class="row" aria-expanded="false" aria-controls="' + id + '">') && r.includes('<div class="pop" id="' + id + '"'), m.name + ' has no button that opens it');
  ok(r.includes(ESC(m.about)), m.name + ' does not show what it is');
  if (m.next) ok(r.includes(ESC(m.next)) && r.includes(S.WHO[m.who]), m.name + ' does not say what comes next and who it is with');
  if (!m.items) continue;
  listed++;
  const lis = r.match(/<li class="[a-z]+"[\s\S]*?<\/li>/g) || [], c = tally(m);
  ok(lis.length === c.total, m.name + ' lists ' + lis.length + ' items for ' + c.total);
  for (const it of m.items) {
    const li = lis.filter(l => l.includes('</span>' + ESC(it.n) + '<') );
    ok(li.length === 1 && li[0].startsWith('<li class="' + it.s + '"') && li[0].includes(S.ITEM[it.s].label + ': '), m.name + ', "' + it.n + '" is not drawn once as ' + it.s);
    ok(li.length === 1 && (!it.p || li[0].includes('<small>' + ESC(it.p) + '</small>')), m.name + ', "' + it.n + '" does not show its proof');
  }
}
ok(listed > 0, 'no module in the real file lists its items, so nothing here was checked');
ok(/addEventListener\('keydown'[\s\S]*?Escape/.test(html), 'the list has no way to close from the keyboard');
ok(/addEventListener\('mouseenter'/.test(html) && /addEventListener\('focus'/.test(html) && /addEventListener\('click'/.test(html), 'the list does not open on hover, focus and press');
for (const y of data.you || []) ok(html.includes('<h3>' + ESC(y.n) + '</h3>') && html.includes(ESC(y.why)), 'the owner\'s list does not draw "' + y.n + '"');
console.log('  ' + listed + ' modules list their items, each one checked item by item');

console.log('--- 8. the alpha number is added up, never typed ---');
const need = data.modules.filter(m => m.alpha === true).map(tally);
const sum = k => need.reduce((a, c) => a + c[k], 0);
ok(need.length > 0, 'no module is marked as needed for the alpha');
const head = html.match(/<header>[\s\S]*<\/header>/)[0];
ok(head.includes('<span class="big">' + Math.floor(100 * sum('done') / sum('total')) + '%</span>'), 'the strip does not show the alpha percent its items add up to');
ok(!sum('try') || head.includes('<b>' + Math.floor(100 * (sum('done') + sum('try')) / sum('total')) + '%</b> live'), 'the strip does not show the live percent its items add up to');
ok(head.includes(sum('done') + ' of ' + sum('total')), 'the strip does not say what the alpha percent counts');
const drawn = [...head.matchAll(/<span class="t-[a-z]+"[^>]*>[\s\S]*?<b>(\d+)<\/b>/g)].reduce((a, x) => a + Number(x[1]), 0);
ok(drawn === front.length, 'the counts by state add up to ' + drawn + ' for ' + data.modules.length + ' modules');
/* an item that lands moves the live number, and one that is tried moves done */
const alphaOf = d => { const c = S.alphaCount(d); return [c.pct, c.live]; };
const step = st => alphaOf({updated: '2026-12-12', modules: [{...good, alpha: true, items: [base[0], I('Nerve paths', st, 'abcdef013')]}]}).join();
ok(step('open') === '50,50' && step('try') === '50,100' && step('done') === '100,100', 'an item landing and then being tried does not move the alpha number: ' + [step('open'), step('try'), step('done')].join(' '));
console.log('  ' + sum('done') + ' of ' + sum('total') + ' done and ' + sum('try') + ' live and not tried, over ' + need.length + ' modules');

console.log('--- 9. a problem reads first and a stuck module reads red ---');
const mk = (name, status, since, items) => ({name, status, since, next: 'Next thing', who: 'team', items});
const flagData = {updated: '2026-12-12', modules: [
  mk('Harmonic', 'partial', '2026-12-11', base),
  mk('Compass', 'building', '2026-12-08', [...base, I('Pads', 'doing')]),
  {name: 'Avatar', status: 'live', since: '2026-11-01', items: [base[0]]},
  mk('Slow ring', 'problem', '2026-12-12', [I('Find why', 'open')]),
]};
ok(S.check(flagData, NAMES).length === 0, 'a clean board was refused: ' + S.check(flagData, NAMES).join('; '));
ok(S.sortedModules(flagData.modules, flagData.updated).map(m => m.name).join() === 'Slow ring,Compass,Harmonic,Avatar', 'the order is not problem, stuck, partial, done');
const flagHtml = S.render(flagData, {});
const redGroup = (flagHtml.match(/<section class="grp red"[\s\S]*?<\/section>/) || [''])[0];
ok(redGroup.includes('Slow ring') && redGroup.includes('Compass') && !redGroup.includes('Harmonic') && !redGroup.includes('Avatar'), 'the red group does not hold the problem and the stuck module and nothing else');
ok(/data-stuck/.test(rowOf(flagHtml, 'Compass')[0]) && /class="tag stuck">.*4 days/.test(rowOf(flagHtml, 'Compass')[0]), 'a module that has not moved in ' + S.STUCK_DAYS + ' days is not flagged as stuck');
ok(!/data-stuck/.test(rowOf(flagHtml, 'Harmonic')[0]), 'a module that moved yesterday is flagged as stuck');
ok(!/data-stuck/.test(rowOf(flagHtml, 'Avatar')[0]), 'a finished module is flagged as stuck');
ok(/\.grp\.red\{border-color:rgba\(232,132,120/.test(flagHtml) && /\.tag\.stuck\{color:var\(--flag\)/.test(flagHtml), 'a stuck module is not drawn in the flag colour');
ok(!/[^-]fill:|fill="(?!none)/.test(rowOf(flagHtml, 'Compass')[0]), 'a state mark is filled, and icons are ring, not fill');
for (const h of [flagHtml]) ok(S.leaks(S.visibleText(h), NAMES).length === 0, 'the planted board leaks ' + S.leaks(S.visibleText(h), NAMES).join(', '));
/* the page draws in the product's own typeface, which it silently lost once */
ok(/@font-face\{font-family:'Product'[^}]*url\(data:font\/woff2;base64,/.test(html), 'the page does not carry the product\'s typeface');

console.log('--- 10. what waits only on the owner ships on the pick of the team ---');
const cb = I('Colour of the ring', 'pick', 'The team ships the pale one');
const cbbData = {updated: '2026-12-25', you: [{n: 'Pay once', why: 'So a card works', p0: true}, {n: 'Look at the ring', why: 'Open the page'}], modules: [
  {name: 'Ring', status: 'live', alpha: true, since: '2026-12-01', items: [base[0], cb]},
  {name: 'Compass', status: 'live', alpha: true, since: '2026-12-01', items: [base[0]]},
  mk('Harmonic', 'partial', '2026-12-25', [...base, cb]),
]};
ok(S.check(cbbData, NAMES).length === 0, 'a could be better line is refused: ' + S.check(cbbData, NAMES).join('; '));
ok(S.check(one({...good, items: [base[0], cb]}), NAMES).length > 0, 'a card with nothing left but could be better may stay out of Done');
ok(S.count(cbbData.modules[0]).done === 2 && S.count(cbbData.modules[0]).pick === 1 && S.alphaCount(cbbData).pct === 100, 'a could be better line does not count as done');
ok(!S.isStuck(cbbData.modules[0], '2026-12-25') && S.groupOf(cbbData.modules[0], '2026-12-25') === 'live', 'a card that only the owner could better reads as stuck, or is not in Done');
const cbbHtml = S.render(cbbData, {}), ring = rowOf(cbbHtml, 'Ring')[0] || '', plain = rowOf(cbbHtml, 'Compass')[0] || '';
ok(/data-pick/.test(ring) && !/data-pick/.test(plain) && ring.match(/<svg[\s\S]*?<\/svg>/)[0] !== plain.match(/<svg[\s\S]*?<\/svg>/)[0], 'a card on the pick of the team is drawn like one that is plainly done');
ok(ring.includes(S.ITEM.pick.tip) && ring.includes('The team ships the pale one'), 'the mark does not carry its meaning and the pick');
ok(data.modules.filter(m => m.status !== 'held' && m.status !== 'live' && /\bCQ\b/.test(m.name)).length <= 3, 'more than three open cards carry CQ in the name');
/* his bar: 80 percent, and a card at it is solid, never a problem or stuck */
const ten = (n, name, status, since) => mk(name, status, since, Array.from({length: 10}, (_, i) => i < n ? I('Line ' + i, 'done', 'x1') : I('Line ' + i, 'open')));
const barData = {updated: '2026-12-25', modules: [{...ten(8, 'Eight', 'problem', '2026-12-01'), alpha: true}, {...ten(5, 'Five', 'partial', '2026-12-25'), alpha: true}, {...ten(2, 'Two', 'partial', '2026-12-25'), alpha: true}, {...ten(1, 'Beta', 'held', '2026-12-25'), alpha: true}]};
const barHtml = S.render(barData, {});
ok(S.check(barData, NAMES).length === 0, 'the bar board is refused: ' + S.check(barData, NAMES).join('; '));
ok(/<span class="big">1 of 3<\/span><span class="al">cards at 80/.test(barHtml), 'the strip does not say 1 of 3 cards at 80, held left out');
ok(S.groupOf(barData.modules[0], '2026-12-25') === 'partial' && /data-bar="solid"/.test(rowOf(barHtml, 'Eight')[0]) && !/data-stuck/.test(rowOf(barHtml, 'Eight')[0]), 'a card at 80 does not read as solid');
ok(/data-bar="below"/.test(rowOf(barHtml, 'Five')[0]) && /Below 80/.test(rowOf(barHtml, 'Five')[0]) && rowOf(barHtml, 'Beta').length === 0 && /Backlog, 1 cards[\s\S]*Beta/.test(barHtml), 'a card under 80 is not marked, or a held one is');
ok(S.sortedModules(barData.modules, '2026-12-25').map(m => m.name).join() === 'Two,Five,Eight,Beta', 'the lowest card does not come first');
const askOf = cbbHtml.match(/<article class="ask[\s\S]*?<\/article>/g) || [];
ok(askOf.length === 2 && />P0</.test(askOf[0]) && !/>P0</.test(askOf[1]) && /class="ask rest"/.test(askOf[1]), 'the owner\'s list does not mark P0 and divide it from the rest');
const at = data.modules.filter(m => m.alpha === true && m.status !== 'held').map(tally);
ok(head.includes('<span class="big">' + at.filter(c => Math.floor(100 * c.done / c.total) >= 80).length + ' of ' + at.length + '</span>'), 'the strip does not count the real cards at 80');
for (const m of data.modules.filter(x => x.pin)) ok(head.includes('<span class="big">' + Math.floor(100 * tally(m).done / tally(m).total) + '%</span><span class="al">' + m.pin + '</span>'), 'the strip does not carry ' + m.pin + ' as its own figure');
ok(['MVP', 'KPI'].every(p => data.modules.filter(m => m.pin === p).length === 1), 'MVP and KPI are not each one figure in the strip');
for (const m of data.modules) if (m.who === 'owner' && ['problem', 'building', 'partial'].includes(m.status)) ok(false, m.name + ' is open and waits on the owner, and nothing may');

/* the validation list: a readable page, and one link to it with its true count */
const vmd = fs.readFileSync(path.join(ROOT, 'VALIDATE.md'), 'utf8'), vp = S.validatePage(vmd), nums = [...vmd.matchAll(/^(\d+)\. /gm)].map(x => +x[1]);
ok(nums.length > 0 && nums.every((n, i) => n === i + 1), 'the steps in VALIDATE.md do not run 1, 2, 3');
ok((vp.match(/<ol[\s\S]*?<\/ol>/g) || []).join('').split('<li>').length - 1 === nums.length, 'the page does not draw every step');
ok(S.leaks(S.visibleText(vp), NAMES).length === 0 && !/[\u2014\u2013]/.test(vp) && !/<script/.test(vp), 'the validation page carries ' + S.leaks(S.visibleText(vp), NAMES).join(', '));
ok(S.render(data, {steps: nums.length}).split('href="/validate"').length === 2 && S.render(data, {steps: nums.length}).includes('Validate, ' + nums.length + ' steps') && !html.includes('/validate'), 'the header does not carry one link to the list');
/* live is done, and a tested line keeps a mark */
ok(data.modules.every(m => m.status === 'held' || (m.items || []).every(i => i.s !== 'try')), 'a live line on the main view is held back as to try');
const tt = rowOf(S.render(one({...good, items: [I('Nerve pads', 'done', 'abc, live, nerve test 9 passed, 0 failed'), I('Nerve paths', 'done', 'abc, live'), I('Other', 'open')]}), {}), 'Body map')[0];
ok((tt.match(/class="tt"/g) || []).length === 1 && /Nerve pads<i class="tt"/.test(tt), 'a tested line does not carry its own mark, or an untested one does');

console.log('\nstatuspage: ' + PASS + ' passed, ' + FAIL + ' failed');
process.exit(FAIL ? 1 : 0);
