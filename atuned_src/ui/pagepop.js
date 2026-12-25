/* ============================================================
   ONE CARD A PAGE, 25 December. His words: "Each of these pages is supposed
   to have a pop-up that explains what you're supposed to do on each page."

   NOT THE SCREEN GUIDE AND NOT THE FIRST TUTORIAL. The guide (ui/guide.js)
   rings every control and is asked for; the tutorial (ui/firstrun.js) is three
   steps said once on the first landing. This is one instruction, on the first
   visit to each page, and nothing else. Show me hands over to the guide where
   that page has one.

   ONCE PER DEVICE, under the guides' own store (devSet 'pagepop'), and under
   the guides' own switch: "Screen guides" off means no card and no circle.

   IT WAITS, IT NEVER QUEUES. A visit that finds a release, safety text, SeaQ
   speaking or listening, or any other card gets nothing, and the next visit
   asks again. The sign in door and the arrive sheet are not visits at all: the
   page behind them is counted once they are gone, or the first page a person
   ever saw would be the one page never explained.

   NOTHING BEHIND IT MOVES. A fixed layer on the body, a fade and no transform,
   so the page does not reflow and CQ's circle stays where it is.

   THE GATES' WAY ROUND IT. Under ?dev=1, the door every browser gate comes in
   by, nothing opens by itself unless the address carries pops=1, the
   tutorial's own posture (tour=1). pagePopSeenAll() marks every page seen for
   a gate that comes in any other way.
   ============================================================ */
/* keyed by guideKey() (ui/guide.js): header, one instruction. A key with no
   row here has no card: Settings and the pages held off the bar. */
var PP_WORDS={
 discover:['Tell your story','Press the circle and say what happened, or type it. SeaQ listens and asks you about it.'],
 dashboard:['See what you said','Write or speak about your day. Tiles light up as your words touch them.'],
 imps:['Let one go','An imprint is a belief your words left behind. Pick one, then press Run release.'],
 avatar:['Work on yourself','Pick one of the seven points on your body. Write what you want to drop and what you want to grow.'],
 'avatar.purpose':['Mark your limits','Press a part of the picture. Read what you have written about what is yours to protect.'],
 'avatar.quest':['Take a quest','Pick a quest and how hard you want it. Do its steps one at a time.'],
 field:['Explore your wheel','Each dot is a place in your body, and brighter dots hold more. Pick one and see what is stuck there.'],
 emap:['Find the spot','Bright places on the body hold the most. Pick a body part and look at what sits there.'],
 cone:['Climb one step','Start at the bottom of the road and work up. Pick a circle and learn what it asks of you.'],
 rit:['Plan your week','A ritual is something you do again and again. Add one, then mark it done when you do it.'],
 know:['Look up a law','The laws are rules for keeping your word and your actions matched. Pick one and learn how to practise it.'],
 sum:['Read about you','This page tells you what your birth details and your words show. Open any row for more.'],
 iqp:['Answer the questions','Pick one of the seven points, then answer honestly about what you do. Your answers make the picture of you clearer.'],
 ana:['See what\u2019s biggest','A bigger box means more of that thing. Open a box for more.'],
 ach:['See your marks','Lit icons are ones you earned. Open any icon to learn what it takes.'],
 prac:['Check your people','Pick a name and check on that person. You only see people who said yes.'],
 quickpg:['Release right now','A release is saying short lines to let something go. Get somewhere quiet, then start.'],
 games:['Play a game','Pick the card game or the matching game. Turn a card and say its line out loud.']};
/* Story and Journal are one page, and the Avatar's faces are one page: one
   mark each, the words still those of the view on show */
function ppPage(k){ return (k==='discover'||k==='dashboard')?'story':String(k).split('.')[0]; }
var PP={open:false, key:'', at:'', t:0, watch:0, back:null, mem:{}};
function pagePopKey(){
 if(!PP_WORDS||typeof guideKey!=='function')return '';
 var k=guideKey(); return PP_WORDS[k]?k:''; }
function ppSeen(){
 var d=(typeof devGet==='function')?devGet('pagepop'):null;
 return (d&&typeof d==='object')?d:{}; }
/* a browser that will not keep the mark still does not show the card twice in
   this visit, and says so */
function ppMark(pages){
 var d=ppSeen(); pages.forEach(function(g){ d[g]=1; PP.mem[g]=1; });
 var r=(typeof devSet==='function')?devSet('pagepop',d):{ok:false};
 if(!r.ok&&typeof status==='function')status('This card will come back next time. This browser would not keep it.','fail');
 return r.ok; }
