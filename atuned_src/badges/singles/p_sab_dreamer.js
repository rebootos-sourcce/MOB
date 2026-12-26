/* S18 Dreamer. One window, one turn: one long arm reaches the ground and the first steps appear. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[1],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var x=30*w(1,.25)*n+40*k,y=-150+26*w(1)+20*k,pu=1+.07*w(2),i,j,Q=function(a){return xf(bz(a),x,y,0,1);};
 br(Q([[-180*pu,40],[-190*pu,-110],[-100,-186],[0,-186],[100,-186],[190*pu,-110],[180*pu,40]]),4.2,COL);
 br(Q([[-180*pu,40],[-150,0],[-120,70],[-90,30],[-60,-4],[-30,70],[0,34],[30,-4],[60,70],[90,30],[120,-4],[150,70],[180*pu,40]]),3,COL);
 br(Q([[-124,0],[-130,-90],[-70,-140],[0,-142]]),1.5,COL,{a:.7});br(Q([[-70,6],[-70,-60],[-40,-100],[0,-104],[40,-100],[70,-60],[70,6]]),1.5,COL,{a:.6});
 eye(x-44,y-52);eye(x+44,y-52);
 for(j=0;j<5;j++){var bx=x-140+j*70,len=j===2?300:190+(j%2)*60,s=36*w(1,j/5);if(j===2){len+=140*k;}
  br(bz([[bx,y+44],[bx-30+s,y+44+len*.34],[bx+34-s,y+44+len*.66],[bx+s*.6,y+44+len]]),j===2?3:1.8,j===2&&k>.5?W:COL,{t:'head',sm:j%2?0:2.6});}
 /* stars it keeps drifting toward */
 [[-300,-260,12],[310,-290,9],[260,-90,7],[-330,-40,8],[60,-390,10]].forEach(function(p,j){var a=.55+.4*w(1,j/5);dot(p[0],p[1],p[2]*.7,W,a*(1-.4*k),3);br([[p[0]-22,p[1]],[p[0]+22,p[1]]],1.5,W,{a:a*.7,sm:0});br([[p[0],p[1]-22],[p[0],p[1]+22]],1.5,W,{a:a*.7,sm:0});});
 P.a([[-400,362],[-130,354],[130,354],[400,362]],2.6,{a:.7});
 for(i=0;i<6;i++){var g1=rm(u,.45+i*.07,.65+i*.07);var sx=x-10+i*62,sy=344-i*46;if(g1>0){br([[sx,sy],[sx+56,sy],[sx+56,sy-46]],3,SE[i],{q:g1,t:'even'});glow(sx+28,sy,70,SE[i],.25*g1);}}
 var t=rm(u,.8,1);if(t>0){eye(x+356,70,t);HK.ring7(t,x+356,70,50);}
}
pic('dreamer',{nm:'Dreamer',col:COL,code:'S18',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
