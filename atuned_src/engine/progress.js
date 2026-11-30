/* ATUNED progress, host-free. Integration candidate 30 November 2026.
   Baseline: ATUNED-points-achievements-unlocks-TDD-v3.md. */
var PG_SCHEMA_V=1, PG_RULE=1, PG_CAP={credits:100000,marks:10000,seen:50};
/* Membership is the live registry, not a zero-based range. */
function pgAddress(id){return Number.isInteger(id)&&NODES.some(function(n){return n.i===id;});}
var PG_RATES=[null,{'ritual.day':5,'story.day':2,'address.first':5}];
var PG_EVENTS=['ritual.day','story.day','address.first','seat.first','reading','turn.closed','story.recorded','fetter.activation.confirmed','entity.hit.confirmed'];
var PG_INTROS=['i.saboteur','i.complex','i.hyper','i.super','i.mask','i.graph'];
var PG_QUARTERS=[
 {k:'discover',seat:'3rd Eye'}, {k:'play',seat:'Sacral'},
 {k:'flow',seat:'Root'}, {k:'embody',seat:'Heart'}, {k:'turn',seat:'Solar'}];
var PG_FAMILIES={
 told:'discover',kept:'discover',ten:'discover',fifty:'discover',named:'discover',
 first:'play',hour:'play',tracks:'play',week:'flow',month:'flow',
 season:'flow',back:'flow',nine:'embody',laws:'embody',
 stated:'embody',aimed:'embody',poled:'embody',seat:'embody',
 watched:'embody',ring:'turn',rings:'turn'};
var PG_MARKS=(typeof MARKS==='undefined'?[]:MARKS).map(function(m){
 var k=m.k==='turned'?'poled':m.k;
 var q=PG_FAMILIES[k], seat=PG_QUARTERS.filter(function(s){return s.k===q;})[0];
 return {k:k,q:q,b:seat?seat.seat:m.b,nm:m.nm,to:m.to||null,d:m.d,ic:m.ic,v:1,
  t:m.t,retired:false};
});
PG_MARKS.push(
 {k:'named',q:'discover',b:'3rd Eye',nm:'Every seat opened',to:'Open ground at every seat.',
  d:'Ground opened at all seven seats.',ic:'M12 3v18 M3 12h18',v:1,retired:false,
  t:function(c){return c.seats.length>=7;}},
 {k:'ring',q:'turn',b:'Solar',nm:'First turn',to:'Complete the circle once.',
  d:'You completed discover, play, flow and embody.',ic:'M12 3a9 9 0 109 9',v:1,retired:false,
  t:function(c){return c.turn.n>=1;}},
 {k:'rings',q:'turn',b:'Solar',nm:'Ten turns',to:'Complete ten circles.',
  d:'Ten full circles on the record.',ic:'M12 3a9 9 0 109 9',v:1,retired:false,
  t:function(c){return c.turn.n>=10;}}
);

/* Entity achievements use existing identity tables, never computed load. */
/* D4 named compositions are a separate identity from runtime pairs.
   The optional review surface uses existing non-diagnostic names only.
   Inferred registry filings keep their I flag, never become rulings.
   Clinical/contested names and rows without composition stay staged. */
function pgNamedHitAllowed(code){
 if(!/^X(?:0[1-9]|1[0-9]|2[0-3]|31|32)$/.test(code)||code==='X04'||code==='X06')return false;
 return typeof CODE_PARTS!=='undefined'&&CODE_PARTS.some(function(p){return p[0]===code&&p[1].length>0;});
}
function pgNamedHitDef(fam,nm){
 if(fam!=='ncx'&&fam!=='nhy')return null;
 var s=CODE_STRUCT.filter(function(x){return x[1]===nm;})[0];
 if(!s||!pgNamedHitAllowed(s[0])||(fam==='ncx')!==(s[2]==='complex'))return null;
 return {code:s[0],nm:s[1],family:fam==='ncx'?'complex':'hypercomplex',provenance:s[4],tier:fam==='ncx'?'cx':'hy'};
}
function pgNamedReleaseCandidates(r,ids){
 if(!r||!Array.isArray(r.sabs)||!Array.isArray(ids))return [];
 var reached=Object.create(null), by=Object.create(null);
 ids.forEach(function(i){if(pgAddress(i))reached[i]=1;});
 r.sabs.forEach(function(s){
  if(!s||s.over)return;
  var code=codeOfEntry({kind:'sab',nm:s.nm});
  if(!code||!code.ok||codeKind(code.code)!=='saboteur')return;
  var a=leaves(s).filter(function(n){return n&&pgAddress(n.i);});
  if(a.length)by[code.code]=(by[code.code]||[]).concat(a);
 });
 return structsFiring(Object.keys(by)).structures.filter(function(s){
  return pgNamedHitAllowed(s.code)&&s.sabs.every(function(k){return by[k]&&by[k].some(function(n){return reached[n.i];});});
 }).map(function(s){
  var seen=Object.create(null),a=[];
  s.sabs.forEach(function(k){by[k].forEach(function(n){if(!seen[n.i]){seen[n.i]=1;a.push(n);}});});
  return {code:s.code,fam:s.filed==='complex'?'ncx':'nhy',nm:s.nm,provenance:s.tag,
   reach:a.filter(function(n){return reached[n.i];}).length,of:a.length,b:patSeat({parts:a})};
 });
}

