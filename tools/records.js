#!/usr/bin/env node
/* ============================================================
   RECORDS. How many records reach the four depth template, read off the run.

   On 31 October the owner asked for every record to be held to the four
   depth template (reboot-os atuned/data/celestial/DEPTH_RESEARCH_STANDARD_V2.md
   and its exemplar, WATER_RAT_FOUR_DEPTH_PASSES.md). The audit that answered
   him (reviews/records-template-audit-2026-10-31.md) found 0 of 379 pass, and
   it found that with three scripts left in a session scratchpad, two of whose
   three passes were typed constants rather than measurements: `ctr:0`, `dis:0`
   and `rp4:0` were written into the scorer by hand for most categories. Re-run
   on main that night it printed the same file byte for byte, which proves the
   inventory had not moved and proves nothing about whether a counterexample
   had been written, because nothing in it could see one. A finding that can
   only ever print the number it was born with is the same defect CLAUDE.md
   records twelve times over for counts typed into documents.

   So this reads the count off the engine every time:

   1. INVENTORY. Every record the audit counted, enumerated from the engine's
      own tables at run time, so a record added or removed moves the total.
      Each is keyed by identity, never by display name: a named saboteur by its
      SABDEF code, a generated one by its cluster code from codeIndex(), an
      address by its integer. Root Flincher vanished once under a generated
      name when SAB_LIB was filled on 22 October, and a registry keyed by name
      would have quietly dropped its row.

   2. CANON. The fourteen components of the audit's rubric, D1 def prov, D2
      joins poles, D3 trig beh cons scene inv ctr, D4 rq dis evc rp4, scored
      from the fields the engine carries today. This is the audit's pass A,
      the schema pass, ported cell for cell: it is the only one of the three
      that a machine can do. A zero here means no field exists to hold the
      component, which is a fact about the data and flips the day one does.
      Prose quality, the audit's pass B, needs a reader and is not claimed.

   3. DEPTH RECORDS. The shape the audit's plan proposes (section 5), additive
      beside the display tables: d1 {definition, provenance[]}, d2 {opposite},
      d3 {trigger, move, payoff, cost, scene, inversion, counterexamples[],
      neighbours[]}, d4 {recognition[], disconfirmers[], evidenceClass,
      researchPasses[4]}, reviewState, ownerApproved. Read from the engine's
      two depth tables, RECDEPTH (the Fetters and named Saboteurs, hand
      written in engine/data/recdepth.js) and RECDEPTH_SCOPED (the other seven
      categories, generated from records/depth/ by tools/build-recdepth-scoped.js),
      or from --drafts FILE. A key in both tables is refused: two truths. Each
      component is checked mechanically and strictly, because T1 says in its
      first paragraph that four nonempty fields are not four passes: four
      passes must be four, numbered p1 to p4 once each, each substantial and
      sourced, and no two may share most of their words. joins is never read
      from a depth record: addresses, seat and family already live in SAB_LIB,
      NODES and HCX_LIB, and a copy would be a second truth.

   4. TWO NUMBERS, NEVER ONE. Structurally complete is not approved. The
      celestial library is 148 of 181 structurally complete and 0 of 181
      approved, and a registry that printed only the first would let a draft
      read as canon. ownerApproved true needs reviewState "owner-approved" and
      a name and date, or the record is refused.

     node tools/records.js                    category table and headline
     node tools/records.js --missing          every record, what it lacks
     node tools/records.js --record sab:S06   one record, every component, why
     node tools/records.js --drafts FILE      overlay draft depth records
     node tools/records.js --json OUT         the whole registry as JSON
     node tools/records.js --gate             self test, then the ledger
     node tools/records.js --library          write records/README.md

   --gate holds the run against tests/records-coverage.json in both
   directions. Below it is a regression. Above it is progress nobody wrote
   down, and it fails too, naming the number to write, because a ledger left
   behind by the product is the stale count this file exists to retire. It
   never reads a --drafts file. It does read the engine's depth tables, and
   since 6 December those hold drafts (every record in RECDEPTH_SCOPED is
   one), which is why pass_all and owner_approved are two numbers and the
   gate fails on any engine record judgeDepth refuses: structurally complete
   is counted, and approved is counted apart, and today it is 0.
   ============================================================ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const ROOT = path.join(__dirname, '..');
const LEDGER = path.join(ROOT, 'tests', 'records-coverage.json');
const D = { D1: ['def', 'prov'], D2: ['joins', 'poles'], D3: ['trig', 'beh', 'cons', 'scene', 'inv', 'ctr'], D4: ['rq', 'dis', 'evc', 'rp4'] };
const COMP = [].concat(...Object.values(D));
// T1's own four labels, "Mark source-originated facts, practitioner
// interpretations, new editorial psychological hypotheses, unverified
// empirical claims", as the only words an evidence class may use.
const EVC = ['source-originated', 'practitioner-interpretation', 'editorial-hypothesis', 'unverified-empirical'];
const REVIEW = ['draft', 'editorial-readback', 'owner-approved'];
// The knowledge prototype's generated filler is in this list by name: under
// TPL-SABOTEUR every generated saboteur passes on it, which is the audit's
// tenth disagreement and the reason field presence is not depth.
const PLACEHOLDER = /\b(TBD|TODO|FIXME|lorem|placeholder|to be written|coming soon)\b|This inferred Saboteur pattern organizes around/i;

/* ---------- the engine, read the way the audit read it ---------- */
// CHALLENGE, FAM_POLE, HD_RUNS and codeIndex are not on engine.js's export
// list. The engine is run in a context of its own and the names are read off
// it, rather than widening the export list for a tool.
function loadEngine(file) {
  const src = fs.readFileSync(file, 'utf8');
  const ctx = { console: { log() {}, warn() {}, error() {} } };
  vm.createContext(ctx);
  vm.runInContext(src, ctx, { filename: file });
  const get = n => vm.runInContext('typeof ' + n + '==="undefined"?undefined:' + n, ctx);
  const T = {};
  ['SAB_LIB', 'HCX_LIB', 'SABDEF', 'SABCARD', 'SAB33', 'CHILD', 'AXCARD', 'MASKS', 'ARCH', 'DOMAINS', 'DOMDEF', 'MIRROR',
    'PATHS', 'HOME_POLES', 'CIRCLES', 'CASCADE', 'BLUEPRINT', 'DESCENT', 'TEACHER_RECIPES', 'GOVERN', 'NODES', 'ALL_SAB',
    'CHALLENGE', 'ARCH18', 'SAB_PI', 'VERP', 'FAM_POLE', 'SIGN_RUNS', 'CH_RUNS', 'CE_RUNS', 'LP_RUNS', 'HD_RUNS',
    'HD_LINE_RUNS', 'KB_RENAME', 'SAB_PI_AS', 'ROOT_SAYS', 'NUM_DEBT_SAYS', 'RECDEPTH', 'RECDEPTH_SCOPED', 'CODE_PARTS', 'ZSIGN', 'ELEM2ROOT',
    'LP2ARCH', 'MASTERS', 'MASTER_POLE', 'BANDS', 'HARM', 'VERP_LAW', 'BLUEPRINT_AT', 'CASCADE_AT', 'ASTRO_OVERLAY',
    'ROOT_RULER'].forEach(n => { T[n] = get(n); });
  T.cluster = get('codeIndex') ? vm.runInContext('codeIndex().cluster', ctx) : {};
  T.codeKey = get('codeKey');
  T.codeOf = get('codeOf');
  return T;
}

const prose = (s, n) => typeof s === 'string' && s.trim().length >= (n || 25) && s.trim().split(/\s+/).length > 3;
const sentences = s => (String(s).match(/[.!?](\s|$)/g) || []).length;
const key = s => String(s || '').replace(/^[Tt]he\s+/, '').toLowerCase().replace(/-/g, ' ');

