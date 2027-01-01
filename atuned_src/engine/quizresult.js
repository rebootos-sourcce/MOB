/* ============================================================
   QUIZ V3 SLICE A4, READING THE READINGS, 21 December. The reads in
   p.intake.reads are the only record of what a person tapped. Everything
   below is derived from them and never stored beside them as a second truth:
   the per law values, the CQ, the two result lines and the views the app's
   older readers use. Pure, no host. The quiz page and the app both call
   these, so the number on the quiz's reveal and the number in the app are
   the same arithmetic over the same readings.
   ============================================================ */
/* THE LATEST LIVE READING PER ITEM AND LENS. A reading that was changed by
   going back is sup and is skipped; of what is left the last one in the list
   wins, because the list is add only and in the order they happened. */
function qzLatest(reads){
 var out={};
 (Array.isArray(reads)?reads:[]).forEach(function(r){
  if(!r||r.sup===true)return;
  out[r.item+'.'+r.lens]=r;});
 return out;}
/* THE TWO SETS NEVER MIX. A reading with no mark is the old set. Everything
   a record says comes off ONE set: of the sets with every law read, the one
   answered last; while neither is whole, the one answered last. So a finished
   old quiz stands while a new run is half done, and no number is ever part one
   set and part the other. No reading is dropped. */
function qzSetOf(r){return r&&r.set===2?2:1;}
function qzItemsOf(set){return set===2?QZ2_ITEMS:QZ_ITEMS;}
function qzActiveSet(reads){
 var live=(Array.isArray(reads)?reads:[]).filter(function(r){return r&&r.sup!==true;});
 var sets=[1,2].map(function(s){
  var rs=live.filter(function(r){return qzSetOf(r)===s;}), seen={};
  rs.forEach(function(r){seen[r.item]=true;});
  return {set:s, n:rs.length, at:rs.reduce(function(a,r){return (r.at||'')>a?r.at:a;},''),
   whole:qzItemsOf(s).every(function(it){return it.kind!=='L'||seen[it.id];})};}).filter(function(x){return x.n;});
 var whole=sets.filter(function(x){return x.whole;}), from=whole.length?whole:sets;
 return from.length?from.reduce(function(a,x){return x.at>a.at?x:a;}).set:1;}
/* the latest readings of the set that counts */
function qzLive(reads){
 var s=qzActiveSet(reads);
 return qzLatest((Array.isArray(reads)?reads:[]).filter(function(r){return qzSetOf(r)===s;}));}
/* what the page asks, in order, each with the lens it is asked in */
function qzAskSet(){return QZ_NEW_SET?2:1;}
function qzAsked(set){
 var n={L:0,A:0,E:0};
 var all=qzItemsOf(set).map(function(it){return {it:it, lens:set===2?it.lens:qzLens(it.kind,n[it.kind]++,1)};});
 return qzAskOrder(set).map(function(i){return all[i];});}
function qzLightOf(set){return set===2?QZ2_LIGHT:QZ_LIGHT;}
function qzIngOf(set){return set===2?QZ2_ING:QZ_ING;}
/* ONE LAW'S VALUE: the mean of the latest readings across the distinct lenses
   present, the reversal applied at read (the raw number is what is stored, so
   a scene that stops being reversed never has to be recovered from 10 minus a
   number). null when no lens has been read. */
function qzLawValue(latest,item){
 var vals=[];
 QZ_LENS_LA.forEach(function(ln){ var r=latest[item.id+'.'+ln]; if(r&&typeof r.v==='number')vals.push(item.rev?10-r.v:r.v); });
 if(!vals.length)return null;
 return vals.reduce(function(a,b){return a+b;},0)/vals.length;}
function qzLaws(reads){
 var latest=qzLive(reads), out={};
 qzItemsOf(qzActiveSet(reads)).forEach(function(it){
  if(it.kind!=='L')return;
  var v=qzLawValue(latest,it); if(v!==null)out[it.nm]=v;});
 return out;}
/* THE CQ, A WHOLE NUMBER, ONLY WHEN ALL 21 LAWS HAVE A READING: the sum of the
   21 values over 210, times 100, the arithmetic cqSum holds in the app. No
   adjusted figure, and no half answer: fewer than 21 is null, never a number
   over what was asked so far. */
