/* ============================================================
   SEAQ'S RING, 2 January. His words: "I don't want that pin stripe around it at all. I just want to see what it
   looks like with a little bit of shading on the diamonds and the highlight."
   Engraved diamonds with a little shading, a pure black glass edge against white, and one razor cut of light on
   the glass at the upper left with a smaller one answering at the lower right. No line, no shadow, no blur.
   Story page only. Its own canvas over the face, baked once and again only when the disc's size, the screen's
   pixels or the lighting change; it never takes a press and never moves the disc.
   ============================================================ */
/* HIS LEVERS. A change is this one line. size: the diamonds. str: how deep they are cut. shadow: how dark their
   shaded sides are. height: how tall they stand. hi: the light. sharp: how fine the cut of light is. All percent. */
var SEAQ_RING={size:138, str:80, shadow:50, height:120, hi:100, sharp:100};
/* the disc radius the numbers were drawn at: everything scales from it, and stops short of the screen's sides */
var SEAQ_RING_AT=208, SEAQ_RING_OUT=44;
var SEAQ_RING_S={el:null, key:'', due:'', t:0, bakes:0, k:0, cls:null, dark:false, bg:[14,13,12]};
/* band: how far the diamonds reach past the glass, 44 at full width; a phone has less and loses rows, not size */
function seaqRingPaint(g,x,y,R,v,band){
 var T=Math.PI*2, LX=-.45, LY=-.89, O=R+band, B3=R+6, hi=v.hi/100, str=v.str/100, shd=v.shadow/100, ht=v.height/100;
 g.save(); g.beginPath(); g.arc(x,y,O+3,0,T); g.arc(x,y,R,0,T,true); g.fillStyle='#fff'; g.fill('evenodd');
 /* the glass ends pure black: over the thin gray edge the face draws */
 g.beginPath(); g.arc(x,y,R-3,0,T); g.lineWidth=6; g.strokeStyle='#000'; g.stroke();
 g.beginPath(); g.arc(x,y,O,0,T); g.arc(x,y,B3,0,T,true); g.clip('evenodd');
 var s=v.size/100, N=Math.round(252/s), M=Math.max(2,2*Math.round(Math.max(4,2*Math.round(6/s))*(band-6)/(SEAQ_RING_OUT-6)/2)), k0=Math.pow((O-.6)/(B3+.4),1/M), st=T/N;
 var P=function(r,t){return [x+Math.cos(t)*r, y+Math.sin(t)*r];};
 for(var k=0, rr=(B3+.4)/k0; k<=M; rr*=k0, k++)for(var i=0;i<N;i++){
  var t=(i+(k%2)/2)*st, C=P(rr*k0,t), A=[P(rr,t),P(rr*k0,t+st/2),P(rr*k0*k0,t),P(rr*k0,t-st/2)];
  for(var j=0;j<4;j++){var a=A[j], q=A[(j+1)%4], mx=(a[0]+q[0])/2-C[0], my=(a[1]+q[1])/2-C[1];
   var lit=(mx*LX+my*LY)/Math.hypot(mx,my), c=Math.round(255*Math.min(1,1-str*.05*shd*Math.max(0,1-lit*ht)));
   g.beginPath(); g.moveTo(C[0],C[1]); g.lineTo(a[0],a[1]); g.lineTo(q[0],q[1]); g.closePath(); g.fillStyle='rgb('+c+','+c+','+c+')'; g.fill();}
  /* the ridges that face the light */
  g.beginPath(); A.forEach(function(a){var dx=a[0]-C[0], dy=a[1]-C[1]; if((dx*LX+dy*LY)/Math.hypot(dx,dy)>.2){g.moveTo(C[0],C[1]); g.lineTo(a[0],a[1]);}});
  g.lineWidth=.35*ht; g.strokeStyle='#fff'; g.stroke();}
 g.restore();
 /* the light on the glass: pure white at the sun, thick in its middle and gone to nothing at its ends */
 var E=R-5, sun=Math.atan2(LY,LX), fat=3.9-2*v.sharp/100, pow=1.4+.9*Math.max(0,v.sharp-70)/30;
 var glint=function(ang,half,w,al){
  g.beginPath();
  for(var i=0;i<=120;i++){var t=ang-half+2*half*i/120; g[i?'lineTo':'moveTo'](x+Math.cos(t)*E,y+Math.sin(t)*E);}
  for(i=120;i>=0;i--){var u=i/60-1, t2=ang+half*u, d=w*Math.pow(1-u*u,pow); g.lineTo(x+Math.cos(t2)*(E-d),y+Math.sin(t2)*(E-d));}
  g.closePath(); g.fillStyle='rgba(255,255,255,'+al+')'; g.fill();};
 glint(sun,.92,fat,hi); glint(sun+Math.PI,.5,fat*.6,.85*hi);}
/* the dark look is the same engraving in the dark page's own gray: every tone outside the glass is carried over
   onto the page's ground. The light on the glass is left as it is */
function seaqRingDark(g,w,cut,out,bg){
 var im=g.getImageData(0,0,w,w), D=im.data, c=w/2;
 for(var y=0;y<w;y++)for(var x=0;x<w;x++){var i=(y*w+x)*4, r=Math.hypot(x+.5-c,y+.5-c);
  if(!D[i+3]||r<cut)continue;
  if(r>out){D[i+3]=0; continue;}
  var d=D[i]-245; D[i]=bg[0]+d; D[i+1]=bg[1]+d; D[i+2]=bg[2]+d;}
 g.putImageData(im,0,0);}
