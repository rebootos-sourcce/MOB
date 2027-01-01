/* ============================================================
   THE COMPASS WITH VOLUME.

   A line cannot show what a cone shows. The two cones widen as
   they go, and the widening is the point: distance from the axis
   is how far a behaviour has travelled from the quality it started
   as. Eight meridians, one per mirror axis, the person plotted on
   every one of them, and the whole thing spins.

   The geometry is the codex's own. The CQ cone opens upward toward
   Source, which is not a destination but the condition underneath.
   The DQ cone opens downward to the blueprint. They meet at the
   waist, which is the median range the ten band scale already
   names. The pit is a downward triangle and the frozen figure at
   its point is expressing every depth above it outward at once.

   No library and no new dependency. Its own canvas, its own
   context, and an axonometric projection in about forty lines.
   ============================================================ */
/* flat: the 2D version on a button, beside the spinning one. Ruled.
   layers: the compression reading, Dante, off by default.
   reg: the six axis arrows, three up regulating and three down.
   span: the oscillation window, 30, 90 or 365 days. */
/* IT OPENS FLAT. Ruled: "it should also start 2D flat, and then you can click
   and mouse and move around it." The turned figure is what a person got first
   and it is the state they then had to work out how to get out of. Flat is the
   plan view, it is legible without being turned, and dragging still turns it,
   so nothing is taken away by starting where a person can read. */
var CONE={open:false, tab:false, spin:0.6, drag:null, raf:null, t:0,
 cv:null, g:null, dpr:1, hits:[], layers:false,
 span:'quarter',
 /* WHERE THE FIGURE IS BEING ASKED TO TURN TO, and nothing when nobody is
    asking. Ruled: "hovering one spins the figure to that person, quickly, and
    never snaps." A target plus an ease is the only way to have both: a
    written assignment to spin would snap, and an animation without a target
    cannot be aimed. front is which axis is nearest the viewer right now, so
    the rail can light up without asking the renderer. */
 spinTo:null, front:0,
 /* THE ARROW FIGURE, THE NEEDLE AND THEIR SWITCHES ARE GONE, 30 November:
    side, tilt and flat drew the arrow figure, reg its Regulation, well and
    heat the needle's two overlays. His words: "Delete the Compass figure's
    dead code." Round IA had kept the turned figure behind a switch "because
    it carries a dozen of his rulings and nobody has ruled it away", and the
    round 2 cut is that ruling.
    hov: the axis a pointer is on, in the view from above, where nothing
    turns and so nothing else can say which rail row to light.
    mir: the springs the view from above draws from, kept across coneOpen so
    a release made on another surface is seen arriving, not already there. */
 hov:-1, mir:null,
 /* ro: the pane's own size watch, lt: whether the glass is the light one
    (coneTone), round OJ */
 ro:null, lt:null, th:'',
 /* top: the view from above, round IA's B and C, one of Energetics' two
    views. nt: the Registers' pitch, which a vertical drag sets; it was the
    needle's tilt and the Registers borrowed it, so it outlived the needle.
    t0: when the card opened, in milliseconds. */
 top:false, nt:0.30, t0:0,
 /* shells: round KS's Registers, the fourth view, off by default. Seven
    shells of light, one per seat, drawn from the person's own addresses
    (coneRegisters, further down). A view like Top, so the two are never on
    together: pressing either one turns the other off. */
 shells:false,
 /* ZOOM, round KQ: "I want to be able to zoom in." z, zx and zy are what is
    drawn, the scale and the pan in canvas pixels about the canvas's centre;
    the T three are where a press, a scroll or a pinch asked it to go, and the
    drawn three ease toward them in coneTick, so a zoom arrives and never
    snaps. Geometry is scaled rather than the canvas transform, so a hairline
    stays a hairline at any zoom, the way the Field's words stay eleven
    pixels. ptrs and pinch are the two finger zoom on a phone. */
 z:1, zx:0, zy:0, zT:1, zxT:0, zyT:0, ptrs:null, pinch:null};
/* how close zoom may bring the figure. Four is about where a badge fills a
   thumb on a phone; past it the figure is a few lines crossing an empty
   well. */
const CONE_ZMAX=4;
/* THE PAN IS HELD SO THE FIGURE CANNOT LEAVE ITS OWN BOX. At a zoom of z the
   drawing is z times the canvas about its centre, so its edge can travel at
   most (z-1) half widths before the far edge comes into the box. The same
   rule as the Field's Frames, fzClamp in ui/rings.js, in centre terms. */
function coneZClamp(W,H){
 var mx=(CONE.zT-1)*W/2, my=(CONE.zT-1)*H/2;
 CONE.zxT=clamp(CONE.zxT,-mx,mx); CONE.zyT=clamp(CONE.zyT,-my,my);}
function coneWH(){var c=CONE.cv; return c?[c.width/CONE.dpr,c.height/CONE.dpr]:[1,1];}
/* to a scale, keeping the point under px,py where it is. Worked from the
   targets, so three quick notches of a scroll wheel compound rather than
   each starting from wherever the ease had got to. */
function coneZoomAt(ns,px,py){
 var wh=coneWH(), W=wh[0], H=wh[1];
 ns=clamp(ns,1,CONE_ZMAX);
 var ax=px-W/2, ay=py-H/2, k=ns/CONE.zT;
 CONE.zxT=ax-(ax-CONE.zxT)*k; CONE.zyT=ay-(ay-CONE.zyT)*k; CONE.zT=ns;
 coneZClamp(W,H);
 if(rbStill()){CONE.z=CONE.zT; CONE.zx=CONE.zxT; CONE.zy=CONE.zyT;}
 coneZoomPaint();}
/* a pointer lifted. True when it ended a pinch, so the lift is not also read
   as a press on whatever node is under the last finger. */
function coneUnptr(e){
 var P2=CONE.ptrs; if(P2&&e)delete P2[e.pointerId];
 if(!CONE.pinch)return false;
 if(!P2||Object.keys(P2).length<2){CONE.pinch=null; CONE.drag=null;}
 return true;}
/* F, plus and minus, as on the Field, while Energetics is the tab that is
   up, since 30 November the one door this card zooms on (the climb has no
   zoom, so the keys answering on the Compass did nothing there). The Field's own handler in ui/ui.js answers only on the Field, so the
   two never both take one key. */
addEventListener('keydown',function(e){
 if(!CONE.open||!CONE.tab||typeof TAB==='undefined'||S.tab!==TAB.ENERGETICS)return;
 var t=e.target&&e.target.tagName;
 if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 var k=(e.key||'').toLowerCase();
 if(k==='f')coneReframe();
 else if(k==='+'||k==='=')coneZoomBy(1.25);
 else if(k==='-'||k==='_')coneZoomBy(1/1.25);});
function coneZoomBy(k){var wh=coneWH(); coneZoomAt(CONE.zT*k,wh[0]/2,wh[1]/2);}
function coneReframe(){CONE.zT=1; CONE.zxT=0; CONE.zyT=0;
 if(rbStill()){CONE.z=1; CONE.zx=0; CONE.zy=0;}
 coneZoomPaint();}
/* the ease, a fifth of the remaining distance a frame: about the Field's
   quick settle, and it lands exactly once it is too close to see */
function coneZoomStep(){
 var dz=CONE.zT-CONE.z, dx=CONE.zxT-CONE.zx, dy=CONE.zyT-CONE.zy;
 if(!dz&&!dx&&!dy)return;
 if(Math.abs(dz)<1e-3&&Math.abs(dx)<.3&&Math.abs(dy)<.3){
  CONE.z=CONE.zT; CONE.zx=CONE.zxT; CONE.zy=CONE.zyT; return;}
 CONE.z+=dz*.2; CONE.zx+=dx*.2; CONE.zy+=dy*.2;}
/* THE THREE CIRCLES CARRY WHERE THE ZOOM IS, as the Field's do: the reframe
   circle's ring is how far in, of the whole reach, and its pill the scale.
   Written on a change of target and never per frame. The glass takes the
   tone of the well it lies on, which is light under Snow. */
function coneZoomPaint(){
 var hz=document.getElementById('cnzoom'); if(!hz)return;
 var zf=hz.querySelector('[data-fb=zfit]');
 if(zf){var zp=(CONE.zT-1)/(CONE_ZMAX-1)*100;
  zf.querySelector('.val').setAttribute('stroke-dasharray',clamp(zp,0,100).toFixed(1)+' 100');
  zf.querySelector('.fb-v').textContent=CONE.zT.toFixed(1)+'×';
  zf.classList.toggle('on',CONE.zT>1.001);}
 hz.classList.toggle('fb-lt',coneLt());
 if(CONE.cv){CONE.cv.classList.toggle('zoomed',CONE.zT>1.001);
  var fg=CONE.cv.closest?CONE.cv.closest('.cone-fig'):null;
  if(fg)fg.classList.toggle('zoomed',CONE.zT>1.001);}
 /* a new step of the pixel budget resizes the store, once per step crossed
    and never per frame of the ease (coneLayout) */
 if(CONE.cv&&coneZBud()!==CONE.zb)coneLayout();}
/* the share of the pixel budget at the zoom asked for, in three steps so a
   scroll through the range resizes the store twice and not every notch */
function coneZBud(){return CONE.zT<1.4?1:(CONE.zT<2.2?.7:.5);}
/* GL_HALO and GL_FORK, the two pole glyphs, moved to ui/component.js on GF:
   the Field's own pictures draw them into their cores on a phone now, and
   both of those load before this file. */
/* THE LAYERS, waist outward, one per band of five. Lifted out of coneDraw
   because the drawing strokes them and coneKey names them, and two copies of
   a list are two lists that can disagree about which ring is Wrath. */
const CONE_LO=['Limbo','Lust','Gluttony','Greed','Wrath','Heresy','Violence','Fraud','Treachery'];
const CONE_HI=['Moon','Mercury','Venus','Sun','Mars','Jupiter','Saturn','Stars','Primum'];
/* THE TWO VIEWS, AND NOTHING ELSE, 30 November. This drew three things
   before the Figure was cut: the arrow figure behind CONE.side (two cones
   meeting at the median, with Regulation on its spine), the needle when
   neither view was on, and the two views. His words that night: "Delete the
   Compass figure's dead code." The arrow figure had no control left that
   set it and the needle was the Figure, so both are gone with their own
   helpers, and Energetics draws Top or the Registers.

   THE REGISTERS ARE THE TIER'S, ruled 1 October ("how the point cloud is
   expressed"). The view's own key is greyed in coneEnRail, and this is the
   other half: CONE.shells left on from before a plan lapsed must not draw
   what the plan cannot see, so it falls back to Top, which every tier has. */
function coneDraw(){
 if(!CONE.cv||!CONE.g)return;
 if(CONE.shells&&!CONE.top&&lockSees('reg'))coneRegisters(); else conePlan();
 coneSonPaint();}
var CONE_P2D={};
function coneP2D(p){
 if(!(p in CONE_P2D)){try{CONE_P2D[p]=new Path2D(p);}catch(e){CONE_P2D[p]=null;}}
 return CONE_P2D[p];}
function coneGlyph(g,p,x,y,c,a,sz,w){
 if(!p||a<0.06)return;
 var S2=sz||17, sc=S2/24, P2=coneP2D(p);
 g.save(); g.translate(x-S2/2,y-S2/2); g.scale(sc,sc);
 g.strokeStyle=rgba(c,a); g.lineWidth=(w||1.8)/sc;
 g.lineJoin='round'; g.lineCap='round'; g.fillStyle='transparent';
 if(P2)g.stroke(P2);
 g.restore();}
/* ============================================================
   THE COMPASS FROM ABOVE, B AND C TOGETHER. Round IA, 27 September.

   What the tab opens on now. The arrow figure above is the same figure seen
   from the side, and it sits behind the Side view switch.

   The owner, round HS: "You want your CQ to be 100. And this whole thing
   should be a circle. And radiating ... it should actually be showing you
   the balance. Update the compass using the same art direction of the
   field." Four drawings went to him from proto/compass-redesign. This round
   first picked B, the mirror axes, as a default under time pressure and not
   as a ruling. He then said: "Seven seats under load. C is good. Let's do a
   combination of C and B. There's a lot of meaning between the two." So it
   is both, and this is what each one reads.

   THE SHELL IS C. The Field's shell, one stretch per seat on the bearings the
   Field gives that seat, set at your coherence and bent out where the seat's
   laws run above it and in where they run below. Its mean is CQ exactly,
   because CQ is the 21 laws over 210, so it is the truest drawing of the
   number. It moves slowly: a release lifts a law by LIFT_R of what is left,
   which is thousandths.

   THE RIBBON IS B. The eight mirror axes as spokes, the coherent pole's glyph
   at the rim and the inversion's at the hub, and the accent ribbon through
   where you sit on each, which is mirrorAt: 62 per cent how clear the seat is
   of charge and 38 per cent its laws. It is not CQ. It is what moves when a
   release takes charge off a seat, by whole points.

   BETWEEN THE TWO is the meaning he named. Where the ribbon sits well inside
   the shell, the laws at that seat are sound and charge is what holds it
   down. Where the ribbon runs outside the shell, the seat is clear of charge
   and its laws have not caught up. Neither drawing alone says which of the
   two a seat is short of.

   OVER GLOWS, UNDER SINKS, against the coherence circle, and light is the
   reading, so no red and no green. Over is the seat's own colour. Under is
   the light taken back off the well, which is the only honest way to sink on
   a canvas whose ground is already --sunk: there is no darker token to paint
   with, so nothing is painted.

   Every colour is a token of the active lighting: bc() for a seat, INK(),
   GOLDC() for the accent, TIERCOL for the tier. The motion is the Field's own
   (ui/wheel.js fringeStep): the spring at 196 and 2 x 0.42 x 14, five fringe
   bands, the 4.2 second breath, and travel only after a real change, in the
   direction of it. Reduced motion gets the end state.
   ============================================================ */
const CONE_SPK=196, CONE_SPC=2*0.42*14;
/* the seats' stretches of the turn, and each axis's bearing inside its seat.
   Read off W once: engine/core.js sets address i at i over the length of a
   turn from twelve, clockwise, in seat order, so a seat is where the Field
   has it. A seat holding two axes spreads them evenly across its stretch,
   which is frSpread's rule in ui/rings.js. */
var CONE_SEC=null;
function coneSec(){
 if(CONE_SEC)return CONE_SEC;
 var A=W_ADDR(), sec={}, t=[];
 BANDS.forEach(function(b){var lo=1e9,hi=-1;
  A.forEach(function(n,j){if(n.b===b){if(j<lo)lo=j; if(j>hi)hi=j;}});
  sec[b]=hi<0?{t0:0,t1:0}:{t0:lo/A.length,t1:(hi+1)/A.length};});
 BANDS.forEach(function(b){
  var mine=[]; MIRROR.forEach(function(m,i){if(m.seat===b)mine.push(i);});
  mine.forEach(function(i,k){t[i]=sec[b].t0+(k+.5)/mine.length*(sec[b].t1-sec[b].t0);});});
 return (CONE_SEC={sec:sec,t:t});}
function coneSeatAt(t){
 var s=coneSec().sec; t=((t%1)+1)%1;
 for(var i=0;i<BANDS.length;i++)if(t>=s[BANDS[i]].t0&&t<s[BANDS[i]].t1)return BANDS[i];
 return BANDS[BANDS.length-1];}
/* where a person sits on one mirror axis. One reader for both views, and the
   same arithmetic the mirror drill prints, so a node and the drill it opens
   cannot disagree. */
function coneMirPos(m){
 var row=compute().seats.filter(function(s){return s.seat===m.seat;})[0];
 var pos=compassAt(row);
 return pos==null?50:pos;}
/* a seat's laws as CQ reads them, out of a hundred. lawNow and not bandIg,
   and an unanswered law as nought, because that is what cqSum does, and the
   shell's mean being CQ is the only reason it is drawn against the coherence
   circle. bandIg reads the answer without the lift, so a shell drawn from it
   would sink under CQ everywhere as releases lift the laws. */
function coneSeatLaw(b){
 var gl=SI.filter(function(l){return l.b===b;});
 return gl.length?gl.reduce(function(a,l){
  return a+(lawIn(l.nm)?lawNow(l.nm):0);},0)/gl.length*10:0;}
/* THE SPRINGS, set to what the engine reads now. A new record starts every
   element steady, as hotTrack does on a switch of record, so moving from one
   person to another is never drawn as a change in either. Otherwise the
   target moves and the drawn value follows, which is how a release made on
   another surface arrives here: the Compass remembers where it last drew
   each element and springs from there. */
function coneMirSync(r){
 var M=CONE.mir, fresh=!M||M.who!==CURP||M.ex!==S.who;
 var cq=r.unread?50:clamp(r.CQ,0,100);
 if(fresh)M=CONE.mir={who:CURP,ex:S.who,ax:[],seat:[],cq:{x:cq,v:0}};
 var set=function(arr,i,v){var o=arr[i];
  if(!o)o=arr[i]={x:v,v:0,last:v,dir:0,ph:0};
  /* direction is kept until the value changes again, as the Field keeps it */
  if(Math.abs(v-o.last)>1e-4){o.dir=v>o.last?1:-1; o.last=v;}
  o.tgt=v; if(rbStill())o.x=v;};
 MIRROR.forEach(function(m,i){set(M.ax,i,coneMirPos(m));});
 BANDS.forEach(function(b,i){set(M.seat,i,coneSeatLaw(b));});
 M.cq.tgt=cq; if(rbStill())M.cq.x=cq;
 /* whether anything has been read, so the panels print a dash and not a
    figure the person never earned, as the Field's circles do */
 M.un=!!r.unread;
 return M;}
function coneMirStep(dt){
 var M=CONE.mir; if(!M||rbStill())return;
 var sp=function(o){if(o.tgt===undefined)return;
  for(var s=0;s<2;s++){var a=CONE_SPK*(o.tgt-o.x)-CONE_SPC*o.v; o.v+=a*dt/2; o.x+=o.v*dt/2;}};
 M.ax.forEach(sp); M.seat.forEach(sp); sp(M.cq);
 /* a fringe travels the way its seat last moved, outward on the side it is
    on, and a seat that has never moved stands */
 M.seat.forEach(function(o){o.ph+=dt*0.9*o.dir*(o.x>=M.cq.x?1:-1);});}
/* the ribbon's radius at a bearing, through every axis exactly: a periodic
   cardinal spline, so the curve never smooths a reading away */
function coneSpline(E,t){
 var n=E.length, tt=t<E[0].t?t+1:t, i=0;
 for(;i<n;i++){var b=i+1<n?E[i+1].t:E[0].t+1; if(tt>=E[i].t&&tt<b)break;}
 if(i>=n)i=n-1;
 var a0=E[i].t, a1=i+1<n?E[i+1].t:E[0].t+1, u=clamp((tt-a0)/((a1-a0)||1),0,1);
 var p0=E[(i-1+n)%n].x, p1=E[i].x, p2=E[(i+1)%n].x, p3=E[(i+2)%n].x;
 var m1=(p2-p0)*.5, m2=(p3-p1)*.5, u2=u*u, u3=u2*u;
 return (2*u3-3*u2+1)*p1+(u3-2*u2+u)*m1+(-2*u3+3*u2)*p2+(u3-u2)*m2;}
