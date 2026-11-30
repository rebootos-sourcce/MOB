#!/usr/bin/env node
/* ============================================================
   CANON RECORDS. The rest of canon.json, ported whole as its own record set.
   29 November.

   THE OWNER'S WORDS, 29 November: the content should all be in one location,
   with the rest of the app's own records, wired into the graph and the
   intelligence layer, and it should not compete with the engine's own
   calibrated tables. So this is not a merge. tools/canon-port.js ported the
   eight parts of canon.json this repository had no table for, row for row
   into engine/data/registers.js, under the codes. Every other part, the
   registers this repository already holds its own version of (NODES, SAB33,
   ARCH18 and the rest, which REG_MAP marks mob) and the sections REG_MAP
   holds out of the product, is ported here instead, as reference records:
   one record per row or per key, carrying canon.json's own value untouched.
   Nothing computes from them. The engine's tables stay the engine's, and
   where the two disagree CANON-MERGE-PLAN.md still names who decides.

   WHICH PARTS. Every top level part of canon.json, and every register,
   that REG_MAP (engine/registers.js) does not mark ported. Read off the
   built engine on every run, so a part reboot-os adds later, once REG_MAP
   places it, is a record here without anyone listing it twice.

   A RECORD IS
     c          its code, CR001 on, which is its identity and the id of its
                node in the graph. Kept by its key across every emit, the way
                tools/canon-port.js keeps the registers' codes: a record the
                table already holds keeps its code, and a new one takes the
                next. A name is not an identity, and the keys canon.json
                gives its sections are written for a programmer.
     sec        the part, as REG_MAP writes it: registers.nodes, locks.
     canonKey   the part and the row's own key: nodes/12, saboteurs/Avoider,
                laws/nature/3, locks/node_count, open_rulings/2. Never a
                position, so one row added in the middle of a register moves
                no other record's key, and the code is kept by it.
     canonAt    where the value sits in canon.json, a path of keys and list
                positions, so the file can be put back together from the
                records and compared whole.
     n          canon.json's own number for an address, where it gives one.
     nm         the row's name, where canon.json gives it one. A domain
                family has none here: its members are its names.
     parts      the names a row lists as its members, where it has members:
                a complex's saboteurs, a hyper complex's complexes, a domain
                family's domains. The graph join reads these.
     canonBody  canon.json's value at that path, exactly, but for a string
                the claims rules refuse.
     held       where a string was withheld from canonBody, and by which rule.

   WITHHELD, NEVER REWORDED. engine.js ships inside the quiz page, and the
   claims gate (tests/claims.js) reads every string in it through the claims
   rules of marketing/refuse.js. Rewording canon.json is not a seat's to do,
   the same reason its derived measures' descriptions were never carried. So
   a string in canon.json those rules refuse is set to null here and named in
   the record's held list with the rule that refused it. It stays whole in the
   vendored file, and check puts it back from there before comparing, so the
   records still answer for every other word.

     node tools/canon-records.js emit [file]
         the data file's table, CANON_REC, for the file (the vendored copy
         by default). Paste over engine/data/canonrec.js's table.
     node tools/canon-records.js check [file]
         the data file against what emit writes, and the records put back
         together against the file. Exit 1 on any difference, each named.

   Reads engine.js, the built product, for REG_MAP, so build first. Nothing
   here writes a file.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const VENDORED = path.join(ROOT, 'vendor', 'reboot-os', 'canon.json');
const ENGINE = path.join(ROOT, 'engine.js');
const DATA = path.join(ROOT, 'atuned_src', 'engine', 'data', 'canonrec.js');

/* the parts REG_MAP does not mark ported, in canon.json's own order */
function parts(canon, M) {
  const st = {}; M.forEach(r => { st[r[0]] = r[1]; });
  const out = [];
  Object.keys(canon).forEach(k => {
    if (k === 'registers') {
      Object.keys(canon.registers || {}).forEach(r => { if (st['registers.' + r] !== 'ported') out.push('registers.' + r); });
    } else if (st[k] !== 'ported') out.push(k);
  });
  return out;
}

/* the claims rules tests/claims.js runs, and only those. The gate holds this
   list to that file's own. */
