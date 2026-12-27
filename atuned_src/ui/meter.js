/* ============================================================
   THE DASHBOARD'S COUNTS, THE APP'S HALF. SWITCHED OFF.

   The owner, 26 December: how long a person records for, how many statements
   they put in, how many quests and rituals they take on, where they stop, who
   came through the quiz and who came from elsewhere.

   TOTALS AND NEVER A TRAIL. This browser sorts what it did into size bands and
   holds them under source.meter, never on the record, so an export, a sync or
   an import cannot carry them. What leaves is a code, a band number and how
   many, through ui/auth.js (authMeter), with no sign in key, account, device
   code or name. No story words, feelings, places, or the name of anything: a
   quest is "a quest". The one word that can leave is a website's name or a
   link tag the owner made.

   OFF UNTIL HE SAYS SO AND THE PRIVACY PAGE SAYS IT. While METER_ON is false
   every function here returns on its first line: nothing is held, nothing is
   sent and no control is drawn. funnel/BUILD-single.sh reads the same line, so
   turning it on is this one line and a publish.

   THE SAFETY STOP LEAVES NO MARK. While it stands nothing is added or sent,
   and the talk, the recording and the visit it fell in are dropped whole, so
   it can never be read off a chart as a place people stop.
   ============================================================ */
const METER_ON=false;
var MTR_KEY='source.meter', MTR_DOOR='source.door';
/* the closed list: code, lowest band, highest band. The server holds the same
   list and refuses a whole bundle for one band outside it */
var MTR_BANDS={'door':[0,4],'door.join':[0,4],'gap':[0,6],'back':[0,2],'week':[1,7],'visit.min':[0,5],
 'rec.sec':[0,6],'rec.end':[0,3],'say.count':[0,5],'say.how':[0,2],'talk.turns':[0,5],'talk.end':[0,3],
 'rit.plan':[0,6],'rit.done':[0,2],'rit.stop':[0,4],'rit.quit':[0,5],
 'quest.answer':[0,4],'quest.on':[0,3],'quest.quit':[0,5],'quest.done':[0,1],
 'rel.stop':[1,7],'rel.done':[0,1],'page.last':[0,19],'page.back':[0,19]};
/* sent as soon as they happen: a person who never comes back still counts */
var MTR_NOW={'door':1,'door.join':1,'door.host':1,'door.tag':1,'gap':1,'back':1};
var MTR_ROWS=40, MTR_BYTES=2048, MTR_MOST=100;
/* a talk nobody has added to for this long went quiet, and a page put away
   this long is a new visit when it comes back */
var MTR_QUIET_MS=600000, MTR_AWAY_MS=1800000;
var MTR={at:0, hid:0, rec:null, talk:0, talkAt:0, pressed:false, spoke:false, typed:false, safe:false, tab:null, tabAt:0, out:{}, wired:false, how:null};

/* ---------------- the store ---------------- */
function mtRead(){
 var m=null; try{m=JSON.parse(STORE.get(MTR_KEY)||'null');}catch(e){}
 if(!m||typeof m!=='object')m={v:1};
 if(!m.q||typeof m.q!=='object')m.q={};
 return m;}
function mtWrite(m){ try{STORE.set(MTR_KEY,JSON.stringify(m));}catch(e){} }
/* the person's own switch, and the owner's own use is not a user's */
function mtLive(){
 if(!METER_ON||typeof STORE_BOUND==='undefined'||!STORE_BOUND)return false;
 if(typeof planOwnerOn==='function'&&planOwnerOn()===true)return false;
 return !mtRead().off;}
function mtHeld(){
 var h=(typeof stSafe==='function'&&stSafe())||(typeof SRC_SAFE_UP!=='undefined'&&SRC_SAFE_UP)
  ||(typeof CRISIS!=='undefined'&&CRISIS.open);
 if(h)mtSafe();
 return !!h;}
function mtSafe(){
 if(!METER_ON)return;
 MTR.safe=true; MTR.talk=0; MTR.spoke=MTR.typed=false; if(MTR.rec)MTR.rec.safe=true;
 if(typeof STORE_BOUND!=='undefined'&&STORE_BOUND){
  var m=mtRead(); if(m.visit){m.visit={safe:1}; mtWrite(m);}}}

