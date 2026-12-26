/* shared parts. A picture is {nm, col, draw(v), hero(v)}. v: p[0..4] piece 0..1, u turn 0..1, t seconds. */
var SEAT=[[223,71,67],[220,144,68],[222,190,89],[82,215,164],[73,189,226],[119,145,239],[169,122,227]];
var WHITE=[255,255,255],PALE=[214,232,240],CX=[3,10,17,24,31],PICS={},ORDER=[];
var IN=bez(.4,0,1,1),IO=bez(.6,0,.25,1),BACK=bez(.34,1.56,.64,1),LAYER=null;
var PX=1,S=1,CK=1,GHOST=0,SM=false,AL=1;
function kf(t,k){if(t<=k[0][0])return k[0][1];for(var i=1;i<k.length;i++)if(t<=k[i][0]){var a=k[i-1],b=k[i],q=(t-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*(k[i][2]||EMOVE)(q);}return k[k.length-1][1];}
function ramp(t,a,b,e){return (e||EMOVE)(cl((t-a)/(b-a)));}
function lin(t){return t;}
function px(v){return v*S*PX;}
function on(p){return cl(p*6);} /* a piece fades in at the start of its landing */
/* ---- shapes are point lists ---- */
function cubic(a,b,c,d,n){var o=[],i;n=n||40;for(i=0;i<=n;i++){var t=i/n,m=1-t;o.push([m*m*m*a[0]+3*m*m*t*b[0]+3*m*t*t*c[0]+t*t*t*d[0],m*m*m*a[1]+3*m*m*t*b[1]+3*m*t*t*c[1]+t*t*t*d[1]]);}return o;}
function seg(a,b,n){var o=[],i;n=n||20;for(i=0;i<=n;i++)o.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);return o;}
function ell(x,y,rx,ry,a0,a1,n){var o=[],i;n=n||60;for(i=0;i<=n;i++){var a=a0+(a1-a0)*i/n;o.push([x+Math.cos(a)*rx,y+Math.sin(a)*ry]);}return o;}
function cr(P,n){var o=[],i,j;n=n||24;for(i=0;i<P.length-1;i++){var p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;
 for(j=0;j<n;j++){var t=j/n,t2=t*t,t3=t2*t;o.push([0,1].map(function(k){return .5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t3);}));}}
 o.push(P[P.length-1]);return o;}
function resample(P,n){var T=track(P),o=[],i;for(i=0;i<n;i++){var q=T.at(i/(n-1)*T.L);o.push([q.x,q.y]);}return o;}
function mix(A_,B_,m){var a=resample(A_,90),b=resample(B_,90);return a.map(function(v,i){return [v[0]+(b[i][0]-v[0])*m,v[1]+(b[i][1]-v[1])*m];});}
/* ---- the brush: light on a line. o: {a alpha, q draw-on 0..1, w width px} ---- */
function trace(P,q){g.beginPath();if(q>=1){P.forEach(function(v,i){i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]);});return;}var T=track(P);T.sub(0,T.L*q);}
function sk(w,col){g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';g.stroke();}
function line(P,col,o){o=o||{};var a=(o.a===undefined?1:o.a)*AL,q=o.q===undefined?1:o.q,w=o.w||2.2;if(a<=.004||q<=.004)return;
 trace(P,q);
 if(GHOST){sk(px(SM?1.6:1.3),A(col,GHOST*cl(a)));return;}
 if(SM){sk(px(w*1.25),A(col,a*.95));return;}
 sk(px(w*7),A(col,a*.06));sk(px(w*4),A(col,a*.07));sk(px(w*2.4),A(col,a*.16));sk(px(w),A(col,a*.95));sk(px(w*.34),A(mixc(col,WHITE,.7),a*.7));}
function dot(x,y,r,col,a){a=(a===undefined?1:a)*AL;if(a<=.004||(GHOST&&SM))return;disc(x,y,px(SM?r*1.2:r),A(mixc(col,WHITE,GHOST?0:.3),a*(GHOST?GHOST:1)));}
function soft(x,y,r,col,a){if(GHOST||SM||a*AL<=.004)return;glow(x,y,r,col,a*AL);}
function beads(P,n,col,a,r){if(SM||GHOST)return;var T=track(P);for(var i=0;i<n;i++){var p=T.at((i+.5)/n*T.L);dot(p.x,p.y,r||1.4,col,a===undefined?.8:a);}}
function grains(seed,n,x,y,rx,ry,col,a){if(SM||GHOST)return;for(var i=0;i<n;i++){var an=rnd(seed+i)*TAU,d=Math.sqrt(rnd(seed+i+7)),s=px(.7+rnd(seed+i+3)*1.4);g.fillStyle=A(mixc(col,WHITE,rnd(seed+i+9)*.6),a*AL*(.25+.75*rnd(seed+i+17)));g.fillRect(x+Math.cos(an)*rx*d,y+Math.sin(an)*ry*d,s,s);}}
function dial(cx,cy,r,col,a){if(SM||GHOST)return;a*=AL;ring(cx,cy,r,px(.8),A(col,a*.6));for(var i=0;i<60;i++){var an=i*TAU/60,l=i%5?.07:.18;g.beginPath();g.moveTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r);g.lineTo(cx+Math.cos(an)*(r+l),cy+Math.sin(an)*(r+l));sk(px(.9),A(col,a));}}
function dust(n,seed,x0,x1,col,a,t){for(var i=0;i<n;i++){var x=x0+rnd(seed+i)*(x1-x0),y=rnd(seed+i+501)*6,dx=Math.sin(t*.5+i)*.035,dy=Math.cos(t*.4+i*1.7)*.035,sz=px(.7+rnd(i+seed+9)*1.3);
 g.fillStyle=A(mixc(col,WHITE,.3),a*(.2+.8*rnd(i+seed+77)));g.fillRect(x+dx,y+dy,sz,sz);}}