const CLAIMS = ['medical', 'cause', 'ai', 'testimonial', 'scarcity'];
const REFUSE = require(path.join(ROOT, 'marketing', 'refuse.js'));
const OFF = REFUSE.RULES.map(r => r.id).filter(id => CLAIMS.indexOf(id) < 0);
/* every string leaf of v a claims rule refuses, as [path, rule], and v with
   each of them set to null, a copy */
function withhold(v) {
  const held = [];
  const walk = (x, at) => {
    if (typeof x === 'string') {
      const f = REFUSE.check(x, { without: OFF });
      if (f.length) { held.push({ at: at, rule: f[0].rule }); return null; }
      return x;
    }
    if (Array.isArray(x)) return x.map((y, i) => walk(y, at.concat([i])));
    if (x && typeof x === 'object') { const o = {}; Object.keys(x).forEach(k => { o[k] = walk(x[k], at.concat([k])); }); return o; }
    return x;
  };
  return { value: walk(v, []), held: held };
}

const NAMED = { nodes: 1 };
const MEMBERS = { complexes: 2, hyper_complexes: 2 };
/* one part, as records */
function recordsOf(canon, sec) {
  const reg = /^registers\./.test(sec) ? sec.slice(10) : null;
  const base = reg ? ['registers', reg] : [sec];
  const v = reg ? canon.registers[reg] : canon[sec];
  const out = [], tag = reg || sec;
  const put = (key, at, value, nm, pts) => {
    const r = { canonKey: tag + '/' + key, sec: sec, canonAt: base.concat(at) };
    if (reg === 'nodes' && Array.isArray(value) && typeof value[0] === 'number') r.n = value[0];
    if (nm !== undefined && nm !== null) r.nm = String(nm);
    if (pts) r.parts = pts.slice();
    const w = withhold(value);
    r.canonBody = w.value;
    if (w.held.length) r.held = w.held;
    out.push(r);
  };
  if (Array.isArray(v)) {
    v.forEach((row, i) => {
      if (Array.isArray(row)) {
        const nm = row[NAMED[reg] !== undefined ? NAMED[reg] : 0];
        const pts = MEMBERS[reg] !== undefined && Array.isArray(row[MEMBERS[reg]]) ? row[MEMBERS[reg]] : null;
        put(String(row[0]), [i], row, typeof nm === 'string' ? nm : null, pts);
      } else if (row && typeof row === 'object' && row.id !== undefined) {
        put(String(row.id), [i], row, typeof row.item === 'string' ? row.item : null, null);
      } else put(String(i + 1), [i], row, null, null);
    });
  } else if (v && typeof v === 'object') {
    Object.keys(v).forEach(k => {
      const x = v[k];
      /* a register filed in groups of rows, the laws: one record per row */
      if (reg && Array.isArray(x) && x.length && x.every(y => Array.isArray(y))) {
        x.forEach((row, i) => put(k + '/' + row[0], [k, i], row, typeof row[1] === 'string' ? row[1] : null, null));
      } else if (reg && Array.isArray(x) && x.every(y => typeof y === 'string')) {
        /* a family of names, the domains: the family is the record, its names its members */
        put(k, [k], x, null, x);
      } else put(k, [k], x, null, null);
    });
  } else put('value', [], v, null, null);
  return out;
}

function records(canon, M) {
  return parts(canon, M).reduce((a, sec) => a.concat(recordsOf(canon, sec)), []);
}

/* the value at a path inside v, or undefined */
function dig(v, at) { return at.reduce((o, k) => (o === undefined || o === null ? undefined : o[k]), v); }
/* the records put back where they came from, one part at a time. Handed the
   file, a withheld string is put back from it, so the comparison answers for
   every other word. */
function reassemble(recs, canon) {
  const out = {};
  recs.forEach(r => {
    let body = r.canonBody;
    if (canon && Array.isArray(r.held) && r.held.length) {
      body = JSON.parse(JSON.stringify(body));
      r.held.forEach(h => {
        const whole = dig(canon, r.canonAt.concat(h.at));
        if (!h.at.length) { body = whole; return; }
        const o = dig(body, h.at.slice(0, -1));
        if (o && typeof o === 'object') o[h.at[h.at.length - 1]] = whole;
      });
    }
    let o = out;
    const at = r.canonAt;
    for (let i = 0; i < at.length - 1; i++) {
      const k = at[i], nx = at[i + 1];
      if (o[k] === undefined) o[k] = typeof nx === 'number' ? [] : {};
      o = o[k];
    }
    if (at.length) o[at[at.length - 1]] = body;
  });
  return out;
}