/* ---------------- a value into its band ---------------- */
function mtStep(v,tops){var i=0; while(i<tops.length&&v>tops[i])i++; return i;}
function mtBand(code,v){
 if(code==='rec.sec')return v<5?0:1+mtStep(v,[15,30,60,120,300]);
 if(code==='say.count'||code==='talk.turns')return mtStep(v,[1,3,6,10,20]);
 if(code==='rit.plan')return v<=4?v:v<=7?5:6;
 if(code==='rit.quit'||code==='quest.quit')return mtStep(v,[1,3,7,13,28]);
 if(code==='quest.on')return Math.min(v,3);
 if(code==='gap')return mtStep(v,[0,1,3,7,14,30]);
 if(code==='back')return mtStep(v,[1,3]);
 if(code==='visit.min')return v<1?0:v<4?1:v<11?2:v<21?3:v<41?4:5;
 return v;}
/* holds one count. Answers the band it went in, or null when nothing was held */
function mtAdd(code,value){
 if(!mtLive()||mtHeld())return null;
 var b=mtBand(code,value);
 if(code!=='door.host'&&code!=='door.tag'){
  var t=MTR_BANDS[code]; if(!t||b!==Math.floor(b)||b<t[0]||b>t[1])return null;}
 var m=mtRead(), k=code+'|'+b;
 m.q[k]=(m.q[k]||0)+1; mtWrite(m);
 if(MTR_NOW[code])mtFlush('now');
 return b;}
/* taken back before it left: a ritual deleted and then put back */
function mtUndo(code,band){
 if(!mtLive()||band==null)return;
 var m=mtRead(), k=code+'|'+band;
 if(!m.q[k])return;
 if(--m.q[k]<1)delete m.q[k];
 mtWrite(m);}

/* ---------------- sending ----------------
   how: 'now' only the rows that cannot wait, 'all' everything held, 'hide' the
   same as the page is put away. A row leaves the store on a yes, stays when
   there is no connection, and goes on a 400, or one bad row would block every
   bundle after it. On 'hide' it is taken out as it is sent and put back on a
   failure, because a page that is closing never hears the yes and would send
   the same rows again on the next open. */
function mtTake(rows,sign){
 var m=mtRead();
 rows.forEach(function(r){var k=r[0]+'|'+r[1], n=(m.q[k]||0)+sign*r[2]; if(n>0)m.q[k]=n; else delete m.q[k];});
 mtWrite(m);}
function mtRows(how){
 var q=mtRead().q, all=[];
 Object.keys(q).forEach(function(k){
  var at=k.indexOf('|'), code=k.slice(0,at), v=k.slice(at+1), n=Math.min(MTR_MOST,q[k]-(MTR.out[k]||0));
  if(how==='now'&&!MTR_NOW[code])return;
  if(n>0)all.push([code,code==='door.host'||code==='door.tag'?v:+v,n]);});
 var packs=[], cur=[];
 all.forEach(function(r){
  if(cur.length&&(cur.length>=MTR_ROWS||new Blob([JSON.stringify({v:1,c:cur.concat([r])})]).size>MTR_BYTES)){packs.push(cur); cur=[];}
  cur.push(r);});
 if(cur.length)packs.push(cur);
 return packs;}
function mtFlush(how){
 if(!mtLive()||mtHeld()||!authMeterMay()||navigator.onLine===false)return;
 mtRows(how).forEach(function(rows){
  var hide=how==='hide', mark=function(s){rows.forEach(function(r){var k=r[0]+'|'+r[1]; MTR.out[k]=(MTR.out[k]||0)+s*r[2];});};
  if(hide)mtTake(rows,-1); else mark(1);
  authMeter(rows,hide).then(function(res){
   if(!hide)mark(-1);
   if(!mtLive())return;
   if(res.status===400&&window.console)console.warn('[atuned] counts refused, dropped',res.body&&res.body.error);
   if(res.ok||res.status===400){ if(!hide)mtTake(rows,-1); }
   else if(hide)mtTake(rows,1);});});}

/* METER-DOOR */
/* WHERE A BROWSER CAME FROM, written once by the first page it opens: the
   front page, the quiz or the app. The funnel pages only write it on the
   device (BUILD-single.sh copies this block into them); the app sends it. A
   browser that used the app before this existed is marked old and never
   counted as new. k is the door: 0 our quiz, 1 a tagged link, 2 another
   website (its name only), 3 a share, 4 typed or unknown. */
