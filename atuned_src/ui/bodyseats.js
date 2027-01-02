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
 BM.moves=true;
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
/* the hairline flow thread, seat to seat up the spine */
/* THE STATE MARK, only where a seat is impaired: the app's own five shapes
   (NERVE5GLYPH, ui/component.js) at the foot of its ring, on the spine line.
   It reads the seat's LOAD, 31 December, the same figure and table as the
   seat's word, so one seat never wears two states. Where the pill beside two
   figures draws the mark itself (.bm-spd, ui/map.js), the canvas draws none */
var BMMARKP={};
function bmMarkKey(band){var l=bmSeatLoad(band);return l==null?'open':nerve5Of(l/10).k;}
function bmStateMark(g,x,y,k,px,c,rad){
 if(k==='open')return;
 var R=rad||bmMarkRad(), f=R*px/NV5R;
 g.save();g.beginPath();g.arc(x,y,(R+1.7)*px,0,BMTAU);g.fillStyle='rgb('+bmNight()+')';g.fill();
 g.translate(x-12*f,y-12*f);g.scale(f,f);
 g.fillStyle=bmRgba(bmMix(c,[239,237,232],.62),1);g.fill(BMMARKP[k]||(BMMARKP[k]=new Path2D(NERVE5GLYPH[k])));g.restore();}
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
 var k=(bmTwin()||bmSide())?(BMHOTSEAT||(typeof PMPICK==='string'&&PMBANDS.some(function(b){return b.k===PMPICK;})?PMPICK:null)):null;
 if(k)BM.focK=k;
 var want=k?1:0, a=BM.focA||0, st=bmCalm()?1:dt/.22;   /* --m-panel */
 BM.focA=want>a?Math.min(1,a+st):Math.max(0,a-st);
 if(BM.focA!==want)BM.moves=true;
 if(k!==BM.focDom&&BM.well){BM.focDom=k;BM.well.querySelectorAll('#bmseatp [data-bmseatp]').forEach(function(e){
  e.classList.toggle('dim',!!k&&e.getAttribute('data-bmseatp')!==k);});}}
/* how bright everything that is not the focused seat's stands */
function bmRest(){return 1-.65*(BM.focA||0);}
function bmDim(k){return k===BM.focK?1:bmRest();}
/* a leader's draw-on, Root to Crown, once on entering: 40 ms apart, each over --m-open, ease out */
function bmDrawOn(n){if(bmCalm())return 1;var t=clamp(((BM.ent||0)-n*.04)/.28,0,1);return 1-Math.pow(1-t,3);}
/* CHANGED 24 December, owner ruling: "where's my center divider? Bring that thing back". Down the middle of the well,
   25 px clear of its head and foot; since the Body clean-up a pin line (bmDrawBar).
   And the seven are pills on it again, each with its load: "we need to see the percent load" */
/* one line in each: disc, name, load, all on the pill's centre line, the disc and the load the same 7 px in from its ends */
var BMPILLR=13, BMPILLH=40, BMPILLMR=6, BMPILLMX=29, BMPILLMY=9.5;
function bmPillW(){return Math.min(164,bmBarW()-4);}
/* a seat's load, whole percent off the reading (seatRows, engine/compute.js): what its addresses hold against the most
   they could. Null where there is no reading */
function bmSeatLoad(band){
 var r=BM.r, s=(r&&!r.unread&&r.seats)?r.seats.filter(function(x){return x.seat===band;})[0]:null;
 return s?pct('weight',s.weight*10):null;}
