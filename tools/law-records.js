#!/usr/bin/env node
/* ============================================================
   THE LAW RECORDS. One record per universal law, cited. 6 December.

   WHY THIS EXISTS. The wisdom school drew seventy six laws (HARM, engine/
   data/kb.js) and every one of them said it came from "Chapter 19". Chapter
   19 of the book is The Freedom Definition and holds no law at all
   (BOOK-ERRATA.md, "The Laws Of Integrity"). Nothing printed the chapter for
   a while, so the wrong citation cost nothing, and the owner's 27 November
   plan for the wisdom school (board thread t27-wisdom-school) is the first
   thing that reads it: a record for each law, cited, then the records wired
   into the graph. This is that record set, generated and never typed.

   WHERE A RECORD COMES FROM, read on every run:

     the book       index.html, the manuscript. Its periodic table is the
                    EL list inside Chapter 07, The Field: a number, a name,
                    a family, the mechanism (mech), the shadow (sh) and the
                    coherent expression (co) of every law it numbers. The
                    first four families each also have a chapter of their own
                    (08 Laws of Nature, 09 Laws of Human Nature, 10 Laws of
                    Spiritual Integrity, 11 Laws of Expression), and a law is
                    cited to its family's chapter only when its name is
                    actually written inside that chapter's text, checked here
                    against the chapter anchors, never assumed from the family.
     canon.json     CANON_REC's registers.laws rows (engine/data/canonrec.js),
                    the owner's register file, numbered the way HARM's codes
                    are. It carries a mechanism for every row and a shadow
                    for the first two families, which is where a law the book
                    does not number still gets its opposite from.

   A JOIN IS BY IDENTITY, NEVER BY A NEAR MISS. A book row is a HARM law when
   the family is the same and the name is the same, its full name or its
   short one with the line break taken out. "Fear · Safety" is not "Fear", and
   "Sadness · Gratitude" is not "Sad · Happy", so neither joins. A canon row
   is a HARM law when its number is the code's number and its name is the
   law's name; where the number matches and the name does not (canon.json's
   40 is Ownership, HARM's E40 is Accountability) the record says so in
   canonNote and takes nothing from it.

   A RECORD IS
     c        HARM's code, E01 on, which is the law's identity everywhere
     bn       the book's own number for it, or null when the book does not
              number it. Not HARM's: the book numbers Polarity 10, HARM 03
     ch       the chapter that cites it, "Chapter 08" and so on, or "" when
              the book does not carry it. HARM's own ch is held to this
     mech     the mechanism, the book's, else canon.json's
     opp      the opposite, the book's shadow, else canon.json's
     co       the coherent expression, the book's only
     src      where each of mech, opp and co came from: book or canon
     cr       the canon record's code, CR271 on, where one joins
     held     a string the claims rules or the voice gate's abstract-word
              rule refused, set to null and named

   WITHHELD, NEVER REWORDED. engine.js ships inside the quiz page and the
   claims gate reads every string in it, the same reason tools/canon-records.js
   withholds. The book is the owner's words, so a seat does not reword it.

     node tools/law-records.js emit     the table, LAWREC, to stdout
     node tools/law-records.js check    the data file against emit, and HARM's
                                        ch against each record's. Exit 1 on
                                        any difference, each named.

   Reads engine.js, the built product, for HARM and CANON_REC, so build first.
   Nothing here writes a file.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const ROOT = path.join(__dirname, '..');
const BOOK = path.join(ROOT, 'index.html');
const ENGINE = path.join(ROOT, 'engine.js');
const DATA = path.join(ROOT, 'atuned_src', 'engine', 'data', 'lawrec.js');

/* the family's own chapter in the book, by HARM's family key. The other
   three families are numbered in Chapter 07's table and have no chapter of
   their own. */
const FAMCH = { nature: '08', human: '09', spirit: '10', express: '11' };
const TABLECH = '07';

/* AND THE VOICE GATE'S ABSTRACT WORDS, held the same way, 6 December. The
   rail prints opp and co, so they are copy and check.py --objections reads
   them; its abstract-word rule stopped six of the book's lines (operating,
   dynamics, cognitive). The words are the owner's, so a seat does not swap
   them: the line is withheld and named, and the patterns are read off the
   rule itself in objections.json, so the two can never drift apart. */
const VOICE = (() => {
  const o = JSON.parse(fs.readFileSync(path.join(ROOT, '.claude', 'skills', 'atuned-voice', 'objections.json'), 'utf8'));
  const r = (o.rules || []).filter(x => x.id === 'abstract-word')[0];
  if (!r) throw new Error('objections.json has no abstract-word rule to hold the records to');
  return r.re.map(x => new RegExp(x, 'i'));
})();
const CLAIMS = ['medical', 'cause', 'ai', 'testimonial', 'scarcity'];
const REFUSE = require(path.join(ROOT, 'marketing', 'refuse.js'));
const OFF = REFUSE.RULES.map(r => r.id).filter(id => CLAIMS.indexOf(id) < 0);