/* THE ORDER THE 42 ARE ASKED IN, 25 December: the 21 laws seat by seat, Root
   to Crown, so the light on CQ's ring goes round the circle as each is said
   (SrcFace.answer.order, ui/srcface.js, the same sort). Positions into
   QZ_ITEMS; the archetype and feeling items keep their places after them. */
/* The new set is asked in its own list's order, QZ2_ORDER. */
function qzAskOrder(set){
 if(set===2){ var at2=function(i){var k=QZ2_ORDER.indexOf(QZ2_ITEMS[i].id); return k<0?QZ2_ORDER.length:k;};
  return QZ2_ITEMS.map(function(x,i){return i;}).sort(function(a,b){return at2(a)-at2(b)||a-b;}); }
 var seat=function(nm){ return BANDS.indexOf((SI.filter(function(l){return l.nm===nm;})[0]||{}).b); };
 var at=QZ_ITEMS.map(function(x,i){return i;});
 return at.filter(function(i){return QZ_ITEMS[i].kind==='L';})
  .sort(function(a,b){return seat(QZ_ITEMS[a].nm)-seat(QZ_ITEMS[b].nm)||SINAMES.indexOf(QZ_ITEMS[a].nm)-SINAMES.indexOf(QZ_ITEMS[b].nm);})
  .concat(at.filter(function(i){return QZ_ITEMS[i].kind!=='L';})); }
/* WHAT THE LIGHT SUMMARY SAYS, from the answers alone: the highest law when it
   is 7 or more, the lowest when it is 4 or less, the first asked on a tie.
   Numbers all alike, or all in the middle, name no law. Five answers is the
   fewest that says anything. */
function qzLight(reads){
 var set=qzActiveSet(reads), items=qzItemsOf(set), say=qzLightOf(set);
 var laws=qzLaws(reads), names=qzAskOrder(set).map(function(i){return items[i];})
  .filter(function(x){return x.kind==='L'&&typeof laws[x.nm]==='number';}).map(function(x){return x.nm;});
 if(names.length<5)return [QZ_LIGHT_SAY.NONE];
 var hi=names[0], lo=names[0];
 names.forEach(function(n){ if(laws[n]>laws[hi])hi=n; if(laws[n]<laws[lo])lo=n; });
 if(laws[hi]===laws[lo])return [QZ_LIGHT_SAY.FLAT];
 var out=[];
 if(laws[hi]>=7)out.push(say[hi][0]);
 if(laws[lo]<=4)out.push(say[lo][1]);
 return out.length?out:[QZ_LIGHT_SAY.MID]; }
/* WHAT THE COMPLETE SUMMARY SAYS, 25 December. The ending promised "see what's
   running you" and the page it landed on spoke of no birth data, nothing held
   and no avatar: the archetype and childhood answers were stored and nothing
   read them. This reads all three kinds, names only, and only off their own
   numbers. Each list holds up to three, highest (or lowest) first, ties in the
   question order; "more" means the number runs past the third, so the page
   says "among" and never calls three the only ones; a group answered all alike names nothing. No saboteur: that takes a yes. */
function qzFull(reads){
 var latest=qzLive(reads), L={}, A={}, E={};
 var laws=qzLaws(reads), set=qzActiveSet(reads), items=qzItemsOf(set);
 items.forEach(function(it){
  if(it.kind==='L'){ if(typeof laws[it.nm]==='number')L[it.nm]=laws[it.nm]; return; }
  /* a saboteur is in neither list: it is named nowhere here */
  if(it.kind==='S')return;
  (it.kind==='A'?QZ_LENS_LA:QZ_LENS_E).forEach(function(ln){ var r=latest[it.id+'.'+ln]; if(r)(it.kind==='A'?A:E)[it.nm]=r.v; });});
 var pick=function(set,keep,down,n){
  var all=Object.keys(set), flat=all.every(function(k){return set[k]===set[all[0]];});
  if(flat)return {names:[],more:false};
  var hit=all.filter(function(k){return keep(set[k]);}).sort(function(a,b){return down?set[b]-set[a]:set[a]-set[b];});
  return {names:hit.slice(0,n),more:hit.length>n&&set[hit[n]]===set[hit[n-1]]}; };
 var out={strong:pick(L,function(v){return v>=7;},true,3), low:pick(L,function(v){return v<=4;},false,3),
  arch:pick(A,function(v){return v>=7;},true,2), kid:pick(E,function(v){return v>=6;},true,2), first:null, set:set};
 /* the first thing to do is the lowest law, under four or not; all alike has none */
 var names=Object.keys(L), lo=names[0];
 qzAskOrder(set).forEach(function(i){ var n=items[i].nm; if(n in L&&L[n]<L[lo])lo=n; });
 if(names.some(function(n){return L[n]!==L[lo];}))out.first=lo;
 return out;}