/* Registry-defined masks, not a new codeKind. Reuse the canonical alias
   and Character's MASKS_READ policy; a receipt is not a diagnosis or cure. */
function pgMaskCatalogue(){
 if(typeof MASKS==='undefined'||typeof MASKS_READ==='undefined')return [];
 return MASKS.map(function(m){
  var code=m.nm.toLowerCase(), visible=MASKS_READ.some(function(x){return x.nm===m.nm;});
  return {k:'entity:mask:'+code,code:code,nm:m.nm,family:'mask',tier:'mask',
   status:visible?'eligible_confirmed_hit':'staged_hidden',qualifier:'entity.hit.confirmed',
   b:m.b.length===1?m.b[0]:null,ic:m.ic,v:1,q:'embody',retired:false,to:null,
   d:'You marked a release as a hit for this mask.'};
 });
}
function pgMaskHitDef(label){
 if(typeof maskNamed!=='function')return null;
 var m=maskNamed(label);
 return m&&pgMaskCatalogue().filter(function(x){return x.nm===m.nm&&x.status==='eligible_confirmed_hit';})[0]||null;
}
/* PRE-write reading plus actually reached queue. Positive reading and a
   reached, carried somatic address qualify presentation, not a receipt. */
function pgMaskReleaseCandidates(r,ids){
 if(!r||!Array.isArray(r.maskRing)||!Array.isArray(r.carrying)||!Array.isArray(ids))return [];
 var reached=Object.create(null);ids.forEach(function(i){if(pgAddress(i)&&i<=108)reached[i]=1;});
 var carried=Object.create(null);r.carrying.forEach(function(n){
  if(n&&pgAddress(n.i)&&n.i<=108&&Number.isFinite(n.sq)&&n.sq>0)carried[n.i]=1;
 });
 return pgMaskCatalogue().filter(function(m){
  return m.status==='eligible_confirmed_hit'&&r.maskRing.some(function(x){return x&&x.nm===m.nm&&Number.isFinite(x.w)&&x.w>0;});
 }).map(function(m){
  var mask=maskNamed(m.nm),a=NODES.filter(function(n){return carried[n.i]&&mask.b.indexOf(n.b)>=0;});
  return {fam:'mask',code:m.code,nm:m.nm,b:m.b,ic:m.ic,reach:a.filter(function(n){return reached[n.i];}).length,of:a.length};
 }).filter(function(m){return m.reach>0;});
}
/* Possible fourth-rung identities, not observed readings. Actual compute()
   and the saved release control remain the source of awards. */
function pgSuperCatalogue(){
 if(typeof codeList!=='function'||typeof codeKind!=='function')return [];
 var codes=codeList('family').concat(codeList('pole')).sort(),rows=[];
 codes.forEach(function(a,i){codes.slice(i+1).forEach(function(b){
  var def=pgEntityCandidate(a+'/'+b);
  if(def)rows.push(Object.assign({},def,{composition:codeKind(a)==='pole'||codeKind(b)==='pole'?'includes_pole':'families'}));
 });});return rows;
}
function pgEntityCatalogue(includeDerived){
 var rows=[];
 NODES.forEach(function(n){if(n.i>=1&&n.i<=108&&n.c)rows.push({k:'entity:fetter:'+n.i,
  code:String(n.i),family:'fetter',nm:n.k,b:n.b,status:'eligible_confirmed_action',
  qualifier:'fetter.activation.confirmed',v:1,ic:'M12 3a9 9 0 100 18 9 9 0 100-18 M12 7v10 M7 12h10',
  d:'You confirmed this address in your own record.',to:null,q:'discover',retired:false});});
 if(typeof SABDEF!=='undefined')Object.keys(SABDEF).forEach(function(k){var s=SABDEF[k];
  rows.push({k:'entity:saboteur:'+s.c,code:s.c,nm:k,family:'saboteur',status:'eligible_confirmed_hit',qualifier:'entity.hit.confirmed',v:1,tier:'sab'});});
 if(typeof CODE_STRUCT!=='undefined')CODE_STRUCT.forEach(function(s){
  var family=s[2]==='complex'?'complex':'hypercomplex',eligible=pgNamedHitAllowed(s[0]);
  rows.push({k:'entity:'+family+':'+s[0],code:s[0],nm:s[1],family:family,provenance:s[4],
   status:eligible?'eligible_confirmed_hit':s[4]==='R'?'staged_lifecycle':'staged_review',qualifier:eligible?'entity.hit.confirmed':'entity.work.completed',v:1,tier:family==='complex'?'cx':'hy'});});
 if(typeof CODE_FAMILY!=='undefined')CODE_FAMILY.forEach(function(s){
  rows.push({k:'entity:hypercomplex:'+s[0],code:s[0],nm:s[1],family:'hypercomplex',
   status:'eligible_confirmed_hit',qualifier:'entity.hit.confirmed',v:1,tier:'hy'});});
 return rows.concat(pgMaskCatalogue(),includeDerived===false?[]:pgSuperCatalogue());
}
/* Named registry coverage is an audit, not a personal reading. D4 keeps
   named structures distinct from runtime pairs. A supported composition can
   be reviewed by the owning surface; missing parts never become invented. */
