/* ============================================================
   THE DAILY READING, WRITTEN FROM THE WHOLE RECORD, 24 December. The owner's
   "Yeah, do it for now" to the AI on our server reading a person's record,
   stories included, to write about them (DECISIONS.md, 24 December).

   engine/mirror.js builds the rows and checks the reply. This file asks, once
   a day for a profile, keeps the answer in this browser under its own key, and
   hands the Avatar page its line. It writes nothing to the record.

   IT ASKS ONLY WHEN all of these hold: signed in; the person's own record and
   not a worked example; the switch in Settings on; Use my past entries on; no
   entry in play that the safety check holds, nor the newest saved one; and a
   server that names this revision. Anything else, and any reply that fails its
   check, shows the reading the page writes itself, and says nothing about it:
   a person has no use for the plumbing. The reason is kept in MIRROR_DAY.why
   for whoever has to fix it, a code and never a word of theirs.
   ============================================================ */
var MIRROR_REVISION='day-reading-1';
var MIRROR_DAY_AT={busy:'', why:'', probe:0};
function mirrorDayOn(){return !(typeof devGet==='function'&&devGet('dayai')===false);}
function mirrorDaySet(on){
 var r=typeof devSet==='function'?devSet('dayai',!!on):{ok:false};
 if(!r||!r.ok){status('This browser would not keep that setting.','fail'); return;}
 status(on?'Daily reading by AI on. Your record is sent once a day while you are signed in.':'Daily reading by AI off. This device writes it.');}
function mirrorDayDate(){return ritToday0();}
function mirrorDayWhy(r){
 if(!CURP||showOnly()||(CURP.ex||CURP.example))return 'example';
 if(!aiOn())return 'ai-off';
 if(!r||r.unread)return 'unread';
 if(!mirrorDayOn())return 'switched-off';
 var s=typeof authSession==='function'?authSession():null; if(!s||!s.token)return 'signed-out';
 if(!srcPastOn())return 'past-off';
 var e=srcPastEntries(), z=e[e.length-1];
 if((typeof stSafe==='function'&&stSafe())||(z&&srcSafe(z.text||'')))return 'held';
 return '';}
/* the one read of the picture. The figures only the page knows are handed in */
function mirrorDayRows(r,prev){
 var mk=CURP.ui&&CURP.ui.chmask, st={}; try{st=sumStackRead(true);}catch(e){}
 return mirrorRead(CURP,{r:r,now:Date.now(),past:true,stack:st,prev:prev,mask:MASKS_READ.some(function(m){return m.nm===mk;})?mk:''});}
/* WHAT THE APP CAN OFFER TODAY, each a real place it opens. The model picks one
   by id and writes none of it, so the words on the button are always these. */
function mirrorDayActs(r){
  var A=[], add=function(t,go){if(!srcSafe(t))A.push({id:'do'+(A.length+1), t:t, go:go});};
 try{var day=ritToday0(), cl=ritChallenge({});
  chalRows(CURP).filter(function(x){return x.did.indexOf(day)<0;}).slice(0,2).forEach(function(x){
   var c=cl.filter(function(y){return 'ch:'+y.id===x.id;})[0]; if(c)add('Keep '+c.nm+' today',TAB.RITUAL);});}catch(e){}
 try{var t=ritToday(), p=t?ritSteps(t)[0]:r.darkB?ritFor(r).called:null; if(p&&p.nm)add('Practice '+p.nm,TAB.RITUAL);}catch(e){}
 add('Write in the Journal',TAB.STORY);
 if(SI.some(function(l){return !insLawRead(l.nm);}))add('Answer the next questions','questions');
 return A;}
function mirrorDayCtx(rows){return {kind:'model', text:rows.filter(function(x){return x.from!=='guess'&&x.place!=='map';}).map(function(x){return x.t;}).join(' \n')};}
/* today's reading, or null. Read again on every draw against the record as it
   is now, so a story deleted or a place turned down since takes it away. */
function mirrorDayNow(r,rows){
 if(mirrorDayWhy(r))return null;
 var k=mirrorKept(CURP.id); if(!k||!k.read||k.day!==mirrorDayDate())return null;
 if(!mirrorAlive(k.cites,rows))return null;
 var x=k.read, c=mirrorDayCtx(rows);
 if(![x.line].concat(x.parts).every(function(p){return srcLineOk(p.text,c);}))return null;
 return {line:x.line, parts:x.parts, act:(k.acts||[]).filter(function(a){return a.id===x.do;})[0]||null};}
