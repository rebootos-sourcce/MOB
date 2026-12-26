/* ============================================================
   THE AVATAR STAGE'S AURA BANDS. Avatar round 3, 21 December, AU1. One
   namespaced module, AVSF, and nothing global but that name.

   THE OWNER'S RULINGS (326 and 327): the auric field is bands that follow the
   body's silhouette, and each band is its seat's share of openness: o = 1 -
   resistance, p = o / sum(o), thickness T x p, T = 12 x the aura's level, taken
   from bandStack (engine/charfield.js) through stageRead. The weakest seat is
   innermost, against the body. No minimum width. A seat with no data has no
   band, and a profile nobody has read has no aura. Sofia's seven come out near
   equal, and that is drawn as it is. A dark seat (her Crown) keeps its full
   share and is drawn dim, lit being charLit. The stage stays the Snow #21272A.

   WHAT IT DRAWS ON. The figure is the Body map's outline in the stage (#stage
   svg.bm-ps), a closed path, so the bands are cut from that very path, placed
   by its own screen matrix, edge to edge at any stage size. T is in the
   comp's own figure (496 high); UNIT turns it into the stage figure's path
   units. A canvas under the figure (#iq), pointer events off, called from
   envStagePaint (ui/envfx.js), which every paint and resize already goes
   through. The old one-ring aura (.avf-aura) is hidden while bands draw, so
   there is one aura. Colours are PAL_FIELD, solid, tuned by alpha on the stage.

   AVSF.bands is pure and is what the gate holds. AVSF.last is what the last
   paint used.
   ============================================================ */
var AVSF=(function(){
/* AVATAR BATCH B, 21 December, his words: "Let's change the look of the org
    field. Right now it's too tight around the body. Let's double its width and
    then give it a soft blur... the dominant is what's glowing the most." WIDTH
    is the doubling, and it is in the drawing's unit only: bandStack's T and the
    shares are the engine's, rules 326 and 327, untouched. UNIT0 is the old unit
    and the gate measures the new extent against it. */
 var UNIT0=95.87/496, WIDTH=2, UNIT=UNIT0*WIDTH, ORDER=['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown'];
 var K={cv:null, key:'', last:null, soft:true};
 /* the edges, inner to outer, in the stage figure's path units: bandStack's
    own thickness t (the comp's units) times UNIT, touching from the body out */
 function bands(stack){
  var cum=0, out=[];
  (stack&&stack.insideOut||[]).forEach(function(e){var t=e.t*UNIT; out.push({k:e.k, share:e.share, c0:cum, c:cum+t, t:t}); cum+=t;});
  return out;}
 function hex(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')';}
 function stage(){return document.getElementById('stage');}
 function on(){
  return typeof S!=='undefined'&&typeof TAB!=='undefined'&&S.tab===TAB.INTAKE&&document.body.classList.contains('avrender');}
 function hideOld(h){var o=document.querySelector('#stage .avf-aura'); if(o)o.style.display=h?'none':'';}
 function off(){
  hideOld(false);
  if(K.cv&&K.cv.parentNode)K.cv.parentNode.removeChild(K.cv);
  K.cv=null; K.key=''; K.last=null; if(typeof AVX!=='undefined')AVX.stop();}
 function mount(st){
  if(K.cv&&K.cv.parentNode===st)return K.cv;
  var cv=document.createElement('canvas'); cv.id='avsf'; cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:4;pointer-events:none;mix-blend-mode:screen';
  var iq=document.getElementById('iq'); st.insertBefore(cv,iq&&iq.parentNode===st?iq:st.firstChild);
  return K.cv=cv;}
 function paint(r){
  var st=stage(), wA=!!st&&on()&&(typeof avLayOn!=='function'||avLayOn('aura')), wT=!!st&&on()&&(typeof avLayOn!=='function'||avLayOn('torus'));
  if(!wA&&!wT){off();if(typeof AVX!=='undefined')AVX.note(r);return;}
  var path=st.querySelector('svg.bm-ps .pm-vec path'), m=path&&path.getScreenCTM&&path.getScreenCTM();
  /* and its camera: until the overlay has its viewBox the matrix is the page's own, and a scene built on it is a
     wrong glow for a moment and then built a second time */
  if(!path||!m||!path.getClientRects().length||!path.ownerSVGElement.hasAttribute('viewBox')){
   /* the figure is written a moment after the page's own paint: ask again once */
   if(!K.retry){K.retry=1; requestAnimationFrame(function(){K.retry=0; paint(r);});}
   return;}
  var rd; try{rd=stageRead(r||computeSeen());}catch(e){rd=null;}
  var cv=mount(st), sr=st.getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1);
  var w=Math.round(sr.width*dpr), h=Math.round(sr.height*dpr);
  if(cv.width!==w||cv.height!==h){cv.width=w; cv.height=h;}
  if(!rd){ hideOld(false); AVX.stop(); K.last={edges:[],scale:m.a,dpr:dpr}; K.key='none'; return;}
  var edges=bands(rd.bands), wts=rd.weights||[], wmax=Math.max.apply(null,wts.concat([0])), glow=[];
  edges.forEach(function(e){glow[e.k]=wmax>0?clamp((wts[e.k]||0)/wmax,0,1):0;});
  var drawA=wA&&edges.length>0;
  hideOld(drawA);
  /* THE BANDS ARE THE ENGINE'S, THE DRAWING IS ROUND 3'S. bands() and bandStack still say how deep each seat's share is
     (rules 326 and 327); the picture is no longer five concentric outlines but the iridescent edge and its volumetric
     shells (AVX), whose light is the real auricField weights: the dominant seat radiates most. */
  K.last={edges:edges, scale:m.a, dpr:dpr, unit:UNIT, unit0:UNIT0, width:WIDTH, T:rd.bands.T, level:rd.aura.level, shares:rd.bands.shares.share.slice(), lit:rd.lit.slice(),
   weights:wts.slice(), glow:glow, mode:'E3'};
  K.key='avx';
  if(!drawA&&!wT){AVX.stop();var c0=cv.getContext('2d');c0.clearRect(0,0,cv.width,cv.height);return;}
  AVX.sync({st:st,back:cv,path:path,m:m,sr:sr,dpr:dpr,r:r||computeSeen(),rd:rd,aura:drawA,torus:wT});}
 return {set soft(v){K.soft=!!v;}, get soft(){return K.soft;}, UNIT:UNIT, UNIT0:UNIT0, WIDTH:WIDTH, ORDER:ORDER, bands:bands, paint:paint, off:off, get last(){return K.last;}, get canvas(){return K.cv;}};
})();