function hud(x,y,p,col0){if(!(p>0&&p<1))return;var r=3.16,q=BACK(cl(p/.6)),al=cl(p/.12)*(1-ramp(p,.68,1)),col=mixc(col0,WHITE,.45),i,a;
 for(i=0;i<3;i++){a=i*TAU/3+(1-q)*1.5-.9;ring(x,y,r,px(1.3),A(col,.75*al),a,a+1.15);}
 for(i=0;i<2;i++){a=i*Math.PI-(1-q)*2.1+.5;ring(x,y,r+.2,px(.8),A(col0,.8*al),a,a+1.7);}
 for(i=0;i<4;i++){a=i*Math.PI/2+Math.PI/4;var d=r+.05+(1-q)*.9,c=Math.cos(a),n=Math.sin(a);g.beginPath();g.moveTo(x+c*(d+.34),y+n*(d+.34));g.lineTo(x+c*d,y+n*d);sk(px(1.6),A(col,al));}
 var lock=Math.max(0,1-Math.abs(p-.6)/.12);if(lock>0)ring(x,y,r-.16,px(1.2),A(WHITE,.55*lock));}
/* one tapered streak along points, head first */
function streak(pts,col,w,a){if(pts.length<2)return;var len=0,j;for(j=1;j<pts.length;j++)len+=Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]);if(len<.12)return;
 var up=[],dn=[],n=pts.length;for(j=0;j<n;j++){var p=pts[Math.max(0,j-1)],q=pts[Math.min(n-1,j+1)],tx=q[0]-p[0],ty=q[1]-p[1],m=Math.hypot(tx,ty)||1,h=w*Math.pow(1-j/(n-1),1.2);up.push([pts[j][0]-ty/m*h,pts[j][1]+tx/m*h]);dn.push([pts[j][0]+ty/m*h,pts[j][1]-tx/m*h]);}
 var gr=g.createLinearGradient(pts[0][0],pts[0][1],pts[n-1][0],pts[n-1][1]+.001);gr.addColorStop(0,A(col,a));gr.addColorStop(1,A(col,0));
 g.beginPath();up.concat(dn.reverse()).forEach(function(v,i){i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]);});g.closePath();g.fillStyle=gr;g.fill();}
/* ---- the finished frame: depth behind, and one place the eye lands ---- */
function finale(pic,v){var k=ramp(v.u,.35,1),f=pic.focus,col=pic.col,al=AL,i;if(k<=0)return;
 g.save();g.translate(f[0],f[1]);g.scale(1.7,1);glow(0,0,8.5,col,.2*k);glow(0,0,3.6,col,.2*k);g.restore();
 var spin=(1-BACK(cl((v.u-.4)/.55)))*.9;
 [[f[2]||3.4,60,.34],[(f[2]||3.4)+1.3,90,.14]].forEach(function(r,n){ring(f[0],f[1],r[0],px(.8),A(col,r[2]*.7*k));for(i=0;i<r[1];i++){var a=i*TAU/r[1]+spin*(n?-1:1),l=i%5?.09:.22;g.beginPath();g.moveTo(f[0]+Math.cos(a)*r[0],f[1]+Math.sin(a)*r[0]);g.lineTo(f[0]+Math.cos(a)*(r[0]+l),f[1]+Math.sin(a)*(r[0]+l));sk(px(.9),A(col,r[2]*k));}});
 for(i=0;i<170;i++){var an=rnd(i+700)*TAU,d=1+Math.pow(rnd(i+701),1.6)*15,sz=px(.8+rnd(i+702)*2),x=f[0]+Math.cos(an+v.t*.02)*d*1.5,y=f[1]+Math.sin(an+v.t*.02)*d*.55;g.fillStyle=A(mixc(col,WHITE,.35),k*(.15+.6*rnd(i+703))*(1-d/18));g.fillRect(x,y,sz,sz);}
 AL=al;}