function bmPill(g,x,y,w){var h=BMPILLH/2;g.beginPath();g.arc(x+h,y,h,Math.PI/2,Math.PI*1.5);g.arc(x+w-h,y,h,-Math.PI/2,Math.PI/2);g.closePath();}
/* one seat of a column: ring, shut ring, load arc and its tone's pulse; seat() moves the pen to the disc's centre */
function bmSeatDisc(g,m,seat,z,flow){
  /* the disc: the ring, its shut ring and state mark, as they read on the body. With Flow off, one even look */
  var p=flow?m.pass:.55, px=1/z;
  seat(m,z);
  bmSeatRing(g,0,0,p,bmSeatC(m.b),px,false,flow);
  /* the load as a bright arc over the state ring, clockwise from the top */
  var load=bmSeatLoad(m.b);
  if(load>0){g.beginPath();g.arc(0,0,BMSEATR,-Math.PI/2,-Math.PI/2+BMTAU*load/100);
   g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.78),1);g.lineWidth=3.2*px;g.lineCap='butt';g.stroke();}
  var sb=PMBANDS.filter(function(x){return x.b===m.b;})[0], sf=sb?sonifyPulse('chakra:'+sb.k):0;
  if(sf>0){g.beginPath();g.arc(0,0,BMSEATR+3*px,0,BMTAU);g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.6),.65*sf);g.lineWidth=2*px;g.stroke();}
}
/* the column: the divider, each seat's glow, its pill, ring, load and mark, and the two leaders out to the figures */
function bmDrawBar(g){
 var d=BM.dpr, cx=BM.W/2;
 var page=function(){g.setTransform(d,0,0,d,0,0);};
 /* CHANGED 24 December, owner ruling, his words: "make that more of a pin line and more opaque, more solid". One device
    pixel, on the device grid, so it never blurs across two */
 var plain=!(BM.host&&BM.host.id==='prbody');
 var rule=function(a,b){if(b>a){g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(255,255,255,.52)';g.fillRect(Math.round(cx*d),Math.round(a*d),1,Math.round((b-a)*d));}};
 /* the divider stops short of the seven names and starts again under them */
 if(plain&&BM.r&&!BM.r.unread&&bmColOn()&&!bmAimZoomed()){var ys=bmSeatYs(), all=Object.keys(ys).map(function(k){return ys[k].at;});
  rule(25,Math.min.apply(null,all)-28);rule(Math.max.apply(null,all)+28,BM.H-25);}
 else rule(25,BM.H-25);
 if(!BM.r||BM.r.unread||!BM.ov.on.flow){BM.pills={};bmDrawMers(g);return;}
 /* a figure opened into a region puts the pills down, as it always has; the divider stays */
 if(bmAimZoomed()){BM.pills={};bmDrawMers(g);return;}
 var L=bmSeatCol(); if(!L){bmDrawMers(g);return;}
 var Y=bmSeatYs(), z=BMPILLR/BMSEATR, px=1/z, hz=bmFitCam(0).z*.72, half=bmBarW()/2, flow=!!BM.ov.on.flow;
 var w=bmPillW(), x0=cx-w/2, dx=x0+BMPILLH/2;
 var seat=function(m,s){g.setTransform(d*s,0,0,d*s,d*dx,d*Y[m.k].at);};
 /* where each pill is drawn, page pixels of the well */
 BM.pills={};
 if(flow&&!plain)L.slice().sort(function(a,b){return b.pass-a.pass;}).forEach(function(m){
  seat(m,hz);g.globalAlpha=bmDim(m.k);bmHalo(g,0,0,m.pass,bmSeatC(m.b));});
 g.globalAlpha=1;
 /* the meridians: over the glow, which stays the lowest layer (22 December), and under every line and mark */
 bmDrawMers(g);
 L.forEach(function(m,i){
  var q=Y[m.k], on=bmDrawOn(L.length-1-i), c=bmMix(bmSeatC(m.b),[255,255,255],.18), own=BM.focK===m.k?BM.focA||0:0;
  /* CHANGED 25 December, owner ruling: "drop those about 40%". At rest .44 of before is six tenths of it; the one pointed
     at still comes up to full */
  var a=(.264+.716*own)*bmDim(m.k);
  [0,1].forEach(function(v){
   var P=BM.pan[v], dir=v?1:-1; if(bmPZoomed(P)||on<=0)return;
   var at=bmW2S(50+bmVX(v),PMYP[m.k],v), pts=[[cx+dir*w/2,q.at],[cx+dir*half,at[1]],[at[0]-dir*3.5,at[1]]];
   /* CHANGED 2 January: the even rows left a short slanted tick beside each name. Out, then down, then in: right angles */
   if(plain)pts=[[cx+dir*(w/2-4),q.at],[cx+dir*(half+8),q.at],[cx+dir*(half+8),at[1]],[at[0]-dir*3.5,at[1]]];
   var len=0;for(var k=1;k<pts.length;k++)len+=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);
   page();g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(var j=1;j<pts.length;j++)g.lineTo(pts[j][0],pts[j][1]);
   g.setLineDash([len*on,len+1]);g.strokeStyle=bmRgba(c,a);g.lineWidth=1+.6*own;g.stroke();g.setLineDash([]);});
  var hot=BMHOTSEAT===m.k||PMPICK===m.k;
  BM.pills[m.k]={x:x0,y:q.at-BMPILLH/2,w:w,h:BMPILLH};
  if(plain)return;
  page();g.globalAlpha=bmDim(m.k);bmPill(g,x0,q.at,w);g.fillStyle='rgba(11,13,18,.9)';g.fill();
  /* pointed at or held, the pill's own edge says so: a ring round the disc would cross it */
  g.strokeStyle=hot?'rgba(239,237,232,.9)':bmRgba(c,.45+.5*own);g.lineWidth=hot?1.4:1;g.stroke();
  bmSeatDisc(g,m,seat,z,flow);
  g.globalAlpha=1;});
 /* a seat's state mark, a badge on the lower right of its disc, inside its own pill so pills never collide on a short
    window. Only the practitioner's pill, which prints a figure and no mark of its own, draws it here */
 if(flow&&BM.host&&BM.host.id==='prbody')L.forEach(function(m){page();g.globalAlpha=bmDim(m.k);
  bmStateMark(g,x0+BMPILLMX,Y[m.k].at+BMPILLMY,bmMarkKey(m.b),1,bmTone(bmSeatC(m.b),m.pass),BMPILLMR);});
 g.globalAlpha=1;page();}
/* CHANGED 26 December: ON A PHONE THE SEVEN STAND BESIDE THE FIGURE, as on the desk. One column in the margin right of
   the arm and hand, each disc at its own height, a hairline in to its point on the body; the glows are behind the discs.
   While the press dial is open the column steps out, buttons and all */
/* 2 January: a small laptop draws one figure, and has the room for the same cards as two: the seven stand by name and
   number in its right margin, and a level draws its lines in them. A phone keeps the discs */
function bmWide(){return bmSide()&&BM.W>=620;}
function bmCards(){return bmTwin()||bmWide();}
function bmColX(){return bmWide()?BM.W-12-bmPillW()/2:BM.W-24;}
/* a seat's leader in from a card in the margin: out, down, in */
function bmSideLeader(k,v,y){var x=bmColX()-bmPillW()/2, p=bmW2S(50+bmVX(v),PMYP[k],0);
 return [[x+4,y],[x-8,y],[x-8,p[1]],[p[0]+3.5,p[1]]];}
function bmDrawSide(g){
 BM.pills={};
 if(!BM.r||BM.r.unread||!bmColOn()||BodyDial.open||bmAimZoomed()||bmPZoomed(BM.pan[0]))return;
 var L=bmSeatCol(); if(!L)return;
 var d=BM.dpr, v=BM.face==='back'?1:0, cx=bmColX(), Y=bmSeatYs(), z=BMPILLR/BMSEATR, hz=6, flow=!!BM.ov.on.flow, lv=bmLevel();
 var back=function(k){return lv&&lv.seats.indexOf(k)<0?.3:1;};
 var page=function(){g.setTransform(d,0,0,d,0,0);};
 var seat=function(m,s){g.setTransform(d*s,0,0,d*s,d*cx,d*Y[m.k].at);};
 if(flow&&!bmWide())L.slice().sort(function(a,b){return b.pass-a.pass;}).forEach(function(m){
  seat(m,hz);g.globalAlpha=bmDim(m.k);bmHalo(g,0,0,m.pass,bmSeatC(m.b));});
 g.globalAlpha=1;
 L.forEach(function(m,i){
  var q=Y[m.k], on=flow?bmDrawOn(L.length-1-i):0, own=BM.focK===m.k?BM.focA||0:0;
  if(on>0){
   var at=bmW2S(50+bmVX(v),PMYP[m.k],0), pts=bmWide()?bmSideLeader(m.k,v,q.at):[[cx-BMPILLR-4,q.at],[cx-BMPILLR-18,at[1]],[at[0]+3.5,at[1]]];
   var len=0;for(var n=1;n<pts.length;n++)len+=Math.hypot(pts[n][0]-pts[n-1][0],pts[n][1]-pts[n-1][1]);
   page();g.beginPath();pts.forEach(function(t,n){g[n?'lineTo':'moveTo'](t[0],t[1]);});
   g.setLineDash([len*on,len+1]);g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.18),(.264+.716*own)*bmDim(m.k));
   g.lineWidth=1+.6*own;g.stroke();g.setLineDash([]);}
  if(bmWide()){var pw=bmPillW();BM.pills[m.k]={x:cx-pw/2,y:q.at-BMPILLH/2,w:pw,h:BMPILLH};return;}
  BM.pills[m.k]={x:cx-22,y:q.at-22,w:44,h:44};
  page();g.globalAlpha=bmDim(m.k)*back(m.k);g.beginPath();g.arc(cx,q.at,BMPILLR+4,0,BMTAU);g.fillStyle='rgba(11,13,18,.9)';g.fill();
  if(BMHOTSEAT===m.k||PMPICK===m.k){g.strokeStyle='rgba(239,237,232,.9)';g.lineWidth=1.4;g.stroke();}
  bmSeatDisc(g,m,seat,z,flow);
  g.globalAlpha=1;});
 if(flow&&!bmWide())L.forEach(function(m){page();g.globalAlpha=bmDim(m.k);
  bmStateMark(g,cx+BMPILLMX-BMPILLH/2,Y[m.k].at+BMPILLMY,bmFlowNv(m.pass).k,1,bmTone(bmSeatC(m.b),m.pass),BMPILLMR);});
 g.globalAlpha=1;page();}
/* ---------- a level, shown by the column ----------
   2 January, owner: "We have to have another way to show the super complexes and hyper complexes. Other than to make the
   center column disappear. I need a clean, elegant solution." The seven never leave and never move. The marks, names and
   wires that stood in the middle are gone. The centres a pattern runs through stay full and the others drop back, their
   own leader lights, and between the name and the number stands one slim line a part: two saboteurs of a complex, two
   complexes of a hyper, two hypers of a super. Insight is the only list */
function bmLvOn(){var o=BM.ov&&BM.ov.on;return !!(o&&(o.sup||o.hy||o.cx))&&!(BM.host&&BM.host.id==='prbody');}
/* the column stands for Flow and for a level */
function bmColOn(){return !!BM.ov.on.flow||bmLvOn()||!!(BM.q&&!(BM.host&&BM.host.id==='prbody'));}
function bmSeatKey(n){return B2K[FIELD_SEAT[n.b]||n.b];}
/* the pattern shown: its parts, and the centres each one stands on, heaviest centre first in .hot */
function bmLevel(){
 var Q=BM.q; if(!Q)return null;
 var key=Q.k+':'+Q.o.nm; if(BM.lv&&BM.lv.key===key&&BM.lv.r===BM.r)return BM.lv;
 var at={};PMBANDS.forEach(function(b){at[b.k]=b.yp;});
 var all={}, parts=((Q.o.parts&&Q.o.parts.length&&Q.o.parts)||[Q.o]).map(function(p){
  var seats={},ids={};leaves(p).forEach(function(n){var k=bmSeatKey(n);ids[n.i]=1;if(!k)return;seats[k]=1;all[k]=(all[k]||0)+(n.sq||0);});
  return {o:p,nm:p.nm,ids:ids,seats:Object.keys(seats).sort(function(a,b){return at[a]-at[b];})};});
 var hot=Object.keys(all).sort(function(a,b){return all[b]-all[a];})[0];
 return (BM.lv={key:key,r:BM.r,k:Q.k,nm:Q.o.nm,parts:parts,seats:Object.keys(all),hot:hot});}