/* ---------- 1 and 2: inventory, and the canon as the engine carries it ---------- */
// Each cell is the audit's pass A for that category, the same field and the
// same test, so the two agree on the day this was written and any later
// difference is the data moving. 1 present, 0.5 partial, 0 absent, 'n' not
// applicable.
function inventory(T) {
  const R = [];
  const add = (cat, id, nm, c) => R.push({ cat, id, nm, canon: c });
  /* THE KEYS A POLE, A BLUEPRINT MODE AND A CASCADE STATE CAN CARRY, read
     once here because the descent below reads them too. 12 December.
     A pole's coordinate is its teacher's row in MASTERS, found through
     MASTER_POLE by the pole's key: the codex places every master on its Sat,
     Chit and Ananda system (manuscript line 7380, "Every ascended master held
     a specific position on the Sat/Chit/Ananda coordinate system"), Akhenaten
     at the Sat apex, Krishna in Ananda's motion, Rama with all three held,
     Lao Tzu perpendicular to all three. That is a key on the psyche side and
     it is not a seat: compassClimbSeat still answers null for the three
     paths, and Clarity's Crown stays CLIMB_SEAT_PICK's pick, which is not
     read here. Each key counts only when its far end exists, so a teacher
     MASTERS lost, a seat BANDS does not spell or a law HARM dropped reads
     unjoined again on the next run. */
  const coordOf = k => {
    const nm = Object.keys(T.MASTER_POLE || {}).find(n => T.MASTER_POLE[n] === k);
    const m = nm && (T.MASTERS || []).find(x => x.nm === nm);
    return m && m.ax ? m.ax : null;
  };
  const POLES = [].concat(T.MIRROR.map(m => ({ k: m.k, up: m.up, dn: m.dn, upd: m.upd, dnd: m.dnd, ask: m.ask, seat: m.seat })),
    T.PATHS.filter(p => !T.MIRROR.some(m => m.up === p.up && m.upd === p.upd)).map(p => ({ k: p.k, up: p.up, dn: p.dn, upd: p.upd, dnd: p.dnd, ask: null, seat: null })),
    T.HOME_POLES.map(p => ({ k: p.k, up: p.up, dn: p.dn, upd: null, dnd: null, ask: null, seat: p.home || null })));
  const poleJoined = p => !!(p.seat || coordOf(p.k));
  const bpAt = T.BLUEPRINT_AT || {}, bpKeyed = Array.isArray(bpAt.seats) && bpAt.seats.length > 0 && bpAt.seats.every(s => (T.BANDS || []).includes(s));
  const cascadeKeyed = !!(T.CASCADE_AT && (T.MASTERS || []).some(m => m.ax === T.CASCADE_AT.ax));
  const PI = new Set(T.SAB_PI || []);
  Object.keys(T.SABDEF).forEach(k => {
    const d = T.SABDEF[k], c = (T.SABCARD || {})[k] || {};
    const lib = T.SAB_LIB.find(s => key(s.nm) === k), nm = (T.SAB33.find(r => key(r[0]) === k) || [k])[0], pi = PI.has(nm);
    add('Saboteur, named', 'sab:' + d.c, nm, { def: +prose(d.d), prov: pi ? 1 : 0, joins: lib ? 1 : 0.5, poles: 0, trig: +prose(d.t),
      beh: +prose(c.h), cons: 0, scene: +prose(c.h), inv: +(prose(c.a) || prose(d.i)), ctr: 0, rq: 0, dis: 0, evc: pi ? 0.5 : 0, rp4: 0 });
  });
  const code = s => T.cluster[T.codeKey ? T.codeKey(s.nm) : key(s.nm)];
  T.ALL_SAB.filter(s => s.unnamed).forEach(s => add('Saboteur, generated', 'sab:' + (code(s) || '?' + s.nm), s.nm,
    { def: 0, prov: 0, joins: 1, poles: 0, trig: 0, beh: 0, cons: 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 1, rp4: 0 }));
  T.ALL_SAB.forEach(s => {
    const base = s.unnamed ? (code(s) || '?' + s.nm) : ((T.SABDEF[key(s.nm)] || {}).c || '?' + s.nm);
    add('Saboteur, overshot', 'over:' + base, s.nm + ' overshot',
      { def: 0, prov: 0, joins: 1, poles: 0.5, trig: 0, beh: 0, cons: 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: s.unnamed ? 1 : 0, rp4: 0 });
  });
  T.HCX_LIB.forEach(h => add('Hyper complex, family', 'hcx:' + h.nm, h.nm,
    { def: +prose(h.d), prov: 0, joins: 1, poles: 0.5, trig: 0, beh: 0, cons: 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 }));
  Object.keys(T.FAM_POLE || {}).forEach(f => add('Hyper complex, overshoot', 'hcxo:' + f, T.FAM_POLE[f],
    { def: 0, prov: 0, joins: 1, poles: 0.5, trig: 0, beh: 0, cons: 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 }));
  /* A DESCENT STEP IS JOINED WHEN WHAT IT IS BUILT FROM IS DATA. The first
     cut read joins off fam and pair alone, which was the whole truth on 31
     October when the descent had four rows. On 29 November CODE_PARTS
     (engine/data/codes.js) wrote canon.json's parts for every complex and
     hyper complex as codes, so Narcissism (X04: S02, S06, S11) and
     Machiavellianism (X27: X05, X01) carry their construction as data and
     still read half here. fam, pair and (since 11 December) layer are the
     tie descentHeld() reads, and
     they are not added to a row to move this number: that changes what the
     dark read lights. So the part list counts too, read through the codes
     door by the step's own name, and a step whose structure code has no
     parts (X33 to X53, which CODE_PARTS says have no canon.json record and
     so no parts written anywhere) stays half, which is the data being right.

     AND WHERE THE STEP IS A WORD THE COMPASS ALREADY KEYS. 12 December. Seven
     inversions had no layer in any source and still have none, because a
     layer is what the dark read lights. But every figure row is shown by a
     word this product already prints somewhere else, and compass.js's header
     over them says so ("No word here is new"): Sacrificial Extraction is
     MIRROR PO's inverted end, Forced Growth and Sabotage HOME_POLES', Poisoning,
     Coercive Abduction and Forced Alteration PATHS', Extractive Control a
     BLUEPRINT mode. The step is joined through that word when the pole or the
     mode it names is itself joined, read off the same keys the pole and the
     blueprint rows below are read off, never a second copy. The word is the
     row's identity here because the header makes it one; if a rename moves
     one side and not the other, the join drops and the ledger fails on it. */
  const PARTS = new Map(T.CODE_PARTS || []);
  const built = nm => { const r = T.codeOf ? T.codeOf(nm, { kind: 'structure' }) : null; return !!(r && r.ok && PARTS.has(r.code)); };
  const keyedWord = nm => POLES.some(p => p.dn === nm && poleJoined(p)) || (bpKeyed && T.BLUEPRINT.some(b => b.nm === nm));
  T.DESCENT.forEach(d => {
    const c = d.content || {}, rp = (c.researchPasses || []).length;
    add('Descent (' + d.kind + ')', 'descent:' + d.nm, d.nm, { def: +prose(d.d), prov: +prose(c.inferenceBasis), joins: (d.fam || d.pair || d.layer || built(d.nm) || keyedWord(d.nm)) ? 1 : 0.5,
      poles: +prose(c.oppositeDefinition), trig: +prose(c.triggerMechanism), beh: +prose(c.behavior), cons: +prose(c.impact),
      scene: +prose(c.livedExample), inv: +prose(c.practice), ctr: 0, rq: 0, dis: 0, evc: +prose(c.oppositeStatus), rp4: rp >= 4 ? 1 : rp > 0 ? 0.5 : 0 });
  });
  T.CHILD.forEach(c => {
    const ax = T.AXCARD.find(a => a.ax === c.nm) || {}, ch = (T.CHALLENGE || {})[c.nm] || {};
    add('Axis (child emotion)', 'axis:' + c.nm, c.nm, { def: 0, prov: 0, joins: 1, poles: 1, trig: +prose(ch.when), beh: 0, cons: 0,
      scene: 0, inv: +(prose(ax.inst) || prose(ch.act)), ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 });
  });
  T.NODES.forEach(n => {
    if (String(n.b).startsWith('Field')) return add('Field anchor', 'node:' + n.i, n.k, { def: 0.5, prov: 0, joins: 0.5, poles: 'n', trig: 'n',
      beh: 'n', cons: 'n', scene: 'n', inv: 'n', ctr: 'n', rq: 'n', dis: 'n', evc: 0, rp4: 0 });
    add('Fetter address', 'node:' + n.i, n.i + ' ' + n.k, { def: 0, prov: 0, joins: n.c ? 1 : 0.5, poles: n.c ? 0.5 : 0, trig: 0, beh: 0,
      cons: 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 });
  });
  T.MASKS.forEach(m => add('Mask', 'mask:' + m.nm, m.nm, { def: +prose(m.v), prov: 0, joins: 1, poles: 0, trig: 0, beh: +prose(m.v), cons: 0,
    scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 }));
  T.ARCH.forEach(a => {
    const sab = (T.ARCH18.find(r => r[0] === a.nm) || [])[1];
    add('Archetype', 'arch:' + a.nm, a.nm, { def: +prose(a.d), prov: 0.5, joins: 1, poles: sab ? 0.5 : 0, trig: 0, beh: +prose(a.d), cons: 0,
      scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 });
  });
  T.DOMAINS.forEach(d => {
    const x = T.DOMDEF[key(d.nm)];
    add('Domain', 'dom:' + d.nm, d.nm, { def: +prose(x && x.c), prov: 0.5, joins: 1, poles: x ? 1 : 0, trig: 0, beh: x ? 0.5 : 0, cons: 0,
      scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 });
  });
  /* A GATE IS JOINED THROUGH THE LAW IT SITS IN. 12 December. joins was the
     typed constant 0.5. VERP_LAW (engine/verp.js) names HARM's E21, The
     Three Axes, whose own line names the six by their pairs; it counts only
     while HARM still carries that row. */
  const gateLaw = !!(T.VERP_LAW && (T.HARM || []).some(h => h.c === T.VERP_LAW));
  T.VERP.forEach(v => add('Law of action (gate)', 'gate:' + v.nm, v.nm, { def: +prose(v.d), prov: 0, joins: gateLaw ? 1 : 0.5, poles: 1, trig: 0,
    beh: +prose(v.d), cons: 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 }));
  const REC = {}; T.TEACHER_RECIPES.forEach(r => { REC[r.k] = r; });
  const has = s => typeof s === 'string' ? s.trim().length > 0 : Array.isArray(s) ? s.length > 0 : s != null;
  /* A POLE IS JOINED WHERE IT CARRIES A SEAT AS DATA. 11 December. joins
     was codex ? 1 : 0.5, which stood in for the seat on the day it was
     written, when only the eight mirror pairs had one. HOME_POLES has since
     carried home, a seat of its own, for Honesty (Throat) and Natural Growth
     (Crown), and LAW_TEACHER joins each of them to its laws by that seat
     ("THE JOIN IS THE SEAT", compass.js, ruled 21 November). So the seat is
     read, from MIRROR's seat and HOME_POLES' home.
     A pole with neither read half until 12 December: the three paths on no
     axis (FL, AL, HO) and Clarity (SA, home null) have no seat, address or
     mirror axis anywhere in the engine, which the compass.js headers say on
     purpose and which still holds. What each does carry is its teacher's
     codex coordinate in MASTERS (coordOf, above), so that is read as the
     join and no seat is invented for any of the four. */
  POLES.forEach(p => {
      const r = REC[p.k] || {};
      add('Compass pole and recipe', 'pole:' + p.k, p.up + ' / ' + p.dn, { def: +prose(p.upd), prov: 1, joins: poleJoined(p) ? 1 : 0.5, poles: +prose(p.dnd), trig: 0,
        beh: +has(r.release), cons: 0, scene: 0, inv: +has(r.install), ctr: 0, rq: +prose(p.ask), dis: 0, evc: 1, rp4: 0 });
    });
  T.CIRCLES.forEach(c => add('Circle of the descent', 'circle:' + c.c, c.c + ' ' + c.nm, { def: +prose(c.p), prov: 0.5, joins: 1, poles: 0,
    trig: 0, beh: +prose(c.p), cons: 0, scene: 0, inv: 0, ctr: 0, rq: +prose(c.see), dis: 0, evc: 0, rp4: 0 }));
  T.GOVERN.forEach(g => add('Governor corner', 'gov:' + g.nm, g.nm, { def: +prose(g.d), prov: 0, joins: 1, poles: 0.5, trig: 0, beh: +prose(g.d),
    cons: 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 }));
  /* The blueprint and the cascade were the typed constant 0, absent. Each is
     keyed now by one engine row the book's own lines give it, BLUEPRINT_AT
     and CASCADE_AT in compass.js, and reads absent again if that row goes or
     its far end does. */
  T.BLUEPRINT.forEach(b => add('Blueprint inversion', 'bp:' + b.nm, b.nm, { def: +prose(b.d), prov: 0.5, joins: bpKeyed ? 1 : 0, poles: 0.5, trig: 0,
    beh: +prose(b.d), cons: 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 }));
  T.CASCADE.forEach(c => add('Cascade state', 'cascade:' + c.nm, c.nm, { def: +prose(c.d), prov: 0, joins: cascadeKeyed ? 1 : 0, poles: 0, trig: 0, beh: +prose(c.d),
    cons: 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 }));
  /* A LINE IS JOINED WHERE THE ENGINE ALREADY MAPS ITS KEY INTO THE STACK.
     joins was the typed constant 0.5 for all seventy, which is the defect this
     file's header names: a number that can only print what it was born with.
     Two of the eight tables were mapped when this was written, and both maps
     are read by birth.js for real people:
       SIGN_RUNS  ZSIGN gives the sign its element and ELEM2ROOT the element
                  its root, the family DOMAINS files its domains under.
       LP_RUNS    LP2ARCH gives the life path its archetype, an ARCH row.
     Each counts only when the far end exists, so a root no domain carries or
     an archetype ARCH lost reads half again. The other six, the animals, the
     Chinese elements, the Human Design types and lines, the meeting point
     lines and the debts, have no map into an address, seat, axis or family
     anywhere in the engine. They stay half, and a map is not written here to
     move them: the element names Fire, Earth and Water match ELEM2ROOT's
     keys, and borrowing a Western map for a Chinese element is a crosswalk
     nobody ruled.

     TWO MORE ARE MAPPED, 12 December, each by a table already in the engine:
       CH_RUNS    ASTRO_OVERLAY.load_map, canon.json's own charge for each
                  animal, read through the codes door as an emotion and
                  counted where it lands on a CHILD axis. Eight do. The Ox and
                  the Snake carry resent and the Horse and the Pig joy, which
                  CODE_UNMAPPED refuses as child emotions, so those four stay
                  half. The overlay is under canon.json's lock, "Display-only
                  overlay ... Never enters a number", and a join is not a
                  number: nothing here reaches compute().
       ROOT_SAYS  the nine planets, through ROOT_RULER, the bridge overlap.js
                  itself uses. A planet's line is only ever said where a sign
                  it rules took part, since numerology is the only other
                  system that speaks in planets, so each planet is joined
                  through every sign it rules, by the SIGN_RUNS path above,
                  and counts only when all of them land. The five element
                  lines stay half: an element meeting can be Eastern and
                  Design with no sign in it at all.
     Still unmapped, and not mapped here: the Chinese elements, the Human
     Design types and profile lines, the five element meeting lines and the
     debts. No engine table, canon.json register or manuscript line ties any
     of them to an address, seat, axis or family. */
  const signJoined = s => { const z = (T.ZSIGN || []).find(r => r[2] === s), root = z && (T.ELEM2ROOT || {})[z[3]]; return !!root && T.DOMAINS.some(d => d.r === root); };
  const lineJoined = (t, k) => {
    if (t === 'SIGN_RUNS') return signJoined(k);
    if (t === 'LP_RUNS') { const a = (T.LP2ARCH || {})[k]; return !!a && T.ARCH.some(x => x.nm === a); }
    if (t === 'CH_RUNS') {
      const ch = ((T.ASTRO_OVERLAY || {}).load_map || {})[k], r = ch && T.codeOf ? T.codeOf(ch, { source: 'canon', kind: 'emotion' }) : null;
      return !!(r && r.ok && T.CHILD.some(c => c.nm === r.nm));
    }
    if (t === 'ROOT_SAYS') {
      const ruled = Object.keys(T.ROOT_RULER || {}).filter(s => (T.ROOT_RULER[s] || []).includes(k));
      return ruled.length > 0 && ruled.every(signJoined);
    }
    return false;
  };
  ['SIGN_RUNS', 'CH_RUNS', 'CE_RUNS', 'LP_RUNS', 'HD_RUNS', 'HD_LINE_RUNS', 'ROOT_SAYS', 'NUM_DEBT_SAYS'].forEach(t =>
    Object.entries(T[t] || {}).forEach(([k, v]) => add('Blueprint line', 'line:' + t + ':' + k, t + ' ' + k, { def: +prose(v), prov: 0,
      joins: lineJoined(t, k) ? 1 : 0.5, poles: 0, trig: 0, beh: +prose(v), cons: /cost/.test(v) ? 0.5 : 0, scene: 0, inv: 0, ctr: 0, rq: 0, dis: 0, evc: 0, rp4: 0 })));
  return R;
}