/* ---- time ---- */
var LAND=1.6,BRIDGE=8.0,STORY=8.6,SLEN=10,FILM=20,HOLD=[.25,1.6,2.95,4.3,5.65],PLEN=1.35;
function state(p,u,t){return {p:p,u:u,t:t};}
function landingV(k,s){return state([0,1,2,3,4].map(function(i){return i<k?1:i===k?cl(s/LAND):0;}),0,s);}
function levelV(n,t){return state([0,1,2,3,4].map(function(i){return i<n?1:0;}),0,t||0);}
function storyV(t){return state(HOLD.map(function(a){return cl((t-a)/PLEN);}),cl((t-7.1)/2.5),t);}
function restV(){return state([1,1,1,1,1],1,11.2);}
/* the film: five landings, a short dark breath, the story */
function filmAt(T){
 if(T<BRIDGE){var k=Math.min(4,Math.floor(T/LAND)),s=T-k*LAND;return {v:landingV(k,s),f:function(dt){return landingV(k,Math.max(0,s-dt));},gap:0,rims:1,next:k,hud:k,world:1};}
 if(T<STORY){var q=(T-BRIDGE)/(STORY-BRIDGE);return {v:levelV(5,T),gap:ramp(q,0,.5),rims:1-ramp(q,0,.5),next:-1,world:1-ramp(q,.5,1)};}
 var t=T-STORY;return {v:storyV(t),f:function(dt){return storyV(Math.max(0,t-dt));},gap:1,rims:0,next:-1,world:ramp(t,0,.35)};}
/* ---- one frame ---- */
function circ(i,r){g.moveTo(CX[i]+(r||3),3);g.arc(CX[i],3,r||3,0,TAU);}
function frame(ctx,W,H,u,pic,o){
 g=ctx;SM=false;GHOST=0;AL=1;S=u/29;PX=1/u;var v=o.v,x0=(W-34*u)/2,y0=(H-6*u)/2,i,col=pic.col;
 g.save();g.translate(x0,y0);g.scale(u,u);
 g.globalAlpha=o.world;dust(260,101,-1,35,PALE,.24,v.t);g.globalAlpha=1;
 if(o.world>0){
  if(o.rims>0){g.beginPath();for(i=0;i<5;i++)circ(i);g.fillStyle=A([9,13,16],o.rims*o.world);g.fill();}
  /* not earned yet: the same drawing, one thin unlit line */
  for(i=0;i<5;i++){var un=(1-on(v.p[i]))*o.world*(o.rims>0?1:.6);if(un<=0)continue;var nx=i===o.next;g.save();g.beginPath();circ(i);g.clip();g.globalAlpha=un;
   if(o.rims>0){glow(CX[i],3,3,col,nx?.12:.04);dust(28,11+i,CX[i]-3,CX[i]+3,col,nx?.35:.18,6);}
   GHOST=(nx?.75:.3)*(pic.ghost||1);pic.draw(levelV(5,0));GHOST=0;g.restore();}
  if(o.rims>0&&pic.thread)for(i=0;i<4;i++){var P=pic.thread(i);g.beginPath();g.moveTo(P[0][0],P[0][1]);P.forEach(function(q){g.lineTo(q[0],q[1]);});sk(px(1.1),A(col,(v.p[i+1]>.5?.7:.28)*o.rims*o.world));}
  var m=g.getTransform(),cv=g.canvas;if(!LAYER)LAYER=document.createElement('canvas');if(LAYER.width!==cv.width||LAYER.height!==cv.height){LAYER.width=cv.width;LAYER.height=cv.height;}
  var main=g;g=LAYER.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(m);g.save();
  var away=1-ramp(v.u,.05,.5);for(i=0;i<5;i++){AL=on(v.p[i])*away;if(AL>0){glow(CX[i],3,3,col,.14*AL);dial(CX[i],3,2.68,col,.18);}}AL=1;if(v.u>0&&pic.focus)finale(pic,v);pic.draw(v);g.restore();AL=1;g=main;
  var put=function(al,path,rule){if(al<=0)return;g.save();g.beginPath();path();g.clip(rule||'nonzero');g.globalAlpha=al;g.setTransform(1,0,0,1,0,0);g.drawImage(LAYER,0,0);g.restore();};
  put(o.world,function(){for(var i=0;i<5;i++)circ(i);});
  put(o.gap*o.world,function(){g.rect(-8,-8,50,22);for(var i=0;i<5;i++)circ(i);},'evenodd');
  if(o.rims>0)for(i=0;i<5;i++){var ra=o.rims*o.world;if(v.p[i]>.5){ring(CX[i],3,3+px(2),px(1),A(col,.24*ra));ring(CX[i],3,3-px(.6),px(1.7),A(mixc(col,WHITE,.12),.95*ra));}
   else{var n2=i===o.next;ring(CX[i],3,3-px(1),px(n2?2:1.2),A(col,(n2?.6:.25)*ra));}}
  if(o.hud!==undefined)hud(CX[o.hud],3,cl((v.p[o.hud]*LAND-.75)/.85),col);
 }
 hero(pic,o);
 g.restore();
}
function hero(pic,o){
 var v=o.v,h=pic.hero(v);if(!h)return;
 if(o.f){var pts=[h],j;for(j=1;j<=30;j++){var q=pic.hero(o.f(j*.0065));pts.push(q);}
  var sp=Math.hypot(pts[0][0]-pts[5][0],pts[0][1]-pts[5][1])/.0325;if(sp>3&&sp<90){g.save();g.globalCompositeOperation='lighter';var c=mixc(pic.col,WHITE,.55),k=cl((sp-3)/8);streak(pts,c,px(8),.2*k);streak(pts,c,px(3.6),.55*k);g.restore();}}
 var x=h[0],y=h[1],z=h[2]===undefined?1:h[2];
 g.save();g.globalCompositeOperation='lighter';glow(x,y,1.25*z,mixc(pic.col,WHITE,.25),.75);g.restore();
 if(pic.mark)pic.mark(x,y,z,v);else{disc(x,y,.21*z,'#fff');ring(x,y,.43*z,px(1.3),A(PALE,.85*cl((z-.3)*3)));}
}
function backdrop(x,W,H){x.fillStyle='#0B0F12';x.fillRect(0,0,W,H);g=x;glow(W*.1,0,W*.3,[220,144,68],.05);glow(W*.9,H,W*.3,[119,145,239],.09);}
/* ---- 48 px: the same drawing, one window, heavier, no detail ---- */
function small(ctx,pic,i,cx,cy,d,state_){
 g=ctx;var u=d/6;SM=true;PX=1/u;S=Math.max(.75,d/48);AL=1;GHOST=(state_==='later'?.28:state_==='next'?.6:0)*(pic.ghost||1);
 g.save();g.translate(cx-CX[i]*u,cy-3*u);g.scale(u,u);disc(CX[i],3,2.9,'#090D10');g.beginPath();circ(i);g.clip();
 pic.draw(levelV(5,0));
 if(state_==='lit'){var h=pic.hero(levelV(i+1,0));if(Math.abs(h[0]-CX[i])<3){g.save();g.globalCompositeOperation='lighter';glow(h[0],h[1],1.2,mixc(pic.col,WHITE,.3),.6);g.restore();disc(h[0],h[1],.42,'#fff');}}
 g.restore();GHOST=0;SM=false;
 ring(cx,cy,d/2-.8,state_==='later'?1:1.5,A(pic.col,state_==='lit'?.95:state_==='next'?.6:.25));
}
function pic(key,o){o.key=key;PICS[key]=o;ORDER.push(key);}

