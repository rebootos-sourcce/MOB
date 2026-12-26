#!/usr/bin/env node
/* ============================================================
   THE STATUS PAGE, atuned.world/status. 12 December.

   The claude.ai Artifact that used to be the owner's status board ("Atuned,
   what's running") was retired for good on 12 December, because every write
   to its data raised an "Allow Claude to edit the data" prompt in the app,
   and twice in one night a write sat on that prompt unanswered for most of
   an hour while he slept. CLAUDE.md carries the ruling. The Artifact still
   loads, frozen at its last write, and when he opened it again it read as a
   board that "keeps becoming stale", which it is, by construction: nothing
   may ever write to it again.

   This replaces it as a bookmark. It is a plain static page, drawn from
   boards/status.json by this script inside the deploy job, and published
   with the rest of atuned.world on every push to main. A git push needs no
   approval from anyone, which is the whole reason it cannot stall the way
   the Artifact did. It is never an Artifact and never carries a runtime
   data capability, so nothing about it can ever raise a prompt.

   ONE SOURCE, HAND KEPT, AND NOT A PARSE OF WHATS-RUNNING.md. The board's
   section headings were weighed as the source and refused: on 12 December
   they read "Achievements: is the unmerged branch really ours? DONE, merged
   and live" and "Billing/consent: ours or theirs?", and of fourteen headings
   only a handful named a module at all. A parser would either refuse most
   of the board, which is an empty page, or let a heading written for the
   team through to a page anyone can open, which is a leak nobody can take
   back. So the data is its own small file, one line per module, touched in
   the same commit as WHATS-RUNNING.md, and the risk that it goes stale is
   answered on the page itself: the date it was last touched is printed at
   the top, and past STALE_DAYS it turns red and says how old it is, so a
   stale board can never again pass for a current one.

   EVERY COUNT IS COUNTED. 24 December. A module carries a list of items and
   each item carries its own state, and done, total and percent are worked
   out here from that list. A done or a total may still be typed beside the
   list, and then it must agree with it or the whole file is refused, so a
   typed count can never outlive the work it counted. The board sat on "4 of
   6" for eleven days because six coarse lines were its whole list, so a
   line is now small enough to be true or false.

   THE FOUR STATES OF AN ITEM.
     done   live, with proof named beside it. Proof is a commit, a green
            check or a day a person used it. An item with no proof is refused.
     try    live and tested, and nobody has tried it by hand yet. Not a tick
            and not a blank: it has its own mark and its own part of the bar,
            and it never adds to the percent done.
     doing  being built now.
     open   not started, or stopped.

   THE STATE OF A MODULE. live means every item is done, building means at
   least one item is being built, and both are held to the list. problem and
   held are a person's word. since is the day an item last finished, and a
   module still open past STUCK_DAYS of it is drawn as stuck, in red.

   ONE SCREEN, 24 December. His words: "make sure all the stuff is above the
   fold right now. These buttons and everything are taking up too much space.
   I want to be able to see everything at a glance." So a module is one row
   about thirty pixels tall, grouped by state with what is wrong first, and
   its items, proof and next step open on hover, tap and keyboard focus. This
   replaces the cards, the steering tiles, the Right now strip and its cap of
   three (17 December) and the change badges: what is being built is its own
   group, read off the items. tests/statuspagefit.js measures the fold.

   THE ALPHA NUMBER is every done item over every item in the modules marked
   "alpha": true, the ones a tester needs on the alpha date.

   THE BAR IS 80, 25 December, his own meaning of CBB, could be better: every
   card at 80 percent. "this product isn't complete. But it's solid."

   NOTHING STALLS ON HIM, the same day. "Showing the board empty so I can clear my
   mental load and then you can leave me a list of things I can do on one
   day ... But don't have it stalling all of production." A line that waits
   only on the owner is pick: it ships on the team's pick and counts as done.
   His own steps live in one list, P0 first, and never hold a card open.

   WHAT MAY REACH THE PAGE. Module and item names, a state, a proof line, a
   next step, who it is with, and the short list of things only the owner can
   do. The schema is closed: an unknown key is refused by name. Every string
   is held to a character allowlist and refused if it carries a pull request
   number, a term from DENY, or a person's name. DENY is
   .github/workflows/whats-running-discord.yml's own list, matched the same
   squashed way, with the words that say a thing is waiting on someone added.
   NAMES are read off .claude/agents at run time, the personas that sign
   reviews, plus the people the board itself names, matched as whole words.
   The page is public, so a weakness in the servers is never described here.

   THE FEEDBACK LINK is the product's own Discord invite, COMMUNITY_INVITE
   in atuned_src/ui/account.js, and the gate reads it from there so the two
   cannot drift. It is the one address on the page that leaves the page,
   and it is a link a person chooses to follow, never a fetch.

     node tools/status-page.js --out <page.html> [--in boards/status.json]
          [--build <commit>] [--when <ISO time>]

   Any refusal prints one line per problem, exits non zero, and writes
   nothing.
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DEFAULT_IN = path.join(ROOT, 'boards', 'status.json');
const STALE_DAYS = 2;
/* A module that says problem, building or partial and has finished no item in this many
   days is drawn as stuck, in red, by the page and not by hand. His 21 November
   ruling: a stuck row is never a plain row. 24 December. */
const STUCK_DAYS = 4;

const DEFAULT_ALPHA = '2027-01-04';

/* The words a module may carry, in the order the page reads. */
const VOCAB = {
  problem:  {label: 'Problem',  tip: 'Something is wrong and needs fixing.', colour: '#E88478'},
  building: {label: 'Building', tip: 'Being built now.', colour: '#7EB8D4'},
  partial:  {label: 'Partial',  tip: 'Part of it is done, part is still open, and nothing is being built today.', colour: '#C9A968'},
  held:     {label: 'Held',     tip: 'Stopped on purpose, until someone says go.', colour: '#B58E9B'},
  repo:     {label: 'Repo',     tip: 'Finished in the code, not on atuned.world yet.', colour: '#94908A'},
  live:     {label: 'Done',     tip: 'Every item is done and on atuned.world.', colour: '#68CBA4'},
};
/* HIS BAR, 25 December: "CBB could be better. It means that we have
   everything across the board at 80% ... this product isn't complete. But
   it's solid." Every card a tester needs is held to 80 percent. */
const BAR = 80;
const SOLID = {label: 'At 80 or above, solid', colour: '#68CBA4', d: 'M1.5 2h9M3 9l3-3.4L9 9'};
const BELOW = {label: 'Below 80, not solid yet', colour: '#E3A35C', d: 'M1.5 10h9M3 3l3 3.4L9 3'};
const STUCK = {label: 'Stuck', tip: 'Still open, and no item has finished in ' + STUCK_DAYS + ' days or more.', colour: '#E88478'};

