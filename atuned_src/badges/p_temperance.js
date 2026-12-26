/* temperance */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Temperance',COL=ORG,W=mix(ORG,[255,255,255],.6);
/* the moth, seen from above. flap 1 wide, 0 folded */
function moth(x,y,s,a,flap,o){o=o||{};var al=o.a===undefined?1:o.a,q=o.q===undefined?1:o.q,c=o.col||ORG,g_=.18+.82*flap;
 var f=function(p){return xf(bz(p),x,y,a,s);};[-1,1].forEach(function(d){var k=d*g_;
  br(f([[k*14,-50],[k*90,-200],[k*230,-220],[k*250,-120]]).concat(f([[k*250,-120],[k*260,-40],[k*140,0],[k*16,-6]])),8,c,{a:al,q:q,t:'even'});
  br(f([[k*16,0],[k*130,0],[k*210,70],[k*170,140]]).concat(f([[k*170,140],[k*120,200],[k*40,120],[k*10,40]])),6,c,{a:al,q:q,t:'even'});
  if(!SM)br(f([[k*40,-50],[k*100,-110],[k*160,-150],[k*200,-150]]),2.6,W,{a:al*.8,q:q});if(!SM)br(f([[k*34,30],[k*80,50],[k*110,80],[k*128,116]]),2.4,W,{a:al*.7,q:q});
  br(f([[d*8,-92],[d*30,-160],[d*80,-190],[d*130,-184]]),3.4,W,{a:al,q:q,t:'head'});
  if(!SM)[0,1,2].forEach(function(i){br(f([[d*(40+i*26),-150-i*13],[d*(38+i*26),-162-i*13],[d*(36+i*27),-170-i*13],[d*(30+i*28),-180-i*12]]),2,c,{a:al*q});});});
 br(f([[0,-90],[30,-50],[22,60],[0,130]]),5,W,{a:al,q:q});br(f([[0,-90],[-30,-50],[-22,60],[0,130]]),5,c,{a:al,q:q});var h=f([[0,-86],[0,-86],[0,-86],[0,-86]])[0];dot(h[0],h[1],9*s,W,al*q,4);}
function lamp(x,y,s,t,q){q=q===undefined?1:q;var f=function(p){return xf(bz(p),x,y,0,s);},k=1+.05*Math.sin(t*7)+.05*HK.w(2);glow(x,y,330*s*k,ORG,.55*q);
 br(f([[-60,70],[-110,10],[-90,-90],[0,-100]]),7,ORG,{q:q});br(f([[0,-100],[90,-90],[110,10],[60,70]]),7,ORG,{q:q});br(f([[-70,74],[-20,86],[20,86],[70,74]]),7,W,{q:q});br(f([[-56,104],[-16,114],[16,114],[56,104]]),5,ORG,{q:q});
 br(f([[0,50],[-40,30],[-20,-10],[0,-46]]),5,W,{q:q});br(f([[0,-46],[20,-10],[40,30],[0,50]]),5,W,{q:q});dot(x,y+18*s,12*s,W,q,8);}
