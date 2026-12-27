/* ============================================================
   THE PRACTITIONER'S DESK: Edit rituals on a wheel, accountability for one
   person and for many. Slice 1 of the wireframe the owner approved on 25
   December. The list, the body figure and the head of the right rail are
   ui/practitioner.js; a live client's server reads are ui/praclive.js.

   WHAT IT READS. One shape for a worked example and a live client
   (pracPerson), so the two cannot show different things by accident. A live
   client shows only what they switched on: Summary always, Body and Field are
   their two switches. Days and patterns are Field. Only patterns said yes to
   reach this page (pracClean). Never a story or a journal line.

   WHAT IT CAN SEND. A live client takes one ritual at a time: practice, days,
   time of day, a line (POST /v1/prac/grants/:id/proposals), and a release
   order of up to four seats. An older server takes neither the order nor the
   time, so neither is drawn for a live client until it answers for groups or
   times (ui/praccircle.js pcRead). A worked example is not a person: nothing
   is sent for one, and the button says so.
   ============================================================ */
var PRAC_EDIT=false, PRAC_KIND='rit', PRAC_SLOT=null, PRAC_MORE=false,
 PRAC_TICK={}, PRAC_DAY=null, PRAC_DRAFT={}, PRAC_LINE='';
var PRAC_TIMES=['Morning','Midday','Evening'];
var PRAC_ANG=[-60,-21,21,60], PRAC_RR=36, PRAC_SLOTS=4;

function pracDeskReset(){PRAC_EDIT=false; PRAC_SLOT=null; PRAC_MORE=false; PRAC_TICK={}; PRAC_DAY=null; PRAC_KIND='rit'; PC_GROUP=null;}
/* releases and a time of day: a worked example always, a live client when the server carries them */
function pracFull(P){return !P.live||pcNewServer();}

/* ---------------- the record, read ---------------- */
function pracUniq(list){return list.filter(function(x,i){return x&&list.indexOf(x)===i;});}
function pracPerson(id){
 if(id.indexOf('ex:')===0){
  var p=PEOPLE[+id.slice(3)], snap=pracRead(p), R=snap.unread?null:pracEx(p);
  var places=snap.loaded.length?snap.loaded:(snap.carry||[]).slice().sort(function(a,b){return b.sq-a.sq;})
   .map(function(x){var n=BY[x.i]; return {k:n.k,b:n.b,nerve:n.n,sq:x.sq};});
  return {id:id, nm:p.nm, live:false, shared:true, sum:snap, cq:pracCqOf(snap),
   sub:pracCap(p.role)+(exampleAge(p)!==null?', '+String(exampleAge(p)):'')+'. Example person, not a client.',
   days:R?R.days:null, places:places, seats:pracUniq(places.map(function(a){return a.b;})),
   yes:R?R.loop.patterns.map(function(x){return {key:x.key,name:x.name,seat:pracPatSeat(x)};}):[]};}
 var gid=id.slice(2), g=pracLiveGrants().filter(function(x){return x.id===gid;})[0];
 if(!g)return {id:id, nm:'Client', live:true, shared:false, sum:null, cq:null, sub:'', days:null, places:[], seats:[], yes:[]};
 var o=plSnapOf(gid), s=o&&o.snap, sum=(s&&s.sum)||(g.summary&&g.summary.sum)||null;
 var body=!!(g.sight.body&&s&&s.body), field=(g.sight.field&&s&&s.field)?s.field:null;
 var rows=body?s.body.addrs:((sum&&sum.loaded)||[]);
 var a7=s&&typeof s.active7==='boolean'?s.active7:(g.summary&&typeof g.summary.active7==='boolean'?g.summary.active7:null);
 return {id:id, gid:gid, nm:plNameOf(g), live:true, grant:g, sum:sum, cq:pracCqOf(sum), sub:'', act7:a7,
  days:field?plDaysToToday(field):null, shared:!!g.sight.field,
  places:g.sight.body?rows.filter(function(a){return a.k!==a.b;}):[],
  seats:pracUniq(rows.map(function(a){return a.b;})),
  yes:field?pracClean(field.loop).patterns.map(function(x){return {key:x.key,name:x.name,seat:x.seat||''};}):[]};}
function pracCqOf(s){return (s&&!s.unread&&s.tier&&typeof s.cq==='number')?pct('cq',s.cq):null;}
/* kept is completed or part done; the streak is kept days in a row back from
   the newest, over the days something was due, a day not marked yet aside */
function pracAcct(days){
 var st=(days||[]).map(function(d){return d.status;});
 var kept=function(x){return x==='completed'||x==='partial';};
 var due=st.filter(function(x){return x!=='none'&&x!=='scheduled';});
 var run=0; for(var i=due.length-1;i>=0&&kept(due[i]);i--)run++;
 return {kept:st.filter(kept).length, missed:st.filter(function(x){return x==='missed';}).length, run:run,
  planned:st.filter(function(x){return x!=='none';}).length,
  lastTwo:due.length>1&&due.slice(-2).every(function(x){return x==='missed';})};}
function pracDaysAgo(key){
 return pracDay(Date.now())-Math.round(Date.parse(key)/DAY_MS);}
function pracSince(days){
 for(var i=(days||[]).length-1;i>=0;i--)
  if(days[i].status==='completed'||days[i].status==='partial')return pracDaysAgo(days[i].day);
 return null;}
function pracSinceWord(P){
 if(!P.days)return '';
 var n=pracSince(P.days);
 if(n===null)return 'no practice in '+PRAC_WINDOW_WORD;
 return n<=0?'practiced today':(n===1?'practiced yesterday':'practiced '+n+' days ago');}
/* [group, days since a day was kept]: lower group first, longer since first */
function pracAttn(P){
 if(!P.days)return [3,0];
 var a=pracAcct(P.days), n=pracSince(P.days);
 if(!a.planned)return [0,0];
 return [a.lastTwo?1:2, n===null?999:n];}
