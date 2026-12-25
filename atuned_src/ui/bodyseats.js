/* THE SEVEN SEATS ON THE BODY, owner approval 22 December, on the glow mock:
   "All right, the open close. This is good. Let's run with it. We'll make our
   tweaks to it later."

   One figure, the seven seats on its own spine, and the glow is the message.
   The state of a seat is its own pass (flSeats, the engine's reading) named by
   the same ladder the words use (BMFLOW), so the glow, the mark and the word
   can never disagree. Nothing here is set by hand. */

/* THE FIVE GLOWS. One look per state and nothing between.
   R reach, a strength, k edge (high is soft, low is hard), w ring width,
   l ring light, m how far the seat's colour is taken to grey, n how much of a
   neighbour's light it holds off, lift how far the core goes to white, sh the
   gap to the second ring (screen px). Units of R are the figure's own. */
var BMGLOW={
 open:    {R:8.4,a:.88,n:0,  k:2.1,w:2.6,l:1,  m:0,  lift:.20,sh:0},
 impaired:{R:6.1,a:.60,n:.62,k:1.6,w:2.1,l:.90,m:.06,lift:.06,sh:0},
 moderate:{R:4.4,a:.42,n:.84,k:1.1,w:1.7,l:.82,m:.16,lift:0,  sh:0},
 heavy:   {R:3.1,a:.30,n:.94,k:.7, w:1.4,l:.74,m:.28,lift:0,  sh:0},
 blocked: {R:0,  a:0,  n:.94,k:1,  w:1.4,l:.78,m:.36,lift:0,  sh:5.4}};
var BMGKEYS=['open','impaired','moderate','heavy','blocked'];
var BMGLOWK=.7;
var BMSEATR=1.82, BMCOLD=[128,146,164], BMHOTSEAT=null;
/* the step of a pass, as a key of the ladder */
function bmGlowKey(p){for(var i=0;i<BMFLOW.length;i++)if(p>=BMFLOW[i][0])return BMGKEYS[i];return 'blocked';}
function bmGlowOf(p){return BMGLOW[bmGlowKey(p)];}
function bmTone(c,p){return bmMix(c,BMCOLD,bmGlowOf(p).m);}
function bmMarkRad(){return BM.phone?7:8.2;}
/* the figure's own dark: the room's ground for this CQ with the body's fill
   over it, so a ring's centre is the colour of the body round it */
function bmNight(){
 var r=BM.r, cq=(!r||r.unread)?50:+r.CQ;
 return EnvFX.ground(cq).map(function(v){return Math.round(v*.15);}).join(',');}
/* in over one house breath and out over the next. Only an open seat takes it,
   and it stands still in Quiet and under reduced motion. */
var BMBREATH=null;
function bmBreath(p){
 if(p<BMFLOW[0][0]||bmCalm())return 0;
 if(BMBREATH===null)BMBREATH=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--t-breath'))||4.2;
 var u=(BM.t/BMBREATH)%2, t=u<1?u:2-u;
 return t*t*(3-2*t)*2-1;}
function bmHalo(g,x,y,p,c0){
 /* CHANGED 22 December, owner ruling: the glow is knocked back (BMGLOWK) so the nodes and channels read first */
 var q=bmGlowOf(p), b=bmBreath(p), R=q.R*(1+.05*b), A=BMGLOWK*Math.min(1,q.a*(1+.08*b)), c=bmTone(c0,p), i, t, G;
 /* its own night: a closing seat is not lit by the open one beside it */
 var N=bmNight();
 if(q.n){var D=Math.max(R*1.12,3.7);G=g.createRadialGradient(x,y,0,x,y,D);
  G.addColorStop(0,'rgba('+N+','+q.n+')');G.addColorStop(.6,'rgba('+N+','+(.9*q.n).toFixed(3)+')');G.addColorStop(1,'rgba('+N+',0)');
  g.beginPath();g.arc(x,y,D,0,BMTAU);g.fillStyle=G;g.fill();}
 if(!R)return;
 g.save();g.globalCompositeOperation='screen';G=g.createRadialGradient(x,y,0,x,y,R);
 for(i=0;i<=26;i++){t=i/26;G.addColorStop(t,bmRgba(bmMix(c,[255,255,255],q.lift*Math.pow(1-t,2)),A*Math.pow(1-t*t,q.k)));}
 g.beginPath();g.arc(x,y,R,0,BMTAU);g.fillStyle=G;g.fill();g.restore();}
