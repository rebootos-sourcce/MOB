/* ============================================================
   ONE CARD A PAGE, 25 December. His words: "Each of these pages is supposed
   to have a pop-up that explains what you're supposed to do on each page."
   Then, choosing how it works: "No, as a pop up. For that page. And they can
   opt to turn that page off. Or turn it back on in their profile settings.
   But when they come to that page, it gives them the like the three steps of
   as a visual." And on the first cut, a title and two sentences: "why am I
   looking at this crazy nonsense? What is this thing actually supposed to
   do?" So each card opens on why a person would look at the page, then three
   numbered steps, each with a small picture.

   THE PICTURE IS THE SCREEN, NOT A DRAWING OF IT. ppPic reads the boxes of the
   columns and of the control the step names off the page at the moment the
   card opens, so it cannot show a layout the product has moved on from. A step
   whose control is not on screen (a phone, an unread record) gets the columns
   and no mark.

   TEAM'S PICK, FLAGGED: it shows on the first visit to a page each time the
   app is opened, until turned off for that page. "Turn off for this page" is
   kept on the device (devSet 'pagepopoff') and turned back on under Settings,
   Display, Page tips. "Screen guides" off still means no card at all.

   IT WAITS, IT NEVER QUEUES. A visit that finds a release, safety text, SeaQ
   speaking or listening, or any other card gets nothing. The sign in door and
   the arrive sheet are not visits: the page behind them is counted once they
   are gone, or the first page a person saw would be the one never explained.

   NOTHING BEHIND IT MOVES. A fixed layer on the body, a fade and no transform,
   so the page does not reflow and SeaQ's circle stays where it is.

   NOT THE SCREEN GUIDE (ui/guide.js, every control, asked for, reached from
   here by Show me) AND NOT THE FIRST TUTORIAL (ui/firstrun.js).

   THE GATES' WAY ROUND IT. Under ?dev=1 nothing opens by itself unless the
   address carries pops=1, the tutorial's own posture (tour=1).
   pagePopSeenAll() turns every page off for a gate that comes in another way.
   ============================================================ */
/* one entry a page: its name, why a person is here, and three steps of a
   selector and a sentence. Selectors are read against the live screen. Where a
   step names a button that only appears after an earlier one, the picture
   marks where it will appear */
