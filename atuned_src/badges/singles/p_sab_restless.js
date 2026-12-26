/* S09 Restless. One window, one turn: it lands, stays, and the flower opens under it. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[1],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var bx=110*n+10*w(1)*n-10*k,by=-190*n+40*k+16*w(3)*n,fl=L===null?0:Math.sin(L*20*Math.PI)*n,i,
  Q=function(p){return xf(bz(p),bx,by,0,1);};
 br(Q([[96,-60],[60,-100],[-6,-78],[-34,-30],[-70,30],[-130,74],[-210,100]]),3.8,COL,{t:'head'});br(Q([[96,-60],[112,-6],[70,46],[-4,60],[-50,70],[-120,80],[-210,100]]),3.8,COL);
 br(Q([[96,-60],[130,-92],[96,-116],[56,-90]]),2.6,COL);br(Q([[118,-72],[180,-62],[250,-36],[318,4]]),2.6,COL,{t:'head'});
 br(Q([[-200,96],[-260,110],[-310,150],[-336,196]]),2.6,COL,{t:'head'});br(Q([[-190,104],[-230,140],[-240,184],[-236,222]]),2.6,COL,{t:'head'});
 /* wings: beating, then folded */
 var up=n*(1+.3*fl);br(Q([[10,-40],[-30+20*k,-40-200*up],[-130,-70-220*up+90*k],[-230,-30-200*up+150*k]]),3.8,COL,{t:'head'});br(Q([[-230,-30-200*up+150*k],[-140,-40-90*up+80*k],[-80,0-40*up+20*k],[-20,20]]),2.6,COL);
 br(Q([[6,-30],[-50,-30-130*up+60*k],[-120,-50-130*up+100*k],[-180,-20-110*up+120*k]]),1.5,COL,{a:.7});
 eye(bx+92,by-78);
 [[-270,300],[0,250],[270,310]].forEach(function(f,j){var mid=j===1,o=mid?k:0,s=mid?1+.6*o:.75;br([[f[0],f[1]+20],[f[0]+(mid?0:j?14:-14),430]],2.6,COL,{a:.8,sm:2.6});
  for(var i=-2;i<=2;i++){var a=-1.5708+i*(.42+.3*o),x=f[0]+Math.cos(a)*112*s,y=f[1]+Math.sin(a)*96*s,c=o>0?HK.tint(COL,SE[(i+9)%7],rm(q,(i+2)*.1,(i+2)*.1+.5)):COL;br(bz([[f[0],f[1]+20],[f[0]+Math.cos(a-.5)*78*s,f[1]+Math.sin(a-.5)*70*s],[x-12,y+8],[x,y]]),1.8,c,{sm:2.4});br(bz([[x,y],[x+12,y+8],[f[0]+Math.cos(a+.5)*78*s,f[1]+Math.sin(a+.5)*70*s],[f[0],f[1]+20]]),1.8,c,{sm:2.4});}});
 /* the path it has been hopping */
 for(i=0;i<16&&n>.03;i++){var t=(i+(L===null?0:(L*16)%1))/16,x=-270+540*t,y=190-200*Math.abs(Math.sin(t*6.2832));br([[x,y],[x+16,190-200*Math.abs(Math.sin((t+.03)*6.2832))]],1.8,W,{a:n*.65,sm:i%2?0:2.6});}
 HK.ring7(q,0,60,400);
}
pic('restless',{nm:'Restless',col:COL,code:'S09',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
