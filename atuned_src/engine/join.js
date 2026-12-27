/* ============================================================
   ONE RECORD HELD TWICE, JOINED. 24 December, an alpha must fix.

   THE DEFECT THIS ENDS. pPersist writes the whole record list, and only the
   meter was read back off the disk first (TWO TABS, ONE METER, engine/
   schema.js). So with the app open in two tabs, a second tab that only
   renamed the person wrote over everything the first had saved: a story, a
   ritual day, twenty one challenge days, the challenge itself and three
   points were gone, and both saves answered saved. Reproduced twice.

   recJoin(mine, theirs, base) is the record both copies imply. base is what
   this tab last saw on the disk, so the join is three way: what either side
   changed since is kept, and what one side took off stays off. A device pull
   has no base (ladderKeep, engine/ladder.js), and then nothing is read as
   taken off: a row either side holds is kept.

   THE RULES, in one tree (JN_TREE), and a field with no rule of its own is
   joined key by key:
     a list      is joined by its rows' own ids, never by position
     a receipt   and a log line only ever add
     a number    the story, the release and the gates add to (an axis, an
                 address, a tally) is theirs plus what this side moved it by,
                 because applyStory adds and storyTakeBack subtracts exactly
                 what was added. The later write alone would keep the words
                 of the other tab's story and lose its weight
     one value   changed on both sides goes to the later change
   Pure: it reads its arguments and writes none of them. No browser.
   ============================================================ */
function jnObj(v){return !!v&&typeof v==='object'&&!Array.isArray(v);}
function jnCopy(v){return v===undefined?undefined:JSON.parse(JSON.stringify(v));}
/* the same value whatever order its keys were written in, with a missing key
   and an undefined one the same, which is what a trip through the disk does */
function jnSame(a,b){
 if(a===b)return true;
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
 if(Array.isArray(a))return a.length===b.length&&a.every(function(x,i){return jnSame(x,b[i]);});
 return Object.keys(a).every(function(k){return jnSame(a[k],b[k]);})
  &&Object.keys(b).every(function(k){return b[k]===undefined||a[k]!==undefined;});}
function jnMs(t){var n=typeof t==='string'?Date.parse(t):NaN; return isNaN(n)?null:n;}
/* c is {base, late}: whether there is a base to read, and which side wrote
   last. One value, whole: the side that changed it, or the later of two. */
function jnPick(x,y,z,c,at){
 if(jnSame(x,y))return x;
 if(c.base){if(jnSame(x,z))return y; if(jnSame(y,z))return x;}
 else {if(x===undefined||x===null||x==='')return y; if(y===undefined||y===null||y==='')return x;}
 var a=at&&x?jnMs(at(x)):null, b=at&&y?jnMs(at(y)):null;
 if(a!==null&&b!==null&&a!==b)return a>b?x:y;
 return c.late==='mine'?x:y;}
function jnVal(x,y,z,node,c){
 if(typeof node==='function')return node(x,y,z,c);
 if(!jnObj(x)||!jnObj(y))return jnPick(x,y,z,c);
 var o={}, keys={}, Z=jnObj(z)?z:{};
 Object.keys(x).concat(Object.keys(y)).forEach(function(k){keys[k]=1;});
 Object.keys(keys).forEach(function(k){
  var v=jnVal(x[k],y[k],Z[k],node&&((node.kids&&node.kids[k])||node.each),c);
  if(v!==undefined)o[k]=v;});
 return o;}
/* A NUMBER BOTH SIDES ADD TO. Without a base there is no telling what each
   moved it by, so it is one value like any other. */
function jnMoved(hi){return function(x,y,z,c){
 if(!c.base||(typeof x!=='number'&&typeof y!=='number'))return jnPick(x,y,z,c);
 var n=(+y||0)+(+x||0)-(+z||0);
 if(x===undefined&&y===undefined)return undefined;
 if(jnSame(x,z))return y; if(jnSame(y,z))return x;
 return Math.abs(n)<1e-9?0:Math.max(0,Math.min(hi,n));};}
/* ids for a list, each with which copy of itself it is, so two rows that say
   the same thing on one side stay two */
function jnKeyed(list,id){
 var n={};
 return (Array.isArray(list)?list:[]).map(function(r){
  var b=String(id(r)); n[b]=(n[b]||0)+1; return {k:b+'#'+n[b], r:r};});}