/* a blocked seat's light has gone, and its ring is shut inside a second one */
function bmShut(p,on,px){var sh=on?bmGlowOf(p).sh:0;return sh?sh*(BM.phone?.85:1)*px:0;}
function bmSeatRing(g,x,y,p,c0,px,hot,on){
 var q=bmGlowOf(p), c=bmTone(c0,p), sh=bmShut(p,on,px), r=BMSEATR;
 g.beginPath();g.arc(x,y,r+sh,0,BMTAU);g.fillStyle='rgba('+bmNight()+',.92)';g.fill();
 g.beginPath();g.arc(x,y,r,0,BMTAU);g.strokeStyle=bmRgba(bmMix(c,[255,255,255],q.lift),q.l);g.lineWidth=q.w*px;g.stroke();
 if(sh){g.beginPath();g.arc(x,y,r+sh,0,BMTAU);g.strokeStyle=bmRgba(c,q.l);g.lineWidth=1.4*px;g.stroke();}
 if(hot){g.beginPath();g.arc(x,y,r+sh+4.5*px,0,BMTAU);g.strokeStyle='rgba(239,237,232,.9)';g.lineWidth=1.4*px;g.stroke();}}
/* how far below its centre a seat's ring and mark reach, world units */
function bmSeatFoot(p,px){return bmGlowKey(p)==='open'?BMSEATR+.35:BMSEATR+bmMarkRad()*1.62*px+.1;}
/* the hairline flow thread, seat to seat up the spine */
function bmThread(g,L,ox,px){
 g.save();g.lineCap='round';g.lineWidth=1.2*px;
 for(var i=1;i<L.length;i++){var a=L[i-1], b=L[i], y0=a.y+bmSeatFoot(a.pass,px), y1=b.y-BMSEATR-bmShut(b.pass,true,px)-.35;
  if(y1<=y0)continue;
  var G=g.createLinearGradient(0,y0,0,y1);
  G.addColorStop(0,bmRgba(bmTone(bmSeatC(a.b),a.pass),.62));G.addColorStop(1,bmRgba(bmTone(bmSeatC(b.b),b.pass),.62));
  g.beginPath();g.moveTo(ox,y0);g.lineTo(ox,y1);g.strokeStyle=G;g.stroke();}
 g.restore();}
/* THE STATE MARK, only where a seat is impaired: the app's own five shapes
   (NERVE5GLYPH, ui/component.js) at the foot of its ring, on the spine line */
var BMMARKP={};
function bmStateMark(g,x,y,p,px,c,rad){
 var k=bmGlowKey(p); if(k==='open')return;
 var R=rad||bmMarkRad(), f=R*px/NV5R;
 g.save();g.beginPath();g.arc(x,y,(R+1.7)*px,0,BMTAU);g.fillStyle='rgb('+bmNight()+')';g.fill();
 g.translate(x-12*f,y-12*f);g.scale(f,f);g.lineWidth=1.7*px/f;g.lineCap='round';g.lineJoin='round';
 g.strokeStyle=bmRgba(bmMix(c,[239,237,232],.62),1);g.stroke(BMMARKP[k]||(BMMARKP[k]=new Path2D(NERVE5GLYPH[k])));g.restore();}
/* the seats' own heights, read once a frame */
function bmSeatCol(){return BM.seatCol!==undefined?BM.seatCol:(BM.seatCol=bmFlowCol());}
/* THE GLOW, under every line and every circle (owner ruling 22 December) */
function bmDrawGlow(g){
 if(!BM.bar)return;
 BM.seatCol=undefined;
 if(!BM.ov.on.flow||!BM.r||BM.r.unread)return;
 var ox=50+bmVX(BM.face==='back'?1:0), L=bmSeatCol(); bmTf(g);
 if(L)L.slice().sort(function(a,b){return b.pass-a.pass;}).forEach(function(m){bmHalo(g,ox,m.y,m.pass,bmSeatC(m.b));});}
/* ---------- side by side, owner ruling 24 December ----------
   "the glow itself is blocking all the other elements... bring the left and right back... put that chakra bar back down
   the center column... Show the chakra locations by their front and back." The seven and their five glows live in the
   column; on each body there is only a faint tint at each height, and a hairline from each seat to its point on the
   Front and on the Back. */
var BMTINT=.18, BMTINTR=6.5;
/* the seat in focus: pointed at, or pressed. The key holds while its light goes, so the change runs both ways */
function bmFocusStep(dt){
 var k=bmTwin()?(BMHOTSEAT||(typeof PMPICK==='string'&&PMBANDS.some(function(b){return b.k===PMPICK;})?PMPICK:null)):null;
 if(k)BM.focK=k;
 var want=k?1:0, a=BM.focA||0, st=bmCalm()?1:dt/.22;   /* --m-panel */
 BM.focA=want>a?Math.min(1,a+st):Math.max(0,a-st);
 if(k!==BM.focDom&&BM.well){BM.focDom=k;BM.well.querySelectorAll('#bmseatp [data-bmseatp]').forEach(function(e){
  e.classList.toggle('dim',!!k&&e.getAttribute('data-bmseatp')!==k);});}}