function pracWord(P){
 if(!P.days)return '';
 var a=pracAcct(P.days);
 if(!a.planned)return P.yes.length?'nothing planned in '+PRAC_WINDOW_WORD:'nothing taken on yet';
 return a.lastTwo?'missed the last two':'';}

function pracIds(){
 return pracLiveSorted().map(function(g){return 'g:'+g.id;})
  .concat(pracRoster().map(function(i){return 'ex:'+i;}));}
/* in the list's own order */
function pracTicked(){
 if(!Object.keys(PRAC_TICK).length)return [];
 return pracIds().filter(function(id){return PRAC_TICK[id];});}
function pracOpenId(){
 if(PRAC_SEL!=null&&PEOPLE[PRAC_SEL])return 'ex:'+PRAC_SEL;
 if(typeof pracLiveOpenGrant==='function'&&pracLiveOpenGrant())return 'g:'+PL.sel;
 return null;}
function pracMode(){
 if(PC_GROUP||pracTicked().length>1)return 'many';
 return PRAC_EDIT&&pracOpenId()?'edit':'one';}

/* ---------------- accountability, one person ---------------- */
function pracAcctHtml(){
 var id=pracOpenId();
 if(!id)return '<p class="pr-empty">Open a client to read their days.</p>';
 var P=pracPerson(id);
 if(!P.days){
  if(P.live&&P.grant&&!P.grant.sight.field)return '<p class="pr-empty">Field, not shared</p>';
  return '<p class="pr-empty">No days to read yet.</p>';}
 var a=pracAcct(P.days), f=function(n,l){return '<div><b>'+n+'</b><span>'+l+'</span></div>';};
 return '<div class="pr-figs pr-acct">'+f(a.run,'Streak')+f(a.kept,'Kept')+f(a.missed,'Missed')+'</div>'
  +pracDaysBody(P.days,!P.live);}

/* ---------------- the draft on the wheel ---------------- */
function pracDraft(id){
 pcDraftsRead(); id=pcDraftKey(id);
 return PRAC_DRAFT[id]||(PRAC_DRAFT[id]={rit:[],rel:[],on:[0,1,2,3,4,5,6],time:'Morning',msg:''});}
/* the practice a seat calls for is the app's own rule (ritFor): the seat's
   track, the lightest first, never a teacher's own and never the deep tier */
function pracCards(P,kind){
 var D=pracDraft(P.id);
 if(kind==='rel'){
  var order=P.seats.concat(BANDS.filter(function(b){return P.seats.indexOf(b)<0;}));
  return order.map(function(b){
   var a=P.places.filter(function(x){return x.b===b;})[0];
   return {v:b, b:b, t:b, m:a?'Carries '+a.k:(P.seats.indexOf(b)>=0?'Carries weight':'Nothing above the line'),
    on:D.rel.indexOf(b)>=0};});}
 var lib=PRACTICE.filter(function(p){return !p.tc;}), fit=[];
 P.seats.forEach(function(b){
  var x=lib.filter(function(p){return p.track===TRACK4BAND[b]&&p.tier<=2&&!fit.some(function(f){return f.p===p;});})
   .sort(function(a,c){return a.min-c.min;})[0];
  if(x)fit.push({p:x,b:b});});
 var rest=lib.filter(function(p){return !fit.some(function(f){return f.p===p;});}).map(function(p){return {p:p,b:''};});
 return fit.concat(rest).map(function(f){
  return {v:f.p.k, b:f.b, t:f.p.nm, m:f.p.min+' minutes'+(f.b?', for the '+f.b:''),
   on:D.rit.some(function(x){return x.k===f.p.k;})};});}
function pracPut(P,kind,v,at){
 var D=pracDraft(P.id), A=D[kind];
 var c=pracCards(P,kind).filter(function(x){return x.v===v;})[0];
 if(!c||c.on)return false;
 if(A.length>=PRAC_SLOTS){status('The wheel holds four on each side. Take one off first.','fail'); return false;}
 A.splice(at==null?A.length:Math.min(at,A.length),0,kind==='rit'?{k:v,b:c.b,on:null,time:null}:v);
 return true;}
function pracItem(kind,x){
 if(kind==='rel')return {b:x, nm:x, sub:'Release'};
 var p=ritPr(x.k); return {b:x.b, nm:p?p.nm:x.k, sub:(p?p.min:0)+' min'};}
function pracCol(b){return b?seatCol(b):'var(--accent)';}

/* ---------------- the wheel ---------------- */
function pracWheelHtml(){
 var P=pracPerson(pracOpenId()), D=pracDraft(P.id);
 var full=pracFull(P), sides=full?['rel','rit']:['rit'];
 var top=P.seats[0]||'', spokes='', slots='';
 sides.forEach(function(k){
  var d=k==='rit'?1:-1;
  for(var i=0;i<PRAC_SLOTS;i++){
   var a=PRAC_ANG[i]*Math.PI/180, x=d*Math.cos(a)*PRAC_RR, y=Math.sin(a)*PRAC_RR;
   var pos='top:'+(y+50).toFixed(2)+'%;'+(d>0?'left:calc('+((x+66)/1.32).toFixed(2)+'% - 22px)'
    :'right:calc('+(100-(x+66)/1.32).toFixed(2)+'% - 22px)');
   var x0=D[k][i];
   if(x0===undefined){
    slots+='<div class="pr-slot pr-empt pr-'+k+'" style="'+pos+'"><span class="pr-sd" aria-hidden="true"></span>'
     +'<span class="pr-st">'+(k==='rit'?'Ritual':'Release')+'</span></div>';
    continue;}
   var it=pracItem(k,x0), col=pracCol(it.b);
   var time=(k==='rit'&&full)?', '+(x0.time||D.time).toLowerCase():'';
   spokes+='<path style="stroke:'+col+'" d="M'+(x*0.42).toFixed(1)+' '+(y*0.42).toFixed(1)+'L'+(x*0.9).toFixed(1)+' '+(y*0.9).toFixed(1)+'"/>';
   var key=k+','+i;
   slots+='<button type="button" class="pr-slot pr-'+k+(PRAC_SLOT===key?' on':'')+'" style="'+pos+';--c:'+col+'" data-prslot="'+key+'" data-foc="slot:'+key+'" '
    +'aria-pressed="'+(PRAC_SLOT===key)+'" aria-label="Change '+esc(it.nm)+'"><span class="pr-sd">'+(i+1)+'</span>'
    +'<span class="pr-st">'+esc(it.nm)+(k==='rit'?'<small>'+esc(it.sub+time)+'</small>':'')+'</span></button>';}});
 return '<div class="pr-wheelbox pr-swap" data-prdrop="1"><div class="pr-wheel" role="group" aria-label="'
  +esc(P.nm+' at the center'+(full?', releases on the left, rituals on the right':', rituals on the right'))+'">'
  +'<svg viewBox="-66 -50 132 100" aria-hidden="true"><circle r="'+PRAC_RR+'"/>'+spokes+'</svg>'
  +'<div class="pr-hub" style="--c:'+pracCol(top)+'"><span>'+esc(P.nm)+'</span>'+(P.cq!==null?'<b>'+P.cq+'</b>':'')+'</div>'
  +slots+'</div></div>';}

