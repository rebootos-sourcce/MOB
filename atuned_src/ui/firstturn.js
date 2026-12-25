/* ============================================================
   WHAT COMES NEXT, IN THE FIRST TURN OF THE LOOP, 24 December.

   WHAT IT IS. One small card, drawn when the save that earned a first
   achievement has landed: the achievement's own mark, its name, and one press
   that takes the person to the next step. Choosing the small act earns
   nothing and still moves a person on, so it draws the act's own name with the
   press that marks it done. Never a list, never a line that explains itself
   (nocaption): what the mark means is on its hover, tap and focus.

   IT DECIDES NOTHING. What was earned arrives from the save
   (achTold, engine/achieve.js), what is next is firstNext
   (engine/firstturn.js), and both are asked again at the press, so a card
   left on the screen can never send a person to a step they have done since.

   AND IT IS THE FIRST THING SAID ON THE FIRST SCREEN. A new person landed on a
   black circle and five unnamed marks with nothing said about what to do (the
   walk of the live site, 24 December). While nothing at all has been done, the
   Story page draws the same card with the one thing to do on it, once a visit,
   after the tutorial's own card has gone, and takes it down the moment they
   start to talk or type.

   IT WAITS ITS TURN. A release, the sign in door, the first card, a pop-up,
   a sheet and CQ's own voice or question each hold it back, and it is drawn
   when they are gone. Two moments that land while it waits (CQ keeps a story
   and starts its release on one yes) are one card, with the one next step. It
   is never modal, takes the focus only when nothing else has it, and closes on
   its cross and on Escape.

   WHAT IT NEVER DOES. Nothing on a worked example. Nothing over an entry the
   safety door held: the achievement is on the record and is not cheered.
   Nothing on a save that failed, because the save never tells it. Nothing for
   a person whose first turn closed before today.

   NOT UNDER DEV_SKIP unless the address carries turn=1, the tutorial's posture
   (tour=1, ui/firstrun.js): the gates that measure other pages are not
   measuring this card.

   fsGo IS THE ONE WAY TO A STEP, for the lanes that come after: the signal
   test hands over with fsGo('story'), the observer test with
   fsGo('release'), and CQ says a step and then calls it.
   ============================================================ */
var FS={h:null, pid:null, got:[], step:null, wait:false, t:0, since:0, from:null, act:null, hello:false, greeted:{}};
/* how long CQ's own open question holds the card back. What changed, asked as a
   release closes, does not: it is only spoken, and a person who cannot hear it
   would be left on the bare circle the card is there to end. Nor does CQ's own
   offer of a step: the card IS that step, and it held the next one back. */
var FS_CQ_MS=20000;
var FS_SAY={story:'Tell a story', release:'Release it', act:'Pick one small act', do:'Do it now', closed:'See your avatar'};
var FS_X='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var FS_ACT_IC='M12 5.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13 M12 2.5v2 M12 19.5v2 M2.5 12h2 M19.5 12h2';
function fsOff(){
 return typeof DEV_SKIP!=='undefined'&&DEV_SKIP&&!/(?:^|[?&])turn=1(?:&|$)/.test(location.search||'');}
function fsMine(){return typeof CURP!=='undefined'&&!!CURP&&!(typeof showOnly==='function'&&showOnly());}
/* the newest entry is one the safety door held */
function fsHeld(p){
 var e=((p.story&&p.story.entries)||[]).slice(-1)[0];
 return !!(e&&typeof srcSafe==='function'&&srcSafe(e.text));}
/* THE SAVE'S CALL. keys are the receipts it dated today, most often none. */
function fsEarned(p,keys){
 if(fsOff()||p!==CURP||!fsMine())return;
 var got=FIRST_MARKS.filter(function(k){return keys.indexOf('mark:'+k)>=0;});
 /* WHERE THIS PERSON WAS BEFORE THIS SAVE. A profile just opened is read and
    not announced: an act chosen last week is not news on today's first save */
 var was=FS.pid===p.id?FS.step:undefined, r=firstRead(p,Date.now()), k=r.next?r.next.k:null;
 if(FS.pid!==p.id){fsClose(); FS.got=[]; FS.wait=false;}
 FS.pid=p.id; FS.step=k;
 if(!got.length&&!(k==='do'&&was==='act'))return;
 if(fsHeld(p)){FS.got=[]; FS.wait=false; fsClose(); return;}
 FS.hello=false;
 got.forEach(function(x){if(FS.got.indexOf(x)<0)FS.got.push(x);});
 if(FS.h)fsClose(true);
 FS.wait=true; FS.since=Date.now(); fsTick();}
