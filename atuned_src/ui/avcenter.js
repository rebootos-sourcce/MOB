/* ============================================================
   THE CENTER OF THE AVATAR PAGE, 1 January 2027. The drawing he saw and
   approved in docs/avatar_2027 (AVATAR.html, LOOK.md), moved in whole. One
   namespaced module, AVC, and nothing global but that name.

   BACK TO FRONT: the auric field, one soft coat in the color of the strongest
   point (auricField's own dominant), the figure, the torus, seven loops a side
   in front of him and faint where they cross him, the vital energy, and the
   seven points. His words: "the ORIC field feels like it's over the torus
   field. Could you reverse that?"

   WHERE A PERSON IS DISTORTED is read off the engine and nothing else
   (engine/charfield.js): a held point bends the loops at its own height
   (torusField tl and pull), draws them in (torusIntensity), puts their threads
   out of step (sh), dims them (g), thickens the vital energy under it and
   thins it above (the reading's own pass), leaks sideways (charSeatState lk,
   the three heaviest) and slows the whole field (V, reachEff,
   charOscillation). Ripple length, glow size and thread spacing are drawing.

   TWO SHEETS. A full one worked out pixel by pixel in an ImageData, so it
   needs no blur, no blend mode and no graphics card, held near a million
   pixels, and a small sharp one over the spine. What holds still is drawn
   once. If a computer can't keep up it draws the field every other frame,
   then a little smaller; the reading never changes.

   WHO CALLS IT: AVSF and AVX (ui/avstagefx.js), which own when it runs, the
   ease after a release and the stillness. This file owns only how it looks.
   ============================================================ */
