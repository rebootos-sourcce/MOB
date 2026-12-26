/* ============================================================
   THE SECRET PANEL, 26 December. The owner: "it's like a secret panel that
   gets revealed when something special happens ... Not pops up, but just is
   revealed." "ultra clean ... ultra minimalist ... like you've just been
   handed this like secret mission." "the pinstripe should go all the way
   around. And should be gold."

   Hidden is nothing: no element, no focus stop, nothing read out. Then, on
   the Story page and only when it is quiet: SeaQ's ring takes a color, the
   chime, a beat, and the panel draws itself. Nobody presses to open it. It
   opens by itself once (p.secrets, engine/opened.js); after that the same
   waiting quest shows its ring, and a press on the ring brings it back.

   SeaQ never moves. The ring is drawn here, over the face, and not on its
   canvas, so it is there at every size: the canvas one sat inside a 400 pixel
   size test and was missing on a 1280 by 800 window.

   It takes the right side for something to do, in green: questWaiting
   (ui/questui.js) says what, and every answer is that thing's own writer. It
   takes the left side for something true about them, in gold: goldDue
   (engine/opened.js). Never both, and never a gold in a visit that had a
   green open.
   ============================================================ */
var SX={after:'', greened:false, goldKey:'', gold:null, id:null, m:null, pid:null, step:'', ring:null, ringKind:'', panel:null, T:[], poll:0, q:false, at:'', leaving:0};
var SX_NS='http://www.w3.org/2000/svg', SX_EASE='cubic-bezier(.45,0,.55,1)', SX_W=304;
var SX_FLAG='M9.2 17.2V7.4l6.4 2.5-6.4 2.5';
/* green is the quest ring that was already shipped; gold is the app's --au */
var SX_TONE={green:{ring:'#2FB584', mark:'#2A7A5C'}, gold:{ring:'#8A6B24', mark:'#8A6B24'}};
if(typeof SRC_TAP_SKIP==='string')SRC_TAP_SKIP+=',.sxp,.sxr';

function sxStory(){return S.tab===TABREAL(TAB.STORY)&&!(typeof STV!=='undefined'&&STV&&STV.dash);}
function sxUp(){return !!SX.panel&&!SX.leaving;}
/* AN ANSWER IS NOT FOLLOWED BY THE NEXT ASK. After one, nothing more is put
   until they have released again or come back */
function sxMark(){var r=rcptOf(CURP.id,false).slice(-1)[0]; return CURP.id+'|'+(r?r.id:'');}
/* a gold one, as the panel says it */
function sxGoldSay(x){
 var tip=x.sub==='sab'?'Opens the '+x.nm+'.':x.sub==='badge'?'Opens your achievements.':'Opens that story in your journal.';
 return {id:x.id, k:'gold', tone:'gold', kicker:'About you', term:x.sub==='sab'?'saboteur':x.sub==='badge'?'mark':'story',
  title:'', said:x.sub==='words'?'\u201c'+x.quote+'\u201d':'', line:x.line, mark:'done', x:x,
  buttons:[{a:'show', t:'Show me', tip:tip, go:1}]};}
/* read again only when something it reads has moved: a saboteur's is real work */
function sxGold(){
 var p=CURP, seen=+devGet('achseen')||0;
 var key=[p.id, pracDay(Date.now()), seen, rcptOf(p.id,false).length, ((p.story&&p.story.entries)||[]).length,
  ((p.achieve&&p.achieve.marks)||[]).length, ((p.practice&&p.practice.evidence)||[]).length, secretList(p).length].join('|');
 if(SX.goldKey!==key){SX.goldKey=key; SX.gold=goldDue(p,Date.now(),{seen:seen});}
 return SX.gold?sxGoldSay(SX.gold):null;}
/* which of the two, if either. A gold that is up stays up for the visit; a
   green not yet told comes before a gold, and a green already told, only a
   ring by now, gives way to one */
function sxWant(){
 if(!sxStory()||!questCalm())return null;
 if(SX.id&&SX.m&&SX.m.tone==='gold')return goldOf(CURP,SX.id)?SX.m:null;
 var g=sxNow();
 if(g&&!secretSeen(CURP,g.id))return g;
 return (!SX.greened&&sxGold())||g;}