function mtDoorWrite(page){
 try{
  var s=localStorage, m=JSON.parse(s.getItem('source.meter')||'null');
  if((m&&m.off)||s.getItem('source.door'))return;
  var d;
  if(s.getItem('source.tab')||s.getItem('source.landed')||s.getItem('source.counted'))d={old:1};
  else{
   var from=new URLSearchParams(location.search).get('from'), host='';
   try{host=new URL(document.referrer).hostname.toLowerCase().replace(/\.$/,'').replace(/^www\./,'');}catch(e){}
   if(host===location.hostname.replace(/^www\./,'')||host==='atuned.world')host='';
   if(from!==null){
    from=from.trim().toLowerCase();
    d=from==='share'?{k:3}:{k:1};
    if(d.k===1&&/^[a-z0-9][a-z0-9-]{0,29}$/.test(from))d.tag=from;
   }else if(host){
    d={k:2};
    if(/^(?=.{1,60}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,22}[a-z0-9]$/.test(host))d.host=host;
   }else d={k:page==='quiz'||/^#r=/.test(location.hash)?0:4};
  }
  s.setItem('source.door',JSON.stringify(d));
 }catch(e){}}
/* /METER-DOOR */
function mtDoorRead(){ try{return JSON.parse(STORE.get(MTR_DOOR)||'null');}catch(e){return null;} }
function mtDoorKeep(d){ try{STORE.set(MTR_DOOR,JSON.stringify(d));}catch(e){} }
function mtDoorSend(){
 var d=mtDoorRead(); if(!d||d.old||d.sent||!mtLive()||mtHeld())return;
 /* marked first, so a tab opened beside this one does not count it twice */
 mtDoorKeep({k:d.k, sent:1, join:d.join});
 mtAdd('door',d.k); if(d.host)mtAdd('door.host',d.host); if(d.tag)mtAdd('door.tag',d.tag);}
/* called by authEnter on a new account */
function mtJoin(){
 var d=mtDoorRead(); if(!d||d.old||d.join||!mtLive())return;
 if(mtAdd('door.join',d.k)!==null){var now=mtDoorRead()||d; now.join=1; mtDoorKeep(now);}}

/* ---------------- days ---------------- */
/* the first open of a day: how long since the last, the first return inside a
   week, the eighth day's count of the first seven, and how much of the last
   day's plan was done */
function mtDay(){
 if(!mtLive())return;
 var m=mtRead(), t=pracDay(Date.now()), was=m.last, d=mtDoorRead(), add=[];
 if(was===t||was>t)return;
 m.last=t;
 if(was==null){ if(d&&!d.old){m.first=t; m.days=[t]; add.push(['gap',0]);} }
 else{
  add.push(['gap',t-was]);
  if(m.first!=null){
   var n=t-m.first;
   if(n<7)(m.days||(m.days=[])).push(t);
   if(!m.back&&n<=7){m.back=1; add.push(['back',n]);}
   if(!m.week&&n===7){m.week=1; add.push(['week',(m.days||[]).length]);}}}
 mtWrite(m);
 add.forEach(function(a){mtAdd(a[0],a[1]);});
 if(was!=null)mtRitDone(was);}
function mtOwn(){ return typeof ritOwn==='function'&&ritOwn()&&!!CURP; }
function mtRitDone(day){
 if(!mtOwn())return;
 var plan=ritPlans().filter(function(p){return ritCovers(p,day);}), n=0;
 if(!plan.length)return;
 plan.forEach(function(p){var e=ritEntryFor(p,day); if(e&&ritIsDone(e.x))n++;});
 mtAdd('rit.done',n===0?0:n<plan.length?1:2);}
/* once a day, as the page is put away: the plan and the quests running */
function mtDaySnap(){
 var m=mtRead(), t=pracDay(Date.now());
 if(m.snap===t||!mtOwn()||mtHeld())return;
 m.snap=t; mtWrite(m);
 mtAdd('rit.plan',ritPlans().filter(function(p){return ritCovers(p,t);}).length);
 mtAdd('quest.on',questRuns(CURP).filter(function(r){return questState(r).status==='active';}).length);}

/* ---------------- the visit ---------------- */
function mtVisit(m){ return m.visit||(m.visit={ms:0, tab:null, backs:{}}); }
function mtVisitSave(){
 if(!MTR.at||!mtLive())return;
 var held=mtHeld(), m=mtRead(), v=mtVisit(m);
 if(held||MTR.safe||v.safe)m.visit={safe:1};
 else{v.ms+=Date.now()-MTR.at; v.tab=S.tab;}
 mtWrite(m);}
function mtVisitClose(){
 if(!mtLive())return;
 var m=mtRead(), v=m.visit;
 if(!v)return;
 delete m.visit; mtWrite(m);
 if(v.safe)return;
 if(v.ms)mtAdd('visit.min',v.ms/60000);
 if(v.tab!=null)mtAdd('page.last',v.tab);
 Object.keys(v.backs||{}).forEach(function(k){for(var i=0;i<v.backs[k];i++)mtAdd('page.back',+k);});}
/* called by setTab. A page opened and left inside five seconds */
function mtTab(k){
 if(!mtLive())return;
 if(k===MTR.tab)return;
 var now=Date.now();
 if(MTR.tabAt&&now-MTR.tabAt<5000&&!mtHeld()&&!MTR.safe&&MTR.tab>=0&&MTR.tab<=19){
  var m=mtRead(), v=mtVisit(m); if(!v.safe){v.backs[MTR.tab]=(v.backs[MTR.tab]||0)+1; mtWrite(m);}}
 MTR.tab=k; MTR.tabAt=typeof isBooted==='function'&&isBooted()?now:0;}

/* ---------------- recording and talk ---------------- */
/* called by stMicAnnounce, which every opening and closing of the microphone
   passes through, and by the box's own microphone (ui/discovermerge.js) */
function mtMic(on){
 if(!mtLive())return;
 if(on){MTR.rec={at:Date.now(), heard:0, saved:0, safe:mtHeld()}; MTR.pressed=false; return;}
 var r=MTR.rec; MTR.rec=null;
 if(!r||r.safe||mtHeld())return;
 if(r.refused){mtAdd('rec.end',3); return;}
 var box=document.getElementById('mjin'), left=(ST_TEXT||'').trim()||(box&&box.value.trim());
 mtAdd('rec.sec',Math.round((Date.now()-r.at)/1000));
 mtAdd('rec.end',r.saved||(r.heard&&left)?0:r.heard?1:2);
 /* turning to the keyboard carries the same talk on */
 if(!(typeof STV!=='undefined'&&STV.typed))mtTalkEnd(MTR.pressed?0:1);}
function mtHeard(){ if(MTR.rec){MTR.rec.heard++; MTR.spoke=true;} }
function mtPress(){ MTR.pressed=true; }
function mtRefused(){ if(!mtLive())return; if(MTR.rec)MTR.rec.refused=true; else mtAdd('rec.end',3); }
/* called by srcTurnCommit, the one writer of a person's turn */
function mtSaidTurn(v){
 if(!mtLive())return;
 if(typeof srcSafe==='function'&&srcSafe(v)){mtSafe(); return;}
 if(mtHeld())return;
 if(MTR.talk&&Date.now()-MTR.talkAt>MTR_QUIET_MS)mtTalkEnd(1);
 MTR.talk++; MTR.talkAt=Date.now();
 if(typeof ST_LISTEN!=='undefined'&&ST_LISTEN&&!(typeof STV!=='undefined'&&STV.typed))mtHeard(); else MTR.typed=true;}
/* why: 0 said stop, 1 went quiet, 2 left the page, 3 on to a release */
function mtTalkEnd(why){
 var n=MTR.talk; MTR.talk=0;
 if(!n||!mtLive()||mtHeld())return;
 mtAdd('talk.turns',n);
 mtAdd('talk.end',Date.now()-MTR.talkAt>MTR_QUIET_MS?1:why);}
/* called by stCommit once the story is on the record. The words are counted
   here and go nowhere */
function mtStory(text,safe){
 if(!mtLive())return;
 if(safe){mtSafe(); return;}
 var spoke=MTR.spoke, typed=MTR.typed; MTR.spoke=MTR.typed=false;
 if(MTR.rec)MTR.rec.saved=1;
 if(mtHeld())return;
 var n=String(text).split(/[.!?\n]+/).filter(function(s){return /[A-Za-z0-9]/.test(s);}).length;
 mtAdd('say.count',n||1);
 if(spoke||typed)mtAdd('say.how',spoke&&typed?2:spoke?0:1);}

/* ---------------- rituals, quests, releases ---------------- */
/* a ritual taken out of the plan for good: the day it was on */
function mtRitQuit(from){
 var d=from?pracDay(from):null;
 return d==null?null:mtAdd('rit.quit',Math.max(1,pracDay(Date.now())-d+1));}
/* a spoken ritual put down: i and n are steps, j the line inside the step */
function mtRitStop(i,j,n){
 if(i>=n-1&&i>0)return;
 mtAdd('rit.stop',!i&&!j?0:1+Math.min(3,Math.floor(4*i/n)));}
/* Save and Add to ritual leave the same steps on a run, an accept with no
   start, so questRight (ui/questui.js) says which it is around its own save */
function mtQuestHow(how){MTR.how=how;}
/* bound to questKeep (engine/quest.js), the one saver of every quest act */
function mtQuestKept(before,after){
 if(!mtLive()||mtHeld())return;
 var had={};
 ((before&&before.quests&&before.quests.runs)||[]).forEach(function(r){r.steps.forEach(function(s){had[r.id+' '+s.id]=1;});});
 ((after&&after.quests&&after.quests.runs)||[]).forEach(function(r){
  var acts={}; r.steps.forEach(function(s){if(!had[r.id+' '+s.id])acts[s.act]=1;});
  if(acts.accepted)mtAdd('quest.answer',acts.started?0:MTR.how==='save'?1:2);
  if(acts.declined)mtAdd('quest.answer',3);
  /* one saved and never started was never on, so deleting it is not a quit */
  if(acts.cancelled&&r.steps.some(function(s){return s.act==='started';})){var at=questState(r).acceptedAt; if(at)mtAdd('quest.quit',Math.max(1,pracDay(Date.now())-pracDay(at)+1));}
  if(acts.completed){var d=questRunDef(r); if(d)mtAdd('quest.done',d.kind==='side'?1:0);}});}
if(typeof bindQuestKept==='function')bindQuestKept(mtQuestKept);
/* a release left part way: the channel lit on the line it stopped at, one of
   the six words, or 7 for the reframe */
function mtRelStop(truth,pass){ mtAdd('rel.stop',truth?7:pass>0?(pass-1)%6+1:1); }

/* ---------------- the switch ---------------- */
function mtShareOn(){ return !mtRead().off; }
/* off forgets everything held, the door too, and this browser is never
   counted as a new one again */
function mtShareSet(on){
 if(!METER_ON)return false;
 var want=JSON.stringify(on?{v:1,q:{}}:{v:1,off:1});
 try{ STORE.set(MTR_KEY,want); if(!on)STORE.set(MTR_DOOR,'{"old":1}'); MTR.talk=0; MTR.rec=null;
  return STORE.get(MTR_KEY)===want; }catch(e){ return false; }}

/* ---------------- boot ---------------- */
/* early, before anything writes source.tab or takes #r= off the address */
function mtBoot(){ if(mtLive())mtDoorWrite('app'); }
function mtHide(closing){
 if(!mtLive())return;
 if(closing&&MTR.rec)mtMic(false);
 if(closing||!(typeof ST_LISTEN!=='undefined'&&ST_LISTEN))mtTalkEnd(2);
 if(MTR.at){mtVisitSave(); MTR.at=0; MTR.hid=Date.now(); mtDaySnap();}
 mtFlush('hide');}
function mtShow(){
 if(!mtLive()||MTR.at)return;
 if(MTR.hid&&Date.now()-MTR.hid>MTR_AWAY_MS){mtVisitClose(); MTR.safe=false;}
 MTR.at=Date.now(); mtDay();}
/* late, once the record is loaded and the opening page is up */
function mtOpen(){
 if(!mtLive())return;
 MTR.at=Date.now();
 mtDoorSend(); mtVisitClose(); mtDay(); mtFlush('all');
 if(MTR.wired)return;
 MTR.wired=true;
 document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden')mtHide(false); else mtShow(); });
 window.addEventListener('pagehide',function(){mtHide(true);});
 window.addEventListener('pageshow',mtShow);
 document.addEventListener('input',function(e){var id=e.target&&e.target.id; if(id==='sttext'||id==='mjin')MTR.typed=true;},true);}
