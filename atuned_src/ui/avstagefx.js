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
  cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:4;pointer-events:none';
  var iq=document.getElementById('iq'); st.insertBefore(cv,iq&&iq.parentNode===st?iq:st.firstChild);
  return K.cv=cv;}
 function paint(r){
  if(typeof avBadgePlace==='function')avBadgePlace();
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
  var cv=mount(st), sr=cv.getBoundingClientRect(), dpr=atuDpr(2);
  var w=Math.round(sr.width*dpr), h=Math.round(sr.height*dpr);
  if(cv.width!==w||cv.height!==h){cv.width=w; cv.height=h;}
  if(!rd){ hideOld(false); AVX.stop(); K.last={edges:[],scale:m.a,dpr:dpr}; K.key='none'; return;}
  var edges=bands(rd.bands), wts=rd.weights||[], wmax=Math.max.apply(null,wts.concat([0])), glow=[];
  edges.forEach(function(e){glow[e.k]=wmax>0?clamp((wts[e.k]||0)/wmax,0,1):0;});
  var drawA=wA&&edges.length>0;
  hideOld(drawA);
  /* THE BANDS ARE THE ENGINE'S, THE DRAWING IS AVX'S. bands() and bandStack say how deep each seat's share is
     (rules 326 and 327) and AVX draws one contour line at each depth. */
  K.last={edges:edges, scale:m.a, dpr:dpr, unit:UNIT, unit0:UNIT0, width:WIDTH, T:rd.bands.T, level:rd.aura.level, shares:rd.bands.shares.share.slice(), lit:rd.lit.slice(),
   weights:wts.slice(), glow:glow, mode:'wire'};
  K.key='avx';
  if(!drawA&&!wT){AVX.stop();var c0=cv.getContext('2d');c0.clearRect(0,0,cv.width,cv.height);return;}
  AVX.sync({st:st,back:cv,path:path,m:m,sr:sr,dpr:dpr,r:r||computeSeen(),rd:rd,aura:drawA,torus:wT});}
 return {set soft(v){K.soft=!!v;}, get soft(){return K.soft;}, UNIT:UNIT, UNIT0:UNIT0, WIDTH:WIDTH, ORDER:ORDER, bands:bands, paint:paint, off:off, get last(){return K.last;}, get canvas(){return K.cv;}};
})();