/* ---------------- the rail while editing ---------------- */
function pracDayPick(on,attr){
 return '<div class="pr-pick">'+RIT_WCOL.map(function(d){
  return '<button type="button" '+attr+'="'+d+'" data-foc="'+attr+':'+d+'" aria-label="'+RIT_WDF[d]+'" aria-pressed="'+(on.indexOf(d)>=0)+'">'
   +RIT_WDF[d].charAt(0)+'</button>';}).join('')+'</div>';}
function pracEditorHtml(P){
 var D=pracDraft(P.id), k=PRAC_SLOT.split(',')[0], i=+PRAC_SLOT.split(',')[1], x=D[k][i], it=pracItem(k,x);
 var h='<div class="pr-ed"><h2 class="pr-for">'+esc(it.nm)+'</h2><p class="pr-side">'
  +(k==='rit'?esc(ritPr(x.k).min+' minutes'+(x.b?', for the '+x.b:'')):'Release')+'</p>';
 if(k==='rit'){
  h+='<h3 class="pr-h">Days</h3>'+pracDayPick(x.on||D.on,'data-priday');
  if(pracFull(P))h+='<h3 class="pr-h">Time</h3><div class="pr-seg">'+PRAC_TIMES.map(function(t){
    return '<button type="button" data-pritime="'+t+'" data-foc="itime:'+t+'" aria-pressed="'+((x.time||D.time)===t)+'">'+t+'</button>';}).join('')+'</div>';}
 h+='<h3 class="pr-h">Order</h3><div class="pr-two"><button type="button" class="btn" data-prmv="-1" data-foc="mv:-1"'+(i?'':' disabled')+'>Earlier</button>'
  +'<button type="button" class="btn" data-prmv="1" data-foc="mv:1"'+(i<D[k].length-1?'':' disabled')+'>Later</button></div>'
  +'<div class="pr-two pr-gap"><button type="button" class="btn" data-prrm="1" data-foc="rm">Remove</button>'
  +'<button type="button" class="btn pri" data-prdone="1" data-foc="done">Done</button></div></div>';
 return h;}
function pracEditHtml(){
 var P=pracPerson(pracOpenId()), D=pracDraft(P.id);
 var h='<div class="pr-edit"><button type="button" class="btn pr-back" data-prback="1" data-foc="back">Back to body</button>';
 var done='</div>';
 if(PRAC_SLOT)return h+pracEditorHtml(P)+done;
 var full=pracFull(P), kind=full?PRAC_KIND:'rit', C=pracCards(P,kind), n=PRAC_MORE?C.length:5;
 h+='<h2 class="pr-for">For '+esc(P.nm)+'</h2>';
 if(full)h+='<div class="pr-seg">'+[['rel','Releases'],['rit','Rituals']].map(function(t){
   return '<button type="button" data-prkind="'+t[0]+'" data-foc="kind:'+t[0]+'" aria-pressed="'+(kind===t[0])+'">'+t[1]+'</button>';}).join('')+'</div>';
 h+='<div class="pr-cards">'+C.slice(0,n).map(function(c){
   return '<button type="button" class="pr-card" data-prcard="'+esc(c.v)+'" data-foc="card:'+esc(c.v)+'" style="--c:'+pracCol(c.b)+'"'+(c.on?' aria-disabled="true"':'')+'>'
    +'<span class="pr-dot" aria-hidden="true"></span><span class="pr-pl">'+esc(c.t)+'<small>'+esc(c.m)+'</small></span>'
    +'<em aria-hidden="true">'+(c.on?'\u2713':'+')+'</em></button>';}).join('')
  +(C.length>5?'<button type="button" class="btn pr-wide" data-prmore="1" data-foc="more" aria-expanded="'+PRAC_MORE+'">'
   +(PRAC_MORE?'Show fewer':'Show all '+C.length)+'</button>':'')+'</div>';
 h+='<h3 class="pr-h">Days for all</h3>'+pracDayPick(D.on,'data-prday');
 if(full)h+='<select class="pr-sel-in" data-prtime="1" data-foc="time" aria-label="Time of day">'+PRAC_TIMES.map(function(t){
   return '<option'+(D.time===t?' selected':'')+'>'+t+'</option>';}).join('')+'</select>';
 h+='<label class="pr-h" for="prmsg">A line from you</label><textarea class="pr-note-ta" id="prmsg" data-foc="msg" maxlength="600" rows="2">'+esc(D.msg)+'</textarea>'
  +'<button type="button" class="btn pri pr-wide" data-prsend="1" data-foc="send"'+(D.rit.length||(full&&D.rel.length)?'':' disabled')+'>Send to '+esc(P.nm)+'</button>'
  +'<p class="pr-side">Nothing changes until '+esc(P.nm)+' says yes.</p>';
 if(P.live)h+=plRitBody(P.grant);
 return h+done;}
