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

   THE PERCENT IS NEVER TYPED. A module carries done and total, both or
   neither, and the percent is worked out here. The old board showed
   "undefined%" on a module whose pct field was never set, and this
   repository has been bitten a dozen times by a number typed beside the
   thing it counts. A module with no count shows no number.

   WHAT MAY REACH THE PAGE. A module name, a status word from VOCAB, a
   count, the names of the items that count is made of, and whether it is
   one of the handful being worked right now. The schema is closed: an
   unknown key is refused by name rather
   than ignored, so a "note" field cannot be added and quietly published
   before this script and tests/statuspage.js are taught what it may say.

   RIGHT NOW, 17 December. He asked to see, at a glance, what is actually
   being worked on, where it stands, and its percent, capped at three
   things at once so the page never reads as a dozen threads running loose.
   "now": true on a module pins it to a Right now strip at the top of the
   page, reusing the exact same name, status, done, total and items a
   module already carries rather than a second record that could drift
   from the first. At most NOW_MAX modules may carry it, checked here so a
   fourth is refused rather than silently drawn past the limit he set. A
   pinned module's current step is read off its own items: the first one
   past done, the same list a card's own popover already shows, never a
   second hand typed line that could say something the items disagree
   with. A module with no items, or no count at all, still pins, it only
   loses the per step line and shows its percent or its bare status. No
   module pinned at all is a real state, not an error, and the page says
   so plainly rather than drawing an empty strip.
   Every name is held to a short character allowlist, and refused if it
   carries a pull request number, a term from DENY, or a person's name.
   DENY is .github/workflows/whats-running-discord.yml's own list, matched
   the same squashed way, with the words that say a thing is waiting on
   someone added. NAMES are read off .claude/agents at run time, the
   personas that sign reviews, plus the people the board itself names, and
   matched as whole words because a three letter name squashed would refuse
   half the dictionary. The owner's first name is allowed; nothing here
   prints it.

   THE ITEMS BEHIND A COUNT, 13 December. The owner asked to press "4 of
   11" and see which four, done ones greyed and the rest not. A count with
   nothing behind it could not answer that, and a list typed beside a count
   is the same defect as a percent typed beside one: the two drift apart
   the first time somebody moves one and forgets the other. So items is
   the count, not a note beside it. It may only appear with done and
   total, it must hold exactly total names, and the first done of them are
   the finished ones, so moving an item to done is moving it up the list
   and raising done by one in the same edit, and a list that disagrees
   with its own count is refused rather than drawn. Every item is held to
   the same allowlist and the same three refusals as a module name: an
   item is printed on the same public page, and a list is where a pull
   request number or a person's name would slip through first.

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

/* problem, 24 December: something is broken and being looked at. held says
   stopped and waiting for a go, which is not true of a live defect, so it has
   its own word, first in the count and first in the grid. */
/* The five words the old board used, in the order the page counts them.
   held is red on purpose: the owner ruled on 21 November that a module that
   is stuck reads as a flagged problem, never as a neutral row. */
const VOCAB = {
  problem:  {label: 'Problem',  tip: 'Something is wrong and needs fixing.', colour: '#E07A6E'},
  building: {label: 'Building', tip: 'Being built now.', colour: '#7EB8D4'},
  partial:  {label: 'Partial',  tip: 'Part of it is on atuned.world, part is still open.', colour: '#C2A063'},
  held:     {label: 'Held',     tip: 'Stopped, waiting for a go before work picks up again.', colour: '#E07A6E'},
  repo:     {label: 'Repo',     tip: 'Finished in the code, not on atuned.world yet.', colour: '#94908A'},
  live:     {label: 'Live',     tip: 'On atuned.world now.', colour: '#68CBA4'},
};

/* The Discord digest's DENY, unchanged, then the words that say a thing is
   waiting on someone, which is the "waiting on him" detail the internal
   board carries and this page must not. */
const DENY = ['need you', 'ruled', 'Reboot-OS', 'Rapid Release', 'Mysterium', 'billing', 'Stripe',
  'secret', 'token', 'password', 'waiting on', 'needs you', 'agent', 'webhook', 'invoice'];

/* People the internal board names who are not a persona file. Lance's
   surname is here and his first name is not: the brief allows the first. */
const NAMES_FIXED = ['Powell', 'Claude', 'Jim', 'Emmy', 'Alexander', 'Anthropic', 'ChatGPT'];

