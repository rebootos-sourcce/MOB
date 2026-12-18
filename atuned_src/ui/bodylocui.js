/* ============================================================
   WHERE IT HURTS, ON THE BODY PAGE. 18 December, the owner's order: a
   person tells Source AI where it hurts, typed or spoken, and the map opens
   the nearest address exactly as a tap would, with the reading following it.

   THE READER IS THE ENGINE'S (bodyLocResolve, engine/bodyloc.js). This file
   only decides what the page does with its answer, through the doors a press
   already uses, and adds nothing beside them:

     found    the region the address stands in opens on the figure,
              bmOpenKey (ui/map.js), the call a tap on the figure ends in,
              and then the address's own card, runNodeDrill (ui/drills.js),
              the call a press on an address row makes. That card announces
              itself with insDoor('addr'), so ONE selection, INS_SEL
              (ui/insightui.js), is what Selection, the Insight reading and
              the Chain under it (irChainHtml, ui/inforail.js, which draws
              the trace graph's own line from that address) all read. No
              second selection is kept here.
     vague    one question, Source AI's, drawn with her mark only after
              srcLineOk (ui/storyui.js) passes it, the door every marked line
              goes through. The next thing said answers it (bodyLocAnswer).
     the rest a status() line that says what was heard and that nothing
              opened. A place no address stands in is named, never guessed at.

   A VIEW, NEVER A WRITE. Nothing typed here is kept anywhere: not the
   record, not the browser store. What a person says about their body goes
   into their record only through the Journal's own consented path, where the
   same reader places an answer to "Where do you feel it?" (srcPlaceMoves,
   engine/sourceai.js).

   SPOKEN, the Insight panel's own talk on this page hands what it heard here
   first (fieldSayHeard, ui/stksay.js), so one recogniser holds the
   microphone and the voice is the one voice.
   ============================================================ */
var BLOC={pend:null, line:'', last:null};
/* the address's place on the figure, on the side the person said, and the
   smallest region that holds it there. view 0 is the front figure. A place
   drawn on both faces opens on the face the person named, or the front. */
function blocRegion(r){
 if(typeof BMG==='undefined'||!BMG||!BMG.byId)return null;
 var v=(r.view==='back'||(r.view==='both'&&r.m&&r.m.face==='back'))?1:0;
 var pl=(BMG.byId[r.id]||[]).filter(function(p){return p.ids.indexOf(r.id)>=0;});
 if(!pl.length)return null;
 var want=r.side==='r'||r.side==='l'?r.side:null;
 var pick=pl.filter(function(p){var s=p.x<50-BODYLOC_MID?'r':p.x>50+BODYLOC_MID?'l':'m';
  return !want||s===want||s==='m';})[0]||pl[0];
 var x=bmPlaceX(pick,v), y=pick.y;
 /* G.reg is smallest first, so the first that holds the point is the one a
    press there would open */
 var reg=BMG.reg.filter(function(q){var b=q.box;return q.v===v&&x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3];})[0]||null;
 if(!reg)return null;
 /* a pair whose side was not said opens both, the way a part's name does */
 return {key:(reg.side&&!want)?reg.grp+':*':reg.key, reg:reg};}
/* OPEN IT, the way a tap does. Returns what opened, for the page's own gate. */
function blocShow(r){
 var n=BY[r.id]; if(!n)return null;
 if(S.tab!==TAB.ENERGY&&typeof setTab==='function')setTab(TAB.ENERGY);
 if(typeof PMLAYER!=='undefined'&&PMLAYER!=='map')PMLAYER='map';
 if(typeof BMG==='undefined'||!BMG)render();
 var at=blocRegion(r);
 if(at)bmOpenKey(at.key,false);
 /* the address's own card, after the region, so Selection, the reading and
    the Chain all name the address that was said, while the figure keeps the
    region lit */
 runNodeDrill(n);
 return {id:r.id, key:at?at.key:null};}
/* the question, drawn with Source AI's mark only when the door passes it */
function blocAskLine(r){
 var ctx={kind:'talk', text:String(r.said||''), ledger:null, target:null};
 var L=r.lines||[];
 for(var i=0;i<L.length;i++)if(typeof srcLineOk!=='function'||srcLineOk(L[i],ctx))return L[i];
 return '';}
function blocPaintQ(){
 var q=document.getElementById('blocq'); if(!q)return;
 if(!BLOC.line){q.hidden=true; q.innerHTML=''; return;}
 q.hidden=false;
 q.innerHTML=(typeof srcMark==='function'?srcMark():'')+'<span class="src-ai-t">'+esc(BLOC.line)+'</span>';}
/* READ ONE THING SAID, and act on it. The answer to a question asked a turn
   ago is read with that question (bodyLocAnswer); anything else fresh. */
function blocOpen(text){
 var r=BLOC.pend?bodyLocAnswer(BLOC.pend,text):bodyLocResolve(text);
 BLOC.pend=null; BLOC.line=''; BLOC.last=r;
 if(r.kind==='vague'){
  var l=blocAskLine(r);
  if(l){BLOC.pend=r; BLOC.line=l; blocPaintQ(); return r;}
  blocPaintQ(); status('Not sure where that is. Nothing opened.'); return r;}
 blocPaintQ();
 if(r.kind==='found'){
  try{r.opened=blocShow(r);}catch(e){status('That address could not be opened. '+String(e&&e.message||e),'fail'); return r;}
  status(bodyLocSay(r)); return r;}
 var say=bodyLocSay(r);
 if(say)status(say);
 return r;}
/* WHAT THE INSIGHT PANEL'S TALK DOES WITH A PLACE HEARD ON THIS PAGE, or
   null when what was heard is not about a place, so her own answer runs.
   opened says an address opened: she then reads the panel for it, which is
   what the panel shows and was vetted there (fieldSayGo, ui/stksay.js), and
   not the status line, which names an address the person never said and
   which the door holds for exactly that. say is the question drawn on the
   page, the safety or emergency line, or a refusal line the door passes. */
function blocHeard(text){
 if(typeof TAB==='undefined'||S.tab!==TAB.ENERGY)return null;
 var peek=BLOC.pend?bodyLocAnswer(BLOC.pend,text):bodyLocResolve(text);
 if(peek.kind==='none')return null;
 var r=blocOpen(text);
 if(r.kind==='found')return {opened:!!r.opened, say:''};
 if(r.kind==='vague')return {say:BLOC.line};
 var say=bodyLocSay(r);
 if(r.kind==='safe'||r.kind==='urgent')return {say:say};
 return {say:say&&(typeof srcLineOk!=='function'||srcLineOk(say,{kind:'talk',text:String(text),ledger:null,target:null}))?say:''};}
/* THE BOX. Static in shell/body.html, so it is there before any script and
   a render never rewrites it; wired once, here, by delegation. */
function blocWire(){
 var f=document.getElementById('blocf'), i=document.getElementById('bloci');
 if(!f||!i||f.getAttribute('data-wired'))return;
 f.setAttribute('data-wired','1');
 var tip=typeof unpackOf==='function'?unpackOf('where it hurts'):'';
 if(tip){i.setAttribute('data-tip-k','Where it hurts'); i.setAttribute('data-tip',tip);}
 f.addEventListener('submit',function(e){
  e.preventDefault();
  var t=i.value; if(!String(t).trim())return;
  i.value=''; blocOpen(t);});
 /* Escape puts a question down, and nothing else */
 i.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&BLOC.pend){BLOC.pend=null; BLOC.line=''; blocPaintQ(); e.stopPropagation();}});}
try{blocWire();}catch(e){}
