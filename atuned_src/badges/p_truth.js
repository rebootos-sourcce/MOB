/* truth */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Truth',COL=BLU,W=mix(BLU,[255,255,255],.6);
function flame(x,y,h,t,o){o=o||{};if(h<4)return;var l=Math.sin(t*3.1)*h*.07+(o.lean||0)+HK.w(1,.2)*h*.09+HK.w(3)*h*.02,al=o.a===undefined?1:o.a;glow(x,y-h*.4,h*1.4,BLU,.45*al);
 S([[x,y],[x-h*.46,y-h*.05],[x-h*.34,y-h*.5],[x+l,y-h]],7,W,{a:al});S([[x+l,y-h],[x+h*.08,y-h*.56],[x+h*.46,y-h*.22],[x,y]],5,W,{a:al});S([[x,y-h*.06],[x-h*.2,y-h*.14],[x-h*.08,y-h*.34],[x+l*.4,y-h*.54]],3.4,BLU,{a:al});dot(x,y-h*.2,h*.055,W,al,6);}
/* a mask: one outline, two eye slits. kind 0 brave, 1 sweet, 2 clever, 3 blank */
function mask(x,y,s,a,kind,o){o=o||{};var f=function(p){return xf(bz(p),x,y,a,s);},al=o.a===undefined?1:o.a,q=o.q===undefined?1:o.q,c=o.col||BLU;
 var top=kind===0?[[-190,-150],[-150,-200],[-70,-200],[0,-290],[70,-200],[150,-200],[190,-150]]:kind===2?[[-190,-250],[-120,-130],[-60,-150],[0,-150],[60,-150],[120,-130],[190,-250]]:[[-190,-150],[-150,-250],[-60,-270],[0,-270],[60,-270],[150,-250],[190,-150]];
 var chin=kind===2?[[190,-250],[200,-40],[60,150],[0,250],[-60,150],[-200,-40],[-190,-250]]:[[190,-150],[210,60],[100,220],[0,240],[-100,220],[-210,60],[-190,-150]];
 var tp=f(top),cn=f(chin);HK.solid(tp.concat(cn),'#0B1116');br(tp,8*(o.w||1),c,{a:al,q:q,t:'even'});br(cn,6*(o.w||1),c,{a:al,q:q,t:'even'});
 if(kind===3)return;[-1,1].forEach(function(d){var e=kind===0?[[d*40,-60],[d*70,-80],[d*110,-90],[d*140,-110]]:kind===1?[[d*40,-50],[d*60,-100],[d*120,-100],[d*140,-50]]:[[d*30,-40],[d*70,-60],[d*110,-80],[d*150,-130]];br(f(e),7*(o.w||1),W,{a:al,q:q});});
 var m=kind===0?[[-90,110],[-40,90],[40,90],[90,110]]:kind===1?[[-90,70],[-50,150],[50,150],[90,70]]:[[-70,100],[-10,120],[40,120],[100,60]];br(f(m),5*(o.w||1),c,{a:al,q:q});}