function conePlan(){
 var c=CONE.cv, g=CONE.g, TAU=Math.PI*2;
 var W=c.width/CONE.dpr, H=c.height/CONE.dpr;
 g.setTransform(CONE.dpr,0,0,CONE.dpr,0,0);
 g.clearRect(0,0,W,H);
 CONE.hits=[];
 var r=compute(), M=coneMirSync(r), SC=coneSec(), read=!r.unread;
 /* zoomed, round KQ: the radius grows by the zoom and the centre moves by
    the pan, and everything below is drawn off those three */
 var R=Math.max(20,Math.min(W,H)/2-(W<520?24:34))*CONE.z, cx=W/2+CONE.zx, cy=H/2+CONE.zy, r0=R*.2;
 var sk=clamp(R/300,.55,1.3);
 var rad=function(v){return r0+(R-r0)*clamp(v,0,100)/100;};
 var ang=function(t){return t*TAU-Math.PI/2;};
 var ink=INK(), gc=GOLDC();
 var tc=read&&TIERCOL[r.tier]?hx(TIERCOL[r.tier]):gc;
 var ref=M.cq.x, rr=rad(ref);
 /* the shell, C's bend: each seat's gap spread on a gaussian across the
    turn, a little under half a seat's stretch wide */
 var N=540, B=[], SE=BANDS.map(function(b,i){var s=SC.sec[b];
  return {b:b,o:M.seat[i],t:(s.t0+s.t1)/2,sp:Math.max(.01,(s.t1-s.t0)*.42)};});
 for(var j=0;j<=N;j++){var t=j/N, num=0, den=0;
  SE.forEach(function(q){var d=t-q.t; d-=Math.round(d);
   var w=Math.exp(-(d*d)/(2*q.sp*q.sp)); num+=w*q.o.x; den+=w;});
  B.push(den?num/den:ref);}
 var bAt=function(t){return B[Math.round((((t%1)+1)%1)*N)];};
 /* the band between the shell and the circle, sample by sample. pick says
    which samples, paint says with what.
    ONE PATH PER COLOUR, NOT ONE FILL PER SAMPLE. The proto filled each of
    the 540 slivers on its own, twice a frame, which is over a thousand fills
    sixty times a second on a surface that is left open. The slivers share
    edges and wind the same way, so one path per colour fills the same
    pixels in eight fills, and without the hairline seams that separate
    antialiased fills leave between neighbours. */
 var band=function(pick,paint){var prev=null, P={};
  for(var k=0;k<=N;k++){var a=ang(k/N), rs=rad(B[k]);
   if(prev&&pick(prev.v)){var q=P[prev.seat]||(P[prev.seat]=new Path2D());
    q.moveTo(cx+Math.cos(prev.a)*prev.rs,cy+Math.sin(prev.a)*prev.rs);
    q.lineTo(cx+Math.cos(a)*rs,cy+Math.sin(a)*rs);
    q.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);
    q.lineTo(cx+Math.cos(prev.a)*rr,cy+Math.sin(prev.a)*rr);
    q.closePath();}
   prev={a:a,rs:rs,v:B[k],seat:coneSeatAt((k+.5)/N)};}
  Object.keys(P).forEach(function(s){g.fillStyle=paint(s); g.fill(P[s]);});};
 /* THE LIGHT comes from the centre and reaches the coherence circle, in the
    tier's colour. Coherence is how far it reaches. */
 if(read){
  var lg=g.createRadialGradient(cx,cy,r0*.4,cx,cy,rr*1.08);
  lg.addColorStop(0,rgba(tc,.16)); lg.addColorStop(.75,rgba(tc,.07));
  lg.addColorStop(1,rgba(tc,0));
  g.fillStyle=lg; g.beginPath(); g.arc(cx,cy,rr*1.08,0,TAU); g.fill();
  /* under: the light taken back, not a colour laid down. destination-out
     reads only the alpha, so the black here is never seen. */
  g.save(); g.globalCompositeOperation='destination-out';
  band(function(v){return v<ref;},function(){return 'rgba(0,0,0,.85)';});
  g.restore();}
 /* the rim is the circle he asked for, everything at full. A hairline in the
    accent, never a reading, and the seven seats just outside it. */
 g.beginPath(); g.arc(cx,cy,R,0,TAU); g.strokeStyle=rgba(gc,.34); g.lineWidth=1; g.stroke();
 BANDS.forEach(function(b){var s=SC.sec[b];
  g.beginPath(); g.arc(cx,cy,R+5*sk,ang(s.t0+.004),ang(s.t1-.004));
  g.strokeStyle=rgba(bc(b),.55); g.lineWidth=2*sk; g.stroke();});
 /* the room, forty to sixty, where most people stand, with its souls: the
    arrow figure's own room and the same eighteen, seen from above */
 g.beginPath(); g.arc(cx,cy,rad(60),0,TAU); g.arc(cx,cy,rad(40),0,TAU,true);
 g.fillStyle=rgba(ink,.045); g.fill();
 [[40,.20],[60,.12]].forEach(function(q){g.beginPath(); g.arc(cx,cy,rad(q[0]),0,TAU);
  g.strokeStyle=rgba(ink,q[1]); g.lineWidth=1; g.stroke();});
 for(var si=0;si<18;si++){
  var ph=si*2.399963, spd=0.20+((si*37)%11)/38, sw=rbStill()?0:Math.sin(CONE.t*spd+ph);
  var sa=ang(ph/TAU+CONE.t*.004), sr=rad(50+sw*9.2);
  g.beginPath(); g.arc(cx+Math.cos(sa)*sr,cy+Math.sin(sa)*sr,1.9*sk,0,TAU);
  g.fillStyle=rgba(ink,.30+sw*.12); g.fill();}
 /* the eight meridians, one per mirror axis, in the seat's colour */
 MIRROR.forEach(function(m,i){var a=ang(SC.t[i]);
  g.beginPath(); g.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);
  g.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);
  g.strokeStyle=rgba(bc(m.seat),.30); g.lineWidth=1.2*sk; g.stroke();});
 /* Layers, from above, are the rings they always were: nine released rings
    outward of the waist and nine compressed ones inward of it */
 if(CONE.layers){
  CONE_HI.forEach(function(nm,i){g.beginPath(); g.arc(cx,cy,rad(55+i*5),0,TAU);
   g.strokeStyle=rgba(gc,.16+i*0.03); g.lineWidth=1; g.stroke();});
  CONE_LO.forEach(function(nm,i){g.beginPath(); g.arc(cx,cy,rad(45-i*5),0,TAU);
   g.strokeStyle=rgba(bc('Root'),.16+i*0.03); g.lineWidth=1; g.stroke();});}
 if(read){
  /* over: the seat's own colour, between the shell and the circle */
  band(function(v){return v>=ref;},function(b){return rgba(bc(b),.24);});
  /* the coherence circle, dashed, in the tier's colour */
  g.beginPath(); g.arc(cx,cy,rr,0,TAU); g.setLineDash([2*sk,5*sk]);
  g.strokeStyle=rgba(tc,.6); g.lineWidth=1.2*sk; g.stroke(); g.setLineDash([]);
  /* THE FRINGES, fringeDraw's own five bands, standing off the shell on the
     side the seat is on, strength off its gap from coherence, full at twenty
     points of a hundred, and closer together where the gap is larger */
  SE.forEach(function(q,i){var o=q.o, dev=o.x-ref, s=clamp(Math.abs(dev)/20,0,1);
   if(s<.03)return;
   var sg=dev>=0?1:-1, f=rbStill()?.5:(o.ph-Math.floor(o.ph)), gap=(10-6*s)*sk;
   var br=rbStill()?1:0.82+0.18*Math.sin(TAU*CONE.t/4.2-i*0.12);
   var s0=SC.sec[q.b], t0=s0.t0+.01, t1=s0.t1-.01;
   for(var k=0;k<5;k++){
    var pos=k+f, al=Math.pow(s,1.3)*Math.sin(Math.PI*pos/5)*.9*br; if(al<.02)continue;
    g.beginPath();
    for(var mm=0;mm<=40;mm++){var tt=t0+(t1-t0)*mm/40, aa=ang(tt);
     var rq=rad(bAt(tt))+sg*(4+pos*gap);
     mm?g.lineTo(cx+Math.cos(aa)*rq,cy+Math.sin(aa)*rq)
       :g.moveTo(cx+Math.cos(aa)*rq,cy+Math.sin(aa)*rq);}
    g.strokeStyle=k%2?rgba(bc(q.b),al):rgba(ink,al*.55);
    g.lineWidth=(k%2?1.1:1.6)*(.8+.4*s)*sk; g.stroke();}});
  /* the shell itself, each seat's stretch in its own colour */
  SE.forEach(function(q){var s0=SC.sec[q.b]; g.beginPath();
   for(var mm=0;mm<=60;mm++){var tt=s0.t0+(s0.t1-s0.t0)*mm/60, aa=ang(tt), rq=rad(bAt(tt));
    mm?g.lineTo(cx+Math.cos(aa)*rq,cy+Math.sin(aa)*rq)
      :g.moveTo(cx+Math.cos(aa)*rq,cy+Math.sin(aa)*rq);}
   g.strokeStyle=rgba(bc(q.b),.95); g.lineWidth=3.2*sk;
   g.lineCap='round'; g.stroke(); g.lineCap='butt';});
  /* the ribbon, B, in the accent, through where you sit on each axis */
  var E=MIRROR.map(function(m,i){return {t:SC.t[i],x:M.ax[i].x};})
   .sort(function(a,b){return a.t-b.t;});
  g.beginPath();
  for(var q2=0;q2<=360;q2++){var tq=q2/360, aq=ang(tq), rq2=rad(coneSpline(E,tq));
   q2?g.lineTo(cx+Math.cos(aq)*rq2,cy+Math.sin(aq)*rq2)
     :g.moveTo(cx+Math.cos(aq)*rq2,cy+Math.sin(aq)*rq2);}
  g.closePath(); g.fillStyle=rgba(gc,.06); g.fill();
  g.strokeStyle=rgba(gc,.8); g.lineWidth=1.6*sk; g.stroke();}
 /* the hub, which is nought: cleared back to the well, and ringed */
 g.save(); g.globalCompositeOperation='destination-out';
 g.beginPath(); g.arc(cx,cy,r0,0,TAU); g.fillStyle='rgba(0,0,0,1)'; g.fill(); g.restore();
 g.beginPath(); g.arc(cx,cy,r0,0,TAU); g.strokeStyle=rgba(ink,.10); g.lineWidth=1; g.stroke();
 /* each axis: a node where you sit, the coherent pole's glyph at the rim and
    the inversion's at the hub. The hub glyphs go only where the hub has room
    for eight: under 16 pixels apart they pile up, measured on the proto
    board. Ring, never fill, so a node clears the lines under it and is then
    stroked. The node is the target, as it is on the arrow figure. */
 MIRROR.forEach(function(m,i){var a=ang(SC.t[i]), col=bc(m.seat), lit=(CONE.front===i);
  if(read){var nr=rad(M.ax[i].x), x=cx+Math.cos(a)*nr, y=cy+Math.sin(a)*nr;
   var rn=(lit?5.6:4.4)*sk;
   g.save(); g.globalCompositeOperation='destination-out';
   g.beginPath(); g.arc(x,y,rn,0,TAU); g.fillStyle='rgba(0,0,0,1)'; g.fill(); g.restore();
   g.beginPath(); g.arc(x,y,rn,0,TAU); g.strokeStyle=rgba(col,lit?1:.95);
   g.lineWidth=(lit?2.2:1.6)*sk; g.stroke();
   if(lit){g.beginPath(); g.arc(x,y,rn+5*sk,0,TAU);
    g.strokeStyle=rgba(col,.45); g.lineWidth=1; g.stroke();}
   CONE.hits.push({x:x,y:y,r:Math.max(16,rn+10),m:m,i:i,end:'up'});}
  var ro=R+19*sk, ri=r0*.62;
  coneGlyph(g,m.ic,cx+Math.cos(a)*ro,cy+Math.sin(a)*ro,col,.95,Math.max(12,15*sk),1.7);
  if(TAU*ri/8>=16)
   coneGlyph(g,m.dic,cx+Math.cos(a)*ri,cy+Math.sin(a)*ri,col,.55,Math.max(10,11*sk),1.5);});}
/* WHAT IS LEFT OF THE NEEDLE'S STATE, 30 November: the well's colour and
   the lighting it was read under, which the glass reads (coneLt) to pick its
   tone on Top and the Registers. Everything else this object carried was
   the needle's own frame state, deleted with the needle. */
var NDL={well:null, wellSig:''};
/* THE WELL'S OWN COLOUR, read off the canvas's computed ground once per
   lighting. Clearing a disc back to the well with destination-out was a
   composite switch per badge, twenty nine a frame, and on a software raster
   that measured as the second largest cost in the frame. Painting the well's
   colour is the same pixels by the ordinary route. */
function ndlWell(){
 var sig=S.theme+'|'+(LIGHT()?1:0);
 if(NDL.wellSig!==sig&&CONE.cv){NDL.wellSig=sig;
  var m=/rgba?\(([^)]+)\)/.exec(getComputedStyle(CONE.cv).backgroundColor||'');
  var v=m?m[1].split(',').map(function(x){return parseFloat(x);}):[16,16,16,1];
  if(v.length>3&&v[3]<0.5)v=LIGHT()?[238,241,242]:[16,16,16];
  NDL.well=[v[0],v[1],v[2]];}
 return NDL.well||[16,16,16];}
/* ============================================================
   THE REGISTERS. Round KS, 28 September.

   His words, round KR: "the full expression of CQ would just be a ball of
   light. but as the frequency gets pulled down the, towards darkness, the
   colored registers would show collapse geometrically." Three still mockups
   went back to him, none of them in the build, and round KS: "wire in these
   point cloud add it as a third option for the compass. The Rosa is
   fantastic, especially with the nodal shells collapsing from the entire
   center in and out. And I want to be able to model or select each chakra
   resonance. So add, create a button for each root sacral so I can turn
   them on and off ... increase the saturation by 30%."

   The Rosa he means is mockup A, and this is A ported, not copied. The
   mockup drew from an offline dump of engine.js taken in node. This reads
   compute() and the wheel's own addresses every frame, as the rest of this
   file does, so a release made anywhere arrives here.

   SEVEN SHELLS, ONE PER SEAT, and a shell's radius is its seat's
   wavelength: the lowest tone in FLOWSEAT over this seat's own. Root at 396
   Hz is the outer shell at one and Crown at 963 Hz sits at 0.41 of it, so
   the highest tone is innermost, his "fractal from the highest frequency
   inside out to the lowest". The tones are read through seatHz, so
   FLOWSEAT stays the one place a tone is written.

   EVERY ADDRESS ON THE WHEEL IS A PATCH ON ITS SEAT'S SHELL, laid on a
   fibonacci lattice in the order the Field's wheel carries them. Its pull
   is leverPull on its own held charge, the engine's own curve, so an
   address at 2 barely moves and one at 7 has nearly all fallen. That share
   of the patch's points leaves the shell: in by up to 0.22 of the radius,
   down by up to half of it, gathered tighter as it goes, and dark. The rest
   stays on the shell and loses up to 0.55 of its light. A share of the
   fallen matter, 0.28 as in the mockup, is caught on the way down, which is
   what makes a knot read as having come off the shell rather than sitting
   beside it.

   LIGHT ADDS, DARK OCCLUDES. Lit points sum, as the canvas's lighter does;
   a fallen point is matter standing in front of the light and is painted
   over it, so the cloud is drawn back to front.

   THE BALL OF LIGHT IS CQ AND NOTHING ELSE. A core of points, CQ squared of
   the most it holds, and the needle's own glow: the accent as the canvas
   element's background image, repainted only when it changes, reaching and
   burning by CQ. Rosa at 97 is the ball. Gordon, under twenty, is a few
   embers.

   A FRONT WEDGE IS CUT AWAY, 1.75 radians, so the inner shells show in
   section, and no address is laid inside it, so the cut hides nothing. The
   cut stands where the view opens and the figure sways about it instead of
   turning all the way round, because turned away the cut shows the outer
   shell's back and nothing else. A drag still turns it anywhere.

   THE MOTION, "collapsing from the entire center in and out". Each shell
   breathes at its own tone brought down onto the Field's 4.2 second
   breath: Root on the breath and Crown 963 over 396 times faster, so the
   inner shells ring fastest and the seven drift in and out of phase with
   each other, which is the nodal pattern. A shell rings by how clear it
   is, three per cent of its radius at no pull and nothing at full pull,
   because a shell carrying charge is dead weight. And the caught share of
   the fallen matter falls, shell to knot, over and over. Reduced motion
   gets the still figure.

   LAID OUT, NOT MEASURED, and the mockup said so on its face: where an
   address sits round its shell and how far its matter falls. Nothing here
   says an address is physically at that place.

   ONE CANVAS CALL A FRAME. About twelve thousand points at a desk, and at
   the two microseconds a call this file measured for the radiance, a
   fillRect each would be twenty four milliseconds before a pixel was
   drawn. So the points are projected into typed arrays, bucketed back to
   front by a counting sort, written into one ImageData by hand, light
   added and dark laid over, and put once, over the box they touched. No
   path, no gradient, no composite switch, no readback. The ball's glow is
   the element's background, as the needle's is.

   COST, MEASURED AND DATED, 28 September, headless Chromium on a software
   raster, --disable-gpu, load average between 1.2 and 3.6, coneDraw plus
   a forced flush, the minimum of ninety frames, the tab's own loop
   stopped. Before is the tree at HEAD 4b4c860 with the Masks work in it,
   after is this view in; the needle's pulse and Top are carried as the
   reference, and the Registers are new:

                        Marcus          Rosa            Gordon
     1600 at 1x
       pulse            4.1 -> 5.3      3.7 -> 3.7      4.9 -> 3.8
       top              4.8 -> 5.1      5.9 -> 4.6      3.3 -> 4.1
       Registers        1.3             1.7             1.8
     1600 at 2x
       pulse            6.8 -> 8.4      6.4 -> 6.3      7.8 -> 7.6
       top              8.2 -> 8.3      8.8 -> 8.8      6.3 -> 6.4
       Registers        2.1             2.5             2.1
     390 at 3x
       pulse            6.4 -> 5.1      3.5 -> 4.6      5.1 -> 4.4
       top              5.4 -> 4.4      3.8 -> 3.8      3.8 -> 3.8
       Registers        0.9             1.3             0.8
     zoomed 2.5x, 1600 at 2x: Registers 3.3, 2.7 and 2.6, where the pulse
     is 7.8, 5.9 and 8.4 with the stepped budget.

   The needle's path gained one flag read, and the moves on it are the
   spread between runs, not a cost: Marcus's pulse at 2x read 7.4, 6.6,
   6.8 and 8.4 across four runs of the same code. The Registers are the
   cheapest figure the Compass draws.
   ============================================================ */
const RGS_CUT=1.75;     /* the wedge, radians, centred on the viewer at open */
const RGS_PTS=3400;     /* points on the outer shell at the mockup's scale */
const RGS_AT=270;       /* that scale: CSS pixels to the outer shell */
const RGS_CORE=2200;    /* the ball of light at CQ 100, at the same scale */
const RGS_DIST=4.2;     /* the camera, in outer shell radii */
const RGS_BIN=32;       /* depth buckets for the back to front pass */
/* HIS THIRTY PER CENT, as HSL saturation times 1.3, clamped at full, on
   every colour the points are painted in. Measured 28 September off the
   Dark lighting's seat tokens through this function, before and after,
   the before being the mockup's own colour for that point:
     Root, lit at Rosa's CQ 97        0.60 -> 0.78
     Heart, lit at Rosa's CQ 97       0.53 -> 0.69
     Crown, lit at Rosa's CQ 97       0.49 -> 0.63
     Root, lit at Gordon's CQ 19.3    0.62 -> 0.81
     Heart, lit at Gordon's CQ 19.3   0.57 -> 0.75
     Crown, lit at Gordon's CQ 19.3   0.54 -> 0.70
     Root, fallen                     0.53 -> 0.70
     Heart, fallen                    0.31 -> 0.39
     Crown, fallen                    0.26 -> 0.34
   The fallen colours land a little short of 1.3 times because a channel
   that dark rounds to a whole number on the way back.
   The ball of light's points take it too. Its glow is the needle's accent,
   the product's token, and does not: a boost on the token would be a second
   accent that only this view paints. */
const RGS_SAT=1.3;
/* the backing store's budget, in pixels: the needle's own 2.4 million, and
   held there at any zoom (coneLayout). The cloud is written a pixel at a
   time and put in one call (coneRegisters), so its cost is the canvas's
   area and never the zoom. The first cut held it to a million, about 1x at
   a desk, on the guess that the pixel loop would be the cost; measured, the
   whole frame was 1.3 to 2.0 ms at a million and 1.9 to 2.4 at the full
   budget, 1600 at 2x, so the million bought nothing and cost the crisp
   point the mockup was drawn with at 1.6x. */
const RGS_PIX=2.4e6;
var RGS={dens:0, n:0, who:'', s0:null, glowSig:'', hs:-1, img:null, bb:null,
 /* one per seat, Root first: whether its shell is drawn. His buttons. */
 on:[1,1,1,1,1,1,1], R:null, T:null, ad:null, cam:null};
function rgsRng(seed){var s=seed>>>0||1;
 return function(){s^=s<<13; s^=s>>>17; s^=s<<5; return ((s>>>0)%1e9)/1e9;};}
function rgsGauss(r){var u=r()||1e-9, v=r(); return Math.sqrt(-2*Math.log(u))*Math.cos(6.2831853*v);}
/* saturation times k in HSL, hue and lightness kept */
function rgsSat(c,k){
 var r=c[0]/255, g=c[1]/255, b=c[2]/255, mx=Math.max(r,g,b), mn=Math.min(r,g,b);
 var l=(mx+mn)/2, d=mx-mn; if(d<1e-6)return [c[0],c[1],c[2]];
 var s=l>.5?d/(2-mx-mn):d/(mx+mn), h;
 if(mx===r)h=(g-b)/d+(g<b?6:0); else if(mx===g)h=(b-r)/d+2; else h=(r-g)/d+4;
 h/=6; s=Math.min(1,s*k);
 var q=l<.5?l*(1+s):l+s-l*s, p=2*l-q;
 var f=function(t){t-=Math.floor(t);
  return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};
 return [Math.round(f(h+1/3)*255),Math.round(f(h)*255),Math.round(f(h-1/3)*255)];}
/* THE CLOUD, laid out once per density. Per point it keeps two directions:
   where it sits on the shell, and the random draw its fallen place is made
   from, because the fallen place depends on the pull and the pull moves.
   Seeded, so a person is the same picture every time they come back. */
function rgsBuild(dens){
 var A=W_ADDR(), TAU=Math.PI*2, rnd=rgsRng(1234), hz0=1e9, i, k;
 BANDS.forEach(function(b){var h=seatHz(b); if(h&&h<hz0)hz0=h;});
 RGS.R=BANDS.map(function(b){var h=seatHz(b); return h?hz0/h:1;});
 /* the Field's 4.2 second breath at the lowest tone, shorter by the ratio */
 RGS.T=RGS.R.map(function(R){return 4.2*R;});
 var c0=Math.PI/2-RGS_CUT/2, ad=[], tot=0;
 BANDS.forEach(function(b,si){
  var mine=A.filter(function(n){return n.b===b;}), N=mine.length; if(!N)return;
  var R=RGS.R[si], per=Math.max(6,Math.round(RGS_PTS*dens*R*R/N));
  var capR=Math.sqrt(4*(1-RGS_CUT/TAU)/N)*.9;
  mine.forEach(function(n,j){
   /* address j of N on a fibonacci lattice laid over the sphere less the
      wedge, so the cut shows every shell in section and hides no address */
   var yy=1-2*(j+.5)/N, rr=Math.sqrt(1-yy*yy);
   var fr=(j*0.618034+si*0.37)%1, th=c0+RGS_CUT+.12+fr*(TAU-RGS_CUT-.24);
   var c=[Math.cos(th)*rr,yy,Math.sin(th)*rr];
   var up=Math.abs(c[1])>.9?[1,0,0]:[0,1,0];
   var t1=[c[1]*up[2]-c[2]*up[1],c[2]*up[0]-c[0]*up[2],c[0]*up[1]-c[1]*up[0]];
   var l1=Math.hypot(t1[0],t1[1],t1[2]); t1=[t1[0]/l1,t1[1]/l1,t1[2]/l1];
   var t2=[c[1]*t1[2]-c[2]*t1[1],c[2]*t1[0]-c[0]*t1[2],c[0]*t1[1]-c[1]*t1[0]];
   ad.push({n:n,si:si,c:c,t1:t1,t2:t2,capR:capR,o:tot,per:per,p:0,pb:-1});
   tot+=per;});});
 var nc=Math.round(RGS_CORE*dens), N2=tot+nc;
 var F=function(){return new Float32Array(N2);};
 RGS.lx=F(); RGS.ly=F(); RGS.lz=F(); RGS.da=F(); RGS.dc=F(); RGS.ds=F();
 RGS.jr=F(); RGS.fm=F(); RGS.rk=F(); RGS.ux=F(); RGS.uy=F(); RGS.uz=F();
 RGS.X=F(); RGS.Y=F(); RGS.Z=F(); RGS.K=F();
 RGS.si=new Uint8Array(N2); RGS.ai=new Uint16Array(N2); RGS.dk=new Uint8Array(N2);
 RGS.bin=new Uint8Array(N2); RGS.ord=new Uint32Array(N2); RGS.cnt=new Uint32Array(RGS_BIN+1);
 ad.forEach(function(a,ai){var c=a.c, t1=a.t1, t2=a.t2;
  for(k=0;k<a.per;k++){i=a.o+k;
   RGS.si[i]=a.si; RGS.ai[i]=ai; RGS.rk[i]=(k+.5)/a.per;
   var aa=a.capR*Math.sqrt(rnd()), bb=rnd()*TAU, ca=Math.cos(aa), sa=Math.sin(aa);
   var cb=Math.cos(bb), sb=Math.sin(bb), jt=1+rgsGauss(rnd)*.008;
   RGS.lx[i]=(c[0]*ca+(t1[0]*cb+t2[0]*sb)*sa)*jt;
   RGS.ly[i]=(c[1]*ca+(t1[1]*cb+t2[1]*sb)*sa)*jt;
   RGS.lz[i]=(c[2]*ca+(t1[2]*cb+t2[2]*sb)*sa)*jt;
   var b2=rnd()*TAU; RGS.da[i]=Math.sqrt(rnd()); RGS.dc[i]=Math.cos(b2); RGS.ds[i]=Math.sin(b2);
   RGS.fm[i]=rnd()<.28?rnd():-1; RGS.jr[i]=.8+.4*rnd();}});
 /* the core, seat index 7, never toggled: it is CQ and not a seat */
 for(i=tot;i<N2;i++){var u,v,w;
  do{u=rgsGauss(rnd)*.12; v=rgsGauss(rnd)*.12; w=rgsGauss(rnd)*.12;}while(Math.hypot(u,v,w)>.36);
  RGS.lx[i]=RGS.ux[i]=u; RGS.ly[i]=RGS.uy[i]=v; RGS.lz[i]=RGS.uz[i]=w;
  RGS.si[i]=7; RGS.ai[i]=65535; RGS.rk[i]=(i-tot+.5)/nc; RGS.fm[i]=-1;}
 RGS.ad=ad; RGS.tot=tot; RGS.n=N2; RGS.dens=dens; RGS.who='';}
/* one address's points set for its pull: the share under the pull falls,
   gathered to a spread that tightens as the pull grows, and the rest stay */
function rgsDirs(a){
 var p=a.p, ks=a.capR*(1-.8*p)*.55, c=a.c, t1=a.t1, t2=a.t2;
 for(var i=a.o;i<a.o+a.per;i++){
  if(RGS.rk[i]<p){var an=ks*RGS.da[i], ca=Math.cos(an), sa=Math.sin(an), cb=RGS.dc[i], sb=RGS.ds[i];
   RGS.ux[i]=c[0]*ca+(t1[0]*cb+t2[0]*sb)*sa; RGS.uy[i]=c[1]*ca+(t1[1]*cb+t2[1]*sb)*sa;
   RGS.uz[i]=c[2]*ca+(t1[2]*cb+t2[2]*sb)*sa; RGS.dk[i]=1;}
  else {RGS.ux[i]=RGS.lx[i]; RGS.uy[i]=RGS.ly[i]; RGS.uz[i]=RGS.lz[i]; RGS.dk[i]=0;}}
 a.pb=p;}
/* the figure's box: clear of the two name rails at a desk, as the needle's
   was, with the fallen matter's reach below the outer shell */
/* 1.15 ACROSS, 1.38 DOWN. A shell's outline sits near the pivot's depth,
   where perspective is close to one, so across it needs little over its
   radius; 1.30, the nearest point's perspective, was the first cut, and at
   390 it drew the figure two thirds of the canvas wide with a third of the
   card empty under it. Down, the fallen matter reaches half a radius under
   the outer shell before perspective. */
function rgsGeo(W,H){
 var side=20;
 var s0=Math.max(40,Math.min((W-2*side)/2/1.15,(H-24)/2/1.38));
 return {s0:s0, sc:s0*CONE.z, cx:W/2+CONE.zx, cy:H/2-.06*s0*CONE.z+CONE.zy};}
