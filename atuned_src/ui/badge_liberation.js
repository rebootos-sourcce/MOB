/* ============================================================
   LIBERATION, the first badge picture, 25 December. The owner approved the
   master ("Liberation animation, fucking rad as fuck") and asked for it in
   the app as it is, so this is that drawing and that timing, not a redraw of
   it: one road through five windows on a 34 by 6 grid, one light, one turn
   at the end. A picture is a pure function of its state; the player and the
   shared brush are ui/badgeart.js. The wave that runs
   back is the smoothed one (one stroke, fading). The film that stitched it all
   into one video is not here.
   It keeps its own brush because its lines are built differently from the
   later pictures' and he approved how these look.
   ============================================================ */
BADGEART.lazy('ch:st:OR','Liberation',function(){return (function(K){
 var TAU=Math.PI*2,g=null,mixc=K.mixc,A=K.A,cl=K.cl,bez=K.bez,EOUT=K.EOUT,EMOVE=K.EMOVE,rnd=K.rnd,path=K.path,disc=K.disc,ring=K.ring,glow=K.glow,track=K.track;
 /* Liberation. One drawing on a 34 x 6 grid: five windows 6 wide, gaps of 1. */
 var SEAT=[[223,71,67],[220,144,68],[222,190,89],[82,215,164],[73,189,226],[119,145,239],[169,122,227]];
 var BLUE=SEAT[4],WHITE=[255,255,255],PALE=[214,232,240];
 var CX=[3,10,17,24,31],LX=[3,11.6,17,24,31]; /* LX: where the one light rests at each level */
 function cr(P,n){var o=[],i,j;n=n||24;for(i=0;i<P.length-1;i++){var p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;
  for(j=0;j<n;j++){var t=j/n,t2=t*t,t3=t2*t;o.push([0,1].map(function(k){return .5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t3);}));}}
  o.push(P[P.length-1]);return o;}
 function supe(cx,cy,h,a){var r=3.4,c=Math.cos(a),s=Math.sin(a),k=Math.pow(Math.pow(Math.abs(c),r)+Math.pow(Math.abs(s),r),-1/r);return [cx+c*k*h,cy+s*k*h];}
 function arc_(cx,cy,h,a0,a1){var o=[],i;for(i=0;i<=200;i++)o.push(supe(cx,cy,h,a0+(a1-a0)*i/200));return o;}
 /* the road: one drop after the break, then only up */
 var RP=cr([[3,3],[5,3],[7,3],[9.3,3],[11.6,3],[14,3.5],[17,3.7],[20.5,3.3],[24,2.9],[27,2.4],[29,2.08],[31,1.8]],40),ROAD=track(RP);
 function roadY(x){var i=1;while(i<RP.length-1&&RP[i][0]<x)i++;var a=RP[i-1],b=RP[i],t=cl((x-a[0])/((b[0]-a[0])||1));return a[1]+(b[1]-a[1])*t;}
 function sAtX(T,x){var lo=0,hi=T.L;for(var k=0;k<30;k++){var m=(lo+hi)/2;if(T.at(m).x<x)lo=m;else hi=m;}return lo;}
 /* 1: three turns round one light, open on the right by a half angle */
 var HS=[1.12,1.73,2.34];
 function walls(open){return HS.map(function(h){return track(arc_(3,3,h,open,TAU-open));});}
 /* 2: the same turns, broken open like a mouth, the torn ends pointing out */
 function mouth(h,half){return [-1,1].map(function(d){
  var a0=0;for(var q=0;q<1.55;q+=.005){a0=q;if(Math.abs(supe(0,0,h,q)[1])>=half)break;}
  var o=arc_(10,3,h,d*Math.PI,d*a0).slice(0),e=o[o.length-1],p=o[o.length-6],an=Math.atan2(e[1]-p[1],e[0]-p[0]),want=d*.95,x=e[0],y=e[1];
  for(var j=1;j<=13;j++){var t=j/13,df=Math.atan2(Math.sin(want-an),Math.cos(want-an));x+=Math.cos(an+df*t)*.05;y+=Math.sin(an+df*t)*.05;o.push([x,y]);}
  return track(o.map(function(v){var q=Math.max(0,v[0]-9.6);return [v[0],v[1]+d*.085*q*q];}));});}
 var DOORS=[[HS[0],.6],[HS[1],1.3],[HS[2],2.15]].map(function(q){return mouth(q[0],q[1]);});
 var DOORS_S=[[1.45,1.2],[2.34,2.0]].map(function(q){return mouth(q[0],q[1]);});
 var SHARDS=[[-.62,2.15],[-.3,2.45],[.2,2.3],[.46,2.6],[.68,1.95]];
 /* 3: one line until 15.2, then seven; drawn in again at the body, then into the sun */
 var SPR=cr([[12,0],[13.6,0],[15.2,0],[17.5,1.2],[19,1.5],[20.5,1.6],[22.3,1.0],[24,.14],[25.6,.6],[27.5,.8],[29.3,.55],[31,0]],30);
 function spread(x){var i=1;while(i<SPR.length-1&&SPR[i][0]<x)i++;var a=SPR[i-1],b=SPR[i],t=cl((x-a[0])/((b[0]-a[0])||1));return x<=15.2?0:Math.max(0,a[1]+(b[1]-a[1])*t);}
 function strands(m){return SEAT.map(function(c,k){var p=[],x;for(x=14.7;x<31;x+=.1)p.push([x,roadY(x)+(k-3)/6*spread(x)*(x<23?m:1+(m-1)*.4)]);p.push([31,1.8]);return {T:track(p),col:c,k:k};});}
 var STR=strands(1),STR_S=strands(1.9);
 function cubic(a,b,c,d){var o=[],i,n=50;for(i=0;i<=n;i++){var t=i/n,m=1-t;o.push([m*m*m*a[0]+3*m*m*t*b[0]+3*m*t*t*c[0]+t*t*t*d[0],m*m*m*a[1]+3*m*m*t*b[1]+3*m*t*t*c[1]+t*t*t*d[1]]);}return o;}
 /* 4: the road becomes the bird, flying up toward the sun. Wings have width and feather tips, drawn as one
    line of light with the ribs inside it. Near wing full, far wing smaller and dimmer. lift 0 flat, 1 open */
 function lf(lift){return function(v){return [v[0],2.9+(v[1]-2.9)*(v[1]<2.9?.18+.82*lift:1)];};}
 function chain(q){var o=[q[0]],i=1;for(;i+1<q.length;i+=2){var a=o[o.length-1],c=q[i],d=q[i+1];for(var j=1;j<=16;j++){var t=j/16,m=1-t;o.push([m*m*a[0]+2*m*t*c[0]+t*t*d[0],m*m*a[1]+2*m*t*c[1]+t*t*d[1]]);}}return o;}
 /* each list: start, then pairs of (control, point) */
 var NEAR=[[24.55,2.55],[24.2,1.0],[22.0,.72],[22.3,1.12],[23.0,1.25],[22.35,1.18],[22.1,1.65],[22.65,1.88],[23.15,1.85],[22.5,1.82],[22.3,2.35],[22.85,2.52],[23.35,2.4],[22.75,2.5],[22.65,3.0],[23.25,3.1],[23.85,2.92]],
     FAR=[[24.75,2.45],[24.55,1.1],[25.85,.66],[25.75,1.1],[25.45,1.32],[26.1,1.1],[26.2,1.52],[25.9,1.75],[25.48,1.76],[26.0,1.65],[26.0,2.05],[25.6,2.25],[25.05,2.45]];
 var BODY=[[23.55,2.95],[24.1,2.45],[24.8,2.3],[25.1,2.08],[25.35,2.3],[25.55,2.36],[25.78,2.34],[25.5,2.5],[25.3,2.6],[24.95,3.15],[24.2,3.25],[23.75,3.3],[23.3,3.3],[22.8,3.55],[22.25,3.95],[22.75,3.55],[22.55,3.45],[23.05,3.3],[23.55,2.95]];
 var RIB=[[[24.3,2.5],[23.6,1.25],[22.25,.82],0],[[24.15,2.65],[23.3,1.75],[22.25,1.57],1],[[24.0,2.75],[23.25,2.3],[22.4,2.3],2]];
 function bird(lift){var f=lf(lift);return {near:track(chain(NEAR).map(f)),far:track(chain(FAR).map(f)),body:track(chain(BODY)),
  ribs:RIB.map(function(r){return {T:track(chain([r[0],r[1],r[2]]).map(f)),c:[mixc(BLUE,WHITE,.6),BLUE,SEAT[3]][r[3]]};})};}
 function shade(T,a,col){g.beginPath();T.p.forEach(function(v,i){i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]);});g.closePath();g.fillStyle=A(col,a);g.fill();}
 /* 5: seven rays, no dots: the sun */
 var RAYS=SEAT.map(function(c,k){return {a:-Math.PI/2+(k-3)*.37,c:c,r:1.02+(3-Math.abs(k-3))*.17};});

 /* ---- the brush: light on a line ---- */
 var S=1,SM=false,CK=2,PX=1; /* CK canvas px per screen px, PX one canvas px in grid units */
 function px(v){return v*S*PX;}
 function sp(v){return v*CK*PX;} /* screen px */
 function line(T,a,b){g.beginPath();T.sub(a===undefined?0:a,b===undefined?T.L:b);}
 function stroke(w,col){g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';g.stroke();}
 function lum(T,col,w,a,s0,s1){line(T,s0,s1);if(!SM){stroke(px(w*5),A(col,a*.07));stroke(px(w*2.4),A(col,a*.16));}stroke(px(w),A(col,a*.95));if(!SM&&w>=1.2)stroke(px(w*.34),A(mixc(col,WHITE,.7),a*.7));}
 function bed(T,col,w){if(SM)return;line(T);stroke(px(w),A(col,.09));stroke(px(w*.8),'rgba(7,13,17,.6)');stroke(px(w*.78),A(col,.07));}
 function strandCol(k,x){return mixc(BLUE,SEAT[k],cl((x-14.5)/2.5));}
 function grad(k){var gr=g.createLinearGradient(14.5,0,17,0);for(var i=0;i<=6;i++)gr.addColorStop(i/6,A(strandCol(k,14.5+2.5*i/6),1));return gr;}
 function bead(T,s,col,r,a){var p=T.at(s);disc(p.x,p.y,px(r),A(mixc(col,WHITE,.25),a));}
 /* the astrolabe: one thin ring of ticks, the same in every window */
 function dial(cx,cy,r,a,n){if(SM)return;ring(cx,cy,r,px(.8),A(BLUE,a*.6));for(var i=0;i<n;i++){var an=i*TAU/n,l=i%5?.07:.18;g.beginPath();g.moveTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r);g.lineTo(cx+Math.cos(an)*(r+l),cy+Math.sin(an)*(r+l));stroke(px(.9),A(BLUE,a));}}
 function dust(n,seed,x0,x1,col,a,t){if(SM)return;for(var i=0;i<n;i++){var x=x0+rnd(seed+i)*(x1-x0),y=rnd(seed+i+501)*6,dx=Math.sin(t*.5+i)*.035,dy=Math.cos(t*.4+i*1.7)*.035,sz=px(.7+rnd(i+seed+9)*1.3);
  g.fillStyle=A(mixc(col,WHITE,.3),a*(.2+.8*rnd(i+seed+77)));g.fillRect(x+dx,y+dy,sz,sz);}}
 function motes(T,n,col,spr,seed,a){if(SM)return;for(var i=0;i<n;i++){var p=T.at(rnd(seed+i)*T.L),o=(rnd(seed+i+8)-.5)*spr;
  disc(p.x+o*.5,p.y+o,px(.5+rnd(i+seed)*.8),A(mixc(col,WHITE,.2),(a||.6)*(.35+.65*rnd(i+seed+2))));}}
 /* the only white dot in the picture */
 function theLight(x,y,a,br){if(a<=0)return;g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';
  glow(x,y,(SM?.9:1.25)+.12*(br||0),mixc(BLUE,WHITE,.3),.8);g.globalCompositeOperation='source-over';
  disc(x,y,SM?.3:.2,'#fff');ring(x,y,SM?.52:.42,SM?sp(1):px(1.2),A(PALE,.85));g.restore();}

 /* ---- the unlit road, one window at a time ---- */
 function unlit(i,next){
  var w=sp(SM?(next?1.5:1):(next?2:1.5)),a=next?.75:.3,c=function(k){return A(BLUE,a*(k||1));};
  var ln=function(T,k){line(T);stroke(w,c(k));};
  if(i===0){walls(.06).forEach(function(T){ln(T);});ring(3,3,.42,w,c());}
  if(i===1){(SM?DOORS_S:DOORS).forEach(function(d){d.forEach(function(T){ln(T);});});}
  if(i===2){(SM?STR_S:STR).forEach(function(s){if(SM&&s.k%3)return;ln(s.T);});}
  if(i===3){var B=bird(1);ln(B.near);ln(B.body);ln(B.far,.7);if(!SM)B.ribs.forEach(function(r){ln(r.T,.55);});}
  if(i===4){RAYS.forEach(function(r,k){if(SM&&k%2)return;g.beginPath();g.moveTo(31+Math.cos(r.a)*.65,1.8+Math.sin(r.a)*.65);g.lineTo(31+Math.cos(r.a)*r.r*(SM?1.4:1.12),1.8+Math.sin(r.a)*r.r*(SM?1.4:1.12));stroke(w,c());});
   ring(31,1.8,.55,w,c());[2.3,3.1].forEach(function(o){g.beginPath();g.ellipse(31,6.9,2.95,o,0,Math.PI,TAU);stroke(w,c(.8));});}
  if(i<4&&i!==2){line(ROAD,sAtX(ROAD,i?CX[i]-3:5.3),sAtX(ROAD,CX[i]+3));stroke(w,c(i===3?.7:1));}
  if(i===2){line(ROAD,sAtX(ROAD,14),sAtX(ROAD,14.8));stroke(w,c());}
 }
 /* ---- the life: every picture is a pure function of time ---- */
 var BACK=bez(.34,1.56,.64,1),IN=bez(.4,0,1,1),IO=bez(.6,0,.25,1);
 function kf(t,k){if(t<=k[0][0])return k[0][1];for(var i=1;i<k.length;i++)if(t<=k[i][0]){var a=k[i-1],b=k[i],q=(t-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*(k[i][2]||EMOVE)(q);}return k[k.length-1][1];}
 function ramp(t,a,b,e){return (e||EMOVE)(cl((t-a)/(b-a)));}
 function lin(t){return t;}
 var SUN=[31,1.8],RINGR=[2.0,2.45,2.9],LAYER=null;
 var LAND=1.6,SLEN=10;

 /* ---- where the one light is ---- */
 function onRoad(x,dy){return [x,roadY(x)+(dy||0)];}
 function hop(x,a,b,h){var q=cl((x-a)/(b-a));return -h*Math.sin(Math.PI*q);}
 /* a piece landing: k 0..4, p seconds */
 function lpos(k,p){
  var x;
  if(k===0)return [3,3];
  if(k===1){x=kf(p,[[0,3],[.3,2.5],[.55,3.95,IN],[.68,3.8],[1.12,11.85,EOUT],[1.4,11.6]]);return onRoad(x,hop(x,4.2,11.6,.75));}
  if(k===2){x=kf(p,[[0,11.6],[.24,11.1],[1.0,17.25,IO],[1.25,17]]);return onRoad(x);}
  if(k===3){x=kf(p,[[0,17],[.2,16.65],[.85,24.15,IO],[1.1,24]]);return onRoad(x,hop(x,17,24,.55)+kf(p,[[.8,0],[.98,.22],[1.2,-.1],[1.45,0]]));}
  x=kf(p,[[0,24],[.28,23.45],[.82,31.3,IO],[1.05,31]]);return onRoad(Math.min(x,31),hop(x,24,31,.45)-(x>31?(x-31)*.5:0));
 }
 /* the story, one shot */
 function spos(t){
  var x;
  if(t<1.65){x=kf(t,[[0,3],[.3,3],[.62,3.95,IN],[.95,3.05,EOUT],[1.45,2.4],[1.65,2.38]]);return [x,3];}
  if(t<2.45){x=kf(t,[[1.65,2.38],[2.2,11.9,bez(.55,0,.2,1)],[2.45,11.6]]);return onRoad(x,hop(x,4,11.6,.85));}
  if(t<3.7){x=kf(t,[[2.45,11.6],[2.65,11.3],[3.55,17.2,IO],[3.7,17]]);return onRoad(x);}
  if(t<5.0){x=kf(t,[[3.7,17],[3.82,16.75],[4.5,24.15,IO],[4.75,24]]);return onRoad(x,hop(x,17,24,.55)+kf(t,[[4.45,0],[4.65,.22],[4.82,-.1],[5,0]]));}
  x=kf(t,[[5,24],[5.3,23.45],[5.95,31.3,IO],[6.2,31]]);return onRoad(Math.min(x,31),hop(x,24,31,.45)-(x>31?(x-31)*.5:0));
 }

 /* ---- states ---- */
 function blank(){return {L:[0,0,0,0,0],wr:[0,0,0],open:.06,bulge:0,brk:0,sh:0,front:5,fan:0,lift:0,bdy:0,rays:[0,0,0,0,0,0,0],gap:0,rims:1,next:0,
  light:[3,3],size:1,la:1,br:0,turn:null,wave:null,foot:0,hud:[],gather:null,world:1,cam:[17,3,1],seed:0,pos:null,T:0};}
 function done(s,n){ /* the first n pieces, at rest */
  var i;for(i=0;i<n;i++)s.L[i]=1;s.next=n;
  if(n){s.wr=[1,1,1];}if(n>1){s.open=.3;s.brk=1;s.sh=1;s.front=14.6;}if(n>2){s.fan=1;s.front=20.3;}if(n>3){s.lift=1;s.front=27.2;}if(n>4){s.front=31;s.rays=[1,1,1,1,1,1,1];}
  if(n){s.light=onRoad(LX[n-1]);}else{s.light=[3,3];s.size=.34;s.la=.6;s.seed=1;}return s;}
 function rays(t,a){return [0,1,2,3,4,5,6].map(function(k){return ramp(t,a+k*.065,a+k*.065+.36,BACK);});}
 function landing(k,p){
  var s=done(blank(),k);s.pos=function(q){return lpos(k,q);};s.T=p;
  if(k>0){s.light=lpos(k,p);}
  s.hud=[{i:k,p:cl((p-[.72,.9,.82,.78,.74][k])/.82)}];
  if(k===0){s.L[0]=ramp(p,.56,.68);s.wr=[0,1,2].map(function(j){return ramp(p,.6+j*.1,1.0+j*.1,BACK);});
   s.size=kf(p,[[0,.34],[.42,.62],[.56,.3,IN],[.72,1.75,EOUT],[1.15,1,BACK]]);s.la=kf(p,[[0,.6],[.42,.9],[.72,1]]);s.seed=p<.6;s.gather=p<.62?p/.56:null;}
  if(k===1){s.bulge=kf(p,[[.36,0],[.58,1,IN],[.68,.85],[.82,0]]);s.open=kf(p,[[.66,.06],[.95,.3,BACK]]);s.front=Math.max(5,p>.68?s.light[0]:5);if(p>1.1)s.front=14.6;
   s.size=kf(p,[[0,1],[.3,.82],[.68,.82],[.8,1.25],[1.2,1]]);
   s.L[1]=ramp(p,.74,.9);s.brk=ramp(p,.86,1.3,BACK);s.sh=ramp(p,.9,1.55,EOUT);}
  if(k===2){s.L[2]=ramp(p,.3,.62);s.front=Math.max(14.6,p<.9?s.light[0]:kf(p,[[.9,s.light[0]],[1.3,20.3,EOUT]]));s.fan=ramp(p,.55,1.25,BACK);
   s.size=kf(p,[[0,1],[.22,.82],[.5,1.1],[1.3,1]]);}
  if(k===3){s.L[3]=ramp(p,.38,.68);s.front=Math.max(20.3,p<.85?s.light[0]:kf(p,[[.85,24],[1.3,27.2,EOUT]]));
   s.lift=kf(p,[[.6,0],[.82,-.12],[1.08,1.2,EOUT],[1.3,.88],[1.55,1]]);s.bdy=kf(p,[[.76,0],[.96,.22,EOUT],[1.18,-.16],[1.5,0]]);}
  if(k===4){s.L[4]=ramp(p,.42,.72);s.front=Math.max(27.2,s.light[0]);if(p>.85)s.front=31;s.rays=rays(p,.76);
   s.size=kf(p,[[0,1],[.28,.72],[.8,1.1],[.95,1.6,EOUT],[1.35,1,BACK]]);}
  return s;}
 function level5(t){var s=done(blank(),5);s.br=.5-.5*Math.cos((t||0)*TAU/4.2);s.T=t||0;return s;}
 function story(t){
  var s=blank();s.T=t;s.pos=spos;s.gap=1;s.rims=0;s.next=-1;s.light=spos(t);
  s.L[0]=1;s.wr=[1,1,1];
  s.bulge=kf(t,[[.45,0],[.62,.45,IN],[.95,0,EOUT],[1.66,0],[1.78,1],[1.95,0]]);
  s.open=kf(t,[[0,.06],[1.45,.035],[1.7,.035],[2.05,.3,BACK]]);
  s.size=kf(t,[[0,1],[.62,1.1],[.95,1],[1.45,.62],[1.65,.56],[1.85,1.4,EOUT],[2.5,1],[5,1],[5.3,.74],[5.95,1.15],[6.12,1.65,EOUT],[6.4,1.2],[6.55,.9],[6.75,1.5,EOUT],[7.3,1.2],[9.6,1.12]]);
  s.L[1]=ramp(t,1.88,2.08);s.brk=ramp(t,1.98,2.45,BACK);s.sh=ramp(t,2.0,2.75,EOUT);
  s.L[2]=ramp(t,2.6,3.0);s.L[3]=ramp(t,4.02,4.34);s.L[4]=ramp(t,5.55,5.85);
  /* the lit road only ever grows: the light opens it, then it runs on to the window's edge */
  var floor=t<2.15?5:t<3.5?14.6:t<4.5?kf(t,[[3.5,17],[3.95,20.3,EOUT]]):t<6.1?kf(t,[[4.5,24],[5,27.2,EOUT]]):31;
  s.front=t<1.7?5:t<6.1?Math.max(floor,s.light[0]):31;
  s.fan=ramp(t,3.0,3.75,BACK);
  s.lift=kf(t,[[4.15,0],[4.4,-.14],[4.7,1.22,EOUT],[4.98,.86],[5.3,1.06],[5.6,1]]);s.bdy=kf(t,[[4.42,0],[4.64,.24,EOUT],[4.9,-.18],[5.25,0]]);
  s.rays=rays(t,5.98);
  if(t>6.55&&t<7.6)s.wave=kf(t,[[6.55,31],[7.6,1.5,bez(.45,0,.35,1)]]);
  if(t>7.25){s.turn=t-7.25;s.foot=ramp(t,7.55,8.6);}
  s.br=t>9.75?.5-.5*Math.cos((t-9.75)*TAU/4.2):0;
  s.hud=[{i:0,p:t<6.05?0:cl((t-6.05)/.8)}].map(function(h){return {x:31,y:1.8,r:2.1,p:h.p};});
  s.cam=[kf(t,[[0,3],[1.6,3],[2.35,9.6,bez(.4,0,.25,1)],[3.6,15.8,lin],[4.6,21,lin],[5.1,21.6],[6.35,17,IO]]),
   kf(t,[[0,3],[1.6,3],[2.4,3.1],[5,2.9],[6.35,3,IO]]),
   kf(t,[[0,1.9],[1.45,2.02],[1.65,2.04],[2.35,1.62],[4.3,1.55],[5.1,1.5],[6.35,1,IO]])];
  return s;}
 /* ---- drawing ---- */
 function res(T,n){var o=[],i;for(i=0;i<n;i++){var p=T.at(i/(n-1)*T.L);o.push([p.x,p.y]);}return o;}
 var NP=110,W1=[1,0,0],CLOSED=null,BROKEN=null;
 function prep(){if(CLOSED)return;CLOSED=HS.map(function(h){return [-1,1].map(function(d){return res(track(arc_(10,3,h,d*Math.PI,0)),NP);});});
  BROKEN=DOORS.map(function(d){return d.map(function(T){return res(T,NP);});});}
 function wall1(k,s){var h=HS[k]*(.93+.07*s.wr[k]),op=s.open,o=[],i;
  for(i=0;i<NP;i++){var a=op+(TAU-2*op)*i/(NP-1),p=supe(3,3,h,a),c=Math.max(0,Math.cos(a));p[0]+=s.bulge*.42*Math.pow(c,6)*(1-.18*(2-k));o.push(p);}return o;}
 function wall2(k,d,s){return CLOSED[k][d].map(function(v,i){var w=BROKEN[k][d][i],m=s.brk;return [v[0]+(w[0]-v[0])*m,v[1]+(w[1]-v[1])*m];});}
 function wallCol(k){return mixc(BLUE,SEAT[5],.75-k*.3);}
 function halo(T){line(T);stroke(px(17),A(BLUE,.06));stroke(px(9),A(BLUE,.07));}
 function drawWall(pts,col,w,a){var T=track(pts);halo(T);lum(T,col,w,a);return T;}
 function shard(i,s){var q=SHARDS[i],m=s.sh,a=q[0],r=1.1+(q[1]-1.1)*m,x=10+Math.cos(a)*r,y=3+Math.sin(a)*r+.5*Math.sin(Math.PI*m)*(a<0?-1:.4),an=a+(1-m)*2.4,c=Math.cos(an)*.25,n=Math.sin(an)*.25;return [x,y,c,n];}
 function gradf(k,f){if(f>=30.9)return grad(k);var gr=g.createLinearGradient(14.5,0,Math.max(14.8,f),0);for(var i=0;i<=16;i++){var x=14.5+(Math.max(14.8,f)-14.5)*i/16;gr.addColorStop(i/16,A(strandCol(k,x),cl((f-x)/1.5)));}return gr;}
 function strandsUpTo(s){return SEAT.map(function(c,k){var p=[],x,m=cl(s.fan*(1.25)-.25*Math.abs(k-3)/3,0,1.14);
   for(x=14.7;x<31;x+=.12){p.push([x,roadY(x)+(k-3)/6*spread(x)*(x<23?m:1)]);}p.push([31,1.8]);return {T:track(p),col:c,k:k};});}
 function lit(s){
  var t=s.T,a=function(i){g.globalAlpha=s.L[i];return s.L[i]>0;};
  prep();
  if(a(0)){glow(3,3,3,BLUE,.17);dial(3,3,2.68,.3,60);
   if(s.turn===null)[0,1,2].forEach(function(k){if(s.wr[k]<=0)return;g.globalAlpha=s.L[0]*cl(s.wr[k]);var T=drawWall(wall1(k,s),wallCol(k),2.3,.94-k*.11);
    for(var j=0;j<8+k*4;j++)bead(T,((j+.5)/(8+k*4))*T.L,BLUE,1.5,.8);if(s.open>.12){bead(T,0,BLUE,2.4,1);bead(T,T.L,BLUE,2.4,1);}});
   g.globalAlpha=s.L[0];if(s.light[0]>5.4||s.turn!==null)ring(3,3,.42,px(1.3),A(BLUE,.5));
   if(s.open<.1&&s.turn===null&&s.wr[2]>.5){var cg=g.createLinearGradient(3.6,0,6,0);cg.addColorStop(0,A(PALE,.05));cg.addColorStop(1,A(mixc(BLUE,WHITE,.6),.8));g.beginPath();g.moveTo(4.2,3);g.lineTo(6,3);stroke(px(1.6),cg);}}
  if(a(1)){glow(10.2,3,3,BLUE,.2);dial(10,3,2.68,.15,60);
   if(s.turn===null){[0,1,2].forEach(function(k){[0,1].forEach(function(d){var T=drawWall(wall2(k,d,s),wallCol(k),2.3,.94-k*.12);if(s.brk>.6)bead(T,T.L,BLUE,2.4,1);});});
    for(var i=0;i<5;i++){var q=shard(i,s);g.beginPath();g.moveTo(q[0]-q[2],q[1]-q[3]);g.lineTo(q[0]+q[2],q[1]+q[3]);stroke(px(8),A(BLUE,.14));stroke(px(3),A(mixc(BLUE,WHITE,.25),.95*cl(s.sh*4)));}}}
  g.globalAlpha=1;
  /* road: only as far as the light has opened it */
  if(s.front>5.3){g.save();var end=Math.min(s.front,s.L[2]>0?15.7:13.3);g.beginPath();g.rect(0,-4,end,14);g.clip();
   var s0=sAtX(ROAD,s.open>.2?5.2:5.9),s1=sAtX(ROAD,15.7),bg=function(c,al){var q=g.createLinearGradient(Math.min(14.6,end-1.1),0,Math.min(15.7,end),0);q.addColorStop(0,A(c,al));q.addColorStop(1,A(c,0));return q;};
   line(ROAD,s0,s1);g.lineCap='butt';g.lineJoin='round';g.lineWidth=px(24);g.strokeStyle=bg(BLUE,.13);g.stroke();g.lineWidth=px(19);g.strokeStyle=bg([7,13,17],.7);g.stroke();g.lineWidth=px(11);g.strokeStyle=bg(BLUE,.13);g.stroke();
   stroke(px(4),bg(BLUE,1));stroke(px(1.25),bg(mixc(BLUE,WHITE,.7),.95));
   motes(track(RP.filter(function(p){return p[0]>5.3&&p[0]<14.6;})),26,BLUE,.5,31,.6);g.restore();}
  /* one road, then seven */
  if(a(2)){glow(17,3.2,2.8,SEAT[3],.14);dial(17,3,2.68,.13,60);}
  g.globalAlpha=1;
  if(s.front>14.7&&s.L[2]>0){g.save();g.beginPath();g.rect(14,-4,s.front-14+.2,14);g.clip();var ST=strandsUpTo(s),al=s.L[2];
   ST.forEach(function(q){g.globalAlpha=al;g.save();g.beginPath();g.rect(14,-4,s.front-14-(s.front<30.9?1:0),14);g.clip();bed(q.T,q.col,11);g.restore();});g.globalCompositeOperation='lighter';
   ST.forEach(function(q){var gr=gradf(q.k,s.front);line(q.T);g.globalAlpha=.07*al;stroke(px(10),gr);g.globalAlpha=.16*al;stroke(px(4.6),gr);g.globalAlpha=.95*al;stroke(px(2.1),gr);g.globalAlpha=al;motes(q.T,14,q.col,.16,900+q.k*50,.7);});g.restore();}
  /* the bird */
  if(a(3)){glow(23.8,3,3,SEAT[6],.13);dial(24,3,2.68,.17,60);g.save();g.translate(0,s.bdy);drawBird(s.lift);g.restore();}
  /* the sun over the curve of the world */
  if(a(4)){var fx=31,fy=1.8,br=s.br;g.save();g.translate(fx,fy);g.scale(1.6,1);glow(0,0,1.8+.25*br,mixc(BLUE,SEAT[2],.25),.28+.07*br);g.restore();
   dial(fx,fy,1.55,.22,48);
   [[.45,2.3],[.25,3.1],[.13,3.9]].forEach(function(h){var hg=g.createLinearGradient(0,3,0,6.4),hc=mixc(BLUE,WHITE,.2);hg.addColorStop(0,A(hc,h[0]));hg.addColorStop(.5,A(hc,h[0]*.8));hg.addColorStop(1,A(hc,0));g.beginPath();g.ellipse(fx,6.9,2.95,h[1],0,Math.PI,TAU);stroke(px(1.2),hg);});
   RAYS.forEach(function(r,k){var q=s.rays[k];if(q<=0)return;var c=Math.cos(r.a),n=Math.sin(r.a),r0=.66,r1=r0+(r.r*1.12*(1+.03*br)-r0)*q;
    var gr=g.createLinearGradient(fx+c*r0,fy+n*r0,fx+c*r.r*1.4,fy+n*r.r*1.4);gr.addColorStop(0,A(r.c,1));gr.addColorStop(1,A(r.c,.12));
    g.beginPath();g.moveTo(fx+c*r0,fy+n*r0);g.lineTo(fx+c*r1,fy+n*r1);stroke(px(9),A(r.c,.1));stroke(px(2.4),gr);});}
  g.globalAlpha=1;
 }
 function drawBird(lift){
  var B=bird(lift),pale=mixc(BLUE,WHITE,.6),al0=g.globalAlpha;
  var hue=function(al){var q=g.createLinearGradient(0,.6,0,3.8);[pale,SEAT[4],SEAT[3],SEAT[4],SEAT[5]].forEach(function(c,i){q.addColorStop(i/4,A(c,al));});return q;};
  var edge=function(T,w){line(T);stroke(px(w*5),hue(.08));stroke(px(w*2.4),hue(.18));stroke(px(w),hue(1));stroke(px(w*.34),'rgba(255,255,255,.7)');};
  var grains=function(T,n,seed){g.save();g.beginPath();T.p.forEach(function(v,i){i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]);});g.closePath();g.clip();
   for(var i=0;i<n;i++){var sz=px(.7+rnd(seed+i+3)*1.2);g.fillStyle=A(mixc(SEAT[4],WHITE,rnd(seed+i+9)*.8),.2+.6*rnd(seed+i+17));g.fillRect(21.8+rnd(seed+i)*4.6,.5+rnd(seed+i+41)*3.4,sz,sz);}g.restore();};
  shade(B.far,.1,mixc(BLUE,SEAT[5],.5));lum(B.far,mixc(BLUE,SEAT[5],.35),1.6,.75);
  shade(B.near,.88,[9,13,17]);shade(B.near,.1,pale);grains(B.near,240,4100);edge(B.near,1.9);
  B.ribs.forEach(function(r){lum(r.T,r.c,1.7,.9);bead(r.T,r.T.L,r.c,2,1);});
  shade(B.body,.88,[9,13,17]);shade(B.body,.14,pale);grains(B.body,200,5200);edge(B.body,1.9);
  disc(25.0,2.34,px(2),A(pale,1));
 }
 /* the turn: the broken walls lift, bend and settle as rings around the sun */
 function ringAt(k,a0,a1){var o=[],i,R=RINGR[k];for(i=0;i<NP;i++){var a=a0+(a1-a0)*i/(NP-1);o.push([Math.cos(a)*R,Math.sin(a)*R]);}return o;}
 var GAPA=Math.PI-.14,GH=[.30,.25,.21];
 function fly(src,c0,tgt,tau,breathe,arc){
  var spin=GAPA*ramp(tau,.45,1.62,bez(.45,0,.3,1.25)),cs=Math.cos(spin),sn=Math.sin(spin);
  var n=src.length,ant=Math.sin(Math.PI*cl(tau/.24))*(tau<.24?1:0);
  return src.map(function(v,i){var q=cl((tau-.12)/1.42),m=IO(q),bend=ramp(tau,.04,.62),
   cx=c0[0]+(SUN[0]-c0[0])*m,cy=(1-m)*(1-m)*c0[1]+2*m*(1-m)*arc+m*m*SUN[1]+.16*ant,
   rx=v[0]-c0[0],ry=v[1]-c0[1],x=rx+(tgt[i][0]*breathe-rx)*bend,y=ry+(tgt[i][1]*breathe-ry)*bend,
   lift=Math.pow(Math.sin(Math.PI*q),.8),size=(1-.46*lift)*(1+.06*Math.sin(Math.PI*cl((tau-1.5)/.42))*(tau>1.5&&tau<1.92?1:0));
   return [cx+(x*cs-y*sn)*size*(1+.1*ant+.08*lift),cy+(x*sn+y*cs)*size*(1-.12*ant-.08*lift)];});
 }
 function turnDraw(s){
  if(s.turn===null)return;prep();
  var br=1+.012*s.br;
  [2,1,0].forEach(function(k){
   var tau=s.turn-(2-k)*.24;
   /* window 1's wall crosses into window 2 and the two become one hoop, which then flies */
   var full=ringAt(k,GH[k],TAU-GH[k]),two=wall2(k,1,s).slice().reverse().concat(wall2(k,0,s));
   two=res(track(two),NP);
   var home=ramp(tau,0,.55,IO),tt=Math.max(0,tau-.38),settle=ramp(tt,1.25,1.6),col=mixc(wallCol(k),mixc(BLUE,WHITE,.35),.35*settle);
   if(home<1){var w=wall1(k,s).map(function(v){return [v[0]+7*home,v[1]-.55*(1-k*.25)*Math.sin(Math.PI*home)];});
    drawWall(w,col,2.3,(.94-k*.11)*(1-ramp(home,.72,1)));}
   if(tt>.3&&tt<1.5){[.1,.05].forEach(function(d,q){var T0=track(fly(two,[10,3],full,tt-d,br,-2.3));line(T0);stroke(px(1.6),A(col,.1+.1*q));});}
   var T=drawWall(fly(two,[10,3],full,tt,br,-2.3),col,2.3,.96-k*.1);
   bead(T,0,BLUE,2.4,1);bead(T,T.L,BLUE,2.4,1);var nb=8+k*4;if(settle>0)for(var n=0;n<nb;n++)bead(T,(((n+.5+(s.loop||0)*(k===1?-1:k===0?1:2))/nb)%1+1)%1*T.L,mixc(BLUE,WHITE,.4*settle),(1.5+.4*s.br)*settle,.8);
  });
  /* the five broken pieces fly last and click onto the outer circle */
  for(var i=0;i<5;i++){var tau=s.turn-.75-i*.08,q=shard(i,s),m=IO(cl(tau/1.25)),an=-2.5+i*.6+(i>2?.75:0),R=3.25*br,
   ex=SUN[0]+Math.cos(an)*R,ey=SUN[1]+Math.sin(an)*R,x=q[0]+(ex-q[0])*m,y=(1-m)*(1-m)*q[1]+2*m*(1-m)*(-3)+m*m*ey,
   ang=Math.atan2(q[3],q[2]),to=an+Math.PI/2,d=Math.atan2(Math.sin(to-ang),Math.cos(to-ang)),th=ang+d*ramp(tau,.2,1.3,BACK)+(1-m)*m*7,L=.25-.07*m,c=Math.cos(th)*L,n=Math.sin(th)*L;
   g.beginPath();g.moveTo(x-c,y-n);g.lineTo(x+c,y+n);stroke(px(8),A(BLUE,.14));stroke(px(3),A(mixc(BLUE,WHITE,.3),.95));}
  /* a fine tick ring turns a little and locks */
  var ap=ramp(s.turn,1.45,2.4,BACK),al=ramp(s.turn,1.45,1.75);
  if(al>0){var rot=(1-ap)*.7;g.save();g.translate(SUN[0],SUN[1]);g.rotate(rot);
   for(var j=0;j<72;j++){var an2=(j+(s.loop||0)*-6)*TAU/72,dd=Math.abs(Math.atan2(Math.sin(an2+rot-GAPA),Math.cos(an2+rot-GAPA)));if(dd<.26)continue;var l=j%6?.07:.17,R2=3.08*br;g.beginPath();g.moveTo(Math.cos(an2)*R2,Math.sin(an2)*R2);g.lineTo(Math.cos(an2)*(R2+l),Math.sin(an2)*(R2+l));stroke(px(.9),A(BLUE,.34*al));}
   g.restore();
   var flash=Math.max(0,1-Math.abs(s.turn-2.35)/.22);if(flash>0){ring(31,1.8,3.08,px(1.4),A(mixc(BLUE,WHITE,.6),.7*flash),GAPA+.3,GAPA+TAU-.3);}}
 }
 /* the sun's light runs back to where it began */
 function waveDraw(s){
  if(s.wave===null)return;var x=s.wave,fade=ramp(x,1.5,4,lin),gold=mixc(SEAT[2],WHITE,.6),x1=Math.min(31,x+6.8);g.save();g.globalCompositeOperation='lighter';
  /* one smooth wash along each line: a single stroke with a fading gradient, so nothing is stepped */
  var wash=function(T,col){var a=sAtX(T,x),b=sAtX(T,x1);if(b-a<.05)return;
   [[16,.05],[9,.09],[4.5,.22],[2.2,.8]].forEach(function(w,n){var gr=g.createLinearGradient(x,0,x+6.8,0),c=n===3?mixc(col,WHITE,.45):col,i;
    for(i=0;i<=10;i++){var q=i/10,k=Math.pow(1-q,2)*Math.min(1,.25+q*9);gr.addColorStop(q,A(c,w[1]*k*fade));}
    line(T,a,b);g.lineWidth=px(w[0]);g.strokeStyle=gr;g.lineCap='round';g.lineJoin='round';g.stroke();});};
  if(x<15){g.save();g.beginPath();g.rect(-2,-4,x<14.7?17.2:14.7,14);g.clip();wash(ROAD,gold);g.restore();}
  if(x1>14.7){g.save();g.beginPath();g.rect(x<14.7?15.2:14.7,-4,20,14);g.clip();STR.forEach(function(q){wash(q.T,mixc(strandCol(q.k,Math.max(x,16)),gold,.3));});g.restore();}
  var y=roadY(Math.max(3,x));glow(x,y,2.2,gold,.4*fade);glow(x,y,.45,WHITE,.6*fade);g.restore();
 }
 /* fine machinery: rings turn and lock, a measuring line draws and goes */
 function hud(h,s){
  if(!(h.p>0&&h.p<1))return;var x=h.x!==undefined?h.x:CX[h.i],y=h.y!==undefined?h.y:3,r=h.r||3.16,p=h.p,q=BACK(cl(p/.6)),al=cl(p/.12)*(1-ramp(p,.68,1)),col=mixc(BLUE,WHITE,.45);
  var i,a;g.save();
  for(i=0;i<3;i++){a=i*TAU/3+(1-q)*1.5-.9;ring(x,y,r,px(1.3),A(col,.75*al),a,a+1.15);}
  for(i=0;i<2;i++){a=i*Math.PI-(1-q)*2.1+.5;ring(x,y,r+.2,px(.8),A(BLUE,.8*al),a,a+1.7);}
  for(i=0;i<4;i++){a=i*Math.PI/2+Math.PI/4;var d=r+.05+(1-q)*.9,c=Math.cos(a),n=Math.sin(a);g.beginPath();g.moveTo(x+c*(d+.34),y+n*(d+.34));g.lineTo(x+c*d,y+n*d);stroke(px(1.6),A(col,al));}
  var lock=Math.max(0,1-Math.abs(p-.6)/.12);if(lock>0)ring(x,y,r-.16,px(1.2),A(WHITE,.55*lock));
  /* measuring line out from the piece */
  var m=EOUT(cl((p-.12)/.4)),ca=Math.cos(-.62),sa=Math.sin(-.62),x0=x+ca*.7,y0=y+sa*.7,x1=x+ca*(.7+(r-.8)*m),y1=y+sa*(.7+(r-.8)*m),f=al*(1-ramp(p,.5,.8));
  if(m>0){g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);stroke(px(.8),A(col,.8*f));g.beginPath();g.moveTo(x1+sa*.12,y1-ca*.12);g.lineTo(x1-sa*.12,y1+ca*.12);stroke(px(.8),A(col,.9*f));}
  g.restore();
 }
 /* the hero. Stretches with speed along its own path, leaves a tail, squashes before it goes */
 function hero(s){
  var x=s.light[0],y=s.light[1],z=s.size,al=s.la,v=0,an=0;
  if(s.pos){var P=s.pos(s.T),Q=s.pos(Math.max(0,s.T-.033));var dx=P[0]-Q[0],dy=P[1]-Q[1];v=Math.hypot(dx,dy)/.033;an=Math.atan2(dy,dx);
   if(v>3){ /* one tapered streak along the path it took, never beads */
    var pts=[P];for(var j=1;j<=40;j++)pts.push(s.pos(Math.max(0,s.T-j*.0055)));
    var len=0;for(j=1;j<pts.length;j++)len+=Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]);
    if(len>.15){g.save();g.globalCompositeOperation='lighter';
     [[px(8),.2],[px(3.6),.55]].forEach(function(q){var up=[],dn=[];for(var j=0;j<pts.length;j++){var a=pts[Math.max(0,j-1)],b=pts[Math.min(pts.length-1,j+1)],tx=b[0]-a[0],ty=b[1]-a[1],n=Math.hypot(tx,ty)||1,w=q[0]*Math.pow(1-j/(pts.length-1),1.2);
        up.push([pts[j][0]-ty/n*w,pts[j][1]+tx/n*w]);dn.push([pts[j][0]+ty/n*w,pts[j][1]-tx/n*w]);}
       var e=pts[pts.length-1],gr=g.createLinearGradient(P[0],P[1],e[0],e[1]+.001);gr.addColorStop(0,A(mixc(BLUE,WHITE,.65),q[1]*cl((v-3)/8)));gr.addColorStop(1,A(BLUE,0));
       g.beginPath();up.concat(dn.reverse()).forEach(function(v,i){i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]);});g.closePath();g.fillStyle=gr;g.fill();});
     g.restore();}}}
  var st=1+cl(v/30,0,.7);
  g.save();g.globalAlpha=al;g.globalCompositeOperation='lighter';
  glow(x,y,1.3*z+.2*s.br,mixc(BLUE,WHITE,.3),.8);g.globalCompositeOperation='source-over';
  g.translate(x,y);ring(0,0,.43*z*(1+.05*s.br),px(1.3),A(PALE,.85*cl((z-.3)*3)*(1-cl(v/14))));g.rotate(an);g.scale(st,1/Math.sqrt(st));
  disc(0,0,.21*z,'#fff');g.restore();
 }
 function gather(q){ /* motes drawn in before the light wakes */
  for(var i=0;i<26;i++){var a=rnd(i+3)*TAU,d0=.9+rnd(i+31)*1.6,m=IN(cl(q*1.25-rnd(i+57)*.25)),d=.16+d0*(1-m),sw=a+m*1.1;
   if(m<=0||m>=1)continue;disc(3+Math.cos(sw)*d,3+Math.sin(sw)*d,px(1.2+rnd(i)*1.4),A(mixc(BLUE,WHITE,.4),.35+.6*m));}
 }
 /* ---- one frame. u = px per grid unit, (x0,y0) = grid origin, W H = canvas ---- */
 function circ(i,r){g.moveTo(CX[i]+(r||3),3);g.arc(CX[i],3,r||3,0,TAU);}
 function frame(ctx,W,H,u,s){
  prep();g=K.use(ctx);SM=false;S=u/29;PX=1/u;CK=1.4*u/45;
  var x0=(W-34*u)/2,y0=(H-6*u)/2,c=s.cam,i;
  g.save();g.translate(W/2,H/2);g.scale(c[2],c[2]);g.translate(-(x0+c[0]*u),-(y0+c[1]*u));g.translate(x0,y0);g.scale(u,u);
  g.globalAlpha=s.world;dust(330,101,-2,36,PALE,.26,s.T);g.globalAlpha=1;
  if(s.world>0){
   /* windows and what is not earned yet */
   if(s.rims>0){g.beginPath();for(i=0;i<5;i++)circ(i);g.fillStyle=A([9,13,16],s.rims*s.world);g.fill();}
   for(i=0;i<5;i++){var un=(1-s.L[i])*s.world;if(un<=0)continue;var nx=i===s.next;g.save();g.globalAlpha=un*(s.gap>=1?.62:1);
    if(s.rims>0){g.beginPath();circ(i);g.clip();glow(CX[i],3,3,BLUE,nx?.13:.04);dust(30,11+i,CX[i]-3,CX[i]+3,BLUE,nx?.4:.2,6.4);}
    unlit(i,nx);g.restore();}
   if(s.gap<1)for(i=0;i<4;i++){line(ROAD,sAtX(ROAD,CX[i]+3),sAtX(ROAD,CX[i+1]-3));var on=s.L[i+1]>.5;stroke(px(on?2:1.2),A(BLUE,(on?.85:.3)*(1-s.gap)*s.world));}
   if(s.foot>0){g.globalAlpha=s.foot*.24*s.world;[0,1].forEach(function(j){unlit(j,true);});g.globalAlpha=1;ring(3,3,.42,px(1.3),A(BLUE,.4*s.foot));}
   /* the lit picture on its own layer: inside the windows, then the gaps */
   var m=g.getTransform(),cv=g.canvas;
   if(!LAYER)LAYER=document.createElement('canvas');if(LAYER.width!==cv.width||LAYER.height!==cv.height){LAYER.width=cv.width;LAYER.height=cv.height;}
   var main=g;g=K.use(LAYER.getContext('2d'));g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(m);g.save();lit(s);g.restore();g=K.use(main);
   var put=function(al,path,rule){if(al<=0)return;g.save();g.beginPath();path();g.clip(rule||'nonzero');g.globalAlpha=al;g.setTransform(1,0,0,1,0,0);g.drawImage(LAYER,0,0);g.restore();};
   put(s.world,function(){for(var i=0;i<5;i++)circ(i);});
   put(s.gap*s.world,function(){g.rect(-8,-8,50,22);for(var i=0;i<5;i++)circ(i);},'evenodd');
   waveDraw(s);turnDraw(s);runDraw(s);
   if(s.rims>0)for(i=0;i<5;i++){var ra=s.rims*s.world;if(s.L[i]>.5){ring(CX[i],3,3+px(2),px(1),A(BLUE,.24*ra));ring(CX[i],3,3-px(.6),px(1.7),A(mixc(BLUE,WHITE,.12),.95*ra));}
    else{var n2=i===s.next;ring(CX[i],3,3-px(1),px(n2?2:1.2),A(BLUE,(n2?.6:.25)*ra));}}
   s.hud.forEach(function(h){hud(h,s);});
  }
  if(s.gather!==null)gather(s.gather);
  hero(s);
  g.restore();
 }
 function backdrop(x,W,H){x.fillStyle='#0B0F12';x.fillRect(0,0,W,H);g=K.use(x);glow(W*.1,0,W*.3,[220,144,68],.05);glow(W*.9,H,W*.3,[119,145,239],.09);}
 /* the finished picture, at rest */
 function rest(){var s=story(SLEN);s.br=.35;s.turn=4;s.hud=[];return s;}

 /* ---- the small signs, drawn for 48 px: fewer lines, heavier ---- */
 function small(ctx,i,cx,cy,d,state){
  g=K.use(ctx);var on=state!=='later',k=d/48;g.save();g.translate(cx,cy);g.scale(k,k);
  disc(0,0,23,'#090D10');g.beginPath();g.arc(0,0,23.4,0,TAU);g.clip();
  var B=mixc(BLUE,WHITE,.1),V=mixc(BLUE,SEAT[5],.6),al=on?1:.3;
  var st=function(w,c,a){g.lineWidth=w;g.strokeStyle=A(c,(a===undefined?1:a)*al);g.lineCap='round';g.lineJoin='round';g.stroke();};
  var L=function(p,w,c,a){g.beginPath();g.moveTo(p[0],p[1]);for(var j=2;j<p.length;j+=2)g.lineTo(p[j],p[j+1]);st(w,c,a);};
  var dot=function(x,y,r){if(!on)return;g.save();g.globalCompositeOperation='lighter';glow(x,y,r*3,mixc(BLUE,WHITE,.3),.65);g.restore();disc(x,y,r,'#fff');};
  if(i===0){[[8.6,V],[16,B]].forEach(function(q){g.beginPath();g.arc(0,0,q[0],0,TAU);st(2.8,q[1]);});dot(0,0,3.6);}
  if(i===1){g.beginPath();g.arc(-1,0,16.5,.27*Math.PI,1.73*Math.PI);st(3.4,B);
   L([8.8,-13.4,14.5,-18],3.4,B);L([8.8,13.4,14.5,18],3.4,B);
   L([-9,0,9,0],2.6,B,.7);L([8,-6,12.5,-9.5],2.4,V);L([8,6,12.5,9.5],2.4,V);dot(14.5,0,4.3);}
  if(i===2){[[SEAT[0],-13],[SEAT[3],0],[SEAT[6],13]].forEach(function(q){g.beginPath();g.moveTo(-7,0);g.bezierCurveTo(4,0,8,q[1],24,q[1]);st(3,q[0]);});L([-24,0,-7,0],3.4,BLUE);dot(-6,0,4);}
  if(i===3){ /* one raised wing, one body: two solid shapes */
   var fill=function(c){g.fillStyle=A(c,al);g.fill();};
   g.beginPath();g.moveTo(-1,3);g.quadraticCurveTo(-1,-13,-19,-19);g.quadraticCurveTo(-17,-13,-11,-12);g.quadraticCurveTo(-17,-10,-15,-6);g.lineTo(-8,-5);g.quadraticCurveTo(-13,-1,-10,3);g.closePath();fill(mixc(BLUE,WHITE,.4));
   g.beginPath();g.moveTo(5,0);g.quadraticCurveTo(5,-10,15,-16);g.quadraticCurveTo(14,-7,10,0);g.closePath();fill(V);
   g.beginPath();g.moveTo(-20,17);g.lineTo(-10,5);g.quadraticCurveTo(-3,1,6,0);g.quadraticCurveTo(10,-7,16,-3);g.lineTo(23,-1);g.lineTo(16,2);g.quadraticCurveTo(11,13,-1,12);g.lineTo(-9,10);g.closePath();fill(B);
   dot(2,6,3.6);}
  if(i===4){var fy=1;RAYS.forEach(function(r,j){if(j%3===1||j%3===2)return;});
   [0,2,3,4,6].forEach(function(j){var r=RAYS[j],c=Math.cos(r.a),n=Math.sin(r.a);L([c*10,fy+n*10,c*20,fy+n*20],3,r.c);});
   g.beginPath();g.arc(0,fy,7,0,TAU);st(2,PALE,.8);g.beginPath();g.ellipse(0,32,28,17,0,Math.PI,TAU);st(2.4,B,.7);dot(0,fy,4.2);}
  g.restore();
  ring(cx,cy,d/2-.8,state==='later'?1:1.5,A(BLUE,state==='lit'?.95:state==='next'?.6:.25));
 }

 /* ---- the resting loop: one easy beat and a glide, light along the seven lines, the rings turning. s.loop 0..1 ---- */
 var LOOP=10;
 function loopState(t){var L=((t/LOOP)%1+1)%1,q=L*LOOP,s=rest();s.loop=L;
  s.br=.5-.5*Math.cos(TAU*L);
  /* wind up, the down stroke, the recover, then a long glide. The body answers late. */
  s.lift=kf(q,[[0,1],[.55,1.09,IO],[1.25,.5,IN],[2.3,1.05,IO],[3.2,1,IO],[6.6,.965,IO],[10,1,IO]]);
  s.bdy=kf(q,[[0,0],[.75,.04,IO],[1.55,-.11,EOUT],[2.75,.035,IO],[3.8,0,IO],[6.8,.03,IO],[10,0,IO]]);
  return s;}
 function runDraw(s){if(s.loop===undefined)return;g.save();g.globalCompositeOperation='lighter';
  STR.forEach(function(st){var p=(s.loop+st.k*.045)%1,a=sAtX(st.T,15),b=sAtX(st.T,30.4),len=(b-a)*.2,head=a+(b-a+len)*p,s0=Math.max(a,head-len),s1=Math.min(b,head),env=Math.min(1,p*5,(1-p)*5);
   if(s1-s0<.1)return;var P=st.T.at(s0),Q=st.T.at(s1),gr=g.createLinearGradient(P.x,P.y,Q.x,Q.y+.001),c=mixc(st.col,WHITE,.55);gr.addColorStop(0,A(c,0));gr.addColorStop(1,A(c,.6*env));
   [[px(7),.25],[px(2.2),.8]].forEach(function(w){line(st.T,s0,s1);g.globalAlpha=w[1];g.lineWidth=w[0];g.strokeStyle=gr;g.lineCap='round';g.stroke();});g.globalAlpha=1;});
  g.restore();}

 return {nm:'Liberation',
  level:function(n){return n>=5?rest():done(blank(),n);},
  /* piece k (0..4) arriving, p seconds in */
  landing:landing, land:LAND,
  story:story, len:SLEN,
  loop:loopState,
  frame:function(ctx,W,H,s){backdrop(ctx,W,H);frame(ctx,W,H,(W-48)/34,s);},
  /* one window at tile size */
  small:small};
})(BADGEART.kit);});