/* THE FIRST SCREEN, asked by every paint of the Story page (stRender) */
function fsLand(){
 if(fsOff()||!fsMine()||FS.wait||FS.h||FS.greeted[CURP.id]||S.tab!==TABREAL(TAB.STORY)||fsTalking())return;
 var d=firstRead(CURP,Date.now()).done;
 if(d.discover||d.play||d.flow||d.embody)return;
 if(FS.pid!==CURP.id){FS.pid=CURP.id; FS.step='story'; FS.got=[];}
 FS.hello=true; FS.wait=true; FS.greeted[CURP.id]=true; fsTick();}
/* they have started, so nothing needs to tell them to */
function fsTalking(){
 return !!(String(ST_TEXT||'').trim()||ST_LISTEN||ST_WANT_LISTEN||HUB.typing||SRC_CHAT.some(function(r){return r&&r.w==='me';}));}
function fsHush(){FS.hello=false; FS.wait=false; fsClose();}
function fsBusy(){
 try{
  if(typeof isBooted==='function'&&!isBooted())return true;
  if(typeof LOGIN!=='undefined'&&LOGIN.open)return true;
  if(typeof OB!=='undefined'&&OB.open)return true;
  if(typeof RUN!=='undefined'&&RUN.open)return true;
  if(FTU.open)return true; /* the signal or the observer test is up (ui/firsttests.js) */
  if(typeof RIT9!=='undefined'&&RIT9.pop)return true;
  if(typeof tutOpenNow==='function'&&(tutOpenNow()||(FS.hello&&TUT.armed)))return true;
  if(typeof stSafe==='function'&&stSafe())return true;
  var sh=document.getElementById('sheet'); if(sh&&!sh.hidden&&sh.offsetParent!==null)return true;
  if(!FS.h&&typeof SRC_VOICE!=='undefined'&&SRC_VOICE.el)return true;
  if(!FS.h&&typeof HUB!=='undefined'&&HUB.armed&&HUB.armed.kind!=='changed'&&HUB.armed.kind!=='first'&&Date.now()-HUB.armed.at<FS_CQ_MS)return true;
 }catch(e){return true;}
 return false;}
/* one timer, running only while a card is owed or up */
function fsTick(){
 clearTimeout(FS.t);
 if(!FS.wait&&!FS.h)return;
 if(!fsMine()||CURP.id!==FS.pid){FS.wait=false; FS.got=[]; fsClose(); return;}
 if(FS.hello&&(fsTalking()||(FS.h&&S.tab!==TABREAL(TAB.STORY)))){fsHush(); return;}
 var busy=fsBusy()||(FS.hello&&S.tab!==TABREAL(TAB.STORY));
 if(FS.h&&busy)fsClose();
 else if(FS.wait&&!busy){FS.wait=false; fsOpen();}
 /* a bar that arrives above the page after the card (the notice that the record
    lives in this browser) moves everything under it, so the spot is asked again */
 else if(FS.h)fsPlace();
 if(FS.wait||FS.h)FS.t=setTimeout(fsTick,400);}
function fsPlan(){
 var n=firstNext(CURP,Date.now());
 return n&&n.plan?ritPlans().filter(function(x){return x.id===n.plan;})[0]||null:null;}
/* what the release step can work on: the newest story's words, and the
   addresses they reach or the heaviest this record holds. None when the
   words read as nothing and nothing is held, and then the step is said as the
   one a person can take, another story. */
function fsText(){
 var e=((CURP.story&&CURP.story.entries)||[]).slice(-1)[0];
 return (e&&qrStoryWords(e.text))||'release';}