/* the part pointed at, focused or pressed, or -1 */
function bmPartAt(){var L=bmLevel(); if(!L)return -1;
 var p=(BM.partHov&&BM.partHov.key===L.key)?BM.partHov:(BM.partSel&&BM.partSel.key===L.key)?BM.partSel:null;
 return p&&L.parts[p.i]?p.i:-1;}
/* where part i of n stands across the gap between the longest name and the widest number */
function bmLevelX(i,n){
 var cx=bmTwin()?BM.W/2:bmColX(), w=bmPillW(), g=BM.ctx; g.save();g.font='800 16px Onest,system-ui,sans-serif';
 var nm=Math.max.apply(null,PMBANDS.map(function(b){return g.measureText(bmSeatNm(b.nm)).width;})), pc=g.measureText('100%').width; g.restore();
 var a=cx-w/2+12+nm, b=cx+w/2-12-pc, step=n>1?Math.min(14,(b-a-8)/(n-1)):0;
 return (a+b)/2+(i-(n-1)/2)*step;}
/* the leader of one seat on one figure: out, down, in */
function bmLeader(m,v,at){var cx=BM.W/2, dir=v?1:-1, half=bmBarW()/2, w=bmPillW();
 return [[cx+dir*(w/2-4),at],[cx+dir*(half+8),at],[cx+dir*(half+8),0],[0,0]].map(function(q,i){
  if(i<2)return q; var p=bmW2S(50+bmVX(v),PMYP[m],v); return i===2?[q[0],p[1]]:[p[0]-dir*3.5,p[1]];});}
function bmDrawLevel(g){
 var L=bmLevel(); if(!L){BM.lvKey=null;return;}
 if(BM.host&&BM.host.id==='prbody')return;
 var twin=bmTwin(); if(!twin&&!bmSide())return;
 if(bmAimZoomed()||(!twin&&(BodyDial.open||bmPZoomed(BM.pan[0]))))return;
 var now=performance.now(), d=BM.dpr;
 if(BM.lvKey!==L.key){BM.lvKey=L.key;BM.lvT0=now;}
 /* places first (the veil), then the leaders, then the lines run out from the heaviest centre: half a second, once */
 var p=bmCalm()?1:clamp((now-BM.lvT0)/500,0,1); if(p<1){BM.dirty=true;BM.moves=true;}
 var Y=bmSeatYs(), held=bmPartAt(), col=function(k){return bmSeatC(K2B[k]);};
 var lead=clamp((p-.2)/.35,0,1), run=bmEOut(clamp((p-.45)/.55,0,1));
 g.save();g.setTransform(d,0,0,d,0,0);g.globalAlpha=1;g.lineCap='round';g.lineJoin='round';
 var views=twin?[0,1]:[BM.face==='back'?1:0];
 views.forEach(function(v){L.seats.forEach(function(k){
  if(!Y[k]||lead<=0)return;
  var other=held>=0&&L.parts[held].seats.indexOf(k)<0, a=lead*(other?.3:.85), c=bmMix(col(k),[255,255,255],.12), pts, dot;
  if(twin){if(bmPZoomed(BM.pan[v]))return; pts=bmLeader(k,v,Y[k].at); dot=bmW2S(50+bmVX(v),PMYP[k],v);}
  else{var cx=bmColX(); dot=bmW2S(50+bmVX(v),PMYP[k],0); pts=bmWide()?bmSideLeader(k,v,Y[k].at):[[cx-BMPILLR-4,Y[k].at],[cx-BMPILLR-18,dot[1]],[dot[0]+3.5,dot[1]]];}
  g.beginPath();pts.forEach(function(q,i){g[i?'lineTo':'moveTo'](q[0],q[1]);});g.strokeStyle=bmRgba(c,a);g.lineWidth=1.6;g.stroke();
  g.beginPath();g.arc(dot[0],dot[1],3.2,0,BMTAU);g.fillStyle=bmRgba(c,lead*(other?.3:1));g.fill();});});
 L.xs=[];
 /* on a phone there is no gap between a name and a number, so the discs and the places say it */
 if(bmCards()&&run>0&&Y[L.hot]){
  var from=Y[L.hot].at, reach=0; L.seats.forEach(function(k){if(Y[k])reach=Math.max(reach,Math.abs(Y[k].at-from));});
  g.beginPath();g.rect(0,from-(reach+6)*run-(1-run)*0,BM.W,2*(reach+6)*run);g.clip();
  L.parts.forEach(function(part,i){
   var x=bmLevelX(i,L.parts.length), ks=part.seats.filter(function(k){return Y[k];}), a=(held>=0&&held!==i)?.3:1;
   L.xs[i]=x; if(!ks.length)return;
   var y0=Y[ks[0]].at, y1=Y[ks[ks.length-1]].at;
   if(ks.length>1){var gr=g.createLinearGradient(0,y0,0,y1);ks.forEach(function(k){gr.addColorStop(clamp((Y[k].at-y0)/(y1-y0),0,1),bmRgba(col(k),a));});
    g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.strokeStyle=gr;g.lineWidth=2;g.stroke();}
   ks.forEach(function(k){g.beginPath();g.arc(x,Y[k].at,4,0,BMTAU);g.fillStyle=bmRgba(col(k),a);g.fill();});});}
 g.restore();}
/* the seven cards say which of them the pattern runs through */
function bmLevelRows(){
 var k=BM.well&&BM.well.querySelector('#bmseatp'); if(!k)return;
 if(BM.host&&BM.host.id==='prbody')return;
 if(bmColOn()!==!!k.firstChild&&BM.r&&!BM.r.unread){bmSeatPills(BM.r);BM.seatPK='';bmSeatPos();}
 var L=bmLevel(), key=(L?L.seats.join():'-')+'|'+(k.firstChild?k.children.length:0)+'|'+BM.seatHtml.length;
 if(key===BM.rowKey)return; BM.rowKey=key;
 k.classList.toggle('lv',!!L);
 [].forEach.call(k.children,function(e){e.classList.toggle('me',!!L&&L.seats.indexOf(e.getAttribute('data-bmseatp'))>=0);});}