function pgNamedStructureCoverage(){
 if(typeof structPartsOf!=='function')return [];
 return pgEntityCatalogue(false).filter(function(m){return /^X[0-9]+$/.test(m.code);}).map(function(m){
  var p=structPartsOf(m.code);
  return {code:m.code,family:m.family,provenance:m.provenance,
   state:p&&p.ok?'composition_available':'composition_missing',
   parts:p&&p.ok?p.parts.slice():[],award:pgNamedHitAllowed(m.code)?'explicit_named_hit':'awaiting_explicit_surface_action'};
 });
}
function pgNamedStructureCandidates(sabs){
 if(typeof structsFiring!=='function')return [];
 var r=structsFiring(sabs), known=pgNamedStructureCoverage();
 return r.structures.map(function(x){return known.filter(function(k){return k.code===x.code;})[0];}).filter(Boolean);
}
function pgEntityCandidate(code){
 if(typeof codeKind!=='function'||typeof codeName!=='function')return null;
 var kind=codeKind(code), family=kind==='pair'?'complex':kind==='family-pair'?'supercomplex':kind==='cluster'?'saboteur':null;
 if(!family)return null;
 return {k:'entity:'+family+':'+code,code:code,nm:codeName(code),family:family,
  status:'eligible_confirmed_hit',provenance:'runtime_derived',qualifier:'entity.hit.confirmed',v:1,tier:family==='complex'?'cx':family==='supercomplex'?'sup':'sab'};
}
function pgMarkDef(k){
 var base=PG_MARKS.filter(function(m){return m.k===k;})[0];if(base)return base;
 if(typeof k!=='string'||k.indexOf('entity:')!==0||k.length>160)return null;
 var d=pgEntityCatalogue(false).filter(function(m){return m.k===k&&m.status.indexOf('eligible_')===0;})[0];
 if(!d){var parts=k.split(':');if(parts.length!==3)return null;d=pgEntityCandidate(parts[2]);if(!d||d.k!==k)return null;}
 if(d.family==='fetter'||d.family==='mask')return d;
 var seat=null;
 if(d.family==='hypercomplex'&&typeof HCX_LIB!=='undefined'){var h=HCX_LIB.filter(function(x){return x.nm===d.nm;})[0];seat=h&&h.b;}
 if(d.family==='saboteur'&&typeof SAB_LIB!=='undefined'){var s=SAB_LIB.filter(function(x){return String(x.nm).toLowerCase()===String(d.nm).toLowerCase();})[0];seat=s&&s.b;}
 var name=typeof codeName==='function'?codeName(d.code):null;
 var glyph={saboteur:'M12 4l8 8-8 8-8-8z M8 12h8',complex:'M8 5l7 7-7 7-7-7z M16 5l7 7-7 7-7-7z',hypercomplex:'M12 3l9 5v8l-9 5-9-5V8z M3 8l9 5 9-5 M12 13v8',supercomplex:'M12 2l10 10-10 10L2 12z M12 7l5 5-5 5-5-5z'};
 return Object.assign({},d,{nm:name||d.nm,b:seat||null,ic:glyph[d.family]||'M12 4v16 M4 12h16',
  d:'You marked a release as a hit for this pattern.',q:'embody',to:null,retired:false});
}
function pgFetterEvents(p,now){
 var out=[];
 ((p&&p.story&&p.story.entries)||[]).forEach(function(e){
  if(!e||typeof e.t!=='string'||pgMs(e.t)===null||pgMs(e.t)>pgNow(now)||!pgSoon(e.t,now)||!e.ob||!Array.isArray(e.ob.yes))return;
  if(typeof storyDeclinedSeats!=='function'||typeof B2K==='undefined')return;
  var declined=storyDeclinedSeats(e.verdicts), no=Array.isArray(e.ob.no)?e.ob.no:[];
  e.ob.yes.forEach(function(id){
   if(typeof id!=='number'||no.indexOf(id)>=0||!pgAddress(id)||id>108)return;
   var node=NODES.filter(function(n){return n.i===id;})[0];
   if(!node.c||declined[B2K[node.b]])return;
   out.push({id:'activation:'+id+':'+e.t,type:'fetter.activation.confirmed',at:e.t,
    day:pracDay(e.t),src:'story.confirmation',ref:String(id),provenance:'user_confirmed'});
  });
 });
 return pgUniqueSorted(out);
}