/* what is waiting to be done, as the panel says it, or null */
function sxNow(){
 var x=questRingDue(); if(!x||!sxStory()||SX.after===sxMark())return null;
 var d=x.def, main=d.kind==='main';
 return {id:'q:'+d.id, k:main?'main':'side', tone:'green', kicker:main?'Main quest':'Side quest', term:main?'quest':'side quest',
  title:d.title, line:x.pick?questSabLine(x.pick):String(d.intention).split(/(?<=\.)\s/)[0],
  mark:main?'days':x.pick&&x.pick.left===1?'gap':'flag', days:d.days, x:x,
  buttons:main?[{a:'take', t:'Take it', tip:'It starts today.', go:1}, {a:'wait', t:'Not now', tip:'It waits. Nothing is lost.'}]
   :[].concat(x.pick.bite?[{a:'now', t:'Release it now', tip:'Opens the release on your own places.', go:1}]:[],
     [{a:'later', t:'Add to my ritual', tip:'Puts this release into your ritual.', go:!x.pick.bite}, {a:'no', t:'Not now', tip:'It waits seven days. Nothing is lost.'}])};}

/* QUIET. It never arrives over a voice, a microphone, a release, a person
   typing, a loss or the safety line, another card, or anything laid over the
   page: the point the face stands on has to be the page's own. */
function sxQuiet(){
 if(document.visibilityState==='hidden')return false;
 if(sfxYesHeld()||sfxRoomHeld()||rvBusy()||sfxFirstRun()||!questCalm())return false;
 if((typeof RUN!=='undefined'&&RUN&&RUN.open)||FS.up||FS.wait||RV.cards.length)return false;
 var f=window.SrcFace&&SrcFace.state(); if(f&&(f.speaking||f.thinking))return false;
 var e=((CURP.story&&CURP.story.entries)||[]).slice(-1)[0];
 if(e&&Date.now()-e.t<600000&&srcAngleLoss(e.text,parseStory(e.text).hits))return false;
 var g=sxGeo(), at=g&&document.elementFromPoint(g.cx,g.cy);
 return !!at&&!!at.closest('.mid>.stage');}
/* where the face is, in the stage's own pixels (cx, cy are the window's) */
function sxGeo(){
 var cv=document.getElementById('srcface'), st=document.querySelector('.mid>.stage');
 if(!cv||!st||!cv.offsetWidth||!window.SrcFace)return null;
 var b=cv.getBoundingClientRect(), s=st.getBoundingClientRect(), r=SrcFace.rim(), cx=b.left+b.width/2, cy=b.top+b.height/2;
 if(!(r.rf>20))return null;
 var e1=r.on?r.r1:r.rf+8;
 return {st:st, cx:cx, cy:cy, x:cx-s.left-st.clientLeft, y:cy-s.top-st.clientTop, e1:e1, out:r.on?Math.min(b.width,b.height)/2:e1+4,
  w:st.clientWidth, h:st.clientHeight, compact:innerHeight<860};}

/* ---------------- drawing ---------------- */
function sxEl(tag,at,host){var e=document.createElementNS(SX_NS,tag); for(var k in at)e.setAttribute(k,at[k]); if(host)host.appendChild(e); return e;}
function sxH(tag,cls,text){var e=document.createElement(tag); if(cls)e.className=cls; if(text!=null)e.textContent=text; return e;}
function sxArc(x,y,r,a0,a1){
 var pt=function(a){var t=(a-90)*Math.PI/180; return (x+r*Math.cos(t)).toFixed(2)+' '+(y+r*Math.sin(t)).toFixed(2);};
 return 'M'+pt(a0)+'A'+r+' '+r+' 0 '+(a1-a0>180?1:0)+' 1 '+pt(a1);}
/* one set of animations, run forward to arrive and backward to leave */
function sxLine(){
 var A=[];
 return {add:function(e,kf,d,t){if(rbStill())return; var a=e.animate(kf,{delay:d,duration:t,easing:SX_EASE,fill:'both'}); A.push(a);},
  back:function(total,ms){A.forEach(function(a){a.currentTime=total; a.playbackRate=-total/ms; a.play();});}};}
/* the only clue: her own dial ring takes a color. Green is one line, gold is
   two fine lines, so they are told apart without the color. */