function coneRegisters(){
 var c=CONE.cv, g=CONE.g, TAU=Math.PI*2, dpr=CONE.dpr, i, k, q;
 var BW=c.width, BH=c.height, W=BW/dpr, H=BH/dpr;
 CONE.hits=[];
 var r=compute(), M=coneMirSync(r), read=!r.unread;
 /* the spring the needle's level rides on, so CQ arrives and never snaps */
 var CQ=read?clamp(M.cq.x,0,100)/100:0;
 var G=rgsGeo(W,H);
 /* the density follows the figure's size, in twentieths, so a person's
    cloud is laid out again on a resize and never on a frame */
 var dens=Math.round(clamp(Math.pow(G.s0/RGS_AT,2),.35,1.6)*20)/20;
 if(dens!==RGS.dens||!RGS.n)rgsBuild(dens);
 /* a new record starts steady, as coneMirSync does: moving from one person
    to another is never drawn as a change in either. Found by the
    profile-switch-audit workflow 14 November: CURP carries no toString, so
    CURP+'' was always the literal '[object Object]' and this key tracked only
    S.who. Switching profiles through #psel still worked, because S.who always
    changes with it, but pImport replacing CURP with a new object while S.who
    stays put (a sign in, a pasted or linked record onto the open profile) left
    this key unchanged, so the register cloud read the new record's charge as
    a drift from the old one instead of starting steady. coneMirSync just above
    and rings.js's frSig already key the same question on CURP.id||CURP.nm;
    this now does the same instead of a bare concatenation. */
 var key=(CURP.id||CURP.nm||'')+'|'+S.who, fresh=key!==RGS.who; RGS.who=key;
 var sp=[0,0,0,0,0,0,0], sn=[0,0,0,0,0,0,0], ad=RGS.ad;
 for(i=0;i<ad.length;i++){var a=ad[i], pt=leverPull(a.n.sq||0);
  if(fresh||rbStill())a.p=pt; else a.p+=(pt-a.p)*.08;
  if(a.pb<0||Math.abs(a.p-a.pb)>.004)rgsDirs(a);
  sp[a.si]+=a.p; sn[a.si]++;}
 /* each shell's radius this frame: its tone's breath, as deep as it is clear */
 var Rt=RGS.R.map(function(R,s){
  if(rbStill()||!sn[s])return R;
  return R*(1+.03*(1-sp[s]/sn[s])*Math.sin(TAU*CONE.t/RGS.T[s]));});
 Rt.push(1);
 /* the cut faces the viewer where the view opened, and sways about it */
 if(RGS.s0===null)RGS.s0=CONE.spin;
 var yaw=CONE.spin-RGS.s0+(rbStill()?0:.45*Math.sin(CONE.t*.21)), pit=CONE.nt;
 var cy_=Math.cos(yaw), sy_=Math.sin(yaw), cp=Math.cos(pit), spn=Math.sin(pit);
 var scB=G.sc*dpr, cxB=G.cx*dpr, cyB=G.cy*dpr;
 RGS.cam={cy:cy_,sy:sy_,cp:cp,sp:spn,sc:G.sc,cx:G.cx,cyy:G.cy,Rt:Rt};
 /* THE BALL OF LIGHT'S GLOW, the needle's own: the accent as the element's
    background, painted when it changes and never on a frame where only the
    breath moved. At the mockup's reach and strength, both CQ's. */
 var ink=INK(), gc=GOLDC(), hot=LIGHT()?gc:mixc(ink,gc,.18);
 var gR1=Math.round(G.sc*(.35+.9*CQ)), gR2=Math.round(G.sc*.28), ga1=.30*CQ*CQ, ga2=.55*CQ*CQ;
 var gsig=Math.round(G.cx)+'|'+Math.round(G.cy)+'|'+gR1+'|'+gR2+'|'+ga1.toFixed(3)+'|'+gc.join()+'|'+hot.join();
 if(RGS.glowSig!==gsig){RGS.glowSig=gsig;
  var at=' at '+Math.round(G.cx)+'px '+Math.round(G.cy)+'px,';
  c.style.backgroundImage=ga1<.004?'none'
   :'radial-gradient(circle '+gR2+'px'+at+rgba(hot,ga2)+','+rgba(hot,ga2*.35)+' 35%,'+rgba(hot,0)+' 100%),'
   +'radial-gradient(circle '+gR1+'px'+at+rgba(gc,ga1)+','+rgba(gc,ga1*.35)+' 35%,'+rgba(gc,0)+' 100%)';}
 /* the palette this frame: each seat lit toward the ink by CQ and its
    fallen matter a quarter of its token, then his thirty per cent. A seat
    under the pointer, in the rail or on its button, stands forward. */
 var hs=RGS.hs>=0?RGS.hs:(CONE.hov>=0&&MIRROR[CONE.hov]?BANDS.indexOf(MIRROR[CONE.hov].seat):-1);
 var LC=[], DC=[], VA=[];
 for(q=0;q<7;q++){var col=bc(BANDS[q]);
  LC.push(rgsSat(mixc(col,ink,.06+.26*CQ),RGS_SAT));
  DC.push(rgsSat([Math.round(col[0]*.26),Math.round(col[1]*.22),Math.round(col[2]*.22)],RGS_SAT));
  var sb=PMBANDS.find(function(b){return b.b===BANDS[q];}), sf=sb?sonifyPulse('chakra:'+sb.k):0;
  VA.push(RGS.on[q]?(hs<0?1:(hs===q?1.35:.35))*(1+.3*sf):0);}
 LC.push(rgsSat(hot,RGS_SAT)); DC.push(LC[7]); VA.push(1);
 var sonAddr=-1,sonA=0;
 if(!rbStill()&&SONIFY_VISUAL&&SONIFY_VISUAL.key.indexOf('address:')===0){
  sonA=sonifyPulse(SONIFY_VISUAL.key);if(sonA>0)sonAddr=ad.findIndex(function(a){return 'address:'+a.n.i===SONIFY_VISUAL.key;});}
 var br=rbStill()?1:.86+.14*Math.sin(TAU*CONE.t/4.2);
 var nCore=Math.round((RGS.n-RGS.tot)*CQ*CQ), tf=rbStill()?0:CONE.t/3.6;
 /* PROJECT, and bucket by depth for the back to front pass: a counting
    sort into RGS_BIN buckets, linear in the points and no garbage */
 var n=RGS.n, X=RGS.X, Y=RGS.Y, Z=RGS.Z, K=RGS.K, BN=RGS.bin, CN=RGS.cnt;
 var UX=RGS.ux, UY=RGS.uy, UZ=RGS.uz, SI=RGS.si, AI=RGS.ai, DK=RGS.dk, FM=RGS.fm, JR=RGS.jr;
 CN.fill(0); var live=0;
 for(i=0;i<n;i++){var s=SI[i];
  if(!VA[s]||(s===7&&i-RGS.tot>=nCore)){BN[i]=255; continue;}
  var R=Rt[s], x=UX[i]*R, y=UY[i]*R, z=UZ[i]*R;
  if(DK[i]){var p=ad[AI[i]].p, f=FM[i]<0?1:(FM[i]+tf)%1;
   var rf=1-.22*p*f; x*=rf; z*=rf; y=y*rf-.5*p*f*JR[i]*R;}
  var x1=x*cy_+z*sy_, z1=-x*sy_+z*cy_, y2=y*cp-z1*spn, z2=y*spn+z1*cp;
  var kk=RGS_DIST/(RGS_DIST-z2);
  X[i]=cxB+x1*kk*scB; Y[i]=cyB-y2*kk*scB; Z[i]=z2; K[i]=kk;
  var bq=Math.floor((z2+1.4)/2.8*RGS_BIN); bq=bq<0?0:(bq>=RGS_BIN?RGS_BIN-1:bq);
  BN[i]=bq; CN[bq+1]++; live++;}
 for(q=1;q<=RGS_BIN;q++)CN[q]+=CN[q-1];
 var OR=RGS.ord;
 for(i=0;i<n;i++){if(BN[i]!==255)OR[CN[BN[i]]++]=i;}
 /* THE BUFFER. One ImageData the size of the backing store, written a
    pixel at a time and put once. Only the rows last frame touched are
    cleared and only the box this frame and last frame touched is put, so
    a figure a third of the canvas pays for a third of it. */
 if(!RGS.img||RGS.img.width!==BW||RGS.img.height!==BH){
  RGS.img=g.createImageData(BW,BH); RGS.bb=null;}
 var D=RGS.img.data, pb=RGS.bb;
 if(pb)for(q=pb[1];q<pb[3];q++)D.fill(0,(q*BW+pb[0])*4,(q*BW+pb[2])*4);
 var bx0=BW, by0=BH, bx1=0, by1=0, zg=(1+(CONE.z-1)*.2)*dpr;
 var cqA=.26+.60*CQ;
 for(q=0;q<live;q++){i=OR[q]; var s2=SI[i], dark=DK[i]===1, al, sz, cc;
  if(s2===7){cc=LC[7]; al=(.30*CQ+.05)*br; sz=1.2;}
  else if(dark){cc=DC[s2]; al=.72*Math.min(1,VA[s2]); sz=2.1;}
  else {var dA=.55+.45*clamp((Z[i]+1.2)/2.4,0,1);
   cc=LC[s2]; al=cqA*(1-.55*ad[AI[i]].p)*dA*VA[s2]; sz=1.35;
    if(AI[i]===sonAddr&&sonA>0){al=Math.min(1,al*(1+.7*sonA));sz+=.5*sonA;}}
  sz*=(.75+.35*K[i])*zg;
  /* a whole number of pixels, with the light kept: a point drawn wider
     than it is carries less per pixel, and a narrower one more. ROUNDED
     DOWN, NOT TO THE NEAREST. The first cut drew a 1.5 pixel point as two
     by two at 0.56 of its alpha, which kept the light and lost the peak:
     beside mockup A at one scale, Rosa's shells read as a grey speckle
     where the mockup's read as rings in their seats' colours, because a dot
     is seen by its brightest pixel. The second cut drew every small point
     as one pixel, and a lit point at Rosa's CQ needs over twice one
     pixel's alpha, so the clamp threw away more than half her light. So
     the square is the smallest that carries the point's light unclamped:
     as bright at its peak as it can be, and nothing lost. */
  var w=Math.ceil(sz*Math.sqrt(al)-.001); w=w<1?1:(w>3?3:w);
  var aa=al*sz*sz/(w*w); if(aa>1)aa=1; if(aa<.004)continue;
  var x0=Math.round(X[i]-w/2), y0=Math.round(Y[i]-w/2), x2=x0+w, y3=y0+w;
  if(x0<0)x0=0; if(y0<0)y0=0; if(x2>BW)x2=BW; if(y3>BH)y3=BH;
  if(x0>=x2||y0>=y3)continue;
  if(x0<bx0)bx0=x0; if(y0<by0)by0=y0; if(x2>bx1)bx1=x2; if(y3>by1)by1=y3;
  var cr=cc[0], cg=cc[1], cb=cc[2], a255=aa*255;
  for(var yy=y0;yy<y3;yy++)for(var xx=x0;xx<x2;xx++){var o=(yy*BW+xx)*4, A0=D[o+3];
   if(A0===0){D[o]=cr; D[o+1]=cg; D[o+2]=cb; D[o+3]=a255; continue;}
   var Af=A0/255, na, k1;
   /* dark is laid over, light is added, both in premultiplied terms and
      handed back straight, which is what ImageData holds */
   if(dark){na=Af+aa-Af*aa; k1=Af*(1-aa);}
   else {na=Af+aa; if(na>1)na=1; k1=Af;}
   var iv=1/na;
   D[o]=(D[o]*k1+cr*aa)*iv; D[o+1]=(D[o+1]*k1+cg*aa)*iv; D[o+2]=(D[o+2]*k1+cb*aa)*iv; D[o+3]=na*255;}}
 var nb=bx1>bx0?[bx0,by0,bx1,by1]:null, ux0, uy0, ux1, uy1;
 if(nb||pb){var U=nb&&pb?[Math.min(nb[0],pb[0]),Math.min(nb[1],pb[1]),Math.max(nb[2],pb[2]),Math.max(nb[3],pb[3])]:(nb||pb);
  ux0=U[0]; uy0=U[1]; ux1=U[2]; uy1=U[3];
  g.putImageData(RGS.img,0,0,ux0,uy0,ux1-ux0,uy1-uy0);}
 RGS.bb=nb;}
/* what is under the pointer, as words, for the canvas's own tooltip: the
   address whose patch is nearest, on a shell that is drawn. The nearer of
   two patches under one point wins. No figure is printed: whether a weight
   is impaired or blocked is not ruled yet, and held is. */
function rgsPickAt(x,y){
 var C=RGS.cam, ad=RGS.ad; if(!C||!ad)return null;
 var best=null, bs=1e9, bz=0;
 for(var i=0;i<ad.length;i++){var a=ad[i]; if(!RGS.on[a.si])continue;
  var R=C.Rt[a.si], wx=a.c[0]*R, wy=a.c[1]*R, wz=a.c[2]*R;
  var x1=wx*C.cy+wz*C.sy, z1=-wx*C.sy+wz*C.cy, y2=wy*C.cp-z1*C.sp, z2=wy*C.sp+z1*C.cp;
  var k=RGS_DIST/(RGS_DIST-z2), px=C.cx+x1*k*C.sc, py=C.cyy-y2*k*C.sc;
  var rr=Math.max(8,a.capR*R*k*C.sc), d=Math.hypot(x-px,y-py)/rr;
  if(d<=1&&d-z2*.5<bs){bs=d-z2*.5; best=a; bz=z2;}}
 /* the core stands at the pivot, so it is in front of every patch on the
    far side: at the centre of Rosa the first cut named a Sacral patch
    behind the light instead of the light */
 if((!best||bz<0)&&Math.hypot(x-C.cx,y-C.cyy)<C.sc*.2)
  return {core:true};
 return best;
}
function rgsTipAt(x,y){
 var best=rgsPickAt(x,y);if(!best)return '';
 if(best.core)return 'Your coherence, as the light at the center.';
 var n=best.n, nm=/_Unnamed$/.test(n.k)?'An address with no name yet':n.k;
 return nm+((n.sq||0)>=4?', held at ':', at ')+n.b+'.';}
/* one seat's circle, set to what it does now. The ring is the seat's own
   token and breaks when the shell is off, the Field's off state: the circle
   keeps its length and loses its colour, because an off shell is hidden from
   the picture and not unread. */
function rgsSeatSync(b){
 var si=+b.getAttribute('data-cnseat'), on=!!RGS.on[si], nm=BANDS[si];
 b.setAttribute('aria-pressed',on); b.classList.toggle('on',on);
 var say=(on?'Hide':'Show')+' the '+nm+' shell, '+seatHz(nm)+' Hz';
 /* the name stays put and aria-pressed carries the state: a label that flips
    to Hide on a button that already says it is pressed says it twice */
 b.setAttribute('aria-label',nm+' shell, '+seatHz(nm)+' Hz');
 if(typeof fbTip==='function'){fbTip(b,say+'. Ring: the laws held at '+nm+', as coherence reads them.');
  if(!FB_COARSE)b.setAttribute('data-tip-t',nm+' shell');}}
/* THE SEVEN SEAT SWITCHES, his ask, "create a button for each root sacral so
   I can turn them on and off", Root first, the order he named them in. They
   stood under the figure as seven text pills in the key. They are the
   overlay bar's own circles now, in the bar's own place, because in the
   Registers the three switches that were there draw nothing and the seven
   are what is left to switch. The mark is the seat's own shell: one ring,
   sized by where its shell sits, Root on the outside and Crown at the
   centre, which is the order the figure nests them in. The ring round the
   circle is the seat's reading, its laws as CQ reads them, so a shell that
   is clear is a long ring. No pill: seven numbers beside the eight on the
   panels would be a column of figures nobody asked for, and the tone is on
   the hover. */
function cnSeatMark(si){
 var r=[9.4,8,6.6,5.2,3.9,2.7,1.5][si]||5;
 return '<circle cx="12" cy="12" r="'+r+'"/>';}
function cnSeatOrbs(){
 var out=[];
 BANDS.forEach(function(nm,si){
  var b=fbOrb({nm:nm,ic:cnSeatMark(si),tip:''});
  b.setAttribute('data-cnseat',si); b.classList.add('cn-sb2');
  b.querySelector('.fb-orb').style.setProperty('--c',seatCol(nm));
  b.querySelector('.val').setAttribute('stroke-dasharray',clamp(coneSeatLaw(nm),0,100).toFixed(1)+' 100');
  out.push(b);});
 return out;}
/* THE CANVAS FILLS THE CARD. The sheet's height is a cap from when the reading
   shared this card, and it is what made the Compass a quarter of the stage
   (see THE NEEDLE above). In tab mode the canvas takes whatever the card has
   left under its header and above the key; on a phone, where the page
   scrolls and the names follow the figure, it takes a tall box for a tall
   figure. As a sheet over another surface it keeps the sheet's own size. */
function coneFit(){
 var c=CONE.cv; if(!c)return;
 var card=c.closest?c.closest('.cone-card'):null;
 /* STACKED OR THREE ACROSS, round OJ. The panels need their share of the
    stage: with a left column opened at 1280 the stage is about 600 and the
    pane would have been a sliver between two panels, so under 760 the
    panels go under the figure as they do on a phone. Read here, off the
    card's own width, and written to the sheet as a class, because the
    layout is the sheet's and the canvas's height is this function's. */
 var fig=c.closest?c.closest('.cone-fig'):null;
 var stk=innerWidth<900||(card?card.clientWidth<760:false);
 if(fig)fig.classList.toggle('stk',stk);
 if(!CONE.tab){c.style.height=''; return;}
 if(!card)return;
 var h;
 /* the board stacks as a phone only on a phone: a narrow desktop column keeps the whole panel and its margins */
 if(stk&&!(CONE.climb&&innerWidth>=900)){
  h=Math.max(380,Math.min(innerHeight-140,c.clientWidth*1.5));
  /* the board takes the width: its own shape, with the air round the frame
     trimmed (CBOARD.sync, the same 101 units) */
  if(CONE.climb)h=c.clientWidth*(944-2*101)/(1100-2*101);}
 else {
  var cb=card.getBoundingClientRect(), cs=getComputedStyle(card);
  var key=card.querySelector('.cone-key');
  h=cb.bottom-parseFloat(cs.paddingBottom||0)-c.getBoundingClientRect().top
   -(key?key.getBoundingClientRect().height:0)-2;
  h=Math.max(340,h);}
 c.style.height=Math.floor(h)+'px';}
/* ============================================================
   THE KEY, UNDER THE FIGURE. What Regulation and Layers used to paint
   on it. Tool information, the same kind the hint carries, so it sits
   on the well between the canvas and the hint, in markup and in the
   rail's own type: the quiet 11 pixel label over a 12.5 pixel name in
   its colour. Nothing is rendered when both switches are off, so the
   default figure keeps every pixel it had.
   ============================================================ */
function coneKey(){
 /* the Registers draw no rings, so Layers is not offered there and its rows
    do not print. The seat switches that used to take the key are circles in
    the overlay bar now, so the Registers carry no key at all. */
 var shl=CONE.shells&&!CONE.top, lay=CONE.layers&&!shl;
 if(!lay)return '';
 var grp=function(h,rows){
  return '<div class="ck-g"><span class="ck-h">'+h+'</span>'
   +'<span class="ck-rows">'+rows+'</span></div>';};
 var h='';
 if(lay){
  var lrow=function(list,col){
   return list.map(function(nm){
    return '<span class="ck-r" style="--ax:'+col+'">'+esc(nm)+'</span>';}).join('');};
  h+=grp('Released, from the waist up',lrow(CONE_HI,rgbcss(GOLDC())));
  h+=grp('Compressed, from the waist down',lrow(CONE_LO,seatCol('Root')));}
 return '<div class="cone-key">'+h+'</div>';}
/* the wheel's own address list, named once so the cone does not reach for a
   global whose name might move */
function W_ADDR(){return W;}
/* nearest pole under the pointer, or nothing. Drawn front to back, so the
   nearest match wins rather than the first one found. */
var CONE_SON_AT=null;
function coneSonReading(h){
 if(h&&h.n)return sonifyRegister({kind:'address',id:h.n.i},sonifyMode());
 return h&&h.m&&h.path==null?sonifyBand(h.m.seat,sonifyMode()):null;
}
function coneSonPaint(){
 if(!SONIFY_VISUAL||rbStill()||!CONE.g||!CONE.hits.length)return;
 var now=performance.now();if(SONIFY_VISUAL.key.indexOf('chakra:')!==0||now>=SONIFY_VISUAL.start+SONIFY_VISUAL.duration)return;
 var g=CONE.g;g.save();g.setTransform(CONE.dpr,0,0,CONE.dpr,0,0);
 CONE.hits.forEach(function(h){if(!h.m||h.path!=null)return;
  var b=PMBANDS.find(function(b){return b.b===h.m.seat;}),a=b?sonifyPulse('chakra:'+b.k,now):0;
  if(a<=0)return;g.beginPath();g.arc(h.x,h.y,Math.min(12,h.r),0,Math.PI*2);
  g.strokeStyle=rgba(bc(h.m.seat),.75*a);g.lineWidth=1.6;g.stroke();});g.restore();
}
function coneSonHover(h){var r=coneSonReading(h),key=r&&r.key||null;CONE_SON_AT=key; /* CHANGED 21 December, owner ruling: harmonic tones play on Listen after a click, never on hover */}
function coneHit(x,y){
 var best=null,bd=1e9;
 (CONE.hits||[]).forEach(function(h){
  var d=Math.hypot(x-h.x,y-h.y);
  if(d<=h.r&&d<bd){bd=d;best=h;}});
 return best;}
function coneLayout(){
 var c=CONE.cv; if(!c)return;
 coneFit();
 var b=c.getBoundingClientRect();
 /* A PIXEL BUDGET, NOT ONLY A DENSITY CAP. The canvas now fills the stage,
    which at 1600 by 1000 is twice the area it had, and at twice the density
    that is 3.8 million pixels a frame. Measured on a software raster, the
    floor this product has to hold on a machine with no GPU: 11 ms a frame
    against the old figure's 8.5, over the 8 ms this surface may spend. The
    backing store is held to 2.4 million pixels, a quarter over what the old
    430 pixel canvas used at twice the density, so a large canvas steps down
    to about 1.6x and a phone keeps its full 2x. Lines stay sharp at 1.6. */
 /* AND THE BUDGET STEPS DOWN AS THE FIGURE COMES CLOSER, round KQ. Zoomed,
    the glass faces, the limbo drum's gradient and the over and under bands
    each cover most of the canvas instead of a third of it, and on a software
    raster fill cost is pixels covered: measured at 1600 by 1000 at twice the
    density, the needle went from 9.0 ms whole to 16.4 at two and a half
    times, and the drum's gradient alone was 4.3 of that. So past 1.4 times
    the store holds seven tenths of the pixels and past 2.2 half of them. The
    lines are drawn from geometry, so they keep their width at any zoom; what
    softens is the edge, and only on a canvas that was already stepped down.
    A phone's canvas is small enough that it never reaches the cap. */
 CONE.zb=coneZBud();
 /* THE REGISTERS DO NOT STEP DOWN WITH THE ZOOM. The step exists because
    the needle's big translucent fills cover more pixels as the figure comes
    closer. The Registers make one canvas call a frame, a put of the box the
    points touched, and that box can grow only to the canvas itself, which
    the budget already allows for. So a closer look is not softened. */
 var bud=(CONE.shells&&!CONE.top)?RGS_PIX:2.4e6*CONE.zb;
 CONE.dpr=Math.min(atuDpr(2),
  Math.max(1,Math.sqrt(bud/Math.max(1,b.width*b.height))));
 c.width=Math.max(1,b.width*CONE.dpr); c.height=Math.max(1,b.height*CONE.dpr);
 if(CONE.climb)clRender();}
function coneTick(){
 if(!CONE.open)return;
 atuFlush();   /* a new size first: it clears the canvas, ui/resizegate.js */
 /* EASED, NEVER SNAPPED. Ruled. On the same spring as the Field's beads
    (mvSpring, ui/wheel.js): it starts from rest, arrives in about 420ms by
    time and not by frame, and lets go of the target once it is close enough
    to see, when the idle drift takes over again. */
 /* THE REGISTERS DO NOT TURN TO AN AXIS. A shell is a whole seat, so there
    is no meridian to bring round, and a name in the rail lights its seat's
    shell instead (coneRegisters). No idle drift either: the figure sways
    about its cut in its own draw, and a drift would carry the cut away. */
 var shl=CONE.shells&&!CONE.top;
 if(shl)CONE.spinTo=null;
 if(CONE.spinTo===null||CONE.drag)CONE.spinV=0;
 var tn=performance.now(), tdt=Math.min(.1,(tn-(CONE.spinT||tn-16))/1000); CONE.spinT=tn;
 if(CONE.spinTo!==null&&!CONE.drag){
  var s=mvSpring(CONE.spin,CONE.spinV||0,CONE.spinTo,tdt); CONE.spin=s[0]; CONE.spinV=s[1];
  if(rbStill()||(Math.abs(CONE.spinTo-CONE.spin)<0.004&&Math.abs(CONE.spinV)<0.05)){CONE.spin=CONE.spinTo; CONE.spinTo=null; CONE.spinV=0;}}
 else if(!rbStill()&&!CONE.drag&&!shl)CONE.spin+=0.0022;
 /* from above nothing turns to the front, so the lit row is the axis a
    pointer is on, or none. Lighting the row the idle spin reached would
    walk the rail round on its own with nothing on the figure moving. The
    Registers turn nothing to the front either. */
 if(!CONE.climb)CONE.front=CONE.hov;
 /* the figure had a spin and no clock. Anything that has to breathe rather
    than turn needs its own time, and the band of souls at the median does. */
 if(!rbStill())CONE.t+=1/60;
 coneMirStep(1/60);
 if(!CONE.drag&&!CONE.pinch)coneZoomStep();
 if(!CONE.climb)coneDraw();
 /* the glass takes the tone of the ground the canvas has just read */
 if(coneLt()!==CONE.lt||S.theme!==CONE.th)coneTone();
 /* the Registers' hover name, kept current as the shells turn under a still
    pointer, which is the only way a turning figure's tooltip stays true.
    Written only when it changes: a title set sixty times a second is a
    style recalculation sixty times a second. */
 if(shl&&CONE.ptr&&CONE.cv){
  var tip=rgsTipAt(CONE.ptr.x,CONE.ptr.y);
  if(tip!==CONE.tip){CONE.tip=tip; CONE.cv.title=tip;}}
 CONE.raf=requestAnimationFrame(coneTick);}