/* each line is a control: 44 tall at least, 14 wide, arrow keys between them */
function bmPartKeys(){
 var k=BM.well&&BM.well.querySelector('#bmhubp'); if(!k)return;
 var L=bmCards()&&!bmAimZoomed()&&(bmTwin()||(!BodyDial.open&&!bmPZoomed(BM.pan[0])))?bmLevel():null, Y=L?bmSeatYs():null;
 var key=L?L.key+'|'+L.parts.length+'|'+bmLevelX(0,L.parts.length).toFixed(0)+'|'+BM.H:'';
 if(key===BM.partKey&&(!L||k.children.length===L.parts.length))return; BM.partKey=key;
 var had=document.activeElement&&document.activeElement.parentNode===k?[].indexOf.call(k.children,document.activeElement):-1;
 k.textContent=''; if(!L)return;
 var put=function(i,over){BM.partHov=over?{key:L.key,i:i}:null;if(over)bmSayTop(L.k);BM.dirty=true;insRefresh();};
 L.parts.forEach(function(part,i){
  var ks=part.seats.filter(function(s){return Y[s];}); if(!ks.length)return;
  var y0=Y[ks[0]].at-6, y1=Y[ks[ks.length-1]].at+6; if(y1-y0<44){var m=(y0+y1)/2;y0=m-22;y1=m+22;}
  var b=document.createElement('button');b.type='button';b.className='bm-hb';
  var say=part.nm+': '+ks.slice().sort(function(a,c){return Y[c].at-Y[a].at;}).map(function(s){return bmSeatNm(PMBANDS.filter(function(x){return x.k===s;})[0].nm);}).join(', ');
  b.setAttribute('aria-label',say);b.setAttribute('aria-pressed',String(!!(BM.partSel&&BM.partSel.key===L.key&&BM.partSel.i===i)));
  b.setAttribute('data-part',i);
  b.style.left=(bmLevelX(i,L.parts.length)-7).toFixed(1)+'px';b.style.top=y0.toFixed(1)+'px';b.style.height=(y1-y0).toFixed(1)+'px';
  b.addEventListener('pointerenter',function(){put(i,true);});b.addEventListener('pointerleave',function(){put(i,false);});
  b.addEventListener('focus',function(){put(i,true);});b.addEventListener('blur',function(){put(i,false);});
  b.addEventListener('click',function(){var was=BM.partSel&&BM.partSel.key===L.key&&BM.partSel.i===i;
   BM.partSel=was?null:{key:L.key,i:i};b.setAttribute('aria-pressed',String(!was));[].forEach.call(k.children,function(o){if(o!==b)o.setAttribute('aria-pressed','false');});
   rdClose();INS_SEL=null;bmSayTop(L.k);BM.dirty=true;insRefresh();});
  b.addEventListener('keydown',function(e){var s={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];if(!s)return;e.preventDefault();
   var n=k.children.length, t=k.children[([].indexOf.call(k.children,b)+s+n)%n];if(t)t.focus();});
  k.appendChild(b);});
 if(had>=0&&k.children[had])k.children[had].focus();}
/* each seat's point on one figure, at the end of its leader: a small open marker over the channels and under the nodes.
   One each for Crown and Root too: the top of the head and the base of the spine */
function bmDrawPoints(g,v){
 if(!BM.r||BM.r.unread||!BM.ov.on.flow||bmPZoomed(BM.pan[bmPv(v)]))return;
 var L=bmSeatCol(); if(!L)return;
 g.setTransform(BM.dpr,0,0,BM.dpr,0,0);
 L.forEach(function(m,i){
  if(bmDrawOn(L.length-1-i)<.999)return;
  var own=BM.focK===m.k?BM.focA||0:0, at=bmW2S(50+bmVX(v),PMYP[m.k],bmPv(v));
  g.beginPath();g.arc(at[0],at[1],bmPt()*(2.9+.9*own),0,BMTAU);g.fillStyle='rgba(8,10,14,.85)';g.globalAlpha=bmDim(m.k);g.fill();
  g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.22),1);g.lineWidth=1.5;g.stroke();g.globalAlpha=1;});
 bmTf(g);}
/* CHANGED 25 December, owner ruling, his words: "Do we have a better way of representing the Ida, Pingala, and
   Shishuma? Right now they're just lines, but what about if they're impaired?" Each stretch of the three channels shows
   the centre it passes through, at the same five steps the page names in words (BMFLOW, off what the centre lets
   through), so picture and words agree:
     open                  smooth and whole
     mildly impaired       ragged, in the cord's own colour
     moderately impaired   more ragged
     heavily impaired      ragged and broken into pieces
     blocked               the line stops, with a gate across the break
   There is no reading per side, so ida and pingala read the same step. How far the Kundalini has risen is not lit here:
   the app does not carry engine/rise.js (atuned_src/BUILD.sh) */
var BMCHAN={open:{rag:0},impaired:{rag:1.8},moderate:{rag:2.8},heavy:{rag:3.8,dash:[9,5]},blocked:{rag:3.8,cut:true}};
var BMGAP=12;   /* screen px either side of a blocked centre that carry no line */
/* the seven looks, crown first (L is sorted down the figure). An end centre breaks just inside its end, so there is
   line on both sides of the break to see */
function bmChan(L){var px=1/BM.pa.cam.z;
 return L.map(function(m,i){var k=bmGlowKey(m.pass), q=BMCHAN[k], in_=i===0?1:i===L.length-1?-1:0;
  return {y:m.y,pass:m.pass,cut:m.y+in_*(BMGAP+3)*px,b:m.b,k:k,rag:q.rag,dash:q.dash||null,gate:!!q.cut};});}
/* the centre whose stretch a height is in: half way to each neighbour */
function bmChanOf(C,y){var i=0; while(i<C.length-1&&y>(C[i].y+C[i+1].y)/2)i++; return i;}
function bmLine(g,P,width,style){g.beginPath();P.forEach(function(q,i){g[i?'lineTo':'moveTo'](q[0],q[1]);});
 g.lineWidth=width;g.strokeStyle=style;g.stroke();}
/* a path cut into teeth six screen px long, its two ends left where they were so it still joins its neighbours */
function bmRagged(P,amp,px,seed){
 var out=[P[0]], step=6*px, next=step, L=0, n=0, i;
 for(i=1;i<P.length;i++){var a=P[i-1], b=P[i], dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy);
  while(d>0&&next<=L+d){var t=(next-L)/d, o=(n%2?-1:1)*amp*px*(.6+.4*bmHash(seed+n*7));
   out.push([a[0]+dx*t-dy/d*o,a[1]+dy*t+dx/d*o]); n++; next+=step;}
  L+=d;}
 out.push(P[P.length-1]); return out;}
/* one line of the chain. width is screen px where whole; col is the line's own colour, used only where open */
function bmStrand(g,P,C,width,col,seed){
 var px=1/BM.pa.cam.z, runs=[], run=null, i;
 var put=function(q){var k=bmChanOf(C,q[1]), c=C[k], gone=c.gate&&Math.abs(q[1]-c.cut)<BMGAP*px;
  if(gone){run=null;return;}
  if(!run||run.k!==k){var last=run?run.p[run.p.length-1]:null; run={k:k,p:last?[last]:[]}; runs.push(run);}
  run.p.push(q);};
 for(i=1;i<P.length;i++){var a=P[i-1], b=P[i], n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(1.5*px)));
  for(var j=(i===1?0:1);j<=n;j++)put([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]);}
 g.save();g.lineJoin='miter';g.lineCap='butt';
 runs.forEach(function(r){
  if(r.p.length<2)return;
  var c=C[r.k], whole=!c.rag, Q=whole?r.p:bmRagged(r.p,c.rag,px,seed+r.k*31);
  /* EVERY CORD KEEPS ITS OWN COLOUR, 2 January: it took the centre's colour where squeezed, so left and right could not
     be told apart just where it mattered. Ragged, thin and dim say squeezed */
  var ink=col;
  /* a squeezed stretch is thinner and dimmer */
  var thin=.5+.5*c.pass, dim=.55+.45*c.pass;
  if(c.dash)g.setLineDash([c.dash[0]*px,c.dash[1]*px]);
  bmLine(g,Q,(width+2)*px,'rgba(6,8,12,.9)');
  if(whole)bmLine(g,Q,(width+4)*px,bmRgba(ink,.26*dim));
  bmLine(g,Q,(whole?width:width*.75)*thin*px,bmRgba(ink,dim));
  g.setLineDash([]);});
 g.restore();}
/* the centre channel, sushumna: Root centre to Crown centre, white all the way */
function bmDrawSpine(g,L,ox){
 var C=bmChan(L), top=PMYP.crown, bot=PMYP.root, P=[], i;
 for(i=0;i<=90;i++)P.push([ox,top+(bot-top)*i/90]);
 bmStrand(g,P,C,3.6,BMSUS,3);}
/* the gate: where a centre is blocked, two marks close in on the break from each side. No words and no number: the chip
   on the same height carries it */