const KEYS_TOP = ['updated', 'modules'];
const KEYS_MOD = ['name', 'status', 'done', 'total', 'items', 'now', 'was', 'since'];
const NOW_MAX = 3;
const FEEDBACK_URL = 'https://discord.gg/VRP8NApj2d';
const PRODUCT_URL = 'https://atuned.world/';
const NAME_OK = /^[A-Za-z0-9][A-Za-z0-9 ,'()&+./-]{1,47}$/;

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

function check(data, names) {
  const bad = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return ['the file is not a JSON object'];
  for (const k of Object.keys(data)) if (!KEYS_TOP.includes(k)) bad.push('unknown top level key "' + k + '"');
  if (typeof data.updated !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.updated) || isNaN(Date.parse(data.updated + 'T00:00:00Z'))) {
    bad.push('updated must be a date written YYYY-MM-DD');
  }
  if (!Array.isArray(data.modules) || !data.modules.length) { bad.push('modules must be a list with at least one module'); return bad; }
  const seen = new Set();
  let nowCount = 0;
  data.modules.forEach((m, i) => {
    const at = 'module ' + (i + 1);
    if (!m || typeof m !== 'object' || Array.isArray(m)) { bad.push(at + ' is not an object'); return; }
    for (const k of Object.keys(m)) if (!KEYS_MOD.includes(k)) bad.push(at + ' has unknown key "' + k + '"');
    if (typeof m.name !== 'string' || !NAME_OK.test(m.name)) {
      bad.push(at + ' needs a name of 2 to 48 letters, digits, spaces or , \' ( ) & + . / -');
    } else {
      for (const l of leaks(m.name, names)) bad.push(at + ' "' + m.name + '" carries ' + l);
      if (seen.has(m.name.toLowerCase())) bad.push(at + ' repeats the name "' + m.name + '"');
      seen.add(m.name.toLowerCase());
    }
    if (!Object.prototype.hasOwnProperty.call(VOCAB, m.status)) bad.push(at + ' has status ' + JSON.stringify(m.status) + ', and the words are ' + Object.keys(VOCAB).join(', '));
    const hasD = 'done' in m, hasT = 'total' in m;
    if (hasD !== hasT) bad.push(at + ' carries ' + (hasD ? 'done' : 'total') + ' without ' + (hasD ? 'total' : 'done') + ', and a count needs both');
    if (hasD && hasT) {
      if (!Number.isInteger(m.done) || !Number.isInteger(m.total) || m.done < 0 || m.total < 1 || m.done > m.total) {
        bad.push(at + ' needs whole numbers with 0 <= done <= total and total >= 1');
      }
    }
    if ('items' in m) {
      if (!hasT) bad.push(at + ' carries items without a count, and items are the count, so they need done and total');
      if (!Array.isArray(m.items)) { bad.push(at + ' has items that are not a list'); return; }
      if (Number.isInteger(m.total) && m.items.length !== m.total) bad.push(at + ' lists ' + m.items.length + ' items for a total of ' + m.total);
      const mine = new Set();
      m.items.forEach((it, j) => {
        const ia = at + ' item ' + (j + 1);
        if (typeof it !== 'string' || !NAME_OK.test(it)) { bad.push(ia + ' needs a name of 2 to 48 letters, digits, spaces or , \' ( ) & + . / -'); return; }
        for (const l of leaks(it, names)) bad.push(ia + ' "' + it + '" carries ' + l);
        if (mine.has(it.toLowerCase())) bad.push(ia + ' repeats "' + it + '"');
        mine.add(it.toLowerCase());
      });
    }
    if ('now' in m) {
      if (typeof m.now !== 'boolean') bad.push(at + ' has now ' + JSON.stringify(m.now) + ', and now must be true or false');
      else if (m.now) nowCount++;
    }
    if ('was' in m) {
      if (!hasD || !hasT) bad.push(at + ' carries was without a count, and was is a percent read against done and total, so it needs both');
      else if (!Number.isInteger(m.was) || m.was < 0 || m.was > m.total) bad.push(at + ' needs was as a whole number with 0 <= was <= total');
    }
    if ('since' in m) {
      if (!hasD || !hasT) bad.push(at + ' carries since without a count, and since marks when a count last moved, so it needs both');
      else if (typeof m.since !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(m.since) || isNaN(Date.parse(m.since + 'T00:00:00Z'))) {
        bad.push(at + ' needs since as a date written YYYY-MM-DD');
      } else if (typeof data.updated === 'string' && Date.parse(m.since + 'T00:00:00Z') > Date.parse(data.updated + 'T00:00:00Z')) {
        bad.push(at + ' has since after the board\'s own updated date');
      }
    }
  });
  if (nowCount > NOW_MAX) bad.push(nowCount + ' modules carry now true, and at most ' + NOW_MAX + ' may run at once');
  return bad;
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = iso => { const [y, m, d] = iso.split('-').map(Number); return d + ' ' + MONTHS[m - 1] + ' ' + y; };

/* The product's own Inter, read the way tools/whats-running-card.js reads
   it, so the page needs nothing fetched. Missing, it falls back to the
   system sans and says so, never to a network font. */
function interFont(root) {
  try {
    const head = fs.readFileSync(path.join(root, 'atuned_src', 'shell', 'head.html'), 'utf8');
    const m = head.match(/@font-face\{font-family:'Inter';[^}]*?src:url\((data:font\/woff2;base64,[A-Za-z0-9+/=]+)\)/);
    if (m) return m[1];
  } catch (e) { /* fall through */ }
  process.stderr.write('status-page: Inter was not found in atuned_src/shell/head.html, drawing in the system sans.\n');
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

const ring = (colour, size, stroke) =>
  '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + (size - stroke) / 2 + '" fill="none" stroke="' + colour + '" stroke-width="' + stroke + '"/></svg>';

const pill = st => '<span class="pill" data-st="' + st + '" style="--c:' + VOCAB[st].colour + '" title="' + esc(VOCAB[st].tip) + '" tabindex="0">' + ring(VOCAB[st].colour, 10, 2) + esc(VOCAB[st].label) + '</span>';

const TICK = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.2 7.2l1.9 1.9 3.7-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* The list behind a count. Finished first and greyed with a ticked ring,
   then what is still open in full ink with an empty ring, which is the
   order the owner described: the greyed ones done, the ungreyed ones the
   ones being built. Done or open is also said in words for a screen
   reader, because grey is not a meaning a reader of the markup can see. */
function itemList(m, id) {
  return '<div class="pop" id="' + id + '" role="region" aria-label="' + esc(m.name) + ', ' + m.done + ' of ' + m.total + ' done"><ul>'
    + m.items.map((it, j) => j < m.done
      ? '<li class="d">' + TICK + '<span class="sr">Done: </span>' + esc(it) + '</li>'
      : '<li>' + ring('currentColor', 14, 1.5) + '<span class="sr">Open: </span>' + esc(it) + '</li>').join('')
    + '</ul></div>';
}

/* The percent is never typed, so a change in it is never typed either: was
   is the done count the module carried the last time boards/status.json was
   touched, hand kept in the same edit that moves done, same discipline as
   items. A module with no was shows no change, which is a real state (first
   time it is counted, or nobody moved it since) and not a zero to hide. */
function delta(m) {
  if (!('was' in m) || !('done' in m)) return '';
  const now = Math.round(100 * m.done / m.total);
  const was = Math.round(100 * m.was / m.total);
  const d = now - was;
  if (!d) return '<span class="delta flat" title="No change since the last update.">no change</span>';
  const dir = d > 0 ? 'up' : 'down';
  const arrow = d > 0 ? '\u25B2' : '\u25BC';
  const words = (d > 0 ? 'Up ' : 'Down ') + Math.abs(d) + ' percentage point' + (Math.abs(d) === 1 ? '' : 's') + ' since it was last ' + was + '%.';
  return '<span class="delta ' + dir + '" title="' + esc(words) + '">' + arrow + ' ' + Math.abs(d) + '%</span>';
}

/* His 18 December ask: "put a timestamp on there when you started, so I
   can start tracking how long it's taking you." since is the date done or
   total last actually moved, hand kept the same way was is, so a module
   that reads "building" can be checked against a real clock instead of a
   status word that never changes on its own. Read against the board's own
   updated date, never a live clock, so the same file renders the same
   page days later and a test can hold it to an exact number. */
const daysSince = (m, asOf) => Math.round((Date.parse(asOf + 'T00:00:00Z') - Date.parse(m.since + 'T00:00:00Z')) / 86400000);
const isStuck = (m, asOf) => 'since' in m && ['problem', 'building', 'partial'].includes(m.status) && m.done < m.total && daysSince(m, asOf) >= STUCK_DAYS;

function sinceBadge(m, asOf) {
  if (!('since' in m)) return '';
  const days = daysSince(m, asOf);
  if (isStuck(m, asOf)) {
    return '<span class="since stuck" title="' + esc('Last moved ' + day(m.since) + '. No item finished in ' + days + ' days.') + '">stuck ' + days + ' days</span>';
  }
  if (days <= 0) {
    const w = 'was' in m ? 'Moved today' : 'Started today';
    return '<span class="since" title="' + esc(w + ', ' + day(m.since) + '.') + '">' + w.toLowerCase() + '</span>';
  }
  const words = 'Last moved ' + day(m.since) + ', ' + days + ' day' + (days === 1 ? '' : 's') + ' ago.';
  return '<span class="since" title="' + esc(words) + '">' + days + ' day' + (days === 1 ? '' : 's') + '</span>';
}

/* How far along a card reads, not whether it is stuck: a separate signal
   from the status pill, his 18 December ask, read straight off the same
   percent the number already shows, never a second count. Banded, not a
   gradient, so the eye sorts cards into five buckets at a glance: under
   half red, under seventy orange, under eighty yellow, under a hundred
   green, and finished its own color entirely, since a correct board done
   with real tasks is nothing like warning-green, it is simply over. */
function band(pct) {
  if (pct === 100) return 'band-done';
  if (pct < 50) return 'band-red';
  if (pct < 70) return 'band-orange';
  if (pct < 80) return 'band-yellow';
  return 'band-green';
}

/* The board's own order, his 18 December ask: a finished module has
   nothing left to watch, so it sinks to the very bottom rather than
   sitting among the ones still moving. Everything still open sorts by
   how far along it is, most built first; a module with no count at all
   cannot be placed by percent, so it sits after every counted module and
   before the finished ones, grouped rather than scattered. Modules tied
   on percent, and the two groups with no percent to sort by, keep the
   order boards/status.json already gave them, so a small hand edit to the
   file is still the only way to move one. A problem goes before all of them,
   24 December, so the thing that is broken is the first thing read. */
function sortedModules(modules) {
  const withPct = modules.map((m, i) => ({m, i, p: 'done' in m ? Math.round(100 * m.done / m.total) : null}));
  withPct.sort((a, b) => {
    const aBad = a.m.status === 'problem', bBad = b.m.status === 'problem';
    if (aBad !== bBad) return aBad ? -1 : 1;
    const aDone = a.p === 100, bDone = b.p === 100;
    if (aDone !== bDone) return aDone ? 1 : -1;
    if (a.p === null && b.p === null) return a.i - b.i;
    if (a.p === null) return 1;
    if (b.p === null) return -1;
    if (a.p !== b.p) return b.p - a.p;
    return a.i - b.i;
  });
  return withPct.map(x => x.m);
}

/* A counted module with items wears its number as a button: tap or Enter
   opens the list, a pointer that can hover opens it by hovering, keyboard
   focus opens it by arriving. The number keeps its own two spans, in the
   same order, so the percent a person reads and the one the gate checks
   are the same markup either way. */
function card(m, i, asOf) {
  const counted = 'done' in m;
  const pct = counted ? Math.round(100 * m.done / m.total) : null;
  const listed = counted && Array.isArray(m.items) && m.items.length > 0;
  const id = 'items-' + squash(m.name);
  const num = '<span class="pct">' + pct + '%</span>' + delta(m) + sinceBadge(m, asOf) + '<span class="of">' + m.done + ' of ' + m.total + '</span>';
  return '<article class="mod' + (listed ? ' has-items' : '') + (counted ? ' ' + band(pct) : '') + '" data-status="' + m.status + '"' + (isStuck(m, asOf) ? ' data-stuck' : '') + '>'
    + '<div class="mh"><h2>' + esc(m.name) + '</h2>' + pill(m.status) + '</div>'
    + (counted
      ? (listed
        ? '<button type="button" class="num open-items" aria-expanded="false" aria-controls="' + id + '" title="Show the ' + m.total + ' items">' + num + '</button>' + itemList(m, id)
        : '<div class="num">' + num + '</div>')
        + '<div class="bar" role="img" aria-label="' + pct + ' percent"><i style="width:' + pct + '%;background:' + VOCAB[m.status].colour + '"></i></div>'
      : '<div class="num"><span class="none" title="This module carries no task count.">No count</span></div><div class="bar"></div>')
    + '</article>';
}

/* A Right now strip, at most NOW_MAX modules, his 17 December ask: he
   wants to see what is being worked this moment, where it stands, and
   its percent, in one glance, capped so it never reads as a crowd. */
function nowStrip(data) {
  const pinned = data.modules.filter(m => m.now === true);
  if (!pinned.length) {
    return '<section class="now" aria-label="Right now"><h2 class="nowh">Right now</h2>'
      + '<p class="idle">Nothing pinned to Right now. The next real work waits on a go ahead.</p></section>';
  }
  return '<section class="now" aria-label="Right now"><h2 class="nowh">Right now</h2><div class="nowgrid">'
    + pinned.map(m => {
      const counted = 'done' in m;
      const pct = counted ? Math.round(100 * m.done / m.total) : null;
      return '<article class="nowcard" data-status="' + m.status + '">'
        + '<div class="mh"><h3>' + esc(m.name) + '</h3>' + pill(m.status) + '</div>'
        + (counted
          ? '<div class="num"><span class="pct">' + pct + '%</span>' + delta(m) + sinceBadge(m, data.updated) + '<span class="of">' + m.done + ' of ' + m.total + '</span></div>'
            + '<div class="bar" role="img" aria-label="' + pct + ' percent"><i style="width:' + pct + '%;background:' + VOCAB[m.status].colour + '"></i></div>'
          : '<div class="num"><span class="none">No count</span></div><div class="bar"></div>')
        + '</article>';
    }).join('')
    + '</div></section>';
}

/* Where the whole board is steering, his 18 December ask: at a glance, how
   far along MVP and KPI tracking are, and how many tasks the whole board
   carries, before a single one of the 19 module cards below. Reads the two
   modules by their own name, the same way TASKS.md and this board already
   treat a name as identity; a renamed module simply drops its tile rather
   than guessing which one replaced it. The task total is summed from every
   module that carries a count, never typed, so it moves exactly when a card
   below it does. */
function steerTile(label, m, asOf) {
  if (!m || !('done' in m)) return '';
  const pct = Math.round(100 * m.done / m.total);
  return '<div class="stile"><span class="sttl">' + esc(label) + '</span><div class="stnum"><span class="pct">' + pct + '%</span>' + delta(m) + sinceBadge(m, asOf) + '</div>'
    + '<span class="stof">' + m.done + ' of ' + m.total + '</span>'
    + '<div class="bar" role="img" aria-label="' + esc(label) + ', ' + pct + ' percent"><i style="width:' + pct + '%;background:' + VOCAB[m.status].colour + '"></i></div></div>';
}

function steering(data) {
  const byName = n => data.modules.find(m => m.name === n);
  const totals = data.modules.reduce((a, m) => { if ('done' in m) { a.done += m.done; a.total += m.total; } return a; }, {done: 0, total: 0});
  const taskPct = totals.total ? Math.round(100 * totals.done / totals.total) : 0;
  const tiles = [steerTile('MVP', byName('MVP'), data.updated), steerTile('KPI tracking', byName('KPI tracking'), data.updated)].filter(Boolean);
  tiles.push('<div class="stile"><span class="sttl">Tasks on the board</span><div class="stnum"><span class="pct">' + taskPct + '%</span></div>'
    + '<span class="stof">' + totals.done + ' of ' + totals.total + '</span>'
    + '<div class="bar" role="img" aria-label="Tasks on the board, ' + taskPct + ' percent"><i style="width:' + taskPct + '%;background:var(--sky)"></i></div></div>');
  return '<section class="steer" aria-label="Where this is steering"><h2 class="steerh">Steering toward</h2><div class="stgrid">' + tiles.join('') + '</div></section>';
}

/* The whole page as one string. data must already have passed check(). */
function render(data, opt) {
  const o = opt || {};
  const root = o.root || ROOT;
  const font = o.font === undefined ? interFont(root) : o.font;
  const mark = o.wordmark === undefined ? wordmark(root) : o.wordmark;
  const face = font ? "@font-face{font-family:'Inter';font-style:normal;font-weight:300 700;src:url(" + font + ") format('woff2')}" : '';
  const tally = Object.keys(VOCAB).map(k => [k, data.modules.filter(m => m.status === k).length]).filter(([, n]) => n);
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
:root{--bg:#0C0D12;--panel:#1A1D26;--edge:rgba(255,255,255,.09);--edge-2:rgba(255,255,255,.14);
--ink:#EFEDE8;--mid:#B4B0A8;--dim:#94908A;--sky:#7EB8D4;--um:#FFFFFF;--flag:#E07A6E}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--bg)}
body{font-family:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:var(--ink);
-webkit-font-smoothing:antialiased;font-feature-settings:'cv11','ss01';padding:24px 16px 40px}
main{width:100%;margin:0 auto;display:flex;flex-direction:column;gap:22px}
header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 32px;padding-bottom:18px;border-bottom:1px solid var(--edge)}
.id{display:flex;align-items:center;gap:16px;min-width:0}
.mark{display:flex;align-items:center;color:var(--sky);height:24px}
.mark svg{display:block;height:24px;width:auto;overflow:visible}
.mark .wm-d{fill:var(--um)}
.mark .word{font-size:24px;font-weight:600;color:var(--sky)}
.sep{width:1px;height:24px;background:var(--edge-2)}
h1{font-size:24px;font-weight:600;letter-spacing:-.005em;line-height:1}
.fresh{display:flex;align-items:center;gap:8px;font-size:15px;color:var(--mid)}
.fresh.stale{color:var(--flag);font-weight:600}
.fresh svg{flex:0 0 auto}
.tally{display:flex;flex-wrap:wrap;gap:12px}
.tally .pill{font-size:14px}
.tally b{font-weight:600;color:var(--ink);margin-left:2px}
.steer{display:flex;flex-direction:column;gap:12px}
.steerh{font-size:15px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--mid)}
.stgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.stile{background:linear-gradient(180deg,rgba(126,184,212,.1),rgba(126,184,212,0) 60%),var(--panel);border:1px solid var(--edge-2);border-radius:14px;padding:18px 20px;display:flex;flex-direction:column;gap:6px;min-width:0}
.sttl{font-size:13px;font-weight:600;letter-spacing:.03em;text-transform:uppercase;color:var(--dim)}
.stnum{display:flex;align-items:baseline;gap:10px}
.stile .pct{font-size:30px}
.stof{font-size:13px;color:var(--dim);font-variant-numeric:tabular-nums;margin-bottom:4px}
.now{display:flex;flex-direction:column;gap:12px}
.nowh{font-size:15px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--mid)}
.idle{font-size:15px;color:var(--dim);padding:16px 20px;background:var(--panel);border:1px dashed var(--edge-2);border-radius:12px}
.nowgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(264px,1fr));gap:14px}
.nowcard{background:var(--panel);border:1px solid var(--sky);border-radius:12px;padding:18px 20px;display:flex;flex-direction:column;gap:10px;min-width:0}
.nowcard h3{font-size:16px;font-weight:600;line-height:1.3;letter-spacing:-.005em;min-width:0;overflow-wrap:anywhere}
/* 264, 24 December: at 200 a name beside its pill broke inside a word */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(264px,1fr));gap:14px}
.mod{background:var(--panel);border:1px solid var(--edge);border-radius:12px;padding:18px 20px;display:flex;flex-direction:column;gap:12px;min-width:0}
.mod[data-status=held],.mod[data-stuck]{border-color:rgba(224,122,110,.45)}
.mod[data-status=problem],.nowcard[data-status=problem]{border-color:var(--flag)}
/* How far along, banded rather than a gradient so the eye sorts cards into
   five buckets at a glance. This sits under the status pill's own colour,
   which still says whether a card is stuck; this says how much of it is
   done. A finished card gets its own flat tone, not the warning green a
   card still climbing toward 100 gets, because done is not the same state
   as nearly done. */