function sxRing(g,tone,quiet){
 var T=SX_TONE[tone], s=sxEl('svg',{'class':'sxr',width:1,height:1},g.st), grp=sxEl('g',{},s);
 var w=Math.max(3,3*Math.min(1.25,(g.e1/1.0242)/276));
 (tone==='gold'?[[0,1.5],[5,1.5]]:[[0,w]]).forEach(function(l){sxEl('circle',{cx:g.x,cy:g.y,r:g.e1+l[0],stroke:T.ring,'stroke-width':l[1]},grp);});
 var hit=sxEl('circle',{'class':'sxr-hit',cx:g.x,cy:g.y,r:g.e1+6,tabindex:0,role:'button','aria-label':tone==='gold'?'SeaQ noticed something about you':'Something you could do'},s);
 hit.addEventListener('click',sxPress);
 hit.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault(); sxPress();}});
 var tl=sxLine(); if(!quiet)tl.add(grp,[{opacity:0},{opacity:1}],0,1600);
 return {el:s, dim:function(){
  if(rbStill()){s.remove(); return;}
  grp.animate([{opacity:1},{opacity:0}],{duration:900,easing:SX_EASE,fill:'forwards'});
  setTimeout(function(){s.remove();},920);}};}
/* the panel, drawn: the pinstripe from the top middle, the mark, the words */
function sxPanel(m,g,host,under){
 var gold=m.tone==='gold', T=SX_TONE[m.tone];
 var P=sxH('section','sxp'+(g.compact?' compact':'')+(gold?' au':''));
 P.setAttribute('aria-label',m.kicker); P.setAttribute('aria-live','polite'); host.appendChild(P);
 var spot=sxH('div','sxp-spot'), words=sxH('div','sxp-words'), btns=sxH('div','sxp-btns'), ink=[];
 spot.setAttribute('data-tip-t',m.kicker); spot.setAttribute('data-tip',unpackOf(m.term));
 var add=function(tag,cls,text,say){var e=sxH(tag,cls,text); e.setAttribute('data-say',say); words.appendChild(e); ink.push(e); return e;};
 if(m.kicker&&!gold)add('p','sxp-k',m.kicker,'value');
 if(m.title)add('h3','sxp-h',m.title,'value');
 if(m.said)add('p','sxp-q',m.said,'value');
 if(m.line)add('p',gold?'sxp-said':'sxp-l',m.line,'reading');
 var bs=m.buttons.map(function(d){
  var b=sxH('button',d.go?'sxp-pill go':d.a==='later'?'sxp-pill':'sxp-no',d.t); b.type='button'; b.setAttribute('data-sx',d.a);
  if(d.tip)b.setAttribute('data-tip',d.tip); b.addEventListener('click',function(){sxAnswer(d.a);}); btns.appendChild(b); return b;});
 P.append(spot,words,btns);
 if(gold)P.style.height=(g.compact?368:444)+'px';
 var W=SX_W, H=P.offsetHeight;
 if(!under){
  var mid=gold?(g.x-g.out)/2:(g.x+g.out+g.w)/2;
  P.style.left=Math.round(mid-W/2)+'px';
  /* below the round button in that corner, where the window is short */
  var k=document.getElementById(gold?'stkey':'strtalk'), b=k&&k.getBoundingClientRect(), s0=g.st.getBoundingClientRect(), x=s0.left+mid-W/2,
   least=b&&b.width&&b.left<x+W+8&&b.right>x-8?b.bottom-s0.top+8:8;
  P.style.top=Math.round(Math.max(least,Math.min(g.h-H-8,g.y-H/2)))+'px';}
 var s=sxEl('svg',{'class':'sxp-draw',width:W,height:H,'aria-hidden':'true'},P), tl=sxLine();
 var path=function(d,color,w,tf){var p=sxEl('path',{d:d,pathLength:1,stroke:color,'stroke-width':w},s); if(tf)p.setAttribute('transform',tf); p.style.strokeDasharray='1 1.2'; return p;};
 var draw=function(p,d,t){tl.add(p,[{strokeDashoffset:1,opacity:0},{opacity:1,offset:.04},{strokeDashoffset:0,opacity:1}],d,t);};
 var fade=function(e,d,t){tl.add(e,[{opacity:0},{opacity:1}],d,t);};
 /* the pinstripe: one gold hairline all the way round, at 30 percent */
 var q=16, x1=W-.5, y1=H-.5, c=W/2;
 var rim=path('M'+c+' .5H'+(x1-q)+'Q'+x1+' .5 '+x1+' '+(.5+q)+'V'+(y1-q)+'Q'+x1+' '+y1+' '+(x1-q)+' '+y1+'H'+(.5+q)+'Q.5 '+y1+' .5 '+(y1-q)+'V'+(.5+q)+'Q.5 .5 '+(.5+q)+' .5H'+c,'rgba(138,107,36,.3)',1);
 rim.setAttribute('class','sxp-rim'); draw(rim,0,900);
 var size=g.compact?72:88, rr=size/2-1, cy=spot.offsetTop+size/2, gs=size*.82, k=gs/24;
 var tf='translate('+(c-gs/2)+' '+(cy-gs/2)+') scale('+k+')';
 if(m.mark==='done'){ /* closed ring and the app's own done mark: it happened */
  draw(path(sxArc(c,cy,rr,0,359.9),T.mark,1.5),160,640);
  draw(path('M5 12.5l4.5 4.5L19 7.5',T.mark,1.5/k,tf),300,380);}
 else{
  /* one gap, and only when one release is left */
  if(m.mark==='gap'){draw(path(sxArc(c,cy,rr,30,330),T.mark,1.5),160,640); fade(path(sxArc(c,cy,rr,-28,28),'rgba(138,107,36,.18)',1),700,300);}
  else if(m.mark==='days'){for(var i=0;i<m.days;i++){var a=i*2*Math.PI/m.days, co=Math.sin(a), si=-Math.cos(a);
     draw(path('M'+(c+co*(rr-6)).toFixed(2)+' '+(cy+si*(rr-6)).toFixed(2)+'L'+(c+co*rr).toFixed(2)+' '+(cy+si*rr).toFixed(2),T.mark,1.5),160+i*18,200);}}
  else draw(path(sxArc(c,cy,rr,0,359.9),T.mark,1),160,640);
  draw(path(SX_FLAG,T.mark,1.5/k,tf),300,380);}
 ink.forEach(function(e,i){fade(e,440+i*80,300);});
 bs.forEach(function(b,i){fade(b,660+i*50,300-i*40);});
 return {el:P, H:H, under:under, leave:function(){
  if(rbStill()){P.remove(); return 0;}
  P.style.pointerEvents='none'; tl.back(1000,700); setTimeout(function(){P.remove();},720); return 720;}};}

