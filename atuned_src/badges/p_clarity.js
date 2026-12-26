/* clarity */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Clarity',COL=VIO,W=mix(VIO,[255,255,255],.65);
function boat(x,y,s,o){o=o||{};var f=function(p){return xf(bz(p),x,y,o.a||0,s);},q=o.q===undefined?1:o.q,al=o.al===undefined?1:o.al;
 br(f([[-190,0],[-150,100],[110,110],[210,-20]]),8,VIO,{q:q,a:al});br(f([[-190,0],[-60,20],[80,10],[210,-20]]),5,W,{q:q,a:al});br(f([[-10,6],[-10,-90],[-10,-180],[-8,-280]]),5,W,{q:q,a:al});
 br(f([[-8,-280],[90,-200],[140,-120],[150,-44]]),6,VIO,{q:q,a:al});br(f([[150,-44],[90,-50],[40,-42],[6,-34]]),4,VIO,{q:q,a:al});br(f([[-28,-240],[-80,-170],[-120,-110],[-140,-46]]),5,VIO,{q:q,a:al});br(f([[-140,-46],[-100,-40],[-60,-38],[-30,-36]]),3.4,VIO,{q:q,a:al});
 /* the sailor: a head and a back, at the stern */
 br(f([[-110,6],[-126,-30],[-104,-56],[-84,-60]]),7,W,{q:q,a:al});var h=f([[-76,-80],[-76,-80],[-76,-80],[-76,-80]])[0];dot(h[0],h[1],12*s,W,al*q,3);}
