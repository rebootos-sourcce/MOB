/* S11 Judge. One window, one turn: the beam comes level and both pans hold light. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[5],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var a=.24*n+.025*w(1),c=Math.cos(a),s=Math.sin(a),cy=-90,i,d,R=function(x,y){return [x*c-y*s,cy+x*s+y*c];},B=function(p){return bz(p.map(function(v){return R(v[0],v[1]);}));};
 /* an owl whose wings are the beam */
 br(B([[-74,-90],[-130,-30],[-110,100],[0,136],[110,100],[130,-30],[74,-90]]),3.8,COL);br(B([[-74,-90],[-106,-176],[-92,-196],[-46,-134],[-16,-148],[16,-148],[46,-134],[92,-196],[106,-176],[74,-90]]),3.8,COL);
 for(d=-1;d<=1;d+=2){br(B([[d*70,-30],[d*180,-70],[d*290,-40],[d*390,-4]]),4.2,COL,{t:'head'});br(B([[d*96,26],[d*180,20],[d*270,10],[d*390,-4]]),2.6,COL);br(B([[d*104,56],[d*170,60],[d*240,40],[d*300,24]]),1.5,COL,{a:.7});br(B([[d*30,-96],[d*66,-108],[d*84,-70],[d*50,-54]]),1.5,COL,{a:.8});}
 var e1=R(-40,-78),e2=R(40,-78);eye(e1[0],e1[1]);eye(e2[0],e2[1]);
 for(d=-1;d<=1;d+=2){var p=R(d*374,-6),x=p[0]*.82,y=p[1]+190;br([p,[x-66,y]],1.5,W,{a:.8,sm:2.4});br([p,[x+66,y]],1.5,W,{a:.8,sm:2.4});br(bz([[x-84,y],[x-60,y+70],[x+60,y+70],[x+84,y]]),3.4,COL);br([[x-84,y],[x+84,y]],2.6,COL);
  if(d>0&&n>.02)br(bz([[x-40,y-8],[x-54,y-72],[x+46,y-80],[x+40,y-8]]),3,W,{a:n});
  if(q>0){glow(x,y-20,110,SE[d<0?3:4],.45*q);eye(x,y-22,q);HK.rays7(q,x,y-22,26,86,14);}}
 P.l([[0,cy+140],[0,390]],3.4);P.a([[-160,424],[-80,382],[80,382],[160,424]],3);HK.ring7(q,0,0,430);
}
pic('judge',{nm:'Judge',col:COL,code:'S11',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