.mod.band-red{background:linear-gradient(180deg,rgba(224,122,110,.14),rgba(224,122,110,0) 70%),var(--panel)}
.mod.band-orange{background:linear-gradient(180deg,rgba(194,160,99,.14),rgba(194,160,99,0) 70%),var(--panel)}
.mod.band-yellow{background:linear-gradient(180deg,rgba(214,195,112,.13),rgba(214,195,112,0) 70%),var(--panel)}
.mod.band-green{background:linear-gradient(180deg,rgba(104,203,164,.12),rgba(104,203,164,0) 70%),var(--panel)}
.mod.band-done{background:#23262f;border-color:var(--edge)}
/* the number and its bar sit on the card's floor, so a row of cards whose
   names wrap to one, two and three lines still reads one level line of
   percents across; on the first draw they climbed and fell with the name */
.mh{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
h2{font-size:16px;font-weight:600;line-height:1.3;letter-spacing:-.005em;min-width:0;overflow-wrap:anywhere}
.pill{display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;font-size:13px;font-weight:600;line-height:1;color:var(--c);
border:1px solid color-mix(in srgb,var(--c) 50%,transparent);border-radius:999px;padding:6px 10px;white-space:nowrap;cursor:help}
.pill:focus-visible{outline:2px solid var(--c);outline-offset:2px}
/* live is the one state that is actually done, so it is the one filled: a
   solid dot instead of a ring and a tinted background, the same colour it
   always had. Every other state keeps the plain outline it had before, so
   the eye finds "live" first without a new word being invented for it. */
.pill[data-st=live]{background:color-mix(in srgb,var(--c) 16%,transparent);font-weight:700}
.pill[data-st=live] svg circle{fill:var(--c)}
.pill[data-st=problem]{background:color-mix(in srgb,var(--c) 16%,transparent);font-weight:700}
.num{display:flex;align-items:baseline;gap:10px;min-height:32px;margin-top:auto;flex-wrap:wrap}
.pct{font-size:28px;font-weight:600;letter-spacing:-.02em;line-height:1.1;font-variant-numeric:tabular-nums}
.of{font-size:14px;color:var(--dim);font-variant-numeric:tabular-nums}
.none{font-size:14px;color:var(--dim);line-height:32px;cursor:help}
.delta{font-size:12px;font-weight:700;padding:3px 7px;border-radius:999px;white-space:nowrap;cursor:help;letter-spacing:.01em}
.delta.up{color:#68CBA4;background:rgba(104,203,164,.14)}
.delta.down{color:#E07A6E;background:rgba(224,122,110,.14)}
.delta.flat{color:var(--dim);background:rgba(255,255,255,.06);font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}
.since{font-size:11px;font-weight:600;color:var(--dim);text-transform:uppercase;letter-spacing:.04em;cursor:help;white-space:nowrap}
.since.stuck{color:var(--flag);font-weight:700}
.bar{height:6px;border-radius:3px;background:rgba(255,255,255,.07);overflow:hidden}
.bar i{display:block;height:100%;border-radius:3px}
.links{display:flex;align-items:center;flex-wrap:wrap;gap:12px;font-size:15px}
.btn{display:inline-flex;align-items:center;font-size:14px;font-weight:600;line-height:1;color:var(--sky);text-decoration:none;
border:1px solid color-mix(in srgb,var(--sky) 50%,transparent);border-radius:999px;padding:8px 14px;white-space:nowrap}
.btn:hover{border-color:var(--sky)}
.btn:focus-visible{outline:2px solid var(--sky);outline-offset:2px}
.btn.primary{background:color-mix(in srgb,var(--sky) 16%,transparent);font-weight:700}
/* the counted number as a button keeps the look of the number it was, so a
   card with a list and a card without one still read as one row */
.mod.has-items{position:relative}
/* a phone painted its own blue tap block over the whole number on the first
   draw, the full width of the card, so the highlight is off and the button
   is as wide as what it says */
button.num{font:inherit;color:inherit;background:none;border:0;text-align:left;cursor:pointer;border-radius:8px;padding:0;margin-top:auto;
align-self:flex-start;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.num .of{border-bottom:1px dashed var(--dim)}
button.num:hover .of,button.num[aria-expanded=true] .of{color:var(--mid);border-bottom-color:var(--mid)}
button.num:focus-visible{outline:2px solid var(--sky);outline-offset:4px}
.pop{display:none;position:absolute;left:12px;right:12px;top:calc(100% - 12px);z-index:5;background:#242834;border:1px solid var(--edge-2);
border-radius:12px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.5);max-height:60vh;overflow:auto}
.pop ul{list-style:none;display:flex;flex-direction:column;gap:10px}
.pop li{display:flex;align-items:flex-start;gap:10px;font-size:14px;line-height:1.35;color:var(--ink)}
.pop li svg{flex:0 0 auto;margin-top:2px;color:var(--sky)}
.pop li.d{color:var(--dim)}
.pop li.d svg{color:var(--dim)}
.mod.open .pop{display:block}
.mod.open{z-index:6}
@media (hover:hover){.mod.has-items:not(.shut):hover .pop{display:block}.mod.has-items:not(.shut):hover{z-index:6}}
.mod.has-items:not(.shut):has(button.num:focus-visible) .pop{display:block}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding-top:24px;border-top:1px solid var(--edge);font-size:14px;color:var(--dim)}
#live{color:var(--mid);font-variant-numeric:tabular-nums}
</style></head><body><main>
<header>
<div class="id"><div class="mark">${mark || '<span class="word">At&uuml;ned</span>'}</div><span class="sep"></span><h1>What's running</h1></div>
<nav class="links" aria-label="Links"><p class="fresh" id="fresh" data-updated="${esc(data.updated)}" title="The date the module list was last updated.">${ring('#B4B0A8', 12, 2)}<span id="freshtxt">Updated ${esc(day(data.updated))}</span></p><a class="btn" href="${PRODUCT_URL}" title="Back to the live product.">atuned.world</a><a class="btn primary" href="${FEEDBACK_URL}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" title="Tell us what you think, on the community Discord.">Feedback on Discord</a></nav>
</header>
${steering(data)}
${nowStrip(data)}
<div class="tally" aria-label="Modules by status">${tally.map(([k, n]) => pill(k).replace('</span>', ' <b>' + n + '</b></span>')).join('')}</div>
<section class="grid" aria-label="Modules">
${sortedModules(data.modules).map((m, i) => card(m, i, data.updated)).join('\n')}
</section>
<footer><span>${build ? 'Build ' + esc(build) + (when ? ', deployed ' + esc(when) : '') : 'Local preview'}</span><span id="live" data-build="${esc(build)}" title="This page checks itself for a newer build and reloads on its own. The time here is when it last confirmed it is current."></span><span>atuned.world</span></footer>
</main>
<script>
/* THE LIST BEHIND A COUNT opens three ways and closes the way it opened.
   A tap or Enter toggles it, which is the only route on a phone, where
   there is no hover and a tap does not count as keyboard focus. A pointer
   that can hover opens it by hovering, and keyboard focus by arriving, both
   in the style sheet. Closing by press, Escape or a press elsewhere marks
   the card shut until the pointer or the focus leaves it: a list closed
   under a hovering pointer is opened again at once by the hover rule, so
   without the mark a press to close it would do nothing a person can see. */
(function(){
  var cards=document.querySelectorAll('.mod.has-items');
  function shut(c,keep){c.classList.remove('open');var b=c.querySelector('button.num');if(b)b.setAttribute('aria-expanded','false');if(keep)c.classList.add('shut');}
  function shutAll(except){for(var i=0;i<cards.length;i++)if(cards[i]!==except&&cards[i].classList.contains('open'))shut(cards[i],false);}
  for(var i=0;i<cards.length;i++)(function(c){
    var b=c.querySelector('button.num');if(!b)return;
    b.addEventListener('click',function(ev){ev.stopPropagation();
      if(c.classList.contains('open')){shut(c,true);return;}
      shutAll(c);c.classList.remove('shut');c.classList.add('open');b.setAttribute('aria-expanded','true');});
    c.addEventListener('mouseleave',function(){c.classList.remove('shut');});
    c.addEventListener('focusout',function(ev){if(!c.contains(ev.relatedTarget)){c.classList.remove('shut');if(c.classList.contains('open')&&ev.relatedTarget)shut(c,false);}});
  })(cards[i]);
  document.addEventListener('click',function(ev){var t=ev.target;for(var i=0;i<cards.length;i++)if(cards[i].contains(t))return;shutAll(null);});
  document.addEventListener('keydown',function(ev){if(ev.key!=='Escape')return;
    for(var i=0;i<cards.length;i++){var c=cards[i];if(c.classList.contains('open')||c.matches(':hover')||c.contains(document.activeElement))shut(c,true);}});
})();
/* Staleness is read at the moment the page is opened, not when it was built,
   because a static page can sit in a bookmark for days. Past ${STALE_DAYS} days the
   line turns red and says how old the list is. */
(function(){var e=document.getElementById('fresh'),t=document.getElementById('freshtxt');
var u=Date.parse(e.getAttribute('data-updated')+'T00:00:00Z');if(isNaN(u))return;
var d=Math.floor((Date.now()-u)/864e5);if(d>${STALE_DAYS}){e.className='fresh stale';
e.querySelector('circle').setAttribute('stroke','#E07A6E');t.textContent+=', '+d+' days ago. This list may be out of date.';}})();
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
  function stamp(){if(!live)return;var d=new Date();live.textContent='Live · checked '+two(d.getHours())+':'+two(d.getMinutes())+':'+two(d.getSeconds());}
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
  try { html = render(data, {build: o.build, when: o.when}); } catch (e) { process.stderr.write('status-page: ' + e.message + '. Nothing was written.\n'); process.exit(1); }
  const left = leaks(visibleText(html), personNames(ROOT));
  if (left.length) { process.stderr.write('status-page: the page text carries ' + left.join(', ') + '. Nothing was written.\n'); process.exit(1); }
  fs.mkdirSync(path.dirname(path.resolve(o.out)), {recursive: true});
  fs.writeFileSync(o.out, html);
  console.log('status-page: ' + o.out + ', ' + data.modules.length + ' modules, ' + Buffer.byteLength(html) + ' bytes, updated ' + data.updated);
}

module.exports = {VOCAB, DENY, STALE_DAYS, STUCK_DAYS, FEEDBACK_URL, PRODUCT_URL, check, render, leaks, visibleText, personNames, squash, sortedModules};
if (require.main === module) main();
