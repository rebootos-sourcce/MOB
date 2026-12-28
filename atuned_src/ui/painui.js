/* ============================================================
   THE PAIN MAP, SeaQ's side (engine/painmap.js reads the words). She asks one
   short thing and keeps nothing until the yes. A worked example is never
   asked, a story, a safety turn, a hurt and a loss are left to the talk, and so
   is a turn that says more than the pain itself (painBare) or runs past thirty
   words.

   THE ONE OFFER. Once a spot is kept, a later turn that touches what that part
   is about may draw one offer, as a question: a release on what is held there,
   else a ritual for the opposite act, else the quest page. It spends the same
   one offer a day the threads do (engine/threads.js), and a sharp, new or
   injury spot is never offered on.
   ============================================================ */
var PAIN_KEEP=400, PAIN_WORDS=30;
function painList(){return (CURP&&Array.isArray(CURP.painmap))?CURP.painmap:[];}
/* the addresses standing in a kept place, heaviest first, off the Body page's
   own regions. The figure is built the first time it is asked for */
function painRegs(p){
 var G=bmInit(typeof BM!=='undefined'&&BM.well||null), v=p.face==='back'?1:0;
 var all=G.reg.filter(function(r){return r.v===v&&r.nm===p.reg;});
 var one=(p.side==='l'||p.side==='r')?all.filter(function(r){return r.side===p.side;}):[];
 return one.length?one:all;}
function painHeld(p){
 var regs=painRegs(p); if(!regs.length)return [];
 return bmRegIds(regs).filter(function(i){var n=BY[i];return n&&n.cf&&n.sq>=1;}).slice(0,3);}
function painQuietTalk(v){return (typeof cqgHurt==='function'&&cqgHurt(v))||(typeof cqgLoss==='function'&&cqgLoss(v));}
function hubPainAsk(x,heard){
 var need=painNeed(x), line=painAskLine(x);
 HUB.armed={at:Date.now(),kind:need?'painq':'painadd',pid:CURP.id,pain:x,heard:String(heard).trim(),nocard:!!need};
 hubSay(line,'reading'); hubCardPaint();}
/* when her side question was last asked, so the answer to it draws no offer */
var PAIN_SIDE=0;
/* after the map question, either answer: a part with a reading is asked what happened */
function painThen(a,head){
 if(!painReadable(a.pain))return head;
 HUB.armed={at:Date.now(),kind:'painhurt',pid:CURP.id,pain:a.pain,heard:a.heard};
 return head+' '+PM_HURT_ASK;}
function painSideSay(x){
 var q=painCheckLine(x);
 if(!q||(typeof srcVetLine==='function'&&!srcVetLine(q,{kind:'reading'}).ok))return 'What was going on around that time?';
 PAIN_SIDE=Date.now(); return q;}
/* something happened to it: the kept spot goes quiet, so nothing is read into it later either */
function painHush(x){
 if(!CURP||showOnly())return false;
 var was=CURP.painmap, L=painList().slice(), s=painSpot(x,Date.now()), i=L.length-1;
 while(i>=0&&!(L[i].reg===s.reg&&L[i].face===s.face&&L[i].side===s.side))i--;
 if(i<0)return false;
 L[i]=Object.assign({},L[i],{quiet:true}); CURP.painmap=L;
 if(pSave()!==true){CURP.painmap=was; return false;}
 painPaint(); return true;}
function painHurtYes(x){painHush(x); return 'Okay. Then I won\'t read anything into it.';}
/* true when the turn was about their pain map and has been answered */
function hubPainTake(v,armed,live){
 if(!CURP||showOnly()||hubBusy()||srcSafe(v))return false;
 var k=live&&armed?armed.kind:'';
 if(k==='painhurt'){
  var h=painHappened(v);
  if(h){hubSay(h==='yes'?painHurtYes(armed.pain):painSideSay(armed.pain),'reading'); hubCardPaint(); return true;}
  live=false;}
 if(k==='painq'){
  if(HUB_NO.test(hubNorm(v))){hubSay('Okay. Nothing saved.','reading'); hubCardPaint(); return true;}
  var a=painAnswer(armed.pain,v); if(!a)return false;
  hubPainAsk(a,armed.heard); return true;}
 if(live||String(v).trim().split(/\s+/).length>PAIN_WORDS||painQuietTalk(v))return false;
 var x=painRead(v); if(x){if(!painBare(v))return false; hubPainAsk(x,v); return true;}
 var side=PAIN_SIDE; PAIN_SIDE=0;
 return side&&Date.now()-side<HUB_ARM_MS?false:painOffer(v);}
function painOffer(v){
 var p=painTouch(v,painList()); if(!p)return false;
 /* the rule stOfferNow keeps: while she is writing the talk, no offer until the picture is agreed */
 if(SRC_MODEL.state==='ready'&&srcModelConsentNow()==='yes'&&!srcPictureAgreed(SRC_CHAT.map(function(r){return r.w==='me'?{w:'me',t:r.t}:{w:'src',t:r.q||''};})))return false;
 var now=Date.now(); if(thrDaySpent(CURP.id,now,srcThrOff()))return false;
 var ids=painHeld(p), cf=ids.length?'':tqFeel(v), act=cf?actOfChild(cf):null, line, arm;
 if(ids.length){
  line='This could be part of '+p.nm+'. Do you want a short release there?';
  arm={kind:'ask',net:{name:'pain-release',intent:'qr',arg:''},ids:ids};}
 else if(act){
  line='One act for this: '+act.t+' This could be part of '+p.nm+'. Do you want a ritual for it?';
  arm={kind:'painrit'};}
 else{
  line='This could be part of '+p.nm+'. Do you want to see your quests?';
  arm={kind:'ask',net:{name:'pain-quest',intent:'questshow',arg:''}};}
 if(typeof srcLineOk==='function'&&!srcLineOk(line,{kind:'reading'}))return false;
 if(!thrOffered(CURP.id,now,true,srcThrOff()).ok)return false;
 HUB.armed=Object.assign({at:now,pid:CURP.id,heard:String(v).trim()},arm);
 hubSay(line,'reading'); hubCardPaint(); return true;}
/* the yes: the one write. A refused save puts the list back and says so */
function painKeep(x){
 if(!CURP||showOnly())return false;
 var was=CURP.painmap;
 CURP.painmap=painList().concat([painSpot(x,Date.now())]).slice(-PAIN_KEEP);
 if(pSave()!==true){if(was===undefined)delete CURP.painmap; else CURP.painmap=was; return false;}
 painPaint(); return true;}
function painDrop(ids){
 if(!CURP||showOnly())return false;
 var was=CURP.painmap;
 CURP.painmap=painList().filter(function(r){return ids.indexOf(r.id)<0;});
 if(pSave()!==true){CURP.painmap=was; return false;}
 painPaint(); return true;}
function painPaint(){if(typeof BM!=="undefined"){BM.stillKey="";BM.dirty=true;}}
cqPlug({id:'painmap',job:{
 painadd:{run:function(a){HUB.did=painKeep(a.pain); return HUB.did?painThen(a,'Added to your pain map.'):'That didn\'t save. Nothing changed.';},
  staged:function(){return true;}, no:function(a){return painThen(a,'Okay. Nothing saved.');}},
 painhurt:{run:function(a){return painHurtYes(a.pain);}, staged:function(){return true;}, no:function(a){return painSideSay(a.pain);}},
 painq:{staged:function(){return true;}},
 painrit:{run:function(){hubSetPut({}); return hubSetNext({},'');}, staged:function(){return true;}, no:'Okay. Nothing changed.'}}});