/* one proposal a ritual, in the order on the wheel, each with its own days.
   What the server did not take stays on the wheel. */
function pracSend(btn){
 var P=pracPerson(pracOpenId()), D=pracDraft(P.id);
 if(!P.live){status(P.nm+' is a worked example, so nothing was sent.','fail'); return;}
 var list=D.rit.map(function(x){
  var on=(x.on||D.on).slice().sort(function(a,b){return a-b;});
  var p={steps:[x.k], on:on.length<7?on:null, tm:null, days:0, band:x.b||'', why:D.msg.trim()};
  if(pracFull(P))p.when=(x.time||D.time).toLowerCase();
  return {x:x, n:on.length, p:p};});
 var order=pracFull(P)&&D.rel.length?{order:D.rel.slice(0,4), why:D.msg.trim()}:null;
 if(list.some(function(q){return !q.n;})){status('Pick at least one day for every ritual.','fail'); return;}
 var bad=[]; list.forEach(function(q){bad=bad.concat(pracPropCheck(q.p));});
 if(order)bad=bad.concat(pracReleaseCheck(order));
 if(bad.length){status('Not sent: '+bad.join('; ')+'.','fail'); return;}
 var gid=P.gid, sent=0; plBusy(btn,true);
 var done=function(){status((sent===1?'Sent. It is':'Sent '+sent+'. They are')+' on their Ritual page as a suggestion from you.','ok'); return plOpen(gid,true);};
 var stop=function(r){plBusy(btn,false); status((sent?'Sent '+sent+', then stopped. ':'')+plWhy(r),'fail'); return plOpen(gid,true);};
 var post=function(kind,p){return plCall('POST','/v1/prac/grants/'+encodeURIComponent(gid)+'/proposals',{kind:kind, payload:p});};
 var next=function(){
  var q=list.shift();
  if(q)return post('ritual',q.p).then(function(r){
   if(!r.ok)return stop(r);
   D.rit.splice(D.rit.indexOf(q.x),1); sent++; return next();});
  if(!order)return done();
  return post('release',order).then(function(r){
   if(!r.ok)return stop(r);
   D.rel=[]; order=null; sent++; return next();});};
 next();}

/* ---------------- many people ---------------- */
var PRAC_KEY=[['completed','Done'],['partial','Part done'],['missed','Missed'],['skipped','Skipped'],['scheduled','Not marked yet'],['none','Nothing planned']];
function pracManyRead(){
 var list=pracTicked().map(pracPerson), seen={};
 list.forEach(function(P){(P.days||[]).forEach(function(d){seen[d.day]=1;});});
 var cols=Object.keys(seen).sort().slice(-21);
 var day=(PRAC_DAY&&cols.indexOf(PRAC_DAY)>=0)?PRAC_DAY:cols[cols.length-1];
 return {list:list, cols:cols, day:day};}
function pracStOn(P,key){
 var d=(P.days||[]).filter(function(x){return x.day===key;})[0];
 return d?d.status:null;}
function pracManyHtml(){
 var M=pracManyRead();
 var head=M.cols.map(function(k){
  var d=new Date(k+'T12:00');
  return '<th scope="col"><button type="button" data-prcol="'+k+'" data-foc="col:'+k+'" aria-pressed="'+(k===M.day)+'" aria-label="'+esc(pracDayWord(k))+'">'
   +d.toLocaleDateString(undefined,{weekday:'narrow'})+'<br>'+d.getDate()+'</button></th>';}).join('');
 var rows=M.list.map(function(P){
  var a=pracAcct(P.days);
  var doing=P.days?(P.yes.length?P.yes.map(function(y){return y.name;}).join(', '):'Nothing taken on yet')
   :(P.shared?'No days read yet':'Field, not shared');
  if(!P.days&&typeof P.act7==='boolean')doing+=', '+(P.act7?'practiced this week':'not practiced this week');
  return '<tr><th scope="row">'+esc(P.nm)+'<small>'+esc(doing)+'</small></th>'+M.cols.map(function(k){
    var st=pracStOn(P,k);
    return '<td'+(k===M.day?' class="at"':'')+'>'+(st?'<i class="pr-cell st-'+esc(st)+'" role="img" aria-label="'+esc(P.nm+', '+pracDayWord(k)+', '+pracStWord(st))+'" title="'
      +esc(P.nm+', '+pracDayWord(k)+': '+pracStWord(st))+'"></i>':'')+'</td>';}).join('')
   +'<td class="pr-kept">'+(P.days&&a.planned?a.kept:'\u2013')+'</td></tr>';}).join('');
 return '<div class="pr-many pr-swap"><div class="pr-trk" tabindex="0" role="region" aria-label="Accountability, one row a person"><table>'
  +'<thead><tr><th></th>'+head+'<th scope="col" class="pr-kept">Kept</th></tr></thead><tbody>'+rows+'</tbody></table></div>'
  +'<div class="pr-key">'+PRAC_KEY.map(function(x){return '<span><i class="pr-cell st-'+x[0]+'"></i>'+x[1]+'</span>';}).join('')+'</div></div>';}