var AVC=(function(){
 var H=944, S=8.097988, CX=550, FY=59.05, TAU=Math.PI*2;
 var SY=[53.55,47.02,40.21,30.51,20.91,10.57,4.98].map(function(u){return FY+u*S;});
 var TOP=FY+1.6*S, GROUND=888,
  /* the field's own four (addrField): two above the head, two under the feet, on the spine's line */
  FLD=[{nm:'Stellar Gateway',y:14},{nm:'Sol Star',y:40},{nm:'Earth Star',y:908},{nm:'Gaia Gateway',y:932}], N=180, TW=230, TX=CX-TW/2, WH=[255,255,255];
 var HUE=['#2EBEFF','#FF8028','#FFFFFF'];
 /* where each number sits in the reading's own row: seven a name, then the whole field's */
 var F={w:0,ig:7,sh:14,g:21,s:28,tl:35,pass:42,lk:49,aw:56}, L1={G:63,V:64,turb:65,reach:66,bar:67,level:68,share:69,cq:70,rel:71}, LEN=72;
 function c01(v){return v<0?0:v>1?1:v;}
 function cl(v,a,b){return v<a?a:v>b?b:v;}
 function mixc(a,b,t){return [a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t,a[2]*(1-t)+b[2]*t];}
 function rgba(c,a){return 'rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(a<.002?0:a.toFixed(3))+')';}
 function arr(){return new Float32Array(H+1);}
 var SINT=new Float32Array(4096); for(var i0=0;i0<4096;i0++)SINT[i0]=Math.sin(i0/4096*TAU);
 function st(x){return SINT[((x%1+1)*4096|0)&4095];}
 function sin(x){return st(x/TAU);}
 function at(f,y){return f[y<0?0:y>H?H:y|0];}

 /* ---------- the fixed shapes, worked out on the first visit and never at boot ---------- */
 var COL,COLF,U,KN,LOOP,FIG,CH,LEG,AMP=[36,47,52,42,18],made=false;
 function E(y){return (y-TOP)/416-1;}
 function shapes(){
  if(made)return; made=true;
  COL=BANDS.map(function(b){return PAL_FIELD[b];});
  COLF=COL.map(function(h){var n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255];});
  /* the picture's own heights against the engine's: the seven points land on CHAR_SEAT_Y, the crown and the feet on its poles */
  var Y=CHAR_SEAT_Y, AX=[[0,-1.42],[TOP,CHAR_POLE_CROWN],[SY[6],Y[6]],[SY[5],Y[5]],[SY[4],Y[4]],[SY[3],Y[3]],[SY[2],Y[2]],[SY[1],Y[1]],[SY[0],Y[0]],[GROUND,CHAR_POLE_FEET],[H,1.1]];
  U=arr(); var y,i,k,j;
  for(y=0,i=0;y<=H;y++){while(i<AX.length-2&&y>AX[i+1][0])i++;var a=AX[i],b=AX[i+1];U[y]=a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}
  var b0=U.slice();
  for(y=0;y<=H;y++){var t=0,n=0;for(j=-42;j<=42;j+=3){var q=cl(y+j,0,H),w=1-Math.abs(j)/45;t+=b0[q]*w;n+=w;}U[y]=t/n;}
  KN=SY.map(function(c){var o=arr();for(var y=0;y<=H;y++){var d=y-c;o[y]=Math.exp(-d*d/1800);}return o;});
  function cb(a,b,c,d,t){var u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d;}
  LOOP=[];
  for(k=0;k<7;k++){
   var W=505*(.44+.56*k/6),ap=TOP-10-k*6.5,bt=GROUND-2+k*6.5,md=462,X=new Float32Array(N+1),YY=new Float32Array(N+1);
   var A=[[0,TOP+4],[W*.1,ap-16],[W,ap-16],[W,md]],B=[[W,md],[W,bt+16],[W*.1,bt+16],[0,GROUND-22]],rx=[],ry=[],l=[0];
   for(i=0;i<=600;i++){var t1=i/600,Q=t1<.5?A:B,u1=t1<.5?t1*2:t1*2-1;rx.push(cb(Q[0][0],Q[1][0],Q[2][0],Q[3][0],u1));ry.push(cb(Q[0][1],Q[1][1],Q[2][1],Q[3][1],u1));if(i)l.push(l[i-1]+Math.hypot(rx[i]-rx[i-1],ry[i]-ry[i-1]));}
   for(i=0,j=0;i<=N;i++){var d=l[600]*i/N;while(j<599&&l[j+1]<d)j++;var f=(d-l[j])/(l[j+1]-l[j]||1);X[i]=rx[j]+(rx[j+1]-rx[j])*f;YY[i]=ry[j]+(ry[j+1]-ry[j])*f;}
   LOOP.push({X:X,Y:YY,len:l[600],w:W});}
  /* the Body's own outline, so this is the same person */
  FIG=new Path2D(); FIG.addPath(new Path2D(bmOutline1()),new DOMMatrix([S,0,0,S,CX-50.05*S,FY]));
  CH=[1,-1,0].map(function(s){var X=[],Y=[];
   for(var y=SY[0];y>=(s?SY[5]:TOP);y-=2){var i=0;while(i<4&&y<SY[i+1])i++;var t=(SY[i]-y)/(SY[i]-SY[i+1]);X.push(s?(i%2?-1:1)*s*AMP[i]*Math.sin(Math.PI*c01(t)):0);Y.push(y);}
   return {X:X,Y:Y,s:s};});
  LEG=[-1,1].map(function(s){var p=document.createElementNS('http://www.w3.org/2000/svg','path');
   p.setAttribute('d','M'+(CX+s*56)+' '+(GROUND-30)+'C'+(CX+s*50)+' 800 '+(CX+s*46)+' 740 '+(CX+s*50)+' 680C'+(CX+s*52)+' 610 '+(CX+s*30)+' 540 '+CX+' '+(SY[0]+8));
   var n=130,l=p.getTotalLength(),X=[],Y=[];for(var i=0;i<=n;i++){var q=p.getPointAtLength(l*i/n);X.push(q.x-CX);Y.push(q.y);}return {X:X,Y:Y,len:l};});
  var c; for(c=0;c<3;c++)for(i=0;i<15;i++)BEAD.push({c:c,i:i/15*CH[c].X.length,u:gold(i*3+c+1)});
  for(c=0;c<2;c++)for(i=0;i<7;i++)LB.push({l:c,i:(i+c*.5)/7*130});
  for(k=0;k<7;k++)for(j=0;j<2;j++)for(i=0;i<3;i++)COMET.push({k:k,s:j,p:((i+gold(k*2+j))/3)%1});
  DX=CH.map(function(o){return new Float32Array(o.X.length);});}
 function gold(i){return (i*.6180339887)%1;}

 /* ---------- the sheets ---------- */
 var root=null,fcv,fg,tcv,g;
 /* THE FIELD LEANS, 2 January 2027 (his words: "could the field look a little bit more collapsed or a little bit more
    expressed on one side or the other"). BAL is balance()'s masculine share of a hundred, null while nobody has read them.
    KL is the screen's left, the side the Body page draws the masculine channel on, KR the right. The side they lean to
    is a little fuller and the other drawn in, even at 50. Only what lies further out than the figure (RS) moves, so he
    and everything in front of the field stay as they were. The fuller side grows less than the other shrinks, or the
    widest loop would leave the picture. */
 var BAL=null,KL=1,KR=1,RS=200;
 function warp(x,k){return x<=RS?x:RS+(x-RS)*k;}
 function sides(m){
  if(m===BAL)return;
  BAL=m; var d=m==null?0:cl((m-50)/100,-.35,.35), full=1+Math.abs(d)*.3, thin=1-Math.abs(d)*1.3;
  KL=d>=0?full:thin; KR=d>=0?thin:full; settled=false; if(dirty!==99)dirty=8;}
 var FW=0,FH=0,Z=1,OX=0,OY=0,SC=1,IMG,buf,BGM=[],COV,BASE,BASE2,BASE3,AUR,HW,HH,WASH,EDG,EDA,DPRT=1,LEAN=0,PROF=null,ready=false,box=[0,0,0];
 function mount(el){
  if(root===el)return;
  root=el; ready=false; box=[0,0,0];
  fcv=document.createElement('canvas'); fcv.id='avsf'; fcv.setAttribute('aria-hidden','true');
  tcv=document.createElement('canvas'); tcv.id='avspine'; tcv.setAttribute('aria-hidden','true');
  el.insertBefore(tcv,el.firstChild); el.insertBefore(fcv,tcv);
  fg=fcv.getContext('2d',{alpha:false}); g=tcv.getContext('2d');}
 /* the exact distance field, Felzenszwalb, squared */
 function edt2(f,w,h){
  var INF=1e9,m=Math.max(w,h),v=new Int32Array(m),z=new Float64Array(m+1),q=new Float64Array(m),x,y;
  function run(n,o,d){var i,k=0;for(i=0;i<n;i++)q[i]=f[o+i*d];v[0]=0;z[0]=-INF;z[1]=INF;
   for(i=1;i<n;i++){var s=((q[i]+i*i)-(q[v[k]]+v[k]*v[k]))/(2*i-2*v[k]);while(s<=z[k]){k--;s=((q[i]+i*i)-(q[v[k]]+v[k]*v[k]))/(2*i-2*v[k]);}k++;v[k]=i;z[k]=s;z[k+1]=INF;}
   for(k=0,i=0;i<n;i++){while(z[k+1]<i)k++;f[o+i*d]=(i-v[k])*(i-v[k])+q[v[k]];}}
  for(x=0;x<w;x++)run(h,x,w); for(y=0;y<h;y++)run(w,y*w,1);}
 /* the stage's own slate room, the one a record nobody has read stands in. The person's color is the auric field's here */
 function room(q){
  q.fillStyle='#21272A'; q.fillRect(0,0,FW,FH);
  if(typeof EnvFX==='undefined')return;
  var c=document.createElement('canvas'),o={w:FW,h:FH,cx:FW/2,cy:FH*370/764,cq:50,dq:0,chaos:'cq',on:1,dpr:1,step:8};
  EnvFX.size(c,o); EnvFX.draw(c,o,0); q.drawImage(c,0,0,FW,FH);}
 function size(force){
  if(!root)return false;
  shapes();
  var w=root.clientWidth,h=root.clientHeight,pr=Math.min(window.devicePixelRatio||1,2); if(w<50||h<50)return false;
  if(!force&&ready&&box[0]===w&&box[1]===h&&box[2]===pr)return true;
  box=[w,h,pr];
  var sc=Math.min(pr,Math.sqrt(1.04e6/(w*h))); if(LEAN>1)sc*=.7;
  FW=Math.round(w*sc)&~1; FH=Math.round(h*sc)&~1; Z=Math.min(FH/H,FW/1086); OX=FW/2-CX*Z; OY=FH/2-471*Z; SC=sc;
  var cz=Z/sc,i,x,y;
  fcv.width=FW; fcv.height=FH; DPRT=Math.min(2,pr)*cz; tcv.width=Math.round(TW*DPRT); tcv.height=Math.round(H*DPRT);
  tcv.style.cssText='left:'+(OX/sc+TX*cz).toFixed(2)+'px;top:'+(OY/sc).toFixed(2)+'px;width:'+(TW*cz)+'px;height:'+(H*cz)+'px';
  var c=document.createElement('canvas'); c.width=FW; c.height=FH; var q=c.getContext('2d',{willReadFrequently:true});
  function W0(){q.setTransform(Z,0,0,Z,OX,OY);}
  function W1(){q.setTransform(1,0,0,1,0,0);}
  /* how much of each pixel is him, and his edge */
  W0(); q.fillStyle='#000'; q.fill(FIG);
  var d=q.getImageData(0,0,FW,FH).data; COV=new Uint8Array(FW*FH); for(i=0;i<FW*FH;i++)COV[i]=d[i*4+3];
  var far0=0; for(i=0;i<FW*FH;i++)if(COV[i]){var ax=Math.abs((i%FW-OX)/Z-CX);if(ax>far0)far0=ax;} RS=far0+20;
  W1(); q.clearRect(0,0,FW,FH); W0(); q.strokeStyle='#000'; q.lineWidth=Math.max(1.5,1.15/Z); q.stroke(FIG);
  d=q.getImageData(0,0,FW,FH).data; var ei=[],ea=[]; for(i=0;i<FW*FH;i++)if(d[i*4+3]>4){ei.push(i*4);ea.push(d[i*4+3]/255*.8);} EDG=new Int32Array(ei); EDA=new Float32Array(ea);
  /* the still ground, one for each side: the room, its wash, the one whole circle that never bends, and him */
  BGM=[0,1].map(function(rel){
   W1(); room(q);
   var m=q.createLinearGradient(0,0,0,FH);
   (rel?[[0,'rgba(20,18,32,.6)'],[1,'rgba(9,8,15,.9)']]:[[0,'rgba(20,42,54,.5)'],[.62,'rgba(26,62,78,.5)'],[1,'rgba(36,84,104,.6)']]).forEach(function(s){m.addColorStop(s[0],s[1]);});
   q.fillStyle=m; q.fillRect(0,0,FW,FH); W0();
   q.strokeStyle='rgba(214,226,240,.2)'; q.lineWidth=1/Z; var L=LOOP[6];
   [-1,1].forEach(function(s){q.beginPath();for(var i=0;i<=N;i++)i?q.lineTo(CX+s*L.X[i],L.Y[i]):q.moveTo(CX,L.Y[0]);q.stroke();});
   q.fillStyle=rel?'#0B0A12':'#0A141A'; q.fill(FIG);
   return new Uint8ClampedArray(q.getImageData(0,0,FW,FH).data);});
  IMG=fg.createImageData(FW,FH); buf=IMG.data; BASE=new Uint8ClampedArray(FW*FH*4); BASE2=new Uint8ClampedArray(FW*FH*4); BASE3=new Uint8ClampedArray(FW*FH*4); CNEW=1;
  coatMap();
  WASH=new Float32Array(FW*FH); var wr=540*Z;
  for(y=0;y<FH;y++)for(x=0;x<FW;x++){var X=x-FW/2,Yy=y-(OY+440*Z),t=Math.sqrt(X*X+Yy*Yy)/wr;WASH[y*FW+x]=t<1?Math.pow(1-t,1.5)*(1-COV[y*FW+x]/255):0;}
  PROF={main:prof(.95,.26,2.5),thin:prof(.55,0,1),mid:prof(1.5,.2,3),soft:prof(0,.5,5)};
  ready=true; dirty=8; settled=false; return true;}
 /* the auric field at half size: how far each spot is from him, worked out once. Close in it follows the outline, further
    out a smoothed one, so the coat never creases.
    AND HOW TRUE THAT DISTANCE IS, pf: between a hand and the hip the two sides' distances meet and the slope goes flat, so
    the coat's fine edge, which is drawn where the distance equals the coat's width, landed on the whole flat patch at once
    and left a small smudge beside each hand (Tomas, Gordon). The edge is drawn only where the distance is still climbing. */
 function coatMap(){
  var i,x,y,u=2/Z; HW=FW>>1; HH=FH>>1;
  var f=new Float64Array(HW*HH); for(y=0;y<HH;y++)for(x=0;x<HW;x++)f[y*HW+x]=COV[y*2*FW+x*2]>127?0:1e9;
  edt2(f,HW,HH);
  var q0=new Float32Array(HW*HH),q1=new Float32Array(HW*HH),D=new Float32Array(HW*HH); for(i=0;i<HW*HH;i++)D[i]=q0[i]=Math.sqrt(f[i])*u;
  var R=Math.max(1,Math.round(18/u));
  function bl(a,b,st,n,len,sn){for(var j=0;j<n;j++){var o=j*sn,t=0,c=0,i;for(i=0;i<=R&&i<len;i++){t+=a[o+i*st];c++;}for(i=0;i<len;i++){b[o+i*st]=t/c;if(i+R+1<len){t+=a[o+(i+R+1)*st];c++;}if(i-R>=0){t-=a[o+(i-R)*st];c--;}}}}
  for(i=0;i<2;i++){bl(D,q1,1,HH,HW,HW);bl(q1,D,HW,HW,HH,1);}
  var M=new Float32Array(HW*HH); for(i=0;i<HW*HH;i++){var w=c01(q0[i]/22);M[i]=q0[i]*(1-w)+D[i]*w;}
  var pi=[],pd=[],pb=[],pf=[];
  for(y=0;y<HH;y++)for(x=0;x<HW;x++){i=y*HW+x;
   var dd=M[i],wx=(x*2+1-OX)/Z,wy=(y*2+1-OY)/Z,nb=Math.abs(wx-CX)<112&&wy>SY[6]-112&&wy<SY[0]+112;
   if(dd>=100&&!nb)continue;
   var gx=x<HW-1&&x?M[i+1]-M[i-1]:0,gy=y<HH-1&&y?M[i+HW]-M[i-HW]:0,dx=gx/8,dy=gy/8;
   pi.push(i);pd.push(dd-dx-dy,dd+dx-dy,dd-dx+dy,dd+dx+dy);pb.push(nb?1:0);pf.push(charSmooth(.22,.5,Math.sqrt(gx*gx+gy*gy)/(2*u)));}
  /* four quarters take turns, one a frame: this layer only breathes */
  AUR=[0,1,2,3].map(function(h){var s=[];pi.forEach(function(p,j){if((p%HW<HW/2?0:1)+(p/HW<(OY+SY[2]*Z)/2?0:2)===h)s.push(j);});
   var d=new Float32Array(s.length*4);s.forEach(function(j,i){for(var z=0;z<4;z++)d[i*4+z]=pd[j*4+z];});
   return {p:Int32Array.from(s,function(j){return pi[j];}),d:d,b:Uint8Array.from(s,function(j){return pb[j];}),f:Float32Array.from(s,function(j){return pf[j];})};});}
 /* how bright a line is at each distance from its middle */
 function prof(hw,ga,gs){hw=Math.max(.42,hw*Z);gs*=Math.max(Z,.6);var r=Math.max(hw+.5,ga?gs*1.4:0),t=new Float32Array(((r+1)*16|0)+4),bo=hw<.5?hw*2:1;
  for(var i=0;i<t.length;i++){var d=i/16;t[i]=c01(hw+.5-d)*(bo<1?bo:1)+(ga?ga*Math.exp(-d*d/(gs*gs)*1.2):0);if(d>r)t[i]=0;}return {r:r,t:t};}
 /* one line of light added to the sheet. veil: where it crosses him it is seen faintly */
 function line(X,Y,n0,n1,r,gg,b,al,P,veil){
  var d=buf,t=P.t,R=P.r,isA=typeof al!=='number',i,u,e,o,p,x,y;
  for(i=n0;i<n1;i++){
   var x0=X[i],y0=Y[i],x1=X[i+1],y1=Y[i+1],a=isA?al[i]:al; if(a<.004)continue;
   var dx=x1-x0,dy=y1-y0,len=Math.sqrt(dx*dx+dy*dy); if(len<1e-4)continue;
   /* near 45 degrees the two ways of filling share the line, so there is no seam where one hands over */
   var sl=Math.abs(dy)/(Math.abs(dx)+Math.abs(dy)),wv=sl>.6?1:sl<.4?0:(sl-.4)*5,c,m,h,q,cr,cg,cb2;
   if(wv>0){
    cr=r*a*wv;cg=gg*a*wv;cb2=b*a*wv;
    var ax=x0,ay=y0,bx=x1,by=y1,ddx=dx,ddy=dy;
    if(ddy<0){q=ax;ax=bx;bx=q;q=ay;ay=by;by=q;ddx=-ddx;ddy=-ddy;}
    c=ddy/len;m=ddx/ddy;h=R/c;var ya=Math.ceil(ay-.5),yb=Math.ceil(by-.5);if(ya<0)ya=0;if(yb>FH)yb=FH;x=ax+(ya+.5-ay)*m-.5;
    for(y=ya;y<yb;y++,x+=m){var xa=Math.ceil(x-h),xb=Math.floor(x+h);if(xa<0)xa=0;if(xb>=FW)xb=FW-1;p=y*FW+xa;
     for(u=xa;u<=xb;u++,p++){e=t[((u>x?u-x:x-u)*c*16)|0];if(veil)e*=1-COV[p]*.0029;if(e>.015){o=p<<2;d[o]+=cr*e;d[o+1]+=cg*e;d[o+2]+=cb2*e;}}}}
   if(wv<1){
    var wh=1-wv;cr=r*a*wh;cg=gg*a*wh;cb2=b*a*wh;
    if(dx<0){q=x0;x0=x1;x1=q;q=y0;y0=y1;y1=q;dx=-dx;dy=-dy;}
    c=dx/len;m=dy/dx;h=R/c;var xs=Math.ceil(x0-.5),xe=Math.ceil(x1-.5);if(xs<0)xs=0;if(xe>FW)xe=FW;y=y0+(xs+.5-x0)*m-.5;
    for(x=xs;x<xe;x++,y+=m){var y2=Math.ceil(y-h),y3=Math.floor(y+h);if(y2<0)y2=0;if(y3>=FH)y3=FH-1;p=y2*FW+x;
     for(u=y2;u<=y3;u++,p+=FW){e=t[((u>y?u-y:y-u)*c*16)|0];if(veil)e*=1-COV[p]*.0029;if(e>.015){o=p<<2;d[o]+=cr*e;d[o+1]+=cg*e;d[o+2]+=cb2*e;}}}}}}

 /* ---------- what stands and what moves ---------- */
 /* one push reaches the spine first, then the coat, then the loops: near .10 s, mid .24 s, far .42 s */
 var goal=null,near,mid,far,T=0,PH=0,settled=false,dirty=8,TICK=0,GR=0,CQ=0,CNEW=1,CT=0,CTP=0,CO=null;
 var LAY=[1,1,1],PICK=-1,EMPTY=true;
 var RK=[0,1,2,3,4,5,6].map(arr),PULL=arr(),SHF=arr(),SHM=arr(),SHN=arr(),FLOW=arr(),POOL=arr(),GY=arr(),tmp=arr(),UPTO=[1,1,1,1,1,1,1],ARR=1;
 var cR=arr(),cG=arr(),cB=arr(),aL=arr(),eD=arr(),wI=arr(),CHIT=new Float32Array(7),HIT=new Float32Array(7);
 var BEAD=[],LB=[],COMET=[],DX=[];
 var X0=[],Y0=[],k0; for(k0=0;k0<14;k0++)X0.push(new Float32Array(N+1)); for(k0=0;k0<7;k0++)Y0.push(new Float32Array(N+1));
 var XT=new Float32Array(N+1),LA=new Float32Array(N+1),PX=new Float32Array(60),PY=new Float32Array(60),PA=new Float32Array(60);
 function ease(a,b,dt,tau){var e=1-Math.exp(-dt/tau),m=0;for(var i=0;i<a.length;i++){var d=b[i]-a[i];a[i]+=d*e;d=d<0?-d:d;if(d>m)m=d;}return m;}
 function rows(){
  var f=far,s=f.slice(F.s,F.s+7),G=f[L1.G],bar=[],k,y,j; for(k=0;k<7;k++)bar[k]=f[L1.bar];
  for(k=0;k<7;k++){var rho=.10+.20*k/6,a=RK[k];
   for(y=0;y<=H;y+=8)a[y]=cl(Math.sqrt(torusIntensity(U[y],rho,s,G)/torusIntensity(U[y],rho,bar,G))*f[L1.reach],.3,1.4);
   for(y=0;y<=H;y+=8){var t=0,n=0;for(j=-2;j<=2;j++){var q=y+j*8;if(q>=0&&q<=H){t+=a[q];n++;}}tmp[y]=t/n;}
   for(y=0;y<=H;y++){var b=y&~7,e=Math.min(H,b+8);a[y]=tmp[b]+(tmp[e]-tmp[b])*(y-b)/8;}}
  var p=1;for(k=0;k<7;k++)UPTO[k]=p*=near[F.pass+k];ARR=UPTO[6];
  for(y=0;y<=H;y++){var A=0,B=0,C=0,D=0,sum=0;
   for(k=0;k<7;k++){var w=KN[k][y];sum+=w;A+=f[F.tl+k]*w;B+=f[F.sh+k]*w;C+=mid[F.sh+k]*w;D+=near[F.sh+k]*w;}
   var nn=Math.max(1,sum);PULL[y]=TORUS_PULL*A/nn;SHF[y]=B/nn;SHM[y]=C/nn;SHN[y]=D/nn;GY[y]=1-TORUS_BLOCK*B/nn;
   /* the current: through each point its own share passes, and what does not piles up under it */
   var fl=1,po=0,inn=1;
   if(y<SY[0]+80)for(k=0;k<7;k++){var tt=c01((SY[k]+7-y)/16),pk=near[F.pass+k];fl*=1-(1-pk)*tt*tt*(3-2*tt);var dd=y-SY[k]-20;po+=(1-pk)*Math.sqrt(inn)*Math.exp(-dd*dd/(2*(dd>0?324:49)));inn*=pk;}
   FLOW[y]=fl;POOL[y]=po;}}
 /* the color of his strongest point, and it crosses over rather than jumps when another takes the lead */
 function domCol(){var c=[0,0,0],s=0;for(var k=0;k<7;k++){var q=Math.pow(mid[F.aw+k],3);s+=q;for(var i=0;i<3;i++)c[i]+=COLF[k][i]*q;}return s<1e-6?COLF[0]:[c[0]/s,c[1]/s,c[2]/s];}
 /* the still ground: the room, the strongest color over the whole field, the figure. A few rows at a time while it changes */
 /* every eighth pixel, scattered, and not every eighth row: while the color turns the rows disagreed and it showed as stripes */
 function ground(all){
  var rel=far[L1.rel],A=BGM[0],B=BGM[1],dom=domCol(),lv=.42*mid[L1.level]*LAY[1],r=dom[0]*lv,gg=dom[1]*lv,b=dom[2]*lv,d=BASE,pure=rel<.004?A:rel>.996?B:null,stp=all?1:8,y0=all?0:(GR=(GR+1)%8),x,x0,y,p,o,w;
  for(y=0;y<FH;y++){x0=all?0:(y0*3+y*5)&7;p=y*FW+x0;o=p*4;
   if(pure)for(x=x0;x<FW;x+=stp,p+=stp,o+=stp*4){w=WASH[p];d[o]=pure[o]+r*w;d[o+1]=pure[o+1]+gg*w;d[o+2]=pure[o+2]+b*w;d[o+3]=255;}
   else for(x=x0;x<FW;x+=stp,p+=stp,o+=stp*4){w=WASH[p];d[o]=A[o]+(B[o]-A[o])*rel+r*w;d[o+1]=A[o+1]+(B[o+1]-A[o+1])*rel+gg*w;d[o+2]=A[o+2]+(B[o+2]-A[o+2])*rel+b*w;d[o+3]=255;}}}
 /* the auric field. The four quarters are worked out from one moment and shown together, so no edge shows where they meet */
 function coat(h,tp){
  var sgn=h&1?.43:.1,lev=mid[L1.level],share=mid[L1.share],turb=far[L1.turb],br=sin(CT*TAU/4.2),dom=domCol(),on=LAY[1],rel=far[L1.rel],y,k,i,j;
  for(y=0;y<=H;y+=4){
   var c=[0,0,0],n=1e-6,sh=SHM[y],top=c01((CHAR_POLE_FEET-U[y])/(CHAR_POLE_FEET+.99));
   for(k=0;k<7;k++){var q=KN[k][y]+(k===0&&y>SY[0]?1:1e-4);n+=q;for(i=0;i<3;i++)c[i]+=COLF[k][i]*q;}
   c=mixc(dom,[c[0]/n,c[1]/n,c[2]/n],.22*(1-share));
   var e=E(y),wv=.6*st(tp*2.2+e*3.1+sgn)+.4*st(tp*3.1-e*4.7+sgn*1.7),w=(26+32*lev)*(1-.42*sh)*(1+.05*br)+(2*turb+9*sh)*wv,A=(.2+.7*lev)*(.62+.38*top)*(1-.55*sh)*on,D=(.24+.14*lev)*(1-.35*sh)*on;
   for(j=0;j<4&&y+j<=H;j++){i=y+j;cR[i]=c[0];cG[i]=c[1];cB[i]=c[2];aL[i]=A;eD[i]=D;wI[i]=w;}}
  /* the light each point gives off: how much it holds, and the one that is picked */
  var bl=[];for(k=0;k<7;k++){var wt=near[F.w+k],s2=near[F.sh+k],hot=wt*wt*.95+.3*s2,lit=PICK===k?.22:0,R=(36+74*wt)*(1+.16*s2*sin(CT*7.3+k*2)*sin(CT*4.1+k))*(1+.2*CHIT[k]),a0=cl(.08+hot*.72*(.25+.75*rel)+lit*.8,0,.85)*(EMPTY?0:1);
   bl.push([SY[k],R*R,a0*COLF[k][0],a0*COLF[k][1],a0*COLF[k][2]]);}
  var P=AUR[h].p,Dd=AUR[h].d,Bb=AUR[h].b,Ff=AUR[h].f,d=CO,bg=BASE,iz=1/Z,len=P.length,z;
  for(j=0;j<len;j++){
   var p=P[j],hx=p%HW,hy=(p/HW)|0,wy=(hy*2+1-OY)*iz,yi=wy<0?0:wy>H?H:wy|0,W=wI[yi],A1=aL[yi],D0=eD[yi]*Ff[j],r=cR[yi],gg=cG[yi],b=cB[yi],b1=0,b2=0,b3=0;
   if(Bb[j]){var wx=(hx*2+1-OX)*iz-CX,x2=wx*wx;for(k=0;k<7;k++){var B=bl[k],dy=wy-B[0],t=1-(x2+dy*dy)/B[1];if(t>0){var v=t*t*t;b1+=B[2]*v;b2+=B[3]*v;b3+=B[4]*v;}}}
   var o=hy*2*FW+hx*2,Wk=W;
   /* the coat is wider on one side and narrower on the other, and the two meet smoothly over his head and under his feet */
   if(KL!==1||KR!==1){var sx=(hx*2+1-OX)*iz-CX;Wk=W*(1+((sx<0?KL:KR)-1)*c01((Math.abs(sx)-20)/70));}
   for(z=0;z<4;z++){var s=o+(z&1)+(z>>1)*FW,Ws=COV[s]?W:Wk;i=s<<2;var q2=Dd[j*4+z],a=0;if(q2<Ws){var v2=1-q2*q2/(Ws*Ws);a=A1*v2*v2;}var e2=q2-Ws;if(e2>-3&&e2<3)a+=D0*Math.exp(-e2*e2*.5);a*=(255-COV[s])/255;if(a>1)a=1;var a_=1-a;d[i]=bg[i]*a_+r*a+b1;d[i+1]=bg[i+1]*a_+gg*a+b2;d[i+2]=bg[i+2]*a_+b*a+b3;}}}
 function snap(tp){CT=T;CTP=tp;CHIT.set(HIT);}
 function field(dt){
  var V=far[L1.V],turb=far[L1.turb],osc=charOscillation(far[L1.cq]),speed=pulseSpeed(V),tp=T*.16,rel=far[L1.rel],was=dirty>0,i,j,k,s,h,n;
  PH+=dt*osc.rate;
  if(was){ground(dirty===99);dirty=dirty===99?0:dirty-1;if(!dirty)BASE2.set(BASE);}
  if(settled&&!was){CQ=CNEW?0:(CQ+1)&3;if(CNEW){BASE3.set(BASE2);CNEW=0;}if(!CQ)snap(tp);CO=BASE3;coat(CQ,CTP);if(CQ===3)BASE2.set(BASE3);}
  else{CNEW=1;snap(tp);CO=BASE2;if(dirty)BASE2.set(BASE);for(h=0;h<4;h++)coat(h,tp);}
  buf.set(BASE2);
  /* ENERGY: seven loops a side, four fine threads each, the innermost Root's and the outermost Crown's */
  if(LAY[0]){
   var br0=(1-osc.wave)*st(PH);
   for(k=6;k>=0;k--){
    var L=LOOP[k],gk=far[F.g+k],c=mixc(COLF[k],WH,.12),R=RK[k],b=(.30+.55*gk)*(.55+.45*V),Yf=Y0[k];
    for(i=0;i<=N;i++){Yf[i]=OY+L.Y[i]*Z;LA[i]=b*(.5+.5*at(GY,L.Y[i]))*Math.min(1,.12+i/9,.12+(N-i)/9);}
    for(s=0;s<2;s++){var sg=s?Z:-Z,X=X0[k*2+s],o1=k*.07+s*.31,o2=k*.17+s*.4,o3=k*.23+s*.5,nt=LEAN>1?2:4;
     for(j=0;j<nt;j++){var Q=j?XT:X,hj=3+j*1.5,pj=j*.13,rj=j*.31;
      for(i=0;i<=N;i++){var y=L.Y[i],yi=y<0?0:y>H?H:y|0,u=E(y),x=L.X[i],e=x<90?x/90:1,sh=SHF[yi],dx=x*R[yi]*(1+osc.amp*(br0+osc.wave*st(PH+u/osc.len-k*.035)))-j*3.2*e,pl=L.w*PULL[yi];
       if(pl+turb>.02)dx+=e*(pl*st(tp*2.618+u*2.3+o1)*st(tp*1.618-u*3.7+o1*1.7)+turb*3*st(tp*2.618+u*2.76+o1+.5)*st(tp*1.618-u*4.4+o1));
       if(sh>.01)dx+=e*sh*(9*st(tp*2.2+u*2.9+pj+o2)+hj*st(tp*3.7+u*5.2+rj+o3));
       Q[i]=OX+CX*Z+sg*warp(dx,s?KR:KL);}
      if(!j)line(X,Yf,0,N,c[0],c[1],c[2],LA,PROF.main,1);else{var ff=.62-.13*j;line(Q,Yf,0,N,c[0]*ff,c[1]*ff,c[2]*ff,LA,PROF.thin,1);}}}}
   for(j=0;j<COMET.length;j++){var q=COMET[j],L2=LOOP[q.k],i0=q.p*N;
    q.p+=dt*speed*(.35+.65*at(GY,L2.Y[i0|0]))/L2.len;if(q.p>1)q.p-=1;
    var cc=mixc(COLF[q.k],WH,.55),A=(.22+.78*ARR)*(.35+.65*far[F.g+q.k])*Math.min(1,q.p*9,(1-q.p)*9),nn=Math.round(11*(.5+.5*V)),b1=i0|0,a1=Math.max(0,b1-nn);if(b1-a1<1)continue;
    for(i=a1;i<b1;i++)LA[i]=A*Math.pow((i-a1+1)/(b1-a1),1.3)*.95;line(X0[q.k*2+q.s],Y0[q.k],a1,b1,cc[0],cc[1],cc[2],LA,PROF.mid,1);}
   /* what reaches the crown turns over into the loops */
   if(ARR>.01)[-1,1].forEach(function(s){[[170,-27],[108,-20],[52,-12]].forEach(function(wh){var w=wh[0],h=wh[1];
    for(var i=0;i<=24;i++){var t=i/24,v=1-t;PX[i]=OX+Z*(CX+s*warp(3*v*v*t*w*.12+3*v*t*t*w*.5+t*t*t*w,s<0?KL:KR));PY[i]=OY+Z*(v*v*v*(TOP+4)+3*v*v*t*(TOP+h-6)+3*v*t*t*(TOP+h-2)+t*t*t*(TOP+h+w*.085));}
    line(PX,PY,0,24,255,255,255,.75*ARR,PROF.mid,0);});});}
  for(i=0;i<EDG.length;i++){var o=EDG[i],ea=EDA[i],v=1-ea;buf[o]=buf[o]*v+214*ea;buf[o+1]=buf[o+1]*v+226*ea;buf[o+2]=buf[o+2]*v+238*ea;}
  /* what leaks: the three heaviest, sideways out of him and gone */
  var lk=[0,1,2,3,4,5,6].sort(function(a,b){return near[F.lk+b]-near[F.lk+a];}),qq=.3+.7*rel;
  for(n=0;n<3;n++){k=lk[n];var vv=near[F.lk+k];if(vv<.12)continue;var c3=mixc(COLF[k],WH,.2);
   for(s=-1;s<2;s+=2){var ln=120+190*vv;for(j=0;j<5;j++){var sp=j-2,fl=.55+.4*sin(T*2.3+j*2.1+k+s);
    for(i=0;i<=26;i++){var t=i/26;PX[i]=OX+Z*(CX+s*(18+t*(ln-18)));PY[i]=OY+Z*(SY[k]+sp*(2+26*t*t)+44*t*t+t*15*sin(t*6.5-T*2.3+j*1.3+s)+t*5*sin(t*13-T*3.7+j*2+k));PA[i]=vv*fl*qq*(t<.12?t/.12*.75:t<.5?.75-(t-.12)/.38*.41:.34*(1-t)/.5);}
    line(PX,PY,0,26,c3[0],c3[1],c3[2],PA,j===2?PROF.main:PROF.thin,0);}}}
  /* the light the two side channels throw */
  if(LAY[2])for(j=0;j<2;j++){var oo=CH[j],m=Math.min(58,Math.floor(oo.Y.length/4)),hh=j?[255,128,40]:[46,190,255];
   for(i=0;i<=m;i++){var jj=Math.min(oo.Y.length-1,i*4),yy=oo.Y[jj];PX[i]=OX+Z*(CX+oo.X[jj]*(1-.34*at(SHN,yy)));PY[i]=OY+Z*yy;PA[i]=.1+.55*Math.min(1,at(FLOW,yy)+at(POOL,yy));}line(PX,PY,0,m,hh[0],hh[1],hh[2],PA,PROF.soft,0);}
  fg.putImageData(IMG,0,0);}
 function rib(X,Y,n0,n1,wf,fill){
  g.beginPath();var R=[],i;
  for(i=n0;i<=n1;i+=i<n1-1?2:1){var a=Math.max(n0,i-2),b=Math.min(n1,i+2),dx=X[b]-X[a],dy=Y[b]-Y[a],l=Math.sqrt(dx*dx+dy*dy)||1,h=wf(Y[i])/2,px=CX+X[i]-dy/l*h,py=Y[i]+dx/l*h;if(i===n0)g.moveTo(px,py);else g.lineTo(px,py);R.push(CX+X[i]+dy/l*h,Y[i]-dx/l*h);}
  for(i=R.length-2;i>=0;i-=2)g.lineTo(R[i],R[i+1]);g.closePath();g.fillStyle=fill;g.fill();}
 /* VITAL ENERGY: up the legs, and three channels up the spine, as wide as what the points below let through */
 function spine(dt){
  var V=far[L1.V],speed=pulseSpeed(V),rel=near[L1.rel],INK=rel>.5?'#0B0A12':'#0A141A',i,c,k,a,b;
  g.setTransform(DPRT,0,0,DPRT,-TX*DPRT,0);g.clearRect(TX,0,TW,H);g.lineJoin=g.lineCap='round';
  if(LAY[2]){
   var ho=1-near[F.pass];
   LEG.forEach(function(l){rib(l.X,l.Y,0,130,function(y){return 2+ho*7*Math.exp(-Math.pow((y-SY[0]-10)/34,2));},'rgba(220,235,241,'+(.18+.3*V).toFixed(2)+')');});
   var wf=function(y){return Math.max(1.1,5.4*at(FLOW,y)+at(POOL,y)*13);};
   for(c=0;c<3;c++){var o=CH[c],X=DX[c];for(i=0;i<X.length;i++){var y=o.Y[i],sh=at(SHN,y);X[i]=o.X[i]*(1-.34*sh)+(o.s?1:.35)*sh*3.2*sin(y*.17+T*(5+c)+c*2);}}
   rib(DX[2],CH[2].Y,0,CH[2].X.length-1,function(y){return wf(y)+5*Math.min(1,.1+at(FLOW,y)+at(POOL,y));},INK);rib(DX[2],CH[2].Y,0,CH[2].X.length-1,wf,HUE[2]);
   for(c=0;c<2;c++){g.beginPath();[.7,1.3].forEach(function(f){var o=CH[c];for(var i=0;i<o.Y.length;i+=2){var x=CX+DX[c][i]*f;if(i)g.lineTo(x,o.Y[i]);else g.moveTo(x,o.Y[i]);}});g.strokeStyle=HUE[c];g.globalAlpha=.4;g.lineWidth=1.1;g.stroke();g.globalAlpha=1;}
   for(i=0;i<5;i++)(i%2?[0,1]:[1,0]).forEach(function(c){var Y=CH[c].Y,a=0;while(Y[a]>SY[i])a++;a=Math.max(0,a-1);var b=a;while(b<Y.length-1&&Y[b]>SY[i+1])b++;
    rib(DX[c],Y,a,b,function(y){return wf(y)+4.5*Math.min(1,.15+at(FLOW,y)+at(POOL,y));},INK);rib(DX[c],Y,a,b,wf,HUE[c]);});
   g.strokeStyle='#fff';
   LB.forEach(function(q){q.i+=dt*speed*.9/(LEG[q.l].len/130)*.6*(1-TORUS_BLOCK*near[F.sh]*c01((q.i-96)/30));if(q.i>=130){q.i-=130;HIT[0]=Math.max(HIT[0],1-near[F.pass]);}
    var l=LEG[q.l],b=q.i|0,a=Math.max(0,b-4);g.beginPath();g.moveTo(CX+l.X[a],l.Y[a]);for(var i=a+1;i<=b;i++)g.lineTo(CX+l.X[i],l.Y[i]);g.lineWidth=3;g.globalAlpha=(.3+.6*V)*Math.min(1,q.i/8);g.stroke();});
   /* the beads climb, slow and crowd under a held point, and only its share get by */
   BEAD.forEach(function(q){var o=CH[q.c],n=o.Y.length-1,y=o.Y[q.i|0],k=0;while(k<6&&y<SY[k]+4)k++;var d=y-SY[k];
    q.i+=dt*speed*(1-TORUS_BLOCK*near[F.sh+k]*c01(1-(d-8)/46))/2;var y2=o.Y[Math.min(n,q.i|0)];
    if(y2<=SY[k]+3&&y>SY[k]+3&&q.u>UPTO[k]){HIT[k]=1;q.i=0;return;}if(q.i>=n){q.i=0;return;}
    var b=q.i|0,a=Math.max(0,b-6);if(b-a<1||q.u>UPTO[0])return;g.beginPath();g.moveTo(CX+DX[q.c][a],o.Y[a]);for(var i=a+1;i<=b;i++)g.lineTo(CX+DX[q.c][i],o.Y[i]);
    g.strokeStyle=q.c===2?'#8FB4C8':'#fff';g.lineWidth=q.c===2?2:2.8;g.globalAlpha=Math.min(1,.35+.65*(1-q.u))*Math.min(1,q.i/5);g.stroke();});g.globalAlpha=1;}
  /* seven points, each a battery. Releasing fills with what is held, Becoming with coherence. Nobody read: seven empty rings */
  for(k=0;k<7;k++){
   var w=near[F.w+k],lv=w*rel+near[F.ig+k]*(1-rel),s1=near[F.sh+k],col=COL[k],y1=SY[k],r=13;HIT[k]*=Math.exp(-dt*5);var ro=r+1.6,nr=w*5*(.35+.65*rel);
   for(i=0;i<5;i++){a=c01(nr-i);if(a<.03)break;var rr=16.6+i*3.1*(1+.1*(1-s1));ro=rr;g.beginPath();g.arc(CX+s1*.9*sin(T*9+i*2+k),y1,rr,0,TAU);g.strokeStyle=rgba(mixc(COLF[k],WH,.1),a*(.95-.12*i));g.lineWidth=1.7;g.stroke();}
   g.beginPath();g.arc(CX,y1,r+1.6,0,TAU);g.fillStyle=INK;g.fill();
   if(lv>0){var a0=Math.acos(cl(2*lv-1,-1,1));g.beginPath();g.arc(CX,y1,r,-Math.PI/2+a0,Math.PI*1.5-a0);g.closePath();g.fillStyle=col;g.fill();}
   g.beginPath();g.arc(CX,y1,r,0,TAU);g.strokeStyle=col;g.lineWidth=2;g.stroke();
   if(!EMPTY){g.beginPath();g.arc(CX,y1,1.5+3.4*UPTO[k]+1.2*HIT[k],0,TAU);g.fillStyle='#fff';g.fill();}
   if(k===PICK){g.beginPath();g.arc(CX,y1,ro+4.5,0,TAU);g.strokeStyle='#fff';g.lineWidth=2.4;g.stroke();}}
  /* the four where the field comes in and goes out, drawn as the seven are and plainly lighter: thin, no colour, no charge */
  g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1;g.setLineDash([2,4]);g.beginPath();g.moveTo(CX,FLD[0].y+7);g.lineTo(CX,FY-2);g.moveTo(CX,GROUND+2);g.lineTo(CX,FLD[3].y-7);g.stroke();g.setLineDash([]);
  FLD.forEach(function(f){var on=typeof AV!=='undefined'&&AV.fld===f.nm;
   g.beginPath();g.arc(CX,f.y,7,0,TAU);g.fillStyle=INK;g.fill();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.4;g.stroke();
   if(!EMPTY){g.beginPath();g.arc(CX,f.y,1.8,0,TAU);g.fillStyle='rgba(255,255,255,.7)';g.fill();}
   if(on){g.beginPath();g.arc(CX,f.y,11,0,TAU);g.strokeStyle='#fff';g.lineWidth=2;g.stroke();}});}
 function frame(dt){
  if(!ready||!goal)return;
  T+=dt;TICK++;
  var m=Math.max(ease(near,goal,dt,.10),ease(mid,goal,dt,.24),ease(far,goal,dt,.42));
  if(m>.0006||!settled){rows();if(dirty!==99)dirty=8;settled=m<=.0006;}
  if(LEAN<1||TICK&1)field(LEAN<1?dt:dt*2);
  spine(dt);}
 /* the finished picture at once, nothing on the way */
 function cut(){if(!goal)return;near=goal.slice();mid=goal.slice();far=goal.slice();settled=false;dirty=99;}
 function still(){if(!ready||!goal)return;var lean=LEAN;LEAN=lean>1?2:0;cut();rows();frame(0);dirty=99;settled=true;frame(0);LEAN=lean;}
 /* a new reading, or another side of the switch. hard: another person, drawn at once */
 function set(v,hard){
  goal=v||new Float64Array(LEN);
  if(!v){for(var k=0;k<7;k++){goal[F.g+k]=1;goal[F.s+k]=1;}goal[L1.G]=1;goal[L1.reach]=1;goal[L1.bar]=1;}
  settled=false;
  if(!near||hard)cut();}
 /* the seven numbers of the switch, the layers and the pick: none of them is a reading */
 function look(o){LAY=o.lay;PICK=o.pick;EMPTY=!!o.empty;if(goal){goal[L1.rel]=o.rel;}settled=false;if(dirty!==99)dirty=8;}
 var slow=0,cnt=0;
 /* raw ms between two frames. Two seconds of it too slow, and it draws the field every other frame, then smaller */
 function govern(raw){if(raw<400&&++cnt>20){slow=slow*.95+raw*.05;if(cnt>90&&slow>21&&LEAN<2){LEAN++;cnt=0;slow=0;if(LEAN===2)size(true);}}}
 /* where point k stands, in the host's own px, and how big a picture px is */
 function where(k){var cz=Z/SC;return {x:OX/SC+CX*cz,y:OY/SC+SY[k]*cz,cz:cz,ox:OX/SC,oy:OY/SC};}
 return {F:F,L1:L1,LEN:LEN,SY:SY,CX:CX,TOP:TOP,H:H,FLD:FLD,mount:mount,size:size,set:set,look:look,sides:sides,get bal(){return BAL;},cut:cut,still:still,frame:frame,govern:govern,where:where,
  drop:function(){root=null;ready=false;},
  get ready(){return ready;},get goal(){return goal;},get near(){return near;},get far(){return far;},get lean(){return LEAN;},get lay(){return LAY.slice();},
  get comets(){return COMET.map(function(q){return q.p;});},get beads(){return BEAD.map(function(q){return q.i;});},
  get cover(){return {COV:COV,FW:FW,FH:FH,Z:Z,OX:OX,OY:OY,DPRT:DPRT,TX:TX};},get pick(){return PICK;}};
})();
