/* ============================================================
   WHAT CQ REMEMBERS, ON THE PAGE. 25 December. engine/memory.js picks, words
   and checks; this asks, once a turn, and saves on the yes. The talk calls it
   in five guarded places and holds none of it:
     memCur       srcPaint: the turn that is about the memory, or null
     memHello     srcThrOffer: the first line, or null
     memBriefNow  srcPersonBriefNow: what the reply model may be told today
     memShown     srcPersonBriefNow: may this old entry or thread go with it
     memLand      srcModelLand: a written reply, held to it
   A question of the memory's own is a row like a plucked phrase's (key pluck|m),
   so it is said by the device and that turn makes no request.

   HOW LITTLE IT ASKS, the team's picks: one thing to keep a talk, and one link
   to an old thread a talk. A name is asked about where it is said, on a calm
   turn, never in the first two; one that came up with something heavy waits for
   a goodbye. A thread is asked about at a goodbye only. A question they talk
   past is dropped and nothing is kept. Page memory; a new talk empties it.
   ============================================================ */
var MEM={first:null,row:null,cur:null,ask:null,asked:false,fact:null,linked:false,last:'',hello:'',n:0};
function memOwn(){return typeof CURP!=='undefined'&&!!CURP&&(typeof avOwn!=='function'||avOwn())&&!(typeof showOnly==='function'&&showOnly())&&!stSafe();}
/* one write, saved, or put back as it was and said so */
function memSave(fn){
 var was=CURP.memory, out=fn(CURP);
 if(out&&out.ok===false){CURP.memory=was; return false;}
 if(pSave())return true;
 CURP.memory=was; if(typeof statusSaved==='function')statusSaved(); return false;}
/* the thread this talk is on, as the ledger holds it, when it may be asked about */
function memThread(){
 var r=thrRows(CURP.id).filter(function(x){return SRC_THR.told.indexOf(x.id)>=0||SRC_THR.pin&&SRC_THR.pin.id===x.id;})[0];
 if(!r||r.loss||r.open===false||thrQuiet(r,Date.now()))return null;
 var x={k:'thread',p:r.p,ref:r.id}, e=[]; memValidate(e,{kept:[{id:'m0',k:x.k,p:x.p,ref:x.ref,t:0}]});
 return !e.length&&memFresh(CURP,x)?x:null;}
/* their own name is not somebody in their life */
function memHeard(t){
 var x=memHears(t), own=x&&x.k==='person'?srcModelStrip(x.p,srcModelWho(CURP,authSession())).text:'';
 return x&&(x.k!=='person'||own===x.p)&&memFresh(CURP,x)?x:null;}
function memHello(){
 if(!memOwn()||SRC_CHAT.some(function(r){return r.w==='me';})||STV.typed)return null;
 var first=capName(String((CURP.who&&CURP.who.first)||'').trim().split(/\s+/)[0]);
 var o=memOffer(CURP,Date.now(),{name:first,rows:thrRows(CURP.id),spent:thrDaySpent(CURP.id,Date.now(),srcThrOff())}); if(!o)return null;
 return {pid:CURP.id,mem:o.row.id,k:o.row.k,row:{id:o.row.ref||o.row.id,p:o.row.p},say:o.line,ctx:{kind:'friend',text:o.row.p+' '+first,last:''}};}
function memCur(turn){
 var u=srcLatestUserTurn(); if(!u||!memOwn())return null;
 var first=SRC_CHAT.filter(function(r){return r.w==='me';})[0];
 if(MEM.first!==first)MEM={first:first,row:null,cur:null,ask:null,asked:false,fact:null,linked:false,last:'',hello:SRC_THR.pending&&SRC_THR.pending.mem||'',hk:SRC_THR.pending&&SRC_THR.pending.k,hr:SRC_THR.pending&&SRC_THR.pending.row,n:MEM.n};
 if(MEM.row===u&&MEM.t===u.t)return MEM.cur;
 /* the end of a sentence that was still coming: the question about its first half goes */
 if(MEM.row===u&&MEM.cur&&MEM.ask&&MEM.ask.q===MEM.cur.q)MEM.ask=null;
 MEM.row=u; MEM.t=u.t; MEM.cur=null;
 var line=''; try{line=memStep(u,turn)||'';}catch(e){line='';}
 if(!line)return null;
 var ctx=srcTalkCtx({kind:'friend'}); ctx.text+='\n'+memOf(CURP).kept.map(function(x){return x.p;}).join('\n');
 if(!srcLineOk(line,ctx)){MEM.ask=null; return null;}
 MEM.cur={w:'src',key:'pluck|m'+(++MEM.n),q:line,mv:turn.move,mCtx:ctx};
 if(MEM.ask&&!MEM.ask.q)MEM.ask.q=line;
 SRC_THR.held=null;
 return MEM.cur;}
