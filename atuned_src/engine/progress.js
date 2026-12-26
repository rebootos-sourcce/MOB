/* ============================================================
   POINTS. How many for what, decided 6 December by the game design seat on
   the owner's delegation: "figure out how to assign points. It's something
   that's simple and easy, because our system is simple and easy." He asked
   for it not to come back to him as a choice, so this is the team's pick,
   flagged on the board, and his to correct whenever he wants.

   THE WHOLE SCHEME, IN TWO SENTENCES.
     One point for each of four acts, one from each quarter of the loop: a
     day you write a story, a place in your body you release for the first time, a day you
     mark a ritual done, and a challenge level you finish.
     Every one is worth the same, a point is never taken back, and nothing
     else gives points.

   One act for each quarter of the circle, discover, play, flow, embody, and
   no quarter worth more than another, because weighting them would be a
   judgement about which part of a person's practice matters more, and the
   product has no ground to make it. The TDD v3 rate table (5, 2, 5) and PR
   274's copy of it are superseded by this one; nothing was ever stored
   under them, so nothing moves.

   WHAT DOES NOT PAY, AND WHY.
     A mark. It is already the reward for crossing a line; paying it again in
     points would pay twice for one act and turn the shelf into a price list.
     A reading, CQ, a band, charge, the avatar. A reading is never a score.
     A rerun of an address already opened, a second story or ritual the same
     day. Volume in one sitting is not more practice, so staying longer earns
     nothing a person stopping early missed.
     Viewing anything. Nothing is paid for looking.
   And points buy nothing. Whether they ever do is the owner's open call and
   is not built here (PR 274's store stays out).

   WHY A POINT IS STORED AND NOT ONLY READ. Points never go down, ruled
   (DECISIONS.md, rounds OI and OJ: "You just don't get points for the day,
   or for that particular thing that you didn't do"). A pure read of the
   record would drop a point when a ritual entry is deleted or a challenge
   day is taken back, so each point is written once as a receipt on
   p.progress.credits, keyed by the act, and never removed. This is PR 274's
   receipt half (progressBlank, progressValidate, progressSettle,
   progressApply, progressWhy) with its store, its marks and its seen lists
   left out. Additive, absent until written, refused by name at the boundary.
   Outside undo by construction, as TDD v3 8.2 sets out.

   Pure: no host, and the caller passes the moment.
   ============================================================ */
var PG_V=1, PG_RULE=1;
/* append only. Index is the rule version a credit was paid under, so a later
   change is a new row and never an edit that lowers a point already paid. */
var PG_RATES=[null,{'story.day':1, 'address.first':1, 'ritual.day':1, 'challenge.level':1}];
/* about eleven years of a story and a ritual every day. At the cap settling
   stops adding and the save still lands; it never costs a person a write. */
var PG_CAP=8000;
/* what each act is called where the hover names it, in loop order */
var PG_ACTS=[
 {k:'story.day', nm:'days with a story'},
 {k:'address.first', nm:'places released for the first time'},
 {k:'ritual.day', nm:'days with a ritual done'},
 {k:'challenge.level', nm:'challenge levels finished'}];
function progressBlank(){return {v:PG_V, credits:[]};}
/* the act an id names, or null. sd: and rd: carry a day key (pracDay), ad: an
   address index, cl: a level and the challenge's own ch: id. */
function pgType(id){
 if(typeof id!=='string')return null;
 if(/^sd:-?\d{1,7}$/.test(id))return 'story.day';
 if(/^rd:-?\d{1,7}$/.test(id))return 'ritual.day';
 if(/^ad:\d{1,4}$/.test(id))return 'address.first';
 /* CHAL_LV_MAX: a level 4 or 5 credit paid under the replaced five level
    rule is a point already paid, and a point paid is never refused */
 if(/^cl:[1-9]:ch:.{1,78}$/.test(id)&&+id.charAt(3)<=CHAL_LV_MAX)return 'challenge.level';
 return null;}
function pgIso(x){var d=new Date(x); return isNaN(d.getTime())?null:d.toISOString();}
/* a day key back to a moment inside that day, for an act the record dates by
   day and not by stamp (a challenge's done days) */