/* ---------- 3: a depth record, checked strictly ---------- */
function judgeDepth(x) {
  const o = {}, why = {}, errors = [];
  const set = (k, v, w) => { o[k] = v; why[k] = w; };
  if (!x || typeof x !== 'object') return { o, why, errors: ['not an object'] };
  const all = JSON.stringify(x);
  if (PLACEHOLDER.test(all)) errors.push('carries placeholder text (' + all.match(PLACEHOLDER)[0] + '), which is a field filled, not a component written');
  if (x.joins !== undefined || (x.d2 && x.d2.joins !== undefined)) errors.push('stores joins, which are derived from the engine and never stored, or there are two truths');
  if (!REVIEW.includes(x.reviewState)) errors.push('reviewState ' + JSON.stringify(x.reviewState) + ' is not one of ' + REVIEW.join(', '));
  if (x.ownerApproved !== true && x.ownerApproved !== false) errors.push('ownerApproved must be true or false, never left out');
  if (x.ownerApproved === true && !(x.reviewState === 'owner-approved' && x.approvedBy && x.approvedOn))
    errors.push('ownerApproved is true without reviewState owner-approved, approvedBy and approvedOn: approval is never inferred');
  const d1 = x.d1 || {}, d2 = x.d2 || {}, d3 = x.d3 || {}, d4 = x.d4 || {};
  set('def', prose(d1.definition, 100) && sentences(d1.definition) >= 2 ? 1 : prose(d1.definition) ? 0.5 : 0,
    'definition of at least 100 characters and two sentences, distinct from the name');
  const pv = Array.isArray(d1.provenance) ? d1.provenance : [];
  const pvOk = pv.filter(p => p && typeof p.source === 'string' && p.source.trim().length >= 8 && EVC.includes(p.class));
  set('prov', pv.length && pvOk.length === pv.length ? 1 : pvOk.length ? 0.5 : 0, 'provenance[] of {source, class}, class one of T1\'s four');
  set('poles', prose(d2.opposite, 40) ? 1 : 0, 'its own opposite, at least 40 characters');
  set('trig', prose(d3.trigger, 60) ? 1 : prose(d3.trigger) ? 0.5 : 0, 'trigger, at least 60 characters');
  set('beh', prose(d3.move, 60) ? 1 : prose(d3.move) ? 0.5 : 0, 'the move a person makes, at least 60 characters');
  set('cons', (prose(d3.payoff, 40) ? 0.5 : 0) + (prose(d3.cost, 40) ? 0.5 : 0), 'payoff and cost, each at least 40 characters');
  set('scene', prose(d3.scene, 120) ? 1 : prose(d3.scene) ? 0.5 : 0, 'a lived scene, at least 120 characters');
  set('inv', prose(d3.inversion, 60) ? 1 : prose(d3.inversion) ? 0.5 : 0, 'the healthy inversion as behaviour, at least 60 characters');
  // The audit's rubric: "a counterexample, where the same behaviour is
  // healthy or has another cause". Either kind is enough, but it must say
  // which, because a machine cannot tell a counterexample from a caveat. The
  // first cut demanded both kinds, which is stricter than the rule it claims
  // to hold, and the 31 October sweep caught it. An unkinded one is half.
  const ce = Array.isArray(d3.counterexamples) ? d3.counterexamples.filter(c => c && prose(c.text, 60)) : [];
  set('ctr', ce.some(c => c.kind === 'healthy' || c.kind === 'other-cause') ? 1 : ce.length ? 0.5 : 0,
    'counterexamples[] with at least one of kind healthy or other-cause, each at least 60 characters');
  const rq = Array.isArray(d4.recognition) ? d4.recognition : [];
  set('rq', rq.length && rq.every(q => prose(q) && /\?\s*$/.test(q)) ? 1 : rq.length ? 0.5 : 0, 'recognition[] of real questions');
  const ds = Array.isArray(d4.disconfirmers) ? d4.disconfirmers.filter(s => prose(s, 60)) : [];
  set('dis', ds.length >= 2 ? 1 : ds.length ? 0.5 : 0, 'at least two concrete disconfirmers, each at least 60 characters');
  const ec = d4.evidenceClass && typeof d4.evidenceClass === 'object' ? d4.evidenceClass : {};
  const ecOk = Object.values(ec).length && Object.values(ec).every(v => EVC.includes(v));
  set('evc', ecOk && ['d1', 'd3', 'd4'].every(k => ec[k]) ? 1 : ecOk ? 0.5 : 0, 'evidenceClass labelling d1, d3 and d4 in T1\'s four words');
  set('rp4', ...passes(d4.researchPasses));
  return { o, why, errors };
}