/* answers from the spoken quiz carry a round; the app's own intake carries none */
function qzFromQuiz(reads){
 return Array.isArray(reads)&&reads.some(function(r){return r&&r.sup!==true&&r.round!==null&&r.round!==undefined;}); }
function qzCQ(reads){
 var laws=qzLaws(reads), n=0, sum=0;
 Object.keys(laws).forEach(function(k){ n++; sum+=laws[k]; });
 var all=qzItemsOf(qzActiveSet(reads)).filter(function(x){return x.kind==='L';}).length;
 if(n<all)return null;
 return Math.round(sum/(all*10)*100);}
/* THE VIEWS THE OLDER READERS USE, rebuilt from the reads and never the other
   way round: reads win. answers[li*3+lens] for the laws, the arch3 and emo3
   bags for the other two, and p.laws derived. Idempotent, and it only writes
   what a reading says. The answers are the Intake page's, whose every question
   asks how often you do the law, so a reversed scene is turned round on the way
   in: carried raw, a quiz that read Humility 8 filled the page with a 2. */
function qzViews(p){
 if(!p||!p.intake)return p;
 var latest=qzLive(p.intake.reads), set=qzActiveSet(p.intake.reads);
 var slot=function(r,it){ return SINAMES.indexOf(it.nm)*3+QZ_LENS_LA.indexOf(r.lens); };
 /* an answer an earlier load derived from the other set leaves the page's
    bag, or a law would read as the two sets averaged. The reading stays. */
 var other=qzLatest(p.intake.reads.filter(function(r){return qzSetOf(r)!==set;}));
 Object.keys(other).forEach(function(k){
  var r=other[k], it=qzItemById(r.item); if(!it||it.kind!=='L')return;
  var a=slot(r,it); if(p.intake.answers[a]===(it.rev?10-r.v:r.v))p.intake.answers[a]=null;});
 var more=p.intake.more&&typeof p.intake.more==='object'?p.intake.more:(p.intake.more=ixBlank());
 more.arch3={}; more.emo3={};
 Object.keys(latest).forEach(function(k){
  var r=latest[k], it=qzItemById(r.item); if(!it)return;
  if(it.kind==='L')p.intake.answers[slot(r,it)]=it.rev?10-r.v:r.v;
  else if(it.kind==='A')more.arch3[k]=r.v;
  else if(it.kind==='E')more.emo3[k]=r.v;});
 var laws=qzLaws(p.intake.reads);
 /* a law with all three answers is the three together, the figure iqApply
    holds in the session, so an answer given beside a quiz reading before
    24 December, which never joined the list, still counts on the load */
 var sc=iqScore(p);
 Object.keys(laws).forEach(function(nm){ p.laws[nm]=sc[nm]?sc[nm].score:laws[nm]; });
 qzArchSeed(p);
 qzSabSeed(p);
 return p;}
/* AND THE TWELVE ARCHETYPE ANSWERS SEED THE PICK, as the old quiz did with its
   own (archSeedApply). The spoken quiz wrote only its readings, so nobody who
   took it was ever asked "You agreed with these, do they fit?" (firstArchs
   reads p.archSeed). Here and not in the quiz page, so a record already made
   from it gets the same when it is loaded again. Only off all twelve, and only
   once: a seed already there holds the person's own yes or no, and
   archSeedApply leaves a pick made by hand alone. */
function qzArchSeed(p){
 if(p.archSeed||!qzFromQuiz(p.intake.reads))return;
 var latest=qzLive(p.intake.reads), got={};
 qzItemsOf(qzActiveSet(p.intake.reads)).forEach(function(it){ if(it.kind!=='A')return;
  var v=QZ_LENS_LA.map(function(l){return latest[it.id+'.'+l];}).filter(Boolean);
  if(v.length)got[it.nm]=v.reduce(function(a,r){return a+r.v;},0)/v.length/10;});
 if(ARCH.every(function(a){return got[a.nm]!==undefined;}))archSeedApply(p,ARCH.map(function(a){return got[a.nm];}));}