/* A LIST OF ROWS. o.id names a row. o.row joins a row both sides hold, o.at
   dates it for the later change, o.grow never takes a row off, o.gone lets a
   removal win over an edit, o.two keeps both when the two sides wrote a
   different new row under one id, o.sort orders what comes out. */
function jnList(o){return function(x,y,z,c){
 if(x===undefined&&y===undefined)return undefined;
 var X=jnKeyed(x,o.id), Y=jnKeyed(y,o.id), Z=c.base?jnKeyed(z,o.id):null, b={}, was={}, has={}, out=[];
 Y.forEach(function(e){b[e.k]=e.r;}); (Z||[]).forEach(function(e){was[e.k]=e.r;});
 /* one side holds it. Not in the base: that side added it. In the base: the
    other took it off, and an edit made after that still stands */
 var alone=function(e,side){return !Z||o.grow||was[e.k]===undefined
  ||(!o.gone&&!jnSame(e.r,was[e.k])&&c.late===side);};
 X.forEach(function(e){
  has[e.k]=1;
  var t=b[e.k];
  if(t===undefined){if(alone(e,'mine'))out.push(e.r); return;}
  if(o.two&&Z&&was[e.k]===undefined&&!o.two(e.r,t)){out.push(e.r); out.push(t); return;}
  out.push(o.row?jnVal(e.r,t,was[e.k],o.row,c):jnPick(e.r,t,was[e.k],c,o.at));});
 Y.forEach(function(e){if(!has[e.k]&&alone(e,'theirs'))out.push(e.r);});
 return o.sort?jnSort(out,o.sort):out;};}
/* least first, and rows with one key in the order they came */
function jnSort(list,at){
 return list.map(function(r,i){return {r:r, i:i, m:at(r)};})
  .sort(function(a,b){return a.m<b.m?-1:a.m>b.m?1:a.i-b.i;}).map(function(e){return e.r;});}
/* a list of plain values that is a set: words, day numbers, names */
function jnSet(sort,cap){var f=jnList({id:function(v){return v;}});
 return function(x,y,z,c){
  if(x===undefined&&y===undefined)return undefined;
  var o=f(x,y,z,c); if(sort)o.sort(function(a,b){return a-b;});
  return cap&&o.length>cap()?o.slice(-cap()):o;};}
/* three corners, three rounds: a list whose place is its meaning */
function jnPlaces(x,y,z,c){
 if(!Array.isArray(x)||!Array.isArray(y)||x.length!==y.length)return jnPick(x,y,z,c);
 return x.map(function(v,i){return jnPick(v,y[i],Array.isArray(z)?z[i]:undefined,c);});}
/* A NUMBERED LOG. Append only, so nothing is taken off: the lines both sides
   hold, then each side's own in the order it wrote them, woven by date. The
   number is a line's place in this list, so it is written again. */
function jnLog(fix){return function(x,y,z,c){
 if(x===undefined&&y===undefined)return undefined;
 var id=function(r){var q=Object.assign({},r); delete q.seq;
  return JSON.stringify(Object.keys(q).sort().map(function(k){return [k,q[k]];}));};
 var X=jnKeyed(x,id), Y=jnKeyed(y,id), inX={}, inY={};
 X.forEach(function(e){inX[e.k]=1;}); Y.forEach(function(e){inY[e.k]=1;});
 var out=X.filter(function(e){return inY[e.k];}).map(function(e){return e.r;});
 var a=X.filter(function(e){return !inY[e.k];}), b=Y.filter(function(e){return !inX[e.k];}), i=0, j=0;
 while(i<a.length||j<b.length)
  out.push(j>=b.length||(i<a.length&&(jnMs(a[i].r.at)||0)<=(jnMs(b[j].r.at)||0))?a[i++].r:b[j++].r);
 out=out.map(jnCopy); if(fix)out=fix(out,c);
 out.forEach(function(r,n){r.seq=n+1;});
 return out;};}
/* a pattern judged in both tabs was judged twice, one after the other, so the
   second line starts from where the first left it (rhReplay, engine/relhit.js) */