// Four passes are four: p1 to p4 once each, each finding at least 300
// characters with a source and an evidence label, at least three distinct
// sources across them, and no two sharing half their words. The last is the
// mechanical stand in for "not four paraphrases": it catches a pass copied
// into four slots and it cannot judge whether a pass is good, which is the
// owner's reading and is said so.
function passes(rp) {
  const W = 'four passes p1 to p4 once each, 300 characters, sourced, labelled, at least three distinct sources, no two alike';
  if (!Array.isArray(rp) || !rp.length) return [0, W + '; none'];
  const ok = rp.filter(p => p && /^p[1-4]$/.test(p.pass) && prose(p.finding, 300) && Array.isArray(p.sources) && p.sources.length
    && p.sources.every(s => typeof s === 'string' && s.trim().length >= 8) && EVC.includes(p.evidence));
  const ids = new Set(ok.map(p => p.pass));
  // Digits count as word characters. The first cut matched letters only, and
  // the self test's copied passes, written in tokens like p1w0, read as
  // sharing no words at all, so four copies of one pass scored as four
  // passes. A pass of figures and codes would have done the same.
  const words = p => new Set(String(p.finding).toLowerCase().match(/[a-z0-9]{4,}/g) || []);
  let alike = null;
  for (let i = 0; i < ok.length; i++) for (let j = i + 1; j < ok.length; j++) {
    const a = words(ok[i]), b = words(ok[j]); const inter = [...a].filter(w => b.has(w)).length;
    if (inter / (a.size + b.size - inter || 1) >= 0.5) alike = ok[i].pass + ' and ' + ok[j].pass;
  }
  const srcs = new Set([].concat(...ok.map(p => p.sources)));
  if (rp.length === 4 && ids.size === 4 && ok.length === 4 && !alike && srcs.size >= 3) return [1, W];
  return [ok.length ? 0.5 : 0, W + '; ' + [rp.length !== 4 ? rp.length + ' passes' : '', ok.length < rp.length ? (rp.length - ok.length) + ' short, unsourced or unlabelled' : '',
    ids.size < ok.length ? 'a pass number repeated' : '', alike ? alike + ' share half their words' : '', srcs.size < 3 ? srcs.size + ' distinct sources' : ''].filter(Boolean).join(', ')];
}