/* TWO WAYS IN, ONE FIGURE. As a modal it is what a drill opens, over the top
   of whatever a person was reading, and it closes back to that. As a tab it is
   a surface inside the stage with no backdrop and no close button, because
   closing a tab leaves a person looking at nothing. inTab is the only
   difference and it changes where the host sits, not what is drawn. */
/* THE PARAGRAPH UNDER THE COMPASS WAS A DESCRIPTION OF THE DRAWING.

   "Eight qualities. Each one runs clean at the crown and inverted at the
   floor, and the figure is widest where a behaviour has travelled furthest
   from the quality it started as." Every clause of that is about the picture.
   A person who can see the picture does not need it, and a person who cannot
   is not helped by it. Nothing in it was about them.

   What goes there is the reading, and the loop it sits in.

   Integrity is the hull. A hole in the hull means the ship takes on water,
   which is the codex's own image and the reason integrity is measured at all.
   Integrity raises coherence. Coherence raises what a person can hold to,
   which raises integrity again. It is a loop that turns either way, and the
   whole instrument is pointed at which way it is turning for you. You float
   the ship out of the water so that it can float.

   So: where you are, which way the loop is running, and the one axis
   furthest from its own quality. Three facts about the person, then one line
   on how to turn the figure. */
function coneRead(){
 var r=compute();
 /* HS SWEEP. The empty state takes the one canonical wording, and the two
    sentences on how to handle the figure are gone from both empty states:
    "Drag to turn it. Press any name to read that axis." The figure turns under
    a drag and the names are buttons, and he has asked, more than once, that a
    section never explain how to use itself. */
 if(r.unread)return '<p class="cone-p">Nothing has been read yet. '
  +'Write a story or set a charge.</p>';
 /* and while CQ is still filling there is no position to name. CQ 0 with
    no law answered read "below the oscillating band" to somebody who had
    only not done the intake. */
 if(!r.complete)return '<p class="cone-p">Coherence is still filling, with <b>'
  +esc(tierSay(r))+'</b>. Your position on this figure settles once all '
  +SI.length+' are in.</p>';
 var cq=Math.round(r.CQ);
 /* ROUND RG, THE COPY SWEEP. His words, about this paragraph: "you read 62
    above the oscillating band. Your integrity is 6.2. Integrity is the hull.
    It's got to be human... it has to be unpacked into what actually needs to
    be changed."

    Four misses, and each was a real one. "You read 62" never said what read
    62. "The oscillating band" is forty to sixty on this figure and forty one
    to fifty as a tier, so Diane at 59 read "inside the oscillating band" here
    and Even on every other surface: one word, two meanings. "Your integrity
    is 6.2" was a figure with no meaning on the screen. And nothing said what
    to do. So: what the number is, where it sits in plain words, what
    integrity is, and the one law with the most room, with what it asks. */
 var band=cq>=60?'You sit above the middle band of the figure'
  :cq<=40?'You sit below the middle band of the figure'
  :'You sit in the middle band of the figure';
 var rising=r.Ig>=5;
 /* THE LAW WITH THE MOST ROOM. CQ is the laws summed (cqSum), so the lowest
    one has the most room to rise. weakL is the first of the lowest, so a tie
    is said as a tie, and a field with every law level names none. */
 /* weakL is null when no law is answered. The !r.complete return above
    already keeps that out of here, and this guard keeps it out if that
    return ever moves. */
 var lo=r.weakL?S.law[r.weakL.nm]:0, hi=Math.max.apply(null,SI.map(function(l){return S.law[l.nm];}));
 var tied=SI.filter(function(l){return Math.abs(S.law[l.nm]-lo)<0.05;}).length;
 var weak=(!r.weakL||hi-lo<0.05)?''
  :'<p class="cone-p">'+(tied>1?'<b>'+esc(r.weakL.nm)+'</b> is one of the '+tied+' laws you keep least. '
    :'The law you keep least is <b>'+esc(r.weakL.nm)+'</b>. ')
   +unpSay(r.weakL.nm,'law')+' Your coherence is built from your answers on the laws, '
   +'so this one has the most room to rise.</p>';
 /* EVERY NUMBER SAYS WHAT IT IS OUT OF. His instruction, and this line broke
    it twice: "you read 88" and "integrity 9.3" with nothing to measure either
    against. Coherence runs nought to a hundred and integrity runs nought to
    ten, which are two different scales printed side by side in one sentence,
    so a reader with no scale is not being vague at, they are being misled. */
 /* AND THE SAME SCRUB HERE. This printed coherence twice in two sentences,
    once as "you read 29 out of 100" and again as "coherence 29 of 100", which
    is the shape he objected to and a repetition on top of it. The band already
    says where the number sits, so the number is said once and the sentence
    carries the meaning rather than the arithmetic. */
 /* "CURRENTLY TURNING" CAME OFF. The direction is read from where integrity
    sits, the top or the bottom half of its range, and not from a change over
    time, so the sentence says what it is read from and claims no movement. */
 return '<p class="cone-p">Your coherence is <b>'+fmtPct('cq',r.CQ)+'</b>. '+unpSay('coherence')+' '
  +band+', where it is common to swing between better days and worse ones.</p>'
  /* INTEGRITY MEANT TWO THINGS ON THIS SCREEN, 18 November. The figure
     printed as "your integrity" is r.Ig, the law mean lifted by the poles and
     pulled down by overshoot (engine/compute.js, the registry's own say for
     the integrity kind), while the sentence printed beside it, the table's,
     makes integrity how well you keep the laws, which is CQ, printed one line
     above at a different figure. Integrity keeps the table's one meaning, and
     the figure says what it is built from in its own sentence, with each of
     its two words carrying its meaning. Recorded in DECISIONS.md. */
  +'<p class="cone-p">Your laws, lifted by what is '+unp('installed','installed')+' and pulled down by '
  +unp('overshoot','overshoot')+', read <b>'+fmtPct('integrity',r.Ig)+'</b>.</p>'
  +'<p class="cone-p">'+unpSay('integrity')+' Integrity is the hull. A hole in it means the ship takes '
  +'on water, and everything above the waterline stops mattering. Integrity '
  +'raises coherence, coherence raises what you can hold to, and that raises '
  +'integrity again. The loop turns both ways. Yours is turning '
  +'<b>'+(rising?'up':'down')+'</b>, because your laws, read that way, are in the '
  +(rising?'top':'bottom')+' half of their range.</p>'
  +weak
  /* "You are floating the ship out of the water so that it can float" came
     off the end: a ship floats in water, so the sentence cannot be pictured,
     and the hull line above already carries the metaphor whole. */
  ;}

/* ============================================================
   COHERENCE OVER TIME. The span buttons become a graph.

   Ruled: "the 30 day, quarter and year, we want a 2D graph representation on
   the lower right hand side, and when you cycle through you can see your
   progress in graph form. And if you click on that it'll take you to the
   summary page."

   The series comes from the engine, which reads it out of the snapshots that
   were already being written and that nothing was drawing.

   A GRAPH OF ONE POINT IS A FLAT LINE, AND A FLAT LINE IS A CLAIM. It says
   nothing changed. One reading is not that, so the empty and the single point
   states say what they are instead of drawing an axis.
   ============================================================ */
function coneGraph(){
 var sr=seriesRead(CURP,CONE.span,Date.now());
 var h='<div class="cn-gr" id="cngraph">'
  /* SENTENCE CASE IN THE SOURCE. The sheet capitalises this class, so title
     case typed in as well is a second copy of a rule in the one place it can
     disagree with the first. Every other label in the product is written in
     sentence case for that reason. */
  +'<div class="cn-gh"><span class="pm-eye">Coherence over time</span>'
  +'<div class="cn-spans">'
  +SPANS.map(function(sp){
    return '<button type="button" class="cn-sb'+(sp.k===CONE.span?' on':'')+'" '
     +'data-cnspan="'+sp.k+'" aria-pressed="'+(sp.k===CONE.span)+'">'
     +esc(sp.nm)+'</button>';}).join('')
  +'</div></div>';
 if(sr.state==='none'){
  /* HS sweep: "Every save writes a point, so this fills in as you go"
     explained how the chart fills, which the chart does. */
  h+='<p class="cn-gp">Nothing on the record for this span.</p>';}
 else if(sr.state==='one'){
  h+='<p class="cn-gp">One reading in this span, at <b>'+fmtPct('cq',sr.last)+'</b>. '
   +'Two makes a line.</p>';}
 else {
  /* the axis is the range that is actually there, with a floor of ten points
     so a quiet month does not draw as a cliff. */
  var lo=Math.min(sr.lo,sr.hi-10), hi=Math.max(sr.hi,sr.lo+10);
  var span=hi-lo||1, t0=sr.t0, tspan=(sr.t1-sr.t0)||1;
  var pts=sr.pts.map(function(p){
   return {x:((p.ms-t0)/tspan*100), y:(100-((p.cq-lo)/span*100))};});
  var d=pts.map(function(p,i){
   return (i?'L':'M')+p.x.toFixed(2)+','+p.y.toFixed(2);}).join(' ');
  var area=d+' L'+pts[pts.length-1].x.toFixed(2)+',100 L'+pts[0].x.toFixed(2)+',100 Z';
  var col=sr.dir==='down'?'var(--bad)':(sr.dir==='up'?'var(--good)':'var(--accent)');
  h+='<svg class="cn-gsvg" viewBox="0 0 100 100" preserveAspectRatio="none" '
   +'aria-label="Coherence over the last '+esc(sr.span.nm.toLowerCase())+'">'
   +'<path d="'+area+'" fill="'+col+'" opacity=".12"/>'
   +'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="1.6" '
   +'vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>'
   +'</svg>'
   /* THE NUMBERS ARE PRINTED, NOT HOVERED. A phone has no hover, and the
      reading a person came for is the two ends and the direction. */
   +'<div class="cn-gf"><span>'+fmtPct('cq',sr.first)+'</span>'
   +'<b>'+(sr.dir==='up'?'up':(sr.dir==='down'?'down':'level'))+'</b>'
   +'<span>'+fmtPct('cq',sr.last)+'</span></div>';}
 h+='<button type="button" class="cn-gmore" id="cngomore">Open the summary</button>';
 return h+'</div>';}
/* THE NAMES LEFT AND RIGHT OF THE FIGURE ARE GONE, 30 November, with the
   figure: coneNames and cnOffAxis drew the eight axes and the six poles on no
   axis as two side columns, and his round 2 notes cut both columns from the
   document. Every pole they listed is a station on the climb (csRailIn), and
   the drill each row opened is still opened from there and from the view
   from above. The three painters that lit those rows and moved their rings
   with the axis's spring (coneNamesSync, coneAxPaint, coneRowsFind) went
   with them: they found no rows to paint. */
/* one rgb triple as a css colour, so a canvas colour can be handed to the
   sheet the same way a seat colour is */
function rgbcss(c){return 'rgb('+c[0]+','+c[1]+','+c[2]+')';}
/* ONE POLE AS THE BAR'S OWN CIRCLE: the same disc and ring track that fbOrb
   in ui/fieldbar.js builds, written as spans because a row is already a
   button and a button cannot hold one. Ring, never fill. Whole, with no
   reading and no pill: a station on the climb has no position to say. The
   ringed and the inverted variants drew the side columns' axes and went
   with them, 30 November. */
function cnOrb(ic){
 return '<span class="fb-orb cn-or bare">'
  +'<svg class="fb-arc" viewBox="0 0 40 40" aria-hidden="true">'
  +'<circle class="trk" cx="20" cy="20" r="18"/>'
  +'</svg><span class="fb-gl">'+fbSvg(ic)+'</span></span>';}
/* A MARK BESIDE EACH SWITCH'S WORD. LO in TASKS.md, his words: "I need icons
   for top registers, layers, and compass." The word stays and the mark goes
   in front of it, the way the sections and the tabs already carry theirs.
   Rings and strokes, never fills, in the button's own colour, so a pressed
   switch turns its mark to the accent with its word.

   Each one draws what the switch does and borrows where the product already
   has a mark for the word. Layers is the Field's own Layers mark, FB_IC in
   ui/fieldbar.js, because one word wearing two drawings is two names for it.
   Registers is three shells resting on one point, and not three rings on one
   centre, because three rings on one centre is the Field tab's mark. Top is
   an arrow coming straight down onto the plane. */
const CN_IC={
 top:'M12 3v8.4M8.8 8.2L12 11.4l3.2-3.2M4 17.2c0-1.9 3.6-3.4 8-3.4s8 1.5 8 3.4-3.6 3.4-8 3.4-8-1.5-8-3.4z',
 shells:'M12 3.2a8.8 8.8 0 110 17.6 8.8 8.8 0 010-17.6M12 8.6a6.1 6.1 0 110 12.2 6.1 6.1 0 010-12.2M12 14a3.4 3.4 0 110 6.8 3.4 3.4 0 010-6.8',
 layers:FB_IC.layers,
 /* the well's profile: a flat ground that falls into a pit and climbs out */
 well:'M3 7.5c3.8 0 5.4 2.2 6.6 7.4.5 2.1 1.3 3.1 2.4 3.1s1.9-1 2.4-3.1c1.2-5.2 2.8-7.4 6.6-7.4',
 /* a ring lit from inside, with its light broken into four arcs round it,
    so it is not the lighting menu's sun */
 heat:'M12 8.8a3.2 3.2 0 110 6.4 3.2 3.2 0 010-6.4M5.2 9.2a7.4 7.4 0 014-4M14.8 5.2a7.4 7.4 0 014 4M18.8 14.8a7.4 7.4 0 01-4 4M9.2 18.8a7.4 7.4 0 01-4-4',
 flat:'M3.5 10.2h17v3.6h-17z',
 /* three laws up and three down, as two arrows */
 reg:'M8 19.5V5M4.8 8.2L8 5l3.2 3.2M16 4.5V19M12.8 15.8L16 19l3.2-3.2'};
/* ============================================================
   THE OVERLAYS, IN THE FIELD'S AND THE BODY'S LANGUAGE. Round OJ, his words:
   "I want the UI UX team to have the compass overlays in the same design
   aesthetic as body and field", and before it, round OC: "the overlay icons
   should look like the field overlay icons and the body overlay icons."

   They were text pills at the head of the figure. They are the glass bar's
   own circles now, fbOrb in ui/fieldbar.js, forty inside a forty four target,
   the same disc, ring track, lift when on and pill, so a control on the
   Compass is the same object as a control on the Field.

   TWO PLACES, AS THE FIELD HAS TWO. Upper left are the overlays, which are
   independent: the well, the radiance and the layers, each drawn on or off
   over the same figure. Upper right is how the figure is drawn, which is
   one of two or neither: Top and the Registers, in the capsule the Field's
   Wheel, Frames and Dial sit in, and the two still exclude each other as they
   did. "Opposite of the overlay items that you have on the upper left" was
   his own phrase for it on the Field, round EZ.

   ONLY A READING CARRIES A NUMBER. The Gravity well is the heaviest charge
   the figure bends to, so its ring and pill are that weight, the number the
   Field's own Assemblage Points circle prints for the same thing. Top, the
   Registers, the Radiance and the Layers are ways of drawing, with no figure
   to give: each is a whole ring while it is on and no ring while it is off,
   the rule the Field gives a rendition, and none of them wears a pill.

   The mark on each is the one the word already had, CN_IC above, drawn on
   the 24 grid in the bar's stroke, 1.6 round. The bar closes into its first
   circle as the Field's and the Body's do, and keeps that in the store.
   ============================================================ */
const CN_OV={
 top:{nm:'Top',tip:'Look straight down on the same eight axes.',st:1},
 shells:{nm:'Registers',st:1,
  tip:'Draw the seven assemblage points as shells of light, one inside the other, each sized by its own tone. An address holding charge falls in and goes dark.'},
 layers:{nm:'Layers',tip:'Show the rings the axes are stacked on.',st:1}};
/* what is offered, and where, for the figure that is up. The same conditions
   the pills carried: a switch that changes nothing on this figure is a dead
   control, so it is not drawn. */
function cnOvList(){
 /* the two views are Energetics' left rail (coneEnRail), and since the
    Figure was cut the only overlay left is Layers on Top: Gravity well and
    Radiance drew on the needle, Flat and Regulation on the arrow figure */
 var shl=CONE.shells&&!CONE.top;
 return {layers:shl?[]:['layers'],seats:shl};}
/* an overlay's circle. Only a reading carried a number on its ring, and the
   one that did, the Gravity well, was the needle's, so none carries one now */
function cnOvOrb(k){
 var o=CN_OV[k];
 var b=fbOrb({nm:o.nm,ic:CN_IC[k],tip:o.tip});
 b.setAttribute('data-cn',k); b.classList.add('cn-b');
 if(o.st)b.classList.add('cn-st');
 return b;}
function cnOvShut(){var s=false;try{s=STORE.get('cnov')==='shut';}catch(e){}return s;}
function cnOvShutPaint(bar,shut){
 var tog=bar.querySelector('.fb-tog'); if(!tog)return;
 bar.classList.toggle('shut',shut);
 var say=shut?'Open the overlays':'Close the overlays';
 tog.setAttribute('aria-expanded',shut?'false':'true'); tog.setAttribute('aria-label',say);
 if(!FB_COARSE)tog.setAttribute('data-tip-t',say);
 fbTip(tog,shut?'Opens the overlays again, each one as you left it.'
  :'Folds the overlays into this one circle. Each one stays as it was set.');}
function coneOvBuild(){
 var bar=document.getElementById('cnbar');
 if(!bar||typeof fbOrb!=='function')return;
 var L=cnOvList();
 /* the bar's own fold, first in the row and first in the markup, so the
    arrow keys and a screen reader meet it where the eye does */
 var tog=fbOrb({nm:'Close the overlays',ic:FB_IC.shut,tip:''});
 tog.classList.add('fb-tog'); tog.setAttribute('aria-controls','cnbar');
 tog.onclick=function(e){e.stopPropagation();
  var now=!bar.classList.contains('shut');
  try{STORE.set('cnov',now?'shut':'open');}catch(e2){}
  cnOvShutPaint(bar,now);};
 bar.appendChild(tog);
 var grp=function(host,name,list,cls){
  if(!list.length)return;
  var c=document.createElement('div'); c.className='fb-grp'+(cls?' '+cls:''); c.setAttribute('role','group');
  c.setAttribute('aria-label',name);
  list.forEach(function(x){c.appendChild(x);}); host.appendChild(c);};
 grp(bar,'Overlays',L.layers.map(function(k){return cnOvOrb(k);}));
 if(L.seats)grp(bar,'Point shells',cnSeatOrbs(),'cn-seatgrp');
 cnOvShutPaint(bar,cnOvShut());
 /* a toolbar's arrow keys walk it, as the Field's do */
 var top=document.getElementById('cntop');
 if(top)top.onkeydown=function(e){
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  var all=[].slice.call(top.querySelectorAll('.fb-b')).filter(function(b){return b.offsetParent;});
  var i=all.indexOf(document.activeElement); if(i<0)return;
  all[(i+(e.key==='ArrowRight'?1:all.length-1))%all.length].focus(); e.preventDefault();};}
/* ENERGETICS' LEFT RAIL, 30 November. His words on the round 2 mockup: "the
   left-hand rail under the energetics looks nothing like our icons or
   buttons." So the two views are the Body rail's own keys (.bm-rail, fbOrb
   with its word under the ring), filled and pressed as buttons, and nothing
   else is in the column. One of the two is always on (coneOpen), so the pair
   reads as a choice and never as two switches that can both be off. The
   Registers keep their tier: lockApply greys and padlocks the key and stops
   the press before this handler sees it, as it did on the canvas. */
function coneEnRail(){
 var host=document.getElementById('enviews'); if(!host||typeof fbOrb!=='function')return;
 host.innerHTML='';
 var g=document.createElement('div'); g.className='fb-grp';
 ['top','shells'].forEach(function(k){
  var o=CN_OV[k], on=!!CONE[k];
  var b=fbOrb({nm:o.nm,ic:CN_IC[k],tip:o.tip,label:true});
  b.setAttribute('data-env',k);
  b.classList.toggle('on',on); b.setAttribute('aria-pressed',on);
  b.onclick=function(){if(CONE[k])return;
   CONE.top=k==='top'; CONE.shells=k==='shells';
   if(CONE.shells)RGS.s0=CONE.spin;
   coneOpen(CONE.tab);
   var nb=document.querySelector('#enviews [data-env="'+k+'"]'); if(nb)nb.focus({preventScroll:true});};
  if(k==='shells')lockApply(b,'reg');
  g.appendChild(b);});
 host.appendChild(g);}
/* THE GLASS TAKES THE TONE OF THE WELL IT LIES ON, as the zoom circles do:
   a light well gets the light glass. Read off the same ground the canvas
   paints, so the bar, the panels and the figure never disagree about it. */
function coneLt(){var wl=ndlWell(); return (wl[0]*.299+wl[1]*.587+wl[2]*.114)>140;}
/* AND THE PANELS TAKE THE TONE OF THE STAGE, NOT OF THE CANVAS. Under Snow the
   stage keeps the ruled dark ground and the canvas is painted light on it, so
   the circles on the canvas want the light glass and the panels beside it, which
   lie on the stage, want the dark one: made light they were a grey slab on a
   black field and Jesus in his seat green could not be read on it, measured on
   the first cut. The first opaque ground up the tree, as bmGround reads it. */
function coneGroundLt(el){
 for(var n=el;n&&n.nodeType===1;n=n.parentElement){
  var m=/rgba?\(([^)]+)\)/.exec(getComputedStyle(n).backgroundColor||''); if(!m)continue;
  var c=m[1].split(',').map(parseFloat);
  if(c.length>3&&!(c[3]>=0.999))continue;
  return (c[0]*.299+c[1]*.587+c[2]*.114)>140;}
 return false;}
function coneTone(){
 var lt=coneLt(); CONE.lt=lt; CONE.th=S.theme;
 ['cnzoom','cnbar'].forEach(function(id){var e=document.getElementById(id);
  if(e)e.classList.toggle('fb-lt',lt);});
 var host=document.getElementById(CONE.en?'cnen':'cone'), pl=host?coneGroundLt(host):false;
 [].forEach.call(document.querySelectorAll('#cone .cn-pan,#cnen .cn-pan'),function(e){e.classList.toggle('fb-lt',pl);});
 /* the climb's rail is in the left column now, on the theme's ground and not
    the stage's, so its glass is read off that column */
 var lp=document.getElementById('lpanel'), crl=document.getElementById('clrail'), lpl=lp?coneGroundLt(lp):false;
 if(crl)crl.classList.toggle('fb-lt',lpl);
 /* and Energetics' views are in the same column, on the same ground */
 var env=document.getElementById('enviews'); if(env)env.classList.toggle('fb-lt',lpl);}