var PP_PAGES={
 story:{nm:'Story',why:'Say what happened. That is where the old junk starts, so this is where you get it out.',steps:[
  ['#strtalk','Press the sound wave button and talk, like you would to a friend.'],
  ['#stkey','Rather type? Press the keyboard button.'],
  ['#srcface,#stuni','Answer what SeaQ asks you.']]},
 journal:{nm:'Journal',why:'See the beliefs your words left in you, so you can let them go.',steps:[
  ['#j3talk,#sttype,#impsw','Say or type one thing that happened.'],
  ['#stjr,#imp','Read what your words showed.'],
  ['#strel,#impsr,#stuni','Pick a belief and release it: short lines you say to let it go.']]},
 avatar:{nm:'Avatar',why:'This is you: body, mind and spirit. See what you are growing and what you are dropping.',steps:[
  ['.avr-seats,#avrail','Press one of the seven points, like Crown or Heart.'],
  ['#rpanel','Read about that point on the right.'],
  ['.qst-door','Press Quest to pick something to practise.']]},
 field:{nm:'Field',why:'Everything that is running you, on one wheel. Find the loudest thing first.',steps:[
  ['#cv','Press a dot. Each dot is a place in your body. Bright ones hold the most.'],
  ['#rpanel','Read on the right how it shows up in your day.'],
  ['#frows','Check the bars. CQ is how well what you mean and what you do line up.']]},
 emap:{nm:'Body',why:'Stress sits in places. Find yours and let that spot go. This is not a doctor\u2019s check.',steps:[
  ['#bmregs','Press a body part, like Head.'],
  ['#rpanel','Read what often shows up there, and the habit under it.'],
  ['#rpanel','Press Write about it, or Run the protocol here.']]},
 cone:{nm:'Compass',why:'Grow one good quality at a time, and become a steadier you.',steps:[
  ['.cb-hit','Press station 1, Non-Harm.'],
  ['#rpanel','Read what to drop and what to try for 21 days.'],
  ['#clrail','A lock means that station is not open yet.']]},
 rit:{nm:'Ritual',why:'Change sticks when you repeat it. Plan the small things that keep you clear.',steps:[
  ['#ritnew','Press New ritual.'],
  ['.r9-grid','Pick the days and a time, then press Add to my week.'],
  ['.r9-kept,#flowside','Done it? Press Kept today.']]},
 know:{nm:'Knowledge base',why:'The rules that keep your words and your actions matched. They are called laws.',steps:[
  ['#kbxl','Pick a law from the list.'],
  ['#kbxc','Read what it says, and its opposite, so you can spot it.'],
  ['#kbxc','Read the practice and try it today.']]},
 sum:{nm:'Summary',why:'Your big picture: who you are on one page, in plain words.',steps:[
  ['#sum','Read the top lines, then scroll for the rest.'],
  ['#sumstack','Your birth details are here. Signs and numbers come from old systems.'],
  ['#sumtalkb','Press Talk to SeaQ to ask about it.']]},
 iqp:{nm:'Intake',why:'Tell it how you really act, and your picture gets truer.',steps:[
  ['.iqp-stn,#iqp','Pick one of the seven points.'],
  ['.iq-qc,.iqp-card','Answer for what you do, not what you wish. 0 is never, 10 is every time.'],
  ['.iqp-next,#iqp','Press See your reading.']]},
 ana:{nm:'Analytics',why:'See what takes up the most room in you. That is the best place to start.',steps:[
  ['.ana-tm-cell','Press a box. A bigger box means more of it.'],
  ['#rpanel','Read what it is and how it works.'],
  ['.ana-tm-head','Try another group, like Masks: a face you put on to get through.']]},
 ach:{nm:'Achievements',why:'Proof of your work. See how far you have come.',steps:[
  ['.ach-ic','Find a lit circle and press it.'],
  ['#rpanel','Read what it means and what earned it.'],
  ['#ach','Press a grey one to see what it takes.']]},
 prac:{nm:'Clients',why:'See how people who said yes are doing, so you can help them.',steps:[
  ['#prlist','Send a person your invite link.'],
  ['.pr-client','Pick a name.'],
  ['#prac','Read what is running and what they practised.']]},
 quickpg:{nm:'Quick',why:'Something is bothering you right now. Loosen its grip.',steps:[
  ['#qpg-text','Type what is bothering you.'],
  ['#qpg-stops','Pick how many minutes.'],
  ['#qpg-go','Press the bolt, then say or think each line.']]},
 games:{nm:'Games',why:'A lighter way to practise letting go.',steps:[
  ['.kb-t,#games','Pick The letting go run or The match.'],
  ['#lggo,#games','Press the deal button.'],
  ['#games','Play, and say each line out loud.']]}};
/* THE BANK WORD, 25 December: "that should also be added to the pop up, the
   tutorial pop up for the release." On the pages whose release is the ordinary
   run, the one that takes a mark: Release now on the Journal page (Imprints
   is folded onto it) and the Body map. A Generate or Quick session marks no
   line yet, so the Quick card does not offer it.
   With the microphone off or refused it says tap, so no card promises a word
   nobody is listening for. */
var PP_BANK={journal:1, emap:1};
var PP_BANK_TAIL=' if you feel strong resistance and want to keep it in rotation.';
function ppMicOn(){
 return typeof relVoiceOn==='function'&&relVoiceOn()&&relLvCan()&&!REL_LV.denied;}