/* The four states of an item, in the order a list reads: what is left first. */
const ITEM = {
  doing: {label: 'Being built', colour: '#7EB8D4'},
  open:  {label: 'Not started', colour: '#C9C4BA'},
  try:   {label: 'Live, nobody has tried it yet', colour: '#B9A6DC'},
  /* 25 December. What waits only on the owner ships on the team's pick and
     counts as done, so nothing stalls on him. p says what shipped. 26 December:
     it is drawn as done, green with a check. It was a yellow arrow and he read
     that as partly done. The words still say whose pick it was. */
  pick:  {label: 'Done, on the pick of the team', colour: '#68CBA4', tip: 'It counts as done. You may still change it, and nothing waits for you.'},
  done:  {label: 'Done', colour: '#68CBA4'},
};
const WHO = {team: 'The team', design: 'The design thread', owner: 'You'};

/* The Discord digest's DENY, unchanged, then the words that say a thing is
   waiting on someone, which is the "waiting on him" detail the internal
   board carries and this page must not. */
const DENY = ['need you', 'ruled', 'Reboot-OS', 'Rapid Release', 'Mysterium', 'billing', 'Stripe',
  'secret', 'token', 'password', 'waiting on', 'needs you', 'agent', 'webhook', 'invoice'];

/* People the internal board names who are not a persona file. Lance's
   surname is here and his first name is not: the brief allows the first. */
const NAMES_FIXED = ['Powell', 'Claude', 'Jim', 'Emmy', 'Alexander', 'Anthropic', 'ChatGPT'];

const KEYS_TOP = ['updated', 'alpha', 'you', 'modules'];
const KEYS_MOD = ['name', 'status', 'alpha', 'since', 'next', 'who', 'done', 'total', 'items', 'pin', 'about'];
const KEYS_ITEM = ['n', 's', 'p'];
/* His one day list. p0 is a step the alpha cannot open without. */
const KEYS_YOU = ['n', 'why', 'p0'];
const YOU_MAX = 18;
const FEEDBACK_URL = 'https://discord.gg/VRP8NApj2d';
const PRODUCT_URL = 'https://atuned.world/';
const NAME_OK = /^[A-Za-z0-9][A-Za-z0-9 ,'()&+./-]{1,47}$/;
/* ? and = so a line can carry an address he opens, 25 December */
const LINE_OK = /^[A-Za-z0-9][A-Za-z0-9 ,'()&+./:?=-]{1,139}$/;
const DATE_OK = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d + 'T00:00:00Z'));

const squash = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

function personNames(root) {
  const out = new Set(NAMES_FIXED);
  let files = [];
  try { files = fs.readdirSync(path.join(root, '.claude', 'agents')).filter(f => f.endsWith('.md')); } catch (e) { /* the fixed list stands alone */ }
  for (const f of files) {
    let t = '';
    try { t = fs.readFileSync(path.join(root, '.claude', 'agents', f), 'utf8'); } catch (e) { continue; }
    const m = t.match(/You are \*\*([^*]+)\*\*/);
    if (!m) continue;
    for (const part of m[1].split(/[\s-]+/)) if (/^[A-Z][a-z]{2,}$/.test(part)) out.add(part);
  }
  out.delete('Lance');
  return [...out].sort();
}

/* Every string the page could print, run through the same three refusals.
   Exported so the test holds the rendered text to exactly these rules. */
