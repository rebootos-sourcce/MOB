/* ============================================================
   THE TALK TIMING READOUT. 21 December, the owner's order: it takes seven
   seconds from the end of a sentence to an answer and nobody could say which
   stage the seconds were in. "Run your tests ... reverse engineer all the
   steps and identify where the issues are."

   WHAT IT IS. A table, one row per Talk turn, one column per stage, each cell
   the milliseconds since the stage before it, and one line above it that says
   the number he feels: from the moment he finished, to the moment he heard the
   answer. Nine stamps a turn, all performance.now() on this page:

     speech ended   the recogniser's speech end event when it reported one,
                    else its final result (the same silence timer fires it)
     request sent   srcModelAsk handed the turn to the network
     headers        the response status line arrived (ui/auth.js authCall)
     reply taken    the reply body was read and parsed (srcModelLand)
     line checked   the friend door's cut and srcLineOk finished
     text shown     srcPaint had drawn the line
     voice started  the first sound of the spoken reply
     voice ended    the last sound
     mic re-armed   the recogniser was started again (stMicGo)

   IT DOES NOT TAKE ITS OWN STAMPS. srcTimingMark (ui/storyui.js) has stamped
   the turn since 12 December, for the latency baseline, and filed it once the
   turn is over. This file lists three more marks on that same ring (headers,
   line checked, text shown) and reads the filed sample through the one call
   srcTimingMark makes, talkTimingFiled. A second stopwatch beside the first
   would disagree with it, which is a measurement tool lying, the failure this
   repository has already been bitten by twice.

   WHO SEES IT. Nobody, unless the address carries ?timing=1 or the owner's
   route (#mvpa, ui/auth.js authMvpaGo, the server's word that this is the
   owner) has switched full access on for this visit. Without either, no
   element is created, nothing is drawn and nothing is read off the page. It
   makes no request and holds only numbers: no words, no audio, no code of the
   device, no account. The engine is untouched, this is the host's half.

   THE LAST TWENTY TURNS live in memory and in sessionStorage, so a reload
   during a test keeps the table. Storage can throw (a private window, blocked
   site data), so every read and write is inside a try, and a page that cannot
   keep them still shows them.

   A DEV DRILL, NOT A SURFACE. The labels are the stage names and nothing else:
   no sentence says how a number was made or what to do about it, which is
   what tests/nocaption.js holds for every surface a person reads.
   ============================================================ */
var TALKT_KEY='source.talktiming', TALKT_MAX=20;
/* the nine stamps in the order a turn passes them, each with the short name the
   table prints. speech ended is read as one of two sources by talktStamps */
var TALKT_NAMES=['speech ended','request sent','headers','reply taken','line checked','text shown','voice started','voice ended','mic re-armed'];
function talktNum(v){return typeof v==='number'&&Number.isFinite(v)&&v>=0;}
function talktRowOk(r){
 return !!r&&Array.isArray(r.t)&&r.t.length===TALKT_NAMES.length&&r.t.every(function(v){return v===null||talktNum(v);})&&
  (r.x===undefined||(Array.isArray(r.x)&&r.x.length===3&&r.x.every(function(v){return v===null||talktNum(v);})));}
function talktLoad(){
 try{
  var a=JSON.parse(sessionStorage.getItem(TALKT_KEY)||'[]');
  return Array.isArray(a)?a.filter(talktRowOk).slice(-TALKT_MAX):[];
 }catch(e){return [];}}
var TALKT_ROWS=talktLoad();
function talktSave(){try{sessionStorage.setItem(TALKT_KEY,JSON.stringify(TALKT_ROWS));}catch(e){}}
/* a filed sample, as the nine stamps. A stamp the turn never reached is null,
   which is how a typed turn (never spoken) and a device line (no request) read
   as shorter rows and not as zeros */
function talktStamps(s){
 var ended=talktNum(s.speechEndEvent)?s.speechEndEvent:s.finalEvent;
 return [ended,s.modelDispatch,s.responseHeaders,s.modelResult,s.lineChecked,s.textShown,s.firstAudio,s.audioEnd,s.listeningReady]
  .map(function(v){return talktNum(v)?Math.round(v*10)/10:null;});}
/* THREE MORE STAMPS, 22 December (CQ review, step 1), kept beside the nine and
   not among them so a row filed before this still reads: x is [last word, voice
   request, first sound]. Last word is the last interim update of his words,
   which is where his wait begins (the browser's speech end comes after its own
   silence wait); voice request is when the page asked for the synthesis; first
   sound is when a listener could first hear something, which is later than the
   element's playing event by the silence the clip opens with (talktSoundAt). */
function talktExtra(s){
 return [s.lastWord,s.ttsRequest,s.firstSound].map(function(v){return talktNum(v)?Math.round(v*10)/10:null;});}
/* the moment of the first sound, given when the element began (playedAt), the
   second the clip's own sound starts (lead), how far the element has already
   played (cur) and now. A clip seeked past its silence has no gap left, and
   the answer is never before the element began */
function talktSoundAt(playedAt,lead,cur,now){
 if(!talktNum(playedAt)||!talktNum(lead)||!talktNum(now))return null;
 var c=talktNum(cur)?cur:0;
 return Math.max(playedAt,now+(lead-c)*1000);}
/* how long a made voice was held on him (the breath, a sound he was making),
   ms, or null where nothing was held. Kept beside x, so an older row reads */
function talktHeld(s){
 return talktNum(s.voiceReady)&&talktNum(s.voiceFreed)&&s.voiceFreed>=s.voiceReady?Math.round(s.voiceFreed-s.voiceReady):null;}