/* how bright everything that is not the focused seat's stands */
function bmRest(){return 1-.65*(BM.focA||0);}
function bmDim(k){return k===BM.focK?1:bmRest();}
/* the faint tint inside one silhouette, the lowest layer */
function bmDrawTint(g,v){
 if(!BM.ov.on.flow||!BM.r||BM.r.unread)return;
 var L=bmSeatCol(), ox=50+bmVX(v); if(!L)return;
 bmTf(g);g.save();g.clip(BMG.body[v]);
 L.forEach(function(m){var a=BMTINT*bmGlowOf(m.pass).a*bmDim(m.k); if(!a)return;
  var c=bmTone(bmSeatC(m.b),m.pass), G=g.createRadialGradient(ox,m.y,0,ox,m.y,BMTINTR);
  G.addColorStop(0,bmRgba(c,a));G.addColorStop(.55,bmRgba(c,a*.45));G.addColorStop(1,bmRgba(c,0));
  g.beginPath();g.arc(ox,m.y,BMTINTR,0,BMTAU);g.fillStyle=G;g.fill();});
 g.restore();bmTf(g);}
/* a leader's draw-on, Root to Crown, once on entering: 40 ms apart, each over --m-open, ease out */
function bmDrawOn(n){if(bmCalm())return 1;var t=clamp(((BM.ent||0)-n*.04)/.28,0,1);return 1-Math.pow(1-t,3);}
/* CHANGED 24 December, owner ruling: "where's my center divider? Bring that thing back". Down the middle of the well,
   25 px clear of its head and foot; since the Body clean-up a pin line (bmDrawBar).
   And the seven are pills on it again, each with its load: "we need to see the percent load" */
/* one line in each: disc, name, load, all on the pill's centre line, the disc and the load the same 7 px in from its ends */
var BMPILLR=13, BMPILLH=40, BMPILLMR=6, BMPILLMX=29, BMPILLMY=9.5;
function bmPillW(){return Math.min(142,bmBarW()-6);}
/* a seat's load, whole percent off the reading (seatRows, engine/compute.js): what its addresses hold against the most
   they could. Null where there is no reading */
function bmSeatLoad(band){
 var r=BM.r, s=(r&&!r.unread&&r.seats)?r.seats.filter(function(x){return x.seat===band;})[0]:null;
 return s?pct('weight',s.weight*10):null;}