function sparks(x,y,k,n){if(k<=0||k>=1)return;for(var i=0;i<n;i++){var a=i*TAU/n+i,r=40+k*(150+(i%3)*50);br([[x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6],[x+Math.cos(a)*r,y+Math.sin(a)*r+k*k*60]],4,W,{t:'head',a:1-k});}}
function flight(pts,q){C(pts,2.6,ORG,{a:.45,q:q,t:'mid'});}
var FR=[
 function(p,t,hw){lamp(200,-90,1,t,rm(p,0,.3));var u=io(rm(p,.1,.75)),x=-330+390*u,y=250-260*u+Math.sin(u*12)*30*(1-u);flight([[-hw,200],[-380,300],[-200,100],[x-60,y+40]],u);moth(x,y,.72,.9,Math.abs(Math.cos(t*9+u*16)),{q:rm(p,0,.25)});sparks(100,-40,rm(p,.72,1),9);},
 function(p,t,hw){lamp(-190,-70,1.05,t,rm(p,0,.25));var u=rm(p,.15,1),b=Math.sin(u*Math.PI),x=260-330*b,y=60-90*b;flight([[hw,-250],[260,-200],[0,-60],[x,y]],rm(p,.2,.6));moth(x,y,.78,-1.2+u*.5,Math.abs(Math.cos(t*10+u*20)),{});sparks(-60,-40,rm(p,.55,.95),11);
   [[90,220],[180,160],[40,300]].forEach(function(e,i){var k=rm(p,.6+i*.08,1);br([[e[0],e[1]+k*80],[e[0]+14,e[1]+30+k*80]],4,ORG,{a:k*(1-k*.4),t:'head'});});},
 function(p,t,hw){lamp(230,-40,.9,t,1);var u=out(rm(p,.1,.6)),x=40-260*u,y=-40+40*u+Math.sin(t*3)*10;moth(x,y,.85,1.3-.2*u,Math.abs(Math.cos(t*5)),{});var k=rm(p,.55,.9);br([[x+170,150],[230,150]],3,W,{a:k,q:k,t:'even'});[x+170,230].forEach(function(X){br([[X,124],[X,176]],3,W,{a:k});});for(var i=1;i<6;i++){var X=x+170+(230-x-170)*i/6;br([[X,140],[X,160]],2,ORG,{a:k});}},
 function(p,t,hw){lamp(0,0,.95,t,1);var u=rm(p,0,1),a=-2.6+u*4.6+t*.3;for(var i=0;i<36;i+=1){var b0=a-i*.12;if(i*.12>u*4.6)break;br(circ(0,0,310,b0-.07,b0),4,ORG,{a:.9*(1-i/40),t:'even'});}moth(Math.cos(a)*310,Math.sin(a)*310,.55,a+Math.PI,Math.abs(Math.cos(t*6+u*9)),{});dial(0,0,310,ORG,.2*rm(p,.6,1),48,0);},
 function(p,t,hw){var u=io(rm(p,.1,.7));lamp(230,-130,.82,t,1);S([[-hw,330],[-300,250],[-60,290],[60,200]],6,ORG,{q:rm(p,0,.4),t:'even'});S([[-190,268],[-70,150],[140,130],[260,190]],5,ORG,{q:rm(p,.1,.5)});S([[-190,268],[-60,330],[140,310],[260,190]],5,ORG,{q:rm(p,.1,.5)});S([[-190,268],[-30,230],[90,210],[200,194]],2.4,W,{a:.7,q:rm(p,.2,.6)});
   moth(-10,100-190*(1-u)+Math.sin(t*1.6)*3,.72,.35*(1-u)+.1,(1-u)*.8+.05,{});}
];
/* the moth of the finished picture: two wing pairs apart, a body, two feathered antennae */
function mothBig(x,y,s,a,flap){var f=function(p){return xf(bz(p),x,y,a,s);},k=.72+.28*flap;
 [-1,1].forEach(function(d){var w=d*k;
  var up=f([[w*16,-42],[w*70,-150],[w*190,-190],[w*236,-132]]).concat(f([[w*236,-132],[w*230,-66],[w*130,-28],[w*18,-10]]));
  var lo=f([[w*18,22],[w*90,20],[w*160,66],[w*140,130]]).concat(f([[w*140,130],[w*96,168],[w*38,120],[w*12,52]]));
  HK.solid(up);HK.solid(lo);br(up,6.4,W,{t:'even'});br(lo,5,ORG,{t:'even'});br(f([[w*26,-34],[w*84,-90],[w*140,-120],[w*188,-128]]),2.4,ORG,{a:.9});
  var an=bz([[d*10,-86],[d*26,-140],[d*56,-188],[d*108,-214]]);br(xf(an,x,y,a,s),3,W,{t:'even'});[7,13,19,25].forEach(function(i){var v=an[i];br(xf([v,[v[0]+d*4,v[1]-24]],x,y,a,s),2.2,ORG,{t:'head'});br(xf([v,[v[0]+d*24,v[1]+6]],x,y,a,s),2.2,ORG,{t:'head'});});});
 var body=f([[0,-84],[28,-46],[20,62],[0,128]]).concat(f([[0,128],[-20,62],[-28,-46],[0,-84]]));HK.solid(body);br(body,5,W,{t:'even'});
 [6,36,66].forEach(function(yy,i){br(f([[-14+i*2,yy],[-5,yy+8],[5,yy+8],[14-i*2,yy]]),2.4,ORG,{});});var h=xf([[0,-72]],x,y,a,s)[0];dot(h[0],h[1],8,W,1,5);}
/* the turn: seen from above, every circle it flew is a petal, and the lamp is the heart of the flower */
function FIN(u,t){var cx=1200,cy=420,i,grow=io(rm(u,0,.7)),bloom=io(rm(u,.35,.95)),L=HK.O.loop;
 glow(cx,cy,800,ORG,.2+.2*bloom+.03*HK.w(1));
 for(i=0;i<7;i++){var a=-Math.PI/2+i*TAU/7,col=mix(ORG,SEATS[i],bloom),k=io(rm(u,i*.055,.45+i*.055)),br_=1+.022*HK.w(2,i/7);
  var P=function(ex,ey){return [cx+Math.cos(a)*ex*br_-Math.sin(a)*ey*br_,cy+Math.sin(a)*ex*br_+Math.cos(a)*ey*br_];};
  br(bz([P(70,0),P(200,-190),P(390,-130),P(392,0)]).concat(bz([P(392,0),P(390,130),P(200,190),P(70,0)])),7,col,{q:k,t:'even',a:.95});
  br(bz([P(100,0),P(200,-90),P(300,-70),P(310,0)]).concat(bz([P(310,0),P(300,70),P(200,90),P(100,0)])),3,col,{q:k,t:'even',a:.6*bloom});
  br([P(90,0),P(180,6),P(240,0)],2.4,W,{a:.6*bloom,t:'head'});var v=P(420,0);dot(v[0],v[1],6,col,bloom);}
 /* the old flight, outside the flower, as fine dashed rings */
 [470,540].forEach(function(r,n){for(i=0;i<48;i++){var a0=i*TAU/48+(n?-1:1)*(HK.O.loop||0)*TAU/48*2;br(circ(cx,cy,r,a0,a0+.07),2.4-n,ORG,{a:(.5-n*.22)*bloom});}});
 [-1,1].forEach(function(d){S([[cx+d*560,cy],[cx+d*760,cy-70*d],[cx+d*950,cy+70*d],[cx+d*1180,cy]],3,ORG,{a:.5*bloom,q:bloom,t:'head'});for(i=0;i<5;i++)dot(cx+d*(640+i*120),cy+Math.sin(i*2+d)*130,3+(i%2)*2,SEATS[(i+(d>0?2:0))%7],rm(u,.6+i*.05,.9)*(.6+.4*HK.w(1,i/5)),4);});
 lamp(cx,cy-18,.82,t,1);
 /* it rests clear of the flower, between two petals, and only hovers */
 var an=-Math.PI/2+1.5*TAU/7,R=640*grow+200*(1-grow),hx=cx+Math.cos(an)*R+HK.w(1)*10,hy=cy+Math.sin(an)*R*.86+HK.w(2,.2)*9;
 mothBig(hx,hy,.78,-.62,L===null?1:.6+.4*Math.abs(Math.cos(TAU*L*5)));}

pic('temperance',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
