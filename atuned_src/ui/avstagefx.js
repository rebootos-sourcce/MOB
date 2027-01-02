/* ============================================================
   THE AVATAR STAGE'S DOOR. AVSF puts the center's host in the stage while the
   Avatar page is up and takes it away when it isn't. envStagePaint
   (ui/envfx.js) calls AVSF.paint, and every paint and resize already goes
   through that. What is drawn is AVC's (ui/avcenter.js); when it runs, and
   the ease after a release, are AVX's, below.

   Until 1 January 2027 this file drew the field itself: contour bands behind
   the figure (rules 326, 327), then flat wire (26 December). He replaced both
   with the page in docs/avatar_2027, where the auric field is one soft coat in
   the strongest point's color with the torus in front of him.

   THE HOST, #avfig, holds the two canvases, a button over each of the seven
   points, and the arcs that join points holding the same feeling.
   ============================================================ */
var AVSF=(function(){
 var K={host:null,last:null};
 function stage(){return document.getElementById('stage');}
 function on(){return typeof S!=='undefined'&&typeof TAB!=='undefined'&&S.tab===TAB.INTAKE&&document.body.classList.contains('avrender');}
 function off(){
  if(K.host&&K.host.parentNode)K.host.parentNode.removeChild(K.host);
  K.last=null; AVX.stop();}
 function host(st){
  if(!K.host){
   var el=K.host=document.createElement('div'); el.id='avfig'; el.className='avf';
   el.innerHTML='<div class="avf-lnk" aria-hidden="true"></div><div class="avf-hit"></div><div class="avf-bal"></div>';
   el.addEventListener('click',function(e){var p=e.target&&e.target.closest&&e.target.closest('[data-avpt]'); if(p)avPickSeat(p.getAttribute('data-avpt'));
    var f=e.target&&e.target.closest&&e.target.closest('[data-avfld]'); if(f)avmFieldOpen(f.getAttribute('data-avfld'));});
   AVC.mount(el);}
  if(K.host.parentNode!==st){var iq=document.getElementById('iq'); st.insertBefore(K.host,iq&&iq.parentNode===st?iq:st.firstChild);}
  return K.host;}
 /* one button a point, as tall as half way to its neighbours, so the spine has no dead gap. Where the points stand closer
    than a finger, each box sits on its own point and stops short of the next one's, so every point takes its own press */
 function hits(el){
  var h='',k,Y=AVC.SY,a,b,q;
  for(k=6;k>=0;k--){a=k===6?AVC.TOP-30:(Y[k]+Y[k+1])/2;b=k?(Y[k]+Y[k-1])/2:Y[0]+40;q=AVC.where(k);
   /* a finger's 44, held on the point where two of them stand closer than that */
   if(b-a<44.2/q.cz){var near=Math.min(k<6?Y[k]-Y[k+1]:1e9,k?Y[k-1]-Y[k]:1e9),half=Math.min(22.1,near*q.cz-1)/q.cz;a=Y[k]-half;b=Y[k]+half;}
   h+='<button type="button" class="avf-pt" data-avpt="'+AV_OF[BANDS[k]].k+'" data-avseat="'+esc(BANDS[k])+'" aria-pressed="'+(AVC.pick===k)+'" aria-label="'+esc(AV_OF[BANDS[k]].nm)+'" style="left:'+(q.x-60*q.cz).toFixed(1)+'px;top:'+(q.oy+a*q.cz).toFixed(1)+'px;width:'+(120*q.cz).toFixed(1)+'px;height:'+((b-a)*q.cz).toFixed(1)+'px"></button>';}
  /* the field's four, above the crown and below the root (AVM_FLD, ui/avmenu.js) */
  AVC.FLD.forEach(function(f){q=AVC.where(0);
   h+='<button type="button" class="avf-pt avf-fld" data-avfld="'+esc(f.nm)+'" aria-pressed="'+(AV.fld===f.nm)+'" aria-label="'+esc(charAddrName(f.nm))+'" style="left:'+(q.x-60*q.cz).toFixed(1)+'px;top:'+(q.oy+(f.y-11)*q.cz).toFixed(1)+'px;width:'+(120*q.cz).toFixed(1)+'px;height:'+(22*q.cz).toFixed(1)+'px"></button>';});
  var box=el.querySelector('.avf-hit'); if(box.innerHTML!==h)box.innerHTML=h;}
 /* AN ARC FROM THE PICKED POINT TO EACH POINT HOLDING THE SAME FEELING, on the Releasing side: where it goes when it is
    set off. The feeling is the one the button names, and where that is not what the point holds most there is no arc (avInsFigure, ui/avinsight.js) */
 function arcs(el,r){
  var k=AVC.pick,box=el.querySelector('.avf-lnk'),h='',o=k<0||avmMode()!=='avatar'||AV.subav?null:avInsFigure(avState()),f=o&&o.f;
  if(f){
   var q=AVC.where(k),cz=q.cz,ox=q.ox,oy=q.oy,C=AVC.CX,p='',pill='',J=[0,1,2,3,4,5,6].filter(function(j){return j!==k&&avmFeel(BANDS[j],r)===f;}),far=Math.max.apply(null,J.map(function(j){return Math.abs(j-k);}));
   J.forEach(function(j){
    var d=Math.abs(j-k),bx=C+64+34*d,a=AVC.SY[j],b=AVC.SY[k];
    p+='<path d="M'+(C+34)+' '+a+'C'+(bx+34)+' '+a+' '+(bx+34)+' '+b+' '+(C+34)+' '+b+'"/><circle cx="'+(C+34)+'" cy="'+a+'" r="3.5" fill="#CFC8F2" stroke="none"/>';
    if(d===far&&!pill)pill='<span style="left:'+(ox+(C+30+.75*(bx-C))*cz+38).toFixed(1)+'px;top:'+(oy+(a+b)/2*cz).toFixed(1)+'px">'+avmFeelIc(f,20,2.2)+esc(o.w)+'</span>';});
   if(p)h='<svg style="left:'+ox.toFixed(1)+'px;top:'+oy.toFixed(1)+'px" width="'+(1100*cz).toFixed(1)+'" height="'+(944*cz).toFixed(1)+'" viewBox="0 0 1100 944" fill="none" stroke="#CFC8F2" stroke-width="'+Math.max(2.2,1.4/cz).toFixed(2)+'">'+p+'</svg>'+pill;}
  /* on a phone Insight is two screens down, so a pressed point says its name and its number where it was pressed: on the
     left of him, where no arc goes */
  var nm=innerWidth<=900&&k>=0&&avmMode()==='avatar'&&!AV.subav;
  if(nm){var w=AVC.where(k), s=r.unread?null:r.seats[k], x=Math.max(w.x-64,0);
   h+='<svg style="left:0;top:0" width="100%" height="100%" stroke="rgba(255,255,255,.55)" stroke-width="1"><path d="M'+x.toFixed(1)+' '+w.y.toFixed(1)+'H'+(w.x-18*w.cz-6).toFixed(1)+'"/></svg><span class="avf-nm" style="right:calc(100% - '+x.toFixed(1)+'px);top:'+w.y.toFixed(1)+'px">'+esc(AV_OF[BANDS[k]].nm)+(s?'<b>'+avmPct(avmUp()?s.ig:s.weight)+'</b>':'')+'</span>';}
  if(box._h!==h){box._h=h; box.innerHTML=h;
   var tg=box.querySelector('.avf-nm'); if(tg&&tg.offsetLeft<6)tg.style.right=(parseFloat(getComputedStyle(tg).right)-(6-tg.offsetLeft))+'px';}}
 /* balance()'s two means as shares of their sum, the way the Balance bar works them out (ui/component.js): masculine's is
    rounded and feminine is the rest, so the two always add to 100. Null while nobody has read them */
 function share(r){var b=balance(),t=b.outMean+b.inMean;return r.unread||!b.read||!t?null:Math.round(b.outMean/t*100);}
 /* one small figure each side at the foot of the field */
 function feet(el,m){
  var box=el.querySelector('.avf-bal'),h=m==null?'':'<span data-avbal="m"><b>'+m+'%</b> Masculine</span><span data-avbal="f">Feminine <b>'+(100-m)+'%</b></span>';
  if(box._h!==h){box._h=h; box.innerHTML=h;}}
 function paint(r){
  var st=stage(); r=r||computeSeen();
  if(!st||!on()){off();AVX.note(r);return;}
  var el=host(st); if(!AVC.size())return;
  var m=share(r);
  AVC.look(avLook()); AVC.sides(m);
  AVX.sync(el,r);
  hits(el); arcs(el,r); feet(el,m);
  K.last={pick:AVC.pick};}
 return {paint:paint,off:off,get host(){return K.host;},get canvas(){return K.host&&K.host.querySelector('#avsf');},get last(){return K.last;}};
})();