function sea(y,hw,t,a){wave(-hw,hw,y,9,260,t*1.2+HK.ph(),3.4,VIO,a);wave(-hw,hw,y+56,7,200,-t+2,2,VIO,a*.55);}
function fog(t,hw,k){if(k<=0)return;[[-220,.6],[-90,.9],[40,.7],[170,.8]].forEach(function(v,i){var d=(i%2?1:-1),s=Math.sin(t*.6+i*2)*60*d;wave(-hw,hw,v[0]+(1-k)*300,16,520+i*60,i+s*.01,14,mix(VIO,[200,210,230],.5),.16*v[1]*k);});}
function star(x,y,r,k,t,col){if(k<=0)return;var s=back(k);dot(x,y,r*.6*s,W,1,9);var a=r*3.4*s;br([[x-a,y],[x,y],[x+a,y]],r*.34,col||W,{a:k});br([[x,y-a],[x,y],[x,y+a]],r*.34,col||W,{a:k});}
var DIM=[[-380,-300],[-250,-160],[-90,-360],[60,-220],[240,-330],[380,-190],[-420,-90],[150,-90],[320,-60]];
var FR=[
 function(p,t,hw){DIM.forEach(function(v,i){dot(v[0]*(hw/500)+Math.sin(t+i)*5,v[1],4,VIO,rm(p,.1,.5)*(.4+.25*Math.sin(t*2+i*3)),3);});sea(230,hw,t,.9);boat(Math.sin(t*.8)*20,205+Math.sin(t*1.4)*6,.78,{a:Math.sin(t*1.1)*.06,q:rm(p,0,.45)});fog(t,hw,rm(p,.3,.9));},
 function(p,t,hw){DIM.forEach(function(v,i){dot(v[0],v[1],3,VIO,.25,3);});sea(310,hw,t,.9);boat(-160,285,.62,{a:-.03});star(150,-230,18,rm(p,.35,.75),t);var k=rm(p,.55,.95);C([[-200,230],[-40,40],[150,-230]],2,W,{a:.4*k,q:k,t:'head'});fog(t,hw,1-.5*rm(p,.4,1));},
 function(p,t,hw){star(-220,-190,22,1,t);star(230,-250,22,rm(p,.35,.7),t);dial(230,-250,110,VIO,.5*rm(p,.6,1),48,t*.1);sea(300,hw,t,.9);boat(0,275,.6,{});var k=rm(p,.55,.9);[-220,230].forEach(function(x,i){C([[-46,226],[x*.5,0],[x,i?-250:-190]],2,W,{a:.35*k,t:'head'});});},
 function(p,t,hw){var u=io(rm(p,.1,.8));sea(330,hw,t,.9);boat(-240,305,.5,{});star(-270,-170,18,1,t);star(280,-260,18,1,t);br([[-270,-170],[5,-215],[280,-260]],6,W,{q:u,t:'even'});var x=-270+550*u,y=-170-90*u;dot(x,y,12,W,u*(1-u)*4,8);var k=rm(p,.75,1);br([[5,-215],[42,20]],4,VIO,{q:k,t:'head',a:k});br([[5,-215],[28,-70],[42,20]],2,VIO,{a:.5*k});if(k>0)br([[20,-10],[42,24],[58,-14]],5,W,{a:k});},
 function(p,t,hw){var k=io(rm(p,.15,.75));fog(t,hw,1-k);[[-360,-330],[-210,-200],[-60,-350],[110,-240],[280,-340],[400,-180]].forEach(function(v,i){star(v[0],v[1],9+(i%3)*3,rm(p,.25+i*.07,.55+i*.07),t);});sea(220,hw,t,1);boat(-60+140*k,196+Math.sin(t*1.4)*4,.85,{});[1,2,3].forEach(function(i){br([[120*k-i*34-60,262+i*42],[120*k+i*34-60,262+i*42]],3,W,{a:k*(.6-i*.14)});});}
];
FR.crop=[[1.6,0,120],[1.3,0,20],[1.25,0,0],[1.3,0,0],[1.3,0,-40]];
/* the turn: the stars join, and the picture they make is the boat */
function FIN(u,t){var cx=1200,i,join=rm(u,.15,.85),col=rm(u,.6,1),sw=HK.w(1),ph=HK.ph();
 glow(cx,330,800,VIO,.16+.16*col+.02*sw);
 for(i=0;i<170;i++){var sx=(i*197.9)%2400,sy=(i*83.3)%640;dot(sx,sy,1.6+(i%13===0?2:0),i%8?W:SEATS[i%7],.3+.5*Math.abs(Math.sin(i+ph/2)),3);}
 var P=[[780,452],[960,590],[1290,606],[1560,434],[1200,466],[1196,70],[1470,300],[1500,418],[1188,400],[1140,150],[880,412],[1140,418]];
 var lines=[[0,1],[1,2],[2,3],[3,4],[4,0],[4,5],[5,6],[6,7],[7,8],[9,10],[10,11],[9,5]];
 lines.forEach(function(l,j){var k=io(rm(join,j*.055,j*.055+.3));if(k<=0)return;var a=P[l[0]],b=P[l[1]],c=mix(W,SEATS[j%7],col);br([a,[a[0]+(b[0]-a[0])*.5,a[1]+(b[1]-a[1])*.5],b],5,c,{q:k,t:'even',a:.95});
  if(HK.O.loop!==null){var f=(HK.O.loop*1+j/12)%1;if(f<.5){var z=f*2;dot(a[0]+(b[0]-a[0])*z,a[1]+(b[1]-a[1])*z,4,W,Math.sin(Math.PI*z)*.8,5);}}});
 P.forEach(function(v,j){star(v[0],v[1],11+(j===5?6:0),1,t,mix(W,SEATS[j%7],col));if(HK.O.loop===null)return;glow(v[0],v[1],60,W,.18*Math.max(0,HK.w(1,j/12)));});
 dial(cx,340,520,VIO,.22*col,120,t*.008);
 /* the real boat, small, under its own picture */
 for(i=0;i<4;i++)wave(-40,2440,724+i*32,6+i*2,300-i*30,i*1.6+ph+t*.3,i?2.2:4,VIO,.8-i*.17);
 var by=704+6*HK.w(1,.3);boat(cx,by,.34,{});[1,2,3].forEach(function(n){br([[cx-60+n*14,by+34+n*24],[cx+60-n*14,by+34+n*24]],3,W,{a:.55-n*.13});});}

pic('clarity',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
