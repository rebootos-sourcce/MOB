
/* ============================================================
   THE WISDOM SCHOOL. Everything the instrument knows, in one
   place, searchable, and every row a door to the same drill the
   wheel opens. Nothing here is a second copy of the data: it
   reads the engine tables directly, so the wisdom school and
   the reading can never disagree.

   Named the wisdom school on 18 November, his words: "Change the
   words knowledge base to wisdom school." The name a person reads
   moved and nothing else did: this file, the kb prefix, KB_Q,
   #know and TAB.KNOW keep their spelling because they are
   identity, and a comment here that says Knowledge means this
   page.

   The Letting Go Deck sits underneath it. The book specifies it
   as a playing card deck whose suits are the seats and whose
   ranks are intensity. It deals from the person's own held
   addresses, so a card is a thing they are actually carrying.
   ============================================================ */
/* OPENS ON THE CROWN, round RB. His words: "The embodied knowledge base, I
   want the design to take its cue from the intake page... crown, third eye,
   throat, heart, solar, sacral, root. Let's design it around that. That way,
   all the content is in the center column." So the codex is read by seat, in
   the Intake page's own order, crown down to root, and KB_SEAT is the seat
   that is open. KB_SEC is now a second way in, by kind: 'all' while a seat is
   being read, or one deck's key, which then shows that deck across all seven
   seats in the same order. Exactly one of the two is pressed at a time, so the
   page always says where a person is. It opened on the universal laws before
   (KT); a seat's own page still lists the universal laws first. */
var KB_Q='', KB_SEC='all', KB_SEAT='Crown';
/* the seat order, the Intake page's, read from it where it is loaded */
function kbSeatOrder(){
 return (typeof IQ_SEATS!=='undefined')?IQ_SEATS:['Crown','3rd Eye','Throat','Heart','Solar','Sacral','Root'];}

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
    out.push(kbRow('psyche',item.name,kbPsyType(item.type),null,null,null,item));});}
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

/* whether nothing has been read, asked once and never typed */
function kbUnread(){return unreadNow();}
/* what each deck's percent is a percent of. One line per family, and where a
   family has no honest percent for some of its rows the line says so rather
   than leaving a person to assume the blanks are zeroes. */
const KB_OF={
 addr:'',
 fetter:'of the axis held',
 sab:'of the pattern at full weight',
 hcx:'of the pattern at full weight',
 cx:'',
 law:'of the law kept, where high is the law holding',
 mask:'of the mask at full weight',
 dom:'of your strongest blueprint lobe',
 arch:'of your strongest archetype',
 gate:'of every Law of Action read in your story',
 seat:'of the point’s addresses carrying charge',
 card:'of the axis the card releases, where the card names one',
 harm:'of the law kept, where the intake scores it',
 gloss:'',psyche:''};


function kbMatch(row,q){
 if(!q)return true;
 return (row.t+' '+row.s).toLowerCase().indexOf(q)>=0;}

/* EVERY KIND, because a miss here prints the raw key. A search across the
   decks was labelling results axcard, band, kind and pole, which are variable
   names and not words the product uses anywhere a person can see. node reads
   Fetter and fetter reads Child emotion, which is the rename: the keys are
   identity and the labels are what a person sees. */
const KB_KIND={node:'Fetter',fetter:'Child emotion',sab:'Saboteur',hcx:'Hyper complex',
 cx:'Complex',
 law:'Law of Moral Integrity',dom:'Domain',arch:'Archetype',gate:'Law of Action',
 harm:'Universal law',gloss:'Term',seat:'Point',mask:'Mask',psyche:'Deep Psyche',card:'Card',
 axcard:'Card',band:'Band',kind:'Pattern',pole:'Pole',cq:'Formula'};

/* in order is the default, because he ruled that the universal laws go in
   order and a deck that reorders itself per person has no stable answer to
   "where is Fear". By weight is one press away, because the squint test only
   passes when the heaviest thing is first. */
var KB_SORT='order';

/* WHAT A ROW SAYS UNDER ITS NAME ON A SEAT'S PAGE, round RB. The rule from
   the decks holds: the fourth thing is never the heading said again. On a
   page that is already a seat, a row whose family is that seat would print
   the seat's name on every line, so each kind says the fact it has that the
   seat cannot: an address its nerve, a child emotion where it is felt, an
   archetype and a mask what they do, a universal law its family. */
function kbSubIn(x){
 var o=x.o||{};
 if(x.k==='node')return o.n||x.s;
 if(x.k==='fetter')return o.loc||'';
 if(x.k==='arch')return o.v||'';
 if(x.k==='mask')return o.v||'';
 if(x.k==='harm')return x.fam||'';
 if(x.k==='law')return '';
 if(x.k==='hcx')return '';
 if(x.k==='card')return o.dom||x.s;
 return x.s;}
/* one row, the markup it always had, so the drills and the gates read it as
   before. i is its place in the list the click handler holds. */