function jnHits(log){
 var at={}, ran={};
 return log.filter(function(e){
  if(e.kind==='execute'){if(ran[e.sid])return false; ran[e.sid]=1; return true;}
  if(e.kind==='decide'){var k=e.sid+'|'+e.pat; e.from=at[k]||'shown'; at[k]=e.to;}
  return true;});}
/* one aim a day and one answer to it (dlyEvValid, engine/daily.js): of two
   written in two tabs the later stands, where the first one stood */
function jnAims(log){
 var at={}, out=[];
 log.forEach(function(e){
  if(e.type!=='aim_set'&&e.type!=='aim_answer'){out.push(e); return;}
  var k=e.type+'|'+e.sid;
  if(at[k]===undefined){at[k]=out.length; out.push(e);} else out[at[k]]=e;});
 return out;}
/* CHALLENGE DAYS, by challenge and by day. A row with no day left is no row
   (chalToggle, engine/practice.js), so a missing row is an empty one here:
   read as a row taken off, it took the other tab's day off with it. */
function jnChal(x,y,z,c){
 if(x===undefined&&y===undefined)return undefined;
 var by=function(l){var o={}; (Array.isArray(l)?l:[]).forEach(function(r){if(r&&Array.isArray(r.did))o[r.id]=r.did;}); return o;};
 var X=by(x), Y=by(y), Z=by(z), ids={}, days=jnSet(true,function(){return CHAL_DID_CAP;});
 Object.keys(X).concat(Object.keys(Y)).forEach(function(k){ids[k]=1;});
 return Object.keys(ids).map(function(k){return {id:k, did:days(X[k]||[],Y[k]||[],Z[k]||[],c)};})
  .filter(function(r){return r.did.length;});}
/* a ritual day: marked done on either side is done, the higher number
   (ladderKeep), unless this side or the other took the mark off since */
function jnRitual(x,y,z,c){
 if(c.base&&(jnSame(x,z)||jnSame(y,z)))return jnPick(x,y,z,c);
 return ladderRitDone(y)||!ladderRitDone(x)?y:x;}
/* the releases since a law was answered. Two counts on one answer add; two
   answers are two readings and the later one's count goes with it */
function jnWork(x,y,z,c){
 if(!c.base||!x||!y||x.on!==y.on||(z&&z.on!==x.on)||jnSame(x,z)||jnSame(y,z))return jnPick(x,y,z,c);
 return {n:Math.max(0,x.n+y.n-(z?z.n:0)), on:x.on};}
/* THE SOUL IS ONE PICK, compared as a pick. A save writes the names beside
   the numbers (saveProfile), so a tab that touched nothing differed from the
   disk and its old pick won over the new one. */
function jnSoul(x,y,z,c){
 var s=function(v){return v&&{d:v.doms,a:v.arcs,r:v.roots};};
 var r=jnPick(s(x),s(y),s(z),c);
 return jnSame(r,s(x))?x:y;}
/* meterMerge owns the meter; the two ledgers beside the heavy marks
   (engine/relstate.js) came after it and it copied this side's alone */
function jnMeter(x,y,z,c){
 if(!x||!y)return x||y;
 if(jnSame(x,y)&&!c.base)return x;
 var Z=c.base&&jnObj(z)?z:null, m=meterMerge(x,y,Z);
 if(x.said||y.said){
  var said={}, S=x.said||{}, T=y.said||{};
  Object.keys(S).concat(Object.keys(T)).forEach(function(k){
   var a=saidNum(S[k]), b=saidNum(T[k]); 
   if(a===null||b===null){said[k]=a!==null?S[k]:T[k]; return;}
   /* fifty positions, past what a bitwise or can hold in this language */
   var v=0; for(var i=0;i<LINES_PER_CH;i++)if(saidBit(a,i)||saidBit(b,i))v+=Math.pow(2,i);
   said[k]=v.toString(16);});
  m.said=said;}
 var H=jnVal(x.heavyOf||{},y.heavyOf||{},(Z&&Z.heavyOf)||{},{each:jnPick},c);
 Object.keys(H).forEach(function(k){if((m.heavy.indexOf(k)>=0)===!!H[k].off||m.unique.indexOf(k)<0)delete H[k];});
 if(Object.keys(H).length)m.heavyOf=H; else delete m.heavyOf;
 return m;}
