/* ============================================================
   THE VISUAL EVENT FOR A NEW QUEST, 27 December. A visual event is the team's
   name for what appears in SeaQ's circle or through the secret doors, and on
   her screen it carries no words in her circle. His words: "it doesn't have to
   be a text. Make it visual... Let's tantalize people. Let's dazzle them."

   One picture, one thing at a time, ALL OF IT INSIDE HER CIRCLE: threads of
   light swim in, one for each thread of the quest, weave and pull tight into
   the quest's own symbol, it lights and the red quest ring goes round once.
   Then the quest's card opens as a window, on the move every pop-up card here
   uses, and the picture eases away behind it. His words on the first cut,
   which pulled a door open with a thread across the page: "I like the
   animation, but it doesn't need to break the CQ area." So the one canvas is
   clipped to her circle, and nothing flies out of it. SeaQ does not move.

   Only after a yes that has saved, once for each quest and never again on
   this device (qmoment). A press, a key or a word skips to the window. Motion
   off is the finished symbol fading in, then the window, still. The one sound
   is the hidden panel's own chime, a breath in and one note, timed so the note
   lands on the bloom; the window opens silent.
   ============================================================ */
var QSM=null;
/* seconds: gather, weave, the breath, bloom, the window, end */
var QSM_T={weave:1.15, breath:1.9, bloom:2.25, open:3.5, end:4.1};
var QSM_RED=[223,71,67];
/* one colour a thread, off the seven seats and in an order where neighbours
   read apart */
var QSM_HUE=[[73,189,226],[222,190,89],[169,122,227],[82,215,164],[220,144,68],[119,145,239],[223,71,67]];
function qsmC(x){return x<0?0:x>1?1:x;}
function qsmIO(x){x=qsmC(x); return x*x*x*(x*(6*x-15)+10);}
function qsmSeg(t,a,b){return qsmC((t-a)/(b-a));}
function qsmRGB(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')';}
function qsmRnd(n){var v=Math.sin(n*91.7+17.3)*43758.5; return v-Math.floor(v);}
function questMomentSeen(pid,run){var m=devGet('qmoment')||{}; return (m[pid]||[]).indexOf(run)>=0;}
/* PLAY IT for a run already on the record. False when it has played. */
function questMoment(run){
 if(!CURP||!avOwn()||!questCalm())return false;
 var r=questRun(CURP,run), d=questRunDef(r); if(!d||questMomentSeen(CURP.id,run))return false;
 var m=Object.assign({},devGet('qmoment')||{}); m[CURP.id]=(m[CURP.id]||[]).concat(run).slice(-40); devSet('qmoment',m);
 questMomentStop();
 var th=threadQuestTh(r);
 QSM={pid:CURP.id, run:run, title:d.title, art:'mark:'+(d.kind==='main'?'mainquest':'sidequest'),
  n:Math.max(2,Math.min(7,th?th.ids.length:3)), open:false, t0:0, raf:0, cv:null, poll:0};
 var live=document.getElementById('qsm-live');
 if(!live){live=document.createElement('div'); live.id='qsm-live'; live.className='sr'; live.setAttribute('role','status'); document.body.appendChild(live);}
 live.textContent='';
 setTimeout(function(){live.textContent='New quest added. '+d.title;},60);
 qsmTry(); return true;}