function fsStep(){
 var n=firstNext(CURP,Date.now()), k=n?n.k:'closed';
 return k==='release'&&!qpgIds(fsText()).length?'story':k;}
function fsHtml(got){
 /* the first screen: the mark First story will wear, what to do, and Talk. The
    keyboard beside it stays in sight for a person who would rather type */
 if(FS.hello){var f=MARKS.filter(function(m){return m.k==='told';})[0];
  return fsDraw([{ic:f.ic, nm:f.nm, tip:f.to, c:seatCol(f.b)}],'Tell your first story','','Talk');}
 var ms=MARKS.filter(function(m){return got.indexOf(m.k)>=0;}).sort(function(a,b){return FIRST_MARKS.indexOf(a.k)-FIRST_MARKS.indexOf(b.k);});
 var k=fsStep(), plan=fsPlan(), go=FS_SAY[k], sy, nm, pts='';
 if(ms.length){nm=ms.map(function(m){return m.nm;}).join(', ');
  sy=ms.map(function(m){return {ic:m.ic, nm:m.nm, tip:m.d, c:seatCol(m.b)};});
  /* what the record holds, by the points engine's own count, with its unit */
  var n=pointsRead(CURP,Date.now()).n; pts=n?'<span class="fst-n tipu" data-say="value"'+unpAttr('points',null,'Points')+'>'+n+(n===1?' point':' points')+'</span>':'';}
 else{var pr=plan&&ritPr(plan.steps[0]); if(!pr)return '';
  nm=ritName(plan.steps); go='I did it'; FS.act=plan.id;
  sy=[{ic:FS_ACT_IC, nm:nm, tip:pr.d||pr.how||pr.nm, c:plan.band?seatCol(plan.band):'var(--mid)'}];}
 return fsDraw(sy,nm,pts,go);}
function fsDraw(sy,nm,pts,go){
 return '<div class="fst-in'+(sy.length>1?' fst-two':'')+'"><div class="fst-sy">'+sy.map(function(x){
   return '<span class="fst-sym tipu" role="img" tabindex="0" style="--c:'+x.c+'" aria-label="'+esc(x.nm)+'" data-tip-k="'+esc(x.nm)+'" data-tip="'+esc(x.tip)+'">'
    +'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="'+esc(x.ic)+'"/></svg></span>';}).join('')+'</div>'
  +'<h2 class="fst-h" id="fsth">'+esc(nm)+'</h2>'+pts
  +'<button type="button" class="fst-x" id="fstx" aria-label="Close">'+FS_X+'</button>'
  +'<button type="button" class="btn pri fst-go" id="fstgo">'+esc(go)+'</button></div>';}
function fsOpen(){
 fsClose();
 FS.act=null;
 var won=FS.got.length>0, html=fsHtml(FS.got); FS.got=[]; if(!html)return false;
 fsCss();
 var h=document.createElement('section');
 h.id='fst'; h.className='fst'; h.setAttribute('role','region'); h.setAttribute('aria-live','polite'); h.setAttribute('aria-labelledby','fsth');
 /* in the page first and filled second, so a screen reader hears it land */
 document.body.appendChild(h); h.innerHTML=html; FS.h=h; fsPlace();
 document.getElementById('fstgo').onclick=fsPress;
 document.getElementById('fstx').onclick=function(){FS.hello=false; fsClose(); fhDrop();};
 FS.from=document.activeElement;
 if(!FS.from||FS.from===document.body)document.getElementById('fstgo').focus({preventScroll:true});
 if(typeof rbStill==='function'&&rbStill())h.classList.add('in'); else requestAnimationFrame(function(){if(FS.h===h)h.classList.add('in');});
 addEventListener('keydown',fsKey); atuResize(fsPlace);
 if(!FS.hello)fhCard();   /* and CQ says it (ui/hubfirst.js) */
 if(won&&typeof sfxOwed==='function')sfxOwed();   /* an award held back by the first run is heard with its card */
 return true;}
