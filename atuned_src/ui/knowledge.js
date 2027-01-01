
/* ============================================================
   THE KNOWLEDGE BASE'S DATA LAYER AND ITS DRILLS. The page itself is
   ui/kbtable.js (round 6: the rail, the white card and the Videos plate,
   built one to one to the approved comp). What stays here is what other
   pages still call: kbRows and the decks it builds from the engine tables,
   and kbOpen, which opens the same drill the wheel opens (the Body page
   opens a mask through it, a pressed Imprints chip opens its entry). Nothing
   here is a second copy of the data: it reads the engine tables directly.

   Named the wisdom school on 18 November and the knowledge base again
   since: the file, the kb prefix, #know and TAB.KNOW keep their spelling
   because they are identity.

   The seat browser, the deck strip, the search field, the Letting Go Deck
   and the Let Go packs that used to be painted here went with the tile grid
   in round 6 (his 20 December words: "on the knowledge base, the left rail,
   everything is supposed to be stacked. In order"). The page is read by law
   now, not by seat.
   ============================================================ */
/* the deck key a jump names: ui.js kbjump sets it before it opens a row */
var KB_SEC='all';
/* whether nothing has been read, asked once and never typed */
function kbUnread(){return unreadNow();}

/* every searchable thing in the instrument, built from the engine tables.
   kind decides which drill a row opens. */
/* a glossary term matched, case insensitively, to the thing it names. The
   tables are searched in the order a collision should resolve: a law before a
   fetter before a hypercomplex before a seat, because a word that is both is
   the law first in this system. Returns null when the term is only a word. */
function glossHit(t){
 var q=String(t||'').toLowerCase(), i;
 for(i=0;i<SI.length;i++)if(SI[i].nm.toLowerCase()===q)return {o:SI[i],b:SI[i].b};
 for(i=0;i<CHILD.length;i++)if(CHILD[i].nm.toLowerCase()===q)return {o:CHILD[i],b:CHILD[i].seat};
 for(i=0;i<HCX_LIB.length;i++)if(HCX_LIB[i].nm.toLowerCase()===q)return {o:HCX_LIB[i],b:HCX_LIB[i].b};
 for(i=0;i<MASKS.length;i++)if(MASKS[i].nm.toLowerCase()===q)return {o:MASKS[i],b:MASKS[i].b[0]};
 return null;}
/* an open book. a definition, and nothing claimed beyond one. */
var GLOSS_IC='M3 5h7a2 2 0 012 2v12a2 2 0 00-2-2H3z M21 5h-7a2 2 0 00-2 2v12a2 2 0 012-2h7z';
function glossMark(t){var h=glossHit(t); return (h&&h.o.ic)||GLOSS_IC;}
function glossBand(t){var h=glossHit(t); return (h&&h.b)||'3rd Eye';}

/* ============================================================
   THE ROW IS FOUR THINGS. Ruled by the owner, and it is tight
   enough to build from: the icon, the percent it is impacting
   the person, the word, and what it is associated with.

     "what we need to see is just these atomised: the icon, the
      percent it is impacting you, and the word, and the chakra
      that is associated with it"

   and one sentence later, which is the correction that matters:

     "This should be mainly icon, percent you actually do it,
      and what it is associated with, like rigidity or collapse."

   Rigidity and Collapse are not chakras. They are two of the six
   architectures a saboteur belongs to. So the fourth thing is the
   row's FAMILY, and the family's seat is the colour. For seven
   decks the family is a seat and the word is the seat's name,
   which is what he asked for first. For four it is not, and the
   word says the useful thing while the colour still says the
   seat, so the colour system never bends.

   Measured against the card this replaced, at 1600 and at 390,
   counted in a screenshot rather than predicted: twelve rows
   above the fold became thirty nine, and one became six.
   ============================================================ */
/* a row: t is the word, s is the family, seat is the band that colours it,
   p is the percent or null when there is no honest one, ic is the mark. */
function kbRow(k,t,s,seat,p,ic,o,col){
 return {k:k, t:t, s:s, seat:seat, p:p, ic:ic, o:o, col:col||null};}
/* 0 to 10 becomes 0 to 100. Every reading in this engine that is bounded runs
   on the same scale, so one conversion serves nine of the eleven decks. */
function kbPct(v){return Math.max(0,Math.min(100,Math.round((v||0)*10)));}
function kbPct100(v){return Math.max(0,Math.min(100,Math.round((v||0)*100)));}
function kbFind(a,nm){for(var i=0;i<a.length;i++)if(a[i].nm===nm)return a[i];return null;}

/* EVERY DECK AT ONCE, for the seat pages and for a search across them. The
   decks are built one at a time and joined, so a row is the same object it is
   in its own deck and opens the same drill. */
function kbRows(sec){
 if(sec==='all'){var all=[];
  KB_SECS.forEach(function(x){all=all.concat(kbRows(x[0]));});
  return all;}
 return kbRowsOf(sec).map(function(x){x.seats=kbSeatsOf(x); return x;});}
/* WHICH SEATS A ROW IS FILED UNDER, round RB. Read off the row's own data,
   never assigned for the page: an address, a law, an archetype, a child
   emotion and a saboteur's architecture each name one seat; a mask is worn
   over the seats it names and is filed under each; a gate is higher or lower
   and so sits at the crown or the root, as its ring already did. A domain, an
   intensity band, a pattern kind, a pole and a card that names no axis belong
   to no one seat, and they say so in their own place under the seven rather
   than being put in a seat that would be a guess. */
function kbSeatsOf(x){
 if(x.k==='mask')return ((x.o&&x.o.b)||[]).filter(function(b){return BANDS.indexOf(b)>=0;});
 if(x.k==='dom'||x.k==='psyche'||x.k==='band'||x.k==='kind'||x.k==='pole'||x.k==='gloss'||x.k==='pattern96')return [];
 if(x.k==='axcard'&&!(x.o&&x.o.ax))return [];
 return BANDS.indexOf(x.seat)>=0?[x.seat]:[];}