function bmPill(g,x,y,w){var h=BMPILLH/2;g.beginPath();g.arc(x+h,y,h,Math.PI/2,Math.PI*1.5);g.arc(x+w-h,y,h,-Math.PI/2,Math.PI/2);g.closePath();}
/* the column: the divider, each seat's glow, its pill, ring, load and mark, and the two leaders out to the figures */
function bmDrawBar(g){
 var d=BM.dpr, cx=BM.W/2;
 var page=function(){g.setTransform(d,0,0,d,0,0);};
 /* CHANGED 24 December, owner ruling, his words: "make that more of a pin line and more opaque, more solid". One device
    pixel, on the device grid, so it never blurs across two */
 g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(255,255,255,.52)';g.fillRect(Math.round(cx*d),Math.round(25*d),1,Math.round((BM.H-50)*d));
 if(!BM.r||BM.r.unread){bmDrawMers(g);return;}
 /* a figure opened into a region puts the pills down, as it always has; the divider stays */
 if(bmAimZoomed()){BM.pills={};bmDrawMers(g);return;}
 var L=bmSeatCol(); if(!L){bmDrawMers(g);return;}
 var Y=bmSeatYs(), z=BMPILLR/BMSEATR, px=1/z, hz=bmFitCam(0).z*.72, half=bmBarW()/2, flow=!!BM.ov.on.flow;
 var w=bmPillW(), x0=cx-w/2, dx=x0+BMPILLH/2;
 var seat=function(m,s){g.setTransform(d*s,0,0,d*s,d*dx,d*Y[m.k].at);};
 /* where each pill is drawn, page pixels of the well */
 BM.pills={};
 if(flow)L.slice().sort(function(a,b){return b.pass-a.pass;}).forEach(function(m){
  seat(m,hz);g.globalAlpha=bmDim(m.k);bmHalo(g,0,0,m.pass,bmSeatC(m.b));});
 g.globalAlpha=1;
 /* the meridians: over the glow, which stays the lowest layer (22 December), and under every line and mark */
 bmDrawMers(g);
 L.forEach(function(m,i){
  var q=Y[m.k], on=bmDrawOn(L.length-1-i), c=bmMix(bmSeatC(m.b),[255,255,255],.18), own=BM.focK===m.k?BM.focA||0:0;
  var a=(.44+.54*own)*bmDim(m.k);
  [0,1].forEach(function(v){
   var P=BM.pan[v], dir=v?1:-1; if(bmPZoomed(P)||on<=0)return;
   var at=bmW2S(50+bmVX(v),PMYP[m.k],v), pts=[[cx+dir*w/2,q.at],[cx+dir*half,at[1]],[at[0]-dir*3.5,at[1]]];
   var len=Math.hypot(pts[1][0]-pts[0][0],pts[1][1]-pts[0][1])+Math.abs(pts[2][0]-pts[1][0]);
   page();g.beginPath();g.moveTo(pts[0][0],pts[0][1]);g.lineTo(pts[1][0],pts[1][1]);g.lineTo(pts[2][0],pts[2][1]);
   g.setLineDash([len*on,len+1]);g.strokeStyle=bmRgba(c,a);g.lineWidth=1+.6*own;g.stroke();g.setLineDash([]);});
  var hot=BMHOTSEAT===m.k||PMPICK===m.k;
  BM.pills[m.k]={x:x0,y:q.at-BMPILLH/2,w:w,h:BMPILLH};
  page();g.globalAlpha=bmDim(m.k);bmPill(g,x0,q.at,w);g.fillStyle='rgba(11,13,18,.9)';g.fill();
  /* pointed at or held, the pill's own edge says so: a ring round the disc would cross it */
  g.strokeStyle=hot?'rgba(239,237,232,.9)':bmRgba(c,.45+.5*own);g.lineWidth=hot?1.4:1;g.stroke();
  /* the disc: the ring, its shut ring and state mark, as they read on the body. With Flow off, one even look */
  var p=flow?m.pass:.55;
  seat(m,z);
  bmSeatRing(g,0,0,p,bmSeatC(m.b),px,false,flow);
  /* the load as a bright arc over the state ring, clockwise from the top */
  var load=bmSeatLoad(m.b);
  if(load>0){g.beginPath();g.arc(0,0,BMSEATR,-Math.PI/2,-Math.PI/2+BMTAU*load/100);
   g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.78),1);g.lineWidth=3.2*px;g.lineCap='butt';g.stroke();}
  var sb=PMBANDS.filter(function(x){return x.b===m.b;})[0], sf=sb?sonifyPulse('chakra:'+sb.k):0;
  if(sf>0){g.beginPath();g.arc(0,0,BMSEATR+3*px,0,BMTAU);g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.6),.65*sf);g.lineWidth=2*px;g.stroke();}
  g.globalAlpha=1;});
 /* a closed seat's state mark is a badge on the lower right of its disc, inside its own pill, so pills never collide on a
    short window */
 if(flow)L.forEach(function(m){page();g.globalAlpha=bmDim(m.k);
  bmStateMark(g,x0+BMPILLMX,Y[m.k].at+BMPILLMY,m.pass,1,bmTone(bmSeatC(m.b),m.pass),BMPILLMR);});
 g.globalAlpha=1;page();}
/* each seat's point on one figure, at the end of its leader: a small open marker over the channels and under the nodes.
   One each for Crown and Root too: the top of the head and the base of the spine */
function bmDrawPoints(g,v){
 if(!BM.r||BM.r.unread||bmPZoomed(BM.pan[v]))return;
 var L=bmSeatCol(); if(!L)return;
 g.setTransform(BM.dpr,0,0,BM.dpr,0,0);
 L.forEach(function(m,i){
  if(bmDrawOn(L.length-1-i)<.999)return;
  var own=BM.focK===m.k?BM.focA||0:0, at=bmW2S(50+bmVX(v),PMYP[m.k],v);
  g.beginPath();g.arc(at[0],at[1],2.9+.9*own,0,BMTAU);g.fillStyle='rgba(8,10,14,.85)';g.globalAlpha=bmDim(m.k);g.fill();
  g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.22),1);g.lineWidth=1.5;g.stroke();g.globalAlpha=1;});
 bmTf(g);}