function fsClose(keep){
 var h=FS.h; if(!h)return false;
 var held=h.contains(document.activeElement), from=FS.from;
 FS.h=null; FS.from=null; h.remove();
 removeEventListener('keydown',fsKey); atuResizeOff(fsPlace);
 if(!keep)clearTimeout(FS.t);
 if(held&&from&&from!==document.body&&document.contains(from)&&from.focus)from.focus({preventScroll:true});
 return true;}
function fsKey(e){if(e.key==='Escape'&&!e.defaultPrevented&&FS.h){e.preventDefault(); FS.hello=false; fsClose();}}
function fsPress(){
 if(!fsMine()||CURP.id!==FS.pid){fsClose(); return;}
 var act=FS.act, hello=FS.hello; FS.hello=false; fsClose(); fhDrop();
 if(hello){var t=document.getElementById('strtalk'); if(t)t.click(); return;}
 if(act){fsDid(act); return;}
 fsGo(fsStep());}
/* I DID IT, through the Ritual page's own press (ritLog), which is what marks
   the day, pays the point and earns First run. ritLog is a toggle, so it is
   never asked about a day already done. */
function fsDid(id){
 var p=ritPlans().filter(function(x){return x.id===id;})[0]; if(!p)return false;
 var e=ritEntryFor(p,ritToday0());
 if(!(e&&ritIsDone(e.x)))ritLog(id);
 return true;}
/* THE ONE WAY TO A STEP. story, release, act, do, or closed for the avatar.
   Each opens the page's own door and writes nothing itself. */
function fsGo(k){
 if(!fsMine())return false;
 if(k==='story'){setTab(TAB.STORY); var t=document.getElementById('strtalk')||document.getElementById('stkey'); if(t)t.focus({preventScroll:true}); return true;}
 if(k==='release'){var w=fsText(); qpgRun(w,null,null,CQ_SIZES[0]); return !!RUN.open;}
 if(k==='act'){setTab(TAB.RITUAL); rit9PopOpen({on:[ritWd(ritToday0())]}); return true;}
 if(k==='do'){setTab(TAB.RITUAL); FS.got=[]; FS.hello=false; return fsPlan()?(FS.pid=CURP.id,fsOpen()):true;}
 if(k==='closed'){setTab(TAB.INTAKE); avThenOpen(); return true;}   /* then and now, ui/avthen.js */
 return false;}
/* WHERE IT SITS. On the Story page the first spot that clears the lens, Talk,
   the keyboard, the three symbols, the top bar, the notice under it, what has
   been said and the typing line; on every other page the foot of the window,
   centred, above the phone's bar.

   ON A PHONE THERE IS SOMETIMES NO SUCH SPOT, 25 December. The spots were
   checked against the tutorial's blocks alone, and the last of them was the top
   of the window with nothing else asked: once a talk and the notice that the
   record lives in this browser were both up, the card sat over the bar and
   half the notice, and then over CQ's own question. A card laid over a full page
   has to cover something. So where nothing is clear and the page scrolls, the
   card takes a place in the page, under the typing line, with the same space on
   every side, and is brought into sight: the last thing said, then what comes
   next. It keeps that place while the Story page is open. */
var FS_CLEAR=['.app>.top','#keepline','#cqread','.st-hline'];
function fsBlocks(){
 var b=tutBlocks();
 FS_CLEAR.forEach(function(q){var e=document.querySelector(q); if(e&&e.offsetHeight)b.rs.push(e.getBoundingClientRect());});
 return b;}
function fsHost(el,flow){
 var on=el.classList.contains('fst-flow'); if(on===flow)return;
 var st=document.getElementById('stage'), held=document.activeElement, had=el.contains(held);
 el.classList.toggle('fst-flow',flow);
 if(flow){el.style.width=el.style.left=el.style.top=''; st.parentNode.insertBefore(el,st.nextSibling);
  if(el.scrollIntoView)el.scrollIntoView({block:'nearest'});}
 else document.body.appendChild(el);
 if(had&&held.focus)held.focus({preventScroll:true});}