function kbRowsOf(sec){
 /* computeSeen, not compute(): the live weight beside each saboteur here is
    which of them are running, which is the tier's (ui/lock.js) */
 var r=computeSeen(), out=[];
 /* THE DECK CARRIES ALL 112, NOT THE 108 IT USED TO.

    W is the 108 somatic addresses, built in core.js by filtering NODES down
    to the seven seats. The four field anchors carry Field-Above and
    Field-Below, which are not seats, so they fell out of W and appeared
    nowhere in the codex: the deck that exists to list every address was
    showing 108 of the 112 the product states. A deck chip counting its own
    rows would have printed 108 to a person, which is a standing ruling
    against. The four come in. They printed an en dash while the engine forced
    their sq to 0; since 25 September each takes the mean of the seat it
    extends and counts in DQ, so it prints its figure like the other 108.

    AND THE MARK IS COMPOSED. 108 named nodes wore seven marks between them,
    15.4 rows to a mark, which is the icon rule inverted: if it has a name it
    has an icon. Nobody is drawing 108 marks and nobody has to. Every node
    already states its axis and every axis already has a mark, and the seat is
    already the ring's colour. So the colour around the mark is the seat and
    the mark inside it is the axis. Two tables that both ship, no new drawing,
    and the distinct marks go from 7 to 40 with the worst collision falling
    from 21 rows to 10. */
 /* BOTH ENDS OF THE POLE, round JQ. His words: "I want to see both poles,
    compulsion and the other side, and I want the percent at which we tend to
    do both ... the number and the symbol and the percent." So an address row
    carries what is held at it on the left and the opposite that is in on the
    right, each out of full, which is compute()'s own held and rep and nothing
    new. p stays the figure the deck sorts on, and it is the held end.

    The four outside the body have no axis and so no opposite. They carry the
    mean of the seat they extend, which is what they printed before, and the
    right end says nothing rather than printing a zero it did not measure. */
 if(sec==='addr') NODES.forEach(function(n){
  var field=BANDS.indexOf(n.b)<0;
  var seat=field?(n.b==='Field-Above'?'Crown':'Root'):n.b;
  var ax=n.cf?kbFind(CHILD,n.cf):null;
  var row=kbRow('node', n.k, field?'field anchor':n.b, seat,
   kbPct(ax?n.held:n.sq), (ax&&ax.ic)||SEATGLYPH[seat]||SEATGLYPH._, n);
  row.opp=(ax&&ax.opp)||''; row.q=ax?kbPct(n.rep):null;
  out.push(row);});
 /* THE NINE ARE CHILD EMOTIONS, NOT FETTERS. His ruling, and the product's
    own glossary already agreed with him: a fetter is "a named conditional
    response pattern resident at a specific node address, one per physical
    node". That is the 108. The nine are the poled axes those patterns run on.
    The section key stays 'fetter' because a key is identity and identity is
    never renamed in this repository. The word a person reads is what moves. */
 if(sec==='fetter') CHILD.forEach(function(c){
  out.push(kbRow('fetter', c.nm, c.seat, c.seat,
   kbPct(S.charge[c.nm]), c.ic, c));});
 /* a saboteur's family is its architecture, which is the word he named. The
    colour is that architecture's seat, so six families read as six colours.
    Every one of the thirty nine carries a live weight, so every one has a
    percent and none of them is blank. */
 if(sec==='sab') ALL_SAB.forEach(function(s){
  var fam=kbFind(HCX_LIB,s.hcx), live=kbFind(r.sabs,s.nm);
  out.push(kbRow('sab', s.nm, s.hcx||'unnamed', (fam&&fam.b)||'Heart',
   kbPct(live?live.w:0), (fam&&fam.ic)||null, s));});
 /* the six families. The live weight is the running hyper complex of that
    name from computeSeen, the same tier read the saboteur deck uses, and an
    overshoot (over) is a different pattern under FAM_POLE's name, so it is
    never counted as the family itself. The seat is HCX_LIB's own b. */
 if(sec==='hcx') HCX_LIB.forEach(function(f){
  var live=r.hys.filter(function(h){return h.nm===f.nm&&!h.over;})[0];
  out.push(kbRow('hcx', f.nm, f.b, f.b, kbPct(live?live.w:0), f.ic||null, f));});
 /* ONE RUNG BELOW THE FAMILY, round GRAPH1. canon.json's own complexes
    register (vendor/reboot-os/canon.json, registers.complexes) names 23
    complexes with real researched content (CXROSTER/CXCARD,
    engine/data/cxcard.js) and had no deck either, the exact gap "Not done:
    complex and super complex have no text field in the data model" named.
    It carries no live weight: compute()'s own complex nodes are two
    saboteur names joined and never one of these 23 stable names, eleven of
    them three saboteurs deep, which compute() can only ever pair two of one
    family at a time (CANON-MERGE-PLAN.md, finding D4). So, like 'band',
    'kind' and 'pole' under 'card', a complex row carries no percent rather
    than a fabricated one; what it carries is its own real saboteur links
    and its own written behaviour, trigger, cost, practice and opposite. */
 if(sec==='cx') CXROSTER.forEach(function(c){
  var first=kbFind(SAB_LIB,c.sab[0]), fam=first?kbFind(HCX_LIB,first.hcx):null;
  out.push(kbRow('cx', c.nm, chAnd(c.sab), (fam&&fam.b)||'Heart', null, CHAINGLYPH.cx, c));});
 /* HIGH IS GOOD HERE AND THE COLOUR MUST NOT SAY OTHERWISE. A law at 90 is a
    law kept, not an alarm, and this product has shipped that defect twice.
    The ring takes the seat colour like every other deck and never the alarm.

    THE ORDER IS THE ONE HARM ALREADY HOLDS. The book numbers its coherence
    laws 27 to 39 in chapter 10 and the engine measures twenty one, carrying
    twelve of the book's thirteen, not carrying Reverence, and adding nine the
    book does not number. Which of those is right is the owner's and is open,
    so nothing here changes membership and nothing invents a position: the
    deck follows HARM, which is an order the product already has. */
 if(sec==='law') HARM.forEach(function(e){
  if(e.a!=='spirit')return;
  var l=kbFind(SI,e.t); if(!l)return;
  out.push(kbRow('law', l.nm, l.b, l.b, kbPct(S.law[l.nm]), l.ic, l));});
 /* a mask is worn over the seats it covers and takes the first for its
    colour. maskRing carries a weight for the five read masks, round NE,
    Professional hidden and not calculated; a percent here would be false
    for the one it is never computed for, so the row list matches maskRing
    rather than the full six. */
 if(sec==='mask') MASKS_READ.forEach(function(m){
  var live=kbFind(r.maskRing||[],m.nm);
  out.push(kbRow('mask', m.nm, (m.b||[]).join(' and '), (m.b&&m.b[0])||'Heart',
   kbPct(live?live.w:0), m.ic, m));});
 /* nineteen domains, four families. The root already has a colour the rest of
    the product uses, so the row states it outright rather than being forced
    through a seat that would pick the wrong one. DOMAIN is normalised to the
    strongest lobe, so the percent says so. */
 /* Generated Deep Psyche records are source-registry references.
    Visual-only slots stay in the data inventory, not the named domain deck. */
 /* One row per name: the registry keeps three candidate lists that repeat
    the same domain names, and the deck shows each name once. The other
    copies stay reachable through Connected records in the drill. */
 if(sec==='psyche'&&typeof DEEP_PSYCHE!=='undefined'){
  var dpSeen={};
  DEEP_PSYCHE.records.filter(function(item){return !item.displaySlotOnly;})
   .forEach(function(item){var key=String(item.name).trim().toLowerCase();
    if(dpSeen[key])return; dpSeen[key]=1;
    out.push(kbRow('psyche',kbPsyNow(item.name),kbPsyType(item.type),null,null,null,item));});}
 if(sec==='dom') DOMAINS.forEach(function(d,i){
  out.push(kbRow('dom', d.nm, d.r, 'Heart', kbPct100(DOMAIN[i]), d.ic||null, d,
   rootPlain(d.r)||null));});
 /* affinity is normalised to the strongest archetype, so the top one is 100
    by construction and the scale line says what it is a share of. */
 if(sec==='arch') ARCH.forEach(function(a,i){
  out.push(kbRow('arch', a.nm, a.b||'Heart', a.b||'Heart',
   kbPct100(r.aff[i]), a.ic||null, a));});
 /* a gate's percent is its share of the gate evidence in the story, which is
    honestly zero until a story exists. Zero is a reading and prints. */
 if(sec==='gate') verpRead().forEach(function(g){
  out.push(kbRow('gate', g.nm, g.side==='higher'?'right action':'wrong action', g.side==='higher'?'Crown':'Root',
   g.pct||0, GATEGLYPH[g.k]||null, g));});
 /* THE FOURTH THING IS NEVER THE THIRD THING SAID TWICE. The stack is the
    seven seats, so its name and its seat are the same word and the row read
    "Root / Root" seven times. APC already carries nv, the nerve plexus the
    seat is generated by, which is the useful fact and is not a definition.
    The percent is the share of that seat's addresses carrying charge. */
 if(sec==='seat') APC.forEach(function(c){
  var all=W.filter(function(n){return n.b===c.b;});
  var lit=all.filter(function(n){return n.sq>=1;}).length;
  out.push(kbRow('seat', c.b, c.nv, c.b,
   all.length?Math.round(lit/all.length*100):0, SEATGLYPH[c.b]||SEATGLYPH._, c));});
 /* THE CARDS DECK HOLDS FIVE DIFFERENT THINGS and the family says which. The
    twelve that name an axis take that axis's charge, because that is what the
    card releases. The thirteen that are a band, a kind or a pole are the
    instrument's own vocabulary rather than a reading about a person, so there
    is nothing for them to be a percent of and they carry none. */
 if(sec==='card'){
  /* A CARD SITS WHERE ITS AXIS SITS, round RB. Every one of the printed cards
     names the axis it releases, and the axis already has a seat, so the card
     is filed there rather than at the Heart, which was a colour standing in
     for "no seat" and would have put Anxiety in the wrong place on a page now
     read by seat. */
  CARDSET.forEach(function(c){
   var ch=c.ax?kbFind(CHILD,c.ax):null;
   out.push(kbRow('card', c.nm, 'release protocol', (ch&&ch.seat)||'Heart',
    kbPct(S.charge[c.ax]), 'M5 3h14v18H5z M8 7h8 M8 11h8 M8 15h5', c));});
  AXCARD.forEach(function(c){
   var ch=c.ax?kbFind(CHILD,c.ax):null;
   out.push(kbRow('axcard', c.ax||c.un, 'letting go card',
    (ch&&ch.seat)||'Throat', c.ax?kbPct(S.charge[c.ax]):null,
    (ch&&ch.ic)||'M4 12h16 M4 9v6 M20 9v6 M12 8v8', c));});
  C3_BAND.forEach(function(b){
   out.push(kbRow('band', b.nm, 'intensity band', 'Solar', null,
    'M3 8h18 M3 16h18 M8 8v8 M16 8v8', b));});
  C3_KIND.forEach(function(x){
   out.push(kbRow('kind', x.nm, 'pattern kind', 'Sacral', null,
    'M5 5h5v5H5z M14 5h5v5h-5z M5 14h5v5H5z M14 14h5v5h-5z', x));});
  C3_POLE.forEach(function(x){
   out.push(kbRow('pole', x.nm, 'pole', '3rd Eye', null,
    'M12 3v18 M8 7l4-4 4 4 M8 17l4 4 4-4', x));});}
 /* seventy six, in the book's chapter order, which HARM already holds. The
    family is the axis, because that is what the flow is made of. Twenty one
    are scored by the intake and the other fifty five are read, so those
    fifty five carry no percent: a figure off a default is a figure about the
    default. */
 /* AND THE FOURTH THING MUST NOT BE THE HEADING SAID AGAIN.

    This deck breaks into sections and the section names the axis, so a row
    that answered "Laws of Nature" under a heading reading "Laws of nature,
    Sat, how the field behaves" printed the heading thirteen more times. That
    is the same defect this row was built to remove, wearing a different coat:
    the shipping deck had twenty one law cards spending their third line
    restating their second line as a sentence.

    So under a heading the row says what the heading cannot. A scored law says
    its seat, which is genuinely its own: Truth is at the throat, Unity at the
    crown, Compassion at the heart.

    A law the intake does not score says NOTHING, and this took two attempts.
    The first said "read, not scored" and that is fifty five rows carrying one
    sentence, which is the defect again in a third coat: twenty eight of them
    are on the screen at once. There is no per row fact to put there, the dash
    in the figure column already says the intake does not score it, and the
    ruling is that if you cannot use regular words to describe a thing you do
    not describe it. So the row is three things instead of four and the name
    sits centred against its mark. A line with nothing of its own to say is
    not a quieter line, it is a line that should not be drawn.

    The axis comes back when the heading is not drawn, which is a sort by
    weight or a search, because then the family is the only thing saying which
    deck a row came from. That is the rule the kind label already follows. */
 if(sec==='harm') HARM.forEach(function(e){
  var scored=(e.a==='spirit'), fam=HARM_FAM[e.a]||{};
  var si=scored?kbFind(SI,e.t):null;
  var seat=(si&&si.b)||fam.b||'Heart';
  var row=kbRow('harm', e.t, scored?seat:'', seat,
   /* A PERCENT OFF A DEFAULT IS A FIGURE ABOUT THE DEFAULT. A law nobody has
      answered still sits at the seed in S.law, so twenty one rows read "Truth
      60%" on a person who had entered nothing. lawIn is the engine's own
      answer to whether a law was entered. Round J13. */
   scored&&S.law[e.t]!=null&&(typeof lawIn!=='function'||lawIn(e.t))?kbPct(S.law[e.t]):null,
   /* a law's own mark first, HARM_IC, 21 November, so a row in this deck
      and its tile on the table above draw the same one */
   (si&&si.ic)||HARM_IC[e.c]||fam.ic||null, e);
  /* what the row says when nothing above it names the family */
  row.fam=HARM_AX[e.a]||e.a;
  row.axis=e.a; out.push(row);});
 /* THE GLOSSARY IS NOT A DECK ANY MORE.

    DESIGN-information.md rules that a name is glossed once, in one table, and
    nothing else may carry a definition. GLOSS is that table. Fifty six rows
    whose entire content is a definition are not eleven decks' worth of
    readings with a twelfth beside them: they are the answer to a question,
    and the question is asked in the search field. So the glossary leaves the
    deck strip and becomes what the search returns, above the matching rows.

    kbRows still builds it, because the search reads it and because a deck
    that can still be asked for by key is one the gates can still walk. */
 if(sec==='gloss') GLOSS.forEach(function(g){
  out.push(kbRow('gloss', g.t, 'definition', glossBand(g.t), null,
   glossMark(g.t), g));});
 /* THE 96-PATTERN SHELF, search only, same reasoning as the glossary just
    above: a reference shelf Source AI reads from only when it already has
    a name, never a Source-AI-initiated feature. A search here is a person
    naming it, which is the same door. No seat ring: the library's own
    three layers, ancestral, generational and parental, read as one word,
    "family pattern," never the jargon, and none of the 96 carries an
    address the way a fetter does, so a ring colour would be a guess the
    data's own header already refuses to make. PATTERN96 is the engine's
    own table, exported already (engine/export.js) but, until now, read by
    nothing under ui/ or shell/: no row was printed, spoken, asked or
    written anywhere. This is the first UI surface for it, and it stays
    the narrowest one the data's own scientificStatus field allows: a
    reference shelf, never a reading of the person searching. */
 if(sec==='pattern96'&&typeof PATTERN96!=='undefined') PATTERN96.forEach(function(pt){
  out.push(kbRow('pattern96', pt.name, 'family pattern', null, null,
   GLOSS_IC, pt));});
 /* NOTHING READ, SO NO PERCENT ON ANY ROW. The archetype, domain and blueprint
    rows take their share off the blueprint that is selected, so a person who
    had entered nothing read "Warrior 100%" down a whole deck. The dash is the
    row's own empty state. Round J13. */
 if(kbUnread())out.forEach(function(x){x.p=null;});
 return out;}