function kbRowHtml(x,i,sub){
 var seat=BANDS.indexOf(x.seat)>=0?x.seat:'Heart';
 var c=x.col||seatCol(seat);
 /* THE FIGURE TAKES THE INK COLOUR AND NOT THE SEAT'S. Measured against its
    own ground: Root is 4.17 to 1 on the panel a row stands on when pointed
    at, under the 4.5 a number needs. The ring already carries the seat. */
 var cls=x.p==null?' off':(x.p?'':' z');
 if(x.k==='node')return kbPoleRow(x,i,seat,c,sub);
 /* THE FORMULA ROW NAMES ITS OWN KIND. kbFormulaRow is shown beside the law
    and harm decks (kbRender's showCq), not filed in either, so a reader
    counting what each deck's own cards carry (tests/functional.js, "every
    card wears a mark") must be able to tell this one row apart from the 21
    or 76 it stands beside without guessing by position. data-kbk carries x.k
    for exactly that, present on every row, read only where a caller needs
    to exclude this one kind rather than count it as a member of the page
    it appears on. */
 return '<button type="button" class="kb-row" data-kbi="'+i+'" data-kbk="'+esc(x.k)+'" style="--c:'+c+'">'
  +crBadge(seat, x.p||0, {size:'md', bare:true, color:c,
     glyph:glyphPath(x.ic), title:x.t+(x.p?' · '+x.p+'%':'')})
  +'<span class="kb-rt"><span class="kb-rn">'+esc(x.t)+'</span>'
  +(sub?'<span class="kb-rs">'+esc(sub)+'</span>':'')+'</span>'
  +'<span class="kb-rv'+cls+'">'+(x.p?x.p+'%':'–')+'</span>'
  +'</button>';}
/* THE SEAT'S RING ON ITS TILE. One arc, the share of the seat's addresses
   carrying charge, which is the stack row's own figure, around the seat's
   mark. No number on the tile: the figure is on the stack row inside. */