/* THE DAY'S LINE FOR THE AVATAR'S INSIGHT (avInsSay, ui/avinsight.js), 1 January 2027: {h, a, go}, or null. key is Whole, a
   point or a tile, side is be or rel. The model writes one line for the whole person today, so it answers for Whole on the
   Becoming side and for nothing else; a server that writes one for a point and a side answers here. */
function mirrorDayLine(r,key,side){
 if(key!=='whole'||side!=='be')return null;
 var why=mirrorDayWhy(r); if(why){MIRROR_DAY_AT.why=why; return null;}
 /* one read of the picture serves both, so a repaint costs it once */
 var k=mirrorKept(CURP.id), prev=k?(k.day===mirrorDayDate()?k.prev:k.snap)||null:null, rows=mirrorDayRows(r,prev);
 mirrorDayAsk(r,rows,prev);
 var d=mirrorDayNow(r,rows); if(!d)return null;
 return {h:d.line.text, a:d.act?d.act.t:'', go:d.act?d.act.id:'', ai:true};}
/* its one thing to do, a real place in the app */
function mirrorDayGo(id){
 var k=mirrorKept(CURP.id), a=k&&(k.acts||[]).filter(function(x){return x.id===id;})[0]; if(!a)return;
 if(a.go==='questions')cqTalkPress(); else setTab(a.go);}
/* rows and prev are the picture mirrorDayLine just read. prev is the last
   reading of an EARLIER day, which is what today is compared with */
function mirrorDayAsk(r,all,prev){
 var p=CURP, pid=p.id, now=Date.now(), day=mirrorDayDate(), k=mirrorKept(pid);
 if(MIRROR_DAY_AT.busy||now-MIRROR_DAY_AT.probe<6e4)return null;
 var rows=mirrorView(all), print=mirrorPrint(rows,p);
 if(rows.length<2||!mirrorDue(k,day,print,now))return null;
 var acts=mirrorDayActs(r), snap=mirrorSnap(p,{r:r,now:now});
 MIRROR_DAY_AT.busy=pid; MIRROR_DAY_AT.probe=now;
 var done=function(why){MIRROR_DAY_AT.busy=''; MIRROR_DAY_AT.why=why;};
 return authTalkState().then(function(s){
  if(!s.on||!s.dayReady)return done('server-off');
  if(srcModelConsent(SRC_MODEL.page||srcModelDefaultGrant(s.by),s.by)!=='yes')return done('declined');
  if(CURP!==p||mirrorDayWhy(computeSeen()))return done('moved');
  /* counted before it leaves, so a page closed half way still spent one */
  var kept={day:day, print:print, read:null, cites:[], acts:[], prev:prev, snap:snap, tries:(k&&k.day===day?k.tries:0)+1, at:now};
  if(k&&k.day===day&&k.read){kept.read=k.read; kept.cites=k.cites; kept.acts=k.acts; kept.print=k.print;}
  if(!mirrorKeep(pid,kept))return done('store');
  return authDayRead({dayRevision:MIRROR_REVISION, device:authVoiceDevice(), items:rows.map(mirrorSend),
   actions:acts.map(function(a){return {id:a.id,t:a.t};}), provider:s.by, consentVersion:2}).then(function(x){
   if(!x.ok)return done('refused:'+x.code);
   var c=mirrorCheck(x.day,rows,acts);
   /* a quote of a swapped name, place or number is read against what was sent */
   if(!c.ok&&x.asSent){var s=mirrorCheck(x.asSent.day,mirrorAsSent(rows,x.asSent.items),acts);
    if(s.ok)c={ok:true, why:'', day:aiBack(s.day)};}
   if(!c.ok)return done('dropped:'+c.why);
   if(!profFind(pid)||!mirrorDayOn())return done('moved');
   kept.read=c.day; kept.cites=mirrorCites(c.day,rows); kept.print=print;
   kept.acts=acts.filter(function(a){return a.id===c.day.do;});
   if(!mirrorKeep(pid,kept))return done('store');
   done('');
   if(CURP===p&&typeof avsPanePaint==='function')avsPanePaint();});
 }).catch(function(){done('error');});}