function pracManyRailHtml(){
 var M=pracManyRead(), n=M.list.length;
 var known=M.list.filter(function(P){return P.days||typeof P.act7==='boolean';});
 var wk=known.filter(function(P){if(!P.days)return P.act7; var s=pracSince(P.days); return s!==null&&s<7;}).length;
 var g=PC_GROUP&&pcGroup(PC_GROUP), ids=M.list.map(function(P){return P.id;});
 var h='<div class="ins-id pr-head"><span class="ins-idt"><span class="ins-nm">'+esc(g?g.name:'Accountability')+'</span><span class="ins-kd">'+n+(n===1?' person, ':' people, ')+PRAC_WINDOW_WORD+'</span></span>'
  +(known.length?'<span class="ins-fg">'+wk+'<small> of '+known.length+'</small></span>':'')+'</div>'
  +(known.length?'<p class="pr-side pr-right">practiced this week</p>':'');
 if(M.day){
  h+='<h3 class="pr-h">'+esc(pracDate(M.day))+'</h3><div class="pr-rows">'
   +PRAC_KEY.map(function(x){
    var who=M.list.filter(function(P){return pracStOn(P,M.day)===x[0];});
    return who.length?'<div class="pr-row"><span>'+x[1]+'</span><span class="pr-side">'+esc(who.map(function(P){return P.nm;}).join(', '))+'</span></div>':'';}).join('');
  var no=M.list.filter(function(P){return !P.shared;});
  if(no.length)h+='<div class="pr-row"><span>Field not shared</span><span class="pr-side">'+esc(no.map(function(P){return P.nm;}).join(', '))+'</span></div>';
  h+='</div>';}
 var word=M.list.filter(function(P){return pracWord(P);});
 if(word.length)h+='<h3 class="pr-h">Could use a word</h3><div class="pr-rows">'+word.map(function(P){
   return '<div class="pr-row"><span class="pr-pl">'+esc(P.nm)+'<small>'+esc(pracWord(P))+'</small></span>'
    +'<button type="button" class="btn" data-propen="'+esc(P.id)+'" data-foc="open:'+esc(P.id)+'" aria-label="Open '+esc(P.nm)+'">Open</button></div>';}).join('')+'</div>';
 /* the line, the group and the times, ui/praccircle.js */
 h+=pcLineHtml(M.list)+pcTimeHtml(ids)+pcGroupHtml(ids);
 return h;}

/* ---------------- the presses ---------------- */
function pracGo(id){
 pracDrillClear(); pracDeskReset();
 if(id.indexOf('ex:')===0){pracLiveClear(); PRAC_SEL=+id.slice(3); renderPrac();}
 else{PRAC_SEL=null; plOpen(id.slice(2));}}
function pracEach(root,sel,fn){if(root)root.querySelectorAll(sel).forEach(fn);}
function pracDeskWire(){
 var list=$('prlist'), c=$('prac'), r=$('prrail');
 pracEach(list,'[data-prtick]',function(e){e.onchange=function(){
  var id=e.getAttribute('data-prtick'); if(e.checked)PRAC_TICK[id]=true; else delete PRAC_TICK[id];
  pracDrillClear(); PRAC_EDIT=false; PRAC_SLOT=null; renderPrac();};});
 pracEach(list,'[data-prall]',function(e){e.onchange=function(){
  PRAC_TICK={}; if(e.checked)pracIds().forEach(function(id){PRAC_TICK[id]=true;});
  pracDrillClear(); PRAC_EDIT=false; PRAC_SLOT=null; renderPrac();};});
 pracEach(r,'[data-predit]',function(b){b.onclick=function(){
  pracDrillClear(); PRAC_EDIT=true; PRAC_SLOT=null; PRAC_KIND='rit'; PRAC_MORE=false;
  var id=pracOpenId();
  renderPrac();
  if(id.indexOf('g:')===0)plOpen(id.slice(2));
  var back=document.querySelector('[data-prback]'); if(back)back.focus({preventScroll:true});};});
 pracEach(r,'[data-prback]',function(b){b.onclick=function(){PRAC_EDIT=false; PRAC_SLOT=null; renderPrac();
  var e=document.querySelector('[data-predit]'); if(e)e.focus({preventScroll:true});};});
 pracEach(r,'[data-propen]',function(b){b.onclick=function(){pracGo(b.getAttribute('data-propen'));};});
 pracEach(c,'[data-prcol]',function(b){b.onclick=function(){PRAC_DAY=b.getAttribute('data-prcol'); renderPrac();};});
 pracEach(r,'[data-prline], #prline',function(t){t.oninput=function(){PRAC_LINE=t.value;};});
 pracEach(r,'[data-prlinesend]',function(b){b.onclick=function(){pcLineSend(b,pracTicked());};});
 var id=pracOpenId(); if(pracMode()!=='edit'||!id)return;
 var P=pracPerson(id), D=pracDraft(id), kind=pracFull(P)?PRAC_KIND:'rit';
 var at=function(){return PRAC_SLOT.split(',');};
 pracEach(c,'[data-prslot]',function(b){b.onclick=function(){
  var v=b.getAttribute('data-prslot'); PRAC_SLOT=PRAC_SLOT===v?null:v; if(PRAC_SLOT)PRAC_KIND=v.split(',')[0]; renderPrac();};
  b.onkeydown=pracEsc;});
 pracEach(r,'button,select,textarea',function(e){e.onkeydown=pracEsc;});
 pracEach(r,'[data-prkind]',function(b){b.onclick=function(){PRAC_KIND=b.getAttribute('data-prkind'); PRAC_MORE=false; renderPrac();};});
 pracEach(r,'[data-prmore]',function(b){b.onclick=function(){PRAC_MORE=!PRAC_MORE; renderPrac();};});
 pracEach(r,'[data-prcard]',function(b){pracCardWire(b,P,kind);});
 var flip=function(on,d){var i=on.indexOf(d); if(i>=0)on.splice(i,1); else on.push(d); return on;};
 pracEach(r,'[data-prday]',function(b){b.onclick=function(){flip(D.on,+b.getAttribute('data-prday')); renderPrac();};});
 pracEach(r,'[data-priday]',function(b){b.onclick=function(){
  var x=D.rit[+at()[1]]; x.on=flip((x.on||D.on).slice(),+b.getAttribute('data-priday')); renderPrac();};});
 pracEach(r,'[data-pritime]',function(b){b.onclick=function(){D.rit[+at()[1]].time=b.getAttribute('data-pritime'); renderPrac();};});
 pracEach(r,'[data-prtime]',function(s){s.onchange=function(){D.time=s.value; renderPrac();};});
 pracEach(r,'[data-prmv]',function(b){b.onclick=function(){
  var k=at()[0], i=+at()[1], j=i+(+b.getAttribute('data-prmv')); D[k].splice(j,0,D[k].splice(i,1)[0]); PRAC_SLOT=k+','+j; renderPrac();};});
 pracEach(r,'[data-prrm]',function(b){b.onclick=function(){D[at()[0]].splice(+at()[1],1); PRAC_SLOT=null; renderPrac();};});
 pracEach(r,'[data-prdone]',function(b){b.onclick=function(){
  var was=PRAC_SLOT; PRAC_SLOT=null; renderPrac();
  var s=document.querySelector('[data-prslot="'+was+'"]'); if(s)s.focus({preventScroll:true});};});
 pracEach(r,'#prmsg',function(t){t.oninput=function(){D.msg=t.value; pcDraftsKeep();};});
 pracEach(r,'[data-prsend]',function(b){b.onclick=function(){pracSend(b);};});}