function ppBankSay(on){ return (on?'Say bank':'Tap the line')+PP_BANK_TAIL; }
/* a permission refused on an earlier visit is only known by asking */
function ppBankAsk(el){
 var q=navigator.permissions&&navigator.permissions.query;
 if(!q)return;
 q.call(navigator.permissions,{name:'microphone'}).then(function(st){
  if(st&&st.state==='denied')el.textContent=ppBankSay(false);},function(){});}
/* guideKey() to entry. Story and the Journal are two entries now; the Journal
   and Imprints are one page to the owner and take one. The Avatar's faces are
   one page */
function ppPage(k){
 if(k==='discover')return 'story';
 if(k==='dashboard'||k==='imps')return 'journal';
 return String(k).split('.')[0]; }
/* mem is what has been shown since the app opened; off is only what the store
   would not keep */
var PP={open:false, key:'', at:'', t:0, watch:0, back:null, mem:{}, off:{}};
function pagePopKey(){
 if(!PP_PAGES||typeof guideKey!=='function')return '';
 var k=guideKey(); return PP_PAGES[ppPage(k)]?k:''; }
/* the pages turned off on this device */
function ppOff(){
 var d=(typeof devGet==='function')?devGet('pagepopoff'):null;
 return Object.assign({},(d&&typeof d==='object')?d:{},PP.off); }
function pagePopOn(g){ return !ppOff()[g]; }
/* a browser that will not keep it still holds to it for this visit, and says so */
function ppKeep(d){
 PP.off=d;
 var r=(typeof devSet==='function')?devSet('pagepopoff',d):{ok:false};
 if(r.ok)PP.off={};
 else if(typeof status==='function')status('That is set for this visit only. This browser would not keep it.','fail');
 return r.ok; }
function pagePopSwitch(g,on){
 var d=ppOff(); if(on){ delete d[g]; delete PP.mem[g]; } else d[g]=1;
 return ppKeep(d); }
function pagePopSeenAll(){
 var d={}; Object.keys(PP_PAGES).forEach(function(g){ d[g]=1; }); return ppKeep(d); }
