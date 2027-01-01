/* ============================================================
   THE SNIFFER. scanStory finds every hit, parseStory turns tags
   into imprints, applyStory is the only function that mutates.
   ============================================================ */
/* NO PROTOTYPE, 18 November. Every seat check in the product is K2BAND[k]
   with k off a record, and on a plain object a key of "constructor" or
   "toString" answers with Object's own function, which is truthy. So the
   boundary took story.entries[i].bands.constructor as a seat (vEntry,
   engine/schema.js), and the daily reader then pushed that function in as a
   seat name and the Ritual surface threw reading it back. A table with no
   prototype holds only the seven keys written here, at every lookup at once. */
var K2BAND=Object.assign(Object.create(null),{crown:'Crown',eye:'3rd Eye',throat:'Throat',heart:'Heart',
 solar:'Solar',sacral:'Sacral',root:'Root'});
var B2K={Crown:'crown','3rd Eye':'eye',Throat:'throat',Heart:'heart',
 Solar:'solar',Sacral:'sacral',Root:'root'};
var K2B={};Object.keys(B2K).forEach(function(b){K2B[B2K[b]]=b;});
var PMC={};BANDS.forEach(function(b){PMC[b]=PAL[b];});

/* ============================================================
   PASS TWO, THE CANON. And the measurement that makes it the first thing the
   sniffer does rather than a widening of the table.

   The owner asked whether the sniffer has the logic supplied by the book.
   Measured, and this is the answer that mattered most:

     the nine axes the instrument scores   1 of 9 resolved. sad. that is all.
                                           fear, anger, shame, disgust, apathy,
                                           shock, surprise and anticipation were
                                           not words this scanner could find.
     the seven cue words the thirty three
     saboteurs are defined by              0 of 7 resolved.
     the thirty three saboteurs themselves all 33 are named in the book, so the
                                           canon is sourced. the vocabulary that
                                           reaches it was not.

   So a person could write i am full of anger and the instrument that scores an
   Anger axis, and defines eleven of its thirty three saboteurs by an anger
   range, read nothing at all. Not a tuning problem. The scoring layer and the
   reading layer did not share a vocabulary.

   NOTHING HERE IS AUTHORED. Every seat comes from CHG2SEAT and every fetter
   from CHG2FET, which are the app's own existing answers and already have an
   owner. The amount is derived by a stated rule, below. If the owner moves a
   charge to a different seat, this pass moves with it and no second table is
   left behind holding the old answer, which is the defect this whole design
   exists to prevent.
   ============================================================ */
/* THE AMOUNT, DERIVED, because a typed number here would be a magic number in
   the most load bearing row of the table.

   A bare axis noun is the LEAST specific evidence in its family. I was furious
   is a stronger report than I have anger, and the table already prices that:
   the Anger family runs 16 for defensive to 24 for furious. So the bare noun
   takes the floor of its own family, never the median and never the top. Where
   an axis has no authored family at all, and three of the nine do not, it takes
   the lowest charged amount anywhere in the table. Both are read off the table
   at load, so a retuned neighbour retunes this and the gate asserts the rule
   rather than the number. Precision over recall: a false positive in a somatic
   reading costs more than a miss. */
function lexFamilyFloor(){
 var fam={}, all=[];
 Object.keys(LEX).forEach(function(k){
  var e=LEX[k], amt=e[LEX_AMT];
  if(amt<=0) return;
  all.push(amt);
  var f=e[LEX_FET]!=null?e[LEX_FET]:(ADJ2CHG[k]?CHG2FET[ADJ2CHG[k]]:null);
  if(!f) return;
  if(fam[f]===undefined||amt<fam[f]) fam[f]=amt;});
 all.sort(function(a,b){return a-b;});
 return {fam:fam, floor:all.length?all[0]:12};}

/* THE WORDS THIS PASS OWES. Two sets, and they overlap.
     the nine axis names, lowercased. these are what compute() scores.
     every cue word SAB33 defines a saboteur by. these are what the saboteur
     layer reads, and a saboteur nothing can trigger is a dead row.
   Both are read off the canon at load. Neither is a list typed here, so
   neither can fall out of step with the table it came from. */
function lexCanonWords(){
 var want={};
 CHARGES.forEach(function(c){want[String(c).toLowerCase()]=1;});
 SAB33.forEach(function(r){r[1].forEach(function(p){want[p[0]]=1;});});
 return Object.keys(want).sort();}

function lexCanon(){
 var fl=lexFamilyFloor(), axis={};
 CHARGES.forEach(function(c){axis[String(c).toLowerCase()]=c;});
 var out={added:0,already:0,unseated:[],identity:[],floor:fl.floor,fam:fl.fam};
 lexCanonWords().forEach(function(w){
  /* ALREADY RESOLVES, SO NOTHING IS OWED. sad is the case: the axis is named
     Sad, CHG2SEAT answers for sadness and not for sad, and the authored table
     already seats sad at the heart, which is where CHG2SEAT puts sadness. The
     pass does not need a seat it was never going to use. */
  if(LEX[w]){out.already++;return;}
  var bn=CHG2SEAT[w];
  /* THE FETTER, AND THE ONE DERIVATION THAT IS NOT AN INVENTION. CHG2FET
     answers for anxiety and not for anticipation, so the axis Anticipation had
     no route from its own name. Where the word IS an axis name, the fetter is
     that axis: the same string, by identity. Anything else would be a guess and
     is refused below instead. */
  var fet=CHG2FET[w]||axis[w]||null;
  if(fet&&!CHG2FET[w])out.identity.push(w);
  /* A WORD WITH NO SEAT IS NOT GUESSED AT. CHG2SEAT is the owner's ruling about
     where a charge is held. The 112 addresses carry a second answer, in cf, and
     the two DISAGREE for four of the nine axes: cf makes Shame modal at the
     throat where CHG2SEAT says sacral, and Apathy modal at the sacral where
     CHG2SEAT says throat, and Surprise and Anticipation are three way and five
     way ties with no modal band at all. So cf is not a fallback, it is an open
     question, and a pass that picked one of two disagreeing answers would be
     laundering a ruling nobody has made. Reported by name, and the gate fails
     on it, so it gets ruled rather than defaulted. */
  if(!bn||!B2K[bn]||!fet){out.unseated.push(w);return;}
  var amt=fl.fam[fet]!==undefined?fl.fam[fet]:fl.floor;
  var a=lexAdd(w,B2K[bn],amt,fet,{src:'canon',from:'CHG2SEAT and CHG2FET',
   rule:'family floor',cite:'canon'});
  if(a.ok&&!a.already)out.added++; else if(a.already)out.already++;
  /* and the charge name, so the imprint comes back NAMED. a person who wrote
     the axis by its own name has named it, and an imprint marked inferred off
     that word would be the instrument disowning the plainest evidence it ever
     gets. */
  chgAdd(w,w,{src:'canon',from:'CHARGES and SAB33',rule:'identity',cite:'canon'});});
 return out;}

/* THE ORDER IS LOAD BEARING. Canon first, then the fold, so the fold can take
   an inflection of a canon word and never the other way round: a fold entry
   generated off a key that did not exist yet would silently not be generated,
   and the gate would then be asserting the absence of a bug it had itself
   introduced. Both run before scanStory can be called. */
var LEXCANONRUN=lexCanon();
var LEXFOLDRUN=lexFold();
/* ============================================================
   THE PLACE WORD, 20.H2. "The body word the person used is where the body
   is." The excavation document's own failure test, run on the shipped
   build: "I felt tight in my chest when my boss called" read throat 16,
   because body places were read only as fixed phrases, chest tight and jaw
   clenched, and split up by other words "tight" fell back to its own seat.
   The person said chest.

   So a sensation word takes the seat of a place word written in the same
   clause. Three sources seat a place, and each is named on the table so a
   reader can say which one moved a word.

   THE SENSATIONS are the words in this lexicon that report what a muscle or
   a pulse is doing, which is a thing that happens somewhere. A feeling word
   does not move: "shaking" and "trembling" are fear, and fear is held at the
   root wherever the hands are. Every one of these must already be a key, so
   this never makes a hit, it only moves where one lands.

   THE PLACES, in the order they are tried.
   1. The lexicon's own body phrases. A place word is seated where every
      phrase containing it is seated: chest where chest is tight, heavy in my
      chest and chest tight already sit. CHILD's loc column, the plain words
      the product uses for where each axis is held, can veto that seat.
   2. The owner's rulings, SOMA_PLACE_RULED below, which are typed because a
      ruling is a decision and not a derivation. Each names its round. A
      ruled word that a phrase seats the other way is listed in `dispute`
      and the gate asserts that list is empty.
   3. CHILD's loc column, added round OG, on the owner's word that detail may be
      added from what the codex already says. A word the phrases do not seat
      and that CHILD names at exactly one seat takes that seat. A word CHILD
      names at two seats is refused by name, never split. This reverses the
      earlier rule that CHILD could only veto: the gate asserts the derived
      table, so the reversal is visible and not silent.
   A place none of these seat is not guessed at, it is listed in `unseated`,
   which is the list of words the codex is silent on. A place two sources
   seat differently is refused by name.
   ============================================================ */
var SOMA_SENSE=['tight','tightness','tense','tensed','tension','clenched','clenching',
 'throbbing','throb','pounding'];
/* every place a person names, seated or not. Only the ones the lexicon's
   own phrases seat can move a sensation; the rest are here so they can stop
   one. Measured on every string the repository ships, the book included:
   with chest as the only place listed, "chest tightness, foot pain, lower
   back tension" carried the back's tension to the chest. Listing back makes
   it the nearest place to "tension", and a place with no seat moves
   nothing. Adding a word here can only ever stop a move. */
var SOMA_PLACE_WORDS=['chest','jaw','throat','stomach','neck','shoulder','shoulders','gut',
 'belly','heart','head','back','rib','ribs','spine','hip','hips','arm','arms','hand',
 'hands','leg','legs','foot','feet','face','eyes','forehead','temples','muscles','body',
 'navel','diaphragm','abdomen','sternum','skin','celiac','hypogastric','pudendal','plexus'];
/* THE OWNER'S RULINGS. Round OG: "The belly button is the sacral. The
   diaphragm is a solar plexus." Round OI: "Oh, heart should go at where the
   heart goes." Belly button is read through the word belly, which is the only
   place word in it. The seat keys are the engine's own, B2K's values, and the
   gate asserts that. Spine is NOT here and is not seated anywhere: round OI,
   "Spine would be for the Kundalini health. But this also looks like it's
   part of the pain map." It stays a place word, so it can stop a move, and
   it moves nothing. */
var SOMA_PLACE_RULED={belly:'sacral',navel:'sacral',diaphragm:'solar',heart:'heart'};
/* THE HALVES, round OI: "No, upper and lower could be solar and sacral." A
   half in front of belly or abdomen is a two word place and outranks the word
   inside it. Abdomen alone stays refused, because CHILD splits it: the upper
   abdomen is Anger at the solar seat and the lower abdomen is Disgust at the
   sacral. The gate holds the abdomen pair against CHILD's loc column. */
var SOMA_PLACE_HALVES={upper:'solar',lower:'sacral'};
var SOMA_PLACE_HALVED=['belly','abdomen'];
/* THE PLEXUS NAMES, round OI: "sacral is just below the belly button and the
   plexus at the back of the spine. The solar is the diaphragm and the plexus
   at the back of the spine." What the engine can carry of that is the names
   the codex gives those plexuses, read off CHILD's addr column and the nv
   column of APC, never a seat typed here. A person does not write "the plexus
   at the back of the spine", so no such phrase is read; the back of the spine
   is a position and spine is not seated. Phrases tried, each seated where the
   rows that name every word of it agree. */
var SOMA_PLACE_PLEX=['solar plexus','celiac plexus','sacral plexus','hypogastric plexus'];
var SOMA_PLACE_PLEXWORDS=['celiac','hypogastric','pudendal','plexus'];
/* the codex rows that name every word of a place, by seat key. Plain, that is
   CHILD's loc column alone, where the book says each axis is held in the
   body. Wide, it also reads CHILD's addr column and APC's nv column, which
   name the plexus that carries each axis. Wide is for the plexus names only:
   the addr column also says "Shoulder girdle and throat" for Apathy, and the
   owner has not ruled on shoulders, so a body word is never read wide. The
   prose column d is not read. */
function codexRows(ws,wide){
 var out={};
 function has(text,w){return (' '+String(text||'').toLowerCase().replace(/[^a-z]+/g,' ')+' ').indexOf(' '+w+' ')>=0;}
 function all(text){return ws.every(function(w){return has(text,w);});}
 CHILD.forEach(function(c){
  if(B2K[c.seat]&&(all(c.loc)||(wide&&all(c.addr))))out[B2K[c.seat]]=c.nm+' at the '+(all(c.loc)?c.loc:c.addr);});
 if(wide)APC.forEach(function(r){
  if(B2K[r.b]&&all(r.nv)&&!out[B2K[r.b]])out[B2K[r.b]]=r.b+' point, '+r.nv;});
 return out;}
function somaPlaces(){
 var out={seat:{}, refused:{}, unseated:[], sense:[], missing:[], ruled:[], codex:[], dispute:{},
  phrase:{}, phraseRefused:{}, phraseWhy:{}};
 SOMA_SENSE.forEach(function(w){(LEX[w]?out.sense:out.missing).push(w);});
 SOMA_PLACE_WORDS.forEach(function(w){
  var seats={};
  Object.keys(LEX).forEach(function(k){
   /* a phrase says where. a single word is a sensation or a feeling */
   if(k.indexOf(' ')<0||(' '+k+' ').indexOf(' '+w+' ')<0)return;
   var s=LEX[k][LEX_SEAT]; if(s!=='coherent')seats[s]=1;});
  var sk=Object.keys(seats);
  if(SOMA_PLACE_RULED[w]){
   if(sk.length&&(sk.length>1||sk[0]!==SOMA_PLACE_RULED[w]))out.dispute[w]=sk.sort().join(' and ');
   out.seat[w]=SOMA_PLACE_RULED[w]; out.ruled.push(w); return;}
  if(!sk.length){
   /* no phrase seats it. CHILD's loc column may, if it names the word at one
      seat and one only */
   var cs=codexRows([w],SOMA_PLACE_PLEXWORDS.indexOf(w)>=0), ck=Object.keys(cs);
   if(ck.length===1){out.seat[w]=ck[0]; out.codex.push(w);}
   else if(ck.length>1)out.refused[w]='the codex holds it at '+ck.sort().join(' and ')
    +' ('+ck.map(function(k){return cs[k];}).join('; ')+')';
   else out.unseated.push(w);
   return;}
  if(sk.length>1){out.refused[w]='the lexicon places it at '+sk.sort().join(' and ');return;}
  var veto=CHILD.filter(function(c){
   var loc=' '+String(c.loc||'').toLowerCase().replace(/[^a-z]+/g,' ')+' ';
   return loc.indexOf(' '+w+' ')>=0&&B2K[c.seat]!==sk[0];});
  if(veto.length){out.refused[w]='the codex holds '+veto[0].nm+' at the '+veto[0].loc
   +', which is the '+veto[0].seat+' point and not '+sk[0];return;}
  out.seat[w]=sk[0];});
 /* the two word places. A half and a place: the owner's ruling, checked
    against the codex wherever the codex says the same words. */
 Object.keys(SOMA_PLACE_HALVES).forEach(function(h){SOMA_PLACE_HALVED.forEach(function(pw){
  var ph=h+' '+pw, seat=SOMA_PLACE_HALVES[h], cs=codexRows([h,pw]), ck=Object.keys(cs);
  if(ck.length&&(ck.length>1||ck[0]!==seat)){out.dispute[ph]=ck.join(' and ');return;}
  out.phrase[ph]=seat; out.phraseWhy[ph]=ck.length?'ruled, and the codex agrees: '+cs[ck[0]]:'ruled';});});
 /* the plexus names, derived. A name the codex gives two seats is refused. */
 SOMA_PLACE_PLEX.forEach(function(ph){
  var cs=codexRows(ph.split(' '),true), ck=Object.keys(cs);
  if(ck.length===1){out.phrase[ph]=ck[0]; out.phraseWhy[ph]=cs[ck[0]];}
  else if(ck.length>1)out.phraseRefused[ph]='the codex holds it at '+ck.sort().join(' and ')
   +' ('+ck.map(function(k){return cs[k];}).join('; ')+')';
  else out.phraseRefused[ph]='the codex does not name it';});
 return out;}
/* PASS THREE RUNS HERE, round QZ follow on, and not beside the canon and the
   fold above, because it needs the place words, which are declared just above,
   and must finish before the place table below is derived from LEX. It is
   handed the place table as it stands without it, and refuses any key that
   would seat a place differently, so SOMA_PLACE comes out the same and the gate
   asserts that against LEXSYNPLACES, the table as it stood before. */
var LEXSYNPLACES=somaPlaces();
var LEXSYNRUN=lexSyn({words:SOMA_PLACE_WORDS,seat:LEXSYNPLACES.seat});
var SOMA_PLACE=somaPlaces();
/* ============================================================
   THE NORMALISATION, AND THE INDEX BACK OUT OF IT.

   scanStory reads a normalised copy of the story: lowercased, everything that
   is not a letter, an apostrophe or a space turned into a space, runs of space
   collapsed to one, and a space added at each end so every word has a boundary
   on both sides. hit.at is an offset into THAT string and the engine has been
   carrying it since the path was built.

   The story page threw those offsets away and ran its own global regular
   expression over the raw text, which is a second reading of the same sentence
   by a different rule. Measured on an 87 word story in the shipped build: the
   scanner recorded 8 hits and the page lit 4. It dropped both coherent hits,
   because it filtered them out to pick a seat colour, and it never printed the
   name the engine already holds, where "stayed quiet" is silenced.

   So the normalisation is a function that also returns the raw index of every
   character it kept, and scanStory builds its own src from it. One string, one
   set of offsets, and no way for the two to drift: the earlier inline version
   and a hand rebuilt copy differed by one whenever the text opened or closed on
   punctuation, because ' '+body put two spaces at the front when body already
   began with one.

   Ported from proto/story4, where four prototypes each carried a copy.
   ============================================================ */
/* THE APOSTROPHE IS DROPPED, round QZ follow on, and it was the cheapest
   recall this file had. Measured before: "I can't cope" read nothing, "I
   cant cope" read solar 26. Every key in the lexicon that a person writes with
   an apostrophe, dont, cant, didnt, couldnt, wouldnt, havent, whats, im, is
   typed without one, and normMap kept the one the person typed, so all of
   them were unreachable from ordinary writing. A phone types the curly one,
   which was turned into a SPACE, "can t", which was worse. lawNorm, the other
   normalisation in this file, has always dropped apostrophes, and srcNegated's
   own list is written dont and cant, so this makes the two readers agree
   rather than inventing a third rule. Dropping a character moves no offset
   the map cannot carry: map holds the raw index of every character kept. */
