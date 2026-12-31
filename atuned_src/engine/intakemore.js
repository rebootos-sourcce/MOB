/* ============================================================
   THE THREE BLOCKS UNDER THE 63, THE ENGINE HALF. Archetypes, the nine
   emotional axes and the six action axes. The questions are data
   (engine/data/intakemore.js); this is the record they are answered into, the
   boundary that guards it, and the read-out sentence. No browser in here.

   WHERE THE ANSWERS LIVE. p.intake.more, three bags keyed by the row's own
   key, each value 0 to 10 and an absent key meaning not answered. axes and
   acts key by the thing named; arch keys by the pair a row asks about, since
   round PQ made every archetype row a contest between two archetypes rather
   than a question about one (see engine/data/intakemore.js, IX_ARCH2, and the
   tally note on ixRead below):

     p.intake.more = {arch:{Warrior_Sage:7, ..}, axes:{Fear:4, ..}, acts:{aware:5, ..}}

   Beside the 63 and not mixed into them, because the 63 are indexed by
   position and read by iqScore, iqApply and CQ, and these are read by none of
   them. THAT IS THE WHOLE POINT AND IT IS WHAT THE GATE PINS: answering any
   question here must leave every law, every charge, every gate count and CQ
   exactly where they were. They are evidence the person gave about themselves,
   shown back to them, and a number that moved the reading would turn a draft
   questionnaire nobody has calibrated into a verdict.

   NO SCHEMA_V BUMP. The field is additive, and an older record has none and is
   filled from the blank, which is the posture the practice objects and the
   daily summaries already take. Named here AND in loadProfile AND at the
   boundary, because a key the boundary does not name is deleted on the next
   load.
   ============================================================ */
/* UNDER THIS A SPREAD IS NOISE. The same floor iqScore uses for the 63: three
   framings of one law that sit within three points of each other do not
   distinguish a lean, and twelve answers within three points of each other
   do not distinguish a leading archetype. Said as "level" rather than
   inventing a winner. */
var IX_FLOOR=3;
/* MORE THAN THIS TIED AT THE TOP IS LEVEL TOO. Two or three tied is a real
   answer (a person can lead with the Sage and the Rebel). Five tied at 10 is a
   person who pressed ten twelve times. */
var IX_TIE_MAX=3;
/* THE ARCHETYPE FLOOR, DERIVED FROM IX_FLOOR RATHER THAN TYPED FRESH. Round PQ.
   axes and acts read one row as one archetype's whole answer, 0 to 10, and
   IX_FLOOR=3 is the noise floor on that scale. The archetype block reads
   twelve archetypes off eighteen two way rows, three rows touching each
   archetype, each worth at most one point (see the tally note on ixRead
   below), so the ceiling there is 3 and not 10. The same floor, carried across
   by the same ratio: 3 x (3/10) = 0.9. It is not retyped as 0.9 with its own
   reasoning, because a second number arguing the same noise floor by a
   different path is the next thing this file would disagree with itself
   about. */
var IX_ARCH_FLOOR=IX_FLOOR*3/10;
/* QUIZ V3, ROUND 1 READER, 21 December (QUIZ_V3_SPEC_FINAL, slice A0). Two
   more bags stand beside the three blocks: arch3 and emo3 hold the latest
   reading per item and lens, keyed "A01.left" and "E01.body", each a whole
   number 0 to 10. They are not IX_BLOCKS rows on purpose: the intake pages
   walk IX_BLOCKS and would draw a question for each, and nothing here is
   asked on a page yet. This is the reader only. It ships one deploy before
   anything writes these fields, so an older client that meets a record from
   the new quiz refuses nothing it should keep and a newer one never meets a
   record it cannot read. No schema bump: a record with none of these is an
   older record and is filled from the blank. */
var IX_BAGS3=['arch3','emo3'];
function ixBlank(){return {arch:{}, axes:{}, acts:{}, arch3:{}, emo3:{}};}
function ixBlock(id){
 for(var i=0;i<IX_BLOCKS.length;i++)if(IX_BLOCKS[i].id===id)return IX_BLOCKS[i];
 return null;}