function bmDrawGates(g,L,ox){
 var px=1/BM.pa.cam.z;
 g.save();g.lineCap='round';g.lineJoin='round';
 bmChan(L).forEach(function(m){if(!m.gate)return;
  [-1,1].forEach(function(s){
   g.beginPath();g.moveTo(ox+s*15*px,m.cut-7*px);g.lineTo(ox+s*8*px,m.cut);g.lineTo(ox+s*15*px,m.cut+7*px);
   g.strokeStyle='rgba(6,8,12,.95)';g.lineWidth=5*px;g.stroke();
   g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.55),1);g.lineWidth=2.4*px;g.stroke();});});
 g.restore();}
/* CHANGED 25 December, owner ruling: Flow "looks like a combination of multiple systems like partial meridians, partial
   nodes, partial nerves. It's not fully expressed." One thing only now: how open each of the seven centres is, as one
   vessel of three channels up the body, as wide at each centre as that centre lets through (flSeats' pass), dimmer above
   a narrowing, with a pinch in the centre's colour where it is impaired. A blocked centre closes it. It borrows nothing
   from the nerves, the meridians or the channels layer. */
function bmDrawVessel(g,v,L){
 var ox=50+bmVX(v), u=BMPX, head=L[0].y-2.6, tail=L[L.length-1].y+6, Y=[], y, i;
 /* THE WORST PLACE LEADS THE EYE, 2 January: narrow and dim there against wide and bright where open, read against
    this body's own lowest point, so a body at 70 and one at 10 both show where */
 var worst=L.reduce(function(a,m){return !a||m.pass<a.pass?m:a;},null);
 var sh=function(p){return worst.pass<.98?.12+.88*clamp((p-worst.pass)/(1-worst.pass),0,1):1;};
 var at=function(y){var k=0; while(k<L.length-2&&y>L[k+1].y)k++;
  var a=L[k], b=L[k+1], rad=(b.y-a.y)*.5||.6, near=Math.abs(y-a.y)<Math.abs(y-b.y)?a:b;
  var t=Math.max(0,1-Math.abs(y-near.y)/rad), e=t*t*(3-2*t), w=(.4+.6*sh((a.pass+b.pass)/2))*(1-e)+sh(near.pass)*e;
  w*=1-.62*e*bmSqueeze(near.pass,0);
  return {y:y,w:Math.max(.04,w),li:(.3+.7*((1-e)*sh((a.pass+b.pass)/2)+e*sh(near.pass)))*Math.min(1,(tail-y)/5),c:bmMix(bmSeatC(a.b),bmSeatC(b.b),clamp((y-a.y)/((b.y-a.y)||1),0,1))};};
 for(y=head;y<=tail;y+=.3)Y.push(at(y));
 g.save();bmTf(g);g.clip(BMG.body[v]);
 var ribbon=function(off,hw,alpha,white){for(i=0;i<Y.length-1;i++){var p=Y[i], q=Y[i+1];
   g.beginPath();g.moveTo(ox+off(p)-hw(p),p.y);g.lineTo(ox+off(p)+hw(p),p.y);g.lineTo(ox+off(q)+hw(q),q.y+.05);g.lineTo(ox+off(q)-hw(q),q.y+.05);g.closePath();
   g.fillStyle=bmRgba(bmMix(p.c,[255,255,255],white),alpha*p.li);g.fill();}};
 /* it ends by fading out over its last five units, not on a flat cut */
 var edge=g.createLinearGradient(0,tail-5,0,tail); edge.addColorStop(0,'rgba(235,240,246,.2)'); edge.addColorStop(1,'rgba(235,240,246,0)');
 ribbon(function(){return 0;},function(p){return (4+24*p.w)*u;},.08,0);
 [-1,1].forEach(function(s){
  ribbon(function(p){return s*(2+18*p.w)*u;},function(p){return (.7+1.3*p.w)*u;},BM.phone?.4:.6,.14);
  g.beginPath();Y.forEach(function(p,i){g[i?'lineTo':'moveTo'](ox+s*(5+24*p.w)*u,p.y);});g.strokeStyle=edge;g.lineWidth=u;g.stroke();});
 ribbon(function(){return 0;},function(p){return (.6+5.4*p.w)*u;},BM.phone?.14:.26,0);
 bmDrawRise(g,ox,at,head,tail,u,worst);
 L.forEach(function(m){
  bmMark('flow',m.k,v,[[50,m.y]]); BM.marks.flow[BM.marks.flow.length-1].pass=m.pass;
  if(m.pass>=.8&&!(m===worst&&m.pass<.98))return;
  bmDrawWell(g,ox,m,u);});
 g.restore();}
/* WHAT MOVES, 2 January: lights run up from the foot and down from the crown, and both stop at the worst place.
   With every point open they climb the whole way. A still body keeps them where they stand */
function bmDrawRise(g,ox,at,head,tail,u,worst){
 var calm=bmCalm(), t=calm?0:performance.now()/1000*.32, n=5, i;
 if(!calm)BM.moves=true;
 var stop=worst.pass<.98?worst.y:head;
 var light=function(y){var p=at(y), near=worst.pass<.98?Math.min(1,Math.abs(y-stop)/4):1, a=clamp(p.li*1.2,.15,1)*near, R=(3+5*p.w)*u, G=g.createRadialGradient(ox,y,0,ox,y,R);
  G.addColorStop(0,bmRgba(bmMix(p.c,[255,255,255],.75),.5*a));G.addColorStop(.4,bmRgba(bmMix(p.c,[255,255,255],.35),.12*a));G.addColorStop(1,bmRgba(p.c,0));
  g.beginPath();g.arc(ox,y,R,0,BMTAU);g.fillStyle=G;g.fill();};
 for(i=0;i<n;i++){var f=bmFrac(t+i/n);
  /* the run under the lowest point is a few units long and full of places, so no light crowds it */
  if(tail-stop>12)light(tail-f*(tail-stop));
  if(stop>head+2)light(head+f*(stop-head));}}
/* THE WELL, CHANGED 25 December, owner ruling, his words: "Instead of arrows, can we have that more like a gravity well",
   then "like a circle, right? ... like a black hole ... It pulls energy towards a point ... I would use pinstripe rings.
   The looser the pull, the slower and wider the rings. The tighter the constriction, the tighter, thicker, and faster the
   rings." A centre that lets less than .8 through draws rings that fall in to its point and gather speed as they fall.
   FINER AND CLOSER the same night: "make those kind of like those telemetry lines tighter ... just use clean, ease, and out". Every
   ring takes one step in, on one ease in and out, and rests before the next.
   One number drives all of it, s: how far the centre is closed (1 less flSeats' pass). gap is the space between rings,
   w a ring's thickness, hz the rings that reach the point in a second. A still body (bmCalm) keeps the rings and stops them */
function bmWellOf(pass){var s=clamp((.8-pass)/.8,0,1); return {s:s, gap:6.4-3.2*s, w:.45+.55*s, hz:.42+.83*s, r:36-6*s, core:3.6+1.6*s};}
/* THE SQUEEZE, 26 December, owner ruling: "what about the oscillation of like their chakras? I don't see them animating
   where they're pinched at." Every ring used to land where the next one had stood, so the picture never changed. Now a
   pinched centre pulls in and lets go, once a beat, on its own hz: in over two fifths of the beat, out over the rest.
   0 is let go and 1 is pulled tight. lag is how late a part answers, so the walls lead, the rings follow and the point is last */
function bmSqueeze(pass,lag){
 if(pass>=.8||bmCalm())return 0;
 BM.moves=true;
 var u=bmFrac(performance.now()/1000*bmWellOf(pass).hz-(lag||0)+1);
 return u<.4?bmEIO(u/.4):1-bmEIO((u-.4)/.6);}