/* CHANGED 24 December, owner ruling, his words: "how do we show where it's impaired along that chain? ... that's going to
   be representative of the crown down to the root". Each stretch of the three channels shows the centre it passes through,
   off the one number that centre's chip prints (bmSeatLoad: what its addresses hold, percent of the most they could).
     load 5 or under     whole: full strength, full width
     over 5, under 50    fades evenly to .55 strength and six tenths width
     50 and over         choked: .32 strength falling to .24 at 100, .4 width, and a gate mark at the crossing
     no reading          one even look, .6 strength and .8 width, no gate
   Between two centres the look runs from one to the other. There is no reading per side, so ida and pingala read the same
   number. How far the Kundalini has risen is not lit here: the app does not carry engine/rise.js (atuned_src/BUILD.sh) */
var BMCHOKE=50;
function bmChanLook(load){
 if(load==null)return {a:.6,w:.8,gate:false};
 if(load>=BMCHOKE)return {a:.32-.08*clamp((load-BMCHOKE)/(100-BMCHOKE),0,1),w:.4,gate:true};
 var u=clamp((load-5)/(BMCHOKE-5),0,1);
 return {a:1-.45*u,w:1-.4*u,gate:false};}
/* the seven looks, crown first (L is sorted down the figure) */
function bmChan(L){return L.map(function(m){var q=bmChanLook(bmSeatLoad(m.b));return {y:m.y,b:m.b,a:q.a,w:q.w,gate:q.gate};});}
/* the look at one height: a centre holds its own for a little way either side of it */
function bmChanAt(C,y){
 var i=1; while(i<C.length-1&&C[i].y<y)i++;
 var p=C[i-1], q=C[i], t=clamp(((y-p.y)/(q.y-p.y)-.15)/.7,0,1); t=t*t*(3-2*t);
 return {a:p.a+(q.a-p.a)*t,w:p.w+(q.w-p.w)*t};}
/* one line of the chain, filled as a ribbon so that it can thin: width is screen px where whole */
function bmRibbon(g,P,C,width,col,alpha){
 var px=1/BM.pa.cam.z, n=P.length, L=[], R=[], lo=1e9, hi=-1e9, i;
 for(i=0;i<n;i++){var a=P[Math.max(0,i-1)], b=P[Math.min(n-1,i+1)], dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy)||1,
   h=width*px*bmChanAt(C,P[i][1]).w/2;
  L.push([P[i][0]-dy/d*h,P[i][1]+dx/d*h]);R.push([P[i][0]+dy/d*h,P[i][1]-dx/d*h]);
  lo=Math.min(lo,P[i][1]);hi=Math.max(hi,P[i][1]);}
 if(hi-lo<.01)return;
 var G=g.createLinearGradient(0,lo,0,hi);
 for(i=0;i<=40;i++){var y=lo+(hi-lo)*i/40; G.addColorStop(i/40,bmRgba(typeof col==='function'?col(y):col,alpha*bmChanAt(C,y).a));}
 g.beginPath();L.concat(R.reverse()).forEach(function(q,k){g[k?'lineTo':'moveTo'](q[0],q[1]);});g.closePath();g.fillStyle=G;g.fill();}
/* the centre channel, sushumna: Root centre to Crown centre, each stretch in its centre's colour */
function bmDrawSpine(g,L,ox){
 var C=bmChan(L), top=PMYP.crown, bot=PMYP.root, P=[], i;
 for(i=0;i<=90;i++)P.push([ox,top+(bot-top)*i/90]);
 var hue=function(y){var k=1; while(k<L.length-1&&L[k].y<y)k++;
  var p=L[k-1], q=L[k]; return bmMix(bmMix(bmSeatC(p.b),bmSeatC(q.b),clamp((y-p.y)/(q.y-p.y),0,1)),[255,255,255],.3);};
 bmRibbon(g,P,C,6.4,[6,8,12],.9);
 bmRibbon(g,P,C,10,hue,.22);
 bmRibbon(g,P,C,3.4,hue,1);}
/* the gate: where a centre is choked, two marks close in on the channel from each side. No words and no number: the chip
   on the same height carries it */
function bmDrawGates(g,L,ox){
 var px=1/BM.pa.cam.z;
 g.save();g.lineCap='round';g.lineJoin='round';
 bmChan(L).forEach(function(m){if(!m.gate)return;
  [-1,1].forEach(function(s){
   g.beginPath();g.moveTo(ox+s*14*px,m.y-6*px);g.lineTo(ox+s*8*px,m.y);g.lineTo(ox+s*14*px,m.y+6*px);
   g.strokeStyle='rgba(6,8,12,.95)';g.lineWidth=5*px;g.stroke();
   g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.55),1);g.lineWidth=2.2*px;g.stroke();});});
 g.restore();}
