/* ============================================================
   THE BOARD IN THE CENTRE OF THE COMPASS. 24 December, the owner's approved
   design ("Yeah, let's go with it", then "Build Compass"): one road of light
   in three turns round the person's own live face. The outer turn is the nine
   circles numbered 9 to 1, the two inner turns are the 21 stations in the
   order they open, the seven arcs round the face are the seven seats.

   Drawn on a canvas from the person's record and nothing else:
     the face is Source's own (SrcFace, ui/srcface.js), the app's one canvas,
       mounted here and handed back on leaving;
     a station is open as csStations says it is;
     a circle is behind, current or ahead by circleAt on coherence, the
       reading the descent's own list uses;
     a circle is held (red) only through computeSeen().inferno, which is the
       plan's own gate on that reading (sightR, ui/lock.js);
     the road bends round single points: a station that is not open yet, by how
       far the person's coherence falls short of its opening number, and a
       circle still held. Each is its own gravity well (THE WELLS below). The
       frame, its gate and the face are true and still; only the road, the
       stations, the circles and the gates move.
   Everything that can be pressed has a real button laid over it (.cb-hit), so
   the keyboard, the screen reader and the tip work as they did: a station is
   data-cs, the face is data-cl="src", a circle is data-circ, and the one
   listener on #cnclimb (ui/cone.js) answers them.
   Rest, arrival and selection motion follow the design's motion table. A
   gate opening, You walking and a circle clearing play only when the record
   itself has changed since the board last drew it. Reduced motion, quiet and
   rm draw one still frame.
   ============================================================ */