/* The existing release-hit ledger is the authority. A reach, execution,
   held or rejected item is not a confirmed act. Replay the validated log
   and keep only the latest confirmed decision per session and pattern. */
function pgHitEvents(p,now){
 if(!p||!p.relhit||typeof relHitValidate!=='function'||typeof codeOfEntry!=='function')return [];
 var errs=[], bag=relHitValidate(errs,p.relhit,'relhit',{stored:true});
 if(errs.length)return [];
 var sessions=Object.create(null), confirmed=Object.create(null);
 bag.log.forEach(function(x){
  if(pgMs(x.at)===null||pgMs(x.at)>pgNow(now)||!pgSoon(x.at,now))return;
  if(x.kind==='execute'){sessions[x.sid]={at:x.at,pats:x.pats};return;}
  var session=sessions[x.sid], item=session&&session.pats.filter(function(a){return a.id===x.pat;})[0];
  if(!item||pgMs(x.at)<pgMs(session.at))return;
  var key=x.sid+'|'+x.pat;
  if(x.to!=='confirmed'||x.cmd!=='hit'){delete confirmed[key];return;}
  var fam=x.pat.split(':')[0], kind={sab:'saboteur',cx:'complex',hy:'hypercomplex',sup:'supercomplex',ncx:'complex',nhy:'hypercomplex',mask:'mask'}[fam];
  if(!kind||typeof relHitPat!=='function'||relHitPat(fam,item.nm)!==item.id)return;
  var named=fam==='ncx'||fam==='nhy', mask=fam==='mask';
  if(mask&&x.mode!=='control')return;
  var identity=mask?pgMaskHitDef(item.nm):named?pgNamedHitDef(fam,item.nm):codeOfEntry({kind:fam,nm:item.nm});
  if(!identity||(!named&&!mask&&!identity.ok))return;
  var mark='entity:'+kind+':'+identity.code;
  if(!pgMarkDef(mark))return;
  confirmed[key]={id:'relhit:'+x.ev,type:'entity.hit.confirmed',at:x.at,day:pracDay(x.at),
   src:'relhit',ref:mark,provenance:'user_confirmed'};
 });
 return pgUniqueSorted(Object.keys(confirmed).map(function(k){return confirmed[k];}));
}

function progressBlank(){return {v:PG_SCHEMA_V,credits:[],marks:[],seen:[]};}
function pgMs(x){var v=Date.parse(x);return isFinite(v)?v:null;}
function pgNow(now){return typeof now==='number'?now:Date.parse(now);}
function pgSoon(stamp,now){var d=pracDay(stamp),today=pracDay(now);return d!==null&&today!==null&&d<=today+1;}
function pgFirstDate(a,b){return !a||pgMs(b)<pgMs(a)?b:a;}
function pgUniqueSorted(rows){var by=Object.create(null);
 rows.forEach(function(x){if(!by[x.id]||pgMs(x.at)<pgMs(by[x.id].at))by[x.id]=x;});
 return Object.keys(by).map(function(k){return by[k];}).sort(function(a,b){return pgMs(a.at)-pgMs(b.at)||(a.id<b.id?-1:a.id>b.id?1:0);});}