function bmDrawWell(g,ox,m,u){
 var W=bmWellOf(m.pass), n=Math.round((W.r-W.core)/W.gap), c=bmSeatC(m.b), calm=bmCalm(), t=performance.now()/1000*W.hz, run=calm?.5:bmEIO(bmFrac(t)), i;
 if(!calm)BM.moves=true;
 var pit=g.createRadialGradient(ox,m.y,0,ox,m.y,W.r*u);
 pit.addColorStop(0,'rgba(4,5,8,.96)');pit.addColorStop(W.core/W.r*1.5,'rgba(4,5,8,.72)');pit.addColorStop(1,'rgba(4,5,8,0)');
 g.beginPath();g.arc(ox,m.y,W.r*u,0,BMTAU);g.fillStyle=pit;g.fill();
 for(i=0;i<n;i++){
  /* q is 1 at the edge and 0 at the point; the square root's inverse keeps the rings closer the nearer they are to it */
  var q=(i+1-run)/n; if(q<=0)continue;
  /* the pull: the whole ring is drawn in by the squeeze, and one bright wave runs from the edge to the point each beat */
  var z=bmSqueeze(m.pass,.16*(1-q)), r=W.core+(W.r-W.core)*Math.pow(q,1.35)*(1-(.26+.12*W.s)*z);
  var d=(1-q)-bmFrac(t)*1.5+.25, wave=calm?0:Math.exp(-d*d*42);
  var a=Math.min(1,(1-q)*n*.6+.12)*Math.min(1,q*n*1.4)*(.4+.35*(1-q))+.75*wave*Math.min(1,q*n*1.4);
  if(calm)a=Math.min(1,(1-q)*n*.6+.12)*Math.min(1,q*n*1.4)*(.55+.45*(1-q));
  g.beginPath();g.arc(ox,m.y,r*u,0,BMTAU);g.strokeStyle=bmRgba(bmMix(c,[255,255,255],Math.min(.8,.12+.4*(1-q)+.35*wave)),Math.min(1,a));g.lineWidth=W.w*(.75+.5*(1-q)+1.1*wave)*u;g.stroke();}
 /* the point swells as the pull reaches it */
 var hit=bmSqueeze(m.pass,.22), R=W.core*(1+.42*hit);
 g.beginPath();g.arc(ox,m.y,R*u,0,BMTAU);g.fillStyle='rgba(2,3,5,1)';g.fill();
 if(hit>0){g.fillStyle=bmRgba(bmMix(c,[255,255,255],.35),.55*hit);g.fill();}
 g.strokeStyle=bmRgba(bmMix(c,[255,255,255],.5),.95);g.lineWidth=(W.w*.6+.5+.7*hit)*u;g.stroke();}
/* the lines under the nodes: the vessel of Flow, and the channels layer's spine and nadis. The meridians are drawn
   before these (bmDrawMers) */
function bmDrawFlow(g,vs){
 if(!BM.body)return;
 var twin=bmTwin(), v=twin?vs[0]:(BM.face==='back'?1:0), ox=50+bmVX(v);
 bmTf(g);
 var L=BM.r&&!BM.r.unread&&bmSeatCol();
 if(!L){bmTf(g);return;}
 if(BM.ov.on.flow)bmDrawVessel(g,v,L);
 /* both figures carry the cords, 2 January */
 if(BM.ov.on.nadi){bmTf(g);bmDrawNadi(g,v);bmDrawGates(g,L,ox);}
 bmTf(g);}
/* OVER the lines and the addresses, so no line crosses a seat's mark: on one figure, the seven rings and, where
   impaired, their marks. Side by side they are in the column (bmDrawBar) */
function bmDrawSeats(g){
 if(!BM.bar||bmTwin()||bmSide()||!BM.r||BM.r.unread||!BM.ov.on.flow)return;
 var L=bmSeatCol(); if(!L)return;
 var ox=50+bmVX(BM.face==='back'?1:0), px=1/BM.pa.cam.z, flow=!!BM.ov.on.flow;
 bmTf(g);
 L.forEach(function(m){
  /* with Flow off the rings stay, at one even look that says nothing */
  var p=flow?m.pass:.55;
  bmSeatRing(g,ox,m.y,p,bmSeatC(m.b),px,BMHOTSEAT===m.k||PMPICK===m.k,flow);
  var sb=PMBANDS.filter(function(b){return b.b===m.b;})[0], sf=sb?sonifyPulse('chakra:'+sb.k):0;
  if(sf>0){g.beginPath();g.arc(ox,m.y,BMSEATR+3*px,0,BMTAU);g.strokeStyle=bmRgba(bmMix(bmSeatC(m.b),[255,255,255],.6),.65*sf);g.lineWidth=2*px;g.stroke();}});
 if(flow)L.forEach(function(m){bmStateMark(g,ox,m.y+BMSEATR+bmMarkRad()*.56*px,bmFlowNv(m.pass).k,px,bmTone(bmSeatC(m.b),m.pass));});}
/* the skull's own line stops at the crown's ring, and at the root's mark,
   instead of running through them */
function bmCrownMask(){
 var P=BM.pan[0]; if(!P.vec||!BM.bar)return;
 /* side by side there is no ring on the skull for its line to stop at */
 var L=(!bmTwin()&&!bmSide()&&BM.r&&!BM.r.unread)?bmFlowCol():null, rt=L&&L.filter(function(m){return m.b==='Root';})[0];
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
 /* sushumna, only with Flow off: with Flow on the vessel is that line (bmDrawVessel) */
 if(!BM.ov.on.flow)bmDrawSpine(g,L,ox);
 var C=bmChan(L);
 /* each crossing is woven: over, then under */
 var n=21, draw=function(P,c,a,b){bmStrand(g,P.slice(a,b+1),C,BM.phone?2.4:3.2,c,c===BMIDA?11:47);};
 var last=A.length-1, cut=function(i){return i<=0?0:Math.min(last,i*n-n/2|0);};
 for(var i=0;i<5;i++){var a=cut(i), b=i===4?last:cut(i+1);
  if(i%2){draw(A,BMIDA,a,b);draw(B,BMPIN,a,b);}else{draw(B,BMPIN,a,b);draw(A,BMIDA,a,b);}}
 var mid=[],j; for(j=0;j<=60;j++)mid.push([ox,PMYP.crown+(PMYP.root-PMYP.crown)*j/60]);
 bmCordLights(g,A.slice(0,101),C,0);bmCordLights(g,B.slice(0,101),C,.16);bmCordLights(g,mid.slice().reverse(),C,.33);
 /* where each cord stands, for a pointer (bmChanPick) */
 (BM.chanHit=BM.chanHit||{})[v]={C:C,cords:[{k:'ida',P:A},{k:'pin',P:B},{k:'sus',P:mid}]};}
/* light going up each cord from its foot: quick where a point is open, slow where it is squeezed. Still for a still body */
function bmCordLights(g,P,C,lag){
 if(bmCalm())return;
 BM.moves=true;
 var px=1/BM.pa.cam.z, T=[0], i;
 for(i=1;i<P.length;i++)T.push(T[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])/Math.max(.12,C[bmChanOf(C,P[i][1])].pass));
 var all=T[T.length-1], t=performance.now()/1000*14;
 for(var n=0;n<3;n++){var at=bmFrac(t/all+n/3+lag)*all;
  for(i=1;i<P.length-1&&T[i]<at;i++);
  var a=P[i-1], b=P[i], f=(at-T[i-1])/((T[i]-T[i-1])||1), x=a[0]+(b[0]-a[0])*f, y=a[1]+(b[1]-a[1])*f, q=C[bmChanOf(C,y)];
  if(q.gate&&Math.abs(y-q.cut)<BMGAP*px)continue;
  g.beginPath();g.arc(x,y,(1.4+1.6*q.pass)*px,0,BMTAU);g.fillStyle='rgba(255,255,255,'+(.35+.6*q.pass).toFixed(2)+')';g.fill();}}