/* THE OWNER ASKED WHERE THE STACK AND THE UNIVERSAL LAWS WERE. Both were on
   this page the whole time, filed under names that did not say what they held.
   The seven seats were "The catalog", which is what a list of anything is
   called, and the seventy six were "The 76 laws", which leads with a count
   over the thing counted and reads as a different set from the twenty one deck
   two tabs to the left. One word per concept: the seats are the stack, and the
   seventy six are the universal laws.

   AND THE TWO THE OWNER CAUGHT THIS ROUND.

   "I do not know the difference between a node and a fetter the way you are
   using it. A fetter is a node. The fetters are the 108. Which you listed here
   between fear, anger, shame, these are the nine child emotions. Very
   different." So the deck of 112 addresses is the Fetters, which is what the
   glossary has always said they are, and the deck of nine is the Child
   emotions. The keys do not move: addr and fetter are identity.

   "So the laws, it just says laws, that should be moral integrity." Laws
   becomes Moral integrity. The book calls the same set the Laws of Spiritual
   Integrity; he said moral, so moral wins, and the disagreement is recorded in
   BOOK-ERRATA.md rather than argued here.

   And on 22 October the three sets of laws took one scheme: Moral integrity
   is the Laws of Moral Integrity and Gates is the Laws of Action. Moral stays
   in the name, his 15 October correction in .claude/agents/emmy.md.

   The glossary is gone from this list on purpose. See kbRows.

   AND THE LIST RUNS THE OTHER WAY, KT. His words: "I want you to reverse
   the knowledge order starting with the universal laws." It read from the
   Fetters up to the universal laws; it reads from the laws down now, the
   same eleven decks exactly reversed, and the page opens on the first of
   them. Order only: no key, name or deck changed. */