/* the lines under the nodes: the channel up the spine and the nadis. The meridians are drawn before these (bmDrawMers) */
function bmDrawFlow(g,vs){
 if(!BM.bar)return;
 var twin=bmTwin(), v=twin?vs[0]:(BM.face==='back'?1:0), ox=50+bmVX(v), px=1/BM.pa.cam.z;
 bmTf(g);
 var L=BM.r&&!BM.r.unread&&bmSeatCol();
 if(twin){
  /* CHANGED 24 December, owner ruling: the channels are the Back's. The Front keeps the centre line, faint */
  if(L&&(BM.ov.on.flow||BM.ov.on.nadi)){
   if(v)bmDrawSpine(g,L,ox);
   else{g.beginPath();g.moveTo(ox,PMYP.crown);g.lineTo(ox,PMYP.root);g.strokeStyle='rgba(222,232,244,.2)';g.lineWidth=1.1*px;g.stroke();}}
  if(v&&BM.ov.on.nadi)bmDrawNadi(g,v);
  if(v&&L&&(BM.ov.on.flow||BM.ov.on.nadi))bmDrawGates(g,L,ox);}
 else{if(BM.ov.on.flow&&L)bmThread(g,L,ox,px);
  if(BM.ov.on.nadi){bmDrawNadi(g,v);if(L)bmDrawGates(g,L,ox);}}
 bmTf(g);}
/* OVER the lines and the addresses, so no line crosses a seat's mark: on one figure, the seven rings and, where
   impaired, their marks. Side by side they are in the column (bmDrawBar) */
function bmDrawSeats(g){
 if(!BM.bar||bmTwin()||!BM.r||BM.r.unread)return;
 var L=bmSeatCol(); if(!L)return;
 var ox=50+bmVX(BM.face==='back'?1:0), px=1/BM.pa.cam.z, flow=!!BM.ov.on.flow;
 bmTf(g);
 L.forEach(function(m){
  /* with Flow off the rings stay, at one even look that says nothing */
  var p=flow?m.pass:.55;
  bmSeatRing(g,ox,m.y,p,bmSeatC(m.b),px,BMHOTSEAT===m.k||PMPICK===m.k,flow);
  var sb=PMBANDS.filter(function(b){return b.b===m.b;})[0], sf=sb?sonifyPulse('chakra:'+sb.k):0;
  if(sf>0){g.beginPath();g.arc(ox,m.y,BMSEATR+3*px,0,BMTAU);g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.6),.65*sf);g.lineWidth=2*px;g.stroke();}});
 if(flow)L.forEach(function(m){bmStateMark(g,ox,m.y+BMSEATR+bmMarkRad()*.56*px,m.pass,px,bmTone(bmSeatC(m.b),m.pass));});}
/* the skull's own line stops at the crown's ring, and at the root's mark,
   instead of running through them */
function bmCrownMask(){
 var P=BM.pan[0]; if(!P.vec||!BM.bar)return;
 /* side by side there is no ring on the skull for its line to stop at */
 var L=(!bmTwin()&&BM.r&&!BM.r.unread)?bmFlowCol():null, rt=L&&L.filter(function(m){return m.b==='Root';})[0];
 var mark=rt&&BM.ov.on.flow&&bmGlowKey(rt.pass)!=='open', z=P.cam.z;
 var key=[BM.face,bmTwin()?1:0,L?1:0,mark?rt.pass.toFixed(2):'',z.toFixed(2)].join('|');
 if(P.vec._mk===key)return; P.vec._mk=key;
 var ox=BM.face==='back'?BMOX:0, old=P.sv.querySelector('mask'); if(old)old.remove();
 if(!L){P.vec.parentNode.removeAttribute('mask');return;}
 P.sv.insertAdjacentHTML('afterbegin','<mask id="bmcrown" maskUnits="userSpaceOnUse" x="'+(ox-10)+'" y="-10" width="120" height="120">'
  +'<rect x="'+(ox-10)+'" y="-10" width="120" height="120" fill="#fff"/>'
  +'<circle cx="'+(50+ox)+'" cy="'+PMYP.crown+'" r="2.35" fill="#000"/>'
  +(mark?'<circle cx="'+(50+ox)+'" cy="'+(rt.y+BMSEATR+bmMarkRad()*.56/z).toFixed(2)+'" r="'+((bmMarkRad()+2.6)/z).toFixed(2)+'" fill="#000"/>':'')
  +'</mask>');
 P.vec.parentNode.setAttribute('mask','url(#bmcrown)');}

/* ---------- the nadis, off the seats' own heights ---------- */
/* Ida leaves the base on the person's left and pingala on the right. They
   cross on sacral, solar, heart and throat, meet at the third eye and end at
   the nostrils. An old yogic map, not anatomy. */