function floor(y,hw){S([[-hw,y],[-hw*.3,y-8],[hw*.3,y+8],[hw,y]],3,BLU,{a:.6});}
var FR=[
 function(p,t,hw){floor(330,hw);var u=back(rm(p,.3,.75));flame(150+90*(1-u),326,170,t,{lean:-18*u});mask(-30,40-(1-u)*300,1.05,-.05+Math.sin(t*1.4)*.02,0,{q:rm(p,0,.45)});[-1,1].forEach(function(d){br([[-30+d*250,-60],[-30+d*330,-90]],4,BLU,{t:'head',a:rm(p,.6,.9)});});},
 function(p,t,hw){floor(330,hw);var u=io(rm(p,.3,.8));mask(70,-20-20*u,.95,.28*u+Math.sin(t*1.6)*.02,1,{q:rm(p,0,.45)});flame(-170,326,150+20*u,t,{lean:14});[[-300,-170],[300,-260],[330,90]].forEach(function(h,i){var k=back(rm(p,.55+i*.1,.8+i*.1))*(1+Math.sin(t*3+i)*.08);if(k>0)[-1,1].forEach(function(d){S([[h[0],h[1]+30*k],[h[0]+d*56*k,h[1]-6*k],[h[0]+d*24*k,h[1]-44*k],[h[0],h[1]-14*k]],3,W,{a:.8});});});},
 function(p,t,hw){floor(330,hw);var u=io(rm(p,.2,.8));
   C([[-180,330],[-420,160],[-470,-140],[-360-20*u,-340*u-20],[-300,-180],[-260,0],[-200,200],[-180,330]],3,BLU,{a:.45,q:rm(p,.3,.9)});flame(-40,326,140,t,{});mask(150,-30+Math.sin(t*2)*6,.9,-.2+.34*u,2,{q:rm(p,0,.45)});},
 function(p,t,hw){var u=io(rm(p,.1,.9)),x=40-40*u;glow(x,0,560,BLU,.4*u);rays(x,0,330,330+150*u,18,W,.5*u,4,t*.1);mask(x,10,1.75-.08*u,Math.sin(t*1.2)*.012,3,{q:rm(p,0,.5),w:1.2});flame(-360,330,150*back(rm(p,.4,.8)),t,{lean:-20});},
 function(p,t,hw){floor(330,hw);var u=io(rm(p,.1,.7));mask(-190-60*u,-160+400*u,.62,-1.25*u,3,{a:1-.35*u});C([[-250,-200],[-300,-60],[-330,80]],3,BLU,{t:'head',a:u*(1-rm(p,.85,1)*.6)});flame(90,326,180+230*back(rm(p,.4,.9)),t,{});dial(90,120,260,BLU,.3*rm(p,.6,1),60,t*.1);}
];
FR.crop=[null,null,null,[.75,0,0],null];
/* the turn: the masks fold into the glass of a lighthouse and the flame reaches the whole sea */
function FIN(u,t){var cx=1200,i,k=io(rm(u,0,.55)),beam=io(rm(u,.45,.85)),sea=rm(u,.3,.9),ly=300;
 var sw=(HK.O.loop===null?Math.sin(t*.5):HK.w(1))*16*beam;[-1,1].forEach(function(d){for(var j=0;j<7;j++){var c=SEATS[j],dy=(j-3)*58*beam+sw*d;br(bz([[cx+d*120,ly+(j-3)*13],[cx+d*400,ly+(j-3)*24],[cx+d*800,ly+dy*.8],[cx+d*1230*beam+d*130,ly+dy]]),j===3?7:4,c,{t:'head',a:beam*(.9-Math.abs(j-3)*.11)});}
   for(var m=0;m<5;m++)br([[cx+d*(260+m*190),ly-40-m*14],[cx+d*(262+m*190),ly+40+m*14]],2,W,{a:.3*rm(u,.6+m*.05,.8+m*.05)});});
 glow(cx,ly,520,BLU,(.5+.08*HK.w(1,.25))*k);
 for(i=0;i<7;i++)wave(-40,2440,610+i*34,9+i*1.5,330-i*14,t*(.9-i*.08)+i*1.7+HK.ph(),i?2.4:4,i<1?BLU:mix(BLU,SEATS[i],.75*beam),(.85-i*.1)*sea);
 /* five masks become five panes */
 var px_=[-104,-52,0,52,104];for(i=0;i<5;i++){var a=1-rm(k,.6,.95);if(a>0){var x0=cx+(i-2)*330;mask(x0+(cx+px_[i]-x0)*k,330+(ly-330)*k,.62-.34*k,(i-2)*.1*(1-k),[0,1,2,3,3][i],{a:a});}}
 var gl=rm(k,.55,1);if(gl>0){for(i=0;i<6;i++){var X=cx-120+i*48;br([[X,ly-112],[X+(X-cx)*.1,ly],[X,ly+112]],3.4,W,{a:gl*.85,t:'even'});}
   br(E(cx,ly-112,128,20),6,BLU,{a:gl,t:'even'});br(E(cx,ly+112,150,22),7,BLU,{a:gl,t:'even'});S([[cx-128,ly-118],[cx-100,ly-200],[cx-30,ly-215],[cx,ly-252]],7,BLU,{a:gl});S([[cx+128,ly-118],[cx+100,ly-200],[cx+30,ly-215],[cx,ly-252]],7,BLU,{a:gl});dot(cx,ly-262,8,W,gl);
   [-1,1].forEach(function(d){S([[cx+d*96,ly+128],[cx+d*108,500],[cx+d*128,640],[cx+d*170,730]],8,BLU,{a:gl,t:'even'});});[500,620].forEach(function(y){br([[cx-112-(y-500)*.2,y],[cx+112+(y-500)*.2,y]],3,BLU,{a:gl*.7});});
   S([[cx-420,790],[cx-250,700],[cx-90,716],[cx,708]],7,BLU,{a:gl});S([[cx,708],[cx+110,698],[cx+260,720],[cx+400,788]],7,BLU,{a:gl});dial(cx,ly,190,BLU,.4*gl,72,t*.05);dial(cx,ly,290,BLU,.18*gl,96,-t*.03);}
 flame(cx,ly+78,150+20*beam,t,{});}

pic('truth',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