function coneOpen(inTab){
 /* TWO DOORS, ONE CARD, 30 November. The Compass is the climb and nothing
    else, and Energetics (TAB.ENERGETICS, its own host #cnen) carries the two
    views of this canvas that stood behind the Compass's Figure switch, Top
    and the Registers. CONE.en is which door the card is on, set by setTab;
    a sheet thrown up over another surface is always the Compass's. */
 var en=!!(inTab&&CONE.en);
 var h=document.getElementById(en?'cnen':'cone'); if(!h)return;
 /* THE FIGURE IS CUT, his words on the round 2 Compass: "it looks like
    you've gotten rid of that extra tab. That's good." The climb is the
    Compass's only view, so nothing stored or set from before can open the
    Compass on the figure, and Energetics is never the climb. The turned
    arrow figure behind CONE.side went with the figure: it was only ever
    reached from there. */
 CONE.climb=!en;
 /* and Energetics always draws one of its two views. With neither on, the
    draw falls through to the needle, which is the figure this cut removed,
    so Top is what it opens on, and what a lapsed plan's Registers fall back
    to (the Registers are the tier's, lockSees below). */
 if(en&&!CONE.top&&!(CONE.shells&&lockSees('reg'))){CONE.top=true; CONE.shells=false;}
 /* A PRESS REBUILDS THE CARD, so the press would drop a keyboard person's
    place: the circle they were on is gone with the markup. Which overlay had
    focus is kept and given back to its successor below, the one thing the
    Field's bar never has to do because it never rebuilds. */
 var keepFocus=null;
 try{var ae=document.activeElement;
  if(ae&&h.contains(ae)&&ae.getAttribute)keepFocus=ae.getAttribute('data-cn');}catch(e){}
 /* the needle assembles once, when the surface is opened, and not on every
    press of a switch, which also comes through here */
 if(!CONE.open){CONE.t0=(typeof performance!=='undefined'?performance.now():Date.now());
  /* and it opens whole: a zoom is kept across a switch press, which comes
     through here too, and not across leaving the surface and coming back */
  CONE.z=CONE.zT=1; CONE.zx=CONE.zxT=0; CONE.zy=CONE.zyT=0; CONE.ptrs=null; CONE.pinch=null;}
 /* a view the plan cannot see is never the one that opens */
 if(CONE.shells&&!lockSees('reg'))CONE.shells=false;
 CONE.open=true; CONE.tab=!!inTab;
 /* the board holds the app's one face canvas: it goes home before the card is rewritten */
 CBOARD.unmount();
 h.classList.toggle('tabmode',!!inTab);
 h.style.display='flex';
 h.innerHTML='<div class="cone-card">'
  +'<div class="cone-hd"><span class="pm-eye">'+(en?'Energetics':'The compass')+'</span>'
  +(inTab?'':'<button class="btn" id="conex">Close</button>')+'</div>'
  /* THE FIGURE, AND THE CONTROLS ON IT. Ruled: the switches go to the upper
     left. They sat under the drawing in a row of their own, which cost a band
     of the stage and put the control further from the thing it changes.

     Each one says what it does now. "Flat" told a person nothing, which is
     exactly what he reported: he did not know what those buttons were for. */
  +'<div class="cone-body"><div class="cone-fig">'
   /* THREE PARTS, ROUND OJ: a panel, the render pane, a panel. The Field is
      composed the same way, the picture in the middle with a rail either
      side, and his words for this page were "the centre, left, right of that
      render pane". The two panels are the eight characters, four axes each;
      the pane is the figure and the overlays on it and nothing else, which
      is also his standing rule, that the centre column is for hero art.
      Under 900 pixels, or when the stage is too narrow to share, the panels
      go under the figure in two columns (the sheet decides, .cone-fig). */
   /* ON THE CLIMB, ONE RAIL AND NOT TWO PANELS. The two panels are the
      figure's eight axes, read as a turn of the figure; the climb is read
      bottom to top, so its rail is the seven seats in that order (clRail)
      and the right of the page is the Insight rail, where a station's card
      opens. "The figure" puts both panels back. */
   /* AND THEN THE RAIL LEFT THE CARD FOR THE LEFT COLUMN, 27 November, his
      words: "The table that has Crown, Transmutation, Clarity, Natural
      Growth etc. moves into the left rail. That opens up all this space for
      our center field." It is #clrail in shell/body.html now, filled below
      in coneOpen, so on the climb the board is the card's only column. The
      figure keeps its own left panel, which is about the figure. */
   /* BOTH SIDE COLUMNS ARE GONE, 30 November, from both doors and from the
      document, not hidden. His round 2 notes: kill both old-system side
      columns on Energetics, and the climb never drew them. */
   /* THE CANVAS, THE OVERLAYS AND THE ZOOM, held together so the corners are
      the canvas's and not the card's, whatever the key under the figure does.
      The overlays take the upper left and how it is drawn the upper right,
      the Field's two corners (coneOvBuild, above). */
   +'<div class="cn-cvw">'
   +'<canvas id="conecv" class="cone-cv" role="img" '
   +'aria-label="'+(CONE.climb
     ?'The climb.'
     :CONE.top
     ?'The compass from the top. Seven assemblage points bent around your coherence, and eight axes, each with its coherent pole at the rim and its inversion at the center.'
     :CONE.shells
     ?'The registers. Seven shells of light, one per point, Root on the outside and Crown at the center. Each address is a patch on its point\'s shell, and where it holds charge the patch falls in and goes dark. The light at the center is your coherence.'
     :'The registers. Seven shells of light, one per point.')
   +'"></canvas>'
   /* the climb board (clSvg, below), laid over the canvas's own box */
   +'<div class="cn-climb" id="cnclimb"></div>'
   /* THE OVERLAYS. Built into by coneOvBuild once the card is in the
      document. .cone-ctl came off on 30 November: it was kept only so a
      gate could find the switches by it, that gate measured the side
      columns and went with them, and tests/design.js's coverage check
      caught the name carrying no rule once Energetics left the card open. */
   +'<div class="cn-top" id="cntop" role="toolbar" aria-label="Compass overlays">'
   +'<div class="cnbar" id="cnbar"></div>'
   +'</div>'
   /* ZOOM, round KQ: "the icon's already there. I want to be able to zoom
      in." It is: the Field's three circles in its lower right, zoom out,
      zoom in and reframe, built by fbOrb in ui/fieldbar.js out of the same
      three marks. They are reused here rather than drawn again, so zoom is
      one control with one look everywhere it appears, and the reframe
      circle's ring and pill carry how far in, as they do on the Field. The
      climb hides them (.cone-fig.climb #cnzoom), since its board does not
      zoom; the arrow figure that had none was cut on 30 November. */
   +'<div class="cn-zoom" id="cnzoom" role="group" aria-label="Zoom"></div>'
   +'</div>'
   /* THE TOOL SAYS WHAT IT IS, UNDER THE FIGURE. Ruled: the bottom
      information goes right unless it is about the tool. The key is about
      the tool, so it may stay under it. The reading does not, and does not.
      PLAIN WORDS, OR NOTHING. Ruled: "there is some weird text that says the
      waist is 40 to 60 out of 100. I told you never to write text like that
      any more." The clause under the figure that explained how to drag and
      press went in round HS, and the Registers' seat key went with the seat
      switches into the bar, round OJ. */
   +coneKey()
   /* AND THEN THE CLAUSE ITSELF WENT, round HS. "The narrow middle is where
      most people sit. Drag to turn the figure. Press any name to read that
      axis." was the figure explaining itself under the figure, the class of
      text he has now asked three times never to see. The waist is visible,
      the drag works without being announced, and every name is a button.
      Round IA: the tab opens on the view from above now, where a drag turns
      nothing, so that clause would have become false as well as surplus. */
  +'</div>'
  /* THE INFORMATION LAYER LEFT THE CENTRE COLUMN, and the comment that used to
     sit here is why it had to.

     It said the information layer is on the right, which is his standing rule,
     and then put the column on the right OF THE CARD. The card is in the centre
     stage, so a thousand one hundred characters of prose were sitting in the
     column he had reserved for hero art, and the figure was down to 528 pixels
     of a 920 pixel card to make room for them.

     His words: "You have a ton of information on the right of the compass where
     it says you read 42 out of 100 inside an oscillating band, where I told you
     specifically that the centre column is for hero art. All that text,
     including integrity is the hull and a hole means the ship takes on water,
     that is all information that belongs in the information pane."

     Right of the card is not the information pane. The information pane is the
     rail, which is where every other reading in this product opens. So the
     reading, the record and the graph go there through the same shell the
     drills use, which also gives them the back control every other panel got
     this round. The centre column holds the figure and the controls that change
     it, and nothing else. */
  /* two closers, not three. The third belonged to cone-info, which is gone.
     The build's div counter caught it before anything ran. */
  +'</div></div>';
 /* THE READING, THE RECORD AND THE GRAPH, IN THE RAIL. Pushed after the card
    is in the document, because coneGraph measures. Not pushed when the compass
    is a sheet over another surface, since the rail belongs to what is behind
    it and overwriting that would take away the thing a person was reading. */
 if(inTab&&!en&&typeof csStations==='function'){
  /* THE COMPASS'S READING IS THE STATION'S PLATE (csPaint), not the card of
     coherence, record and graph that stood here: the comp draws none of them */
  csWho();
  CONE.clSel=csKeyOf(csStations()[CONE.cs]||csStations()[0]);
  var bd0=document.getElementById('rdrill'); if(bd0&&bd0.innerHTML){bd0.innerHTML=''; bd0.style.display='none';}
  if(typeof insRefresh==='function')insRefresh();}
 else if(inTab&&typeof rdShell==='function')
  rdShell('<div class="cone-read">'+coneRead()+'</div>'
   +'<div class="cone-rec">'+ladderHtml()+'</div>'+coneGraph());
 CONE.cv=document.getElementById('conecv');
 CONE.g=CONE.cv?CONE.cv.getContext('2d'):null;
 /* a fresh canvas has none of the Registers' background light and may sit
    on a new lighting's well, so both are read again on its first frame */
 NDL.wellSig=''; CONE.tip=''; RGS.glowSig=''; RGS.hs=-1;
 /* the overlays and the two panels' readings, now that there is a canvas to
    take the glass's tone from */
 coneOvBuild();
 /* the zoom circles, the Field's own: same marks, same glass, same words */
 var hz=document.getElementById('cnzoom');
 if(hz&&typeof fbOrb==='function'){
  var zg=document.createElement('div'); zg.className='fb-grp';
  [['zout','Zoom out',FB_IC.zout,'Move out. Or press minus.',function(){coneZoomBy(1/1.25);}],
   ['zin','Zoom in',FB_IC.zin,'Move in. Or press plus. Scrolling on the figure does the same, and zoomed in, a drag moves it.',function(){coneZoomBy(1.25);}],
   ['zfit','Reframe',FB_IC.zfit,'Back to the whole figure. Or press F.',function(){coneReframe();}]].forEach(function(z){
   var b=fbOrb({k:z[0],nm:z[1],ic:z[2],tip:z[3],val:z[0]==='zfit'});
   b.addEventListener('click',function(e){e.stopPropagation();z[4]();});
   zg.appendChild(b);});
  hz.appendChild(zg);}
 /* the canvas is laid out once, below: coneZoomPaint would lay it out first for a budget not yet read */
 CONE.zb=coneZBud(); coneZoomPaint(); coneTone();
 if(keepFocus){var kb=h.querySelector('[data-cn="'+keepFocus+'"]'); if(kb)kb.focus();}
 /* THE PANES SHARE THE STAGE WITH THE COLUMNS, and a column that opens or
    shuts changes the pane's width with no window resize to say so. The pane
    is watched itself, so the canvas is laid out again whenever its own box
    moves and not only when the window does. */
 if(CONE.ro){try{CONE.ro.disconnect();}catch(e){}}
 var cw=h.querySelector('.cn-cvw');
 /* the playground's frame, the one mark on the pane that says it is one */
 if(cw)cw.classList.toggle('en-play',en);
 if(cw&&typeof ResizeObserver==='function'){
  /* an observer answers once as it starts watching, with the box just laid out below: only a box that moved
     lays the canvas out again */
  if(!CONE.ro)CONE.ro=new ResizeObserver(function(L){var t=L[L.length-1].target;
   if(CONE.open&&t.clientWidth+'x'+t.clientHeight!==CONE.roBox){CONE.roBox=t.clientWidth+'x'+t.clientHeight;atuFrame(coneLayout);}});
  CONE.ro.observe(cw);}
 /* ONE FRAME LOOP, NOT ONE PER PRESS. Every switch repaints through here, and
    this called coneTick with the last frame it scheduled still pending, so
    each press started a second loop beside the first: the idle spin ran
    twice as fast after one press and three times after two. The springs of
    the view from above step per frame, so they would have arrived early too. */
 var fg0=h.querySelector('.cone-fig'); if(fg0)fg0.classList.toggle('climb',!!CONE.climb);
 /* THE SWITCH AT THE RAIL'S HEAD IS GONE, 30 November. It was Climb and
    Figure, and the Figure is cut, so #clhead is the word Climb, static in
    shell/body.html, and nothing here writes it. */
 if(en)coneEnRail();
 var ch=document.getElementById('cnclimb');
 /* a station on the board is its rail row: the same csSelect, so the rail
    and the Insight follow. A circle selects that circle. The face opens the
    top of the climb. */
 if(ch)ch.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('.cb-hit'))e={target:nearHit(e,'.cb-hit')};
  var m=e.target.closest&&e.target.closest('[data-cs]'); if(m){csSelect(+m.getAttribute('data-cs')); return;}
  var v=e.target.closest&&e.target.closest('[data-adv]'); if(v){csAdventure(+v.getAttribute('data-adv'),+v.getAttribute('data-conf')); return;}
  var n=e.target.closest&&e.target.closest('[data-circ]'); if(n){csCircle(+n.getAttribute('data-circ')); return;}
  var g=e.target.closest&&e.target.closest('[data-cl]'); if(g)clPress(g.getAttribute('data-cl'));});
 if(ch)ch.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;
  var m=e.target.closest&&e.target.closest('[data-cs]');
  if(m){e.preventDefault(); var ix=m.getAttribute('data-cs'); csSelect(+ix);
   var nf=ch.querySelector('[data-cs="'+ix+'"]'); if(nf)nf.focus({preventScroll:true}); return;}
  var n=e.target.closest&&e.target.closest('[data-circ]'); if(n){e.preventDefault(); csCircle(+n.getAttribute('data-circ')); return;}
  var g=e.target.closest&&e.target.closest('[data-cl]'); if(g){e.preventDefault(); clPress(g.getAttribute('data-cl'));}});
 /* the rail's rows are buttons, so a click is the keyboard's press as well.
    BOUND ONCE: #clrail is in the shell now and outlives this card, which is
    rebuilt on every press, so the listener the card used to take down with
    it would otherwise be added again on every open and a row would fire
    clPress once per open since the page loaded. */
 var crl=document.getElementById('clrail');
 if(crl){crl.innerHTML=csRailIn(); csWire(); csFit();
  if(!crl._w){crl._w=1; crl.addEventListener('click',function(e){
   var g=e.target.closest&&e.target.closest('[data-cl]'); if(g)clPress(g.getAttribute('data-cl'));});}}
 if(CONE.raf)cancelAnimationFrame(CONE.raf);
 coneLayout(); coneTick();
 CONE.roBox=cw?cw.clientWidth+'x'+cw.clientHeight:'';
 var x=document.getElementById('conex'); if(x)x.onclick=coneClose;
 /* the ladder's one control opens the builder that already exists. It does not
    write a ritual of its own: two places that can put a day on the record is
    two places the streak can be wrong from. */
 var lb=document.getElementById('ldrit');
 if(lb)lb.onclick=function(){if(typeof ritOpen==='function')ritOpen(null);};
 var la=document.getElementById('ldach');
 if(la)la.onclick=function(){if(typeof setTab==='function')setTab(TAB.ACHIEVE);};
 /* the four switches. Each toggles a reading on the figure and repaints the
    card, so the state of the button and the state of the drawing cannot
    disagree. */
 h.querySelectorAll('[data-cn]').forEach(function(b){
  var k=b.getAttribute('data-cn');
  b.setAttribute('aria-pressed',!!CONE[k]);
  b.classList.toggle('on',!!CONE[k]);
  b.onclick=function(){CONE[k]=!CONE[k];
   /* Top and Registers are two views of one canvas, never both. The cut
      is set to face the viewer on the way in. */
   if(k==='top'&&CONE.top)CONE.shells=false;
   if(k==='shells'&&CONE.shells){CONE.top=false; RGS.s0=CONE.spin;}
   coneOpen(CONE.tab);};
  /* REGISTERS NEEDS A TIER. Greyed, padlocked and aria-disabled with its
     description and the way to unlock it: ui/lock.js. The press is stopped
     there, ahead of the handler above, so the flag cannot be set. */
  if(k==='shells')lockApply(b,'reg');});
 /* A SEAT'S BUTTON TURNS ITS SHELL ON AND OFF, and does not rebuild the
    card: the draw reads RGS.on every frame, so only the button changes.
    Hovering one brings its shell forward, as a name in the rail does. */
 h.querySelectorAll('[data-cnseat]').forEach(function(b){
  var si=+b.getAttribute('data-cnseat');
  rgsSeatSync(b);
  b.onclick=function(){RGS.on[si]=RGS.on[si]?0:1; rgsSeatSync(b); coneDraw();};
  b.onmouseenter=b.onfocus=function(){RGS.hs=si;};
  b.onmouseleave=b.onblur=function(){RGS.hs=-1;};});
 h.querySelectorAll('[data-cnspan]').forEach(function(b){
  var k=b.getAttribute('data-cnspan');
  b.onclick=function(){CONE.span=k; coneOpen(CONE.tab);};});
 /* the graph is a door onto the long version of itself. Ruled. */
 var gm=document.getElementById('cngomore'), gr=document.getElementById('cngraph');
 function toSum(){setTab(TAB.SUMMARY);}
 if(gm)gm.onclick=function(e){e.stopPropagation();toSum();};
 if(gr)gr.onclick=toSum;
 if(CONE.cv){
  CONE.cv.onpointerdown=function(e){
   /* TWO FINGERS PINCH. Every pointer down is kept by id; the second one
      turns the gesture into a zoom about the point between them, and the
      drag it interrupted is dropped so the figure does not also turn. */
   var P2=CONE.ptrs||(CONE.ptrs={}); P2[e.pointerId]={x:e.clientX,y:e.clientY};
   var ids=Object.keys(P2);
   if(ids.length>=2){var a=P2[ids[0]], c2=P2[ids[1]];
    CONE.pinch={d:Math.max(8,Math.hypot(a.x-c2.x,a.y-c2.y)),z:CONE.zT};
    if(CONE.drag)CONE.drag.moved=true;
    try{CONE.cv.setPointerCapture(e.pointerId);}catch(err){}
    return;}
   CONE.drag={x:e.clientX,y:e.clientY,
   s:CONE.spin,n:CONE.nt,moved:false,zx:CONE.zxT,zy:CONE.zyT};
   /* a pointer that has already been released cannot be captured, and the
      throw would take the handler down with it. The wheel learned this. */
   try{CONE.cv.setPointerCapture(e.pointerId);}catch(err){}};
  /* what is under the pointer, so a pole lights before it is pressed */
  CONE.cv.onpointermove=function(e){
   var b=CONE.cv.getBoundingClientRect();
   var x=e.clientX-b.left, y=e.clientY-b.top;
   CONE.ptr={x:x,y:y};
   if(CONE.ptrs&&CONE.ptrs[e.pointerId]){CONE.ptrs[e.pointerId].x=e.clientX; CONE.ptrs[e.pointerId].y=e.clientY;}
   if(CONE.pinch&&CONE.ptrs){var ids=Object.keys(CONE.ptrs);
    if(ids.length>=2){var a=CONE.ptrs[ids[0]], c2=CONE.ptrs[ids[1]];
     var d=Math.hypot(a.x-c2.x,a.y-c2.y);
     /* snapped, not eased: a pinch is a hand on the figure, and a figure
        that lags the fingers reads as slipping */
     coneZoomAt(CONE.pinch.z*d/CONE.pinch.d,(a.x+c2.x)/2-b.left,(a.y+c2.y)/2-b.top);
     CONE.z=CONE.zT; CONE.zx=CONE.zxT; CONE.zy=CONE.zyT;}
    return;}
   if(!CONE.drag){
    var h=coneHit(x,y);
    var sh=!CONE.top&&CONE.shells&&lockSees('reg');
    if(e.isTrusted!==false&&e.pointerType!=='touch'&&!e.buttons)coneSonHover(sh?rgsPickAt(x,y):h);
    /* from above a drag turns nothing, so the hand only says press, unless
       it is zoomed in, where a drag moves the figure */
    var still=CONE.top&&CONE.zT<=1.001;
    CONE.cv.style.cursor=h?'pointer':(still?'default':'grab');
    if(still)CONE.hov=h?h.i:-1;
    if(h!==CONE.hover){CONE.hover=h;coneDraw();}
    return;}
   CONE.drag.moved=CONE.drag.moved
    ||Math.hypot(e.clientX-CONE.drag.x,e.clientY-CONE.drag.y)>4;
   /* ZOOMED IN, A DRAG MOVES THE FIGURE, as it does on the Field's pictures,
      which is what a person reaching for the far side of what they zoomed
      into expects. Whole, it turns the figure, as it always has, and the
      names in the rail still turn it at any zoom. */
   if(CONE.zT>1.001){var wh=coneWH();
    CONE.zxT=CONE.drag.zx+(e.clientX-CONE.drag.x); CONE.zyT=CONE.drag.zy+(e.clientY-CONE.drag.y);
    coneZClamp(wh[0],wh[1]); CONE.zx=CONE.zxT; CONE.zy=CONE.zyT;
    coneDraw(); return;}
   CONE.spin=CONE.drag.s+(e.clientX-CONE.drag.x)*0.008;
   /* the vertical never tilts past the point where up stops reading as up.
      The needle keeps its own, and a shallower limit: past about 0.75 its
      two pyramids read as two plates rather than two points. */
   if(!CONE.top)CONE.nt=clamp(CONE.drag.n+(e.clientY-CONE.drag.y)*0.003,0.04,0.75);
   coneDraw();};
  CONE.cv.onpointerup=function(e){
   if(coneUnptr(e))return;
   var was=CONE.drag; CONE.drag=null;
   if(was&&!was.moved){
    var b=CONE.cv.getBoundingClientRect();
    var h=coneHit(e.clientX-b.left,e.clientY-b.top);
    if(e.isTrusted!==false&&e.pointerType!=='mouse'&&!CONE.top&&CONE.shells&&lockSees('reg'))sonifyPoint(coneSonReading(rgsPickAt(e.clientX-b.left,e.clientY-b.top)));
    else if(h&&e.isTrusted!==false&&e.pointerType!=='mouse')sonifyPoint(coneSonReading(h));
    if(h)runTeacherDrill(h.m,h.end);}};
  CONE.cv.onpointercancel=function(e){coneUnptr(e); CONE.drag=null;};
  CONE.cv.onpointerleave=function(){CONE.hov=-1; CONE.ptr=null;CONE_SON_AT=null;};
  /* THE SCROLL WHEEL ZOOMS ABOUT THE POINTER, the Field's gesture. Only on
     the needle and the top view, which are the two that zoom. */
  CONE.cv.onwheel=function(e){e.preventDefault();
   var b=CONE.cv.getBoundingClientRect();
   coneZoomAt(CONE.zT*(e.deltaY<0?1.12:1/1.12),e.clientX-b.left,e.clientY-b.top);};
  }
 atuResize(coneLayout);}
function coneClose(){
 CBOARD.unmount();
 CONE.open=false; CONE.tab=false; CONE.drag=null;CONE_SON_AT=null; CONE.csPressed=false;
 if(CONE.raf)cancelAnimationFrame(CONE.raf);
 if(CONE.ro){try{CONE.ro.disconnect();}catch(e){}}
 /* both doors' hosts, since the card was in one of them */
 ['cone','cnen'].forEach(function(id){var h=document.getElementById(id);
  if(h){h.style.display='none';h.innerHTML='';h.classList.remove('tabmode');}});
 atuResizeOff(coneLayout);}

/* ============================================================
   THE LADDER, ON THE COMPASS.

   It goes here because the compass is already the surface that answers over
   time: it carries the oscillation history across thirty, ninety and three
   hundred and sixty five days. What you have done belongs beside where you are
   pointed. It does not go on Summary, which is the reading, and a reading is
   not a record of effort.

   Three parts, and the order is deliberate. The streak first, because it is
   the one number a person checks. The ledger under it, four quantities that
   only count things that happened. Then the marks earned, and one line naming
   the next.

   NOTHING HERE PRINTS A COUNT AGAINST A TOTAL. MARKS (engine/ladder.js) holds
   every mark there is and the surface never says how many. This line said
   "Sixteen marks exist" after two more had landed at round QS, which is the
   count typed into prose that CLAUDE.md warns about, so the number is read off
   MARKS.length and not written here. Earned ones are shown, the next is named with
   what it takes, and the rest are not enumerated, because a list of a person's
   unfinished self is a completion bar and this is not a game about becoming
   whole.
   ============================================================ */