var jnBy=function(k){return function(r){return r&&r[k];};};
/* a row's moment, and a row with no readable one keeps its place at the front */
var jnWhen=function(k){return function(r){var m=jnMs(r&&r[k]); return m===null?-Infinity:m;};};
var jnIded=jnList({id:jnBy('id'), at:function(r){return r.updated_at||r.timestamp;}});
/* QUESTS (engine/quest.js), the rule docs/design/avatar/gate0/WIRING.md asks
   for. A run is a list of dated steps that only grows and where it stands is
   read off them, so two tabs that each wrote a step are one run with both:
   runs by id, steps by id, nothing taken off. A list from a later build has a
   shape this one does not know, and is taken whole from one side. */
var JN_QUESTS={kids:{runs:jnList({id:jnBy('id'), grow:true,
 row:{kids:{def:jnPick, steps:jnList({id:jnBy('id'), grow:true, sort:jnWhen('at')})}}})}};
function jnQuests(x,y,z,c){
 return x&&y&&x.v===1&&y.v===1?jnVal(x,y,z,JN_QUESTS,c):jnPick(x,y,z,c);}
var JN_TREE={kids:{
 id:function(x){return x;}, created:function(x,y){return x||y;},
 v:function(x,y){return Math.max(+x||0,+y||0);},
 updated:function(x,y){return (jnMs(x)||0)>=(jnMs(y)||0)?x:y;},
 soul:jnSoul, archSeed:jnPick, sabSeed:jnPick, seed:jnPick, plan:jnPick,
 axes:{each:{each:jnMoved(10)}}, addr:{each:jnMoved(10)},
 gates:{each:{each:jnMoved(1e6)}}, work:{each:jnWork}, meter:jnMeter,
 story:{kids:{entries:jnList({id:jnBy('t'), sort:jnWhen('t'), gone:true,
  /* a story is its stamp. Two tabs that kept two at one moment wrote two */
  two:function(a,b){return a.text===b.text;},
  row:{kids:{asked:jnList({id:function(r){return r.k+'|'+r.seat;}}),
   verdicts:jnList({id:jnBy('seat')}), placed:jnList({id:jnBy('seat')}),
   bands:jnPick, behave:jnPick, moved:jnPick, reread:jnPick}}})}},
 rituals:jnList({id:function(r){return ladderRitKey(r);}, row:jnRitual, sort:jnWhen('t')}),
 /* shown in either place is shown, and an answer in either stands */
 secrets:jnList({id:jnBy('id'), sort:jnWhen('t'), row:function(x,y){return y.a&&!x.a?y:x.a&&!y.a?x:String(y.w||'')>String(x.w||'')?y:x;}}),
 painmap:jnList({id:jnBy('id'), sort:jnWhen('t'), gone:true}),
 history:jnList({id:jnBy('t'), sort:jnWhen('t'), two:jnSame}),
 timeline:jnList({id:jnBy('w'), at:jnBy('t'), sort:jnBy('w')}),
 intake:{kids:{done:jnSet(), rounds:jnPlaces,
  reads:jnList({id:function(r){return [r.item,r.lens,r.round,r.at,r.via].join('|');}, row:{}, grow:true, sort:jnWhen('at')})}},
 avatar:{kids:{pairs:jnList({id:jnBy('id')}), tags:{each:{kids:{add:jnSet(), off:jnSet()}}}}},
 /* what CQ may remember: taken out in one tab is out, and a no in either is a no */
 memory:{kids:{kept:jnList({id:jnBy('id'), at:jnBy('t'), gone:true}), no:jnSet()}},
 purpose:{kids:{soul:jnPlaces, ego:jnPlaces, sides:{each:jnSet()}}},
 trace:{kids:{nodes:jnList({id:function(r){return r.type+'|'+r.id;}}),
  edges:jnList({id:function(r){return r.from+'|'+r.edge+'|'+r.to;}})}},
 summaries:{kids:{days:jnList({id:jnBy('id'), sort:jnBy('d'), grow:true,
  /* a sealed day is never replaced: of two, the one sealed first */
  row:function(x,y){return (jnMs(x.t)||0)<=(jnMs(y.t)||0)?x:y;}}), events:jnLog(jnAims)}},
 journey:{kids:{walk:function(x,y,z,c){return jnPick(x,y,z,c,jnBy('at'));}, gift:jnPick, log:jnLog()}},
 relhit:{kids:{log:jnLog(jnHits)}},
 practice:{kids:{goals:jnIded, behavior_objectives:jnIded, protocol_steps:jnIded, rituals:jnIded,
  practice_events:jnIded, evidence:jnIded, outcomes:jnIded,
  protocols:jnList({id:function(r){return r.id+'@'+r.version;}, at:jnBy('updated_at')}),
  log:jnLog(), chal:jnChal, quests:jnQuests,
  plans:jnList({id:jnBy('id'), row:{kids:{ex:jnSet(true)}}}),
  sched:jnList({id:jnBy('id'), row:{kids:{ex:jnSet(true), ans:jnList({id:jnBy('d')})}}})}},
 achieve:{kids:{hi:function(x,y){return x===undefined&&y===undefined?undefined:Math.max(x||0,y||0);},
  /* a receipt both sides wrote is one receipt, and the dated one says more */
  marks:jnList({id:jnBy('k'), grow:true, row:function(x,y){return y.at===null&&x.at!==null?x:y;}}),
  /* and the later press on a challenge stands, by its own stamp: an older on
     used to beat a newer paused because it came in second */
  enrol:jnList({id:jnBy('id'), at:jnBy('t')})}},
 progress:{kids:{credits:jnList({id:jnBy('id'), grow:true, row:function(x,y){return y;}})}}}};
