#!/usr/bin/env node
'use strict';
/* tools/address-prose.js --check
   Holds records/addresses/address-prose.json, the per-address prose drafted
   12 December, to the engine and to the book it cites. Run by hand; nothing
   that ships reads the file yet, so this is a content check, not a gate.

   What it holds, every run:
     1. every address 1 to 112 is in exactly one of records or open
     2. nm, seat, nerve and charge are NODES' own (atuned_src/engine/data/nodes.js),
        so a rename there is a named failure here, never a silent drift
     3. every record is a draft and not owner approved
     4. a somatic record's reading carries NODES' a and d, the book's columns
     5. every somatic record stands on a real ANAT row (figure.js)
     6. every "index.html L<n>" citation is a real line of the manuscript, and
        a master table or card deck citation names the row printed on that line
     7. no em dash anywhere in the file
     8. every open address says what is missing: anatomy, symbolic or both
   The counts are printed off the run and never typed anywhere. */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const FILE = path.join(ROOT, 'records/addresses/address-prose.json');
const BOOK = path.join(ROOT, 'index.html');
const BOOKHASH = '24dea9c95112fe83073e58ef4cb14d7eb5de9928'; // the edition tests/scoped-depth.js pins

function table(file, name) {
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  return new Function(src + '\nreturn ' + name + ';')();
}

function main() {
  if (process.argv[2] !== '--check') { console.log('usage: node tools/address-prose.js --check'); return 2; }
  const errors = [], note = m => errors.push(m);
  const raw = fs.readFileSync(FILE, 'utf8');
  if (raw.indexOf('—') !== -1) note('an em dash in ' + path.relative(ROOT, FILE));
  const data = JSON.parse(raw);
  const NODES = table('atuned_src/engine/data/nodes.js', 'NODES');
  const ANAT = table('atuned_src/engine/data/figure.js', 'ANAT');
  const byId = {}; NODES.forEach(n => { byId[n.i] = n; });
  const placed = new Set(); ANAT.forEach(r => r.ids.forEach(i => placed.add(i)));

  const hash = cp.execFileSync('git', ['hash-object', BOOK], { cwd: ROOT, encoding: 'utf8' }).trim();
  if (hash !== BOOKHASH) note('the manuscript edition changed (' + hash + '): recheck every book citation');
  const book = fs.readFileSync(BOOK, 'utf8').split('\n');
  const strip = s => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').toLowerCase();

  const recs = data.records || {}, open = data.open || {};
  for (let i = 1; i <= 112; i++) {
    const k = 'addr:' + i, inR = k in recs, inO = k in open;
    if (inR === inO) note(k + ': must be in exactly one of records or open');
  }
  const lc = s => (s || '').toLowerCase();
  for (const [k, r] of Object.entries(recs)) {
    const n = byId[r.address];
    if (!n || k !== 'addr:' + r.address) { note(k + ': no such address'); continue; }
    if (r.nm !== n.k) note(k + ': nm "' + r.nm + '" is not NODES "' + n.k + '"');
    if (r.seat !== n.b) note(k + ': seat "' + r.seat + '" is not NODES "' + n.b + '"');
    if (r.nerve !== n.n) note(k + ': nerve "' + r.nerve + '" is not NODES "' + n.n + '"');
    if (r.charge !== n.c) note(k + ': charge "' + r.charge + '" is not NODES "' + n.c + '"');
    if (r.reviewState !== 'draft' || r.ownerApproved !== false) note(k + ': must stay a draft, not owner approved');
    if (typeof r.place !== 'string' || !r.place.trim()) note(k + ': no place');
    if (typeof r.reading !== 'string' || !r.reading.trim()) note(k + ': no reading');
    const src = r.sources || {};
    if (!(src.anatomy || []).length) note(k + ': no anatomy source');
    if (!(src.book || []).length) note(k + ': no book source');
    if (r.address <= 108) {
      const a = lc(n.a).replace(', ', ' and '), d = lc(n.d);
      if (lc(r.reading).indexOf(a) === -1) note(k + ': reading does not carry a, "' + n.a + '"');
      if (lc(r.reading).indexOf(d) === -1) note(k + ': reading does not carry d, "' + n.d + '"');
      if (!placed.has(r.address)) note(k + ': no ANAT row places it');
    }
    for (const c of src.book || []) {
      const m = /index\.html L(\d+)(?: to L(\d+))?/.exec(c);
      if (!m) { note(k + ': book citation without a line, ' + c); continue; }
      const a = +m[1], b = +(m[2] || m[1]);
      if (a < 1 || b > book.length || b < a) { note(k + ': no such book line, ' + c); continue; }
      const t = /\((?:Appendix B master table|Appendix B card deck, wrong action): ([^,)]+)/.exec(c);
      if (t) {
        const want = c.indexOf('master table') !== -1 ? t[1] : t[1];
        if (strip(book[a - 1]).indexOf(lc(want).trim()) === -1) note(k + ': L' + a + ' does not print "' + want + '"');
      }
      const q = /"([^"]+)"/.exec(r.reading);
      if (q && /Chapter 15/.test(c)) {
        const span = strip(book.slice(a - 1, b).join(' '));
        if (span.indexOf(lc(q[1])) === -1) note(k + ': the quotation "' + q[1] + '" is not on L' + a + ' to L' + b);
      }
    }
  }
  for (const [k, o] of Object.entries(open)) {
    if (['anatomy', 'symbolic', 'both'].indexOf(o.missing) === -1) note(k + ': open without saying what is missing');
    if (!o.why) note(k + ': open without a reason');
  }
  const tiers = {};
  Object.values(recs).forEach(r => { tiers[r.anatomyTier] = (tiers[r.anatomyTier] || 0) + 1; });
  console.log('records ' + Object.keys(recs).length + ', open ' + Object.keys(open).length + ' (' +
    Object.keys(open).map(k => k.slice(5) + ' ' + open[k].missing).join(', ') + ')');
  console.log('anatomy tiers: ' + Object.keys(tiers).sort().map(t => t + ' ' + tiers[t]).join(', '));
  if (errors.length) { errors.forEach(e => console.log('FAIL ' + e)); console.log(errors.length + ' failed'); return 1; }
  console.log('PASS every check');
  return 0;
}
process.exitCode = main();