function turnRead(p,now){
 var rows=[],limit=pgNow(now)+86400000, qs=['discover','play','flow','embody'];
 function put(q,t,id){var ms=pgMs(t);if(ms!==null&&ms<=limit)rows.push({q:q,ms:ms,id:id});}
 ((p&&p.story&&p.story.entries)||[]).forEach(function(x,i){put('discover',x.t,'story:'+i);});
 ((p&&p.rituals)||[]).forEach(function(x,i){
  put('play',x.t,'ritual:'+i);
  if(x.done!==false)put('flow',(typeof x.done==='string'?x.done:x.t),'done:'+i);
 });
 ((p&&p.history)||[]).forEach(function(x,i){put('embody',x.t,'reading:'+i);});
 rows.sort(function(a,b){return a.ms-b.ms||(a.id<b.id?-1:a.id>b.id?1:0);});
 var touched={}, turns=[];
 rows.forEach(function(r){touched[r.q]=r.ms;
  if(qs.every(function(q){return touched[q]!==undefined;})){turns.push(r.ms);touched={};}});
 return {n:turns.length,turns:turns,last:turns.length?turns[turns.length-1]:null,
  lit:qs.filter(function(q){return touched[q]!==undefined;}),
  open:qs.filter(function(q){return touched[q]===undefined;})};
}
function progressEvents(p,now){
 var out=[],rit={},story={};
 ((p&&p.rituals)||[]).forEach(function(x){
  if(!x||x.done===false||!pgSoon(x.t,now))return;
  var day=pracDay(x.t);rit[day]=pgFirstDate(rit[day],x.t);});
 Object.keys(rit).forEach(function(k){out.push({id:'rd:'+k,type:'ritual.day',at:rit[k],
   day:+k,src:'rituals',ref:String(k)});});
 ((p&&p.story&&p.story.entries)||[]).forEach(function(x){
  if(!x||!pgSoon(x.t,now))return;
  var d=pracDay(x.t);out.push({id:'story:'+d,type:'story.recorded',at:x.t,day:d,src:'story',ref:String(d)});
  if(!(x.imprints>=1))return;
  var day=pracDay(x.t);story[day]=pgFirstDate(story[day],x.t);});
 Object.keys(story).forEach(function(k){out.push({id:'sd:'+k,type:'story.day',at:story[k],
   day:+k,src:'story',ref:String(k)});});
 ((p&&p.meter&&p.meter.firsts)||[]).forEach(function(x){
  if(!x||!pgSoon(x.t,now))return;
  var m=/^addr:(\d+)$/.exec(x.k||'');
  if(m&&pgAddress(+m[1])&&String(+m[1])===m[1])out.push({id:'ad:'+(+m[1]),
   type:'address.first',at:x.t,day:pracDay(x.t),src:'firsts',ref:x.k});
  if(/^seat:[^:]+$/.test(x.k||''))out.push({id:'st:'+x.k.slice(5),
   type:'seat.first',at:x.t,day:pracDay(x.t),src:'firsts',ref:x.k});});
 ((p&&p.history)||[]).forEach(function(x,i){
  if(x&&pgSoon(x.t,now))out.push({id:'rg:'+new Date(pgMs(x.t)).toISOString(),type:'reading',
   at:x.t,day:pracDay(x.t),src:'history',ref:new Date(pgMs(x.t)).toISOString()});});
 turnRead(p,now).turns.forEach(function(ms,i){var at=new Date(ms).toISOString();
  out.push({id:'tn:'+(i+1),type:'turn.closed',at:at,
   day:pracDay(at),src:'turn',ref:String(i+1)});});
 return pgUniqueSorted(out.concat(pgFetterEvents(p,now),pgHitEvents(p,now)));
}
function pgContext(p,now){
 var ev=progressEvents(p,now), seats={}, addrs={}, stories={}, done={};
 ev.forEach(function(e){
  if(e.type==='seat.first')seats[e.id.slice(3)]=1;
  if(e.type==='address.first')addrs[e.id.slice(3)]=1;
  if(e.type==='ritual.day')done[e.day]=1;});
 ((p&&p.story&&p.story.entries)||[]).forEach(function(e){
  if(e&&pgSoon(e.t,now))stories[pracDay(e.t)]=1;});
 return {p:p,now:now,events:ev,ledger:ledgerRead(p,now),streak:streakRead(p,now),
  turn:turnRead(p,now),seats:Object.keys(seats),addrs:Object.keys(addrs),
  storyDays:Object.keys(stories).length,ritualDays:Object.keys(done).length};}
function pgMarkTrue(m,c){
 if(m.k==='named'||m.k==='ring'||m.k==='rings')return !!m.t(c);
 if(m.k==='told')return ((c.p&&c.p.story&&c.p.story.entries)||[]).some(function(e){return e&&pgSoon(e.t,c.now);});
 if(m.k==='kept')return c.storyDays>=10;
 if(m.k==='ten')return c.addrs.length>=10;
 if(m.k==='fifty')return c.addrs.length>=50;
 if(m.k==='first')return c.ledger.done>=1;
 if(m.k==='week')return c.streak.days>=7;
 if(m.k==='month')return c.streak.days>=30;
 if(m.k==='season')return c.streak.days>=90;
 if(m.k==='watched')return c.events.filter(function(e){return e.type==='reading';}).length>=10;
 try{return !!m.t(c.ledger,c.streak,c.p);}catch(e){return false;}
}
function pgProof(m,c){
 var E=c.events, filter=function(t){return E.filter(function(e){return e.type===t;});},
  rows=[],cut=null;
 if(m.k==='first'||m.k==='week'||m.k==='month'||m.k==='season'){
  rows=filter('ritual.day');cut={first:1,week:7,month:30,season:90}[m.k];}
 else if(m.k==='ten'||m.k==='fifty'){rows=filter('address.first');cut=m.k==='ten'?10:50;}
 else if(m.k==='named'){rows=filter('seat.first');cut=7;}
 else if(m.k==='watched'){rows=filter('reading');cut=10;}
 else if(m.k==='ring'||m.k==='rings'){rows=filter('turn.closed');cut=m.k==='ring'?1:10;}
 else if(m.k==='kept'||m.k==='told'){
  var dates={};((c.p&&c.p.story&&c.p.story.entries)||[]).forEach(function(x){
   if(x&&pgSoon(x.t,c.now)){var day=pracDay(x.t);dates[day]=pgFirstDate(dates[day],x.t);}});
  rows=Object.keys(dates).map(function(k){return {id:'story:'+k,at:dates[k]};})
   .sort(function(a,b){return pgMs(a.at)-pgMs(b.at);});
  cut=m.k==='told'?1:10;
 }else if(m.k==='hour'){
  var d=((c.p&&c.p.rituals)||[]).filter(function(x){return x&&x.done!==false&&pgSoon(x.t,c.now);})
   .sort(function(a,b){return pgMs(a.t)-pgMs(b.t);}),minutes=0;
  for(var i=0;i<d.length;i++){minutes+=(+d[i].min||0);if(minutes>=60){return {at:d[i].t,ev:filter('ritual.day').map(function(e){return e.id;})};}}
 }
 if(cut!==null&&rows.length>=cut)return {at:rows[cut-1].at,
  ev:rows.slice(0,cut).map(function(e){return e.id;})};
 return {at:null,ev:['state:'+m.k]};
}
function markTest(p,now){var c=pgContext(p,now),out=[];
 PG_MARKS.forEach(function(m){if(!m.retired&&pgMarkTrue(m,c)){
  var proof=pgProof(m,c);out.push({k:m.k,ev:proof.ev,at:proof.at});}});
 var first=Object.create(null);c.events.forEach(function(e){
  var k=e.type==='fetter.activation.confirmed'?'entity:fetter:'+e.ref:e.type==='entity.hit.confirmed'?e.ref:null;
  if(!k||first[k])return;first[k]=true;if(pgMarkDef(k))out.push({k:k,ev:[e.id],at:e.at});});
 return out;}
