/* S13 Dramatizer. One window, one turn: the fan comes down to rest and one feather keeps the light. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[4],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,sh=.05*w(5)*n;
 for(i=0;i<9;i++){var fan=-1.5708+(i-4)*.34+sh*(i%2?1:-1),rest=2.45+i*.055,a=fan+(rest-fan)*k,len=(360-Math.abs(i-4)*8)*n+(300+i*12)*k,bx=-10,by=130,
   ex=bx+Math.cos(a)*len,ey=by+Math.sin(a)*len,px=-Math.sin(a),py=Math.cos(a),mx=bx+Math.cos(a)*len*.55+px*(i-4)*12*n,my=by+Math.sin(a)*len*.55+py*(i-4)*12*n;
  br(bz([[bx,by],[mx,my],[mx,my],[ex,ey]]),i%2?1.8:2.8,COL,{sm:i%2?0:2.6});
  br(E(ex,ey,62-24*k,34-14*k,0,6.2832,a),2.6,COL,{sm:i%2?0:2.6});br(E(ex+Math.cos(a)*8,ey+Math.sin(a)*8,22-8*k,14-6*k,0,6.2832,a),1.8,i%2?COL:W,{a:.9,sm:i%2?0:2});
  if(q>0){var z=rm(q,i*.05,i*.05+.55);if(z>0){glow(ex,ey,70,SE[i%7],.4*z);dot(ex,ey,6,HK.tint(SE[i%7],W,.4),z,4);}}}
 br(bz([[-60,200],[-100,90],[30,60],[40,-20],[50,-80],[20,-130],[46,-170]]),4,COL);br(bz([[46,-170],[92,-196],[118,-160],[86,-134],[80,-70],[96,10],[80,90],[70,190],[0,240],[-60,200]]),4,COL);
 br(bz([[108,-166],[140,-160],[160,-148],[172,-134]]),2.6,COL,{t:'head'});
 [[-16,-60],[14,-70],[44,-62]].forEach(function(c,j){br([[50,-184],[50+c[0],-184+c[1]]],1.5,COL,{sm:0});eye(50+c[0],-184+c[1],.5);});
 eye(78,-164);br([[-20,232],[-40,330],[-76,344]],2.6,COL);br([[40,232],[40,330],[72,344]],2.6,COL);P.a([[-300,356],[-100,346],[100,346],[320,356]],2.6,{a:.7});
}
pic('dramatizer',{nm:'Dramatizer',col:COL,code:'S13',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