const KB_SECS=[['harm','Universal laws'],['seat','The stack'],['card','The cards'],
 ['gate','Laws of Action'],['arch','Archetypes'],['dom','Domains'],['psyche','Deep Psyche'],['mask','Masks'],
 ['law','Laws of Moral Integrity'],['hcx','Hyper complexes'],['cx','Complexes'],
 ['sab','Saboteurs'],['fetter','Child emotions'],['addr','Fetters']];
/* COMPLEXES GET A DECK, round GRAPH1, directly under Hyper complexes for the
   same reason that one sits above Saboteurs: the stack's own order,
   saboteurs compounding into a complex, a complex into its family. Landed on
   main 6 December from feat/graph-wiring-complex-records, where it had sat
   unmerged since 21 November while the board read it as built. */
/* HYPER COMPLEXES GET A DECK, round LY. The six families were written in
   full (HCX_LIB and HCXCARD) and had no deck, so the page that lists every
   thing in the instrument listed the saboteurs and stopped one rung short.
   It sits directly above Saboteurs because that is the stack's own order,
   saboteurs compounding up into a family, and the list already runs from
   the laws down to the body. */

/* THE PAGE. ui/kbtable.js draws the knowledge base (the rail, the centre and
   the Videos plate) and kbRender hands it the host. #knowbody, not #know: #know
   is the tab host and it also carries the folded games surface, which a write
   to it would overwrite. */
function kbRender(){
 var host=document.getElementById('knowbody'); if(!host)return;
 kbtCss();
 if(!document.getElementById('kbx'))kbtPaintAll();}

/* ============================================================
   THE POLE ROW. Two rounds of his words, and the second sharpens
   the first.

   JQ: "I want to see both poles, compulsion and the other side,
   and I want the percent at which we tend to do both. Obviously
   the goal is to become coherent ... some type of a hashed line or
   gradient bar, and then have the number and the symbol and the
   percent, and a person can click on that whole line there."

   JZ: "I want the words in the opposing sides. I want their icons
   of opposing sides. And I want the weight of them on their
   opposing sides ... and a bar, a graphic visualization underneath
   showing me the tension of both ... we want to show people that
   there's both patterns. We see which one they're attuned toward."

   So each side carries its own word, its own mark and its own
   weight, the pattern on the left and its opposite on the right,
   and one bar underneath is a tug of war between them. The split
   point sits where the two weights balance: all the way right is
   all opposite, all the way left is all pattern. The left share is
   hatched, because held charge is the thing in the way, and the
   right share is solid in the colour every other surface already
   gives the opposite. The two percents at the ends are those two
   shares and they add to a hundred, which is "the percent at which
   we tend to do both".

   The weights are compute()'s own held and rep at the address,
   nothing new. The opposite wears its axis's mark in the
   opposite's colour, which is how the stack rail on the Field has
   always drawn it; nine marks of their own for the nine opposites
   are not drawn yet and that is his to rule on.

   "The number" is the weight, which JZ says outright. It is not the
   address's serial: he struck that on 17 September, "Address 007
   root, where in your programming are you adding that", CO-15 in
   objections.json. The whole row is one button and opens the address drill,
   which already says how it runs through you, what the opposite
   is, and runs the protocol.
   ============================================================ */