function pointsRead(p){var cr=((p&&p.progress&&p.progress.credits)||[]),by={};
 var n=0;cr.forEach(function(x){n+=x.n;var t=pgType(x.id);by[t]=(by[t]||0)+x.n;});
 return {n:n,credits:cr.length,byType:by};}
function pgType(id){if(/^rd:/.test(id))return 'ritual.day';
 if(/^sd:/.test(id))return 'story.day';if(/^ad:/.test(id))return 'address.first';return null;}
function progressSettle(p,now){
 var old=(p&&p.progress)||progressBlank(),have={},got={},add={credits:[],marks:[],seen:[]};
 (old.credits||[]).forEach(function(x){have[x.id]=1;});
 progressEvents(p,now).forEach(function(e){var n=PG_RATES[PG_RULE][e.type];
  if(n&&!have[e.id]){add.credits.push({id:e.id,n:n,r:PG_RULE,at:e.at});have[e.id]=1;}});
 (old.marks||[]).forEach(function(x){got[x.k]=1;});
 markTest(p,now).forEach(function(x){if(!got[x.k]){
  var def=pgMarkDef(x.k);
  if(def){
   /* A fresh state mark has a real grant moment. Older unbagged profiles
      cannot reconstruct when the state first crossed, so backfill stays undated. */
   var at=x.at; // A state-only crossing date is not recoverable from this record.
   add.marks.push({k:x.k,at:at,v:def.v,ev:x.ev});}
  got[x.k]=1;}});
 return add;
}
function pgValidId(id){if(typeof id!=='string')return false;
 var m=/^(rd|sd):(-?\d+)$/.exec(id);
 if(m)return /^(?:0|[1-9][0-9]*|-[1-9][0-9]*)$/.test(m[2]);
 m=/^ad:(\d+)$/.exec(id);return !!m&&(pgAddress(+m[1])&&String(+m[1])===m[1]);}