/* her circle is on the Story page: it waits there for them */
function qsmTry(){
 var q=QSM; if(!q||q.cv||q.open)return;
 clearTimeout(q.poll);
 if(!CURP||CURP.id!==q.pid){questMomentStop(); return;}
 var g=S.tab===TABREAL(TAB.STORY)&&sxStory()?sxGeo():null;
 if(!g){q.poll=setTimeout(qsmTry,500); return;}
 sxDrop();
 var dpr=Math.min(2,window.devicePixelRatio||1), cv=document.createElement('canvas');
 cv.id='qsm'; cv.setAttribute('aria-hidden','true');
 cv.width=Math.round(g.w*dpr); cv.height=Math.round(g.h*dpr);
 /* clipped to her circle, so no line, spark or glow can leave it */
 cv.style.cssText='position:absolute;left:0;top:0;width:'+g.w+'px;height:'+g.h+'px;pointer-events:none;z-index:5;clip-path:circle('+g.rf+'px at '+g.x+'px '+g.y+'px)';
 g.st.appendChild(cv);
 q.cv=cv; q.g=g; q.dpr=dpr; q.S=Math.round(g.rf*1.18);
 q.sym=document.createElement('canvas'); q.sym.width=q.sym.height=Math.round(q.S*dpr);
 window.addEventListener('pointerdown',questMomentSkip,true);
 window.addEventListener('keydown',questMomentSkip,true);
 if(rbStill()){
  qsmDraw(q,QSM_T.open); cv.style.opacity='0'; cv.animate([{opacity:0},{opacity:1}],{duration:700,fill:'forwards'});
  sfx('secret'); q.poll=setTimeout(questMomentSkip,1800); return;}
 var chimed=false;
 var step=function(now){
  if(QSM!==q||!cv.isConnected){if(QSM===q)questMomentStop(); return;}
  if(!q.t0)q.t0=now;
  var t=(now-q.t0)/1000;
  /* the chime's note is 0.42 s into it, so the note and the bloom are one */
  if(!chimed&&t>=QSM_T.bloom-.42){chimed=true; if(t<QSM_T.bloom)sfx('secret');}
  if(!q.open&&t>=QSM_T.open){q.open=true; questWinOpen(q.run);}
  qsmDraw(q,t);
  if(t<QSM_T.end)q.raf=requestAnimationFrame(step); else qsmClear(q);};
 q.raf=requestAnimationFrame(step);}
function qsmClear(q){
 cancelAnimationFrame(q.raf); clearTimeout(q.poll); q.raf=0;
 window.removeEventListener('pointerdown',questMomentSkip,true);
 window.removeEventListener('keydown',questMomentSkip,true);
 if(q.cv)q.cv.remove(); q.cv=null; q.sym=null;
 if(QSM===q)QSM=null;}
function questMomentStop(){if(QSM)qsmClear(QSM);}
/* straight to the window */
function questMomentSkip(){
 var q=QSM; if(!q||!q.cv)return;
 var open=!q.open; q.open=true;
 qsmClear(q);
 if(open)questWinOpen(q.run);}
/* ---------------- the window ----------------
   The quest's card, on the pop-up card's own frame and move (ui/pagepop.js),
   read only: every press of the quest is on its own page, one press away. */
var QSW=null;
var QSW_CSS=[
 '.pp.qwin .pp-card{width:min(720px,100%);padding:24px;align-items:stretch;text-align:left;gap:16px}',
 '.qwin .qst{display:block;padding:0;flex:none}',
 '.qwin .qst-c{padding:0;background:none;box-shadow:none}',
 '.qwin .qst-h{padding-right:48px}',
 '.qwin canvas{width:56px;height:56px;border-radius:50%;background:#07090E;flex:none}',
 /* See it stays in reach while a tall card scrolls under it */
 '.qwin .qwin-f{position:sticky;bottom:-24px;margin-bottom:-24px;padding:8px 0 24px;display:flex;flex-direction:column;background:var(--bg,#fff)}',
 '.qwin .pp-ok{margin:0}'
].join('\n');
function questWinCss(){
 ppCss(); questCss(); if(typeof tqCss==='function')tqCss();
 if(document.getElementById('qwin-css'))return;
 var s=document.createElement('style'); s.id='qwin-css'; s.textContent=QSW_CSS; document.head.appendChild(s);}
function questWinCard(r,d){
 var x={r:r,d:d};
 if(threadQuestIs(d))return threadQuestHTML(x,d.kind,'win');
 var t=questRead(CURP,r);
 return questHead(d.kind,'')+'<h3 class="qst-t">'+esc(d.title)+'</h3><p class="qst-p">'+esc(d.intention)+'</p>'
  +'<ul class="qst-l">'+t.practices.map(function(y){return '<li>'+avSvg(QST_IC[y.type==='release'?'release':y.k]||QST_IC.practice)+'<span>'+esc(y.say)+'</span><span></span></li>';}).join('')+'</ul>';}