/* ---- the hand: tapered light strokes in a local space. o.L = grid units per local unit, o.WK = weight ---- */
var HAND=(function(){
var O={L:.0058,WK:.62,loop:null};
/* rest loop: a whole number of cycles per loop, 0 when not looping */
function w(n,off){return O.loop===null?0:Math.sin(TAU*(n*O.loop+(off||0)));}
function io(x){x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;}
function out(x){return 1-Math.pow(1-cl(x),3);}
function back(x){x=cl(x)-1;return 1+2.7*x*x*x+1.7*x*x;}
function rm(t,a,b){return cl((t-a)/(b-a));}
function tint(a,b,t){return mixc(a,b,t);}
function bz(p,n){var o=[],i,j;n=n||30;for(i=0;i+3<p.length;i+=3)for(j=i?1:0;j<=n;j++){var t=j/n,m=1-t;o.push([0,1].map(function(k){return m*m*m*p[i][k]+3*m*m*t*p[i+1][k]+3*m*t*t*p[i+2][k]+t*t*t*p[i+3][k];}));}return o;}
function cr(p,n){var o=[],i,j;n=n||20;for(i=0;i<p.length-1;i++){var a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c;for(j=0;j<n;j++){var t=j/n,t2=t*t,t3=t2*t;o.push([0,1].map(function(k){return .5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(3*b[k]-a[k]-3*c[k]+d[k])*t3);}));}}o.push(p[p.length-1]);return o;}
function track(p){var len=[0],i;for(i=1;i<p.length;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));var L=len[len.length-1];
 function at(s){s=cl(s,0,L);var lo=1,hi=p.length-1;while(lo<hi){var m=(lo+hi)>>1;if(len[m]<s)lo=m+1;else hi=m;}var d=len[lo]-len[lo-1]||1,f=(s-len[lo-1])/d,a=p[lo-1],b=p[lo],x=b[0]-a[0],y=b[1]-a[1],n=Math.hypot(x,y)||1;return {x:a[0]+x*f,y:a[1]+y*f,tx:x/n,ty:y/n};}
 return {L:L,at:at};}