function book() {
  const s = fs.readFileSync(BOOK, 'utf8');
  const i = s.indexOf('var EL=[');
  if (i < 0) throw new Error('the book has no EL table');
  const j = s.indexOf('];', i);
  const box = {};
  vm.runInNewContext(s.slice(i, j + 2) + ';this.EL=EL;', box);
  /* the chapter anchors, so a name is cited to a chapter only if it is in it */
  const at = {};
  let m; const re = /id="ch(\d{2})"/g;
  while ((m = re.exec(s))) if (at[m[1]] === undefined) at[m[1]] = m.index;
  const text = ch => {
    const a = at[ch]; if (a === undefined) return '';
    const nx = String(+ch + 1).padStart(2, '0');
    return s.slice(a, at[nx] !== undefined ? at[nx] : a + 400000).replace(/<[^>]+>/g, ' ');
  };
  const elAt = i;
  if (!(elAt > at[TABLECH] && elAt < at[String(+TABLECH + 1).padStart(2, '0')]))
    throw new Error('the EL table is not inside Chapter ' + TABLECH + ' any more');
  return { EL: box.EL, text: text };
}

function clean(x) {
  if (typeof x !== 'string' || !x.trim()) return null;
  return x.replace(/\s+/g, ' ').trim();
}

function emit() {
  const E = require(ENGINE);
  const B = book();
  const chText = {}; Object.keys(FAMCH).forEach(a => { chText[a] = B.text(FAMCH[a]); });
  const canon = {};
  E.CANON_REC.filter(r => r.sec === 'registers.laws').forEach(r => { canon[r.canonBody[0]] = r; });
  const short = t => String(t || '').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
  return E.HARM.map(h => {
    const rec = { c: h.c, bn: null, ch: '', mech: null, opp: null, co: null, src: {}, cr: null };
    const b = B.EL.filter(x => x.l === h.a && (short(x.fn) === h.t || short(x.cn) === h.t))[0];
    if (b) {
      rec.bn = String(b.n);
      /* tags are stripped from the chapter and entities are not, and the
         chapter writes "and" where the table writes "&", so Cause & Effect is
         looked for three ways, without case. A law the chapter calls by an
         older name (it says Vibration for All Is Motion, Correspondence and
         Attraction) is not in it under this name, so it is cited to Chapter
         07's table, which is where the book numbers it under this one. */
      const low = chText[h.a] ? chText[h.a].toLowerCase() : '', t = h.t.toLowerCase();
      const named = !!FAMCH[h.a] && [t, t.replace(/&/g, 'and'), t.replace(/&/g, '&amp;')].some(v => low.indexOf(v) >= 0);
      rec.ch = 'Chapter ' + (named ? FAMCH[h.a] : TABLECH);
      if (clean(b.mech)) { rec.mech = clean(b.mech); rec.src.mech = 'book'; }
      if (clean(b.sh)) { rec.opp = clean(b.sh); rec.src.opp = 'book'; }
      if (clean(b.co)) { rec.co = clean(b.co); rec.src.co = 'book'; }
    }
    const n = +h.c.slice(1), cr = canon[n];
    if (cr) {
      /* canon.json writes Love (Expression) for the expression family's Love,
         the family said in brackets to tell it from the other Love; the
         bracket is a family the code already carries, not another name */
      if (cr.nm === h.t || cr.nm === h.t + ' (Expression)' && h.a === 'express') {
        rec.cr = cr.c;
        const body = cr.canonBody;
        /* the canon row is [n, name, mechanism, ...]; human nature carries a
           kind word (gate, instrument) before its shadow, and expression a
           level and a coherent line. The shadow is the last string unless the
           row is an expression row, which has none. */
        if (!rec.mech && clean(body[2])) { rec.mech = clean(body[2]); rec.src.mech = 'canon'; }
        const fam = cr.canonKey.split('/')[1];
        const last = body[body.length - 1];
        if (!rec.opp && fam !== 'expression' && body.length > 3 && clean(last)) { rec.opp = clean(last); rec.src.opp = 'canon'; }
      } else rec.canonNote = 'canon.json numbers ' + n + ' as ' + cr.nm + ', so nothing is taken from it';
    }
    const held = [];
    ['mech', 'opp', 'co'].forEach(k => {
      if (rec[k] && REFUSE.check(rec[k], { without: OFF }).length) {
        held.push({ k: k, rule: REFUSE.check(rec[k], { without: OFF })[0].rule });
        rec[k] = null; delete rec.src[k];
      } else if (rec[k] && VOICE.some(re => re.test(rec[k]))) {
        held.push({ k: k, rule: 'abstract-word' });
        rec[k] = null; delete rec.src[k];
      }
    });
    if (held.length) rec.held = held;
    return rec;
  });
}

function table(rows) {
  return 'const LAWREC=[\n' + rows.map(r => ' ' + JSON.stringify(r)).join(',\n') + '];\n';
}

const cmd = process.argv[2] || 'emit';
if (cmd === 'emit') process.stdout.write(table(emit()));
else if (cmd === 'check') {
  const rows = emit(), want = table(rows), E = require(ENGINE);
  const have = fs.readFileSync(DATA, 'utf8');
  const a = have.indexOf('const LAWREC=['), b = have.indexOf('];\n', a);
  const got = a < 0 ? '' : have.slice(a, b + 3);
  let bad = 0;
  if (got !== want) { console.log('engine/data/lawrec.js is not what emit writes'); bad++; }
  rows.forEach(r => {
    const h = E.HARM.filter(x => x.c === r.c)[0];
    if (h.ch !== r.ch) { console.log(r.c + ' ' + h.t + ': HARM cites ' + JSON.stringify(h.ch) + ', the record ' + JSON.stringify(r.ch)); bad++; }
  });
  console.log(bad ? bad + ' differences' : 'law records: ' + rows.length + ' records, ' +
    rows.filter(r => r.bn).length + ' numbered in the book, ' + rows.filter(r => r.cr).length + ' joined to canon.json, clean');
  process.exit(bad ? 1 : 0);
} else { console.error('emit or check'); process.exit(2); }
