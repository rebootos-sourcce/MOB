/* Fear to Safety. One window, one turn: the thorns that closed round it open into a nest. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232];
/* one stroke that is the feeling at k=0 and what it turns into at k=1 */
function mo(a,b,k,wd,col,o){br(HK.mix(a,b,k),wd,col||COL,o);}
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.65)),q=rm(u,.45,1),n=1-k,i,d;
 var sh=(L===null?0:Math.sin(L*24*Math.PI))*7*n,x=sh,y=30+20*k;
 for(i=0;i<9;i++){var a=i*.6981+.2,c=Math.cos(a),s=Math.sin(a),px=-s,py=c,r=262-12*w(3,i/9)*n;
  /* a thorn pointing in, or one twig of a nest under the light */
  var A0=bz([[c*430,s*430],[c*380+px*40,s*380+py*40],[c*(r+50),s*(r+50)],[c*(r-118),s*(r-118)]]),
      x0=-330+(i%3)*40,y0=110+i*24,B0=bz([[x0,y0],[x0+150,y0+150-i*6],[-x0-150,y0+140-i*4],[-x0+(i%2)*30,y0-10-(i%2)*20]]);
  mo(A0,B0,k,i%2?2.8:4,COL,{t:k>.5?'mid':'head'});
  if(n>.05)br([[c*(r+40)+px*4,s*(r+40)+py*4],[c*(r+22)+px*44,s*(r+22)+py*44]],2.2,COL,{a:n,t:'head',sm:0});}
 var rr=52+22*k;br(E(x,y,rr,rr*1.2,0,6.2832),3,W,{sm:3.6});glow(x,y,130+80*k,W,.18+.22*k);eye(x-16*n,y);eye(x+16*n,y,n+.001);if(k>.5)eye(x,y,rm(k,.5,1));
 HK.rays7(q,x,y,rr+30,rr+130,28);HK.ring7(rm(u,.6,1),0,0,436);
}
pic('ch:cf:Fear',{nm:'Fear',opp:'Safety',col:COL,code:'F1',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