function xf(p,x,y,ang,s,flip){var c=Math.cos(ang||0),n=Math.sin(ang||0);return p.map(function(q){var a=q[0]*s*(flip?-1:1),b=q[1]*s;return [x+a*c-b*n,y+a*n+b*c];});}
function trace(p){g.beginPath();p.forEach(function(v,i){i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]);});}
function br(p,w,col,o){o=o||{};var a=(o.a===undefined?1:o.a)*AL,q=o.q===undefined?1:o.q;if(q<=.004||a<=.004||p.length<2)return;g.lineCap='round';g.lineJoin='round';
 /* singles at 48 px: hairlines drop out and the rest is drawn thick. o.sm sets a width, 0 hides */
 if(O.one&&SM){if(o.sm!==undefined){if(!o.sm)return;w=o.sm;}else{if(w<2.4)return;w=Math.max(w*1.7,6.2);}}
 if(GHOST){var T0=track(p),gp=[];for(var j=0;j<=60;j++)gp.push(T0.at(T0.L*cl(q)*j/60));trace(gp.map(function(v){return [v.x,v.y];}));g.lineWidth=(SM?1.6:1.3)/29/O.L;g.strokeStyle=A(col,GHOST*cl(a));if(O.one&&SM){g.lineWidth=1.3*PX/O.L;g.strokeStyle=A(tint(col,WHITE,.2),cl(.42+.72*GHOST));}g.stroke();return;}
 var T=track(p),N=Math.max(8,Math.min(220,p.length*2)),pts=[],i,W=SM?w*.0525/O.L:w*O.WK/45.6/O.L,end=T.L*cl(q),tp=o.t||'mid';
 for(i=0;i<=N;i++)pts.push(T.at(end*i/N));
 if(!SM){trace(pts.map(function(v){return [v.x,v.y];}));g.lineWidth=W*5.5;g.strokeStyle=A(col,.05*a);g.stroke();g.lineWidth=W*2.6;g.strokeStyle=A(col,.11*a);g.stroke();}
 function wd(i){var t=i/N*cl(q);var k=tp==='even'?1:tp==='head'?(.18+.82*Math.pow(1-t,.7))*Math.min(1,.45+t*9):.14+.86*Math.pow(Math.sin(Math.PI*(.04+.92*t)),.7);return W*k*(SM?1:1.25);}
 function ribbon(f,fill){var l=[],r=[];pts.forEach(function(v,i){var h=wd(i)*f/2;l.push([v.x-v.ty*h,v.y+v.tx*h]);r.push([v.x+v.ty*h,v.y-v.tx*h]);});trace(l.concat(r.reverse()));g.closePath();g.fillStyle=fill;g.fill();}
 ribbon(1,A(col,.96*a));if(!SM&&w>=2)ribbon(.36,A(tint(col,WHITE,.72),.85*a));
 [0,N].forEach(function(k){g.beginPath();g.arc(pts[k].x,pts[k].y,wd(k)/2,0,TAU);g.fillStyle=A(col,.9*a);g.fill();});}