/* ============================================================
   AVATAR ROUND 3, 22 December, owner ruling ("Yes to both"): THE TORUS AND AURA E.
   One namespaced module, AVX, ported from the art director's round 3
   prototype (av_field_ad/proto.html, torus3 and E3) onto the real figure and
   the real engine. It replaces batch B's seven flat rings and the five
   concentric aura bands.

   THE OWNER'S WORDS. Torus: "smoother, tessellated... animations radiating
   out from the center top out like a torus... I don't like the kind of
   geometric folds... I don't mind the wobbly if it just felt more like softer
   on the edges. Like it's an echo every time it wobbles to show that a person's
   distorted", "I want to see it tessellated, but I don't want to see the
   tessellation. I just want to see the longitudinal lines", "There's too many
   lines. Like remove 70% of them". Aura: "the iridescent edge... hug the
   silhouette as if it's radiating off of it, and then we have volumetric shells
   kind of being the echo off of that", "a little bit more detailed or softer...
   low resolution... not expensive".

   THE TORUS. A smooth flux surface of three nested shells over the engine's own
   torusRadiusAt (smoothed, never faceted), drawn as meridians only, no latitude
   rings: 32 of 96 on the outer shell (every third), 16 and 8 on the two inner
   shells. Light pulses leave the crown, run down the outer wall, arrive at the
   feet and rise up the spine, one loop in 6.5 / V seconds, V the engine's
   torusField current. Since 25 December the lights are short lines along their
   way and the soft light round them is quieter (FIELD, below). The surface wobbles with the engine's charOscAt at the
   real Vitality, and where torusField reports turbulence the wobble, placed by
   the real per-seat tl and pull, leaves three fading outline echoes.

   THE AURA. Edge: a thin iridescent line at device pixels hugging the
   silhouette, from an exact Euclidean distance field (Felzenszwalb), smoothed
   so no stair-step shows, rim lit from the upper left, broken up lightly.
   Shells: volumetric echoes of that edge, widening and fading outward at half
   device resolution, with one half resolution bloom buffer and +-1.6 level
   triangular grain against banding. The dominant seat (auricField's own, by
   its real weights) radiates most; where the torus is distorted the edge and
   shells echo.

   Art gains (GAIN_*) are look only and are never shown as numbers (rule 7).
   Every input is real engine data (rule 6): stageRead's torus and aura, the
   Vitality r.X, the figure's own path and avFigFit.

   TWO CANVASES in #stage: #avsf behind the figure (the aura, the far half of
   the torus) and #avnf in front of it (the near half, the crown and feet
   glows, the bloom). The loop runs only while a layer is on and the page is
   live. Under reduced motion it draws once, still, with the path and
   arrowheads and no light. AVX.gov is the governor: over 16.6 ms a frame it
   caps the shells buffer at half a CSS pixel, then drops the inner torus
   shells, before anything else the owner can see.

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
 var TAU=6.2831853, GAIN_REACH=3.2, GAIN_WOB=1.6, GAIN_DIST=5.5, GAIN_PULL=2.6;
 var J=100, M=96, RMAX=36, SINT=Math.sin(.24), COST=Math.cos(.24), BUDGET=16.6;
 var SHELLS=[{s:1,ms:3,a:1.25,lw:1.0},{s:.74,ms:6,a:.85,lw:.9},{s:.5,ms:12,a:.6,lw:.8}];
 var K={st:null,back:null,front:null,raf:0,t:0,last:0,on:false,wantA:false,wantT:false,still:false,P:null,G:null,gkey:'',
  gov:0,ms:0,nf:0,acc:0,flow:null,stat:{},tor:null,aur:null,ticks:0,
  ph0:0,op0:0,seen:null,was:null,ez:null,shown:null};
 var EZ_HOLD=.4, EZ_DUR=1.2, EZ_STEP=.06;
 /* THE ENERGY FIELD, 25 December, his words: "a little bit softer on the edges, but I like to see the lines a little bit
    more", less of the smoky cloud, more of the lines moving their own way. Look only, the Energy layer only; the Auric
    field and its outline are as they were. line: a meridian at rest. head, tail: a pulse, sharp ahead, long behind.
    trail: seconds between a light's three taps. bloom, glow: the soft light. edge: [from, to, strength] by how near a
    meridian is to the silhouette. ghost, echo: the distortion's copies. */
 var FIELD={line:.14,head:.028,tail:.15,trail:.11,bloom:.1,glow:.3,edge:[[0,.8,1],[.8,.94,.5],[.94,2,.16]],ghost:[[.93,2,.4]],echo:[0,.3,.18,.09]};
 var clampf=function(v,a,b){return v<a?a:v>b?b:v;}, lerp=function(a,b,t){return a+(b-a)*t;};
 var sm=function(a,b,x){x=clampf((x-a)/(b-a),0,1);return x*x*(3-2*x);};
 function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
 function hexRGB(h){var n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255];}
 function lift(c,k){return [c[0]+(255-c[0])*k,c[1]+(255-c[1])*k,c[2]+(255-c[2])*k];}
 var TONE=new Float32Array(4096);for(var ti=0;ti<4096;ti++)TONE[ti]=1-Math.exp(-ti/4095*6);
 function tone(x){return TONE[clampf(x*(4095/6)|0,0,4095)];}
 var CL=new Float32Array(1024);for(var ci=0;ci<1024;ci++)CL[ci]=Math.cos(ci/1024*TAU);
 function COSL(p){var f=p-Math.floor(p);return CL[(f*1024)|0];}
 var GL=new Float32Array(2048);for(var gi=0;gi<2048;gi++){var ge=(gi-1024)/256;GL[gi]=Math.exp(-ge*ge);}
 function gl(e){return GL[clampf((e*256+1024)|0,0,2047)];}
 var GRAIN=1.6, DTILE=new Float32Array(65536);(function(){var r=rng(4242);for(var i=0;i<65536;i++)DTILE[i]=(r()+r()-1)*GRAIN;})();   /* triangular grain, +-1.6 levels, against banding */
 function glowSprite(rgb,size){var c=document.createElement('canvas');c.width=c.height=size;var g=c.getContext('2d'),h=size/2,gr=g.createRadialGradient(h,h,0,h,h,h),q=[rgb[0]|0,rgb[1]|0,rgb[2]|0];
  gr.addColorStop(0,'rgba('+q+',1)');gr.addColorStop(.18,'rgba('+q+',.55)');gr.addColorStop(.5,'rgba('+q+',.13)');gr.addColorStop(1,'rgba('+q+',0)');
  g.fillStyle=gr;g.fillRect(0,0,size,size);return c;}
 /* the seven seat colours, PAL_FIELD's, root first */
 function seatCols(){return AVSF.ORDER.map(function(n){return hexRGB(PAL_FIELD[n]);});}
 function colAtY(SC,y,out){var SY=CHAR_SEAT_Y,f=clampf((SY[0]-y)/(SY[0]-SY[6])*6,0,6),i=Math.min(5,f|0),t=f-i,a=SC[i],b=SC[i+1];
  out[0]=lerp(a[0],b[0],t);out[1]=lerp(a[1],b[1],t);out[2]=lerp(a[2],b[2],t);return out;}

 /* ---------- the profile: everything real ---------- */
 function profile(r,rd){
  var P={rd:rd,aura:rd.aura,torus:rd.torus,open:rd.open,vit:clampf(+(r&&r.X)||0,0,1),SC:seatCols()};
  P.osc=charOscillation(P.vit);
  P.gk=function(y,k){var q=(y-CHAR_SEAT_Y[k])/.27;return Math.exp(-.5*q*q);};
  P.dom=Math.max(0,AVSF.ORDER.indexOf(rd.aura.dominant));
  P.wmax=Math.max.apply(null,rd.aura.weights.concat([0]))||1;
  P.domY=CHAR_SEAT_Y[P.dom];
  P.echoS=clampf((rd.torus.turb||0)*2,0,1);
  return P;}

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
  var row=(typeof rcptOf==='function'?rcptOf(pid,false):[]).filter(function(x){return Date.parse(x.t)>=o.at;}).pop();
  if(row)K.was={r:K.was?K.was.r:o.r,addr:row.addr||[],k:k};else if(K.was)K.was.k=k;
  K.seen={pid:pid,k:k,r:r,at:now};}
 function easeFrom(was,S){
  var rd=null;try{rd=stageRead(was.r);}catch(e){}if(!rd)return null;
  var seats=[],k;was.addr.forEach(function(i){var n=BY[i],q=n?AVSF.ORDER.indexOf(n.b):-1;if(q>=0&&seats.indexOf(q)<0)seats.push(q);});
  var d=[];for(k=0;k<7;k++)d[k]=seats.length?Math.min.apply(null,seats.map(function(q){return Math.abs(q-k);})):0;
  return {a:profile(was.r,rd),b:profile(S.r,S.rd),d:d,far:Math.max.apply(null,d)*EZ_STEP,t:0,seats:seats};}
 /* the numbers part way: a seat's own on its own clock, the whole field's on the long one */
 function mixP(E,x){
  var a=E.a,b=E.b,A=a.rd,B=b.rd,P={},g=easeMove(x/EZ_DUR),q=E.d.map(function(d){return easeMove((x-d*EZ_STEP)/(EZ_DUR-E.far));}),k;
  function arr(u,v){return v.map(function(z,i){return lerp(+u[i]||0,+z||0,q[i]);});}
  for(k in b)P[k]=b[k];
  P.aura=Object.assign({},B.aura,{weights:arr(A.aura.weights,B.aura.weights),level:lerp(A.aura.level,B.aura.level,g),top0:lerp(A.aura.top0,B.aura.top0,g),share:lerp(A.aura.share,B.aura.share,g)});
  P.torus=Object.assign({},B.torus);['s','bar','tl','pull'].forEach(function(n){P.torus[n]=arr(A.torus[n],B.torus[n]);});
  ['G','V','turb','reachEff'].forEach(function(n){P.torus[n]=lerp(A.torus[n],B.torus[n],g);});
  P.vit=lerp(a.vit,b.vit,g);P.osc=charOscillation(P.vit);P.wmax=Math.max.apply(null,P.aura.weights.concat([0]))||1;
  P.domY=lerp(a.domY,b.domY,g);P.echoS=lerp(a.echoS,b.echoS,g);P.mix=g;P.q=q;return P;}
 /* new numbers on the standing scene. The speeds change too, so the clocks are offset to keep every light where it is */
 function applyP(P){
  var o=K.P;K.op0+=K.t*(o.osc.rate-P.osc.rate);K.ph0+=K.t*(o.torus.V-P.torus.V)/6.5;K.P=P;
  if(K.aur)K.aur.data(P);if(K.tor)K.tor.data(P);}
 function easeStep(dt){var E=K.ez;if(!E)return;E.t+=dt;var x=E.t-EZ_HOLD;if(x<=0)return;if(x>=EZ_DUR)return easeEnd();applyP(mixP(E,x));}
 function easeEnd(){var E=K.ez;if(!E)return;K.ez=null;applyP(E.b);}
 ['pointerdown','keydown'].forEach(function(n){document.addEventListener(n,easeEnd,{capture:true,passive:true});});

 /* ---------- geometry: the figure's own fit, the body path's own screen matrix ---------- */
 function geometry(sr,path,m,dpr,key){
  var el=AVF&&AVF.el, fr=el&&el.getBoundingClientRect();
  if(!fr||!fr.width)return null;
  var fit=avFigFit(fr.width,fr.height), G=CHAR_SEAT_Y, AB=(PMYP.root-PMYP.crown)/(G[0]-G[6]);
  var G0={dpr:dpr,sr:sr,k:fit.k,cx:fr.left-sr.left+fit.cx,cy:fr.top-sr.top+fit.cy,feetY:fit.feetY,AB:AB,z:fit.k/AB};
  /* the prototype was drawn at 4 px a world unit; sprites follow the figure, lines and the break-up follow its root */
  G0.u=clampf(G0.z/4,.8,2.2);G0.ul=clampf(Math.sqrt(G0.z/4),.8,1.6);
  var d=path.getAttribute('d'), body=new Path2D();
  body.addPath(new Path2D(d),new DOMMatrix([m.a,m.b,m.c,m.d,m.e-sr.left,m.f-sr.top]));
  G0.body=body;
  var br=path.getBoundingClientRect(), mg=Math.ceil(AURA_R*GAIN_REACH*G0.k*1.15)+4;
  G0.crop={x:Math.floor(br.left-sr.left-mg),y:Math.floor(br.top-sr.top-mg),w:Math.ceil(br.width+2*mg),h:Math.ceil(br.height+2*mg)};
  G0.key=key;return G0;}

 /* ---------- the exact distance field, Felzenszwalb ---------- */
 function edt2(inside,WW,WH){var INF=1e20,n0=Math.max(WW,WH),f=new Float32Array(n0),d=new Float32Array(n0),v=new Int32Array(n0),z=new Float32Array(n0+1),out=new Float32Array(WW*WH);
  function run(n){var k=0;v[0]=0;z[0]=-INF;z[1]=INF;
   for(var q=1;q<n;q++){var s;while(true){var p=v[k];s=((f[q]+q*q)-(f[p]+p*p))/(2*q-2*p);if(s<=z[k]){k--;if(k<0){k=0;break;}}else break;}
    if(k>=0&&s>z[k]){k++;v[k]=q;z[k]=s;z[k+1]=INF;}else{v[0]=q;z[0]=-INF;z[1]=INF;k=0;}}
   k=0;for(var q2=0;q2<n;q2++){while(z[k+1]<q2)k++;var p2=v[k];d[q2]=(q2-p2)*(q2-p2)+f[p2];}}
  var x,y;
  for(x=0;x<WW;x++){for(y=0;y<WH;y++)f[y]=inside[y*WW+x]?0:INF;run(WH);for(y=0;y<WH;y++)out[y*WW+x]=d[y];}
  for(y=0;y<WH;y++){for(x=0;x<WW;x++)f[x]=out[y*WW+x];run(WW);for(x=0;x<WW;x++)out[y*WW+x]=Math.sqrt(d[x]);}
  return out;}
 /* the aura's field at work scale ws (work px per CSS px) over the body's crop */
 function geo3(G,ws,maxU){
  var cr=G.crop, WW=Math.ceil(cr.w*ws), WH=Math.ceil(cr.h*ws), sx=WW/cr.w, sy=WH/cr.h;
  var oc=document.createElement('canvas');oc.width=WW;oc.height=WH;var g=oc.getContext('2d');
  g.setTransform(sx,0,0,sy,-cr.x*sx,-cr.y*sy);g.fillStyle='#fff';g.fill(G.body);
  var a=g.getImageData(0,0,WW,WH).data, ins=new Uint8Array(WW*WH), i;for(i=0;i<ins.length;i++)ins[i]=a[i*4+3]>127?1:0;
  var D=edt2(ins,WW,WH);
  for(i=0;i<D.length;i++)D[i]=D[i]>0?Math.max(.0001,D[i]-.5):0;           /* the boundary sits on the pixel edge */
  var T=new Float32Array(D.length), x, y, pass;
  for(pass=0;pass<2;pass++){                                              /* two [1 2 1] passes over the outside: no stair-steps */
   for(y=0;y<WH;y++)for(x=1;x<WW-1;x++){i=y*WW+x;T[i]=ins[i]?0:(D[i-1]+2*D[i]+D[i+1])*.25;}
   for(y=1;y<WH-1;y++)for(x=0;x<WW;x++){i=y*WW+x;D[i]=ins[i]?0:Math.max(.0001,(T[i-WW]+2*T[i]+T[i+WW])*.25);}}
  var toFig=1/(sx*G.k), DF=new Float32Array(D.length), NX=new Float32Array(D.length), NY=new Float32Array(D.length);
  for(y=1;y<WH-1;y++)for(x=1;x<WW-1;x++){i=y*WW+x;DF[i]=D[i]*toFig;var gx=D[i+1]-D[i-1],gy=D[i+WW]-D[i-WW],l=Math.sqrt(gx*gx+gy*gy)||1;NX[i]=gx/l;NY[i]=gy/l;}
  var rowY=new Float32Array(WH);for(var r=0;r<WH;r++)rowY[r]=((cr.y+(r+.5)/sy)-G.cy)/G.k;
  var RB=AURA_R*GAIN_REACH*maxU, idx=[], y0=1e9,y1=-1,x0=1e9,x1=-1;
  for(i=0;i<D.length;i++){var df=DF[i];if(!ins[i]&&df>0&&df<RB){idx.push(i);var xx=i%WW,yy=(i/WW)|0;if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy;}}
  return {WW:WW,WH:WH,ws:ws,sx:sx,sy:sy,DF:DF,NX:NX,NY:NY,rowY:rowY,band:Int32Array.from(idx),box:[x0,y0,x1-x0+1,y1-y0+1]};}
 function mkWork(g){var c=document.createElement('canvas');c.width=g.WW;c.height=g.WH;var x=c.getContext('2d'),im=x.createImageData(g.WW,g.WH);return {c:c,g:x,im:im,d:im.data};}

 /* per-row machinery shared by the edge and the shells */
 function AuraCommon(geo,P,prev){
  var a=P.aura,rows=geo.WH,w=a.weights,SC=P.SC;this.geo=geo;this.P=P;
  this.colRow=new Float32Array(rows*3);this.boost=new Float32Array(rows);this.vert=new Float32Array(rows);this.dgr=new Float32Array(rows);
  var yd=P.domY, top0=a.top0, k, r;
  this.gkRow=prev?prev.gkRow:null;   /* the seats' bells depend on the figure only */
  if(!prev){this.gkRow=new Array(rows);for(r=0;r<rows;r++){var yy=geo.rowY[r];this.gkRow[r]=[0,1,2,3,4,5,6].map(function(kk){return P.gk(yy,kk);});}}
  for(r=0;r<rows;r++){var y=geo.rowY[r],sw=0,cr=0,cg=0,cb=0,bs=0;
   for(k=0;k<7;k++){var g=this.gkRow[r][k],wk=w[k]*(.28+3.2*g);sw+=wk;cr+=wk*SC[k][0];cg+=wk*SC[k][1];cb+=wk*SC[k][2];bs+=(w[k]/P.wmax)*g;}
   if(sw<1e-9){sw=1;cr=cg=cb=200;}
   this.colRow[r*3]=cr/sw;this.colRow[r*3+1]=cg/sw;this.colRow[r*3+2]=cb/sw;
   this.boost[r]=.72+.95*bs;
   var t=clampf((CHAR_POLE_FEET-y)/(CHAR_POLE_FEET+.99),0,1);this.vert[r]=a.level*(top0+(1-top0)*t);
   var q=(y-yd)/.19;this.dgr[r]=Math.exp(-.5*q*q);}
  this.wob=prev?prev.wob:[0,1,2,3].map(function(){return new Float32Array(rows);});
  this.tapA=[1,P.echoS*.42,P.echoS*.24,P.echoS*.12];
  /* the inlined kernel is the engine's auraAt: held to it, kept for the gate */
  var mx=0;for(var n=0;n<40;n++){var dl=n/40*AURA_R,y2=-1+n/20,kk2=Math.pow(1-Math.pow(dl/AURA_R,2),2),t2=clampf((CHAR_POLE_FEET-y2)/(CHAR_POLE_FEET+.99),0,1);
   mx=Math.max(mx,Math.abs(auraAt(a,dl,y2)-a.level*kk2*(top0+(1-top0)*t2)));}
  this.kernelErr=mx;}
 AuraCommon.prototype.setWob=function(t){
  var T=this.P.torus,rows=this.geo.WH,i,r,k;
  for(i=0;i<4;i++){var arr=this.wob[i];if(i>0&&this.tapA[i]<=0)continue;
   var tt=t-i*.17;
   for(r=0;r<rows;r++){var dw=0;if(T.turb>0){var g=this.gkRow[r],y=this.geo.rowY[r];for(k=0;k<7;k++)dw+=T.tl[k]*g[k]*Math.sin(TAU*(.42*tt+.23*k)+3.1*y);}
    arr[r]=T.turb*.34*dw*3.0;}}};

 /* ---------- Aura E, round 3 ---------- */
 /* the silhouette's distance field is the figure's and not the reading's, so the governor stepping down, which
    makes a new aura on the same figure, does not measure it again */
 function geoOf(G,ws,maxU){var m=G.memo||(G.memo={}), k=ws+'|'+maxU; return m[k]||(m[k]=geo3(G,ws,maxU));}
 function Aura(G,P,gov){
  this.P=P;this.G=G;var dpr=G.dpr;
  var wsE=dpr, wsS=gov>=1?.5:Math.max(.5,dpr/2);
  this.ge=geoOf(G,wsE,.235);this.gs=geoOf(G,wsS,1.0);
  this.ke=new AuraCommon(this.ge,P);this.ks=new AuraCommon(this.gs,P);
  this.we=mkWork(this.ge);this.ws=mkWork(this.gs);
  var n=this.ge.band.length,g=this.ge,pa=new Float32Array(n),pb=new Float32Array(n),q;
  for(q=0;q<n;q++){var i=g.band[q],x=(i%g.WW)/g.sx,y=((i/g.WW)|0)/g.sy;pa[q]=(x*.058+y*.037)/G.ul;pb[q]=(x*.021-y*.071)/G.ul+1.7;}
  this.spa=new Float32Array(n);this.cpa=new Float32Array(n);this.spb=new Float32Array(n);this.cpb=new Float32Array(n);
  for(q=0;q<n;q++){var a=pa[q]*TAU*.9,b=pb[q]*TAU*.8;this.spa[q]=Math.sin(a);this.cpa[q]=Math.cos(a);this.spb[q]=Math.sin(b);this.cpb[q]=Math.cos(b);}
  this.um0=new Float32Array(this.ge.WH);
  var cr=G.crop,bw=Math.max(8,Math.round(cr.w*dpr/2)),bh=Math.max(8,Math.round(cr.h*dpr/2));
  this.bc=document.createElement('canvas');this.bc.width=bw;this.bc.height=bh;this.bg=this.bc.getContext('2d');
  this.NL=512;this.Ls=new Float32Array(this.NL);this.Lk=new Float32Array(this.NL);this.Lr=new Float32Array(this.NL);this.fr=0;}
 Aura.prototype.data=function(P){this.P=P;this.ke=new AuraCommon(this.ge,P,this.ke);this.ks=new AuraCommon(this.gs,P,this.ks);};
 Aura.prototype.render=function(back,front,t,still){
  var P=this.P,G=this.G,NL=this.NL,UM=1.3,uS=NL/UM,share=P.aura.share,cr=G.crop,self=this,n;
  this.ke.setWob(t);this.ks.setWob(t);this.fr++;var off=still?0:(this.fr*7919)&65535;   /* the grain moves with the frame; a still scene holds one grain */
  for(n=0;n<NL;n++){var u=n/uS,sh=0,rp=0,s,p;
   for(s=0;s<3;s++){var c=(t/6+s/3)%1,pos=.13+c*.78,e=(u-pos)/(.045+.07*c);sh+=Math.exp(-e*e)*Math.pow(1-c,1.35);}
   for(p=0;p<2;p++){var c2=((t/3.6)+p*.5)%1,e2=(u-c2*1.05)/.075;rp+=Math.exp(-e2*e2)*Math.pow(1-c2,1.25);}
   var q=1-u*u;this.Ls[n]=sh;this.Lk[n]=u<1?q*q:0;this.Lr[n]=rp;}
  var Lk=this.Lk,Ls=this.Ls,Lr=this.Lr;
  function kL(u){var i=u*uS;return i<0?Lk[0]:i>=NL-1?0:Lk[i|0];}
  function sL(u){var i=u*uS;return i<0?Ls[0]:i>=NL-1?0:Ls[i|0];}
  /* the shell layer, half device resolution */
  {var k=this.ks,Gs=this.gs,w=this.ws,d=w.d,band=Gs.band,DF=Gs.DF,WW=Gs.WW,AR=AURA_R*GAIN_REACH,rpk=.35+1.7*share;
   for(n=0;n<band.length;n++){var i=band[n],r=(i/WW)|0,u0=DF[i]/AR,A=0,shv=0;
    for(var tp=0;tp<4;tp++){var ta=k.tapA[tp];if(ta<=0)continue;var wb=k.wob[tp][r];A+=ta*kL(u0-wb);shv+=ta*sL(u0-wb*.6);}
    var ri=u0*uS,dr=(ri<NL-1?Lr[ri|0]:0)*k.dgr[r]*rpk;
    var va=.52*(A*.20+shv*.8+dr*.55*A)*k.boost[r]*k.vert[r];
    var o=i*4,R=k.colRow[r*3],Gc=k.colRow[r*3+1],B=k.colRow[r*3+2],dn=DTILE[(n+off)&65535];
    if(va<=0){d[o+3]=0;continue;}
    var a=tone(va*1.45),hot=a*a*a*.2;
    d[o]=clampf(R+(255-R)*hot+dn,0,255);d[o+1]=clampf(Gc+(255-Gc)*hot+dn,0,255);d[o+2]=clampf(B+(255-B)*hot+dn,0,255);d[o+3]=clampf(a*236+dn*.7,0,255);}
   w.g.putImageData(w.im,0,0);}
  /* the edge layer, device pixels */
  {var ke=this.ke,Ge=this.ge,we=this.we,de=we.d,bandE=Ge.band,DFe=Ge.DF,WWe=Ge.WW,ARe=AURA_R*GAIN_REACH,NX=Ge.NX,NY=Ge.NY,spa=this.spa,cpa=this.cpa,spb=this.spb,cpb=this.cpb,LX=-.52,LY=-.85;
   var tc1=Math.cos(t*.35),ts1=Math.sin(t*.35),tc2=Math.cos(t*.27),ts2=Math.sin(t*.27),um0r=this.um0,tp0=t*.045,r2;
   for(r2=0;r2<Ge.WH;r2++)um0r[r2]=.075+.012*Math.sin(TAU*(t/8+Ge.rowY[r2]*.7));
   for(n=0;n<bandE.length;n++){var i2=bandE[n],rr=(i2/WWe)|0,uu=DFe[i2]/ARe,y=Ge.rowY[rr],nx=NX[i2],ny=NY[i2];
    var R2=ke.colRow[rr*3]/255,G2=ke.colRow[rr*3+1]/255,B2=ke.colRow[rr*3+2]/255,V=ke.vert[rr],Bo=ke.boost[rr];
    var nz=.5+.25*(spa[n]*tc1+cpa[n]*ts1)+.25*(spb[n]*tc2-cpb[n]*ts2),brk=.55+.45*sm(.18,.78,nz);
    var um0=um0r[rr],sg=.036*(.75+.5*nz),isg=1/sg,s0=0,s1=0,s2=0,rim=0;
    for(var tq=0;tq<4;tq++){var tA=ke.tapA[tq];if(tA<=0)continue;var um=um0+ke.wob[tq][rr]*.55;
     s0+=tA*gl((uu-(um-.016))*isg);s1+=tA*gl((uu-um)*isg);s2+=tA*gl((uu-(um+.016))*isg);rim+=tA*gl((uu-(um+sg*1.05))*isg*2);}
    var lit=clampf(nx*LX+ny*LY,0,1),ph=1.9*uu+.55*y+.5*(nx*.8+ny*.3)+tp0;
    var fr=.5+.5*COSL(ph),fg=.5+.5*COSL(ph+.333),fb=.5+.5*COSL(ph+.667);
    var mi=.44,cw=1.3*brk,rk=rim*(.22+.95*lit)*.8;
    var pr=V*Bo*cw*(s0*(R2*(1-mi)+fr*mi)+rk),pg=V*Bo*cw*(s1*(G2*(1-mi)+fg*mi)+rk),pb2=V*Bo*cw*(s2*(B2*(1-mi)+fb*mi)+rk);
    var o2=i2*4,mm=Math.max(pr,pg,pb2),dn2=DTILE[(n*3+off)&65535];
    if(mm<=0){de[o2+3]=0;continue;}
    var a2=tone(mm*1.45);
    de[o2]=clampf(pr/mm*255+dn2,0,255);de[o2+1]=clampf(pg/mm*255+dn2,0,255);de[o2+2]=clampf(pb2/mm*255+dn2,0,255);de[o2+3]=clampf(a2*238+dn2*.7,0,255);}
   var bx=Ge.box;we.g.putImageData(we.im,0,0,bx[0],bx[1],bx[2],bx[3]);}
  /* compose */
  back.globalCompositeOperation='lighter';back.imageSmoothingEnabled=true;back.imageSmoothingQuality='high';
  var breath=.93+.07*Math.sin(TAU*((t*P.osc.rate+K.op0)*.5)),bS=this.gs.box,bE=this.ge.box;
  back.globalAlpha=breath;
  back.drawImage(this.ws.c,bS[0],bS[1],bS[2],bS[3],cr.x+bS[0]/this.gs.sx,cr.y+bS[1]/this.gs.sy,bS[2]/this.gs.sx,bS[3]/this.gs.sy);
  back.drawImage(this.we.c,bE[0],bE[1],bE[2],bE[3],cr.x+bE[0]/this.ge.sx,cr.y+bE[1]/this.ge.sy,bE[2]/this.ge.sx,bE[3]/this.ge.sy);
  back.globalAlpha=1;
  /* one half device resolution bloom buffer of the lit edge, smoothed on the way up */
  var b=this.bg,bw=this.bc.width,bh=this.bc.height;b.globalCompositeOperation='source-over';b.clearRect(0,0,bw,bh);
  b.drawImage(this.we.c,bE[0],bE[1],bE[2],bE[3],bE[0]/this.ge.WW*bw,bE[1]/this.ge.WH*bh,bE[2]/this.ge.WW*bw,bE[3]/this.ge.WH*bh);
  front.globalCompositeOperation='lighter';front.imageSmoothingEnabled=true;front.imageSmoothingQuality='high';
  front.globalAlpha=.6;front.drawImage(this.bc,cr.x,cr.y,cr.w,cr.h);front.globalAlpha=1;
  this.stat={band:this.ge.band.length,shellBand:this.gs.band.length,wsE:this.ge.ws,wsS:this.gs.ws};};

 /* ---------- the torus, round 3 ---------- */
 function Torus(G,P,gov){
  this.G=G;var SC=P.SC,u=G.u,j;
  var yt=-1.34, yb=G.feetY+3.59/G.AB, ym=(yt+yb)/2, h=(yb-yt)/2;
  this.Y=new Float32Array(J);this.R0=new Float32Array(J);this.RB=new Float32Array(J);this.cl=new Array(J);
  for(j=0;j<J;j++){var y=yt+(yb-yt)*j/(J-1);this.Y[j]=y;this.RB[j]=Math.sqrt(Math.max(0,1-Math.pow((y-ym)/h,2)));this.cl[j]=colAtY(SC,y,[0,0,0]);}
  this.RMAXPX=RMAX*G.z;
  this.data(P);
  this.gj=Array.prototype.map.call(this.Y,function(y){return [0,1,2,3,4,5,6].map(function(k){return P.gk(y,k);});});
  this.nsh=gov>=2?1:SHELLS.length;
  this.PX=[];this.PY=[];for(j=0;j<SHELLS.length;j++){this.PX.push(new Float32Array(M*J));this.PY.push(new Float32Array(M*J));}
  this.mcos=new Float32Array(M);this.msin=new Float32Array(M);this.theta=new Float32Array(M);for(j=0;j<M;j++)this.theta[j]=j/M*TAU;
  this.ml=new Int16Array(M);this.ca=new Float32Array(M);this.sa=new Float32Array(M);this.c2=new Float32Array(M);this.s2=new Float32Array(M);
  this.vec=[];for(j=0;j<28;j++){var yy=lerp(-1.3,1.2,j/27),vc=lift(colAtY(SC,yy,[0,0,0]),.38);this.vec.push('rgb('+(vc[0]|0)+','+(vc[1]|0)+','+(vc[2]|0)+')');}
  this.glC=glowSprite(lift(SC[6],.4),64);this.glF=glowSprite(lift(SC[0],.4),64);
  var r=rng(11);this.parts=[];for(j=0;j<240;j++)this.parts.push({th:r()*TAU,sh:.35+r()*.65,ph:r(),sp:.85+r()*.3,sz:.6+r()*.9,z:r()});
  this.fit([P]);
  this.SH=SHELLS.map(function(s){return {s:s.s,ms:s.ms,a:s.a,lw:s.lw};});
  this.po={x:0,y:0,front:true,u:0,axis:false,yy:0};this.cnt=[0,0,0];this.rings=0;this.arrows=0;}
 /* what the reading sets: the wall's radius at every height and the speed of the loop */
 Torus.prototype.data=function(P){
  var T=P.torus,sh=new Float32Array(J),j,p;this.P=P;this.T=T;this.PER=6.5/T.V;
  for(j=0;j<J;j++)sh[j]=torusRadiusAt(T,this.Y[j]);
  for(p=0;p<4;p++){var c=sh.slice();for(j=1;j<J-1;j++)sh[j]=(c[j-1]+2*c[j]+c[j+1])/4;}   /* no folds: smoothed, never faceted */
  for(j=0;j<J;j++)this.R0[j]=this.RB[j]*sh[j]*this.RMAXPX;};
 /* the layer the lines are drawn on: the torus's own box, never the whole stage. The box is what the surface can reach, for every
    reading in L: the widest radius, the breath, the distortion's wobble and its lateral pull */
 Torus.prototype.fit=function(L){
  var G=this.G,self=this,P0=this.P,wpx=0,yt=this.Y[0],yb=this.Y[J-1];
  L.forEach(function(P){self.data(P);var T=P.torus,mR=0,sp=0,j;for(j=0;j<J;j++)if(self.R0[j]>mR)mR=self.R0[j];for(j=0;j<7;j++)sp+=Math.abs(T.pull[j]||0);
   wpx=Math.max(wpx,Math.ceil(mR*(1.22+.9*(T.turb||0))+GAIN_PULL*self.RMAXPX*.16*Math.min(1.5,sp)+40));});
  this.data(P0);
  var top=G.cy+yt*G.k*COST-70, bot=G.cy+yb*G.k*COST+70;
  this.box={x:Math.floor(G.cx-wpx),y:Math.floor(top),w:wpx*2,h:Math.ceil(bot-top)};
  var dp=Math.min(G.dpr,1.5);this.dp=dp;
  this.L=document.createElement('canvas');this.L.width=Math.round(this.box.w*dp);this.L.height=Math.round(this.box.h*dp);this.lg=this.L.getContext('2d');
  this.S1=document.createElement('canvas');this.S1.width=Math.ceil(this.box.w/(4*G.u));this.S1.height=Math.ceil(this.box.h/(4*G.u));this.s1=this.S1.getContext('2d');};
 /* the surface at time t: the engine's own breath (real Vitality) plus the distortion where tl says so */
 Torus.prototype.fill=function(t,scale,mstep,idxS,edge){
  var P=this.P,T=this.T,G=this.G,o=P.osc,ph=o.rate*t+K.op0,psi=.16*Math.sin(TAU*t/14),m,mi,j,k;
  var cx=G.cx,cy=G.cy,kk=G.k,dist=T.turb>0,mc=this.mcos,ms=this.msin,ml=this.ml,mn=0;
  for(m=0;m<M;m++){var th=this.theta[m]+psi;mc[m]=Math.cos(th);ms[m]=Math.sin(th);}
  for(m=0;m<M;m+=mstep){if(edge&&Math.abs(mc[m])<.92)continue;ml[mn++]=m;}
  var PX=this.PX[idxS],PY=this.PY[idxS],sc=SHELLS[idxS].s*scale,ca=this.ca,sa=this.sa,c2=this.c2,s2=this.s2;
  for(mi=0;mi<mn;mi++){m=ml[mi];var az=this.theta[m];ca[m]=Math.cos(az);sa[m]=Math.sin(az);c2[m]=Math.cos(2*az);s2[m]=Math.sin(2*az);}
  var br=Math.sin(ph*TAU),amp=o.amp*GAIN_WOB,wave=o.wave,RM=this.RMAXPX;
  for(j=0;j<J;j++){
   var y=this.Y[j],gj=this.gj[j],pull=0,S=0,C=0;
   var B=(ph+y/o.len)*TAU,sB=Math.sin(B),cB=Math.cos(B);
   var jit=0;if(T.turb>0)jit=T.turb*.5*Math.sin(TAU*(ph*2.618+y*2.3))*Math.sin(TAU*(ph*1.618-y*3.7));
   var w0=1+amp*((1-wave)*br+jit);
   if(dist){for(k=0;k<7;k++){var gk=gj[k];pull+=T.pull[k]*gk*Math.sin(TAU*(.27*t+.31*k));var a=T.tl[k]*gk,A=TAU*(.42*t+.23*k)+3.2*y;S+=a*Math.sin(A);C+=a*Math.cos(A);}
    pull*=GAIN_PULL*RM*.16;}
   var dk=dist?T.turb*CHAR_OSC_AMP1*GAIN_DIST:0,px0=pull*Math.min(1,this.R0[j]/(RM*.3)),yy=cy+y*kk*COST,R0=this.R0[j]*sc;
   for(mi=0;mi<mn;mi++){m=ml[mi];
    var w=w0+amp*wave*(sB*ca[m]-cB*sa[m]);
    if(dist)w+=dk*(S*c2[m]+C*s2[m]);
    var r=R0*w,X=r*mc[m],Z=r*ms[m];
    PX[m*J+j]=cx+X+px0;PY[m*J+j]=yy+Z*SINT;}}
  return mn;};
 Torus.prototype.pulse=function(u,t,off){
  var ph=(((t/this.PER+K.ph0)%1+1)%1+off)%1,s=0;
  for(var p=0;p<3;p++){var q=(ph+p/3)%1;q=lerp(q,q*q*(3-2*q),.55);var d=(u-q)/(u>q?FIELD.head:FIELD.tail);s+=Math.exp(-d*d);}
  return s;};
 /* the meridians, two heights to a stroke: a pulse is eight heights wide and a colour changes over twenty, so a polyline through two
    segments reads as the one it replaces and costs half the strokes */
 Torus.prototype.strokeMesh=function(g,idxS,side,mstep,alphaScale,lw,t,pulses,off,ghost,still){
  var PX=this.PX[idxS],PY=this.PY[idxS],mc=this.mcos,ms=this.msin,j,m,grp,cnt=0;
  g.lineWidth=lw;g.lineCap='butt';
  for(j=0;j<J-1;j+=2){
   var two=j+2<=J-1,jm=two?j+1:j,uu=(two?j+1:j+.5)/(J-1),pl=pulses?this.pulse(uu,t,off):0,env=clampf(this.R0[jm]/this.RMAXPX*2.6+.10,.1,1);
   var al=(ghost?1:(still?.2:(FIELD.line+.5*Math.min(1,pl))))*env*alphaScale*(1+.4*(1-uu)*(1-uu))*1.25;
   if(al<.012)continue;
   var c=this.cl[jm],kx=pulses?Math.min(.55,pl*.5):.25,cc=lift(c,.14+kx*.7),a0=Math.min(.5,al),bands=ghost?FIELD.ghost:FIELD.edge;
   for(grp=0;grp<bands.length;grp++){var bd=bands[grp];
    g.strokeStyle='rgba('+(cc[0]|0)+','+(cc[1]|0)+','+(cc[2]|0)+','+(a0*bd[2]).toFixed(3)+')';
    g.beginPath();var any=false;
    for(m=0;m<M;m+=mstep){var front=ms[m]>=0;if(front!==side)continue;var am=Math.abs(mc[m]);if(am<bd[0]||am>=bd[1])continue;var a=m*J+j;g.moveTo(PX[a],PY[a]);g.lineTo(PX[a+1],PY[a+1]);if(two)g.lineTo(PX[a+2],PY[a+2]);any=true;}
    if(any)g.stroke();}}
  return cnt;};
 /* a light on the loop: down the wall (axis false) or up the spine (axis true). yy is figure units. */
 Torus.prototype.partPos=function(pt,t,out){
  var T=this.T,G=this.G,L1=.66,p=((pt.ph+(t/this.PER+K.ph0)*pt.sp)%1+1)%1,y,r;
  if(p<L1){var u=p/L1;u=lerp(u,u*u*(3-2*u),.5);var jf=u*(J-1),j=Math.min(J-2,jf|0),f=jf-j;
   y=lerp(this.Y[j],this.Y[j+1],f);
   r=lerp(this.R0[j],this.R0[j+1],f)*pt.sh*(1+GAIN_WOB*(charOscAt(this.P.osc,y,this.P.osc.rate*t+K.op0,pt.th,T.turb)-1));
   var th=pt.th+.16*Math.sin(TAU*t/14);out.x=G.cx+r*Math.cos(th);var Z=r*Math.sin(th);
   out.y=G.cy+y*G.k*COST+Z*SINT;out.front=Z>=0;out.u=u;out.axis=false;}
  else{var v=(p-L1)/(1-L1);v=v*v*(3-2*v);y=lerp(this.Y[J-1]-.02,this.Y[0]+.02,v);
   var th2=pt.th*2+t*.8;r=2.4*Math.sin(th2)*(1-.4*v)*G.u;out.x=G.cx+r;out.y=G.cy+y*G.k*COST;out.front=true;out.u=1-v;out.axis=true;}
  out.yy=y;out.p=p;return out;};