function questWinOpen(run){
 var r=questRun(CURP,run), d=questRunDef(r); if(!d)return;
 questWinClose(false); questWinCss(); pagePopQuiet();
 var h=document.createElement('div');
 h.id='qwin'; h.className='pp qwin';
 h.setAttribute('role','dialog'); h.setAttribute('aria-modal','true'); h.setAttribute('aria-label',d.title);
 h.innerHTML='<div class="pp-card" tabindex="-1">'
  +'<button type="button" class="pp-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>'
  +'<div class="qst"><div class="qst-c">'+questWinCard(r,d)+'</div></div>'
  +'<div class="qwin-f"><button type="button" class="pp-ok" data-qwin="see">See it</button></div></div>';
 /* the same symbol her circle just drew, in the card's head */
 var art='mark:'+(d.kind==='main'?'mainquest':'sidequest'), head=h.querySelector('.qst-h');
 if(head&&typeof BADGEART!=='undefined'&&BADGEART.has(art)){
  var cv=document.createElement('canvas'); cv.width=cv.height=112; cv.setAttribute('aria-hidden','true');
  if(head.firstElementChild&&head.firstElementChild.tagName.toLowerCase()==='svg')head.firstElementChild.remove();
  head.insertBefore(cv,head.firstChild); BADGEART.frameFor(art,cv.getContext('2d'),2.2);}
 QSW={pid:CURP.id, run:run, back:document.activeElement, watch:0};
 document.body.appendChild(h);
 h.querySelector('.pp-x').onclick=function(){questWinClose(true);};
 h.querySelector('[data-qwin=see]').onclick=function(){questWinClose(true); threadQuestShow(run);};
 h.addEventListener('click',function(e){if(e.target===h)questWinClose(true);});
 h.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation(); questWinClose(true);}});
 h.querySelector('.pp-card').focus({preventScroll:true});
 if(rbStill())h.classList.add('in');
 else requestAnimationFrame(function(){h.classList.add('in');});
 QSW.watch=setInterval(function(){ if(!CURP||CURP.id!==QSW.pid||S.tab!==TABREAL(TAB.STORY))questWinClose(false); },300);}
function questWinClose(shut){
 var w=QSW; if(!w)return;
 QSW=null; clearInterval(w.watch);
 var h=document.getElementById('qwin'); if(h)ppLeave(h,shut);
 if(shut&&w.back&&w.back.focus&&document.contains(w.back))w.back.focus({preventScroll:true});}

/* ---------------- the picture, a pure function of the seconds ---------------- */
/* one thread's head at time t: in from the rim on a curve, then round the
   middle on its own tilted loop, the loop drawing tight */
function qsmAt(q,i,t){
 var g=q.g, n=q.n, start=.11*i, inT=QSM_T.weave-.11*(n-1)*.5;
 var a0=-2.3+i*6.283/n+.5*qsmRnd(i), dir=i%2?-1:1, R=g.rf*.4;
 var th0=a0+dir*.9, tilt=i*3.1416/n, sq=.46+.18*qsmRnd(i+5);
 var orbit=function(th,r){var x=Math.cos(th)*r, y=Math.sin(th)*r*sq; return [g.x+x*Math.cos(tilt)-y*Math.sin(tilt), g.y+x*Math.sin(tilt)+y*Math.cos(tilt)];};
 if(t<start+inT){
  var u=qsmC((t-start)/inT); u=u*u*(2-u);
  var P0=[g.x+Math.cos(a0)*g.rf*.985, g.y+Math.sin(a0)*g.rf*.985];
  var P1=[g.x+Math.cos(a0+dir*.75)*g.rf*.8, g.y+Math.sin(a0+dir*.75)*g.rf*.8];
  var P3=orbit(th0,R), A=orbit(th0-dir*.55,R), P2=[P3[0]+(A[0]-P3[0])*1.1, P3[1]+(A[1]-P3[1])*1.1], m=1-u;
  return [0,1].map(function(k){return m*m*m*P0[k]+3*m*m*u*P1[k]+3*m*u*u*P2[k]+u*u*u*P3[k];});}
 var v=t-start-inT, tight=qsmIO(qsmSeg(t,QSM_T.weave-.2,QSM_T.bloom));
 var breath=Math.sin(Math.PI*qsmSeg(t,QSM_T.breath-.12,QSM_T.bloom))*.26;
 var r=R*(1-.88*tight)*(1+breath);
 return orbit(th0+dir*(v*4.2+v*v*3.2),r);}