/* THE APPROVED DUAL-POLE BAR, round of 28 October, after three real mockup
   rounds reviewed against real numbers from this build. His words picking
   it: "those bars are good, let's wire that in... new bars for the left,
   new bars to the right." Replaces the flat chakra circle (sections 99-106
   of the look-dev ruling log, built 27 October) and the older split-badge
   tug-of-war bar it replaced in turn (`poleShare`/`poleBar`, now retired,
   their job folded into this one function so the deck row and the drill
   header read the same shape).

   One bar, a centre line at neutral. The address's own name sits over the
   left end in its seat colour; its real coherent opposite (CHILD's own
   `.opp`) sits over the right in the house's own opposite colour, Heart's
   green, the same convention `poleDrillHead` already used. The bar fills
   outward from centre: left by the held weight, right by the installed
   weight, both already percents (`kbPct`, nothing recomputed here). The
   percent sits inside its own fill and nowhere else; a side at zero shows
   no number, nothing to put one inside.

   The two end icons are NODE_STRIKE's own collapsed and open glyphs, kept
   from the circle design rather than redrawn. At a true neutral reading
   both sit at full colour. As a reading commits to one pole, that icon
   holds its colour and the other mixes toward the theme's own --dim token,
   in proportion to how far it has committed, so it is still real colour
   dimming toward grey and never flat transparency fading to nothing. */
var NODE_STRIKE={
 op:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.9" style="fill:currentColor;stroke:none"/>',
 im:'<circle cx="12" cy="12" r="7"/><path d="M5 12h4"/>',
 mo:'<circle cx="12" cy="12" r="7"/><path d="M5 12h7.5"/>',
 he:'<circle cx="12" cy="12" r="7"/><path d="M5 12h11"/>',
 cl:'<circle cx="12" cy="12" r="7"/><path d="M5 12h15"/>'};
/* 0 fully collapsed, 50 neutral, 100 fully open, both lp and rp already
   percents 0 to 100. */
function poleTip(lp,rp){return 50-(lp||0)/2+(rp||0)/2;}
/* the mix toward --dim for the losing side, 0 at neutral, up to 85 percent
   dim at a full pole, so a dimmed icon is still real colour and never gone. */
function poleDimPct(tip,side){
 var dist=Math.abs(tip-50)/50, winning=(side==='l')===(tip<=50);
 if(tip===50||winning)return 0;
 return Math.round(dist*85);}
function poleDualBar(nm,opp,lp,rp,cL,cR,ic,big){
 var tip=poleTip(lp,rp), dimL=poleDimPct(tip,'l'), dimR=poleDimPct(tip,'r');
 var icStyle=function(c,dim){return 'color:'+(dim?'color-mix(in srgb,'+c+' '+(100-dim)+'%,var(--dim))':c);};
 /* IF IT HAS A NAME IT HAS AN ICON, the owner's standing rule. crBadge is
    the already-built, already-tested carrier of that mark (same ring,
    same crb-g glyph, same colour-by-seat convention poleDrillHead used to
    draw by hand), ported rather than redrawn, bare so it reads as a mark
    and not a second reading. First in the row, so 112 named addresses
    still read as 112 distinct marks and not one bar shape repeated. The
    two end icons below are the bar's own collapsed/open glyphs, the same
    on every row by design, never this row's identity. */
 return '<span class="kbp2'+(big?' kbp2-lg':'')+'" style="--c:'+cL+';--oc:'+cR+'">'
  +'<span class="kbp2-nm"><span class="kbp2-lwrap">'
   +crBadge(null,0,{size:big?'sm':'xs',bare:true,color:cL,glyph:glyphPath(ic)})
   +'<span class="kbp2-l">'+esc(nm)+'</span></span>'
   +'<span class="kbp2-r">'+esc(opp)+'</span></span>'
  +'<span class="kbp2-row">'
   +'<svg class="kbp2-ic" viewBox="0 0 24 24" fill="none" stroke-width="2" aria-hidden="true" '
    +'style="'+icStyle('var(--c)',dimL)+'">'+NODE_STRIKE.cl+'</svg>'
   +'<span class="kbp2-bar">'
    +(lp?'<i class="kbp2-fl" style="width:'+(lp/2)+'%">'+'<b>'+Math.round(lp)+'%</b></i>':'')
    +(rp?'<i class="kbp2-fr" style="width:'+(rp/2)+'%">'+'<b>'+Math.round(rp)+'%</b></i>':'')
    +'<i class="kbp2-ctr"></i>'
   +'</span>'
   +'<svg class="kbp2-ic" viewBox="0 0 24 24" fill="none" stroke-width="2" aria-hidden="true" '
    +'style="'+icStyle('var(--oc)',dimR)+'">'+NODE_STRIKE.op+'</svg>'
  +'</span></span>';}
/* INJECTED, because the stylesheet in the shell is held by another seat this
   round. The precedent is iqArtCss in ui/intakeui.js. Every rule that sets
   geometry names two classes, so none lays a second claim on one class name. */
function kbpCss(){
 if(document.getElementById('kbp-css'))return;
 var st=document.createElement('style'); st.id='kbp-css';
 st.textContent=[
  '.ad-st .ad-q{margin:0}',
  '.ad-st .ad-stm{font-size:12px;color:var(--dim)}',
  '.ad-st{display:flex;flex-direction:column;gap:6px;padding:10px 0;border-bottom:1px solid var(--edge)}',
  '.ad-st .btn{align-self:flex-start}',
  '.ad-sts{display:flex;flex-direction:column;margin-bottom:6px}',
  '.ad-stw{margin-top:14px}',
  /* THE DUAL-POLE BAR, round of 28 October. One bar, a centre line at
     neutral, the address's own name over the left end and its real
     coherent opposite over the right, filling outward from the centre.
     kbp2 is the whole unit; kbp2-lg is the drill header's larger variant. */
  '.kbp2{display:flex;flex-direction:column;gap:4px;flex:1 1 auto;min-width:0}',
  '.kbp2-nm{display:flex;align-items:baseline;justify-content:space-between;gap:10px;',
  ' font-size:13.5px;font-weight:500;min-width:0}',
  '.kbp2-lg .kbp2-nm{font-size:15px}',
  '.kbp2-lwrap{display:flex;align-items:center;gap:5px;min-width:0;overflow:hidden}',
  '.kbp2-l{color:var(--c);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.kbp2-r{color:var(--oc);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.kbp2-row{display:flex;align-items:center;gap:7px}',
  /* the icons hold NODE_STRIKE's own colour at a true neutral reading and
     mix toward --dim as a reading commits to the other pole, set per icon
     by poleDualBar's own inline style, never by a class here. */
  '.kbp2-ic{width:17px;height:17px;flex:0 0 auto;transition:color .2s var(--ease-move)}',
  '.kbp2-lg .kbp2-ic{width:21px;height:21px}',
  '.kbp2-bar{position:relative;flex:1 1 auto;height:20px;min-width:40px;border-radius:5px;',
  ' background:color-mix(in srgb,var(--ink) 8%,transparent);overflow:hidden}',
  '.kbp2-lg .kbp2-bar{height:25px}',
  '.kbp2-fl{position:absolute;right:50%;top:0;bottom:0;background:var(--c);',
  ' border-radius:5px 0 0 5px;display:flex;align-items:center;justify-content:flex-start;',
  ' padding-left:7px;min-width:0}',
  '.kbp2-fr{position:absolute;left:50%;top:0;bottom:0;background:var(--oc);',
  ' border-radius:0 5px 5px 0;display:flex;align-items:center;justify-content:flex-end;',
  ' padding-right:7px;min-width:0}',
  /* var(--bg) as the mark on a seat-coloured fill is the same convention
     practitioner.js's own day cells use (.pr-day.st-completed). */
  '.kbp2-fl b,.kbp2-fr b{font-family:var(--num);font-size:11px;font-weight:600;color:var(--bg);',
  ' font-variant-numeric:tabular-nums;white-space:nowrap}',
  '.kbp2-lg .kbp2-fl b,.kbp2-lg .kbp2-fr b{font-size:12px}',
  '.kbp2-ctr{position:absolute;left:50%;top:0;bottom:0;width:1px;margin-left:-.5px;',
  ' background:color-mix(in srgb,var(--ink) 22%,transparent);z-index:2}',
  '.kbp-dr{display:flex;flex-direction:column;margin:12px 0 16px}'
 ].join('\n');
 document.head.appendChild(st);}
