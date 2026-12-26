/* S23 Cynic. One window, one turn: it stops pecking and the bud opens. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[5],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var pk=L===null?0:Math.max(0,Math.sin(L*8*Math.PI))*30*n,i,bx=150,by=40,back=60*k,Q=function(a){return xf(bz(a),-back,0,0,1);};
 var hx=34+pk*.8-40*k,hy=-90+pk-70*k;
 br(Q([[hx+back-10,hy-60],[hx+back-110,hy-96],[-150,-80],[-180,10],[-200,80],[-280,110],[-400,210]]),4,COL,{t:'head'});
 br(Q([[hx+back,hy+40],[hx+back-30,hy+130],[-30,170],[-120,160],[-200,150],[-280,170],[-400,210]]),4,COL);
 br(Q([[-30,-20],[-60,70],[-170,110],[-330,180]]),2.6,COL,{t:'head'});br(Q([[-60,10],[-100,80],[-180,120],[-300,176]]),1.5,COL,{a:.6,sm:0});br(Q([[-80,-30],[-140,20],[-200,90],[-280,140]]),1.5,COL,{a:.6,sm:0});
 br(bz([[hx-10,hy-60],[hx+30,hy-66],[hx+62,hy-40],[hx+68,hy-24]]),4,COL);br(bz([[hx+68,hy-24],[hx+120,hy-6],[hx+136,hy+30],[hx+120,hy+56],[hx+100,hy+34],[hx+60,hy+20],[hx+38,hy+22]]),3.4,COL);br([[hx+52,hy-6],[hx+116,hy+40]],1.8,COL,{a:.8,sm:0});br(bz([[hx+38,hy+22],[hx+20,hy+34],[hx+4,hy+40],[hx,hy+40]]),3,COL);
 eye(hx+24,hy-24);
 br(Q([[-90,162],[-96,220],[-70,240],[-80,310]]),3,COL);br(Q([[-20,164],[-10,220],[14,240],[0,310]]),3,COL);
 P.a([[-420,322],[-150,308],[140,330],[420,306]],3.4);
 /* the bud it keeps knocking back */
 var lean=50*n+pk*.7,tx=bx+lean+10*k,ty=by+30*n+pk*.5-90*k;
 br(bz([[220,316],[180,230],[150,150],[tx,ty+40]]),3,SE[3],{sm:3});br(bz([[196,250],[250,210],[290,220],[300,190],[260,180],[210,210],[196,250]]),1.8,SE[3],{sm:2.4});
 var op=io(rm(u,.35,.85));for(i=0;i<7;i++){var a=-1.5708+(i-3)*(.2+.7*op),len=92+40*op,c=HK.tint(COL,SE[i],rm(q,i*.05,i*.05+.5));
  br(bz([[tx,ty+40],[tx+Math.cos(a-.4)*len*.7,ty+40+Math.sin(a-.4)*len*.7],[tx+Math.cos(a-.14)*len,ty+40+Math.sin(a-.14)*len],[tx+Math.cos(a)*len,ty+40+Math.sin(a)*len]]),2.4,c,{sm:2.4});
  br(bz([[tx,ty+40],[tx+Math.cos(a+.4)*len*.7,ty+40+Math.sin(a+.4)*len*.7],[tx+Math.cos(a+.14)*len,ty+40+Math.sin(a+.14)*len],[tx+Math.cos(a)*len,ty+40+Math.sin(a)*len]]),2.4,c,{sm:2.4});}
 var b=rm(u,.7,1);if(b>0){eye(tx,ty-4,b);HK.rays7(b,tx,ty-4,160,230,21);}HK.ring7(rm(u,.65,1),0,0,430);
}
pic('cynic',{nm:'Cynic',col:COL,code:'S23',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
