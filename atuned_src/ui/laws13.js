/* THE THIRTEEN LAWS OF NATURE, DRAWN, 26 December. One line of light, E01 to
   E13, each law's last frame the next law's first, and the thirteenth runs
   back into the first. The drawing is a pure function of the law and the
   second (no clock, no state), built the first time one is drawn, on the
   badge pictures' own brush (badges/core.js, handed over as BADGEART.hand).
   Below it, the one player: a law plays once where it is opened and rests on
   its still picture; one button plays all thirteen. One thing moves at a
   time and nothing runs while the page is not showing. */
function laws13Make(HK){var io=HK.io,rm=HK.rm,br=HK.br,glow=HK.glow,dot=HK.dot,SE=HK.SEAT,W=[244,240,232],C=[168,214,238],TAU2=Math.PI*2,R=270;
 function circle(r,a0,a1){var o=[],i;for(i=0;i<=90;i++){var a=a0+(a1-a0)*i/90;o.push([Math.cos(a)*r,Math.sin(a)*r]);}return o;}
 function law1(t,flow){var i,j,early=flow&&t<1.3,join=early?1-rm(t,0,.3):rm(t,2.55,3.05),flash=rm(t,2.55,2.95)*(1-rm(t,4.0,4.9));
  /* seven pieces that look unrelated */
  var POS=[[-520,-210],[-90,-330],[470,-240],[560,110],[230,300],[-300,290],[-590,70]];
  for(i=0;i<7;i++){var a0=-1.5708+i*TAU2/7,A=circle(R,a0,a0+TAU2/7),mx=Math.cos(a0+TAU2/14)*R,my=Math.sin(a0+TAU2/14)*R,
    on=flow?1:rm(t,.05+i*.09,.65+i*.09),ant=Math.sin(Math.PI*rm(t,.9+i*.06,1.45+i*.06)),k=early?1-io(rm(t,.1+i*.02,1.18+i*.02)):io(rm(t,1.3+i*.08,2.45+i*.05)),
    spin=(i%2?1:-1)*(1.6+i*.3)*(1-k),sc=.72+.28*k,px=POS[i][0]*(1+.09*ant)+Math.sin(t*1.7+i*2)*9*(1-k),py=POS[i][1]*(1+.09*ant)+Math.cos(t*1.3+i)*9*(1-k);
    var B=A.map(function(p,n){var x=p[0]-mx,y=p[1]-my,c=Math.cos(spin),s=Math.sin(spin),bend=Math.sin(n/90*Math.PI*(2+i%3))*46*(1-k),q=Math.hypot(p[0],p[1]);
      x+=p[0]/q*bend;y+=p[1]/q*bend;return [(x*c-y*s)*sc+(px*(1-k)+mx*k),(x*s+y*c)*sc+(py*(1-k)+my*k)];});
    br(B,3.6,C,{q:on,a:1-join});
    var th=rm(t,.8+i*.07,1.6+i*.07)*(1-join);if(th>0){br([[0,0],[px*(1-k)+mx*k,py*(1-k)+my*k]],1,C,{a:.45*th,q:rm(t,.8+i*.07,1.6+i*.07),t:'even'});}
    if(flash>0){br(circle(R+17,a0+.05,a0+TAU2/7-.05),2.6,SE[i],{a:flash,q:rm(t,2.55+i*.05,3.2+i*.05)});glow(Math.cos(a0)*R,Math.sin(a0)*R,120,SE[i],.3*flash);}}
  if(join>0){br(circle(R,-1.5708,4.7124),4.2,C,{a:join,t:'even'});}
  var rip=rm(t,2.6,4.2);if(rip>0&&rip<1){br(circle(R+rip*260,0,TAU2),1.6,W,{a:.55*(1-rip),t:'even'});}
  var c=early?1-io(rm(t,.1,1.2)):io(rm(t,.6,3.0));glow(0,0,110+170*c,W,.08+.2*c);dot(0,0,13+4*c,W,.35+.65*c,5);}
 /* law 2: the ring hums, then unrolls into a wave. phase reaches 0 exactly at T=10 */
 function waveY(s,T,n,A){return A*Math.sin(TAU2*n*(s-.5)+TAU2*(10-T)*1.1);}
 function law2(T){var u=T-5,i,hum=io(rm(u,.15,1.3)),k=io(rm(u,1.7,3.5)),grow=io(rm(u,2.9,4.6)),len=TAU2*R+(1440-TAU2*R)*k,phi=TAU2*(1-k),
   amp=20*hum*(1-grow)+90*grow,flash=rm(u,3.3,3.8)*(1-rm(u,4.2,4.9));
  function P(s,off,ph){var x,y,a=(s-.5)*phi,nx,ny;if(phi<.002){x=(s-.5)*len;y=0;nx=0;ny=1;}else{var r=len/phi;x=Math.sin(a)*r;y=r*(1-Math.cos(a))-R*(1-k);nx=-Math.sin(a);ny=Math.cos(a);}
    var n=18+(5-18)*grow,v=grow>=1?waveY(s,T,5,amp):amp*Math.sin(TAU2*n*(s-.5)+TAU2*(10-T)*1.1+(ph||0));return [x+nx*(v+off),y+ny*(v+off)];}
  function line(off,ph){var o=[],j;for(j=0;j<=200;j++)o.push(P(j/200,off,ph));return o;}
  var echo=hum*(1-rm(u,1.5,2.4));if(echo>0){br(line(44,2.1),1.4,C,{a:.45*echo,t:'even'});br(line(-44,4.2),1.4,C,{a:.45*echo,t:'even'});br(line(86,1),1,C,{a:.25*echo,t:'even'});br(line(-86,3),1,C,{a:.25*echo,t:'even'});}
  br(line(0),4.2,C,{t:'even'});
  /* the source: the still-looking point is moving too */
  var cy=waveY(.5,T,5,90)*k*grow,buzz=hum*(1-k)*6;dot(Math.sin(u*47)*buzz,Math.cos(u*53)*buzz+cy,17-3*k,W,1,5);glow(0,cy,280-140*k,W,.28-.12*k);
  if(flash>0)for(i=0;i<7;i++){var s=(i+1.5)/10,p=P(s,0);br(line(0).slice(Math.round((s-.045)*200),Math.round((s+.045)*200)),3,SE[i],{a:flash*rm(u,3.3+i*.07,3.7+i*.07)});glow(p[0],p[1],110,SE[i],.3*flash);dot(p[0],p[1],8,W,flash*rm(u,3.3+i*.07,3.7+i*.07),4);}}
 /* law 3: five small swings become one rise and one equal fall, held from a still centre */
 function law3(T,noLine){var u=T-10,i,j,k=io(rm(u,.15,2.1)),n=5-4*k,half=720-100*k,br_=1+.13*Math.sin((u-3.2)*TAU2/1.6)*rm(u,3.2,3.6)*(1-rm(u,4.5,5)),
   ant=1-.25*Math.sin(Math.PI*rm(u,0,.5)),A=(90+170*k)*ant*br_,turn=rm(u,3.1,3.7);
  function pt(s,mir){return [(s-.5)*2*half,(mir?-1:1)*A*Math.sin(TAU2*n*(s-.5))];}
  var line=[],ech=[];for(j=0;j<=200;j++){line.push(pt(j/200));ech.push(pt(j/200,1));}
  var lv=rm(u,1.5,2.5);if(lv>0){br([[-760,0],[760,0]],1.2,W,{a:.4*lv,q:lv,t:'even'});}
  var m=rm(u,2.3,3.2);if(m>0)br(ech,1.2,C,{a:.35*m,q:m,t:'even'});
  if(!noLine)br(line,4.2,C,{t:'even'});
  var crest=pt(.25),trough=pt(.75),a=rm(u,1.9,2.4),b=rm(u,2.15,2.65);
  var warm=[255,196,140],cool=[150,190,255];
  if(a>0){glow(crest[0],crest[1],210,warm,.45*a);dot(crest[0],crest[1],22*HK.back(a),warm,a,5);}
  if(b>0){glow(trough[0],trough[1],210,cool,.45*b);dot(trough[0],trough[1],22*HK.back(b),cool,b,5);}
  if(a>0){br([[crest[0],crest[1]],[crest[0],0]],1.4,warm,{a:.7*a,q:a,t:'even'});br([[trough[0],trough[1]],[trough[0],0]],1.4,cool,{a:.7*b,q:b,t:'even'});}
  /* held from the middle: one straight line through the still point */
  var h=io(rm(u,2.7,3.5));if(h>0){br([[0,0],[crest[0],crest[1]]],2,W,{q:h,t:'even',a:.9});br([[0,0],[trough[0],trough[1]]],2,W,{q:h,t:'even',a:.9});}
  if(!noLine){dot(0,0,14,W,1,5);glow(0,0,140+60*turn,W,.16+.1*turn);}
  if(turn>0){for(i=0;i<7;i++){var q=rm(u,3.1+i*.05,3.8+i*.05);br(circle(46+i*11,-1.5708+i*.9+u*.5*(i%2?1:-1),-1.5708+i*.9+u*.5*(i%2?1:-1)+4.2),2,SE[i],{q:q,a:.9*(1-.5*rm(u,4.3,5)),t:'even'});}}}
 /* ---------- laws 4 to 13. Each opens on exactly the last frame of the one before ---------- */
 var GOLD=[246,208,128],WARM=[255,196,140],COOL=[150,190,255],PI=Math.PI,N=180;
 function fn(f,n){var o=[],i;n=n||N;for(i=0;i<=n;i++)o.push(f(i/n));return o;}
 function res(P){var L=[0],i,j=1;for(i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));var T=L[L.length-1];
  return fn(function(s){var d=s*T;while(j<P.length-1&&L[j]<d)j++;var a=P[j-1],b=P[j],q=(d-L[j-1])/((L[j]-L[j-1])||1);return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];});}
 function mix(a,b,k){if(k<=0)return a;if(k>=1)return b;var x=res(a),y=res(b);return x.map(function(p,i){return [p[0]+(y[i][0]-p[0])*k,p[1]+(y[i][1]-p[1])*k];});}
 function at(P,x,y,s){return P.map(function(p){return [x+p[0]*s,y+p[1]*s];});}
 function ln(p,w,col,a,q){br(p,w,col||C,{t:'even',a:a,q:q});}
 function light(x,y,r,gr,ga,col){glow(x,y,gr,col||W,ga);dot(x,y,r,col||W,1,5);}
 function lerp(a,b,k){return a+(b-a)*k;}
 function lc(a,b,k){return [lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];}
 function seven(q,x,y,r0,r1){if(q<=0||q>=1)return;var i,f=Math.sin(PI*q);for(i=0;i<21;i++){var a=i*TAU2/21,c=Math.cos(a),s=Math.sin(a),e=r0+(r1-r0)*io(q)*(i%3?.6:1);br([[x+c*r0,y+s*r0],[x+c*e,y+s*e]],2,SE[i%7],{t:'head',a:f});}}
 /* E3, what law 3 leaves: one rise and one fall */
 function S3(){return fn(function(s){return [(s-.5)*1240,260*Math.sin(TAU2*(s-.5))];});}
 /* 4, correspondence: a range above a waterline, the same below, the same again inside */
 function ridge(flip,sc){return fn(function(s){var x=(s-.5)*1040,h=Math.sin(PI*s)*(.55+.45*Math.cos(6*PI*(s-.5)))*250;return [x*sc,(flip?h:-h)*sc];});}
 function law4(u){var k=io(rm(u,.15,1.5)),m=io(rm(u,1.6,2.7)),in1=io(rm(u,2.9,3.9));
  var top=mix(S3(),ridge(0,1),k);ln(top,4.2);
  HK.alpha(1-rm(u,0,.7),function(){law3(15,true);});
  ln([[-760,0],[760,0]],1.2,W,.4*rm(u,0,.7));if(m>0)ln(mix(ridge(0,1),ridge(1,1),m),lerp(1.6,4.2,m),C,lerp(.75,1,m));
  if(in1>0){var s=lerp(1,.45,in1);ln(ridge(0,s),3,C,Math.min(1,in1*3));ln(ridge(1,s),3,C,Math.min(1,in1*3));}
  var f=rm(u,3.6,4.7);if(f>0&&f<1)[1,.45].forEach(function(s,j){[-1/3,0,1/3].forEach(function(o,i){var h=(o?125:250),x=o*1040*s;[-1,1].forEach(function(d){glow(x,d*h*s,90*s+30,SE[i*2+(d>0?1:0)],.45*Math.sin(PI*f));dot(x,d*h*s,8*s+3,W,Math.sin(PI*f),4);});});});
  light(0,0,14,200,.26);}
 /* 5, like attracts like */
 function cell(x,y,sc){return at(ridge(0,1).concat(ridge(1,1).reverse()),x,y,sc);}
 var CHAIN=[-390,-130,130,390];
 function law5(u){var i,loose=io(rm(u,.1,1.3)),FROM=[[-540,-250],[520,-200],[-470,250],[560,230]];
  HK.alpha(1-rm(u,0,.6),function(){ln([[-760,0],[760,0]],1.2,W,.4);});light(0,0,14,200,.26*(1-rm(u,0,.6)));
  /* unlike ones pass through */
  for(i=0;i<4;i++){var q=rm(u,.7+i*.35,3.9+i*.3);if(q<=0||q>=1)continue;var x=lerp(-900,900,i%2?1-q:q),y=[-290,300,-170,190][i]+Math.sin(q*6+i)*22,r=46,n=[3,4,5,3][i];
    ln(fn(function(s){var a=s*TAU2+q*3;var st=Math.floor(s*n+1e-6),f=s*n-st,a0=st*TAU2/n+q*3,a1=a0+TAU2/n;return [x+lerp(Math.cos(a0),Math.cos(a1),f)*r,y+lerp(Math.sin(a0),Math.sin(a1),f)*r];},60),1.6,W,.45*Math.sin(PI*q));}
  /* the two cells law 4 left (whole and inner) each part into two alike, and the four find each other */
  for(i=0;i<4;i++){var go=io(rm(u,1.6+i*.18,3.4+i*.18)),sway=loose*(1-go),
    x0=lerp(0,FROM[i][0],loose)+Math.sin(u*2+i)*14*sway,y0=lerp(0,FROM[i][1],loose)+Math.cos(u*1.7+i)*14*sway,
    sc=lerp(i%2?.45:1,.2,loose);
    ln(cell(lerp(x0,CHAIN[[0,3,1,2][i]],go),lerp(y0,0,go),lerp(sc,.25,go)),lerp(i%2?3:4.2,3.6,loose),C,i<2?1:rm(loose,0,.15));}
  var lock=rm(u,3.6,4.7);if(lock>0&&lock<1)for(i=0;i<3;i++){var x2=-260+i*260;glow(x2,0,150,SE[i*2+1],.55*Math.sin(PI*lock));dot(x2,0,13,W,Math.sin(PI*lock),4);}
  var c=rm(u,3.6,4.4);if(c>0)for(i=0;i<4;i++)dot(CHAIN[i],0,9*c,W,c,4);}
 /* 6, inspired action: the two in the middle touch, and a new line leaps out */
 function leap(h){h=h||1;return fn(function(s){return [640*s,(-820*s+640*s*s)*h];});}
 function law6(u){var i,away=rm(u,.15,1.1),close=io(rm(u,.5,1.5)),spark=rm(u,1.45,2.4),go=io(rm(u,1.6,3.6)),gone=1-rm(u,3.0,4.4),
   ant=Math.sin(PI*rm(u,.3,.9))*30;
  dot(0,0,14,W,1-rm(u,.1,.8),5);
  [0,3].forEach(function(j){ln(cell(CHAIN[j]*(1+.5*io(away)),0,.25),3.6,C,1-away);dot(CHAIN[j]*(1+.5*io(away)),0,9,W,1-away,4);});
  [-1,1].forEach(function(d){var x=d*lerp(130,130-0,close)+d*ant;ln(cell(x,0,.25),3.6,C,gone);dot(x+d*130*0,0,9,W,gone,4);});
  seven(spark,0,0,30,260);
  if(go>0){var T=leap(),h=T[Math.round(go*N)],gone2=1-rm(u,3.9,4.6),i2;
    if(gone2>0)[[.66,.45],[.34,.3]].forEach(function(e,j){ln(leap(e[0]),2.4,lc(C,GOLD,.5),e[1]*gone2,go*(.92-j*.14));});
    ln(T,4.2,C,1,go);glow(h[0],h[1],170,GOLD,.45);dot(h[0],h[1],lerp(19,15,rm(u,4,4.8)),W,1,5);
    var burst=rm(u,2.4,3.1)*gone2;if(burst>0)for(i2=0;i2<14;i2++){var an=i2*TAU2/14,r1=34+(i2%2?70:130)*HK.back(rm(u,2.4,3.3));br([[h[0]+Math.cos(an)*34,h[1]+Math.sin(an)*34],[h[0]+Math.cos(an)*r1,h[1]+Math.sin(an)*r1]],2.6,SE[i2%7],{t:'head',a:burst});}
    var keep=rm(u,1.5,2.2)*(1-rm(u,3.4,4.2));if(keep>0)for(i2=0;i2<14;i2++){var a2=i2*TAU2/14+.22,q1=i2%2?70:125;br([[Math.cos(a2)*30,Math.sin(a2)*30],[Math.cos(a2)*q1,Math.sin(a2)*q1]],2,SE[i2%7],{t:'head',a:.8*keep});}}
  var c=rm(u,1.3,1.6);if(c>0)light(0,0,9+8*c*(1-rm(u,3,4.6))+2,80+140*c*(1-rm(u,2.4,4)),.2*c);}
 /* 7, transmutation: rough goes in, friction, smooth comes out another colour, and gathers to a drop */
 function rough(s){var x=-720+720*s,j=s*11,t=Math.abs((j%2)-1)*2-1;return [x,t*(70+30*Math.sin(j*2.3))*Math.sin(PI*Math.min(1,s*1.08))];}
 function smooth(s){return [720*s,Math.sin(s*TAU2*2)*70*Math.sin(PI*s)];}
 function drop(x,y,r,st){return fn(function(s){var a=-PI/2+s*TAU2,c=Math.cos(a),n=Math.sin(a),tip=Math.pow(Math.max(0,-n),6);return [x+c*r*(1-.35*tip),y+n*r*(st||1)-tip*r*.9];});}
 function law7(u){var i,k=io(rm(u,.1,1.2)),g2=io(rm(u,3.5,4.7)),fr=rm(u,.7,1.3)*(1-rm(u,3.4,4)),flow=rm(u,1.2,3.6),j=(1-rm(u,3.4,3.9))*rm(u,1.1,1.4);
  HK.alpha(1-rm(u,0,.6),function(){var h=leap()[N];glow(h[0],h[1],150,GOLD,.4);dot(h[0],h[1],15,W,1,5);light(0,0,11,80,.2);});
  var whole=fn(function(s){return s<.5?rough(s*2):smooth(s*2-1);}),P=mix(leap(),whole,k),gc=lc(C,GOLD,k),sh=1-g2;
  if(sh>.02){var Q=at(P,0,-250*g2,sh);ln(Q.slice(0,N/2+1),4.2,lc(C,GOLD,g2),1-rm(g2,.7,1));ln(Q.slice(N/2),4.2,gc,1-rm(g2,.7,1));}
  var dr=drop(0,-250,40);ln(dr,4.2,GOLD,rm(g2,.6,1));
  if(fr>0){for(i=0;i<3;i++)ln(fn(function(s){var a=s*TAU2;return [Math.cos(a)*(22+i*16),Math.sin(a)*(110+i*26)];},60),1.6,W,fr*(.6-i*.16));light(0,0,13,150,.3*fr);seven(((u*1.3)%1),0,0,30,130);}
  if(j>0)for(i=0;i<5;i++){var q=(flow*3+i*.2)%1,p=q<.5?rough(q*2):smooth(q*2-1);dot(p[0],p[1],10,q<.5?W:GOLD,j*Math.sin(PI*q),4);}
  if(g2>0){glow(0,-255,190,GOLD,.45*g2);dot(0,-250,24*g2,GOLD,g2,5);}}
 /* 8, cause and effect: the drop lands, each ring pushes the next, the last one tips a beam */
 var TILT=.245;
 function beam(a,half){return fn(function(s){var x=(s-.5)*2*half;return [x*Math.cos(a),x*Math.sin(a)];});}
 function ring(rx){return fn(function(s){var a=PI+s*TAU2;return [Math.cos(a)*rx,Math.sin(a)*rx*.3+60];});}
 function law8(u){var i,fall=rm(u,.35,1.2),q=fall*fall,y=lerp(-250,60,q),st=1+.9*Math.sin(PI*Math.min(1,fall*1.1))*fall,land=rm(u,1.2,1.35),ant=-28*Math.sin(PI*rm(u,0,.45));
  if(land<1){var d=drop(0,y+ant,lerp(40,26,q),st);ln(mix(d,ring(70),io(land)),4.2,lc(GOLD,C,land));glow(0,y+ant,190,GOLD,.45*(1-land));dot(0,y+ant,24*(1-land),GOLD,1,5);}
  else for(i=3;i>=0;i--){var t0=1.35+i*.65,r=rm(u,t0,t0+.8);if(r<=0&&i)continue;var R0=70+i*140,Rr=i?lerp(R0-140,R0,io(r)):70,flare=Math.sin(PI*rm(u,t0,t0+.7)),p=ring(Rr);
    ln(p,i===3?4.2:3+2*flare,lc(C,SE[i*2],flare),i===3?1:lerp(1,.5,rm(u,t0+.9,t0+1.5)));
    if(flare>0){glow(-Rr,60,110,SE[i*2],.55*flare);glow(Rr,60,110,SE[i*2],.55*flare);dot(-Rr,60,11*flare,W,flare,4);dot(Rr,60,11*flare,W,flare,4);}}
  var cl=rm(u,1.2,1.45);if(cl>0)light(0,60,15*cl,190,.26*cl);}
 /* 9, compensation: it swings back, smaller each time, until level */
 function law9(u){var i,flat=io(rm(u,.15,1.3)),knock=io(rm(u,1.45,1.95)),v=rm(u,1.95,4.25),a=TILT*knock*Math.cos(v*PI*4)*Math.pow(1-v,1.7),half=lerp(520,620,io(rm(u,3.9,4.7))),end=1-rm(u,4.2,4.85);
  HK.alpha(1-rm(u,0,.7),function(){for(i=0;i<3;i++)ln(ring(70+i*140),3,C,.5);});
  var fl=rm(u,.7,1.3);if(fl>0)HK.alpha(end,function(){ln(res([[-70,130],[0,14],[70,130],[-70,130]]),3,W,.85*fl,fl);});
  ln([[-700,0],[700,0]],1.2,W,.35*rm(u,1.2,1.6)*end);
  var b=beam(a,half);
  if(flat<1){var rx=lerp(490,520,flat);ln(fn(function(s){var g=PI+s*TAU2;return [Math.cos(g)*rx,Math.sin(g)*rx*.3*(1-flat)+60*(1-flat)];}),4.2,C,1);}else ln(b,4.2);
  var ends=rm(u,.9,1.45);if(ends>0)[b[0],b[N]].forEach(function(p,j){var r=lerp(j?26:17,21.5,io(rm(u,2,4)))*end*HK.back(ends),col=lc(j?WARM:COOL,W,rm(u,3.3,4.2));glow(p[0],p[1],120,col,.4*end*ends);dot(p[0],p[1],r,col,end*ends,5);});
  var f=rm(u,4.1,4.95);if(f>0&&f<1)for(i=0;i<7;i++){var x=(i-3)*170;glow(x,0,110,SE[i],.45*Math.sin(PI*f));dot(x,0,9,W,Math.sin(PI*f),4);}
  light(0,lerp(60,0,flat),15,190,.26);}
 /* 10, potential: many faint forms at once, attention makes one of them solid */
 function poly(n,r,rot,x,y,inner){var V=[],i,m=inner?n*2:n;for(i=0;i<=m;i++){var a=rot+i*TAU2/m,q=inner&&i%2?inner*r:r;V.push([x+Math.cos(a)*q,y+Math.sin(a)*q]);}return res(V);}
 function hex(x,y,r){return poly(6,r,-PI/2,x,y);}
 var SPOT=[[-560,-60],[-370,-270],[-120,200],[120,-250],[380,180],[560,-90],[0,0]];
 function form(i,x,y,r){return [poly(3,r,-PI/2,x,y),poly(4,r,-PI/4,x,y),poly(40,r*.9,0,x,y),poly(5,r,-PI/2,x,y,.45),poly(8,r,PI/8,x,y),poly(4,r*1.1,-PI/2,x,y),hex(x,y,r)][i];}
 function law10(u){var i,k=io(rm(u,.15,1.3)),pick=io(rm(u,2.7,3.6)),out=1-rm(u,3.3,4.4),look=rm(u,1.5,3.0);
  var thread=res([[-700,0]].concat(SPOT.slice(0,3),[SPOT[6]],SPOT.slice(3,6),[[700,0]]));
  var path=res([SPOT[0],SPOT[1],SPOT[2],SPOT[3],SPOT[4],SPOT[5],SPOT[6]]);
  ln(mix(beam(0,620),thread,k),lerp(4.2,1.4,rm(u,.6,1.5)),C,lerp(1,.3,rm(u,.6,1.5))*out);
  for(i=0;i<7;i++){var p=SPOT[i],s=rm(u,.7+i*.09,1.5+i*.09);if(s<=0)continue;var bob=Math.sin(u*2+i*1.9)*8*(i<6?1:1-pick),P=form(i,p[0],p[1]+bob,lerp(34,100,HK.back(s)));
    if(i<6)ln(P,2.4,C,.65*s*out);else ln(mix(form(6,0,0,100),hex(0,0,150),pick),lerp(1.8,4.6,pick),C,lerp(.5,1,pick)*s);}
  /* attention travels, then settles on one */
  var w2=path[Math.round(io(look)*N)],lx=w2[0],ly=w2[1],c=rm(u,0,1.4);
  light(look<=0?0:lx*rm(u,1.5,1.8),look<=0?0:ly*rm(u,1.5,1.8),lerp(15,17,pick),lerp(190,230,pick),.26+.06*Math.sin(PI*c));
  var f=rm(u,3.4,4.6);if(f>0&&f<1){seven(f,0,0,165,300);}}
 /* 11, relativity: the middle one never changes, what stands beside it does */
 function law11(u){var a=io(rm(u,.2,1.2)),b=io(rm(u,2.2,3.2)),c=io(rm(u,3.9,4.8)),R=lerp(lerp(lerp(0,285,a),55,b),230,c),R2=lerp(lerp(lerp(0,285,a),55,b),80,c),x=lerp(lerp(150,500,a),300,b),x1=lerp(x,440,c),x2=lerp(x,400,c);
  if(a>0){ln(hex(-x1,0,R),2.6,C,.8*Math.min(1,a*2));ln(hex(x2,0,R2),2.6,C,.8*Math.min(1,a*2));
    dot(-x1,0,7,W,.7*a,4);dot(x2,0,7,W,.7*a,4);}
  /* the measure that does not move */
  var m=rm(u,.7,1.3)*(1-rm(u,3.9,4.6));if(m>0){ln([[-130,196],[130,196]],2,GOLD,m);ln([[-130,180],[-130,212]],2,GOLD,m);ln([[130,180],[130,212]],2,GOLD,m);}
  ln(hex(0,0,150),4.6);
  light(0,0,17,230,.26);
  var f=rm(u,1.3,2.1),h=rm(u,3.2,3.9);if(f>0&&f<1)glow(0,0,190,COOL,.5*Math.sin(PI*f));if(h>0&&h<1)glow(0,0,330,WARM,.6*Math.sin(PI*h));}
 /* 12, rhythm: a spiral that widens and gathers like a breath */
 function spiral(br_,rot){return fn(function(s){var a=rot+s*TAU2*3,r=(24+290*s)*br_;return [Math.cos(a)*r,Math.sin(a)*r];});}
 function law12(u){var i,k=io(rm(u,.15,1.6)),v=rm(u,1.4,4.6),b=1+.3*Math.sin(v*TAU2*2)*Math.sin(PI*v)+0,rot=-PI/2+io(rm(u,1.2,4.8))*TAU2;
  var go=io(rm(u,.1,1.1));
  HK.alpha(1-rm(u,.6,1.1),function(){[[-440,230],[400,80]].forEach(function(h){ln(hex(h[0]*(1-go),0,h[1]*(1-.7*go)),2.6,C,.8);dot(h[0]*(1-go),0,7,W,.7,4);});});
  ln(mix(hex(0,0,150),spiral(b,rot),k),lerp(4.6,4.2,k),C,1);
  light(0,0,17+6*(b-1),230+200*(b-1),.26);
  if(u>1.6&&u<4.8){var f=Math.sin(PI*rm(u,1.6,4.8));for(i=0;i<7;i++){var p=spiral(lerp(1,b,1),rot)[Math.round((i+1)/8*N)];glow(p[0],p[1],90,SE[i],.45*f);dot(p[0],p[1],9,W,f,4);}}}
 function law12line(u){var k=io(rm(u,.15,1.6)),v=rm(u,1.4,4.6),b=1+.3*Math.sin(v*TAU2*2)*Math.sin(PI*v),rot=-PI/2+io(rm(u,1.2,4.8))*TAU2;return {k:k,p:spiral(b,rot),b:b};}
 /* 13, gender: one strand reaches, one receives; a new light; the two close into the first circle */
 function half(d){return fn(function(s){var a=-PI/2+d*s*PI;return [Math.cos(a)*R,Math.sin(a)*R];});}
 function law13(u){var i,wind=io(rm(u,.1,1.15)),k=io(rm(u,1.15,1.9)),meet=io(rm(u,1.9,2.7)),close=io(rm(u,3.4,4.6)),born=rm(u,2.55,3.0),
   coil=fn(function(s){var a=-PI/2+TAU2+s*TAU2*lerp(3,1,wind),r=lerp(24+290*s,R,wind);return [Math.cos(a)*r,Math.sin(a)*r];});
  /* the spiral unwinds into one circle, which parts into the two who meet */
  var ant=-50*Math.sin(PI*rm(u,1.6,2.1)),tx=lerp(-230,-22,meet)+ant;
  var reach=fn(function(s){var x=lerp(-640,tx,s);return [x,Math.sin(s*PI*2)*80*(1-meet*.6)*(1-s*.5)];}),
      cup=fn(function(s){var a=-PI*.62+s*PI*1.24;return [lerp(380,45,meet)+Math.cos(a)*170,Math.sin(a)*200];});
  var A=wind<1?coil.slice(N/2):mix(mix(half(-1),reach,k),half(-1),close),B=wind<1?coil.slice(0,N/2+1):mix(mix(half(1),cup,k),half(1),close);
  ln(A,4.2,lc(lc(C,WARM,k),C,close));ln(B,4.2,lc(lc(C,COOL,k),C,close));
  HK.alpha(k*(1-rm(u,3.3,3.8)),function(){var h=A[N];dot(h[0],h[1],13,WARM,1,5);glow(h[0],h[1],130,WARM,.4);});
  seven(rm(u,2.6,3.7),0,0,40,330);
  var c=rm(u,0,.8),r=lerp(17,8,c)*(1-born)+lerp(0,28,HK.back(born))*born;r=born>0?lerp(r,17,close):lerp(17,9,c);
  light(0,0,r,lerp(lerp(230,120,c),lerp(300,280,close),born),lerp(lerp(.26,.15,c),lerp(.34,.28,close),born));}
 /* AN UPRIGHT PHONE gets a camera: the frame is square there, and it moves in
    and out with what the law is doing. [second, half the width shown]. Each
    law opens where the one before it closed. */
 var CAM=[[[0,380],[1.2,660],[1.6,660],[3,380]],[[0,380],[1.7,400],[3.5,750]],[[0,750],[2,680],[5,670]],[[0,670],[1.5,570]],[[0,570],[1.2,640],[3.5,560]],
  [[0,560],[1.4,380],[1.7,420],[3,790],[5,790]],[[0,790],[1.2,750],[3.5,750],[4.8,330]],[[0,330],[1.2,330],[3.8,540]],[[0,540],[1.5,650],[4.2,650],[5,660]],[[0,660],[1.3,700],[3.4,660],[4.6,330]],
  [[0,330],[1.2,560],[2.2,690],[3.2,540],[3.9,540],[4.8,690]],[[0,690],[1.6,360]],[[0,360],[1.2,360],[2,680],[3.4,520],[4.8,380]]];
 function cam(n,u){var k=CAM[n],i;if(u<=k[0][0])return k[0][1];for(i=1;i<k.length;i++)if(u<=k[i][0])return lerp(k[i-1][1],k[i][1],io((u-k[i-1][0])/(k[i][0]-k[i-1][0])));return k[k.length-1][1];}
 /* n 0..12, u 0..5; flow: law 1 opens from law 13's circle */
 function paint(ctx,n,u,flow){var cw=ctx.canvas.width,ch=ctx.canvas.height,tall=ch>cw*.8,s=tall?cw/(2*cam(n,u)):Math.min(cw/1600,ch/820),T=n*5+u;
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0B0F12';ctx.fillRect(0,0,cw,ch);
  ctx.save();ctx.translate(cw/2,tall?ch/2:ch/2-10*s);ctx.scale(s,s);HK.on(ctx,function(){HK.O.WK=tall?.72:.6;HK.glow(0,0,820,C,.05);HK.dust(tall?110:150,77,0,0,tall?800:1200,tall?800:450,C,.45,T*(TAU2*5/32.5));
   if(n===0)law1(u,flow);else if(n===1)law2(5+u);else if(n===2)law3(10+u);else [law4,law5,law6,law7,law8,law9,law10,law11,law12,law13][n-3](u);});ctx.restore();}
 var PEAK=[3.5,3.85,4.0,4.8,4.3,3.2,2.4,3.9,3.0,3.4,1.6,3.0,3.0];
 return {len:5,n:13,peak:PEAK,
  draw:function(ctx,n,u,flow){paint(ctx,n,Math.max(0,Math.min(5,u)),!!flow);},
  still:function(ctx,n){paint(ctx,n,PEAK[n],false);}};}