/* the same pair at the head of the address drill, both sides written out,
   the big variant of the same bar the deck row uses. */
function poleDrillHead(n){
 var c=CHILD.filter(function(x){return x.nm===n.cf;})[0];
 if(!c)return '';
 kbpCss();
 var oc=seatCol('Heart'), col=seatCol(n.b);
 return '<div class="kbp-dr" style="--c:'+col+';--oc:'+oc+'">'
  +poleDualBar(n.k, c.opp, kbPct(n.held), kbPct(n.rep), col, oc, c.ic, true)
  +'</div>';}
/* ============================================================
   THE ANSWER OPENS WHERE THE PERSON IS LOOKING. 5 November, his words: "I
   can't click on anything and have it open up and show me what these things
   mean", and on 18 October, "nothing has knowledge... somewhere in the
   process, we lost our text."

   The text was never lost. Every row on this page opens a drill, a drill is
   written into #rdrill, and #rdrill lives in the right column, which round
   RB ruled shut on this page (railKey, rcolk, in ui/ui.js) so that all the
   content is in the centre. So the answer was written, whole, into a column
   nobody could see. Measured on main at 15f6952b with Ana loaded, a real
   click on All Is One, on Unity and on Crown: the book's text was in the
   panel every time and the panel measured 0 by 0 at 1600 and at 390. The
   functional gate counted the panel's text and not whether it was on the
   screen, so it read green the whole time. The same cause was found on 19
   October (Reboot-OS 5256cce7) and that fix was never merged here.

   So a press on this page lifts the panel itself into a layer of its own
   over the centre at 1600, and up from the bottom at 390. The column's own
   shut state is not touched: it is his ruling. It is the same node, so every
   drill that wires itself after writing still finds its controls, and the
   delegated handlers are bound on the document, so an address row inside a
   saboteur's answer still opens that address, in the answer. Closing, any of
   the ways a drill closes, hands the node back to where it came from.

   Not the shared #sheet the 19 October fix borrowed: account, the ritual,
   sound and the value check all write that sheet's markup whole, and lending
   it out meant teaching sheetOpen and sheetShut about this page.

   ONLY ON THIS PAGE. mapshelf.js opens a mask through kbOpen from the Body
   page, where the answer belongs in the rail as it always has, so the layer
   is taken only while Knowledge is the tab. And it is handed back on the way
   off the tab (setTab, ui/panels.js), and by rdOpen if anything ever opens a
   drill elsewhere while the node is still lent out.
   ============================================================ */
var KB_HOME=null, KB_FROM=null;
function kbAnsOn(){return !!KB_HOME;}
function kbAnsLayer(){
 var l=document.getElementById('kbans'); if(l)return l;
 l=document.createElement('div'); l.id='kbans'; l.className='kbans'; l.hidden=true;
 l.setAttribute('role','dialog'); l.setAttribute('aria-modal','true');
 l.setAttribute('aria-label','What this means');
 l.innerHTML='<div class="kbans-card" id="kbans-card"></div>';
 /* the ground around the answer closes it, as every sheet here does */
 l.addEventListener('click',function(e){if(e.target===l)rdClose();});
 document.body.appendChild(l);
 return l;}
function kbAnsTake(){
 if(typeof TAB==='undefined'||S.tab!==TAB.KNOW)return false;
 var d=document.getElementById('rdrill'); if(!d)return false;
 var l=kbAnsLayer(), c=document.getElementById('kbans-card');
 kbAnsCss();
 if(!KB_HOME){KB_HOME={p:d.parentNode,n:d.nextSibling}; c.appendChild(d);}
 l.hidden=false;
 return true;}
function kbAnsHome(){
 if(!KB_HOME)return;
 var h=KB_HOME, d=document.getElementById('rdrill'), l=document.getElementById('kbans');
 KB_HOME=null;
 if(d&&h.p)h.p.insertBefore(d,(h.n&&h.n.parentNode===h.p)?h.n:null);
 if(l)l.hidden=true;
 /* the press that opened it gets the focus back, so a keyboard is where it was */
 var f=KB_FROM; KB_FROM=null;
 if(f&&f.isConnected&&f.focus){try{f.focus({preventScroll:true});}catch(e){f.focus();}}}
function kbAnsCss(){
 if(document.getElementById('kbans-css'))return;
 var st=document.createElement('style'); st.id='kbans-css';
 st.textContent=[
  /* the same ground the product's sheet lays over a page, .sheet in head.html */
  '.kbans{position:fixed;inset:0;z-index:70;background:rgba(6,8,11,.62);',
  ' display:flex;align-items:center;justify-content:center;padding:24px}',
  '.kbans[hidden]{display:none}',
  'body:not(.tab-know) .kbans{display:none}',
  '.kbans-card{width:min(680px,100%);max-height:100%;overflow-y:auto;border-radius:var(--r);',
  ' box-shadow:0 18px 60px rgba(0,0,0,.5)}',
  /* the drill's own card is the box, so it is not boxed twice */
  '.kbans .rd-card{background:var(--panel);margin:0}',
  '@media (max-width:720px){.kbans{align-items:flex-end;padding:0}',
  ' .kbans-card{width:100%;max-height:86vh;border-radius:var(--r) var(--r) 0 0}',
  ' .kbans .rd-card{border-radius:var(--r) var(--r) 0 0}}'
 ].join('\n');
 document.head.appendChild(st);}