function lite(x,y,r,col,a){a*=AL;if(GHOST||SM||a<=.004||r<=0)return;glow(x,y,r,col,a);}
function pip(x,y,r,col,a,halo){a=(a===undefined?1:a)*AL;if(a<=.004||r<=0||(GHOST&&SM))return;var R=SM?Math.min(r,6)*.6*.0525/O.L:r*O.WK/45.6/O.L;if(!GHOST&&!SM)glow(x,y,R*(halo||5),col,.5*a);g.beginPath();g.arc(x,y,R,0,TAU);g.fillStyle=A(tint(col,WHITE,.75),a*(GHOST||1));g.fill();}
function circ(x,y,r,a0,a1){var o=[],i;a0=a0||0;a1=a1===undefined?TAU:a1;for(i=0;i<=90;i++){var a=a0+(a1-a0)*i/90;o.push([x+Math.cos(a)*r,y+Math.sin(a)*r]);}return o;}
function hair(p,col,a,w){a*=AL;if(a<=.004||GHOST)return;trace(p);g.lineWidth=(w||1.1)/45.6/O.L;g.strokeStyle=A(col,a);g.lineCap='round';g.stroke();}
function ticks(x,y,r,col,a,n,spin){if(SM||GHOST||a<=0)return;n=n||60;hair(circ(x,y,r),col,a*.6);for(var i=0;i<n;i++){var an=i*TAU/n+(spin||0),l=(i%5?.018:.045)*r;hair([[x+Math.cos(an)*r,y+Math.sin(an)*r],[x+Math.cos(an)*(r+l),y+Math.sin(an)*(r+l)]],col,a,1);}}
function motes(n,seed,x,y,rx,ry,col,a,t){if(SM||GHOST)return;var u=1/45.6/O.L;for(var i=0;i<n;i++){var X=x+(rnd(seed+i)*2-1)*rx+Math.sin((t||0)*.5+i)*3,Y=y+(rnd(seed+i+501)*2-1)*ry+Math.cos((t||0)*.4+i*2)*3,z=(.7+rnd(i+seed+9)*1.4)*u;g.fillStyle=A(tint(col,WHITE,.3),a*AL*(.2+.8*rnd(i+seed+7)));g.fillRect(X,Y,z,z);}}
/* still parts are drawn once per canvas size and reused. box: [x,y,w,h] in canvas px, or the whole canvas */
var KEPT={},NKEPT=0,FID=0;
function still_(key,fn,box,turn){if(AL<.999||GHOST||SM){fn();return;}var m=g.getTransform(),cv=g.canvas,b=box||[0,0,cv.width,cv.height],
  id=[key,cv.width,b[0],b[1],b[2],b[3],Math.round(m.a*1e3),Math.round(m.e),Math.round(m.f)].join('|'),c=KEPT[id];
 if(!c){if(NKEPT>90){KEPT={};NKEPT=0;}c=document.createElement('canvas');c.width=b[2];c.height=b[3];var main=g;g=c.getContext('2d');g.setTransform(m.a,m.b,m.c,m.d,m.e-b[0],m.f-b[1]);fn();g=main;KEPT[id]=c;NKEPT++;}
 g.save();g.setTransform(1,0,0,1,0,0);if(turn){var ox=m.a*turn[1]+m.c*turn[2]+m.e,oy=m.b*turn[1]+m.d*turn[2]+m.f;g.translate(ox,oy);g.rotate(turn[0]);g.translate(-ox,-oy);}g.drawImage(c,b[0],b[1]);g.restore();}
/* a solid shape that hides what is behind it */
function solid(p,fill){if(GHOST||SM||AL<=0)return;g.save();g.globalAlpha*=cl(AL);trace(p);g.closePath();g.fillStyle=fill||'#0B0F12';g.fill();g.restore();}
/* the singles' pen: long fine lines. a curve chain, c smooth points, l points, e ellipse arc */
function pen(col){return {a:function(ch,w,o){br(bz(ch),w||3.8,col,o);},c:function(pts,w,o){br(cr(pts,18),w||3.8,col,o);},l:function(pts,w,o){br(pts,w||3.8,col,o);},e:function(x,y,rx,ry,w,o,a0,a1,rot){br(E(x,y,rx,ry,a0===undefined?0:a0,a1===undefined?TAU:a1,rot||0),w||3.8,col,o);}};}
function eye(x,y,a){pip(x,y,5.5,WHITE,a===undefined?1:a,5);}
/* the seven colours arrive as light at the turn: a ring of arcs, fine rays, or points */
function ring7(q,x,y,r,a0){if(q<=0)return;for(var i=0;i<7;i++){var s=(a0||-1.5708)+i*TAU/7,k=rm(q,i*.05,i*.05+.65);br(E(x,y,r,r,s+.05,s+TAU/7-.05,0),2.4,SEAT[i],{q:k,a:.95,sm:3});if(k>0)lite(x+Math.cos(s+.45)*r,y+Math.sin(s+.45)*r,90,SEAT[i],.16*k);}}
function rays7(q,x,y,r0,r1,n,a0){if(q<=0)return;n=n||28;for(var i=0;i<n;i++){var an=(a0||0)+i*TAU/n,k=rm(q,(i%7)*.06,(i%7)*.06+.55),e=r0+(r1-r0)*(i%2?.62:1);br([[x+Math.cos(an)*r0,y+Math.sin(an)*r0],[x+Math.cos(an)*e,y+Math.sin(an)*e]],1.8,SEAT[i%7],{q:k,t:'head',a:.85,sm:0});}}
function lights7(q,pts,r){if(q<=0)return;pts.forEach(function(p,i){var k=rm(q,(i%7)*.07,(i%7)*.07+.5);if(k<=0)return;lite(p[0],p[1],60,SEAT[i%7],.34*k);pip(p[0],p[1],(r||7)*k,tint(SEAT[i%7],WHITE,.45),k*(.8+.2*w(1,i/7)),4);});}
/* THE SEVEN SEALS, one family. i 0..6 from Root to Crown; R outer ring, r0 where the petals start;
   k 0 open .. 1 closed. Alone each fills the window; together they nest into one picture. */
