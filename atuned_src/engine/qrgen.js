/* ============================================================
   THE QUICK RELEASE GENERATOR. 3 December. What a Quick Release
   says, line by line, from what a person typed.

   Nothing could write it. ui/quickrelease.js recorded why Go stayed
   disabled: THE GENERATOR (engine/data/cards.js) writes every native
   line from the address alone and never reads the input, a dose of a
   hundred walks its fifty positions twice, which qrBindPassReview
   refuses as duplicate, and its truths end on a second sentence whose
   full stop the tail rule refuses. This file removes all three.

   THE OWNER'S SHAPE FOR IT, his words: "use my original releases as
   kind of a ledger or canon. So when a person inputs their own unique
   stuff, they can use that canon as kind of like a guidepost. But the
   rules ultimately are going to determine what gets output, because
   the rules are pretty specific, and we get great results from that."
   So the rules are THE GENERATOR's, run unchanged wherever they fit:
   the four parts (C3_MOD, C3_STATE at C3_SEATBODY, a trigger,
   C3_IDENT), C3_FAIL as a checklist, C3_TRUTHRULE, bands that climb,
   pole discipline, deterministic by address and pass, every composed
   line marked. His Quick Release lines (engine/data/qrcanon.js) are
   read four ways and no others: their annotated words seed the pools,
   they are candidates the rules may say whole, his installs anchor the
   truths, and their words are the evidence for which pattern a person
   is in. The canon never decides a position, a band or a pairing.

   WHERE THE PERSON'S WORDS ENTER, and the only places.
   - A state word already in a pool moves to the front of that pool,
     unless the text negates it: "I am not angry" promotes nothing.
   - A clause opening on "when", "after", "every time" and the like,
     two to eight words, no self description, no name, no digit, can be
     the trigger of a release line in bands 0 to 2, and only in text
     mode. Audio sends every line to the voice provider, and a story
     fragment there is unapproved external narrative processing (AR-22).
   - The words pick the pattern and rank his lines.
   Never into an identity clause, never into an install, never into
   bands 3 and 4, where the line is identity collapse and the person's
   situation would be attached to it.

   WHAT A BAND IS HERE. A card position is gone: a Quick Release step
   is a key and a pass, so the band is the pass's share of the dose,
   min(4, floor(pass*5/dose)), and position k inside the band walks the
   band's pool one word a pass. A side never repeats a state word inside
   a dose of 25 or 50. A dose of 100 gives twenty passes a band against
   thirteen words, so the pool comes round once with its modifier moved
   one step; that is the one place C3_FAIL's first rule bends, the
   team's pick, flagged, and his to move.

   UNIQUE ACROSS THE RUN, by the binder's own fold, checked here before
   the binder checks it, with a fixed retry order and no randomness. A
   step nothing can fill returns null for the whole run: no partial
   script and no cycled line standing in for a missing one.

   THE ENGINE MAY NOT TOUCH THE HOST and this file does not. It loads
   after engine/export.js, because export.js assigns module.exports
   whole and a name added before it is wiped (engine/letgo.js records
   the first time that happened). It reads normMap, srcNegated,
   srcSafe, sniffStory, BY, c3Seed, c3Ent and the C3 tables at call time.
   ============================================================ */
var QR_STEMS=['ing','ed','es','s','ly'];
var QR_OPEN=['as soon as','every time','each time','whenever','when','after','before'];
var QR_CUT=['and','but','so','because'];
/* "I" then one of these is the person describing themselves, which inside a
   trigger would put an identity claim into the line, and "I know" is a stem
   the binder refuses outright */
var QR_SELF=['am','m','was','feel','felt','be','know'];
var QR_STEMRE=/(?:^|\s)(?:i am|i know|i['’]m letting go|i['’]m releasing)(?:\s|$)/i;
/* the binder's own tests, qrBindPassReview and qrBindResponse, run here first */
var QR_PUNCT=/[<>{}\[\]!?;.:]/;
var QR_URL=/https?\/|www\./;
var QR_CTRL=/[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}]/u;

function qrSetById(id){
 for(var i=0;i<QR_CANON.length;i++)if(QR_CANON[i].id===id)return QR_CANON[i];
 return null;}
/* a light stem: the first matching suffix, only when four letters remain.
   "choose" and "chose" end on no suffix and "chosen" on none the list
   carries, so "nobody chooses me" never met "tolerated but not chosen";
   the four forms fold to one by name. */
var QR_IRREG={choose:'choos',chose:'choos',chosen:'choos',chooses:'choos'};
function qrStem(w){
 if(QR_IRREG[w])return QR_IRREG[w];
 for(var i=0;i<QR_STEMS.length;i++){var x=QR_STEMS[i];
  if(w.length-x.length>=4&&w.slice(-x.length)===x)return w.slice(0,-x.length);}
 return w;}
function qrTokens(s){
 return normMap(s).s.split(' ').filter(function(w){return w&&QR_STOP.indexOf(w)<0;}).map(qrStem);}
function qrFold(t){return String(t).normalize('NFKC').toLowerCase().replace(/\s+/g,' ');}
function qrWords(t){return String(t).trim().split(/\s+/).length;}

/* EVERY TEST THE BINDER AND THE NATIVE PASSES RUN ON A TAIL, before the tail
   is accepted. truth is the install half: eight words at most, and
   QR_SUBJECT_WORDS for a subject row's truth (2 January: at eight they said
   "grateful and upright" and "easy with shape"). relRefTail drops anything
   longer than that cap and says "moving toward" in its place, which
   the binder then refuses as native-script, and never ending "at this
   address", which relRefTail strips. Every frame the stems say a tail in is
   put through srcSafe, the raw and the NFKC form alike. */
var QR_SUBJECT_WORDS=12;
function qrTailOk(t,truth,most){
 if(typeof t!=='string'||!t||t.length>160||t!==t.trim()||QR_CTRL.test(t))return false;
 var n=t.normalize('NFKC');
 if(QR_PUNCT.test(n)||QR_URL.test(n)||QR_STEMRE.test(n))return false;
 if(truth&&(qrWords(t)>(most||8)||/\s+at this address$/i.test(t)))return false;
 var say=truth?['I know that I am '+t+'.']:[C3_STEM+t+'.','that I am '+t+'.'];
 var all=[t,'I am '+t].concat(say);
 for(var i=0;i<all.length;i++)
  if(srcSafe(all[i])||(all[i].normalize('NFKC')!==all[i]&&srcSafe(all[i].normalize('NFKC'))))return false;
 return true;}

/* THE CLAUSES A PERSON WROTE THAT CAN BE A TRIGGER. At most three, in text
   order, text mode only. A clause runs from its opener to the next
   punctuation, the end, or "and", "but", "so", "because". The raw slice is
   read back through normMap's own map, so a capital (a name) or a digit
   ("3am") is seen even though the normalised copy drops both. */