/* ============================================================
   THE CENTER'S READING AND ITS CLOCK. AVX turns the page's own reading into
   the numbers AVC draws (every one of them the engine's), runs the one frame
   loop, and owns the ease after a release.

   AFTER A RELEASE THE PICTURE EASES, 25 December. The figure is the one thing a
   release changes that a person can watch, and it used to be swapped between two
   frames. note() keeps the reading last seen outside a release, on any page. The
   first Avatar drawing after a receipt newer than that holds the old picture for
   400 ms, then carries the old numbers to the new ones over 1.2 s: the released
   seats first, their neighbours 60 ms apart. The numbers are eased and the scene
   draws them, so every frame is a real field and never two pictures crossed.
   Once a release; any press or key ends it. While the release is open the scene
   behind it keeps the old reading. A slider, a profile, a resize or a layer is a
   cut as before, and under reduced motion or Quiet so is this.
   ============================================================ */
var AVX=(function(){
 var K={el:null,raf:0,wait:0,t:0,last:0,on:false,still:false,P:null,key:'',pid:null,ms:0,seen:null,was:null,ez:null,cov:null,drawn:''};
 var EZ_HOLD=.4, EZ_DUR=1.2, EZ_STEP=.06;
 var clampf=function(v,a,b){return v<a?a:v>b?b:v;}, lerp=function(a,b,t){return a+(b-a)*t;};
 /* ---------- everything real. Null when nobody has read this person ---------- */
 function profile(r){
  var rd=null; try{rd=stageRead(r);}catch(e){}
  if(!rd)return null;
  var w=r.seats.map(function(s){return +s.weight||0;}),ig=r.seats.map(function(s){return s.ig==null?0:+s.ig;}),C=charSeatState(w,ig,clampf((+r.CQ||0)/100,0,1));
  return {aura:rd.aura,torus:rd.torus,vit:clampf(+r.X||0,0,1),cq:clampf((+r.CQ||0)/100,0,1),w:w,ig:ig,sh:C.sh.slice(),lk:C.lk.slice(),
   pass:r.seats.map(function(s){return s.pass==null?1:clampf(+s.pass,0,1);})};}
 /* the same numbers in the row AVC reads */
 function row(P){
  if(!P)return null;
  var v=new Float64Array(AVC.LEN),F=AVC.F,L=AVC.L1,T=P.torus,k;
  for(k=0;k<7;k++){v[F.w+k]=P.w[k];v[F.ig+k]=P.ig[k];v[F.sh+k]=P.sh[k];v[F.g+k]=T.g[k];v[F.s+k]=T.s[k];v[F.tl+k]=T.tl[k];v[F.pass+k]=P.pass[k];v[F.lk+k]=P.lk[k];v[F.aw+k]=P.aura.weights[k];}
  v[L.G]=T.G;v[L.V]=T.V;v[L.turb]=T.turb;v[L.reach]=T.reachEff;v[L.bar]=T.bar[0];v[L.level]=P.aura.level;v[L.share]=P.aura.share;v[L.cq]=P.cq;v[L.rel]=AVC.goal?AVC.goal[L.rel]:0;
  return v;}

 /* ---------- the ease after a release ---------- */
 /* --ease-move, (.4,0,.2,1), by bisection on x */
 function easeMove(x){if(x<=0)return 0;if(x>=1)return 1;var a=0,b=1,t=.5,i;
  for(i=0;i<18;i++){t=(a+b)/2;var u=1-t;if(3*u*u*t*.4+3*u*t*t*.2+t*t*t<x)a=t;else b=t;}
  return 3*(1-t)*t*t+t*t*t;}
 function covered(){return (typeof RUN!=='undefined'&&!!RUN.open)||document.body.classList.contains('rel-on');}
 function dataKey(r){return [(+r.X||0).toFixed(4),(+r.CQ||0).toFixed(4)].concat((r.seats||[]).map(function(s){return (+s.weight||0).toFixed(5)+'/'+(s.ig==null?'':(+s.ig).toFixed(4));})).join('|');}
 function pidNow(){return typeof CURP!=='undefined'&&CURP&&CURP.id||'';}
 /* the reading last seen, and the one before it when a release moved it */
 function note(r){
  if(!r||r.unread||!r.seats||covered())return;
  var pid=pidNow(), k=dataKey(r), o=K.seen, now=Date.now();
  if(!o||o.pid!==pid){K.was=null;K.seen={pid:pid,k:k,r:r,at:now};return;}
  if(o.k===k){o.at=now;return;}
  var rc=(typeof rcptOf==='function'?rcptOf(pid,false):[]).filter(function(x){return Date.parse(x.t)>=o.at;}).pop();
  if(rc)K.was={r:K.was?K.was.r:o.r,addr:rc.addr||[],k:k};else if(K.was)K.was.k=k;
  K.seen={pid:pid,k:k,r:r,at:now};}
 function easeFrom(was,to){
  var a=profile(was.r);if(!a||!to)return null;
  var seats=[],k;was.addr.forEach(function(i){var n=BY[i],q=n?BANDS.indexOf(n.b):-1;if(q>=0&&seats.indexOf(q)<0)seats.push(q);});
  var d=[];for(k=0;k<7;k++)d[k]=seats.length?Math.min.apply(null,seats.map(function(q){return Math.abs(q-k);})):0;
  return {a:a,b:to,d:d,far:Math.max.apply(null,d)*EZ_STEP,t:0,seats:seats};}
 /* the numbers part way: a seat's own on its own clock, the whole field's on the long one */
 function mixP(E,x){
  var A=E.a,B=E.b,P={},g=easeMove(x/EZ_DUR),q=E.d.map(function(d){return easeMove((x-d*EZ_STEP)/(EZ_DUR-E.far));}),k;
  function arr(u,v){return v.map(function(z,i){return lerp(+u[i]||0,+z||0,q[i]);});}
  for(k in B)P[k]=B[k];
  ['w','ig','sh','lk','pass'].forEach(function(n){P[n]=arr(A[n],B[n]);});
  P.aura=Object.assign({},B.aura,{weights:arr(A.aura.weights,B.aura.weights),level:lerp(A.aura.level,B.aura.level,g),share:lerp(A.aura.share,B.aura.share,g)});
  P.torus=Object.assign({},B.torus);['s','bar','tl','pull','g'].forEach(function(n){P.torus[n]=arr(A.torus[n],B.torus[n]);});
  ['G','V','turb','reachEff'].forEach(function(n){P.torus[n]=lerp(A.torus[n],B.torus[n],g);});
  P.vit=lerp(A.vit,B.vit,g);P.cq=lerp(A.cq,B.cq,g);P.q=q;return P;}
 /* new numbers on the standing scene. Every light keeps its place on its line, so nothing jumps */
 function applyP(P,hard){K.P=P;AVC.set(row(P),hard);}
 function easeStep(dt){var E=K.ez;if(!E)return;E.t+=dt;var x=E.t-EZ_HOLD;if(x<=0)return;if(x>=EZ_DUR)return easeEnd();applyP(mixP(E,x));}
 function easeEnd(){var E=K.ez;if(!E)return;K.ez=null;applyP(E.b);}
 ['pointerdown','keydown'].forEach(function(n){document.addEventListener(n,easeEnd,{capture:true,passive:true});});

 /* ---------- the loop ---------- */
 function stop(){if(K.raf)cancelAnimationFrame(K.raf);clearTimeout(K.wait);K.raf=K.wait=0;K.on=false;K.key='';K.cov=null;K.drawn='';K.ez=null;}
 function live(){return K.on&&K.el&&K.el.isConnected&&K.el.getClientRects().length;}
 function draw(dt){var t0=performance.now();AVC.frame(dt);K.ms=performance.now()-t0;return K.ms;}
 function frame(ts){
  K.raf=0;if(!live()||K.still)return;
  var raw=K.last?ts-K.last:0,dt=clampf(raw/1000,0,.05);K.last=ts;
  /* behind an open release nothing is drawn, 25 December: one frame for a picture not drawn yet, then a look four
     times a second for the release having closed, so every way of closing it brings the scene back */
  if(covered()){
   if(K.cov!==K.key){K.cov=K.key;draw(0);}
   K.last=0;K.wait=setTimeout(function(){K.wait=0;if(!K.raf&&live())K.raf=requestAnimationFrame(frame);},250);return;}
  K.cov=null;if(raw)AVC.govern(raw);
  easeStep(clampf(raw/1000,0,.25));K.t+=dt;draw(dt);
  K.raf=requestAnimationFrame(frame);}
 /* the gate's hand on the clock: n seconds of scene, deterministic, nothing waits on a frame */
 function step(dt){if(!K.on)return 0;easeStep(dt);K.t+=dt;if(K.still){AVC.still();return K.ms;}return draw(dt);}
 function sync(el,r){
  K.el=el;K.on=true;
  var still=(typeof rbStill==='function')&&rbStill(),pid=pidNow();
  /* behind an open release the scene keeps the reading the person came in with */
  if(covered()&&K.seen&&K.seen.pid===pid&&!r.unread&&dataKey(r)!==K.seen.k)r=K.seen.r;
  note(r);
  var was=K.was;if(!covered())K.was=null;
  var key=pid+'|'+(r.unread?'none':dataKey(r)),P;
  if(key!==K.key||!AVC.goal){
   P=profile(r);
   var E=!still&&!covered()&&was&&P&&was.k===dataKey(r)?easeFrom(was,P):null;
   K.key=key;K.pid=pid;K.ez=E;
   if(E){K.eased=(K.eased||0)+1;applyP(E.a,true);}else applyP(P,true);}
  var lk=key+'|'+AVC.bal+'|'+AVC.lay.join()+AVC.pick+AV.fld+'|'+(AVC.goal?AVC.goal[AVC.L1.rel]:0)+'|'+el.clientWidth+'x'+el.clientHeight;
  K.still=still;
  if(still){if(K.drawn!==lk){AVC.still();K.drawn=lk;}return;}
  K.drawn='';
  if(!K.raf&&!K.wait){K.last=0;K.raf=requestAnimationFrame(frame);}}
 return {sync:sync,stop:stop,step:step,note:note,
  get ms(){return K.ms;},get running(){return !!K.raf;},get still(){return K.still;},get t(){return K.t;},get P(){return K.P;},
  get flow(){return {n:K.still||!K.P?0:AVC.comets.length,f:AVC.comets,V:K.P?K.P.torus.V:0,speed:K.still||!K.P?0:pulseSpeed(clampf(K.P.torus.V,0,1))};},
  get ease(){return K.ez?{t:K.ez.t,seats:K.ez.seats.slice(),d:K.ez.d.slice(),q:K.P.q||null}:null;},get eased(){return K.eased||0;},
  EZ:{hold:EZ_HOLD,dur:EZ_DUR,step:EZ_STEP}};
})();