function memPin(ref,p){SRC_THR.active=p; if(ref)SRC_THR.pin={id:ref,p:p,t:Date.now()}; SRC_THR.first=null;}
function memStep(u,turn){
 var t=u.t, now=Date.now(), prev=null, me=SRC_CHAT.filter(function(r){return r.w==='me';}).length, i, x;
 for(i=SRC_CHAT.indexOf(u)-1;i>=0&&!prev;i--)if(SRC_CHAT[i].w==='src')prev=SRC_CHAT[i];
 var ans=memAnswer(t), ask=MEM.ask, hello=me===1?MEM.hello:''; MEM.ask=null;
 /* the hello's one question. It is left alone for a week whatever they said */
 if(hello){
  x=memOf(CURP).kept.filter(function(y){return y.id===hello;})[0];
  if(x&&ans==='drop')return memForgetAsk(x.id);
  if(x)memSave(function(p){memRest(p,hello,now);});
  if(x&&ans==='no')return 'Okay. What do you want to talk about?';
  if(x&&ans==='yes'){memPin(x.ref,x.p); return x.k==='want'?'Okay. What\u2019s the next bit of it?':'Okay. What\u2019s happened with it since?';}}
 /* an answer counts only straight after the question */
 if(ask&&prev&&prev.q===ask.q){
  if(ask.del){
   if(ans==='yes'||ans==='drop'){memSave(function(p){memDrop(p,ask.del);}); return memOf(CURP).kept.some(function(y){return y.id===ask.del;})?'':'Okay. It\u2019s gone.';}
   if(ans)return 'Okay. I kept it.';}
  else if(ask.link){
   if(ans==='yes'){memPin(ask.x.ref,ask.x.p); return 'Okay. What happened this time?';}
   if(ans==='drop')return memForgetAsk(ask.x.id);
   if(ans==='no'){memSave(function(p){memRest(p,ask.x.id,now);}); return 'Okay. What is this one about?';}}
  else{
   if(ans==='yes')return memStore(ask.x,now);
   if(ans){memSave(function(p){memNo(p,ask.x);}); if(ask.x.ref)thrRest(CURP.id,{id:ask.x.ref,p:ask.x.p},now,true); return 'Okay. I won\u2019t.';}}}
 /* what they say about it out loud */
 x=memTold(t,CURP,MEM.last);
 if(x&&x.do==='list')return memList(CURP);
 if(x&&x.do==='keep')return memStore(x.x,now);
 if(x&&x.do==='drop')return memForgetAsk(x.id);
 if(/\b(?:come back to|pick up|go back to|carry on with) (?:this|that|it) (?:next time|later|tomorrow|another time|another day)\b/i.test(t)&&t.split(/\s+/).length<=14&&(x=memThread()))return memStore(x,now);
 var rd=srcTurnRead(), bye=/\b(?:bye|goodbye|good ?night|see (?:you|ya)|talk (?:later|tomorrow|soon)|got to go|gotta go|have to go)\b/i.test(t)&&t.split(/\s+/).length<=9&&!/\?/.test(t);
 var fact=bye?null:memHeard(t); if(fact)MEM.fact=fact;
 if(bye){
  if(MEM.asked||rd.act||srcSafe(srcConvText()))return '';
  x=memThread()||(MEM.fact&&memFresh(CURP,MEM.fact)?MEM.fact:null); if(!x)return '';
  MEM.asked=true; MEM.ask={x:x}; return memAsk(x);}
 var quiet=!!(rd.act||rd.deep||turn.act||u.ask||SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE||SRC_CPRESS||catchMis(u)||lucHush(t)||srcShiftAsk(t)||stOfferNow()||!/^(?:ask|listen)$/.test(turn.move)||srcNoAsk(null)||lucNamed(t)||ans);
 if(quiet)return '';
 /* today beside a thread they kept, once a talk and not after the hello asked */
 if(!MEM.linked&&!MEM.hello&&t.split(/\s+/).length<=16){
  x=memTouches(CURP,t,now,{rows:thrRows(CURP.id),not:MEM.last?[MEM.last]:[]});
  if(x){MEM.linked=true; MEM.ask={x:x.row,link:1}; return x.line;}}
 if(fact&&!MEM.asked&&me>=3&&memCalm(t)&&t.split(/\s+/).length<=16){MEM.asked=true; MEM.ask={x:fact}; return memAsk(fact);}
 return '';}
/* DELETING ASKS FIRST, 25 December */
function memForgetAsk(id){var q='Do you want me to forget that for good?'; MEM.ask={del:id,q:q}; return q;}
function memStore(x,now){
 var id=''; if(!memSave(function(p){var w=memKeep(p,x,now); if(w.ok)id=w.row.id; return w;}))return '';
 MEM.last=id; MEM.asked=true; return 'Okay. Kept.';}
/* ---- what goes, and what comes back ---- */
function memTalk(t){return srcConvText()+'\n'+String(t||'');}
function memBriefNow(t){return memOwn()?memBrief(CURP,memTalk(t)):[];}
function memShown(text,t){return !CURP||!memHides(CURP,text,memTalk(t));}
function memLand(line,row){
 if(!line||!CURP)return line;
 var u=srcLatestUserTurn(), prev='';
 for(var i=SRC_CHAT.indexOf(row)-1;i>=0&&!prev;i--)if(SRC_CHAT[i].w==='src')prev=SRC_CHAT[i].q||'';
 return memReply(CURP,line,{now:u?u.t:'',prev:prev,talk:memTalk('')});}
/* ---- Settings, Privacy: every row, and a way out of each ---- */
function memListHtml(){
 var r=CURP?memOf(CURP).kept:[];
 return accGroup('What SeaQ remembers',r.length?r.map(function(x){return '<div class="ac-row ac-act"><span class="ac-rl">'+esc(memSay(x))
   +'</span><button class="btn" type="button" data-memdrop="'+esc(x.id)+'" aria-label="Remove: '+esc(memSay(x))+'">Remove</button></div>';}).join(''):accRow('Nothing yet',''),
  'Kept only after you say yes, in your record. Remove takes one out here. It stays in the stories you wrote it in.');}
function memWire(host,again){
 host.querySelectorAll('[data-memdrop]').forEach(function(b){b.onclick=function(){
  if(!CURP||(typeof avOwn==='function'&&!avOwn()))return;
  var id=b.getAttribute('data-memdrop');
  if(memSave(function(p){memDrop(p,id);})){again(); if(typeof status==='function')status('Removed.');}};});}