/* Plain names for the registry's record types. The registry's own type,
   status, evidence and reference tokens are research data and never print
   on a surface: the 27 November unpack every symbol ruling. */
var KB_PSY_TYPE={psychological_root:'Root',behavioral_domain:'Domain',
 archetype_candidate:'Archetype',conscious_domain:'Conscious domain',
 conscious_figure_mapping:'Figure',mapping_record:'Mapping',
 blueprint_domain_slot:'Blueprint position',canonical_domain_candidate:'Domain',
 v341_domain_candidate:'Domain',related_consciousness_candidate:'Related concept',
 blueprint_model:'Blueprint',consciousness_category:'Category'};
function kbPsyType(t){return KB_PSY_TYPE[t]||'Record';}
/* The deep records are a snapshot of another build and still say Controller,
   S02's name until 18 October. Read on a screen it is the Micromanager. */
function kbPsyNow(s){return String(s==null?'':s).replace(/\bController\b/g,'Micromanager');}
/* a family that is a dotted or underscored token is a registry path, not a name */
function kbPsyFam(f){f=String(f||'');return /^[\w.]+$/.test(f)&&/[_.]/.test(f)?'':f;}
/* One Deep Psyche record, with its connected records to follow. */
function kbPsycheDrill(d){
 if(!d||typeof DEEP_PSYCHE==='undefined')return;
 var lookup={};
 DEEP_PSYCHE.records.forEach(function(r){lookup[r.id]=r;});
 var detail=kbPsyNow(d.description||d.body)+
  (d.clear?' / Clear: '+d.clear:'')+
  (d.distorted?' / Distorted: '+d.distorted:'');
 /* the parent and children a ruling placed (parentId), then the linked
    records, each name once: two candidate lists repeat the same domains */
 var kin=[];
 if(d.parentId)kin.push(d.parentId);
 DEEP_PSYCHE.records.forEach(function(r){if(r.parentId===d.id)kin.push(r.id);});
 var seenName={};
 var relationButtons=kin.concat(d.linkedIds||[]).map(function(id){
  var other=lookup[id]; if(!other||other.displaySlotOnly||other.id===d.id)return '';
  var nk=String(other.name).trim().toLowerCase(); if(seenName[nk])return ''; seenName[nk]=1;
  return '<button type="button" class="btn" data-dp-link="'+esc(other.id)+'">'
    +esc(kbPsyNow(other.name))+' <span class="ad-sub">'+esc(kbPsyType(other.type))+'</span></button>';
 }).join('');
 var nativeButtons=(typeof kbRowsOf==='function'?(d.nativeNavigationCandidates||[]).map(function(ref,i){
  var matches=kbRowsOf(ref.kind).filter(function(x){
   return String(x.t||'').trim().toLowerCase()===String(ref.targetName||ref.name||'').trim().toLowerCase();
  });
  if(matches.length!==1)return '<div class="ad-sub" data-dp-unresolved="'+esc(d.id)+'" data-dp-native-index="'+i+'">'
   +esc(kbPsyNow(ref.name))+'</div>';
  return '<button type="button" class="btn" data-dp-native="'+esc(d.id)+'" data-dp-native-index="'+i+'">'
   +esc(kbPsyNow(ref.name))+(ref.targetName&&ref.targetName!==kbPsyNow(ref.name)?' → '+esc(ref.targetName):'')+'</button>';
 }):[]).join('');
 var fam=kbPsyFam(d.family);
 rdShell('<div class="pm-eye">Deep Psyche / '+esc(kbPsyType(d.type))+'</div>'
  +'<div class="ad-nm">'+esc(d.displaySlotOnly?kbPsyType(d.type):kbPsyNow(d.name))+'</div>'
  +(fam?'<div class="ad-sub">'+esc(fam)+'</div>':'')
  +(detail?'<p class="ad-p">'+esc(detail)+'</p>':'')
  +(relationButtons?'<div class="pm-eye">Connected records</div>'+relationButtons:'')
  +(nativeButtons?'<div class="pm-eye">In the instrument</div>'+nativeButtons:''));
}
/* A connected Deep Psyche record opens the same source-backed drill. */
addEventListener('click',function(e){
 var el=e.target&&e.target.closest?e.target.closest('[data-dp-link]'):null;
 if(!el||typeof DEEP_PSYCHE==='undefined')return;
 var id=el.getAttribute('data-dp-link');
 var item=DEEP_PSYCHE.records.filter(function(r){return r.id===id;})[0];
 if(item)kbOpen({k:'psyche',o:item});
});
/* Exact-label navigation into the native app records. */
addEventListener('click',function(e){
 var el=e.target&&e.target.closest?e.target.closest('[data-dp-native]'):null;
 if(!el||typeof DEEP_PSYCHE==='undefined'||typeof kbRowsOf!=='function')return;
 var record=DEEP_PSYCHE.records.filter(function(r){return r.id===el.getAttribute('data-dp-native');})[0];
 var rawIndex=el.getAttribute('data-dp-native-index');
 if(!record||typeof rawIndex!=='string'||! /^(0|[1-9][0-9]*)$/.test(rawIndex))return;
 var index=Number(rawIndex);
 if(!Number.isSafeInteger(index))return;
 var ref=(record.nativeNavigationCandidates||[])[index];if(!ref)return;
 var targets=kbRowsOf(ref.kind).filter(function(x){
  return String(x.t||'').trim().toLowerCase()===String(ref.targetName||ref.name||'').trim().toLowerCase();
 });
 if(targets.length===1)kbOpen(targets[0]);
});
/* one row, one door. every kind routes to the drill that already exists for it. */
function kbOpen(x){
 if(!x)return;
 var took=kbAnsTake();
 if(took&&!KB_FROM){var a=document.activeElement; KB_FROM=(a&&a!==document.body)?a:null;}
 kbOpenIn(x);
 var d=document.getElementById('rdrill');
 if(!took)return;
 /* a row that opened nothing leaves no empty layer over the page */
 if(!d||!d.innerHTML||d.style.display==='none'){kbAnsHome(); return;}
 var b=document.getElementById('rdback'); if(b){try{b.focus({preventScroll:true});}catch(e){b.focus();}}
 var c=document.getElementById('kbans-card'); if(c)c.scrollTop=0;}