/* ============================================================
   THE AVATAR'S FIELD AS WIRE, 26 December, his words: "The avatar kind of
   torus field is still too aggressive. It just needs to look more
   two-dimensional, clean wire animated and less visual effecty." One
   namespaced module, AVX. It replaces round 3's three tilted shells, its
   lights, bloom, echoes and the iridescent edge with its volumetric shells.

   ENERGY. A torus seen flat from the front: seven even loops a side that
   leave the crown and return at the feet, left and right the same curve
   mirrored. The colour is the seven seat colours down the height, at low
   strength. How wide the outer loop stands is the engine's torusRadiusAt,
   averaged over the height, so a wider field still reads wider.

   AURIC. Contour lines that follow the body's outline, one a seat band, at
   bandStack's own depths (AVSF.bands, rules 326 and 327: the weakest
   innermost, a seat with no data no line). A seat not lit is drawn dim. AIR
   px of clear ground stands between the outline and the first band. Each is a
   real path, traced off the outline's distance field, never a picture of one.

   ONE HAND WITH THE FIELD AND THE BODY. Flat solid colour, one weight, round
   caps, and one short lighter dash travelling along each line: the Field's own
   dash (PULSE_LEN), its speed curve (pulseSpeed, ui/wheel.js) and its lift
   toward white. The speed reads the engine's torusField current V, as the
   loop did. Reduced motion and Quiet: the lines alone, still.

   BEHIND THE BODY, ALWAYS. One canvas, #avsf, under the figure, at the
   screen's own density, drawn plain (no scaled buffer, blend, blur, glow or
   grain), and the body's outline is cut out of it, so the field never crosses
   the figure or its points.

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
 /* LOOPS a side; IN is the innermost loop's width over the outermost's; REACH is the outer half width in world units at
    a mean radius of 1; AIR the clear px off the outline; CUT the px past the outline that the field is kept out of;
    LIFT how far a dash is taken toward white, the Field's (ui/wheel.js, pulses) */
 var LOOPS=7, IN=.34, REACH=36, AIR=5, CUT=3, J=100, LIFT=.42;
 var LINE=.3, LIT=.8, BAND=.42, DIM=.18, BLIT=.85, BDIM=.4;
 var K={st:null,back:null,raf:0,t:0,last:0,on:false,wantA:false,wantT:false,still:false,P:null,G:null,gkey:'',
  ms:0,flow:null,stat:{},tor:null,aur:null,
  f:null,seen:null,was:null,ez:null};
 var EZ_HOLD=.4, EZ_DUR=1.2, EZ_STEP=.06;
 var clampf=function(v,a,b){return v<a?a:v>b?b:v;}, lerp=function(a,b,t){return a+(b-a)*t;};
 function rgba(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')';}
 function seatHex(k){return PAL_FIELD[AVSF.ORDER[k]];}
 function lifted(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+[n>>16,n>>8&255,n&255].map(function(v){return Math.round(v+(255-v)*LIFT);}).join(',')+','+a+')';}

 /* ---------- the profile: everything real ---------- */
 function profile(r,rd){
  var c=[null,null,null,null,null,null,null];
  AVSF.bands(rd.bands).forEach(function(e){c[e.k]=e.c;});
  return {rd:rd,aura:rd.aura,torus:rd.torus,vit:clampf(+(r&&r.X)||0,0,1),c:c,lit:rd.lit};}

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
  P.vit=lerp(a.vit,b.vit,g);
  P.c=b.c.map(function(z,i){return z==null?null:lerp(a.c[i]==null?z:a.c[i],z,q[i]);});
  P.mix=g;P.q=q;return P;}
 /* new numbers on the standing scene. Each dash keeps its place as a share of its line, so nothing jumps */
 function applyP(P){
  K.P=P;
  if(K.aur)K.aur.data(P);if(K.tor)K.tor.data(P);}
 function easeStep(dt){var E=K.ez;if(!E)return;E.t+=dt;var x=E.t-EZ_HOLD;if(x<=0)return;if(x>=EZ_DUR)return easeEnd();applyP(mixP(E,x));}
 function easeEnd(){var E=K.ez;if(!E)return;K.ez=null;applyP(E.b);}
 ['pointerdown','keydown'].forEach(function(n){document.addEventListener(n,easeEnd,{capture:true,passive:true});});

 /* ---------- geometry: the figure's own fit, the body path's own screen matrix ---------- */
 function geometry(sr,path,m,dpr,key){
  var el=AVF&&AVF.el, fr=el&&el.getBoundingClientRect();
  if(!fr||!fr.width)return null;
  var fit=avFigFit(fr.width,fr.height), G=CHAR_SEAT_Y, AB=(PMYP.root-PMYP.crown)/(G[0]-G[6]);
  var G0={dpr:dpr,sr:sr,k:fit.k,fx:fr.left-sr.left+fit.cx,cy:fr.top-sr.top+fit.cy,feetY:fit.feetY,z:fit.k/AB,px:m.a,key:key};
  /* the middle stands on a device pixel's middle, so a line and its mirror are the same pixels */
  G0.cx=(Math.round((fr.left-sr.left+fit.cx)*dpr-.5)+.5)/dpr;
  var body=new Path2D();
  body.addPath(new Path2D(path.getAttribute('d')),new DOMMatrix([m.a,m.b,m.c,m.d,m.e-sr.left,m.f-sr.top]));
  G0.body=body;
  var br=path.getBoundingClientRect();
  G0.box={left:br.left-sr.left,top:br.top-sr.top,bottom:br.bottom-sr.top,width:br.width,half:br.width/2};
  /* where the badges stand (ui/avatarui.js): the field stops short of them, beside the figure or under it */
  G0.right=sr.width;G0.foot=sr.height;
  Array.prototype.forEach.call(document.querySelectorAll('#avbody .avbg-b'),function(e){var q=e.getBoundingClientRect();if(!q.width)return;
   if(q.top>br.bottom-4)G0.foot=Math.min(G0.foot,q.top-sr.top);else G0.right=Math.min(G0.right,q.left-sr.left);});
  return G0;}
 /* ---------- Auric: contour lines off the outline ---------- */
 /* the exact distance field, Felzenszwalb */
 function edt(inside,WW,WH){var INF=1e20,n0=Math.max(WW,WH),f=new Float64Array(n0),d=new Float64Array(n0),v=new Int32Array(n0),z=new Float64Array(n0+1),out=new Float32Array(WW*WH);
  function run(n){var k=0,q,s;v[0]=0;z[0]=-INF;z[1]=INF;
   for(q=1;q<n;q++){for(;;){var p=v[k];s=((f[q]+q*q)-(f[p]+p*p))/(2*q-2*p);if(s>z[k])break;k--;}
    k++;v[k]=q;z[k]=s;z[k+1]=INF;}
   for(k=0,q=0;q<n;q++){while(z[k+1]<q)k++;d[q]=(q-v[k])*(q-v[k])+f[v[k]];}}
  var x,y;
  for(x=0;x<WW;x++){for(y=0;y<WH;y++)f[y]=inside[y*WW+x]?0:1e12;run(WH);for(y=0;y<WH;y++)out[y*WW+x]=d[y];}
  for(y=0;y<WH;y++){for(x=0;x<WW;x++)f[x]=out[y*WW+x];run(WW);for(x=0;x<WW;x++)out[y*WW+x]=Math.sqrt(d[x]);}
  return out;}
 /* how far every css pixel round the figure is from it. Read, never drawn */
 function field(G,pad){
  var x0=Math.floor(G.box.left-pad),y0=Math.floor(G.box.top-pad),WW=Math.ceil(G.box.width+2*pad),WH=Math.ceil(G.box.bottom-G.box.top+2*pad);
  var c=document.createElement('canvas');c.width=WW;c.height=WH;var g=c.getContext('2d',{willReadFrequently:true});
  g.translate(-x0,-y0);g.fill(G.body);
  var a=g.getImageData(0,0,WW,WH).data,ins=new Uint8Array(WW*WH),i;for(i=0;i<ins.length;i++)ins[i]=a[i*4+3]>127?1:0;
  return {D:edt(ins,WW,WH),WW:WW,WH:WH,x0:x0,y0:y0,pad:pad};}
 /* the closed lines at distance d: marching squares, chained, then smoothed so no pixel step is left */
 function contour(F,d){
  var D=F.D,W=F.WW,H=F.WH,pt={},nb={},x,y,out=[];
  function at(e,ax,ay,bx,by){if(!pt[e]){var a=D[ay*W+ax],b=D[by*W+bx],t=(d-a)/(b-a);pt[e]=[ax+(bx-ax)*t+F.x0+.5,ay+(by-ay)*t+F.y0+.5];}return e;}
  function join(a,b){(nb[a]||(nb[a]=[])).push(b);(nb[b]||(nb[b]=[])).push(a);}
  for(y=0;y<H-1;y++)for(x=0;x<W-1;x++){
   var i=y*W+x,m=(D[i]>d?1:0)|(D[i+1]>d?2:0)|(D[i+W+1]>d?4:0)|(D[i+W]>d?8:0);
   if(!m||m===15)continue;
   var E=[];
   if((m&1)!==((m>>1)&1))E.push(at(2*i,x,y,x+1,y));
   if(((m>>1)&1)!==((m>>2)&1))E.push(at(2*(i+1)+1,x+1,y,x+1,y+1));
   if(((m>>2)&1)!==((m>>3)&1))E.push(at(2*(i+W),x,y+1,x+1,y+1));
   if(((m>>3)&1)!==(m&1))E.push(at(2*i+1,x,y,x,y+1));
   join(E[0],E[1]);if(E.length>3)join(E[2],E[3]);}
  var seen={};
  Object.keys(nb).forEach(function(k){
   var cur=+k,prev=-1,line=[];
   while(!seen[cur]){seen[cur]=1;line.push(pt[cur]);var n=nb[cur],nx=n[0]!==prev?n[0]:n[1];prev=cur;if(nx===undefined)break;cur=nx;}
   if(line.length<40)return;
   var N=line.length,pass,j,s;
   for(pass=0;pass<3;pass++)line=line.map(function(p,j){var sx=0,sy=0;for(s=-2;s<=2;s++){var q=line[(j+s+N)%N];sx+=q[0];sy+=q[1];}return [sx/5,sy/5];});
   var path=new Path2D(),L=0;path.moveTo(line[0][0],line[0][1]);
   for(j=1;j<=N;j++){var a=line[j%N],b=line[j-1];path.lineTo(a[0],a[1]);L+=Math.hypot(a[0]-b[0],a[1]-b[1]);}
   out.push({path:path,L:L,n:N});});
  return out;}
 function Aura(G,P){this.G=G;this.F=null;this.data(P);}
 Aura.prototype.data=function(P){
  var G=this.G,list=[],far=0,w=P.aura.weights,max=Math.max.apply(null,w.concat([0]));
  /* the dominant seat is the one that glows the most (21 December): a band's strength is its real weight's */
  P.c.forEach(function(c,k){if(c!=null){var d=AIR+c*G.px,lit=!!P.lit[k];far=Math.max(far,d);
   list.push({k:k,d:d,lit:lit,a:lit?BAND*(.6+.6*(max>0?w[k]/max:0)):DIM,hex:seatHex(k)});}});
  if(!this.F||this.F.pad<far+3)this.F=field(G,Math.ceil(far+10));
  var F=this.F;
  list.forEach(function(e){e.loops=contour(F,e.d);});
  this.lines=list;};
 Aura.prototype.render=function(g,f){
  var lines=this.lines;
  lines.forEach(function(e){
   e.loops.forEach(function(o){
    g.setLineDash([]);g.strokeStyle=rgba(e.hex,e.a);g.stroke(o.path);
    if(f){var lap=o.L+PULSE_LEN,at=(f[e.k]%1)*lap-PULSE_LEN;
     g.setLineDash([PULSE_LEN,lap*2]);g.lineDashOffset=-at;g.strokeStyle=lifted(e.hex,e.lit?BLIT:BDIM);g.stroke(o.path);g.lineDashOffset=0;}});});
  g.setLineDash([]);};
 /* each band's dash moves on by its own share of its own line */
 Aura.prototype.advance=function(f,d){this.lines.forEach(function(e){if(e.loops.length)f[e.k]+=d/(e.loops[0].L+PULSE_LEN);});};

 /* ---------- Energy: the flat wire torus ---------- */
 function Torus(G,P){
  this.G=G;
  /* the crown point and the feet point, just off the outline, and the room past each the widest loop may rise into */
  this.yT=Math.max(10,G.box.top-6);this.yB=Math.min(G.foot-4,G.box.bottom+6);
  this.rise=Math.max(0,Math.min(this.yT-8,G.foot-this.yB-4,(this.yB-this.yT)*.06));
  var c=document.createElement('canvas').getContext('2d');
  var stop=function(k){return clampf((G.cy+CHAR_SEAT_Y[k]*G.k)/G.sr.height,0,1);};
  this.grad=[function(h){return rgba(h,LINE);},function(h){return lifted(h,LIT);}].map(function(col){
   var gr=c.createLinearGradient(0,0,0,G.sr.height);
   [6,5,4,3,2,1,0].forEach(function(k){gr.addColorStop(stop(k),col(seatHex(k)));});return gr;});
  this.data(P);}
 /* what the reading sets: the outer loop's width */
 Torus.prototype.data=function(P){
  var G=this.G,T=P.torus,sum=0,j,i,yT=this.yT,yB=this.yB,h=yB-yT;this.P=P;
  for(j=0;j<J;j++)sum+=torusRadiusAt(T,lerp(-1.3,G.feetY,j/(J-1)));
  var W=Math.min(Math.max(sum/J*REACH*G.z,G.box.half*1.15),G.cx-12,G.right-G.cx-10);this.W=W;
  this.loops=[];
  for(i=0;i<LOOPS;i++){
   var w=W*lerp(IN,1,i/(LOOPS-1)), over=Math.sqrt(this.rise*(i+1)/LOOPS*h/.75);
   /* a cubic reaches three quarters of its handles, so the handles stand 4/3 of the width out */
   var c=[[0,yT],[w*4/3,yT-over],[w*4/3,yB+over],[0,yB]],pts=[],L=0;
   for(j=0;j<=120;j++){var t=j/120,u=1-t,b=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];
    var x=b[0]*c[0][0]+b[1]*c[1][0]+b[2]*c[2][0]+b[3]*c[3][0], y=b[0]*c[0][1]+b[1]*c[1][1]+b[2]*c[2][1]+b[3]*c[3][1];
    if(j)L+=Math.hypot(x-pts[j-1][0],y-pts[j-1][1]);pts.push([x,y]);}
   var paths=[-1,1].map(function(s){var p=new Path2D();p.moveTo(G.cx,yT);
    p.bezierCurveTo(G.cx+s*c[1][0],c[1][1],G.cx+s*c[2][0],c[2][1],G.cx,yB);return p;});
   this.loops.push({w:w,pts:pts,L:L,paths:paths});}};
 /* where each loop's dash starts, px along the line from the crown: the two sides of a loop share it */
 Torus.prototype.heads=function(f){return this.loops.map(function(o,i){return (f[i]%1)*(o.L+PULSE_LEN)-PULSE_LEN;});};
 Torus.prototype.advance=function(f,d){this.loops.forEach(function(o,i){f[i]+=d/(o.L+PULSE_LEN);});};
 Torus.prototype.render=function(g,f){
  var heads=f?this.heads(f):null,grad=this.grad;
  this.loops.forEach(function(o,i){
   for(var s=0;s<2;s++){
    g.setLineDash([]);g.strokeStyle=grad[0];g.stroke(o.paths[s]);
    if(heads){g.setLineDash([PULSE_LEN,o.L*2]);g.lineDashOffset=-heads[i];g.strokeStyle=grad[1];g.stroke(o.paths[s]);g.lineDashOffset=0;}}});
  g.setLineDash([]);};

 /* ---------- the canvas, sizing, the loop ---------- */
 function stop(){if(K.raf)cancelAnimationFrame(K.raf);K.raf=0;K.on=false;K.tor=null;K.aur=null;K.flow=null;K.gkey='';K.cov=null;K.drawn='';K.ez=null;}
 /* each line's dash, as a share of its own line. They start apart so no two march in step */
 function phases(){var f=[];for(var i=0;i<LOOPS;i++)f[i]=(i*.618)%1;return f;}
 /* the scene is rebuilt when the figure, the stage or the reading moves */
 function build(S){
  var G=geometry(S.sr,S.path,S.m,S.dpr,S.gkey);if(!G)return false;
  K.G=G;K.ez=null;K.P=profile(S.r,S.rd);K.gkey=S.gkey;
  K.aur=S.aura?new Aura(G,K.P):null;
  K.tor=S.torus?new Torus(G,K.P):null;
  K.f=K.f||{t:phases(),a:phases()};
  K.flow=K.flow||{n:0,still:false,loops:[],heads:[]};
  return true;}
 /* dt seconds on: how far a dash travels, px, at the Field's speed for this current */
 function advance(dt){
  var d=dt*pulseSpeed(clampf(K.P.torus.V,0,1));
  if(K.tor)K.tor.advance(K.f.t,d);if(K.aur)K.aur.advance(K.f.a,d);}
 function render(still){
  var t0=performance.now(),G=K.G,dpr=G.dpr,sr=G.sr,w=Math.round(sr.width*dpr),h=Math.round(sr.height*dpr);
  if(K.back.width!==w||K.back.height!==h){K.back.width=w;K.back.height=h;}
  var g=K.back.getContext('2d');
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);
  g.setTransform(dpr,0,0,dpr,0,0);g.lineWidth=1;g.lineCap='round';g.lineJoin='round';
  if(K.aur)K.aur.render(g,still?null:K.f.a);
  if(K.tor)K.tor.render(g,still?null:K.f.t);
  /* the body is cut out: nothing of the field lies under the figure */
  g.globalCompositeOperation='destination-out';g.fillStyle=g.strokeStyle='#000';g.lineWidth=2*CUT;
  g.fill(G.body);g.stroke(G.body);g.globalCompositeOperation='source-over';
  var F=K.flow||(K.flow={}),T=K.tor;F.still=still;F.V=K.P.torus.V;F.speed=still?0:pulseSpeed(clampf(F.V,0,1));F.dash=PULSE_LEN;F.cx=G.cx;
  F.yTop=T?T.yT:0;F.yBot=T?T.yB:0;F.n=still||!T?0:T.loops.length*2;F.heads=still||!T?[]:T.heads(K.f.t);F.f=K.f.t.slice();
  F.loops=T?T.loops.map(function(o){return {w:o.w,L:o.L,pts:o.pts};}):[];
  K.ms=performance.now()-t0;
  K.stat={ms:K.ms,aura:!!K.aur,torus:!!T,loops:T?T.loops.length*2:0,bands:K.aur?K.aur.lines.length:0,dpr:dpr};
  return K.ms;}
 function live(){return K.st&&K.st.isConnected&&K.st.getClientRects().length&&K.on;}
 function frame(ts){
  K.raf=0;if(!live())return;
  var gap=K.last?(ts-K.last)/1000:0,dt=clampf(gap,0,.05);K.last=ts;
  if(K.still){return;}
  /* behind an open release nothing is drawn, 25 December: one frame for a picture not drawn yet, then a look four
     times a second for the release having closed, so every way of closing it brings the scene back */
  if(covered()){
   if(K.cov!==K.gkey){K.cov=K.gkey;render(false);}
   K.last=0;K.wait=setTimeout(function(){K.wait=0;if(!K.raf&&live())K.raf=requestAnimationFrame(frame);},250);return;}
  K.cov=null;
  easeStep(clampf(gap,0,.25));K.t+=dt;advance(dt);render(false);
  K.raf=requestAnimationFrame(frame);}
 /* the gate's hand on the clock: n seconds of scene, deterministic, nothing waits on a frame */
 function step(dt){if(!K.G||!K.back)return 0;easeStep(dt);K.t+=dt;if(!K.still)advance(dt);return render(K.still);}
 function sync(S){
  var st=S.st;K.st=st;K.wantA=S.aura;K.wantT=S.torus;
  var still=(typeof rbStill==='function')&&rbStill();
  /* behind an open release the scene keeps the reading the person came in with */
  if(!still&&covered()&&K.seen&&K.seen.pid===pidNow()&&dataKey(S.r)!==K.seen.k){var hr=null;try{hr=stageRead(K.seen.r);}catch(e){}if(hr){S.r=K.seen.r;S.rd=hr;}}
  note(S.r);
  var was=K.was,rd=S.rd;if(!covered())K.was=null;
  S.geo=[S.sr.width,S.sr.height,S.dpr,S.m.a.toFixed(4),(S.m.e-S.sr.left).toFixed(1),(S.m.f-S.sr.top).toFixed(1),S.path.getAttribute('d').length,S.aura?1:0,S.torus?1:0,still?1:0,
   Array.prototype.map.call(document.querySelectorAll('#avbody .avbg-b'),function(e){var q=e.getBoundingClientRect();return Math.round(q.left)+','+Math.round(q.top);}).join()].join('|');
  S.gkey=[S.geo,rd.aura.level.toFixed(5),rd.aura.weights.map(function(v){return v.toFixed(4);}).join(),rd.torus.V.toFixed(4),rd.torus.turb.toFixed(4),rd.torus.G.toFixed(4),
   (S.r&&+S.r.X||0).toFixed(4)].join('|');
  K.back=S.back;
  if(S.gkey!==K.gkey||!K.G){
   var E=!still&&!covered()&&was&&was.k===dataKey(S.r)?easeFrom(was,S):null;
   if(!E){if(!build(S))return;}
   else{
    if(K.G&&K.geoK===S.geo){K.gkey=S.gkey;}   /* the scene already standing carries on from where it is */
    else{if(!build(S))return;applyP(E.a);}
    K.ez=E;K.eased=(K.eased||0)+1;}
   K.geoK=S.geo;}
  K.still=still;K.on=true;
  if(still){if(K.drawn!==S.gkey){K.t=0;render(true);K.drawn=S.gkey;}return;}
  K.drawn=null;
  if(!K.raf){clearTimeout(K.wait);K.wait=0;K.last=0;K.raf=requestAnimationFrame(frame);}}
 return {sync:sync,stop:stop,step:step,
  get flow(){return K.flow;},get stat(){return K.stat;},get ms(){return K.ms;},
  get canvas(){return K.back;},get running(){return !!K.raf;},get still(){return K.still;},
  get ease(){return K.ez?{t:K.ez.t,seats:K.ez.seats.slice(),d:K.ez.d.slice(),q:K.P.q||null}:null;},get eased(){return K.eased||0;},get P(){return K.P;},note:note,EZ:{hold:EZ_HOLD,dur:EZ_DUR,step:EZ_STEP},
  get tor(){return K.tor;},get aur(){return K.aur;},get t(){return K.t;},get geo(){return K.G;},
  LOOPS:LOOPS,AIR:AIR,CUT:CUT};
})();