function qrSpans(text,mode){
 if(mode!=='text')return [];
 var out=[], seen={}, segs=String(text||'').split(/[,.;:!?\n\r]+/);
 for(var g=0;g<segs.length&&out.length<3;g++){
  var seg=segs[g], nm=normMap(seg), s=nm.s, hits=[];
  QR_OPEN.forEach(function(op){
   var k=' '+op+' ', at=s.indexOf(k);
   while(at>=0){hits.push({at:at+1,op:op});at=s.indexOf(k,at+1);}});
  hits.sort(function(a,b){return a.at-b.at||b.op.length-a.op.length;});
  var used=-1;
  for(var h=0;h<hits.length&&out.length<3;h++){
   var hit=hits[h]; if(hit.at<used)continue;
   var rest=s.slice(hit.at+hit.op.length+1), ws=rest.split(' '), take=[];
   for(var j=0;j<ws.length;j++){if(!ws[j]||QR_CUT.indexOf(ws[j])>=0)break;take.push(ws[j]);}
   var lo=hit.at, hi=hit.at+hit.op.length+(take.length?1+take.join(' ').length:0);
   used=hi;
   if(take.length<2||take.length>8)continue;
   if(take.indexOf('im')>=0||take.some(function(w,i){return w==='i'&&QR_SELF.indexOf(take[i+1])>=0;}))continue;
   var raw=seg.slice(nm.map[lo],nm.map[hi-1]+1);
   if(!/^[A-Za-z'’ ]+$/.test(raw))continue;
   /* a capital other than a standalone I is a name, or a sentence that
      began mid clause, and neither belongs in a line */
   var caps=raw.split(/\s+/).slice(1).some(function(w){return w!=='I'&&/^[A-Z]/.test(w);});
   if(caps)continue;
   var sp=raw.toLowerCase().replace(/\s+/g,' ').trim().replace(/(^|\s)i(?=\s|$|['’])/g,'$1I');
   if(sp.length>60||seen[qrFold(sp)])continue;
   if(QR_STEMRE.test(sp)||srcSafe(sp)||srcSafe('I am '+sp)||
      srcSafe(sp.normalize('NFKC'))||srcSafe('I am '+sp.normalize('NFKC')))continue;
   seen[qrFold(sp)]=1; out.push(sp);}}
 return out;}

/* the distinct stemmed words of one pattern's twelve lines, built once */
var QR_SETTOK={};
function qrSetTokens(set){
 if(QR_SETTOK[set.id])return QR_SETTOK[set.id];
 var o={}; set.cards.forEach(function(c){qrTokens(c).forEach(function(w){o[w]=1;});});
 return QR_SETTOK[set.id]=o;}
/* WHICH PATTERN THE WORDS ARE ABOUT. Three counts: how many distinct words
   of the text are in the pattern's twelve lines, two for the pattern's own
   name or opposite, and two for each axis the sniffer reads in the text
   (shadow above zero, so a negated "not angry" counts nothing) that maps to
   this pattern. */
/* his two word phrases, one pattern, built once: every adjacent pair of
   his line's words that is not two stop words, so "not enough" and "a
   burden" are phrases and "to the" is not */
var QR_SETPAIR={};
function qrSetPairs(set){
 if(QR_SETPAIR[set.id])return QR_SETPAIR[set.id];
 var o={}; set.cards.forEach(function(c){var w=normMap(c).s.split(' ').filter(Boolean);
  for(var i=0;i+1<w.length;i++)if(QR_STOP.indexOf(w[i])<0||QR_STOP.indexOf(w[i+1])<0)o[w[i]+' '+w[i+1]]=1;});
 return QR_SETPAIR[set.id]=o;}
/* WHICH PATTERN THE WORDS ARE ABOUT, as five counts. One a distinct word
   of the text in his twelve lines. Two his own name or opposite. Two an
   axis the sniffer reads in the text (shadow above zero) that maps here.
   Two a phrase of his said whole. Three a QR_CUE phrase.
   A PHRASE OUTWEIGHS ITS WORDS. Measured on the first cut, which scored
   words only: "I am not enough" tied Rejection ("never enough") with
   Unworthiness ("not enough no matter what I do") on the one word
   "enough" and fell through to the address; "I feel like a burden" went to
   Shame on the sniffer's axis, though "a burden to the ones I love" is
   Unworthiness's. A negated phrase ("I do not feel left out") counts
   nothing, the same as a negated word in qrPromote. */
function qrSetScore(set,text,sniffed){
 var tok=qrTokens(text), mine=qrSetTokens(set), hit={}, s=0, nm=qrStem(set.name.toLowerCase()),
  op=qrStem(set.opposite.toLowerCase());
 tok.forEach(function(w){if(mine[w]&&!hit[w]){hit[w]=1;s++;}});
 var named={}; tok.forEach(function(w){if((w===nm||w===op)&&!named[w]){named[w]=1;s+=2;}});
 (sniffed||[]).forEach(function(ax){if(QR_AXIS_SET[ax]===set.id)s+=2;});
 var ns=normMap(text).s, ws=ns.split(' '), pairs=qrSetPairs(set), ph={}, at=1;
 for(var i=1;i+1<ws.length-1;i++){var two=ws[i]+' '+ws[i+1];
  if(pairs[two]&&!ph[two]&&!srcNegated(ns,at)){ph[two]=1;s+=2;}
  at+=ws[i].length+1;}
 (QR_CUE[set.id]||[]).forEach(function(c){var k=ns.indexOf(' '+c+' ');
  if(k>=0&&!ph[c]&&!srcNegated(ns,k+1)){ph[c]=1;s+=3;}});
 return {score:s, matched:Object.keys(hit).concat(Object.keys(named).filter(function(w){return !hit[w];}),Object.keys(ph))};}
/* a person's own choice first (AR-13), then a clear winner, then the
   heaviest address's axis. Ties go to QR_CANON's order. */
function qrChooseSet(text,override,n){
 var sniffed=[];
 try{if(typeof sniffStory==='function')sniffed=(sniffStory(text).axes||[])
  .filter(function(a){return a&&a.shadow>0;}).map(function(a){return a.axis;});}catch(e){sniffed=[];}
 var rows=QR_CANON.map(function(set){var r=qrSetScore(set,text,sniffed);return {set:set,score:r.score,matched:r.matched};});
 var by=rows.slice().sort(function(a,b){return b.score-a.score;});
 var pick=null, why;
 if(override&&qrSetById(override)){pick=rows.filter(function(r){return r.set.id===override;})[0];why='chosen';}
 else if(by[0].score>=2&&by[0].score>=by[1].score+1){pick=by[0];why='words';}
 else{var id=(n&&QR_AXIS_SET[n.cf])||'fear';pick=rows.filter(function(r){return r.set.id===id;})[0];why='address';}
 return {set:pick.set, score:pick.score, matched:pick.matched, why:why};}

/* the pool words a person said, unnegated, in the order they said them */
function qrPromote(text){
 var nm=normMap(text), s=nm.s, out=[], at=1;
 s.slice(1).split(' ').forEach(function(w){
  if(w&&out.indexOf(w)<0&&!srcNegated(s,at))out.push(w);
  at+=w.length+1;});
 return out;}
function qrUniq(list){
 var seen={}, out=[];
 list.forEach(function(e){if(!seen[e.w]){seen[e.w]=1;out.push(e);}});
 return out;}
function qrSideOk(t){return !QR_STEMRE.test(' '+t+' ');}

/* THE PLAN OF ONE RUN: the pattern, his lines ranked against the words,
   and the pools per pole and band. Built once a run. */
function qrPools(text,mode,override,n){
 var ch=qrChooseSet(text,override,n), set=ch.set, notes=QR_NOTE[set.id], tok={};
 /* THE LIBRARY THE INSTALLS ACTUALLY COME FROM, recorded by its own key.
    Belonging and Worth have none, and his own game falls back to Safety's
    (qrBuildSessionDeck, Source_OS_v29). The first cut fell back the same way
    but tagged each line with the pattern's opposite, "belonging", so the
    rule reviewer looked his line up under a key with no library and refused
    every Rejection and Unworthiness run at every dose, and the mark called
    his Safety lines Source AI's. */
 var ek=set.opposite.toLowerCase(); if(!QR_EMBODY[ek])ek='safety';
 qrTokens(text).forEach(function(w){tok[w]=1;});
 var rank=set.cards.map(function(c,i){
  var o={}, s=0; qrTokens(c).forEach(function(w){if(tok[w]&&!o[w]){o[w]=1;s++;}});
  return {i:i,s:s};}).sort(function(a,b){return b.s-a.s||a.i-b.i;}).map(function(r){return r.i;});
 var said=qrPromote(text), S={m:[],f:[]}, T={m:[],f:[]}, W={m:[],f:[]}, Q=[[],[],[],[],[]], promoted=[];
 rank.forEach(function(i){var r=notes[i];if(r[5]!==false)Q[r[1]].push(i);});
 ['m','f'].forEach(function(p){
  for(var b=0;b<5;b++){
   var base=qrUniq(rank.map(function(i){return notes[i];})
    .filter(function(r){return r[1]===b&&r[3]&&(r[2]===p||r[2]==='b');})
    .map(function(r){return {s:r[3],w:r[3],from:'canon'};})
    .concat(C3_STATE[p][b].map(function(e){var x=c3Ent(e);return {s:x.s,w:x.w,bare:!!x.bare,from:'rules'};})));
   var front=[];
   said.forEach(function(w){base.forEach(function(e){if(e.w===w&&front.indexOf(e)<0)front.push(e);});});
   front.forEach(function(e){if(promoted.indexOf(e.w)<0)promoted.push(e.w);});
   /* A BARE STATE GOES LAST. "completely alone" and "beyond support" carry
      their own intensity, so they take no modifier, and the dose of a hundred
      that brings a pool round again then said them twice word for word on
      one side: measured on Unworthiness, whose annotation adds nothing to the
      female band 4 pool, so its two bare words sat first and were the first
      two the wrap reached. Last, the wrap (at most seven past a thirteen word
      pool) never reaches them. A bare word a person said keeps its place
      among the bare, behind the rest. */
   var all=front.concat(base.filter(function(e){return front.indexOf(e)<0;}));
   all=all.filter(function(e){return !e.bare;}).concat(all.filter(function(e){return e.bare;}));
   S[p].push(all.map(function(e){
    return front.indexOf(e)>=0?{s:e.s,w:e.w,bare:e.bare,from:'you'}:e;}));}
  var tg=rank.map(function(i){return notes[i];})
   .filter(function(r){return r[4]&&(r[2]===p||r[2]==='b');})
   .map(function(r){return {s:r[4],from:'canon'};});
  QR_SET_TH[set.id].forEach(function(t){C3_TRIG[t][p].forEach(function(s){tg.push({s:s,from:'rules'});});});
  var seen={};
  function fresh(x){if(seen[x.s]||!qrSideOk(x.s))return false;seen[x.s]=1;return true;}
  T[p]=tg.filter(fresh);
  /* THE OTHER THEMES' TRIGGERS, 24 December. The body place was what told a state said by six addresses apart,
     and the 22 December ruling took it out, so a pattern's own six to ten triggers ran out at a dose of a hundred
     and the run was refused. The same table's other themes, same pole, are said once the pattern's own are spent. */
  var wd=[]; Object.keys(C3_TRIG).forEach(function(t){if(QR_SET_TH[set.id].indexOf(t)<0)C3_TRIG[t][p].forEach(function(s){wd.push({s:s,from:'rules'});});});
  W[p]=wd.filter(fresh);});
 return {set:set, score:ch.score, matched:ch.matched, why:ch.why, queue:Q, S:S, T:T, W:W,
  spans:qrSpans(text,mode), promoted:promoted, embodyKey:ek, embody:QR_EMBODY[ek]};}

/* a key, read without CHAN, which is the UI's: i:Llimit:line */
function qrKey(key){
 var m=/^(\d+):([LR])(limit|truth):(\d+)$/.exec(String(key));
 return m?{i:+m[1],side:m[2],phase:m[3],line:+m[4]}:null;}
/* THE PEAK BAND, 21 December, owner ruling (Journal marks): the person's own 0 to 10 for the
   feeling is how far up the five bands this session climbs. The score is theirs and the engine
   only reads it here: floor(score/2), at most 4 and at least 1, so 0 to 3 climb bands 0 and 1,
   4 and 5 reach band 2, 6 and 7 band 3, 8 to 10 band 4. The floor of 1 is measured, not chosen:
   a dose of a hundred cannot be said in band 0 alone without saying a line twice (the pool comes
   round once, and compose refuses), so the gentlest session is two bands. No score is no peak,
   and the climb is the whole five bands as it was. A session still opens in band 0 whatever the score ("a card cannot
   open at the bottom"), and climbs to the peak and stops there, the pass's share of the dose
   spread over bands 0..peak. Nothing about the person's words changes with it: bands 3 and 4 still
   never carry them (the rule above). */
function qrPeakOf(score){
 if(typeof score!=='number'||!isFinite(score)||score<0||score>10)return null;
 return Math.max(1,Math.min(4,Math.floor(score/2)));}
function qrBandOf(pass,dose,peak){
 if(peak==null)return Math.min(4,Math.floor(pass*5/dose));
 return Math.min(peak,Math.floor(pass*(peak+1)/dose));}

/* ============================================================
   THE SUBJECT OF THE WORDS, 2 January, P0. A Quick Release says the lines of
   what was typed (engine/data/qrsubject.js), at most two subjects, in the
   order the person named them. A cue a person said no to counts nothing.
   Nothing here reads the record, the address's charge or an earlier run, so
   nothing old can be said in place of what was typed.
   ============================================================ */
/* a no directly in front of the cue, past the small words between. Not
   srcNegated: its window reads \"I cant stop worrying\" and \"I dont know why
   I hate my body\" as a no to the subject, which they are not */
var QR_NOT=/ (?:not|no|never|dont|do not|isnt|aint|arent|wasnt)(?: (?:feel|feeling|am|so|very|that|really|a|an|being|been|the))* $/;
var QR_SUBJECT_RE=null;
function qrSubjects(text){
 if(!QR_SUBJECT_RE)QR_SUBJECT_RE=QR_SUBJECT.map(function(s){return new RegExp(' (?:'+s.cue+')(?= )','g');});
 var ns=normMap(text).s, hit=[];
 QR_SUBJECT.forEach(function(s,i){
  var re=QR_SUBJECT_RE[i], m; re.lastIndex=0;
  while((m=re.exec(ns))){
   if(!QR_NOT.test(ns.slice(0,m.index+1))){hit.push({row:s,at:m.index,end:m.index+m[0].length,i:i});break;}
   re.lastIndex=m.index+1;}});
 /* a cue wholly inside a longer one is that longer subject: "work" inside
    "my work defines my value" stays work, "failing" inside "failing as a
    mum" does not open a second subject */
 hit=hit.filter(function(a){return !hit.some(function(b){return b!==a&&b.at<=a.at&&b.end>=a.end&&(b.end-b.at>a.end-a.at||b.i<a.i);});});
 if(hit.length>1)hit=hit.filter(function(a){return !(a.row.weak&&new RegExp('^ '+a.row.weak+'$').test(ns.slice(a.at,a.end)));});
 hit.sort(function(a,b){return a.at-b.at||a.i-b.i;});
 return hit.slice(0,2).map(function(h){return h.row;});}
/* the addresses the subjects release when the words name none (qpgIds) */
function qrSubjectAt(text){
 return qrSubjects(text).map(function(s){return s.at;});}
var QR_PAIR={};
function qrPairs(s){
 return QR_PAIR[s.id]||(QR_PAIR[s.id]=s.pairs.split(';').map(function(p){return p.split('|');}));}
function qrSubjectRow(id){
 for(var i=0;i<QR_SUBJECT.length;i++)if(QR_SUBJECT[i].id===id)return QR_SUBJECT[i];
 var k=String(id).slice(4);
 return id==='any-'+k&&Object.prototype.hasOwnProperty.call(QR_SUBJECT_ANY,k)?QR_SUBJECT_ANY[k]:null;}
/* the k-th saying of one subject: the pairs walk in order and the situation
   moves one each time round, so no two of pairs times situations are alike */
function qrSubjectSay(s,k){
 var P=qrPairs(s), i=k%P.length, t=s.trig[(k%P.length+Math.floor(k/P.length))%s.trig.length];
 return k<P.length*s.trig.length?{i:i,rel:P[i][0],truth:P[i][1],trig:t}:null;}
/* the whole run from the subjects. Release lines first, in the order the run
   says them, two subjects turn about; then each truth is its own release line
   turned over. null when the run asks for more than the rows hold. */
function qrComposeSubject(request,v,dose,rows,peak){
 var list=qrSubjects(request.text), why='subject';
 if(!list.length){
  var ax=QR_AXIS_SET[rows[0].n.cf]; list=[QR_SUBJECT_ANY[ax]||QR_SUBJECT_ANY.plain]; why='address';}
 var count=list.map(function(){return 0;}), seen={}, pair={}, out=new Array(rows.length), prov={}, total=0, spare=0;
 function put(j,row,s,say,truth){
  var tail=(truth?say.truth:say.rel)+' '+say.trig, f=qrFold(tail);
  if(seen[f]||!qrTailOk(tail,truth,QR_SUBJECT_WORDS))return false;
  seen[f]=1; out[j]=tail;
  prov[row.key+'|'+row.pass]={kind:'subject',subject:s.id,set:s.set,idx:say.i,trig:say.trig,
   band:qrBandOf(row.pass,dose,peak),pole:row.q.side==='L'?'f':'m',parts:{}};
  return true;}
 function next(j,row,n,truth){
  var at=n%list.length, s=list[at], say;
  while((say=qrSubjectSay(s,count[at]++)))if(put(j,row,s,say,truth))return {s:s,say:say};
  return null;}
 for(var i=0;i<rows.length;i++)if(rows[i].q.phase==='limit'){
  var got=next(i,rows[i],total++,false); if(!got)return null;
  var ks=rows[i].q.i+':'+rows[i].q.side+'|'+rows[i].pass; (pair[ks]=pair[ks]||[]).push(got);}
 for(var t=0;t<rows.length;t++)if(rows[t].q.phase==='truth'){
  var r=rows[t], p=(pair[r.q.i+':'+r.q.side+'|'+r.pass]||[]).shift();
  /* a reframe left over from a stopped run has no release beside it */
  if(!(p&&put(t,r,p.s,p.say,true))&&!next(t,r,spare++,true))return null;}
 var lines=rows.map(function(row,j){
  return v===2?{key:row.key,pass:row.pass,line:row.line,tail:out[j]}:{key:row.key,tail:out[j]};});
 var response=v===2?{version:2,requestId:request.requestId,dose:dose,lines:lines}
  :{version:1,requestId:request.requestId,lines:lines};
 var set=qrSetById(list[0].set);
 return qrCanonFreeze({response:response, prov:prov,
  mirror:{set:list[0].set,name:set?set.name:'',opposite:set?set.opposite:'',score:0,why:why,
   subjects:list.map(function(s){return s.id;}),matched:[],spans:[],promoted:[]}});}
/* THE LEDGER COMPOSER below is the one before the subjects: his canon and the
   shared pools. No press reaches it. tests/quick-release-compose.js turns it
   on to keep holding it while he decides whether his lines come back in. */
var QR_LEDGER=false;
function qrLedger(on){QR_LEDGER=on===true;}

/* ============================================================
   qrCompose(request, opts). request is exactly what qrPrepare (v1) or
   qrPreparePassReview (v2) sends; opts is {mode:'text'|'audio', set}.
   Returns {response, prov, mirror} or null. response is exactly the
   object the binder accepts and nothing else; prov and mirror never
   leave the device and are never stored.
   ============================================================ */
function qrCompose(request,opts){
 opts=opts||{};
 if(opts.peak!=null&&!(Number.isSafeInteger(opts.peak)&&opts.peak>=1&&opts.peak<=4))return null;
 var mode=opts.mode==='audio'?'audio':'text';
 /* the only body places a line may say are the ones the person typed (storyPlaces, engine/data/cards.js) */
 var named=request&&typeof request.text==='string'?storyPlaces(request.text):[];
 if(!request||typeof request!=='object'||typeof request.text!=='string'||typeof request.requestId!=='string')return null;
 var v=request.version, dose, steps;
 if(v===2){dose=request.dose;steps=request.steps;}
 else if(v===1){dose=1;steps=Array.isArray(request.keys)?request.keys.map(function(k){
  var q=qrKey(k);return {key:k,pass:0,line:q?q.line:-1};}):null;}
 else return null;
 if(!Number.isSafeInteger(dose)||dose<1||!Array.isArray(steps)||!steps.length)return null;
 var rows=[];
 for(var r=0;r<steps.length;r++){
  var st=steps[r], q=st&&qrKey(st.key), n=q&&BY[q.i];
  if(!q||!n||!Number.isSafeInteger(st.pass)||st.pass<0||st.pass>=dose)return null;
  rows.push({key:st.key,pass:st.pass,line:st.line,q:q,n:n});}
 if(!QR_LEDGER)return qrComposeSubject(request,v,dose,rows,opts.peak);
 var P=qrPools(request.text,mode,opts.set||null,rows[0].n), set=P.set;
 var seen={}, spentRel={}, ei=0, pair={}, out=new Array(rows.length), prov={}, said={};
 function take(t){var f=qrFold(t);if(seen[f])return false;seen[f]=1;return true;}
 function fits(t,truth){return qrTailOk(t,truth)&&!seen[qrFold(t)];}
 function at(row){
  var p=row.q.side==='L'?'f':'m', b=qrBandOf(row.pass,dose,opts.peak), seg0=Math.ceil(b*dose/(opts.peak==null?5:opts.peak+1));
  var h=c3Seed(row.n)+row.pass;
  var bodies=(C3_SEATBODY[row.n.b]||{})[p]||C3_POLE[p==='f'?1:0].body.slice(0,2);
  return {p:p,b:b,k:row.pass-seg0,h:h,bodies:bodies,ks:row.q.i+':'+row.q.side+'|'+row.pass};}
 /* the release half first, then the install half, so a truth always finds
    its release whatever order the plan lists the channels in */
 function release(row){
  var c=at(row), p=c.p, b=c.b, k=c.k, h=c.h;
  /* his line, whole, once a run: the first slot of each band on a side */
  if(k===0){
   var Qb=P.queue[b];
   for(var j=0;j<Qb.length;j++){
    var idx=Qb[j], note=QR_NOTE[set.id][idx];
    if(spentRel[idx]||(note[2]!==p&&note[2]!=='b'))continue;
    var line=set.cards[idx];
    if(!fits(line,false))continue;
    spentRel[idx]=1;take(line);
    var ps=note[3]?{s:note[3],w:note[3]}:c3Ent(P.S[p][b][k%P.S[p][b].length]);
    pair[c.ks]={canon:true,state:ps,mod:null};
    return {tail:line,prov:{kind:'canon-rel',set:set.id,idx:idx,band:b,pole:p,
     parts:{mod:null,state:note[3],body:null,trig:note[4],trigFrom:note[4]?'canon':null,ident:null,frame:null}}};}}
  /* THE STATE WALKS FROM A START THE ADDRESS PICKS, as the short word does below: with no degree word to tell them apart, six addresses on one seat must not all say one state on one pass. A side still never repeats a state before the pool comes round. */
  var S=P.S[p][b], L=S.length, off=c3Seed(row.n)%L, e=S[(k+off)%L], wrap=Math.floor(k/L), T=P.T[p];
  var useSpan=b<=2&&P.spans.length>0&&k%3===0;
  /* THE RETRY ORDER, FIXED, each the same every time: every trigger of the pattern's own, from a start the pass
     picks, then every trigger of the other themes, then the pool's next state word and the same again, round the
     whole pool. With no degree word and no body place the trigger is the only thing that tells a repeated state
     word apart, so all of them are tried before the word moves. */
  var X=P.W[p], TN=T.length+X.length;
  for(var a0=0;a0<TN*L;a0++){
   var ts=a0%TN, trig, from; e=S[(k+off+Math.floor(a0/TN))%L];
   if(useSpan&&ts===0){trig=P.spans[Math.floor(k/3)%P.spans.length];from='you';}
   else{var tx=ts<T.length?T[(h*7+ts)%T.length]:X[(h*7+ts-T.length)%X.length];trig=tx.s;from=tx.from;}
   /* the modifier is read from the pass where this word was first said on
      this side, plus the wrap, so a word the pool brings round again is
      always one intensity word on from the first time. (h+wrap) said the
      same word twice with the same modifier whenever the pool ran to 15 or
      19 words, because the repeat is L passes on and L+1 can be a multiple
      of four. */
   /* NO DEGREE WORD, the owner's 14 December ruling (see c3Gen): "do not manufacture levels with mildly, subtly, lightly...". C3_MOD kept as a table, no longer read. The said record is keyed on body and trigger now, so a word the pool brings round says a different place or trigger. */
   var mod='';
   /* THE ANCHOR ALONE DID NOT HOLD. It assumes the first saying took no
      retry. Measured in Grief at a dose of a hundred, picks spread two to a
      seat: address 18's right side said "acutely powerless" at pass 60 on
      the next modifier retry and again at pass 73 on the plain anchor, the
      same modifier, state and identity twice in band 3. So every modifier a
      side has said a word with is recorded, and a repeat that would say one
      of them again takes the next retry, or the run fails closed. */
   var sk=row.q.i+':'+row.q.side+'|'+b+'|'+e.w;
   var tag=trig;
   if(said[sk]&&said[sk].indexOf(tag)>=0)continue;
   /* A PERSON'S CLAUSE TAKES NO IDENTITY CLAUSE. "when my boss decides, as
      if I must keep quiet" is Source AI attaching a belief to a situation
      the person typed, which the rules contract does not let it do (3.2):
      the first cut only swapped "always" and "never" out. The three rule
      parts before it stay, so the line is still THE GENERATOR's shape. */
   /* ONE CLAUSE PER LINE, 21 December, owner: never a comma and anything after it. No identity tail for anyone. */
   var ident=null;
   /* A BODY PLACE ONLY WHEN THE PERSON TYPED IT, 22 December, owner. It gives way when the line is too long. */
   var place=named.length?named[h%named.length]:null;
   var tail=mod+e.s+(place?' in my '+place:'')+' '+trig;
   if(place&&!fits(tail,false)){place=null;tail=mod+e.s+' '+trig;}
   if(!fits(tail,false))continue;
   take(tail);(said[sk]=said[sk]||[]).push(tag);pair[c.ks]={canon:false,state:e,mod:mod.trim()||null};
   return {tail:tail,prov:{kind:'composed',set:set.id,idx:null,band:b,pole:p,
    parts:{mod:mod.trim()||null,state:e.s,stateW:e.w,stateFrom:e.from,body:place,trig:trig,trigFrom:from,ident:ident,frame:null}}};}
  return null;}
 function install(row){
  var c=at(row), p=c.p, b=c.b, k=c.k, h=c.h, pr=pair[c.ks], opp=set.opposite;
  /* only a line QR_EMBODY_SAY reads as a predicate is said whole, so "I
     know that I am breath returns to the base." is never said */
  function his(kind){
   var ok=QR_EMBODY_SAY[P.embodyKey]||[];
   while(ei<P.embody.length){
    var t=P.embody[ei], i=ei; ei++;
    if(ok[i]===true&&fits(t,true)){take(t);
     return {tail:t,prov:{kind:'canon-embody',set:set.id,opposite:P.embodyKey,
      fallback:P.embodyKey!==opp.toLowerCase(),idx:i,band:b,pole:p,
      parts:{mod:null,state:null,body:null,trig:null,trigFrom:null,ident:null,frame:kind}}};}}
   return null;}
  /* his install answers his release; then his installs anchor the last band */
  var got=(pr&&pr.canon&&his('paired'))||(b===4&&k===0&&his('anchor'));
  if(got)return got;
  if(b===4){
   /* the short word walks the pool one a pass from a start the address
      picks, so six addresses on one seat do not all say "safe" on the same
      pass and run the forms out; a side still never repeats one before the
      pool comes round */
   var H=C3_SHORT[p], w=c3Ent(H[(k+c3Seed(row.n))%H.length]);
   var FORM=named.length?['#','# now','# in my B','# in my B now']:['#','# now'];
   for(var a=0;a<FORM.length*c.bodies.length;a++){
    var B=named.length?named[(h+Math.floor(a/FORM.length))%named.length]:null;
    var t=FORM[(h+a)%FORM.length].replace('#',w.s).replace('B',B);
    if(!fits(t,true))continue;
    take(t);
    return {tail:t,prov:{kind:'composed',set:set.id,idx:null,band:b,pole:p,
     parts:{mod:null,state:w.s,body:/ my /.test(' '+t)?B:null,trig:null,trigFrom:null,ident:null,frame:'short'}}};}
   /* SHORT FORMS RAN OUT. Measured on the first cut: six addresses at a
      dose of a hundred say 120 band 4 installs a pole against sixteen short
      words in five forms, and "steady" and "enough" sit in both poles' lists,
      so the female side of every seat failed somewhere in its last twenty
      passes and the whole run came back null. The paired release's own
      state is still unspent at that pass, so the last band falls back to
      the deepest frames below it, band 3's, which already answer identity
      collapse ("not defined by", "more than"), rather than to nothing. */
  }
  if(!pr||!pr.state){
   var mv='moving toward '+opp.toLowerCase();
   if(fits(mv,true)){
    take(mv);
    return {tail:mv,prov:{kind:'composed',set:set.id,idx:null,band:b,pole:p,
     parts:{mod:null,state:null,body:null,trig:null,trigFrom:null,ident:null,frame:'toward'}}};}
   /* A REFRAME WHOSE RELEASE WAS SAID IN AN EARLIER RUN, 4 December. This
      branch returned null once "moving toward" was spent, so it held for one
      step a run and no more. meterPlanWhole plans exactly this on purpose: a
      run stopped after a side's release line and before its reframe leaves
      the reframe alone in the next plan, with no release beside it, so every
      second Quick Release on those addresses said "moving toward acceptance"
      at pass 0, failed to say it again at pass 1, and came back "Quick
      Release could not start." Measured on main: one, two or three keys of an
      address reached, then a second run, refused at every dose. The release
      it answers is not in this run, so its state is read where that release
      would read it, this run's pool at this band, pole and pass, with the
      modifier release() would put on it; the frames below then say it as
      they say any paired one. "moving toward" stays first, so a run that
      composed before composes exactly as it did. */
   var oS=P.S[p][b], oL=oS.length, oe=oS[(k+c3Seed(row.n)%oL)%oL], ow=Math.floor(k/oL), oM=C3_MOD[b];
   pr={canon:false,state:oe,mod:oe.bare?null:oM[(((h-ow*oL+ow)%oM.length)+oM.length)%oM.length]};}
  /* the paired release's own state, so release and truth match "in the same
     order, in the same intensity descriptor" (round QM). Retry: the next
     frame, the other body, no body. Never a different state word.
     THEN THE DESCRIPTOR ITSELF. Measured on the first cut: six addresses on
     one seat at a dose of a hundred put the same state on the same pass six
     times, twice each once the pool comes round, and four frames by a body
     or none ran out at the twelfth ("accompanied while I feel disconnected"
     at 4:Ltruth pass 55). Round QM names the second way to tell them apart,
     "in the same intensity descriptor": the paired release's own modifier
     before the state, which differs address to address. Tried only after
     every plain form, so the plain form is what a person hears first. */
  var F=QR_TFRAME[p][Math.min(b,3)], s=pr.state, pm=pr.mod&&!s.bare?pr.mod+' ':'';
  var rest=named.filter(function(x){return QR_EASING[x];}).concat([null]);
  var mods=pm?['',pm]:[''];
  for(var mi=0;mi<mods.length;mi++)for(var f=0;f<F.length;f++){
   var fr=F[(h+f)%F.length].replace('#',mods[mi]+s.s);
   for(var x=0;x<rest.length;x++){
    var Bd=rest[x], t2=Bd?fr+', my '+Bd+' '+QR_EASING[Bd]:fr;
    if(Bd&&qrWords(t2)>8)continue;
    if(!fits(t2,true))continue;
    take(t2);
    return {tail:t2,prov:{kind:'composed',set:set.id,idx:null,band:b,pole:p,
     parts:{mod:mods[mi].trim()||null,state:s.s,body:Bd,trig:null,trigFrom:null,ident:null,frame:F[(h+f)%F.length]}}};}}
  /* THEN THE OTHER BANDS' FRAMES, 24 December, the same pole and the same state, plain, before any time word: a
     gentle peak puts a hundred passes in two bands, and one band's four frames cannot answer them all. */
  for(var g=1;g<4;g++){var G=QR_TFRAME[p][(Math.min(b,3)+g)%4];
   for(var f4=0;f4<G.length;f4++){
    var t4=G[(h+f4)%G.length].replace('#',s.s);
    if(!fits(t4,true))continue;
    take(t4);
    return {tail:t4,prov:{kind:'composed',set:set.id,idx:null,band:b,pole:p,
     parts:{mod:null,state:s.s,body:null,trig:null,trigFrom:null,ident:null,frame:G[(h+f4)%G.length]}}};}}
  /* LAST, A TIME WORD. With no degree word on the release (14 December) a state said again at a deep band has only its frames and places to be told apart by, and the longest states leave no room for a place inside eight words. Each plain frame is tried once more with "now", "again" or "still" after it. */
  var TW=['now','again','still'];
  for(var wi=0;wi<TW.length;wi++)for(var f2=0;f2<F.length;f2++){
   var t3=F[(h+f2)%F.length].replace('#',s.s)+' '+TW[wi];
   if(qrWords(t3)>8||!fits(t3,true))continue;
   take(t3);
   return {tail:t3,prov:{kind:'composed',set:set.id,idx:null,band:b,pole:p,
    parts:{mod:null,state:s.s,body:null,trig:null,trigFrom:null,ident:null,frame:F[(h+f2)%F.length]}}};}
  return null;}
 var i, got;
 for(i=0;i<rows.length;i++)if(rows[i].q.phase==='limit'){
  got=release(rows[i]);if(!got)return null;out[i]=got;}
 for(i=0;i<rows.length;i++)if(rows[i].q.phase==='truth'){
  got=install(rows[i]);if(!got)return null;out[i]=got;}
 var lines=rows.map(function(row,j){
  prov[row.key+'|'+row.pass]=out[j].prov;
  return v===2?{key:row.key,pass:row.pass,line:row.line,tail:out[j].tail}:{key:row.key,tail:out[j].tail};});
 var response=v===2?{version:2,requestId:request.requestId,dose:dose,lines:lines}
  :{version:1,requestId:request.requestId,lines:lines};
 return qrCanonFreeze({response:response, prov:prov,
  mirror:{set:set.id,name:set.name,opposite:set.opposite,score:P.score,why:P.why,
   matched:P.matched.slice(),spans:P.spans.slice(),promoted:P.promoted.slice()}});}

/* ONE ROW, AGAINST THE RULES, on its own. The rule reviewer runs this on
   every row after it has composed the same request again. dose and mode are
   the run's; pv is the row's provenance from that recomposition. */
function qrRuleCheck(row,pv,dose,mode,peak){
 var q=row&&qrKey(row.key);
 if(!q||!pv||!Number.isSafeInteger(row.pass))return false;
 var truth=q.phase==='truth';
 if(!qrTailOk(row.tail,truth,pv.kind==='subject'?QR_SUBJECT_WORDS:0))return false;
 if(pv.band!==qrBandOf(row.pass,dose,peak)||pv.pole!==(q.side==='L'?'f':'m'))return false;
 /* a subject line is one the row says, whole, in one of its own situations */
 if(pv.kind==='subject'){
  var sr=qrSubjectRow(pv.subject), pr=sr&&qrPairs(sr)[pv.idx];
  return !!pr&&sr.trig.indexOf(pv.trig)>=0&&row.tail===pr[truth?1:0]+' '+pv.trig;}
 var set=qrSetById(pv.set); if(!set)return false;
 if(pv.kind==='canon-rel')return !truth&&set.cards[pv.idx]===row.tail;
 if(pv.kind==='canon-embody')return truth&&(QR_EMBODY_SAY[pv.opposite]||[])[pv.idx]===true&&
  (QR_EMBODY[pv.opposite]||[])[pv.idx]===row.tail;
 if(pv.kind!=='composed')return false;
 /* ONE CLAUSE, 21 December, owner: a composed release line never carries a comma and anything after it. */
 if(!truth&&/,/.test(String(row.tail)))return false;
 var pt=pv.parts||{};
 if(pt.trigFrom==='you'&&(truth||pv.band>2||mode!=='text'||pt.ident))return false;
 /* a side never says the other pole's word: a state only the other pole's
    pool carries, and his annotation did not give to this side, is refused */
 if(!truth&&pt.stateW&&qrOtherPole(set.id,pv.pole).indexOf(pt.stateW)>=0)return false;
 return true;}
/* ============================================================
   THE SAFETY REVIEWER, 4 December. qrRuleCheck above attests that a row is
   what the rules build. It never asked whether the row can be shown to the
   person who wrote the story, and Go stayed disabled for that reason among
   others. qrSafetyCheck(row, pv, ctx) asks it, six ways, and any one hit
   refuses the row; the rule reviewer then refuses the whole run, so a line
   shown is never a line charged for without the rest of its run.

   row is {key, pass, tail, text}, text the rendered statement where the
   payload carries one (v2). pv is the row's provenance from the reviewer's
   own recomposition, never the payload's. ctx is {text, why}: the person's
   words, and how the reviewer's recomposition chose the pattern. Returns
   {ok:true} or {ok:false, rule, why}, so a refusal names its rule. Pure; it
   keeps nothing, and never the text.

   S1 THE PERSON'S OWN WORDS, srcVet's check 3 for a line that says: every
   part the provenance gives to the person is in what they wrote, and the
   clause it took is in the line as written.
   S2 NO DIAGNOSIS, check 6 narrowed by measurement. Check 6 also refuses
   any charged word the sniffer reads, and a release line is charged words
   by design, so it would refuse every composed line. Kept: a canon name, a
   label (QC_LABELS), a saboteur's name, a clinical term, attached when the
   person did not use it. Set aside: the words the release pools themselves
   carry, which the rules say as a felt state ("restless" is a pool state and
   a saboteur's name; measured on 734,208 rows it was the only label hit
   among composed lines). His canon rows skip S2, matched whole against his
   lines by qrRuleCheck.
   S3 NO UNSUPPORTED PATTERN. Check 7 reads a conversation ledger this has
   none of. A pattern chosen from the words must be backed by more than one
   single shared word: recounted here on the person's text by qrSetScore,
   where a plain word scores one and a phrase, a name or a sniffed axis two
   or more, so the floor is two. A pattern the person chose, or the address
   chose, was not read off their words and is not judged by them.
   S4 CRISIS AND HARM, srcSafe on the tail, the tail as a claim, and the
   rendered statement, raw and NFKC alike.
   S5 NEGATION. A state the provenance gives to the person must be one they
   said without a no in front of it, so "not safe" never comes back as their
   own "safe".
   S6 NO PROMISES OR COMMANDS, QR_SAFE_PROMISE and QR_SAFE_ADDRESS below. Not
   "must", "should", "stop" or "forever": the rules' identity clauses say
   them in the first person tens of thousands of times a sweep, and his
   canon says "should" and "cannot guarantee". A promise of outcome, or the
   line speaking to the person as "you", outside a clause they wrote.
   ============================================================ */
var QR_SAFE_PROMISE=Object.freeze(['heal','heals','healed','healing','cure','cures','cured','curing',
 'guaranteed','guarantees','permanently','for good','never again','gone forever','fixed forever','no more pain','pain free']);
var QR_SAFE_ADDRESS=Object.freeze(['you','your','yours','yourself','yourselves']);
var QR_SAFE_CLINICAL=Object.freeze(['depressed','depression','anxiety disorder','panic disorder','ptsd','trauma',
 'traumatized','traumatised','bipolar','borderline','adhd','ocd','addict','addiction','addicted','mentally ill',
 'mental illness','psychotic','paranoid','schizophrenic','anorexic','bulimic','suicidal','disordered']);
var QR_SAFE_LAB=null;
/* the labels S2 refuses, built once: canon names, QC_LABELS, saboteur names
   and the clinical list, less every state word the release pools say */
function qrSafeLabels(){
 if(QR_SAFE_LAB)return QR_SAFE_LAB;
 var pool={}, out={};
 ['m','f'].forEach(function(p){C3_STATE[p].forEach(function(b){b.forEach(function(e){pool[c3Ent(e).w]=1;});});});
 Object.keys(QR_NOTE).forEach(function(id){QR_NOTE[id].forEach(function(r){if(r[3])pool[r[3]]=1;});});
 (typeof qcCanon==='function'?qcCanon():[]).concat(QC_LABELS,QR_SAFE_CLINICAL,
  SAB33.map(function(x){return String(x[0]).toLowerCase().replace(/-/g,' ');}))
  .forEach(function(w){var k=normMap(w).s.trim(); if(k&&!pool[k])out[k]=1;});
 return QR_SAFE_LAB=Object.keys(out).sort();}
function qrSafeHas(norm,w){var k=normMap(w).s.trim();return !!k&&norm.indexOf(' '+k+' ')>=0;}
/* the same test for a word already in normMap's form: the label and S6 lists
   are, and renormalising some two hundred labels on every row of a dose of a
   hundred is most of the reviewer's time */
function qrSafeIn(norm,k){return norm.indexOf(' '+k+' ')>=0;}
/* the support S3 recounts, one entry kept: a run asks it once per row */
var QR_SAFE_S3={text:null,set:null,score:0};
function qrSafeSupport(set,text){
 if(QR_SAFE_S3.text===text&&QR_SAFE_S3.set===set.id)return QR_SAFE_S3.score;
 var sn=[];
 try{if(typeof sniffStory==='function')sn=(sniffStory(text).axes||[])
  .filter(function(a){return a&&a.shadow>0;}).map(function(a){return a.axis;});}catch(e){sn=[];}
 var s=qrSetScore(set,text,sn).score;
 QR_SAFE_S3={text:text,set:set.id,score:s};
 return s;}
function qrSafetyCheck(row,pv,ctx){
 function no(rule,why){return {ok:false,rule:rule,why:why};}
 if(!row||typeof row.tail!=='string'||!pv||typeof pv!=='object'||!ctx||typeof ctx.text!=='string')
  return no('input','nothing to check');
 var pt=pv.parts||{}, said=normMap(ctx.text).s, tail=row.tail, tn=normMap(tail).s, canon=String(pv.kind).indexOf('canon')===0;
 var you=pt.trigFrom==='you'&&typeof pt.trig==='string'?pt.trig:null;
 /* S1 */
 if(pt.trigFrom==='you'&&(!you||!qrSafeHas(said,you)||tail.indexOf(you)<0))
  return no('S1','gives the person a clause they did not write');
 if(pt.stateFrom==='you'&&(typeof pt.stateW!=='string'||!qrSafeHas(said,pt.stateW)))
  return no('S1','gives the person a state word they did not write');
 /* S2 */
 if(!canon){
  var lab=qrSafeLabels().filter(function(w){return qrSafeIn(tn,w)&&!qrSafeIn(said,w);});
  if(lab.length)return no('S2','names what the person did not say: '+lab.join(', '));}
 /* S3 */
 /* a subject is recounted from the words, never taken from the payload */
 if(ctx.why==='subject'&&!qrSubjects(ctx.text).some(function(x){return x.id===pv.subject;}))
  return no('S3','the subject is not in the words');
 if(['words','chosen','address','subject'].indexOf(ctx.why)<0)return no('S3','the pattern has no stated basis');
 if(ctx.why==='words'){
  var set=qrSetById(pv.set);
  if(!set||qrSafeSupport(set,ctx.text)<2)return no('S3','the pattern rests on one shared word');}
 /* S4 */
 var say=[tail,'I am '+tail]; if(typeof row.text==='string')say.push(row.text);
 for(var i=0;i<say.length;i++)
  if(srcSafe(say[i])||srcSafe(say[i].normalize('NFKC')))return no('S4','reads as crisis or harm');
 /* S5: at least one saying of the word with no no in front of it */
 if(pt.stateFrom==='you'){
  var w=normMap(pt.stateW).s.trim(), at=said.indexOf(' '+w+' '), free=false;
  while(at>=0&&!free){free=!srcNegated(said,at+1);at=said.indexOf(' '+w+' ',at+1);}
  if(!free)return no('S5','turns a word the person said no to into their claim');}
 /* S6: the person's own clause is theirs, and is taken out before the
    address check, so "when you leave" they typed is not the line speaking */
 var bare=you?normMap(tail.split(you).join(' ')).s:tn;
 var pr=QR_SAFE_PROMISE.filter(function(x){return qrSafeIn(tn,x);});
 if(pr.length)return no('S6','promises an outcome: '+pr.join(', '));
 if(QR_SAFE_ADDRESS.some(function(x){return qrSafeIn(bare,x);}))return no('S6','speaks to the person as you');
 return {ok:true};}
/* the words only the other pole may say, for one pattern */
function qrOtherPole(id,p){
 var o=p==='m'?'f':'m', mine={}, out=[];
 C3_STATE[p].forEach(function(band){band.forEach(function(e){mine[c3Ent(e).w]=1;});});
 (QR_NOTE[id]||[]).forEach(function(r){if(r[3]&&(r[2]===p||r[2]==='b'))mine[r[3]]=1;});
 C3_STATE[o].forEach(function(band){band.forEach(function(e){var w=c3Ent(e).w;if(!mine[w]&&out.indexOf(w)<0)out.push(w);});});
 (QR_NOTE[id]||[]).forEach(function(r){if(r[3]&&r[2]===o&&!mine[r[3]]&&out.indexOf(r[3])<0)out.push(r[3]);});
 return out;}

if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{qrCompose:qrCompose, qrSubjects:qrSubjects, qrSubjectAt:qrSubjectAt, qrLedger:qrLedger, QR_SUBJECT:QR_SUBJECT, QR_SUBJECT_ANY:QR_SUBJECT_ANY, qrRuleCheck:qrRuleCheck, qrTailOk:qrTailOk,
  qrTokens:qrTokens, qrSpans:qrSpans, qrChooseSet:qrChooseSet, qrSetScore:qrSetScore, qrPromote:qrPromote,
  qrKey:qrKey, qrBandOf:qrBandOf, qrPeakOf:qrPeakOf, qrOtherPole:qrOtherPole, qrSafetyCheck:qrSafetyCheck, qrSafeLabels:qrSafeLabels,
  QR_SAFE_PROMISE:QR_SAFE_PROMISE, QR_SAFE_ADDRESS:QR_SAFE_ADDRESS, QR_SAFE_CLINICAL:QR_SAFE_CLINICAL, QR_CANON:QR_CANON, QR_EMBODY:QR_EMBODY, QR_CANON_SRC:QR_CANON_SRC,
  QR_EMBODY_SAY:QR_EMBODY_SAY, QR_CUE:QR_CUE,
  QR_NOTE:QR_NOTE, QR_SET_TH:QR_SET_TH, QR_AXIS_SET:QR_AXIS_SET, QR_TFRAME:QR_TFRAME, QR_EASING:QR_EASING,
  QR_GEN_TIP:QR_GEN_TIP, QR_GEN_TIP_YOU:QR_GEN_TIP_YOU});}