function progressValidate(errs,o,path){
 path=path||'progress';
 if(o===undefined||o===null)return progressBlank();
 var blank=progressBlank();
 if(!o||typeof o!=='object'||Array.isArray(o)){errs.push(path+' is not an object');return blank;}
 Object.keys(o).forEach(function(k){if(['points','balance','total','level','userId','user_id'].indexOf(k)>=0)
  errs.push(path+'.'+k+' is not held by this product');
  else if(['v','credits','marks','seen'].indexOf(k)<0)errs.push(path+' may not carry '+k);});
 if(!Number.isInteger(o.v)||o.v<1||o.v>PG_SCHEMA_V)errs.push(path+'.v is not a supported version');
 function list(k,cap){if(!Array.isArray(o[k])){errs.push(path+'.'+k+' is not a list');return [];}
  if(o[k].length>cap)errs.push(path+'.'+k+' holds '+o[k].length+' entries, cap '+cap);return o[k];}
 var cs=Object.create(null),ms=Object.create(null),ss=Object.create(null);
 list('credits',PG_CAP.credits).forEach(function(x,i){
  var at=path+'.credits['+i+']';
  if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(at+' is not an object');return;}
  Object.keys(x).forEach(function(k){if(['id','n','r','at'].indexOf(k)<0)errs.push(at+' may not carry '+k);});
  if(!pgValidId(x.id))errs.push(at+'.id is not a credited event id');
  if(cs[x.id])errs.push(at+'.id is repeated: '+x.id);cs[x.id]=1;
  if(!Number.isInteger(x.r)||x.r<1)errs.push(at+'.r is not a rule version');
  if(!Number.isInteger(x.n)||x.n<0||x.n>100000)errs.push(at+'.n is not a point amount');
  var type=pgType(x.id),rate=PG_RATES[x.r]&&PG_RATES[x.r][type];
  if(PG_RATES[x.r]&&x.n!==rate)errs.push(at+'.n does not match the published rate');
  if(pgMs(x.at)===null)errs.push(at+'.at is not a date');
  blank.credits.push({id:x.id,n:x.n,r:x.r,at:x.at});});
 list('marks',PG_CAP.marks).forEach(function(x,i){
  var at=path+'.marks['+i+']';
  if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(at+' is not an object');return;}
  Object.keys(x).forEach(function(k){if(['k','at','v','ev'].indexOf(k)<0)errs.push(at+' may not carry '+k);});
  if(!pgMarkDef(x.k))errs.push(at+'.k is not a mark: '+x.k);
  if(ms[x.k])errs.push(at+'.k is repeated: '+x.k);ms[x.k]=1;
  if(x.at!==null&&pgMs(x.at)===null)errs.push(at+'.at is not a date');
  if(!Number.isInteger(x.v)||x.v<1)errs.push(at+'.v is not a rule version');
  if(!Array.isArray(x.ev)||x.ev.some(function(s){return typeof s!=='string'||s.length>256;}))
   errs.push(at+'.ev is not a list of evidence ids');
  blank.marks.push({k:x.k,at:x.at,v:x.v,ev:x.ev});});
 list('seen',PG_CAP.seen).forEach(function(x,i){
  var at=path+'.seen['+i+']';
  if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(at+' is not an object');return;}
  Object.keys(x).forEach(function(k){if(['k','at'].indexOf(k)<0)errs.push(at+' may not carry '+k);});
  if(PG_INTROS.indexOf(x.k)<0)errs.push(at+'.k is not an introduction');
  if(ss[x.k])errs.push(at+'.k is repeated: '+x.k);ss[x.k]=1;
  if(pgMs(x.at)===null)errs.push(at+'.at is not a date');
  blank.seen.push({k:x.k,at:x.at});});
 return blank;
}
function progressApply(p,add){
 var old=(p&&p.progress)||progressBlank(),a=add||{},errs=[];
 Object.keys(a).forEach(function(k){if(['credits','marks','seen'].indexOf(k)<0)
  errs.push('progress addition may not carry '+k);});
 ['credits','marks','seen'].forEach(function(k){if(a[k]!==undefined&&!Array.isArray(a[k]))errs.push('progress addition '+k+' is not a list');});
 var checked=progressValidate(errs,old,'progress');
 if(errs.length)return {ok:false,errs:errs};
 var fresh=progressBlank();
 fresh.credits=checked.credits.concat(a.credits||[]);
 fresh.marks=checked.marks.concat(a.marks||[]);
 fresh.seen=checked.seen.concat(a.seen||[]);
 var v=progressValidate(errs,fresh,'progress');
 return errs.length?{ok:false,errs:errs}:{ok:true,progress:v};
}
function progressIntroReady(p,flags){
 flags=flags||{};if(!p||flags.care||flags.sample)return [];
 var have={};(((p&&p.progress&&p.progress.seen)||[])).forEach(function(x){have[x.k]=1;});
 var res=[];
 [['i.saboteur','saboteur'],['i.complex','complex'],['i.hyper','hyper'],['i.super','supercomplex'],['i.mask','mask']]
  .forEach(function(x){if(!have[x[0]]&&flags.allowed&&flags.allowed[x[1]]
    &&flags.present&&flags.present[x[1]])res.push(x[0]);});
 if(!have['i.graph']&&flags.graphReady===true)res.push('i.graph');
 return res;
}
function progressShowIntro(p,k,now,flags){
 if(!Number.isFinite(pgNow(now)))return {ok:false,errs:['introduction requires a valid moment']};
 if(progressIntroReady(p,flags).indexOf(k)<0)return {ok:false,errs:['introduction not eligible or already shown']};
 return progressApply(p,{credits:[],marks:[],seen:[{k:k,at:new Date(pgNow(now)).toISOString()}]});
}
function progressRead(p,now){
 var saved=(p&&p.progress)||progressBlank(),got={};saved.marks.forEach(function(x){got[x.k]=1;});
 var ctx=pgContext(p,now),trueNow=markTest(p,now),left=[],by={},defs={};
 PG_MARKS.forEach(function(m){defs[m.k]=m;if(!got[m.k]&&!m.retired&&m.to)left.push(m);});
 saved.marks.forEach(function(x){var def=pgMarkDef(x.k);if(def){defs[x.k]=def;by[def.q]=(by[def.q]||0)+1;}});
 var next=null,best=-1;
 left.forEach(function(m){var n=by[m.q]||0;if(n>best){best=n;next=m;}});
 var odd=saved.credits.filter(function(c){return c.r>=PG_RATES.length||
  pgMs(c.at)>pgNow(now)+86400000;});
 return {points:pointsRead(p),marks:saved.marks.map(function(x){return {receipt:x,def:defs[x.k]||null};}),
  trueNow:trueNow,next:next,streak:ctx.streak,ledger:ctx.ledger,turn:ctx.turn,odd:odd};
}
function progressWhy(p,id,now){
 var b=(p&&p.progress)||progressBlank(),
  cr=b.credits.filter(function(x){return x.id===id;})[0],
  mk=b.marks.filter(function(x){return x.k===id;})[0];
 if(!cr&&!mk)return {kind:null,rows:[]};
 var events=progressEvents(p,now),have={};
 events.forEach(function(x){have[x.id]=x;});
 markTest(p,now).forEach(function(x){if(x.ev.indexOf('state:'+x.k)>=0)have['state:'+x.k]={at:null};});
 var ids=cr?[cr.id]:(mk.ev||[]);
 return {kind:cr?'credit':'mark',rows:ids.map(function(k){
  var hit=have[k],legacy=/^rg:\d+:(.+)$/.exec(k);
  if(!hit&&legacy&&pgMs(legacy[1])!==null)hit=have['rg:'+new Date(pgMs(legacy[1])).toISOString()];
  return {id:k,status:hit?'present':'removed',at:hit?hit.at:null};}),
  receipt:cr||mk};
}