/* ---------- stock text: one sentence pattern with the name swapped in ---------- */
// judgeDepth reads one record at a time, so it cannot see that sixty records
// are the same sentences with a different name in them, and it scores them
// full. This reads them together. Per record key prefix (sab, over, line and
// so on) and per field, every sentence of eight words or more has its quoted
// text and the record's own name blanked; a sentence four or more records
// then share is a pattern. A field is stock when most of its sentences are,
// and a record is stock when most of its fields are. Provenance, evidence
// and the research passes are not read. Nothing here changes a score or a
// ledger value: it is a second number printed beside the first.
const STOCK_SKIP = /provenance|sourceEvidence|researchPasses|inferenceBasis|evidenceClass/;
function stockOf(depth) {
  const sents = (x, p, out) => {
    if (typeof x === 'string') { if (!STOCK_SKIP.test(p)) x.replace(/"[^"]*"/g, '"*"').split(/(?<=[.!?])\s+/).forEach(t => { if (t.split(/\s+/).length >= 8) out.push([p, t]); }); }
    else if (x && typeof x === 'object') Object.keys(x).forEach(k => sents(x[k], /^\d+$/.test(k) ? p : p + '.' + k, out));
    return out;
  };
  const shape = (t, k, r) => {
    const nm = [k.split(':').pop(), k.split('.').pop(), r.nm, String(r.nm || '').replace(/^\S+ /, '')].filter(Boolean).sort((a, b) => b.length - a.length);
    return nm.reduce((a, n) => a.split(n).join('*'), t);
  };
  const seen = new Map(), per = {};
  Object.keys(depth).forEach(k => {
    per[k] = sents(depth[k], '', []).map(([p, t]) => [p.split('.').slice(1, 3).join('.'), k.split(':')[0] + '|' + p + '|' + shape(t, k, depth[k])]);
    per[k].forEach(([, s]) => { if (!seen.has(s)) seen.set(s, new Set()); seen.get(s).add(k); });
  });
  const stock = new Set(), opposite = new Set();
  Object.keys(per).forEach(k => {
    const f = {};
    per[k].forEach(([field, s]) => { f[field] = f[field] || [0, 0]; f[field][0]++; if (seen.get(s).size >= 4) f[field][1]++; });
    const names = Object.keys(f), hit = names.filter(n => f[n][1] * 2 > f[n][0]);
    if (hit.includes('d2.opposite')) opposite.add(k);
    if (hit.length * 2 > names.length) stock.add(k);
  });
  return { stock, opposite };
}

/* ---------- the registry: canon, overlaid by depth records ---------- */
function grade(c) {
  const g = {};
  for (const d in D) {
    const v = D[d].map(k => c[k]);
    if (v.every(x => x === 'n')) { g[d] = 'N'; continue; }
    const live = v.filter(x => x !== 'n'), y = live.filter(x => x === 1).length, h = live.filter(x => x > 0 && x < 1).length;
    g[d] = y === live.length ? 'P' : (y + h ? 'H' : 'F');
  }
  return g;
}

function registry(T, drafts) {
  // Both engine tables, RECDEPTH first. A key in both is collected and never
  // silently resolved by which table was read last: the gate fails on it.
  const R = inventory(T), depth = {}, source = {}, collide = [];
  [['RECDEPTH', T.RECDEPTH], ['RECDEPTH_SCOPED', T.RECDEPTH_SCOPED]].forEach(([nm, tb]) => Object.keys(tb || {}).forEach(k => {
    if (depth[k]) collide.push(k + ' (' + source[k] + ' and ' + nm + ')'); else { depth[k] = tb[k]; source[k] = nm; }
  }));
  Object.keys(drafts || {}).forEach(k => { depth[k] = drafts[k]; source[k] = 'draft'; });
  const ids = new Set(R.map(r => r.id)), orphanDepth = Object.keys(depth).filter(k => !ids.has(k));
  const st = stockOf(depth);
  R.forEach(r => {
    const c = Object.assign({}, r.canon);
    r.why = {};
    r.stock = st.stock.has(r.id); r.stockOpposite = st.opposite.has(r.id);
    if (depth[r.id]) {
      const j = judgeDepth(depth[r.id]);
      // depthFrom stays 'engine' or 'draft', which tests/scoped-depth.js and
      // --missing read; depthTable says which engine table it came from.
      r.depthFrom = source[r.id] === 'draft' ? 'draft' : 'engine'; r.depthTable = source[r.id]; r.errors = j.errors; r.why = j.why;
      // a refused record contributes nothing: it is not half a record
      if (!j.errors.length) COMP.forEach(k => { if (k !== 'joins' && c[k] !== 'n' && j.o[k] > c[k]) c[k] = j.o[k]; });
      r.ownerApproved = !j.errors.length && depth[r.id].ownerApproved === true;
    }
    r.c = c; r.g = grade(c);
    r.pass = Object.values(r.g).every(v => v === 'P' || v === 'N');
    r.missing = COMP.filter(k => c[k] !== 'n' && c[k] < 1).map(k => c[k] > 0 ? k + '~' : k);
  });
  return { R, orphanDepth, collide };
}

function measure(R) {
  const m = { records: R.length, pass_all: R.filter(r => r.pass).length, owner_approved: R.filter(r => r.pass && r.ownerApproved).length,
    pass_depth: {}, components_full: {} };
  Object.keys(D).forEach(d => { m.pass_depth[d] = R.filter(r => r.g[d] === 'P').length; });
  COMP.forEach(k => { m.components_full[k] = R.filter(r => r.c[k] === 1).length; });
  return m;
}

function stockLine(R) {
  const p = R.filter(r => r.pass);
  return 'stock text: ' + p.filter(r => r.stock).length + ' of the ' + p.length + ' that pass are stock (one sentence pattern with the name or a quoted line swapped in), so '
    + p.filter(r => !r.stock).length + ' pass on their own text; ' + R.filter(r => r.stockOpposite).length + ' records carry a stock opposite';
}

function headline(m) {
  return 'records: ' + m.pass_all + ' of ' + m.records + ' pass all four depths, ' + m.owner_approved + ' owner approved; depth by depth D1 '
    + m.pass_depth.D1 + ', D2 ' + m.pass_depth.D2 + ', D3 ' + m.pass_depth.D3 + ', D4 ' + m.pass_depth.D4;
}

function table(R) {
  const cell = (a, k) => {
    const v = a.map(r => r.c[k]); if (v.every(x => x === 'n')) return 'n';
    const y = v.filter(x => x === 1).length, h = v.filter(x => x > 0 && x < 1).length;
    return y === v.length ? 'Y' : (!y && !h ? '-' : (h === v.length ? '~' : (y ? 'y' + y : '~' + h)));
  };
  const out = ['Y every record, - none, ~ partial in every record, yN N records full, ~N N records partial, n not applicable; stock: records that are a sentence pattern', '',
    'category'.padEnd(26) + '   n pass stock  ' + COMP.map(k => k.padEnd(6)).join('')];
  [...new Set(R.map(r => r.cat))].forEach(c => {
    const a = R.filter(r => r.cat === c);
    out.push(c.padEnd(26).slice(0, 26) + String(a.length).padStart(4) + String(a.filter(r => r.pass).length).padStart(5) + String(a.filter(r => r.stock).length).padStart(6) + '  ' + COMP.map(k => cell(a, k).padEnd(6)).join(''));
  });
  return out.join('\n');
}

/* ---------- --gate: the checker against known cases, then the ledger ---------- */
// The fixture holds the checker's arithmetic and nothing else. Its prose is
// built from distinct tokens so the four passes cannot share words by
// accident; a fixture written as real content would be a record, and records
// live in the engine or in a draft file the owner reads.
function fixture() {
  const t = (tag, n) => Array.from({ length: n }, (_, i) => tag + 'w' + i).join(' ') + '.';
  const pass = n => ({ pass: 'p' + n, title: 'pass ' + n, finding: t('p' + n, 60), sources: ['fixture source ' + n], evidence: 'editorial-hypothesis' });
  return {
    reviewState: 'draft', ownerApproved: false,
    d1: { definition: t('def', 12) + ' ' + t('defb', 12), provenance: [{ source: 'fixture source 0', class: 'source-originated' }] },
    d2: { opposite: t('opp', 10) },
    d3: { trigger: t('trig', 14), move: t('move', 14), payoff: t('pay', 10), cost: t('cost', 10), scene: t('scene', 25), inversion: t('inv', 14),
      counterexamples: [{ kind: 'healthy', text: t('ceh', 14) }, { kind: 'other-cause', text: t('ceo', 14) }], neighbours: [] },
    d4: { recognition: ['fixture recognition question for this record?'], disconfirmers: [t('dis', 14), t('disb', 14)],
      evidenceClass: { d1: 'source-originated', d3: 'editorial-hypothesis', d4: 'editorial-hypothesis' }, researchPasses: [1, 2, 3, 4].map(pass) },
  };
}

function selfTest(T) {
  const lines = []; let P = 0, F = 0;
  const ok = (cond, msg) => { lines.push((cond ? '  ok   ' : 'FAIL ') + msg); cond ? P++ : F++; };
  const full = j => COMP.filter(k => k !== 'joins').every(k => j.o[k] === 1) && !j.errors.length;
  const clone = () => JSON.parse(JSON.stringify(fixture()));
  ok(full(judgeDepth(fixture())), 'the known good fixture scores every component full, so the checker can pass a record at all');
  // Each component removed alone must fail that component and no other: a
  // case that fails for another reason is not a pass.
  const drop = {
    def: x => { x.d1.definition = 'Short.'; }, prov: x => { x.d1.provenance = []; }, poles: x => { delete x.d2.opposite; },
    trig: x => { delete x.d3.trigger; }, beh: x => { delete x.d3.move; }, cons: x => { delete x.d3.cost; }, scene: x => { delete x.d3.scene; },
    inv: x => { delete x.d3.inversion; }, ctr: x => { x.d3.counterexamples = x.d3.counterexamples.map(c => ({ text: c.text })); },
    rq: x => { x.d4.recognition = ['a statement and not a question at all.']; }, dis: x => { x.d4.disconfirmers = []; },
    evc: x => { x.d4.evidenceClass = { d1: 'fact' }; }, rp4: x => { x.d4.researchPasses.pop(); },
  };
  Object.keys(drop).forEach(k => {
    const x = clone(); drop[k](x); const j = judgeDepth(x);
    const others = COMP.filter(c => c !== k && c !== 'joins' && j.o[c] !== 1);
    ok(j.o[k] < 1 && !others.length, k + ' taken out alone fails ' + k + (others.length ? ', and also ' + others.join(' ') : ' and nothing else'));
  });
  const shallow = clone(); shallow.d4.researchPasses = [1, 2, 3, 4].map(n => ({ pass: 'p' + n, finding: 'A short field about the record.', sources: ['some source'], evidence: 'editorial-hypothesis' }));
  ok(judgeDepth(shallow).o.rp4 < 1, 'four nonempty short fields are not four passes (T1, first paragraph)');
  const para = clone(); para.d4.researchPasses = para.d4.researchPasses.map(p => Object.assign({}, p, { finding: para.d4.researchPasses[0].finding }));
  ok(judgeDepth(para).o.rp4 < 1, 'one pass copied into four slots fails as paraphrase');
  const dup = clone(); dup.d4.researchPasses[3].pass = 'p1';
  ok(judgeDepth(dup).o.rp4 < 1, 'a pass number repeated fails, so p1 to p4 are each present once');
  const unsrc = clone(); unsrc.d4.researchPasses[2].sources = [];
  ok(judgeDepth(unsrc).o.rp4 < 1, 'an unsourced pass fails');
  const tbd = clone(); tbd.d3.scene = 'TBD, the scene will be written after the rest of the record is done.';
  ok(judgeDepth(tbd).errors.length > 0, 'placeholder text refuses the record');
  const filler = clone(); filler.d1.definition = 'This inferred Saboteur pattern organizes around the seat. It is generated.';
  ok(judgeDepth(filler).errors.length > 0, 'the knowledge prototype\'s generated filler refuses the record');
  const self = clone(); self.ownerApproved = true;
  ok(judgeDepth(self).errors.length > 0, 'ownerApproved true without the owner-approved state, a name and a date is refused');
  const appr = clone(); Object.assign(appr, { ownerApproved: true, reviewState: 'owner-approved', approvedBy: 'owner', approvedOn: '2026-11-01' });
  ok(!judgeDepth(appr).errors.length, 'a record approved with state, name and date is accepted');
  const joins = clone(); joins.d2.joins = [1, 2, 3];
  ok(judgeDepth(joins).errors.length > 0, 'a depth record that stores joins is refused');
  // the registry itself, against the engine in hand
  const { R } = registry(T, {});
  const ids = R.map(r => r.id), dupIds = ids.filter((v, i) => ids.indexOf(v) !== i);
  ok(!dupIds.length, 'every record has its own identity key' + (dupIds.length ? '; repeated: ' + [...new Set(dupIds)].join(', ') : ''));
  const unkeyed = R.filter(r => /:\?/.test(r.id));
  ok(!unkeyed.length, 'every generated saboteur resolves to a cluster code' + (unkeyed.length ? '; not: ' + unkeyed.map(r => r.nm).join(', ') : ''));
  const cats = [...new Set(R.map(r => r.cat))];
  ok(cats.every(c => R.some(r => r.cat === c)) && cats.length === 23, cats.length + ' categories enumerated, expected 23');
  // the overlay moves the count, so the gate below can see progress at all
  const first = R.find(r => r.cat === 'Saboteur, named'), over = registry(T, { [first.id]: fixture() }).R.find(r => r.id === first.id);
  ok(over.g.D3 === 'P' && over.g.D4 === 'P' && !over.ownerApproved, 'a complete draft lifts D3 and D4 on its record and is not counted approved');
  const refused = registry(T, { [first.id]: tbd }).R.find(r => r.id === first.id);
  ok(refused.g.D4 === first.g.D4 || refused.g.D4 !== 'P', 'a refused draft adds nothing to its record');
  return { lines, P, F };
}

function gate(T) {
  const st = selfTest(T);
  const lines = st.lines.slice(); let P = st.P, F = st.F;
  const ok = (cond, msg) => { lines.push((cond ? '  ok   ' : 'FAIL ') + msg); cond ? P++ : F++; };
  const { R, orphanDepth, collide } = registry(T, {});
  ok(!orphanDepth.length, 'every engine depth record names a record that exists' + (orphanDepth.length ? '; not: ' + orphanDepth.join(', ') : ''));
  ok(!collide.length, 'no record is carried by both RECDEPTH and RECDEPTH_SCOPED' + (collide.length ? '; both: ' + collide.join(', ') : ''));
  // An engine depth record is a draft until the owner approves it, and today
  // nothing is approved. A refused record is named, never quietly uncounted.
  const refusedEng = R.filter(r => r.depthFrom === 'engine' && r.errors && r.errors.length);
  ok(!refusedEng.length, 'every engine depth record is accepted by judgeDepth' + (refusedEng.length ? '; refused: ' + refusedEng.map(r => r.id + ' (' + r.errors[0] + ')').join('; ') : ''));
  const m = measure(R);
  let L = null;
  try { L = JSON.parse(fs.readFileSync(LEDGER, 'utf8')); } catch (e) { ok(false, 'tests/records-coverage.json cannot be read: ' + e.message); }
  if (L) {
    const at = (o, p) => p.split('.').reduce((a, k) => a == null ? a : a[k], o);
    const paths = ['records', 'pass_all', 'owner_approved'].concat(Object.keys(D).map(d => 'pass_depth.' + d), COMP.map(k => 'components_full.' + k));
    paths.forEach(p => {
      const want = at(L, p), got = at(m, p);
      ok(want === got, p + ' reads ' + got + (want === got ? ', as the ledger says' : want === undefined ? ', and the ledger has no value: write ' + got
        : got < want ? ', below the ledger\'s ' + want + '. Coverage went backwards' : ', above the ledger\'s ' + want + '. Write ' + got + ' in tests/records-coverage.json, in this change, read off this run'));
    });
  }
  const readme = fs.existsSync(LIBRARY) ? fs.readFileSync(LIBRARY, 'utf8') : '';
  ok(readme === libraryText(T, R), 'records/README.md is what this run counts' + (readme === libraryText(T, R) ? '' : '; rewrite it with node tools/records.js --library'));
  lines.forEach(l => console.log(l));
  console.log('\n' + headline(m) + '\n' + stockLine(R));
  console.log('\n===== ' + P + ' passed, ' + F + ' failed =====');
  return F ? 1 : 0;
}

/* ---------- --library: records/README.md, the front page, off the run ---------- */
// One line per kind. The counts are written by this and held by --gate, so the
// page cannot fall behind the product. A kind whose content lives only in an
// engine table is pointed at, never copied.
const LIBRARY = path.join(ROOT, 'records', 'README.md');
const ENGINE_AT = 'atuned_src/engine/data/';
const KINDS = [
  ['Saboteur, named', 'records/depth/saboteurs-pilot-2026-10-31.json holds 3 as drafts; all are in ' + ENGINE_AT + 'recdepth.js (no file of their own in records/)'],
  ['Saboteur, generated', 'records/depth/generated-overshot-saboteurs.json'], ['Saboteur, overshot', 'records/depth/generated-overshot-saboteurs.json'],
  ['Hyper complex, family', 'records/depth/hyper-complexes.json'], ['Hyper complex, overshoot', 'records/depth/hyper-complexes.json'],
  ['Descent', 'records/depth/descent-ladder.json'], ['Axis (child emotion)', 'no file. ' + ENGINE_AT + 'canon.js CHILD, ' + ENGINE_AT + 'cards.js AXCARD'],
  ['Field anchor', 'records/addresses/address-prose.json, ' + ENGINE_AT + 'nodes.js'], ['Fetter address', 'records/addresses/address-prose.json, ' + ENGINE_AT + 'nodes.js'],
  ['Mask', 'records/depth/masks.json'], ['Archetype', 'records/depth/archetypes.json'], ['Domain', 'records/depth/domains.json'],
  ['Law of action (gate)', 'records/depth/laws-of-action.json'], ['Compass pole and recipe', 'records/depth/compass-poles.json'],
  ['Circle of the descent', 'records/depth/circles.json'], ['Governor corner', 'records/depth/governors.json'],
  ['Blueprint inversion', 'records/depth/blueprint-inversions.json'], ['Cascade state', 'records/depth/cascade.json'],
  ['Blueprint line', 'records/depth/celestial-lines.json'],
];
function libraryText(T, R) {
  const out = ['# The record library', '',
    'Written by `node tools/records.js --library` and held by `node tools/records.js --gate`. Do not edit by hand.', '',
    '- **Passes**: every component of the four depth check is filled. It is a shape check, not a quality check, and nothing is owner approved unless the last column says so.',
    '- **Stock**: one sentence pattern with the name or a quoted line swapped in. It fills the fields and says nothing about the thing.',
    '- **Own**: passes and is not stock.', '',
    '## Kinds the app counts', '', '| Kind | Where its record is | How many | Passes | Own | Stock | Owner approved |', '|---|---|---|---|---|---|---|'];
  const left = new Set(R.map(r => r.cat));
  KINDS.forEach(([k, file]) => {
    const a = R.filter(r => r.cat === k || (k === 'Descent' && r.cat.startsWith('Descent (')));
    a.forEach(r => left.delete(r.cat));
    out.push('| ' + [k, file, a.length, a.filter(r => r.pass).length, a.filter(r => r.pass && !r.stock).length, a.filter(r => r.stock).length, a.filter(r => r.ownerApproved).length].join(' | ') + ' |');
  });
  left.forEach(k => out.push('| ' + k + ' | not named on this page yet | ' + R.filter(r => r.cat === k).length + ' | | | | |'));
  out.push('| **All** | | ' + R.length + ' | ' + R.filter(r => r.pass).length + ' | ' + R.filter(r => r.pass && !r.stock).length + ' | ' + R.filter(r => r.stock).length + ' | ' + R.filter(r => r.ownerApproved).length + ' |', '',
    '## Kinds with no file here, and not counted above', '',
    '- **The 21 laws of integrity**: `' + ENGINE_AT + 'canon.js` SI (name, seat), `' + ENGINE_AT + 'kb.js` HARM (definition), `' + ENGINE_AT + 'lawrec.js` and `index.html` Chapter 10 (the failing and holding sides, for some of them).',
    '- **The nine feelings** have a row above and no file.',
    '- **The named saboteurs** beyond the pilot have no file: the engine table is their one home.',
    '- **The complexes**: `' + ENGINE_AT + 'registers.js` CX_DEEP, `' + ENGINE_AT + 'cxcard.js`.',
    '- **The gates\' virtues and vices, the quests, the cards and the release lines**: engine tables only, `' + ENGINE_AT + '`.', '',
    '## What reads these', '',
    '- `tools/build-recdepth-scoped.js` turns the files in `records/depth/` (not the pilot) into `' + ENGINE_AT + 'recdepth_scoped.js`.',
    '- `tools/records.js` and the depth tests read the built tables through `engine.js`.',
    '- **The app a person opens carries neither depth table** (`atuned_src/BUILD.sh`, APP_OMIT). No screen shows these records.',
    '- `records/addresses/address-prose.json` is read by `tools/address-prose.js --check` and the sweep. No screen shows it.',
    '- `records/LOCATIONS.json` is the sweep: where else content for each record was found. `node tools/records.js --sweep`.', '');
  return out.join('\n');
}

/* ---------- --sweep: what is already written somewhere, read out of git ---------- */
// The owner, 31 October: "The records are largely filled up on the GitHub
// server. So search for what you have first. And you shouldn't have to keep
// searching." tools/records-sources.json lists every location the first sweep
// found across 353 MOB and 85 reboot-os refs; this reads each one with git
// show, no checkout, so a branch nobody merged is still read, and maps it onto
// the depth record shape by meaning and only by meaning. A field that is
// weaker than the component goes to the weaker slot or nowhere: a single
// counterexampleGuard carries no kind, so it can only ever be half of ctr, and
// a contextualDiscriminant is a question about neighbours, not a disconfirmer.
// Then the same judgeDepth that scores a draft scores it, so a template that
// filled every field with the same sentence scores what it is.
const { execFileSync } = require('child_process');
const strs = a => (Array.isArray(a) ? a : a == null ? [] : [a]).map(x => typeof x === 'string' ? x : x && (x.url || x.source || x.title || x.id || JSON.stringify(x))).filter(Boolean);
// An evidence label is credited when the source labelled the pass at all, in
// its own words, mapped onto T1's four. An unlabelled pass is unlabelled.
const evcOf = s => { s = String(s || '').toLowerCase(); return !s ? null : /practition/.test(s) ? 'practitioner-interpretation' : /empiric|unverified/.test(s) ? 'unverified-empirical'
  : /editor|hypoth|synth|infer|interpret/.test(s) ? 'editorial-hypothesis'
  // repository_static_metadata is the celestial pass 4 label: a fact read off
  // the repository, which is source-originated. The first cut read it as no
  // label and failed four passes that were labelled.
  : /source|histor|fact|canon|tradition|repositor|metadata/.test(s) ? 'source-originated' : null; };
const normPasses = rp => (rp || []).map(p => ({ pass: 'p' + String(p.pass).replace(/\D/g, ''), finding: [].concat(p.finding || p.findings || p.analysis || []).join(' '),
  sources: strs(p.sources || p.source_refs || p.researchSources), evidence: evcOf(p.evidence_class || p.evidence || p.lens) }));
// A source that labels every pass has labelled its claims, pass by pass, so
// the record's evidence class is read off its passes: p1 for d1, p3 for d3,
// p4 for d4. One unlabelled pass and the record has no class.
const ext = o => {
  const x = Object.assign({ reviewState: 'draft', ownerApproved: false }, o), rp = ((x.d4 || {}).researchPasses) || [];
  const by = n => (rp.find(p => p.pass === 'p' + n) || {}).evidence;
  if (rp.length === 4 && rp.every(p => p.evidence) && !(x.d4 || {}).evidenceClass) x.d4.evidenceClass = { d1: by(1), d3: by(3), d4: by(4) };
  return x;
};
// The locations outside the engine still write the names the owner has since
// changed, so a row under an old name found no record and was reported as
// missing: Rigidity (Unbending since 7 November), Controller (Micromanager
// since 18 October), and the book's four domain words (KB_RENAME).
const nowFamily = s => String(s).replace(/\bRigidity\b/, 'Unbending');
const nowSab = (T, nm) => Object.keys(T.SAB_PI_AS || {}).find(k => T.SAB_PI_AS[k] === nm) || nm;
const nowDomain = (T, nm) => Object.keys(T.KB_RENAME || {}).reduce((a, k) => T.KB_RENAME[k] === a ? k.replace(/^./, c => c.toUpperCase()) : a, nm);
const ADAPT = {
  sab33: (j, T) => j.records.map(r0 => Object.assign({}, r0, { saboteurName: nowSab(T, r0.saboteurName) })).map(r => [(T.SABDEF[key(r.saboteurName)] || {}).c ? 'sab:' + T.SABDEF[key(r.saboteurName)].c : null, '#' + r.id, ext({
    d1: { definition: (r.sourceFields || {}).source_definition },
    d3: { trigger: (r.sourceFields || {}).source_activation_context, inversion: (r.sourceFields || {}).source_intervention_text,
      counterexamples: r.counterexampleGuard ? [{ text: r.counterexampleGuard }] : [] },
    d4: { researchPasses: normPasses(r.researchPasses) } })]),
  fetter108: j => j.records.map(r => ['node:' + parseInt(String(r.nodeId).replace(/\D/g, ''), 10), '#' + r.id, ext({
    d3: { move: r.behavioralHypothesis, counterexamples: r.counterexampleGuard ? [{ text: r.counterexampleGuard }] : [] },
    d4: { researchPasses: normPasses(r.researchPasses) } })]),
  family9: j => j.records.map(r => [/^descent-/.test(r.id.split(':')[1]) ? 'descent:' + nowFamily(r.name) : 'hcx:' + nowFamily(r.name), '#' + r.id, ext({
    d2: { opposite: r.constructiveExpression }, d3: { move: r.shadowOrLoadMechanism }, d4: { researchPasses: normPasses(r.researchPasses) } })]),
  hcx18: j => j.records.map(r => {
    const m = r.id.match(/^(?:hcx|hypercomplex):(.+)$/), inv = r.id.match(/^inferred:hypercomplex-inverse:(.+)$/);
    return [m ? 'hcx:' + nowFamily(m[1]) : inv ? 'hcxo:' + nowFamily(inv[1]) : null, '#' + r.id, ext({ d1: { definition: r.researchQualifiedDefinition }, d4: { researchPasses: normPasses(r.researchPasses) } })];
  }),
  overlay: j => j.records.map(r => [/^(axis|node):/.test(r.id) ? r.id : null, '#' + r.id, ext({ d1: { definition: r.def }, d4: { researchPasses: normPasses(r.researchPasses) } })]),
  hcxmodes: (src) => {
    const a = src.indexOf('const HYPERCOMPLEX_MODES=['), b = src.indexOf('];', a);
    if (a < 0 || b < 0) return [];
    // a data literal sliced out of the file and evaluated with nothing in scope
    const M = vm.runInNewContext('(' + src.slice(a + 'const HYPERCOMPLEX_MODES='.length, b + 1) + ')', {});
    return M.map(m => ['hcx:' + nowFamily(m.name), '#HYPERCOMPLEX_MODES ' + m.name, ext({
      d1: { definition: m.definition }, d2: { opposite: m.inverseDefinition },
      d3: { move: m.behavior, trigger: m.triggerMechanism, scene: m.livedExample, payoff: m.impact, inversion: m.practice } })]);
  },
  kindrec: j => j.records.map(r => ['arch:' + r.nm, '#' + r.id, ext({
    d1: { definition: r.def }, d2: { opposite: r.oppositeDefinition },
    d3: { move: r.behavior, trigger: r.triggerMechanism, scene: r.livedExample, payoff: r.impact, inversion: r.practice },
    d4: { researchPasses: normPasses(r.researchPasses) } })]),
  // the registry names the teachers, and the engine's poles have printed
  // behaviour words since 17 November, so the join is through MASTER_POLE:
  // a teacher by its own pole, an inverted figure by its teacher's
  teach31: (j, T) => {
    const pole = Object.assign({ Zoroaster: 'TU', Confucius: 'NA' }, T.MASTER_POLE), out = [];
    const who = id => String(id || '').replace(/^compass-teacher:/, '').replace(/-/g, ' ');
    j.records.forEach(r => {
      const k = pole[String(r.id).startsWith('compass-teacher:') ? who(r.id) : who(r.oppositeId)];
      if (!k) { out.push([null, '#' + r.id, ext({})]); return; }
      out.push(['pole:' + k, '#' + r.id, ext({
        d1: { definition: r.def }, d2: { opposite: r.oppositeDefinition },
        d3: { move: r.behavior, trigger: r.triggerMechanism, scene: r.livedExample, payoff: r.impact, inversion: r.practice },
        d4: { researchPasses: normPasses(r.researchPasses) } })]);
    });
    return out;
  },
  // the drafted per address prose: the reading is the book's claim about the
  // address, so it is a definition; the place is anatomy and maps to nothing
  addrprose: j => Object.values(j.records).map(r => ['node:' + r.address, '#addr:' + r.address, ext({
    d1: { definition: r.reading, provenance: ((r.sources || {}).book || []).map(s => ({ source: s, class: 'source-originated' })) } })]),
  // the book's Coherent Opposite Library, Appendix A. Its entries are not
  // numbered to addresses, so only the five whose name is the address's own
  // name are joined, by hand, here
  bookA: (src) => {
    const L = src.replace(/<[^>]+>/g, '\n').split('\n').map(s => s.trim()).filter(Boolean);
    const at = L.findIndex((s, i) => s === 'Appendix A' && L[i + 1] === 'The Coherent Opposite Library');
    if (at < 0) return [];
    const A = L.slice(at).join(' ');
    return [['Anti-Shame', 2], ['Anti-Codependence', 21], ['Worth', 44], ['Anti-Anxiety', 45], ['Anti-Silence', 65]].map(([nm, n]) => {
      const m = A.match(new RegExp(nm + ' Root: .{0,300}?Replacement: (.{10,200}?) Somatic'));
      return m ? ['node:' + n, '#Appendix A ' + nm, ext({ d2: { opposite: m[1] } })] : [null, '#' + nm];
    });
  },
  deepreg: j => j.records.map(r => [/domain/i.test(r.recordType + ' ' + r.layer) ? 'dom:' + r.canonicalName : /archetype/i.test(r.recordType) ? 'arch:' + r.canonicalName : null,
    '#' + r.id, ext({ d1: { definition: r.definition } })]),
  // hidden figures: joined to a descent step by the behaviour word it prints
  shadow: j => j.records.map(r => ['descent:' + r.def, '#' + r.id, ext({ d2: { opposite: r.oppositeDefinition },
    d3: { move: r.behavior, trigger: r.triggerMechanism, scene: r.livedExample, inversion: r.practice } })]),
  dom19: (j, T) => j.records.map(r => ['dom:' + nowDomain(T, r.name), '#' + r.name, ext({ d1: { definition: r.clear }, d2: { opposite: r.distorted } })]),
  celestial: (j, T, table) => {
    const R = Array.isArray(j) ? j : (j.records || Object.values(j).find(Array.isArray) || []);
    const keys = Object.keys(T[table] || {});
    return R.map(r => {
      const nm = String(r.display_name || r.canonical_name || '').replace(/^The\s+/, ''), k = keys.find(x => x.toLowerCase() === nm.toLowerCase());
      const arc = r.behavioral_arc || {};
      return [k ? 'line:' + table + ':' + k : null, '#' + r.id, ext({
        d1: { definition: r.essence }, d3: { scene: arc.scene, trigger: arc.loop, inversion: arc.inversion },
        d4: { recognition: strs(r.recognition_questions), disconfirmers: strs(r.counterevidence || arc.counterevidence), researchPasses: normPasses(r.research_passes) } })];
    });
  },
};

function sweep(T, R) {
  const M = JSON.parse(fs.readFileSync(path.join(__dirname, 'records-sources.json'), 'utf8'));
  const at = {}, notes = [];
  R.forEach(r => { at[r.id] = []; });
  for (const s of M.sources) {
    const repo = path.resolve(ROOT, M.repos[s.repo] || '.');
    let text;
    try { text = execFileSync('git', ['-C', repo, 'show', s.ref + ':' + s.path], { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] }); }
    catch (e) { notes.push('UNREADABLE ' + s.id + ': ' + s.repo + ' ' + s.ref + ':' + s.path + ' did not resolve. Fetch it, or fix the manifest.'); continue; }
    const [ad, table] = s.adapter.replace(/^presence:/, 'celestial:').split(':');
    let rows;
    try { rows = ad === 'hcxmodes' || ad === 'bookA' ? ADAPT[ad](text) : ADAPT[ad](JSON.parse(text), T, table); }
    catch (e) { notes.push('UNREAD ' + s.id + ': adapter ' + ad + ' failed, ' + e.message); continue; }
    let mapped = 0, stray = [];
    rows.forEach(([id, loc, x]) => {
      if (!id || !at[id]) { stray.push(loc); return; }
      const j = judgeDepth(x); mapped++;
      at[id].push({ src: s.id, where: s.repo + ' ' + s.ref + ':' + s.path + ' ' + loc, o: j.o, errors: j.errors, passes: (((x.d4 || {}).researchPasses) || []).length });
    });
    notes.push(s.id + ': ' + mapped + ' rows onto records' + (stray.length ? ', ' + stray.length + ' onto no record (' + stray.slice(0, 4).join(', ') + (stray.length > 4 ? ', ...' : '') + ')' : ''));
  }
  // The best a record could reach if every location were wired: per
  // component, the strongest of the canon and each external copy. A refused
  // copy, placeholder text or a stored join, adds nothing.
  R.forEach(r => {
    const c = Object.assign({}, r.c);
    at[r.id].forEach(e => { if (!e.errors.length) COMP.forEach(k => { if (k !== 'joins' && c[k] !== 'n' && (e.o[k] || 0) > c[k]) c[k] = e.o[k]; }); });
    r.wired = { c, g: grade(c) }; r.wired.pass = Object.values(r.wired.g).every(v => v === 'P' || v === 'N'); r.at = at[r.id];
  });
  return notes;
}

