/* ============================================================
   THE FIRST ARRIVAL'S TUTORIAL, 22 December. His words: "Everyone lands on
   the Story page after their login, their first login. They are taken
   straight to the Story page. There should be a pop-up with the tutorial,
   letting the user know what they are supposed to do."

   WHAT IT IS. A small card with at most three steps, one at a time. Symbol
   first, a header of a few words second, one short sentence third (his 16
   November order). The symbols are the real ones the Story page draws, ring
   and never fill, so a person learns the marks they will then press. Each
   symbol carries its meaning on hover, tap and focus from gloss.js and
   nothing is printed beside it. A Skip and a Next, both 44 px, and Escape.

   NOT THE ARRIVE SHEET (ui/onboard.js) AND NOT THE SCREEN GUIDES
   (ui/guide.js). The arrive sheet is a full stage that covers the page and
   writes an entry; the guides are a ringed overlay a person asks for on any
   screen. This is neither: it is three lines said once, to a person who has
   just been put on the Story page and has not yet touched it.

   IT NEVER COVERS WHAT IT IS TEACHING. There is no backdrop, and the card is
   placed (tutPlace) in the first spot that clears the Talk circle, the
   keyboard circle, the three symbols under the lens and the lens itself: under
   the symbols on a phone, in the gutter beside the lens on a wide screen. The
   lens is taken as a disc of half the shorter side of its canvas, which is
   wider than what is drawn, so the rule errs on the side of space. A press on
   Talk, the keyboard or one of the three symbols closes the card as done,
   because the person has found the thing the card was about to point at.

   IT NEVER SITS OVER CQ'S FIRST HELLO. The hello is said on the first tap
   anywhere on Discover (srcFirstTap, ui/storyui.js). The card's own taps are
   on its skip list there and the guard also asks tutOpenNow, so Skip, Next and
   Escape say nothing, and the first tap after the card closes is the one that
   greets, once, as the conversation's one opener (tests/srcconvo.js section
   5 holds the once). A card that opens while CQ is already talking is held
   back until she stops.

   WHEN IT OPENS. Only from the one first landing, tabLandFirst (ui/panels.js),
   which arms it. It waits, a few hundred ms at a time, for the sign in door,
   the arrive sheet, a safety line and any sheet to be gone, and for the page
   to have booted, and gives up after a minute on the page (tutDoor) rather than
   opening over whatever the person moved on to. It is never shown on a worked example
   (showOnly) and, like srcIntro, never under DEV_SKIP unless the address
   carries tour=1, which is the gate's way in and nothing a person meets.

   ONCE. source.tutorial.seen is written when the card closes by any route,
   Done, Skip, Escape or a press on what it was teaching, and is read before
   anything is armed. It is the browser's own store, never the record. A store
   that will not hold it cannot remember, so the card is simply not armed on a
   device that was never marked as landed either.

   REPLAY. "Show me around", "tutorial" or "help", said or typed through the
   hub (engine/hubintent.js intent tour, hubTour in ui/hub.js), open it again
   from any page. "What can you do" is still the one line. A replay writes
   nothing new.

   MOTION. The card fades in over a short transition and the step change is a
   cut. Reduced motion, as rbStill reads it and as the media query says, is no
   transition at all.
   ============================================================ */
var TUT_KEY='source.tutorial.seen';
/* armed and not yet closed, 27 December: a visit that ended first left the card unshown for good */
var TUT_DUE_KEY='source.tutorial.due';
var TUT={open:false,step:0,armed:false,tries:0,t:0,h:null,from:null};
/* the marks are the Story page's own, copied by value from stTalkBtn, stKeyBtn
   and stQrLaunch (ui/storyui.js), and tests/firstrun.js compares them with the
   live buttons so a change there that is not made here fails a gate */