/* every light's three trailing taps, computed once a frame and drawn in both passes */
 Torus.prototype.taps=function(t){
  var n=this.parts.length*3,q=this.po,i,tr;
  if(!this.TX){this.TX=new Float32Array(n);this.TY=new Float32Array(n);this.TF=new Int8Array(n);this.TA=new Int8Array(n);this.TU=new Float32Array(n);this.TC=new Uint8Array(n);this.TS=new Float32Array(n);}
  for(i=0;i<this.parts.length;i++){var pt=this.parts[i];
   for(tr=0;tr<3;tr++){var k=i*3+tr;this.partPos(pt,t-tr*FIELD.trail,q);
    this.TX[k]=q.x;this.TY[k]=q.y;this.TF[k]=q.front?1:0;this.TA[k]=q.axis?1:0;this.TC[k]=clampf(Math.round((q.yy+1.3)/2.5*27),0,27);
    this.TU[k]=this.pulse(q.u,t,0);this.TS[k]=(5+8*pt.sz)*(.8+.4*pt.z);}}};
 /* the record of the lights, what the gate reads: which channel, which height */
 Torus.prototype.record=function(t,F){
  var n=this.parts.length,q=this.po;
  if(!F.y||F.y.length!==n){F.y=new Float32Array(n);F.side=new Int8Array(n);F.tv=new Float32Array(n);}
  for(var i=0;i<n;i++){this.partPos(this.parts[i],t,q);F.y[i]=q.yy;F.side[i]=q.axis?1:-1;F.tv[i]=q.p;}
  F.n=n;F.period=this.PER;F.rate=1/this.PER;F.V=this.T.V;F.yTop=this.Y[0]+.02;F.yBot=this.Y[J-1];F.clock=((t/this.PER+K.ph0)%1+1)%1;F.t=t;F.still=false;};
 /* reduced motion: the path, dim, with arrowheads for the way the flow goes, and no light at all */
 Torus.prototype.arrowsStill=function(g,side){
  var G=this.G,PX=this.PX[0],PY=this.PY[0],mc=this.mcos,ms=this.msin,n=0,u=G.ul;
  g.lineWidth=1.3;g.lineCap='round';
  function head(x,y,dx,dy,al,col){var L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;var s=6*u,ca=.8,sa=.6;
   g.strokeStyle='rgba('+(col[0]|0)+','+(col[1]|0)+','+(col[2]|0)+','+al+')';g.beginPath();
   g.moveTo(x-s*(dx*ca-dy*sa)+dx*s*.5,y-s*(dy*ca+dx*sa)+dy*s*.5);g.lineTo(x+dx*s*.5,y+dy*s*.5);g.lineTo(x-s*(dx*ca+dy*sa)+dx*s*.5,y-s*(dy*ca-dx*sa)+dy*s*.5);g.stroke();}
  var marks=[.18,.36,.54,.72,.9],mm=[6,30,54,78];
  if(side){for(var a=0;a<mm.length;a++){var m=mm[a],f=ms[m]>=0;if(!f)continue;
   for(var q=0;q<marks.length;q++){var j=Math.min(J-2,Math.round(marks[q]*(J-1))),i=m*J+j,col=lift(this.cl[j],.4);
    head(PX[i],PY[i],PX[i+1]-PX[i],PY[i+1]-PY[i],.7,col);n++;}}
   /* the spine: up, from under the feet to the crown */
   var cx=G.cx;g.strokeStyle='rgba(200,215,230,.16)';g.lineWidth=1;g.beginPath();g.moveTo(cx,G.cy+this.Y[J-1]*G.k*COST);g.lineTo(cx,G.cy+this.Y[0]*G.k*COST);g.stroke();
   for(var s=0;s<5;s++){var yy=lerp(this.Y[J-1],this.Y[0],(s+.5)/5),jj=clampf(Math.round((yy-this.Y[0])/(this.Y[J-1]-this.Y[0])*(J-1)),0,J-1);
    head(cx,G.cy+yy*G.k*COST,0,-1,.7,lift(this.cl[jj],.4));n++;}}
  return n;};
 Torus.prototype.render=function(back,front,t,still){
  var G=this.G,P=this.P,T=this.T,bx=this.box,dp=this.dp,lg=this.lg,self=this,nsh=this.nsh,i,pt;
  for(i=0;i<nsh;i++)this.cnt[i]=this.fill(t,1,this.SH[i].ms,i);
  for(i=nsh;i<3;i++)this.cnt[i]=0;
  this.s1.clearRect(0,0,this.S1.width,this.S1.height);
  if(!still)this.taps(t);
  var u=G.u,ul=G.ul,pass=function(side,passA,dest){
   lg.setTransform(dp,0,0,dp,-bx.x*dp,-bx.y*dp);lg.clearRect(bx.x,bx.y,bx.w,bx.h);lg.globalCompositeOperation='source-over';
   /* the echoes first, under the live surface: where the chain is distorted the wobble leaves fading copies */
   if(P.echoS>0&&!still){for(var e=3;e>=1;e--){var tau=.19*e,sc=1+.016*e;
     self.fill(t-tau,sc,1,0,true);
     lg.save();self.strokeMesh(lg,0,side,1,P.echoS*FIELD.echo[e]*passA,(1.4+e*.5)*ul,t-tau,false,0,true,false);lg.restore();}
    self.fill(t,1,self.SH[0].ms,0);}
   for(var s=nsh-1;s>=0;s--){var A=self.SH[s];
    self.strokeMesh(lg,s,side,A.ms,A.a*passA,A.lw*ul,t,!still,s*.07,false,still);}
   if(still&&side===true)self.arrows=self.arrowsStill(lg,true);
   if(!still){
    /* each light is a short line along its own way, faint at the tail and bright at the head: a vector, not a puff */
    var TX=self.TX,TY=self.TY,TF=self.TF,TA=self.TA,TU=self.TU,TC=self.TC,TS=self.TS,nT=self.parts.length*3;
    lg.lineCap='round';
    for(var q=0;q<nT;q+=3){
     var axis=TA[q]===1,sideOk=axis?(side===true):((TF[q]===1)===side);if(!sideOk)continue;
     var x0=TX[q],y0=TY[q],x1=TX[q+1],y1=TY[q+1],x2=TX[q+2],y2=TY[q+2];
     if(Math.abs(x0-x2)+Math.abs(y0-y2)>220*u)continue;   /* a light that has just gone round the loop has no line yet */
     var edgeK=axis?1:1-.6*sm(.82,1,Math.abs(x0-G.cx)/(self.RMAXPX*1.15));
     var al=(axis?.3:1)*passA*(.55+.45*Math.min(1,TU[q]*1.5+.35))*(TF[q]===1?1:.7)*edgeK,hx=(x0+x1)/2,hy=(y0+y1)/2;
     lg.strokeStyle=self.vec[TC[q]];lg.lineWidth=(.8+TS[q]*.07)*ul;
     lg.globalAlpha=Math.min(.9,al*.5);lg.beginPath();lg.moveTo(x2,y2);lg.quadraticCurveTo(x1,y1,x0,y0);lg.stroke();
     lg.globalAlpha=Math.min(.95,al*1.1);lg.beginPath();lg.moveTo(hx,hy);lg.quadraticCurveTo((hx+x0)/2,(hy+y0)/2,x0,y0);lg.stroke();}}
   lg.globalAlpha=1;
   /* onto the canvas: this half, and a copy into the two bloom buffers */
   dest.globalCompositeOperation='lighter';dest.globalAlpha=1;dest.drawImage(self.L,bx.x,bx.y,bx.w,bx.h);
   self.s1.globalCompositeOperation='lighter';self.s1.drawImage(self.L,0,0,self.S1.width,self.S1.height);};
  pass(false,.5,back);
  pass(true,.62,front);
  if(!still){
   /* the crown pours; the feet take it back. Light sits only where the pulse is */
   var crownE=Math.min(1,this.pulse(0,t,0)*.9)+.16,feetE=Math.min(1,this.pulse(.985,t,0)*.9)+.10;
   var cyC=G.cy+this.Y[0]*G.k*COST,cyF=G.cy+this.Y[J-1]*G.k*COST,s;
   front.globalCompositeOperation='lighter';
   s=(70+60*crownE)*u;front.globalAlpha=FIELD.glow*crownE;front.drawImage(this.glC,G.cx-s/2,cyC-s/2,s,s);
   s=(60+50*feetE)*u;front.globalAlpha=FIELD.glow*.9*feetE;front.drawImage(this.glF,G.cx-s/2,cyF-s/2,s,s);}
  /* the bloom, only from what was drawn */
  front.globalCompositeOperation='lighter';
  front.globalAlpha=FIELD.bloom;front.drawImage(this.S1,bx.x,bx.y,bx.w,bx.h);front.globalAlpha=1;};

 /* ---------- canvases, sizing, the loop ---------- */
 function ensureCanvas(c,w,h,dpr){if(c.width!==w||c.height!==h){c.width=w;c.height=h;}}
 function frontMount(st){
  if(K.front&&K.front.parentNode===st)return K.front;
  var cv=document.createElement('canvas');cv.id='avnf';cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:6;pointer-events:none;mix-blend-mode:screen';
  var iq=document.getElementById('iq');if(iq&&iq.parentNode===st)st.insertBefore(cv,iq.nextSibling);else st.appendChild(cv);
  return K.front=cv;}
 function frontOff(){if(K.front&&K.front.parentNode)K.front.parentNode.removeChild(K.front);K.front=null;}
 function stop(){if(K.raf)cancelAnimationFrame(K.raf);K.raf=0;K.on=false;K.tor=null;K.aur=null;K.flow=null;K.gkey='';K.cov=null;K.ez=null;frontOff();}
 /* the scene is rebuilt when the figure, the stage or the reading moves */
 function build(S){
  var G=geometry(S.sr,S.path,S.m,S.dpr,S.gkey);if(!G)return false;
  K.G=G;K.ez=null;K.ph0=K.op0=0;K.P=profile(S.r,S.rd);K.gkey=S.gkey;
  K.aur=S.aura?new Aura(G,K.P,K.gov):null;
  K.tor=S.torus?new Torus(G,K.P,K.gov):null;
  K.flow=K.flow||{y:null,n:0,still:false};
  return true;}
 function render(t,still){
  var t0=performance.now(),G=K.G,dpr=G.dpr,sr=G.sr,w=Math.round(sr.width*dpr),h=Math.round(sr.height*dpr);
  ensureCanvas(K.back,w,h);ensureCanvas(K.front,w,h);
  var b=K.back.getContext('2d'),f=K.front.getContext('2d');
  b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,w,h);f.setTransform(1,0,0,1,0,0);f.clearRect(0,0,w,h);
  b.setTransform(dpr,0,0,dpr,0,0);f.setTransform(dpr,0,0,dpr,0,0);
  if(K.aur)K.aur.render(b,f,t,still);
  if(K.tor){K.tor.render(b,f,t,still);
   if(!still){K.tor.record(t,K.flow);}
   else{var F=K.flow;F.n=0;F.still=true;F.arrows=K.tor.arrows;F.period=K.tor.PER;F.rate=1/K.tor.PER;F.V=K.tor.T.V;F.t=0;F.clock=0;}}
  else if(K.flow){K.flow.n=0;}
  K.ms=performance.now()-t0;K.nf++;
  K.stat={ms:K.ms,gov:K.gov,aura:!!K.aur,torus:!!K.tor,meridians:K.tor?K.tor.cnt.slice():[0,0,0],rings:0,dpr:dpr,echoes:(K.tor&&K.P.echoS>0&&!still)?3:0,
   wsE:K.aur?K.aur.ge.ws:0,wsS:K.aur?K.aur.gs.ws:0,bloom:K.aur?[K.aur.bc.width,K.aur.bc.height]:null};
  return K.ms;}
 /* the governor: over a frame of 16.6 ms on average, cap the shells at half a CSS pixel, then drop the inner torus shells */
 function govern(ms){
  K.acc=K.acc*.9+ms*.1;if(K.nf<12||K.gov>=2)return;
  if(K.acc>BUDGET){K.gov++;K.acc=0;K.nf=0;rebuild();}}
 function rebuild(){if(!K.G)return;K.aur=K.wantA?new Aura(K.G,K.P,K.gov):null;K.tor=K.wantT?new Torus(K.G,K.P,K.gov):null;}
 function live(){return K.st&&K.st.isConnected&&K.st.getClientRects().length&&K.on;}
 function frame(ts){
  K.raf=0;if(!live())return;
  var gap=K.last?(ts-K.last)/1000:0,dt=clampf(gap,0,.05);K.last=ts;
  if(K.still){return;}
  /* behind an open release nothing is drawn, 25 December: one frame for a picture not drawn yet, then a look four
     times a second for the release having closed, so every way of closing it brings the scene back */
  if(covered()){
   if(K.cov!==K.gkey){K.cov=K.gkey;render(K.t,false);}
   K.last=0;K.wait=setTimeout(function(){K.wait=0;if(!K.raf&&live())K.raf=requestAnimationFrame(frame);},250);return;}
  K.cov=null;
  easeStep(clampf(gap,0,.25));K.t+=dt;render(K.t,false);govern(K.ms);
  K.raf=requestAnimationFrame(frame);}
 /* the gate's hand on the clock: n seconds of scene, deterministic, nothing waits on a frame */
 function step(dt){if(!K.G||!K.back)return 0;easeStep(dt);K.t+=dt;return render(K.still?0:K.t,K.still);}
 function sync(S){
  var st=S.st;K.st=st;K.wantA=S.aura;K.wantT=S.torus;
  var still=(typeof rbStill==='function')&&rbStill();
  /* behind an open release the scene keeps the reading the person came in with */
  if(!still&&covered()&&K.seen&&K.seen.pid===pidNow()&&dataKey(S.r)!==K.seen.k){var hr=null;try{hr=stageRead(K.seen.r);}catch(e){}if(hr){S.r=K.seen.r;S.rd=hr;}}
  note(S.r);
  var was=K.was,rd=S.rd;if(!covered())K.was=null;
  S.geo=[S.sr.width,S.sr.height,S.dpr,S.m.a.toFixed(4),(S.m.e-S.sr.left).toFixed(1),(S.m.f-S.sr.top).toFixed(1),S.path.getAttribute('d').length,S.aura?1:0,S.torus?1:0,still?1:0].join('|');
  S.gkey=[S.geo,rd.aura.level.toFixed(5),rd.aura.weights.map(function(v){return v.toFixed(4);}).join(),rd.torus.V.toFixed(4),rd.torus.turb.toFixed(4),rd.torus.G.toFixed(4),
   (S.r&&+S.r.X||0).toFixed(4)].join('|');
  K.back=S.back;
  if(S.gkey!==K.gkey||!K.G){
   var E=!still&&!covered()&&was&&was.k===dataKey(S.r)?easeFrom(was,S):null;
   if(!E){if(!build(S))return;}
   else{
    if(K.G&&K.geoK===S.geo){K.gkey=S.gkey;}   /* the scene already standing carries on from where it is */
    else{if(!build(S))return;applyP(E.a);}
    if(K.tor)K.tor.fit([E.a,E.b]);K.ez=E;K.eased=(K.eased||0)+1;}
   K.geoK=S.geo;}
  frontMount(st);K.still=still;K.on=true;
  if(still){if(K.drawn!==S.gkey){K.t=0;render(0,true);K.drawn=S.gkey;}return;}
  K.drawn=null;
  if(!K.raf){clearTimeout(K.wait);K.wait=0;K.last=0;K.raf=requestAnimationFrame(frame);}}
 return {sync:sync,stop:stop,step:step,
  get flow(){return K.flow;},get stat(){return K.stat;},get gov(){return K.gov;},set gov(v){if(v!==K.gov){K.gov=v;rebuild();}},get ms(){return K.ms;},
  get canvas(){return K.front;},get back(){return K.back;},get running(){return !!K.raf;},get still(){return K.still;},
  get ease(){return K.ez?{t:K.ez.t,seats:K.ez.seats.slice(),d:K.ez.d.slice(),q:K.P.q||null}:null;},get eased(){return K.eased||0;},get P(){return K.P;},note:note,EZ:{hold:EZ_HOLD,dur:EZ_DUR,step:EZ_STEP},
  get tor(){return K.tor;},get aur(){return K.aur;},get t(){return K.t;},get geo(){return K.G;},get budget(){return BUDGET;},
  J:J,M:M,SHELLS:SHELLS,FIELD:FIELD,GRAIN:GRAIN,GAIN_REACH:GAIN_REACH,GAIN_WOB:GAIN_WOB,GAIN_DIST:GAIN_DIST};
})();