var SEALN=[4,6,10,12,16,2,28];
function seal(i,R,r0,k,col){var n=SEALN[i],gap=.5*(1-k),a0=-1.5708+gap,a1=-1.5708+TAU-gap,j,d,sm=SM;
 br(E(0,0,R,R,a0,a1),4.4,col,{t:'even'});br(E(0,0,R-20,R-20,a0+.04,a1-.04),1.5,col,{a:.6});
 for(d=-1;d<=1;d+=2){var an=-1.5708+d*gap,x=Math.cos(an),y=Math.sin(an);br([[x*(R-22),y*(R-22)],[x*(R+18),y*(R+18)]],3,k>.98?WHITE:col,{sm:3.4});}
 var hw=Math.min(.62,Math.PI/n*.9),r1=R-(n===28?44:40),len=r1-r0;
 for(j=0;j<n;j++){var th=-1.5708+j*TAU/n+(n===4?.7854:0),al=.45+.55*k;
  if(n===28){var e=r0+len*(j%2?.6:1);br([[Math.cos(th)*r0,Math.sin(th)*r0],[Math.cos(th)*e,Math.sin(th)*e]],2,col,{t:'head',a:al,sm:j%2?0:2.4});continue;}
  var P=function(r,a){return [Math.cos(th+a)*r,Math.sin(th+a)*r];},side=function(s){return bz([P(r0,0),P(r0+len*.34,s*hw*1.5),P(r0+len*.78,s*hw*.8),P(r1,0)]);};
  br(side(1),2.8,col,{a:al,sm:n>=12?(j%2?0:3):4});br(side(-1),2.8,col,{a:al,sm:n>=12?(j%2?0:3):4});
  if(n<=12){br(bz([P(r0,0),P(r0+len*.3,hw*.6),P(r0+len*.6,hw*.3),P(r0+len*.8,0)]),1.5,col,{a:al*.7});br(bz([P(r0,0),P(r0+len*.3,-hw*.6),P(r0+len*.6,-hw*.3),P(r0+len*.8,0)]),1.5,col,{a:al*.7});}
  if(k>.9)pip(Math.cos(th)*(r1-18),Math.sin(th)*(r1-18),n>12?4:6,tint(col,WHITE,.5),(k-.9)*10,4);}
 if(k>.98){pip(0,-R,8,WHITE,1,5);}}
/* a single (saboteur, fetter, mark, seal): one window centred at (17,3), drawn in a space of radius 500.
   v.p[2] lands it, v.u is its one turn, v.loop its rest. 48 px: small(ctx,pic,2,...) */
function one(v,col,fn){var p=v.p[2];if(p<=0&&!GHOST)return;var was=AL;AL=GHOST?1:on(p);O.one=1;O.L=.0058;O.WK=.62;O.loop=v.loop===undefined?null:v.loop;
 g.save();g.translate(17,3);g.beginPath();g.arc(0,0,2.96,0,TAU);g.clip();g.scale(O.L,O.L);
 lite(0,0,640,col,.07+.09*v.u);motes(34,7,0,0,460,460,col,.45,v.t);ticks(0,0,478,col,.16+.14*v.u,60,0);
 fn(v.u,v.t);g.restore();AL=was;O.one=0;}
/* the five windows. In the story each one opens to the whole field for its moment, then settles back */
function windows(v,col,frames){var i,open=-1,fade=1-rm(v.u,0,.14),T=-1;
 /* story time, read from the pieces: only the story runs HOLD[i] + p*PLEN = t */
 for(i=0;i<5;i++)if(v.p[i]>0&&v.p[i]<1&&Math.abs(v.t-(HOLD[i]+v.p[i]*PLEN))<.001)T=v.t;
 if(fade<=0)return;
 if(!frames.id)frames.id=++FID;
 function zed(i){return T<0?0:io(rm(T,HOLD[i],HOLD[i]+.34))*(1-io(rm(T,HOLD[i]+1.02,HOLD[i]+PLEN)));}
 function one(i){var p=v.p[i];if(p<=0&&!GHOST)return;var z=zed(i),was=AL;AL=(GHOST?1:on(p))*fade;
  var x=CX[i]+(17-CX[i])*z,w=6+29.06*z,h=6+6.27*z,L=.0058+.0074*z,hw=Math.max(500,w/2/L);O.L=L;O.WK=.62+.55*z;
  g.save();g.beginPath();g.roundRect(x-w/2,3-h/2,w,h,2.96*(1-z));g.clip();if(z>0){g.globalAlpha=cl(z*8);g.fillStyle='#0B0F12';g.fill();g.globalAlpha=1;}
  g.translate(x,3);g.scale(L,L);if(SM&&frames.crop&&frames.crop[i]){var cp=frames.crop[i];g.scale(cp[0],cp[0]);g.translate(-cp[1],-cp[2]);}
  var body=function(t){return function(){lite(0,0,700,col,.08);motes(46+Math.round(90*z),31+i,0,0,Math.max(470,hw),470,col,.5,t);frames[i](p,t,hw);};};
  /* an earned window that is not moving is drawn once */
  if(p>=1&&z===0&&!GHOST&&!SM){var al_=AL;AL=1;g.globalAlpha=al_;var m=g.getTransform(),r=Math.ceil(530*Math.hypot(m.a,m.b)),bx=Math.floor(m.e-r),by=Math.floor(m.f-r);still_('w'+frames.id+'.'+i,body(LAND),[bx,by,2*r+2,2*r+2]);AL=al_;}
  else body(v.t)();
  g.restore();AL=was;}
 for(i=0;i<5;i++){if(T>=0&&T>=HOLD[i]&&T<HOLD[i]+PLEN){open=i;continue;}}
 /* a window that fills the field hides the others: do not draw them */
 if(open<0||zed(open)<.999)for(i=0;i<5;i++)if(i!==open)one(i);if(open>=0)one(open);}