function leaks(text, names) {
  const bad = [];
  const pr = String(text).match(/#\s*\d+|\bPR\s*\d+|\bpull\/\d+/i);
  if (pr) bad.push('a pull request number (' + pr[0] + ')');
  const sq = squash(text);
  for (const w of DENY) if (sq.includes(squash(w))) bad.push('"' + w + '", which is on the deny list');
  for (const n of names) if (new RegExp('\\b' + n + '\\b', 'i').test(text)) bad.push('the name ' + n);
  if (/[\u2014\u2013]/.test(text)) bad.push('an em or en dash');
  return bad;
}

/* The count, always from the list. A module with no list has no count. */
function count(m) {
  const c = {done: 0, pick: 0, try: 0, doing: 0, open: 0, total: 0};
  for (const it of m.items || []) { c[it.s]++; c.total++; }
  c.done += c.pick;
  c.pct = c.total ? Math.floor(100 * c.done / c.total) : null;
  c.live = c.total ? Math.floor(100 * (c.done + c.try) / c.total) : null;
  return c;
}

function check(data, names) {
  const bad = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return ['the file is not a JSON object'];
  for (const k of Object.keys(data)) if (!KEYS_TOP.includes(k)) bad.push('unknown top level key "' + k + '"');
  if (!DATE_OK(data.updated)) bad.push('updated must be a date written YYYY-MM-DD');
  if ('alpha' in data && !DATE_OK(data.alpha)) bad.push('alpha must be a date written YYYY-MM-DD');
  const text = (v, at, re, what) => {
    if (typeof v !== 'string' || !re.test(v)) { bad.push(at + ' needs ' + what); return false; }
    for (const l of leaks(v, names)) bad.push(at + ' "' + v + '" carries ' + l);
    return true;
  };
  const NM = 'a name of 2 to 48 letters, digits, spaces or , \' ( ) & + . / -';
  const LN = 'a line of 2 to 140 letters, digits, spaces or , \' ( ) & + . / : ? = -';
  if ('you' in data) {
    if (!Array.isArray(data.you)) bad.push('you must be a list');
    else {
      if (data.you.length > YOU_MAX) bad.push('you carries ' + data.you.length + ' lines, and at most ' + YOU_MAX + ' stay short');
      data.you.forEach((y, i) => {
        const at = 'you ' + (i + 1);
        if (!y || typeof y !== 'object' || Array.isArray(y)) { bad.push(at + ' is not an object'); return; }
        for (const k of Object.keys(y)) if (!KEYS_YOU.includes(k)) bad.push(at + ' has unknown key "' + k + '"');
        if ('p0' in y && y.p0 !== true) bad.push(at + ' has p0 ' + JSON.stringify(y.p0) + ', and p0 is true or left out');
        if (y.p0 && i && data.you[i - 1] && !data.you[i - 1].p0) bad.push(at + ' is P0 and sits under one that is not');
        text(y.n, at, NAME_OK, NM); text(y.why, at + ' why', LINE_OK, LN);
      });
    }
  }
  if (!Array.isArray(data.modules) || !data.modules.length) { bad.push('modules must be a list with at least one module'); return bad; }
  const seen = new Set();
  data.modules.forEach((m, i) => {
    const at = 'module ' + (i + 1);
    if (!m || typeof m !== 'object' || Array.isArray(m)) { bad.push(at + ' is not an object'); return; }
    for (const k of Object.keys(m)) if (!KEYS_MOD.includes(k)) bad.push(at + ' has unknown key "' + k + '"');
    if (text(m.name, at, NAME_OK, NM)) {
      if (seen.has(squash(m.name))) bad.push(at + ' repeats the name "' + m.name + '"');
      seen.add(squash(m.name));
    }
    if (!Object.prototype.hasOwnProperty.call(VOCAB, m.status)) bad.push(at + ' has status ' + JSON.stringify(m.status) + ', and the words are ' + Object.keys(VOCAB).join(', '));
    if ('alpha' in m && typeof m.alpha !== 'boolean') bad.push(at + ' has alpha ' + JSON.stringify(m.alpha) + ', and alpha must be true or false');
    /* about: what the card is and where it came from, in plain words */
    if ('about' in m) text(m.about, at + ' about', LINE_OK, LN);
    /* pin: this card's percent is its own figure in the strip, under this word */
    if ('pin' in m && (!/^[A-Z]{2,4}$/.test(m.pin) || !m.items)) bad.push(at + ' has a pin that is not a short word on a card with items');
    if ('next' in m) text(m.next, at + ' next', LINE_OK, LN);
    if ('who' in m && !Object.prototype.hasOwnProperty.call(WHO, m.who)) bad.push(at + ' has who ' + JSON.stringify(m.who) + ', and the words are ' + Object.keys(WHO).join(', '));
    if (('next' in m) !== ('who' in m)) bad.push(at + ' needs next and who together');
    if (m.status !== 'live' && !('next' in m)) bad.push(at + ' is not finished, so it needs what comes next and who it is with');
    let sound = false;
    if ('items' in m) {
      if (!Array.isArray(m.items) || !m.items.length) bad.push(at + ' has items that are not a list with something in it');
      else {
        sound = true;
        const mine = new Set();
        m.items.forEach((it, j) => {
          const ia = at + ' item ' + (j + 1);
          if (!it || typeof it !== 'object' || Array.isArray(it)) { bad.push(ia + ' is not an object with a name and a state'); sound = false; return; }
          for (const k of Object.keys(it)) if (!KEYS_ITEM.includes(k)) bad.push(ia + ' has unknown key "' + k + '"');
          if (text(it.n, ia, NAME_OK, NM)) {
            if (mine.has(squash(it.n))) bad.push(ia + ' repeats "' + it.n + '"');
            mine.add(squash(it.n));
          }
          if (!Object.prototype.hasOwnProperty.call(ITEM, it.s)) { bad.push(ia + ' has state ' + JSON.stringify(it.s) + ', and the words are ' + Object.keys(ITEM).join(', ')); sound = false; }
          if ('p' in it) text(it.p, ia + ' proof', LINE_OK, LN);
          else if (it.s === 'done' || it.s === 'try' || it.s === 'pick') bad.push(ia + ' is marked ' + it.s + (it.s === 'pick' ? ' with no word of what shipped' : ' with no proof'));
        });
      }
    }
    for (const k of ['done', 'total']) if (k in m && !sound) bad.push(at + ' types ' + k + ' with no list to count');
    if (sound) {
      const c = count(m);
      for (const k of ['done', 'total']) if (k in m && m[k] !== c[k]) bad.push(at + ' types ' + k + ' ' + JSON.stringify(m[k]) + ' and its items count ' + c[k]);
      if ((m.status === 'live') !== (c.done === c.total)) bad.push(at + ' says ' + m.status + ' with ' + c.done + ' of ' + c.total + ' done');
      if (m.status === 'building' && !c.doing) bad.push(at + ' says building and no item is being built');
      if (m.status === 'partial' && c.doing) bad.push(at + ' says partial and an item is being built');
    } else if (m.status === 'live' || m.alpha === true) bad.push(at + ' is finished or needed for the alpha, so it needs its items');
    if ('since' in m) {
      if (!sound) bad.push(at + ' carries since with no items, and since is the day an item last finished');
      if (!DATE_OK(m.since)) bad.push(at + ' needs since as a date written YYYY-MM-DD');
      else if (DATE_OK(data.updated) && m.since > data.updated) bad.push(at + ' has since after the board\'s own updated date');
    } else if (sound && ['problem', 'building', 'partial'].includes(m.status)) bad.push(at + ' is open and carries no since, so it could never read as stuck');
  });
  return bad;
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = iso => { const [y, m, d] = iso.split('-').map(Number); return d + ' ' + MONTHS[m - 1] + ' ' + y; };

/* The product's own typeface, whichever one the shell embeds, so the page
   needs nothing fetched. It asked for Inter by name and fell to the system
   sans, unnoticed, when the product changed face. Missing, it still falls
   back and says so, never to a network font. */
function productFont(root) {
  try {
    const head = fs.readFileSync(path.join(root, 'atuned_src', 'shell', 'head.html'), 'utf8');
    const m = head.match(/@font-face\s*\{[^}]*?src:\s*url\(['"]?(data:font\/woff2;base64,[A-Za-z0-9+/=]+)['"]?\)/);
    if (m) return m[1];
  } catch (e) { /* fall through */ }
  process.stderr.write('status-page: no embedded typeface was found in atuned_src/shell/head.html, drawing in the system sans.\n');
  return null;
}

function wordmark(root) {
  try {
    const body = fs.readFileSync(path.join(root, 'atuned_src', 'shell', 'body.html'), 'utf8');
    const m = body.match(/<svg class="bn"[\s\S]*?<\/svg>/);
    if (m && !/<script|on[a-z]+=/i.test(m[0])) return m[0];
  } catch (e) { /* fall through */ }
  return null;
}

/* One small ring per state, always a line and never a filled shape. */
const GLYPH = {
  problem:  '<path d="M7 3.9v3.6M7 9.6v.3"/>',
  stuck:    '<path d="M7 4v3.2l2 1.3"/>',
  building: '<path d="M4.6 7h4.8M7.4 5l2 2-2 2"/>',
  partial:  '<path d="M4.6 7h4.8"/>',
  held:     '<path d="M5.6 5v4M8.4 5v4"/>',
  repo:     '',
  live:     '<path d="M4.4 7.2l1.8 1.8 3.4-3.8"/>',
};
GLYPH.done = GLYPH.live; GLYPH.doing = GLYPH.building; GLYPH.open = ''; GLYPH.try = '<circle cx="7" cy="7" r="2.2"/>';
GLYPH.pick = GLYPH.live;
const icon = (kind, colour) => '<svg class="ic" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="' + colour + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="6"/>' + GLYPH[kind] + '</svg>';

/* since is read against the board's own updated date, never a live clock, so
   the same file draws the same page days later and a test can hold it. */
const daysSince = (m, asOf) => Math.round((Date.parse(asOf + 'T00:00:00Z') - Date.parse(m.since + 'T00:00:00Z')) / 86400000);
const isStuck = (m, asOf) => 'since' in m && ['problem', 'building', 'partial'].includes(m.status) && !(m.items && count(m).pct >= BAR) && daysSince(m, asOf) >= STUCK_DAYS;

/* The groups in reading order. A problem and a stuck module share the first,
   his 21 November ruling: a stuck row is never a plain row. */
const GROUPS = [
  {k: 'red', h: 'Problems and stuck'},
  {k: 'building', h: 'Being built now'},
  {k: 'partial', h: 'Partly done'},
  {k: 'held', h: 'Held'},
  {k: 'live', h: 'Done'},
];
/* Which cards the bar is read on: open work and done, never held or beta. */
const barred = m => !!m.items && m.status !== 'held';
/* At the bar a card with lines left is solid work, never a problem. */
const shown = m => m.status === 'repo' ? 'partial' : m.status === 'problem' && m.items && count(m).pct >= BAR ? (count(m).doing ? 'building' : 'partial') : m.status;
const groupOf = (m, asOf) => shown(m) === 'problem' || isStuck(m, asOf) ? 'red' : shown(m);

/* Inside a group: the lowest percent first, 25 December, so the gaps to 80
   are the first thing seen. Held rows keep the older order, what the alpha
   needs first and most built to least. Ties keep the order of the file. */
function sortedModules(modules, asOf) {
  const at = asOf || '1970-01-01';
  const key = m => [GROUPS.findIndex(g => g.k === groupOf(m, at)), m.status === 'held' && !m.alpha ? 1 : 0, m.items ? count(m).pct * (m.status === 'held' ? -1 : 1) : 101];
  return modules.map((m, i) => ({m, i, k: key(m)})).sort((a, b) => {
    for (let j = 0; j < a.k.length; j++) if (a.k[j] !== b.k[j]) return a.k[j] - b.k[j];
    return a.i - b.i;
  }).map(x => x.m);
}

/* How many of the cards a tester needs stand at the bar. */
function atBar(data) {
  const ms = data.modules.filter(m => m.alpha === true && barred(m));
  return {n: ms.filter(m => count(m).pct >= BAR).length, of: ms.length};
}

/* The alpha number: every item of every module a tester needs. */
function alphaCount(data) {
  const c = {done: 0, pick: 0, try: 0, total: 0, modules: 0};
  for (const m of data.modules) if (m.alpha === true) { const n = count(m); c.done += n.done; c.pick += n.pick; c.try += n.try; c.total += n.total; c.modules++; }
  c.pct = c.total ? Math.floor(100 * c.done / c.total) : 0;
  c.live = c.total ? Math.floor(100 * (c.done + c.try) / c.total) : 0;
  return c;
}

/* A line a test proves, read off its own proof. A mark only: live is done,
   his 25 December ruling, so it never changes a count. */
const tested = it => it.s === 'done' && /\btests?\b.*\b(green|passed)\b|\d+ of \d+/.test(it.p || '') && !/busy machine|run again|brought up to date/.test(it.p);
const TESTED = 'A test proves this one.';

const bar = (c, colour, label) => '<span class="bar" role="img" aria-label="' + esc(label) + '"><i style="width:' + (100 * c.done / c.total).toFixed(2) + '%;background:' + colour + '"></i><i class="t" style="width:' + (100 * c.try / c.total).toFixed(2) + '%"></i></span>';

/* What opens behind a row: the state in words, what comes next and who it is
   with, then the list with what is left first and what is done greyed. */
function panel(m, id, asOf) {
  const stuck = isStuck(m, asOf), v = VOCAB[shown(m)], c = count(m);
  const head = [(barred(m) ? (c.pct >= BAR ? SOLID : BELOW).label + '. ' : '') + v.label + (stuck ? ', stuck ' + daysSince(m, asOf) + ' days' : ''), m.alpha ? 'needed for the alpha' : 'not needed for the alpha'];
  if (c.total) head.push(c.done + ' of ' + c.total + ' done' + (c.pick ? ', ' + c.pick + ' of them on the pick of the team' : ''), c.try + ' live and not tried', c.doing + ' being built', c.open + ' not started');
  return '<div class="pop" id="' + id + '" role="region" aria-label="' + esc(m.name) + ', details"><p class="ph">' + esc(m.name) + '</p>' + (m.about ? '<p class="pa">' + esc(m.about) + '</p>' : '') + '<p class="pm">' + head.map(esc).join(', ') + '</p>'
    + (m.next ? '<p class="pn"><b>Next</b> ' + esc(m.next) + '</p><p class="pn"><b>With</b> ' + esc(WHO[m.who]) + '</p>' : '')
    + (c.total ? '<ul>' + Object.keys(ITEM).map(s => m.items.filter(it => it.s === s).map(it =>
      '<li class="' + s + '" title="' + esc(ITEM[s].label + (ITEM[s].tip ? '. ' + ITEM[s].tip : '')) + '">' + icon(s, ITEM[s].colour) + '<span><span class="sr">' + esc(ITEM[s].label) + ': </span>' + esc(it.n) + (tested(it) ? '<i class="tt" title="' + TESTED + '"><span class="sr">' + TESTED + '</span></i>' : '') + (it.p ? '<small>' + esc(it.p) + '</small>' : '') + '</span></li>').join('')).join('') + '</ul>' : '')
    + '</div>';
}

function row(m, asOf) {
  const c = count(m), stuck = isStuck(m, asOf), kind = stuck && m.status !== 'problem' ? 'stuck' : shown(m), at80 = c.pct >= BAR ? SOLID : BELOW;
  const pick = kind === 'live' && c.pick > 0;
  const v = pick ? ITEM.pick : kind === 'stuck' ? STUCK : VOCAB[kind], id = 'items-' + squash(m.name);
  return '<article class="mod" data-status="' + m.status + '" data-group="' + groupOf(m, asOf) + '"' + (stuck ? ' data-stuck' : '') + (pick ? ' data-pick' : '') + (barred(m) ? ' data-bar="' + (c.pct >= BAR ? 'solid' : 'below') + '"' : '') + '>'
    + '<button type="button" class="row" aria-expanded="false" aria-controls="' + id + '">'
    + (pick ? '<span class="cb" title="' + esc(v.label + '. ' + v.tip) + '">' + icon('pick', v.colour) + '</span>' : icon(kind, v.colour)) + '<span class="sr">' + esc(v.label) + ': </span><h3>' + esc(m.name) + '</h3>'
    + (stuck ? '<span class="tag stuck"><span class="w">stuck </span>' + daysSince(m, asOf) + ' days</span>' : '')
    + (c.try && !stuck && !['live', 'held'].includes(kind) ? '<span class="tag try">+' + c.try + ' to try</span>' : '')
    + (c.total ? bar(c, v.colour, c.pct + ' percent done, ' + c.live + ' percent live') + (barred(m) ? '<span class="at" title="' + at80.label + '"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="' + at80.colour + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + at80.d + '"/></svg><span class="sr">' + at80.label + ': </span></span>' : '') + '<span class="pct">' + c.pct + '%</span><span class="of">' + c.done + '/' + c.total + '</span>'
      : '<span class="none">no list</span>')
    + '</button>' + panel(m, id, asOf) + '</article>';
}

function youList(data) {
  const you = data.you || [];
  if (!you.length) return '';
  return '<section class="grp you" aria-label="Only you can do these"><h2>Only you can do these<b>' + you.length + '</b></h2>'
    + you.map((y, i) => '<article class="ask' + (!y.p0 && i && you[i - 1].p0 ? ' rest' : '') + '"><button type="button" class="row" aria-expanded="false" aria-controls="you-' + i + '">' + '<b class="no">' + (i + 1) + '</b><h3>' + esc(y.n) + '</h3>' + (y.p0 ? '<span class="tag p0" title="P0. The alpha cannot open without it.">P0</span>' : '') + '</button>'
      + '<div class="pop" id="you-' + i + '" role="region" aria-label="' + esc(y.n) + ', details"><p class="ph">' + esc(y.n) + '</p><p class="pn">' + esc(y.why) + '</p></div></article>').join('') + '</section>';
}

/* THE BACKLOG, 25 December. Every held card, out of sight behind one quiet
   line at the foot, each with where it came from. The file keeps them all. */
function backlog(data) {
  const ms = data.modules.filter(m => m.status === 'held');
  if (!ms.length) return '';
  return '<section class="grp later" aria-label="Backlog"><article class="ask"><button type="button" class="row" aria-expanded="false" aria-controls="backlog"><h3>Backlog, ' + ms.length + ' cards</h3></button>'
    + '<div class="pop" id="backlog" role="region" aria-label="Backlog, details"><p class="ph">Backlog, after the alpha opens</p><ul>' + ms.map(m => '<li class="back"><span>' + esc(m.name) + '<small>' + esc(m.about || m.next) + '</small></span></li>').join('') + '</ul></div></article></section>';
}

function group(data, k) {
  const g = GROUPS.find(x => x.k === k), at = data.updated;
  const ms = sortedModules(data.modules, at).filter(m => groupOf(m, at) === k);
  if (!ms.length) return '';
  return '<section class="grp ' + k + '" aria-label="' + g.h + '"><h2>' + g.h + '<b>' + ms.length + '</b></h2>' + ms.map(m => row(m, at)).join('') + '</section>';
}

/* The thin strip: where the alpha stands, how long is left, how many modules
   sit in each state, and which list and build this is. */
function strip(data, mark, build, when, walk) {
  const a = alphaCount(data), date = data.alpha || DEFAULT_ALPHA, at = data.updated;
  const left = Math.round((Date.parse(date + 'T00:00:00Z') - Date.parse(at + 'T00:00:00Z')) / 86400000);
  const kinds = {problem: 0, stuck: 0, building: 0, partial: 0, live: 0};
  for (const m of data.modules) if (m.status !== 'held') kinds[m.status !== 'problem' && isStuck(m, at) ? 'stuck' : shown(m)]++;
  const b = atBar(data);
  return '<header><div class="id"><span class="mark">' + (mark || '<span class="word">At&uuml;ned</span>') + '</span><h1>What\'s running</h1></div>'
    + '<div class="alpha" tabindex="0" title="Done items over all items in the ' + a.modules + ' modules a tester needs on ' + esc(day(date)) + ': ' + a.done + ' of ' + a.total + '. A line that is built and on the site is done.' + (a.try ? ' Live also counts ' + a.try + ' items that are on the site and nobody has tried yet.' : '') + (a.pick ? ' ' + a.pick + ' of the done ones shipped on the pick of the team.' : '') + ((data.you || []).some(y => y.p0) ? ' The ' + data.you.filter(y => y.p0).length + ' P0 steps on your list are not in this number.' : '') + '">'
    + '<span class="big">' + a.pct + '%</span><span class="al">done for ' + esc(day(date).replace(/ \d{4}$/, '')) + '</span>' + bar(a, '#68CBA4', 'Alpha, ' + a.pct + ' percent done, ' + a.live + ' percent live') + (a.try ? '<span class="al"><b>' + a.live + '%</b> live</span>' : '') + '</div>'
    + '<div class="pins">' + data.modules.filter(m => m.pin).map(m => { const c = count(m); return '<span class="pin" tabindex="0" title="' + esc(m.name) + ', ' + c.done + ' of ' + c.total + ' done, ' + c.live + ' percent live."><span class="big">' + c.pct + '%</span><span class="al">' + esc(m.pin) + '</span></span>'; }).join('') + '</div>'
    + '<div class="left"><span class="big" id="left" data-alpha="' + date + '">' + left + '</span><span class="al">days left</span></div>'
    + '<div class="left at80" tabindex="0" title="' + b.n + ' of the ' + b.of + ' cards a tester needs stand at 80 percent or above. Held and beta cards are left out."><span class="big">' + b.n + ' of ' + b.of + '</span><span class="al">cards at 80</span></div>'
    + '<div class="tally" aria-label="Modules by state">' + Object.keys(kinds).filter(k => kinds[k]).map(k => { const v = k === 'stuck' ? STUCK : VOCAB[k]; return '<span class="t-' + k + '" tabindex="0" title="' + esc(v.label + '. ' + v.tip) + '">' + icon(k, v.colour) + '<b>' + kinds[k] + '</b><span class="sr">' + esc(v.label.toLowerCase()) + '</span></span>'; }).join('') + '</div>'
    + '<div class="meta"><span class="fresh" id="fresh" data-updated="' + esc(at) + '" title="The day the list was last updated.">Updated ' + esc(day(at)) + '</span><span title="' + (when ? 'Published ' + esc(when) + '. ' : '') + 'The page checks itself for a newer build.">' + (build ? 'Build ' + esc(build) : 'Local preview') + '<span id="live" data-build="' + esc(build) + '"></span></span></div>'
    + (walk ? '<a class="val" href="/validate" title="What to try on the live site, and what you should see.">Validate, ' + walk + ' steps</a>' : '')
    + '<nav class="links" aria-label="Links"><a href="' + PRODUCT_URL + '" title="Back to the live product.">atuned.world</a><a href="' + FEEDBACK_URL + '" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" title="Tell us what you think, on the community Discord.">Feedback</a></nav></header>';
}

/* THE VALIDATION LIST, 25 December: "I should be validating this ... Give me a
   list to validate." VALIDATE.md at the root, drawn as one plain page beside
   the board. Headings, numbered steps, bullets and paragraphs, nothing else. */
const steps = md => (String(md).match(/^\d+\. /gm) || []).length;
/* the walk may name the Billing button, because that is what the app calls it */
const walkLeaks = (page, names) => leaks(visibleText(page).replace(/\bBilling\b/g, ''), names);
function validatePage(md, root) {
  const font = productFont(root || ROOT), out = [];
  let list = '';
  const close = () => { if (list) out.push('</' + list + '>'); list = ''; };
  const inline = t => esc(t).replace(/https:\/\/atuned\.world[\w/.-]*/g, u => '<a href="' + u + '">' + u + '</a>');
  for (const line of String(md).split('\n')) {
    let m;
    if ((m = /^(#{1,2}) (.+)$/.exec(line))) { close(); out.push('<h' + m[1].length + '>' + inline(m[2]) + '</h' + m[1].length + '>'); }
    else if ((m = /^(\d+)\. (.+)$/.exec(line))) { if (list !== 'ol') { close(); list = 'ol'; out.push('<ol start="' + m[1] + '">'); } out.push('<li>' + inline(m[2]) + '</li>'); }
    else if ((m = /^- (.+)$/.exec(line))) { if (list !== 'ul') { close(); list = 'ul'; out.push('<ul>'); } out.push('<li>' + inline(m[1]) + '</li>'); }
    else if (line.trim()) { close(); out.push('<p>' + inline(line) + '</p>'); }
  }
  close();
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; font-src data:">
<title>Validate</title>
<style>${font ? "@font-face{font-family:'Product';font-weight:300 700;src:url(" + font + ") format('woff2')}" : ''}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0C0D12;color:#EFEDE8;font:17px/1.5 'Product',system-ui,sans-serif;max-width:720px;margin:0 auto;padding:32px 20px 64px}
h1{font-size:24px;line-height:1.2;margin-bottom:16px}h2{font-size:18px;margin:36px 0 12px;color:#7EB8D4}
p{color:#B4B0A8;margin-bottom:12px}ol,ul{padding-left:34px}li{padding:9px 0 9px 6px;border-bottom:1px solid rgba(255,255,255,.09)}li::marker{color:#99958E;font-variant-numeric:tabular-nums}
a{color:#7EB8D4;word-break:break-word}
</style></head><body><main>
${out.join('\n')}
</main></body></html>
`;
}

/* The whole page as one string. data must already have passed check(). */
function render(data, opt) {
  const o = opt || {};
  const root = o.root || ROOT;
  const font = o.font === undefined ? productFont(root) : o.font;
  const mark = o.wordmark === undefined ? wordmark(root) : o.wordmark;
  const face = font ? "@font-face{font-family:'Product';font-style:normal;font-weight:300 700;src:url(" + font + ") format('woff2')}" : '';
  const build = o.build ? String(o.build).slice(0, 7) : '';
  const when = o.when ? String(o.when).replace('T', ' ').slice(0, 16) + ' UTC' : '';
  if (build && !/^[0-9a-f]{7}$/.test(build)) throw new Error('--build must be a commit sha');
  if (when && !/^\d{4}-\d{2}-\d{2} \d{2}:\d{2} UTC$/.test(when)) throw new Error('--when must be an ISO time');

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; font-src data:; img-src data:; connect-src 'self'">
<meta http-equiv="Cache-Control" content="no-store, must-revalidate">
<meta http-equiv="Pragma" content="no-cache">
<title>What's running</title>
<style>${face}
:root{--bg:#0C0D12;--panel:#161922;--edge:rgba(255,255,255,.09);--edge-2:rgba(255,255,255,.18);
--ink:#EFEDE8;--mid:#B4B0A8;--dim:#99958E;--sky:#7EB8D4;--um:#FFFFFF;--flag:#E88478;--try:#B9A6DC}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--bg)}
body{font-family:'Product','Inter',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased;font-size:14px;line-height:1.3;padding:20px}
main{display:flex;flex-direction:column;gap:20px;min-width:0}
svg.ic{flex:0 0 auto;display:block}
header{display:flex;align-items:center;justify-content:space-between;gap:12px 14px;background:var(--panel);border:1px solid var(--edge);border-radius:12px;padding:12px 20px}
header>*{display:flex;align-items:center;flex:0 0 auto}
.id{gap:12px}
.mark{display:flex;align-items:center;color:var(--sky);height:18px}
.mark svg{display:block;height:18px;width:auto;overflow:visible}
.mark .wm-d{fill:var(--um)}
h1{font-size:16px;font-weight:600;white-space:nowrap}
.alpha,.left{gap:10px;white-space:nowrap}
.big{font-size:24px;font-weight:600;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.al{font-size:13px;color:var(--mid)}
.al b{color:var(--try);font-weight:600}
.alpha .bar{width:48px;height:8px}
.tally{gap:12px;font-size:13px;color:var(--mid);white-space:nowrap}
.tally>span{display:flex;align-items:center;gap:5px;cursor:help}
.tally b{color:var(--ink);font-weight:600}
.meta{flex-direction:column;align-items:flex-start!important;gap:2px;font-size:12px;color:var(--dim);white-space:nowrap;font-variant-numeric:tabular-nums}
.fresh.stale{color:var(--flag);font-weight:600}
.val{color:var(--ink);font-size:13px;font-weight:600;text-decoration:none;white-space:nowrap;border:1px solid var(--sky);border-radius:8px;padding:7px 12px}
.links{flex-direction:column;align-items:flex-start!important;gap:2px;font-size:12px}
.links a{color:var(--sky);text-decoration:none;white-space:nowrap}
.links a:hover{text-decoration:underline}
.cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:stretch}
.col{display:flex;flex-direction:column;gap:20px;min-width:0}
.grp{background:var(--panel);border:1px solid var(--edge);border-radius:12px;padding:12px 12px 10px;min-width:0}
.col>.grp:last-child{flex:1 1 auto}
.grp.red{border-color:rgba(232,132,120,.5)}
.grp.you{border-color:var(--edge-2)}
h2{font-size:13px;font-weight:600;color:var(--mid);display:flex;justify-content:space-between;padding:0 8px 8px}
h2 b{font-weight:600;color:var(--dim);font-variant-numeric:tabular-nums}
.later{background:none;border-color:transparent;padding:0 12px}.later .ask{border:0}.later h3{color:var(--dim);font-size:13px}
.pa{font-size:13px;margin-top:6px}
.pop li.back small{font-size:12.5px;color:var(--mid)}
.red h2{color:var(--flag)}
.you h2{color:var(--ink)}
.mod,.ask{position:relative;border-top:1px solid var(--edge)}
.row{display:flex;align-items:center;gap:8px;width:100%;height:36px;padding:0 8px;background:none;border:0;border-radius:6px;color:inherit;font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mod.open .row,.ask.open .row{background:rgba(255,255,255,.07)}
.row:focus-visible,[tabindex]:focus-visible,a:focus-visible{outline:2px solid var(--sky);outline-offset:-2px;border-radius:6px}
h3{flex:1 1 auto;min-width:0;font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tag{flex:0 0 auto;font-size:12px;white-space:nowrap}
.tag.stuck{color:var(--flag)}
.tag.try{color:var(--try)}
.bar{flex:0 0 auto;display:flex;width:44px;height:6px;border-radius:3px;background:rgba(255,255,255,.1);overflow:hidden}
.bar i{display:block;height:100%}
.at{flex:0 0 auto;display:flex;margin-right:-6px}
[data-bar=solid] .pct{color:#68CBA4}[data-bar=below] .pct{color:#E3A35C}
.bar i.t{background:var(--try);opacity:.55}
.pct{flex:0 0 auto;width:36px;text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
.of{flex:0 0 auto;width:38px;text-align:right;font-size:12px;color:var(--dim);font-variant-numeric:tabular-nums}
.none{flex:0 0 auto;font-size:12px;color:var(--dim)}
.pop{display:none;position:fixed;z-index:9;left:12px;right:12px;width:auto;overflow:auto;background:#242834;border:1px solid var(--edge-2);border-radius:12px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.55)}
.open>.pop{display:block}
.ph{font-size:15px;font-weight:600}
.pm{font-size:12px;color:var(--mid);margin:4px 0 10px}
.pn{font-size:13px;margin-top:4px}
.pn b{display:inline-block;width:38px;color:var(--mid);font-weight:600}
.you .pn b{width:auto}
.pop ul{list-style:none;display:flex;flex-direction:column;gap:7px;margin-top:12px;padding-top:12px;border-top:1px solid var(--edge)}
.pop li{display:flex;gap:9px;font-size:13px;line-height:1.3}
.pop li svg{margin-top:1px}
.pop li.done{color:var(--dim)}
.cb{display:flex;flex:0 0 auto}
.tt{display:inline-block;width:9px;height:5px;margin:0 0 3px 7px;border:solid #68CBA4;border-width:0 0 1.5px 1.5px;transform:rotate(-45deg)}
.no{flex:0 0 16px;text-align:right;font-size:12px;font-weight:600;color:var(--dim);font-variant-numeric:tabular-nums}
.tag.p0{color:var(--flag);font-weight:600}
.ask.rest{border-top:1px solid var(--dim)}
.pins{gap:14px;white-space:nowrap}
@media (max-width:1099px){.pins{grid-column:1}.at80{justify-self:end}}
.pin{display:flex;align-items:center;gap:8px;cursor:help}
.pop small{display:block;font-size:11.5px;color:var(--dim)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
/* the finished block: names with ticks, two across, the count behind each */
.live .mod .bar,.live .mod .at,.live .mod .pct,.live .mod .of{display:none}
/* the three columns share their two rows, so the upper panels end level */
@media (min-width:1100px){.cols{grid-template-rows:auto 1fr}.col{display:contents}.grp{min-width:0}.red,.partial{grid-row:1}.building,.live{grid-row:2}.red,.building{grid-column:1}.partial,.live{grid-column:2}.you{grid-column:3;grid-row:1/3}.later{width:calc((100% - 40px)/3)}}
@media (min-width:1100px){.col:not(:has(.partial))>.live,.col:not(:has(.red))>.building{grid-row:1/3}}
@media (min-width:1100px){.live{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:12px;align-content:start}.live h2{grid-column:1/-1}}
@media (min-width:1100px) and (max-width:1500px){.tag:not(.p0){display:none}.meta,.id .mark{display:none}.tally{gap:10px}header{gap:12px 16px}}
@media (min-width:1100px) and (max-width:1799px){.row{height:32px}.cols{gap:16px}}
@media (min-width:1800px){body{padding:24px}main,.cols,.col{gap:24px}h3,.row{font-size:16px}.row{height:38px}.bar{width:72px}}
@media (max-width:1099px){
body{padding:12px}main{gap:12px}
header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px 16px;padding:12px 16px}
.id{order:1}.links{order:2}.alpha{order:3}.left{order:4}.pins{order:4}.val{order:4;justify-self:start;min-height:40px}.at80{order:4}.tally{order:5}.meta{order:6}
.id,.links,.left,.meta{align-self:center}
.links{justify-self:end;flex-direction:row!important;gap:12px}.left{justify-self:end}
.tally{grid-column:1/-1;justify-content:space-between;gap:4px}
.meta{grid-column:1/-1;flex-direction:row!important;justify-content:space-between}
.alpha{gap:8px}.alpha .bar{width:48px}.big{font-size:22px}
.cols{display:flex;flex-direction:column;gap:12px}.col{display:contents}
.red{order:1}.you{order:2}.building{order:3}.partial{order:4}.live{order:6}
.row{height:40px;gap:8px;padding:0 4px}.bar{width:36px}h2{padding:0 4px 8px}
}
@media (max-width:700px){.tally span{font-size:0;gap:4px}.tally b{font-size:13px}.tag.stuck,.tag.try{font-size:11px}.mod .bar,.alpha .bar,.id .mark{display:none}.tag.try,.tag .w{display:none}h3{font-size:14px;white-space:normal;line-height:1.2}}
</style></head><body><main>
${strip(data, mark, build, when, o.steps)}
<div class="cols">
<div class="col">${group(data, 'red')}${group(data, 'building')}</div>
<div class="col">${group(data, 'partial')}${group(data, 'live')}</div>
<div class="col">${youList(data)}</div>
</div>
${backlog(data)}
</main>
<script>
/* A ROW OPENS THREE WAYS: a pointer that can hover, keyboard focus, and a
   press. One panel at a time. On a wide screen it sits beside the row and not
   over the next one, so a pointer can run down the list; on a narrow one it
   sits under the row, or above it near the foot. It never leaves the window.
   Escape, a press elsewhere or a second press closes it. */
(function(){
  var rows=document.querySelectorAll('.mod,.ask'),hov=matchMedia('(hover:hover)').matches,pinned=null;
  function each(f){for(var i=0;i<rows.length;i++)f(rows[i]);}
  function shut(c){c.classList.remove('open');c.querySelector('.row').setAttribute('aria-expanded','false');if(pinned===c)pinned=null;}
  function open(c){each(function(o){if(o!==c)shut(o);});c.classList.add('open');c.querySelector('.row').setAttribute('aria-expanded','true');
    var p=c.querySelector('.pop'),r=c.getBoundingClientRect(),g=c.parentElement.getBoundingClientRect(),W=document.documentElement.clientWidth,H=innerHeight,s=p.style;
    s.maxHeight=(H-24)+'px';s.top='12px';
    if(W>=1100){var w=Math.min(460,W/3);s.width=w+'px';s.right='auto';s.left=(g.right+w+12<=W?g.right-12:g.left-w+12)+'px';
      s.top=Math.max(12,Math.min(r.top,H-12-p.offsetHeight))+'px';return;}
    s.width='auto';s.left=s.right='12px';var below=H-r.bottom-12,above=r.top-12;
    if(p.offsetHeight<=below||below>=above){s.maxHeight=below+'px';s.top=r.bottom+'px';}
    else{s.maxHeight=above+'px';s.top=(r.top-p.offsetHeight)+'px';}}
  each(function(c){var b=c.querySelector('.row'),down=false;
    b.addEventListener('pointerdown',function(){down=true;});
    b.addEventListener('click',function(){down=false;if(pinned===c)shut(c);else{open(c);pinned=c;}});
    b.addEventListener('focus',function(){if(!down)open(c);});
    c.addEventListener('focusout',function(e){if(!c.contains(e.relatedTarget)&&pinned!==c)shut(c);});
    if(hov){c.addEventListener('mouseenter',function(){if(!pinned)open(c);});c.addEventListener('mouseleave',function(){if(pinned!==c)shut(c);});}
  });
  document.addEventListener('click',function(e){if(pinned&&!pinned.contains(e.target))shut(pinned);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')each(shut);});
  addEventListener('scroll',function(){if(document.documentElement.clientWidth<1100)each(shut);},{passive:true});
  var L=document.getElementById('left'),n=Math.ceil((Date.parse(L.getAttribute('data-alpha')+'T00:00:00Z')-Date.now())/864e5);
  if(!isNaN(n))L.textContent=Math.max(0,n);
})();
/* Staleness is read at the moment the page is opened, not when it was built,
   because a static page can sit in a bookmark for days. Past ${STALE_DAYS} days the
   line turns red and says how old the list is. */
(function(){var e=document.getElementById('fresh'),t=e;
var u=Date.parse(e.getAttribute('data-updated')+'T00:00:00Z');if(isNaN(u))return;
var d=Math.floor((Date.now()-u)/864e5);if(d>${STALE_DAYS}){e.className='fresh stale';
t.textContent+=', '+d+' days old';}})();
/* THE PAGE HEALS ITS OWN STALENESS. A bookmarked or frozen tab (the browser's
   back-forward cache, an OS snapshot) can show a build from days ago while the
   server has a newer one, and no cache header stops that on restore. So the
   page carries the commit it was drawn from and checks the server for itself:
   on open, whenever the tab is shown again, and every 90 seconds while open.
   If the server's build differs, it reloads to it. A restore from the frozen
   cache reloads at once, before the eye can trust the old number. The live
   line shows the moment it last confirmed it is current, so a frozen snapshot,
   whose clock never moves, gives itself away. */
(function(){
  var live=document.getElementById('live');
  var mine=live&&live.getAttribute?live.getAttribute('data-build'):'';
  function two(n){return(n<10?'0':'')+n;}
  function stamp(){if(!live)return;var d=new Date();live.textContent=', checked '+two(d.getHours())+':'+two(d.getMinutes());}
  /* A reload may fire at most once per session. A proxied or embedded browser
     (Claude's in-app pane, a preview iframe) can serve the self-check fetch a
     different build than the one it rendered, or report every restore as
     persisted; without this guard that would reload forever and the page would
     read as broken. One reload cures a genuinely stale tab; a second in the
     same session means the environment is lying, so stop and just show the
     page it has. Any failure here is swallowed: the page must render. */
  function once(){try{if(sessionStorage.getItem('wr-reloaded'))return false;sessionStorage.setItem('wr-reloaded','1');}catch(e){}return true;}
  function heal(){if(once())location.reload();}
  var busy=false;
  function check(){
    if(busy||!mine)return;busy=true;
    fetch(location.pathname+'?cb='+Date.now(),{cache:'no-store'}).then(function(r){return r.text();}).then(function(h){
      busy=false;var m=h.match(/data-build="([0-9a-f]{7})"/);
      if(m&&m[1]&&m[1]!==mine){heal();return;}
      stamp();
    }).catch(function(){busy=false;});
  }
  try{
    window.addEventListener('pageshow',function(ev){if(ev.persisted){heal();return;}check();});
    document.addEventListener('visibilitychange',function(){if(!document.hidden)check();});
    setInterval(check,9e4);
  }catch(e){}
  stamp();check();
})();
</script>
</body></html>
`;
}

/* Visible text and attribute text, with the style, script and wordmark
   taken out: what a reader of the page can see or hover. The test holds
   this to leaks(). */
function visibleText(html) {
  return html
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
    .replace(/<[^>]*?\b(?:title|aria-label)="([^"]*)"[^>]*>/g, ' $1 ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function args(argv) {
  const o = {in: DEFAULT_IN};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (['--in', '--out', '--build', '--when'].includes(a) && i + 1 < argv.length) { o[a.slice(2)] = argv[++i]; continue; }
    throw new Error('unknown or incomplete argument ' + JSON.stringify(a) + '. Usage: --out <page.html> [--in <status.json>] [--build <sha>] [--when <ISO time>]');
  }
  if (!o.out) throw new Error('--out is required');
  return o;
}

function main() {
  let o;
  try { o = args(process.argv.slice(2)); } catch (e) { process.stderr.write('status-page: ' + e.message + '. Nothing was written.\n'); process.exit(1); }
  let data;
  try { data = JSON.parse(fs.readFileSync(o.in, 'utf8')); } catch (e) {
    process.stderr.write('status-page: ' + o.in + ' cannot be read as JSON (' + e.message + '). Nothing was written.\n'); process.exit(1);
  }
  const bad = check(data, personNames(ROOT));
  if (bad.length) {
    for (const b of bad) process.stderr.write('status-page: ' + o.in + ': ' + b + '\n');
    process.stderr.write('status-page: refused, nothing was written.\n');
    process.exit(1);
  }
  let html;
  /* the list is drawn beside the board; one that is missing or carries a
     word the page may not say is left out, with its link */
  let walk = '';
  try { walk = fs.readFileSync(path.join(ROOT, 'VALIDATE.md'), 'utf8'); } catch (e) { /* no list, no link */ }
  const page = walk ? validatePage(walk) : '', held = page ? walkLeaks(page, personNames(ROOT)) : [];
  if (held.length) process.stderr.write('status-page: VALIDATE.md carries ' + held.join(', ') + ', so its page and link are left out.\n');
  const put = page && !held.length;
  try { html = render(data, {build: o.build, when: o.when, steps: put ? steps(walk) : 0}); } catch (e) { process.stderr.write('status-page: ' + e.message + '. Nothing was written.\n'); process.exit(1); }
  const left = leaks(visibleText(html), personNames(ROOT));
  if (left.length) { process.stderr.write('status-page: the page text carries ' + left.join(', ') + '. Nothing was written.\n'); process.exit(1); }
  fs.mkdirSync(path.dirname(path.resolve(o.out)), {recursive: true});
  fs.writeFileSync(o.out, html);
  if (put) fs.writeFileSync(path.join(path.dirname(path.resolve(o.out)), 'validate.html'), page);
  console.log('status-page: ' + o.out + ', ' + data.modules.length + ' modules, ' + Buffer.byteLength(html) + ' bytes, updated ' + data.updated);
}

module.exports = {VOCAB, ITEM, WHO, GROUPS, DENY, STALE_DAYS, STUCK_DAYS, BAR, YOU_MAX, atBar, validatePage, walkLeaks, steps, FEEDBACK_URL, PRODUCT_URL, check, render, leaks, visibleText, personNames, squash, sortedModules, groupOf, isStuck, count, alphaCount};
if (require.main === module) main();
