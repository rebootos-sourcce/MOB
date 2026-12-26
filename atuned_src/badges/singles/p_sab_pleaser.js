/* S05 Pleaser. One window, one turn: the pot sets itself level and keeps some of its own warmth. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var a=.52*n+.03*w(1),ox=-124+112*k,oy=-60+100*k,R=function(p){return xf(bz(p),ox,oy,a,1);};
 br(R([[-190,-70],[-262,80],[-150,176],[0,176],[150,176],[262,80],[190,-70]]),4.2,COL);br(R([[190,-70],[120,-158],[-120,-158],[-190,-70]]),3.4,COL);
 br(R([[-188,-72],[-80,-44],[80,-44],[188,-72]]),1.5,COL,{a:.7});br(R([[-224,58],[-100,108],[100,108],[224,58]]),1.5,COL,{a:.5});
 br(R([[-116,-150],[-80,-212],[80,-212],[116,-150]]),2.6,COL);br(R([[0,-198],[-42,-236],[0,-262],[0,-262],[0,-262],[42,-236],[0,-198]]),2.6,COL);
 br(R([[-198,-48],[-336,-118],[-352,128],[-188,96]]),4,COL);br(R([[-206,-18],[-296,-62],[-304,82],[-206,66]]),1.5,COL,{a:.6});
 br(R([[202,28],[300,34],[262,-118],[372,-138]]),4,COL);br(R([[196,108],[334,96],[312,-86],[386,-106]]),2.6,COL);
 var e=xf([[-38,10],[52,10]],ox,oy,a,1);eye(e[0][0],e[0][1],.6+.4*k);eye(e[1][0],e[1][1],.6+.4*k);
 var give=1-rm(u,0,.3),tip=xf([[380,-122]],ox,oy,a,1)[0];
 [[226,250],[38,318]].forEach(function(c,i){var x=c[0]+56*k*(i?-1:1),y=c[1]+22*k,al=1-.4*k;br(bz([[x-82,y],[x-76,y+108],[x+76,y+108],[x+82,y]]),3.8,COL,{a:al});br(bz([[x-82,y],[x-40,y+22],[x+40,y+22],[x+82,y]]),2.6,COL,{a:al});br(bz([[x-82,y],[x-40,y-20],[x+40,y-20],[x+82,y]]),1.5,COL,{a:al});
  if(give>0){br(bz([tip,[tip[0]+64-i*30,tip[1]+16],[x+44,y-190],[x+6,y-4]]),2.6,W,{a:give});br(bz([tip,[tip[0]+40-i*30,tip[1]+34],[x+14,y-170],[x-16,y-2]]),1.5,W,{a:give*.6});}});
 var warm=rm(u,.5,1);if(warm>0){glow(ox,oy+30,230,SE[1],.4*warm);for(var i=0;i<7;i++){var x=ox-132+i*44,s=22*w(1,i/7);br(bz([[x,oy-278],[x-34+s,oy-322],[x+34-s,oy-366],[x+s*.5+(i-3)*10,oy-420+Math.abs(i-3)*14]]),2.4,SE[i],{q:rm(warm,i*.05,i*.05+.6),t:'head',sm:3});}eye(ox+6,oy+132,warm);}
}
pic('pleaser',{nm:'Pleaser',col:COL,code:'S05',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