function ixRow(id,k){
 var b=ixBlock(id); if(!b)return null;
 for(var i=0;i<b.rows.length;i++)if(b.rows[i].k===k)return b.rows[i];
 return null;}
/* WHAT A ROW IS CALLED ON THE PAGE, from the product's own table so a rename
   there is carried here. An archetype and an axis are keyed by their name; a
   gate is keyed by a short key and named by VERP. */
function ixName(id,k){
 var i;
 if(id==='acts'){for(i=0;i<VERP.length;i++)if(VERP[i].k===k)return VERP[i].nm; return k;}
 return k;}
/* A LOADED OR OLDER RECORD IS FILLED FROM THE BLANK, never refused: loadProfile
   trusts its input and everything a person can paste goes through ixValidate
   first. A profile with no intake at all, which the Avatar's own writer can
   leave behind (CURP.intake=CURP.intake||{answers:[]}), gets one rather than a
   throw on the first press. */
function ixFill(p){
 if(!p)return p;
 if(!p.intake||typeof p.intake!=='object'||Array.isArray(p.intake))
  p.intake={answers:{}, done:[], startedAt:null, completedAt:null};
 var m=p.intake.more;
 if(!m||typeof m!=='object'||Array.isArray(m))m=p.intake.more=ixBlank();
 ['arch','axes','acts','arch3','emo3'].forEach(function(id){
  if(!m[id]||typeof m[id]!=='object'||Array.isArray(m[id]))m[id]={};});
 if(!Array.isArray(p.intake.reads))p.intake.reads=[];
 if(!Array.isArray(p.intake.rounds)||p.intake.rounds.length!==3)p.intake.rounds=[null,null,null];
 return p;}
function ixGet(p,id,k){
 var m=p&&p.intake&&p.intake.more, v=m&&m[id]&&m[id][k];
 return (typeof v==='number')?v:null;}
/* THE ONE WRITE. A key the product does not have, or a value that is not a
   number from 0 to 10, writes nothing and says so by returning false, so a
   control cannot report an answer it did not record. Never clamped: 9999 is
   not a 10 the person pressed. */
function ixSet(p,id,k,v){
 /* show only on a worked example, engine/showonly.js */
 if(showRefuse('intake',p))return false;
 if(!ixRow(id,k))return false;
 if(!NUM(v)||v<0||v>10)return false;
 /* startedAt is NOT stamped here. It says the 63 were begun, and a person who
    has answered only these has not begun them. */
 ixFill(p); p.intake.more[id][k]=v;
 return true;}
/* THE READ OF ONE BLOCK. Nothing is named until every row is answered, because
   a leader among seven of twelve is a leader among the ones you happened to
   reach. got and left count the answers, and the page says what is left and
   never a count against a total.
     state  'none' no answer, 'part' some, 'level' all answered and nothing
            stands out, 'lead' all answered and one to IX_TIE_MAX stand out
     lead   the row keys at the top, in table order
     spread top minus bottom, so a gate can see why a block read level */