function pracEsc(e){if(e.key==='Escape'&&PRAC_SLOT){e.preventDefault(); PRAC_SLOT=null; renderPrac();}}
/* A CARD IS PRESSED OR CARRIED. It follows the pointer onto the wheel and
   takes the slot level with where it was let go. A press adds it too, which
   is also the keyboard's way. */
function pracCardWire(b,P,kind){
 var v=b.getAttribute('data-prcard'), carried=false;
 var add=function(at){if(pracPut(P,kind,v,at))renderPrac();};
 b.onclick=function(){if(carried){carried=false; return;} add();};
 b.onpointerdown=function(e){
  carried=false;
  if(e.button||b.getAttribute('aria-disabled'))return;
  var x=e.clientX, y=e.clientY, g=null;
  var over=function(ev){
   var s=document.querySelector('[data-prdrop]'); if(!s)return null;
   var q=s.getBoundingClientRect();
   return (ev.clientX>q.left&&ev.clientX<q.right&&ev.clientY>q.top&&ev.clientY<q.bottom)?s:null;};
  var move=function(ev){
   if(!g){
    if(Math.hypot(ev.clientX-x,ev.clientY-y)<7)return;
    g=b.cloneNode(true); g.classList.add('pr-ghost'); g.removeAttribute('data-prcard'); g.removeAttribute('data-foc');
    g.style.width=b.offsetWidth+'px'; document.body.appendChild(g);}
   g.style.left=ev.clientX+'px'; g.style.top=ev.clientY+'px';
   var s=document.querySelector('[data-prdrop]'); if(s)s.classList.toggle('over',!!over(ev));};
  var up=function(ev){
   document.removeEventListener('pointermove',move); document.removeEventListener('pointerup',up); document.removeEventListener('pointercancel',up);
   if(!g)return;
   g.remove(); carried=true;
   var s=ev.type==='pointerup'?over(ev):null;
   var d=document.querySelector('[data-prdrop]'); if(d)d.classList.remove('over');
   if(!s)return;
   var w=s.querySelector('.pr-wheel').getBoundingClientRect(), py=(ev.clientY-w.top)/w.height*100-50, best=0, m=1e9;
   PRAC_ANG.forEach(function(a,i){var dd=Math.abs(Math.sin(a*Math.PI/180)*PRAC_RR-py); if(dd<m){m=dd; best=i;}});
   add(best);};
  document.addEventListener('pointermove',move); document.addEventListener('pointerup',up); document.addEventListener('pointercancel',up);};}

