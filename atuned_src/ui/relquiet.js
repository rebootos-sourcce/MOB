/* ============================================================
   A RELEASE BY VOICE OPENS NO POP-UP, 28 December, the owner, approved for
   the alpha: "she sets the time, says this is a release, find a comfortable
   place, move your awareness inside your body, say the word when ready."

   THE SAME RUN UNDERNEATH. The release card is drawn and walked exactly as it
   is, its receipt, its bank and its vault with it, and only not shown. One
   quiet ring stays on screen, and a tap on it, or "stop" said between lines,
   ends what is running. A person who did not ask by voice, or whose read
   aloud is off, gets the card as before, and a voice that fails part way
   shows the card, so a release is never silent and unseen.

   THE TONE MOVES WITH THE RUN, and is here because it is the other half of a
   release that is heard: the beat starts where an arrival sits, drifts down
   as the lines go, lower for a heavier pattern, and lifts again at the end.
   The numbers are the sound journey's own chapters (engine/meditation.js).
   How far along is the count of lines; charge is not measured live.
   ============================================================ */
var REL_QUIET=null, REL_QUIET_T=0, REL_QUIET_KEEP=false;
var REL_QUIET_STOP=/^stop(?: (?:it|now|please|the release))?$/;
/* asked by voice, with read aloud on: the person is talking with SeaQ */
function relQuietCan(){
 return !!HUB.voice&&relVoiceOn();}
function relQuietOn(ids){
 relQuietOff();
 REL_QUIET={key:(ids||[]).join(',')};
 document.body.classList.add('rel-quiet');
 var b=document.createElement('button'); b.type='button'; b.id='relring';
 b.setAttribute('aria-label','Stop the release'); b.title='Stop the release';
 b.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>';
 b.onclick=relQuietStop;
 document.body.appendChild(b);
 REL_QUIET_T=setInterval(relQuietTick,500);}
function relQuietOff(){
 REL_QUIET=null; clearInterval(REL_QUIET_T);
 document.body.classList.remove('rel-quiet');
 var b=document.getElementById('relring'); if(b)b.remove();}
/* a ready screen nobody is being asked about would wait unseen for ever */
function relQuietTick(){
 if(!REL_QUIET)return;
 if(!RUN.open){relQuietOff(); return;}
 if(typeof stSafe==='function'&&stSafe()){relQuietOff(); return;}
 var q=RUN.qrReady, a=HUB.armed;
 if(q&&!q.going&&!qrWalking(q)&&!(a&&(a.kind==='qr'||a.kind==='audio')&&Date.now()-a.at<HUB_ARM_MS))relQuietClose();}
/* closed by the product and not the person: what SeaQ is saying is not cut */
function relQuietClose(){
 REL_QUIET_KEEP=true;
 try{relClose();}finally{REL_QUIET_KEEP=false;}
 relQuietEars();}
/* they were talking, and opening the release closed the microphone: it opens
   again once SeaQ has finished, as long as nothing else took it */
function relQuietEars(){
 var n=0, t=setInterval(function(){
  if(++n>100||RUN.open||ST_WANT_LISTEN||ST_LISTEN){clearInterval(t); return;}
  if(SRC_VOICE.el||ST_HUSH||SRC_VOICE.tail||SRC_MODEL.pending)return;
  clearInterval(t); hubListen(HUB.sayN);},300);}
function relQuietStop(){
 var v=REL_REVIEWED_VIEW;
 if(v){
  /* running: End session, which saves what was reached. Resting or ended: Done */
  relNavClick(v.ended?'relqrdone':'relqrstop');
  return;}
 var waiting=!!(RUN.qrReady&&!RUN.qrReady.going);
 if(HUB.armed&&(HUB.armed.kind==='qr'||HUB.armed.kind==='audio'))HUB.armed=null;
 HUB.run=null; relClose();
 if(waiting)hubSay('Okay. Nothing has started.');
 relQuietEars();}
/* the beat for the line the run stands on */
function relToneBeat(){
 var from=MED_CH.ease.beat[0], low=MED_CH.ease.beat[1], deep=MED_CH.deepen.beat[1], up=MED_CH.ground.beat[1];
 var dose=Math.max(1,RUN.dose|0), n=(RUN.plan||[]).length*dose;
 var p=RUN.phase==='run'&&n>1?Math.min(1,((RUN.idx|0)*dose+(RUN.pass|0))/(n-1)):0;
 var top=0; (RUN.pick||[]).forEach(function(x){if(x&&x.sq>top)top=x.sq;});
 var floor=low-(low-deep)*Math.max(0,Math.min(1,(top-4)/6));
 var beat=p<0.6?from+(floor-from)*(p/0.6):p<0.85?floor:floor+(up-floor)*((p-0.85)/0.15);
 return Math.round(beat*10)/10;}
if(typeof document!=='undefined'){
 var relQuietCss=document.createElement('style'); relQuietCss.id='relquiet-css';
 relQuietCss.textContent=[
  'body.rel-quiet #rel,body.rel-quiet #rel *{visibility:hidden!important;pointer-events:none!important}',
  '#relring{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));width:64px;height:64px;display:flex;align-items:center;justify-content:center;',
  ' border-radius:50%;border:1.5px solid currentColor;background:transparent;color:var(--mid);cursor:pointer;z-index:9000;padding:0}',
  '#relring:hover,#relring:focus-visible{color:var(--ink)}'].join('\n');
 document.head.appendChild(relQuietCss);}
