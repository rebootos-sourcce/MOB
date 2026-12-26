/* S12 Deflector. One window, one turn: the shell opens and the light it kept bouncing off goes in. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var o=60*k,i,br_=6*w(1);
 /* banded shell: the bands part at the turn */
 for(i=0;i<5;i++){var x=-250+i*104+(i-2)*o*.55,top=-40-150*Math.sin((i+.7)/5.4*3.1416)-br_-(i===2?o*.6:0);
  br(bz([[x-46,270],[x-84,120],[x-44,top+10],[x+8,top]]),i%2?2.6:3.8,COL);br(bz([[x+8,top],[x+50,top+30],[x+66,150],[x+40,270]]),1.8,COL,{a:.75,sm:0});}
 br(bz([[-296-o,270],[-310-o,-30],[-160-o*.4,-206-br_],[0,-206-br_]]),4.2,COL);br(bz([[0,-206-br_],[160+o*.4,-206-br_],[290+o,-50],[270+o,200]]),4.2,COL);
 br(bz([[270+o,150],[340+o,150],[392,230],[400,286],[360,290],[310,300],[262,270]]),3.8,COL);br(bz([[300+o*.7,158],[292+o,100],[324+o,88],[330+o,150]]),2.6,COL);eye(336+o*.5,218,.5+.5*k);
 br(bz([[-290,240],[-350,250],[-380,290],[-420,300]]),3,COL,{t:'head'});br([[-190,270],[-200,316]],2.6,COL);br([[200,270],[212,316]],2.6,COL);P.a([[-400,322],[-130,336],[130,336],[400,322]],2.6,{a:.8});
 var hit=[34,-206];
 if(n>.02){br([[250,-450],hit],3,W,{a:n});br([hit,[-240,-430]],3,W,{a:n,t:'head'});br([[290,-430],[92,-206]],1.5,W,{a:n*.7});br([[92,-206],[-150,-434]],1.5,W,{a:n*.5});
  for(i=0;i<5;i++){var an=-2.6+i*.52;br([[hit[0]+Math.cos(an)*30,hit[1]+Math.sin(an)*30],[hit[0]+Math.cos(an)*66,hit[1]+Math.sin(an)*66]],1.8,W,{a:n*(.6+.4*w(2,i/5)),sm:0});}}
 var g1=rm(u,.35,.8);if(g1>0){br([[190,-440],[8,0]],3,W,{q:g1,a:.9});glow(0,60,260,SE[2],.4*g1);eye(0,40,g1);HK.ring7(q,0,40,94);HK.rays7(q,0,40,112,190,21);}
 HK.ring7(rm(u,.65,1),0,20,430);
}
pic('deflector',{nm:'Deflector',col:COL,code:'S12',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