var NORM_APOS=/['\u2018\u2019]/;
/* THE TURKISH CAPITAL I DESYNCED EVERY OFFSET AFTER IT, SZA5. normMap reads
   one source character at a time and expects toLowerCase() to hand back
   exactly one character for it, so the single bm.push(i) below stays lined
   up with body. It does not for U+0130, capital I with dot above: JS lower
   cases it to "i" plus a combining dot above, U+0069 U+0307, two characters
   from one. body grew by two, bm grew by one, and every later index in the
   same entry read one short, the same shape of bug the apostrophe note
   above fixed for a dropped character, now for an added one. Folded by hand
   to the plain ASCII letter it is dictated as, alongside its lowercase
   partner U+0131, dotless i, which also never lands in a-z on its own. */
var NORM_TR_I=/[\u0130\u0131]/;
function normMap(t){
 t=String(t||'');
 var body='',bm=[],i,c;
 for(i=0;i<t.length;i++){
  c=t.charAt(i);
  c=NORM_TR_I.test(c)?'i':c.toLowerCase();
  if(c.length>1)c=c.charAt(0);
  if(NORM_APOS.test(c))continue;
  if(!/[a-z ]/.test(c))c=' ';
  body+=c; bm.push(i);}
 var s=' ', map=[0], prev=true;
 for(i=0;i<body.length;i++){
  var sp=body.charAt(i)===' ';
  if(sp&&prev)continue;
  s+=body.charAt(i); map.push(bm[i]); prev=sp;}
 /* AND THE CLOSING BOUNDARY IS ONLY ADDED IF THERE IS NOT ONE THERE ALREADY,
    which the opening one has always done and this end had not. A story ending
    on punctuation turned that punctuation into a space and then had another
    appended, so the normalised copy closed on two: "hello." came back as
    " hello  " and empty text came back as two spaces with a map entry
    addressing nothing. It is the same off by one the note above records for the
    opening boundary, on the other end, and the prototypes carry it too.

    It changes no match, and that was measured rather than argued: 1779 texts
    built from every phrase and four hundred words of the lexicon, each placed
    at the end of a sentence, mid sentence and alone, scanned before and after.
    Same hits, same kinds, same bands, same offsets, identical to the md5. A
    phrase at the very end still closes on a space, because the first of the two
    was always the real one. */
 if(!prev){s+=' '; map.push(t.length);}
 return normSpell(s,map);}
/* THE SPELLING, 24 December, see everySpell. Here and nowhere else, because
   every offset in the engine is an offset into this copy. A corrected word
   keeps its first and last raw letter, so a mark still covers exactly what was
   typed. */
function normSpell(s,map){
 var ws=s.split(' '), hit=false, i;
 var to=ws.map(function(w){var r=w?everySpell(w):w; if(r!==w)hit=true; return r;});
 if(!hit)return {s:s,map:map};
 var out=[], at=0;
 for(i=0;i<ws.length;i++){
  var a=ws[i].length, b=to[i].length;
  for(var k=0;k<b;k++)out.push(map[at+(a===b?k:k===b-1?a-1:Math.min(k,a-1))]);
  at+=a; if(i<ws.length-1){out.push(map[at]); at++;}}
 return {s:to.join(' '),map:out};}
/* ============================================================
   WORDS DICTATION HID BEHIND STARS. Round QR, 3 October: his own dictated
   story on the Journal arrived as "I used to just ******* hate" and "I was
   really ****** ***", whole words gone, with nothing on the page saying so.

   THIS PRODUCT DID NOT DO IT. Searched: nothing in atuned_src masks a word.
   Reproduced in Chromium with the recognizer stood in: whatever transcript the
   speech service hands stMic lands in the box byte for byte, stars and swear
   words alike. The stars are put there by the dictation service before the
   words reach the page: Chrome's Web Speech API, Gboard voice typing and
   other vendors' dictation all filter profanity by default, some keeping the
   first letter ("s****") and some not ("*******"). The page cannot get the
   word back. What it can do is notice, say so, and ask.

   And it matters to the reading, not only to the record. normMap above turns
   every star into a space, so a hidden word is not read as a gap, it is read
   as nothing: "really ****** ***" reaches the scanner as "really", and
   "really ****** furious" reaches it as "really furious", which puts the
   degree word against a word the person did not put it against (24 read as
   33.6, measured). The stars are not changed here; that is the scanner's own
   rule and it is protected. The person is told, and can type the word.

   A RUN IS TWO OR MORE STARS IN A ROW inside one word, with any letters the
   service left on either side: "******", "s****", "f***ing". One star alone
   is a person's own emphasis or a footnote, and is not flagged. Returns each
   run with its raw offset, its length and the word as it stands, in order.
   Pure: no host, nothing stored. */
var MASK_RE=/[A-Za-z']*\*{2,}[A-Za-z'*]*/g;
function maskedRuns(t){
 t=String(t||''); var out=[], m;
 MASK_RE.lastIndex=0;
 while((m=MASK_RE.exec(t))){out.push({at:m.index, len:m[0].length, word:m[0]});}
 return out;}
/* THE SENTENCE, ONE COPY, for every surface that takes a story. Plain words
   per the ten year old ruling, and the word dictation unpacked where it
   stands. Empty when nothing is hidden, so a caller prints it or prints
   nothing and never a sentence about zero words. */
function maskedSay(runs){
 var n=(runs&&runs.length)||0; if(!n)return '';
 var one=n===1;
 return (one?'One word was':n+' words were')+' hidden behind stars before '
  +(one?'it':'they')+' reached this page. Dictation, the speech to text on '
  +'your device or in your browser, does that to words it counts as swearing. '
  +'Nothing here changed '+(one?'it':'them')+', and the reading cannot see '
  +(one?'it':'them')+'. Type each word over its stars and it will be read.';}
/* ============================================================
   THE CLAUSE FLOOR. One shared primitive, built so srcNegated below and
   anything built on 20.G6 or 20.G7 later can all stop a backward read at a
   sentence boundary without a second normalised copy of the text.

   lawNegated and leanNegated already solve their own version of this, by
   building their own copy of the text with a literal '|' inserted at every
   sentence end (lawNorm, leanNorm) and scanning THAT. That works for them
   because they also do their own matching on that same copy, so the
   offsets never have to agree with anyone else's.

   srcHear cannot do that. It reads scanStory's own hits off p.path.steps,
   so its offsets are normMap's own, and a second copy with '|' tokens
   inserted would be a different length from the first boundary on, which
   desyncs every offset after it. Measured directly rather than assumed:
   "I am not afraid. Afraid now." reads nm.s as
   " i am not afraid afraid now ", one single space standing for the
   period, and srcNegated(nm.s, at of the second afraid) read true before
   this fix, the second sentence voided by the first one's own negation.

   So this asks the question a different way, on the one copy that
   already exists. nm.map carries the raw index behind every character of
   nm.s, and the single space a run of punctuation collapsed to is mapped
   to the FIRST character of that run, because normMap keeps only the
   first space of a run and nothing after it. So where nm.s holds a space
   AND the raw character behind it is one that ends a clause, that space
   is a boundary, found without moving a single offset scanStory itself
   produced. A comma is left out on purpose, the same ruling leanNorm
   already made: it is too weak a break to end a negation. */
var SENT_END=/[.!?;:\n\r]/;
/* THE BOUNDARIES ARE FOUND ONCE PER COPY, NOT ONCE PER HIT, SZA9 of round SZ.
   clauseFloor walked back from every hit and clauseCeil walked forward, each
   until it met a sentence end, and dictated speech has none, so each walk
   crossed the whole entry and the parse grew with the square of its length:
   16,000 unpunctuated characters took 193 ms where the same words punctuated
   took 37, most of it in these two walks. The same rule, a space whose raw
   character ends a clause, is now read in one pass into an ascending list
   kept on the copy itself, keyed by the text it was read against, and each
   walk becomes a binary search on that list. The answer is the same index
   the walk returned, because the walk returned the nearest boundary and the
   search finds the nearest boundary. */
function clauseEnds(t,nm){
 if(nm._ends&&nm._endsT===t)return nm._ends;
 var out=[], s=nm.s;
 for(var k=0;k<s.length;k++)
  if(s.charAt(k)===' '&&SENT_END.test(t.charAt(nm.map[k])))out.push(k);
 nm._ends=out; nm._endsT=t;
 return out;}
/* the index of the first entry in a sorted list that is at least v */
function sortedAtLeast(a,v){
 var lo=0, hi=a.length;
 while(lo<hi){var mid=(lo+hi)>>1; if(a[mid]<v)lo=mid+1; else hi=mid;}
 return lo;}
function clauseFloor(t,nm,at){
 t=String(t||'');
 var a=clauseEnds(t,nm), top=Math.min(at,nm.s.length-1);
 if(top<0)return -1;
 var i=sortedAtLeast(a,top+1)-1;
 return i>=0?a[i]:-1;}
/* EVERY WORD, WITH ITS CLAUSE. The forward half of clauseFloor, on the same
   copy and by the same rule: a space whose raw character ends a clause opens
   the next one, so a word whose own leading space is that boundary belongs
   to the clause after it, which is where clauseFloor already puts it. One
   reader of the boundary for every pass that needs it, 20.H1, 20.H2 and
   20.H6, rather than a second rule to drift from the first.
     at  the word's leading space in nm.s, which is what a hit's at is
     s,e the raw letters it came from, so t.slice(s,e) is what was typed
     c   the clause, counted from nought
     g   the clause cut again at every comma. Only 20.H2 reads it: a comma
         is too weak a break to end a negation, leanNorm's ruling, and it is
         exactly the break between items in a list, which is where a place
         and a sensation stop belonging together. */
function wordsOf(t,nm){
 t=String(t||''); nm=nm||normMap(t);
 var out=[], c=0, g=0, s=nm.s;
 for(var k=0;k<s.length;k++){
  if(s.charAt(k)!==' ')continue;
  var raw=t.charAt(nm.map[k]);
  if(k>0&&SENT_END.test(raw)){c++;g++;}
  else if(k>0&&raw===',')g++;
  var j=s.indexOf(' ',k+1); if(j<0||j===k+1)continue;
  out.push({at:k, w:s.slice(k+1,j), s:nm.map[k+1], e:nm.map[j-1]+1, c:c, g:g});}
 return out;}
/* ============================================================
   A WORD SAID WITH A NO, package S1 of REVIEW-sniffer-audit-2026-10-09.md,
   ruling 1. Measured on main before this: "I was not angry" read Anger 18 at
   the solar plexus, exactly "I was angry", while the Story page drew the same
   word struck through. A negated charge word is not a positive admission and
   is not erased either: the hit is kept, flagged neg, and parseStory lists it
   in denied and counts it nowhere.

   NOT A THIRD NEGATION READER. srcNegated (engine/sourceai.js) decides, with
   its own list and its own two word window, cut at a sentence end by
   clauseFloor, which is exactly what Source AI has always asked. This only
   moves the floor that call is given, for two named reasons, and both only
   ever stop a no from reaching a word:
     a word already read keeps its own no. "cant sleep", "im not okay",
       "nobody listens" are read as charge with the no inside them, so the no
       is theirs and the word after it is not denied by it. Measured: "I
       can't sleep, terrified" denied terrified before this.
     a can't stop frame is not a denial. A no straight before one of
       NEG_NOT_DENY says the thing would not stop: "I can't stop crying",
       "it never stops hurting", "I couldn't help crying". Each has a test.
   A comma does not end a no, which is leanNorm's ruling and clauseFloor's,
   so "I was not, honestly, angry" is denied. The cost of that ruling is
   measured and reported with the change, not hidden here.

   A COHERENT WORD SAID WITH A NO COUNTS NOWHERE, P3-1 of the inference
   audit, 24 October. It used to be never denied, so that a denial could
   never raise a reading, and the cost was written in TDD-sniffer.md: "I am
   not grateful" still subtracted, about a tenth of a point from every
   feeling, for a calm the person said they did not have. It is denied now
   by the same rule as every other word, listed in denied, drawn set aside
   and counted nowhere, so the sentence reads exactly as it would without
   the word. A denial still never raises a reading above what the rest of
   the words say.

   The hit keeps negw, the no it saw, and negAt, that word's leading space in
   nm.s, so a mark and a list can quote from the no to the word on the letters
   typed. srcNegated is the decision; this only finds which word it saw. */
var NEG_NOT_DENY=['stop','stops','stopped','help'];
/* the index of the first word whose at is at least v, wordsOf's list being
   in order of at */
function wsAt(ws,v){
 var lo=0, hi=ws.length;
 while(lo<hi){var mid=(lo+hi)>>1; if(ws[mid].at<v)lo=mid+1; else hi=mid;}
 return lo;}
/* what stands before a word: 0 when a no in front is not a denial, the no when
   one further off is, null when there is nothing to say */
var NEG_STEP=wordSet('really that so very even all actually at being be been feeling feel a the bit i im am was exactly particularly overly especially to or any too');
function everyFrame(ws,i,floor){
 var b=[], j=i-1, c=ws[i]?ws[i].c:-1;
 for(;j>=0&&b.length<8&&ws[j].c===c&&ws[j].at>=Math.max(floor,0);j--)b.push(ws[j]);
 var w=function(k){return b[k]?b[k].w:'';};
 if(/^(just|only|merely|simply)$/.test(w(0))&&SRC_NEG.indexOf(w(1))>=0)return 0;
 if(w(0)==='to'&&w(1)==='not'&&/^(try|trying|tried|tries)$/.test(w(2)))return 0;
 if(/^(neither|nor)$/.test(w(0)))return b[0];
 if(/^(being|feeling)$/.test(w(0))&&/^(done|stopped|stop|without)$/.test(w(1)))return b[1];
 for(var k=0;k<b.length;k++){
  if(SRC_NEG.indexOf(b[k].w)>=0){
   if(k<2)return null;
   return NEG_NOT_DENY.indexOf(w(k-1))>=0?null:b[k];}
  if(/^(think|say|believe|mean|suppose)$/.test(b[k].w)&&/^(dont|didnt|wouldnt|not|never)$/.test(w(k+1)))return b[k+1];
  if(b[k].w==='neither')return b[k];
  if(!NEG_STEP[b[k].w]&&!(ws[i-1]&&b.slice(0,k).some(function(x){return x.w==='or'||x.w==='nor';})))return null;}
 return null;}
function sniffDeny(t,nm,hits){
 var ws=null, cuts=[];
 hits.forEach(function(h){
  if(!ws){ws=wordsOf(t,nm);
   /* every place a no is already spoken for: the end of each word read, and
      the end of each can't stop frame. Kept as the trailing space, which is
      the next word's leading one, so the window starts on the next word. */
   hits.forEach(function(o){cuts.push({at:o.at,end:o.at+1+String(o.t).length});});
   for(var i=0;i+1<ws.length;i++)
    if(ws[i].c===ws[i+1].c&&SRC_NEG.indexOf(ws[i].w)>=0&&NEG_NOT_DENY.indexOf(ws[i+1].w)>=0)
     cuts.push({at:ws[i].at,end:ws[i+1].at+1+ws[i+1].w.length});}
  var f=clauseFloor(t,nm,h.at);
  cuts.forEach(function(c){if(c.at<h.at&&c.end<=h.at&&c.end>f)f=c.end;});
  /* 24 December. The two word window is still srcNegated's. Around it: "trying
     not to cry" is crying and "not just angry" is anger, so neither is a no,
     and a no that sits further off but governs the word, "not really that
     angry", "I don't think I'm angry", is one. */
  var fr=everyFrame(ws,wsAt(ws,h.at),f);
  if(fr===0||(!fr&&!srcNegated(nm.s,h.at,f)))return;
  if(fr){h.neg=true; h.negw=fr.w; h.negAt=fr.at; return;}
  /* the last two words before the hit and inside its clause. This was a
     filter over every word in the entry, once per denied hit, the third
     place SZA9 grew with the square of an entry. ws is in order of at, so
     the same two are found by a search and a step back. */
  var lo0=Math.max(f,0), j=wsAt(ws,h.at), win=[];
  while(j>0&&win.length<SRC_NEG_W&&ws[j-1].at>=lo0)win.unshift(ws[--j]);
  var ng=win.filter(function(w){return SRC_NEG.indexOf(w.w)>=0;})[0]||null;
  h.neg=true; h.negw=ng?ng.w:null; h.negAt=ng?ng.at:null;});}
/* TENSE AND CONDITIONAL VOID A CANDIDATE TOO, TASKS.md SK9 (package follow
   up). "I used to be angry, but not anymore" and "If I got angry, I would
   leave" are not current feelings, the first walked back by the person's
   own later words, the second never happened at all, but scanStory read
   both the same as "I am angry" and "I got angry". Reuses sniffDeny's own
   h.neg, the one "not counted" state the Story page and the evidence
   ledger already know how to draw and score, rather than a second bucket
   neither would read, bounded to the hit's own sentence by clauseFloor and
   its forward twin clauseCeil so a different sentence's "anymore" or
   "would" cannot reach into this one.
     past tense walked back   "used to" before the word, and "anymore",
                               "any more" or "no longer" after it, both in
                               the same sentence
     the classic conditional  "if" before the word, and "would" after it,
                               in that order, in the same sentence
   Both require their full pair, in this order, so "if I'm being honest, I
   was angry" (no would after) and "I'm used to being ignored" (no anymore
   or no longer after) are untouched and stay live, as they should. */
/* the forward walk, read off the same list clauseFloor reads. A NaN at never
   entered the old loop and so answered the end of the text, kept here. */
function clauseCeil(t,nm,at){
 t=String(t||'');
 if(!(at<nm.s.length))return nm.s.length;
 var a=clauseEnds(t,nm), i=sortedAtLeast(a,at);
 return i<a.length?a[i]:nm.s.length;}
/* WHERE A PHRASE SITS IN THE COPY, every start, found once per copy. The
   second half of SZA9: sniffTense sliced the whole clause on each side of
   every hit and searched the slices, and with no sentence end the clause is
   the whole entry, so this too grew with the square of it.
   phraseIn(nm,p,lo,hi) says whether p starts at or after lo and ends at or
   before hi, which is exactly whether the old slice nm.s.slice(lo,hi) with a
   space put on the end held it: a hit's at is its own leading space, and the
   clause ceiling is a space or the end of a copy that always closes on one,
   so the space the old code added was already the next character of nm.s,
   or, at the very end, sat after a space where no phrase here can use it. */
function phraseIn(nm,p,lo,hi){
 var c=nm._ph||(nm._ph={}), a=c[p];
 if(!a){a=c[p]=[]; for(var k=nm.s.indexOf(p);k>=0;k=nm.s.indexOf(p,k+1))a.push(k);}
 var i=sortedAtLeast(a,lo);
 return i<a.length&&a[i]+p.length<=hi;}
function sniffTense(t,nm,hits){
 var n=nm.s.length;
 hits.forEach(function(h){
  if(h.neg)return;
  var f=Math.max(clauseFloor(t,nm,h.at),0), c=clauseCeil(t,nm,h.at);
  /* the old before was nm.s.slice(f,h.at)+' ', the old after
     nm.s.slice(h.at,c)+' '; see phraseIn for why these bounds are the same */
  var bEnd=h.at+1, aEnd=Math.min(c+1,n);
  var pastVoid=phraseIn(nm,' used to ',f,bEnd)&&
   (phraseIn(nm,' anymore ',h.at,aEnd)||phraseIn(nm,' any more ',h.at,aEnd)||phraseIn(nm,' no longer ',h.at,aEnd));
  var condVoid=phraseIn(nm,' if ',f,bEnd)&&phraseIn(nm,' would ',h.at,aEnd);
  if(pastVoid||condVoid){h.neg=true; h.negw=pastVoid?'used to':'if'; h.negAt=h.at;}});}
/* ============================================================
   A FEELING LET GO IS NOT A FEELING HELD. Measured 28 December: "I finally
   let go of anger" read Anger at the solar plexus, exactly "I am angry", so
   good news added charge. A word said to be released, freed from or gone is
   set aside with the same h.neg a no sets, so it is listed, drawn struck and
   counted nowhere. It is never subtracted.

   NARROW ON PURPOSE. A miss keeps the old reading; a false hit hides a real
   weight. So the release has to be said as done: the writer's own verb
   straight before the word ("I let go of"), "free of" or "no longer" before
   it, or "is gone" after it. One word of wanting, trying, failing, doubt or
   not yet in the same stretch keeps the word counted, and so does a question,
   letting it out at somebody, or saying it came back.
   Not asked by the safety read (engine/safe.js), which is unchanged.
   ============================================================ */
var FREED_HELD=/ (not|never|cant|cannot|couldnt|dont|didnt|doesnt|havent|hasnt|hadnt|wont|wouldnt|isnt|arent|wasnt|aint|want|wants|wanted|wish|wished|need|needs|needed|try|tries|tried|trying|should|must|if|unless|hope|hoping|going|gonna|will|would|can|could|might|may|how|unable|struggle|struggling|hard|whether|thought|almost|nearly|barely|pretend|pretending) /;
var FREED_LIST='(?: (?:the|my|that|this|these|those|all|any|some|every|of|old|last|being|feeling|feelings|so|much|and|or|_f))*';
var FREED_ADV='(?: (?:finally|just|really|actually|completely|fully|totally|now|also|officially|today))*';
var FREED_I='(?:^(?= (?:finally|today) )| (?:i|ive|i have|we|weve|and))'+FREED_ADV;
var FREED_BEFORE=[
 new RegExp(FREED_I+' (let go of|released|overcame|got over|got rid of|gotten rid of|dropped|shook off|moved past|got past)'+FREED_LIST+' $'),
 new RegExp(' (?:able|managed)(?: finally)? to (let go of|release|overcome|get over|get rid of|drop|shake off)'+FREED_LIST+' $'),
 new RegExp(' (?:i am|im)'+FREED_ADV+'(?: so)? (over)'+FREED_LIST+' $'),
 new RegExp(' (free of|free from|freed of|freed from)'+FREED_LIST+' $'),
 new RegExp(' (no longer)(?: (?:feel|am|have|carry|hold|holding|carrying|feeling))?'+FREED_LIST+' $')];
var FREED_END='(?= $| (?:me $|now |today |and |but |for good |completely |at last ))';
var FREED_AFTER=new RegExp('^(?: (?:and|or|the|my|_f))*(?: (?:is|has|are|have))?(?: (?:finally|now|completely|all|just))*'
 +' (?:gone|lifted|passed|left|went away|dissolved|disappeared|melted away|behind me|no longer there)'+FREED_END);
var FREED_RUNS=/^ no longer (?:runs|controls|owns|rules|holds|has) /;
var FREED_BACK=/ (?:came|comes|coming|crept|creeps) back | (?:is|are) back /;
function sniffFreed(t,nm,hits){
 var ws=null, feel={}, ends={};
 hits.forEach(function(h){
  if(h.neg||h.band==='coherent'||h.at==null)return;
  if(!ws){ws=wordsOf(t,nm);
   hits.forEach(function(o){
    if(o.band==='coherent'||o.at==null||o.t==='i shook')return;
    for(var k=wsAt(ws,o.at),n=String(o.t).split(' ').length;n>0&&ws[k];n--,k++)feel[k]=1;});
   /* a sentence that ends in a question mark asks, it does not report */
   ws.forEach(function(w,k){if(!ws[k+1]||ws[k+1].c!==w.c)ends[w.c]=/^[^.!;\n]*\?/.test(t.slice(w.e));});}
  var i=wsAt(ws,h.at), n=String(h.t).split(' ').length;
  if(!ws[i]||ends[ws[i].c])return;
  var c=ws[i].c, a=i, z=i+n;
  while(a>0&&ws[a-1].c===c&&!/^(but|because|then)$/.test(ws[a-1].w))a--;
  while(ws[z]&&ws[z].c===c)z++;
  var say=function(from,to){var o=' '; for(var k=from;k<to;k++)o+=(feel[k]?'_f':ws[k].w)+' '; return o;};
  var before=say(a,i), after=say(i+n,z), next=ws[i+n]&&ws[i+n].c===c?ws[i+n].w:'';
  if(FREED_HELD.test(before))return;
  var whole=' '; ws.forEach(function(w){if(w.c===c||w.c===c+1)whole+=w.w+' ';});
  if(FREED_BACK.test(whole)||/ (?:anything|nothing) but | far from /.test(whole))return;
  var set=function(word,at){h.neg=true; h.negw=word; h.negAt=at;};
  if(h.t==='i shook'&&next==='off')return set(null,h.at);
  /* "let go of my anger on him" is the anger landing on somebody */
  if(!/^(on|at|onto|toward|towards|into|out)$/.test(next))
   for(var r=0;r<FREED_BEFORE.length;r++){
    var m=before.match(FREED_BEFORE[r]); if(!m)continue;
    var head=before.slice(0,before.lastIndexOf(' '+m[1]+' '));
    var k=a+head.split(' ').filter(Boolean).length;
    return set(m[1],ws[k]?ws[k].at:h.at);}
  if(new RegExp(FREED_I+' let'+FREED_LIST+' $').test(before)&&/^ go (?:$|of |today |now |at last |finally )/.test(after))return set('let',h.at);
  if(new RegExp(FREED_I+' left'+FREED_LIST+' $').test(before)&&/^ behind /.test(after))return set('left',h.at);
  if(/ (when|until|before|once) /.test(before))return;
  if(FREED_AFTER.test(after)||FREED_RUNS.test(after))set(null,h.at);});}
/* ============================================================
   WHOSE CHARGE, package S2 of REVIEW-sniffer-audit-2026-10-09.md, ruling 2,
   and guard 2 of SNIFFER_SPEC.md, "never score another person". Measured on
   main before this: "he shouted at me" read Anger 24 at the solar plexus,
   exactly "I shouted at him", and "he is furious" exactly "I am furious".

   THE RULE, AS RULED. A charge word whose clear subject in its own comma
   group is a third person, with no first person between that subject and the
   word, is held: the hit is kept, flagged other with who it was, parseStory
   lists it in others and counts it nowhere. No subject, or a first person
   subject, is the writer, which is what a journal is. An unclear subject is
   held too, and flagged unclear, so a page can say it is unclear rather than
   say it is someone else's.

   HOW A SUBJECT IS FOUND, read backward from the word through its own comma
   group (wordsOf's g), nearest first, so the first person or third person
   met first decides:
     a first person (WHO_ME)    the writer, and the read stops. "he made me
                                furious" is the writer's.
     he, she, they (WHO_SUBJ)   someone else. These are subjects by their
                                form, wherever they stand.
     a person, opening a clause someone else, when the phrase opens its clause:
                                the group's first word, or after a word in
                                WHO_OPEN ("and", "when", "then", "like").
                                A person is a word in LEXKIN or in Source AI's
                                own contact cues, SRC_DIM_CUE.contact, read
                                from there and not retyped, with its "my",
                                "the" or "her" in front. After a verb it is who
                                was spoken to, "I called my mother and was
                                furious", and the read steps past it, its "my"
                                with it.
     his, her, their opening    someone else's: "her anger scared me".
       a clause
     a name opening a clause    a capital that does not start its sentence,
                                after a word in WHO_OPEN or at a comma: "then
                                Sarah screamed". A capital after "to" is a
                                place. A name that starts its sentence cannot
                                be told from any other first word, and is read
                                as the writer's, which is named in GAPS.
     you, opening a clause      unclear: generic "you" is often the writer and
                                sometimes not, so it is held and says so.
   And straight before the word, his, her, their, him or them makes it theirs:
   "her anger", "I made her cry", "I saw him crying".

   A DENIAL IS A DENIAL WHOEVER SAID IT. A hit sniffDeny flagged is not read
   again here, so it is listed once. A coherent word is never held, for the
   reason S1 gives: holding a word that subtracts would raise a reading.

   A LOSS IS THE WRITER'S, WHOEVER IT HAPPENED TO. Measured on the first cut
   of this reader: "My father died and I feel ashamed" lost its grief at the
   heart, and "I've been on my own since he died" fell from 50 to 22, because
   "my father" and "he" are the subjects of "died". The ruling is about
   another person's feelings and doings, "he is furious", "he shouted at me".
   A death or a loss is neither: it happens to the one who is gone and the
   charge the lexicon gives it, grief at the heart, is carried by the one left.
   lexicon.js wrote its grief and loss block for exactly this, "a father
   dying" read as nothing before it. So a hit in WHO_LOSS, or a synonym or
   fold of one by LEXMETA.from ("killed himself", "took his own life",
   "funerals", "divorced"), is never held. Told that a father's death is
   about someone else, a bereaved person would be told the worst thing this
   product could say. The list is the heads of that block and of the
   grieving family, and the gate holds each one as a heart key.

   NOT A CLINICAL CLAIM AND NOT A MODEL. It is a few grammar words and two
   tables the engine already has, and every hold names the word that decided
   it in who, so a person and a reviewer can both see why. */
var WHO_ME=['i','im','ive','id','me','my','mine','myself','we','us','our','ours','ourselves','weve'];
var WHO_SUBJ=['he','she','they','hes','shes','theyre','theyve','theyll','theyd','hed'];
var WHO_POSS=['his','her','their'];
var WHO_OBJ=['him','them'];
var WHO_YOU=['you','youre','youve','youd','youll'];
var WHO_DET=['my','his','her','their','our','your','the','a','an'];
var WHO_OPEN=['and','but','then','when','while','because','cause','so','after','before','until','till',
 'as','if','since','or','that','though','although','once','whenever','where','why','how','like',
 'now','today','yesterday','tonight','again','also','just','still','even','suddenly','finally','later'];
var WHO_LOSS=['died','death','dying','passed away','grief','mourning','mourn','bereaved','loss','funeral',
 'buried','widowed','miscarriage','stillborn','grieving'];
/* A NAME THAT STARTS ITS SENTENCE, P1-1 of the inference audit, 23 October.
   The rule above reads a capital that does not start its sentence, and named
   the one that does in GAPS: "Sarah screamed at me and I froze" put Sarah's
   screaming on the writer as the writer's own anger, and that is how most
   people begin a sentence about someone. A capitalised first word is now
   unclear, held and shown with its sentence ("Write it with I if it is
   yours"), unless it is a word this reader already knows: a pronoun or a
   person word, a word in the lexicon or the degree table, a clause opener or
   a negator, a place in the body, or one of the common first words below,
   which are what a sentence about the writer's own day starts on. Holding a
   writer's own word costs them one line of text; scoring Sarah's anger on
   them costs the reading. */
var WHO_OPENER=['the','a','an','this','that','these','those','it','its','there','here','what','which','who',
 'whose','why','how','where','when','everything','nothing','something','anything','everyone','someone',
 'anyone','everybody','somebody','nobody','all','some','most','many','much','more','less','one','each',
 'every','both','either','neither','no','yes','ok','okay','well','oh','today','tonight','yesterday',
 'tomorrow','morning','afternoon','evening','night','week','weekend','day','last','next','first','then',
 'after','before','during','since','later','earlier','again','still','even','just','only','also','maybe',
 'perhaps','probably','really','honestly','sometimes','often','always','usually','never','work','life',
 'home','school','things','sleep','money','dinner','lunch','breakfast','traffic','weather','coffee','job',
 'monday','tuesday','wednesday','thursday','friday','saturday','sunday','january','february','march',
 'april','may','june','july','august','september','october','november','december',
 'feel','felt','feeling','was','been','being','got','getting','woke','spent','kind','kinda','sort',
 'pretty','super','bit','kept','went'];
/* THE LAST ROW IS THE WRITER WITH THE I LEFT OFF, 18 November, reopening
   SZA4. "Felt furious all day." read nothing while "felt furious all day."
   and "I felt furious all day." both read solar: a diary drops its subject,
   the phone capitalises the verb it starts on, and felt was not a word this
   reader knew, so whoStartName took it for a name and held the writer's own
   anger as someone else's. The plural strip SZA4 added cannot reach it,
   because a past tense is not a plural. These are the words a subjectless
   sentence about the writer opens on, a verb of feeling or being with no
   subject, or a hedge (kind of, pretty, a bit) in front of one; feels is
   reached through the plural strip from feel and is not listed twice.
   A real name is untouched, because none of these is one. */
function whoKnown0(w){
 var own=function(o){return Object.prototype.hasOwnProperty.call(o,w);};
 if(own(LEX)||own(ADJ2CHG)||own(LEXMOD))return true;
 if([WHO_ME,WHO_SUBJ,WHO_POSS,WHO_OBJ,WHO_YOU,WHO_DET,WHO_OPEN,WHO_LOSS,WHO_OPENER,SOMA_PLACE_WORDS,LEXKIN]
  .some(function(l){return l.indexOf(w)>=0;}))return true;
 if(typeof SRC_NEG!=='undefined'&&SRC_NEG.indexOf(w)>=0)return true;
 return Object.keys(SRC_DIM_CUE).some(function(k){return SRC_DIM_CUE[k].indexOf(w)>=0;});}
/* TASKS.md SZA4. WHO_OPENER and the other known-word lists name only the
   singular ("morning", "day", "week"), so a plain plural opener ("Mornings
   were awful.") matched nothing, read as an unrecognised proper name, and
   dropped the writer's own feeling as unclear whose it was. One extra check
   against the word with a trailing s stripped, never recursed further,
   catches the plural of anything already known without touching how a
   genuinely unknown word (a name: Sarah, Mark) is held, which is the
   mechanism this file's own P1-1 ruling (5e070512) built on purpose. */
function whoKnown(w){
 if(whoKnown0(w))return true;
 return w.length>1&&w.charAt(w.length-1)==='s'&&whoKnown0(w.slice(0,-1));}
function whoStartName(t,ws,j){
 return (j===0||ws[j-1].c!==ws[j].c)&&/^[A-Z][a-z]+$/.test(t.slice(ws[j].s,ws[j].e))&&!whoKnown(ws[j].w);}
function whoLoss(h){
 var m=LEXMETA[h.t];
 return WHO_LOSS.indexOf(h.t)>=0||!!(m&&m.from&&WHO_LOSS.indexOf(m.from)>=0);}
function whoPerson(w){
 if(WHO_SUBJ.indexOf(w)>=0||WHO_POSS.indexOf(w)>=0||WHO_OBJ.indexOf(w)>=0)return false;
 return LEXKIN.indexOf(w)>=0||SRC_DIM_CUE.contact.indexOf(w)>=0;}
/* a phrase starting at word k opens its clause: the first word of its comma
   group, or straight after a word that opens a clause */
function whoOpens(ws,k){return k===0||ws[k-1].g!==ws[k].g||WHO_OPEN.indexOf(ws[k-1].w)>=0;}
/* A VERB DONE TO THE WRITER NAMES THE WRITER'S FEELING, TASKS.md round SK,
   item SK10. "My boss humiliated me" read as the boss's own word: the
   backward scan below meets "boss" first and holds the whole hit as someone
   else's, so the one thing the sentence actually says, that the speaker was
   humiliated, was never heard at all. humiliated, embarrassed and shamed
   name what was done TO a person, not what the doer felt, which is the
   opposite of angry, furious and the rest of WHO_SUBJ's family, where the
   subject is the one feeling it. So when the word straight after the hit,
   in its own comma group, names the writer (WHO_ME's object forms, me and
   myself, the only two that can sit there), the hit is the writer's
   whoever did the humiliating, and the backward scan below never runs. */
var WHO_DONE_TO=['humiliated','embarrassed','shamed',
 /* 24 December: the rest of the same family, each a thing done TO somebody.
    Shouted, yelled, screamed and lied stay out: those are the doer's, by the
    S2 ruling, until he rules otherwise. */
 'humiliates','embarrasses','ignored','ignores','ignoring','rejected','rejects','abandoned','abandons','betrayed','betrays',
 'betraying','cheated','deceived','manipulated','manipulates','bullied','bullies','belittled','patronised','patronized','insulted','insults',
 'mocked','mocks','ridiculed','ridicules','teased','excluded','excludes','neglected','neglects','dismissed','criticised','criticized',
 'threatened','frightened','frightens','terrified','hurt','hurts','crushed','devastated','disrespected','conned','tricked',
 'gaslighted','invalidated','undervalued','deserted','interrupted','upset','upsets','disappointed','annoys','disgusts','infuriates','irritates'];
function whoDoneToMe(ws,i){
 var nx=ws[i+1];
 return WHO_DONE_TO.indexOf(ws[i].w)>=0&&!!nx&&nx.g===ws[i].g&&(nx.w==='me'||nx.w==='myself');}
function whoOf(t,ws,i){
 var g=ws[i].g, j, w, k;
 if(whoDoneToMe(ws,i))return null;
 if(i>0&&ws[i-1].g===g&&(WHO_POSS.indexOf(ws[i-1].w)>=0||WHO_OBJ.indexOf(ws[i-1].w)>=0))
  return {k:i-1,j:i-1};
 for(j=i-1;j>=0&&ws[j].g===g;j--){
  w=ws[j].w;
  if(WHO_ME.indexOf(w)>=0)return null;
  if(WHO_SUBJ.indexOf(w)>=0)return {k:j,j:j};
  if(whoPerson(w)){
   k=j;
   if(k>0&&ws[k-1].g===g&&LEXKIN.indexOf(ws[k-1].w+' '+w)>=0)k--;
   if(k>0&&ws[k-1].g===g&&WHO_DET.indexOf(ws[k-1].w)>=0)k--;
   if(whoOpens(ws,k))return {k:k,j:j};
   j=k; continue;}
  if(WHO_POSS.indexOf(w)>=0&&whoOpens(ws,j))return {k:j,j:j};
  if(WHO_YOU.indexOf(w)>=0&&whoOpens(ws,j))return {k:j,j:j,unclear:true};
  if(j>0&&ws[j-1].c===ws[j].c&&/^[A-Z][a-z]+$/.test(t.slice(ws[j].s,ws[j].e))&&whoOpens(ws,j))
   return {k:j,j:j};
  if(whoStartName(t,ws,j))return {k:j,j:j,unclear:true};}
 return null;}
/* A reported yes/no question is a mention, not the writer's assertion.
   Bound this to an explicit other speaker asking if/whether I/we felt or
   was something, with only a small degree/negation modifier before the hit.
   Do not carry the scope through a new predicate or comma group. */
function whoQuestion(t,ws,i){
 var g=ws[i].g, j=i-1;
 function at(k){return k>=0&&ws[k].g===g?ws[k].w:'';}
 if(/^(very|really|so|quite|still)$/.test(at(j)))j--;
 if(at(j)==='not')j--;
 if(!/^(felt|feel|was|am|were|are|wasnt|arent|werent)$/.test(at(j--)))return null;
 if(!/^(i|we)$/.test(at(j--)))return null;
 if(!/^(if|whether)$/.test(at(j--)))return null;
 if(/^(me|us)$/.test(at(j)))j--;
 if(!/^(asked|asks)$/.test(at(j)))return null;
 return whoOf(t,ws,j);
}
/* ============================================================
   WHAT ANOTHER PERSON DID TO THE WRITER LANDS ON THE WRITER, 21 December, the
   owner's order: a negative story told in Talk has to be detected, stored as
   imprints and be there to run as a release. Measured on ada754ddd: "My boss
   is such a perfectionist and my dad used to do the same thing to me" read
   nothing at all (0 imprints, no target, so the model was handed no hint and
   the release queue offered nothing), and "my boss yelled at me" was filed
   under others and counted nowhere. S2 above holds a third person's own
   feeling off the writer, and that stays: "he is furious" is his. What S2
   also swallowed was the other half of a story, the thing done to the writer,
   which is the charge they carry. Two reads, both made around S2:

     promoted   a hit S2 held, said with a clear person, whose own sentence
                has a me or an us just after it ("yelled at me", "left me"),
                is what was done to the writer. It stops being other and is
                counted, flagged received, and who keeps the person.
     behaviour  RECV_ACT words are not in the lexicon because they are
                nobody's feeling: perfectionist, controlling, left. Said of
                a person word (my boss, my dad, a partner) in the same
                comma group, up to RECV_SPAN words earlier, they put charge
                on the writer at the seat the table gives. "the same thing
                to me" repeats the nearest earlier one, which is how the
                second half of one story is heard as a second mention.
   A behaviour word is made before sniffDeny so "my boss is not controlling"
   is denied like any other word, and sniffWho skips it, because the person
   named in front of it is who did it and not whose feeling it is. */
var RECV_PERSON=['boss','manager','teacher','coach','friend','colleague','coworker','mate','neighbour','neighbor','landlord','uncle','aunt','cousin','stepdad','stepmom','stepmother','stepfather','lover'];
var RECV_ACT={
 perfectionist:['solar',18],perfectionistic:['solar',18],demanding:['solar',18],strict:['solar',16],controlling:['solar',20],
 controlled:['solar',20],micromanaged:['solar',20],micromanaging:['solar',20],bossy:['solar',16],harsh:['solar',18],
 unforgiving:['solar',18],nagging:['solar',16],nagged:['solar',16],pushy:['solar',16],
 judgmental:['sacral',20],judgemental:['sacral',20],condescending:['sacral',20],sarcastic:['sacral',16],
 mocked:['sacral',22],mocking:['sacral',22],patronising:['sacral',20],patronizing:['sacral',20],
 left:['heart',24],leaves:['heart',22],leaving:['heart',22],cheated:['heart',24],lied:['heart',22],
 cold:['heart',18],distant:['heart',18],absent:['heart',20],withdrawn:['heart',18],unavailable:['heart',18],
 hit:['root',24],hits:['root',24],slapped:['root',24],beat:['root',26],threatened:['root',24],
 unpredictable:['root',20]};
var RECV_SPAN=6;
var RECV_ECHO=[' the same thing to me ',' the same to me ',' the same with me ',' the same thing with me ',' that to me ',' it to me '];
function recvIsPerson(w){return LEXKIN.indexOf(w)>=0||RECV_PERSON.indexOf(w)>=0;}
function recvPerson(ws,i){
 for(var j=i-1;j>=0&&i-j<=RECV_SPAN;j--){
  if(ws[j].g!==ws[i].g)return null;
  if(recvIsPerson(ws[j].w))return ws[j];}
 return null;}
function sniffReceivedMake(t,nm,hits){
 var ws=wordsOf(t,nm), made=[], taken={};
 hits.forEach(function(h){taken[h.at]=1;});
 ws.forEach(function(w,i){
  var row=RECV_ACT[w.w]; if(!row||taken[w.at])return;
  var who=recvPerson(ws,i); if(!who)return;
  /* done to somebody else, "his dad left them", is not the writer's */
  if(ws[i+1]&&ws[i+1].g===w.g&&/^(him|them|her)$/.test(ws[i+1].w))return;
  made.push({t:w.w,kind:'word',band:row[0],amt:row[1],fet:null,at:w.at,received:true,who:who.w});});
 RECV_ECHO.forEach(function(ph){
  var at=nm.s.indexOf(ph);
  while(at>=0){
   var prev=null;
   made.forEach(function(m){if(m.at<at&&(!prev||m.at>prev.at))prev=m;});
   var wi=-1; ws.forEach(function(x,k){if(x.at===at)wi=k;});
   if(prev&&!taken[at]&&wi>=0){
    var e={t:ph.trim(),kind:'word',band:prev.band,amt:prev.amt,fet:null,at:at,received:true,who:prev.who,echo:true};
    for(var j=wi-1;j>=0;j--){if(ws[j].c!==ws[wi].c)break; if(recvIsPerson(ws[j].w)){e.who=ws[j].w;break;}}
    made.push(e); taken[at]=1;}
   at=nm.s.indexOf(ph,at+1);}});
 made.forEach(function(m){hits.push(m);});
 hits.sort(function(a,b){return a.at-b.at;});}
function sniffReceivedPromote(t,nm,hits){
 var ws=null, byAt=null;
 hits.forEach(function(h){
  if(!h.other||h.question||h.unclear||h.neg||h.band==='coherent'||h.kind==='adj')return;
  /* only a person the writer names as theirs, my boss, my dad: a bare he, she or a name is held, as the S2 gate rules */
  if(!/^my /.test(String(h.who||''))||!recvIsPerson(String(h.who).split(' ').pop()))return;
  if(!ws){ws=wordsOf(t,nm); byAt={}; ws.forEach(function(w,i){byAt[w.at]=i;});}
  var i=byAt[h.at]; if(i===undefined)return;
  for(var j=i+1;j<ws.length&&j<=i+4&&ws[j].c===ws[i].c;j++){
   if(ws[j].w==='me'||ws[j].w==='us'){delete h.other; h.received=true; return;}}});}
function sniffWho(t,nm,hits){
 var ws=null, byAt=null;
 hits.forEach(function(h){
  if(h.received||h.own)return;
  /* a saying with the me already in it, "left me for", "hit me", is about the me */
  if(h.kind!=='adj'&&/ (for|out|down|small|back)$/.test(h.t)&&/\bme\b/.test(h.t)&&!h.neg)return;
  if(h.theirs){h.other=true; h.whoAt=h.at; h.who='them'; return;}
  if(!ws){ws=wordsOf(t,nm); byAt={}; ws.forEach(function(w,i){byAt[w.at]=i;});}
  var i=byAt[h.at]; if(i===undefined)return;
  var q=whoQuestion(t,ws,i);
  if(q){
   h.question=true; h.other=true; h.whoAt=ws[q.k].at;
   h.who=ws.slice(q.k,q.j+1).map(function(x){return x.w;}).join(' ');
   // A negation inside the question is not the writer's denial either.
   if(h.neg){delete h.neg;delete h.negw;delete h.negAt;}
   return;
  }
  if(h.band==='coherent'||h.neg||whoLoss(h))return;
  var r=whoOf(t,ws,i); if(!r)return;
  h.other=true; h.whoAt=ws[r.k].at;
  h.who=ws.slice(r.k,r.j+1).map(function(x){return x.w;}).join(' ');
  if(r.unclear)h.unclear=true;});}
/* ============================================================
   WHO HANDED IT DOWN. See ORIGIN_VERB and ORIGIN_GENERIC in the lexicon for
   the ruling this answers. Reads like sniffWho, after it, and only adds
   origin and originWho to a hit sniffWho and sniffDeny already kept: a hit
   already set aside, denied or about someone else, is left alone, because
   this only tags what is already being counted as the writer's own.

   A hit is handed down when its own sentence (wordsOf's c, the same unit
   sniffDeny's clauseFloor cuts on) carries an ORIGIN_GENERIC phrase
   anywhere at all, or carries a LEXKIN word straight followed by an
   ORIGIN_VERB phrase. Both lists are closed text, found the way scanStory
   finds every phrase, bounded by a leading and trailing space. */
function originFrames(nm){
 var src=nm.s, out=[];
 ORIGIN_GENERIC.forEach(function(ph){
  var at=src.indexOf(' '+ph+' ');
  while(at>=0){out.push({at:at,who:'family'}); at=src.indexOf(' '+ph+' ',at+1);}});
 LEXKIN.forEach(function(kw){
  ORIGIN_VERB.forEach(function(v){
   var ph='my '+kw+' '+v, at=src.indexOf(' '+ph+' ');
   while(at>=0){out.push({at:at,who:kw}); at=src.indexOf(' '+ph+' ',at+1);}});});
 return out;}
function originOf(t,nm,hits){
 var ws=null, byAt=null, frames=null;
 hits.forEach(function(h){
  if(h.neg||h.other||h.band==='coherent')return;
  if(frames===null)frames=originFrames(nm);
  if(!frames.length)return;
  if(!ws){ws=wordsOf(t,nm); byAt={}; ws.forEach(function(w,i){byAt[w.at]=i;});}
  var i=byAt[h.at]; if(i===undefined)return;
  var hit=frames.filter(function(f){
   var j=byAt[f.at]; return j!==undefined&&ws[j].c===ws[i].c;})[0];
  if(!hit)return;
  h.origin='superego'; h.originAt=hit.at; h.originWho=hit.who;
  h.originCat=originCategory(hit.who);});}
/* ANCESTRAL AND GENERATIONAL ARE ONE CATEGORY, not two, round TD, 8
   November, his own words, asked directly whether they split: "Let's
   combine ancestral and generational. They're the same thing." Two
   categories, not four: parental, a parent who raised you, and ancestral,
   everyone further back or further out, generational folded into it
   rather than kept as its own row. A word this project has no cue for yet
   (grandparent beyond the two already in LEXKIN, a great-grandparent, a
   named ancestor) still reads ancestral, the wider of the two, rather than
   reading nothing. */
var ORIGIN_PARENTAL=['mum','mom','mother','dad','father'];
function originCategory(who){
 return ORIGIN_PARENTAL.indexOf(who)>=0?'parental':'ancestral';}
/* ORIGIN, THE WHOLE RECORD, 15 November. originCat above is a property of
   one hit from one parseStory() call, which is why Patterns (ui/stdash.js)
   could only ever read the open draft: a stored entry (exdepth.js's
   rec.story.entries.push) keeps its own real text but never the hits a
   parse of it produced, so there was no whole-record count anywhere to
   read. Nothing here is stored differently or parsed a second way: this
   is the same originOf/originCategory call the draft already runs, over
   every entry's own real text in turn, exactly what the Psyche stack's
   own header calls "a real summary of the same record," not a new kind
   of reading. Derived only, same as the chain: nothing written back,
   recomputed on every call, free to answer differently right after a
   release or an edit changes what the entries say. */
function originWhole(p){
 var count={parental:0,ancestral:0}, hits=[], cache=parseCacheFor(p), soul=p&&p.soul;
 ((p&&p.story&&p.story.entries)||[]).forEach(function(e){
  if(!e||typeof e.text!=='string'||!e.text.trim())return;
  var parsed=parseStoryEntryCached(e,cache,soul);
  (parsed.hits||[]).forEach(function(h){
   if(!h.originCat||count[h.originCat]===undefined)return;
   count[h.originCat]++;
   hits.push({t:h.t,who:h.originWho,fet:h.fet,charge:h.charge,cat:h.originCat,at:e.t});});});
 return {count:count,hits:hits};}
/* ============================================================
   EVERYDAY TALK, 24 December. engine/data/everyday.js holds the sayings and
   says what a row is; this is the one place they are matched. The owner asked
   whether the sniffer finds "all the patterns across the body" and whether it
   is "fuzzy". Measured before it: 41 of the 108 addresses could be reached,
   because a word could only name a seat and a seat always handed its charge to
   its first four addresses.

   FOUR THINGS, each small and each inspectable:
     endings   everyStem folds a word to its stem, so one saying carries every
               tense. A stem is only ever compared inside a saying of several
               words or against a list, never let loose on the lexicon: LEX's
               own note on why a stemmer is the wrong instrument there stands.
     sayings   everyScan matches a row over the words as spoken, stepping over
               small words, in one sentence.
     spelling  everySpell, called by normMap, so there is still one copy of the
               text and one set of offsets.
     things    everyPlain drops a feeling word that is about a thing.

   WHAT A SAYING MAY CLAIM. The person did not say the address and did not say
   the feeling, so every imprint made here is inferred, which is the flag that
   already keeps a name off the page. A word that names its own feeling always
   outranks a saying around it. */
var EVERY_IRR={am:'be',is:'be',are:'be',was:'be',were:'be',been:'be',being:'be',has:'have',had:'have',having:'have',
 did:'do',does:'do',done:'do',doing:'do',could:'can',went:'go',gone:'go',goes:'go',going:'go',got:'get',gotten:'get',getting:'get',
 gives:'give',gave:'give',given:'give',giving:'give',took:'take',taken:'take',made:'make',said:'say',told:'tell',
 left:'leave',felt:'feel',kept:'keep',lost:'lose',losing:'lose',found:'find',thought:'think',knew:'know',known:'know',saw:'see',
 seen:'see',came:'come',coming:'come',ran:'run',running:'run',fell:'fall',fallen:'fall',broke:'break',broken:'break',spoke:'speak',spoken:'speak',
 slept:'sleep',woke:'wake',ate:'eat',eaten:'eat',drank:'drink',drunk:'drink',threw:'throw',thrown:'throw',
 hid:'hide',hidden:'hide',hiding:'hide',held:'hold',stood:'stand',sat:'sit',sitting:'sit',lay:'lie',laid:'lie',lied:'lie',lying:'lie',lies:'lie',
 bit:'bite',biting:'bite',bitten:'bite',blew:'blow',blown:'blow',bought:'buy',brought:'bring',began:'begin',chose:'choose',chosen:'choose',dug:'dig',digging:'dig',
 drove:'drive',driven:'drive',driving:'drive',forgot:'forget',forgotten:'forget',forgetting:'forget',forgave:'forgive',forgiven:'forgive',
 hung:'hang',heard:'hear',led:'lead',lent:'lend',meant:'mean',met:'meet',paid:'pay',rang:'ring',rung:'ring',sent:'send',
 shook:'shake',shaken:'shake',shot:'shoot',sold:'sell',stole:'steal',stolen:'steal',stuck:'stick',swore:'swear',sworn:'swear',
 taught:'teach',tore:'tear',torn:'tear',wore:'wear',worn:'wear',won:'win',winning:'win',wrote:'write',written:'write',writing:'write',rewrote:'rewrite',redid:'redo',
 beat:'beat',beaten:'beat',beating:'beat',hitting:'hit',hits:'hit',putting:'put',puts:'put',cutting:'cut',letting:'let',lets:'let',stopped:'stop',stopping:'stop',
 shitting:'shit',setting:'set',getaway:'get',women:'women',men:'men',kids:'kid',children:'children',knees:'knee',died:'die',dying:'die',dies:'die',
 crying:'cry',cried:'cry',cries:'cry',trying:'try',tried:'try',tries:'try',yes:'yes',this:'this',his:'his',us:'us',its:'it',was_:'be',less:'less',
 always:'always',guess:'guess',boss:'boss',mess:'mess',messes:'mess',messed:'mess',messing:'mess',needs:'need',need:'need',nothing:'nothing',something:'something',anything:'anything',
 everything:'everything',thing:'thing',things:'thing',king:'king',ring:'ring',bring:'bring',sing:'sing',morning:'morning',evening:'evening',during:'during',
 wedding:'wedding',weddings:'wedding',red:'red',bed:'bed',beds:'bed',speed:'speed',hundred:'hundred',feed:'feed',jumped:'jump',seeing:'see',agreed:'agree',agrees:'agree',
 texted:'text',texting:'text',better:'better',redundant:'redundant',flat:'flat',bothered:'bother',arsed:'arse',mum:'mum',news:'news',christmas:'christmas',
 bills:'bill',bus:'bus',alas:'alas',gas:'gas',plus:'plus',versus:'versus',across:'across',unless:'unless',success:'success',perhaps:'perhaps'};
var EVERY_STEM=Object.create(null);
function everyStem(w){
 if(EVERY_STEM[w]!==undefined)return EVERY_STEM[w];
 var o=w, irr=Object.prototype.hasOwnProperty.call(EVERY_IRR,w)?EVERY_IRR[w]:null, r;
 if(irr)r=irr;
 else{
  r=w;
  if(r.length>4&&/ies$/.test(r))r=r.slice(0,-3)+'y';
  else if(r.length>4&&/ied$/.test(r))r=r.slice(0,-3)+'y';
  else if(r.length>4&&/(ss|x|z|ch|sh)es$/.test(r))r=r.slice(0,-2);
  else if(r.length>3&&/[^su]s$/.test(r))r=r.slice(0,-1);
  if(r.length>4&&/ing$/.test(r)&&/[aeiouy]/.test(r.slice(0,-3)))r=r.slice(0,-3);
  else if(r.length>3&&/ed$/.test(r)&&/[aeiouy]/.test(r.slice(0,-2)))r=r.slice(0,-2);
  if(r!==w&&/([bdfgklmnprtz])\1$/.test(r)&&!/(ll|ss|zz|ff)$/.test(r))r=r.slice(0,-1);
  /* a silent e goes from both sides, so hope, hoping and hoped meet */
  if(r.length>3&&/[^aeiou]e$/.test(r))r=r.slice(0,-1);}
 if(irr&&r.length>3&&/[^aeiou]e$/.test(r))r=r.slice(0,-1);
 EVERY_STEM[o]=r; return r;}
/* one spoken word can be two: cant is can and not */
var EVERY_SPLIT={im:'i be',ive:'i have',id:'i would',youre:'you be',youve:'you have',hes:'he be',shes:'she be',theyre:'they be',
 theyve:'they have',theyd:'they would',weve:'we have',whos:'who be',its:'it be',thats:'that be',theres:'there be',whats:'what be',
 heres:'here be',everyones:'everyone be',everybodys:'everyone be',nobodys:'nobody be',everybody:'everyone',somebody:'someone',anybody:'anyone',
 cant:'can not',cannot:'can not',couldnt:'can not',dont:'do not',doesnt:'do not',didnt:'do not',wont:'will not',wouldnt:'would not',
 havent:'have not',hasnt:'have not',hadnt:'have not',isnt:'be not',wasnt:'be not',arent:'be not',werent:'be not',aint:'be not',
 shouldnt:'should not',shouldve:'should have',couldve:'can have',wouldve:'would have',gonna:'go to',wanna:'want to',gotta:'have to',gotten:'get',
 mom:'mum',mam:'mum',mummy:'mum',mother:'mum',father:'dad',daddy:'dad',realise:'realize',recognise:'recognize',ok:'okay',alright:'okay'};
var EVERY_SKIP=wordSet('a an the just really so very actually always still even ever completely totally absolutely literally fucking bloody '
 +'honestly only also kinda basically probably maybe then again now too have do will would keep pretty quite been like s fucking damn proper right');
function wordSet(s){var o=Object.create(null); s.split(' ').forEach(function(w){o[w]=1;}); return o;}
var EVERY_CLASS={
 I:wordSet('i we'), ME:wordSet('me us myself ourselves'), MY:wordSet('my our mine'),
 HIS:wordSet('his her their hers theirs'), NO:wordSet('not never no hardly barely without')};
var EVERY_THEY=wordSet('he she they you someone people everyone anyone who'), EVERY_HIM=wordSet('him her them someone people anyone everyone');
var EVERY_KIN=wordSet('mum dad boss manager teacher coach friend colleague coworker mate neighbour neighbor landlord uncle aunt cousin stepdad '
 +'stepmum stepmom husband wife partner boyfriend girlfriend fiance ex brother sister son daughter kid kids child children parents nan gran grandad '
 +'grandma grandpa man woman guy guys girl girls boy men women family team doctor nurse client customer lads bloke lad lodger flatmate roommate twin baby');
/* a word that names a feeling, but is said of anything: a saying around it
   knows better than it does */
var EVERY_SOFT=wordSet('hate hates hated hurt blank outside apart froze busy critical weak flat empty sick tight tired cold');
/* the spoken words of a text as stems, each knowing which word it came from */
function everyTokens(t,ws){
 var out=[];
 ws.forEach(function(w,i){
  var raw=t.slice(w.s,w.e), apos=/['\u2018\u2019]/.test(raw), x=w.w, parts=null;
  if(Object.prototype.hasOwnProperty.call(EVERY_SPLIT,x))parts=EVERY_SPLIT[x].split(' ');
  else if(apos&&/^(ill|hell|shell|theyll|itll|youll|well)$/.test(x))parts=[x.slice(0,-2),'will'];
  else if(apos&&/^(were|hed|shed|wed)$/.test(x))parts=x==='were'?['we','be']:[x.slice(0,-1),'would'];
  else if(apos&&/s$/.test(x)&&x.length>2)parts=[x.slice(0,-1),'s'];
  else if(x==='no'&&ws[i+1]&&ws[i+1].w==='one'&&ws[i+1].g===w.g)parts=['nobody'];
  else if(x==='one'&&ws[i-1]&&ws[i-1].w==='no'&&ws[i-1].g===w.g)return;
  (parts||[x]).forEach(function(p){
   var name=!parts||parts[1]==='s'?/^[A-Z][a-z]+$/.test(raw.replace(/['\u2018\u2019]s?$/,''))&&p!=='s'&&!whoKnown(p):false;
   out.push({w:p, st:everyStem(p), i:i, c:w.c, g:w.g, ing:/ing$/.test(p), name:name});});});
 return out;}
/* a saying, read once into tokens: {o:[options], q:may be missing, gap} */
function everyCompile(s){
 var toks=[];
 s.split(' ').forEach(function(p){
  if(p==='..'){toks.push({gap:4});return;}
  if(p==='^'||p==='$'){toks.push({edge:p});return;}
  var edge=null; if(p.length>1&&/\$$/.test(p)){edge='$';p=p.slice(0,-1);}
  var q=/\?$/.test(p); if(q)p=p.slice(0,-1);
  if(Object.prototype.hasOwnProperty.call(EVERY_SPLIT,p)){
   EVERY_SPLIT[p].split(' ').forEach(function(x){if(x!=='do'&&x!=='have'&&x!=='will')toks.push(x==='not'?{o:['NO']}:x==='i'?{o:['I']}:{o:[everyStem(x)]});});return;}
  toks.push({o:p.split('|').map(function(x){x=x.replace(/\?$/,''); return /^[A-Z]+$|^=/.test(x)?x
   :everyStem(Object.prototype.hasOwnProperty.call(EVERY_SPLIT,x)&&EVERY_SPLIT[x].indexOf(' ')<0?EVERY_SPLIT[x]:x);}), q:q});
  if(edge)toks.push({edge:edge});});
 return toks;}
Object.keys(EVERY_MOD).forEach(function(k){if(LEXMOD[k]===undefined)LEXMOD[k]=EVERY_MOD[k];});
var EVERY_IDX=null;
/* drop the compiled rows, for a gate that empties the table and puts it back */
function everyReset(){EVERY_IDX=null;SCAN_MEMO_RESET();}
/* the rows, filed under every word they may open on, so a text only tries the
   sayings its own words could start */
function everyIndex(){
 if(EVERY_IDX)return EVERY_IDX;
 var by=Object.create(null), rows=[];
 EVERY.forEach(function(r){
  var n=typeof r[0]==='number'?NODES[r[0]-1]:null, fs=n?null:String(r[0]).split('@');
  if(n?(n.i!==r[0]||!n.cf||!B2K[n.b]):(CHARGES.indexOf(fs[0])<0||!K2BAND[fs[1]]))return;
  r[3].forEach(function(s){
   var weak=s.charAt(0)==='~'; if(weak)s=s.slice(1);
   var tk=everyCompile(s), flat=JSON.stringify(tk);
   rows.push({need:tk.filter(function(k){return k.o&&!k.q&&!k.o.some(function(o){return /^[A-Z]+$/.test(o);});}).map(function(k){return k.o;}), a:r[0], band:n?B2K[n.b]:fs[1], fet:n?n.cf:fs[0], amt:r[1], s:s, weak:weak, tk:tk,
    me:/"(I|ME|MY)"|myself/.test(flat), they:/"(THEY|HIM|HIS)"|nobody|everyon/.test(flat)});});});
 rows.forEach(function(r){
  for(var i=0;i<r.tk.length;i++){
   var k=r.tk[i]; if(k.edge)continue;
   k.o.forEach(function(o){(by[o]=by[o]||[]).push(r);});
   if(!k.q)break;}});
 EVERY_IDX={by:by,rows:rows}; return EVERY_IDX;}
/* does this option hold at token j, and where does it end */
function everyOpt(o,T,j){
 var x=T[j]; if(!x)return -1;
 if(EVERY_CLASS[o])return EVERY_CLASS[o][x.w]?j+1:-1;
 if(o==='THEY'||o==='HIM'){
  if((o==='THEY'?EVERY_THEY:EVERY_HIM)[x.w])return j+1;
  var k=j; if((EVERY_CLASS.MY[x.w]||EVERY_CLASS.HIS[x.w]||x.w==='the'||x.w==='a')&&T[j+1]&&T[j+1].c===x.c)k=j+1;
  if(T[k].name||EVERY_KIN[T[k].w])return T[k+1]&&T[k+1].w==='s'&&T[k+1].i===T[k].i?k+2:k+1;
  return -1;}
 if(o.charAt(0)==='=')return x.w===o.slice(1)?j+1:-1;
 return x.st===o||x.w===o?j+1:-1;}
function everyMatch(tk,pi,T,j,c,start){
 while(pi<tk.length&&tk[pi].edge){
  if(tk[pi].edge==='$'&&T[j]&&T[j].c===c&&T[j].g===T[j-1].g)return -1;
  if(tk[pi].edge==='^'&&j>0&&T[j-1].g===T[j].g)return -1;
  pi++;}
 if(pi>=tk.length)return j;
 var p=tk[pi], n, r;
 if(p.gap){
  for(n=0;n<=p.gap;n++){r=everyMatch(tk,pi+1,T,j+n,c,start); if(r>=0)return r; if(!T[j+n]||T[j+n].c!==c)break;}
  return -1;}
 if(p.q){r=everyMatch(tk,pi+1,T,j,c,start); if(r>=0&&!(T[j]&&p.o.some(function(o){return everyOpt(o,T,j)>=0;})))return r;}
 var x=T[j]; if(!x||x.c!==c)return -1;
 for(var i=0;i<p.o.length;i++){
  n=everyOpt(p.o[i],T,j);
  if(n>=0){r=everyMatch(tk,pi+1,T,n,c,start); if(r>=0)return r;}}
 /* step over a small word, never before the saying has opened. Being is only
    stepped over ahead of a doing word, "i am losing it", because "i was
    robbed" and "i robbed" are not one saying. */
 if(j>start&&(EVERY_SKIP[x.w]||(x.st==='be'&&T[j+1]&&(T[j+1].ing||EVERY_SKIP[T[j+1].w]||EVERY_CLASS.NO[T[j+1].w]))))return everyMatch(tk,pi,T,j+1,c,start);
 return -1;}
/* every saying in a text, longest first, none overlapping another */
function everyScan(t,nm){
 var ws=wordsOf(t,nm), T=everyTokens(t,ws), idx=everyIndex(), found=[], have=Object.create(null), can;
 /* a saying whose plain words are not all in the text is never tried */
 T.forEach(function(x){have[x.st]=1;have[x.w]=1;have['='+x.w]=1;});
 can=new Set(idx.rows.filter(function(r){return r.need.every(function(o){return o.some(function(w){return have[w];});});}));
 if(!can.size)return [];
 for(var j=0;j<T.length;j++){
  var keys=[T[j].st], seen=new Set();
  if(T[j].w!==T[j].st)keys.push(T[j].w);
  keys.push('='+T[j].w);
  Object.keys(EVERY_CLASS).forEach(function(k){if(EVERY_CLASS[k][T[j].w])keys.push(k);});
  if(everyOpt('THEY',T,j)>=0)keys.push('THEY');
  if(everyOpt('HIM',T,j)>=0)keys.push('HIM');
  keys.forEach(function(k){(idx.by[k]||[]).forEach(function(r){
   if(!can.has(r)||seen.has(r))return; seen.add(r);
   var e=everyMatch(r.tk,0,T,j,T[j].c,j); if(e<=j)return;
   found.push({r:r, a:T[j].i, b:T[e-1].i, n:e-j, j:j, e:e});});});}
 found.sort(function(x,y){return y.n-x.n||y.r.tk.length-x.r.tk.length||x.a-y.a||(String(x.r.a)<String(y.r.a)?-1:1);});
 var out=[], toCQ=Object.create(null);
 found.forEach(function(f){
  /* a whole sentence that asks CQ something, "Can you tell me what to do?",
     "What if you get it wrong?", is about the talk and lands nowhere */
  var c=T[f.j].c;
  if(toCQ[c]===undefined){var a=ws.filter(function(x){return x.c===c;}).map(function(x){return x.w;}).join(' '), q=/\byou\b/.test(a)&&typeof srcAct==='function'?srcAct(a):null;
   toCQ[c]=!!(q&&q.act==='ask'&&q.cue===a);}
  if(toCQ[c])return;
  if(out.some(function(o){return f.a<=o.b&&o.a<=f.b;}))return;
  /* a thing one other person did to another is theirs, S2 */
  if(f.r.they&&!f.r.me){for(var q=f.e;q<f.e+2&&T[q]&&T[q].c===T[f.j].c;q++)
   if(/^(him|them|each)$/.test(T[q].w)){f.theirs=true;}}
  /* and what is done to the writer is the writer's, whoever did it: the me
     may come just after the saying, "they didn't ask me" */
  for(q=f.e;q<f.e+3&&T[q]&&T[q].c===T[f.j].c;q++)if(EVERY_CLASS.ME[T[q].w]||EVERY_CLASS.MY[T[q].w])f.mine=true;
  /* "you feel useless when nobody calls": whose it is is not said, so the
     saying is not read and the asking is left to the words that are */
  if(!f.r.me&&!f.mine){var you=false, me=false;
   T.forEach(function(x,q){if(x.c!==T[f.j].c)return; if(EVERY_CLASS.I[x.w]||EVERY_CLASS.ME[x.w]||EVERY_CLASS.MY[x.w])me=true; else if(q<f.j&&/^(you|youre|youve|youd)$/.test(x.w))you=true;});
   if(you&&!me)return;}
  out.push(f);});
 return out.map(function(f){
  var at=ws[f.a].at, end=ws[f.b].at+1+ws[f.b].w.length;
  return {t:nm.s.slice(at+1,end), kind:'phrase', band:f.r.band, amt:f.r.amt, label:null, fet:f.r.fet, at:at,
   every:f.r.a, say:f.r.s, own:!!f.mine||(!f.theirs&&(f.r.me||f.r.they)), theirs:!!f.theirs&&!f.mine, weak:f.r.weak};});}
/* into the scan. A word that names its own feeling keeps its reading and the
   saying around it stands down; every other hit inside a saying gives way to
   it, the way a phrase has always outranked its words. */
function sniffEvery(t,nm,hits){
 var src=nm.s;
 everyScan(t,nm).forEach(function(h){
  var a=h.at, b=h.at+h.t.length, over=hits.filter(function(o){return o.at<b&&a<o.at+String(o.t).length;});
  if(over.length&&over.every(function(o){return o.kind==='adj'&&CHG2FET[o.charge]===h.fet;})){hits.push(h);return;}
  /* a body sensation keeps its own reading: "my heart was pounding" is moved to
     the heart by the place she named, not to the address of the saying */
  if(over.some(function(o){return SOMA_SENSE.indexOf(o.t)>=0;}))return;
  if(over.some(function(o){return o.every||(o.band!=='coherent'&&(o.kind==='adj'||o.fet||ADJ2CHG[o.t])&&!EVERY_SOFT[o.t]);}))return;
  /* the lexicon's own idiom, as long as this one or longer, keeps the words and
     its seat, and takes the address when the two agree on the seat */
  var held=over.filter(function(o){return o.t.indexOf(' ')>0&&String(o.t).length>=h.t.length;})[0];
  /* the same words and the same feeling, and the saying knows the address */
  if(held&&held.t===h.t&&held.fet===h.fet&&over.length===1)held=null;
  if(held){if(held.band===h.band&&!held.fet){held.every=h.every;held.fet=h.fet;held.say=h.say;held.lex=true;}return;}
  /* lex says one of the lexicon's own words is inside it, which the line check
     (qcheck.js) still reads as a feeling named; an everyday saying names none */
  if(over.length)h.lex=true;
  over.forEach(function(o){hits.splice(hits.indexOf(o),1);});
  /* the degree word, in front of the saying or inside it */
  var best=0,bw=null; Object.keys(LEXMOD).forEach(function(m){
   if(LEXMOD[m]>best&&(src.slice(0,a+1).slice(-(m.length+2))===' '+m+' '||(' '+h.t+' ').indexOf(' '+m+' ')>=0)){best=LEXMOD[m];bw=m;}});
  if(bw&&h.t.indexOf(bw)<0){h.mod=best;h.modw=bw;h.modAt=a-bw.length;}
  if(bw)h.amt=h.amt*best;
  hits.push(h);});
 hits.forEach(function(h){
  if(h.every||h.fet||h.kind==='adj'||ADJ2CHG[h.t])return;
  Object.keys(EVERY_FET).forEach(function(f){if(EVERY_FET[f].indexOf(h.t)>=0)h.cueFet=f;});});
 hits.sort(function(x,y){return x.at-y.at;});}
/* an ending of a word already held, EVERY_FORMS: the held word's own reading,
   both halves, never where something is already read */
var EVERY_FORM_OF=null;
function everyForms(t,nm,hits){
 var own=Object.prototype.hasOwnProperty, f=EVERY_FORM_OF, src=nm.s, at=0;
 if(!f){f=EVERY_FORM_OF=Object.create(null);
  Object.keys(EVERY_FORMS).forEach(function(k){EVERY_FORMS[k].split(' ').forEach(function(x){
   if(!own.call(LEX,x)&&!own.call(ADJ2CHG,x))f[x]=k;});});}
 src.trim().split(' ').forEach(function(w){
  var a=at; at+=w.length+1;
  var k=f[w]; if(!k||hits.some(function(h){return h.at<a+1+w.length&&a<h.at+String(h.t).length;}))return;
  var L=own.call(LEX,k)?LEX[k]:null;
  if(L)hits.push({t:w,kind:'word',band:L[LEX_SEAT],amt:L[LEX_AMT],fet:L[LEX_FET]||null,at:a,form:k});
  if(own.call(ADJ2CHG,k))hits.push({t:w,kind:'adj',charge:ADJ2CHG[k],at:a,form:k});});}
/* a feeling word that is about a thing, EVERY_THING */
function everyPlain(nm,hits){
 var src=nm.s;
 EVERY_THING.forEach(function(r){
  if(src.indexOf(' '+r[0]+' ')<0)return;
  for(var i=hits.length-1;i>=0;i--){
   var h=hits[i]; if(h.t!==r[0])continue;
   var bef=src.slice(0,h.at+1), aft=src.slice(h.at+h.t.length+1);
   if(r[1].some(function(w){return bef.slice(-(w.length+2))===' '+w+' ';})||
    r[2].some(function(w){return aft.indexOf(' '+w+' ')===0;}))hits.splice(i,1);}});}
/* A SAYING THAT GOES BOTH WAYS, marked ~ in the data. "He left me." on its own
   is the story. "He left me in charge of the barbecue" is a barbecue. So one of
   these is read only when its sentence says little else, one plain word at most,
   or when another weight sits in the same sentence. */
var EVERY_REST=wordSet('i me my he she they him her his their them we us it its a an the to of in on at for and but so or that this is was be been am are im ive hes shes theyre with up out off from as had have has do did does not just all when if then there here you your by about into over than what who how some any very really again back were would will never always today yesterday tonight now still even once ever');
function everyBare(t,nm,hits){
 if(!hits.some(function(h){return h.weak;}))return;
 var ws=wordsOf(t,nm);
 for(var i=hits.length-1;i>=0;i--){
  var h=hits[i]; if(!h.weak)continue;
  var a=h.at, b=a+h.t.length, w=ws[wsAt(ws,a)]; if(!w)continue;
  var rest=ws.filter(function(x){return x.c===w.c&&(x.at<a||x.at>=b)&&!EVERY_REST[x.w];}).length;
  if(rest<=1)continue;
  if(hits.some(function(o){var q=o!==h&&o.band!=='coherent'?ws[wsAt(ws,o.at)]:null;return q&&q.c===w.c&&!o.weak;}))continue;
  hits.splice(i,1);}}
/* A FEELING THEY NAMED LEADS. "I lie awake scared": scared is theirs, the saying
   is a reading, so in one sentence a saying weighs less than the word they
   named it with. */
function everyUnder(t,nm,hits){
 var ws=null, top={};
 function c(h){ws=ws||wordsOf(t,nm); var w=ws[wsAt(ws,h.at)]; return w?w.c:-1;}
 if(!hits.some(function(h){return h.every;})||hits.every(function(h){return h.every;}))return;
 hits.forEach(function(h){
  if(h.every||h.band==='coherent'||!(h.amt>0)||!(h.fet||ADJ2CHG[h.t]))return;
  var k=c(h); if(!top[k]||h.amt>top[k])top[k]=h.amt;});
 hits.forEach(function(h){if(!h.every)return; var k=c(h); if(top[k]&&h.amt>top[k]*0.9)h.amt=Math.round(top[k]*9)/10;});}
var EVERY_ORD=null, EVERY_STEP=null;
function everyOrdinary(t,nm,hits){
 if(!hits.length)return;
 if(!EVERY_ORD){EVERY_ORD=wordSet(EVERY_ORDINARY.join(' '));
  EVERY_STEP=wordSet('at of to about a an the my our his her their this that these those some any with from after on over for in by off up out no much new old big last whole another so more how which all it');}
 var ws=wordsOf(t,nm), glad=null;
 for(var i=hits.length-1;i>=0;i--){
  var h=hits[i], j=wsAt(ws,h.at+String(h.t).length), k; if(h.band==='coherent')continue;
  if(!ws[j])continue;
  /* wsAt lands on the hit's own last word or on the one after it */
  k=ws[j].at<h.at+h.t.length?j+1:j;
  for(var n=0;n<5&&ws[k]&&ws[k].c===ws[j].c;n++,k++){if(!EVERY_STEP[ws[k].w])break;}
  if(ws[k]&&ws[k].c===ws[j].c&&n<5&&EVERY_ORD[ws[k].w]&&!(ws[k-1]&&/^(and|but|then)$/.test(ws[k-1].w))){hits.splice(i,1);continue;}
  if(h.every&&!h.lex){
   if(glad===null)glad=EVERY_GLAD.filter(function(w){return nm.s.indexOf(' '+w+' ')>=0;});
   if(glad.length&&glad.some(function(w){var a=nm.s.indexOf(' '+w+' '), q=wsAt(ws,a+1);
    return ws[q]&&ws[q].c===ws[j].c;}))hits.splice(i,1);}}}
/* THE SPELLING, called by normMap on each word. EVERY_SPELL is exact. The one
   letter rule: a word of seven letters or more that nobody knows, one letter
   from exactly one word the lexicon holds, with the same first letter, is that
   word. Real words that would be caught are refused by name in EVERY_REAL. */
var EVERY_SPL=null;
function everyNear(a,b){
 var la=a.length, lb=b.length, i=0, j=0;
 if(la===lb){
  while(i<la&&a.charAt(i)===b.charAt(i))i++;
  if(a.slice(i+1)===b.slice(i+1))return true;
  return a.charAt(i)===b.charAt(i+1)&&a.charAt(i+1)===b.charAt(i)&&a.slice(i+2)===b.slice(i+2);}
 if(la>lb){var x=a;a=b;b=x;la=a.length;lb=b.length;}
 if(lb-la!==1)return false;
 while(i<la&&a.charAt(i)===b.charAt(i))i++;
 return a.slice(i)===b.slice(i+1);}
function everySpell(w){
 if(Object.prototype.hasOwnProperty.call(EVERY_SPELL,w))return EVERY_SPELL[w];
 if(w.length<7)return w;
 if(!EVERY_SPL){
  EVERY_SPL={memo:Object.create(null),n:0,known:Object.create(null),long:[]};
  Object.keys(LEX).concat(Object.keys(ADJ2CHG)).forEach(function(k){
   k.split(' ').forEach(function(x){EVERY_SPL.known[x]=1;});
   if(k.length>=7&&k.indexOf(' ')<0&&EVERY_SPL.long.indexOf(k)<0)EVERY_SPL.long.push(k);});
  EVERY_REAL.forEach(function(x){EVERY_SPL.known[x]=1;});}
 var m=EVERY_SPL.memo; if(m[w]!==undefined)return m[w];
 var r=w;
 if(!EVERY_SPL.known[w]){
  var c=EVERY_SPL.long.filter(function(k){return k.charAt(0)===w.charAt(0)&&Math.abs(k.length-w.length)<2&&everyNear(w,k);});
  if(c.length===1)r=c[0];}
 if(EVERY_SPL.n++>4000){EVERY_SPL.memo=m=Object.create(null);EVERY_SPL.n=0;}
 m[w]=r; return r;}
/* THE PLAIN IDIOM, P2-3, see LEXPLAIN in the lexicon. Each span is a plain
   idiom's own words, as {at, len} in nm.s: at is its leading space and len
   its length, the same addressing every hit uses. The follower must be the
   very next words and in the idiom's own comma group, read off wordsOf, so a
   sentence end or a comma between them leaves the feeling where it was; and
   on a row marked to close, nothing of that group may come after it. */
function plainSpans(t,nm){
 var src=nm.s, out=[], ws=null, byAt=null;
 LEXPLAIN.forEach(function(row){
  row[0].forEach(function(idiom){
   var at=src.indexOf(' '+idiom+' ');
   while(at>=0){
    if(!ws){ws=wordsOf(t,nm); byAt={}; ws.forEach(function(w,i){byAt[w.at]=i;});}
    var i=byAt[at], n=idiom.split(' ').length;
    var same=function(k){return ws[k]&&ws[k].g===ws[i].g;};
    /* row[2], the follower closes its comma group: no word of the group after it */
    var ok=i!==undefined&&same(i+n-1)&&(row[1].length?row[1].some(function(f){
     var fw=f.split(' ');
     return fw.every(function(w,k){return same(i+n+k)&&ws[i+n+k].w===w;})&&!(row[2]&&same(i+n+fw.length));}):same(i+n));
    if(ok)out.push({at:at,len:idiom.length});
    at=src.indexOf(' '+idiom+' ',at+1);}});});
 return out;}
/* A FEW ENTRIES, REMEMBERED. Typing into the journal ran scanStory on the same
   text many times per keystroke: srcPaint reaches parseStory through
   evLedger, srcHear and srcLedgerNow, and each of those is a fresh scan of
   an entry that has not changed between the calls. Measured 20 December on a
   744 character entry, one keystroke made 29 scans of 8 distinct texts, 21 of
   them the whole entry, and the short ones (13, 21, 41 characters: the
   question and the line being checked) fall between them. A single remembered
   answer was evicted by every short scan, so the cache holds SCAN_KEEP texts
   and drops the oldest. The scan is a pure function of the text and of the
   lexicon tables, so an answer is handed back for the same text.

   WHAT INVALIDATES IT. A different text is a different key. A lexicon whose
   size moved empties the whole cache: a test or a later patch that adds a
   LEX, ADJ2CHG, LEXMOD or PHRASES row between two scans of the same text must
   not read the old answer. Size is a fingerprint and not proof, which is why
   every table here is append only at load and never edited in place after.

   WHAT IS HANDED BACK. A copy, never the stored list. parseStory and its
   readers set fields on the hits they are given (neg, other, mod, place), and
   a caller that wrote on the stored objects would change the answer the next
   caller gets. */
var SCAN_KEYS={sig:'',keys:[]};
var SCAN_KEEP=8;
var SCAN_MEMO={sig:'',map:new Map()};
function SCAN_MEMO_RESET(){SCAN_MEMO={sig:'',map:new Map()};}
function scanSig(){
 return Object.keys(LEX).length+':'+Object.keys(ADJ2CHG).length+':'+Object.keys(LEXMOD).length+':'+PHRASES.length;}
function scanClone(v){
 if(v===null||typeof v!=='object')return v;
 if(Array.isArray(v))return v.map(scanClone);
 var o={}; for(var k in v)o[k]=scanClone(v[k]); return o;}
function scanStory(text){
 var sig=scanSig();
 if(SCAN_MEMO.sig!==sig){SCAN_MEMO.sig=sig; SCAN_MEMO.map.clear();}
 var hit=SCAN_MEMO.map.get(text);
 if(hit)return scanClone(hit);
 var hits=scanStoryRaw(text);
 if(SCAN_MEMO.map.size>=SCAN_KEEP)SCAN_MEMO.map.delete(SCAN_MEMO.map.keys().next().value);
 SCAN_MEMO.map.set(text,scanClone(hits));
 return hits;}
function scanStoryRaw(text){
 var nm=normMap(text), src=nm.s;
 var hits=[];
 /* a plain idiom first: nothing below may read a feeling inside one. A word
    of len characters at at overlaps a span when each starts before the
    other ends. */
 var plain=plainSpans(text,nm);
 var inPlain=function(at,len){return plain.some(function(p){return at<p.at+p.len&&p.at<at+len;});};
 /* phrases next: an idiom outranks its own words */
 PHRASES.forEach(function(row){
  var words=row[0], band=row[1], amt=row[2], label=row[3];
  words.forEach(function(w){
   var at=src.indexOf(' '+w+' ');
   while(at>=0){ if(!inPlain(at,w.length))hits.push({t:w,kind:'phrase',band:band,amt:amt,label:label,at:at});
    at=src.indexOf(' '+w+' ',at+1); }});});
 /* multi-word LEX entries next, then single words */
 /* the sorted list is kept for as long as the table is the size it was, by the
    same fingerprint the memo above uses. Sorting it again for every scan was
    most of a scan, and paid for the everyday sayings below twice over. */
 var sig=scanSig();
 if(SCAN_KEYS.sig!==sig)SCAN_KEYS={sig:sig,keys:Object.keys(LEX).sort(function(a,b){return b.length-a.length;})
  .map(function(w){return [w,' '+w+' '];})};
 SCAN_KEYS.keys.forEach(function(kp){
  var w=kp[0], at=src.indexOf(kp[1]);
  while(at>=0){
   /* The window was t.length+2. A match of ' w ' occupies [at, at+len+2), but
      its trailing space IS the next word's leading space, so the next word
      starts at at+len+1 and fell inside the window. Every word directly
      following a longer one was suppressed, and keys are scanned longest
      first, so it bit constantly: a third of legitimate matches never landed.
      The phrase still outranks the words inside it, which is what this is for. */
   if(!inPlain(at,w.length)&&!hits.some(function(h){return h.at<=at&&at<h.at+h.t.length+1;}))
    /* A WORD MAY NAME ITS OWN FETTER, and some have to.

       LEX was [seat, intensity] and the fetter was then inferred from the
       seat's modal one. That works while a seat carries the child emotion the word
       means, and the exhaustion family proves it does not always: the owner
       ruled that exhaustion sits at the solar plexus and is NOT anger, and the
       solar plexus carries ten Anger addresses and no Apathy address at all.
       Seat and fetter are two facts and the table could only hold one.

       A third element states the fetter outright. The seat still says where,
       which is what the body map needs, and the fetter now says what, which is
       what the person reads. Entries without a third element behave exactly as
       before. */
    hits.push({t:w,kind:'word',band:LEX[w][0],amt:LEX[w][1],fet:LEX[w][2]||null,at:at});
   at=src.indexOf(' '+w+' ',at+1);}});
 /* adjectives name the charge even when they carry no band */
 Object.keys(ADJ2CHG).forEach(function(w){
  var at=src.indexOf(' '+w+' ');
  while(at>=0){ if(!inPlain(at,w.length))hits.push({t:w,kind:'adj',charge:ADJ2CHG[w],at:at});
   at=src.indexOf(' '+w+' ',at+1);}});
 /* THE DEGREE WORD, AZ6. A LEXMOD entry standing immediately before a word or
    phrase hit scales its amount, and the hit keeps both so the path and any
    reader can see what was scaled and by what. Only the nearest degree word
    counts, longest first, so "a little" wins over a stray "little". The
    amount stays unrounded: parseStory divides by 3 before anything is
    rounded, and rounding here would fold "fairly" back into the plain word. */
 var mods=Object.keys(LEXMOD).sort(function(a,b){return b.length-a.length;});
 hits.forEach(function(h){
  /* 21 December, owner ruling (Journal marks): an adjective hit (ADJ2CHG) takes its degree word
     too, so "really angry" marks "really". It carries the word and where it sits; it has no
     amount of its own to scale, so its amt stays as it was. modAt is the degree word's first
     letter in the same normalised copy a hit's at is read in. */
  if(h.kind!=='word'&&h.kind!=='phrase'&&h.kind!=='adj')return;
  var before=src.slice(0,h.at+1);
  for(var i=0;i<mods.length;i++){
   if(before.slice(-(mods[i].length+2))===' '+mods[i]+' '){
    h.mod=LEXMOD[mods[i]]; h.modw=mods[i]; h.modAt=h.at-mods[i].length;
    if(h.amt!=null)h.amt=h.amt*h.mod; break;}}});
 /* THE PLACE WORD, 20.H2, see SOMA_PLACE above. A sensation word moves to
    the seat of the nearest place word in its own clause, counted in words,
    and not across a comma (wordsOf's g). Measured on every string the
    repository ships: "chest tightness, foot pain, lower back tension" has
    the chest and the foot one word either side of "tightness".
    Two places at the same distance that disagree move nothing, because
    picking one would be the instrument choosing where the person meant.
    The hit keeps the seat it had in `was` and the word that moved it in
    `place`, so a reader can always say why it landed there. The amount is
    untouched: the person said how much, and where. */
 var sense=hits.filter(function(h){return h.kind==='word'&&SOMA_PLACE.sense.indexOf(h.t)>=0;});
 if(sense.length){
  var ws=wordsOf(text,nm), byAt={};
  ws.forEach(function(w,i){byAt[w.at]=i;});
  /* EVERY PLACE WORD COUNTS FOR NEAREST, SEATED OR NOT. "my stomach was in a
     knot and my shoulders tight" names shoulders for the tightness, and
     shoulders has no seat in this lexicon. Counting only the seated places
     would carry the tightness eight words back to the stomach, which is a
     place the person did not say was tight. So the nearest place decides,
     and a nearest place with no seat moves nothing. */
  /* A TWO WORD PLACE OUTRANKS THE WORD INSIDE IT, the way a phrase outranks
     its words everywhere else in this scanner: "upper belly" is one place,
     read at the solar seat, and not the belly at the sacral. It sits at its
     last word. A phrase the codex refused is still a place, seatless, so it
     still stops a move. */
  var pl=[], used={}, phr=Object.keys(SOMA_PLACE.phrase).concat(Object.keys(SOMA_PLACE.phraseRefused));
  ws.forEach(function(w0,i){
   phr.forEach(function(ph){
    var pw=ph.split(' '), n=pw.length, k;
    if(i+n>ws.length||used[i])return;
    for(k=0;k<n;k++)if(ws[i+k].w!==pw[k]||ws[i+k].g!==ws[i].g||used[i+k])return;
    for(k=0;k<n;k++)used[i+k]=1;
    pl.push({j:i+n-1,w:ph,at:ws[i].at,seat:SOMA_PLACE.phrase[ph]||null});});});
  ws.forEach(function(w,i){if(!used[i]&&SOMA_PLACE_WORDS.indexOf(w.w)>=0)pl.push({j:i,w:w.w,at:w.at,seat:SOMA_PLACE.seat[w.w]||null});});
  sense.forEach(function(h){
   var i=byAt[h.at]; if(i===undefined)return;
   var best=null, tie=false;
   pl.forEach(function(q){
    var j=q.j;
    if(ws[j].g!==ws[i].g)return;
    var d=Math.abs(j-i), seat=q.seat;
    if(!best||d<best.d){best={d:d,seat:seat,w:q.w,at:q.at};tie=false;}
    else if(d===best.d&&seat!==best.seat)tie=true;});
   if(!best||tie||!best.seat)return;
   h.place=best.w; h.placeAt=best.at;
   if(best.seat!==h.band){h.was=h.band; h.band=best.seat;}});}
 hits.sort(function(a,b){return a.at-b.at;});
 /* WHAT WAS NEVER WEIGHT, 22 December: a double meaning word beside a good word,
    a bare laughed, "my daughter passed her test". engine/light.js says which. */
 storyLightDrop(text,hits);
 /* an empty room is a room: see EMPTY_PLACE. Only the weight word, only when a
    place or a vessel is the next word, so "I feel so empty" still weighs. */
 for(var ei=hits.length-1;ei>=0;ei--){
  if(hits[ei].t!=='empty')continue;
  var enx=src.slice(hits[ei].at+7).trim().split(' ')[0];
  if(EMPTY_PLACE.indexOf(enx)>=0)hits.splice(ei,1);}
 sniffReceivedMake(text,nm,hits);
 /* EVERYDAY TALK, 24 December: a feeling word about a thing goes, then the
    sayings land. Before the denial, so a saying is denied by the same rule. */
 everyForms(text,nm,hits);
 everyPlain(nm,hits);
 sniffEvery(text,nm,hits);
 everyBare(text,nm,hits);
 everyUnder(text,nm,hits);
 everyOrdinary(text,nm,hits);
 /* A WORD SAID WITH A NO, S1, see sniffDeny above. The scanner says what is
    around a word, the way it already says the degree word and the place
    word; parseStory decides what counts. */
 sniffDeny(text,nm,hits);
 /* AND WHETHER IT IS EVEN NOW, SK9, see sniffTense above. After the denial
    so a word already struck through by a no is not also struck through for
    its tense, and before who so a voided word is never read as anyone's. */
 sniffTense(text,nm,hits);
 /* and a feeling said to be let go or gone, see sniffFreed above */
 sniffFreed(text,nm,hits);
 /* AND WHOSE IT IS, S2, see sniffWho above. After the denial, so a word said
    with a no is listed once, as denied. */
 sniffWho(text,nm,hits);
 sniffReceivedPromote(text,nm,hits);
 /* AND WHO HANDED IT DOWN. After who, so a hit already about someone else
    is left to that reading and not also marked inherited. */
 originOf(text,nm,hits);
 return hits;}
/* ============================================================
   THE PATH.

   scanStory already records `at`, the character offset of every hit, and
   sorts the hits by it. parseStory then collapsed everything into per band
   totals, so the route a sentence takes through the body was computed once
   per parse and thrown away. This keeps it.

   Every step sits at a measured position: the centroid of that seat's own
   traced nerve branches, SEATXY. No invented anatomy. What the path adds is
   order, direction and distance, which the totals cannot carry.

   It is a record, not an input. applyStory does not read it and no number in
   the app moves because of it. That is deliberate: the claim it encodes is
   not measured yet, and an unmeasured claim must not reach the arithmetic.
   ============================================================ */

/* Where a named charge sits. Mirrors CHG2SEAT, which is the app's existing
   answer, lowercased to the seat keys the artwork uses. Three charges have no
   entry there: silence and doubt are routed the way CHG2FET already routes
   them, through apathy and shock. joy is coherent and places nothing. */
var PATHSEAT={fear:'root',anger:'solar',shame:'sacral',disgust:'sacral',
 apathy:'throat',shock:'eye',sadness:'heart',grief:'heart',surprise:'heart',
 anticipation:'solar',anxiety:'solar',pride:'crown',guilt:'sacral',
 craving:'sacral',separation:'crown',silence:'throat',doubt:'eye',joy:null};
var PATHMAX=28;                       /* the largest charged amount in LEX */

/* Match precedence, and the reason it is written down rather than inherited.
   scanStory adds phrases, then LEX words, then adjectives, and sorts by
   offset. Sort is stable, so equal offsets keep that insertion order, which
   means the route silently depended on the order of three loops. Stating the
   precedence here makes the path a property of the text instead. */
var PATHRANK={phrase:0, word:1, adj:2};

function seatOf(h){
 if(h.kind==='adj') return PATHSEAT[h.charge]||null;
 if(!h.band||h.band==='coherent') return null;
 return K2BAND[h.band]?h.band:null;}

/* A step is a word occurrence, not a lexicon match. One word can match a
   phrase, a LEX entry and an adjective at once, and those are the same event
   in the body, not three. The occurrence keeps every seat it names, primary
   first, because a word reaching two places is the thing being recorded. */
function pathOf(hits){
 var byAt={}, order=[];
 hits.forEach(function(h){
  if(byAt[h.at]===undefined){byAt[h.at]=[];order.push(h.at);}
  byAt[h.at].push(h);});
 order.sort(function(a,b){return a-b;});

 var steps=order.map(function(at,i){
  var g=byAt[at].slice().sort(function(a,b){
   var r=PATHRANK[a.kind]-PATHRANK[b.kind];
   if(r)return r;
   return String(a.t)<String(b.t)?-1:String(a.t)>String(b.t)?1:0;});
  var seats=[], seen={};
  g.forEach(function(h){var k=seatOf(h);
   if(k&&!seen[k]){seen[k]=1;seats.push(k);}});
  /* the amount comes from whichever match carries one. an adjective names the
     charge without scoring it, and reading that as zero made the adjective the
     minimum of every path it appeared in. */
  var scored=g.filter(function(h){return h.amt!=null;});
  var amt=scored.length?scored.reduce(function(a,h){
   return Math.abs(h.amt)>Math.abs(a)?h.amt:a;},scored[0].amt):null;
  var k=seats[0]||null, xy=k?SEATXY[k]:null;
  return {i:i, at:at, word:g[0].t, kind:g[0].kind,
   seat:k, band:k?K2BAND[k]:null, seats:seats,
   x:xy?xy.x:null, y:xy?xy.y:null,
   amt:amt, depth:amt!=null?clamp(amt/PATHMAX,0,1):null,
   coherent:g.some(function(h){return h.band==='coherent';})};});

 var on=steps.filter(function(s){return s.seat;});
 var sc=on.filter(function(s){return s.amt!=null;});
 var span=0, net=0, drop=0, rise=0, dwell=null, kink=null, floor=null;
 if(on.length){
  for(var j=1;j<on.length;j++){
   var dx=on[j].x-on[j-1].x, dy=on[j].y-on[j-1].y;
   span+=Math.sqrt(dx*dx+dy*dy);
   if(dy>drop)drop=dy; if(dy<rise)rise=dy;}
  net=on[on.length-1].y-on[0].y;      /* positive is downward, toward root */
  var tal={};on.forEach(function(s){tal[s.seat]=(tal[s.seat]||0)+1;});
  dwell=on.reduce(function(a,s){return tal[s.seat]>tal[a]?s.seat:a;},on[0].seat);}
 /* The kink. parseStory sorts by susceptibility and takes the top, which is to
    say the app already assumed the block sits at the highest charge. Nobody
    ruled that. Both ends are reported so it can be ruled from data rather than
    from a sort order. */
 if(sc.length){
  kink =sc.reduce(function(a,s){return s.amt>a.amt?s:a;},sc[0]);
  floor=sc.reduce(function(a,s){return s.amt<a.amt?s:a;},sc[0]);}

 function end(s){return s?{seat:s.seat,word:s.word,amt:s.amt,i:s.i}:null;}
 return {steps:steps, located:on.length, scored:sc.length,
  span:Math.round(span*100)/100, net:Math.round(net*100)/100,
  drop:Math.round(drop*100)/100, rise:Math.round(rise*100)/100,
  dwell:dwell, start:on.length?on[0].seat:null, end:on.length?on[on.length-1].seat:null,
  kink:end(kink), floor:end(floor)};}

/* A verdict applies to this entry's reading. Keep the original text and
   suppress the seat and its companion hits before assigning charge. */
function storyDeclinedSeats(verdicts){
 var declined=Object.create(null);
 if(Array.isArray(verdicts))verdicts.forEach(function(v){
  if(v&&K2BAND[v.seat]&&(v.v==='no'||v.v==='fix'))declined[v.seat]=true;
 });
 return declined;
}
function storyVerdictHits(all,verdicts){
 var declined=storyDeclinedSeats(verdicts), offsets=Object.create(null);
 all.forEach(function(h){
  if(!h.band||h.band==='coherent'||h.neg||h.other)return;
  if(!declined[h.band])offsets[h.at]=false;
  else if(offsets[h.at]===undefined)offsets[h.at]=true;
 });
 return all.filter(function(h){return !declined[h.band]&&!offsets[h.at];});
}
/* Independent story counters read text. Mask only the spans removed by
   the same verdict filter and preserve the boundaries of neighbouring words. */
function storyTextForCounters(text,verdicts){
 if(!Object.keys(storyDeclinedSeats(verdicts)).length)return text;
 var all=scanStory(text), kept=new Set(storyVerdictHits(all,verdicts));
 var nm=normMap(text), masked=text.split('');
 all.forEach(function(h){
  if(kept.has(h))return;
  var a=nm.map[h.at+1], b=nm.map[h.at+String(h.t).length];
  for(var i=a;i<=b;i++)masked[i]='.';
 });
 return masked.join('');
}
/* CACHE EACH STORY ENTRY'S PARSE PER SESSION, found by the technical
   director's 18 December cost pass: originWhole (the Story page's Patterns
   panel) and traceFromRecord (the character, stack and trace summary
   screens, daily reads) each call parseStoryEntry fresh, on every draw, for
   every entry a person has ever written. On a year of daily entries that
   measured 2.7 to 5.5 seconds on a phone, per draw, today.

   One cache per profile, never per call, so switching between screens in
   one session reuses the same parse; a PARSE_CACHE WeakMap keyed on the
   profile object itself means no screen has to create or thread one, and a
   profile dropped from memory (a practitioner closing a client) drops its
   cache with it, nothing to clear by hand. The key inside that cache is
   built from everything parseStoryEntry's result actually depends on: the
   entry's own text, its Journal verdicts, its placed answers, and the
   lexicon version, so an edited entry, a new verdict, a new placed answer
   or a lexicon bump all read fresh rather than returning a stale parse.
   This is the one thing a cache here must never do: answer with yesterday's
   words after today's edit.

   FOUND 18 December, filing the sweep: a parse with a placed answer also
   depends on the soul. storyPlace spreads a moved feeling's amount across
   up to four of the addresses that share its fetter at the new seat,
   chosen by each address's susceptibility (W[].susc), and susceptibility
   is set from whichever soul is loaded (traceWithSoul, engine/trace.js,
   calling buildSoul then suscAll). Two different souls reading the exact
   same entry pick different addresses for the same words: Angela's own
   sentence lands on 53, 54, 55, 56 under her own soul and on 61, 62, 53,
   54 if a practitioner's borrowed soul was the one loaded when it was
   first cached. So the key carries the soul too, keyed the way the
   profile's own soul field is shaped (doms, arcs, roots): a soul swap
   mid session, or a borrowed soul read for a different record, reads
   fresh rather than the other soul's placement. */
var PARSE_CACHE=typeof WeakMap==='function'?new WeakMap():null;
function parseCacheFor(p){
 if(!PARSE_CACHE||!p||typeof p!=='object')return null;
 var c=PARSE_CACHE.get(p);
 if(!c){c=Object.create(null); PARSE_CACHE.set(p,c);}
 return c;
}
function parseCacheKey(entry,soul){
 return (entry&&entry.t||'')+'\u0001'+(entry&&entry.text||'')+'\u0001'+
  JSON.stringify((entry&&entry.verdicts)||null)+'\u0001'+
  JSON.stringify((entry&&entry.placed)||null)+'\u0001'+JSON.stringify(SEAQ_HEARS&&entry&&entry.heard||null)+'\u0001'+LEX_VERSION+'\u0001'+
  JSON.stringify(soul||null);
}
function parseStoryEntryCached(entry,cache,soul){
 if(!cache)return parseStoryEntry(entry);
 var key=parseCacheKey(entry,soul), hit=cache[key];
 if(hit!==undefined)return hit;
 var r=parseStoryEntry(entry);
 cache[key]=r;
 return r;
}
function parseStoryEntry(entry){
 var read=SEAQ_HEARS&&entry.heard&&entry.heard.length?heardParse(entry.text||'',entry.heard,entry.verdicts):parseStory(entry.text||'',entry.verdicts);
 return storyPlace(read,entry.placed);
}
/* ============================================================
   WHERE THE PERSON SAID IT SITS MOVES THE CHARGE THERE, 5 December.

   Source AI stopped guessing the place that day and asks "Where do you feel
   it right now?" (srcPlaceReady, engine/sourceai.js). The answer was heard
   and said back in the person's words and moved nothing: "I am furious" and
   then "in my chest" still wrote all of it onto the solar plexus, because
   the lexicon seats furious there, and the release still offered Pride,
   Arrogance and Competition at the solar. The person's answer was the one
   place in the conversation that was theirs, and it was the one place the
   field never read.

   placed is the entry's own list of those answers, written at commit by
   srcPlaceMoves and checked at the boundary by vEntryPlaced (engine/
   schema.js): seat, the sniffer's seat the question was about; at, the seat
   the person's place word sits at by the place table (SOMA_PLACE); w, the
   word. A row moves every imprint parseStory filed at seat over to at, and
   the seat's weight in bands with it, and nothing else:

     a feeling the words named keeps its name and lands on that feeling's own
       addresses at the new seat, heaviest first, four at most, the share
       parseStory gives a seat. A seat that houses none of that feeling takes
       it as one stated imprint, the way parseStory already keeps exhaustion
       at a solar plexus that has no Apathy address;
     a feeling parseStory filled in (inferred) is filled in again at the new
       seat by the same modal rule, still inferred, because the person said
       where and not what.

   The amounts are the person's and are not touched: the sum per feeling
   that left seat is the sum that lands at at. The words' own reading, hits,
   path, marks, the ledger, stays what the words said, so a reader can still
   say why furious was read and where the person put it (was, placed on each
   moved imprint). parseStory itself is untouched, on the standing ruling;
   this runs after it, on its result. A missing placed is an older entry, or
   one nobody answered, and returns p exactly as it came. */
function storyPlace(p,placed){
 if(!p||!Array.isArray(placed)||!placed.length)return p;
 var imprints=p.imprints.slice(), bands=Object.assign({},p.bands), put=(p.put||[]).slice();
 placed.forEach(function(r){
  if(!r||!K2BAND[r.seat]||!K2BAND[r.at]||r.seat===r.at)return;
  var bn=K2BAND[r.at], all=W.filter(function(n){return n.b===bn&&n.cf;});
  if(!all.length)return;
  /* the address only rows follow the person too, and are now at their place */
  put=put.map(function(x){
   if(x.from!==r.seat)return x;
   var n=all.filter(function(a){return a.cf===x.fetter;}).sort(function(a,b){return (b.susc||1)-(a.susc||1);})[0]||all[0];
   return Object.assign({},x,{node:n.i,name:n.k,band:bn,fetter:n.cf,from:r.at,was:r.seat,placed:r.w,place:true});});
  var moving=imprints.filter(function(im){return im.from===r.seat;});
  if(!moving.length)return;
  imprints=imprints.filter(function(im){return im.from!==r.seat;});
  if(bands[r.seat]!==undefined){bands[r.at]=(bands[r.at]||0)+bands[r.seat]; delete bands[r.seat];}
  /* one group per feeling, named apart from filled in, in the order
     parseStory wrote them, so the heaviest named feeling still leads */
  var groups=[], by={};
  moving.forEach(function(im){var g=(im.felt?'f:':im.inferred?'i:':'n:')+im.fetter;
   if(!by[g]){by[g]={f:im.fetter, inferred:!!im.inferred, felt:!!im.felt, amt:0}; groups.push(by[g]);}
   by[g].amt+=im.amt||0;});
  var bySusc=function(a,b){return (b.susc||1)-(a.susc||1);};
  groups.forEach(function(g){
   var mk=function(n,amt,o){var im={node:n.i, name:n.k, band:bn, fetter:o.f, inferred:o.inferred,
     amt:Math.round(amt*10)/10, from:r.at, was:r.seat, placed:r.w};
    if(o.stated)im.stated=true; return im;};
   if(g.inferred){
    var tally={}; all.forEach(function(n){tally[n.cf]=(tally[n.cf]||0)+1;});
    var modal=Object.keys(tally).sort(function(a,b){return tally[b]-tally[a];})[0];
    var mseg=all.filter(function(n){return n.cf===modal;}).sort(bySusc).slice(0,4);
    /* a feeling they did name keeps its name at the place they gave */
    if(g.felt){modal=g.f; mseg=all.filter(function(n){return n.cf===modal;}).sort(bySusc).slice(0,4);
     if(!mseg.length)mseg=[all[0]];}
    mseg.forEach(function(n){var im=mk(n,g.amt/mseg.length,{f:modal,inferred:true}); if(g.felt)im.felt=true; imprints.push(im);});
    return;}
   var seg=all.filter(function(n){return n.cf===g.f;}).sort(bySusc).slice(0,4);
   if(!seg.length){imprints.push(mk(all[0],g.amt,{f:g.f,inferred:false,stated:true})); return;}
   seg.forEach(function(n){imprints.push(mk(n,g.amt/seg.length,{f:g.f,inferred:false}));});});});
 return Object.assign({},p,{imprints:imprints, bands:bands, put:put});}
/* WHERE A SAYING LANDS. On its own address, on the scale and under the cap of
   ten every seat has, whatever is left of it once the person's own words are
   counted. Always inferred: the place is scored and not told. A cueFet word has
   no address, so its charge is spread the way an unstated seat's is, over the
   first four addresses of that feeling at its seat. */
function everyLand(cues,byBand,imprints){
 cues.forEach(function(h){
  var bn=K2BAND[h.band]; if(!bn)return;
  var room=10-Math.min(10,(byBand[h.band]||0)/3), amt=Math.min(room,h.amt/3), f=h.every?h.fet:h.cueFet;
  byBand[h.band]=(byBand[h.band]||0)+h.amt;
  if(amt<=0)return;
  var at=typeof h.every==='number'?[NODES[h.every-1]]:W.filter(function(n){return n.b===bn&&n.cf===f;}).slice(0,4);
  if(!at.length)at=[W.filter(function(n){return n.b===bn;})[0]];
  at.forEach(function(n){
   var x=Math.round(amt/at.length*10)/10, old=imprints.filter(function(im){return im.cue&&im.node===n.i&&im.fetter===f;})[0];
   if(old){old.amt=Math.round((old.amt+x)*10)/10;return;}
   imprints.push({node:n.i,name:n.k,band:bn,fetter:f,inferred:true,cue:true,amt:x,from:h.band});});});}
function parseStory(text,verdicts){
 /* WHAT COUNTS, AND WHAT IS KEPT BESIDE IT, S1. A hit said with a no goes to
    denied and nowhere else, so it reaches no band, charge, weight, named
    fetter, imprint or path, and every reader of hits below and of this
    result's hits sees only what counts. It is kept, not erased: marksOf
    draws it struck and the Story page names it. */
 /* AN ENTRY ABOUT ENDING A LIFE OR DANGER NOW READS NOTHING, 17 October
    (engine/safe.js). Scanning nothing is the whole change: the result is
    built by the same lines below on an empty list, so its shape is exactly an
    entry that named no feeling, and no reader of it needs to know why. */
 var all=srcSafe(text)?[]:scanStory(text), hits=[], denied=[], others=[], byBand={}, byChg={}, imprints=[];
 /* AND A HIT ABOUT SOMEONE ELSE GOES TO others, S2, by the same rule: kept,
    listed, and counted nowhere. A denied hit is never also in others. */
 /* a bare laughed is a laugh, 22 December (engine/light.js), and stops being weight here */
 var dpl=srcSafe(text)?[]:storyLightRead(text).dropParse;
 if(dpl.length)all=all.filter(function(h){return !dpl.some(function(x){return x.at===h.at&&x.t===h.t;});});
 if(verdicts&&verdicts.length)all=storyVerdictHits(all,verdicts);
 all.forEach(function(h){(h.neg?denied:h.other?others:hits).push(h);});
 hits.forEach(function(h){if(h.charge){ byChg[h.charge]=(byChg[h.charge]||0)+1; }});
 var wanted={}; Object.keys(byChg).forEach(function(c){var f=CHG2FET[c]; if(f)wanted[f]=true;});
 /* A SAYING CARRIES ITS OWN ADDRESS, 24 December, and is landed after the seats
    are read (everyLand, below), so nothing it says can move what the person's
    own feeling words do at that seat. A word whose feeling was only ever
    guessed from its seat (cueFet, EVERY_FET) joins them when its own sentence
    names no feeling; when it names one, the person's own naming still decides.
    The sentence and not the entry, 24 December: the journal reads a sentence
    alone and the talk reads the whole page, and "I can't switch off" must be
    the same thing in both. */
 var cueWs=hits.some(function(h){return h.cueFet;})?wordsOf(text,normMap(text)):null;
 function cueSent(h){var w=cueWs&&cueWs[wsAt(cueWs,h.at)]; return w?w.c:-1;}
 var cueSaid={}; if(cueWs)hits.forEach(function(h){
  if(!h.every&&h.at!=null&&(h.kind==='adj'?CHG2FET[h.charge]:h.fet||ADJ2CHG[h.t])&&h.band!=='coherent')cueSaid[cueSent(h)]=1;});
 var cues=hits.filter(function(h){return h.every||(h.cueFet&&!cueSaid[cueSent(h)]);});
 hits.forEach(function(h){
  if(h.band&&h.band!=='coherent'&&cues.indexOf(h)<0){ byBand[h.band]=(byBand[h.band]||0)+h.amt; }});
 /* a word that names its own fetter is as named as an adjective that maps to
    one, so it counts toward what its seat wants (wantK, below) and stops the
    reading there being inferred. */
 /* AND A STATED FETTER IS STATED AT THE SEAT ITS WORD SITS AT, round GR. It
    was one flag for the whole text, so a fetter stated anywhere let every seat
    skip the quarter rule. Measured on 27 September: "I am exhausted. My father
    died." filed the bereavement at the heart as stated Apathy, and once the
    shame family stated Shame, "my father died and I feel ashamed" routed the
    heart onto its one Shame address, which is the grief filed as shame the
    quarter rule was written to stop. So each seat now asks only what was
    stated at that seat, heaviest first. A seat nothing stated at is read by
    the quarter rule exactly as before. */
 /* AND WHAT A SEAT WANTS IS WHAT ITS OWN WORDS NAMED, a map per seat and not
    one for the sentence. wanted was built once for the whole text, so every
    seat was read against every emotion named anywhere and the heaviest seat
    won: "I was afraid, sad, ashamed and numb" filed the shame at the solar
    plexus as Perfectionism, Force and Rigidity under Fear, and in a field
    already carrying "I am exhausted and terrified" filed the terror at the
    root on Escapism as Apathy, both inferred false. A seat word names its own
    fetter two ways: it states one (LEX's third element), or the adjective
    table names the charge of that same word (ownAt, an adj hit at the same
    offset). A seat whose words named something wants exactly that. A seat
    reached only by words that name nothing, a tight chest, still reads the
    sentence's adjectives as it always has, because there the text's own
    naming is the best evidence there is. */
 var statedAt={}, ownAt={}, adjAt={};
 hits.forEach(function(h){ if(h.kind==='adj'&&h.charge&&CHG2FET[h.charge])adjAt[h.at]=CHG2FET[h.charge]; });
 hits.forEach(function(h){
  if(!h.band||h.band==='coherent'||h.every)return;
  if(h.fet){
   var sa=statedAt[h.band]=statedAt[h.band]||{};
   sa[h.fet]=(sa[h.fet]||0)+Math.abs(h.amt||0);}
  else if(adjAt[h.at]){
   /* the amount the word carried, and not only that it named something, so
      the word can keep its charge below when its seat cannot house it */
   var oa=ownAt[h.band]=ownAt[h.band]||{};
   oa[adjAt[h.at]]=(oa[adjAt[h.at]]||0)+Math.abs(h.amt||0);}});
 Object.keys(byBand).forEach(function(k){
  var bn=K2BAND[k]; if(!bn) return;
  var all=W.filter(function(n){return n.b===bn&&n.cf;});
  var wantK={};
  Object.keys(statedAt[k]||{}).concat(Object.keys(ownAt[k]||{})).forEach(function(f){wantK[f]=true;});
  if(!Object.keys(wantK).length)Object.keys(wanted).forEach(function(f){wantK[f]=true;});
  var anyNamed=Object.keys(wantK).length>0;
  /* Band says WHERE, the adjective says WHAT. But a named fetter only governs
     a band it actually occupies. The original accepted any non-empty match, so
     one Shame address at the heart was enough to route the whole heart band --
     including everything the despair idioms carried -- onto Shame, and grief
     was filed as shame. A named fetter now has to hold at least a quarter of
     the band, otherwise the band's own modal child emotion is the better read. */
  var seg=anyNamed? all.filter(function(n){return wantK[n.cf];}) : [];
  /* DID THE TEXT NAME THIS, OR DID WE INFER IT? The answer decides what the
     product is allowed to SAY, and until now it said the same thing either
     way, which is how the worst readings in the instrument were produced.

     Measured. "Partner cut me out of the deal" told the person they were
     carrying Deceit, Lying, Excuse and Spiritual Language To Manipulate: the
     person was wronged and the instrument accused them of lying. "My father
     died last year" returned Separation, Martyrdom, Longing and Closed Heart,
     and Martyrdom on a bereavement is not a reading, it is an insult. "I am
     exhausted" returned Pride, Arrogance and Competition.

     None of those words was in the sentence. What the scan actually knew was
     a seat and an intensity. The fallback below then took the seat's modal
     fetter, sorted its addresses by susceptibility and named the first four,
     which is arithmetic presented as a finding about somebody's character.

     The charge still lands, because the body map needs a place to put it and
     the seat is genuinely known. What changes is that the imprint says so.
     Anything rendering a name now has to ask whether the text named it. */
  var named=seg.length>0;
  /* A STATED FETTER SURVIVES A SEAT THAT CANNOT HOUSE IT. The quarter rule
     below exists to stop one stray address dragging a whole band onto the
     wrong reading, and it is right for a fetter that was inferred. A fetter
     the person's own word named is different: exhaustion states Apathy and the
     solar plexus has no Apathy address, so the quarter rule would discard the
     one thing the sentence actually said and fall back to Anger. The charge
     still lands on the seat, because that is where the body holds it, and the
     reading keeps the name the word gave it. */
  var here=Object.assign({},statedAt[k]||{});
  /* AND SO DOES A FEELING THE WORD'S OWN ADJECTIVE NAMES, P0-1 of the
     inference audit, 23 October. The survival above covered only a fetter
     LEX states outright. A word whose own adjective names its feeling lost
     to the quarter rule whenever its seat held few addresses for it:
     measured, 23 of the 171 single feeling words were filed mostly under a
     feeling they do not name. "I feel disconnected and hollow" names apathy,
     the crown holds one apathy address and eight anger ones, so about 90
     per cent of it was filed as anger; three such entries read anger at 10
     and the Compass named the writer The Devil. "Tense" went to disgust and
     "anxious" to fear. The quarter rule is right for a feeling named
     elsewhere in the sentence, which is the grief filed as shame it was
     written to stop. The word's own adjective is the plainest evidence the
     sentence has, so it survives the same way a stated fetter does. A
     feeling its seat does house, a quarter or more, reads exactly as
     before. */
  var own=ownAt[k]||{};
  Object.keys(own).forEach(function(f){
   if(here[f]!==undefined)return;
   if(all.filter(function(n){return n.cf===f;}).length<all.length*0.25)here[f]=own[f];});
  var hereF=Object.keys(here).sort(function(a,b){return here[b]-here[a];});
  var stateHere=hereF.length>0;
  /* the intensity curve is 0-30ish. normalise to a 0-10 charge delta. */
  var total=Math.min(10,byBand[k]/3);
  /* EACH STATED WORD KEEPS ITS OWN CHARGE, AND THE REST OF THE SEAT IS READ
     ON ITS OWN. This asked for a stated fetter only when seg was empty, and
     seg is built from wanted, which is every fetter named anywhere in the
     text. So a second emotion word anywhere let the seat skip its own
     statement, and the round GR defect came back through the seg door.
     Measured at e9ca1ae (probes p1, p3): "I am exhausted and furious"
     applied Anger 10.8 and left Apathy at 0, because furious wants Anger and
     the solar plexus has ten Anger addresses, which breaks the ruling quoted
     above that exhaustion is NOT anger. "I am exhausted and terrified" filed
     the exhaustion at the solar plexus as Perfectionism, Force and Rigidity
     with inferred false, from a Fear wanted at the root.

     So the seat's charge is split by who said what. Each fetter stated here
     takes the share its own words carried, on its own addresses at this seat
     when the seat has any and as the one stated imprint when it has none,
     which is what a lone stated word did before. What the seat holds beyond
     the stated words is read as an unstated seat is, from the fetters named
     elsewhere less the ones already stated here, and only when that reading
     passes the quarter rule. When it does not, or nothing else is named, the
     rest stays with what was stated, which is the old behaviour of a seat
     with one statement and keeps a stray address from taking it. */
  if(stateHere){
   var said=hereF.reduce(function(a,f){return a+here[f];},0);
   var restW={}; Object.keys(wantK).forEach(function(f){if(!here[f])restW[f]=true;});
   /* a seat whose only naming words are its stated ones still reads the rest
      against the sentence's adjectives, as an unnamed seat does */
   if(!Object.keys(restW).length&&!ownAt[k])Object.keys(wanted).forEach(function(f){if(!here[f])restW[f]=true;});
   var rest=byBand[k]-said;
   var restSeg=rest>0?all.filter(function(n){return restW[n.cf];}):[];
   var split=restSeg.length>0&&restSeg.length>=all.length*0.25;
   var saidTotal=split?total*said/byBand[k]:total;
   hereF.forEach(function(f){
    var amtF=saidTotal*here[f]/said;
    var segF=all.filter(function(n){return n.cf===f;})
     .sort(function(a,b){return (b.susc||1)-(a.susc||1);});
    if(!segF.length){
     imprints.push({node:all[0]?all[0].i:null, name:all[0]?all[0].k:'', band:bn,
      fetter:f, inferred:false, stated:true,
      amt:Math.round(amtF*10)/10, from:k});
     return;}
    var shF=amtF/Math.min(4,segF.length);
    segF.slice(0,4).forEach(function(n){
     imprints.push({node:n.i, name:n.k, band:bn, fetter:n.cf, inferred:false,
      amt:Math.round(shF*10)/10, from:k});});});
   if(!split)return;
   seg=restSeg; named=true; total=total*rest/byBand[k];}
  else if(seg.length < all.length*0.25){
   named=false;
   var tally={}; all.forEach(function(n){tally[n.cf]=(tally[n.cf]||0)+1;});
   var modal=Object.keys(tally).sort(function(a,b){return tally[b]-tally[a];})[0];
   var mseg=all.filter(function(n){return n.cf===modal;});
   /* keep whichever reading is better represented at this seat */
   if(mseg.length>seg.length) seg=mseg;
   if(!seg.length) seg=all;}
  seg=seg.sort(function(a,b){return (b.susc||1)-(a.susc||1);});
  if(!seg.length) return;
  var share=total/Math.min(4,seg.length);
  seg.slice(0,4).forEach(function(n){
   imprints.push({node:n.i, name:n.k, band:bn, fetter:n.cf,
    /* inferred: the seat was read, the address was chosen by the fallback and
       not by the person's words. A renderer must not print name as a finding
       when this is true. */
    inferred:!named,
    amt:Math.round(share*10)/10, from:k});});});
 everyLand(cues,byBand,imprints);
 var nm={}; Object.keys(byChg).forEach(function(c){
  var f=CHG2FET[c]; if(f) nm[f]=(nm[f]||0)+byChg[c];});
 var named=Object.keys(nm).sort(function(a,b){return nm[b]-nm[a];});
 /* felt: a guessed address whose feeling the person did name, at this seat by
    a word that says what they feel, or anywhere by the adjective table */
 var feltAt={}, src=null;
 hits.forEach(function(h){
  if(!h.band||h.at==null)return;
  if(src===null)src=normMap(text).s;
  /* a saying filed under a feeling and no address is that feeling in plain
     words (everyday.js); a cue word or a saying speaks for its one feeling only */
  if(h.every===true||selfNamed(h,src)){var one=h.every?h.fet:h.cueFet;
   if(one)feltAt[h.band+':'+one]=1; else feltAt[h.band]=1;}});
 imprints.forEach(function(im){
  if(im.inferred&&(feltAt[im.from+':'+im.fetter]||(!im.cue&&(feltAt[im.from]||named.indexOf(im.fetter)>=0))))im.felt=true;});
 /* POLARITY, 22 December. Every imprint is weight. What was heard as good is a
    separate list, never inside imprints: applyStory adds every imprint to the
    load, so a good word in there would be counted as pain. Safe text reads
    no light, as it reads nothing else. */
 imprints.forEach(function(im){im.polarity='weight';});
 /* a seat whose only naming word is weeping reads as a guess */
 var weepAt={}, sayAt={}, bandAt={};
 hits.forEach(function(h){if(h.band&&h.at!=null)bandAt[h.at]=h.band;});
 hits.forEach(function(h){if(!(h.charge||h.fet)||h.at==null||!bandAt[h.at])return;
  if(WEEP[h.t])weepAt[bandAt[h.at]]=h.charge?CHG2FET[h.charge]:h.fet; else sayAt[bandAt[h.at]]=1;});
 imprints.forEach(function(im){if(weepAt[im.from]&&!sayAt[im.from])im.weep=true;});
 var wept={}; imprints.forEach(function(im){if(im.weep)wept[im.fetter]=1;});
 imprints.forEach(function(im){if(!im.weep)delete wept[im.fetter];});
 return {wept:wept, put:srcSafe(text)?[]:storyPut(text,hits,imprints,byBand,storyDeclinedSeats(verdicts)),
  hits:hits, bands:byBand, charges:byChg, named:named, weights:nm, imprints:imprints,
  light:srcSafe(text)?[]:storyLight(text),
  path:pathOf(hits),
  words:hits.filter(function(h){return h.kind!=='adj';}).length,
  denied:denied, others:others};}

/* UNI'S TRANSLATION LAYER, 9 November. Her vocabulary (ui/uni.js) is a
   family -- one of nine real laws, under her own key names -- plus a rank 0
   to 8, the word's own rank on that family's real nine-word ladder (0 the
   mildest, 8 the most intense). parseStory's return gives neither shape
   directly: named is a list of fetter names ordered by a hit COUNT, not an
   intensity (two different words of the same weight both read 1, measured),
   and nothing here scores one word of a fetter harder than another. The
   real intensity this engine already carries sits elsewhere: bands, the
   same per-seat scale pct.js's own vitality reads by dividing by 3 to get
   0 to 10 (see seatField, engine/charfield.js).

   WHICH END LEADS IS AN ENGINEERING DEFAULT, NOT A RULING. parseStory's own
   path already carries this same open question for a different purpose --
   pathOf sorts by susceptibility and takes the top, which assumes the block
   sits at the highest charge, and its own comment says plainly "nobody
   ruled that" (see kink/floor above). This function makes the same
   assumption for the same unruled reason: the loudest seat in the story,
   not the quietest, because that is what a person would say they wrote
   about if asked. CLAUDE.md lists the kink/floor choice as "his, not
   mine" -- if that is ruled either way, this reads the same two numbers
   (bands, named) and only the line below marked DEFAULT changes.

   JOY HAS NO SEAT HERE AND NEVER WILL FROM THIS FUNCTION. PATHSEAT's own
   table places nothing for a coherent reading (joy:null); a coherent
   reading has no charge to place. Whatever shows Uni joy reads CQ or a
   finished release, never a parsed story -- joy is not in FET2UNI below on
   purpose, not an oversight.

   Returns null on nothing named. A caller must read that as "say nothing",
   never as a family at rank 0: rank 0 is still a real word on a real
   ladder ("Noticing", "Content"), and a blank story is not that -- the
   same reason r.unread is its own state and not a reading of zero. */
var FET2UNI={Anticipation:'anticipation',Fear:'fear',Anger:'anger',Shame:'shame',
 Disgust:'disgust',Apathy:'apathy',Shock:'shock',Sad:'sadness',Surprise:'surprise'};
function uniFromParsed(p){
 if(!p||!p.named||!p.named.length)return null;
 var fam=FET2UNI[p.named[0]]; if(!fam)return null;
 var bands=p.bands||{}, maxBand=0;
 Object.keys(bands).forEach(function(k){if(bands[k]>maxBand)maxBand=bands[k];});
 /* DEFAULT: the loudest seat, reusing pct.js's own /3 reading of bands as
    0 to 10, scaled onto Uni's 0-to-8 ladder. */
 var rank=Math.round(clamp(maxBand/3,0,10)/10*8);
 return {family:fam, rank:rank};}
/* ============================================================
   THE MARKS. Every hit, placed back on the letters a person typed.

   One reading of the sentence. The scanner's own offsets, mapped through the
   same normalisation it scanned, so a mark lands on exactly the characters that
   were scored and nothing re-matches anything.

   It carries what the engine knows and the page had no way to see: the seat, the
   band the seat belongs to, the amount, the fetter the word names, the charge an
   adjective names, the phrase's label, and whether the hit is coherent. The
   shipping highlighter filtered coherent hits out because it only wanted a seat
   colour, so the words that take charge OFF a person were invisible on the one
   surface whose whole job is to show the reading.

   One mark per stretch of text, which is the scanner's own precedence: a phrase
   outranks the words inside it and an adjective sitting on the same word as a
   placed term merges into it rather than drawing twice.

   Ported from proto/story4 unchanged in behaviour. None of the four designs'
   look comes with it: this returns data and the page decides what to draw.

   A WORD SAID WITH A NO IS STILL A MARK, S1, and it carries neg and negFrom,
   the letter its no starts on, so a page strikes it from the no without
   working negation out again. The flag is the engine's, from sniffDeny, so
   the sentence, the chart, the list and the score read one answer.
   ============================================================ */
/* EVERY HIT THE SCANNER FOUND, counted or set aside. parseStory's own hits
   are only what counts; a reader that must show or quote every word read,
   marksOf, unmarkedOf, srcHear and srcDims, asks here, so there is one
   answer to which lists make up the whole. */
function storyHits(p){
 return p?(p.hits||[]).concat(p.denied||[],p.others||[]):[];}
function marksOf(t,p){
 var all=storyHits(p);
 if(!all.length)return [];
 var nm=normMap(t), raw=[];
 all.forEach(function(h){
  if(h.at==null)return;
  var a=h.at+1, b=h.at+String(h.t).length;
  if(a>=nm.map.length||b>=nm.map.length)return;
  /* THE HIT'S NORMALISED OFFSET, carried through so a reader can find the
     clause the word sits in without working the raw-to-normalised map
     backwards. clauseFloor and clauseCeil both read a normalised at (storySay
     below), the same at scanStory produced and sniffDeny already reads. On a
     merge of two overlapping marks the kept one keeps its own at, which is in
     the same clause by construction. */
  raw.push({at:h.at, s:nm.map[a], e:nm.map[b]+1, kind:h.kind, band:h.band||null,
   amt:(h.amt==null?null:h.amt), label:h.label||null, charge:h.charge||null,
   fet:h.fet||null, coh:h.band==='coherent',
   neg:!!h.neg, negFrom:(h.neg&&h.negAt!=null&&nm.map[h.negAt+1]!=null)?nm.map[h.negAt+1]:null,
   other:!!h.other, unclear:!!h.unclear,
   whoFrom:(h.other&&h.whoAt!=null&&nm.map[h.whoAt+1]!=null)?nm.map[h.whoAt+1]:null,
   mod:(h.mod==null?null:h.mod), modw:h.modw||null, modS:null, modE:null,
   origin:h.origin||null, originWho:h.originWho||null,
   originFrom:(h.origin&&h.originAt!=null&&nm.map[h.originAt+1]!=null)?nm.map[h.originAt+1]:null,
   originCat:h.originCat||null});
  /* a loose saying (engine/data/everyday.js): its feeling and its place are ours */
  if(h.every&&!h.lex){raw[raw.length-1].guess=true; raw[raw.length-1].gf=!!(h.charge||h.fet);}
  if(h.question)raw[raw.length-1].question=true;
  if(h.modw&&h.modAt!=null&&nm.map[h.modAt]!=null&&nm.map[h.at-1]!=null){
   raw[raw.length-1].modS=nm.map[h.modAt]; raw[raw.length-1].modE=nm.map[h.at-1]+1;}});
 raw.sort(function(a,b){return a.s-b.s||(b.e-b.s)-(a.e-a.s);});
 var keep=[], last=-1;
 raw.forEach(function(m){
  if(m.s<last){var pv=keep[keep.length-1];
   /* gf: the feeling on this mark is a guess (guess above), whichever hit brought it.
      A page that shows a person their feelings leaves it out (j3Marks1, ui/journal3.js) */
   var had=pv&&(pv.charge||pv.fet), named=m.charge||m.fet;
   if(pv&&m.charge&&!pv.charge)pv.charge=m.charge;
   if(pv&&m.fet&&!pv.fet)pv.fet=m.fet;
   if(pv&&named&&!had)pv.gf=!!m.guess;
   if(pv&&m.band&&!pv.band){pv.band=m.band;pv.coh=m.coh;}
   if(pv&&m.amt!=null&&pv.amt==null)pv.amt=m.amt;
   if(pv&&m.modw&&!pv.modw){pv.mod=m.mod;pv.modw=m.modw;pv.modS=m.modS;pv.modE=m.modE;}
   return;}
  /* SK6, 19 November, ai-director's own read of the code confirmed the
     fix and corrected two things in the first draft of it: a charge-only
     adjective (no m.band, "outside" carries charge but names no seat by
     itself) does not all land at crown, each one lands at ITS OWN seat
     by its charge, the exact same lookup pathOf's own seatOf() already
     runs (PATHSEAT[charge]). Without this, marksOf colored nothing for
     these hits while pathOf and the fetter tally both already counted
     them, so the chat asked about a point the story bubble showed in
     plain, uncoloured text. 39 real words move, measured against the
     live build, not the ~60 first guessed. */
  m.seat=(m.band&&m.band!=='coherent')?m.band:(m.kind==='adj'?(PATHSEAT[m.charge]||null):null);
  m.bn=m.seat?K2BAND[m.seat]:null;
  /* THE 0 TO 10 THE ENGINE READ for this word: the word's own amount, degree word
     included, on the same divide-by-three and cap of ten that parseStory reads a seat
     with (the line "the intensity curve is 0-30ish"). Null when the hit has no amount
     (an adjective nothing else weighed): never a default number. */
  m.score=(m.amt==null)?null:Math.round(Math.min(10,m.amt/3)*10)/10;
  keep.push(m); last=m.e;});
 keep.forEach(function(m,i){m.i=i;});
 return keep;}
/* THE SENTENCES A PERSON SAID OUT LOUD, with the register the scan read marked
   inside each, 13 December. His words, live on the Journal: "capture my story
   as I'm saying it out loud, not these individual pills showing the individual
   adversity or fetter, but the actual sentence, so I can start to see the how
   and why it's picking up certain negative registers, and the sentences are
   captured showing me in the sentence the child emotion or the adjective."

   One reader off marksOf, so the word a sentence marks here is the exact same
   word the imprint, the chart and the Insight quote read, never a second scan
   that could disagree. Each kept mark carries its own normalised at, so the
   clause it sits in is clauseFloor to clauseCeil, the same two walks the
   sniffer and Source AI already bound a negation to, mapped back to the raw
   letters the person typed. Marks in one clause fold into one sentence, in the
   order they were typed.

   Only a register that was counted is marked: a word said with a no, about
   someone else, as a reported question, or a coherent word pulling the other
   way is set aside by the engine and is not one of the negative registers he
   asked to see picked up. asideSay already says why those are not counted,
   elsewhere. A sentence with no counted register in it is not returned, so a
   caller prints the sentences that drove something and nothing else.

   Host free. It reads a parsed story and the raw text and returns plain data:
   per sentence its own letters and, inside it, each marked word's span, the
   feeling it read and the point it seated. The caller colours the word by the
   seat and names the feeling on hover; this composes nothing a person reads,
   so it never wears the Source AI mark. */
function storySay(text,p){
 text=String(text||'');
 var marks=marksOf(text,p);
 if(!marks.length)return [];
 /* A PLACE WE GUESSED IS NOT SAID, 25 December, owner: "Yikes, did you just judge
    me?" A saying keeps its seat only when they named that place in this text.
    The colour and the score stay. */
 var said=marks.some(function(m){return m.guess;})?srcPlaceSaid(text).seats:{};
 var nm=normMap(text), by={}, out=[];
 marks.forEach(function(m){
  if(m.at==null||m.neg||m.other||m.question||m.coh)return;
  var f=clauseFloor(text,nm,m.at), c=clauseCeil(text,nm,m.at);
  /* f is the normalised space before the clause, or -1 at the start of the
     entry; the clause opens on the next character. c is the space after it,
     or the end of the copy. Map both back to the raw text. */
  var rs=(f>=0&&nm.map[f+1]!=null)?nm.map[f+1]:0;
  var endRaw=(c<nm.s.length&&nm.map[c]!=null)?nm.map[c]:text.length;
  /* keep the terminal mark a person typed, . ! ? ; or :, but never the
     newline that also ends a clause, so a quote reads as one line */
  var re=(endRaw<text.length&&'.!?;:'.indexOf(text.charAt(endRaw))>=0)?endRaw+1:endRaw;
  while(rs<re&&/\s/.test(text.charAt(rs)))rs++;
  while(re>rs&&/\s/.test(text.charAt(re-1)))re--;
  if(re<=rs||m.s<rs||m.e>re)return;
  var key=rs+'|'+re, row=by[key];
  if(!row){row=by[key]={s:rs,e:re,text:text.slice(rs,re),marks:[]}; out.push(row);}
  if(!row.marks.some(function(x){return x.s===m.s&&x.e===m.e;}))
   row.marks.push({s:m.s,e:m.e,word:text.slice(m.s,m.e),
    fet:m.fet||null,charge:m.charge||null,seat:(m.guess&&!said[m.seat]?null:m.seat)||null,band:m.bn||null});});
 out.sort(function(a,b){return a.s-b.s;});
 out.forEach(function(r){r.marks.sort(function(a,b){return a.s-b.s;});});
 return out;}
/* WHAT A FEELING IS ABOUT, 21 December, owner ruling (Journal marks): "voice small and
   ashamed", "tired of asking family permission to live". The person's own words, cut out
   of the same clause the feeling sits in (clauseFloor to clauseCeil), letter for letter:
   this never rewrites, never joins two stretches and never adds a word, so what it returns
   is always t.slice(s,e) of what was typed. Empty when the clause says no subject.

   Two shapes, in this order. (1) After the feeling, led by a word that carries a subject
   ("tired OF asking ...", "scared WHEN my boss decides ...", "angry ABOUT the rent",
   "ashamed THAT I ..."), or straight after a mark that itself ends in "of". (2) Before the
   feeling, in the stretch it was said with: "I keep my voice small and feel ashamed" gives
   "voice small". Of several stretches the last one that opens on "I" or "we" is taken, so
   "I kept my voice small, the way I did when I was nine, and I felt ashamed" still gives
   "voice small". The pronoun, the verb it carries ("keep", "kept", "have") and the "my"
   after them are the sentence's scaffolding and are cut off the front; nothing else is.
   m is a mark of marksOf (it carries at, s, e and the degree word's modS). Returns
   {s,e,text} in the raw letters, or null. */
var SUBJ_AFTER=/^(of|about|at|that|because|with|by|over|for|when|if|after|before|since|whenever|to)\s+/i;
var SUBJ_TRAIL=/\s+(?:and|but|so|then|because|which|that|while)?\s*(?:i|i'm|im|i am|i was|i feel|i felt|i'm feeling|i am feeling|feel|felt|feeling|am|was|is|are|it makes me|makes me|made me|and)$/i;
var SUBJ_PRON=/^(?:i|we|i'm|im|i've|ive|i'd|id|i'll|ill)\s+/i;
var SUBJ_VERB=/^(?:am|was|keep|kept|keeping|have|had|has|get|got|getting|hold|held|holding|feel|felt|always|never|still|just|really|constantly|often|only|am\s+still)\s+/i;
var SUBJ_DET=/^(?:my|the|a|an|our|his|her|their|your)\s+/i;
function subjectOf(text,m){
 text=String(text||''); if(!m||m.at==null||m.s==null)return null;
 var nm=normMap(text), f=clauseFloor(text,nm,m.at), c=clauseCeil(text,nm,m.at);
 var rs=(f>=0&&nm.map[f+1]!=null)?nm.map[f+1]:0;
 var re=(c<nm.s.length&&nm.map[c]!=null)?nm.map[c]:text.length;
 while(rs<re&&/\s/.test(text.charAt(rs)))rs++;
 while(re>rs&&/[\s.!?;:,]/.test(text.charAt(re-1)))re--;
 if(re<=rs||m.s<rs||m.e>re)return null;
 var from=(m.modS!=null&&m.modS>=rs&&m.modS<m.s)?m.modS:m.s;
 function cut(a,b){ /* trim, and return {s,e} or null */
  while(a<b&&/[\s,]/.test(text.charAt(a)))a++;
  while(b>a&&/[\s.!?;:,]/.test(text.charAt(b-1)))b--;
  return b>a?{s:a,e:b}:null;}
 function words(x){return text.slice(x.s,x.e).split(/\s+/).length;}
 /* (1) after the feeling */
 var rt=cut(m.e,re), endsOf=/\sof$/i.test(text.slice(from,m.e));
 if(rt){
  var seg=text.slice(rt.s,rt.e), lead=SUBJ_AFTER.exec(seg), x=null;
  if(lead){ x=cut(rt.s+lead[0].length,rt.e); }
  else if(endsOf){ x=rt; }
  if(x){
   var tail=text.slice(x.s,x.e), k=/\s+(?:and|but)\s+(?:i|i'm|im)\b/i.exec(tail);
   if(k)x=cut(x.s,x.s+k.index);
   if(x){ var w=text.slice(x.s,x.e).split(/\s+/); if(w.length>12)x=cut(x.s,x.s+w.slice(0,12).join(' ').length);
    if(x)return {s:x.s,e:x.e,text:text.slice(x.s,x.e)}; } } }
 /* (2) before the feeling */
 var lt=cut(rs,from); if(!lt)return null;
 var guard=0, lstr=text.slice(lt.s,lt.e);
 while(guard++<4&&SUBJ_TRAIL.test(lstr)){ lstr=lstr.replace(SUBJ_TRAIL,''); }
 lstr=lstr.replace(/\s+(?:and|but|so|then|because)$/i,'');
 var le=lt.s+lstr.length; lt=cut(lt.s,le); if(!lt)return null;
 /* the stretches, each with where it starts in the text */
 var parts=[], re2=/\s*,\s*|\s+(?:and|but|because|so)\s+/gi, at=lt.s, mm, whole=text.slice(lt.s,lt.e), pos=0;
 while((mm=re2.exec(whole))){ parts.push([lt.s+pos,lt.s+mm.index]); pos=mm.index+mm[0].length; }
 parts.push([lt.s+pos,lt.e]);
 var pick=null;
 for(var i=parts.length-1;i>=0;i--){ var q=cut(parts[i][0],parts[i][1]); if(q&&SUBJ_PRON.test(text.slice(q.s,q.e))){pick=q;break;} }
 if(!pick){ for(var j=parts.length-1;j>=0;j--){ var q2=cut(parts[j][0],parts[j][1]); if(q2){pick=q2;break;} } }
 if(!pick)return null;
 var a=pick.s, b=pick.e, t2=text.slice(a,b), had=false, r;
 while((r=SUBJ_PRON.exec(text.slice(a,b)))){ a+=r[0].length; had=true; if(a>=b)break; }
 if(had){
  var g2=0; while(g2++<4&&a<b&&(r=SUBJ_VERB.exec(text.slice(a,b)))){ a+=r[0].length; }
  if(a<b&&(r=SUBJ_DET.exec(text.slice(a,b)))&&a+r[0].length<b)a+=r[0].length; }
 var x2=cut(a,b); if(!x2)return null;
 /* a stretch that is only a scaffold word is no subject */
 if(/^(?:i|we|me|it|that|this|so|very|really|feel|felt|am|was)$/i.test(text.slice(x2.s,x2.e)))return null;
 return {s:x2.s,e:x2.e,text:text.slice(x2.s,x2.e)};}
/* WHAT WAS READ AND NOT COUNTED, quoted in the letters the person typed, each
   stretch once. Said with a no (S1), from its no to its word. About someone
   else (S2), from the person to the word, and unclear apart from it, because
   "you" may be the writer. Off marksOf, so a quote is exactly what the page
   sets aside. */
function asideOf(t,p){
 t=String(t||'');
 var out={denied:[],others:[],unclear:[]};
 marksOf(t,p).forEach(function(m){
  var l=m.question?(out.questions||(out.questions=[])):m.neg?out.denied:m.other?(m.unclear?out.unclear:out.others):null; if(!l)return;
  var from=m.neg?m.negFrom:m.whoFrom;
  var q=t.slice(from!=null?from:m.s,m.e);
  if(l.indexOf(q)<0)l.push(q);});
 return out;}
/* THE SENTENCES, ONE COPY, for every surface that shows a story's reading,
   the way maskedSay is for hidden words. Each says what was not counted and
   why in the same sentence, the unpack ruling, in words a ten year old has,
   V21, and where the person can change it, the one thing to write. Empty
   when nothing was set aside, so a caller prints it or prints nothing. */
function asideList(q){
 q=q.map(function(x){return '“'+x+'”';});
 return q.length<3?q.join(' and '):q.slice(0,-1).join(', ')+' and '+q[q.length-1];}
function asideSay(a){
 a=a||{}; var out=[], d=a.denied||[], o=a.others||[], u=a.unclear||[], q=a.questions||[];
 if(q.length)out.push(asideList(q)+(q.length===1?' is not counted, because it is a reported question, not a feeling you said you had.':' are not counted, because they are reported questions, not feelings you said you had.'));
 if(d.length)out.push(asideList(d)+(d.length===1?' is not counted, because you said no to it.'
  :' are not counted, because you said no to them.'));
 if(o.length)out.push(asideList(o)+(o.length===1?' is not counted, because it is about someone else. '
  +'Write how it landed on you, and that can be counted.'
  :' are not counted, because they are about someone else. Write how each one landed on you, and that can be counted.'));
 if(u.length)out.push(asideList(u)+(u.length===1?' is not counted, because it may not be about you. '
  +'Write it with I if it is yours.'
  :' are not counted, because they may not be about you. Write them with I if they are yours.'));
 return out.join(' ');}
/* ============================================================
   WHAT READ AS NOTHING, 20.H6. The complement of marksOf.

   The excavation document's matching order ends at NOVEL: a signal with no
   canon match is kept, not dropped. This instrument has one matcher,
   scanStory, and until now nothing said which of a person's words it
   passed over. marksOf reports what was read; this reports every stretch
   of the entry that produced no hit at all, in the letters the person
   typed, so "it read nothing" can always be answered with what it did not
   read.

   A stretch is a run of words with no mark on any of them, inside one
   clause: a mark ends it, and so does a sentence end, by wordsOf's rule. A
   word a mark touches at all is read, so a phrase's own words never come
   back here. A place word that seated a sensation, 20.H2, is read too: it
   scored nothing itself and it decided where the charge landed. A word said
   with a no is read too, S1: it was read, named and set aside, which is not
   the same as passed over, and it is still a mark.

   It is reporting and nothing else. No reading moves, nothing is scored,
   and nothing leaves the device: the count 19.D8 wants across people is
   built from this only once there is a server and a consent ruling.
   ============================================================ */
function unmarkedOf(t,p){
 t=String(t||'');
 var marks=marksOf(t,p), ws=wordsOf(t), out=[], cur=null, read=0, placed={};
 storyHits(p).forEach(function(h){if(h.placeAt!=null)placed[h.placeAt]=1;});
 ws.forEach(function(w){
  var hit=placed[w.at]||marks.some(function(m){return m.s<w.e&&m.e>w.s;});
  if(hit){read++; cur=null; return;}
  if(cur&&cur.c===w.c){cur.e=w.e; cur.words++; return;}
  cur={s:w.s, e:w.e, c:w.c, words:1}; out.push(cur);});
 out.forEach(function(r){r.text=t.slice(r.s,r.e);});
 return {stretches:out, words:ws.length, read:read, unmarked:ws.length-read};}
/* WHAT A PERSON SAID, AND NOTHING WE GUESSED. inferred means the fallback chose
   the address, and often the feeling too, from the seat a word sits at: "my
   boss shouted at me" read as the writer's anger. A guess may be shown as one
   and asked about. It is never written on them.

     storySaid    the feeling is theirs: they named it (felt, below), or their
                  words chose the address. For charge, habits and quests.
     storyPlaced  their words chose the address or named the place. For the
                  views that hang a story on an address.
     p.put        written at an address and nowhere else (storyPut, below): a
                  body place they named, and the one guess.
     storyShown   what a person is shown as written: storyPlaced and p.put.

   New readings only: a saved record keeps what it holds. */
function storySaid(p){
 return ((p&&p.imprints)||[]).filter(function(im){return !im.weep&&(!im.inferred||im.felt);});}
function storyPlaced(p){
 return ((p&&p.imprints)||[]).filter(function(im){return !im.weep&&!im.inferred;})
  .concat(((p&&p.put)||[]).filter(function(im){return im.place;}));}
function storyShown(p){
 var seen={}; return storyPlaced(p).concat(storySaid(p),(p&&p.put)||[]).filter(function(im){
  if(seen[im.node])return false; seen[im.node]=1; return true;});}
/* THE PLACE WE WRITE, 1 January. "A body place they named is written as that
   place, whether or not a feeling was named." SOMA_PLACE is the codex's own and
   moves a sensation; these add the plain places it is silent on, our pick. */
var PLACE_ADDED={shoulder:'throat',shoulders:'throat',hip:'sacral',hips:'sacral',head:'eye',temples:'eye',
 'lower back':'root'};
var PLACE_NOT=/^(?:body|skin|back|plexus|muscles|abdomen|celiac|hypogastric|pudendal)$/;
var PLACE_FEELS=/\b(?:ache[sd]?|aching|hurts?|hurting|sore|tight\w*|tense\w*|tension|lock(?:s|ed|ing)?|twist\w*|knot\w*|lump|clench\w*|heavy|pressure|drop(?:s|ped)?|clos(?:e|es|ed|ing)|prickl\w*|cold|burn\w*|sick|sink\w*|sank|pound\w*|shak\w*|carry\w*|grind\w*|stiff|numb|churn\w*|squeez\w*|stuck|tingl\w*|crawl\w*|settled|sitting|sit there|climb\w*|up by|c[oa]me down|said|twinge|flutter\w*)\b/;
var PLACE_EASE=/\b(?:warm|loose|relaxed|lighter|soft|comfortable)\b/;
var PLACE_NONE=/\b(?:no|not|never|isnt|doesnt|wasnt)\s+(?:\w+\s+)?(?:tight|sore|tense|hurting|hurt|ache|aching|pain)\b/;
function placesNamed(text){
 var seat={}, out=[], words=[];
 Object.keys(SOMA_PLACE.seat).concat(Object.keys(PLACE_ADDED)).forEach(function(w){
  if(PLACE_NOT.test(w))return; words.push(w); seat[w]=PLACE_ADDED[w]||SOMA_PLACE.seat[w];});
 words.sort(function(a,b){return b.length-a.length;});
 var re=new RegExp('\\bmy(?: \\w+)?? ('+words.join('|')+')\\b');
 String(text||'').toLowerCase().replace(/['\u2019]s\b/g,'').replace(/['\u2019]/g,'').split(/[.!?;\n]+|\bbut\b/).forEach(function(part){
  var m=re.exec(part); if(!m||PLACE_EASE.test(part)||PLACE_NONE.test(part)||!PLACE_FEELS.test(part))return;
  if(out.indexOf(seat[m[1]])<0)out.push(seat[m[1]]);});
 return out;}
/* WEEPING IS WHAT A BODY DID, so the sadness it points at is our guess. */
var WEEP=wordSet('cry cried cries crying sob sobbed sobbing tears wept weeping');
/* SOMETHING DONE TO THEM IS NEVER THEIR OWN ANGER. The feeling a guess takes
   instead: loud or violent acts read as fear, the rest as sadness. */
var DONE_LOUD=/^(?:shout|yell|scream|hit|slap|punch|slam|snap|threw|smash|raise[sd]? (?:his|her|their) voice|swore|swears|lash)/;
var DONE_QUIET=/^(?:talk(?:ed|s|ing)? (?:right )?over|interrupt|cut me off|cuts me off|ignor|criticis|criticiz|told me off|shut me down|shuts me down|told me to shut|tells me to shut|would not listen|wouldnt listen|nobody listen|no one listen|let go|got let go|was let go)/;
function doneTo(hits,src){
 var out=null;
 hits.forEach(function(h){
  var t=String(h.t), k=DONE_LOUD.test(t)?'Fear':(DONE_QUIET.test(t)?'Sad':null);
  if(!k||h.at==null||/ i(?: just| then| really)? $/.test(src.slice(0,h.at+1)))return;
  if(!out||k==='Fear')out=k;});
 return out;}
/* WHAT IS WRITTEN AT AN ADDRESS ALONE. A named place, at one address there; and
   when nothing was said, ONE guess: the best supported feeling, one address, a
   third of the weight, marked guess. Never four names. It stays off the nine
   totals, so it builds no habit and no quest. */
var PLACE_AMT=4;   /* the lightest word the lexicon holds, 12, on the same third */
function storyPut(text,hits,imprints,byBand,declined){
 var said=storySaid({imprints:imprints}), seats=placesNamed(text).filter(function(k){return !declined[k];});
 var best=function(list){var by={}, top=null;
  list.forEach(function(im){by[im.fetter]=(by[im.fetter]||0)+im.amt; if(top===null||by[im.fetter]>by[top])top=im.fetter;});
  return top?{f:top,amt:by[top]}:null;};
 var at=function(k,f,o){
  var bn=K2BAND[k], all=W.filter(function(n){return n.b===bn&&n.cf;}).sort(function(a,b){return (b.susc||1)-(a.susc||1);});
  var n=all.filter(function(x){return x.cf===f;})[0];
  /* the place has no address for that feeling, so the feeling here is ours:
     the best supported one at this seat, and the guess's third of the weight */
  if(!n){var here=best(imprints.filter(function(im){return im.from===k&&!(to&&im.fetter==='Anger');}));
   var tally={}; all.forEach(function(x){tally[x.cf]=(tally[x.cf]||0)+1;});
   var g2=here?here.f:Object.keys(tally).sort(function(a,b){return tally[b]-tally[a];}).filter(function(c){return !(to&&c==='Anger');})[0];
   n=all.filter(function(x){return x.cf===g2;})[0]||all[0];
   if(!o.guess){o.guess=true; o.amt=o.amt/3;}}
  if(!n)return null;
  var im={node:n.i, name:n.k, band:bn, fetter:n.cf, inferred:true, amt:Math.round(o.amt*10)/10, from:k, polarity:'weight'};
  if(o.place)im.place=true; if(o.guess)im.guess=true; return im;};
 var out=[], sure=best(said);
 var guess=null, to=doneTo(hits,normMap(text).s);
 if(!sure){
  var g=best(imprints);
  if(g&&g.f==='Anger'&&to){var rest=best(imprints.filter(function(im){return im.fetter!=='Anger';}));
   g={f:rest?rest.f:to, amt:g.amt};}
  guess=g;}
 seats.forEach(function(k){
  if(said.some(function(im){return !im.felt&&!im.inferred&&im.from===k;}))return;
  var amt=byBand[k]?Math.min(10,byBand[k]/3):PLACE_AMT, f=(sure||guess||{}).f;
  var im=at(k,f,{amt:sure?amt:amt/3, place:true, guess:!sure}); if(im)out.push(im);});
 if(guess&&!out.length){
  var from=imprints.filter(function(im){return im.fetter===guess.f;})[0]||imprints[0];
  var one=at(from.from,guess.f,{amt:guess.amt/3, guess:true}); if(one)out.push(one);}
 return out;}
/* A WORD THAT NAMES A FEELING AND HAS NO ROW IN THE ADJECTIVE TABLE, so its
   imprint reads as a fallback although the person said what they feel. Names
   only: what happened (shouted, died, lied), what a body did (chest tight) and
   what someone does (going over it) are not here. Any other word said straight
   after feel, felt or feeling is taken as named too, a body sensation apart. */
var SELF_NAMED=wordSet('rage livid seething resentment resentful bitter bitterness grief mourning mourn bereaved '
 +'loneliness isolated unwanted misery remorse remorseful regret regrets regretted regretting mortified disgraced '
 +'unlovable inadequacy humiliating pointless meaningless resigned aimless purposeless panic panicking terror '
 +'petrified fright overwhelmed overwhelming dreading');
var SELF_NAMED_PHRASE=['saw red','wanted to scream','not good enough','panic attack','panic attacks','sick of',
 'cannot cope','cant cope','can not cope','couldnt cope','could not cope','unable to cope','not able to cope',
 'running on empty','no purpose','nothing matters'];
var FEEL_BEFORE=/ (?:feel|feels|felt|feeling)(?: (?:so|really|very|totally|completely|just|a bit|kind of|sort of|pretty|all))* $/;
function selfNamed(h,src){
 var t=String(h.t);
 if(SELF_NAMED[t]||SELF_NAMED_PHRASE.indexOf(t)>=0)return true;
 if(/(^| )(?:feel|felt|feeling) /.test(t))return true;
 return SOMA_SENSE.indexOf(t)<0&&FEEL_BEFORE.test(src.slice(0,h.at+1));}
function applyStory(text,verdicts,read){
 /* show only on a worked example, engine/showonly.js */
 if(showRefuse('story'))return {parsed:parseStory(text), applied:{}, refused:'example'};
 var p=read||parseStory(text,verdicts), touched={};
 storySaid(p).forEach(function(im){ var f=im.fetter; if(!f) return;
  touched[f]=(touched[f]||0)+im.amt;});
 /* an adjective sharpens which fetter; repeated mentions weigh more */
 p.named.forEach(function(f,i){ if(!p.wept[f])touched[f]=(touched[f]||0)+0.8/(1+i*0.5); });
 Object.keys(touched).forEach(function(f){
  S.charge[f]=clamp((S.charge[f]||0)+touched[f]*0.35,0,10);});
 /* the coherent words pull the other way */
 var calm=p.hits.filter(function(h){return h.band==='coherent';})
  .reduce(function(a,h){return a+Math.abs(h.amt);},0);
 if(calm)CHARGES.forEach(function(c){S.charge[c]=clamp(S.charge[c]-calm/140,0,10);});
 return {parsed:p, applied:touched};}
/* ============================================================
   APPLYSTORYADDR · THE ADDITIVE PER-ADDRESS LAYER, 26 October.

   applyStory above keeps its own body and signature, on the standing
   ruling below: scanStory, parseStory and applyStory are untouched. It
   writes only S.charge, one total per fetter, so every address sharing a
   fetter is spread by susceptibility alone and a story naming one
   specific place carries no more weight there than anywhere else the
   body can hold the same feeling. Review B, 25 October, measured it:
   grief read at the Heart under every blueprint tried, and the field
   made the Heart the heaviest seat in 6 of 19 and held nothing there at
   all in 11 of 19. Writing "chest", "stomach", "throat" or "lower back"
   changed nothing.

   A sibling, not a change to applyStory: the same text, parsed again
   (parseStory is pure, nothing in it depends on call order or on
   applyStory having run). Only the imprints the person's own words
   actually pointed to, im.inferred false, add anything here. A fallback
   guess (inferred true) adds nothing; the fetter spread above already
   carries it, exactly as today. Scaled by the same 0.35 applyStory uses,
   so the two terms sit on one scale when compute() adds them together.
   This is additive on top of the spread, never in place of it: an
   address nobody named keeps reading exactly as it does today. Call
   this everywhere applyStory is called, never instead of it. */
/* placed, the entry's own answers to "Where do you feel it?" (storyPlace,
   above), so the per address layer lands where the person said and not where
   the lexicon seats the word. applyStory needs no such argument: it writes
   one total per feeling, and a feeling does not change by where it is felt. */
function applyStoryAddr(text,verdicts,placed,read){
 if(showRefuse('story'))return {applied:{}, refused:'example'};
 var p=storyPlace(read||parseStory(text,verdicts),placed), touched={};
 p.imprints.filter(function(im){return !im.inferred&&!im.weep;}).concat(p.put||[]).forEach(function(im){
  if(im.node==null)return;
  touched[im.node]=(touched[im.node]||0)+im.amt;});
 Object.keys(touched).forEach(function(k){
  S.addr[k]=clamp((S.addr[k]||0)+touched[k]*0.35,0,10);});
 return {applied:touched};}

/* ============================================================
   WHAT ONE STORY ADDED, SO THAT IT CAN COME OFF AGAIN. Owner, 22 December:
   "We don't want the wrong thing being recorded ... Go ahead and add that."
   The charge a story writes cannot be worked out again later: applyStory
   clamps at 0 and at 10, its calm words pull on whatever stood there, and
   releases move the same numbers afterwards. So each commit is measured
   where it happens (storyMark before, storyDiff after) and kept on the entry
   as moved: c the nine feelings, a the named addresses, v and l the two gate
   tallies. storyTakeBack subtracts exactly that, stopping at 0 and 10, and
   returns what it did change, so handing that back to it puts it back. An entry from
   before moved was kept is not guessed at (storyAdded). */
function storyNow(){
 var a={}, l={}; Object.keys(S.addr||{}).forEach(function(k){a[k]=S.addr[k];});
 var c={}; CHARGES.forEach(function(k){c[k]=S.charge[k]||0;});
 var v={}; Object.keys(VERPMIX).forEach(function(k){v[k]=VERPMIX[k];});
 Object.keys(LEANMIX).forEach(function(k){if(typeof LEANMIX[k]==='number')l[k]=LEANMIX[k];});
 return {c:c,a:a,v:v,l:l};}
function storyDiff(was){
 var now=storyNow(), out={};
 ['c','a','v','l'].forEach(function(g){
  var keys={}; Object.keys(was[g]).concat(Object.keys(now[g])).forEach(function(k){keys[k]=1;});
  Object.keys(keys).forEach(function(k){
   var d=(now[g][k]||0)-(was[g][k]||0);
   if(Math.abs(d)>1e-9){(out[g]||(out[g]={}))[k]=d;}});});
 return out;}
function storyTakeBack(moved){
 var was=storyNow(), m=moved||{};
 var tidy=function(x){return Math.abs(x)<1e-9?0:x;};
 Object.keys(m.c||{}).forEach(function(k){
  S.charge[k]=tidy(clamp((S.charge[k]||0)-m.c[k],0,10));});
 Object.keys(m.a||{}).forEach(function(k){
  var x=tidy(clamp((S.addr[k]||0)-m.a[k],0,10));
  if(x)S.addr[k]=x; else delete S.addr[k];});
 Object.keys(m.v||{}).forEach(function(k){VERPMIX[k]=tidy(Math.max(0,(VERPMIX[k]||0)-m.v[k]));});
 Object.keys(m.l||{}).forEach(function(k){LEANMIX[k]=tidy(Math.max(0,(LEANMIX[k]||0)-m.l[k]));});
 return storyDiff(was);}
/* What deleting an entry can take with it: 'kept', the record holds its share;
   'none', it read as nothing and wrote nothing; 'unknown', it was saved before
   the share was kept. A later re-read (lexSweep) moves the count, never the
   charge, so the count the commit found is the one asked. */
function storyAdded(e){
 if(e&&e.moved)return 'kept';
 var k=e&&e.reread&&e.reread.was?e.reread.was.imprints:(e&&e.imprints);
 return k?'unknown':'none';}

/* ============================================================
   SNIFFSTORY · THE OUTPUT CONTRACT, SNIFFER_SPEC.md SECTION 10.

   scanStory, parseStory and applyStory are untouched and keep their bodies and
   signatures, on the standing ruling. This is a new layer above them. It reads
   what they already produce and emits the shape the spec specifies, so release
   has something to consume that is not a bag of internal fields.

   offer IS THE PAYLOAD. Everything else is evidence for it. The spec is explicit
   that the sniffer's job is to end at an address with a named replacement state,
   because that is exactly what release consumes, so offer is built first in
   intent and emitted last in the object.

   BECAUSE IS ALWAYS EMITTED. Every confidence in this output carries the
   citation that produced it. A confidence with no citation is not inspectable,
   and this instrument's whole defence is that it shows its work. The gate
   asserts it on every saboteur, and it is asserted rather than trusted because
   a missing citation is invisible in a rendered panel.

   WHAT THIS LAYER DOES NOT DO, stated so nobody has to discover it:
     it does not mutate. applyStory is still the only function that mutates.
     it does not score another person. That line used to say there was no
       subject model, so every hit landed on the writer, and "he shouted at
       me" proved it broke guard 2. Since S2 parseStory holds a word whose
       clear subject is someone else in others, so nothing this layer reads
       off hits or imprints can carry it. The law path below reads its own
       copy of the text and is not yet held the same way, said there.
     it emits no clinical label. guard 1 is a translation column and never an
       equals sign, so no mode name reaches this output as a condition.
     it names no diagnosis and the gate asserts that too.
   ============================================================ */

/* THE SPEC'S COHERENT POLES AND ADDRESSES, section 2, which is the table the
   offer is built from.

   THIS DISAGREES WITH CHILD AND THE SPEC WINS, on the owner's ruling. Measured:
   4 of the 9 coherent poles differ and one address differs materially.

     Fear    spec Safety / Ground          CHILD Trust
     Anger   spec Calm / Integrated Power  CHILD Equanimity
     Apathy  spec Joy / Aliveness          CHILD Vitality
     Sad     spec Happy / Restoration      CHILD Joy

   AND THE TWO TABLES COLLIDE ON ONE WORD. The spec offers Joy at Apathy. CHILD
   offers Joy at Sad. So a person could be offered Joy for their apathy on this
   output and Joy for their sadness on every other surface in the product, which
   is one word naming two different addresses. That is not something this seat
   may settle by picking one: CHILD.opp is read by the wheel, the summary, the
   drills and the release control, and moving it moves readings on surfaces this
   pass has not measured. So the spec's table is used HERE, where the spec rules
   the contract, the disagreement is named in the output as poleDiffers, and the
   reconciliation is raised for the owner rather than performed.

   The address differs materially on one axis. Surprise: the spec puts it at the
   lower solar plexus, bilateral at the lung edges; CHILD puts it at the upper
   chest and back with the Heart seat. A somatic address is the thing this
   product points at on a body, so that is his call and not a rounding. */
/* AND THE WORD `address` MEANT TWO DIFFERENT THINGS, WHICH IS THE DEFECT THIS
   BLOCK NOW CARRIES THE FIX FOR.

   In this product an address is a row of the 112 address table: it has an
   index, a seat, a fetter and a name out of the `n` column, Lumbar Plexus and
   Cardiac Plexus and Pudendal Nerve. The spec's column above is a somatic
   REGION, in the spec's own shorthand, and the two vocabularies overlap in
   wording without being the same thing.

   So this layer emitted `address:'Inferior Cardiac'` and a reading named a
   place the product does not have. Measured before it was touched, against the
   112 names rather than argued: all NINE of the spec's regions fail the table,
   not just the one a seat noticed. The table has Cardiac Plexus, Cardiac Nerve
   Plexus and Great Cardiac Nerve and nothing called Inferior Cardiac; it has
   Lumbar Plexus and nothing called Lumbar; and Dermis, Shoulder / Throat,
   Below the heart and Lower solar plexus, bilateral at lung edges are prose
   locations that were never going to be rows.

   It is not an address missing from the table and the table is not moving for
   it. A somatic address is the thing this product points at on a body and the
   112 are the owner's, so composing a tenth from a spec shorthand is exactly
   the invention the sniffer is not allowed to make. Nor can it be derived from
   the axis: an axis spans up to six seats in the node table, so axis to seat is
   not a function and axis to address is not one either.

   WHAT IT IS DERIVED FROM INSTEAD. The reading already placed addresses on the
   body: parseStory returns imprints, each carrying a node id out of the 112 and
   the fetter that put it there. So the address an axis is offered at is the
   heaviest address that reading itself placed on that axis, resolved through
   the node table's own `n` column. It is a real row, it is the person's own
   text and not a table lookup on the axis name, and it is what release
   consumes, because release runs at an address.

   Measured after: over the 231 word lexicon as single word stories plus 33 two
   word pairs, 260 of 268 offers resolve to a real address and 8 do not, every
   one of them Apathy, which is the exhaustion case where the stated fetter is
   recovered from the hits after the imprint layer dropped it and no imprint
   carries it. Those emit a null address and say so rather than naming a place.

   The spec's words are not discarded. They move to `region`, which is what
   they are, so the spec's contract is still legible in the output and nothing
   claims to be one of the 112 that is not. */
var SPEC_POLE={
 Fear:        {addr:'Lumbar',                                      pole:'Safety / Ground'},
 Anger:       {addr:'Celiac',                                      pole:'Calm / Integrated Power'},
 Shame:       {addr:'Pudendal',                                    pole:'Worth / Self-respect'},
 Disgust:     {addr:'Sacral / Dermis',                             pole:'Acceptance / Equanimity'},
 Apathy:      {addr:'Shoulder / Throat',                           pole:'Joy / Aliveness'},
 Shock:       {addr:'Dermis',                                      pole:'Groundedness'},
 Sad:         {addr:'Inferior Cardiac',                            pole:'Happy / Restoration'},
 Surprise:    {addr:'Lower solar plexus, bilateral at lung edges', pole:'Readiness'},
 Anticipation:{addr:'Below the heart',                             pole:'Presence'}};

/* the 112 address table's own names, by node id. Built off NODES rather than
   typed, so a row renamed there renames here and the four field anchors, which
   carry no `n`, are absent rather than present as undefined. */
var NODE_ADDR={}; NODES.forEach(function(n){ if(n.n) NODE_ADDR[n.i]=n.n; });
/* THE ADDRESS AN AXIS IS OFFERED AT. The heaviest address the same reading
   already placed on that axis, resolved to the name the node table uses.
   null rather than a guess when the reading placed none. */
function axisAddr(imprints,axis){
 var best=null;
 (imprints||[]).forEach(function(im){
  if(!im||im.fetter!==axis||im.node==null||!NODE_ADDR[im.node])return;
  if(!best||im.amt>best.amt)best=im;});
 return best?NODE_ADDR[best.node]:null;}

/* RESENTMENT, AS THE COMPOSITE THE SPEC RULES IT IS.

   "Resentment mapped onto Anger collapsed Aggressor and Manipulator in
   simulation. Resentment is ruled as a composite, Anger plus Apathy, the grudge
   held. Sniff it as the composite, not as Anger."

   The shipped lexicon seats resentment at the solar plexus with no stated
   fetter, so the fetter is inferred from the seat and comes back Anger alone,
   which is exactly the mapping the spec names as the defect. The LEX row format
   holds ONE fetter, so a composite cannot be expressed in it without changing a
   schema that has other callers.

   So the composite lives here, as a table this layer applies, and the charge is
   SPLIT rather than doubled: half to each side. Doubling would let one word
   carry twice the load of any other word in the table, which is a magic number
   dressed as a composite. Split is the reading "the grudge held" actually
   describes: anger that has stopped moving.

   THE LEGACY PATH STILL READS IT AS ANGER, and that is stated rather than
   quietly half fixed. applyStory keeps its body on the standing ruling, so
   S.charge still takes resentment onto Anger alone. Moving that is a one line
   change to parseStory and it is specified in DESIGN-sniffer.md for whoever
   rules that the field should move with the contract. */
var LEXCOMP={resentment:['Anger','Apathy'], resentful:['Anger','Apathy'],
 bitter:['Anger','Apathy'], bitterness:['Anger','Apathy'], grudge:['Anger','Apathy'],
 begrudge:['Anger','Apathy'], embittered:['Anger','Apathy'],
 /* THE VERB, round QZ follow on. "I resent having to carry everyone" read
    nothing, measured, because the table held the noun and the adjective and
    not the thing a person does. These are added HERE and not to pass three's
    synonym table, because a synonym copies one fetter and this reading is
    two, and lexComposite below already seats an unseated key off its
    family's unanimous seat and floor, which is exactly what is wanted. */
 resent:['Anger','Apathy'], resents:['Anger','Apathy'], resented:['Anger','Apathy'],
 resenting:['Anger','Apathy']};

/* A COMPOSITE KEY THE SCANNER CANNOT REACH IS A DEAD ROW, and three of these
   were. Found by the gate rather than by reading: `grudge`, `begrudge` and
   `embittered` are ordinary resentment words, they were in this table, and none
   of them was in LEX, so each scored 0 and 0 while the table asserted it was a
   composite. The first cut of the gate missed it because it exercised only
   `resentful`, which IS seated. It exercises every key now.

   THE SEAT AND THE AMOUNT ARE DERIVED, not typed, by the same rule lexCanon
   already runs on: a key with no entry takes the seat its already seated family
   members share, and the FLOOR of their amounts. The floor and not the median,
   because an unseated word is the least evidenced member of its own family, and
   because a typed number in a table this load bearing is a magic number waiting
   to be questioned. Every seated member of this composite sits at the solar
   plexus, so the seat is unanimous and nothing is being chosen.

   THE STATED FETTER IS ANGER AND THAT IS NOT THE COMPOSITE CONTRADICTING
   ITSELF. LEX holds one fetter per row and the composite holds two, so the row
   states the seat's own reading and LEXCOMP does the split above it. That is
   the same division of labour the exhaustion ruling uses: the seat says where,
   the table above says what.

   IF THE SEAT IS NOT UNANIMOUS the pass refuses rather than picking, and the
   gate fails on the refusal, so it gets ruled instead of defaulted. */
function lexComposite(){
 var out={added:0,already:0,unseated:[],split:[],seat:null,amt:null};
 var seats={}, amts=[];
 Object.keys(LEXCOMP).forEach(function(k){
  var e=LEX[k];
  if(!e)return;
  out.already++;
  seats[e[LEX_SEAT]]=1;
  if(e[LEX_AMT]>0)amts.push(e[LEX_AMT]);});
 var sk=Object.keys(seats);
 if(sk.length!==1||!amts.length){
  out.split=sk;
  Object.keys(LEXCOMP).forEach(function(k){if(!LEX[k])out.unseated.push(k);});
  return out;}
 amts.sort(function(a,b){return a-b;});
 out.seat=sk[0]; out.amt=amts[0];
 Object.keys(LEXCOMP).forEach(function(k){
  if(LEX[k])return;
  var a=lexAdd(k,out.seat,out.amt,'Anger',
   {src:'composite',from:'the seated members of LEXCOMP',
    rule:'unanimous point, family floor',cite:'canon'});
  if(a.ok&&!a.already)out.added++;
  else out.unseated.push(k);});
 return out;}
var LEXCOMPRUN=lexComposite();

/* ============================================================
   PASS FIVE, PROFANITY AND ABSTRACT DISTRESS. Recall over precision, which
   is this pass's own stated stance and the opposite of the engine's baseline.
   The owner's instruction: "make it oversensitive." A person who swears about
   their day has named distress more plainly than any clinical term. A phrase
   like "worst day" or "rough day" may land on a surface that clinical words
   miss entirely.

   PORTED BY HAND FROM THE OLD LINE, 94d328e, with its own follow up, 5ce3934,
   applied, round S0 of REVIEW-sniffer-audit-2026-10-09.md. Six of the old
   rows are not here, each for a reason the gate holds:
     fucking         a key here fills the gap the QR group holds open: stars
                     between "really" and "furious" must read differently
                     from the word typed in, and with this key they read the
                     same. fuck and fucked still carry the family.
     not okay, ok    refused by name in LEXSYN_NO (lexicon.js): "that is not
                     okay" is usually about somebody else's conduct. Only "im
                     not okay" reads, through LEXANT.
     helpless        main's synonym pass already seats it at the heart, off
                     defeated. lexAdd refuses a move, and a row here asking
                     for the root would be a row that never lands.
     falling apart   the same, at the solar plexus, off overwhelmed.
     breaking point  the same seat, solar, at 26 off overwhelmed. lexAdd keeps
                     the row it has, so a row here saying 24 would be a row
                     saying an amount the table does not hold.

   EVERY ENTRY IS AUTHORED, not derived. The seat, the amount and the optional
   fetter are chosen here and are not computed from other tables. lexAdd never
   moves an existing entry, and the gate asserts that this pass met none.

   SEATS FOLLOW THE SAME THEORY AS THE REST OF THE LEXICON. Profanity in the
   context of distress is acute frustration, which is Anger at the solar
   plexus. "Shitty" and "bitch" tilt toward shame and sit with the shame
   family lexicon.js already built at sacral and solar. Abstract distress
   phrases go where their emotional content lands: overwhelm and effortful
   struggle at solar, emotional collapse at heart, fear at root.
   ============================================================ */
var LEXPROF={
 /* PROFANITY */
 'fuck':['solar',20,'Anger'],
 'fucked':['solar',22,'Anger'],
 'fucked up':['solar',24,'Anger'],
 'shit':['solar',18],
 'shitty':['solar',20,'Shame'],
 'damn':['solar',16],
 'crap':['solar',14],
 'bullshit':['solar',22,'Anger'],
 'bastard':['solar',20,'Anger'],
 'bitch':['sacral',18,'Shame'],
 'asshole':['solar',20,'Anger'],
 /* ABSTRACT DISTRESS: general bad */
 'terrible':['solar',20],
 'awful':['solar',18],
 'horrible':['heart',20],
 'nightmare':['root',24],
 /* ABSTRACT DISTRESS: overwhelm and effortful struggle */
 'unbearable':['solar',26,'Apathy'],
 'struggling':['solar',20,'Apathy'],
 'at my breaking point':['solar',26,'Apathy'],
 'end of my rope':['solar',26,'Apathy'],
 'at my wits end':['solar',22,'Apathy'],
 'wits end':['solar',22,'Apathy'],
 'cant take it':['solar',24,'Apathy'],
 'cannot take it':['solar',24,'Apathy'],
 'can not take it':['solar',24,'Apathy'],
 'cant take this':['solar',24,'Apathy'],
 'cannot take this':['solar',24,'Apathy'],
 'cant do this anymore':['solar',24,'Apathy'],
 'cannot do this anymore':['solar',24,'Apathy'],
 'had enough':['solar',18],
 'have had enough':['solar',20],
 'over it':['solar',16],
 'done with this':['solar',16],
 /* ABSTRACT DISTRESS: emotional collapse */
 'breaking down':['heart',22],
 'broken down':['heart',22],
 'losing it':['solar',24,'Anger'],
 'losing my mind':['eye',24],
 'going crazy':['solar',22],
 'messed up':['solar',20,'Anger'],
 /* ABSTRACT DISTRESS: bad day phrases */
 'bad day':['solar',14],
 'rough day':['solar',16],
 'hard day':['solar',16],
 'tough day':['solar',16],
 'awful day':['solar',20],
 'horrible day':['solar',20],
 'terrible day':['solar',22],
 'shitty day':['solar',22],
 'worst day':['solar',24],
 'worst day ever':['solar',26],
 'worst day of my life':['solar',28],
 'fucked up day':['solar',24,'Anger']};
function lexProf(){
 var out={added:0,already:0,refused:[]};
 Object.keys(LEXPROF).forEach(function(k){
  var e=LEXPROF[k];
  var a=lexAdd(k,e[0],e[1],e[2]!=null?e[2]:null,
   {src:'authored',from:'LEXPROF profanity and abstract distress',
    rule:'recall over precision, oversensitive by design',cite:'owner'});
  if(a.ok&&!a.already)out.added++;
  else if(a.ok&&a.already)out.already++;
  else out.refused.push(k+': '+(a.why||'unknown'));});
 return out;}
var LEXPROFRUN=lexProf();

/* ============================================================
   THE LEXICON VERSION, 19.B6. Every story entry is stamped with the
   lexicon that read it, so reading it again later is reproducible, or at
   least knowably not.

   The atom layer re-parses stored entries under today's tables, and an
   entry stores what it was told at the time, its imprint count and seat
   totals, and never re-derives them. Those two disagree the moment the
   lexicon moves, and nothing could say whether a given entry was read by
   this lexicon or an older one. 20.H2 moves readings, so it is the first
   change that needs this, and is why it lands first.

   THE VERSION IS A HASH OF THE TABLES, NOT A NUMBER TYPED HERE. A typed
   version is bumped by whoever remembers, which is the typed number
   failure CLAUDE.md records again and again. This is computed at load, after
   the canon, fold and composite passes have finished writing, over every
   table the scanner reads a match, an amount or a seat from: LEX, ADJ2CHG,
   PHRASES, LEXMOD and the place word tables, the blocking places included,
   because adding one can stop a move, and LEXPLAIN, the plain idioms, for
   the same reason: adding one stops a reading. A word added, an amount
   retuned or a seat moved changes it, and nothing else does.

   WHAT IT DOES NOT COVER, said so nobody has to discover it: a change to
   scanStory's or parseStory's own rules with no change to a table moves no
   table, so it does not move this. S1 and S2 of the 9 October sniffer audit
   are such changes: an entry committed before them reads again with its
   denied and someone else's words left out, under the same stamp. The node table W is not the lexicon and
   is not in it either. Same version means the same words land the same
   way; it does not promise the same addresses.

   FNV-1a, 32 bits, over a canonical JSON with object keys sorted, so key
   insertion order cannot move it and the browser and node agree. */
var LEXV_RE=/^lx[0-9a-f]{8}$/;
function lexCanonJSON(v){
 if(Array.isArray(v))return '['+v.map(lexCanonJSON).join(',')+']';
 if(v&&typeof v==='object')return '{'+Object.keys(v).sort().map(function(k){
  return JSON.stringify(k)+':'+lexCanonJSON(v[k]);}).join(',')+'}';
 return JSON.stringify(v===undefined?null:v);}
function lexVersion(){
 var s=[LEX,ADJ2CHG,PHRASES,LEXMOD,SOMA_PLACE.sense,SOMA_PLACE.seat,SOMA_PLACE_WORDS,LEXPLAIN,
  LEXLIGHT,LIGHT_DOUBLE,LIGHT_LOSS,LIGHT_TEST,LIGHT_SMALL,LIGHT_OBJ,LIGHT_NEG,LIGHT_OVER,LIGHT_OVER_NOT,
  EVERY,EVERY_FET,EVERY_THING,EVERY_ORDINARY,EVERY_GLAD,EVERY_MOD,EVERY_SPELL,EVERY_REAL,EVERY_FORMS]
  .map(lexCanonJSON).join('|');
 var h=0x811c9dc5;
 for(var i=0;i<s.length;i++){h^=s.charCodeAt(i); h=Math.imul(h,0x01000193)>>>0;}
 return 'lx'+('0000000'+h.toString(16)).slice(-8);}
var LEX_VERSION=lexVersion();

/* ---------- the shared matcher ----------
   ONE SCANNER FOR EVERY PHRASE TABLE IN THIS LAYER, with the two rules the rest
   of the engine already learned the expensive way.

   PRECEDENCE. Longest first, and a longer match blocks the shorter ones inside
   it, which is scanStory's rule and the reason 'let them think' beats 'let
   them' in the lean. Without it, a table containing both 'not my fault' and 'my
   fault' reads a denial as an admission.

   NEGATION. A match is void if a negator stands within the three words directly
   before it. Ported from verp.js, including its width and its reason: three is
   one clause of run up, and wider voids phrases whose negator belonged to the
   previous sentence. Without it "i did not lie to them" fires Truth, which is
   the instrument accusing a person of the thing they just denied.

   THE SENTENCE BOUNDARY WAS NOT PORTED WITH IT, and a width limit alone does
   not stand in for one: "I was not around. I hid it from everyone" strips its
   period to a plain space and reads as "not around i hid it", three words
   exactly, so "not" from the first sentence voided an admission in the
   second. Measured directly: lawNegated returned true on that pair before
   this fix. lawNorm now turns sentence-ending punctuation into a literal
   '|' the way verp.js's leanNorm already does, and lawNegated stops its
   look back at one, the one piece of leanNegated that was not ported the
   first time.

   This is the single biggest known weakness of the law table and it is handled
   here rather than left. It is still not subject handling: "she lied to me"
   fires Truth on the writer, and that is guard 2's problem, named in
   DESIGN-sniffer.md and not solved by this pass.

   STILL OPEN AFTER S2, AND WHY IT WAS NOT CLOSED WITH THE SAME READER. The
   story path holds someone else's words since S2 (sniffWho, above scanStory).
   This path matches on lawNorm's own copy, which puts a '|' at every sentence
   end, so its offsets are not normMap's and wordsOf cannot be laid over them
   without a second offset map. Building that map is a new reader of the text,
   which is the risk the review said not to take for alpha. The gap is named in
   TDD-sniffer.md and is held there, not here. */
/* 'did' ON ITS OWN IS NOT A NEGATION, and it stood in this list anyway. "I
   did tell him the truth", "I did show up": the bare word is very often
   affirmative, so any cue sitting within the three word window after it was
   voided whether or not anything actually denied it. Measured: "Yes, I did,
   and I lied to them about it afterward." read Truth clean, the instrument
   missing an admission it should have caught. sourceai.js's own negator
   list already left it out on exactly this reasoning, srcNegated's comment
   naming this file's "did" by name as the case to avoid repeating; this is
   that repair. The contracted forms below are genuine negations and stay. */
var LAW_NEG=['not','no','never','nobody','none','cannot','cant',
 'didnt','dont','wont','wasnt','isnt','havent','hasnt','couldnt','wouldnt','refuse','refused'];
var LAW_NEG_W=3;
function lawNorm(text){
 return ' '+String(text||'').toLowerCase()
  .replace(/[.!?;:\n\r]+/g,' | ')
  .replace(/[^a-z'| ]+/g,' ').replace(/'/g,'').replace(/\s+/g,' ')+' ';}
function lawNegated(src,at){
 var pre=src.slice(0,at).split(' ');
 for(var i=pre.length-1,n=0;i>=0&&n<LAW_NEG_W;i--){
  if(!pre[i])continue;
  if(pre[i]==='|')return false;
  if(LAW_NEG.indexOf(pre[i])>=0)return true;
  n++;}
 return false;}
/* CONTRACTIONS, ON THE CUE SIDE ONLY, 11 November. A cue written in full
   ("did not tell") never matched a person's own contracted words ("didn't
   tell"): measured on every cue this table carries, 29 of 29 missed their
   own contracted form. The fix widens what the CUE can match, never what
   the TEXT says. Expanding the input text instead would shift word
   alignment and let lawWriter (below) misattribute another person's own
   act to the writer, the same failure LEANOUT (verp.js) already records
   for a different table over a different mistake. Two or more words only,
   so this never produces "ill" from "i will": that one word collides with
   illness and stays out on purpose, which is why it is not in the list
   below at all rather than filtered after the fact. */
var LAW_CONTRACT=[
 ['did not','didnt'],['do not','dont'],['does not','doesnt'],['could not','couldnt'],
 ['cannot','cant'],['was not','wasnt'],['were not','werent'],['have not','havent'],
 ['has not','hasnt'],['had not','hadnt'],['will not','wont'],['would not','wouldnt'],
 ['is not','isnt'],['i am','im'],['that is','thats'],['it is','its']];
/* EVERY APPLICABLE FORM, NOT THE FIRST ONE IN THE TABLE, found the same way
   #164's release bug was found, by running the real sentence rather than
   reading the code and assuming it. "that is just how i am and" carries two
   contractible phrases, "that is" and "i am", and the first draft of this
   function returned on whichever one it found first scanning the table in
   order, "i am", so the only variant it ever produced was "that is just how
   im and": the one correct for a sentence that never existed. The real
   sentence, "That's just how I am and they can deal with it", left only
   "that is" contracted, so that is the variant that had to exist and did
   not. Returning every single-substitution variant, one per table entry
   that matches, fixes it without guessing which one a given cue needs. */
function lawContract(c){
 var bare=c.replace(/'/g,''), out=[];
 for(var i=0;i<LAW_CONTRACT.length;i++){
  var full=LAW_CONTRACT[i][0];
  if(bare.indexOf(full)>=0){
   var v=bare.split(full).join(LAW_CONTRACT[i][1]);
   if(out.indexOf(v)<0)out.push(v);}}
 return out;}
/* every cue from every row, longest first, bounded by spaces, a longer match
   blocking the shorter ones inside it. returns one entry per surviving hit. */
function lawMatch(src,rows,cueAt){
 var all=[];
 rows.forEach(function(r,ri){r[cueAt].forEach(function(c){
  all.push({c:c,ri:ri});
  lawContract(c).forEach(function(k){all.push({c:k,ri:ri});});});});
 all.sort(function(a,b){return b.c.length-a.c.length;});
 var taken=[], out=[];
 all.forEach(function(x){
  var needle=' '+x.c.replace(/'/g,'')+' ', at=src.indexOf(needle);
  while(at>=0){
   var hi=at+needle.length-1;
   if(!taken.some(function(t){return at<t.hi&&hi>t.at;})&&!lawNegated(src,at)){
    taken.push({at:at,hi:hi});
    out.push({row:rows[x.ri],ri:x.ri,cue:x.c,at:at});}
   at=src.indexOf(needle,at+1);}});
 return out.sort(function(a,b){return a.at-b.at;});}

/* ---------- axes · two readings, never one signed number ----------
   Guard 3. The shadow load and the coherent load are built in two separate
   passes over the same hits and never subtracted from one another, because a
   person can hold real Safety in one context and real Fear in another and one
   signed number cannot say that.

   The shadow comes off the seat totals parseStory already computes, mapped to
   the axis through the fetter the hit names. The coherent comes off the hits
   seated at `coherent`, which is the lexicon's own eighth seat for words that
   pull the other way. Both are normalised to 0 through 10 by the same divisor
   parseStory uses, so the two numbers are on one scale even though they are
   independent. */
function sniffAxes(p){
 var shadow={}, coh=0, cited={};
 CHARGES.forEach(function(c){shadow[c]=0;});
 /* a hit that states its fetter states its axis. one that does not is routed
    through the seat's reading, which parseStory has already resolved into
    imprints, so this does not re-derive it and cannot disagree with it. */
 /* said only (storySaid): the habits and the offer are read off these */
 var said=storySaid(p);
 said.forEach(function(im){
  if(!im.fetter||shadow[im.fetter]===undefined)return;
  shadow[im.fetter]+=im.amt;
  (cited[im.fetter]=cited[im.fetter]||[]).push(
   im.stated?'the text named '+im.fetter.toLowerCase():
   'at '+im.name);});
 /* A STATED FETTER THAT parseStory DROPPED, RECOVERED. Measured, and it is the
    reason this block exists rather than trusting the imprints alone.

    "i am angry and exhausted" returned Anger 10 and Apathy 0. The owner's
    exhaustion ruling is that exhaustion sits at the solar plexus and is NOT
    anger, and parseStory honours that through its stateHere branch, but that
    branch only runs when the seat has NO address for any wanted fetter. Here
    `angry` puts Anger in wanted, the solar plexus carries ten Anger addresses,
    so seg is non empty, the branch is skipped and the one thing the sentence
    actually said about apathy is discarded. The same happens to every stated
    fetter whose seat is shared with a co-occurring axis.

    parseStory keeps its body on the standing ruling, so this is repaired here
    and only where it was dropped: a stated fetter that no imprint carries is
    added at the floor of what the hit itself scored. A fetter the imprints DID
    carry is left alone, so nothing is counted twice. The one line change to
    parseStory that would fix it at source is written down in DESIGN-sniffer.md
    for whoever rules on it. */
 var carried={};
 said.forEach(function(im){if(im.fetter)carried[im.fetter]=1;});
 p.hits.forEach(function(h){
  /* a loose saying's feeling is our guess, so it is not recovered here */
  if(h.every||h.cueFet||!h.fet||carried[h.fet]||shadow[h.fet]===undefined)return;
  shadow[h.fet]+=Math.abs(h.amt||0)/3;
  (cited[h.fet]=cited[h.fet]||[]).push('"'+h.t+'" states '+h.fet+
   ', and its point is shared with another axis so the imprint layer dropped it');});
 /* the composite. resentment is anger that has stopped moving, so it splits. */
 p.hits.forEach(function(h){
  var comp=LEXCOMP[h.t];
  if(!comp)return;
  var each=Math.abs(h.amt||0)/3/comp.length;
  comp.forEach(function(f){
   if(shadow[f]===undefined)return;
   shadow[f]+=each;
   (cited[f]=cited[f]||[]).push('"'+h.t+'" is the composite Anger and Apathy, split');});});
 p.hits.forEach(function(h){if(h.band==='coherent')coh+=Math.abs(h.amt||0);});
 /* A DENIED WORD IS EVIDENCE OF NOTHING, AND IS STILL CITED, S1. p.hits are
    only what counts, so no denied word reaches a shadow above. An axis the
    text named and said no to is not "nothing reached it": it was read and
    set aside, and its because says so with the person's own words. */
 var denials={}, theirs={};
 (p.denied||[]).forEach(function(h){
  var f=h.fet||(h.charge?CHG2FET[h.charge]:null); if(!f||shadow[f]===undefined)return;
  var q='"'+(h.negw?h.negw+' ':'')+h.t+'"', l=denials[f]=denials[f]||[];
  if(l.indexOf(q)<0)l.push(q);});
 /* and the same for a word about someone else, S2: read, held, cited */
 (p.others||[]).forEach(function(h){
  var f=h.fet||(h.charge?CHG2FET[h.charge]:null); if(!f||shadow[f]===undefined)return;
  var q='"'+h.t+'" said of '+(h.who||'someone else'), l=theirs[f]=theirs[f]||[];
  if(l.indexOf(q)<0)l.push(q);});
 var out=[];
 CHARGES.forEach(function(c){
  var s=Math.round(Math.min(10,shadow[c])*10)/10;
  /* the coherent load is not apportioned per axis, because the lexicon's
     coherent seat does not say WHICH axis a calm word answers. So it is
     reported as one field level reading on every axis and says so, rather
     than being split nine ways by an assumption nobody made. */
  var k=Math.round(Math.min(10,coh/3)*10)/10;
  out.push({axis:c, shadow:s, coherent:k,
   /* a row of the 112, off this reading's own imprints, or null. The spec's
      somatic region keeps its words beside it under its own name. */
   address:axisAddr(storyPlaced(p),c),
   region:SPEC_POLE[c]?SPEC_POLE[c].addr:null,
   because: s>0?(cited[c]||[]).slice(0,3)
    :denials[c]?['the text said no to it, '+denials[c].slice(0,3).join(' and ')+', so nothing is counted']
    :theirs[c]?['the text gives it to someone else, '+theirs[c].slice(0,3).join(' and ')+', so nothing is counted on the writer']
    :['nothing in the text reached this axis'],
   coherentBecause: k>0
    ?['the text carries '+k+' of coherent language, not apportioned by axis']
    :['no coherent language in the text'],
   /* named against inferred, carried up from the imprints, because it decides
      what a renderer is allowed to print as a finding. */
   named:(cited[c]||[]).some(function(w){return w.indexOf('named')===0||w.indexOf('the text named')===0;})});});
 return out;}

/* ---------- the bind · one fetter rising and falling over time ----------
   His words, 7 November, corrected twice in the same breath. Not two states
   held at once: a toggle across days. "Monday you wake up feeling superior,
   the next day you feel inferior... confident... unconfident... that's how
   you can tell." And where it lives: "the bind would be at the fetter
   level."

   WHY RE-READING OLD ENTRIES IS HONEST. The sniffer is pure: parseStory of
   the same text gives the same imprints every time, which is the whole
   reason atomIndex (ui/wheel.js) can re-walk every entry on demand with no
   second copy of anything. This does the same walk, through sniffAxes
   instead of imprints, because a fetter's shadow is what sniffAxes already
   resolves per entry and bindAxes only has to watch it rise and fall.

   WHAT IS A FACT AND WHAT IS THIS FUNCTION'S OWN READING. sniffAxes gives a
   true per-entry shadow for each of the nine fetters: which entry spiked on
   which fetter is not inferred here, it is read straight off the sniffer.
   The coherent reading is different. sniffAxes's own comment says it plainly:
   "the lexicon's coherent seat does not say WHICH axis a calm word answers,"
   so it is one whole-text number, the same on every axis in that entry. Calling
   a calm entry THE coherent answer to one particular fetter is this
   function's own inference, not a second fact the sniffer states, and every
   row below says so in its own because line rather than passing as read.

   THRESHOLDS ARE UNTUNED. BIND_SHADOW_W and BIND_COH_W are a first floor on
   each side, same shape as the loaded line SQ already uses (4) and the
   overshoot line JQ already uses (where it begins). BIND_FLIPS is how many
   real alternations, shadow then coherent then shadow again, count as a
   toggle rather than one bad week. Nobody has ruled on any of the three. */
var BIND_SHADOW_W=4, BIND_COH_W=3, BIND_FLIPS=2;
function bindAxes(entries){
 entries=Array.isArray(entries)?entries:[];
 var rows=[];
 entries.forEach(function(e,ei){
  if(!e||typeof e.text!=='string'||!e.text)return;
  var p,axes;
  try{p=parseStoryEntry(e); axes=sniffAxes(p);}catch(err){return;}
  rows.push({ei:ei,t:e.t,axes:axes});});
 var out=[];
 CHARGES.forEach(function(f){
  var seq=[],flips=0,last=null;
  rows.forEach(function(r){
   var a=r.axes.filter(function(x){return x.axis===f;})[0]; if(!a)return;
   /* shadow is read, never inferred. coherent-for-this-fetter is a reading:
      the entry's own calm language was up while this one fetter's own shadow
      was down, which is the closest this engine can honestly say today. */
   var state=a.shadow>=BIND_SHADOW_W?'shadow'
    :(a.coherent>=BIND_COH_W&&a.shadow<BIND_SHADOW_W/2)?'coherent':null;
   if(!state)return;
   seq.push({ei:r.ei,t:r.t,state:state,shadow:a.shadow,coherent:a.coherent});
   if(last&&state!==last)flips++;
   last=state;});
  if(flips>=BIND_FLIPS)out.push({fetter:f,flips:flips,entries:seq,
   because:'"'+f+'" rose past '+BIND_SHADOW_W+' in some entries and fell while calm '
    +'language rose past '+BIND_COH_W+' in others, back and forth, '+flips+' time'
    +(flips===1?'':'s')+'. the shadow side is read off the text; the coherent '
    +'side is this reading’s own inference, not yet a fetter-specific fact '
    +'the sniffer states.'});});
 return out.sort(function(a,b){return b.flips-a.flips;});}

/* ---------- saboteurs · ranked confidence, no boolean firing set ----------
   THERE IS NO FIRING THRESHOLD HERE AND THAT IS DELIBERATE. The first
   measurement of the ramp put it BEHIND a hard floor at 0.6 and it scored
   WORSE than the staircase it replaced, 54.4 against 58.8 on set agreement. The
   finding is that a ramp inside the membership buys nothing while the OUTPUT is
   still a cliff: the edge moved from the band to the floor.

   So the output is a ranked list with a confidence on every row and nothing is
   discarded by a line. SAB_SHOW bounds what is RENDERED, which is a display
   decision a renderer may change, and not a claim that row 4 is absent.

   Measured on the ported bands, proto/sniffer/ramp.js and cohort.js:
     resolution   the largest move in confidence one tenth of a point of input
                  can cause falls from 0.5000 to 0.0375. thirteen times finer.
     steadiness   mean absolute move in confidence under an off by one reading
                  falls 9 to 15 percent.
     set agree    a dead tie, 51.4 against 51.4 on the 14 stated profiles. the
                  ramp helps Ana, Derek and Marcus and hurts James, Nkem and
                  Wren. It redistributes stability, it does not add it, and
                  saying otherwise would be inheriting a number.

   THIS SEAT COULD NOT REPRODUCE THE SPEC'S 94 AND 73. Those need the cohort
   they were measured on, and it is not in this repository. What is reported
   above is what this seat can stand behind with its definition stated. */
var SAB_SHOW=6;
function sniffSaboteurs(axes){
 var L={}, F={Fear:'fear',Anger:'anger',Shame:'shame',Disgust:'disgust',Apathy:'apathy',
  Shock:'shock',Sad:'sadness',Surprise:'surprise',Anticipation:'anticipation'};
 axes.forEach(function(a){L[F[a.axis]||String(a.axis).toLowerCase()]=a.shadow;});
 var out=[];
 SAB33.forEach(function(row,i){
  var nm=row[0], parts=row[1], conf=sabConfidence(nm,parts,L);
  if(conf<=0)return;
  /* THE CITATION, and it is the whole reason this row is inspectable. Every
     part says its level, its band, where in the band it sat, and what the
     membership came out as, so a person can see why and a reviewer can see
     where it is wrong. */
  var because=parts.map(function(p){
   var lvl=Math.round((L[p[0]]||0)*10)/10, m=sabMember(lvl,p[1],p[2]);
   var where=lvl<p[1]?'under the band':lvl>p[2]?'over the band':'in the band';
   return AXOF(p[0])+' '+lvl+' '+where+' '+p[1]+' to '+p[2]+
    ', ramp '+(Math.round(m*100)/100);});
  var w=sabWeight(nm,parts);
  if(w!==1)because.push(parts.length===1
   ?'one child emotion only, so the claim is the least specific in the table and is held at '+w
   :'held at '+w+' on the ruling that this row fires on everything');
  out.push({id:'S'+String(i+1<10?'0':'')+(i+1), name:nm,
   confidence:Math.round(conf*100)/100, because:because, weight:w,
   fetters:parts.map(function(p){return AXOF(p[0]);})});});
 out.sort(function(a,b){return b.confidence-a.confidence||
  (a.name<b.name?-1:a.name>b.name?1:0);});
 return out;}
function AXOF(k){return {fear:'Fear',anger:'Anger',shame:'Shame',disgust:'Disgust',
 apathy:'Apathy',shock:'Shock',sadness:'Sad',surprise:'Surprise',
 anticipation:'Anticipation'}[k]||k;}

/* ---------- laws · with the direction on the four that need it ----------
   The score is the violation load, 0 through 10, and it is a COUNT scaled and
   clamped rather than a model, which is what the evidence supports. Two cues is
   not twice the violation of one, so it is a diminishing curve: the first cue
   carries most of the reading and the tenth carries almost none. The shape is
   the same asymptote verp.js uses for its trust ramp, for the same reason, that
   a handful of substring matches must not buy certainty. */
/* WHOSE ACT A LAW CUE IS, P0-4 of the inference audit, 23 October. This path
   had no subject at all, and the Story page's Laws panel reads it, so "She
   lied to me" told the writer "Truth, saying something that was not quite
   true". Measured on 77928172, on fifteen sentences where someone else did
   the act, three gave the writer a broken law. S2 held someone else's words
   out of the feelings reading on 9 October and not out of this one.

   NOT sniffWho AS IT STANDS, and the reason is one word. whoOf stops at the
   nearest first person, which is right for a feeling, "he made me furious"
   is the writer's, and wrong for an act: "My husband lied to me again last
   night" carries the Temperance cue "again last night" after the object
   "me". So this walks back through the same comma group with the same
   tables, WHO_SUBJ, whoPerson and whoOpens, and counts only a first person
   that can be a subject. An object is passed over. A cue whose own words
   carry the writer, "i lied", is the writer's. A cue straight after a form
   of be, not an -ing, is something done to the writer: "I was lied to".
   No subject found is the writer, which is what a journal is.

   THE WORDS LINE UP WITH wordsOf. lawNorm's copy holds the same words as
   normMap's once its sentence bars are dropped, after a curly apostrophe
   is made straight, which normMap already drops and lawNorm turned into a
   space: "didn't" typed on a phone read "didn t", and its no was lost. When
   the words do not line up the cue counts, as it always did, so this can
   only ever set aside a cue it can show was someone else's. */
var LAW_ME=['i','im','ive','id','we','weve'];
var LAW_BE=['was','were','been','being','am','is','are','get','gets','got','getting','gotten'];
/* a passive needs a participle after the be: "I was lied to", "I was kept
   from it". "It is all my fault" is a be and no participle, and is the
   writer's own blame. */
var LAW_PART=['kept','told','hidden','taken','given','said','left','made','done','broken','stolen',
 'shown','held','caught','thrown','beaten','hurt'];
function lawPassive(w){return /ed$/.test(w)||LAW_PART.indexOf(w)>=0;}
function lawActor(t,ws,i){
 var g=ws[i].g;
 if(i>0&&ws[i-1].g===g){var p=ws[i-1].w;
  if(p==='my'||p==='our')return 'me';
  if(WHO_POSS.indexOf(p)>=0)return 'other';}
 for(var j=i-1;j>=0&&ws[j].g===g;j--){
  var w=ws[j].w;
  if(LAW_ME.indexOf(w)>=0)return 'me';
  if(WHO_SUBJ.indexOf(w)>=0)return 'other';
  if(WHO_YOU.indexOf(w)>=0&&whoOpens(ws,j))return 'unclear';
  if(whoPerson(w)){var k=j;
   if(k>0&&ws[k-1].g===g&&LEXKIN.indexOf(ws[k-1].w+' '+w)>=0)k--;
   if(k>0&&ws[k-1].g===g&&WHO_DET.indexOf(ws[k-1].w)>=0)k--;
   if(whoOpens(ws,k))return 'other';
   j=k; continue;}
  if(j>0&&ws[j-1].c===ws[j].c&&/^[A-Z][a-z]+$/.test(t.slice(ws[j].s,ws[j].e))&&whoOpens(ws,j))return 'other';
  if(whoStartName(t,ws,j))return 'unclear';}
 return 'none';}
function lawWriter(t,src){
 var ws=wordsOf(t,normMap(t));
 return function(h){
  var cw=String(h.cue).replace(/'/g,'').split(' ');
  if(cw.some(function(w){return LAW_ME.indexOf(w)>=0;}))return true;
  var k=src.slice(0,h.at+1).split(' ').filter(function(w){return w&&w!=='|';}).length;
  if(!ws[k]||ws[k].w!==cw[0])return true;
  if(k>0&&ws[k-1].c===ws[k].c&&LAW_BE.indexOf(ws[k-1].w)>=0&&lawPassive(ws[k].w))return false;
  var a=lawActor(t,ws,k);
  return a==='me'||a==='none';};}
/* THE HARM AND REPORTED-SPEECH GATE, 11 November, task #132. Every cue in
   LAWCUE_GATED is the exact wording a real harm account, or somebody
   else's own reported words, would also produce: "not my fault, I only
   yelled because they were late" is a deflection, "I had no choice, he
   locked the door" is a harm account, "she told me it was all my fault"
   is somebody else's words placed in the writer's mouth. Reuses verp.js's
   own LEANFRAME.other list (through leanKeys, which already carries its
   contracted forms) rather than building a second harm table: a matched
   harm marker anywhere in the entry closes the gate for the whole entry,
   on the same asymmetry verp.js's own comment states for a different
   table, "a false positive on the lack side is the one error this product
   cannot afford". The reported-speech list is short and specific on
   purpose: these name someone else as the one who spoke, which LAWCUE's
   own lawWriter (above) cannot see, because a cue like "all my fault"
   carries its own first-person word ("my") and lawWriter's first check
   returns true on that alone, before it ever looks at who is speaking
   around it.

   DOES NOT GO THROUGH leanScan, ON PURPOSE, found by running the real
   sentence rather than trusting the first draft: "I did nothing wrong, he
   hit me." and "They started it, I was nine and they were fourteen." both
   fired Accountability outward, which is calling the harmed person the
   cause, the one error this gate exists to stop. leanScan runs every hit
   through leanNegated, a three word look back that stops only at a full
   stop, question mark, semicolon, colon or line break, never a comma; a
   comma is not that boundary on purpose elsewhere in this file (verp.js's
   own sentence-boundary fix, the ND entry in CLAUDE.md, names the same
   choice), so "nothing" inside "did nothing wrong" sits three words
   before "hit me" across the comma and voids it as if it had never been
   written. Correct for leanScan's own job, which is reporting what the
   writer admitted; wrong for a gate whose only question is whether a harm
   phrase appears anywhere in the entry at all, negated or not, which the
   comment above already promised and the first draft did not keep. */
function lawHarmPresent(t){
 var src=leanNorm(t), rows=leanKeys();
 for(var i=0;i<rows.length;i++){
  if(rows[i].fr==='other'&&src.indexOf(' '+rows[i].p+' ')>=0)return true;}
 return false;}
var LAW_REPORTED=['told me','was told','said it was','kept telling me','she said','he said','they said'];
function lawGateOpen(t){
 if(lawHarmPresent(t))return false;
 var low=' '+String(t||'').toLowerCase().replace(/['‘’]/g,'')+' ';
 for(var i=0;i<LAW_REPORTED.length;i++){
  if(low.indexOf(' '+LAW_REPORTED[i]+' ')>=0)return false;}
 return true;}
/* A MATCH HERE TAKES ITS PLACE IN THE SENTENCE AND IS THEN THROWN AWAY,
   LAWCANCEL's own doc comment names why; this is the one row whose hits
   never reach `by` below, on purpose, kept in the same lawMatch call as
   Truth's own 'lied' cue so the existing longest-match-blocks-shorter rule
   reserves "lied down"'s span before the bare 'lied' cue can claim it. */
var LAWCANCEL_ROW=[-1,'__cancel__',LAW_ONE,LAWCANCEL];
function sniffLaws(text){
 var t=String(text||'').replace(/[‘’]/g,"'");
 var src=lawNorm(t);
 var writer=lawWriter(t,src);
 var hits=lawMatch(src,LAWCUE.concat([LAWCANCEL_ROW]),3)
  .filter(function(h){return h.row[1]!=='__cancel__';}).filter(writer);
 var gateOpen=lawGateOpen(t);
 hits=hits.filter(function(h){
  return !(h.row[1]==='Accountability'&&h.row[2]===LAW_SELF)||gateOpen;});
 if(gateOpen)hits=hits.concat(lawMatch(src,LAWCUE_GATED,3).filter(writer));
 var by={};
 hits.forEach(function(h){
  var r=h.row, key=r[0]+'|'+r[2];
  if(!by[key])by[key]={e:r[0],law:r[1],direction:r[2],n:0,cues:[]};
  by[key].n++;
  if(by[key].cues.indexOf(h.cue)<0)by[key].cues.push(h.cue);});
 return Object.keys(by).map(function(k){
  var v=by[k];
  var score=Math.round(10*(v.n/(v.n+2))*10)/10;
  var vio=LAWVIO[v.law]?LAWVIO[v.law][v.direction]||LAWVIO[v.law].single:null;
  return {e:v.e, law:v.law, violation:vio, score:score,
   direction:v.direction===LAW_ONE?null:v.direction,
   because:v.cues.slice(0,3).map(function(c){return '"'+c+'" in the text';})
    .concat(v.direction!==LAW_ONE
     ?['read in the '+v.direction+' direction, which the spec rules is the half a one sided reader misses']
     :[])};})
  .sort(function(a,b){return b.score-a.score||a.e-b.e;});}
/* the violation reading per law, the spec's own strings from section 6, and both
   readings on the four it rules bidirectional. */
var LAWVIO={
 Truth:{single:'Deception'}, Transparency:{single:'Opacity'}, Unity:{single:'Division'},
 Awareness:{single:'Reactivity'}, Presence:{single:'Absence'}, Equanimity:{single:'Volatility'},
 Compassion:{other:'Indifference', self:'Self-abandonment'},
 Forgiveness:{single:'Resentment'}, Courage:{single:'Avoidance'},
 Temperance:{single:'Overindulgence'}, Duty:{single:'Betrayal'},
 Accountability:{other:'Justification outward', self:'Victimhood inward'},
 Responsibility:{single:'Disowning'},
 Justice:{single:'Corruption'}, 'Non-Harm':{single:'Cruelty and carelessness'},
 Wisdom:{single:'Folly and sophistry'},
 Humility:{other:'Pride and grandiosity', self:'Self-abasement'},
 Generosity:{other:'Hoarding on giving', self:'Entitlement on receiving'},
 Detachment:{single:'Attachment'}, Patience:{single:'Forcing or scattering'},
 'Aesthetic Beauty':{single:'Chaos'}, Nature:{single:'Synthetic departure'}};

/* ---------- flow · expression only, and the two empty lenses say why ---------- */
function sniffFlow(text){
 var src=lawNorm(text), hits=lawMatch(src,EXPRCUE,3), by={};
 hits.forEach(function(h){var r=h.row;
  if(!by[r[0]])by[r[0]]={e:r[0],law:r[1],shadow:r[2],cues:[]};
  if(by[r[0]].cues.indexOf(h.cue)<0)by[r[0]].cues.push(h.cue);});
 var expr=Object.keys(by).map(function(k){var v=by[k];
  return {e:v.e, law:v.law, shadow:v.shadow,
   because:v.cues.slice(0,3).map(function(c){return '"'+c+'" in the text';})};});
 /* NOT ZERO, UNREADABLE, and the difference matters. An empty array with no
    explanation reads as "nothing violated". These two lenses are 28 of the
    spec's 76 slots and the file that carries their shadow strings is not in
    this repository, so the honest answer is that they were not read. */
 return {nature:[], human:[], expression:expr,
  unread:['nature','human'],
  because:['the 13 nature and 15 human nature elements were not read, and are not '+
   'reported as clean. Their shadow strings are in reviews/elements.json, which is '+
   'not in this repository']};}

/* ---------- gates · two upstream feeding one sump ----------
   Section 8, and it is ruled that this is not three peers.

       Aware / Ignorant   --+
                            +--> Intentional / Avoidant   the sump
       Detached / Attached--+

   THE CASCADE IS FITTED TO HIS OWN THREE NUMBERS AND NOT TO A CURVE THIS SEAT
   PREFERRED. The spec measures avoidance at 14.5 percent with both upstream
   clean, 43.2 with one distorted and 71.9 with both. Those three points are
   exactly linear: 43.2 minus 14.5 is 28.7, and 71.9 minus 43.2 is 28.7 to the
   tenth. So the cascade has a base and one step, both read straight off his
   measurement, and there is no third parameter to tune.

       avoidance = 14.5 + 28.7 x (aware distortion + detached distortion)

   with each distortion 0 through 1. It reproduces all three of his points
   exactly and generalises to the continuous case, which is what a story gives.

   GUARD 5 IS STRUCTURAL HERE, not advisory. "An avoidance number shown alone is
   a readout of everything upstream, not a trait. Show the upstream state with
   it or it reads as a character flaw." So avoidance is not a bare number on
   this object: it sits inside `intentional` next to the two upstream readings
   that produced it and a because that names them. A renderer that prints the
   number has the upstream state in its hand and cannot avoid having been given
   it. That is as far as an engine can enforce a rendering rule. */
var GATE_BASE=14.5, GATE_STEP=28.7;
function sniffGates(text){
 var s=(typeof verpScan==='function')?verpScan(text):{hits:{},total:0};
 var h=s.hits||{};
 function side(up,down){
  var u=h[up]||0, d=h[down]||0, n=u+d;
  return {clean:n?u/n:null, distortion:n?d/n:null, n:n, read:n>0};}
 var aware=side('aware','ignore'), det=side('detach','attach');
 /* no evidence is not a clean reading. with nothing matched the upstream is
    unread and the cascade is not run, because running it on assumed zeros
    would report 14.5 percent avoidance to somebody who wrote nothing about it. */
 var read=aware.read&&det.read;
 var dist=read?(aware.distortion+det.distortion):null;
 return {
  aware:    aware.read?Math.round(aware.clean*100)/100:null,
  detached: det.read  ?Math.round(det.clean  *100)/100:null,
  intentional: read?{
   avoidance:Math.round((GATE_BASE+GATE_STEP*dist)*10)/10,
   of:100,
   upstream:{aware:Math.round(aware.clean*100)/100,
             detached:Math.round(det.clean*100)/100},
   because:['aware against ignorant read '+aware.n+' cues, '+
             Math.round(aware.distortion*100)+' of 100 distorted',
            'detached against attached read '+det.n+' cues, '+
             Math.round(det.distortion*100)+' of 100 distorted',
            'the sump is 14.5 of 100 with both upstream clean and rises 28.7 '+
             'for each one distorted, which is his measured cascade']}:null,
  read:read, cues:s.total,
  because:read?['both upstream gates were read from the text']
   :['the text matched '+s.total+' gate cues. The sump is not computed '+
     'without both upstream readings. Assuming them clean would report '+
     'an avoidance number nobody entered']};}

/* ---------- depth · Dante, and null rather than a guess ----------
   The C8 test is implemented as a test because the spec calls it one: warmth
   that requires an audience. A giving marker and a display marker inside one
   sentence's reach of each other. Everything else is a thin phrase table or an
   empty one, and four of the nine circles are empty and reported so.

   depth returns null when nothing reads. A depth reading is the heaviest thing
   in this output and a low confidence guess at it is worse than no reading,
   because a person told they are in the eighth circle on two matched substrings
   has been handed a verdict the instrument cannot support. */
function sniffDepth(text){
 var src=lawNorm(text), best=null, why=[];
 /* the C8 test first, because it outranks a word list: it is a relation
    between two markers rather than the presence of one. */
 var give=[], aud=[];
 C8_GIVE.forEach(function(c){var at=src.indexOf(' '+c+' ');
  while(at>=0){if(!lawNegated(src,at))give.push(at);at=src.indexOf(' '+c+' ',at+1);}});
 C8_AUDIENCE.forEach(function(c){var at=src.indexOf(' '+c+' ');
  while(at>=0){aud.push(at);at=src.indexOf(' '+c+' ',at+1);}});
 if(give.length&&aud.length){
  var near=give.some(function(g){return aud.some(function(a){
   return Math.abs(src.slice(Math.min(g,a),Math.max(g,a)).split(' ').length)<=C8_WINDOW;});});
  if(near) best={circle:'C8', pattern:'Fraud. Performed warmth',
   confidence:0.4,
   because:['a giving marker and a display marker inside one sentence of each other',
    'the spec\'s test: does the warmth cost anything, or does it require an audience',
    'confidence is held at 0.4 because this is one relation in one sentence and '+
    'not a pattern across entries']};}
 if(!best){
  var hits=lawMatch(src,DANTECUE,3), tal={};
  hits.forEach(function(h){var c=h.row;
   if(!tal[c[0]])tal[c[0]]={circle:c[0],pattern:c[1]+'. '+c[2],cues:[]};
   if(tal[c[0]].cues.indexOf(h.cue)<0)tal[c[0]].cues.push(h.cue);});
  var ks=Object.keys(tal).sort(function(a,b){return tal[b].cues.length-tal[a].cues.length;});
  if(ks.length){var t=tal[ks[0]];
   best={circle:t.circle, pattern:t.pattern,
    confidence:Math.round(Math.min(0.5,t.cues.length*0.15)*100)/100,
    because:t.cues.slice(0,3).map(function(c){return '"'+c+'" in the text';})
     .concat(['confidence is capped at 0.5 for every circle but C8, because a '+
      'circle read off a phrase list is weaker evidence than a test'])};}}
 if(!best) return {circle:null, confidence:0, pattern:null,
  because:['nothing in the text reached a circle. four of the nine carry no cue '+
   'table at all and are reported unkeyed rather than clean'],
  unkeyed:DANTECUE.filter(function(c){return !c[3].length&&c[0]!=='C8';})
   .map(function(c){return c[0];})};
 best.unkeyed=DANTECUE.filter(function(c){return !c[3].length&&c[0]!=='C8';})
  .map(function(c){return c[0];});
 return best;}

/* ---------- offer · the payload ----------
   The spec: "offer is the payload. Everything else is evidence for it. The
   sniffer's job is to end at an address with a named replacement state, because
   that is exactly what release consumes."

   So this is the one field that must never come back empty when the axes carried
   anything, and the gate asserts that. It is ordered by shadow load, because the
   address carrying most is the one release should be offered at first, and it
   carries the disagreement with CHILD by name rather than hiding it. */
var OFFER_MAX=3;
/* THE OFFER'S ADDRESS IS THE AXIS ROW'S, not a second lookup on the axis name.
   sniffAxes has already resolved it against the 112 through this reading's own
   imprints, and re-deriving it here would be a second copy of one rule and a
   place for the two to disagree. A row that carries no address at all reads as
   null, which is the honest answer and not the spec region. */
function sniffOffer(axes){
 return axes.filter(function(a){return a.shadow>0;})
  .sort(function(a,b){return b.shadow-a.shadow;})
  .slice(0,OFFER_MAX)
  .map(function(a){
   var sp=SPEC_POLE[a.axis], ch=CHILD.find(function(c){return c.nm===a.axis;});
   var differs=ch&&sp&&sp.pole.toLowerCase().indexOf(String(ch.opp).toLowerCase())<0;
   var at=(a.address===undefined)?null:a.address;
   return {address:at, region:sp?sp.addr:null, axis:a.axis,
    replacement:sp?sp.pole:null,
    shadow:a.shadow, coherent:a.coherent,
    because:['the '+a.axis+' axis carries '+a.shadow+' of 10 of shadow load'+
      (at?' and this reading places it heaviest at '+at
         :', and this reading placed no address on it, so there is nowhere to '+
          'name'),
     'every shadow in the system has a named coherent opposite at the same '+
      'address. Finding the shadow names the replacement to offer']
     .concat(a.because.slice(0,2)),
    /* named where the two tables disagree, so a renderer can decline to print
       a replacement the rest of the product contradicts. */
    poleDiffers:differs?{spec:sp.pole, child:ch.opp}:null};});}

/* ---------- the contract ---------- */
function sniffStory(text){
 var p=parseStory(text);
 var axes=sniffAxes(p);
 return {
  axes:      axes,
  /* EVERY POSITIVE CANDIDATE, S3 of the 9 October sniffer audit. This was
     sliced to SAB_SHOW here, so the domain layer decided what a screen shows
     and a seventh candidate was not in the output for anything to read.
     SAB_SHOW is what a renderer slices to; no screen renders this list yet.
     The one screen that read this aggregate at all was the Day One tutorial,
     and it read only offer; it was removed on 23 October. */
  saboteurs: sniffSaboteurs(axes),
  laws:      sniffLaws(text),
  flow:      sniffFlow(text),
  gates:     sniffGates(text),
  depth:     sniffDepth(text),
  offer:     sniffOffer(axes),
  /* the working, kept, because a contract that discards its own evidence cannot
     be audited and re-parsing is what makes the atom layer possible. */
  parsed:    p,
  /* WHICH LINES OF THE LET GO LIST THE TEXT CARRIES, 21 November, beside
     the evidence and never in it: engine/letgo.js says why a phrase match
     adds no charge. Guarded like gaps below, so this contract still answers
     in a build cut without the list. */
  letgo:     (typeof letgoCues==='function')?letgoCues(text):null,
  /* WHAT THIS READING DOES NOT KNOW. Carried in the output rather than left to
     a reviewer to remember, because every one of these is a place a renderer
     could otherwise print a clean reading over a hole. */
  gaps:      (typeof lawCoverage==='function')?lawCoverage():null};}