function kbSeatRing(b,pct){
 var r=22, C=2*Math.PI*r, f=Math.max(0,Math.min(100,pct||0))/100, col=seatCol(b);
 return '<span class="kbs-rg"><svg viewBox="0 0 56 56" aria-hidden="true">'
  +'<circle cx="28" cy="28" r="'+r+'" fill="none" stroke="rgba(128,128,128,.22)" stroke-width="4"/>'
  +(f>0?'<circle cx="28" cy="28" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="4" stroke-linecap="round" '
   +'stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-f)).toFixed(1)+'" transform="rotate(-90 28 28)"/>':'')
  +'<svg x="16" y="16" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="'+col+'" stroke-width="1.7" '
  +'stroke-linecap="round" stroke-linejoin="round">'+(SEATGLYPH[b]||SEATGLYPH._)+'</svg></svg></span>';}
/* the line under a seat's name, the Intake page's own, so a seat is
   described one way across the product */
function kbSeatLine(b){
 return (typeof IQ_SEATLINE!=='undefined'&&IQ_SEATLINE[b])||'';}
/* the deck a row came from, by its kind. Four kinds share the cards deck. */
function kbDeckOf(x){
 return ({node:'addr',fetter:'fetter',sab:'sab',hcx:'hcx',cx:'cx',law:'law',mask:'mask',dom:'dom',arch:'arch',
  gate:'gate',seat:'seat',card:'card',axcard:'card',band:'card',kind:'card',pole:'card',harm:'harm'})[x.k]||x.k;}
/* THE COHERENCE FORMULA COMES BEFORE THE LAWS. His words, 18 October: "the
   coherence formula should be before the universal laws." It was nowhere on
   this page. The two universal laws named Coherence sit at the end of the
   seventy six, and both describe the formula retired on 25 September
   (BIBLE.md 2, intention times integrity over resistance), so neither could
   stand in for it.

   The formula stated here is the ruled one and it is read off the engine,
   never typed: SI's own length, each law nought to ten, added up, out of ten
   for each, which is cqSum in engine/compute.js. Pressed, it opens the core
   drill, the one the Field's CQ key opens, so there is one card and one
   wording for what CQ is. It belongs to no one seat, since the laws it adds
   are seated across all seven, so it is one row above the seat's panel and
   never a deck: a chip counting it would be a figure nobody asked for. Its
   figure waits until a law is answered, because before that it is a zero
   and not a reading. */
/* NO FRACTIONS, 18 November (NO-FRACTIONS-AUDIT.md, finding S05): "out of
   210" named the formula's own denominator, which read as a fraction once
   joined to the figure Pressed opens (CQ, already a percent). The row says
   the formula is read as a percent now and drops the number it is read
   against; the figure itself is unchanged. */
function kbFormulaRow(){
 var r=compute(), n=SI.length;
 var row=kbRow('cq','The coherence formula',
  n+' laws, each 0 to 10, added up and read as a percent of the most they can hold','Crown',
  (!kbUnread()&&r.answered)?pct('cq',r.CQ):null,'M18 5H6l6 7-6 7h12',{},'var(--accent)');
 row.seats=[];
 return row;}
/* a seat's page lists the seat itself first, then the decks in KB_SECS order */
function kbDeckOrder(){
 return [['seat','The stack']].concat(KB_SECS.filter(function(d){return d[0]!=='seat';}));}

function kbRender(){
 /* #knowbody, not #know. #know is the tab host and it also carries the folded
    games surface, which this function would otherwise overwrite. */
 var host=document.getElementById('knowbody'); if(!host)return;
 /* the seat tile and the seat panel are the Intake page's own, and its sheet
    is injected when that page first draws, so it is asked for here too */
 if(typeof iqArtCss==='function')iqArtCss();
 var q=KB_Q.trim().toLowerCase(), SEATS=kbSeatOrder();
 if(SEATS.indexOf(KB_SEAT)<0)KB_SEAT=SEATS[0];
 var deck=(KB_SEC&&KB_SEC!=='all')?KB_SEC:null;
 /* each deck is built once per paint and read from here after, because the
    page asks for every deck several times over and each build reads the field */
 var MEMO={}, rowsOf=function(k){
  if(k==='all'){if(!MEMO.all){var all=[];KB_SECS.forEach(function(x){all=all.concat(rowsOf(x[0]));});MEMO.all=all;}return MEMO.all;}
  return MEMO[k]||(MEMO[k]=kbRows(k));};
 var bySeat=!deck&&!q;
 var pool=rowsOf(deck||'all').filter(function(x){return kbMatch(x,q);});
 if(KB_SORT==='weight') pool=pool.slice().sort(function(a,b){
  return (b.p==null?-1:b.p)-(a.p==null?-1:a.p);});
 /* the count across every deck, so search says what it found everywhere */
 var total=0, per={};
 KB_SECS.forEach(function(s){
  var n=rowsOf(s[0]).filter(function(x){return kbMatch(x,q);}).length;
  per[s[0]]=n; total+=n;});
 /* and the glossary, which is not a deck and answers above the rows */
 var gl=q?rowsOf('gloss').filter(function(x){return kbMatch(x,q);}):[];
 /* the 96-pattern shelf, the same way: not a deck, answers only a search
    that already names one. See kbRowsOf's own note on the pick this is
    built from. */
 var pt96=q?rowsOf('pattern96').filter(function(x){return kbMatch(x,q);}):[];
 /* the formula leads wherever laws are listed: every seat's page carries some,
    the two law decks are nothing else, and a search shows it, and counts it,
    when it matches */
 var cqRow=kbFormulaRow();
 var showCq=q?kbMatch(cqRow,q):(bySeat||deck==='harm'||deck==='law');
 if(q&&showCq)total++;
 var share={};
 rowsOf('seat').forEach(function(x){share[x.t]=x.p||0;});

 /* THE HEADER. What is open, said once: a seat's name and the Intake page's
    line for it, or a deck's name and what its percent is of, or a search. */
/* on a seat's page the panel under the map already names the seat and its
    line, so the header names the page and not the seat a second time */
 /* THREE CUTS, 5 November, his red ink on the live page: the eyebrow "The
    codex" over the title, the seat page's line "Crown down to root, the order
    the Intake page reads in", and "codex" in the search field. The eyebrow
    named the page a second time over a title that already names it, and the
    line described the tiles' order to a person looking at the tiles. A deck's
    own line stays: it says what that deck's percent is a percent of, which
    nothing else on the screen says. */
 var title=q?'Search':deck?kbSecName(deck):'The seven assemblage points';
 var scale=(!q&&deck&&KB_OF[deck]&&!kbUnread())?'The percent is '+KB_OF[deck]+'.':'';
 var h='<div class="kb-top kbs">'
  +'<div class="kb-hdr">'
  +'<h2 class="kb-h">'+esc(title)+'</h2>'
  +(scale?'<span class="kb-scale">'+esc(scale)+'</span>':'')+'</div>'
  +'<div class="kb-bar">'
  +'<input type="search" id="kbq" class="kb-q" placeholder="Search" '
  +'value="'+esc(KB_Q)+'" aria-label="Search the knowledge base">'
  +(q?'<span class="kb-found">'+total+' match'+(total===1?'':'es')+'</span>':'')
  +'<span class="kb-sw" role="group" aria-label="Order">'
  +'<button type="button" class="kb-swb'+(KB_SORT==='order'?' on':'')+'" data-kbs="order"'
  +' aria-pressed="'+(KB_SORT==='order')+'">In order</button>'
  +'<button type="button" class="kb-swb'+(KB_SORT==='weight'?' on':'')+'" data-kbs="weight"'
  +' aria-pressed="'+(KB_SORT==='weight')+'">By weight</button></span></div>'
  /* THE SEVEN SEATS, CROWN DOWN TO ROOT. The Intake page's map, the same
     tile and the same order, so the two pages read as one instrument. */
  +'<div class="iqa-map kbs-map" role="group" aria-label="The seven assemblage points">'
  +SEATS.map(function(b){var on=bySeat&&KB_SEAT===b;
    return '<button type="button" class="iqa-tile kbs-tile" data-kbseat="'+esc(b)+'" data-st="'+(share[b]?2:0)+'" '
     +'aria-pressed="'+on+'" aria-label="'+esc(b+', '+kbSeatLine(b))+'" style="--c:'+seatCol(b)+'">'
     +kbSeatRing(b,share[b])+'<span class="iqa-tn">'+esc(b)+'</span></button>';}).join('')
  +'</div>'
  /* AND BY KIND, the second way in. A kind shows across all seven seats, in
     the same order, so nothing moves out of the seat layout to be found. */
  +'<div class="kb-strip" role="tablist" aria-label="By kind">'+KB_SECS.map(function(s){
    return '<button type="button" role="tab" class="kb-t'+(deck===s[0]?' on':'')+'" data-kb="'+s[0]+'" '
     +'aria-selected="'+(deck===s[0])+'">'+s[1]+' <b>'+(q?per[s[0]]:rowsOf(s[0]).length)+'</b></button>';}).join('')
  +'</div></div>';

 /* THE GLOSSARY ANSWERS FIRST AND ANSWERS ONCE. */
 if(gl.length){
  h+='<div class="kb-gloss">';
  gl.slice(0,4).forEach(function(g){
   h+='<div class="kb-g"><div class="kb-gt">'+esc(g.t)+'</div>'
    +'<p class="kb-gd">'+esc(g.o.d)+'</p></div>';});
  h+='</div>';}
 /* THE 96-PATTERN SHELF ANSWERS THE SAME WAY, its own card so it never
    reads as the glossary's own one-line definitions: a family pattern
    carries a mechanic and a protective move, not a definition, and
    every card says once, in its own words, what the data's own
    scientificStatus field already states on every row: a catalog entry
    informed by research, never a measurement of the person searching. */
 if(pt96.length){
  h+='<div class="kb-gloss kb-pat96">';
  pt96.slice(0,3).forEach(function(x){
   var p=x.o;
   h+='<div class="kb-g"><div class="kb-gt">'+esc(p.name)+'<span class="kb-pat96-tag">family pattern</span></div>'
    +'<p class="kb-gd">'+esc(p.functionalDefinition||'')+'</p>'
    +(p.protectiveCountermechanism?'<p class="kb-gd kb-pat96-pm"><b>A protective move:</b> '+esc(p.protectiveCountermechanism)+'</p>':'')
    +'<p class="kb-pat96-note">A named loop a family can repeat, from a reference shelf: '
    +'a design category informed by research, not a diagnosis, and not a reading of you or anyone in your story.</p>'
    +'</div>';});
  h+='</div>';}

 /* every row on the page, in the order drawn, so a press finds its row */
 var shown=[];
 function grid(rows,isPole){
  if(!rows.length)return '';
  return '<div class="kb-rg'+(isPole?' kbp-g':'')+'">'+rows.map(function(x){
   var i=shown.length; shown.push(x);
   var sub=kbSubIn(x);
   /* a search crosses kinds, so a row says which kind it is */
   if(q)sub=(KB_KIND[x.k]||x.k)+(sub?' · '+sub:'');
   return kbRowHtml(x,i,sub);}).join('')+'</div>';}
 /* rows deck by deck, each under its deck's name */
 function byDeck(rows){
  var o='';
  /* A LAW IS LISTED ONCE ON A PAGE. The twenty one moral integrity laws are
     also universal laws in the book's own list, so a seat's page printed
     Unity twice, a screen apart. Where both decks are on the page the law
     stands under the Laws of Moral Integrity, the deck the intake scores, and the
     universal laws list keeps the ones that are only its own. */
  if(rows.some(function(x){return x.k==='law';}))
   rows=rows.filter(function(x){return !(x.k==='harm'&&x.axis==='spirit');});
  kbDeckOrder().forEach(function(d){
   var rs=rows.filter(function(x){return kbDeckOf(x)===d[0];});
   if(!rs.length)return;
   o+='<div class="kb-sec">'+esc(d[1])+'</div>'+grid(rs,d[0]==='addr');});
  return o;}
 function seatPanel(b,inner){
  return '<section class="iqa-pn kbs-pn" data-kbpn="'+esc(b)+'" style="--c:'+seatCol(b)+'">'
   +'<div class="iqa-ph"><span class="iqa-shn">'+esc(b)+'</span>'
   +'<span class="iqa-shl">'+esc(kbSeatLine(b))+'</span></div>'+inner+'</section>';}
 function across(inner){
  return '<section class="iqa-pn kbs-pn kbs-any" data-kbpn="any">'
   +'<div class="iqa-ph"><span class="iqa-shn">Across every point</span>'
   +'<span class="iqa-shl">held by no one point</span></div>'+inner+'</section>';}

 h+='<div class="kbs-body">';
 if(showCq){
  var ci=shown.length; shown.push(cqRow);
  h+='<section class="iqa-pn kbs-pn kbs-any kbs-cq" data-kbpn="cq">'
   +'<div class="iqa-ph"><span class="iqa-shn">Coherence</span>'
   +'<span class="iqa-shl">what the laws add up to</span></div>'
   +'<div class="kb-rg">'+kbRowHtml(cqRow,ci,q?KB_KIND.cq+' · '+cqRow.s:cqRow.s)+'</div></section>';}
 if(bySeat){
  /* ONE SEAT OPEN, everything filed under it, deck by deck. */
  var mine=pool.filter(function(x){return x.seats.indexOf(KB_SEAT)>=0;});
  h+=seatPanel(KB_SEAT,byDeck(mine));
  /* and what belongs to no seat, one press away and named, never dropped */
  var none=pool.filter(function(x){return !x.seats.length;});
  if(none.length)h+='<details class="kbs-fold"'+(KB_ANY?' open':'')+'><summary><span>Across every point</span>'
   +'<span class="kbs-fs">domains, bands, kinds and poles</span></summary>'
   +'<div class="kbs-fb">'+byDeck(none)+'</div></details>';
 }else{
  /* A KIND OR A SEARCH, laid out the same way: seat by seat, crown to root,
     and what belongs to no seat last. A mask worn over two seats is in both. */
  if(!pool.length&&!showCq)h+='<div class="rnone">Nothing here matches. The count beside each kind says where it is.</div>';
  SEATS.forEach(function(b){
   var rs=pool.filter(function(x){return x.seats.indexOf(b)>=0;});
   if(!rs.length)return;
   h+=seatPanel(b,deck?grid(rs,deck==='addr'):byDeck(rs));});
  var none2=pool.filter(function(x){return !x.seats.length;});
  if(none2.length)h+=across(deck?grid(none2,deck==='addr'):byDeck(none2));}
 h+='</div>';

 /* the deck sits under the base, because a card is the base at practice speed */
 h+='<div class="kb-deck"><div class="pm-eye">The Letting Go Deck</div>'
  /* HS sweep: two sentences on how the deck is built came before the count.
     The count, or the reason there is none, is the line. */
  +'<p class="kb-p">'
  +(deckSize()?'<b>'+deckSize()+'</b> cards in the deck.':'Nothing is held above the line yet, so the deck is empty.')+'</p>'
  +'<button class="btn pri" id="kbdeck"'+(deckSize()?'':' disabled')+'>Deal a card</button></div>';
 /* and the Let Go list's packs under it, the list's lines read and kept at
    a person's own pace, where the deck above is the person's own charge */
 h+=lgPacksHtml();

 /* THE TABLE LEADS THE DEFAULT VIEW, 21 November (ui/kbtable.js). Above the
    seven assemblage points and only when nothing narrows the page, so a deck
    or a search reads exactly as it did. A repaint is a fresh board: nothing
    is left open across one, because the open tile's markup has just gone. */
 if(bySeat){KBT.open=null; KBT.hover=null; kbtCss(); h=kbtHtml()+h;}
 kbpCss(); kbsCss();
 host.innerHTML=h;
 if(bySeat)kbtWire();
 var qi=document.getElementById('kbq');
 if(qi){qi.oninput=function(){KB_Q=qi.value; kbRender();
   var e=document.getElementById('kbq'); if(e){e.focus(); try{e.setSelectionRange(e.value.length,e.value.length);}catch(err){}}};}
 host.querySelectorAll('[data-kb]').forEach(function(el){el.onclick=function(){
  var k=el.getAttribute('data-kb');
  /* pressing the open kind again goes back to the seat it came from */
  KB_SEC=(KB_SEC===k)?'all':k; kbRender();};});
 host.querySelectorAll('[data-kbseat]').forEach(function(el){el.onclick=function(){
  KB_SEAT=el.getAttribute('data-kbseat'); KB_SEC='all'; KB_Q=''; kbRender();};});
 host.querySelectorAll('[data-kbs]').forEach(function(el){el.onclick=function(){
  KB_SORT=el.getAttribute('data-kbs'); kbRender();};});
 host.querySelectorAll('[data-kbi]').forEach(function(el){el.onclick=function(){
  kbOpen(shown[+el.getAttribute('data-kbi')]);};});
 var fd=host.querySelector('.kbs-fold');
 if(fd)fd.addEventListener('toggle',function(){KB_ANY=fd.open;});
 var dk=document.getElementById('kbdeck');
 if(dk)dk.onclick=function(){deckDeal();};
 lgPacksWire(host);}
/* whether the fold of what belongs to no seat was left open, kept through a
   repaint because the page is rewritten whole on every press */
var KB_ANY=false;
/* the seat page's own sheet, injected beside kbpCss for the same reason */
function kbsCss(){
 if(document.getElementById('kbs-css'))return;
 var st=document.createElement('style'); st.id='kbs-css';
 st.textContent=[
  '.kbs-map{margin:4px 0 2px}',
  '.kbs-tile{min-height:92px}',
  '.kbs-tile .kbs-rg{display:grid;place-items:center}',
  '.kbs-tile .kbs-rg>svg{display:block;width:56px;height:56px}',
  '.kbs-tile[aria-pressed="true"]{background:color-mix(in srgb,var(--c) 20%,var(--panel-2));box-shadow:inset 0 0 0 1.5px var(--c)}',
  '.kbs-tile[aria-pressed="true"] .iqa-tn{color:var(--ink)}',
  '.kbs-body{display:flex;flex-direction:column;gap:14px;margin-top:4px}',
  '.kbs-pn{padding:8px 16px 14px}',
  '.kbs-pn .kb-sec{color:color-mix(in srgb,var(--c) 58%,var(--dim))}',
  '.kbs-pn .iqa-ph+.kb-sec{padding-top:4px}',
  '.kbs-any{--c:var(--accent)}',
  /* the formula is one row, so it takes the line and not a third of it */
  '.kbs-body .kbs-cq .kb-rg{grid-template-columns:minmax(0,1fr)}',
  '.kbs-fold{border:1px solid var(--edge);border-radius:var(--r);background:var(--panel-2)}',
  '.kbs-fold>summary{display:flex;align-items:center;gap:10px;min-height:var(--tap);padding:10px 16px;cursor:pointer;',
  ' list-style:none;font-size:15px;font-weight:500;color:var(--ink)}',
  '.kbs-fold>summary::-webkit-details-marker{display:none}',
  '.kbs-fold>summary::before{content:"";flex:0 0 auto;width:7px;height:7px;border-right:1.6px solid var(--dim);',
  ' border-bottom:1.6px solid var(--dim);transform:rotate(-45deg);margin:0 4px 0 2px;transition:transform .15s}',
  '.kbs-fold[open]>summary::before{transform:rotate(45deg)}',
  '.kbs-fs{font-size:13px;font-weight:400;color:var(--dim)}',
  '.kbs-fb{padding:0 16px 14px}',
  /* a track that can shrink below its longest line, or a nerve's long name
     pushes the figure off the panel's edge on a phone, measured at 390 */
  '.kbs .kb-rg,.kbs-body .kb-rg{grid-template-columns:repeat(3,minmax(0,1fr))}',
  '.kbs-body .kb-rg.kbp-g{grid-template-columns:repeat(2,minmax(0,1fr))}',
  '@media (max-width:1100px){.kbs-body .kb-rg{grid-template-columns:repeat(2,minmax(0,1fr))}}',
  '@media (max-width:900px){.kbs-body .kb-rg.kbp-g{grid-template-columns:minmax(0,1fr)}}',
  '@media (max-width:720px){.kbs-body .kb-rg{grid-template-columns:minmax(0,1fr)}}',
  '@media (max-width:700px){',
  ' .kbs-map{gap:4px}',
  ' .kbs-tile{min-height:76px;padding:10px 2px 9px;gap:5px}',
  ' .kbs-tile .kbs-rg>svg{width:40px;height:40px}',
  ' .kbs-tile .iqa-tn{font-size:11.5px}',
  ' .kbs-pn{padding:6px 8px 10px}',
  ' .kbs-fb{padding:0 8px 10px}}'
 ].join('\n');
 document.head.appendChild(st);}

/* ============================================================
   THE LET GO PACKS, 21 November. The owner: "the 96 patterns, the 17,000
   lines, let's get that in too." The second of the two jobs named for the
   list: packs a person can open and take away. ui/letgopacks.js is every
   distinct written line of the list's cards, filed by the feeling word it
   opens on (tools/regen-letgo.cjs says how and what was left out).

   ONE TILE PER PACK, AND ONE PANEL UNDER THEM ALL. Sixteen packs sit four
   across, four rows, even on every side. The first cut opened a pack in
   place across the full width, which left fifteen tiles and a hole in the
   last row whenever one was open; the shot at 1600 showed it, and the
   standing ruling is symmetry in space. So a tile only says which pack is
   open (aria-pressed) and its lines show in one panel under the grid.

   ITS LINES ARE WRITTEN ONLY WHEN IT OPENS. Fear alone is near two thousand
   lines and kbRender rewrites the whole page on every key typed into the
   search, so the panel carries the first few lines of the open pack only,
   and the whole pack goes into the file. Which one is open is kept through
   a repaint the way KB_ANY keeps the fold.

   SAVE IS A TEXT FILE, said only once the browser has it, the house rule
   keepFile (ui/keep.js) already follows: status() reports the name, or that
   nothing was saved. Nothing is stored and nothing is sent anywhere.
   ============================================================ */
var LG_OPEN=null, LG_SHOW=12;
/* letgoPacks() compiles the list the first time it is asked for, which is
   here, when the packs are opened, and not at start up (ui/letgopacks.js). */
function lgPacks(){var t=typeof letgoPacks==='function'?letgoPacks():null;return (t&&t.packs)||[];}
function lgPackOf(id){var a=lgPacks();for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null;}
/* what a pack holds, in one sentence, so the name never stands alone */
function lgPackSay(p){
 if(!p.lead.length)return 'Lines that open on a feeling none of the other packs take.';
 var w=p.lead.slice(0,4).map(function(x){return x.charAt(0).toUpperCase()+x.slice(1);});
 return 'Lines that open on '+w.slice(0,-1).join(', ')+' or '+w[w.length-1]+(p.lead.length>4?', and '+(p.lead.length-4)+' more words like them':'')+'.';}
/* a ring open on its right side and a stroke leaving through the gap:
   something held, let go of. Ring, never fill. The first cut opened the ring
   at the top with a line through the gap, which is the power button's glyph
   and read as one in the shot at 1600. */
function lgIc(){
 return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
  +'<path d="M17.2 7.6A7.5 7.5 0 1 0 17.2 16.4"/><path d="M11 12h10M18 9l3 3-3 3"/></svg>';}
function lgPacksHtml(){
 var ps=lgPacks(); if(!ps.length)return '';
 lgCss();
 var n=ps.reduce(function(a,p){return a+p.lines.length;},0), op=LG_OPEN?lgPackOf(LG_OPEN):null;
 return '<section class="kb-deck lg" aria-labelledby="lgh">'
  +'<div class="lg-hd"><span class="lg-ic" data-tip-k="Let go packs" data-tip="'
  +esc('The Let Go list is a library of release lines, each one a feeling and what it is about. A pack is every line that opens on one family of feeling. Open one to read it, or save it as a text file.')
  +'">'+lgIc()+'</span><h3 class="lg-h" id="lgh">Let go packs</h3>'
  +'<span class="lg-n"><b>'+n.toLocaleString('en-US')+'</b> lines</span></div>'
  +'<div class="lg-g" role="group" aria-label="Let go packs">'+ps.map(function(p){
    var on=LG_OPEN===p.id;
    return '<button type="button" class="lg-p" data-lgp="'+esc(p.id)+'" aria-pressed="'+on+'" aria-controls="lgb">'
     +'<span class="lg-pn">'+esc(p.nm)+'</span><span class="lg-pc">'+p.lines.length.toLocaleString('en-US')+'</span></button>';}).join('')
  +'</div>'
  +'<div class="lg-b" id="lgb" aria-live="polite">'+(op?lgBodyHtml(op):'')+'</div></section>';}
function lgBodyHtml(p){
 return '<div class="lg-bh"><span class="lg-bn">'+esc(p.nm)+'</span><span class="lg-say">'+esc(lgPackSay(p))+'</span></div>'
  +'<ol class="lg-l">'+p.lines.slice(0,LG_SHOW).map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ol>'
  +'<button type="button" class="btn lg-save" data-lgsave="'+esc(p.id)+'">Save all '
  +p.lines.length.toLocaleString('en-US')+' lines</button>';}
/* a press opens a pack, and pressing the open one again closes it, the way
   a kind on the strip above goes back on a second press. The section is
   repainted on its own so the rest of the page, and the search box's focus,
   are left alone. */
function lgPacksWire(host){
 var sec=host.querySelector('.kb-deck.lg'); if(!sec)return;
 sec.querySelectorAll('[data-lgp]').forEach(function(t){t.onclick=function(){
  var id=t.getAttribute('data-lgp');
  LG_OPEN=(LG_OPEN===id)?null:id;
  sec.outerHTML=lgPacksHtml();
  lgPacksWire(host);
  var again=host.querySelector('.kb-deck.lg [data-lgp="'+id+'"]'); if(again)again.focus();};});
 lgSaveWire(sec);}
function lgSaveWire(el){
 el.querySelectorAll('[data-lgsave]').forEach(function(b){b.onclick=function(){lgSave(b.getAttribute('data-lgsave'));};});}
function lgSave(id){
 var p=lgPackOf(id); if(!p){status('That pack is not in this build. Nothing was saved.','fail'); return false;}
 var nm='atuned-letgo-'+p.id+'.txt', url=null;
 try{
  var txt='Let go pack: '+p.nm+'\n'+lgPackSay(p)+'\n\n'
   +p.lines.map(function(l,i){return (i+1)+'. '+l;}).join('\n')+'\n';
  var blob=new Blob([txt],{type:'text/plain;charset=utf-8'});
  if(!blob.size)throw new Error('empty');
  url=URL.createObjectURL(blob);
  var a=document.createElement('a');
  a.href=url; a.download=nm; a.style.display='none';
  document.body.appendChild(a); a.click(); a.remove();
 }catch(e){
  if(url){try{URL.revokeObjectURL(url);}catch(e2){}}
  status('Could not make the file. Nothing was saved.','fail');
  return false;}
 setTimeout(function(){try{URL.revokeObjectURL(url);}catch(e){}},60000);
 status('Sent to your downloads as '+nm+'.','ok');
 return true;}
function lgCss(){
 if(document.getElementById('lg-css'))return;
 var st=document.createElement('style'); st.id='lg-css';
 st.textContent=[
  '.kb-deck.lg{align-items:stretch;gap:14px}',
  '.lg-hd{display:flex;align-items:center;gap:10px}',
  '.lg-ic{display:inline-grid;place-items:center;width:var(--tap,44px);height:var(--tap,44px);margin:-8px 0 -8px -8px;color:var(--accent);cursor:help}',
  '.lg-h{margin:0;font-size:16px;font-weight:600;color:var(--ink)}',
  '.lg-n{margin-left:auto;font-size:13px;color:var(--dim)}',
  '.lg-n b{color:var(--ink);font-weight:600}',
  '.lg-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:1fr;gap:10px}',
  '.lg-p{display:flex;align-items:center;gap:10px;min-height:var(--tap,44px);padding:8px 14px;text-align:left;cursor:pointer;',
  ' border:1px solid var(--edge);border-radius:var(--r-s);background:var(--panel);color:var(--ink);font:inherit}',
  '.lg-p[aria-pressed="true"]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}',
  '.lg-pn{font-size:14px;font-weight:500;min-width:0;line-height:1.3}',
  '.lg-pc{margin-left:auto;font-size:12.5px;color:var(--dim);font-variant-numeric:tabular-nums}',
  '.lg-b{display:flex;flex-direction:column;gap:10px;align-items:flex-start;padding:14px 16px;',
  ' border:1px solid var(--edge);border-radius:var(--r-s);background:var(--panel)}',
  '.lg-b:empty{display:none}',
  '.lg-bh{display:flex;flex-direction:column;gap:3px}',
  '.lg-bn{font-size:15px;font-weight:600;color:var(--ink)}',
  '.lg-say{font-size:13px;color:var(--dim)}',
  '.lg-l{margin:0;padding-left:22px;display:flex;flex-direction:column;gap:5px;font-size:13.5px;line-height:1.5;color:var(--mid)}',
  /* four across or two, never three: sixteen tiles in threes leave one
     alone on the last row */
  '@media (max-width:900px){.lg-g{grid-template-columns:repeat(2,minmax(0,1fr))}}'
 ].join('\n');
 document.head.appendChild(st);}

/* the deck's own name, looked up by key and never by position, which is the
   rule this repository already carries for anything needing a tab's entry. */
function kbSecName(k){
 for(var i=0;i<KB_SECS.length;i++)if(KB_SECS[i][0]===k)return KB_SECS[i][1];
 return 'Knowledge base';}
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
function poleLean(tip){
 if(tip<35)return 'collapsed'; if(tip>65)return 'open'; return 'neutral';}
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
function kbPoleRow(x,i,seat,c,fam){
 var n=x.o, oc=seatCol('Heart'), lp=x.p||0, rp=x.q||0;
 /* A ZERO IS NOT SAID AS A SCORE, round J13, kept: a reading says what each
    side carries in plain percent, not "0 per cent" read to a screen reader
    as if it were a result rather than nothing there. */
 var tip=poleTip(lp,rp);
 var say=x.t+', '+(fam||'')+(lp?', held '+Math.round(lp)+' per cent':', nothing held')
  +(rp?', '+esc(x.opp||'its opposite')+' installed '+Math.round(rp)+' per cent':'')
  +', '+poleLean(tip)+'.';
 return '<button type="button" class="kb-row kbp" data-kbi="'+i+'" style="--c:'+c+'"'
  +' aria-label="'+esc(say)+'">'
   +poleDualBar(x.t,x.opp||'',lp,rp,c,oc,x.ic,false)
  +'</button>';}
/* INJECTED, because the stylesheet in the shell is held by another seat this
   round. The precedent is iqArtCss in ui/intakeui.js. Every rule that sets
   geometry names two classes, so none lays a second claim on one class name. */
function kbpCss(){
 if(document.getElementById('kbp-css'))return;
 var st=document.createElement('style'); st.id='kbp-css';
 st.textContent=[
  /* two to a line and not three: a row carrying both sides needs about 480
     pixels, and at three to a line the names were cut to "Posses..." */
  '.kb-rg.kbp-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 36px}',
  '@media (max-width:900px){.kb-rg.kbp-g{grid-template-columns:minmax(0,1fr)}}',
  '.kb-row.kbp{min-height:60px;min-width:0;gap:8px;padding:9px 8px 9px 2px;align-items:center}',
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
  '.kbp2-ic{width:17px;height:17px;flex:0 0 auto;transition:color .2s}',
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
/* a family that is a dotted or underscored token is a registry path, not a name */
function kbPsyFam(f){f=String(f||'');return /^[\w.]+$/.test(f)&&/[_.]/.test(f)?'':f;}
/* One Deep Psyche record, with its connected records to follow. */
function kbPsycheDrill(d){
 if(!d||typeof DEEP_PSYCHE==='undefined')return;
 var lookup={};
 DEEP_PSYCHE.records.forEach(function(r){lookup[r.id]=r;});
 var detail=(d.description||d.body||'')+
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
    +esc(other.name)+' <span class="ad-sub">'+esc(kbPsyType(other.type))+'</span></button>';
 }).join('');
 var nativeButtons=(typeof kbRowsOf==='function'?(d.nativeNavigationCandidates||[]).map(function(ref,i){
  var matches=kbRowsOf(ref.kind).filter(function(x){
   return String(x.t||'').trim().toLowerCase()===String(ref.targetName||ref.name||'').trim().toLowerCase();
  });
  if(matches.length!==1)return '<div class="ad-sub" data-dp-unresolved="'+esc(d.id)+'" data-dp-native-index="'+i+'">'
   +esc(ref.name)+'</div>';
  return '<button type="button" class="btn" data-dp-native="'+esc(d.id)+'" data-dp-native-index="'+i+'">'
   +esc(ref.name)+(ref.targetName&&ref.name!=='Controller'?' → '+esc(ref.targetName):'')+'</button>';
 }):[]).join('');
 var fam=kbPsyFam(d.family);
 rdShell('<div class="pm-eye">Deep Psyche / '+esc(kbPsyType(d.type))+'</div>'
  +'<div class="ad-nm">'+esc(d.displaySlotOnly?kbPsyType(d.type):d.name)+'</div>'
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

/* ---- THE LETTING GO DECK ----
   Suits are the seven seats. Ranks are intensity, the charge at the address
   rounded to a whole number, so an ace is a one and the face cards are the
   heaviest thing a person carries. The deck is dealt from the field, never
   from the library, because a card a person is not carrying teaches nothing. */
var DECK_CARD=null;
/* compute() already builds this list and calls it loaded. */
function deckPool(){return compute().loaded;}
function deckSize(){return deckPool().length;}
const RANKNM={1:'Ace',11:'Jack',12:'Queen',13:'King'};
function deckDeal(){
 var pool=deckPool(); if(!pool.length)return;
 var n=pool[Math.floor(Math.random()*pool.length)];
 DECK_CARD={n:n, rank:Math.max(1,Math.min(13,Math.round(n.sq)))};
 deckRender();}
function deckClose(){DECK_CARD=null; deckRender();}
function deckRender(){
 var el=document.getElementById('deck'); if(!el)return;
 if(!DECK_CARD){el.style.display='none'; el.innerHTML=''; return;}
 var c=DECK_CARD, n=c.n, col=seatCol(n.b);
 var opp=(CHILD.filter(function(x){return x.nm===n.cf;})[0]||{}).opp||'';
 var rk=RANKNM[c.rank]||String(c.rank);
 el.style.display='flex';
 el.innerHTML='<div class="card" style="--c:'+col+'">'
  +'<div class="card-hd"><span class="card-rk">'+rk+'</span>'
   +'<span class="card-suit">'+esc(n.b)+'</span></div>'
  +'<div class="card-mid"><div class="card-nm">'+esc(n.k)+'</div>'
   /* null was only ever a field anchor's n until 99 and 108 took it on 12
      December (nodes.js), and "field" would file both outside the body */
   +'<div class="card-ad">'+esc(n.n||(/^Field/.test(n.b)?'field':''))+'</div></div>'
  +'<div class="card-say"><div class="pm-eye">Say it</div>'
   /* the sweep, off the one stem. This typed two of the channels out by
      hand, believing and feeling, which was a third list of them. */
   +'<p>'+esc(C3_STEM+String(n.k).toLowerCase()+'.')+'</p></div>'
  +'<div class="card-ft"><span>axis '+esc(n.cf||'unrouted')+(opp?', toward '+esc(opp):'')+'</span>'
   +'<span class="card-sq">'+fmtPct('weight',n.sq)+'</span></div>'
  +'<div class="card-act"><button class="btn" id="cardnext">Deal another</button>'
   +'<button class="btn" id="cardopen">Open the address</button>'
   +'<button class="btn" id="cardx">Close</button></div>'
  +'</div>';
 var b;
 b=document.getElementById('cardnext'); if(b)b.onclick=deckDeal;
 b=document.getElementById('cardx'); if(b)b.onclick=deckClose;
 b=document.getElementById('cardopen'); if(b)b.onclick=function(){
  deckClose(); S.pin=null; runNodeDrill(n); render();};}
