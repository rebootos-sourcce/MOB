/* ============================================================
   CQ AFFIRMS A FINISHED ACT, 25 December. The hooks are the two places that
   already know an act was saved: sfxYes (ui/sound.js), which every ritual,
   practice, challenge and side quest calls after its write lands and never on
   an undo, and relOutcome (ui/release.js), which says how a saved release
   ended. Spoken after the finish sound, through the one voice. Nothing is
   drawn on the CQ screen.
   ============================================================ */
/* after the finish sound, and the least time between two lines: a morning of
   quick presses gets one line and not six */
var CHEER_WAIT=900, CHEER_GAP=60000;
var CHEER={at:0, last:'', done:{}};
/* a loss, a hurt or a verdict on themselves in what was just told */
function affHard(){
 if(Date.now()<SFX_HEAVY_UNTIL||stSafe())return true;
 var told=SRC_CHAT.filter(function(x){return x.w==='me';}).slice(-2).map(function(x){return x.t;}).concat(ST_TEXT||'');
 return told.some(function(t){return !!t&&(cqgLoss(t)||!!cqgVerdict(t)||cqgHurt(t));});}
function affYes(act,item){
 if(act!=='ritual'&&act!=='challenge'&&act!=='release')return;
 if(typeof CURP==='undefined'||!CURP||affHard())return;
 if(act==='release'&&typeof MOM!=='undefined'&&MOM.claim===item)return;
 var key=CURP.id+':'+new Date().toDateString()+':'+act+':'+(item||''), now=Date.now();
 /* taken off and marked again is the same act */
 if(CHEER.done[key])return;
 CHEER.done[key]=1;
 /* a ritual being read aloud has its own hand-overs and closing line */
 if(HUB.rit||now-CHEER.at<CHEER_GAP)return;
 CHEER.at=now;
 var line=CHEER.last=affPick(CHEER.last,becomingRead(CURP),Math.random,act==='ritual'&&/^r:/.test(item||'')), pid=CURP.id, left=20;
 var go=function(){
  if(!CURP||CURP.id!==pid||affHard())return;
  /* in turn: a voice already in the air is waited for and never cut */
  if((SRC_VOICE.pendingAbort||(SRC_VOICE.el&&!SRC_VOICE.el.paused)||STK_SAY.phase!=='idle')){
   if(--left>0)setTimeout(go,CHEER_WAIT); else affShow(line);
   return;}
  if(!relVoiceWanted()||srcVoiceWhyNot()){affShow(line); return;}
  stSrcSpeak(line,{own:true,quiet:true,onEnd:function(played){if(!played)affShow(line);}});};
 setTimeout(go,CHEER_WAIT);}
/* not heard: the finish message already on the page carries it. Never on the
   CQ screen, where no text ever comes up */
function affShow(line){
 if(S.tab===TABREAL(TAB.STORY))return;
 var e=document.getElementById('status'), was=e&&e.textContent;
 if(was)status(was+' '+line);}