/* ---------------- when ---------------- */
function sxWait(ms,f){var t=setTimeout(f,ms); SX.T.push(t); return t;}
/* everything off the page at once: another page, another person, another thing */
function sxDrop(){
 SX.T.forEach(clearTimeout); SX.T=[];
 if(SX.ring)SX.ring.el.remove(); if(SX.panel)SX.panel.el.remove();
 SX.ring=SX.panel=null; SX.id=SX.m=null; SX.step=''; SX.at=''; SX.leaving=0;
 document.body.classList.remove('sx-under');}
/* where the panel goes: its side of the face, or under it when there is no room */
function sxUnder(g,left){return rvPhone()||(left?g.x-g.out:g.w-g.x-g.out)<SX_W+16||g.h<384;}
function sxOpen(){
 var g=sxGeo(); if(!g||!SX.m||sxUp())return;
 /* under the face on a phone: at the foot of the stage, because the Story page
    shows nothing inside itself that it does not name (head.html, cq-bare) */
 var under=sxUnder(g,SX.m.tone==='gold'), host=g.st;
 if(under){host=sxH('div','sx-host'); g.st.appendChild(host); document.body.classList.add('sx-under');}
 if(SX.panel){SX.panel.el.remove();}
 SX.leaving=0; SX.panel=sxPanel(SX.m,g,host,under); SX.step='open';
 if(under){var q=SX.panel, gone=q.leave; q.el=host; q.leave=function(){var ms=gone(); setTimeout(function(){host.remove();},ms); return ms;};}
 if(SX.m.tone==='green')SX.greened=true;
 sxShown(SX.m);
 rvSoon();}