/* CHANGED 22 December, owner ruling: the channels were "just barely visible", so both strands are at full colour */
var BMIDA=[46,190,255], BMPIN=[255,128,40], BMSUS=[255,255,255];
function bmDrawNadi(g,v){
 var L=bmSeatCol(); if(!L||L.length<7)return;
 var back=!!v, px=1/BM.pa.cam.z, ox=50+bmVX(back?1:0), Y=L.map(function(m){return m.y;}).reverse();
 /* front view: the person's left is the right of the picture */
 var sgn=back?-1:1, amp=[2.6,2.8,3.9,3.9,2.7], nose=12.6;
 var strand=function(s){var P=[],i,t;
  for(i=0;i<5;i++){var y0=Y[i], y1=Y[i+1], d=(i%2?-1:1)*s;
   for(t=0;t<=1.0001;t+=.05){var dd=i===0?Math.sin(Math.PI*(.18+.82*t)):Math.sin(Math.PI*t);P.push([ox+d*amp[i]*dd,y0+(y1-y0)*t]);}}
  for(t=.1;t<=1.001;t+=.1)P.push([ox+s*(1.05*Math.sin(t*Math.PI*.62)),Y[5]+(nose-Y[5])*t]);
  return P;};
 var A=strand(sgn), B=strand(-sgn);
 /* sushumna, only with Flow off: with Flow on the thread up the spine is that line (bmThread) */
 if(!BM.ov.on.flow&&!bmTwin())bmDrawSpine(g,L,ox);
 var C=bmChan(L);
 /* each crossing is woven: over, then under */
 var n=21, draw=function(P,c,a,b){
  var S=P.slice(a,b+1), k=BM.phone;
  bmRibbon(g,S,C,k?5:6.4,[6,8,12],.9);
  bmRibbon(g,S,C,7,c,.28);
  bmRibbon(g,S,C,k?2.2:3,c,1);};
 var last=A.length-1, cut=function(i){return i<=0?0:Math.min(last,i*n-n/2|0);};
 for(var i=0;i<5;i++){var a=cut(i), b=i===4?last:cut(i+1);
  if(i%2){draw(A,BMIDA,a,b);draw(B,BMPIN,a,b);}else{draw(B,BMPIN,a,b);draw(A,BMIDA,a,b);}}}

/* ---------- the meridians ---------- */
/* Drawn by hand: the trunk lines at the standard's own widths (nipple to
   midline is four body inches) and the limb lines as shares of the limb the
   outline gives. An old map of Chinese medicine, not anatomy. */
var BMCUN=1.42, BMRUNS={}, BMMERP={};
function bmRuns(v,y){
 var key=v+':'+y.toFixed(1); if(BMRUNS[key])return BMRUNS[key];
 var R=[], s=null;
 for(var x=24;x<=50.01;x+=.2){var i=bmIn(BMG,v,x,y); if(i&&s==null)s=x; if(!i&&s!=null){R.push([s,x]);s=null;}}
 if(s!=null)R.push([s,50]);
 return (BMRUNS[key]=R);}
function bmArmX(v,y,t){
 var R=bmRuns(v,y); if(!R.length)return null;
 var a=R[0][0], b=R[0][1];
 if(y>=48){var h=R.filter(function(r){return r[1]<41&&r[0]<39;}); if(!h.length)return null; a=h[0][0];b=h[h.length-1][1];}
 else if(b>44||y<30)b=Math.min(b,a+6.3);
 return a+(b-a)*t;}
function bmLegX(v,y,t){var R=bmRuns(v,y), r=R[R.length-1]; return r?r[0]+(Math.min(r[1],50)-r[0])*t:null;}
function bmSideX(v,y,t){var R=bmRuns(v,y), r=R[R.length-1]; return r?r[0]+(50-r[0])*t:null;}
/* each: trunk points [units from the midline in cun, y], then limb runs
   {l:'arm'|'leg'|'side', t:[[y,share]..]} */