/* ---------- the player ---------- */
var LAWS13=(function(){
 var art=null, cv=null, box=null, st={n:-1,mode:'',want:'',t0:0,raf:0,last:0,vis:false,fade:null}, IO=null, STEP=1000/30, DIS=.5, moving=false;
 function make(){if(art)return art; if(typeof badgeArtistOnce!=='function')return null; badgeArtistOnce(); if(!BADGEART.hand)return null; return (art=laws13Make(BADGEART.hand));}
 function quiet(){return typeof rbStill==='function'&&rbStill();}
 function showing(){return !!(cv&&cv.isConnected&&st.vis&&!document.hidden&&document.body.classList.contains('tab-know'));}
 /* the backing store follows the box, never past 1600 wide */
 function size(){var w=cv.clientWidth,h=cv.clientHeight; if(!w||!h)return false;
  var r=Math.min(2,window.devicePixelRatio||1,1600/w), W=Math.round(w*r), H=Math.round(h*r);
  if(cv.width!==W||cv.height!==H){cv.width=W; cv.height=H;} return true;}
 function still(){if(!cv||st.n<0||!size()||!make())return; art.still(cv.getContext('2d'),st.n);}
 function halt(){if(st.raf)cancelAnimationFrame(st.raf); st.raf=0;}
 function button(){var b=box&&box.querySelector('.kbx-13b'); if(!b)return;
  var on=st.mode==='flow', say=on?'Stop':'Play all thirteen';
  b.classList.toggle('on',on); b.setAttribute('aria-label',say); b.setAttribute('data-tip-k',say); b.setAttribute('aria-pressed',on?'true':'false'); b.hidden=quiet();}
 /* at rest: the still picture, and no timer */
 function rest(){halt(); st.mode=''; st.fade=null; still(); button();}
 function tick(now){
  st.raf=0; if(!st.mode)return;
  if(quiet()||!showing()){if(st.mode==='solo'&&!quiet())st.want='solo'; rest(); return;}
  st.raf=requestAnimationFrame(tick);
  if(now-st.last<STEP-2)return; st.last=now;
  if(!size())return;
  var t=Math.max(0,(now-st.t0)/1000), x=cv.getContext('2d');
  if(st.mode==='flow'){
   var n=Math.floor(t/art.len)%art.n;
   if(n!==st.n){st.n=n; follow(n);}
   art.draw(x,n,t%art.len,true); return;}
  if(t<art.len){art.draw(x,st.n,t,false); return;}
  /* played once: the last frame gives way to the still */
  var q=(t-art.len)/DIS;
  if(q>=1){rest(); return;}
  if(!st.fade){st.fade=document.createElement('canvas'); st.fade.width=cv.width; st.fade.height=cv.height; art.still(st.fade.getContext('2d'),st.n);}
  art.draw(x,st.n,art.len,false); x.save(); x.setTransform(1,0,0,1,0,0); x.globalAlpha=q; x.drawImage(st.fade,0,0,cv.width,cv.height); x.restore();}
 function run(mode){halt(); st.fade=null; st.want=''; if(quiet()||!make()){rest(); return;}
  st.mode=mode; st.t0=performance.now(); st.last=0; button(); st.raf=requestAnimationFrame(tick);}
 /* the page follows the flow: its name and text are the law being drawn */
 function follow(n){moving=true; try{kbxPick(laws13Code(n));}finally{moving=false;}}
 function toggle(){ if(st.mode==='flow'){rest(); return;}
  if(st.n!==0){st.n=0; follow(0);} st.vis=true; run('flow');}
 function seen(e){ if(e.target!==cv)return; st.vis=e.isIntersecting;
  /* a law cut off before it was through plays when it is seen again */
  if(!st.vis){if(st.mode){if(st.mode==='solo')st.want='solo'; rest();} return;}
  if(st.want)run(st.want); else if(!st.mode)still();}
 function watch(){
  if(!window.IntersectionObserver){st.vis=true; return;}
  if(!IO){IO=new IntersectionObserver(function(es){es.forEach(seen);},{threshold:.2});
   document.addEventListener('visibilitychange',function(){if(document.hidden&&st.mode)rest();});
   if(typeof atuResize==='function')atuResize(function(){if(cv&&cv.isConnected&&!st.mode)still();});}
  IO.disconnect(); IO.observe(cv);}
 /* called after the centre card is written: move the one canvas into the new
    page. A law newly opened plays once; the flow carries on */
 function mount(){
  var host=document.getElementById('kbx13');
  if(!host){ if(!moving){halt(); st.mode=''; st.want=''; st.n=-1;} return;}
  var n=+host.getAttribute('data-n');
  if(!cv){cv=document.createElement('canvas'); cv.className='kbx-13c'; cv.setAttribute('role','img');}
  box=host; host.insertBefore(cv,host.firstChild);
  cv.setAttribute('aria-label',(host.getAttribute('data-nm')||'')+', drawn');
  if(moving){button(); return;}
  halt(); st.mode=''; st.n=n; button();
  /* it plays when it is seen, which on a phone may be after a scroll */
  st.want=quiet()?'':'solo'; st.vis=false; watch(); if(!window.IntersectionObserver)run('solo');}
 function again(){ if(st.mode==='flow'){rest(); return;} st.vis=true; run('solo');}
 /* the thirteen into another canvas, for the page card: before the first
    second, or held still, the first law's own still */
 function film(c){ if(!make())return null; var x=c.getContext('2d');
  return function(t){ if(t<0||quiet()){art.still(x,0); return;} art.draw(x,Math.floor(t/art.len)%art.n,t%art.len,true); }; }
 return {mount:mount, toggle:toggle, again:again, film:film, moving:function(){return moving;},
  /* what the test reads */
  state:function(){return {n:st.n,mode:st.mode,timer:!!st.raf};},
  art:make};
})();
/* the thirteen, by the book's codes */
function laws13Code(n){return 'E'+(n<9?'0':'')+(n+1);}
function laws13Index(c){var m=/^E(\d\d)$/.exec(c||''), n=m?+m[1]-1:-1; return n>=0&&n<13?n:-1;}
function laws13Html(e){
 var n=laws13Index(e&&e.c); if(n<0||e.a!=='nature')return '';
 return '<div class="kbx-13" id="kbx13" data-n="'+n+'" data-nm="'+esc(e.t)+'">'
  +'<button type="button" class="kbx-13b" data-kbx13="all" aria-label="Play all thirteen" data-tip-k="Play all thirteen">'
  +'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M8 5.5v13l11-6.5z"/><path class="s" d="M7 7h10v10H7z"/></svg></button></div>';}