function seaqRingLight(){
 var S=SEAQ_RING_S, cls=document.body.className+'|'+document.documentElement.className+'|'+document.documentElement.getAttribute('data-theme');
 if(cls===S.cls)return; S.cls=cls;
 try{var v=getComputedStyle(document.body), rgb=function(n){var m=/^#([0-9a-f]{6})$/i.exec(v.getPropertyValue(n).trim());
   return m?[0,2,4].map(function(i){return parseInt(m[1].slice(i,i+2),16);}):null;};
  var ink=rgb('--ink'), bg=rgb('--bg'); S.dark=!!ink&&ink[0]+ink[1]+ink[2]>380; if(bg)S.bg=bg;}catch(e){}}
/* where a quest's ring lies while this one is drawn: the middle of the white flat. null when it is not */
function seaqRingAt(){
 var S=SEAQ_RING_S;
 return S.el&&S.k&&S.el.getClientRects().length?{k:S.k, mid:S.rf+3.1*S.k}:null;}
/* called by the face as it measures and paints: rf is its disc's radius in CSS pixels. The ring hangs on the Story
   host, over the face and under its buttons; beside the face, its own wrapper would cut off whatever reaches past it */
function seaqRingSync(face,rf,dpr,now){
 var S=SEAQ_RING_S, st=document.getElementById('story');
 if(!face||!st||!face.closest('#stuni')||!st.contains(face))return;
 if(!S.el){S.el=document.createElement('canvas'); S.el.className='sq-ring'; S.el.setAttribute('aria-hidden','true'); S.el.width=S.el.height=1;}
 if(S.el.parentNode!==st)st.appendChild(S.el);
 /* the face measures itself many times a second and the page is not read for that: a still page costs no layout
    read at all (tests/storycq.js B12). Read only when its size moved, or an event below says something did */
 if(!now&&rf===S.rf&&dpr===S.dpr&&S.placed)return;
 /* the page's layout moves the face without resizing its canvas's pixels, so the boxes round it are watched,
    and the page is read once more after whatever is moving has stopped */
 if(!S.watch&&typeof ResizeObserver==='function'){
  var again=function(){if(S.el.getClientRects().length||S.face.offsetParent)seaqRingSync(S.face,S.rf,S.dpr,true);};
  S.watch=new ResizeObserver(again); S.watch.observe(st);
  for(var e=face;e&&e!==st;e=e.parentNode)S.watch.observe(e);
  addEventListener('resize',again);
  st.addEventListener('transitionend',again); st.addEventListener('animationend',again);}
 if(now===true){clearTimeout(S.settle); S.settle=setTimeout(function(){seaqRingSync(S.face,S.rf,S.dpr,'settled'); },700);}
 S.face=face; S.rf=rf; S.dpr=dpr;
 var f=face.getBoundingClientRect();
 var vis=f.width?'':'hidden'; if(vis!==S.vis){S.vis=vis; S.el.style.visibility=vis;}
 if(!f.width){S.placed=false; return;}
 S.placed=true;
 var cx=f.left+f.width/2, cy=f.top+f.height/2, room=Math.min(cx,document.documentElement.clientWidth-cx)-1;
 /* the light and the glass edge scale with the disc; the band stops short of the screen's sides */
 var k=rf/SEAQ_RING_AT, band=Math.min(SEAQ_RING_OUT,(room-rf)/k); if(!(band>9))band=0;
 /* and it is cut away round the keyboard and voice buttons */
 var holes=[];
 ['stkey','strtalk'].forEach(function(id){var e=document.getElementById(id), q=e&&e.getBoundingClientRect();
  if(q&&q.width)holes.push([q.left+q.width/2-cx, q.top+q.height/2-cy, q.width/2+8]);});
 S.k=band?k:0; S.out=band*k;
 var half=Math.ceil(rf+SEAQ_RING_OUT*k+4), s=st.getBoundingClientRect();
 var left=(cx-s.left-st.clientLeft+st.scrollLeft-half)+'px', top=(cy-s.top-st.clientTop+st.scrollTop-half)+'px';
 if(S.el.style.left!==left)S.el.style.left=left;
 if(S.el.style.top!==top)S.el.style.top=top;
 seaqRingLight();
 var key=[rf.toFixed(1),band.toFixed(1),dpr,S.dark?S.bg.join(','):'light',holes.map(function(h){return h.map(Math.round).join(',');}).join(';')].join('|');
 if(key===S.key||key===S.due)return;
 S.due=key; clearTimeout(S.t);
 /* baked after the face has painted */
 S.t=setTimeout(function(){
  var w=Math.max(1,Math.round(2*half*dpr)); S.el.width=S.el.height=w; S.el.style.width=S.el.style.height=2*half+'px'; S.key=key; S.due='';
  if(!band)return;
  var g=S.el.getContext('2d'); g.setTransform(dpr*k,0,0,dpr*k,w/2,w/2);
  try{seaqRingPaint(g,0,0,SEAQ_RING_AT,SEAQ_RING,band);}catch(e){return;}
  g.setTransform(1,0,0,1,0,0);
  if(S.dark)seaqRingDark(g,w,(rf-.6)*dpr,(rf+band*k)*dpr,S.bg);
  g.globalCompositeOperation='destination-out'; g.fillStyle='#000';
  holes.forEach(function(h){g.beginPath(); g.arc(w/2+h[0]*dpr,w/2+h[1]*dpr,h[2]*dpr,0,Math.PI*2); g.fill();});
  g.globalCompositeOperation='source-over';
  S.bakes++;},30);}