/* the finished picture, drawn on a 2400 x 840 sheet laid over the whole field */
function sheet(v,col,fn){if(v.u<=.02)return;O.loop=v.loop===undefined?null:v.loop;var was=AL;AL=rm(v.u,.02,.16);O.L=.014608;O.WK=.72;g.save();g.translate(-.53,-3.14);g.scale(O.L,O.L);
 g.save();g.globalAlpha=AL;g.fillStyle='#0B0F12';g.beginPath();g.rect(0,0,2400,840);g.fill();g.restore();motes(150,500,1200,430,1200,400,tint(col,WHITE,.4),.45,v.t);fn(v.u,v.t);g.restore();AL=was;}
function S(chain,w_,col,o){br(bz(chain),w_,col,o);}
function C(pts,w_,col,o){br(cr(pts,14),w_,col,o);}
function E(x,y,rx,ry,a0,a1,rot){var o=[],i,c=Math.cos(rot||0),n=Math.sin(rot||0);if(a1===undefined){a0=0;a1=TAU;}for(i=0;i<=72;i++){var a=a0+(a1-a0)*i/72,X=Math.cos(a)*rx,Y=Math.sin(a)*ry;o.push([x+X*c-Y*n,y+X*n+Y*c]);}return o;}
function rays(x,y,r0,r1,n,col,a,wd,a0){for(var i=0;i<n;i++){var an=(a0||0)+i*TAU/n;br([[x+Math.cos(an)*r0,y+Math.sin(an)*r0],[x+Math.cos(an)*r1,y+Math.sin(an)*r1]],wd||3,col,{t:'head',a:a});}}
function wave(x0,x1,y,amp,len,ph,wd,col,a,q){var P=[],i;for(i=0;i<=90;i++){var x=x0+(x1-x0)*i/90;P.push([x,y+Math.sin(x/len*TAU+ph)*amp]);}br(P,wd,col,{a:a,q:q});}
/* the loop phase in radians, 0 when not looping */
function ph(){return O.loop===null?0:TAU*O.loop;}
return {alpha:function(a,fn){var k=AL;AL*=a;if(AL>.004)fn();AL=k;},on:function(ctx,fn){var k=g;g=ctx;SM=false;GHOST=0;AL=1;O.one=0;O.L=.0058;O.WK=.6;O.loop=null;fn();g=k;},mix:mix,seal:seal,ghost:function(){return GHOST;},fill:function(p,col,a){a=(a===undefined?1:a)*AL;if(GHOST||a<=0)return;trace(p);g.closePath();g.fillStyle=A(col,a);g.fill();},pen:pen,eye:eye,ring7:ring7,rays7:rays7,lights7:lights7,sm:function(){return SM;},one:one,keep:still_,S:S,C:C,E:E,rays:rays,wave:wave,ph:ph,w:w,O:O,g:function(){return g;},io:io,out:out,back:back,rm:rm,tint:tint,bz:bz,cr:cr,track:track,xf:xf,br:br,glow:lite,dot:pip,circ:circ,hair:hair,dial:ticks,dust:motes,solid:solid,windows:windows,sheet:sheet};
})();
/* the resting loop. After the story the finished picture lives: v.loop runs 0..1 every LOOP seconds, t is held
   so nothing else drifts. Never under reduced motion: show restO() there. */
var LOOP=10,RESTLOOP=false; /* the switch: true once the owner says yes */
function loopV(s){var v=restV();v.loop=((s/LOOP)%1+1)%1;return v;}
function loopO(s){if(!RESTLOOP)return restO();return {v:loopV(s),gap:1,rims:0,next:-1,world:1};}
/* the pictures' brush, handed to the other drawer that uses it (ui/laws13.js) */
if(typeof BADGEART==='object'&&BADGEART){HAND.SEAT=SEAT;BADGEART.hand=HAND;}