function pagePopSeenAll(){ return ppMark(Object.keys(PP_WORDS).map(ppPage)); }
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
function ppCss(){
 if(document.getElementById('pp-css'))return;
 var st=document.createElement('style'); st.id='pp-css';
 st.textContent=[
  '.pp{position:fixed;inset:0;z-index:88;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;',
  ' background:rgba(6,8,11,.42);opacity:0;transition:opacity var(--t-element,.2s) var(--ease-out,ease)}',
  '.pp.in{opacity:1}',
  '.pp-card{position:relative;box-sizing:border-box;width:100%;max-width:360px;max-height:100%;overflow:auto;padding:24px;border-radius:22px;',
  ' display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;background:var(--panel);color:var(--ink);',
  ' border:1px solid var(--edge-2);box-shadow:0 18px 48px rgba(0,0,0,.45);font-family:var(--sans)}',
  '.pp-ring{box-sizing:border-box;flex:0 0 64px;width:64px;height:64px;border-radius:50%;border:1.5px solid var(--accent);color:var(--accent);',
  ' display:flex;align-items:center;justify-content:center}',
  '.pp-ring svg{width:32px;height:32px}',
  '.pp-card h2{margin:0;outline:none;font:600 18px/1.3 var(--sans);color:var(--ink)}',
  '.pp-say{margin:0;font-size:15px;line-height:1.45;color:var(--mid)}',
  '.pp-b{align-self:stretch;min-height:44px;margin:0;border-radius:999px;font:600 15px/1 var(--sans);cursor:pointer}',
  '.pp-ok{border:1px solid var(--accent);background:var(--accent);color:var(--on-accent)}',
  '.pp-show{margin-top:-8px;border:0;background:transparent;color:var(--accent)}',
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
 var w=PP_WORDS[k], h=document.createElement('div');
 var more=typeof GUIDE!=='undefined'&&!!GUIDE[k]&&gdRows(k).length>0;
 h.id='pgpop'; h.className='pp';
 h.setAttribute('role','dialog'); h.setAttribute('aria-modal','true'); h.setAttribute('aria-labelledby','pp-h');
 h.innerHTML='<div class="pp-card">'
  +'<button type="button" class="pp-x" aria-label="Close" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>'
  +'<span class="pp-ring" aria-hidden="true">'+ppIcon(k)+'</span>'
  +'<h2 id="pp-h" tabindex="-1">'+esc(w[0])+'</h2>'
  +'<p class="pp-say">'+esc(w[1])+'</p>'
  +'<button type="button" class="pp-b pp-ok" data-ppok="1">Got it</button>'
  +(more?'<button type="button" class="pp-b pp-show" data-ppshow="1">Show me</button>':'')
  +'</div>';
 PP.open=true; PP.key=k; PP.back=document.activeElement;
 document.body.appendChild(h);
 h.querySelector('.pp-x').onclick=h.querySelector('[data-ppok]').onclick=function(){ pagePopClose(true); };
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
 if(seen)ppMark([ppPage(PP.key)]);
 var back=PP.back; PP.back=null;
 if(back&&back.focus&&document.contains(back))back.focus({preventScroll:true});}
function ppAuto(){
 return !(typeof DEV_SKIP!=='undefined'&&DEV_SKIP)||/(?:^|[?&])pops=1(?:&|$)/.test(location.search||'');}
/* called from guidePaint, which every render and every press already reaches.
   A visit is the page changing; the card is asked for once a visit, a moment
   after, so the page has drawn and anything else arriving with it is up */
function pagePopVisit(){
 if(!PP_WORDS||!ppAuto())return;
 var k=pagePopKey(), g=k?ppPage(k):'';
 if(PP.open&&k!==PP.key)pagePopClose(false);
 if(g===PP.at)return;
 PP.at=g; clearTimeout(PP.t);
 if(g)PP.t=setTimeout(ppTry,600);}
function ppTry(){
 var k=pagePopKey();
 if(!k||ppPage(k)!==PP.at)return;
 if(ppDoor()){ PP.t=setTimeout(ppTry,600); return; }
 if(!guideOn()||PP.mem[PP.at]||ppSeen()[PP.at]||ppBusy())return;
 pagePopOpen(false);}
if(typeof addEventListener==='function'&&typeof document!=='undefined')addEventListener('keydown',function(e){
 if(!PP.open)return;
 if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); pagePopClose(true); return; }
 if(e.key!=='Tab')return;
 var bs=Array.prototype.slice.call(document.querySelectorAll('#pgpop button'));
 var i=bs.indexOf(document.activeElement), n=bs.length;
 e.preventDefault(); bs[i<0?0:(i+(e.shiftKey?n-1:1))%n].focus();},true);