/* Bounded evidence projection. A page is a read, not a payment or a
   coherence graph. Current evidence is indexed once for the entire page. */
function progressCreditPage(p,now,offset,limit){
 var cr=((p&&p.progress&&p.progress.credits)||[]).slice().sort(function(a,b){
  return pgMs(b.at)-pgMs(a.at)||(a.id<b.id?-1:a.id>b.id?1:0);});
 var have=Object.create(null);progressEvents(p,now).forEach(function(x){have[x.id]=1;});
 offset=Number.isInteger(offset)?Math.max(0,offset):0;
 limit=Number.isInteger(limit)?Math.min(50,Math.max(1,limit)):20;
 offset=Math.min(offset,Math.max(0,Math.floor((cr.length-1)/limit)*limit));
 return {total:cr.length,offset:offset,limit:limit,rows:cr.slice(offset,offset+limit).map(function(x){
  return {id:x.id,n:x.n,at:x.at,type:pgType(x.id),status:have[x.id]?'present':'removed',
   ahead:pgMs(x.at)>pgNow(now)+86400000,rule:x.r};})};
}

function progressExample(i,now){
 var p={rituals:[],story:{entries:[]},meter:{unique:[],firsts:[]},history:[],
  axes:{},intake:{},purpose:{},progress:progressBlank()},cadence=[1,2,3,4,7][((i%5)+5)%5];
 var ms=pgNow(now),base=new Date(ms);
 for(var d=30;d>=0;d-=cadence){
  var t=new Date(base.getTime()-d*86400000).toISOString();
  p.rituals.push({t:t,done:t,min:10,steps:[]});
  p.story.entries.push({t:t,imprints:1,text:'Example'});}
 var applied=progressApply(p,progressSettle(p,now));if(applied.ok)p.progress=applied.progress;
 return progressRead(p,now);
}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 PG_SCHEMA_V:PG_SCHEMA_V,PG_RULE:PG_RULE,PG_CAP:PG_CAP,PG_RATES:PG_RATES,
 PG_EVENTS:PG_EVENTS,PG_INTROS:PG_INTROS,PG_MARKS:PG_MARKS,
 progressBlank:progressBlank,progressEvents:progressEvents,pointsRead:pointsRead,
 markTest:markTest,turnRead:turnRead,progressSettle:progressSettle,
 progressApply:progressApply,progressValidate:progressValidate,
 progressRead:progressRead,progressWhy:progressWhy,progressCreditPage:progressCreditPage,progressIntroReady:progressIntroReady,
 progressShowIntro:progressShowIntro,progressExample:progressExample,
 pgEntityCatalogue:pgEntityCatalogue,pgEntityCandidate:pgEntityCandidate,pgFetterEvents:pgFetterEvents,pgHitEvents:pgHitEvents,pgNamedStructureCoverage:pgNamedStructureCoverage,pgNamedStructureCandidates:pgNamedStructureCandidates,pgNamedHitDef:pgNamedHitDef,pgNamedReleaseCandidates:pgNamedReleaseCandidates,
 pgMaskCatalogue:pgMaskCatalogue,pgMaskHitDef:pgMaskHitDef,pgMaskReleaseCandidates:pgMaskReleaseCandidates,pgSuperCatalogue:pgSuperCatalogue});