function ladderHtml(){
 var L=ladderRead(CURP,Date.now()), s=L.streak, l=L.ledger;
 var h='<div class="ld"><div class="pm-eye">The record</div>';
 /* THE STREAK SAYS WHAT IT IS, AND THREE LINES HERE SAID WHAT IT WAS NOT.
    Measured on f7188cba. A blank record read "Build one ritual and save it,
    and the first day is on", and since 21.J2 a saved ritual is a plan: only
    a ritual marked done puts a day on. A lapsed one read "10 days, last run"
    and "The run ended 20 days ago ... Practise today and a new one starts",
    and practising today put 5 on screen, half the old run and not a new one.
    A missed day takes nothing off now (streakRead, engine/ladder.js), so the
    figure is every day kept, and it carries its meaning on the figure,
    the sentence the Accountability column already prints under its own. The
    absence is not counted in days, DESIGN-ladder anti design 5: the line
    gives the date of the last day practised, TDD v3 10.5, and the button
    under it is the route. */
 var dys=function(n){return n+(n===1?' day':' days');};
 h+='<div class="ld-streak'+(s.live?' live':'')+'" title="'+esc(STREAK_MEANS)+'">'
  +'<span class="ld-n">'+(s.run?s.run:'\u2013')+'</span>'
  /* the space before the comma was on the screen: "14 days , last run". */
  +'<span class="ld-u">'+(s.run?(s.run===1?'day':'days')+' kept':'')+'</span>'
  +'</div>';
 var lastOn=(s.last!=null&&typeof ritDateOf==='function'&&typeof relDay==='function')?relDay(ritDateOf(s.last)):'';
 if(!s.days)
  h+='<p class="ld-p">Nothing on the record yet. Mark a ritual done and the first day is on.</p>';
 else if(!s.live)
  h+='<p class="ld-p">'+(lastOn?'Last practiced '+esc(lastOn)+'. ':'')
   +(s.best>1?'Longest held: '+dys(s.best)+'.':'')+'</p>';
 else if(s.best>1&&s.best<s.run)
  h+='<p class="ld-p">Longest held: '+dys(s.best)+'.</p>';
 /* THE ACCOUNTABILITY HALF. A record that only reports is a scoreboard. This
    says where today stands and hands over the one control that changes it, so
    a person is never told they are behind on a surface that cannot do
    anything about it. Today counts as done the moment a ritual for today is
    marked done, which is the same fact the streak is counted from, so the two
    can never disagree. */
 h+='<div class="ld-acc">'
  +(s.gap===0
    ? '<span class="ld-on">Today is on the record.</span>'
    : '<span class="ld-off">Today is not on the record yet.</span>')
  +'<button type="button" class="btn'+(s.gap===0?'':' pri')+'" id="ldrit">'
  +(s.gap===0?'Run another':'Build today\'s ritual')+'</button></div>';
 /* the ledger. four counts of events, no denominators.

    "Minutes practised" was minutes planned, and it was the one label in the
    product claiming what the data did not carry: select the twenty minute scan,
    press save, close the tab, and it read twenty minutes practised. A saved
    ritual is now a plan and a ritual marked done is a thing that happened, and
    the two are separate counts. Planned only prints when there is a gap between
    them, because a person who does what they planned does not need to be told
    the two numbers agree. */
 /* A FIGURE'S LABEL IS ONE WORD, and the unit rides on the figure. Ruled, by
    name: "instead of 85 days kept, just one word. Recurring, missed, active,
    streak." Five rows here carried a phrase each and one of them carried a
    clause, "Minutes planned, not yet done", which is a sentence wearing a
    label's clothes. The denominator rule that produced them still holds: it
    is satisfied on the figure, where the unit belongs, rather than in a
    second line of prose under it.

    AND THE LAST ROW WAS WRONG ABOUT WHAT IT COUNTS. ledgerRead walks CHILD,
    which is the nine axes, so clear is a count of axes and the row printed it
    as addresses. A label that names the wrong unit is not a style defect. */
 /* A ZERO IS A DASH. "0 minutes", "0 rituals", "0 addresses" and "0 axes"
    sat under "Nothing on the record yet", so the sentence said not read and
    the figures said nought. COPY.md, Value: a dash is the honest glyph for
    nothing yet, and it is not zero. Round J13. */
 var ldn=function(n,one,many){return n?n+(n===1?one:many):'\u2013';};
 var LG=[['Practiced',ldn(l.minutes,' minute',' minutes')]];
 if(l.planned>l.minutes)LG.push(['Planned',
  (l.planned-l.minutes)+((l.planned-l.minutes)===1?' minute':' minutes')]);
 LG=LG.concat([['Saved',ldn(l.rituals,' ritual',' rituals')],
  ['Opened',ldn(l.ground,' address',' addresses')],
  /* the word carries the table's sentence, 18 November: it is the count of
     axes whose opposite is in place, the same Installed the Analytics tile
     reads, and it printed bare here */
  [unp('installed','Installed'),ldn(l.clear,' axis',' axes')]]);
 /* POINTS, engine/progress.js, 6 December. A total and never a total of a
    total: no denominator, no bar, no next tier. The rule rides on the label's
    hover, and a zero is a dash like every other row here. */
 if(typeof pointsRead==='function')
  LG.push([unp('points','Points'),ldn(pointsRead(CURP,Date.now()).n,' point',' points')]);
 h+='<div class="ld-led">'+LG.map(function(x){
  return '<div class="ld-r"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>';}).join('')+'</div>';
 /* the marks. icon, name, and what it meant. */
 if(L.earned.length){
  h+='<div class="pm-eye ld-mh">Marks</div><div class="ld-marks">';
  L.earned.forEach(function(m){
   h+='<div class="ld-m" style="--c:'+seatCol(m.b)+'" title="'+esc(m.d)+'">'
    +'<span class="ld-mi"><svg viewBox="0 0 24 24" aria-hidden="true">'
    +'<path d="'+m.ic+'"/></svg></span>'
    +'<span class="ld-mn">'+esc(m.nm)+'</span>'
    +'<span class="ld-md">'+esc(m.d)+'</span></div>';});
  h+='</div>';}
 if(L.next)
  /* what it takes, never what it means once held: the d line is past tense
     and read as a mark already earned (L2, engine/ladder.js) */
  h+='<p class="ld-next"><b>'+esc(L.next.nm)+'</b> '+esc(L.next.to)+'</p>';
 /* A DOOR, NOT A SECOND LEDGER, 6 December (ca-24). This record keeps its
    rule, the marks earned and the next one only, and every target with its
    state is on the Achievements page, so the record hands over to it. */
 if(typeof TAB!=='undefined'&&TAB.ACHIEVE!==undefined)
  h+='<button type="button" class="btn ld-ach" id="ldach">Achievements</button>';
 return h+'</div>';}


/* ============================================================
   THE CLIMB. Built 21 November from the design round's winning entry, which
   was itself built inside this card and not reconstructed from a picture:
   the real #cone card, its real rails, its real centre lane, and a climb
   board in the lane where the figure was. "The figure" swaps back.

   The compass's own upper pyramid is drawn faint and a path winds up it in
   seven turns, one per seat of BANDS, Root at the floor and Crown at the top.
   Every number on the board is read and none is typed: a teacher opens at
   its POLE_UNLOCK, a law opens with its seat's band (compassBandOf) and sits
   just before the teacher LAW_TEACHER gives it, the avatar stands at the
   reading's own CQ, and Source is the apex at 100. AW and BO are left off,
   because they are the perception and light axes read a second time
   (compass.js), and a second station for one gate is a gate opening twice.

   NOTHING GOES DOWN. DESIGN-teachers.md 6d: a teacher once reached does not
   relock on a bad week. So the highest CQ this person has stood at is kept,
   and the path is lit to that and not to today's reading. A seal is kept the
   same way: fixed, earned, no streak, no timer, nothing taken back for
   stopping. Both were kept per profile in the browser under source.climb,
   and since 6 December (ca-12) both are on the record, p.achieve, so they
   travel with it: a seal part is a receipt and the high mark rises on the
   save (engine/achieve.js). A browser that still holds the old key gives
   it to the record once (clAdopt), and a mark that fails to save says so.

   The descent is never on the path. One door under the climb, in the lower
   pyramid, opens the full DESCENT write up and DESCENT_REFER as a mirror.
   ============================================================ */
CONE.climb=true; CONE.clSel=null;
/* en: whether the card is on the Energetics door (TAB.ENERGETICS), set by
   setTab. The Compass is always the climb and Energetics never is. */
CONE.en=false;
var CL_KEY='source.climb.';
function clCq(){var q=cqFigure(compute()); return q===null?null:clamp(q,0,100);}
/* this profile's kept climb: hi, the highest CQ stood at, and done, the parts
   of each teacher's seal marked. A blocked or malformed store reads as a
   climb not yet started and never stops the board drawing. */
function clId(){return (typeof CURP!=='undefined'&&CURP)?(CURP.id||CURP.nm||''):'';}
function clKept(){
 var z={hi:0,done:{}};
 if(typeof CURP==='undefined'||!CURP||typeof achHi!=='function')return z;
 clAdopt();
 z.hi=achHi(CURP); z.done=achSeals(CURP);
 return z;}
/* MOVED ONTO THE RECORD, ONCE, ca-12, the ritChalAdopt posture: what the
   browser key holds becomes receipts (achAdoptClimb), the record is saved,
   and only once that save has landed is the key taken off the device. A
   save that does not land leaves both where they were and the next read
   tries again. A key that cannot be read is left alone, because nothing in
   it can be moved and deleting it would be deleting what we did not read.
   Only the person's own record, and guarded against itself, because pSave
   can redraw and a redraw reads clKept. */
var CL_ADOPTING=false;
function clAdopt(){
 if(CL_ADOPTING||typeof ritOwn!=='function'||!ritOwn())return false;
 if(typeof STORE_BOUND==='undefined'||!STORE_BOUND)return false;
 var id=clId(), raw=null, o=null;
 try{raw=STORE.get(CL_KEY+id);}catch(e){return false;}
 if(!raw)return false;
 try{o=JSON.parse(raw);}catch(e){return false;}
 var gone=function(){try{if(typeof STORE.remove==='function')STORE.remove(CL_KEY+id);}catch(e){}};
 CL_ADOPTING=true;
 try{
  var was=CURP.achieve, add=achAdoptClimb(CURP,o);
  if(!add.marks.length&&!(add.hi>achHi(CURP))){gone(); return true;}
  var r=achApply(CURP,add);
  if(!r.ok)return false;
  CURP.achieve=r.achieve;
  if(!pSave()){if(was===undefined)delete CURP.achieve; else CURP.achieve=was; return false;}
  gone(); return true;}
 finally{CL_ADOPTING=false;}}
/* ONE SEAL PART, pressed, onto the record. The ritChalMark posture: a worked
   example is refused by name, the record is saved, and a save that did not
   land puts the receipts back and says so. */
function clSeal(k,part){
 if(typeof ritOwn==='function'&&!ritOwn()){status(ritWhose()+' is a worked example, so nothing was saved to it.','fail'); return false;}
 var was=CURP.achieve, r=achSealMark(CURP,k,part,Date.now());
 if(!r.ok){status('That mark could not be kept. Nothing changed.','fail'); return false;}
 if(r.same)return true;
 CURP.achieve=r.achieve;
 if(!pSave()){if(was===undefined)delete CURP.achieve; else CURP.achieve=was;
  status('Not saved. Your browser refused the write. Nothing changed.','fail'); return false;}
 return true;}
/* the climb as it stands: today's CQ, the kept high mark, and the seal
   parts. The board draws the higher of the kept mark and today's CQ; the
   save is what keeps it (achSettle), never the draw. */
function clView(){
 var z=clKept(), cq=clCq();
 var hi=(cq!==null&&cq>z.hi)?cq:z.hi;
 return {cq:cq, hi:hi, done:z.done, z:z};}
/* the stations, turn by turn, laws before the teacher they belong to */
function clStations(){
 var T=[];
 BANDS.forEach(function(b){
  var bd=compassBandOf(b), row=[];
  /* by the teacher's own seat, never by which band its number falls in:
     two numbers sit above their band since the swing (CQ_SWING_HI) */
  var tks=Object.keys(POLE_UNLOCK).filter(function(k){
   if(k==='AW'||k==='BO')return false;
   return compassTurnOf(k)===b;})
   .sort(function(a,c){return POLE_UNLOCK[a]-POLE_UNLOCK[c]||a.localeCompare(c);});
  tks.forEach(function(k){
   compassLawsOf(k).forEach(function(nm){
    var s=null; for(var j=0;j<SI.length;j++)if(SI[j].nm===nm)s=SI[j];
    /* the law a station is named for is that station, and not a second
       dot beside it printing the same word (CLIMB_LAW). It is still one of
       the laws its card lists and its seal affirms. */
    if(nm===climbNameOf(k))return;
    if(s&&s.b===b)row.push({t:'law',k:'law:'+nm,nm:nm,ic:s.ic,b:b,at:bd.lo,to:k});});
   var p=compassPoleOf(k);
   /* the name the climb prints is climbNameOf's, the pole's law where it
      has a clean one (CLIMB_LAW, engine/data/compass.js), so the rail, the
      board and the card say one word; the mark stays the pole's own */
   row.push({t:'tch',k:k,nm:climbNameOf(k),dn:p.dn,q:p.q,ic:p.ic||icOf(p.up)||'',b:b,at:POLE_UNLOCK[k]});});
  T.push({b:b,lo:bd.lo,hi:bd.hi,row:row});});
 return T;}
/* THE TIE FROM A STATION'S OPPOSITE TO THE NINE, and which of the nine a
   person still holds. The tie is the data's own: an opposite that is a
   circle's governor (CIRCLES.by), or a DESCENT row of that name that carries
   layers. Held is read through sightR, the one gate the plan puts on the
   inferno layers (ui/lock.js): a person who may not see them holds nothing
   here, and no red is drawn anywhere for them. */
function csTies(dn){var o=[];CIRCLES.forEach(function(c){if(c.by===dn)o.push(c.c);});
 DESCENT.forEach(function(d){if(d.nm===dn&&d.layer)d.layer.forEach(function(n){if(o.indexOf(n)<0)o.push(n);});});
 return o.sort(function(a,b){return a-b;});}
function csHeld(r){var seen=sightR(r||compute()),h={};
 if(seen&&!seen.unread)(seen.inferno||[]).forEach(function(f){h[f.layer]=f.conf;});
 return h;}
function clSealed(done,k){var d=done[k]; return !!(d&&d.rel&&d.rit&&d.aff);}
/* THE TWO ARROWS. The down arrow is the descent door's own (clCard), and the
   up arrow is the same stroke turned over, so the pair is one drawing. */
/* A CLOUD OVER, A FIRE UNDER, 21 November, his words on the climb as
   shipped at 7d26b672: "instead of saying source with a little arrow at the
   top, I'm not sure what that is. Oh, add coherence, and then at the bottom
   decoherence. But I like that little fiery design, so maybe at the top add
   like a little cloud design." The fire he liked is the descent's own red:
   the bottom ring and the embers of its twenty seven marks under the climb,
   which stay as they were. So the arrows, which he could not read, give way
   to a pair that can: a cloud in the light the top already wears, a flame in
   the red the bottom already wears, both in strokes and no fill, the house
   rule for icons, and each with its name beside it. The arrows were his own
   ask of earlier the same day, "arrow up, arrow down"; this is the newer
   word. The two poles still sit at the two points and press the same way. */
const CL_CLOUD='M7.5 18.5h9.5a4 4 0 0 0 .4-7.98a5.5 5.5 0 0 0-10.6 1.6A3.2 3.2 0 0 0 7.5 18.5z';
const CL_FIRE='M12 20c-3.6 0-6-2.5-6-5.8c0-3.6 3-5.5 3.6-9.2c2.1 1.2 3.2 3.4 2.9 5.6c1.2-.5 2-1.7 2.2-3.2c2.1 1.9 3.3 4.2 3.3 6.8c0 3.3-2.4 5.8-6 5.8z'
 +'M12 20c-1.4 0-2.4-1-2.4-2.4c0-1.6 1.3-2.4 2.4-3.9c1.1 1.5 2.4 2.3 2.4 3.9c0 1.4-1 2.4-2.4 2.4z';
/* THE LINE UNDER EACH POLE'S NAME CAME OFF, 30 November, with the rail's:
   "100, the top of the climb" and "under 41, the descent" were the caption
   class his round 2 notes cut from the rail, printed again on the board. The
   name stays; the line is the pole's hover, tap and focus. */
function clRender(){
 var host=document.getElementById('cnclimb'), c=CONE.cv; if(!host||!c)return;
 var stk=innerWidth<900;
 var W=c.clientWidth, H=c.clientHeight;
 host.style.width=W+'px'; host.style.height=H+'px'; host.style.top=c.offsetTop+'px'; host.style.left=c.offsetLeft+'px';
 CBOARD.sync(host,W,H,stk);
 var rl=document.getElementById('clrail'); if(rl){
  var ae=document.activeElement, fk=(ae&&rl.contains(ae))?ae.getAttribute('data-cl'):null;
  rl.innerHTML=csRailIn(); csFit();
  if(fk){var nf=rl.querySelector('[data-cl="'+fk+'"]'); if(nf)nf.focus({preventScroll:true});}}}
/* ============================================================
   THE RAIL BESIDE THE CLIMB. Plan 2, 20 November, on the board as
   path-left-rail-chakra-stack: "The left rail groups by chakra seat, root at
   the bottom to crown at the top." So it reads the way the climb does, the
   cloud and Coherence at its head, the seven seats of BANDS from Crown down
   to Root, and the flame and Decoherence at its foot (CL_CLOUD says why
   those two words, the words the figure has used since it dropped Source
   and The blueprint for the same reason, one word per concept): the board's two
   poles, and its turns, in the same order and the same colours.

   Every entry is read and none typed. The seats and their ranges are
   compassBandOf's; under each seat are the teachers clStations puts on that
   turn, highest first, so a seat reads top down the way the climb rises,
   each with its POLE_UNLOCK number and the laws LAW_TEACHER gives it. That
   is where Akhenaten's Crown place comes from (CLIMB_SEAT_PICK, the team's
   pick of 21 November) and why Jesus is on two seats, Grace at the Heart and
   Transmutation at the Crown: the data has him there, and the rail does not
   re-derive it. A row is the station: pressing it is pressing the station
   on the board, the card opens in the Insight rail and the board marks it.
   ============================================================ */
/* ============================================================
   THE STATIONS AND THE STATION'S PLATE, round 3 of the Compass, one to one with
   the approved comp (skin/compass3, rule 284). The owner, 20 December, on the
   live page: "Your insight panel doesn't look like the one I selected... The
   left side should look like the field left side as well." So the left column
   is the 21 stations, numbered, grouped by seat, a row each (number, mark,
   name, and a ring when it is open or a lock when it is shut), the open one
   unfurled to its teacher's virtue against its opposite; and the right column
   is the Field's own Insight plate with the station in it.

   Every line is read off the engine and none is typed here. The order is the
   comp's (CL_ORDER: the seats from the floor up, each seat's laws in the order
   the pyramid numbers them), the seat is SI's, the teacher is LAW_TEACHER's,
   the number a station opens at is that teacher's POLE_UNLOCK, the mark is the
   knowledge base's own art for the law's code (kbxMark), the story is SI's own
   metaphor for the law (meta), the mechanics are the law's line in the
   knowledge base (HARM), the virtue against its opposite is compassPoleOf, the
   challenge line and the two lists are recipeOf's, the ritual rows are the
   steps becomingOf names, and the tone is the seat's (seatHz). Nothing the
   comp does not draw is drawn: no count, no chip, no second card (rule 7).

   A station is open when the highest coherence this person has stood at has
   reached its teacher's number (clView, the same reading the climb has always
   used: nothing goes down), and completed when its teacher's seal is whole
   (clSealed). A press on a row selects the station: the plate paints it and
   the board marks it. The board's own presses still open the full station
   card with its seal, its challenge and its recipes (clPress, clCard).
   ============================================================ */
var CL_ORDER=['Non-Harm','Patience','Temperance','Detachment','Courage','Duty','Responsibility','Accountability',
 'Compassion','Forgiveness','Generosity','Aesthetic Beauty','Truth','Transparency','Justice',
 'Presence','Humility','Equanimity','Unity','Awareness','Nature'];
CONE.cs=0; CONE.csSide=0; CONE.csPg=0; CONE.csKey=''; CONE.circle=null; CONE.swing=null;
CONE.adv=0; CONE.advConf=0;
/* another station pressed ends the adventure's sound with its card. Another
   page does not (keep): it plays on, and the round stop button follows them */
function csAdvOff(keep){
 if(!CONE.adv)return; CONE.adv=0; CONE.csKey='';
 if(typeof MEDP!=='undefined'){MEDV.care=null; if(!keep&&MEDP.on&&MEDP.spec&&MEDP.spec.adv)medStop();}}
/* the small ring beside a level, found and pressed: the panel says the
   adventure, and on a phone the page goes to it */
function csAdventure(level,conf){
 if(typeof TIP!=='undefined'&&TIP.hide)TIP.hide();
 CONE.adv=level; CONE.advConf=conf||0; CONE.circle=null; CONE.swing=null; CONE.csKey=''; clRender();
 if(typeof rvSoon==='function')rvSoon();
 if(typeof insRefresh==='function')insRefresh();
 var h=document.getElementById('insight');
 if(h&&window.innerWidth<=720)h.scrollIntoView({block:'start'});}
/* A PERSON OPENS WHERE THEY STAND, owner ruling 25 December, his words: "I should be able to click the different
   profiles and see the different nodes light up or the compass where they are on their compass". Where they stand is
   the last station of the open run from station 1; station 1 when none is open. Set once, when the person changes and
   before anything paints, so a press while they are loaded stays put and a repaint moves nothing. */
CONE.csWho=null; CONE.csShowRow=false;
function csHere(T){var at=0,i=0; while(i<T.length&&T[i].open)at=i++; return at;}
function csWho(){
 var id=clId(); if(id===CONE.csWho)return;
 CONE.csWho=id;
 var T=csStations(); if(!T.length){CONE.csWho=null; return;}
 CONE.cs=csHere(T); CONE.csSide=0; CONE.circle=null; CONE.clSel=csKeyOf(T[CONE.cs]); CONE.csShowRow=true;
 /* and a person in the swing opens on the swing, 1 January: the first stop up is still shut to them */
 var q=clView().cq; CONE.swing=!T[0].open&&q!==null&&q>=CQ_SWING_LO?csSwingOf():null;}
/* the list brings that row into view, inside its own scroller and never by moving the page. Held until the person
   touches the list, because the column is painted more than once before it has its height (csWire lets go) */
function csShow(){
 if(!CONE.csShowRow)return;
 var row=document.querySelector('#clrail .cs-r.open'); if(!row||!row.clientHeight)return;
 for(var el=row.parentElement;el&&el!==document.body;el=el.parentElement){
  if(el.scrollHeight<=el.clientHeight+1||!/auto|scroll/.test(getComputedStyle(el).overflowY))continue;
  var a=row.getBoundingClientRect(), b=el.getBoundingClientRect();
  if(a.bottom>b.bottom)el.scrollTop+=a.bottom-b.bottom;
  else if(a.top<b.top)el.scrollTop-=b.top-a.top;}}
function csCap(t){return String(t||'').replace(/(^|[.!?]\s+)([a-z])/g,function(m,a,b){return a+b.toUpperCase();});}
/* what opens a stop, in words, read at run time */
function csNeeds(s){var cq=clView().cq;
 return 'Opens when your coherence reaches '+s.at+'.'+(cq===null?'':' Yours is '+Math.round(cq)+'.');}
function csStations(){
 var V=clView(), out=[];
 CL_ORDER.forEach(function(nm,i){
  var s=null,hm=null,j;
  for(j=0;j<SI.length;j++)if(SI[j].nm===nm)s=SI[j];
  for(j=0;j<HARM.length;j++)if(HARM[j].t===nm){hm=HARM[j];break;}
  if(!s)return;
  var k=LAW_TEACHER[nm], at=POLE_UNLOCK[k];
  out.push({i:out.length,nm:nm,seat:s.b,k:k,at:Math.round(at),
   open:V.cq!==null&&(V.hi>=at||(ritOwn()&&achKeptOpen(CURP,k))), done:clSealed(V.done,k),
   /* taken on, from the swing or from its own card: begun, whether or not open */
   on:ritOwn()&&!clSealed(V.done,k)&&/^(on|paused)$/.test((achEnrolOf(CURP,'ch:st:'+k)||{}).st||''),
   code:hm?hm.c:'', mech:hm?hm.d:'', story:csCap(s.meta||'')});});
 return out;}
/* the board's key for a station: the teacher's own when the station is named
   for it, else the law's (clStations) */
function csKeyOf(s){return climbNameOf(s.k)===s.nm?s.k:'law:'+s.nm;}
function csLockSvg(c){return '<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="'+c+'"/>'
 +'<path d="M8.2 10.5V8a3.8 3.8 0 017.6 0v2.5" fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linecap="round"/></svg>';}
function csMark(ic,px){return '<svg class="cs-ic" width="'+px+'" height="'+px+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+ic+'"/></svg>';}
function csMarkOf(s,px){return (typeof kbxMark==='function'&&s.code?kbxMark(s.code,px):'')||'';}
function csPole(s){var p=null; try{p=compassPoleOf(s.k);}catch(e){} return p&&p.up&&p.dn?p:null;}
/* THE TWO TAGS, 24 December, the owner's approved design (pick C): two round
   marks joined by the site's pin line, the teacher's virtue against its
   opposite. The opposite reads red only when the person still holds a circle
   it is tied to and the plan lets them see that (csHeld), and then carries
   the circle's number. Pressing it lights the tied circles on the board. */
function csTags(p){
 if(!p)return '<div class="cs-pp"><span class="cs-p cs-no">No mirror pair yet</span></div>';
 var h=csHeld(), hc=csTies(p.dn).filter(function(n){return h[n];});
 var tip=function(k,t){return ' data-tip-k="'+esc(k)+'" data-tip="'+t+'"';};
 return '<div class="tg">'
  +'<button type="button" class="tg-up" data-tg="up"'+tip(p.up,'The virtue the teacher holds.')+'><span class="tg-n">'+csMark(p.ic,16)+'</span><span class="tg-w">'+esc(p.up)+'</span></button>'
  +'<span class="tg-pin" aria-hidden="true"></span>'
  +'<button type="button" class="tg-dn'+(hc.length?' held':'')+'" data-tg="dn"'+tip(p.dn,'Its opposite.')+'>'
  +'<span class="tg-w">'+esc(p.dn)+'</span><span class="tg-n">'+csMark(p.dic,15)+(hc.length?'<span class="tg-bd">'+hc.join(' ')+'</span>':'')+'</span></button></div>';}
/* a tag keeps today's tip; the opposite also asks the board which circles it
   answers. Five stations are tied to none, and there the tip is all. */
function csTag(b){
 var row=b.closest('[data-cs]'), s=row&&csStations()[+row.getAttribute('data-cs')], p=s&&csPole(s); if(!p)return;
 var dn=b.getAttribute('data-tg')==='dn', t=dn?csTies(p.dn):[];
 [].forEach.call(row.querySelectorAll('[data-tg]'),function(x){x.classList.toggle('on',x===b&&t.length>0);});
 CBOARD.answer(s.i,t);}
/* the state of a stop, in words. Nearly open is 5 or fewer away */
function csStateWord(s){
 if(s.done)return 'Kept';
 if(s.on)return 'Taken on';
 if(s.open)return 'Open to you';
 var cq=clView().cq;
 return cq!==null&&s.at-cq<=5?'Nearly open':'Further up the road';}
