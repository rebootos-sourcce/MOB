/* S32 Control Freak. One window, one turn: it lets go of the rods and every plate keeps turning on its own. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[2],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,b=10*w(2),sx=(L===null?0:Math.sin(L*12*Math.PI))*9*n,nod=30*k;
 br(bz([[24,-30+nod],[50,-80+nod],[104,-66+nod],[108,-24+nod]]),3.8,COL);br(bz([[108,-24+nod],[150,0+nod],[144,30+nod],[96,26+nod]]),3.4,COL);br(bz([[96,26+nod],[90,90],[140,160],[120,240]]),3.8,COL);
 br(bz([[24,-30+nod],[-30,20+nod],[-60,110],[-90,170]]),4,COL);br(bz([[-90,170],[-130,250],[-200,250],[-260,310]]),3.8,COL);br(bz([[-260,310],[-300,286],[-350,292],[-372,322],[-330,320],[-300,344],[-260,340]]),3,COL);br(bz([[-260,340],[-120,346],[20,346],[60,340]]),3,COL);
 br(bz([[60,100],[60,200],[50,290],[20,320],[50,344],[110,350],[150,334]]),3.6,COL);br(bz([[120,240],[130,280],[100,320],[60,340]]),2.6,COL);
 eye(78,-20+nod);for(i=-1;i<=1;i++)br([[138,14+nod+i*8],[190,8+nod+i*24]],1.5,COL,{a:.6,sm:0});
 var pl=[[-270,-170,104],[10,-330,116],[280,-180,104],[300,110,80],[-310,70,80]],from=[[-70,80],[60,-64],[130,10],[128,240],[-100,200]];
 pl.forEach(function(p,j){var x=p[0]+sx*(j%2?1:-1)+26*w(1,j/5)*k,y=p[1]+24*w(1,j/5+.3)*k,tl=(.16*w(2,j/5))*n,ry=p[2]*.24+p[2]*.3*k;
  if(n>.02)br([from[j],[x,y+ry*.6]],1.8,COL,{a:n,t:'even',sm:j<3?2.4:0});
  var c=k>0?HK.tint(COL,SE[(j*2+1)%7],rm(q,j*.08,j*.08+.5)):COL;br(E(x,y,p[2],ry,0,6.2832,tl),3.4,c,{sm:3});br(E(x,y,p[2]*.58,ry*.5,0,6.2832,tl),1.5,c,{a:.7});
  var an=(L===null?.8:L*6*Math.PI)+j*1.3;dot(x+Math.cos(an)*p[2]*Math.cos(tl),y+Math.sin(an)*ry+Math.cos(an)*p[2]*Math.sin(tl),6,W,.9,3);
  var z=rm(u,.55+j*.06,.8+j*.06);if(z>0){glow(x,y,150,SE[(j*2+1)%7],.22*z);eye(x,y,z);}});
 P.a([[-420,360],[-140,354],[140,354],[420,360]],2.6,{a:.7});HK.ring7(q,0,0,436);HK.lights7(rm(u,.6,1),[[-150,-270],[170,-270],[350,-40]],6);
}
pic('control freak',{nm:'Control Freak',col:COL,code:'S32',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