function ixRead(p,id){
 var b=ixBlock(id), out={id:id, got:0, total:b?b.rows.length:0, left:0, state:'none', lead:[], spread:0};
 if(!b)return out;
 var vals=b.rows.map(function(r){return ixGet(p,id,r.k);});
 vals.forEach(function(v){if(v!==null)out.got++;});
 out.left=out.total-out.got;
 if(!out.got)return out;
 if(out.left){out.state='part'; return out;}
 /* THE ARCHETYPE TALLY. Round PQ. Every other block has one row per named
    thing and reads its lead straight off the row values. The archetype block
    has one row per PAIR of named things (row.a, row.b), each row a single
    number 0 to 10 saying where the answer fell between them, 0 fully a and 10
    fully b (a dilemma's two buttons simply write the two ends of this same
    line, never the middle). The tally for one archetype is the sum, over the
    three rows that name it, of how much of that row it won: (10-v)/10 at the
    a end, v/10 at the b end. Three rows at a full win each give a ceiling of
    3, which is what IX_ARCH_FLOOR above is measured against. This is the
    whole method, in full, and it is the only place it is computed: nothing
    else in the engine reads these eighteen rows. */
 if(id==='arch'){
  var tally={}; ARCH.forEach(function(x){tally[x.nm]=0;});
  b.rows.forEach(function(r,i){
   var v=vals[i], ptB=v/10, ptA=1-ptB;
   tally[r.a]+=ptA; tally[r.b]+=ptB;});
  var names=Object.keys(tally);
  var hiv=Math.max.apply(null,names.map(function(n){return tally[n];}));
  var lov=Math.min.apply(null,names.map(function(n){return tally[n];}));
  out.spread=Math.round((hiv-lov)*100)/100;
  /* EXPOSED FOR AUDIT. Not printed as a number on screen (ixSay never reads
     it), but a test, or a person reading this file, can reconstruct every
     archetype's tally from the stored answers alone and check it against
     this field. */
  out.tally=tally;
  names.forEach(function(n){if(tally[n]===hiv)out.lead.push(n);});
  /* STABLE ORDER. ARCH's own table order, not the order Object.keys happens
     to produce, so the same tie reads the same way on every run. */
  out.lead.sort(function(x,y){
   var ix=-1,iy=-1; ARCH.forEach(function(a,i){if(a.nm===x)ix=i; if(a.nm===y)iy=i;});
   return ix-iy;});
  out.state=(out.spread<IX_ARCH_FLOOR||out.lead.length>IX_TIE_MAX)?'level':'lead';
  return out;}
 var hi=Math.max.apply(null,vals), lo=Math.min.apply(null,vals);
 out.spread=Math.round((hi-lo)*10)/10;
 b.rows.forEach(function(r,i){if(vals[i]===hi)out.lead.push(r.k);});
 out.state=(out.spread<IX_FLOOR||out.lead.length>IX_TIE_MAX)?'level':'lead';
 return out;}