var BMMER=[[
 [{p:[[6,24.4],[6.6,24.2]]},{l:'arm',t:[[27,.42],[36,.34],[48,.26],[54,.12]]}],
 [{p:[[5,29.6],[6.2,27.6],[7.6,27.2]]},{l:'arm',t:[[29,.62],[36,.54],[48,.50],[58.5,.56]]}],
 [{l:'arm',t:[[28.6,.92],[36,.76],[48,.76],[57,.90]]}],
 [{p:[[1.15,8.8],[1.5,12.2],[2.0,13.8],[1.5,16.6],[1.2,18.6],[4,20.6],[4,31.5],[2,34.2],[2,49.4],[3.2,52.4]]},{l:'leg',t:[[57,.42],[66,.36],[71,.30],[79,.36],[88,.44],[95.5,.40]]}],
 [{p:[[6,24.6],[6,32.8],[4,37.6],[4,46.6],[3.4,50.4]]},{l:'leg',t:[[57,.72],[66,.78],[71,.80],[79,.76],[88,.74],[94.6,.70]]}],
 [{p:[[4,32.4],[5.2,38.4],[2.6,45.6],[1.0,51.6]]},{l:'leg',t:[[57,.86],[66,.88],[71,.90],[79,.88],[88,.84],[94.8,.60]]}],
 [{p:[[2,21.6],[2,32.4],[.5,35.2],[.5,50.6],[.6,53.0]]},{l:'leg',t:[[57.6,.96],[66,.96],[71,.97],[79,.97],[87,.94]]}]
],[
 [{p:[[3,18.2],[6,20.6]]},{l:'arm',t:[[23.6,.22],[30,.16],[36,.14],[48,.22],[54,.20]]}],
 [{p:[[2.6,11.4],[2.6,15.4],[4,20.4],[7,22.0]]},{l:'arm',t:[[25,.42],[36,.46],[48,.50],[58,.54]]}],
 [{p:[[2.2,17.4],[3.4,22.4],[6.4,25.0],[5.2,28.6]]},{l:'arm',t:[[28.8,.90],[36,.80],[48,.80],[57,.90]]}],
 [{p:[[1.1,4.4],[1.3,14.2],[1.5,18.8],[1.5,48.6],[2.4,54.6]]},{l:'leg',t:[[58,.52],[71,.50],[79,.52],[88,.22],[96,.16]]}],
 [{p:[[1.5,18.8],[3,22.4],[3,48.4],[3.4,54.4]]},{l:'leg',t:[[58,.50],[71,.50]]}],
 [{p:[[2.6,9.2],[2.4,15.2],[4.6,20.2]]},{l:'side',t:[[31,.05],[39,.07],[46,.05],[53,.08]]},{l:'leg',t:[[57,.10],[71,.10],[79,.12],[88,.14],[95,.24]]}]
]];
function bmMerPts(v){
 if(BMMERP[v])return BMMERP[v];
 return (BMMERP[v]=BMMER[v].map(function(M){var P=[];
  M.forEach(function(s){
   if(s.p)s.p.forEach(function(q){P.push([50-q[0]*BMCUN,q[1]]);});
   else s.t.forEach(function(q){var x=(s.l==='arm'?bmArmX:s.l==='leg'?bmLegX:bmSideX)(v,q[0],q[1]);if(x!=null)P.push([x,q[0]]);});});
  return P;}));}
function bmSmooth(g,P){
 g.beginPath();g.moveTo(P[0][0],P[0][1]);
 for(var i=0;i<P.length-1;i++){var a=P[Math.max(0,i-1)], b=P[i], c=P[i+1], d=P[Math.min(P.length-1,i+2)], t=1/6;
  g.bezierCurveTo(b[0]+(c[0]-a[0])*t,b[1]+(c[1]-a[1])*t,c[0]-(d[0]-b[0])*t,c[1]-(d[1]-b[1])*t,c[0],c[1]);}}
/* CHANGED 24 December, owner ruling, his words: the meridian lines "are breaking the silhouette of the body... visually
   they're messy". A reference map and nothing more: one hairline, clipped to the body outline, no halo and no end dots,
   drawn before every other layer and quieter than every other line */
function bmDrawMer(g,v){
 var px=1/BM.pa.cam.z;
 g.save();g.clip(BMG.body[v]);g.lineCap='round';
 bmMerPts(v).forEach(function(m){[0,1].forEach(function(s){
  var P=m.map(function(q){return [(s?100-q[0]:q[0])+bmVX(v),q[1]];});
  bmSmooth(g,P);g.strokeStyle='rgba(150,196,175,.3)';g.lineWidth=.9*px;g.stroke();});});
 g.restore();}
function bmDrawMers(g){
 if(!BM.bar||!BM.ov.on.mer)return;
 var twin=bmTwin();
 for(var i=0,n=bmPanN();i<n;i++){var P=bmAct(i);
  g.setTransform(1,0,0,1,0,0);g.save();bmClip(g,P);bmTf(g);g.globalAlpha=bmRest();
  bmDrawMer(g,twin?bmPanViews(i)[0]:(BM.face==='back'?1:0));
  g.restore();}}