function ppUp(e){
 return !!(e&&!e.hidden&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'); }
/* the door: not yet the person's page */
function ppDoor(){
 try{ return (typeof isBooted==='function'&&!isBooted())||(typeof LOGIN!=='undefined'&&!!LOGIN.open)
  ||(typeof OB!=='undefined'&&!!OB.open); }catch(e){ return true; }}
/* everything a card may not stand over */
function ppBusy(){
 try{
  if(ppDoor())return true;
  if(typeof RUN!=='undefined'&&RUN.open)return true;
  if((typeof stSafe==='function'&&stSafe())||(typeof STV!=='undefined'&&STV.crisis))return true;
  if(typeof ST_LISTEN!=='undefined'&&(ST_LISTEN||ST_WANT_LISTEN))return true;
  if(typeof SRC_VOICE!=='undefined'&&(SRC_VOICE.el||SRC_VOICE.pendingAbort))return true;
  if(typeof TUT!=='undefined'&&(TUT.open||TUT.armed))return true;
  if(typeof FTU!=='undefined'&&FTU.open)return true;
  if(typeof RIT9!=='undefined'&&RIT9.pop)return true;
  if(typeof FS!=='undefined'&&(FS.up||(FS.wait&&S.tab===TABREAL(TAB.STORY))))return true;
  if(typeof GD!=='undefined'&&GD.open)return true;
  if(ppUp(document.getElementById('sheet')))return true;
  return Array.prototype.some.call(document.querySelectorAll('[role="dialog"],[role="alertdialog"]'),
   function(e){ return e.id!=='pgpop'&&ppUp(e); });
 }catch(e){ return true; }}
/* the page's own mark: the one on its tab */
function ppIcon(k){
 var t=k==='dashboard'?TAB.REFLECT:(typeof TABREAL==='function'?TABREAL(S.tab):S.tab);
 var s=document.querySelector('.tabtop[data-tabk="'+t+'"] svg');
 if(s)return s.outerHTML;
 return k==='quickpg'&&typeof QPG_BOLT!=='undefined'?QPG_BOLT:gdSvg(k==='games'?'cards':'guide'); }
/* the step's small picture: the page's columns as they stand, the named
   control marked and numbered, all in window pixels scaled by the viewBox */
var PP_FRAME=['.top','#lcol','#stage','#rcol','#imprl','#impsl','#impsr','#flownew','#rit','#flowside','#kbxl','#kbxc','#quickpg','#story'];
var PP_ROUND=['#srcface','#cv','#strtalk','#stkey'];
function ppBox(e){
 if(!ppUp(e))return null;
 var r=e.getBoundingClientRect(), W=innerWidth, H=innerHeight;
 var x=Math.max(0,r.left), y=Math.max(0,r.top), w=Math.min(W,r.right)-x, h=Math.min(H,r.bottom)-y;
 return (w>4&&h>4)?{x:x,y:y,w:w,h:h}:null; }
function ppFind(q){
 var list=q.split(',');
 for(var i=0;i<list.length;i++){
  var es=document.querySelectorAll(list[i]);
  for(var j=0;j<es.length;j++){ var b=ppBox(es[j]); if(b)return b; }}
 return null; }
function ppRect(b,cls){
 return '<rect class="'+cls+'" x="'+Math.round(b.x)+'" y="'+Math.round(b.y)+'" width="'+Math.round(b.w)+'" height="'+Math.round(b.h)+'" rx="'+Math.round(innerWidth/130)+'"/>'; }
function ppPic(q,n){
 var W=innerWidth, H=innerHeight, out='';
 PP_FRAME.forEach(function(f){ var b=ppBox(document.querySelector(f)); if(b)out+=ppRect(b,'pp-fr'); });
 var t=ppFind(q);
 /* the round things a person knows the page by */
 PP_ROUND.forEach(function(f){ var b=ppBox(document.querySelector(f)); if(b)out+='<circle class="pp-fr" cx="'+Math.round(b.x+b.w/2)+'" cy="'+Math.round(b.y+b.h/2)+'" r="'+Math.round(Math.min(b.w,b.h)/2)+'"/>'; });
 if(t){
  /* a 44 px button is a speck at this scale, so the mark has a floor */
  var min=W*.11, cx=t.x+t.w/2, cy=t.y+t.h/2;
  var m={w:Math.max(t.w,min),h:Math.max(t.h,min)};
  m.x=Math.max(0,Math.min(W-m.w,cx-m.w/2)); m.y=Math.max(0,Math.min(H-m.h,cy-m.h/2));
  var rad=W*.036;
  cx=Math.max(rad,Math.min(W-rad,m.x+m.w/2)); cy=Math.max(rad,Math.min(H-rad,m.y+m.h/2));
  out+=ppRect(m,'pp-hl')+'<circle class="pp-dot" cx="'+Math.round(cx)+'" cy="'+Math.round(cy)+'" r="'+Math.round(rad)+'"/>'
   +'<text class="pp-n" x="'+Math.round(cx)+'" y="'+Math.round(cy)+'" dy=".36em" font-size="'+Math.round(rad*1.3)+'">'+n+'</text>'; }
 return '<svg class="pp-pic" viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+out+'</svg>'; }
function ppCss(){
 if(document.getElementById('pp-css'))return;
 var st=document.createElement('style'); st.id='pp-css';
 st.textContent=[
  '.pp{position:fixed;inset:0;z-index:88;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;',
  ' background:rgba(6,8,11,.42);opacity:0;transition:opacity var(--t-element,.2s) var(--ease-out,ease)}',
  '.pp.in{opacity:1}',
  '.pp-card{position:relative;box-sizing:border-box;width:100%;max-width:760px;max-height:100%;overflow:auto;padding:24px;border-radius:22px;',
  ' display:flex;flex-direction:column;gap:16px;background:var(--panel);color:var(--ink);',
  ' border:1px solid var(--edge-2);box-shadow:0 18px 48px rgba(0,0,0,.45);font-family:var(--sans)}',
  '.pp-hd{display:flex;align-items:center;gap:16px;padding-right:40px}',
  '.pp-ring{box-sizing:border-box;flex:0 0 64px;width:64px;height:64px;border-radius:50%;border:1.5px solid var(--accent);color:var(--accent);',
  ' display:flex;align-items:center;justify-content:center}',
  '.pp-ring svg{width:32px;height:32px}',
  '.pp-card h2{margin:0 0 4px;outline:none;font:600 18px/1.3 var(--sans);color:var(--ink)}',
  '.pp-why{margin:0;font-size:16px;line-height:1.45;color:var(--ink)}',
  '.pp-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}',
  '.pp-steps li{display:flex;flex-direction:column;gap:8px}',
  '.pp-pic{display:block;width:100%;height:auto;max-height:200px;background:var(--bg);border:1px solid var(--edge-2);border-radius:10px}',
  '.pp-fr{fill:var(--panel);stroke:var(--mid);stroke-opacity:.45;stroke-width:1;vector-effect:non-scaling-stroke}',
  '.pp-hl{fill:var(--accent);fill-opacity:.22;stroke:var(--accent);stroke-width:2;vector-effect:non-scaling-stroke}',
  '.pp-dot{fill:var(--accent)}',
  '.pp-n{fill:var(--on-accent);font-family:var(--sans);font-weight:700;text-anchor:middle}',
  '.pp-say{display:flex;gap:8px;font-size:15px;line-height:1.45;color:var(--mid)}',
  '.pp-say b{flex:0 0 auto;color:var(--accent)}',
  '.pp-ft{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:8px}',
  '.pp-b{min-height:44px;margin:0;padding:0 20px;border-radius:999px;font:600 15px/1 var(--sans);cursor:pointer}',
  '.pp-ok{min-width:160px;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent)}',
  '.pp-show,.pp-off{border:0;background:transparent;color:var(--accent)}',
  '.pp-off{margin-right:auto;border:1px solid var(--edge-2);color:var(--mid)}',
  '@media (max-width:719px){.pp-steps{grid-template-columns:1fr}.pp-steps li{flex-direction:row;align-items:center}',
  ' .pp-pic{width:auto;height:96px;flex:0 0 auto}.pp-ft>.pp-b{flex:1 1 100%}.pp-ok{order:-1}}',
  '.pp-x{position:absolute;top:8px;right:8px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;',
  ' color:var(--mid);display:flex;align-items:center;justify-content:center;cursor:pointer}',
  '.pp-x svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}',
  '.pp-x:hover{color:var(--ink)}',
  '.pp button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}',
  '@media (prefers-reduced-motion:reduce){.pp{transition:none}}',
  'body.rm .pp,body.quiet .pp{transition:none}'].join('\n');
 document.head.appendChild(st);}
/* open the card for the page on show. asked is the top bar circle's press,
   which is not held to the once or to the list above */
function pagePopOpen(asked){
 var k=pagePopKey(); if(!k||PP.open)return PP.open;
 ppCss();
 var w=PP_PAGES[ppPage(k)], h=document.createElement('div');
 var more=typeof GUIDE!=='undefined'&&!!GUIDE[k]&&gdRows(k).length>0;
 h.id='pgpop'; h.className='pp';
 h.setAttribute('role','dialog'); h.setAttribute('aria-modal','true'); h.setAttribute('aria-labelledby','pp-h');
 h.innerHTML='<div class="pp-card">'
  +'<button type="button" class="pp-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>'
  +'<div class="pp-hd"><span class="pp-ring" aria-hidden="true">'+ppIcon(k)+'</span>'
  +'<div><h2 id="pp-h" tabindex="-1">'+esc(w.nm)+'</h2><p class="pp-why">'+esc(w.why)+'</p></div></div>'
  +'<ol class="pp-steps">'+w.steps.map(function(x,i){
    return '<li>'+ppPic(x[0],i+1)+'<span class="pp-say"><b>'+(i+1)+'.</b><span>'+esc(x[1])+'</span></span></li>'; }).join('')+'</ol>'
  +(PP_BANK[ppPage(k)]?'<p class="pp-why pp-bank">'+esc(ppBankSay(ppMicOn()))+'</p>':'')
  +'<div class="pp-ft"><button type="button" class="pp-b pp-off" data-ppoff="1">Turn off for this page</button>'
  +(more?'<button type="button" class="pp-b pp-show" data-ppshow="1">Show me</button>':'')
  +'<button type="button" class="pp-b pp-ok" data-ppok="1">Got it</button></div>'
  +'</div>';
 PP.open=true; PP.key=k; PP.back=document.activeElement;
 document.body.appendChild(h);
 var bk=h.querySelector('.pp-bank'); if(bk&&ppMicOn())ppBankAsk(bk);
 h.querySelector('.pp-x').onclick=h.querySelector('[data-ppok]').onclick=function(){ pagePopClose(true); };
 h.querySelector('[data-ppoff]').onclick=function(){
  var g=ppPage(PP.key); pagePopClose(true);
  if(pagePopSwitch(g,false)&&typeof status==='function')status('Tips for this page are off. Turn them back on in Settings, Display.'); };
 var show=h.querySelector('[data-ppshow]');
 if(show)show.onclick=function(){ pagePopClose(true); guideOpen(); };
 /* the name takes the focus, not a button, so no held definition opens over it */
 h.querySelector('h2').focus({preventScroll:true});
 if(typeof rbStill==='function'&&rbStill())h.classList.add('in');
 else requestAnimationFrame(function(){ h.classList.add('in'); });
 /* SeaQ can start to speak, or a safety line land, under a card already up: it
    comes down unmarked and the next visit asks again */
 PP.watch=setInterval(function(){ if(pagePopKey()!==PP.key||ppBusy())pagePopClose(false); },300);
 return true;}
function pagePopClose(seen){
 if(!PP.open)return;
 PP.open=false; clearInterval(PP.watch);
 var h=document.getElementById('pgpop'); if(h)h.parentNode.removeChild(h);
 if(seen)PP.mem[ppPage(PP.key)]=1;
 var back=PP.back; PP.back=null;
 if(back&&back.focus&&document.contains(back))back.focus({preventScroll:true});}
function ppAuto(){
 return !(typeof DEV_SKIP!=='undefined'&&DEV_SKIP)||/(?:^|[?&])pops=1(?:&|$)/.test(location.search||'');}
/* called from guidePaint, which every render and every press already reaches.
   A visit is the page changing; the card is asked for once a visit, a moment
   after, so the page has drawn and anything else arriving with it is up */
function pagePopVisit(){
 if(!PP_PAGES||!ppAuto())return;
 var k=pagePopKey(), g=k?ppPage(k):'';
 if(PP.open&&k!==PP.key)pagePopClose(false);
 if(g===PP.at)return;
 PP.at=g; clearTimeout(PP.t);
 if(g)PP.t=setTimeout(ppTry,600);}
function ppTry(){
 var k=pagePopKey();
 if(!k||ppPage(k)!==PP.at)return;
 if(ppDoor()){ PP.t=setTimeout(ppTry,600); return; }
 if(!guideOn()||PP.mem[PP.at]||!pagePopOn(PP.at)||ppBusy())return;
 /* a visit is spent once the card is up, however it comes down */
 pagePopOpen(false);}
if(typeof addEventListener==='function'&&typeof document!=='undefined')addEventListener('keydown',function(e){
 if(!PP.open)return;
 if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); pagePopClose(true); return; }
 if(e.key!=='Tab')return;
 var bs=Array.prototype.slice.call(document.querySelectorAll('#pgpop button'));
 var i=bs.indexOf(document.activeElement), n=bs.length;
 e.preventDefault(); bs[i<0?0:(i+(e.shiftKey?n-1:1))%n].focus();},true);