/* WHERE TWO JOINED FIELDS HAVE TO AGREE WITH EACH OTHER, the same agreements
   validateProfile holds them to. Nothing a person wrote is dropped here. */
function jnAgree(p){
 if(p.story&&!p.story.draft)delete p.story.draftVerdicts;
 if(p.work&&p.meter&&Array.isArray(p.meter.unique)){
  var at={}; p.meter.unique.forEach(function(k){var n=BY[+String(k).split(':')[0]]; if(n&&n.b)at[n.b]=(at[n.b]||0)+1;});
  /* one line opened in both tabs is one line, and was counted in each */
  SI.forEach(function(l){var w=p.work[l.nm]; if(w&&w.n>(at[l.b]||0))p.work[l.nm]={n:at[l.b]||0, on:w.on};});}
 if(p.avatar&&p.avatar.load0&&Array.isArray(p.avatar.pairs))Object.keys(p.avatar.load0).forEach(function(k){
  if(!p.avatar.pairs.some(function(q){return q&&q.id===k;}))delete p.avatar.load0[k];});
 if(p.journey&&p.journey.gift&&typeof journeyGiftSync==='function')journeyGiftSync(p);
 return p;}
/* late is the side that wrote last, 'mine' or 'theirs', and is read off the
   two records' own stamps when the caller does not know better */
function recJoin(mine,theirs,base,late){
 var x=jnCopy(mine), y=jnCopy(theirs), z=jnObj(base)?jnCopy(base):undefined;
 if(!jnObj(x)||!jnObj(y))return x||y;
 var L=late||((jnMs(x.updated)||0)>(jnMs(y.updated)||0)?'mine':'theirs');
 return jnAgree(jnCopy(jnVal(x,y,z,JN_TREE,{base:!!z, late:L})));}

/* ---------------- into the record in hand ---------------- */
/* WRITTEN INTO THE RECORD, NEVER A NEW ONE IN ITS PLACE. Callers hold the
   record, its lists and the story they just pushed, so each object and each
   untouched row keeps its identity. Every object changed is noted in undo as
   it stood, and joinBack puts them back: a refused write must leave memory
   exactly as it was, or the next save would read the other tab's rows as
   rows this one took off. */
function joinInto(dst,src,undo){
 var note=function(o){undo.push({o:o, was:Array.isArray(o)?o.slice():Object.assign({},o)});};
 if(Array.isArray(dst)){
  if(jnSame(dst,src))return;
  note(dst);
  var free=dst.slice();
  var rows=src.map(function(r){
   if(!r||typeof r!=='object')return r;
   for(var i=0;i<free.length;i++)if(jnSame(free[i],r))return free.splice(i,1)[0];
   return r;});
  dst.length=0; rows.forEach(function(r){dst.push(r);});
  return;}
 var noted=false, own=function(){if(!noted){note(dst); noted=true;}};
 Object.keys(dst).forEach(function(k){if(src[k]===undefined&&dst[k]!==undefined){own(); delete dst[k];}});
 Object.keys(src).forEach(function(k){
  if(jnSame(dst[k],src[k]))return;
  if((jnObj(dst[k])&&jnObj(src[k]))||(Array.isArray(dst[k])&&Array.isArray(src[k])))joinInto(dst[k],src[k],undo);
  else{own(); dst[k]=src[k];}});}