var TUT_SVG={
 talk:'<svg viewBox="0 0 16 8" width="22" height="11" aria-hidden="true"><rect x="0" y="2" width="2" height="4" rx="1"/>'
  +'<rect x="3.5" y="0" width="2" height="8" rx="1"/><rect x="7" y="1.5" width="2" height="5" rx="1"/>'
  +'<rect x="10.5" y="0" width="2" height="8" rx="1"/><rect x="14" y="2" width="2" height="4" rx="1"/></svg>',
 key:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">'
  +'<rect x="2" y="5.5" width="20" height="13" rx="2.6"/><path d="M6 10h1M9.5 10h1M13 10h1M16.5 10h1M7 14h10"/></svg>',
 avatar:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">'
  +'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0114 0"/></svg>',
 release:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">'
  +'<path d="M7 17a5 5 0 0110 0"/><path d="M9 12.5V8M12 11.5V6M15 12.5V8"/></svg>',
 ritual:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">'
  +'<circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2"/></svg>'};
/* each step: its symbols (mark, gloss key, name), a header of a few words and
   one plain sentence. The steps are the owner's own three: talk or type, tap
   the avatar, release and ritual */
var TUT_STEPS=[
 {h:'Talk or type',s:'Say it or type it, and SeaQ hears both the same.',
  sy:[['talk','cq talk','Talk'],['key','type to cq','Type']]},
 {h:'Tap your avatar',s:'Tap the person to hear how your avatar is doing.',
  sy:[['avatar','cq avatar','Avatar']]},
 {h:'Release and ritual',s:'The arc starts a release and the dial starts today\u2019s ritual.',
  sy:[['release','cq release','Release'],['ritual','cq ritual','Ritual']]}];
function tutSeen(){
 try{ return !!(typeof STORE_BOUND!=='undefined'&&STORE_BOUND&&STORE.get(TUT_KEY)); }catch(e){ return false; }}