/* a stop's hover: its idea, then its state */
function csStopSay(s){return (LAW_IDEA[s.nm]?LAW_IDEA[s.nm]+'. ':'')+csStateWord(s)+'.';}
function csAsk(s,R){return LAW_ASK[s.nm]||(R&&R.line)||'';}
function csRow(s,on){
 var p=csPole(s), col=seatCol(s.seat);
 var mk=s.done?'<span class="cs-m" data-tip-k="Kept" data-tip="Every part of it is done."><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="'+col+'"/><path d="M7.5 12.4l3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
  :s.on&&!s.open?'<span class="cs-m" data-tip-k="Taken on" data-tip="Begun. It is not open on the road yet."><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="'+col+'" stroke-width="2.6"/><circle cx="12" cy="12" r="3.6" fill="'+col+'"/></svg></span>'
  :s.open?'<span class="cs-m" data-tip-k="Open to you" data-tip="Your coherence has reached it."><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="'+col+'" stroke-width="2.6"/></svg></span>'
  :'<span class="cs-m" data-tip-k="Not open yet" data-tip="'+csNeeds(s)+'">'+csLockSvg('var(--tw-dim,#8A827A)')+'</span>';
 /* only the unfurled row carries its two tags: a button in a shut row would
    still be reached by the keyboard with nothing to see */
 var body=on?'<div class="cs-dv"></div>'+csTags(p):'';
 return '<div class="cs-r'+(on?' open':'')+'" data-cs="'+s.i+'" role="button" tabindex="0" aria-expanded="'+(on?'true':'false')+'"'
  +' aria-label="'+esc(s.nm)+', '+csStateWord(s)+'"'
  +' data-tip-k="'+esc(s.nm)+'" data-tip="'+esc(csStopSay(s))+'">'
  +'<div class="cs-h">'+csMarkOf(s,20)+'<span class="cs-nm">'+esc(s.nm)+'</span>'+mk+'</div>'
  +'<div class="cs-b"><div class="cs-bi">'+body+'</div></div></div>';}
function csRailIn(){
 csWho();
 var T=csStations(); if(CONE.cs>=T.length)CONE.cs=0;
 var h='<div class="cs-hr first"></div>';
 BANDS.forEach(function(sn,q){
  var rows=T.filter(function(s){return s.seat===sn;}); if(!rows.length)return;
  h+=(q?'<div class="cs-hr"></div>':'')+'<div class="cs-g" role="group" aria-label="'+esc(sn)+'">'+rows.map(function(s){return csRow(s,s.i===CONE.cs&&CONE.swing==null);}).join('')+'</div>';});
 return '<div class="cs" role="listbox" aria-label="The road">'+h+'</div>';}
/* every row is one height and the rail fills its column to the foot, so the
   column has no gap at the bottom and the rows are even (the comp's ROWH) */
function csFit(){
 var cs=document.querySelector('#clrail .cs'); if(!cs)return;
 var rail=document.getElementById('cnlrail'); if(!rail||!rail.clientHeight)return;
 var rows=cs.querySelectorAll('.cs-r').length||21;
 /* with the row heads at nothing, what is left is the hairlines, their
    margins and the open row's unfurled part: the rows share the rest */
 cs.style.setProperty('--csrh','0px'); cs.style.flex='none'; cs.style.height='auto';
 var fixed=cs.offsetHeight; cs.style.flex=''; cs.style.height='';
 var h=Math.max(24,Math.min(44,(cs.clientHeight-fixed)/rows));
 cs.style.setProperty('--csrh',h.toFixed(3)+'px');
 /* after the page has laid out, or a short window has nothing to scroll yet */
 if(CONE.csShowRow)requestAnimationFrame(csShow);}
function csSelect(i){
 if(i<0||i>=CL_ORDER.length)return;
 csAdvOff(); CONE.cs=i; CONE.csSide=0; CONE.circle=null; CONE.swing=null; CONE.csShowRow=true; CONE.csPressed=true; if(typeof rvSoon==='function')rvSoon();
 /* the tip the press left up is over the next row: a station chosen puts it away */
 if(typeof TIP!=='undefined'&&TIP.hide)TIP.hide();
 var st=csStations()[i], bd=document.getElementById('rdrill');
 /* a station card the board opened gives way to the plate */
 if(bd&&bd.innerHTML&&bd.style.display!=='none'&&typeof rdClose==='function')rdClose();
 CONE.clSel=csKeyOf(st);
 var ae=document.activeElement, keep=(ae&&ae.getAttribute&&ae.closest&&ae.closest('#clrail'))?ae.getAttribute('data-cs'):null;
 clRender();
 if(keep!==null){var nf=document.querySelector('#clrail [data-cs="'+keep+'"]'); if(nf)nf.focus({preventScroll:true});}
 if(typeof insRefresh==='function')insRefresh();}
/* A CIRCLE PRESSED ON THE BOARD is selected in its own right: the board and
   the panel say the circle, and the list keeps its station, which is what the
   panel returns to on the next station press. */
function csCircle(n){
 var bd=document.getElementById('rdrill'); if(bd&&bd.innerHTML&&bd.style.display!=='none'&&typeof rdClose==='function')rdClose();
 if(typeof TIP!=='undefined'&&TIP.hide)TIP.hide();
 csAdvOff(); CONE.circle=n; CONE.swing=null; CONE.csPressed=true; clRender(); if(typeof rvSoon==='function')rvSoon();
 if(typeof insRefresh==='function')insRefresh();}
/* the plate: the Field's Insight plate with the station in it. One reading
   (story, mechanics, the challenge), the pager that turns the challenge's four
   sides, the pinstripe, and the ritual as the foot. */
function csSides(s){var R=null; try{R=recipeOf(s.k);}catch(e){} return R&&R.release&&R.install?{line:R.line||'',rel:R.release,tk:R.install}:null;}
function csRituals(s){
 var b=null,out=[]; try{b=becomingOf(s.k);}catch(e){}
 ((b&&b.steps)||[]).forEach(function(k){
  for(var j=0;j<PRACTICE.length;j++)if(PRACTICE[j].k===k){out.push({k:k,nm:PRACTICE[j].nm,min:PRACTICE[j].min,track:PRACTICE[j].track});break;}});
 return out;}
/* ============================================================
   THE PANEL, 24 December, the owner's approved design: the station's name, a
   summary in four pages turned with the arrows, then "Challenge" and its
   cards, scrolling inside the panel. Every sentence is the app's own table's;
   every press is the writer the station card already uses (clWire).
   ============================================================ */
function csSentences(t){return String(t).match(/[^.!?]+[.!?]+(\s|$)/g)||[String(t)];}
/* as many whole sentences as fit in n characters, and always the first */
function csFirst(t,n){var a=csSentences(t),o=a[0];for(var i=1;i<a.length&&(o+a[i]).trim().length<=n;i++)o+=a[i];return o.trim();}
function csPages(s){
 var R=null; try{R=recipeOf(s.k);}catch(e){}
 var p=csPole(s), P=[];
 if(LAW_IDEA[s.nm])P.push(['The idea',esc(LAW_IDEA[s.nm])+'.']);
 if(s.mech)P.push(['What it is',esc(csFirst(s.mech,118))]);
 if(p&&R){
  var d=DESCENT.filter(function(x){return x.nm===p.dn;})[0];
  var m=(p.dnm&&p.dnm[0])?p.dnm[0][1]:(d?d.d:'');
  if(m){m=csFirst(m,80).replace(/\.$/,''); m=m.charAt(0).toLowerCase()+m.slice(1);}
  P.push(['Why this challenge','It answers <b>'+esc(p.dn)+'</b>'+(m?': '+esc(m):'')+'.']);}
 if(R&&R.line)P.push(['The challenge',esc(csAsk(s,R).replace(/\.$/,''))+'. Release one behaviour and take on another.']);
 return P;}
function csChev(d){return '<span class="cp-ar"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="'+(d<0?'M7.5 2.5L4 6l3.5 3.5':'M4.5 2.5L8 6l-3.5 3.5')+'"/></svg></span>';}
function csLk(txt){return '<span class="cp-lk">'+csLockSvg('var(--tw-dim,#6F675F)')+(txt?'<span>'+txt+'</span>':'')+'</span>';}
function csBtn(attrs,label,cls){return '<button type="button" class="cp-b'+(cls?' '+cls:'')+'" '+attrs+'><span>'+label+'</span></button>';}
function csRing(n,frac,done,col){
 var C=2*Math.PI*14;
 return '<svg class="cp-ring" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="14" fill="'+(done?col:'none')+'" stroke="rgba(27,23,20,.13)" stroke-width="3"/>'
  +(frac>0&&!done?'<circle cx="17" cy="17" r="14" fill="none" stroke="'+col+'" stroke-width="3" stroke-linecap="round" stroke-dasharray="'+(C*Math.min(1,frac))+' '+C+'" transform="rotate(-90 17 17)"/>':'')
  +(done?'<path d="M11 17.5l4 4 8-8.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>':'<text x="17" y="17.5">'+n+'</text>')+'</svg>';}
/* THE THREE LEVELS. Their state is the record's (chalRows, chalLevelKept, what
   was taken on as the Achievements page reads it), and the presses that say a
   person chose it stand in the card of the level they are on: take it on,
   mark today, pause, resume, complete, and after the last level the one
   recipe that keeps it going. A worked example shows the state and no press. */
function csLevels(s,R){
 var id='ch:st:'+s.k, one=(typeof achOne==='function')?achOne(id):null, e=one?null:achEnrolOf(CURP,id);
 var st=one?one.taken:(e?e.st:null);
 var row=chalRows(CURP).filter(function(x){return x.id===id;})[0], days=row?row.did.length:0;
 var today=ritToday0(), did=!!(row&&row.did.indexOf(today)>=0);
 var at=chalAt(achRuleOf(CURP,id)), kept=Math.min(at.length,chalLevelKept(CURP,id)), cur=Math.min(kept,at.length-1);
 var own=ritOwn(), open=s.open||s.on, col=seatCol(s.seat), dis=open?'':' disabled';
 var bt=function(act,lab,cls){return csBtn('data-clen="'+act+'"'+dis,lab,cls);};
 var acts='';
 if(own&&(open||st==='on'||st==='paused')){
  if(st==='on')acts=csBtn('data-cldo="1" aria-pressed="'+(did?'true':'false')+'"'+dis,did?'Done today':'Mark today done',did?'done':'')+bt('pause','Pause','sec');
  else if(st==='paused')acts=bt('resume','Resume');
  else acts=bt('enrol','Take it on');}
 var mt=achMaintenance(CURP,id);
 if(mt&&own){var f=recipeRitual(mt);
  if(f){var rs=recipeSteps(f.ritual,ritFor(compute()).tier), on=rs.steps.length?ritTcxActive(rs.steps,today):null;
   acts=(on?csBtn('data-clgo="rit" aria-label="'+esc(f.ritual.nm)+' is on your ritual. Open the Ritual page"','On your ritual','sec')
    :rs.steps.length?csBtn('data-clrc="'+esc(mt)+'" aria-label="Keep it going: add '+esc(f.ritual.nm)+' to your ritual"','Keep it going'):'')+acts;}}
 var full='', half='';
 at.forEach(function(n,i){
  var done=i<kept, here=i===cur, lock=!done&&(!open||i>cur);
  var sub=here&&st==='paused'?'Paused, '+days+' done, '+n+' days'
   :here&&st==='on'&&!done?days+' done, '+n+' days'
   :here&&st==='done'&&!done?(kept?'Completed, ':'Put down, ')+days+' done, '+n+' days'
   :done?'Kept, '+n+' days'
   :n+' days'+(here&&open&&own?', not started':'');
  var why=!open&&!done?csStateWord(s):(i>cur?'After Level '+i:'');
  var ring=csRing(i+1,here?days/n:0,done,col), lab='Level '+(i+1);
  if(here)full='<div class="cp-c cp-lv on'+(lock?' lock':'')+'"><div class="cp-r">'+ring+'<div class="cp-m"><div class="cp-t">'+lab+'</div><div class="cp-s">'+sub+'</div></div>'
   +(why?csLk(why):'')+'</div>'+(R.line?'<div class="cp-line">'+esc(csAsk(s,R))+'</div>':'')+(acts?'<div class="cp-acts">'+acts+'</div>':'')+'</div>';
  else half+='<div class="cp-c cp-lv half'+(lock?' lock':'')+'" tabindex="0" data-tip-k="'+lab+'" data-tip="'+(done?'Kept, '+n+' days.':why+'.')+'"><div class="cp-r">'+ring
   +'<div class="cp-m"><div class="cp-t">'+lab+'</div><div class="cp-s">'+(done?'Kept':n+' days')+'</div></div>'+(lock?csLk(''):'')+'</div></div>';});
 return full+(half?'<div class="cp-hs">'+half+'</div>':'');}
function csSideCard(word,cls,id,n,lock){
 return '<div class="cp-c '+cls+(lock?' lock':'')+'"><div class="cp-r"><div class="cp-w">'+word+'</div><span class="cp-of" role="img">'+new Array(n+1).join('<i></i>')+'</span>'
  +'<button type="button" class="cp-arw" data-side="1" aria-label="Next of the '+n+' sides">'+csChev(1)+'</button></div><div class="cp-x" id="'+id+'"></div></div>';}
/* the seal and the laws it affirms */
function csSealCard(s){
 var k=s.k, d=clView().done[k]||{}, laws=compassLawsOf(k);
 var mk=function(part,lab){return d[part]?csBtn('disabled',lab+' done','done')
  :csBtn('data-clmk="'+k+':'+part+'"'+(s.open?'':' disabled'),lab,'sec');};
 return '<div class="cp-c cp-seal'+(s.open?'':' lock')+'"><div class="cp-r"><div class="cp-m"><div class="cp-t">The seal, three parts</div><div class="cp-s">You mark each part once it is done.</div></div>'+(s.open?'':csLk(''))+'</div>'
  +(laws.length?'<div class="cp-laws"><div class="cp-s">Laws to affirm</div><ul>'+laws.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>':'')
  +'<div class="cp-acts three">'+mk('rel','Release')+mk('rit','Ritual')+mk('aff',laws.length?'Affirm':'Hold it')+'</div></div>';}
function csRitualCards(s,R){
 var tier=ritFor(compute()).tier, today=ritToday0(), own=ritOwn();
 return (R.rituals||[]).map(function(x){
  var st=recipeSteps(x,tier), act=st.steps.length?ritTcxActive(st.steps,today):null;
  var btn=!st.steps.length?csLk('Waits'):!own?''
   :act?csBtn('data-clgo="rit" aria-label="'+esc(x.nm)+' is on your ritual. Open the Ritual page"','On your ritual','sec')
   :csBtn('data-clrc="'+esc(x.id)+'" aria-label="Add '+esc(x.nm)+' to your ritual, each day for a week"','Add to ritual');
  return '<div class="cp-c cp-rit"><div class="cp-r"><div class="cp-m"><div class="cp-t">'+esc(x.nm)+'</div><div class="cp-s">'+(st.steps.length?ritMin(st.steps)+' min, ':'')+esc(ritTcxJoin(ritTcxNames(x.steps)))+'</div>'
   +(st.held.length?'<div class="cp-s">'+esc(ritTcxJoin(ritTcxNames(st.held)))+(st.held.length>1?' open':' opens')+' as the charge drops.</div>':'')
   +'</div>'+btn+'</div></div>';}).join('')
  +(own?'':'<p class="cp-note">'+esc(ritWhose())+' is a worked example, so nothing can be added to it.</p>');}
function csCards(s){
 var R=null; try{R=recipeOf(s.k);}catch(e){}
 var h='', sd=csSides(s), rit=csRituals(s);
 if(!R)h+='<div class="cp-empty">No challenge is written for this one yet.</div>';
 else {
  h+=csLevels(s,R);
  if(sd)h+=csSideCard('Release','cp-red','cprel',sd.rel.length,!(s.open||s.on))+csSideCard('Take on','cp-grn','cptk',sd.tk.length,!(s.open||s.on));
  h+=csSealCard(s)+csRitualCards(s,R);}
 if(rit.length)h+='<div class="cp-c cp-prac"><div class="cp-t">The teacher\u2019s practices</div>'
  +rit.map(function(r){return '<div class="cp-it" role="button" tabindex="0" data-cpgo="1" data-tip-k="'+esc(r.nm)+'" data-tip="'+r.min+' minutes, '+esc(r.track)+'. Opens the Ritual page.">'
   +'<span class="nm">'+esc(r.nm)+'</span><span class="mn">'+r.min+' min</span></div>';}).join('')+'</div>';
 return h;}
function csShell(ey,nm,P,right,body){
 var n=Math.min(CONE.csPg,Math.max(0,P.length-1));
 return '<div class="cp"><div class="cp-hd"><div class="cp-ey"><span>'+ey+'</span></div><div class="cp-nm">'+esc(nm)+'</div></div>'
  +(P.length?'<div class="cp-sum" role="group" aria-label="Summary"><div class="cp-pgs">'
   +P.map(function(p,i){return '<div class="cp-pg'+(i===n?' on':'')+'"'+(i===n?'':' aria-hidden="true"')+'><div class="cp-lab">'+p[0]+'</div><div class="cp-p">'+p[1]+'</div></div>';}).join('')+'</div>'
   +'<div class="cp-nav"><button type="button" class="cp-arw" data-pg="-1" aria-label="Previous page">'+csChev(-1)+'</button><div class="cp-dots" id="cpdots">'
   +P.map(function(p,i){return '<button type="button" class="cp-dot'+(i===n?' on':'')+'" data-pt="'+i+'" aria-label="'+p[0]+'" aria-pressed="'+(i===n)+'"><i><b></b></i></button>';}).join('')
   +'</div><button type="button" class="cp-arw" data-pg="1" aria-label="Next page">'+csChev(1)+'</button></div></div>':'')
  +'<div class="cp-pin" aria-hidden="true"></div><div class="cp-h"><span>Challenge</span><span class="cp-hr">'+right+'</span></div>'
  +'<div class="cp-sc" id="cpsc">'+body+'</div></div>';}
/* the panel for one of the nine circles, when a circle is what is selected */
function csCircleHtml(n){
 var c=CIRCLES.filter(function(x){return x.c===n;})[0]; if(!c)return '';
 var tied=csStations().filter(function(s){var p=csPole(s); return p&&csTies(p.dn).indexOf(n)>=0;});
 var held=!!csHeld()[n], names=tied.map(function(s){return s.nm;});
 var P=[['The way down',esc(c.see)]];
 if(tied.length)P.push(['Answered by',esc(names.join(', ').replace(/, ([^,]*)$/,' and $1'))+'.']);
 var body=tied.length?tied.map(function(s){var R=recipeOf(s.k);
   return '<div class="cp-c'+(s.open?'':' lock')+'"><div class="cp-r"><div class="cp-m"><div class="cp-t">'+esc(s.nm)+'</div><div class="cp-s">'+esc(s.seat)+', '+csStateWord(s)+'</div></div>'
    +csBtn('data-st="'+s.i+'" aria-label="Open '+esc(s.nm)+'"','Open','sec')+'</div>'+(R&&R.line?'<div class="cp-line">'+esc(csAsk(s,R))+'</div>':'')+'</div>';}).join('')
  :'';
 return csShell(held?'<span class="cp-held">Still held</span>':'Behind you',circleName(c),P,'',body+csDownHtml());}
/* THE GOING DOWN WORDS, 26 December. The descent carried eight written
   templates that no surface drew, in research prose and clinical names. Each
   row now has four short lines of its own (say, engine/data/compass.js) and
   they are listed under a circle, shut until pressed. Every circle carries the
   same eight and none is lit: nothing here reads which one a person is in, so
   marking one would be a diagnosis. */
function csDownHtml(){
 return '<div class="cp-h"><span>Ways down</span></div>'
  +DESCENT.filter(function(d){return d.say;}).map(function(d){
   return '<details class="cp-c cp-dn" data-down="'+esc(d.say.as)+'"><summary class="cp-t">'+esc(d.say.as)+'</summary>'
    +[['Shows',d.say.shows],['Starts',d.say.starts],['Way back',d.say.back]].map(function(x){
     return '<div class="cp-s">'+x[0]+'</div><div class="cp-line">'+esc(x[1])+'</div>';}).join('')+'</details>';}).join('');}
function csStationHtml(s){
 var ey=esc(s.seat)+(s.open&&!s.done&&!s.on?'':' \u00b7 '+csStateWord(s));
 return csShell(ey,s.nm,csPages(s),'',csCards(s));}
/* the four sides of the challenge: Release and Take on turn together */
function csSide(j){
 var s=csStations()[CONE.cs], sd=s&&csSides(s); if(!sd)return;
 var n=sd.rel.length; j=((j%n)+n)%n; CONE.csSide=j;
 var a=document.getElementById('cprel'), b=document.getElementById('cptk');
 if(a)a.textContent=sd.rel[j]; if(b)b.textContent=sd.tk[j];
 /* which side shows is a mark among marks: no count against a total is printed */
 [].forEach.call(document.querySelectorAll('#insight .cp-of'),function(e){e.setAttribute('aria-label','Side '+(j+1));
  [].forEach.call(e.children,function(d,q){d.classList.toggle('on',q===j);});});}
/* the summary's page. It turns itself when the dot under it has filled (the
   sheet's animation, held on hover and focus, none under reduced motion). */
function csPage(i){
 var pg=document.querySelectorAll('#insight .cp-pg'), n=pg.length; if(!n)return;
 i=((i%n)+n)%n; CONE.csPg=i;
 [].forEach.call(pg,function(e,q){e.classList.toggle('on',q===i); if(q===i)e.removeAttribute('aria-hidden'); else e.setAttribute('aria-hidden','true');});
 [].forEach.call(document.querySelectorAll('#insight .cp-dot'),function(d,q){d.classList.toggle('on',q===i); d.setAttribute('aria-pressed',q===i?'true':'false');});}
/* THE SWING'S CARD, 1 January, the Compass plan. The person's swing is the
   first pair whose place they still hold, in table order: never the
   strongest, no ranking is drawn */
function csSwingOf(){
 var h=csHeld(), i=0;
 for(;i<SWINGS.length;i++)if(SWINGS[i].c.some(function(n){return h[n]!==undefined;}))return i;
 return 0;}
function csSwing(i){
 var bd=document.getElementById('rdrill'); if(bd&&bd.innerHTML&&bd.style.display!=='none'&&typeof rdClose==='function')rdClose();
 if(typeof TIP!=='undefined'&&TIP.hide)TIP.hide();
 csAdvOff(); CONE.swing=i; CONE.circle=null; CONE.csPressed=true; clRender(); if(typeof rvSoon==='function')rvSoon();
 if(typeof insRefresh==='function')insRefresh();}
function csSwingLaw(x){var T=csStations(); return T.filter(function(s){return s.nm===x.law;})[0];}
function csSwingHtml(i){
 var x=SWINGS[i], s=csSwingLaw(x), p=csPole(s)||{}, h=csHeld(), col=seatCol(s.seat);
 var lean=0; x.c.forEach(function(n){if(h[n]!==undefined)lean=Math.max(lean,h[n]);});
 var id=swingDoor(x), e=ritOwn()?achEnrolOf(CURP,id):null, st=e?e.st:null;
 var row=ritOwn()?chalRows(CURP).filter(function(r){return r.id===id;})[0]:null, days=row?row.did:[];
 var did=days.indexOf(ritToday0())>=0, n=chalAt(achRuleOf(CURP,id))[0], nm=x.sin+' and '+x.law;
 var b=function(act,lab,cls){return csBtn('data-sw="'+act+'"',lab,cls);};
 var q='', acts='';
 if(ritOwn()){
  if(st==='on')acts=did?csBtn('data-sw="" disabled','Done for today','done'):b('did','I did it today');
  else if(st==='paused')acts=b('resume','Resume');
  else if(st==='done')acts='';
  else if((CONE.notnow||{})[i])acts=b('ask','Take this challenge','sec');
  else {q='<div class="cp-q">Take this challenge?</div>'; acts=b('yes','Yes')+b('no','Not now','sec');}}
 var dots='';
 if(st){for(var d=0;d<n;d++)dots+='<i'+(d<days.length?' class="f"':'')+'></i>';
  dots='<div class="cp-days" role="img" tabindex="0" aria-label="Days done" data-tip-k="Level 1" data-tip="'+n+' days, not in a row. A missed day costs nothing.">'+dots+'</div>';}
 return '<div class="cp cp-swing"><div class="cp-hd"><div class="cp-ey"><span>The swing</span></div><div class="cp-nm">'+esc(nm)+'</div></div>'
  +'<div class="cp-lean" role="img" tabindex="0" aria-label="Where you lean" data-tip-k="Where you lean" data-tip="Read from what you still hold. It moves as you let go.">'
  +'<span class="cp-end" style="color:#A8413C">'+(p.dic?csMark(p.dic,20):'')+'</span><span class="cp-tr"><i style="left:'+(50-lean*38).toFixed(1)+'%"></i></span>'
  +'<span class="cp-end" style="color:'+col+'">'+csMarkOf(s,22)+'</span></div>'
  +'<div class="cp-p">'+esc(x.say)+'</div>'
  +'<div class="cp-c cp-ask"><div class="cp-line">'+esc(x.ask)+'</div>'+q+dots+(acts?'<div class="cp-acts">'+acts+'</div>':'')+'</div></div>';}
function csSwingWire(host,i){
 var x=SWINGS[i], id=swingDoor(x);
 var redraw=function(){CONE.csKey=''; clRender(); csPaint();};
 [].forEach.call(host.querySelectorAll('[data-sw]'),function(b){b.onclick=function(){
  var a=b.getAttribute('data-sw'), nn=CONE.notnow||(CONE.notnow={});
  if(a==='no'){nn[i]=1; redraw(); return;}
  if(a==='ask'){delete nn[i]; redraw(); return;}
  if(a==='did'){if(ritChalMark(id.slice(3))){status('Day kept.'); redraw();} return;}
  /* the take is refused under the swing, by the engine's own one refusal */
  if(a==='yes'&&chalMarkRefusal(CURP,id,{cq:clView().cq})==='locked'){
   status('Not taken. It opens when your coherence reaches '+CQ_SWING_LO+'.','fail'); return;}
  if(chalEnrolSave(id,a==='yes'?'enrol':a))redraw();};});}
/* painted by railInsight (ui/insightui.js) on the Compass. False when the
   board has opened a station's card in the rail: that card is the reading then. */
function csPaint(r){
 var host=document.getElementById('insight'); if(!host||CONE.en)return false;
 var bd=document.getElementById('rdrill');
 if(bd&&bd.innerHTML&&bd.style.display!=='none')return false;
 csWho();
 if(CONE.adv){host.innerHTML=medAdvHtml(CONE.adv); medAdvPaint(); return true;}
 var T=csStations(); if(!T.length)return false;
 if(CONE.cs>=T.length)CONE.cs=0;
 var s=T[CONE.cs];
 if(CONE.swing!=null){
  CONE.csKey='';
  var fa=document.activeElement, sk=fa&&host.contains(fa)?fa.getAttribute('data-sw'):null;
  host.innerHTML=csSwingHtml(CONE.swing);
  if(typeof insFollow==='function')insFollow({kind:'seat',nm:csSwingLaw(SWINGS[CONE.swing]).seat},r||computeSeen());
  csSwingWire(host,CONE.swing);
  if(sk){var sf=host.querySelector('[data-sw]'); if(sf)sf.focus({preventScroll:true});}
  return true;}
 /* the same selection repainted keeps its page, its side, its scroll and the focus */
 var key=(CONE.circle?'c'+CONE.circle:'s'+CONE.cs)+'|'+S.who+'|'+clId();
 var same=key===CONE.csKey&&!!host.querySelector('.cp'), sc=host.querySelector('.cp-sc'), top=same&&sc?sc.scrollTop:0;
 var ae=document.activeElement, fk=null;
 if(same&&ae&&host.contains(ae)){
  ['data-cldo','data-clen','data-clmk','data-clrc','data-pg','data-pt','data-side','data-cpgo','data-st'].forEach(function(a){
   if(!fk&&ae.hasAttribute(a))fk='['+a+'="'+ae.getAttribute(a)+'"]';});}
 if(!same){CONE.csKey=key; CONE.csPg=0; CONE.csSide=0;}
 if(typeof ritWeekCss==='function')ritWeekCss();
 host.innerHTML=CONE.circle?csCircleHtml(CONE.circle):csStationHtml(s);
 if(typeof insFollow==='function')insFollow({kind:'seat',nm:s.seat},r||computeSeen());
 if(!CONE.circle){csSide(CONE.csSide||0);
  clWire(s.k,function(){clRender(); csPaint();},host);}
 sc=host.querySelector('.cp-sc');
 if(sc){
  if(!same){sc.classList.add('fill'); [].forEach.call(sc.children,function(e,q){e.style.setProperty('--i',q);});}
  sc.scrollTop=top; csFade(sc); sc.onscroll=function(){csFade(sc);};}
 if(fk){var nf=host.querySelector(fk); if(nf)nf.focus({preventScroll:true});}
 return true;}
/* the cards fade at the foot only while there is more below */
function csFade(sc){sc.classList.toggle('ovf',sc.scrollHeight-sc.scrollTop>sc.clientHeight+1);}
/* THE ONE THE FINGER WAS NEAREST. Finger sized targets lie over each other on a
   phone: two stations sat under a circle's, and a page dot under the next one's,
   so a press on the middle of one answered as its neighbour. A press goes to the
   centre it fell closest to. A key press has no place, so it keeps its own. */
function nearHit(e,sel){
 var t=e.target.closest(sel); if(!t||!e.detail)return t;
 var best=t, d=Infinity;
 [].forEach.call(t.parentElement.querySelectorAll(sel),function(b){
  var r=b.getBoundingClientRect(), x=e.clientX-r.left-r.width/2, y=e.clientY-r.top-r.height/2, q=x*x+y*y;
  /* inside its own circle, so the wide face in the middle keeps what is on it */
  if(q<d&&q<=r.width*r.width/4+1){d=q; best=b;}});
 return best;}
function csWire(){
 var rail=document.getElementById('clrail');
 if(rail&&!rail._cs){rail._cs=1;
  ['wheel','touchstart','pointerdown','keydown'].forEach(function(t){
   rail.addEventListener(t,function(){CONE.csShowRow=false;},{passive:true});});
  rail.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-tg]'); if(t){csTag(t); return;}
   var g=e.target.closest&&e.target.closest('[data-cs]'); if(g)csSelect(+g.getAttribute('data-cs'));});
  rail.addEventListener('keydown',function(e){
   /* a tag is its own button: its Enter and Space are its click */
   if(e.target.closest&&e.target.closest('[data-tg]'))return;
   var g=e.target.closest&&e.target.closest('[data-cs]'); if(!g)return;
   var i=+g.getAttribute('data-cs');
   if(e.key==='Enter'||e.key===' '){e.preventDefault(); csSelect(i);}
   else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault(); var n=i+(e.key==='ArrowDown'?1:-1);
    if(n>=0&&n<CL_ORDER.length){var nx=rail.querySelector('[data-cs="'+n+'"]'); if(nx)nx.focus();}}});}
 var ins=document.getElementById('insight');
 if(ins&&!ins._cs){ins._cs=1;
  ins.addEventListener('click',function(e){
   var q=function(a){return e.target.closest&&e.target.closest('['+a+']');}, m;
   if(q('data-side')){csSide(CONE.csSide+1); return;}
   if((m=q('data-pg'))){csPage(CONE.csPg+ +m.getAttribute('data-pg')); return;}
   if((m=q('data-pt'))){csPage(+nearHit(e,'.cp-dot').getAttribute('data-pt')); return;}
   if((m=q('data-st'))){csSelect(+m.getAttribute('data-st')); return;}
   if(q('data-cpgo')&&typeof setTab==='function')setTab(TAB.RITUAL);});
  /* the dot under the page has filled: turn to the next */
  ins.addEventListener('animationend',function(e){if(e.animationName==='cpfill')csPage(CONE.csPg+1);});
  ins.addEventListener('keydown',function(e){
   var g=e.target.closest&&e.target.closest('[data-cpgo]');
   if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault(); if(typeof setTab==='function')setTab(TAB.RITUAL);}
   var d=e.target.closest&&e.target.closest('.cp-sum');
   if(d&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault(); csPage(CONE.csPg+(e.key==='ArrowRight'?1:-1));
    var nd=document.querySelector('#cpdots .cp-dot.on'); if(nd)nd.focus();}});}}