function joinBack(undo){
 for(var i=undo.length-1;i>=0;i--){
  var o=undo[i].o, w=undo[i].was;
  if(Array.isArray(o)){o.length=0; w.forEach(function(r){o.push(r);});}
  else{Object.keys(o).forEach(function(k){delete o[k];}); Object.keys(w).forEach(function(k){o[k]=w[k];});}}}

/* THE STORE'S LIST, JOINED INTO THE LIST IN HAND. prior is the disk now and
   seen the disk as this tab last knew it. Answers {ok, moved, back} with
   back() to undo it, or {ok:false, why} having changed nothing: another tab's
   record this build cannot read, or two copies whose join would not load. A
   write over either would lose one of them, so the caller does not write.

   A record only the disk holds is one another tab made, and it is taken on.
   One this tab holds unchanged and the disk no longer does was deleted there
   and goes here too, unless it is the one open in front of the person. */
function storeJoin(prior,seen,late){
 var none={ok:true, moved:false, back:function(){}}, disk, base=[];
 try{ disk=JSON.parse(prior); }catch(e){ return {ok:false, why:'the saved copy does not parse'}; }
 if(!Array.isArray(disk))return {ok:false, why:'the saved copy is not a list of profiles'};
 try{ var b=JSON.parse(seen||'[]'); if(Array.isArray(b))base=b; }catch(e){}
 var by=function(l,id){for(var i=0;i<l.length;i++)if(l[i]&&l[i].id===id)return l[i]; return null;};
 var read=function(o){if(!o)return null; try{var v=validateProfile(o,{stored:true}); return v.ok?v.profile:null;}catch(e){return null;}};
 /* the working state is ahead of the record between saves (a slider, a run
    under way), and the join reloads it from the record, so it is put on the
    record first. The stamp is not a save's, so it is not moved. */
 var live=!!(CURP&&CURP.id&&S.rec===CURP.id&&PROFILES.indexOf(CURP)>=0), undo=[], jobs=[], why=null;
 var own=live&&by(disk,CURP.id)&&!jnSame(by(disk,CURP.id),by(base,CURP.id));
 if(own){var up=CURP.updated, sv=CURP.v; saveProfile(CURP); CURP.updated=up; CURP.v=sv;}
 var add=[], keep=[], drop=[];
 disk.forEach(function(q){
  var z=q&&by(base,q.id);
  /* every copy under the id: for a moment an account pull holds two, the one
     it brought and the one it is about to take out (profileSyncImport) */
  var held=q&&typeof q.id==='string'?PROFILES.filter(function(p){return p&&p.id===q.id;}):[];
  if(jnSame(q,z)||why)return;
  if(held.length){
   var t=read(q); if(!t){why='another tab saved this profile in a form this one cannot read'; return;}
   var zz=read(z), ans=function(r){return (r&&r.intake&&r.intake.answers)||{};};
   held.forEach(function(p){
    var n=recJoin(p,t,zz,late||'mine');
    /* a record that would not load is never the price of a join. One that
       would not have loaded before it is this tab's own business, as it was */
    if(!read(n)&&read(p)){why='the two copies of this profile do not fit together'; return;}
    if(!jnSame(n,p))jobs.push({p:p, n:n, laws:!jnSame(ans(p),ans(zz))&&!jnSame(ans(t),ans(zz))});});
   return;}
  if(z||base.some(function(r){return jnSame(r,q);})||STORE_KEPT.some(function(r){return jnSame(r,q);}))return;
  var a=read(q); if(a)add.push(a); else keep.push(q);});
 if(why)return {ok:false, why:why};
 if(live)PROFILES.forEach(function(p){
  if(p===CURP||!p||!p.id||by(disk,p.id))return;
  var z=by(base,p.id); if(z&&(jnSame(p,z)||jnSame(p,read(z))))drop.push(p);});
 if(!jobs.length&&!add.length&&!keep.length&&!drop.length)return none;
 jobs.forEach(function(j){joinInto(j.p,j.n,undo);});
 if(add.length||drop.length){
  undo.push({o:PROFILES, was:PROFILES.slice()});
  drop.forEach(function(p){PROFILES.splice(PROFILES.indexOf(p),1);}); add.forEach(function(p){PROFILES.push(p);});}
 if(keep.length){undo.push({o:STORE_KEPT, was:STORE_KEPT.slice()}); keep.forEach(function(q){STORE_KEPT.push(q);});}
 var mine=live?jobs.filter(function(j){return j.p===CURP;})[0]:null;
 if(mine){
  /* two tabs answered two questions of one law: the law is read off all of
     its answers, the same read the Intake makes on every open */
  if(mine.laws){
   undo.push({o:CURP.laws, was:Object.assign({},CURP.laws)}); undo.push({o:CURP.intake, was:Object.assign({},CURP.intake)});
   iqApply(CURP);}
  loadProfile(CURP);}
 return {ok:true, moved:true, back:function(){joinBack(undo); if(mine)loadProfile(CURP);}};}