/* ---------------- the look ---------------- */
function pracDeskCss(){
 if(document.getElementById('prd-css'))return;
 var st=document.createElement('style'); st.id='prd-css';
 st.textContent=[
  /* editing and the many view own the right rail: the other sections wait */
  'body.tab-prac.pr-m-edit #rpanel>:is([data-sec="prrun"],[data-sec="sel"],[data-sec="prnotes"]),'
   +'body.tab-prac.pr-m-many #rpanel>:is([data-sec="prrun"],[data-sec="sel"],[data-sec="prnotes"]){display:none!important}',
  'body.tab-prac #pr-selnone{display:none}',
  /* on a phone the list waits while editing, so the cards sit under the wheel */
  '@media (max-width:900px){body.tab-prac.pr-m-edit #lcol{display:none}}',
  /* one swap, eased in and out, and still for anyone who asked for still */
  '@keyframes pr-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
  '.pr-swap{animation:pr-in var(--t-surface) var(--ease-move)}',
  '.pr-slot,.pr-card{transition:background-color var(--t-element) var(--ease-move),opacity var(--t-element) var(--ease-move)}',
  'body.quiet .pr-swap,body.rm .pr-swap{animation:none}body.quiet .pr-slot,body.quiet .pr-card,body.rm .pr-slot,body.rm .pr-card{transition:none}',
  '@media (prefers-reduced-motion:reduce){.pr-swap{animation:none}.pr-slot,.pr-card{transition:none}}',
  /* the list: tick box, number, name */
  '.pr-who,.pr-all{display:flex;align-items:center;gap:4px}',
  '.pr-who{border-bottom:1px solid var(--edge)}.pr-who:last-child{border-bottom:0}.pr-who .pr-client{border-bottom:0;flex:1 1 auto;min-width:0}',
  '.pr-tick{width:44px;min-height:44px;flex:0 0 44px;display:flex;align-items:center;justify-content:center;cursor:pointer}',
  '.pr-tick input,.pr-all input{width:20px;height:20px;margin:0;accent-color:var(--accent);cursor:pointer}',
  '.pr-all{min-height:44px;font-size:14px;font-weight:500;color:var(--ink);cursor:pointer}',
  '.pr-num{width:38px;height:38px;flex:0 0 38px;border-radius:50%;display:flex;align-items:center;justify-content:center;'
   +'border:2px solid var(--edge-2);font-family:var(--num);font-size:14px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}',
  '.pr-num.on{border-color:var(--accent)}.pr-num .ac-gl svg{width:18px;height:18px}',
  /* the head of the rail and its rows */
  '.pr-head{display:flex;align-items:flex-end;justify-content:space-between;gap:10px}',
  '#prrail .pr-head .ins-fg{font-size:46px;line-height:.95;font-weight:500;font-family:var(--num);color:var(--ink)}',
  '#prrail .pr-head .ins-fg small{font-size:20px;font-weight:400}',
  '#prrail .pr-head{margin-bottom:12px}#prrail .pr-head .ins-nm{font-size:24px;line-height:1.1}#prrail .pr-head .ins-kd{font-size:13px}',
  '.pr-wide{width:100%;min-height:var(--tap);margin:8px 0 2px}',
  '.pr-h{display:block;font-family:var(--sans);font-size:14px;font-weight:600;color:var(--ink);margin:18px 0 8px}',
  '.pr-rows{display:flex;flex-direction:column}',
  '.pr-row{display:flex;align-items:center;gap:10px;width:100%;min-height:var(--tap);padding:6px 0;border:0;border-top:1px solid var(--edge);'
   +'background:transparent;text-align:left;font-family:var(--sans);font-size:14px;color:var(--ink);box-sizing:border-box}',
  'button.pr-row,.pr-card,.pr-slot,.pr-pick button,.pr-seg button{cursor:pointer}',
  'button.pr-row{transition:background-color var(--t-micro) var(--ease-out)}',
  '@media (hover:hover){button.pr-row:hover{background:var(--panel-2)}}',
  '.pr-pl{flex:1 1 auto;min-width:0}.pr-pl small{display:block;font-size:13px;color:var(--dim)}',
  '.pr-side{font-size:13px;color:var(--mid);margin:4px 0;line-height:1.5}',
  '.pr-row>.pr-side{margin-left:auto;text-align:right}.pr-right{text-align:right}',
  '.pr-dot{width:10px;height:10px;flex:0 0 10px;border-radius:50%;background:var(--c)}',
  '.pr-row .pr-meter{flex:0 0 88px;margin:0;height:6px}',
  '.pr-acct{grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:8px}',
  '.pr-acct div{border:1px solid var(--edge);border-radius:var(--r-s);padding:8px 10px;font-size:13px;color:var(--mid)}',
  '.pr-acct b{display:block;font-size:24px;line-height:1.15;color:var(--ink);font-family:var(--num)}',
  /* each day is a 44 target, and what is drawn is inset from it, so the tiles
     stand apart and end where the panel's words end */
  '.pr-days{--c:var(--accent);gap:0;margin:0 -3px}.pr-days .pr-day{position:relative;z-index:0;background:none;border:0;'
   +'aspect-ratio:auto;height:44px;min-width:0;padding:5px 7px}',
  '.pr-days .pr-day::before{content:"";position:absolute;inset:3px;z-index:-1;box-sizing:border-box;border-radius:var(--r-xs);'
   +'border:1px solid var(--edge);background:var(--sunk)}',
  '.pr-days .pr-day.st-completed::before{background:var(--c);border-color:var(--c)}',
  '.pr-days .pr-day.st-partial::before{background:linear-gradient(to top,var(--c) 50%,var(--sunk) 50%);border-color:var(--c)}',
  '.pr-days .pr-day.st-skipped::before{border-style:dotted;border-color:var(--mid);background:transparent}',
  '.pr-days .pr-day.st-missed::before{background:linear-gradient(135deg,transparent 46%,var(--mid) 46%,var(--mid) 54%,transparent 54%);border-color:var(--mid)}',
  '.pr-days .pr-day.st-scheduled::before{background:transparent;border-color:var(--c)}',
  '.pr-days button.pr-day:hover::before{box-shadow:inset 0 0 0 2px var(--accent)}',
  '.pr-days{--c:var(--accent)}.pr-days .pr-day{font-size:13px}.pr-days .pr-day.st-completed,.pr-days .pr-day.st-partial{color:var(--on-accent)}',
  '.pr-day.st-skipped{border-style:dotted}',
  /* the wheel: drawn in one box, its words real text so they never shrink */
  '.pr-wheelbox{width:100%;container-type:inline-size;border-radius:var(--r);outline:3px solid transparent;outline-offset:-3px}',
  '.pr-wheelbox.over{outline-color:var(--accent)}',
  '.pr-wheel{position:relative;width:min(100%,calc((100dvh - 180px)*1.32));aspect-ratio:132/100;margin:0 auto}',
  '.pr-wheel>svg{position:absolute;inset:0;width:100%;height:100%}',
  '.pr-wheel>svg circle{fill:none;stroke:var(--edge-2);stroke-width:.3}',
  '.pr-wheel>svg path{fill:none;stroke-width:.3;stroke-opacity:.55}',
  '.pr-hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:21%;min-width:112px;aspect-ratio:1;border-radius:50%;'
   +'border:3px solid var(--c);box-shadow:0 0 44px color-mix(in srgb,var(--c) 35%,transparent);background:var(--bg);'
   +'display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:var(--sans);color:var(--ink);font-size:20px}',
  '.pr-hub b{font-size:44px;line-height:1.05;font-weight:500;font-family:var(--num)}',
  '.pr-slot{position:absolute;transform:translateY(-22px);display:flex;align-items:flex-start;gap:8px;min-height:44px;min-width:44px;padding:0;border:0;'
   +'background:transparent;font-family:var(--sans);font-size:15px;color:var(--ink);text-align:left;max-width:27%}',
  '.pr-slot.pr-rel{flex-direction:row-reverse;text-align:right}',
  '.pr-sd{width:44px;height:44px;flex:0 0 44px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-sizing:border-box;'
   +'background:var(--c);color:var(--bg);font-weight:600;border:2px solid var(--c);box-shadow:0 0 0 7px color-mix(in srgb,var(--c) 16%,transparent)}',
  '.pr-slot.on .pr-sd{border-color:var(--ink);box-shadow:0 0 0 4px var(--ink)}',
  '.pr-empt{color:var(--dim)}.pr-empt .pr-sd{background:var(--bg);border:2px solid var(--dim);box-shadow:none}',
  '.pr-st{align-self:center;line-height:1.3;min-width:0}.pr-st small{display:block;font-size:13px;color:var(--mid)}',
  '@container (max-width:640px){.pr-wheelbox .pr-wheel{aspect-ratio:auto;width:100%;display:flex;flex-direction:column;gap:14px;padding:8px 0}'
   +'.pr-wheel>svg{display:none}.pr-wheel .pr-hub{position:static;transform:none;align-self:center;width:128px}'
   +'.pr-slot,.pr-slot.pr-rel{position:static;transform:none;max-width:none;width:100%;flex-direction:row;text-align:left;padding:0 8px}}',
  /* the cards and the choosers */
  '.pr-edit .pr-back{min-height:var(--tap)}.pr-for{margin:12px 0 4px;font-size:22px;color:var(--ink);font-family:var(--sans)}',
  '.pr-cards{display:flex;flex-direction:column;gap:8px;margin-top:10px}',
  '.pr-card{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:9px 14px;text-align:left;border:1px solid var(--edge);'
   +'border-radius:var(--r-s);background:var(--bg);font-family:var(--sans);font-size:14px;color:var(--ink);cursor:grab;user-select:none;touch-action:pan-y}',
  '.pr-card small{display:block;font-size:13px;color:var(--mid)}.pr-card em{font-style:normal;font-size:20px;color:var(--accent)}',
  '.pr-card[aria-disabled="true"]{opacity:.55;cursor:default}',
  '.pr-ghost{position:fixed;z-index:999;pointer-events:none;transform:translate(-50%,-50%) rotate(-2deg);box-shadow:var(--shadow)}',
  /* seven days in one row of the rail, each still 44 */
  '.pr-pick{display:flex;flex-wrap:wrap;gap:0;margin:0 -4px;justify-content:space-between}',
  /* a 44 target each, the circle inset from it so no two touch */
  '.pr-pick button{position:relative;z-index:0;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:var(--ink);font-family:var(--sans);font-size:14px}',
  '.pr-pick button::before{content:"";position:absolute;inset:3px;z-index:-1;box-sizing:border-box;border-radius:50%;border:1px solid var(--edge)}',
  '.pr-pick button[aria-pressed="true"]{color:var(--on-accent)}',
  '.pr-pick button[aria-pressed="true"]::before{background:var(--accent);border-color:var(--accent)}',
  '.pr-seg button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}',
  '.pr-seg{display:flex;gap:4px;padding:4px;border:1px solid var(--edge);border-radius:999px}',
  '.pr-seg button{flex:1;min-height:44px;border:0;border-radius:999px;background:transparent;color:var(--ink);font-family:var(--sans);font-size:14px}',
  '.pr-two{display:flex;gap:8px}.pr-two .btn{flex:1;min-height:var(--tap)}.pr-gap{margin-top:22px}',
  '.pr-sel-in{width:100%;min-height:var(--tap);margin-top:8px;padding:0 12px;border:1px solid var(--edge);border-radius:var(--r-s);'
   +'background:var(--bg);color:var(--ink);font-family:var(--sans);font-size:14px}',
  '.pr-edit .pr-note-ta,.pr-many+* .pr-note-ta{min-height:64px}',
  /* many people */
  /* the practitioner's centre is white in every view, inside the stage's own hairline */
  'body.tab-prac #prac{background:var(--bg);border-radius:inherit}',
  '.pr-many{width:100%;padding:8px 2px;box-sizing:border-box}',
  '.pr-trk{width:100%;overflow-x:auto}',
  '.pr-trk table{border-collapse:separate;border-spacing:0 8px;width:100%;min-width:1118px;table-layout:fixed;font-family:var(--sans);color:var(--ink)}',
  '.pr-trk thead th{font-size:13px;font-weight:500;padding:0;text-align:center}',
  '.pr-trk thead th:first-child,.pr-trk tbody th{width:150px;text-align:left;overflow-wrap:break-word}',
  '.pr-trk thead button{width:100%;min-height:44px;min-width:44px;padding:0;border:0;border-radius:var(--r-xs);background:transparent;'
   +'color:var(--mid);font-family:var(--sans);font-size:13px;line-height:1.3;cursor:pointer}',
  '.pr-trk thead button[aria-pressed="true"]{background:var(--ink);color:var(--bg)}',
  '.pr-trk tbody th{font-size:15px;font-weight:600}.pr-trk tbody th small{display:block;font-size:13px;font-weight:400;color:var(--mid);line-height:1.3}',
  '.pr-trk td{height:42px;padding:0 1px;vertical-align:middle}.pr-trk tbody th{vertical-align:middle}.pr-trk .pr-kept{width:44px;text-align:right;font-size:14px}',
  '.pr-cell{display:block;height:42px;border-radius:var(--r-xs);border:1px solid var(--edge);box-sizing:border-box}',
  /* .st-none is also a paragraph's class elsewhere, and its 10px top margin reached these */
  '.pr-cell.st-none{margin-top:0}',
  '.pr-trk td.at .pr-cell{box-shadow:0 0 0 2px var(--ink)}',
  '.pr-cell.st-completed{background:var(--accent);border-color:var(--accent)}',
  '.pr-cell.st-partial{background:linear-gradient(to top,var(--accent) 50%,transparent 50%);border-color:var(--accent)}',
  '.pr-cell.st-missed{background:linear-gradient(135deg,transparent 44%,var(--mid) 44%,var(--mid) 56%,transparent 56%);border-color:var(--mid)}',
  '.pr-cell.st-skipped{border:2px dotted var(--mid)}.pr-cell.st-scheduled{border:2px dashed var(--mid)}',
  '.pr-key{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:13px;color:var(--mid);padding-top:8px}',
  '.pr-key .pr-cell{display:inline-block;width:16px;height:16px;margin-right:8px;vertical-align:-3px}'
 ].join('\n');
 document.head.appendChild(st);}