function qsmThreads(X,q,t){
 var live=1-qsmIO(qsmSeg(t,QSM_T.bloom-.02,QSM_T.bloom+.32));
 if(live<=0)return;
 /* they brighten as they cross and pull: the knot is the brightest thing */
 var hot=qsmIO(qsmSeg(t,QSM_T.weave,QSM_T.bloom));
 for(var i=0;i<q.n;i++){
  if(t<.11*i)continue;
  var col=QSM_HUE[i%7], N=72, pts=[], k, born=qsmSeg(t,.11*i,.11*i+.35);
  for(k=0;k<=N;k++)pts.push(qsmAt(q,i,Math.max(.11*i,t-k*(.014+.004*hot))));
  /* a soft halo, a body and a white core, each thinning toward the tail */
  [[18,.09+.06*hot,col],[7,.4+.25*hot,col],[2.2,.95,[255,250,240]]].forEach(function(l,li){
   for(k=0;k<N;k++){var f=1-k/N;
    X.strokeStyle=qsmRGB(l[2],l[1]*(li===2?f*f:f)*live*born); X.lineWidth=l[0]*(.3+.7*f);
    X.beginPath(); X.moveTo(pts[k][0],pts[k][1]); X.lineTo(pts[k+1][0],pts[k+1][1]); X.stroke();}});
  /* fine strands turning round the thread, so it reads as spun rope */
  [[1,0,9],[-1,0,9],[1,2.1,16]].forEach(function(st){
   X.strokeStyle=qsmRGB(col,(.55+.3*hot)*live*born); X.lineWidth=1; X.beginPath();
   for(var j=0;j<=52;j++){var a=pts[j], b=pts[j+1], dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy)||1, w=Math.sin(j*.42-t*9+i+st[1])*st[0]*st[2]*(1-j/52);
    var px=a[0]-dy/d*w, py=a[1]+dx/d*w; if(j)X.lineTo(px,py); else X.moveTo(px,py);}
   X.stroke();});
  var h=pts[0], R=22+12*hot, gl=X.createRadialGradient(h[0],h[1],0,h[0],h[1],R);
  gl.addColorStop(0,qsmRGB([255,252,246],.95*live*born)); gl.addColorStop(.25,qsmRGB(col,.65*live*born)); gl.addColorStop(1,qsmRGB(col,0));
  X.fillStyle=gl; X.beginPath(); X.arc(h[0],h[1],R,0,7); X.fill();}}
function qsmGlow(X,x,y,r,col,a){
 if(a<=0||r<=0)return;
 var g=X.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,qsmRGB(col,a)); g.addColorStop(.45,qsmRGB(col,a*.35)); g.addColorStop(1,qsmRGB(col,0));
 X.fillStyle=g; X.beginPath(); X.arc(x,y,r,0,7); X.fill();}
