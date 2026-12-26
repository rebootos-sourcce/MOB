/* S29 Pessimist. One window, one turn: the umbrella tips back and the sun gets in. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[6],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,tilt=.62*n-.5*k+.04*w(1),hx=-40-40*k,hy=60,R=function(p){return xf(bz(p),hx,hy,tilt,1);},Z=function(x,y){return xf([[x,y]],hx,hy,tilt,1)[0];};
 br(R([[-280,-150],[-260,-320],[-130,-390],[0,-394]]),4.2,COL);br(R([[0,-394],[130,-390],[260,-320],[280,-150]]),4.2,COL);
 br(R([[-280,-150],[-240,-196],[-180,-196],[-140,-150],[-100,-196],[-40,-196],[0,-150],[40,-196],[100,-196],[140,-150],[180,-196],[240,-196],[280,-150]]),3.4,COL);
 br(R([[-140,-150],[-130,-290],[-70,-370],[0,-394]]),1.8,COL,{a:.7,sm:0});br(R([[140,-150],[130,-290],[70,-370],[0,-394]]),1.8,COL,{a:.7,sm:0});br(R([[0,-150],[0,-230],[0,-320],[0,-394]]),1.8,COL,{a:.7,sm:2.4});
 br(R([[0,-394],[0,-408],[0,-420],[0,-436]]),3,COL);br(R([[0,-176],[0,-60],[0,60],[0,150]]),3,COL);br(R([[0,150],[0,200],[-56,200],[-52,154]]),3,COL);
 /* the small one under it */
 var bx=-150+10*k,by=250+6*w(2);
 br(bz([[bx+70,by-36],[bx+40,by-92],[bx-40,by-80],[bx-52,by-20]]),3.4,COL);br(bz([[bx-52,by-20],[bx-80,by+10],[bx-130,by-30],[bx-160,by-60]]),3,COL,{t:'head'});br(bz([[bx-52,by-20],[bx-40,by+60],[bx+70,by+60],[bx+70,by-36]]),3.4,COL);br([[bx+68,by-46],[bx+108,by-36],[bx+68,by-24]],2.6,COL);
 br(bz([[bx-26,by-20],[bx,by+14],[bx+30,by+10],[bx+44,by-14]]),1.5,COL,{a:.8});br([[bx-6,by+46],[bx-10,by+86]],2.6,COL);br([[bx+28,by+46],[bx+32,by+86]],2.6,COL);eye(bx+36,by-50);
 P.a([[-400,340],[-130,330],[130,330],[400,340]],3);
 /* the good thing, kept out */
 var sx=270-30*k,sy=60-150*k,sr=70+20*k;glow(sx,sy,200+150*k,[250,226,170],.2+.25*k);br(E(sx,sy,sr,sr),3,W,{sm:3.4});eye(sx,sy);
 for(i=0;i<12;i++){var a=i*.5236+.05*w(1),r0=sr+22,r1=sr+22+(i%2?36:60);br([[sx+Math.cos(a)*r0,sy+Math.sin(a)*r0],[sx+Math.cos(a)*r1,sy+Math.sin(a)*r1]],1.8,W,{a:.55*n+.1,sm:0});}
 HK.rays7(q,sx,sy,sr+20,sr+190,28);HK.ring7(rm(u,.65,1),0,0,432);
}
pic('pessimist',{nm:'Pessimist',col:COL,code:'S29',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
