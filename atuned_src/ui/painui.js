/* ============================================================
   THE PAIN MAP, SeaQ's side (engine/painmap.js reads the words). She asks one
   short thing and keeps nothing until the yes. A worked example is never
   asked, a story, a safety turn, a hurt and a loss are left to the talk, and a
   turn over thirty words is a story and not a report.
   ============================================================ */
var PAIN_KEEP=400, PAIN_WORDS=30;
function painList(){return (CURP&&Array.isArray(CURP.painmap))?CURP.painmap:[];}
function painQuietTalk(v){return (typeof cqgHurt==='function'&&cqgHurt(v))||(typeof cqgLoss==='function'&&cqgLoss(v));}
function hubPainAsk(x,heard){
 var need=painNeed(x), line=painAskLine(x);
 HUB.armed={at:Date.now(),kind:need?'painq':'painadd',pid:CURP.id,pain:x,heard:String(heard).trim(),nocard:!!need};
 hubSay(line,'reading'); hubCardPaint();}
/* true when the turn was about their pain map and has been answered */
function hubPainTake(v,armed,live){
 if(!CURP||showOnly()||hubBusy()||srcSafe(v))return false;
 var k=live&&armed?armed.kind:'';
 if(k==='painq'){
  if(HUB_NO.test(hubNorm(v))){hubSay('Okay. Nothing saved.','reading'); hubCardPaint(); return true;}
  var a=painAnswer(armed.pain,v); if(!a)return false;
  hubPainAsk(a,armed.heard); return true;}
 if(live||String(v).trim().split(/\s+/).length>PAIN_WORDS||painQuietTalk(v))return false;
 var x=painRead(v); if(x){hubPainAsk(x,v); return true;}
 return false;}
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
 painadd:{run:function(a){HUB.did=painKeep(a.pain); return HUB.did?'Added to your pain map.':'That didn\'t save. Nothing changed.';},
  staged:function(){return true;}, no:'Okay. Nothing saved.'},
 painq:{staged:function(){return true;}}}});