function kbOpenIn(x){
 S.pin=null; ANA_PICK=null;
 if(x.k==='node'){runNodeDrill(x.o); render(); return;}
 if(x.k==='law'){runLawDrill(x.o); render(); return;}
 if(x.k==='gate'){runGatesDrill(x.o.k); render(); return;}
 if(x.k==='fetter'){runFetterDrill(x.o); return;}
 if(x.k==='sab'){
  var r=computeSeen(), live=r.sabs.filter(function(s){return s.nm===x.o.nm;})[0];
  if(live){S.pin=live; runDrill(live); render(); return;}
  runSabDrill(x.o); return;}
 if(x.k==='hcx'){
  var rh=computeSeen(), on=rh.hys.filter(function(h){return h.nm===x.o.nm&&!h.over;})[0];
  if(on){S.pin=on; runDrill(on); render(); return;}
  runHcxDrill(x.o); return;}
 /* a complex has no live match to check for: compute()'s own cx nodes are
    named by their two saboteurs joined, never by one of these 23 canon
    names (the comment above CXROSTER/CXCARD's own deck says why), so there
    is no "on" branch here the way sab and hcx both have one. Always the
    catalog card. */
 if(x.k==='cx'){runCxDrill(x.o); return;}
 /* the real definition, pulled from the book's own Harmonic Table entry for
    this law. Where that extraction found no safe match (E43, Responsibility,
    folded into Ownership/E40 in the current build) it fell back to the
    chapter pointer, and the drill printed "Chapter 19" under "What it is",
    which answers the question with a page number. A law with no text on
    file says so now, the house wording for a missing record.

    A universal law on the spirit axis is one of the 21 Laws of Moral
    Integrity by name, so it opens that law's card, which carries the same
    text and the person's own reading: one law, one card, whichever deck the
    press came from. */
 if(x.k==='harm'){
  var sl=(x.o.a==='spirit')?kbFind(SI,x.o.t):null;
  if(sl){runLawDrill(sl); render(); return;}
  runKbDrill('Harmonic element '+x.o.c, x.o.t, HARM_AX[x.o.a]||x.o.a, x.o.d||KB_NOTE); return;}
 if(x.k==='cq'){runCoreDrill(); return;}
 if(x.k==='gloss'){runKbDrill('Glossary', x.o.t, '', x.o.d); return;}
 if(x.k==='dom'){runDomDrill(x.o); return;}
 if(x.k==='psyche'){kbPsycheDrill(x.o);return;}
 /* the archetype and the mask drills live in drills.js now, because the
    Field opens them too and one thing has one wording */
 if(x.k==='arch'){runArchDrill(x.o); return;}
 if(x.k==='mask'){runMaskDrill(x.o); return;}
 if(x.k==='seat'){runSeatDrill(x.o); return;}
 if(x.k==='card'){runCardDrill(x.o); return;}
 if(x.k==='axcard'){runAxCardDrill(x.o); return;}
 if(x.k==='band'){runKbDrill('Intensity band '+x.o.lo+' to '+x.o.hi, x.o.nm,
   'why the band exists', 'To '+x.o.why+'. The language at this depth: '
   +x.o.w.join(', ')+'.');
  /* "A card cannot open here" printed on all five bands, and cards.js says it
     is true only at the bottom one. "The curve is pacing, not decoration" was
     the team defending its own design to a person who did not ask. */
  return;}
 if(x.k==='kind'){runKbDrill('Pattern kind', x.o.nm, 'examples',
   x.o.ex.join(', ')+'.'); return;}
 if(x.k==='pole'){runKbDrill(x.o.ch+', '+x.o.ans, x.o.nm, 'the polarity of '+x.o.of,
   'Themes: '+x.o.th.join(', ')+'. Held in the '+x.o.body.join(', ')+'. The energy is '
   +x.o.en+'. '+C3_BILATERAL); return;}}

/* a printed card, whole: both poles, every line paired to its truth. */
function runCardDrill(c){
 var h='<div class="pm-eye">Release protocol No.'+esc(c.no)+'</div>'
  +'<div class="ad-nm">'+esc(c.nm)+'</div>'
  +'<div class="ad-sub">'+esc(c.dom)+'</div>'
  /* a pronoun with nothing to point back to, over a seat and a nerve. His, GX:
     "where it sits, crown, third eye, throat... I don't understand the screen." */
  +'<div class="pm-eye">In the body</div>'
  +'<p class="ad-p">'+esc(c.seat)+'. '+esc(c.nrv)+'.</p>'
  +'<p class="ad-p">'+esc(c.lad.join(' to '))+'.</p>'
  +'<div class="pm-eye">How to read it</div>'
  +'<p class="ad-p">'+esc(CARD_OPEN)+'</p>';
 C3_POLE.forEach(function(p){
  var side=c[p.k];
  h+='<div class="pm-eye">'+esc(p.ch)+', '+esc(p.ans)+'</div>';
  side.rel.forEach(function(r,i){
   h+='<div class="kb-pair"><p class="kb-rel">'+esc(C3_STEM+r+'.')+'</p>'
    +'<p class="kb-tru">'+esc(C3_TRUTH+side.tru[i]+'.')+'</p></div>';});});
 h+='<p class="ad-p">'+esc(CARD_SHUT)+'</p>';
 rdShell(h);}

/* one axis card: the track the pattern speaks, the release, the install. */
function runAxCardDrill(c){
 /* a card Source AI composed (c.ai, engine/data/cards.js) wears the one mark
    and the src-ai treatment on every line it wrote, never the icon alone,
    the 15 November ruling */
 var ai=!!c.ai&&typeof srcMark==='function';
 /* each composed line through the one door as a card, Stage 5; a held one
    is not drawn */
 var said=function(cls,t,st){if(ai&&!srcLineOk(t,{kind:'card'}))return '';
  return '<p class="'+cls+(ai?' src-ai':'')+'"'+(st?' style="'+st+'"':'')+'>'
   +(ai?srcMark(AXC_AI_TIP):'')+esc(t)+'</p>';};
 /* a sentence, not a name, so it keeps sentence case. See the label gate. */
 var h='<div class="pm-eye plain">Letting go card, axis '+esc(c.num)+'</div>'
  +'<div class="ad-nm">'+esc(c.ax||c.un)+'</div>'
  +'<div class="ad-sub">toward '+esc(c.cop)+'. '+esc(c.addr)+'</div>'
  /* an Unmatched block stood here: the engine explaining how it filed a card.
     Nothing a person can do with it, so it is gone. The name line above already
     carries the card's own name when there is no axis to name. */
  +'<div class="pm-eye">What the pattern says</div>'
  +said('kb-rel',c.track,'font-style:italic')
  +'<div class="pm-eye">Release</div>'
  +said('kb-rel',axLine(c.ax||c.un))
  +'<div class="pm-eye">Install</div>'
  +said('kb-tru',c.inst)
  +'<div class="pm-eye">How it is run</div>'
  +CARD_STEP.map(function(t,i){return '<p class="ad-p"><b>'+(i+1)+'.</b> '+esc(t)+'</p>';}).join('');
 rdShell(h);}