function fsPlace(){
 var el=FS.h; if(!el)return;
 var story=S.tab===TABREAL(TAB.STORY), app=document.querySelector('.app');
 var pages=!!(app&&document.getElementById('stage')&&getComputedStyle(app).position==='static');
 if(el.classList.contains('fst-flow')){if(story&&pages)return; fsHost(el,false);}
 var vw=document.documentElement.clientWidth, vh=window.innerHeight, m=16;
 var w=Math.min(360,vw-2*m); el.style.width=w+'px';
 var h=el.offsetHeight, at={left:(vw-w)/2, top:vh-h-m}, b=fsBlocks(), c=[at], pick=null;
 if(story&&b.disc){
  var q=document.querySelector('.st-qrl'); if(q){var r=q.getBoundingClientRect(); if(r.height)c.unshift({left:(vw-w)/2, top:r.bottom+m});}
  c.push({left:(b.disc.x+b.disc.r+vw-w)/2, top:b.disc.y-h/2},{left:(b.disc.x-b.disc.r-w)/2, top:b.disc.y-h/2},{left:(vw-w)/2, top:m});
  c.forEach(function(x){if(!pick&&x.left>=m&&x.left+w<=vw-m&&x.top>=m&&x.top+h<=vh-m&&!tutHits(x,w,h,b))pick=x;});
  if(!pick&&pages){fsHost(el,true); return;}}
 pick=pick||at;
 el.style.left=Math.round(pick.left)+'px'; el.style.top=Math.round(pick.top)+'px';}
function fsCss(){
 if(document.getElementById('fst-css'))return;
 var st=document.createElement('style'); st.id='fst-css';
 st.textContent=[
  '.fst{position:fixed;z-index:60;box-sizing:border-box;padding:16px;border-radius:22px;background:var(--bg);color:var(--ink);',
  ' border:1px solid var(--edge-2);box-shadow:0 8px 28px rgba(0,0,0,.14);',
  ' opacity:0;transition:opacity var(--t-element) var(--ease-out)}',
  '.fst.in{opacity:1}',
  /* in the page, straight after the stage: 16 to its neighbours, the page's own gap and edge made up to it */
  '.fst.fst-flow{position:relative;order:-1;flex:0 0 auto;margin:2px 9px;scroll-margin:16px;box-shadow:none}',
  '.fst-in{display:flex;flex-wrap:wrap;align-items:center;gap:16px}',
  /* two names do not fit beside two marks on a phone, so they take their own row */
  '.fst-two .fst-sy{flex:1 1 auto}.fst-two .fst-h{order:1;flex:1 1 100%}.fst-two .fst-go{order:2}',
  '.fst-sy{display:flex;gap:8px;flex:0 0 auto}',
  '.fst-sym{box-sizing:border-box;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1.5px solid var(--c);color:var(--c);background:transparent}',
  '.fst-sym svg{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
  '.fst-h{flex:1 1 0;min-width:0;margin:0;font-size:17px;font-weight:600;line-height:1.25;color:var(--ink)}',
  '.fst-n{flex:0 0 auto;min-height:44px;display:inline-flex;align-items:center;font-size:15px;color:var(--mid)}',
  '.fst-x{flex:0 0 auto;width:var(--tap);height:var(--tap);padding:0;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:transparent;color:var(--mid);cursor:pointer}',
  '.fst-go{flex:1 1 100%;min-height:var(--tap);margin:0}',
  '.fst-sym:focus-visible,.fst-x:focus-visible,.fst-go:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  '@media (prefers-reduced-motion:reduce){.fst{transition:none}}'
 ].join('\n');
 document.head.appendChild(st);}
/* THE SAVE GETS ITS HOST, and the profile open at boot is read once, so an act
   chosen in this visit is told apart from one chosen before it */
if(typeof bindEarned==='function')bindEarned(fsEarned);
function fsBoot(){if(!fsMine()||fsOff()||FS.pid)return; FS.pid=CURP.id; var n=firstNext(CURP,Date.now()); FS.step=n?n.k:null;}
if(typeof addEventListener==='function')addEventListener('load',function(){setTimeout(fsBoot,0);});