/* the three cords by plain name, their old names second. Left and right are the person's own */
var BMCORD={ida:{nm:'Left cord',old:'Ida',is:'rest and feeling',slow:'Rest and feeling come harder here.',stop:'Rest and feeling stop here.'},
 pin:{nm:'Right cord',old:'Pingala',is:'drive and doing',slow:'Drive and doing come harder here.',stop:'Drive and doing stop here.'},
 sus:{nm:'Middle cord',old:'Sushumna',is:'the open way up the spine',slow:'Less gets up the spine past here.',stop:'Nothing gets up the spine past here.'}};
/* the cord and the stretch under a pointer */
function bmChanPick(sx,sy){
 if(!BM.ov.on.nadi||!BM.chanHit)return null;
 var pi=bmPanAt(sx), w=bmS2W(sx,sy,pi), best=null, reach=8/BM.pan[pi].cam.z;
 bmPanViews(pi).forEach(function(v){var h=BM.chanHit[v];if(!h)return;
  h.cords.forEach(function(c){for(var i=1;i<c.P.length;i++){var a=c.P[i-1],b=c.P[i],dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((w[0]-a[0])*dx+(w[1]-a[1])*dy)/((dx*dx+dy*dy)||1),0,1),
    d=Math.hypot(w[0]-a[0]-dx*t,w[1]-a[1]-dy*t);
   if(d<reach){reach=d;var m=h.C[bmChanOf(h.C,w[1])];best={k:c.k,b:m.b,pass:m.pass};}}});});
 return best;}
function bmChanTip(h){var c=BMCORD[h.k], b=PMBANDS.filter(function(x){return x.b===h.b;})[0];
 return {t:c.nm+' ('+c.old+')',b:'This is '+c.is+'. At the '+bmSeatNm(b.nm)+' it is '+Math.round(100*h.pass)+' percent open.'};}

/* ---------- the meridians ---------- */
/* The points are in ui/meridians.js: computed from named landmarks on this figure, by the standard's definitions */
function bmSmooth(g,P){
 g.moveTo(P[0][0],P[0][1]);
 for(var i=0;i<P.length-1;i++){var a=P[Math.max(0,i-1)], b=P[i], c=P[i+1], d=P[Math.min(P.length-1,i+2)], t=1/6;
  g.bezierCurveTo(b[0]+(c[0]-a[0])*t,b[1]+(c[1]-a[1])*t,c[0]-(d[0]-b[0])*t,c[1]-(d[1]-b[1])*t,c[0],c[1]);}}
/* one channel on one figure: one stroke, both sides of the body, or the midline once */
function bmDrawMerChan(g,v,c){
 var S=bmMerSegs(c,v); if(!S.length)return;
 g.beginPath();
 S.forEach(function(seg){(c.mid?[0]:[0,1]).forEach(function(s){
  bmSmooth(g,seg.map(function(q){return [(s?2*BMLM.mid-q[0]:q[0])+bmVX(v),q[1]];}));});});
 g.stroke();}
/* CHANGED 24 December, owner ruling, his words: the meridian lines "are breaking the silhouette of the body... visually
   they're messy". A reference map and nothing more: one hairline, clipped to the body outline, no halo and no end dots,
   drawn before every other layer and quieter than every other line */
function bmDrawMer(g,v){
 var px=1/BM.pa.cam.z;
 g.save();g.clip(BMG.body[v]);g.lineCap='round';g.strokeStyle='rgba(150,196,175,.3)';g.lineWidth=.9*px;
 bmMerData().forEach(function(c){bmDrawMerChan(g,v,c);});
 g.restore();}
function bmDrawMers(g){
 if(!BM.bar||!BM.ov.on.mer)return;
 var twin=bmTwin();
 for(var i=0,n=bmPanN();i<n;i++){var P=bmAct(i);
  g.setTransform(1,0,0,1,0,0);g.save();bmClip(g,P);bmTf(g);g.globalAlpha=bmRest();
  var v=twin?bmPanViews(i)[0]:(BM.face==='back'?1:0);
  bmDrawMer(g,v);bmDrawMerLoad(g,v);
  g.restore();}}
/* ---------- where the meridians are stuck ----------
   2 January, owner: "Is there any way to show where there's a blockage using the heat map?" Each stretch takes the load
   of the places it really passes: the person's own points and the limb markers within BMMERREACH of it, and nothing
   is made up between them. Open stretches stay the 24 December hairline. A loaded one glows in the colour of the point
   that holds it, swells and turns ragged through the same five states as the cords. One mark, where it is worst */
var BMMERNM={LU:'Lung',LI:'Large intestine',ST:'Stomach',SP:'Spleen',HT:'Heart',SI:'Small intestine',BL:'Bladder',KI:'Kidney',
 PC:'Heart covering',TE:'Triple warmer',TH:'Triple warmer',SJ:'Triple warmer',GB:'Gallbladder',LR:'Liver',LV:'Liver',CV:'Front middle',GV:'Back middle'};
var BMMERREACH=[1.3,2.8];   /* figure units: full weight inside the first, none past the second */
function bmMerName(code){return (BMMERNM[code]||code)+' line';}
/* every sample of every channel on both figures, with what it passes. Worked out once for a reading */
function bmMerLoad(){
 if(BM.merLoad&&BM.merLoad.r===BM.r)return BM.merLoad;
 var out={r:BM.r,by:[[],[]],worst:null,code:{}};
 [0,1].forEach(function(v){
  var near=[];
  BMG.places.forEach(function(p){if(!bmSolidOn(p,v))return;var at=bmAt(p,v),sq=0,id=null;
   p.ids.forEach(function(i){var s=(BY[i]&&BY[i].sq)||0;if(s>sq){sq=s;id=i;}});if(sq>=2)near.push([at[0],at[1],sq,id]);});
  limbPoints().forEach(function(q){if((q.face==='back'?1:0)!==v)return;var w=bmLimbLoad(q);if(w.ch>=2)near.push([v?100-q.x:q.x,q.y,w.ch,w.id]);});
  bmMerData().forEach(function(c){
   bmMerSegs(c,v).forEach(function(seg){(c.mid?[0]:[0,1]).forEach(function(s){
    var P=seg.map(function(q){return [s?2*BMLM.mid-q[0]:q[0],q[1]];}), pts=[];
    for(var i=0;i<P.length-1;i++){var a=P[Math.max(0,i-1)],b=P[i],e=P[i+1],d=P[Math.min(P.length-1,i+2)];
     var n=Math.max(1,Math.ceil(Math.hypot(e[0]-b[0],e[1]-b[1])/.8));
     for(var j=i?1:0;j<=n;j++){var t=j/n,u=1-t,x=0,y=0,k=[b,[b[0]+(e[0]-a[0])/6,b[1]+(e[1]-a[1])/6],[e[0]-(d[0]-b[0])/6,e[1]-(d[1]-b[1])/6],e];
      x=u*u*u*k[0][0]+3*u*u*t*k[1][0]+3*u*t*t*k[2][0]+t*t*t*k[3][0];
      y=u*u*u*k[0][1]+3*u*u*t*k[1][1]+3*u*t*t*k[2][1]+t*t*t*k[3][1];
      var best=0,who=null;near.forEach(function(m){var r=Math.hypot(m[0]-x,m[1]-y);if(r>=BMMERREACH[1])return;
       var l=m[2]*Math.min(1,(BMMERREACH[1]-r)/(BMMERREACH[1]-BMMERREACH[0]));if(l>best){best=l;who=m[3];}});
      pts.push([x+bmVX(v),y,best,who]);}}
    var line={code:c.code,pts:pts};out.by[v].push(line);
    pts.forEach(function(q,i){if(q[2]<2)return;
     var at={code:c.code,v:v,q:q,line:line,i:i};
     if(!out.code[c.code]||q[2]>out.code[c.code].q[2])out.code[c.code]=at;
     if(!out.worst||q[2]>out.worst.q[2])out.worst=at;});});});});});
 return (BM.merLoad=out);}