function sxShown(m){
 if(!avOwn()||!secretShow(CURP,{id:m.id, k:m.k, n:m.title||m.x.nm||'', l:m.line}))return;
 /* a browser that would not keep it opens it again after a reload, and pSave
    has already said so */
 pSave();}
/* the chime, once, then a beat, then the panel. Each step looks again, so a
   voice that started in between holds it */
function sxSound(){
 if(!sxQuiet()){SX.step='held'; return;}
 sfx('secret'); SX.step='beat'; sxWait(800,function(){if(sxQuiet())sxOpen(); else SX.step='chimed';});}
function sxSoon(){
 if(SX.q)return; SX.q=true;
 Promise.resolve().then(function(){SX.q=false; sxPaint();});}
function sxPaint(){
 if(typeof isBooted!=='function'||!isBooted())return;
 /* a badge they have looked at is not news */
 if(CURP&&S.tab===TABREAL(TAB.ACHIEVE))devSet('achseen',Date.now());
 var pid=CURP&&CURP.id;
 clearTimeout(SX.poll);
 if(SX.id&&(SX.pid!==pid||!sxStory()||(SX.ring&&!SX.ring.el.isConnected)))sxDrop();
 var m=sxStory()&&avOwn()?sxWant():null;
 /* answered here or somewhere else: what is left of it goes back */
 if(SX.id&&!SX.leaving&&(!m||m.id!==SX.id)){sxGone(true); return;}
 if(SX.leaving||!m){return;}
 SX.id=m.id; SX.m=m; SX.pid=pid; SX.step=SX.step||'wait';
 var g=sxGeo();
 if(g){
  /* the face moved: the ring and the panel go with it */
  var at=[g.x,g.y,g.e1,g.w,g.h].map(Math.round).join();
  if(SX.at&&SX.at!==at&&SX.ring){SX.ring.el.remove(); SX.ring=sxRing(g,m.tone,true); if(SX.panel&&!SX.panel.under){SX.panel.el.remove(); SX.panel=null; sxOpen(); sxStill();}}
  SX.at=at;
  if(SX.step==='wait'){
   if(secretSeen(CURP,m.id)){SX.ring=sxRing(g,m.tone); SX.step='seen';}
   else if(sxQuiet()){SX.ring=sxRing(g,m.tone); SX.step='lit'; sxWait(1600,sxSound);}}
  else if(SX.step==='held'&&sxQuiet())sxSound();
  else if(SX.step==='chimed'&&sxQuiet())sxOpen();}
 SX.poll=setTimeout(sxPaint,500);}
/* a panel drawn again where the face moved is simply there */
function sxStill(){if(SX.panel)SX.panel.el.getAnimations({subtree:true}).forEach(function(a){a.finish();});}
/* the panel goes back the way it came; the ring goes too once nothing waits */
function sxGone(all){
 var p=SX.panel, r=SX.ring, ms=0;
 SX.T.forEach(clearTimeout); SX.T=[];
 if(p){if(p.el.contains(document.activeElement))document.activeElement.blur(); ms=p.leave(); SX.panel=null;}
 if(!all){SX.step='seen'; rvSoon(); return;}
 SX.leaving=1; SX.id=null;
 setTimeout(function(){if(r)r.dim(); if(SX.ring===r){SX.ring=null; SX.m=null; SX.step=''; SX.at=''; SX.leaving=0; document.body.classList.remove('sx-under');} rvSoon();},ms);}
function sxPress(){
 if(SX.panel){sxGone(false); return;}
 if(SX.m){SX.T.forEach(clearTimeout); SX.T=[]; sxOpen(); SX.poll=setTimeout(sxPaint,500);}}
/* each answer is the thing's own, so it is the same answer wherever it is
   given, and the panel goes only once it has saved */