/* THE TEN SABOTEUR ANSWERS AS A SELF REPORT, the new set only, the shape
   engine/sabseed.js takes: the answer over ten is the strength. null until
   every saboteur question is read, or when none is above zero. */
function qzSabSel(reads){
 if(qzActiveSet(reads)!==2)return null;
 var latest=qzLive(reads), sel={}, whole=true;
 QZ2_ITEMS.forEach(function(it){ if(it.kind!=='S')return;
  var r=latest[it.id+'.'+it.lens];
  if(!r)whole=false; else if(r.v>0)sel[it.nm]=r.v/10;});
 return whole&&Object.keys(sel).length?sel:null;}
/* written once, and only while QZ2_SAB_SEEDS says so. sabSeedApply itself leaves
   a field that a type or a story has moved alone. The CQ never reads this. */
function qzSabSeed(p){
 if(!QZ2_SAB_SEEDS||p.sabSeed)return;
 var sel=qzSabSel(p.intake.reads); if(sel)sabSeedApply(p,sel);}
/* AN ANSWER GIVEN IN THE APP, ADDED TO THE READINGS (iqAnswer, engine/
   intake.js), so it wins on every later load. Only for a law the quiz has read:
   a law with no reading keeps its three answers in the bag, where nothing
   overwrites them. li is the law's index, t the framing, v how often they do
   the law; a reversed scene is stored the way the quiz stores it, high for the
   cost side. round is null because this is no round of the quiz, and that is
   also how the app's own earlier answer is known: it is retired, the quiz's own
   readings never are. A list at the boundary's limit drops a retired reading
   first, or one more press would write a record that will not load. */
function qzAnswered(p,li,t,v){
 var it=null, ls=p.intake.reads, set=qzActiveSet(ls);
 qzItemsOf(set).forEach(function(x){ if(x.kind==='L'&&x.nm===SINAMES[li])it=x;});
 if(!it||!Array.isArray(ls)||!ls.some(function(r){return r&&r.item===it.id&&r.sup!==true;}))return false;
 ls.forEach(function(r){ if(r.item===it.id&&r.lens===QZ_LENS_LA[t]&&r.round===null&&r.via==='tap')r.sup=true; });
 while(ls.length>=QZ_READS_MAX){
  var i=ls.findIndex(function(r){return r.sup===true;});
  ls.splice(i<0?0:i,1);}
 var got={item:it.id, ver:'intake', lens:QZ_LENS_LA[t], round:null, v:it.rev?10-v:v, at:new Date().toISOString(), via:'tap', sup:false};
 if(set===2)got.set=2;
 ls.push(got);
 return true;}
/* WHAT WAS SAID, AS ONE OF THE QUIZ'S OWN ACTS, 25 December. The 42 are
   answered out loud, and a number that was not heard clearly is never guessed:
   it is asked again. So this is a closed reading and not a search. Every word
   left after the fillers must be a number, so "that one stung" is nothing and
   not a one, "to" and "for" are not two and four, "seven or eight" is two
   numbers and seven and a half is none. Returns null, or {k} with num, fix
   (both carry v), two, range, back, again, pause or go. Pure. */
var QZ_NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
var QZ_FILL=['a','an','the','maybe','probably','about','around','like','i','id','ill','im','say','saying','go','going','with','its','it','is','thats','um','uh','er','hmm','so','well','ok','okay','think','guess','would','number','solid','definitely','yeah','yes','ish','me','oh','just','please','dude','man','bro'];
function qzHeardNum(t){
 var s=t.replace(/(\d|\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten))\s*(?:out of|\/)\s*(?:10|ten)\b/g,'$1')
  .replace(/-(?!\d)/g,' ').replace(/(\D)-/g,'$1 ');
 var words=s.split(/\s+/).filter(Boolean), got=[], over=false;
 for(var i=0;i<words.length;i++){
  var w=words[i], n=QZ_NUMW.indexOf(w);
  if(n<0&&/^\d{1,3}$/.test(w))n=+w;
  if(n>10||/^(eleven|twelve|thirteen|fourteen|fifteen|twenty|hundred|thousand)$/.test(w)){over=true;continue;}
  if(n>=0){ if(got.indexOf(n)<0)got.push(n); continue; }
  if(w==='or'||w==='and'||w==='to'){ if(got.length&&i<words.length-1){got.push(-1);continue;} return null; }
  if(QZ_FILL.indexOf(w)<0)return null;}
 if(over)return {k:'range'};
 var nums=got.filter(function(x){return x>=0;});
 if(got.length!==nums.length)return nums.length>1?{k:'two'}:null;
 if(nums.length>1)return {k:'two'};
 return nums.length?{k:'num',v:nums[0]}:null;}
