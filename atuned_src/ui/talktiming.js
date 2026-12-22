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
 return !!r&&Array.isArray(r.t)&&r.t.length===TALKT_NAMES.length&&r.t.every(function(v){return v===null||talktNum(v);});}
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
function talkTimingFiled(sample){
 if(!sample)return;
 TALKT_ROWS.push({t:talktStamps(sample),typed:sample.typed?1:0});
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
/* the one number he feels, from the last turn that was heard */
function talkTimingSummary(){
 for(var i=TALKT_ROWS.length-1;i>=0;i--){
  var t=TALKT_ROWS[i].t;
  if(t[0]!==null&&t[6]!==null&&t[6]>=t[0])return 'You finished -> heard answer: '+((t[6]-t[0])/1000).toFixed(1)+' s';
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
 return h+'</tbody></table>';}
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