function sxAnswer(a){
 var m=SX.m; if(!m||!SX.panel)return;
 if(a==='wait'){sxGone(false); return;}
 if(a==='show'){
  var x=m.x;
  if(secretAnswer(CURP,m.id))pSave();
  sxGone(true);
  rvTo(x.sub==='sab'?{go:'sab', a:x.nm}:x.sub==='badge'?{go:'ach'}:{go:'story', a:x.t});
  return;}
 var said='';
 if(a==='take')QST_DO.take('',m.x.def.id);
 else said=questSabAnswer(m.x,a);
 var due=questRingDue(), saved=!due||due.def.id!==m.x.def.id;
 /* a release opens over the page and says itself */
 if(said&&said!=='Okay.'&&a!=='now')status(said,saved?undefined:'fail');
 if(!saved)return;
 if(secretAnswer(CURP,m.id))pSave();
 SX.after=sxMark();
 questPaint(); questRingPaint(); sxGone(true);}

if(typeof addEventListener==='function'){
 addEventListener('keydown',function(e){
  if(e.key!=='Escape'||e.defaultPrevented||!sxUp())return;
  var a=document.activeElement;
  if(a&&a!==document.body&&!a.closest('.sxp,.sxr'))return;
  e.preventDefault(); sxGone(false);});
 addEventListener('visibilitychange',sxSoon);}
if(typeof atuResize==='function')atuResize(sxSoon);

/* ---------------- the look ----------------
   No fill, no shadow, no blue. */
if(typeof document!=='undefined'){
 var sxCss=document.createElement('style'); sxCss.id='sx-css';
 sxCss.textContent=[
  '.sxp{position:absolute;z-index:6;box-sizing:border-box;width:304px;padding:28px 28px 16px;display:flex;flex-direction:column;align-items:center;text-align:center;color:var(--ink,#1B1714)}',
  '.sxp *{box-sizing:border-box}',
  '.sxp svg.sxp-draw,svg.sxr{position:absolute;left:0;top:0;overflow:visible;fill:none;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}',
  'svg.sxr{z-index:5}',
  '.sxr-hit{cursor:pointer;pointer-events:stroke;fill:none;stroke:transparent;stroke-width:44;outline:none}',
  '.sxr-hit:focus-visible{stroke:var(--ink,#1B1714);stroke-opacity:.14;stroke-width:12}',
  '.sxp p,.sxp h3{margin:0;text-wrap:balance}',
  '.sxp-spot{width:88px;height:88px;margin-bottom:24px;flex:none}',
  '.sxp-words{min-height:84px;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none}',
  '.sxp .sxp-k{font-size:13px;line-height:18px;font-weight:450;opacity:.74;margin-bottom:8px}',
  '.sxp .sxp-h{font-size:22px;line-height:28px;font-weight:500;letter-spacing:-.005em}',
  '.sxp .sxp-l{font-size:15px;line-height:22px;margin-top:8px;color:color-mix(in srgb,currentColor 74%,transparent)}',
  '.sxp .sxp-said,.sxp .sxp-q{font-size:20px;line-height:28px;font-weight:450}',
  '.sxp .sxp-q{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}',
  '.sxp-btns{width:100%;min-height:156px;margin-top:24px;display:flex;flex-direction:column;align-items:center;gap:12px;flex:none}',
  '.sxp button{display:block;font:inherit;font-size:15px;line-height:20px;font-weight:500;color:inherit;background:none;cursor:pointer;margin:0;padding:0;flex:none}',
  '.sxp button:focus-visible{outline:2px solid currentColor;outline-offset:2px}',
  '.sxp .sxp-pill{width:100%;height:48px;border-radius:24px;border:1px solid color-mix(in srgb,currentColor 16%,transparent)}',
  '.sxp .sxp-pill.go{border-color:currentColor}',
  '.sxp .sxp-no{height:44px;min-width:96px;border:0;margin-top:-4px;font-weight:450;font-size:14px;opacity:.74}',
  '.sxp.compact{padding:16px 24px 8px}',
  '.sxp.au{justify-content:center;padding-top:20px}.sxp.au .sxp-btns{min-height:48px;height:48px}',
  '.sxp.compact .sxp-spot{width:72px;height:72px;margin-bottom:16px}',
  '.sxp.compact .sxp-btns{margin-top:16px;min-height:148px;gap:8px}',
  '.sx-host{display:flex;justify-content:center;flex:none;order:99;width:100%;margin:8px 0 16px}.sx-host .sxp{position:relative}',
  'body.sx-under .mid>.stage{height:auto!important}'
 ].join('\n');
 document.head.appendChild(sxCss);}
