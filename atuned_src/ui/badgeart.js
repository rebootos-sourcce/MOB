/* ============================================================
   BADGE PICTURES, the shared half, 25 December. A badge is five windows on
   one road: a level lights a window, and after the fifth the whole picture
   moves once. Here is the brush every picture can borrow, the list of
   pictures, and the player that draws the banners on the Achievements page
   and moves one at a time. A picture is its own file (ui/badge_liberation.js the first) and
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
 var LOOP_ON=false;
 function use(x){g=x; return x;}
 var kit={mixc:mixc,A:A,cl:cl,bez:bez,EOUT:EOUT,EMOVE:EMOVE,rnd:rnd,path:path,disc:disc,ring:ring,glow:glow,track:track,use:use};
 /* a phone is drawn smaller: a frame of the story cost about 22 ms here at
    1600 wide, and a phone has a third of the pixels to show and less to
    draw them with */
 var SMALL=window.innerWidth<=600, W=SMALL?960:1600, H=SMALL?336:560, STEP=1000/30;
 /* ONE CANVAS PER BANNER, KEPT, AND ONE THING MOVING. The Achievements page
    rewrites its whole markup on every press, and a canvas made there would be
    drawn again each time and would drop a story in the middle. The nodes live
    here and are moved into the new markup. A banner at rest is a still, drawn
    once when it first comes near the screen; one player moves one of them. */
 var C={}, P={e:null,t0:0,mode:'',raf:0,last:0};
 /* at the canvas's own size: the card is square, and painting it at a
    banner's 1600 showed one corner of the picture, blown up */
 function paint(e,state){e.pic.frame(e.canvas.getContext('2d'),e.canvas.width,e.canvas.height,state);}
 function still_(){return typeof rbStill==='function'&&rbStill();}
 function still(e){paint(e,e.pic.level(e.lv)); e.drawn=true;}
 /* what the banner shows t seconds after its show began, or null when done */
 function at(e,t){
  /* a frame's own timestamp can be a little before the moment the show was
     started, and a time under nought asked for piece minus one, which threw
     inside a gradient and left the picture frozen */
  t=Math.max(0,t);
  var n=e.lv-e.from, i;
  if(P.mode==='land'){
   i=Math.floor(t/e.pic.land);
   if(i<n)return e.pic.landing(e.from+i,t-i*e.pic.land);
   t-=n*e.pic.land;
   if(e.lv<5)return null;
  }
  return t<e.pic.len?e.pic.story(Math.max(0,t)):null;}
 function stop(){
  if(P.raf)cancelAnimationFrame(P.raf); P.raf=0;
  /* cut off or finished, a landing has been shown: it does not queue again */
  if(P.mode==='land'&&P.e)P.e.from=P.e.lv;
  P.mode='';}
 /* the loop draws only while its banner can be seen: off screen or in a
    hidden tab the one timer is dropped, and coming back takes it up again */
 function kick(){ if(P.mode==='loop'&&!P.raf&&P.e.vis&&!document.hidden)P.raf=requestAnimationFrame(tick); }
 function rest(){
  stop(); var e=P.e; if(!e)return; still(e);
  if(LOOP_ON&&e.lv>=5&&e.pic.loop&&!still_()){P.mode='loop'; P.t0=performance.now(); P.last=0; kick();}}
 /* a level earned by a press lands once, when its banner is first seen and
    nothing else is moving */
 function next(){
  if(P.mode&&P.mode!=='loop')return;
  for(var k in C){var e=C[k]; if(e.vis&&e.from<e.lv&&e.canvas.isConnected){run(e,'land'); return;}}}
 function tick(now){
  P.raf=0;
  var e=P.e; if(!P.mode||!e)return;
  /* off the page, or the page asked for stillness since: end on the picture.
     Not rest(), which would start the loop again */
  if(!e.canvas.isConnected||still_()){stop(); still(e); return;}
  if(P.mode==='loop'){
   if(!e.vis||document.hidden)return;
   /* never more than thirty frames a second */
   if(now-P.last>=STEP-2){P.last=now; paint(e,e.pic.loop((now-P.t0)/1000));}
   P.raf=requestAnimationFrame(tick); return;}
  if(now-P.last>=STEP-2){
   P.last=now;
   var s=at(e,(now-P.t0)/1000);
   if(!s){rest(); next(); return;}
   if(e.vis)paint(e,s);}
  P.raf=requestAnimationFrame(tick);}
 function run(e,mode){
  if(P.e&&P.e!==e){stop(); still(P.e);} else stop();
  P.e=e; if(still_()){e.from=e.lv; still(e); return;}
  if(mode==='land')paint(e,e.pic.level(e.from));
  P.mode=mode; P.t0=performance.now(); P.last=0; P.raf=requestAnimationFrame(tick);}
 function seenNow(e,v){
  e.vis=v; if(!v)return;
  if(!e.drawn){ if(e.from<e.lv&&!still_()){paint(e,e.pic.level(e.from)); e.drawn=true;} else {e.from=e.lv; still(e);} }
  if(e.want){e.want=false; run(e,'story'); return;}
  kick(); next();}
 var IO=null;
 function watch(e){
  if(!window.IntersectionObserver){seenNow(e,true); return;}
  if(!IO){
   IO=new IntersectionObserver(function(es){es.forEach(function(x){var e=x.target._bdg; if(e&&C[e.id]===e)seenNow(e,x.isIntersecting);});},{rootMargin:'120px'});
   document.addEventListener('visibilitychange',kick);}
  IO.observe(e.canvas);}
 /* put the picture id into host under the name slot: a banner is its own
    slot, and the card has one. seen is the level this person has already
    watched arrive: the pieces above it land once */
 function put(host,slot,id,key,lv,seen,w,h,cls){
  var pic=get(id); if(!pic||!host)return false;
  var e=C[slot];
  if(!e||e.key!==key){
   if(e){ if(IO)IO.unobserve(e.canvas); if(P.e===e){stop(); P.e=null;} }
   var c=document.createElement('canvas'); c.width=w; c.height=h; c.className=cls;
   c.setAttribute('data-badge',id); c.setAttribute('data-lv',lv);
   e=C[slot]={id:slot,key:key,canvas:c,pic:pic,lv:lv,from:seen,vis:false,drawn:false};
   c._bdg=e; host.appendChild(c); watch(e);}
  else host.appendChild(e.canvas);
  return true;}
 function banner(host,key,id,lv,seen){
  lv=Math.max(0,Math.min(5,lv|0)); seen=Math.max(0,Math.min(lv,seen|0));
  return put(host,id,id,key+':'+lv,lv,seen,W,H,'bdg-c');}
 /* a single in the opened card, full size. flags: which of the seven seals */
 function card(host,key,id,earned,flags){
  var pic=get(id); if(!pic||!pic.single)return false;
  pic.c=flags||null;
  var lv=earned?5:0;
  return put(host,'card',id,key+':'+lv+':'+String(flags||''),lv,lv,640,640,'bdg-card');}
 /* a finished banner's story, in place; whatever was moving rests first */
 function play(id){var e=C[id]; if(!e||e.lv<5)return false;
  /* on a phone the card is far below the page: its turn waits to be seen
     rather than playing to nobody */
  if(e.id==='card'&&!e.vis){e.want=true; return true;}
  run(e,'story'); return true;}
 function end(){ if(P.e&&P.mode&&P.mode!=='loop'){rest(); next();} }
 /* one window at tile size: the newest earned, else the first, dim */
 function tile(c,id,lv,state,flags){
  var pic=get(id); if(!pic||!c)return;
  var r=Math.min(3,window.devicePixelRatio||1), d=+c.getAttribute('data-d')||52, x;
  c.width=c.height=Math.round(d*r); x=c.getContext('2d'); x.setTransform(r,0,0,r,0,0);
  if(pic.single){pic.c=flags||null; pic.small(x,d/2,d/2,d-4,state||'later'); return;}
  lv=Math.max(0,Math.min(5,lv|0));
  pic.small(x,lv?lv-1:0,d/2,d/2,d-4,lv?'lit':'next');}
 function names(){return Object.keys(later).concat(Object.keys(pics).filter(function(k){return !later[k];}));}
 return {kit:kit, add:function(id,p){pics[id]=p;}, lazy:function(id,nm,make){later[id]={nm:nm,make:make};},
  has:function(id){return !!(pics[id]||later[id]);},
  name:function(id){return (pics[id]||later[id]||{}).nm||'';}, ids:names,
  built:function(){return Object.keys(pics);},
  loop:function(v){if(v!==undefined){LOOP_ON=!!v;
     if(!P.e)for(var k in C)if(C[k].vis&&C[k].lv>=5){P.e=C[k]; break;}
     rest();} return LOOP_ON;},
  banner:banner, card:card, play:play, tile:tile, mode:function(){return P.mode;}, end:end,
  /* a story only: a press on a banner whose new piece is still landing must
     open its card, not merely cut the landing */
  playing:function(){return P.mode==='story'?P.e.id:'';},
  /* what the gates read: the player, one banner, and one story frame */
  state:function(){return {on:P.e?P.e.id:'',mode:P.mode,timer:!!P.raf};},
  one:function(id){var e=C[id]; return e?{lv:e.lv,from:e.from,vis:e.vis,drawn:e.drawn}:null;},
  frameFor:function(id,x,t){var p=get(id); p.frame(x,x.canvas.width,x.canvas.height,p.story(t));}};
})();