const q = JSON.stringify;
/* the codes the table already holds, by key, and the next free one */
function coder(have) {
  const by = {}; let top = 0;
  (Array.isArray(have) ? have : []).forEach(r => {
    if (!r || typeof r.canonKey !== 'string' || typeof r.c !== 'string') return;
    by[r.canonKey] = r.c;
    const m = /^CR(\d+)$/.exec(r.c); if (m) top = Math.max(top, +m[1]);
  });
  return k => by[k] || ('CR' + String(++top).padStart(3, '0'));
}
/* the records with their codes, given the table the engine holds now */
function coded(canon, M, have) {
  const code = coder(have);
  return records(canon, M).map(r => Object.assign({ c: code(r.canonKey) }, r));
}
function emit(canon, M, have) {
  const rows = coded(canon, M, have).map(r => {
    const f = ['c:' + q(r.c), 'sec:' + q(r.sec), 'canonKey:' + q(r.canonKey), 'canonAt:' + q(r.canonAt)];
    if (r.n !== undefined) f.push('n:' + q(r.n));
    if (r.nm !== undefined) f.push('nm:' + q(r.nm));
    if (r.parts) f.push('parts:' + q(r.parts));
    if (r.held) f.push('held:' + q(r.held));
    f.push('canonBody:' + q(r.canonBody));
    return ' {' + f.join(',') + '}';
  });
  return 'const CANON_REC=[\n' + rows.join(',\n') + '];';
}

/* the table as the data file carries it, from its declaration to its end */
function carried(src) {
  const at = src.indexOf('const CANON_REC=[');
  if (at < 0) return null;
  const end = src.indexOf('];', at);
  return end < 0 ? null : src.slice(at, end + 2);
}

/* every difference between the data file, the emitter and the file */
function check(canon, E, src) {
  const out = [], want = emit(canon, E.REG_MAP, E.CANON_REC), got = carried(src);
  if (got === null) out.push('the data file has no CANON_REC table');
  else if (got !== want) {
    const a = got.split('\n'), b = want.split('\n');
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    out.push('the data file differs from what emit writes, first at row ' + i + ': ' + (a[i] || '(nothing)').slice(0, 120));
  }
  const back = reassemble(E.CANON_REC || [], canon);
  parts(canon, E.REG_MAP).forEach(sec => {
    const reg = /^registers\./.test(sec) ? sec.slice(10) : null;
    const theirs = reg ? canon.registers[reg] : canon[sec];
    const mine = reg ? (back.registers || {})[reg] : back[sec];
    if (q(mine) !== q(theirs)) out.push(sec + ': the records put back together are not canon.json\'s');
  });
  return out;
}

function main(args) {
  const mode = args[0];
  if (['emit', 'check'].indexOf(mode) < 0) { console.log('usage: node tools/canon-records.js emit|check [canon.json]'); process.exit(2); }
  if (!fs.existsSync(ENGINE)) { console.log('engine.js was not found; run ./atuned_src/BUILD-engine.sh first'); process.exit(2); }
  const canon = JSON.parse(fs.readFileSync(args[1] ? path.resolve(args[1]) : VENDORED, 'utf8'));
  const E = require(ENGINE);
  if (mode === 'emit') { console.log(emit(canon, E.REG_MAP, E.CANON_REC)); return; }
  const d = check(canon, E, fs.readFileSync(DATA, 'utf8'));
  d.forEach(x => console.log('  ' + x));
  console.log(d.length ? '\n' + d.length + ' difference' + (d.length === 1 ? '' : 's') : 'the canon records match this file, part for part');
  process.exit(d.length ? 1 : 0);
}

module.exports = { CLAIMS, OFF, withhold, dig, parts, recordsOf, records, coder, coded, reassemble, emit, carried, check, VENDORED, DATA };
if (require.main === module) main(process.argv.slice(2));
