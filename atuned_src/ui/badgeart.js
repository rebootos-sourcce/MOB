/* ============================================================
   BADGE PICTURES, the shared half, 25 December. A badge is five windows on
   one road: a level lights a window, and after the fifth the whole picture
   moves once. Here is the brush every picture can borrow, the list of
   pictures, and the player that puts one on the Achievements stage and in
   its tile. A picture is its own file (ui/badge_liberation.js the first) and
   answers six things: nm, level(n), landing(k, seconds), story(seconds),
   frame(ctx, W, H, state) and small(ctx, i, x, y, d, lit). The state is the
   picture's own business, so one may draw five separate windows and another
   one scene across all five: frame() is handed the whole field.
   A picture is registered by name and built the first time it is drawn, so
   fourteen of them cost nothing at start. A finished picture may also rest on
   a slow loop (loop(seconds)); that is off until the owner says yes.
   A picture that has no drawing yet keeps the glyph it had. Nothing here
   reads or writes the record; the level is handed in.
   ============================================================ */
var BADGEART=(function(){
 /* copied from the Compass board's private helpers, ui/compassboard.js */
 var TAU=Math.PI*2,g=null;
 function mixc(a,b,t){return [0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*t);});}
 function A(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+Math.max(0,Math.min(1,a)).toFixed(3)+')';}
 function cl(x,a,b){a=a===undefined?0:a;b=b===undefined?1:b;return x<a?a:x>b?b:x;}
 function bez(x1,y1,x2,y2){return function(x){x=cl(x,0,1);var u=x;for(var k=0;k<8;k++){var m=1-u,xu=3*x1*u*m*m+3*x2*u*u*m+u*u*u-x,d=3*x1*m*m+6*(x2-x1)*u*m+3*(1-x2)*u*u;if(Math.abs(d)<1e-6)break;u=cl(u-xu/d,0,1);}var n=1-u;return 3*y1*u*n*n+3*y2*u*u*n+u*u*u;};}
 var EOUT=bez(.22,1,.36,1),EMOVE=bez(.4,0,.2,1);
 function rnd(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);}
 function path(fn,w,col,cap){g.beginPath();fn();g.lineWidth=w;g.strokeStyle=col;g.lineCap=cap||'round';g.lineJoin='round';g.stroke();}
 function disc(x,y,r,fill){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=fill;g.fill();}
 function ring(x,y,r,w,col,a0,a1){g.beginPath();g.arc(x,y,r,a0||0,a1===undefined?TAU:a1);g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.stroke();}
 function glow(x,y,r,col,a){var gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,A(col,a));gr.addColorStop(.4,A(col,a*.35));gr.addColorStop(1,A(col,0));g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);}
 function track(p){var len=[0];for(var i=1;i<p.length;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
  var L=len[len.length-1];
  function idx(s){var lo=1,hi=p.length-1;while(lo<hi){var m=(lo+hi)>>1;if(len[m]<s)lo=m+1;else hi=m;}return lo;}
  function at(s){s=cl(s,0,L);var i=idx(s),d=len[i]-len[i-1]||1,t=(s-len[i-1])/d,a=p[i-1],b=p[i];return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t};}
  function sub(s0,s1){if(s1<=s0)return;var a=at(s0),b=at(s1),i=idx(s0);g.moveTo(a.x,a.y);for(;i<p.length&&len[i]<s1;i++)if(len[i]>s0)g.lineTo(p[i][0],p[i][1]);g.lineTo(b.x,b.y);}
  return {L:L,at:at,sub:sub,p:p};}

 var pics={}, later={};
 function get(id){return pics[id]||(later[id]?(pics[id]=later[id].make()):null);}
 /* THE REST LOOP'S SWITCH, off until the owner answers */
 var LOOP_ON=false, seen_=true;
 function use(x){g=x; return x;}
 var kit={mixc:mixc,A:A,cl:cl,bez:bez,EOUT:EOUT,EMOVE:EMOVE,rnd:rnd,path:path,disc:disc,ring:ring,glow:glow,track:track,use:use};
 /* a phone is drawn smaller: a frame of the story cost about 22 ms here at
    1600 wide, and a phone has a third of the pixels to show and less to
    draw them with */
 var SMALL=window.innerWidth<=600, W=SMALL?960:1600, H=SMALL?336:560, STEP=1000/30;
 /* ONE STAGE CANVAS, KEPT. The Achievements page rewrites its whole markup on
    every press, and a canvas made there would start its piece landing again
    each time a person pressed a tile. The node lives here and is moved into
    the new markup. */
 var P={key:'',canvas:null,pic:null,lv:0,from:0,t0:0,mode:'',raf:0,last:0};
 function paint(state){var x=P.canvas.getContext('2d'); P.pic.frame(x,W,H,state);}
 function still_(){return typeof rbStill==='function'&&rbStill();}
 /* what the stage shows t seconds after its show began, or null when done */
 function at(t){
  /* a frame's own timestamp can be a little before the moment the show was
     started, and a time under nought asked for piece minus one, which threw
     inside a gradient and left the stage frozen */
  t=Math.max(0,t);
  var n=P.lv-P.from, i;
  if(P.mode==='land'){
   i=Math.floor(t/P.pic.land);
   if(i<n)return P.pic.landing(P.from+i,t-i*P.pic.land);
   t-=n*P.pic.land;
   if(P.lv<5)return null;
  }
  return t<P.pic.len?P.pic.story(Math.max(0,t)):null;}
 function stop(){ if(P.raf)cancelAnimationFrame(P.raf); P.raf=0; P.mode=''; }
 /* the loop draws only while the stage can be seen: off screen or in a hidden
    tab the one timer is dropped, and coming back takes it up again */
 function kick(){ if(P.mode==='loop'&&!P.raf&&seen_&&!document.hidden)P.raf=requestAnimationFrame(tick); }
 function rest(){ stop(); paint(P.pic.level(P.lv));
  if(LOOP_ON&&P.lv>=5&&P.pic.loop&&!still_()){P.mode='loop'; P.t0=performance.now(); P.last=0; kick();}}
 function tick(now){
  P.raf=0;
  if(!P.mode)return;
  /* off the page, or the page asked for stillness since: end on the picture.
     Not rest(), which would start the loop again on a canvas nobody has */
  if(!P.canvas.isConnected||still_()){stop(); paint(P.pic.level(P.lv)); return;}
  if(P.mode==='loop'){
   if(!seen_||document.hidden)return;
   /* never more than thirty frames a second */
   if(now-P.last>=STEP-2){P.last=now; paint(P.pic.loop((now-P.t0)/1000));}
   P.raf=requestAnimationFrame(tick); return;}
  if(now-P.last>=STEP-2){
   P.last=now;
   var s=at((now-P.t0)/1000);
   if(!s){rest(); return;}
   paint(s);}
  P.raf=requestAnimationFrame(tick);}
 function play(mode){
  stop(); if(still_()){paint(P.pic.level(P.lv)); return;}
  P.mode=mode; P.t0=performance.now(); P.last=0; P.raf=requestAnimationFrame(tick);}
 /* put picture id at level lv into host. seen is the level this person has
    already watched arrive: the pieces above it land now, once */
 function stage(host,key,id,lv,seen){
  var pic=get(id); if(!pic||!host)return false;
  lv=Math.max(0,Math.min(5,lv|0)); seen=Math.max(0,Math.min(lv,seen|0));
  if(!P.canvas){
   P.canvas=document.createElement('canvas'); P.canvas.width=W; P.canvas.height=H;
   P.canvas.className='bdg-c';
   /* a press ends what is playing; on a finished picture at rest it replays */
   P.canvas.onclick=function(){
    if(P.mode&&P.mode!=='loop'){rest(); return;}
    if(P.lv>=5){
     if(P.canvas.parentNode)P.canvas.parentNode.classList.add('bdg-open');
     play('story');}};
   if(window.IntersectionObserver)new IntersectionObserver(function(es){seen_=es[es.length-1].isIntersecting; kick();}).observe(P.canvas);
   document.addEventListener('visibilitychange',kick);
  }
  host.appendChild(P.canvas);
  if(P.key!==key+':'+id+':'+lv){
   P.key=key+':'+id+':'+lv; P.pic=pic; P.lv=lv; P.from=seen;
   if(seen<lv&&!still_()){paint(pic.level(seen)); play('land');}
   else rest();}
  return true;}
 /* one window at tile size: the newest earned, else the first, dim */
 function tile(c,id,lv){
  var pic=get(id); if(!pic||!c)return;
  var r=Math.min(3,window.devicePixelRatio||1), d=+c.getAttribute('data-d')||52, x;
  c.width=c.height=Math.round(d*r); x=c.getContext('2d'); x.setTransform(r,0,0,r,0,0);
  lv=Math.max(0,Math.min(5,lv|0));
  pic.small(x,lv?lv-1:0,d/2,d/2,d-4,lv?'lit':'next');}
 function names(){return Object.keys(later).concat(Object.keys(pics).filter(function(k){return !later[k];}));}
 return {kit:kit, add:function(id,p){pics[id]=p;}, lazy:function(id,nm,make){later[id]={nm:nm,make:make};},
  has:function(id){return !!(pics[id]||later[id]);},
  name:function(id){return (pics[id]||later[id]||{}).nm||'';}, ids:names,
  built:function(){return Object.keys(pics);},
  loop:function(v){if(v!==undefined){LOOP_ON=!!v; if(P.pic)rest();} return LOOP_ON;},
  stage:stage, tile:tile, mode:function(){return P.mode;}, end:rest,
  /* what the gates read: the state, and one story frame at t seconds */
  frameFor:function(id,x,t){var p=get(id); p.frame(x,W,H,p.story(t));},
  state:function(){return {key:P.key,mode:P.mode,lv:P.lv,from:P.from,timer:!!P.raf};}};
})();