function qsmDraw(q,t){
 var X=q.cv.getContext('2d'), g=q.g, T=QSM_T, S=q.S;
 var col=q.art==='mark:mainquest'?[189,180,235]:[122,170,245];
 X.setTransform(q.dpr,0,0,q.dpr,0,0); X.clearRect(0,0,g.w,g.h); X.lineCap='round';
 var gone=qsmIO(qsmSeg(t,T.open,T.end));
 /* her circle quietens so there is one thing to look at */
 var dim=qsmIO(qsmSeg(t,0,.55))*(1-gone);
 qsmGlow(X,g.x,g.y,g.rf,[3,5,9],.92*dim);
 X.fillStyle=qsmRGB([3,5,9],.5*dim); X.beginPath(); X.arc(g.x,g.y,g.rf-2,0,7); X.fill();
 X.globalCompositeOperation='lighter';
 qsmThreads(X,q,t);
 /* the knot gathers light as it tightens */
 var knot=qsmSeg(t,T.breath,T.bloom)*(1-qsmSeg(t,T.bloom,T.bloom+.45));
 qsmGlow(X,g.x,g.y,S*.4,[255,244,224],.7*knot);
 X.globalCompositeOperation='source-over';
 /* the symbol, opening out of the knot and lit from the inside */
 var up=qsmIO(qsmSeg(t,T.bloom-.08,T.bloom+.55));
 var sx=g.x, sy=g.y, size=S*(.42+.58*up)*(1-.12*gone);
 if(up>0&&gone<1){
  var A=up*(1-gone);
  X.globalCompositeOperation='lighter';
  qsmGlow(X,sx,sy,size*.92,col,.34*A);
  X.globalCompositeOperation='source-over';
  /* the art's own sheet is square and dark: laid on as light, and faded out
     round, so only the mountain, the road and the flag show */
  var Y=q.sym.getContext('2d'), D=q.sym.width;
  Y.setTransform(1,0,0,1,0,0); Y.globalCompositeOperation='source-over'; Y.clearRect(0,0,D,D);
  BADGEART.frameFor(q.art,Y,Math.max(0,Math.min(2.2,(t-T.bloom)*2.2)));
  Y.setTransform(1,0,0,1,0,0); Y.globalCompositeOperation='destination-in';
  var m=Y.createRadialGradient(D/2,D/2,D*.4,D/2,D/2,D*.485); m.addColorStop(0,'#000'); m.addColorStop(1,'rgba(0,0,0,0)');
  Y.fillStyle=m; Y.fillRect(0,0,D,D); Y.globalCompositeOperation='source-over';
  X.save(); X.translate(sx,sy); X.globalAlpha=A; X.globalCompositeOperation='screen'; X.drawImage(q.sym,-size/2,-size/2,size,size); X.restore();
  X.globalCompositeOperation='lighter';
  qsmGlow(X,sx,sy,size*.3,[255,246,228],.32*Math.sin(Math.PI*qsmSeg(t,T.bloom-.05,T.bloom+.75))*A);
  X.globalCompositeOperation='source-over';}
 X.globalCompositeOperation='lighter';
 /* one soft ring of light, and a few fine sparks */
 var w=qsmSeg(t,T.bloom+.06,T.bloom+.9);
 if(w>0&&w<1){var wr=S*.5+(g.rf*.98-S*.5)*(1-Math.pow(1-w,3)), wa=(1-w)*(1-w);
  [[14,.06],[5,.14],[1.2,.55]].forEach(function(l){X.strokeStyle=qsmRGB([236,240,255],l[1]*wa); X.lineWidth=l[0]; X.beginPath(); X.arc(g.x,g.y,wr,0,7); X.stroke();});}
 var v=t-(T.bloom+.05);
 if(v>0&&v<1.4)for(var i=0;i<26;i++){
  var a=i/26*6.283+qsmRnd(i+3)*.5, far=S*.45+g.rf*(.1+.28*qsmRnd(i+11))*(1-Math.exp(-2.6*v)), life=.7+.7*qsmRnd(i+21), k=v/life;
  if(k>=1)continue;
  var px=g.x+Math.cos(a)*far, py=g.y+Math.sin(a)*far+14*v*v;
  qsmGlow(X,px,py,5+4*qsmRnd(i),i%3?col:[255,222,160],(1-k)*(1-k)*.85);}
 /* the quest ring, red, once round */
 var rr=qsmIO(qsmSeg(t,T.bloom+.02,T.bloom+.85)), fade=1-gone;
 if(rr>0&&fade>0){var R=g.rf-7, e=-1.5708+6.2832*Math.min(.9999,rr);
  [[10,.1],[5,.28],[2.4,.95]].forEach(function(l){X.strokeStyle=qsmRGB(QSM_RED,l[1]*fade); X.lineWidth=l[0]; X.beginPath(); X.arc(g.x,g.y,R,-1.5708,e); X.stroke();});
  if(rr<1)qsmGlow(X,g.x+Math.cos(e)*R,g.y+Math.sin(e)*R,16,[255,150,130],.9);}
 X.globalCompositeOperation='source-over';}