/* THE TWO ENDS OF THE DIAL, SAID AS WORDS. The owner, 29 December: "It doesn't
   hear never and always." They stand on the screen as the names of zero and ten,
   so said whole they are zero and ten. "Almost never" is neither, and is asked
   again like anything else that is not a number. */
function qzHeardEnd(t){
 var m=t.match(/^(?:(?:um|uh|oh|well|yeah|yes|no|okay|ok|its|thats|i|id|say|just|honestly) )*(never|not once|not at all|not me|thats not me|not one bit|always|all the time|every time|every single time|so me|thats so me|a whole lot)(?: (?:ever|at all|really|please|dude|man|bro))*$/);
 return m?{k:'num',v:/never|not/.test(m[1])?0:10}:null;}
/* "It doesn't always take the numbers." 29 December. Two more ways a clear
   number comes in. A one word answer the phone or browser spelled as its twin
   ("for", "ate") can only be the number. And a person who thinks out loud and
   ends on one number ("who cares, three") has answered. Only one number in all
   that was said, and it is the last word: "when I was seven", "not seven" and
   "that one" are still nothing. What was taken shows, and "no, eight" mends it. */
var QZ_TWIN={to:2,too:2,'for':4,fore:4,ate:8,won:1,tan:10,tin:10,sex:6,sicks:6};
function qzHeardLast(t){
 if(Object.prototype.hasOwnProperty.call(QZ_TWIN,t))return {k:'num',v:QZ_TWIN[t]};
 var w=t.split(' ').filter(Boolean); while(w.length>1&&/^(dude|man|bro|please|yeah|okay|ok|maybe|probably)$/.test(w[w.length-1]))w.pop();
 if(w.length<2)return null;
 var num=function(x){ var n=QZ_NUMW.indexOf(x); return n>=0?n:/^\d{1,3}$/.test(x)?+x:-1; };
 var hits=w.filter(function(x){return num(x)>=0||/^(eleven|twelve|twenty|hundred|half|\d+\.\d+)$/.test(x);}), v=num(w[w.length-1]);
 if(hits.length!==1||v<0||v>10)return null;
 if(/^(not|no|minus|negative|than|over|under|below|above|was|were|age|aged|at|by|since|until|before|after|about|and|or|to|that|this|the|which|any|every|some|each|another|other|number|day|chapter|step|part|for|of|with)$/.test(w[w.length-2]))return null;
 if(v===1&&w[w.length-1]!=='1'&&w[w.length-2]!=='a')return null;
 return {k:'num',v:v};}