/* ANOTHER TAB SAVED AND THIS ONE WAS TOLD (ui/twotabs.js). The same join, into
   memory and with nothing written, so the page in front of the person is not
   the old one until they happen to press save. Never while a worked example
   is in front of them, whose scratch record is not on the list. */
function storePull(wrote,over){
 if(!STORE_BOUND||!STORE_SEEN_SET)return {ok:true, moved:false};
 var now; try{ now=STORE.get(PKEY); }catch(e){ return {ok:false, why:'it could not be read'}; }
 if(now===STORE_SEEN)return storeHeal(wrote,over);
 if(now===null||now===undefined)return {ok:true, moved:false};
 var j=storeJoin(now,STORE_SEEN,'theirs');
 if(j.ok)storeSeen(now,true);
 return {ok:j.ok, moved:!!j.moved, why:j.why||null};}
/* A WRITE THIS TAB NEVER SAW, AND WROTE OVER. Two tabs can be two processes,
   and each reads its own copy of the store until word of the other's write
   reaches it. Measured on a loaded machine, 24 December: a save a moment after
   the other tab's read the old bytes, joined nothing, and the other tab's
   change was gone. The word still arrives (wrote), after the fact, so the join
   is made then and written. Only the tab whose bytes are on the disk does it,
   or two tabs would each add the same weight.

   STORE_PAST is what this tab has read and written since it last read another
   tab's bytes, first to last: any of them is behind both copies. The one the
   other tab wrote over is the closest when it is there to be named. */
var STORE_PAST=[];
function storeSeen(txt,theirs){
 if(theirs)STORE_PAST=[];
 STORE_PAST.push(txt); if(STORE_PAST.length>6)STORE_PAST.splice(1,1);
 STORE_SEEN=txt; STORE_SEEN_SET=true;}
function storeStamp(txt){
 try{ return Math.max.apply(null,JSON.parse(txt).map(function(p){return jnMs(p&&p.updated)||0;}).concat([0])); }catch(e){ return 0; }}
function storeHeal(wrote,over){
 var none={ok:true, moved:false};
 if(typeof wrote!=='string'||!STORE_PAST.length||STORE_PAST.indexOf(wrote)>=0)return none;
 /* word of a write that was already read inside a later one */
 if(storeStamp(wrote)<=storeStamp(STORE_PAST[0]))return none;
 var j=storeJoin(wrote,STORE_PAST.indexOf(over)>=0?over:STORE_PAST[0],'mine');
 if(!j.ok||!j.moved)return {ok:j.ok, moved:false, why:j.why||null};
 if(!pPersist()){j.back(); return {ok:false, moved:false, why:'it could not be written'};}
 /* both are behind what is on the disk now, so neither is heard again */
 storeSeen(wrote,true); storeSeen(STORE.get(PKEY));
 return {ok:true, moved:true};}
/* the host's seat, bound the way bindActs is: a save that brought another
   tab's work in says so, and the host redraws what it is showing */
var JOIN_HOST=null;
function bindJoin(fn){ JOIN_HOST=(typeof fn==='function')?fn:null; return !!JOIN_HOST; }
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 recJoin:recJoin, storeJoin:storeJoin, storePull:storePull, bindJoin:bindJoin,
 joinWhy:function(){return JOIN_WHY;}});