function ixJoin(a){
 return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
/* THE SENTENCE UNDER A BLOCK, in the product's own plain words, and every name
   in it carries its meaning in the same sentence (UNPACK EVERY SYMBOL). head is
   the line that says what leads and body is what it means, so the page can set
   the first in weight. Empty strings mean there is nothing to say yet.
   An axis names the place it sits in the body (CHILD.loc) and its other end
   with that end's meaning, which is the pair the engine already holds. */
function ixSay(id,r){
 var none={head:'', body:''};
 if(!r||r.state==='none')return none;
 /* A NUMBER SAYS WHAT IT COUNTS, round PU: "17 left" on its own left a person
    to work out seventeen of what. It said how many questions and out of how
    many, in the same line, which NO-FRACTIONS-AUDIT.md (18 November, finding
    P09) named as a measure of the person in fraction form: "17 of 18
    questions left". It says how much of the block is answered now, as a
    percent, through the portion kind (engine/pct.js), which this file may
    ask: it is engine code, host free, the same as fmtPct itself. */
 if(r.state==='part')return {head:fmtPct('portion',r.got/r.total)+' answered', body:''};
 var lbl={arch:['Leading archetype','Leading archetypes'], axes:['Loudest axis','Loudest axes'],
          acts:['Most used move','Most used moves']}[id];
 if(r.state==='level')return {head:'Nothing leads.',
  body:'Your answers sit level across the whole block, so it names none.'};
 var one=r.lead.length===1, names=r.lead.map(function(k){return ixName(id,k);});
 /* TIED, NOT LEVEL. Level is the word for a block that names nothing, and the
    first cut used it for two at the top as well, so "Sage and Rebel, level"
    read as if the answers were flat when they were not. */
 var head=(one?lbl[0]:lbl[1])+': '+ixJoin(names)+(one?'.':', tied.');
 var low=function(t){return t.charAt(0).toLowerCase()+t.slice(1);};
 var body=r.lead.map(function(k,i){
  var row=ixRow(id,k), nm=ixName(id,k);
  if(id==='arch'){
   var a=null; ARCH.forEach(function(x){if(x.nm===k)a=x;});
   return nm+' '+(a?a.v:'')+'.';}
  /* the head already names a single leader, so its meaning follows without the
     name said a second time. With a tie each meaning keeps its name. */
  var pre=one?'':nm+': ', mean=one?row.means:low(row.means);
  if(id==='axes'){
   var c=null; CHILD.forEach(function(x){if(x.nm===k)c=x;});
   return pre+mean+(c?' Felt in the '+c.loc+'. Its other end is '+c.opp+': '+low(row.oppMeans):'');}
  return pre+mean;}).join(' ');
 return {head:head, body:body};}
/* THE BOUNDARY FOR THE THREE BAGS, called from validateProfile with the same
   errs array so one bad answer refuses the whole record and pImport stays
   atomic. Missing or null is an older record and returns the blank. A bag that
   is not an object, a key that names nothing the product has, and a value that
   is not a number from 0 to 10 are each refused BY NAME and never dropped or
   clamped: a dropped key is an answer the person gave that quietly is not
   there, and a clamped one reads as a ten they never pressed. null inside a
   bag is not answered, the way a null in intake.answers is. */
function ixValidate(errs,o,path){
 var out=ixBlank();
 if(o===undefined||o===null)return out;
 if(typeof o!=='object'||Array.isArray(o)){errs.push(path+' is not an object'); return out;}
 Object.keys(o).forEach(function(id){
  if(!ixBlock(id)&&IX_BAGS3.indexOf(id)<0)errs.push(path+' names no block: '+id);});
 IX_BAGS3.forEach(function(id){
  var bag=o[id];
  if(bag===undefined||bag===null)return;
  if(typeof bag!=='object'||Array.isArray(bag)){errs.push(path+'.'+id+' is not an object'); return;}
  Object.keys(bag).forEach(function(k){
   var kind=id==='arch3'?'A':'E', pr=qzItemLens(k);
   if(!pr||pr.kind!==kind){errs.push(path+'.'+id+' names no question: '+k); return;}
   if(bag[k]===null)return;
   var v=qzWhole(errs,path+'.'+id+'.'+k,bag[k]);
   if(v!==null)out[id][k]=v;});});
 IX_BLOCKS.forEach(function(b){
  var bag=o[b.id];
  if(bag===undefined||bag===null)return;
  if(typeof bag!=='object'||Array.isArray(bag)){errs.push(path+'.'+b.id+' is not an object'); return;}
  Object.keys(bag).forEach(function(k){
   if(!ixRow(b.id,k)){errs.push(path+'.'+b.id+' names no question: '+k); return;}
   if(bag[k]===null)return;
   var v=vRange(errs,path+'.'+b.id+'.'+k,bag[k],0,10);
   if(v!==null)out[b.id][k]=v;});});
 return out;}

/* THE ITEM IDS AND THEIR LENSES, QUIZ V3. Fixed short ids, L01 to L21 for the
   laws, A01 to A12 for the archetypes, E01 to E09 for the emotions, and the
   lens keys each kind may carry. Renames live in an alias table later (the
   ids are the identity, as the TAB integers are), so a name never appears
   here. The order of the first two kinds is the order qzLens walks. */
var QZ_LENS_LA=['left','right','neutral'], QZ_LENS_E=['body','act','stays'];
/* An id starting with 2 is the new set (engine/data/quizcq2.js), whose counts
   are read off its table and which has saboteurs, S, as a kind of its own. */
function qzItem(id){
 var m=/^(2?)([LASE])(\d\d)$/.exec(String(id)); if(!m)return null;
 var set=m[1]?2:1, n=+m[3];
 var max=set===2?QZ2_ALL.filter(function(x){return x.kind===m[2];}).length:({L:21,A:12,E:9}[m[2]]||0);
 return n>=1&&n<=max?{kind:m[2], n:n, set:set}:null;}
function qzLensList(kind){return kind==='E'?QZ_LENS_E:QZ_LENS_LA;}
/* "A01.left" split into its item and lens, or null when either half is not
   one the product has, or the lens is not one that kind carries */
function qzItemLens(key){
 var a=String(key).split('.'); if(a.length!==2)return null;
 var it=qzItem(a[0]); if(!it||qzLensList(it.kind).indexOf(a[1])<0)return null;
 return {item:a[0], kind:it.kind, n:it.n, set:it.set, lens:a[1]};}
/* THE LENS FOR AN ITEM IN A ROUND, written on the reading and never
   re-derived. Emotions walk body, act, stays by round. Laws and archetypes
   rotate by item index so three rounds give every item three different
   lenses, and a repeated lens can never make three. index is 0 based. */
function qzLens(kind,index,round){
 if(kind==='E')return QZ_LENS_E[(round-1)%3];
 return QZ_LENS_LA[(index+round-1)%3];}
/* A WHOLE NUMBER FROM 0 TO 10, refused by name and never clamped. A fraction
   is its own refusal: 6.5 is not a tap on a ten point dial, and rounding it
   would record a ruling nobody gave. */
function qzWhole(errs,path,v){
 if(v===undefined||v===null)return null;
 if(!NUM(v)||v<0||v>10||v%1!==0){errs.push(path+' is not a whole number from 0 to 10'); return null;}
 return v;}
/* p.intake.reads, add only: {item, ver, lens, round, v, at, via, sup}. Every
   field is checked, none is repaired, and the whole list is refused by name
   so pImport stays atomic. round is 1 to 3, or null for a reading made
   before the quiz had rounds (via 'legacy'). */
var QZ_VIA=['voice','tap','legacy'], QZ_READS_MAX=2000;
function ixValidateReads(errs,o,path){
 var out=[];
 if(o===undefined||o===null)return out;
 if(!Array.isArray(o)){errs.push(path+' is not a list'); return out;}
 if(o.length>QZ_READS_MAX){errs.push(path+' holds '+o.length+' readings, over '+QZ_READS_MAX); return out;}
 o.forEach(function(r,i){
  var at=path+'.'+i, n0=errs.length;
  if(!r||typeof r!=='object'||Array.isArray(r)){errs.push(at+' is not an object'); return;}
  var it=qzItem(r.item);
  /* WHICH SET IT ANSWERED. No mark is the old set, and the mark has to agree
     with the id: a reading that could belong to either is refused. */
  if(!(r.set===undefined||r.set===1||r.set===2))errs.push(at+'.set is not 1 or 2');
  else if(it&&it.set!==(r.set===2?2:1))errs.push(at+'.set does not match the question: '+String(r.item));
  if(!it)errs.push(at+'.item names no question: '+String(r.item));
  else if(qzLensList(it.kind).indexOf(r.lens)<0)errs.push(at+'.lens is not a lens of '+r.item+': '+String(r.lens));
  if(!(r.round===null||(NUM(r.round)&&r.round>=1&&r.round<=3&&r.round%1===0)))errs.push(at+'.round is not 1 to 3 or null');
  qzWhole(errs,at+'.v',r.v);
  if(r.v===undefined||r.v===null)errs.push(at+'.v is missing');
  if(typeof r.ver!=='string')errs.push(at+'.ver is not text');
  if(!(r.at===null||typeof r.at==='string'))errs.push(at+'.at is not text or null');
  if(QZ_VIA.indexOf(r.via)<0)errs.push(at+'.via is not voice, tap or legacy');
  if(r.sup!==undefined&&typeof r.sup!=='boolean')errs.push(at+'.sup is not true or false');
  if(errs.length!==n0)return;
  var keep={item:r.item, ver:r.ver, lens:r.lens, round:r.round, v:r.v, at:r.at===undefined?null:r.at, via:r.via, sup:r.sup===true};
  if(r.set===2)keep.set=2;
  out.push(keep);});
 return out;}
/* p.intake.rounds: three entries, each an ISO time string or null. Missing is
   an older record and gets three nulls. */
function ixValidateRounds(errs,o,path){
 var out=[null,null,null];
 if(o===undefined||o===null)return out;
 if(!Array.isArray(o)||o.length!==3){errs.push(path+' is not a list of three'); return out;}
 o.forEach(function(x,i){
  if(x===null)return;
  if(typeof x!=='string'||isNaN(Date.parse(x))){errs.push(path+'.'+i+' is not a time or null'); return;}
  out[i]=x;});
 return out;}