function tutOpenNow(){ return !!TUT.open; }
/* up, or about to be: nothing else is put beside SeaQ until it has had its turn */
function tutOwed(){ return !!TUT.open||(!!TUT.armed&&!tutSeen()); }
function tutEsc(t){ return typeof esc==='function'?esc(t):String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
function tutHtml(){
 var st=TUT_STEPS[TUT.step], last=TUT.step===TUT_STEPS.length-1, i;
 var sy=st.sy.map(function(x){
  var tip=typeof unpAttr==='function'?unpAttr(x[1],null,x[2]):'';
  return '<span class="ftut-sym" role="img" aria-label="'+tutEsc(x[2])+'"'+tip+'>'+TUT_SVG[x[0]]+'</span>'; }).join('');
 var dots=''; for(i=0;i<TUT_STEPS.length;i++)dots+='<i class="ftut-dot'+(i===TUT.step?' on':'')+'"></i>';
 return '<div class="ftut-sy">'+sy+'</div>'
  +'<h2 class="ftut-h" id="ftuth">'+tutEsc(st.h)+'</h2>'
  +'<p class="ftut-p">'+tutEsc(st.s)+'</p>'
  +'<div class="ftut-ft"><span class="ftut-dots" aria-hidden="true">'+dots+'</span>'
  +'<button type="button" class="btn ftut-b" id="ftutskip">Skip</button>'
  +'<button type="button" class="btn pri ftut-b" id="ftutnext">'+(last?'Done':'Next')+'</button></div>';}
/* THE FIRST SPOT THAT CLEARS EVERYTHING THE CARD IS ABOUT. The rectangles are
   the Talk circle, the keyboard circle and the row of three symbols; the
   lens is a disc. A candidate is a left and top; the first that is inside the
   window and touches none of them wins, and a window with no such spot gets
   the bottom edge, which is the one place that is at least out of the way of
   Talk. */
function tutBlocks(){
 var rs=[];
 ['strtalk','stkey'].forEach(function(id){ var e=document.getElementById(id); if(e)rs.push(e.getBoundingClientRect()); });
 var q=document.querySelector('.st-qrl'); if(q)rs.push(q.getBoundingClientRect());
 var f=document.getElementById('srcface'), disc=null;
 if(f){ var r=f.getBoundingClientRect(); disc={x:r.left+r.width/2,y:r.top+r.height/2,r:Math.min(r.width,r.height)/2}; }
 return {rs:rs,disc:disc};}
function tutHits(c,w,h,b){
 var i, r;
 for(i=0;i<b.rs.length;i++){ r=b.rs[i];
  if(c.left<r.right+8&&c.left+w>r.left-8&&c.top<r.bottom+8&&c.top+h>r.top-8)return true; }
 if(b.disc){ var nx=Math.max(c.left,Math.min(b.disc.x,c.left+w)), ny=Math.max(c.top,Math.min(b.disc.y,c.top+h));
  if(Math.hypot(nx-b.disc.x,ny-b.disc.y)<b.disc.r+8)return true; }
 return false;}
function tutPlace(){
 var el=TUT.h; if(!el)return;
 var vw=document.documentElement.clientWidth, vh=window.innerHeight, m=12;
 /* the phone's page bar is fixed over the foot of the window, and the card sat
    on its icons: the floor is the bar's top, with the same space as the sides.
    Between her row of symbols and that bar there is room for a short card
    only, so it takes the full width and its symbols move to the button line */
 var bar=document.getElementById('secbar'), br=bar&&getComputedStyle(bar).position==='fixed'&&bar.getBoundingClientRect();
 var low=!!(br&&br.height&&br.top>vh/2); el.classList.toggle('low',low); if(low){vh=br.top; m=10;}
 var w=low?vw-2*m:Math.min(340,vw-2*m); el.style.width=w+'px';
 var h=el.offsetHeight, b=tutBlocks(), cands=[], q=document.querySelector('.st-qrl');
 if(q){ var qr=q.getBoundingClientRect(); cands.push({left:(vw-w)/2,top:qr.bottom+10}); }
 if(b.disc){ cands.push({left:Math.max(m,(b.disc.x-b.disc.r-w)/2),top:b.disc.y-h/2});
  cands.push({left:Math.min(vw-w-m,(b.disc.x+b.disc.r+vw-w)/2),top:b.disc.y-h/2}); }
 var pick=null;
 cands.forEach(function(c){ if(pick)return;
  if(c.left>=m-0.5&&c.left+w<=vw-m+0.5&&c.top>=m&&c.top+h<=vh-m&&!tutHits(c,w,h,b))pick=c; });
 if(!pick)pick={left:(vw-w)/2,top:Math.max(m,vh-h-m)};
 el.style.left=Math.round(pick.left)+'px'; el.style.top=Math.round(pick.top)+'px';}
function tutPaint(){
 if(!TUT.h)return;
 TUT.h.innerHTML=tutHtml(); tutPlace();
 var n=document.getElementById('ftutnext'); if(n)n.focus({preventScroll:true});}
function tutCss(){
 if(typeof document==='undefined'||document.getElementById('ftut-css'))return;
 var st=document.createElement('style'); st.id='ftut-css';
 st.textContent=[
  '.ftut{position:fixed;z-index:60;box-sizing:border-box;padding:14px 16px;border-radius:22px;background:var(--bg);color:var(--ink);',
  ' border:1px solid var(--edge-2);box-shadow:0 8px 28px rgba(0,0,0,.14);display:flex;flex-wrap:wrap;align-items:center;column-gap:12px;row-gap:6px;',
  ' opacity:0;transition:opacity var(--t-element) var(--ease-out)}',
  '.ftut.in{opacity:1}',
  '.ftut:focus{outline:none}',
  '.ftut-sy{display:flex;gap:8px;flex:0 0 auto}',
  '.ftut-sym{box-sizing:border-box;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;',
  ' border:1px solid var(--edge-2);color:var(--mid);background:transparent}',
  '.ftut-sym:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  '.ftut-sym svg rect{fill:currentColor}',
  '.ftut-sym svg[fill="none"] rect{fill:none}',
  '.ftut-h{flex:1 1 0;min-width:0;margin:0;font-size:16px;font-weight:600;line-height:1.25;color:var(--ink)}',
  '.ftut-p{flex:1 1 100%;margin:0;font-size:14px;line-height:1.4;color:var(--mid)}',
  '.ftut-ft{flex:1 1 100%;display:flex;align-items:center;gap:8px;margin-top:4px}',
  '.ftut-dots{display:inline-flex;gap:6px;margin-right:auto}',
  '.ftut-dot{width:8px;height:8px;border-radius:50%;border:1px solid var(--edge-2);box-sizing:border-box}',
  '.ftut-dot.on{border-color:var(--ink);background:var(--ink)}',
  '.ftut-b{min-width:var(--tap);min-height:var(--tap);margin:0;padding:0 20px}',
  '.ftut.low{padding:8px 12px;column-gap:8px;row-gap:2px}',
  '.ftut.low .ftut-h{flex:1 1 100%}',
  '.ftut.low .ftut-p{order:1}',
  '.ftut.low .ftut-sy{order:2}',
  '.ftut.low .ftut-ft{order:3;flex:1 1 0;min-width:0;gap:6px;margin-top:0;justify-content:flex-end}',
  '.ftut.low .ftut-dots{gap:4px}',
  '.ftut.low .ftut-b{padding:0 14px}',
  '@media (prefers-reduced-motion:reduce){.ftut{transition:none}}'
 ].join('\n');
 document.head.appendChild(st);}
function tutKey(e){
 if(!TUT.open)return;
 if(e.key==='Escape'){ e.preventDefault(); tutClose('escape'); } }
/* a press on what the card was teaching is the lesson learned: it closes as
   done, in the capture phase so it is gone before the press speaks */
function tutPress(e){
 if(!TUT.open)return;
 var t=e.target&&e.target.closest?e.target:null; if(!t)return;
 if(t.closest('#ftut')){
  var b=t.closest('button'); if(!b)return;
  if(b.id==='ftutskip'){ tutClose('skip'); }
  else if(b.id==='ftutnext'){
   if(TUT.step>=TUT_STEPS.length-1)tutClose('done');
   else{ TUT.step++; tutPaint(); } }
  return; }
 if(t.closest('#strtalk,#stkey,.st-qrl-btn'))tutClose('used');}
function tutOpen(force){
 if(typeof document==='undefined'||TUT.open)return TUT.open;
 if(typeof showOnly==='function'&&showOnly())return false;
 if(!force&&tutSeen())return false;
 tutCss();
 var h=document.createElement('div');
 h.id='ftut'; h.className='ftut'; h.setAttribute('role','dialog'); h.setAttribute('aria-modal','false');
 h.setAttribute('aria-labelledby','ftuth'); h.tabIndex=-1;
 TUT.h=h; TUT.step=0; TUT.open=true; TUT.from=document.activeElement;
 document.body.appendChild(h);
 tutPaint();
 var still=typeof rbStill==='function'&&rbStill();
 if(still)h.classList.add('in'); else requestAnimationFrame(function(){ if(TUT.h===h)h.classList.add('in'); });
 addEventListener('keydown',tutKey,true);
 document.addEventListener('click',tutPress,true);
 atuResize(tutPlace);
 /* the stage moves under a card when the Talk circle's caption grows or the
    lens is placed late, so the spot is asked again a moment after it opens */
 TUT.t=setTimeout(tutPlace,400);
 return true;}
function tutClose(how){
 if(!TUT.open)return false;
 TUT.open=false; clearTimeout(TUT.t);
 removeEventListener('keydown',tutKey,true);
 document.removeEventListener('click',tutPress,true);
 atuResizeOff(tutPlace);
 var h=TUT.h; TUT.h=null; if(h&&h.parentNode)h.parentNode.removeChild(h);
 try{ if(typeof STORE_BOUND!=='undefined'&&STORE_BOUND)STORE.set(TUT_KEY,'1'); }catch(e){}
 /* focus goes back to where it was, unless that was a control the card's own
    press removed, and a press on Talk keeps the focus it just took */
 try{ if(how!=='used'&&TUT.from&&TUT.from.focus&&document.contains(TUT.from))TUT.from.focus({preventScroll:true}); }catch(e){}
 TUT.from=null;
 /* whatever waited for this card may come now */
 if(typeof sxSoon==='function')sxSoon();
 return true;}
/* ARMED BY THE FIRST LANDING, OPENED WHEN NOTHING IS IN THE WAY. A try every
   600 ms for a minute: the sign in door, the arrive sheet, a safety line, any
   sheet, CQ talking, an unbooted page and a page that is not the Story page
   each hold it back, and a page that never clears gives it up. */
function tutArm(){
 if(typeof document==='undefined'||TUT.armed||TUT.open||tutSeen())return false;
 if(typeof DEV_SKIP!=='undefined'&&DEV_SKIP&&!/(?:^|[?&])tour=1(?:&|$)/.test(location.search||''))return false;
 try{ if(typeof STORE_BOUND!=='undefined'&&STORE_BOUND)STORE.set(TUT_DUE_KEY,'1'); }catch(e){}
 TUT.armed=true; TUT.tries=0; tutTry(); return true;}
/* at boot: a card still owed from an earlier visit */
function tutBoot(){
 try{ if(typeof STORE_BOUND!=='undefined'&&STORE_BOUND&&STORE.get(TUT_DUE_KEY)==='1')tutArm(); }catch(e){}}
function tutBusy(){
 try{
  if(typeof isBooted==='function'&&!isBooted())return true;
  if(typeof CURP==='undefined'||!CURP)return true;
  if(typeof LOGIN!=='undefined'&&LOGIN.open)return true;
  if(typeof OB!=='undefined'&&OB.open)return true;
  if(typeof stSafe==='function'&&stSafe())return true;
  if(typeof S==='undefined'||S.tab!==TABREAL(TAB.STORY))return true;
  var sh=document.getElementById('sheet'); if(sh&&!sh.hidden&&sh.offsetParent!==null)return true;
  if(typeof SRC_VOICE!=='undefined'&&(SRC_VOICE.el||SRC_VOICE.pendingAbort))return true;
  if(!document.getElementById('strtalk')&&!document.querySelector('.st-qrl'))return true;
 }catch(e){ return true; }
 return false;}
/* THE DOOR IS NOT SOMEWHERE A PERSON MOVED ON TO, 24 December. The card is
   armed as the quiz link opens, behind the sign up card, and the minute ran
   while they typed an email and a password: anyone who took a minute over it,
   which is most people, never saw the card and was never offered it again.
   Measured on the live site, 101 tries spent at the door twice out of twice.
   So the minute counts only once the page is theirs. */
function tutDoor(){
 /* nor is another page: a quiz finisher lands on Summary, and the card is for Story whenever they get there */
 try{ return (typeof isBooted==='function'&&!isBooted())||(typeof LOGIN!=='undefined'&&!!LOGIN.open)||(typeof OB!=='undefined'&&!!OB.open)
   ||(typeof S!=='undefined'&&S.tab!==TABREAL(TAB.STORY)); }
 catch(e){ return false; }}
function tutTry(){
 if(!TUT.armed)return;
 if(tutSeen()||(typeof showOnly==='function'&&showOnly())){ TUT.armed=false; return; }
 if(!tutBusy()){ TUT.armed=false; tutOpen(false); return; }
 if(!tutDoor()&&++TUT.tries>100){ TUT.armed=false; return; }
 setTimeout(tutTry,600);}