function clPress(k){
 /* the stretch from 40 to 60 opens the person's swing; the pocket opens the quests */
 if(k==='limbo'){csSwing(csSwingOf()); return;}
 if(k==='side'){if(typeof pagePopQuiet==='function')pagePopQuiet(); setTab(TAB.INTAKE); if(AV.sub!=='quest')avSub('quest'); return;}
 CONE.clSel=k; clRender();
 /* the rail lights the axis the station stands on, the real rail's own row */
 var ax=-1; MIRROR.forEach(function(m,i){if(m.k===k)ax=i;});
 if(k.indexOf('law:')===0){var to=LAW_TEACHER[k.slice(4)]; MIRROR.forEach(function(m,i){if(m.k===to)ax=i;});}
 CONE.front=ax;
 if(typeof rdShell==='function')rdShell(clCard(k));
 clReveal();
 /* "Back to the compass" says where it goes, so on a phone, where the
    reveal above carried the person down to the card, it goes there */
 var bk=document.getElementById('rdback'), fig=document.getElementById('cnclimb');
 if(bk&&fig&&fig.closest('.cone-fig.stk')){var shut=bk.onclick;
  bk.onclick=function(e){if(shut)shut(e); fig.scrollIntoView({block:'start'});};}
 clWire(k,function(){clPress(k);});}
/* THE CARD'S PRESSES, BOUND ONCE FOR EITHER PAGE, 6 December (ca-23). The
   station card is the same card on the Compass and on the Achievements page
   (ui/achievements.js), so its presses are bound by one function and each
   page says how to draw the card again after a press lands. They were bound
   inside clPress, and a card opened from the other page would have redrawn
   the climb behind a surface that is not showing it. Every press still goes
   through the one writer it always did: clSeal, chalEnrolSave, ritChalMark,
   ritRecipeAdd. Choosing from either page lands one record. */
function clWire(k,again,root){
 /* root keeps the panel's presses and the station card's from taking each other's */
 var R=root||document;
 R.querySelectorAll('[data-clmk]').forEach(function(b){
  b.onclick=function(){var p=b.getAttribute('data-clmk').split(':');
   if(clSeal(p[0],p[1]))again();};});
 /* the challenge's presses (clChalHtml): a day through the one writer, and
    the four that say it was chosen */
 R.querySelectorAll('[data-clen]').forEach(function(b){
  b.onclick=function(){if(clEnrol(k,b.getAttribute('data-clen')))again();};});
 R.querySelectorAll('[data-cldo]').forEach(function(b){
  b.onclick=function(){if(ritChalMark('st:'+k))again();};});
 /* the recipes' presses (clRecipes): Add is the Path card's own writer, and
    a redraw after it is what turns the row to On your ritual */
 R.querySelectorAll('[data-clrc]').forEach(function(b){
  b.onclick=function(){if(ritRecipeAdd(b.getAttribute('data-clrc')))again();};});
 R.querySelectorAll('[data-clgo]').forEach(function(b){
  b.onclick=function(){if(typeof setTab==='function')setTab(TAB.RITUAL);};});}
/* THE CARD'S TITLE UNDER THE BACK BAR. The rail's "Back to the compass" row
   (.rd-top, ui/drills.js) is sticky at the top of whatever scrolls it, and
   the first cut scrolled the .cl-card itself to the top of that scroller,
   which is exactly where the bar sticks: every judge's screenshot of an open
   card had the teacher's name and its opening line behind it, at both
   widths. A card opened over a rail already scrolled did the same with no
   scroll of ours. So the card is brought to just under the bar, with the
   bar's height read off the bar and never typed, at the edge the bar
   actually sticks to: the scroller's padding edge on a wide screen, where the
   rail scrolls on its own, and the top of the window on a phone, where the
   rail is the bottom of the page and a card opened without this was drawn a
   few thousand pixels below the board with nothing on screen moving. */
/* the reading above the card settles a moment after the press and shortens the page, which left the title under
   the bar on a phone: so the card is brought to its place again once that has been drawn */
function clReveal(){
 clSeat();
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(function(){requestAnimationFrame(clSeat);});}
function clSeat(){
 var cc=document.querySelector('.cl-card'), top=document.querySelector('.rd-top');
 if(!cc||!top)return;
 var bar=Math.ceil(top.getBoundingClientRect().height)+8;
 cc.style.scrollMarginTop=bar+'px';
 var sc=cc.parentNode; while(sc&&sc!==document.body){
  var ov=getComputedStyle(sc).overflowY; if((ov==='auto'||ov==='scroll')&&sc.scrollHeight>sc.clientHeight)break;
  sc=sc.parentNode;}
 if(!sc||sc===document.body){cc.scrollIntoView({block:'start'}); return;}
 var cs=getComputedStyle(sc);
 var edge=sc.getBoundingClientRect().top+sc.clientTop+(parseFloat(cs.paddingTop)||0);
 sc.scrollTop+=cc.getBoundingClientRect().top-(edge+bar);}
function clList(a){return '<ul class="cl-ul">'+a.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ul>';}
/* more, when given, goes at the foot of a station's card: the Achievements
   page puts the evidence there (achWhyHtml, ui/achievements.js), so the
   card both pages open is one card and the evidence is not a second one */
function clCard(k,more){
 var V=clView(), hi=V.hi, D=V.done;
 var H=function(ic,h,sub){return '<div class="cl-hd">'+(ic?'<span class="cl-hic"><svg viewBox="0 0 24 24"><path d="'+ic+'"/></svg></span>':'')
  +'<div><div class="sh-h plain">'+esc(h)+'</div>'+(sub?'<div class="cl-sub">'+sub+'</div>':'')+'</div></div>';};
 if(k==='descent'){
  return '<div class="cl-card">'+H(CL_FIRE,'Decoherence','The descent, under coherence '+CQ_SWING_LO+'. A mirror, not a level. This is where each behaviour ends up when nothing turns it round.')
   +DESCENT.map(function(d){return '<div class="cl-dsc"><b>'+esc(d.nm)+'</b><p>'+esc(d.d)+'</p></div>';}).join('')
   +'<p class="cl-ref">'+esc(DESCENT_REFER)+'</p></div>';}
 if(k==='src')return '<div class="cl-card">'+H(CL_CLOUD,'Coherence','100, the top of the climb. Where every road on this board ends.')+'</div>';
 if(k.indexOf('seat:')===0||k.indexOf('badge:')===0){
  var b=k.split(':')[1], bd=compassBandOf(b), T=clStations().filter(function(t){return t.b===b;})[0];
  return '<div class="cl-card">'+H('',b+(k.indexOf('badge:')===0?' seal':''),'Opens at coherence '+Math.round(bd.lo)+'. '
   +(k.indexOf('badge:')===0?'The seal closes when every teacher on this turn is sealed: a release made, a ritual done, the laws affirmed.':'One turn of the path round the pyramid.'))
   +'<div class="cl-sec">On this turn</div>'+clList(T.row.map(function(s){return (s.t==='tch'?s.nm+', opens at '+s.at:s.nm+', a law');}))
   +clRecipes(T.row.filter(function(s){return s.t==='tch';}).map(function(s){return s.k;}))+'</div>';}
 if(k.indexOf('law:')===0){
  var nm=k.slice(4), s=null; SI.forEach(function(x){if(x.nm===nm)s=x;});
  var tp=compassPoleOf(LAW_TEACHER[nm]);
  return '<div class="cl-card">'+H(s.ic,nm,'A law at the '+esc(s.b)+'. Opens with the turn, at coherence '+Math.round(compassBandOf(s.b).lo)+'.')
   +'<p class="cl-p">Affirmed at its teacher, <b>'+esc(climbNameOf(LAW_TEACHER[nm]))+'</b>. Affirming every law of a teacher closes one third of that teacher\'s seal.</p>'
   +clRecipes([LAW_TEACHER[nm]])+'</div>';}
 var p=compassPoleOf(k), R=recipeOf(k)||{}, at=POLE_UNLOCK[k], open=V.cq!==null&&hi>=at, d=D[k]||{};
 var laws=compassLawsOf(k);
 var mk=function(part,lab){return d[part]?'<span class="cl-got">'+lab+' done</span>'
  :'<button type="button" class="btn cl-mk" data-clmk="'+k+':'+part+'"'+(open?'':' disabled')+'>'+lab+'</button>';};
 var lw=climbLawOf(k);
 return '<div class="cl-card">'+H(p.ic||icOf(p.up),climbNameOf(k),(open?'Open':'Opens at coherence '+at)+'. '
  +(lw?'Law '+lw.c.slice(1)+' of the Laws of Integrity, '+esc(p.up)+' on the climb. ':'')+'Its opposite is '+esc(p.dn)+'.')
  +(R.line?'<p class="cl-line">'+esc(R.line)+'</p>':'')
  +'<div class="cl-sec">What runs now, to release</div>'+clList(R.release||[])
  +'<div class="cl-sec">What to install</div>'+clList(R.install||[])
  +(laws.length?'<div class="cl-sec">Laws to affirm</div>'+clList(laws):'')
  +'<div class="cl-sec">The seal, three parts</div><div class="cl-mks">'+mk('rel','Release')+mk('rit','Ritual')+(laws.length?mk('aff','Affirm'):mk('aff','Hold it'))+'</div>'
  +'<p class="cl-note">You mark each part once it is done. A mark is kept and never taken back.</p>'
  +clChalHtml(k,open)
  +clRecipes([k])+(more||'')+'</div>';}
/* ============================================================
   THE STATION AS A CHALLENGE, 6 December (ca-13). A station's days are a
   challenge row like any other (ch:st:<key>, ca-02), so this section is the
   Ritual tile's rings and its one writer, ritChalMark, with the presses that
   say a person chose it: take it on, pause, resume. A level closes itself when its days are done, so there is no press to close one. Nothing here
   enrols on its own; only these presses call achEnrol. The presses open
   with the station, the seal's own gate, and a worked example shows the
   rings and no press, the recipes' posture.
   ============================================================ */
function clChalHtml(k,open){
 if(typeof achEnrolOf!=='function'||typeof ritLevelHtml!=='function')return '';
 /* WHAT WAS TAKEN ON IS READ OFF THE ONE PROJECTION, 6 December (ca-23):
    achievementsRead, through achOne (ui/achievements.js), the read the
    Achievements page draws its icon from, so the card and the icon cannot
    disagree about whether a station was chosen. achEnrolOf stays the
    fallback for a build without the page. */
 var id='ch:st:'+k, one=(typeof achOne==='function')?achOne(id):null, e=one?null:achEnrolOf(CURP,id);
 var st=one?one.taken:(e?e.st:null), b=compassClimbSeat(k);
 var row=(typeof chalRows==='function')?chalRows(CURP).filter(function(x){return x.id===id;})[0]:null;
 var today=(typeof ritToday0==='function')?ritToday0():null, did=!!(row&&row.did.indexOf(today)>=0);
 var dis=open?'':' disabled';
 /* THE RINGS' LOOK IS THE RITUAL PAGE'S (ritWeekCss, ui/ritweek.js), put
    in the document only when that page first draws, so on a Compass opened
    first the rings had no size and drew as an empty gap under this heading,
    measured on the first screenshot of this section. Idempotent. */
 if(typeof ritWeekCss==='function')ritWeekCss();
 var bt=function(act,lab){return '<button type="button" class="btn cl-mk" data-clen="'+act+'"'+dis+'>'+lab+'</button>';};
 var acts='';
 if(typeof ritOwn==='function'&&ritOwn()){
  if(st==='on')acts='<button type="button" class="btn pri cl-mk" data-cldo="1" aria-pressed="'+(did?'true':'false')+'"'+dis+'>'+(did?'Done today':'Mark today done')+'</button>'
   +bt('pause','Pause');
  else if(st==='paused')acts=bt('resume','Resume');
  else acts=bt('enrol','Take it on');}
 /* AFTER THE FIFTH LEVEL, ONE RECIPE TO KEEP IT (ca-16, achMaintenance).
    The same press as the recipe rows below, ritRecipeAdd through data-clrc,
    and On your ritual once it is on the week. Not pressing is declining,
    and declining writes nothing. */
 var mt=(typeof achMaintenance==='function')?achMaintenance(CURP,id):null, keep='';
 if(mt&&typeof ritOwn==='function'&&ritOwn()&&typeof recipeRitual==='function'){
  var f=recipeRitual(mt);
  if(f){var s=recipeSteps(f.ritual,ritFor(compute()).tier), on=s.steps.length?ritTcxActive(s.steps,today):null;
   keep=on?'<button type="button" class="btn cl-mk" data-clgo="rit" aria-label="'+esc(f.ritual.nm)+' is on your ritual. Open the Ritual page">On your ritual</button>'
    :s.steps.length?'<button type="button" class="btn pri cl-mk" data-clrc="'+esc(mt)+'" aria-label="Keep it going: add '+esc(f.ritual.nm)+' to your ritual">Keep it going</button>':'';}}
 return '<div class="cl-sec">The challenge</div>'
  +'<div class="cl-mks">'+ritLevelHtml('st:'+k,seatCol(b))+'</div>'
  +(acts||keep?'<div class="cl-mks">'+keep+acts+'</div>':'');}
/* ONE PRESS ON THE CHALLENGE, onto the record. The clSeal posture. */
var CL_ENROL_SAID={enrol:'Taken on.', pause:'Paused. Every day you did is kept.',
 resume:'Resumed.', complete:'Completed. Every level you reached stays.'};
function clEnrol(k,act){return chalEnrolSave('ch:st:'+k,act);}
/* any challenge, by its id on the record: the station card above and the
   Achievements page's own card (ui/achievements.js) both write through
   this, so a challenge has one writer for what was taken on */
function chalEnrolSave(id,act){
 if(typeof ritOwn==='function'&&!ritOwn()){status(ritWhose()+' is a worked example, so nothing was saved to it.','fail'); return false;}
 var was=CURP.achieve, r=achEnrol(CURP,id,act,Date.now());
 if(!r.ok){status('Nothing changed: '+r.err+'.','fail'); return false;}
 CURP.achieve=r.achieve;
 if(!pSave()){if(was===undefined)delete CURP.achieve; else CURP.achieve=was;
  status('Not saved. Your browser refused the write. Nothing changed.','fail'); return false;}
 status(CL_ENROL_SAID[act]); return true;}
/* ============================================================
   THE RECIPES UNDER THE CARD, 21 November, his words on the climb as
   shipped at 7d26b672: "On the right hand side is our insight panel for
   whatever challenge I choose to take. And then underneath that are all the
   recipes that get added to my ritual." A teacher's card listed its starter
   rituals as a line of text each, with nothing to press, so the one thing
   the card was for, putting the work on the person's week, sent them to
   another page to do it.

   NOTHING HERE IS NEW DATA AND NOTHING HERE IS A NEW WRITER. The rows are
   recipeOf's own rituals (engine/data/teachers_recipes.js), the table the
   Path seat's pole card already reads, and Add is ritRecipeAdd (ui/
   ritual.js), the same press as that card's "Add to my ritual": the same
   pacing, the same week, the same refusals through status(). A law shows
   its teacher's recipes, by LAW_TEACHER; a seat or its seal shows the
   recipes of every teacher on its turn; coherence and decoherence have no
   recipe in the data, so their cards have no list rather than an invented
   one.

   NOT ritBankCard. That card is one practice, and its Add writes one step
   (ritBankAdd, steps:[x.k]); a recipe is two or three steps that are one
   ritual, and drawing it as single practices would have split it into
   rituals nobody wrote. Nor is any row here a release: a recipe's release
   list is behaviours to stop, not a practice, and there is no release
   writer that takes a teacher. That is said in the report, not faked here.
   ============================================================ */
function clRecipes(ks){
 if(typeof recipeOf!=='function'||typeof ritRecipeAdd!=='function')return '';
 var seen={}, rows=[];
 ks.forEach(function(k){var R=recipeOf(k); if(!R||seen[R.k])return; seen[R.k]=1;
  R.rituals.forEach(function(x){rows.push({x:x, k:k});});});
 if(!rows.length)return '';
 var r=compute(), tier=ritFor(r).tier, today=ritToday0(), own=ritOwn(), many=ks.length>1;
 return '<div class="cl-sec cl-rch">Recipes</div><ul class="cl-rcl">'+rows.map(function(o){
   var s=recipeSteps(o.x,tier), act=s.steps.length?ritTcxActive(s.steps,today):null;
   var btn=!own?'':act
    ?'<button type="button" class="btn cl-rcb" data-clgo="rit" aria-label="'+esc(o.x.nm)+' is on your ritual. Open the Ritual page">On your ritual</button>'
    :s.steps.length?'<button type="button" class="btn pri cl-rcb" data-clrc="'+esc(o.x.id)+'" aria-label="Add '+esc(o.x.nm)+' to your ritual, each day for a week">Add to ritual</button>':'';
   return '<li class="cl-rc"><div class="cl-rct"><b>'+esc(o.x.nm)+'</b>'
    +'<span class="cl-rcm">'+(many?esc(climbNameOf(o.k))+', ':'')+(s.steps.length?ritMin(s.steps)+' min':'waits')+'</span>'
    +'<span class="cl-rcs">'+esc(ritTcxJoin(ritTcxNames(o.x.steps)))+'</span>'
    +(s.held.length?'<span class="cl-rcs">'+esc(ritTcxJoin(ritTcxNames(s.held)))+(s.held.length>1?' open':' opens')+' as the charge drops.</span>':'')
    +'</div>'+btn+'</li>';}).join('')+'</ul>'
  +(own?'<p class="cl-note">Add puts it on your week, each day for a week. The Ritual page changes the days.</p>'
   :'<p class="cl-note">'+esc(ritWhose())+' is a worked example, so nothing can be added to it.</p>');}