/* set while a page card draws the example board */
var CB_YOU_PLAIN=true;
var CBOARD=(function(){
 var SEATS=BANDS;
 var W=1100,H=944,M=115,CX=550,CY=459,FR=150,HR=168,G=82,TAU=Math.PI*2;
 /* three turns: half width, half height up and down, corner. Turn one is the nine circles, turns two and three the 21 stations */
 var TURNS=[{dx:402,dt:306,db:295,s:96},{dx:324,dt:258,db:248,s:136},{dx:248,dt:210,db:202,s:168}],LOOP=TURNS;
 /* EQUAL AIR ROUND THE FRAME, 25 December, his words: "Compass left/right spacing equal to top/bottom". The board takes
    the stage's own shape: the frame and its turns grow sideways on a wide stage and up and down on a tall one, the outer
    turn the most, so the frame stands the same distance from all four sides. The face, the marks and the scale are as they
    were. A shape within a few units of the drawn 1100 by 944 is the drawn one, point for point. */
 /* A FIFTH BIGGER, 26 December, his words: "increase the game board size by 20% more so it fills in that last little bit of
    the empty space". AIR is what is left round the frame, down from the drawn 115 and still equal on all four sides. */
 var AIR=26;
 function shape(boardAir,w,h){
  var ex=0,ey=0,p=2*(M-AIR);
  if(boardAir){ex=((944-p)*w/h-(1100-p))/2;ey=((1100-p)*h/w-(944-p))/2;ex=ex<4?0:ex;ey=ey<4?0:ey;}
  W=1100+2*ex;H=944+2*ey;CX=W/2;CY=459+ey;
  LOOP=TURNS.map(function(l,k){var f=(3-k)/3;return {dx:l.dx+ex*f,dt:l.dt+ey*f,db:l.db+ey*f,s:l.s};});}
 var BUF=5; /* a gate within five points of coherence catches a slow turn of light */
 /* ---------- small ---------- */
 function hx3(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16);});}
 function mixc(a,b,t){return [0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*t);});}
 function A(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+Math.max(0,Math.min(1,a)).toFixed(3)+')';}
 function cl(x,a,b){return x<a?a:x>b?b:x;}
 function bez(x1,y1,x2,y2){return function(x){x=cl(x,0,1);var u=x;for(var k=0;k<8;k++){var m=1-u,xu=3*x1*u*m*m+3*x2*u*u*m+u*u*u-x,d=3*x1*m*m+6*(x2-x1)*u*m+3*(1-x2)*u*u;if(Math.abs(d)<1e-6)break;u=cl(u-xu/d,0,1);}var m2=1-u;return 3*y1*u*m2*m2+3*y2*u*u*m2+u*u*u;};}
 /* the app's own tokens: --ease-out, --ease-move, --ease-in, --ease-land, --ease-breath */
 var EOUT=bez(.22,1,.36,1),EMOVE=bez(.4,0,.2,1),EIN=bez(.4,0,1,1),ELAND=bez(.34,1.56,.64,1);
 function rnd(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);}
 var WHITE=[255,255,255],PALE=[214,232,240],ACC=[140,203,232];

 /* ---------- geometry: three closed turns, joined by one crossover each on the axis; every turn runs the same way ---------- */
 function cubic(a,b,c,d,n){var o=[],i;n=n||28;for(i=0;i<=n;i++){var t=i/n,m=1-t;o.push([m*m*m*a[0]+3*m*m*t*b[0]+3*m*t*t*c[0]+t*t*t*d[0],m*m*m*a[1]+3*m*m*t*b[1]+3*m*t*t*c[1]+t*t*t*d[1]]);}return o;}
 function ringPath(l){var o=[],yt=CY-l.dt,yb=CY+l.db,x0=CX-l.dx,x1=CX+l.dx,r=l.s;
  function line(x,y){var a=o[o.length-1],d=Math.hypot(x-a[0],y-a[1]),n=Math.max(1,Math.round(d/8)),i;for(i=1;i<=n;i++)o.push([a[0]+(x-a[0])*i/n,a[1]+(y-a[1])*i/n]);}
  function arc(cx,cy,b0){for(var i=1;i<=24;i++){var b=b0+i/24*Math.PI/2;o.push([cx+Math.cos(b)*r,cy+Math.sin(b)*r]);}}
  o.push([CX-G,yb]);line(x0+r,yb);arc(x0+r,yb-r,Math.PI/2);line(x0,yt+r);arc(x0+r,yt+r,Math.PI);line(x1-r,yt);arc(x1-r,yt+r,Math.PI*1.5);
  line(x1,yb-r);arc(x1-r,yb-r,0);line(CX+G,yb);return o;}
 function track(p,q){q=q||p;var len=[0];for(var i=1;i<p.length;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
  var L=len[len.length-1];
  function idx(s){var lo=1,hi=p.length-1;while(lo<hi){var m=(lo+hi)>>1;if(len[m]<s)lo=m+1;else hi=m;}return lo;}
  function at(s){s=cl(s,0,L);var i=idx(s),d=len[i]-len[i-1]||1,t=(s-len[i-1])/d,a=q[i-1],b=q[i],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,ux:(b[0]-a[0])/h,uy:(b[1]-a[1])/h};}
  function sub(g,s0,s1){if(s1<=s0)return;var a=at(s0),b=at(s1),i=idx(s0);g.moveTo(a.x,a.y);for(;i<p.length&&len[i]<s1;i++)if(len[i]>s0)g.lineTo(q[i][0],q[i][1]);g.lineTo(b.x,b.y);}
  function sOf(x,y){var bd=1e9,best=0;for(var i=1;i<p.length;i++){var a=p[i-1],b=p[i],dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1,t=cl(((x-a[0])*dx+(y-a[1])*dy)/L2,0,1),d=Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t);if(d<bd){bd=d;best=len[i-1]+t*Math.sqrt(L2);}}return best;}
  return {L:L,at:at,sub:sub,sOf:sOf,raw:p,bent:q};}

 function buildRoad(){
  var yb=LOOP.map(function(l){return CY+l.db;}),rings=LOOP.map(ringPath);
  var entry=cubic([CX,H-M-2],[CX,yb[0]+14],[CX-G*.3,yb[0]],[CX-G,yb[0]]);
  var x1=cubic([CX+G,yb[0]],[CX,yb[0]],[CX,yb[1]],[CX-G,yb[1]]);
  var x2=cubic([CX+G,yb[1]],[CX,yb[1]],[CX,yb[2]],[CX-G,yb[2]]);
  var door=cubic([CX+G,yb[2]],[CX+G*.3,yb[2]],[CX,yb[2]-4],[CX,CY+HR+1]);
  var raw=entry.concat(rings[0].slice(1),x1.slice(1),rings[1].slice(1),x2.slice(1),rings[2].slice(1),door.slice(1));
  var T=track(raw);
  /* each turn's ends, read in order along the road */
  var loops,lens=[rings[0],x1,rings[1],x2,rings[2]];
  var len=[0];for(var i=1;i<raw.length;i++)len.push(len[i-1]+Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]));
  var at=entry.length-1,ends=[at];lens.forEach(function(p){at+=p.length-1;ends.push(at);});
  loops=[[0,1],[2,3],[4,5]].map(function(e){return {s0:len[ends[e[0]]],s1:len[ends[e[1]]]};});
  return {T:T,raw:raw,loops:loops,x1:(loops[0].s1+loops[1].s0)/2,x2:(loops[1].s1+loops[2].s0)/2};}

 /* ---------- THE WELLS. 25 December, owner: "The points act more like a gravity well that pull in when they don't
    have enough energy to express themselves and expand. It's probably more realistic."
    Each point is its own well and its MASS is one reading of that point, nothing shared:
      a station: the energy it lacks, 1 - CQ / its opening number (POLE_UNLOCK), and 0 once it is open. CQ against the
        opening number is the app's own rule for whether a station can express (csStations: open), and both numbers are
        on screen ("You 48%", "Opens at coherence 74"), so every well can be worked out by hand.
      a circle: held or not, as this plan may see it (csHeld, the plan's own gate), at the reading's confidence.
    Nothing read, nothing bent.
    THE SHAPE is the softened Newtonian potential, e / sqrt(d^2 + e^2): steep at the point, a long shallow tail. It is
    brought to exactly zero at a reach R (a tidal radius), so a point that lacks nothing and has no well within R sits
    on the true road. Wells add where they overlap. The framework states no potential of its own for a point
    (PLAN-torus-aura-physics.md), so this is the plain physical one.
    The pull is toward the dial: a share of the room between radius 184 (just outside the dial) and the frame,
    cap * tanh(G * sum / cap), so it can never pass a quarter of the room. It is weighted by the fourth root of how far
    out the point lies, pinned at the dial, so turns cannot cross and the inner turns still show their own wells. */
 var BEND={eps:20,reach:160,G:.6,cap:.25,rmin:184,wells:[],ease:{},gain:1};
 function phi(d){var e=BEND.eps,R=BEND.reach;if(d>=R)return 0;var k0=e/Math.sqrt(R*R+e*e);return (e/Math.sqrt(d*d+e*e)-k0)/(1-k0);}
 function plateR(th){var c=Math.cos(th),sn=Math.sin(th),a=W/2-M,b=sn<0?CY-M:H-M-CY;return Math.pow(Math.pow(Math.abs(c)/a,7)+Math.pow(Math.abs(sn)/b,7),-1/7);}
 /* how small and how faint a point is drawn in its well, both from the one mass that sinks it */
 function stationMass(st,cq,unread){return unread||st.open?0:cl(1-cq/st.at,0,1);}
 function warp(x,y){
  var dx=x-CX,dy=y-CY,r=Math.hypot(dx,dy);if(r<=BEND.rmin)return [x,y];
  var sum=0;for(var i=0;i<BEND.wells.length;i++){var w=BEND.wells[i];sum+=w.m*phi(Math.hypot(x-w.x,y-w.y));}
  if(!(sum>0))return [x,y];
  var R=plateR(Math.atan2(dy,dx)),gk=cl((r-BEND.rmin)/(R-BEND.rmin),0,1),e=cl(Math.hypot(x-CX,y-(H-M))/120,0,1),
    d=BEND.cap*Math.tanh(BEND.G*sum*BEND.gain/BEND.cap)*(R-BEND.rmin)*Math.pow(gk,.25)*e*e*(3-2*e);
  return [x-dx/r*d,y-dy/r*d];}
 /* the Field's spring for its bending ring (ui/wheel.js): w 14, damping .42, arrives a fifth past and comes back */
 function spring(u){if(u<=0)return 0;var w=14*.42,z=.42,wd=14*Math.sqrt(1-z*z)*.42,e=Math.exp(-z*w*u*1.6);return 1-e*(Math.cos(wd*u*1.6)+z*w/wd*Math.sin(wd*u*1.6));}
 function bendStep(t){
  if(!P)return;
  /* the breath is the well's: off a well there is nothing to breathe */
  var breathe=still?1:1+.11*Math.sin(t*TAU/4.2);
  var rise=still||!arriving?1:EMOVE((t-.9)/1.6);
  BEND.gain=breathe*rise;BEND.wells=[];
  /* a mass that changed on the record travels to its new figure on the spring: an opening station rises out of its well */
  P.sts.concat(P.circles).forEach(function(q){var ez=BEND.ease[q.id],m=q.mass;
   if(ez&&!still)m=Math.max(0,ez.from+(q.mass-ez.from)*spring((t-ez.t)/1.5));
   q.massNow=m;if(m>0)BEND.wells.push({id:q.id,x:q.x0,y:q.y0,m:m});});
  var raw=P.R.raw,bent=P.R.T.bent;for(var i=0;i<raw.length;i++){var q=warp(raw[i][0],raw[i][1]);bent[i][0]=q[0];bent[i][1]=q[1];}
  P.sts.concat(P.circles).forEach(function(s){var q=warp(s.x0,s.y0);s.x=q[0];s.y=q[1];});}
 /* the frame: true and still for everyone */
 function outline(){
  var x=M,y=M,w=W-2*M,h=H-2*M,r=34,pts=[];
  function ln(ax,ay,bx,by){var n=Math.ceil(Math.hypot(bx-ax,by-ay)/6);for(var i=0;i<n;i++)pts.push([ax+(bx-ax)*i/n,ay+(by-ay)*i/n]);}
  function ar(cx,cy,a0){for(var i=0;i<10;i++){var a=a0+i/10*Math.PI/2;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]);}}
  ln(x+r,y,x+w-r,y);ar(x+w-r,y+r,-Math.PI/2);ln(x+w,y+r,x+w,y+h-r);ar(x+w-r,y+h-r,0);ln(x+w-r,y+h,x+r,y+h);ar(x+r,y+h-r,Math.PI/2);ln(x,y+h-r,x,y+r);ar(x+r,y+r,Math.PI);
  return pts;}
 function trace(pts){g.beginPath();pts.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);});g.closePath();}

 /* ---------- the person, from the app's own tables ---------- */
 /* circle depth c -> colour: one rising light, frozen indigo at nine to dawn at one. No seat colour here. */
 var RAMP=[[9,[104,104,168]],[7,[110,126,190]],[5,[118,164,204]],[3,[160,206,212]],[1,[240,232,206]]];
 function ramp(c){for(var i=1;i<RAMP.length;i++){var a=RAMP[i-1],b=RAMP[i];if(c>=b[0])return mixc(a[1],b[1],(a[0]-c)/(a[0]-b[0]));}return RAMP[RAMP.length-1][1];}
 var EMBER=[240,98,92];
 /* the app's own band for a circle (circleAt, engine/data/compass.js): equal ninths under CQ_SWING_LO */
 function band(c){return [CQ_SWING_LO-c*CQ_SWING_LO/9,CQ_SWING_LO-(c-1)*CQ_SWING_LO/9];}
 /* what ties a station to a circle: its red tag is a circle's governor word, or a descent row of that name carrying a layer */
 function person(){
  /* NO PLACE UNTIL THE FIGURE IS IN, 1 January 2027. One story and no law
     answered computes 0, and 0 stood a new person at the ninth place down.
     cqFigure is the one door: null until every law is answered. */
  var r=computeSeen(),unread=cqFigure(r)===null,T0=csStations(),cq=unread?0:clamp(r.CQ,0,100);
  /* THE PLACE IS READ OFF COHERENCE, 1 January. It was read off expression,
     which is coherence with the shadow's pull taken off, so a person at 37
     stood deeper than one at 20 */
  var here=unread?null:circleAt(cq),depth=here?here.c:null;
  /* the best coherence this record has shown, now or in a history row: an
     adventure found stays found when the reading drops */
  var best=unread?NaN:((CURP&&CURP.history)||[]).reduce(function(m,h){return typeof h.cq==='number'&&h.cq>m?h.cq:m;},cq);
  var held=csHeld(r);
  var walk=T0.slice().sort(function(a,b){return a.at-b.at||a.i-b.i;});
  var R=buildRoad();R.T=track(R.raw,R.raw.map(function(p){return [p[0],p[1]];}));var T=R.T,L0=R.loops[0],n0=(L0.s1-L0.s0)/9;
  var circles=[];for(var i=0;i<9;i++){var c=9-i,a=L0.s0+i*n0,b=a+n0,m=a+n0/2,q=T.at(m);
   circles.push({c:c,s0:a,s1:b,m:m,x:q.x,y:q.y,col:ramp(c),held:held[c]!==undefined,conf:held[c]||0,
    here:depth===c,behind:!unread&&(depth===null||c>depth),list:[],found:!!MED_ADV[c]&&medFound(c,best)});}
  circles.forEach(function(c){c.x0=c.x;c.y0=c.y;c.id='c'+c.c;c.mass=c.held?cl(c.conf,0,1):0;c.massNow=c.mass;});
  var slots=[];[12,9].forEach(function(n,k){var lp=R.loops[k+1],len=lp.s1-lp.s0;for(var j=0;j<n;j++){var f=k===0?.074+j*.079:(j+.5)/n,s=lp.s0+f*len,q=T.at(s);slots.push({s:s,x:q.x,y:q.y,k:k});}});
  var sts=walk.map(function(s,i){var sl=slots[i],p=compassPoleOf(s.k)||{};var t=csTies(p.dn);
   return {i:s.i,nm:s.nm,seat:s.seat,k:SEATS.indexOf(s.seat),at:s.at,dn:p.dn,ties:t,open:s.open,done:s.done,code:s.code,x:sl.x,y:sl.y,x0:sl.x,y0:sl.y,s:sl.s,id:'s'+s.i};});
  sts.forEach(function(s){s.mass=stationMass(s,cq,unread);s.massNow=s.mass;});
  sts.forEach(function(s){s.ties.forEach(function(c){circles[9-c].list.push(s.nm);});});
  var at=function(n){return sts.filter(function(s){return s.seat===n;});};
  var gates=SEATS.map(function(n,k){var l=at(n),s;
   if(k===0)s=l[0].s-48;
   else{var prev=at(SEATS[k-1]),pl=prev[prev.length-1];s=pl.s<R.x2&&l[0].s>R.x2?R.x2:(pl.s+l[0].s)/2;}
   return {k:k,s:s,at:l[0].at,open:l.some(function(z){return z.open;})};});
  var courts=SEATS.map(function(n,k){var l=at(n);return {k:k,nm:n,col:hx3(PAL[n]),mid:hx3(FLOW_MID[n]),s0:k===0?R.x1:gates[k].s,s1:k===6?T.L:gates[k+1].s,
    share:l.filter(function(s){return s.open;}).length/l.length,list:l};});
  var next=sts.filter(function(s){return !s.open;})[0]||null,nextC=null,you;
  if(depth!==null){
   /* inside the nine: how far through this circle's own band */
   var cc=circles[9-depth],bd=band(depth),f=cl((cq-bd[0])/(bd[1]-bd[0]),0,1);
   you=f<.5?cc.s0+20+(f/.5)*(cc.m-52-cc.s0-20):cc.m+52+((f-.5)/.5)*(cc.s1-18-cc.m-52);
   nextC=depth>1?depth-1:0; /* 0 is the way out */
  }else if(unread)you=2;
  else if(!next)you=T.L;
  else{var open=sts.filter(function(s){return s.open;});
   var gate=gates.filter(function(g){return g.at===next.at&&!g.open;})[0],nS=gate?gate.s:next.s-34;
   if(!open.length)you=L0.s1+(nS-66-L0.s1)*cl((cq-CQ_SWING_LO)/(next.at-CQ_SWING_LO),0,1);
   else{var aL=Math.max.apply(null,open.map(function(s){return s.at;})),sL=Math.max.apply(null,open.map(function(s){return s.s;}));
    var fr=cl((cq-aL)/(next.at-aL),0,1),a2=sL+46,b2=nS-24;if(b2<a2)a2=b2=(sL+nS)/2;you=a2+(b2-a2)*fr;}}
  var su=cqSuff(r);
  return {key:S.who+'|'+clId(),cq:cq,unread:unread,depth:depth,dq:unread?0:r.DQ,rad:r.radiance,hue:auraHue(r),dark:r.darkB,benign:r.benign,r:r,R:R,sts:sts,gates:gates,courts:courts,circles:circles,next:next,you:you,
    /* the figure as the page says it everywhere: the dash while nothing is read, the word while laws are open, else the percent */
    cqt:unread?'\u2013':(su.show?fmtPct('cq',r.CQ):su.word),
    courtAt:function(s){if(s<R.loops[0].s1+1){var i=cl(Math.floor((s-L0.s0)/n0),0,8);return {k:-1,col:circles[i].col,mid:circles[i].col};}
     if(s<R.x1)return {k:-1,col:ramp(1),mid:ramp(1)};for(var k=6;k>=0;k--)if(s>=courts[k].s0)return courts[k];return courts[0];}};}

 /* ---------- the station marks: the app's own law glyphs, one ink ---------- */
 var IMG={},MARKS_UP=null;
 function loadMarks(){
  if(MARKS_UP)return MARKS_UP;
  var jobs=[];csStations().forEach(function(s){
   var h=csMarkOf(s,96);['#FFFFFF','#B9C9D1','#0B1216'].forEach(function(col){
    var src=h.replace(/fill="(?!none)[^"]*"/g,'fill="'+col+'"').replace(/stroke="(?!none)[^"]*"/g,'stroke="'+col+'"').replace(/currentColor/g,col);
    if(!/xmlns=/.test(src))src=src.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
    var im=new Image();IMG[s.i+col]=im;jobs.push(new Promise(function(res){im.onload=res;im.onerror=res;}));
    im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);});});
  return MARKS_UP=Promise.all(jobs);}

 /* ---------- state of the piece ---------- */
 var P=null,cv,g,host=null,face,hits,btns={},S1=1,DPR=1,WP=1100,HP=944,OX=0,OY=0,STK=false;
 var t0=0,selC=0,cwake={},selI=-1,selT=0,hoverI=-1,hoverC=0,still=false,arriving=false,wakeT={},raf=0,deliverAt=-1e9,youAnim=null,releaseAt={},ans=null,USED=[],hoverL=''; var drawnAt=0;
 /* what each person's board last drew, so a change that really happened to the record can be played once */
 var MEM={};
 var DRAW=2.3,sounded=false;

 function seatLight(c,t){return mixc(c,WHITE,t===undefined?.3:t);}
 function path(fn,w,col,cap){g.beginPath();fn();g.lineWidth=w;g.strokeStyle=col;g.lineCap=cap||'round';g.lineJoin='round';g.stroke();}
 function disc(x,y,r,fill){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=fill;g.fill();}
 function ring(x,y,r,w,col,a0,a1){g.beginPath();g.arc(x,y,r,a0||0,a1===undefined?TAU:a1);g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.stroke();}
 function glow(x,y,r,col,a){var gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,A(col,a));gr.addColorStop(.4,A(col,a*.35));gr.addColorStop(1,A(col,0));g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);}
 function rr(x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);}

 /* ---------- 1. no air ---------- */
 /* This painted an opaque wash under the board, lit at the corners by the darkest seat's colour, so the
    Compass stood on olive and red while the Field and the Body stood on the room the same number draws. The
    owner, 25 December, said yes to matching. The canvas stays clear now and the ground is the stage's own
    still (envStagePaint, ui/envfx.js), which also ends a full ground redraw twelve times a second. */

 /* ---------- 2. the plate and the courts ---------- */
 function plate(){
  var x=M,y=M,w=W-2*M,h=H-2*M;
  var bent=outline();
  trace(bent);g.fillStyle='rgba(8,12,15,.56)';g.fill();
  var gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(214,236,246,.62)');gr.addColorStop(.3,'rgba(190,216,228,.34)');gr.addColorStop(1,'rgba(190,216,228,.26)');
  trace(bent);g.lineWidth=1.6;g.strokeStyle=gr;g.stroke();
  g.save();
  var yb=y+h;g.fillStyle='#0B0F12';g.fillRect(CX-25,yb-3,50,5);
  var c=P.circles[0].col;g.save();g.globalCompositeOperation='lighter';
  var lg=g.createLinearGradient(0,yb,0,yb-70);lg.addColorStop(0,A(c,.34));lg.addColorStop(1,A(c,0));g.fillStyle=lg;g.beginPath();g.moveTo(CX-58,yb);g.lineTo(CX-20,yb-70);g.lineTo(CX+20,yb-70);g.lineTo(CX+58,yb);g.fill();g.restore();
  [-1,1].forEach(function(d){path(function(){g.moveTo(CX+d*58,yb);g.lineTo(CX+d*27,yb);g.lineTo(CX+d*27,yb-34);},2.2,A(seatLight(c,.55),.95));disc(CX+d*27,yb-40,2.6,A(seatLight(c,.7),.95));});
  for(var i=0;i<3;i++)path(function(){g.moveTo(CX-17+i*3,yb-9-i*9);g.lineTo(CX-9+i,yb-9-i*9);g.moveTo(CX+9-i,yb-9-i*9);g.lineTo(CX+17-i*3,yb-9-i*9);},1.6,A(seatLight(c,.5),.7-.18*i));
  g.restore();}
 function bed(a,b,col,litness,w){
  var T=P.R.T,edge=A(mixc([96,116,128],col,litness>0?w:.45),litness>0?.17+.2*litness:.16),fill=mixc([12,17,21],col,litness>0?.15*litness:.05);
  path(function(){T.sub(g,a,b);},33,edge,'butt');path(function(){T.sub(g,a,b);},30.6,A(fill,.97),'butt');}
 function courtBeds(t){
  var T=P.R.T,L0=P.R.loops[0];
  /* the road in, the nine stretches, the way out */
  bed(2,L0.s0,P.circles[0].col,P.depth===null||P.depth<9?1:.5,1);
  P.circles.forEach(function(c){var w=cw(c,t),lit=c.behind?w:c.here?.55:0;bed(c.s0+4,c.s1-4,c.col,lit,1);
   if(c.held){var gr=.5+.5*Math.sin((still?0:t)*TAU/4.2+c.c);path(function(){T.sub(g,c.s0+6,c.s1-6);},33,A(EMBER,.12+.07*gr),'butt');}});
  bed(L0.s1,P.courts[0].s0,ramp(1),P.depth===null?1:0,1);
  P.courts.forEach(function(c){
   var w=wake(c,t),open=c.share>0||P.gates[c.k].open,a=c.s0+(c.k?7:0),b=c.s1-(c.k<6?7:0);
   bed(a,b,c.col,open?w:0,w);});}
 function cw(c,t){var w=cwake[c.c];return w===undefined?1:EOUT((t-w)/.9);}
 /* 1 when a court is awake; rises over 900 ms from the moment its gate opened */
 function wake(c,t){var w=wakeT[c.k];return w===undefined?1:EOUT((t-w)/.9);}

 /* ---------- 3. the road ---------- */
 function roadAhead(from){
  var T=P.R.T,L0=P.R.loops[0],seg=function(a,b,col){a=Math.max(a,from,2);if(b>a)path(function(){T.sub(g,a,b);},1.6,A(mixc(col,WHITE,.15),.46),'butt');};
  seg(2,L0.s0,P.circles[0].col);P.circles.forEach(function(c){seg(c.s0,c.s1,c.col);});seg(L0.s1,P.courts[0].s0,ramp(1));
  P.courts.forEach(function(c){seg(c.s0,c.s1,c.col);});}
 function roadFront(from,t){
  if(!P.next)return;var T=P.R.T,s=P.sts.filter(function(z){return z.i===P.next.i;})[0],to=P.depth===null?s.s:P.depth>1?P.circles[9-(P.depth-1)].s0:P.R.x1;if(to-from<24)return;
  path(function(){T.sub(g,from,to);},2,A(ACC,.62));
  for(var q=from+44;q<to-30;q+=58){var a=T.at(q),nx=-a.uy,ny=a.ux,br=still?.7:.55+.45*Math.max(0,Math.sin(t*TAU/6-(q-from)/90));
   path(function(){g.moveTo(a.x-a.ux*5+nx*6,a.y-a.uy*5+ny*6);g.lineTo(a.x+a.ux*2,a.y+a.uy*2);g.lineTo(a.x-a.ux*5-nx*6,a.y-a.uy*5-ny*6);},2,A(ACC,br));}}
 function walkSeg(a,b,col,mid){var T=P.R.T;if(b<=a)return;
  path(function(){T.sub(g,a,b);},15,A(col,.13),'butt');
  path(function(){T.sub(g,a,b+.6);},5,A(mixc(mid,col,.55),1),'butt');
  path(function(){T.sub(g,a,b+.6);},1.3,A(seatLight(col,.65),.85),'butt');}
 function roadWalked(to){
  var T=P.R.T,L0=P.R.loops[0];
  walkSeg(2,Math.min(L0.s0,to),P.circles[0].col,P.circles[0].col);
  /* the rising light: each stretch is shaded from its own colour into the next */
  P.circles.forEach(function(c){var nx=c.c>1?ramp(c.c-1):ramp(1),n=5,d=(c.s1-c.s0)/n;
   for(var i=0;i<n;i++){var col=mixc(c.col,nx,i/n);walkSeg(c.s0+i*d,Math.min(c.s0+(i+1)*d,to),col,col);}});
  walkSeg(L0.s1,Math.min(P.courts[0].s0,to),ramp(1),ramp(1));
  P.courts.forEach(function(c){walkSeg(c.s0,Math.min(c.s1,to),c.col,c.mid);});
  var s=T.at(2);disc(s.x,s.y,2.5,A(seatLight(P.circles[0].col,.6),1));}
 /* the living current: light travelling the walked road toward You, one comet every 7 s of road */
 function current(t,to){
  if(still||to<60)return;
  /* the Field's own rule for its threads (ui/wheel.js pulseRate): the current runs on DQ, .7 slack to 1.5 heavy */
  var T=P.R.T,V=64*(.7+.8*cl(P.dq/100,0,1)),GAP=420,LEN=92,n=Math.ceil((to+LEN)/GAP)+1;
  g.save();g.globalCompositeOperation='lighter';
  for(var i=0;i<n;i++){var head=((t*V)%GAP)+i*GAP;if(head-LEN>to)continue;
   for(var j=0;j<12;j++){var s1=head-j*LEN/12,s0=s1-LEN/12;if(s0<2||s1>to)continue;var k=1-j/12,c=P.courtAt(s0);
    path(function(){T.sub(g,s0,s1+.5);},2+3.4*k,A(seatLight(c.col,.25+.6*k),.7*k*k),'butt');}
   if(head>4&&head<to){var q=T.at(head),c2=P.courtAt(head);glow(q.x,q.y,17,c2.col,.5);disc(q.x,q.y,2.3,'rgba(255,255,255,.95)');}}
  g.restore();}
 /* motes adrift on the walked road; the last stretch gathers into You. Far courts keep a very slow faint dust */
 function motes(t,to){
  var T=P.R.T,tt=still?0:t;
  g.save();g.globalCompositeOperation='lighter';
  var n=Math.round(to/34);
  for(var i=0;i<n;i++){var v=9+rnd(i)*9,s=(rnd(i+5)*to+tt*v)%to,q=T.at(s),off=(rnd(i+9)-.5)*24+Math.sin(tt*.6+i)*3,c=P.courtAt(s),
    fade=cl(s/60,0,1)*cl((to-s)/40,0,1);
   disc(q.x-q.uy*off,q.y+q.ux*off,.7+rnd(i+2)*1.1,A(seatLight(c.col,.55),(.28+.4*rnd(i+3))*fade));}
  var far=T.L-to,m=Math.round(far/62);
  for(var j=0;j<m;j++){var s2=to+((rnd(j+40)*far+tt*2.2)%far),q2=T.at(s2),o2=(rnd(j+41)-.5)*26,tw=.5+.5*Math.sin(tt*.35+j*2.1);
   disc(q2.x-q2.uy*o2,q2.y+q2.ux*o2,.9,A(PALE,.07+.11*tw));}
  g.restore();}

 /* ---------- 4. gates ---------- */
 function posts(s,h,col,shutA,open,next){var q=P.R.T.at(s),nx=-q.uy,ny=q.ux;
  [-1,1].forEach(function(d){var px=q.x+nx*h*d,py=q.y+ny*h*d;path(function(){g.moveTo(px-q.ux*5,py-q.uy*5);g.lineTo(px+q.ux*5,py+q.uy*5);},3,A(col,shutA));
   if(open<1){var reach=h*(1-open);path(function(){g.moveTo(px,py);g.lineTo(px-nx*reach*d,py-ny*reach*d);},1.6,A(col,next?.95:shutA*.8));}});return q;}
 /* the boundaries of the nine, and the way out at the top of them */
 function thresholds(t,trailTo){
  P.circles.forEach(function(c,i){if(i===0)return;var from=P.circles[i-1],passed=from.behind,next=P.depth!==null&&from.here;
   var w=cwake[from.c],op=passed?(w===undefined?1:EOUT((t-w)/.6)):0,col=passed&&trailTo>c.s0?seatLight(c.col,.3):next?ACC:mixc([120,140,150],c.col,.45);
   var q=posts(c.s0,17,col,passed||next?1:.6,op,next);
   if(next)shimmer(q.x,q.y,21,t);
   if(w!==undefined&&t-w<1.1&&!still){var u=EOUT((t-w)/1.1);ring(q.x,q.y,8+30*u,2*(1-u)+.4,A(seatLight(c.col,.5),.8*(1-u)));}});
  /* the way out of the nine: two lintels on the axis */
  var out=P.depth===null,q=P.R.T.at(P.R.x1),col=out?[248,240,214]:[120,140,150],nx=-q.uy,ny=q.ux,next=P.depth===1;
  [-7,7].forEach(function(o){var cx=q.x+q.ux*o,cy=q.y+q.uy*o;[-1,1].forEach(function(d){path(function(){g.moveTo(cx+nx*19*d,cy+ny*19*d);g.lineTo(cx+nx*(out?11:0)*d,cy+ny*(out?11:0)*d);},out?2.4:1.6,A(next?ACC:col,out?.95:.6));});});
  if(out){g.save();g.globalCompositeOperation='lighter';glow(q.x,q.y,30,[248,236,200],.22);g.restore();}
  var w1=cwake[1];if(w1!==undefined&&t-w1<1.1&&!still){var u=EOUT((t-w1)/1.1);ring(q.x,q.y,10+34*u,2*(1-u)+.4,A([255,244,214],.85*(1-u)));}}
 /* a circle's own mark: a well (two rings) carrying its depth number. Nine of them, mirrored, one at the crown of the turn */
 function wells(t,trailTo,appear){
  var k=KS();
  P.circles.forEach(function(c){
   var x=c.x,y=c.y,passed=c.behind&&trailTo>=c.m-2,pop=1;
   if(appear!==undefined&&c.behind){var th=hitT(c.m);pop=.82+.18*ELAND((appear-th)/.36);passed=passed&&appear>=th;}
   var w=cwake[c.c],u=w===undefined?1:EOUT((t-w)/.9);if(w!==undefined&&passed)pop=.82+.18*ELAND((t-w)/.4);
   var R=21*k*pop*(1-.4*c.massNow),br=still?.5:.5+.5*Math.sin(t*TAU/4.2);
   if(c.held){g.save();g.globalCompositeOperation='lighter';glow(x,y,R*2.7,EMBER,.55+.18*br);g.restore();}
   disc(x,y,R+3,'#090D10');
   if(passed){var gr=g.createRadialGradient(x,y-R*.4,1,x,y,R);gr.addColorStop(0,A(seatLight(c.col,.7),u));gr.addColorStop(1,A(c.col,u));disc(x,y,R,'#121A20');disc(x,y,R,gr);
    ring(x,y,R-4.5*k,1,'rgba(10,16,20,.32)');}
   else{var eg=g.createRadialGradient(x,y,1,x,y,R);eg.addColorStop(0,A(c.col,c.here?.45:.2));eg.addColorStop(1,A(c.col,c.here?.14:.05));disc(x,y,R,eg);
    ring(x,y,R,c.here?2.4:1.5,A(seatLight(c.col,c.here?.5:.1),c.here?1:.74));ring(x,y,R-4.5*k,1,A(c.col,.34));}
   g.font='700 '+Math.round(18*k)+'px Onest';g.textAlign='center';g.textBaseline='middle';
   g.fillStyle=passed?'#0B1216':c.here?'#FFFFFF':A(seatLight(c.col,.55),.92);g.fillText(String(c.c),x,y+1);
   if(c.here){for(var j=0;j<2;j++){var p=still?j*.5:((t/4.2)+j*.5)%1;ring(x,y,R+4+16*p,1.4,A(seatLight(c.col,.5),.75*(1-p)));}}
   if(c.held){ /* still running: three arcs of ember that never quite settle */
    for(var q=0;q<3;q++){var an=q*TAU/3+(still?.3:t*TAU/26+c.c),fl=still?1:.8+.2*Math.sin(t*TAU/2.8+q*2.1+c.c);ring(x,y,R+6.5*k,3.6,A(EMBER,fl),an,an+1.55);}}
   if(tied(c.c))marker(x,y,R+12*k,t);
   var rel=releaseAt[c.c];if(rel!==undefined&&!still){var v=(t-rel)/1.2;if(v>0&&v<1){var an2=-Math.PI/2;ring(x,y,R+6.5*k,2.6,A(EMBER,1-v),an2+v*3,an2+v*3+(1-v)*TAU);ring(x,y,R+8+34*EOUT(v),2*(1-v)+.3,A([255,226,210],.8*(1-v)));}}});}
 /* THE NINE SMALL RINGS, one beside each level, toward the middle of the
    board. Empty and silent until that level's adventure is found, then filled
    with its picture. No lock, no count, no price. */
 function ringAt(c){var dx=CX-c.x,dy=CY-c.y,d=Math.hypot(dx,dy)||1,o=(21+22)*KS();return {x:c.x+dx/d*o,y:c.y+dy/d*o};}
 var ADVPIC={};
 function advPic(level){
  var id=MED_ADV[level].art,c=ADVPIC[id];
  if(!c){c=ADVPIC[id]=document.createElement('canvas');c.width=300;c.height=105;BADGEART.still(id,c);}
  return c;}
 function advRings(){
  var k=KS();
  P.circles.forEach(function(c){
   var p=ringAt(c),R=(c.found?15:8)*k;
   disc(p.x,p.y,R+2,'#090D10');
   if(c.found){var pic=advPic(c.c),s=2*R/pic.height;
    g.save();g.beginPath();g.arc(p.x,p.y,R,0,TAU);g.clip();g.drawImage(pic,p.x-pic.width*s/2,p.y-R,pic.width*s,2*R);g.restore();
    ring(p.x,p.y,R,2,'rgba(98,226,176,.95)');}
   else ring(p.x,p.y,R,1.3,A(seatLight(c.col,.4),.6));});}
 function tied(c){if(selC)return selC===c;if(hoverC===c)return true;var id=hoverI>=0?hoverI:selI;var s=P.sts.filter(function(z){return z.i===id;})[0];return !!(s&&s.ties.indexOf(c)>=0);}
 /* the one "this is chosen" sign, for a station and for the circles tied to it */
 function marker(x,y,r,t){var sa=EOUT((t-selT)/.28);ring(x,y,r-3,1.3,'rgba(246,242,234,'+(.85*sa)+')');
  for(var q=0;q<4;q++){var an=q*Math.PI/2+(still?0:(t-selT)*.25);ring(x,y,r+2,1.6,A(ACC,.9*sa),an-.17,an+.17);}}
 /* when in the arrival the drawing trail reaches road length s */
 function hitT(s){var u=cl(s/Math.max(1,P.you),0,1);for(var i=0;i<=60;i++){if(EMOVE(i/60)>=u)return .35+DRAW*i/60;}return .35+DRAW;}
 function gates(t,trailTo){
  var T=P.R.T;
  P.gates.forEach(function(gt){
   var q=T.at(gt.s),c=P.courts[gt.k],nx=-q.uy,ny=q.ux,h=17,isNext=P.next&&!gt.open&&gt.at===P.next.at;
   var w=wakeT[gt.k],op=gt.open?(w===undefined?1:EOUT((t-w)/.6)):0;
   var col=gt.open&&trailTo>gt.s?seatLight(c.col,.45):isNext?ACC:[118,138,148];
   /* two posts stay; the bar between them is the shut gate and withdraws into them as it opens */
   [-1,1].forEach(function(d){var px=q.x+nx*h*d,py=q.y+ny*h*d;
    path(function(){g.moveTo(px-q.ux*5,py-q.uy*5);g.lineTo(px+q.ux*5,py+q.uy*5);},3,A(col,gt.open||isNext?1:.6));});
   if(op<1){var reach=h*(1-op);[-1,1].forEach(function(d){path(function(){g.moveTo(q.x+nx*h*d,q.y+ny*h*d);g.lineTo(q.x+nx*(h-reach)*d,q.y+ny*(h-reach)*d);},1.6,A(col,isNext?.95:.55));});}
   if(w!==undefined&&t-w<1.1&&!still){var u=EOUT((t-w)/1.1);ring(q.x,q.y,8+30*u,2*(1-u)+.4,A(seatLight(c.col,.5),.8*(1-u)));}
   /* within reach : the Field's iridescent rim, one slow turn of hue on the gate and nowhere else */
   if(isNext&&P.depth===null&&gt.at-P.cq<=BUF&&gt.at>P.cq)shimmer(q.x,q.y,21,t);});}
 function shimmer(x,y,r,t){
  var a=(still?0:t)*TAU/8,cg=g.createConicGradient(a,x,y);
  ['#8CCBE8','#9CF2D4','#F4E3A6','#E7B7E8','#8CCBE8'].forEach(function(c,i){cg.addColorStop(i/4,c);});
  g.save();g.globalAlpha=.8+.2*Math.sin((still?0:t)*TAU/4.2);ring(x,y,r,1.6,cg);g.restore();}

 /* ---------- 5. stations: precise instruments on the road ---------- */
 function mark(s,col,x,y,sz,a){var im=IMG[s.i+col];if(!im)return;g.globalAlpha=a===undefined?1:a;g.drawImage(im,x-sz/2,y-sz/2,sz,sz);g.globalAlpha=1;}
 function KS(){return cl(.86/S1,1,STK?1.6:1.3);}
 function stations(t,trailTo,appear){
  var k=KS();
  P.sts.forEach(function(s,i){
   var c=P.courts[s.k],open=s.open&&trailTo>=s.s-2,next=P.next&&s.i===P.next.i&&P.depth===null,sel=s.i===selI,x=s.x,y=s.y;
   var ap=appear===undefined?1:EOUT((appear-.2-i*.031)/.38);if(ap<=0)return;g.save();g.globalAlpha=ap;
   var w=wakeT[s.k],pop=1;if(open&&w!==undefined){pop=.8+.2*ELAND((t-w-.25)/.4);}
   /* a station in its well is smaller and dimmer by the same number that sinks it */
   var m=s.massNow,R=17*k*pop*(1-.4*m),G2=22*k*pop*(1-.4*m);ap*=1-.5*m;g.globalAlpha=ap;s.rd=R;s.al=ap;
   if(open){
    disc(x,y,R+2,'#0A1014');disc(x,y,R,A(c.col,.14));ring(x,y,R,2,A(seatLight(c.col,.22),1));mark(s,'#FFFFFF',x,y,G2,ap);
   }else if(next){
    disc(x,y,R+2,'#0A1014');disc(x,y,R,'#0F222C');ring(x,y,R,1.8,A(ACC,1));
    if(s.at-P.cq<=BUF)shimmer(x,y,R+5,t);
    mark(s,'#FFFFFF',x,y,G2,ap);
   }else{ /* not yet: the same size, its own colour held low, fully legible */
    disc(x,y,R+2,'#0A0F12');disc(x,y,R,A(mixc([20,28,33],c.col,.1),1));ring(x,y,R,1.3,A(mixc([168,192,204],c.col,.55),.66));
    mark(s,'#B9C9D1',x,y,G2,ap*.92);
   }
   if(s.done){disc(x+13,y+13,5,'#F6F2EA');}
   if(s.i===hoverI&&!sel)ring(x,y,R+8,1.4,'rgba(246,242,234,.9)');
   if(sel||(selC&&s.ties.indexOf(selC)>=0))marker(x,y,R+12,t);
   g.restore();});}

 /* ---------- 6. the soul's housing: seven arcs, one per court, in the order of the walk ---------- */
 var DOOR=11*Math.PI/180;
 function segA(k){var span=(TAU-2*DOOR)/7,a0=Math.PI/2+DOOR+k*span;return [a0+.032,a0+span-.032];}
 function arrival(t){ /* the last step: light rising into the door */
  var y0=warp(CX,CY+LOOP[2].db)[1],y1=CY+HR+6,whole=P.cq>=99.5;g.save();g.globalCompositeOperation='lighter';
  var lg=g.createLinearGradient(0,y0+6,0,y1);lg.addColorStop(0,'rgba(248,236,206,0)');lg.addColorStop(1,'rgba(248,236,206,'+(whole?.4:.15+.04*(still?0:Math.sin(t*TAU/5.6)))+')');
  g.fillStyle=lg;g.beginPath();g.moveTo(CX-13,y0+6);g.lineTo(CX-31,y1);g.lineTo(CX+31,y1);g.lineTo(CX+13,y0+6);g.fill();g.restore();}
 function housing(t,appear){
  var whole=P.courts.every(function(c){return c.share>=1;})&&P.cq>=99.5;
  g.save();g.globalCompositeOperation='lighter';var gr=g.createRadialGradient(CX,CY,HR,CX,CY,HR*1.5);gr.addColorStop(0,A(P.hue,.34*P.rad));gr.addColorStop(.3,A(P.hue,.12*P.rad));gr.addColorStop(1,A(P.hue,0));g.fillStyle=gr;g.beginPath();g.arc(CX,CY,HR*1.5,0,TAU);g.arc(CX,CY,HR,0,TAU,true);g.fill();g.restore();
  disc(CX,CY,HR+9,'#080C0F');
  ring(CX,CY,HR+9,1,'rgba(196,224,236,.16)');
  P.courts.forEach(function(c,k){
   var a=segA(k),full=c.share>=1,u=appear===undefined?1:EMOVE((appear-.9-k*.062)/.7),sh=c.share*u*wake(c,t);
   ring(CX,CY,HR,7,'rgba(150,178,192,.14)',a[0],a[1]);
   if(sh>0){var end=a[0]+(a[1]-a[0])*sh,breath=still?0:Math.sin(t*TAU/5.6-k*.35),lit=deliverLit(k,t);
    ring(CX,CY,HR,7,A(seatLight(c.col,.12+.5*lit),1),a[0],end);
    g.save();g.globalCompositeOperation='lighter';ring(CX,CY,HR,13,A(c.col,.09+.04*breath+.35*lit),a[0],end);g.restore();
    if(full&&sh>=.999)ring(CX,CY,HR+8,1.2,A(seatLight(c.col,.35),.75+.25*lit),a[0],a[1]);
    else{var tip={x:CX+Math.cos(end)*HR,y:CY+Math.sin(end)*HR};disc(tip.x,tip.y,3,'#fff');}
   }
  });
  /* the door the road comes in by; at whole it closes  */
  if(whole){ring(CX,CY,HR,7,'#FFF4D8',Math.PI/2-DOOR,Math.PI/2+DOOR);ring(CX,CY,HR+8,1.2,'#FFF4D8');}
  else [-1,1].forEach(function(d){var a=Math.PI/2+d*DOOR;path(function(){g.moveTo(CX+Math.cos(a)*(HR-8),CY+Math.sin(a)*(HR-8));g.lineTo(CX+Math.cos(a)*(HR+13),CY+Math.sin(a)*(HR+13));},2.4,'rgba(220,238,246,.8)');});
 }
 /* a finished court sends its light home: one at a time, from its stretch of road into its arc */
 function complete(){return P.courts.filter(function(c){return c.share>=1;});}
 function homeOf(c){var T=P.R.T,q=T.at((c.s0+c.s1)/2),a=segA(c.k),m=(a[0]+a[1])/2;return {from:q,to:{x:CX+Math.cos(m)*(HR+2),y:CY+Math.sin(m)*(HR+2)},m:m};}
 function deliverPhase(c,i,t){ /* 0..1 while this court's light is in the air, else -1 */
  if(still)return -1;var D=1.5;
  if(deliverAt>-1e8){var u=(t-deliverAt-i*.42)/D;if(u>0&&u<1.45)return u;}
  var cyc=13,u2=((t-4.2-i*1.9)%cyc+cyc)%cyc/D;return t>4.2+i*1.9&&u2<1.45?u2:-1;}
 function deliverLit(k,t){var l=complete();for(var i=0;i<l.length;i++)if(l[i].k===k){var u=deliverPhase(l[i],i,t);if(u>.8&&u<1.45)return Math.sin((u-.8)/.65*Math.PI);}return 0;}
 function deliveries(t){
  var T=P.R.T,z=1;g.save();g.globalCompositeOperation='lighter';
  complete().forEach(function(c,i){
   var u=deliverPhase(c,i,t);if(u<0||u>1.25)return;var h=homeOf(c),a=h.from,b={x:CX+(h.to.x-CX)*z,y:CY+(h.to.y-CY)*z};
   var lit=u<.3?EOUT(u/.3):1-EIN(cl((u-.3)/.55,0,1));
   if(lit>0){path(function(){T.sub(g,c.s0+4,c.s1-4);},12,A(c.col,.34*lit),'butt');path(function(){T.sub(g,c.s0+4,c.s1-4);},4,A(seatLight(c.col,.6),.8*lit),'butt');}
   if(u>1)return;
   var cx=CX+Math.cos(h.m)*(HR*z+110),cy=CY+Math.sin(h.m)*(HR*z+80);
   var pt=function(v){var m=1-v;return {x:m*m*a.x+2*m*v*cx+v*v*b.x,y:m*m*a.y+2*m*v*cy+v*v*b.y};};
   /* one tapered blade of light, tail to head, so it never breaks into beads */
   var pts=[],j,N=24;for(j=0;j<=N;j++)pts.push(pt(EMOVE(cl(u-.42+.42*j/N,0,1))));
   var L=[],Rt=[];pts.forEach(function(q,i){var n=pts[Math.min(N,i+1)],m=pts[Math.max(0,i-1)],dx=n.x-m.x,dy=n.y-m.y,d=Math.hypot(dx,dy)||1,w=.3+4*Math.pow(i/N,1.6);L.push([q.x-dy/d*w,q.y+dx/d*w]);Rt.push([q.x+dy/d*w,q.y-dx/d*w]);});
   if(Math.hypot(pts[N].x-pts[0].x,pts[N].y-pts[0].y)>2){var lg=g.createLinearGradient(pts[0].x,pts[0].y,pts[N].x,pts[N].y);lg.addColorStop(0,A(c.col,0));lg.addColorStop(1,A(seatLight(c.col,.55),.95));
    g.beginPath();L.concat(Rt.reverse()).forEach(function(q,i){i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.closePath();g.fillStyle=lg;g.fill();}
   var p0=pt(EMOVE(u));glow(p0.x,p0.y,30,c.col,.8);disc(p0.x,p0.y,3.6,'#fff');});
  g.restore();}

 /* ---------- 7. You ---------- */
 function youDraw(s,t,land){
  var q=P.R.T.at(s),br=still?.5:.5+.5*Math.sin(t*TAU/4.2-Math.PI/2),k=land===undefined?1:land,x=q.x,y=q.y,c=P.courtAt(s).col;
  g.save();g.globalCompositeOperation='lighter';
  glow(x,y,46+10*br,mixc(c,WHITE,.4),(.34+.16*br)*k);
  /* the Field's shell, in small: two tilted orbits turning opposite ways */
  var a=still?.5:t*TAU/11;
  [[a,1],[-a*.8+1.9,.8]].forEach(function(e){g.beginPath();g.ellipse(x,y,(24+2*br)*k,9*k,e[0],0,TAU);g.lineWidth=1;g.strokeStyle=A(seatLight(c,.55),.5*e[1]*k);g.stroke();});
  g.restore();
  ring(x,y,(14+1.6*br)*k,1.6,'rgba(255,255,255,'+(.92*k)+')');
  disc(x,y,(8.5+.9*br)*k,'#FFFFFF');}

 /* ---------- 8. words: only You, the next number, and a chosen station ---------- */
 function pill(x,y,text,kind,a){
  g.save();g.globalAlpha=a===undefined?1:a;var fz=FZ();g.font='600 '+fz+'px Onest';var w=g.measureText(text).width+1.5*fz,h=1.8*fz;
  rr(x-w/2,y-h/2,w,h,h/2);g.fillStyle=kind==='you'?'#FFFFFF':kind==='gate'?'#8CCBE8':'rgba(9,14,17,.95)';g.fill();
  if(kind==='word'||kind==='side'){g.lineWidth=1;g.strokeStyle=kind==='side'?'rgba(98,226,176,.7)':'rgba(214,232,240,.5)';g.stroke();}
  g.fillStyle=kind==='word'?'#F1EDE6':kind==='side'?'#8FF0CB':'#0B1418';g.textAlign='center';g.textBaseline='middle';g.fillText(text,x,y+1);g.restore();return w;}
 /* words are 15 board units, and never under 11 px on a small screen */
 function FZ(){return Math.max(15,11/S1);}
 function place(x,y,text,prefer){var fz=FZ();g.font='600 '+fz+'px Onest';var w=g.measureText(text).width+1.5*fz,h=1.8*fz,best=null,bn=1e9;
  var out=x<CX?-1:1,up=y<CY?-1:1;
  var c=prefer||[];c=c.concat([[0,up*40],[0,-up*40],[out*(w/2+28),0],[-out*(w/2+28),0],[out*(w/2+14),up*30],[-out*(w/2+14),up*30],[out*(w/2+14),-up*30],[-out*(w/2+14),-up*30]]);
  c.forEach(function(d,i){var px=cl(x+d[0],M+w/2+6,W-M-w/2-6),py=cl(y+d[1],M+h/2+6,H-M-h/2-6),n=i*.05;
   USED.forEach(function(u){var ox=(w+u.w)/2+3-Math.abs(px-u.x),oy=(h+u.h)/2+3-Math.abs(py-u.y);if(ox>0&&oy>0)n+=ox*oy/200+1;});
   if(Math.hypot(px-CX,py-CY)<HR+22)n+=20;
   if(n<bn){bn=n;best={x:px,y:py,w:w,h:h};}});USED.push(best);return best;}
 function words(t,youS,a){
  USED=[];P.sts.forEach(function(s){USED.push({x:s.x,y:s.y,w:36*KS(),h:36*KS()});});P.circles.forEach(function(c){USED.push({x:c.x,y:c.y,w:56*KS(),h:56*KS()});var p=ringAt(c);USED.push({x:p.x,y:p.y,w:32*KS(),h:32*KS()});});
  var q=P.R.T.at(youS);USED.push({x:q.x,y:q.y,w:44,h:44});var wo=P.R.T.at(P.R.x1);USED.push({x:wo.x,y:wo.y,w:60,h:48});
  var side=Math.abs(q.x-CX)>LOOP[0].dx-20,pref=P.depth!==null?(side?[[(q.x<CX?64:-64),0]]:[[0,q.y<CY?38:-38]]):q.y>H-M-130?[[0,40],[-74,0]]:null;
  /* the side quest's mark is claimed before You is placed, or the longer words lie over it */
  if(LB&&LB.side)USED.push({x:LB.E[0],y:LB.E[1],w:40,h:40});
  var you=CB_YOU_PLAIN?'You':'You, CQ '+P.cqt,yp=place(q.x,q.y,you,pref);pill(yp.x,yp.y,you,'you',a);
  if(P.next&&a>0&&P.depth===null){var gt=P.gates.filter(function(z){return z.at===P.next.at&&!z.open;})[0],at=gt?P.R.T.at(gt.s):P.sts.filter(function(s){return s.i===P.next.i;})[0];
   /* the name of the next stop, never its number */
   var p=place(at.x,at.y,P.next.nm,at.y>H-M-70?[[52,0]]:null);pill(p.x,p.y,P.next.nm,'gate',a);}
  var id=hoverI>=0?hoverI:selI;var s=P.sts.filter(function(z){return z.i===id;})[0];
  /* limbo and its pocket are named for somebody standing there, or on a hover; the rest of the time they are a drawing */
  if(LB){if(!LB.side)USED.push({x:LB.E[0],y:LB.E[1],w:40,h:40});
   if(LB.lit||hoverL==='limbo'){var pl=place(LB.at[0],LB.at[1],'The swing',[[-6,-18],[0,30]]);LB.lab=[pl.x,pl.y];pill(pl.x,pl.y,'The swing','word',a);}else LB.lab=[LB.at[0],LB.at[1]];
   if(LB.side&&(LB.lit&&!STK||LB.mine||hoverL==='side')){var pe=place(LB.E[0],LB.E[1],'Side quest',[[2,-34]]);pill(pe.x,pe.y,'Side quest','side',a);}}
  if(s){var u=hoverI>=0?1:EOUT((t-selT-.1)/.28);if(u>0){var p2=place(s.x,s.y,s.nm);pill(p2.x,p2.y+(1-u)*5,s.nm,'word',u);}}}

 /* ---------- the sounding : choose a station and light walks the road from You to it, past every gate between ---------- */
 function sounding(t,youS){
  var s=P.sts.filter(function(z){return z.i===selI;})[0];if(!s||selC||!sounded||Math.abs(s.s-youS)<30)return;
  var T=P.R.T,dir=s.s>youS?1:-1,dist=Math.abs(s.s-youS),dur=cl(dist/900,.45,1.5),u=still?1:EMOVE((t-selT)/dur),head=youS+dir*dist*u;
  var a=Math.min(youS,head),b=Math.max(youS,head);
  g.save();g.setLineDash([2,9]);g.lineDashOffset=still?0:-dir*(t*14);path(function(){T.sub(g,a,b);},3,'rgba(246,242,234,.85)');g.restore();
  if(u<1){var q=T.at(head);g.save();g.globalCompositeOperation='lighter';glow(q.x,q.y,30,ACC,.75);disc(q.x,q.y,4,'#fff');g.restore();}
  /* each gate the light passes answers with its own number */
  if(dir>0)P.gates.forEach(function(gt){if(gt.open||gt.s<=youS||gt.s>s.s+1||head<gt.s)return;var q=T.at(gt.s);ring(q.x,q.y,21,1.4,A(ACC,.75));});}

 /* ---------- limbo, and the pocket beside it ----------
    The owner, 26 December: "Limbo's expression, keep it." From 40 to 60 a person climbs, slips back and climbs
    again. The climb is the road itself; the way back is a thin dashed line beside it with three small lights
    drifting down it. A side quest is "a little offshoot, like an enclave": a short branch into a pocket in the
    corner, in and back out at the same place, skipping nothing. Lit only for somebody standing in the band; at rest
    for everybody else. A drawing: no score, no gate and no station's number is read from here or moved by it. */
 var LB=null;
 /* where a coherence sits on the road: along circle 1's stretch, over the crossing, then between two stations by their own numbers */
 function sOf(q){var L=P.sts,l0=P.R.loops[0],c=P.circles[8],bd=band(1);
  if(q<=CQ_SWING_LO)return c.s0+cl((q-bd[0])/(bd[1]-bd[0]),0,1)*(c.s1-c.s0);
  var i=-1;L.forEach(function(z,k){if(z.at<=q)i=k;});
  if(i<0)return l0.s1+(L[0].s-34-l0.s1)*(q-CQ_SWING_LO)/(L[0].at-CQ_SWING_LO);
  var n=L[i+1];return n?L[i].s+(n.s-L[i].s)*cl((q-L[i].at)/(n.at-L[i].at),0,1):L[i].s;}
 function sideOn(){try{return typeof questCalm==='function'&&questCalm();}catch(e){return false;}}
 /* a quest of the person's own, waiting for an answer or under way */
 function sideMine(){try{var w=questWaiting(); return !!(avOwn()&&((w&&(!w.def||w.def.kind==='side'))||questSideMine(CURP)));}catch(e){return false;}}
 function limbo(t,al){
  var T=P.R.T,a=sOf(CQ_SWING_LO+.5),b=sOf(CQ_SWING_HI),L=b-a,N=90,dn=[],j,k,v,q,f,lit=!P.unread&&P.cq>=CQ_SWING_LO&&P.cq<CQ_SWING_HI;
  for(j=0;j<=N;j++){v=j/N;q=T.at(a+L*v);f=Math.min(1,v/.09,(1-v)/.09);f=f*f*(3-2*f)*31;dn.push([q.x-q.uy*f,q.y+q.ux*f]);}
  for(k=0;k<4;k++)dn=dn.map(function(z,m){return m&&m<N?[(dn[m-1][0]+2*z[0]+dn[m+1][0])/4,(dn[m-1][1]+2*z[1]+dn[m+1][1])/4]:z;});
  var len=[0];for(j=1;j<=N;j++)len.push(len[j-1]+Math.hypot(dn[j][0]-dn[j-1][0],dn[j][1]-dn[j-1][1]));
  function at(d){var lo=0,hi=N;while(hi-lo>1){var m=(lo+hi)>>1;if(len[m]<=d)lo=m;else hi=m;}var w=(d-len[lo])/Math.max(.001,len[hi]-len[lo]);return [dn[lo][0]+(dn[hi][0]-dn[lo][0])*w,dn[lo][1]+(dn[hi][1]-dn[lo][1])*w];}
  g.save();g.globalAlpha=al*(lit?1:.45);
  g.save();g.setLineDash([5,8]);g.lineDashOffset=still||!lit?0:t*9;path(function(){dn.forEach(function(z,m){m?g.lineTo(z[0],z[1]):g.moveTo(z[0],z[1]);});},1.8,'rgba(214,228,240,.55)');g.restore();
  if(lit)for(k=0;k<3;k++){v=((still?.2:t*.075)+k/3)%1;q=at(len[N]*(1-v));g.save();g.globalAlpha=al*Math.min(1,v/.12,(1-v)/.12);glow(q[0],q[1],13,[224,236,250],.5);disc(q[0],q[1],3.2,'rgba(236,244,250,.95)');g.restore();}
  /* the pocket: between the corner of the climb and the corner of the road outside it, wherever the wells have bent them */
  /* the pocket keeps the place he approved on 26 December, a third of the way
     from Detachment to Courage. It was read off sOf(60), which is now the
     first stop itself, and the pocket landed on the road */
  var dt=P.sts.filter(function(z){return z.nm==='Detachment';})[0], cg=P.sts.filter(function(z){return z.nm==='Courage';})[0];
  var pb=dt&&cg?dt.s+(cg.s-dt.s)/3:b;
  var side=sideOn(),IN=T.at(pb),OUT=T.at(P.circles[3].s0),E=[IN.x+(OUT.x-IN.x)*.56,IN.y+(OUT.y-IN.y)*.56+8];
  if(side){
   var mine=sideMine(),A0=T.at(a+(pb-a)*.885),C=[A0.x-30,A0.y-2],G=[82,215,164],bz=function(u){var w=1-u;return [w*w*A0.x+2*w*u*C[0]+u*u*E[0],w*w*A0.y+2*w*u*C[1]+u*u*E[1]];};
   var br=function(){for(var m=0;m<=20;m++){var z=bz(m/20);m?g.lineTo(z[0],z[1]):g.moveTo(z[0],z[1]);}};
   path(br,15,A(G,.13));path(br,2.4,A(G,.8));
   if(lit||mine)glow(E[0],E[1],38,G,mine?.45:.28);
   disc(E[0],E[1],17,'rgba(9,28,22,.96)');ring(E[0],E[1],17,mine?2.6:2,'rgba(98,226,176,.95)');
   g.beginPath();for(k=0;k<8;k++){var an=k*Math.PI/4-Math.PI/2,rad=k%2?3:8;g[k?'lineTo':'moveTo'](E[0]+Math.cos(an)*rad,E[1]+Math.sin(an)*rad);}g.closePath();g.fillStyle='rgba(150,240,204,1)';g.fill();
   if((lit||mine)&&!still){v=(t*.16)%1;q=bz(v<.42?v/.42:v<.58?1:(1-v)/.42);if(v<.42||v>.58){glow(q[0],q[1],14,[120,235,190],.7);disc(q[0],q[1],3.6,'rgba(214,255,238,1)');}}}
  g.restore();
  var w0=T.at(a+L*.13);LB={lit:lit,a:a,b:b,side:side,mine:side&&mine,E:E,at:[w0.x,w0.y]};}

 /* ---------- the frame ---------- */
 function frame(t){
  if(!P)return;
  /* arrival: courts fade up (380 ms), the trail draws from the entry to You (1.5 s, ease-move), You lands (420 ms, ease-land) */
  var intro=!still&&arriving&&t<DRAW+1.9,it=intro?t:99;
  var u=intro?EMOVE((it-.35)/DRAW):1,youS=P.you,trailTo=youS*u,land=intro?ELAND((it-DRAW-.25)/.42):1,wa=intro?EOUT((it-DRAW-.5)/.38):1;
  if(youAnim&&!still){var v=EMOVE((t-youAnim.t0)/youAnim.d);youS=youAnim.from+(P.you-youAnim.from)*v;trailTo=youS;if(v>=1)youAnim=null;}
  else youAnim=null;
  g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,WP,HP);
  bendStep(t);
  g.save();g.translate(OX,OY);g.scale(S1,S1);
  g.globalAlpha=intro?EOUT(it/.38):1;
  plate();courtBeds(t);
  g.globalAlpha=1;
  roadAhead(trailTo);
  if(P.next&&!P.unread&&(!intro||u>=1))roadFront(youS,still?0:t);
  if(!P.unread){roadWalked(trailTo);motes(t,trailTo);current(t,trailTo);}
  if(intro&&u<1&&u>0){var h=P.R.T.at(trailTo);g.save();g.globalCompositeOperation='lighter';glow(h.x,h.y,34,WHITE,.7);disc(h.x,h.y,4.5,'#fff');g.restore();}
  if(!ans&&!P.unread)sounding(t,youS);
  thresholds(t,trailTo);
  gates(t,trailTo);
  if(wa>0)limbo(t,wa);
  stations(t,trailTo,intro?it:undefined);
  wells(t,trailTo,intro?it:undefined);
  advRings();
  arrival(t);
  housing(t,intro?it:undefined);
  deliveries(t);
  if(land>0&&!P.unread)youDraw(youS,t,land);
  answering(t);
  if(wa>0)words(t,youS,wa);
  g.restore();
  placeHits();}

 /* the station's inverted mark is pressed, and the circle it names answers: a thread from the station to the well */
 function answering(t){
  if(!ans)return;var s=P.sts.filter(function(z){return z.i===ans.st;})[0];if(!s)return;
  var u=still?1:EOUT((t-ans.t)/.7);
  ans.cs.forEach(function(n){var c=P.circles[9-n],mx=(s.x+c.x)/2,my=(s.y+c.y)/2,dx=mx-CX,dy=my-CY,d=Math.hypot(dx,dy)||1,qx=mx+dx/d*40,qy=my+dy/d*40;
   var pts=[],i;for(i=0;i<=40;i++){var v=i/40*u,m=1-v;pts.push([m*m*s.x+2*m*v*qx+v*v*c.x,m*m*s.y+2*m*v*qy+v*v*c.y]);}
   g.save();path(function(){pts.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);});},6,A(EMBER,.22));g.setLineDash([3,6]);g.lineDashOffset=still?0:-t*18;path(function(){pts.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);});},2,'rgba(255,214,208,.95)');g.restore();
   if(u>=1){g.save();g.globalCompositeOperation='lighter';glow(c.x,c.y,64,EMBER,.55);g.restore();ring(c.x,c.y,31,2.4,A(EMBER,1));
    if(!still){var p=((t-ans.t)/1.6)%1;ring(c.x,c.y,31+22*EOUT(p),1.6,A(EMBER,.8*(1-p)));}
    disc(c.x,c.y,20,'#1A0E10');ring(c.x,c.y,20,1.6,A([255,190,180],1));g.font='700 '+Math.round(18*KS())+'px Onest';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(String(n),c.x,c.y+1);}});}

 /* ---------- the face ---------- */
 /* the app's one face canvas, in the middle. Mounted the app's way (SrcFace.mount), taken back by the Journal's
    own uniMount when it next draws, and handed back to its box here on leaving. */
 function faceOn(){
  if(!window.SrcFace||!face)return;
  var c=document.getElementById('srcface');
  if(c&&c.parentNode===face&&!c.hidden)return;
  SrcFace.mount(face); SrcFace.sync(P.r); SrcFace.refit();}
 function faceOff(){
  var c=document.getElementById('srcface');
  if(!c||!face||c.parentNode!==face)return;
  var cw=(typeof uniHost!=='undefined'&&uniHost)?uniHost.querySelector('.canvas-wrap'):null;
  SrcFace.pause(); if(cw)cw.appendChild(c);}

 /* ---------- the buttons over the board ---------- */
 function mkBtn(key,attr,val){var b=document.createElement('button');b.type='button';b.className='cb-hit';b.setAttribute(attr,val);hits.appendChild(b);btns[key]=b;return b;}
 function buildHits(){
  btns={};hits.innerHTML='';
  P.sts.slice().sort(function(a,b){return a.i-b.i;}).forEach(function(s){var b=mkBtn('s'+s.i,'data-cs',s.i);
   b.onpointerenter=b.onfocus=function(){hoverI=s.i;poke();};b.onpointerleave=b.onblur=function(){if(hoverI===s.i)hoverI=-1;poke();};});
  P.circles.forEach(function(c){var b=mkBtn('c'+c.c,'data-circ',c.c);
   b.onpointerenter=b.onfocus=function(){hoverC=c.c;poke();};b.onpointerleave=b.onblur=function(){if(hoverC===c.c)hoverC=0;poke();};});
  Object.keys(MED_ADV).forEach(function(k){mkBtn('a'+k,'data-adv',k);});
  [['limbo'],['side']].forEach(function(k){k=k[0];var b=mkBtn(k,'data-cl',k);
   b.onpointerenter=b.onfocus=function(){hoverL=k;poke();};b.onpointerleave=b.onblur=function(){if(hoverL===k)hoverL='';poke();};});
  mkBtn('src','data-cl','src');}
 function setA(b,k,v){if(b.getAttribute(k)!==v)b.setAttribute(k,v);}
 function labelHits(){
  var T=csStations();
  P.sts.forEach(function(s){var b=btns['s'+s.i],z=T[s.i];
   setA(b,'aria-label',s.nm+', '+csStateWord(z));
   setA(b,'data-tip-k',s.nm);setA(b,'data-tip',csStopSay(z));
   setA(b,'aria-pressed',s.i===selI&&!selC?'true':'false');});
  P.circles.forEach(function(c){var b=btns['c'+c.c];
   var nm=circleName(CIRCLES[c.c-1]), st=c.held?'Still held':c.here?'You are here':c.behind?'Behind you':'Below you';
   setA(b,'aria-label',nm+', '+st);setA(b,'data-tip-k',nm);setA(b,'data-tip',st+'.');
   setA(b,'aria-pressed',selC===c.c?'true':'false');});
  P.circles.forEach(function(c){var b=btns['a'+c.c]; if(!b)return; var nm=MED_ADV[c.c].nm;
   b.hidden=!c.found;setA(b,'data-conf',c.conf);setA(b,'aria-label',nm);setA(b,'data-tip-k',nm);setA(b,'data-tip',unpackOf('med '+nm.toLowerCase()));});
  setA(btns.limbo,'aria-label','The swing');setA(btns.limbo,'data-tip-k','The swing');
  setA(btns.limbo,'data-tip','From 40 to 60. You climb, slip back and climb again.');
  setA(btns.side,'aria-label',sideMine()?'Side quest. One is yours now.':'Side quest');setA(btns.side,'data-tip-k','Side quest');
  setA(btns.side,'data-tip',sideMine()?'One is yours now. Press to open it.':'A short branch off the road. You come back where you left it.');
  setA(btns.side,'aria-pressed',CONE.qk?'true':'false');
  var o=btns.src;setA(o,'aria-label','Coherence, '+P.cqt);setA(o,'data-tip-k','Coherence');
  var no=iqNoCq();if(no)setA(o,'data-iqgo','');else o.removeAttribute('data-iqgo');
  setA(o,'data-tip',no?'Not read yet. Press to answer the questions.':'Your coherence, '+P.cqt+'. Press for what the top of the climb is.');}
 function put(b,x,y,r){var d=Math.max(44,2*r*S1),l=OX+x*S1-d/2,t=OY+y*S1-d/2,k=l.toFixed(0)+' '+t.toFixed(0)+' '+d.toFixed(0);
  if(b._k===k)return;b._k=k;b.style.left=l+'px';b.style.top=t+'px';b.style.width=b.style.height=d+'px';}
 function placeHits(){if(!btns.src)return;var k=KS();
  P.sts.forEach(function(s){put(btns['s'+s.i],s.x,s.y,17*k);});
  P.circles.forEach(function(c){put(btns['c'+c.c],c.x,c.y,21*k);var a=btns['a'+c.c];if(a){var p=ringAt(c);put(a,p.x,p.y,15*k);}});
  if(LB){put(btns.limbo,(LB.lab||LB.at)[0],(LB.lab||LB.at)[1],14);btns.side.hidden=!LB.side;put(btns.side,LB.E[0],LB.E[1],17*k);}
  put(btns.src,CX,CY,FR);}

 /* ---------- running ---------- */
 function now(){return (performance.now()-t0)/1000;}
 function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
 function alive(){return !!(P&&host&&host.isConnected&&cv&&cv.parentNode===host);}
 function tick(){raf=0;if(!alive()||document.hidden)return;
  if(rbStill()){still=true;draw();return;}
  /* THIRTY A SECOND AT REST, 2 January: the whole board was painted sixty times a second with nobody touching it, and
     all that moves then is a slow breath and drifting light. An arrival, a walk or an answer gets every frame */
  var t=now(), busy=(arriving&&t<DRAW+2)||!!youAnim||(ans&&t-ans.t<1.5)||t-selT<1.5;
  if(busy||Math.abs(t-drawnAt)>.031){drawnAt=t;frame(t);}
  raf=requestAnimationFrame(tick);}
 function draw(){if(alive())frame(still?99:now());}
 /* one frame on demand while the loop is off */
 function poke(){if(still)draw();}
 function go(){still=rbStill();if(still){stop();draw();return;}if(!raf&&!document.hidden)raf=requestAnimationFrame(tick);}
 document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else if(alive())go();});
 /* quiet and rm are switched on the body while the page is up */
 if(typeof MutationObserver!=='undefined')new MutationObserver(function(){if(alive()&&rbStill()!==still)go();}).observe(document.body,{attributes:true,attributeFilter:['class']});

 /* what really changed on this person's record since the board last drew it */
 function changes(t){
  var was=MEM[P.key],held={};
  P.circles.forEach(function(c){if(c.held)held[c.c]=1;});
  if(was&&!still){
   P.gates.forEach(function(gt,k){if(gt.open&&!was.gates[k])wakeT[k]=t;});
   P.circles.forEach(function(c){if(c.behind&&!was.behind[c.c])cwake[c.c]=t+.35;
    if(was.held[c.c]&&!c.held){releaseAt[c.c]=t;}});
   if(Math.abs(was.cq-P.cq)>=.05&&Math.abs(was.you-P.you)>1)youAnim={from:was.you,t0:t+.35,d:1.1};
   P.sts.concat(P.circles).forEach(function(q){if(Math.abs((was.mass[q.id]||0)-q.mass)>1e-4)BEND.ease[q.id]={from:was.mass[q.id]||0,t:t+.35};});}
  MEM[P.key]={you:P.you,cq:P.cq,gates:P.gates.map(function(x){return x.open;}),behind:P.circles.reduce(function(o,c){o[c.c]=c.behind;return o;},{}),held:held,
   mass:P.sts.concat(P.circles).reduce(function(o,q){o[q.id]=q.mass;return o;},{})};}

 /* the one entry: draw the board into its host at this size, or bring it up to date */
 function sync(h,w,ht,stk){
  if(!h||!w||!ht)return;
  var fresh=host!==h||!cv||cv.parentNode!==h;
  if(fresh){
   unmount();host=h;h.innerHTML='';
   cv=document.createElement('canvas');cv.className='cb-cv';cv.setAttribute('role','img');
   cv.setAttribute('aria-label','The compass: one road round your own face, the nine places on the way down first and then the stops on the way up.');
   g=cv.getContext('2d');
   face=document.createElement('div');face.className='cb-face';
   hits=document.createElement('div');hits.className='cb-hits';hits.setAttribute('role','group');hits.setAttribute('aria-label','Places and stops');
   h.appendChild(cv);h.appendChild(face);h.appendChild(hits);
   loadMarks().then(poke);
   if(document.fonts&&document.fonts.load)document.fonts.load('600 15px Onest').then(poke,function(){});}
  still=rbStill();
  var dpr=atuDpr(2);
  WP=w;HP=ht;STK=!!stk;DPR=dpr;
  shape(!STK,WP,HP);
  /* a stacked page gives the board its width: the air round the frame is trimmed to a hairline */
  var pad=M-(STK?14:AIR);
  S1=Math.min(WP/(W-2*pad),HP/(H-2*pad));OX=(WP-W*S1)/2;OY=(HP-H*S1)/2;
  var cw=Math.round(WP*DPR),ch=Math.round(HP*DPR);
  if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;}
  cv.style.width=WP+'px';cv.style.height=HP+'px';
  var d=(2*FR+4)*1.22*S1;
  face.style.cssText='left:'+(OX+CX*S1-d/2)+'px;top:'+(OY+CY*S1-d/2)+'px;width:'+d+'px;height:'+d+'px';
  csWho();
  var old=P,p=person(),newWho=fresh||!old||old.key!==p.key;
  P=p;
  if(newWho){t0=performance.now();arriving=fresh||!old||old.key!==p.key;wakeT={};cwake={};releaseAt={};BEND.ease={};youAnim=null;ans=null;deliverAt=-1e9;hoverI=-1;hoverC=0;selI=CONE.cs;selT=-9;selC=CONE.circle||0;sounded=false;}
  var t=now();
  changes(t);
  var sc=CONE.circle||0;
  var si=CONE.cs;
  if(!newWho&&(selI!==si||selC!==sc)){selI=si;selC=sc;selT=t;ans=null;sounded=true;}
  if(newWho||!hits.firstChild)buildHits();
  labelHits();
  if(!still)bendStep(t);
  draw();faceOn();go();}
 function unmount(){stop();faceOff();host=null;cv=null;face=null;hits=null;btns={};}
 /* press the inverted mark: the circles it names answer */
 function answer(st,cs){if(!P)return;ans=cs&&cs.length?{st:st,cs:cs,t:now()}:null;poke();}

 /* what the gates read */
 function state(){if(!P)return null;
  var off=0,raw=P.R.raw,b=P.R.T.bent;for(var i=0;i<raw.length;i++)off=Math.max(off,Math.hypot(b[i][0]-raw[i][0],b[i][1]-raw[i][1]));
  return {key:P.key,cq:P.cq,dq:P.dq,cqt:P.cqt,depth:P.depth,still:still,running:!!raf,mounted:alive(),bend:off,
   circles:P.circles.map(function(c){return {c:c.c,held:c.held,here:c.here,behind:c.behind,pos:c.m,mass:c.mass,massNow:c.massNow,x0:c.x0,y0:c.y0,x:c.x,y:c.y};}),
   stations:P.sts.map(function(s){return {i:s.i,nm:s.nm,at:s.at,open:s.open,pos:s.s,mass:s.mass,massNow:s.massNow,x0:s.x0,y0:s.y0,x:s.x,y:s.y,drawnR:s.rd,drawnA:s.al,size:17*KS()};}),
   limbo:LB?{lit:LB.lit,side:LB.side,mine:LB.mine,at:LB.at,pocket:LB.E,from:LB.a,to:LB.b}:null,
   gain:BEND.gain,road:raw.map(function(p,i){return [p[0],p[1],b[i][0],b[i][1]];}),
   selected:selI,circle:selC,answering:ans?ans.cs.slice():null,walking:!!youAnim,clearing:Object.keys(releaseAt).map(Number),
   face:!!(face&&face.querySelector('#srcface')),faceBox:face?face.style.cssText:'',S:S1,size:[WP,HP],
   margin:[OX+M*S1,OY+M*S1,WP-OX-(W-M)*S1,HP-OY-(H-M)*S1]};}
 /* one layer of the board alone, at rest, as pixels: 'frame' is the frame and its gate, 'road' the road as bent */
 function layer(name){
  if(!P)return '';
  var was=g,was2=arriving,c=document.createElement('canvas');c.width=W;c.height=H;g=c.getContext('2d');
  var st=still;still=true;arriving=false;bendStep(0);
  if(name==='frame')plate();
  else path(function(){P.R.T.sub(g,2,P.R.T.L);},3,'#fff','butt');
  g=was;still=st;arriving=was2;
  return c.toDataURL();}
 /* where the wells as they stand now put any point of the board, for the gates to sample the potential */
 function bent(x,y){return warp(x,y);}
 /* the three turns of the road as it lies on screen, in window pixels, for the
    page card to light (ui/pagepop.js) */
 function turns(){
  if(!P||!cv)return null; var r=cv.getBoundingClientRect();
  /* the fourth is the stretch from 40 to 60, limbo, asked of the road itself
     because the drawn lane is not there until the arrival has played */
  return P.R.loops.concat([{s0:sOf(CQ_SWING_LO+.5),s1:sOf(CQ_SWING_HI)}]).map(function(l){
   function px(s){var a=P.R.T.at(s);return [r.left+OX+a.x*S1,r.top+OY+a.y*S1];}
   var o=[];for(var s=l.s0;s<=l.s1;s+=10){var a=px(s);o.push(a[0].toFixed(1)+' '+a[1].toFixed(1));}
   return {d:'M'+o.join('L'),w:30*S1};});}
 /* limbo's way back, the dashed line beside the road from 40 to 60, as
    limbo() lays it: 31 to the side, drawn in to nothing at both ends */
 function back(){
  if(!P||!cv)return null; var r=cv.getBoundingClientRect(),a=sOf(CQ_SWING_LO+.5),b=sOf(CQ_SWING_HI),o=[],mid=null,N=45;
  for(var j=0;j<=N;j++){var v=j/N,q=P.R.T.at(a+(b-a)*v),f=Math.min(1,v/.09,(1-v)/.09);f=f*f*(3-2*f)*31;
   var x=r.left+OX+(q.x-q.uy*f)*S1,y=r.top+OY+(q.y+q.ux*f)*S1;o.push(x.toFixed(1)+' '+y.toFixed(1));/* up the straight, not half way: half way is the corner where Non-Harm's
      name stands, and the page card's B ring lay across it */
   if(j===Math.round(N*.72))mid={x:x,y:y};}
  return {d:'M'+o.join('L'),mid:mid};}
 return {turns:turns,back:back,sync:sync,unmount:unmount,answer:answer,state:state,layer:layer,bent:bent};
})();
