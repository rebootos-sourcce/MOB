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
   fourteen of them cost nothing at start. A finished one takes one turn when
   it is first seen and then holds still, unless a mouse or the keyboard is on
   it (26 December).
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
 function use(x){g=x; return x;}
 var kit={mixc:mixc,A:A,cl:cl,bez:bez,EOUT:EOUT,EMOVE:EMOVE,rnd:rnd,path:path,disc:disc,ring:ring,glow:glow,track:track,use:use};
 /* a phone is drawn smaller: a frame of the story cost about 22 ms here at
    1600 wide, and a phone has a third of the pixels to show and less to
    draw them with */
 var SMALL=window.innerWidth<=600, W=SMALL?960:1600, H=SMALL?336:560, STEP=1000/30;
 /* ONE CANVAS PER BADGE, KEPT. The Achievements page rewrites its whole
    markup on every press, and a canvas made there would be drawn again each
    time and would drop a story in the middle. The nodes live here and are
    moved into the new markup.

    A FINISHED BADGE PLAYS ONCE AND FREEZES, 26 December: "Plays once and
    freezes unless a person's mouse is over it." Under the mouse or the
    keyboard it plays again and again, and when they leave it runs on to its
    finished picture. Only one thing on screen ever moved before, so fourteen
    finished banners never showed their pictures move unless pressed. Now
    each has its own clock and one frame loop draws whoever is due, stopping
    when the frame's time is spent, so a full page slows the drawing and not
    the person. */
 var C={}, L=[], raf=0, pressed='', turn=0, lastStart=0;
 var FADE=.4, TILE_LEN=1.4, GAP=160, SPEND=9;
 /* how many may start by themselves at once: a banner frame is far dearer
    than a small one */
 var CAP={big:1, tile:4}, prev=0, hold=0, drew=false;
 function still_(){return typeof rbStill==='function'&&rbStill();}
 /* at the canvas's own size: the card is square, and painting it at a
    banner's 1600 showed one corner of the picture, blown up */
 function paint(e,state){
  var x=e.canvas.getContext('2d'), k=e.canvas.width/e.w;
  x.setTransform(k,0,0,k,0,0); e.pic.frame(x,e.w,e.h,state); x.setTransform(1,0,0,1,0,0);
  /* the five windows where they stand still. While the story opens one out
     to the whole field there is no window to colour */
  var v=state&&state.v;
  if(v&&v.p&&!(state.f&&!state.rims)&&!e.pic.single){var u=(e.w-48)/34*k, id=e.canvas.getAttribute('data-badge');
   for(var i=0;i<5;i++)tone(x,id,i,24*k+[3,10,17,24,31][i]*u,e.h/2*k,3*u,v.p[i]>.5);}}
 function size(c,w,h){if(c.width!==w||c.height!==h){c.width=w; c.height=h;}}
 /* A MOVING BANNER IS DRAWN AT THE SIZE IT IS SHOWN. It is kept at 1600 and
    shown at about 330, and with 85 finished on a slowed machine the frames
    took 130 ms. The same composition, fewer dots; the still is full size */
 function playSize(e){
  if(e.tile||e.pic.single)return;
  var w=Math.min(e.w,Math.max(480,Math.round((e.canvas.clientWidth||e.w)*Math.min(2,window.devicePixelRatio||1))));
  size(e.canvas,w,Math.round(w*e.h/e.w));}
 function done_(e){return e.lv>=5;}
 /* one window at tile size: the newest earned, else the first, dim */
 function drawTile(c,pic,d,lv,state,flags){
  var id=c.getAttribute('data-badge');
  var r=Math.min(3,window.devicePixelRatio||1), x;
  c.width=c.height=Math.round(d*r); x=c.getContext('2d'); x.setTransform(r,0,0,r,0,0);
  if(pic.single){pic.c=flags||null; pic.small(x,d/2,d/2,d,state||'later'); return;}
  lv=Math.max(0,Math.min(5,lv|0));
  var lit=!(state==='later'||!lv);
  pic.small(x,lv?lv-1:0,d/2,d/2,d,lit?'lit':state==='later'?'later':'next');
  tone(x,id,lv?lv-1:0,c.width/2,c.height/2,c.width/2,lit);}
 function still(e){
  if(!e.tile)size(e.canvas,e.w,e.h);
  if(e.tile)drawTile(e.canvas,e.pic,e.d,e.lv,e.st,e.flags); else paint(e,e.pic.level(e.lv));
  e.drawn=true;}
 function copy(src){var c=document.createElement('canvas'); c.width=src.width; c.height=src.height; c.getContext('2d').drawImage(src,0,0); return c;}
 /* what a banner shows t seconds after its show began, or null when done */
 function at(e,t){
  if(e.mode==='land'){
   var n=e.lv-e.from, i=Math.floor(t/e.pic.land);
   if(i<n)return e.pic.landing(e.from+i,t-i*e.pic.land);
   t-=n*e.pic.land;
   if(e.lv<5)return null;
  }
  return t<e.pic.len?e.pic.story(t):null;}
 /* CHANGE, NOT FIVE OF ONE COLOUR, 1 January 2027, owner ruling: "how do we
    show visually that there's a progression". Level 1 to 5 runs from the
    seat's raw dim colour to warm gold, and the light in the window grows. One
    table by seat; the Compass and the Achievements page both come through
    tone(), so a level looks the same on both. The drawing is not touched: its
    own lines are read back for their brightness and given the level's colour,
    and what was white stays white */
 var GOLD=[255,212,96];
 var RAMP={'Root':[[196,40,44],[232,70,44],[255,112,40],[255,158,46],GOLD],
  'Sacral':[[170,84,30],[210,106,28],[244,132,34],[255,170,66],GOLD],
  'Solar':[[140,108,22],[176,140,22],[212,174,28],[244,204,58],GOLD],
  'Heart':[[44,112,92],[40,150,112],[62,196,140],[134,226,150],[255,222,128]],
  'Throat':[[40,92,128],[40,128,172],[62,172,218],[140,212,232],[255,226,150]],
  '3rd Eye':[[64,82,164],[80,108,206],[108,140,238],[164,190,255],GOLD],
  'Crown':[[104,62,150],[134,80,190],[170,112,232],[208,164,250],GOLD]};
 var LIGHT=[.04,.16,.3,.46,.72];
 function ramp(id){var m=/^ch:st:(\w+)$/.exec(id||''); return m?RAMP[compassTurnOf(m[1])]||null:null;}
 /* one window of a canvas, in its own pixels: centre, radius, level index */
 function tone(x,id,i,cx,cy,r,lit){
  var R=ramp(id); if(!R||r<2)return;
  var col=R[i], k=lit?LIGHT[i]:0, x0=Math.max(0,Math.floor(cx-r)), y0=Math.max(0,Math.floor(cy-r)),
      w=Math.min(x.canvas.width,Math.ceil(cx+r))-x0, h=Math.min(x.canvas.height,Math.ceil(cy+r))-y0;
  if(w<1||h<1)return;
  var im=x.getImageData(x0,y0,w,h), D=im.data, r2=r*r, gy=cy+r*.18, gr=r*1.22, ground=[11,15,18], n=0;
  for(var py=0;py<h;py++)for(var px=0;px<w;px++,n+=4){
   var dx=x0+px+.5-cx, dy=y0+py+.5-cy; if(dx*dx+dy*dy>r2)continue;
   var a=D[n], b=D[n+1], c=D[n+2], l=Math.max(0,(Math.max(a,b,c)/255-.09)/.91), wh=Math.max(0,Math.min(a,b,c)/255-.35)/.65;
   var ey=y0+py+.5-gy, q=Math.sqrt(dx*dx+ey*ey)/gr, g=!k||q>=1?0:q<.55?k-(k-k*.42)*q/.55:k*.42*(1-q)/.45;
   /* a level not lit is faint, and still has to be read */
   if(!lit)l=Math.min(1,l*2);
   var lm=Math.min(1,l*1.15), al=Math.min(1,l*1.5);
   for(var j=0;j<3;j++)D[n+j]=(ground[j]*(1-g)+col[j]*g)*(1-al)+Math.min(255,col[j]*lm+(255-col[j])*wh)*al;}
  x.putImageData(im,x0,y0);}
 /* one level's own small picture as a still, for a list that needs many: drawn
    once for each picture, level and state, then handed out again */
 var M={};
 function mark(id,i,d,state){
  var lit=state==='lit', k=id+':'+i+':'+d+':'+lit; if(M[k])return M[k];
  var p=get(id); if(!p||p.single)return '';
  var r=Math.max(2,Math.min(3,window.devicePixelRatio||1)), c=document.createElement('canvas'), x;
  c.width=c.height=Math.round(d*r); x=c.getContext('2d'); x.setTransform(r,0,0,r,0,0);
  /* not reached: the faint line drawing, in that level's colour */
  p.small(x,i,d/2,d/2,d,lit?'lit':'next'); tone(x,id,i,c.width/2,c.height/2,c.width/2,lit);
  return (M[k]=c.toDataURL());}
 /* one frame t seconds in; false when the show is over. A small badge's
    drawing has no motion of its own, so its turn is the light going round
    it, dim to lit */
 function frame(e,t){
  var x=e.canvas.getContext('2d'), w=e.canvas.width, h=e.canvas.height;
  if(e.tile){
   if(t>=TILE_LEN)return false;
   x.save(); x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,w,h); x.drawImage(e.dim,0,0);
   x.beginPath(); x.moveTo(w/2,h/2); x.arc(w/2,h/2,w,-Math.PI/2,-Math.PI/2+TAU*EMOVE(t/TILE_LEN)); x.closePath(); x.clip();
   x.clearRect(0,0,w,h); x.drawImage(e.lit,0,0); x.restore();
  } else {
   var s=at(e,t); if(!s)return false; paint(e,s);}
  /* the picture it was showing fades off the start, so beginning again is
     never a cut */
  if(e.snap){
   if(t<FADE){x.save(); x.setTransform(1,0,0,1,0,0); x.globalAlpha=1-t/FADE; x.drawImage(e.snap,0,0,w,h); x.restore();}
   else e.snap=null;}
  return true;}
 function halt(e){
  var i=L.indexOf(e); if(i>=0)L.splice(i,1);
  /* cut off or finished, a landing has been shown: it does not queue again */
  if(e.mode==='land')e.from=e.lv;
  e.mode=''; e.snap=e.dim=e.lit=null; if(pressed===e.id)pressed='';}
 function rest(e){halt(e); still(e);}
 function start(e,mode){
  if(still_()){e.from=e.lv; e.played=true; rest(e); return;}
  if(e.tile){
   e.lit=document.createElement('canvas'); e.dim=document.createElement('canvas');
   drawTile(e.lit,e.pic,e.d,e.lv,e.st,e.flags); drawTile(e.dim,e.pic,e.d,e.lv,'later',e.flags);}
  if(!e.drawn){if(mode==='land'){paint(e,e.pic.level(e.from)); e.drawn=true;} else still(e);}
  e.snap=mode==='land'?null:copy(e.canvas);
  playSize(e);
  e.mode=mode; e.played=true; e.t0=performance.now(); e.last=0;
  if(L.indexOf(e)<0)L.push(e);
  kick();}
 function all(){var o=[],k; for(k in C)o.push(C[k]); return o;}
 /* what has not had its turn and is on screen */
 function waiting(e){return !e.mode&&!e.played&&e.vis&&e.canvas.isConnected&&(done_(e)||e.from<e.lv);}
 function queue(now){
  var list=all().filter(waiting); if(!list.length)return false;
  if(still_()){list.forEach(function(e){e.from=e.lv; e.played=true; still(e);}); return false;}
  if(now-lastStart<GAP)return true;
  var busy={big:0,tile:0}; L.forEach(function(e){busy[e.tile?'tile':'big']++;});
  /* A LEVEL JUST EARNED LANDS FIRST, 26 December. Earned badges moved to the
     top of the page, and their own one turn started ahead of the banner a
     press had just lit */
  var free=list.filter(function(e){return busy[e.tile?'tile':'big']<CAP[e.tile?'tile':'big'];});
  var e=free.filter(function(e){return e.from<e.lv;})[0]||free[0];
  if(e){lastStart=now; start(e,e.from<e.lv?'land':'story');}
  return true;}
 function kick(){if(!raf)raf=requestAnimationFrame(tick);}
 function tick(now){
  raf=0;
  var gap=now-prev; prev=now;
  /* a frame we drew into made the next one late: the machine is behind, so
     leave it two frames to itself. The story is on a clock and skips on */
  if(drew&&gap>45){drew=false; hold=2;}
  if(hold>0){hold--; kick(); return;}
  drew=false;
  var more=queue(now), t0=performance.now(), n=L.length, list=L.slice(), i;
  for(i=0;i<n;i++){
   var e=list[(turn+i)%n];
   if(!e.mode)continue;
   /* off the page, scrolled away, or stillness asked for since: end on the picture */
   if(!e.canvas.isConnected||!e.vis||still_()){rest(e); continue;}
   /* never more than thirty frames a second */
   if(now-e.last<STEP-2)continue;
   e.last=now; drew=true;
   /* a frame's own timestamp can be a little before the moment the show was
      started, and a time under nought asked for piece minus one, which threw
      inside a gradient and left the picture frozen */
   if(!frame(e,Math.max(0,(now-e.t0)/1000))){
    var again=e.over&&done_(e);
    rest(e); if(again)start(e,'story');}
   if(performance.now()-t0>SPEND){i++; break;}}
  turn=n?(turn+i)%n:0;
  if(L.length||more)kick();}
 function seenNow(e,v){
  e.vis=v;
  if(!v){if(e.mode){rest(e);} return;}
  if(!e.drawn){if(e.from<e.lv&&!still_()){paint(e,e.pic.level(e.from)); e.drawn=true;} else {e.from=e.lv; still(e);}}
  if(e.want){e.want=false; pressed=e.id; start(e,'story'); return;}
  kick();}
 var IO=null;
 function watch(e){
  if(!window.IntersectionObserver){seenNow(e,true); return;}
  if(!IO){
   IO=new IntersectionObserver(function(es){es.forEach(function(x){var e=x.target._bdg; if(e&&C[e.slot]===e)seenNow(e,x.isIntersecting);});},{rootMargin:'120px'});
   document.addEventListener('visibilitychange',kick);}
  IO.observe(e.canvas);}
 function drop(e){if(!e)return; if(IO)IO.unobserve(e.canvas); halt(e); delete C[e.slot];}
 /* the mouse, the keyboard and a finger, on whatever wraps the picture. A
    finger is left to the press, and so is a mouse click's own focus */
 function over(e,v){
  e.over=v&&done_(e)&&!still_();
  if(e.over&&!e.mode&&e.vis)start(e,'story');}
 function hover(el,e){
  if(!el||!e)return;
  if(el._bdgOver!==e){
   el._bdgOver=e;
   el.addEventListener('pointerenter',function(v){if(v.pointerType!=='touch')over(el._bdgOver,true);});
   el.addEventListener('pointerleave',function(v){if(v.pointerType!=='touch')over(el._bdgOver,false);});
   el.addEventListener('focus',function(){if(el.matches(':focus-visible'))over(el._bdgOver,true);});
   el.addEventListener('blur',function(){over(el._bdgOver,false);});}
  e.over=false;
  if(el.isConnected&&el.matches(':hover')&&window.matchMedia('(hover:hover)').matches)over(e,true);}
 /* put the picture id into host under the name slot: a banner is its own
    slot, and the card has one. seen is the level this person has already
    watched arrive: the pieces above it land once */
 function put(host,slot,id,key,lv,seen,w,h,cls){
  var pic=get(id); if(!pic||!host)return false;
  var e=C[slot];
  if(!e||e.key!==key){
   drop(e);
   var c=document.createElement('canvas'); c.width=w; c.height=h; c.className=cls;
   c.setAttribute('data-badge',id); c.setAttribute('data-lv',lv);
   e=C[slot]={slot:slot,id:slot,key:key,w:w,h:h,canvas:c,pic:pic,lv:lv,from:seen,vis:false,drawn:false,mode:''};
   c._bdg=e; host.appendChild(c); watch(e);}
  else{var gone=!e.canvas.width; if(gone)size(e.canvas,w,h); host.appendChild(e.canvas); if(gone)watch(e);}
  return e;}
 function banner(host,key,id,lv,seen){
  lv=Math.max(0,Math.min(5,lv|0)); seen=Math.max(0,Math.min(lv,seen|0));
  var e=put(host,id,id,key+':'+lv,lv,seen,W,H,'bdg-c');
  if(e)hover(host.closest&&host.closest('button')||host,e);
  return !!e;}
 /* a single in the opened card, full size. flags: which of the seven seals */
 function card(host,key,id,earned,flags){
  var pic=get(id); if(!pic||!pic.single)return false;
  pic.c=flags||null;
  var lv=earned?5:0;
  var e=put(host,'card',id,key+':'+lv+':'+String(flags||''),lv,lv,640,640,'bdg-card');
  if(e)hover(e.canvas,e);
  return !!e;}
 /* one press, one turn */
 function play(id){var e=C[id]; if(!e||e.lv<5)return false;
  if(pressed&&pressed!==e.id&&C[pressed])rest(C[pressed]);
  /* on a phone the card is far below the page: its turn waits to be seen
     rather than playing to nobody */
  if(e.id==='card'&&!e.vis){e.want=true; return true;}
  pressed=e.id; start(e,'story'); return true;}
 function end(){var e=C[pressed]; if(e){e.over=false; rest(e);} pressed='';}
 /* a small badge. One that is finished takes its one turn like a banner, so
    it keeps its canvas across redraws; one that is not is drawn and left */
 function tile(c,id,lv,state,flags){
  var pic=get(id); if(!pic||!c)return;
  var d=+c.getAttribute('data-d')||52, fin=pic.single?state==='lit':(lv|0)>=5;
  if(!fin){drawTile(c,pic,d,lv,state,flags); return;}
  var key='t:'+(c.getAttribute('data-key')||'')+id+':'+d+':'+String(flags||''), e=C[key];
  if(e&&e.canvas!==c&&!e.canvas.isConnected){
   c.replaceWith(e.canvas); c=e.canvas;}
  if(!e||e.canvas!==c){
   drop(e);
   e=C[key]={slot:key,id:key,tile:true,canvas:c,pic:pic,lv:5,from:5,st:state||'lit',d:d,flags:flags,vis:false,drawn:false,mode:''};
   c._bdg=e; still(e); watch(e);}
  hover(c.closest&&c.closest('button')||c,e);}
 /* the page was left: everything rests, and the next visit is a new opening */
 function forget(){all().forEach(function(e){if(e.mode)rest(e); e.played=false;});}
 function lead(){return C[pressed]&&C[pressed].mode?C[pressed]:L[0];}
 function names(){return Object.keys(later).concat(Object.keys(pics).filter(function(k){return !later[k];}));}
 return {kit:kit, add:function(id,p){pics[id]=p;}, lazy:function(id,nm,make){later[id]={nm:nm,make:make};},
  has:function(id){return !!(pics[id]||later[id]);},
  name:function(id){return (pics[id]||later[id]||{}).nm||'';}, ids:names,
  built:function(){return Object.keys(pics);},
  /* the finished picture, bare, scaled into another page's canvas: no ring,
     no level, no motion (Meditative journeys, ui/meditation.js) */
  still:function(id,c){var p=get(id), x=c.getContext('2d'), k=c.width/W; p.c=null;
   x.setTransform(k,0,0,k,0,0); p.frame(x,W,H,p.level(5)); x.setTransform(1,0,0,1,0,0);},
  mark:mark, banner:banner, card:card, play:play, tile:tile, end:end, forget:forget,
  /* every picture drawn once more, after the canvases came back empty */
  repaint:function(){all().forEach(function(e){if(e.mode)rest(e); else if(e.drawn&&e.canvas.width)still(e);});},
  /* the page was left: a banner off the page gives its memory back, and is
     drawn again when it is next seen */
  release:function(){all().forEach(function(e){if(!e.tile&&!e.canvas.isConnected&&e.canvas.width){if(IO)IO.unobserve(e.canvas); e.canvas.width=e.canvas.height=0; e.drawn=false; e.vis=false;}});},
  mode:function(){var e=lead(); return e?e.mode:'';},
  /* the pressed one only: a press on a banner the mouse has set playing must
     still open its card, not merely stop it */
  playing:function(){var e=C[pressed]; return e&&e.mode==='story'?pressed:'';},
  /* what the gates read: the player, one badge, and one story frame */
  state:function(){var e=lead(); return {on:e?e.id:'',mode:e?e.mode:'',timer:!!raf,n:L.length,moving:L.map(function(x){return x.id;})};},
  one:function(id){var e=C[id]; return e?{lv:e.lv,from:e.from,vis:e.vis,drawn:e.drawn,mode:e.mode,played:!!e.played,over:!!e.over}:null;},
  /* the hidden panel's own frame: flags are the seven seals a seal draws */
  single:function(id){var p=get(id); return !!(p&&p.single);},
  frameFor:function(id,x,t,flags){var p=get(id); p.c=flags||null; p.frame(x,x.canvas.width,x.canvas.height,p.story(t));},
  /* a banner is five windows wide, so a round place takes its finished one */
  face:function(id,x){var d=x.canvas.width; get(id).small(x,4,d/2,d/2,d,'lit'); tone(x,id,4,d/2,d/2,d/2,true);},
  /* for the gate: the colour a level wears */
  ramp:function(id,i){var R=ramp(id); return R?R[i].slice():null;}};
})();