function bmMerState(l){return l<2?'open':nerve5Of(l).k;}
/* THE HEAT UNDER THE LINES, 2 January: the Meridians switch brings up the body's own heat, and only along the lines.
   The same picture bmChargeRebuild makes, cut to the lines once for a reading */
var BMMERHEATW=1.4, BMMERHEATS=6;
function bmMerHeat(L,v){
 var K=L.heat||(L.heat=[]); if(K[v]!==undefined)return K[v];
 var src=BMG.cheat&&BMG.cheat[v]; if(!src)return (K[v]=null);
 var s=BMMERHEATS, c=document.createElement('canvas'); c.width=Math.ceil(BMCOLS*BMU*s); c.height=Math.ceil(BMROWS*BMU*s);
 var x=c.getContext('2d'); x.imageSmoothingEnabled=true; x.imageSmoothingQuality='high'; x.drawImage(src,0,0,c.width,c.height);
 x.globalCompositeOperation='destination-in'; x.setTransform(s,0,0,s,-(BMXA+bmVX(v))*s,-BMYA*s);
 x.lineCap='round'; x.lineJoin='round'; x.lineWidth=BMMERHEATW; x.strokeStyle='#000'; x.beginPath();
 L.by[v].forEach(function(line){line.pts.forEach(function(q,i){x[i?'lineTo':'moveTo'](q[0],q[1]);});}); x.stroke();
 return (K[v]=c);}
function bmDrawMerLoad(g,v){
 if(!BM.r||BM.r.unread)return;
 var L=bmMerLoad(), px=1/BM.pa.cam.z, calm=bmCalm(), sel=BM.merSel&&BM.merSel.code;
 var wide={impaired:1.2,moderate:1.6,heavy:2.1,blocked:2.6};
 /* THE STRETCHES ARE STILL, SO THEY ARE BUILT ONCE: one path for each look and colour, not a stroke a stretch a frame */
 var key=[px.toFixed(5),sel||''].join('|'), kept=L.kept||(L.kept=[{},{}]);
 var B=kept[v].key===key?kept[v].B:null;
 if(!B){B={};
  L.by[v].forEach(function(line,n){
   var P=line.pts, run=[], k='open', who=null;
   var flush=function(){if(k!=='open'&&run.length>1){
     var c=BMCHAN[k], col=bmVivid(bmSeatC(BY[who].b)), on=!sel||sel===line.code?1:.45, id=k+'|'+col.join()+'|'+on;
     var q=B[id]||(B[id]={k:k,col:col,on:on,glow:new Path2D(),line:new Path2D(),dash:!!c.dash});
     var Q=c.rag?bmRagged(run,c.rag*.35,px,n*7+run.length):run;
     run.forEach(function(a,i){q.glow[i?'lineTo':'moveTo'](a[0],a[1]);});
     Q.forEach(function(a,i){q.line[i?'lineTo':'moveTo'](a[0],a[1]);});}};
   P.forEach(function(q){var s=bmMerState(q[2]);
    if(s!==k||(s!=='open'&&q[3]!==who)){var last=run[run.length-1];flush();run=last?[last]:[];k=s;who=q[3];}
    run.push(q);});
   flush();});
  kept[v]={key:key,B:B};}
 g.save();g.clip(BMG.body[v]);g.lineJoin='round';
 /* with Flow off the whole body's heat is already under them */
 var heat=!BM.ov.on.heat&&bmMerHeat(L,v);
 if(heat){g.imageSmoothingEnabled=true;g.drawImage(heat,BMXA+bmVX(v),BMYA,BMCOLS*BMU,BMROWS*BMU);}
 Object.keys(B).forEach(function(id){var q=B[id];
  g.lineCap='round';g.strokeStyle=bmRgba(q.col,.13*q.on);g.lineWidth=wide[q.k]*3*px;g.stroke(q.glow);
  g.lineCap='butt';if(q.dash)g.setLineDash([5*px,3*px]);
  g.strokeStyle=bmRgba(q.col,.95*q.on);g.lineWidth=wide[q.k]*px;g.stroke(q.line);g.setLineDash([]);});
 L.by[v].forEach(function(line,n){
  var P=line.pts;
  /* one light on a line that holds something: it runs slower where the line is loaded, and stops at the worst place */
  if(!calm&&P.some(function(q){return q[2]>=2;})){BM.moves=true;
   var T=[0],i,end=P.length-1;
   if(L.worst&&L.worst.line===line)end=Math.max(1,L.worst.i);
   for(i=1;i<=end;i++)T.push(T[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])*(1+P[i][2]*.6));
   var at=bmFrac(performance.now()/1000*9/(T[end]||1)+bmHash(n*3+1))*T[end];
   for(i=1;i<end&&T[i]<at;i++);
   var a=P[i-1],b=P[i],f=(at-T[i-1])/((T[i]-T[i-1])||1);
   g.beginPath();g.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,1.7*px,0,BMTAU);g.fillStyle='rgba(255,255,255,.9)';g.fill();}});
 /* the worst stop: a bar across the line, the first thing the eye meets */
 var w=L.worst;
 if(w&&w.v===v){var a=w.line.pts[Math.max(0,w.i-2)], b=w.line.pts[Math.min(w.line.pts.length-1,w.i+2)],
   dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy)||1, nx=-dy/d*13*px, ny=dx/d*13*px, x=w.q[0], y=w.q[1];
  g.lineCap='round';var bar=[[x-nx,y-ny],[x+nx,y+ny]];
  g.beginPath();g.arc(x,y,19*px,0,BMTAU);g.fillStyle='rgba(6,8,12,.72)';g.fill();
  /* 2 January: in its centre's colour, so it reads as the stop on a line and not as a stray mark */
  var wc=bmVivid(bmSeatC(BY[w.q[3]].b));
  g.strokeStyle=bmRgba(wc,1);g.lineWidth=2.4*px;g.stroke();
  bmLine(g,bar,8*px,'rgba(6,8,12,.95)');bmLine(g,bar,4*px,bmRgba(wc,1));}
 g.restore();}
/* the stop mark itself answers, over whatever point is under it: hover and press say the same */
function bmMerMark(sx,sy){
 var w=BM.ov.on.mer&&BM.r&&!BM.r.unread&&BM.merLoad&&BM.merLoad.worst; if(!w||(bmOne()&&w.v!==(BM.face==='back'?1:0)))return null;
 var s=bmW2S(w.q[0],w.q[1]); return Math.hypot(s[0]-sx,s[1]-sy)<=20?{code:w.code,v:w.v,q:w.q,line:w.line}:null;}
/* the line and the loaded stretch under a pointer */
function bmMerPick(sx,sy){
 if(!BM.ov.on.mer||!BM.r||BM.r.unread||!BM.merLoad)return null;
 var pi=bmPanAt(sx), w=bmS2W(sx,sy,pi), best=null, reach=7/BM.pan[pi].cam.z;
 bmPanViews(pi).forEach(function(v){BM.merLoad.by[v].forEach(function(line){line.pts.forEach(function(q){
  if(q[2]<2)return;var d=Math.hypot(q[0]-w[0],q[1]-w[1]);if(d<reach){reach=d;best={code:line.code,v:v,q:q,line:line};}});});});
 return best;}
function bmMerTip(h){return {t:bmMerName(h.code),b:bmRestNm(BY[h.q[3]])+' sits here, and the line is '+nerve5Of(h.q[2]).nm+'. An old map from Chinese medicine joined to your own answers, not anatomy.'};}