function talkTimingFiled(sample){
 if(!sample)return;
 TALKT_ROWS.push({t:talktStamps(sample),x:talktExtra(sample),p:talktHeld(sample),typed:sample.typed?1:0});
 while(TALKT_ROWS.length>TALKT_MAX)TALKT_ROWS.shift();
 talktSave();
 talkTimingSync();}
function talkTimingRows(){return TALKT_ROWS.slice();}
/* THE FLAG. The address, read each time and never remembered, so removing it
   removes the panel on the next sync; or the owner's route, which is page
   memory and ends with the visit */
function talkTimingOn(){
 try{
  if(/[?&]timing=1(?:&|$)/.test(String(location.search||'')))return true;
  return typeof planOwnerOn==='function'&&planOwnerOn()===true;
 }catch(e){return false;}}
/* THE STAGES, named for the one who has to say where the seconds went. Each is
   the milliseconds between two stamps and is null where the turn never got to
   one of them. sentence end is his last word to the browser calling it done,
   reply is the request out to the reply read, checks is the reply to the
   voice being asked for, voice request is the asking to the clip playing, and
   play gap is the clip playing to a sound being heard. pause is the made voice
   held on him, and it is taken out of voice request. */
function talkTimingStages(r){
 var t=r.t, x=r.x||[null,null,null];
 function d(a,b){return a!==null&&b!==null&&b>=a?Math.round(b-a):null;}
 var held=talktNum(r.p)?r.p:null, voice=d(x[1],t[6]);
 if(held!==null&&voice!==null)voice=Math.max(0,voice-held);
 return [['sentence end',d(x[0],t[0])],['reply',d(t[1],t[3])],['checks',d(t[3],x[1])],['voice request',voice]]
  .concat(held===null?[]:[['pause',held]],[['play gap',d(t[6],x[2])]]);}
/* the stage that held the most of his wait, by name, or '' when none of them
   was measured. The pause is never it: it is CQ waiting on him by design,
   and it is printed beside the others */
function talkTimingSlowest(r){
 var best='',ms=-1;
 talkTimingStages(r).forEach(function(s){if(s[0]!=='pause'&&s[1]!==null&&s[1]>ms){ms=s[1];best=s[0];}});
 return best;}
/* the one number he feels, from the last turn that was heard: from his last
   word, not the browser's end of speech, to the first sound, not the playing
   event, each falling back to the older stamp where the newer was not taken */
function talkTimingWait(r){
 var t=r.t.slice(), x=r.x||[null,null,null];
 if(x[0]!==null&&x[0]<=t[0])t[0]=x[0];
 if(x[2]!==null&&t[6]!==null&&x[2]>=t[6])t[6]=x[2];
 return t[0]!==null&&t[6]!==null&&t[6]>=t[0]?Math.round(t[6]-t[0]):null;}
function talkTimingSummary(){
 for(var i=TALKT_ROWS.length-1;i>=0;i--){
  var w=talkTimingWait(TALKT_ROWS[i]);
  if(w!==null)return 'You finished -> heard answer: '+(w/1000).toFixed(1)+' s';
 }
 return 'You finished -> heard answer: none yet';}
/* the cell for stage k: milliseconds since the nearest stamp before it, blank
   where the turn never got there */
function talktCell(t,k){
 if(t[k]===null)return '';
 for(var j=k-1;j>=0;j--)if(t[j]!==null)return String(Math.round(t[k]-t[j]));
 return '';}
function talktEsc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function talkTimingHtml(){
 var h='<div style="font-weight:700;margin-bottom:6px">'+talktEsc(talkTimingSummary())+'</div>'
  +'<table style="border-collapse:collapse;width:100%"><thead><tr><th style="text-align:left;padding:2px 6px">#</th>';
 for(var k=1;k<TALKT_NAMES.length;k++)h+='<th style="text-align:right;padding:2px 6px;font-weight:500">'+talktEsc(TALKT_NAMES[k])+'</th>';
 h+='</tr></thead><tbody>';
 TALKT_ROWS.forEach(function(r,i){
  h+='<tr><td style="padding:2px 6px">'+(i+1)+(r.typed?' typed':'')+'</td>';
  for(var k=1;k<TALKT_NAMES.length;k++)h+='<td style="text-align:right;padding:2px 6px">'+talktCell(r.t,k)+'</td>';
  h+='</tr>';});
 h+='</tbody></table>';
 TALKT_ROWS.forEach(function(r,i){
  h+='<div style="margin-top:4px">'+(i+1)+' '+talkTimingStages(r).filter(function(s){return s[1]!==null;}).map(function(s){return talktEsc(s[0])+' '+s[1];}).join(' · ')+(talkTimingSlowest(r)?' · slowest: '+talktEsc(talkTimingSlowest(r)):'')+'</div>';});
 return h;}
/* the panel is made the first time it is wanted and removed when it is not, so
   a page without the flag never holds the element at all */
function talkTimingSync(){
 if(typeof document==='undefined'||!document.body)return;
 var el=document.getElementById('talktiming');
 if(!talkTimingOn()){if(el&&el.parentNode)el.parentNode.removeChild(el);return;}
 if(!el){
  el=document.createElement('div'); el.id='talktiming';
  el.setAttribute('data-dev','talk timing');
  el.style.cssText='position:fixed;right:12px;bottom:12px;z-index:99999;max-width:min(94vw,760px);max-height:46vh;overflow:auto;'
   +'background:rgba(18,18,20,.94);color:#ececec;font:12px/1.4 ui-monospace,Menlo,Consolas,monospace;padding:12px;border-radius:8px;';
  document.body.appendChild(el);}
 el.innerHTML=talkTimingHtml();}
if(typeof document!=='undefined'){
 if(document.body)talkTimingSync();
 else if(typeof addEventListener==='function')addEventListener('DOMContentLoaded',talkTimingSync);}