function pgDayIso(d){return new Date(d*DAY_MS+DAY_MS/2).toISOString();}

/* THE BOUNDARY. Refused by name, never trimmed: a credit the boundary dropped
   would be a point the person had and silently lost. */
function progressValidate(errs,o,path){
 path=path||'progress';
 var b=progressBlank();
 if(!o||typeof o!=='object'||Array.isArray(o)){errs.push(path+' is not an object'); return b;}
 Object.keys(o).forEach(function(k){if(k!=='v'&&k!=='credits')errs.push(path+' may not carry '+k);});
 if(o.v!==undefined&&o.v!==PG_V)errs.push(path+'.v is not a known version');
 if(o.credits===undefined)return b;
 if(!Array.isArray(o.credits)){errs.push(path+'.credits is not a list'); return b;}
 if(o.credits.length>PG_CAP)errs.push(path+'.credits holds '+o.credits.length+', cap is '+PG_CAP);
 var seen={};
 o.credits.forEach(function(x,i){
  var at=path+'.credits['+i+']';
  if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(at+' is not an object'); return;}
  Object.keys(x).forEach(function(k){if(['id','n','r','at'].indexOf(k)<0)errs.push(at+' may not carry '+k);});
  var type=pgType(x.id);
  if(!type)errs.push(at+'.id is not a credited act: '+String(x.id).slice(0,90));
  if(!(Number.isInteger(x.r)&&PG_RATES[x.r]))errs.push(at+'.r is not a rule version');
  else if(type&&x.n!==PG_RATES[x.r][type])errs.push(at+'.n is not the rate for '+type+' under rule '+x.r);
  if(typeof x.at!=='string'||pgIso(x.at)!==x.at)errs.push(at+'.at is not an ISO date');
  if(typeof x.id==='string'){if(seen[x.id])errs.push(path+'.credits lists '+x.id+' twice'); seen[x.id]=1;}
  b.credits.push({id:x.id, n:x.n, r:x.r, at:x.at});});
 return b;}

/* EVERY ACT ON THE RECORD THAT PAYS, each with its id and its own date.
   Deterministic: the same record gives the same ids, so settling twice pays
   once. A day past tomorrow is not a day that happened (pracSoon). */
function progressEvents(p,now){
 var today=pracDay(now||Date.now()), out=[], got={};
 var put=function(id,type,at){if(!got[id]&&at){got[id]=1; out.push({id:id, type:type, at:at});}};
 ((p&&p.story&&p.story.entries)||[]).forEach(function(e){
  var d=pracDay(e&&e.t); if(pracSoon(d,today))put('sd:'+d,'story.day',pgIso(e.t));});
 ((p&&p.meter&&p.meter.firsts)||[]).forEach(function(f){
  var m=f&&/^addr:(\d{1,4})$/.exec(f.k); if(!m||!BY[+m[1]])return;
  if(pracSoon(pracDay(f.t),today))put('ad:'+(+m[1]),'address.first',pgIso(f.t));});
 ((p&&p.rituals)||[]).forEach(function(x){
  if(!x||x.done===false)return;
  var d=pracDay(x.t); if(pracSoon(d,today))put('rd:'+d,'ritual.day',pgIso(x.t));});
 chalRows(p).forEach(function(r){
  var did=r.did.filter(function(d){return pracSoon(d,today);}).sort(function(a,b){return a-b;});
  /* the day a level was crossed is the done day the level table names, not
     the L-th day: with one level a day those were the same, and since the
     table moved to 7, 14, 21, 28 and 42 (ca-01, engine/practice.js; 21, 42
     and 63 since ruling 248) reading
     did[L-1] paid five levels on a challenge's first five days */
  /* credits follow the point days and not the level table: five levels on
     25 December paid nobody more (CHAL_PAY, engine/practice.js) */
  for(var L=1;L<=chalPayLevel(did.length);L++)
   put('cl:'+L+':'+r.id,'challenge.level',pgDayIso(did[CHAL_PAY[L-1]-1]));});
 return out;}