function qzHeard(text){
 var t=String(text==null?'':text).toLowerCase().replace(/[’']/g,'').replace(/[!?;:,]+/g,' ')
  .replace(/\.(?!\d)/g,' ').replace(/\s+/g,' ').trim();
 if(!t||t==='no one')return null;
 if(/^(go back( one)?|back|previous( one| question)?)( please)?$/.test(t))return {k:'back'};
 if(/^((can|could) you )?(say (it|that) again|repeat( it| that| the question)?|again|sorry what|what was that|pardon)( please)?$/.test(t))return {k:'again'};
 if(/^(pause|stop|hold on|wait)$/.test(t))return {k:'pause'};
 if(/^(resume|continue|carry on|go on|next|skip|skip it|skip this)$/.test(t))return {k:'go'};
 var end=qzHeardEnd(t); if(end)return end;
 var fix=t.match(/^(?:no|nope|actually|sorry|i meant|i mean|change (?:it|that) to|make (?:it|that))\b ?(.*)$/);
 if(fix){ var ft=fix[1].replace(/^(no |actually |sorry |i meant |i mean )+/,''), f=qzHeardEnd(ft)||qzHeardNum(ft);
  return f&&f.k==='num'?{k:'fix',v:f.v}:(f||qzHeardLast(t)); }
 return qzHeardNum(t)||qzHeardLast(t);}
/* THE TWO RESULT SLOTS, as the keys of the fixed lines in QZ_FIXED, or null.
   Slot 1: R1 when the highest lens group's mean over the 21 law answers (the
   reversal applied) leads the next by 1.0 or more; else the K line for the
   single highest emotion answer; else nothing. Slot 2: the R2 lean when the
   top archetype rating is 7 or more, at least 3 above the person's own mean of
   the 12, and not tied; else the K line if slot 1 did not use it; else
   R2_NONE. The emotions are read as a separate self report and are never
   written to the body axes. */
function qzSlots(reads){
 var latest=qzLatest(reads), grp={left:[],right:[],neutral:[]}, arch=[], emo=[];
 QZ_ITEMS.forEach(function(it){
  if(it.kind==='L'){
   QZ_LENS_LA.forEach(function(ln){ var r=latest[it.id+'.'+ln]; if(r)grp[ln].push(it.rev?10-r.v:r.v); });
  }else if(it.kind==='A'){
   QZ_LENS_LA.forEach(function(ln){ var r=latest[it.id+'.'+ln]; if(r)arch.push({nm:it.nm,v:r.v}); });
  }else{
   QZ_LENS_E.forEach(function(ln){ var r=latest[it.id+'.'+ln]; if(r)emo.push({nm:it.nm,v:r.v}); });}});
 var mean=function(a){return a.reduce(function(x,y){return x+y;},0)/a.length;};
 var top=function(list){
  if(!list.length)return null;
  var m=Math.max.apply(null,list.map(function(x){return x.v;}));
  var hit=list.filter(function(x){return x.v===m;});
  return hit.length===1?hit[0]:null;};
 var kLine=null, e=top(emo); if(e&&('K_'+e.nm) in QZ_FIXED)kLine='K_'+e.nm;
 var slot1=null, g=Object.keys(grp).filter(function(k){return grp[k].length>0;}).map(function(k){return {k:k,m:mean(grp[k])};});
 g.sort(function(a,b){return b.m-a.m;});
 if(g.length>=2&&g[0].m-g[1].m>=1.0)slot1={left:'R1_COST',right:'R1_UNSEEN',neutral:'R1_ORD'}[g[0].k];
 else slot1=kLine;
 var slot2=null, a=top(arch);
 if(a&&arch.length===12&&a.v>=7&&a.v-mean(arch.map(function(x){return x.v;}))>=3&&('R2_'+a.nm) in QZ_FIXED)slot2='R2_'+a.nm;
 else if(kLine&&slot1!==kLine)slot2=kLine;
 else slot2='R2_NONE';
 return {slot1:slot1, slot2:slot2};}
/* A QUIZ RECORD INTO AN EXISTING ACCOUNT, atomic, in the way pImport is: the
   inputs are never touched, a merged copy is built, run through the boundary,
   and handed back only if it validated. Every reading of both is kept (a
   reading is identified by its item, lens, round, time and number, so the
   same reading arriving twice is one), a reading marked sup on either side
   stays sup, the round stamps keep the earliest, and the views and p.laws are
   derived again from the merged list. Nothing is clamped: a bad number is the
   boundary's refusal, by name. The host moves CURP and says it through
   status() from added and already. */
function intakeMerge(account,quizRec){
 if(!account||!quizRec||!account.intake||!quizRec.intake)return {ok:false,why:'no_record',errs:['there is nothing to merge']};
 var a=JSON.parse(JSON.stringify(account)), q=quizRec.intake;
 var seen={}, out=[], added=0, already=0;
 var key=function(r){return [r.item,r.lens,r.round,r.at,r.v].join('|');};
 (Array.isArray(a.intake.reads)?a.intake.reads:[]).forEach(function(r){ seen[key(r)]=r; out.push(r); });
 (Array.isArray(q.reads)?q.reads:[]).forEach(function(r){
  var k=key(r), have=seen[k];
  if(have){ already++; if(r.sup===true)have.sup=true; return; }
  var c=JSON.parse(JSON.stringify(r)); seen[k]=c; out.push(c); added++; });
 a.intake.reads=out;
 var ra=Array.isArray(a.intake.rounds)?a.intake.rounds:[null,null,null], rq=Array.isArray(q.rounds)?q.rounds:[null,null,null];
 a.intake.rounds=[0,1,2].map(function(i){
  var x=ra[i]||null, y=rq[i]||null; if(!x||!y)return x||y;
  return Date.parse(x)<=Date.parse(y)?x:y;});
 var res=validateProfile(a);
 if(!res.ok)return {ok:false,why:'refused',errs:res.errs};
 var merged=res.profile; qzViews(merged);
 return {ok:true,profile:merged,added:added,already:already};}