function main(argv) {
  let engine = path.resolve(process.env.ENGINE || path.join(ROOT, 'engine.js')), drafts = null, json = null, rec = null, mode = 'table';
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--engine') engine = path.resolve(argv[++i]);
    else if (a === '--drafts') drafts = argv[++i];
    else if (a === '--json') json = argv[++i];
    else if (a === '--record') { rec = argv[++i]; mode = 'record'; }
    else if (a === '--missing') mode = 'missing';
    else if (a === '--gate') mode = 'gate';
    else if (a === '--sweep') mode = 'sweep';
    else if (a === '--library') mode = 'library';
    else { console.log('FAIL unknown option ' + a); return 1; }
  }
  const T = loadEngine(engine);
  if (mode === 'gate') return gate(T);
  let D0 = {};
  if (drafts) {
    // A folder is read whole, every *.json in it, so records/depth/ is one
    // argument however many files it grows to. A key in two files is refused:
    // two drafts of one record is two truths.
    try {
      const files = fs.statSync(drafts).isDirectory() ? fs.readdirSync(drafts).filter(f => f.endsWith('.json')).sort().map(f => path.join(drafts, f)) : [drafts];
      for (const f of files) {
        const recs = JSON.parse(fs.readFileSync(f, 'utf8')).records || {};
        for (const k of Object.keys(recs)) { if (D0[k]) { console.log('FAIL ' + k + ' is drafted in two files, the second ' + f); return 1; } D0[k] = recs[k]; }
      }
    } catch (e) { console.log('FAIL ' + drafts + ': ' + e.message); return 1; }
  }
  const { R, orphanDepth, collide } = registry(T, D0);
  if (mode === 'sweep') {
    const notes = sweep(T, R);
    notes.forEach(n => console.log('  ' + n));
    const cats = [...new Set(R.map(r => r.cat))];
    console.log('\n' + 'category'.padEnd(26) + '   n  found  D3 full  D4 full  all  stock  (now: found means content in at least one location outside the engine)');
    cats.forEach(c => {
      const a = R.filter(r => r.cat === c);
      console.log(c.padEnd(26).slice(0, 26) + String(a.length).padStart(4) + String(a.filter(r => r.at.length).length).padStart(7)
        + String(a.filter(r => r.wired.g.D3 === 'P').length).padStart(9) + String(a.filter(r => r.wired.g.D4 === 'P').length).padStart(9) + String(a.filter(r => r.wired.pass).length).padStart(5) + String(a.filter(r => r.stock).length).padStart(7));
    });
    const gain = COMP.map(k => k + ' ' + R.filter(r => r.c[k] !== 1 && r.wired.c[k] === 1).length).join(', ');
    console.log('\n' + stockLine(R));
    console.log('records found in at least one location: ' + R.filter(r => r.at.length).length + ' of ' + R.length);
    console.log('components that would become full if every location were wired: ' + gain);
    console.log('if every location were wired: ' + R.filter(r => r.wired.pass).length + ' of ' + R.length + ' pass all four depths; D3 ' + R.filter(r => r.wired.g.D3 === 'P').length
      + ', D4 ' + R.filter(r => r.wired.g.D4 === 'P').length + '. None of it is owner approved.');
    if (json) fs.writeFileSync(json, JSON.stringify(R.map(r => ({ id: r.id, cat: r.cat, nm: r.nm, now: r.g, wired: r.wired.g, wiredPass: r.wired.pass,
      wiredMissing: COMP.filter(k => r.wired.c[k] !== 'n' && r.wired.c[k] < 1),
      locations: r.at.map(e => ({ where: e.where, passes: e.passes, full: COMP.filter(k => e.o[k] === 1), partial: COMP.filter(k => e.o[k] > 0 && e.o[k] < 1), refused: e.errors })) })), null, 1));
    return 0;
  }
  if (mode === 'library') { fs.writeFileSync(LIBRARY, libraryText(T, R)); console.log('wrote records/README.md'); return 0; }
  if (json) fs.writeFileSync(json, JSON.stringify(R.map(r => ({ id: r.id, cat: r.cat, nm: r.nm, stock: r.stock, depth: r.g, pass: r.pass, ownerApproved: !!r.ownerApproved,
    depthFrom: r.depthFrom || null, missing: r.missing, components: r.c, errors: r.errors || [] })), null, 1));
  if (mode === 'record') {
    const r = R.find(x => x.id === rec);
    if (!r) { console.log('FAIL no record ' + rec + '. Keys look like sab:S06, sab:S.sacral.Anger, node:40, hcx:Collapse.'); return 1; }
    console.log(r.id + '  ' + r.nm + '  (' + r.cat + ')' + (r.depthFrom ? '  depth record from ' + (r.depthTable || r.depthFrom) : '  no depth record'));
    (r.errors || []).forEach(e => console.log('  REFUSED ' + e));
    Object.keys(D).forEach(d => console.log('  ' + d + ' ' + r.g[d] + '  ' + D[d].map(k => k + '=' + (r.c[k] === 'n' ? 'n/a' : r.c[k] === 1 ? 'full' : r.c[k] > 0 ? 'partial' : 'absent')
      + (r.why[k] && r.c[k] !== 1 ? ' (wants ' + r.why[k] + ')' : '')).join(', ')));
    console.log('  ' + (r.pass ? 'passes' : 'does not pass') + ', ' + (r.ownerApproved ? 'owner approved' : 'not owner approved'));
    return 0;
  }
  if (mode === 'missing') R.forEach(r => console.log(r.id.padEnd(34) + (r.pass ? 'pass' : r.missing.join(' ')) + (r.depthFrom ? '  [' + r.depthFrom + ']' : '')));
  else console.log(table(R));
  orphanDepth.forEach(k => console.log('FAIL depth record ' + k + ' names no record'));
  collide.forEach(k => console.log('FAIL depth record ' + k + ' is carried by both engine tables'));
  if (drafts) console.log('\nwith ' + Object.keys(D0).length + ' draft depth records from ' + drafts + ' laid over the canon. Drafts are not canon.');
  console.log('\n' + headline(measure(R)) + '\n' + stockLine(R));
  return orphanDepth.length || collide.length ? 1 : 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { loadEngine, inventory, judgeDepth, registry, measure, sweep, stockOf, ADAPT };