/* what the record has earned that is not yet written, as credits */
function progressSettle(p,now){
 var seen={};
 ((p&&p.progress&&p.progress.credits)||[]).forEach(function(x){if(x)seen[x.id]=1;});
 return {credits:progressEvents(p,now).filter(function(e){return !seen[e.id];})
  .map(function(e){return {id:e.id, n:PG_RATES[PG_RULE][e.type], r:PG_RULE, at:e.at};})};}

/* THE ONE WRITER, append only. It has no remove path. Answers a new
   progress for the caller to put on the record, or the reasons it would not. */
function progressApply(p,add){
 var errs=[], had=(p&&p.progress!==undefined&&p.progress!==null)?p.progress:progressBlank();
 var b=progressValidate(errs,had,'progress');
 if(!add||typeof add!=='object'||!Array.isArray(add.credits))errs.push('progress addition is not a list of credits');
 if(errs.length)return {ok:false, errs:errs};
 var next=progressValidate(errs,{v:PG_V, credits:b.credits.concat(add.credits)},'progress');
 return errs.length?{ok:false, errs:errs}:{ok:true, progress:next};}

/* WHAT THE ALPHA COUNTS, 24 December (docs/KPI-REGISTER.md). The core journey
   is these same four acts, one from each quarter of the loop, so the steps are
   read off the receipts a save has just written and not off a second reading
   of the record. An answer is codes and nothing else: which act, never which
   story, which place, which ritual or which reading.

   Only acts of today. The first save on a record older than points writes a
   receipt for every act it ever held, and an imported one the same, and none
   of those happened today. A challenge level is dated at midday of a day key
   (pgDayIso), which can land a day off the clock, so it is given that day.

   loop.start is the first receipt a record ever has; loop.done is the save
   that gives it its fourth kind. Each happens once in a record's life. */
var PG_STEPS=['loop.start'].concat(PG_ACTS.map(function(a){return a.k;}),['loop.done']);
function progressSteps(had,added,now){
 var today=pracDay(now), was={}, got={}, old=0;
 (had||[]).forEach(function(x){var t=pgType(x&&x.id); if(t)was[t]=1;});
 (added||[]).forEach(function(x){
  var t=pgType(x&&x.id); if(!t)return;
  var ago=today-pracDay(x.at);
  if(ago===0||(t==='challenge.level'&&Math.abs(ago)===1))got[t]=1; else {old++; was[t]=1;}});
 var all=function(m){return PG_ACTS.every(function(a){return was[a.k]||(m&&m[a.k]);});};
 return PG_STEPS.filter(function(k){
  if(k==='loop.start')return Object.keys(got).length>0&&!(had&&had.length)&&!old;
  if(k==='loop.done')return all(got)&&!all(null);
  return !!got[k];});}
/* THE SEAM, bound the way bindSend is: the engine says which steps landed and
   the host decides whether anything leaves. */
var ACT_HOST=null;
function bindActs(fn){ ACT_HOST=(typeof fn==='function')?fn:null; return !!ACT_HOST; }

/* THE TOTAL. What is written plus what the record has earned and the next
   save will write, so the figure is right before the first save lands.
   by is the same total per act, for the hover, in PG_ACTS order. */
function pointsRead(p,now){
 var by={}; PG_ACTS.forEach(function(a){by[a.k]=0;});
 var add=function(x){var t=pgType(x&&x.id); if(t&&typeof x.n==='number'){by[t]+=x.n; return x.n;} return 0;};
 var held=((p&&p.progress&&p.progress.credits)||[]).reduce(function(n,x){return n+add(x);},0);
 var due=progressSettle(p,now).credits.reduce(function(n,x){return n+add(x);},0);
 return {n:held+due, held:held, due:due, by:by};}

/* WHY A POINT IS THERE, and whether the act it was paid for is still on the
   record. A receipt stays when the entry it names is removed: removed is
   said, never hidden. */
function progressWhy(p,id,now){
 var row=((p&&p.progress&&p.progress.credits)||[]).filter(function(x){return x&&x.id===id;})[0];
 if(!row)return {kind:'missing', row:null, status:null};
 var on=progressEvents(p,now).some(function(e){return e.id===id;});
 return {kind:pgType(id), row:{id:row.id, n:row.n, at:row.at}, status:on?'present':'removed'};}
