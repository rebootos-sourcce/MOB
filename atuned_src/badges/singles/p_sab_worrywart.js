/* S14 Worrywart. One window, one turn: the loops it was running straighten into one path. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,j,ear=34*w(2)*n,dr=70*k;
 br(bz([[-90,40],[-140,-40],[-70,-130],[10,-120],[90,-112],[130,-30],[96,40],[70,80],[-50,86],[-90,40]]),4,COL);
 br(bz([[-50,-112],[-130-dr*2,-200],[-160-dr*2.4,-300+dr*4],[-110-ear-dr*2,-350+dr*5],[-60-dr,-330+dr*4],[-14,-240+dr*2],[-2,-122]]),3.8,COL);
 br(bz([[40,-118],[50+dr,-230],[96+dr*2,-320+dr*4],[160+ear+dr*2,-330+dr*5],[180+dr,-270+dr*3],[130,-160],[84,-92]]),3.8,COL);
 br(bz([[-48,-140],[-100-dr*1.5,-220],[-116-dr*2,-280+dr*4],[-100-ear-dr*2,-316+dr*5]]),1.5,COL,{a:.7});br(bz([[66,-138],[90+dr,-220],[120+dr*1.5,-280+dr*4],[150+ear+dr*2,-300+dr*5]]),1.5,COL,{a:.7});
 br(bz([[-76,56],[-150,120],[-160,240],[-90,276],[-60,292],[60,292],[90,276],[160,240],[150,120],[80,58]]),3.8,COL);br(bz([[-40,150],[-50,210],[-40,250],[-30,280]]),1.8,COL);br(bz([[40,150],[50,210],[40,250],[30,280]]),1.8,COL);br(E(160,232,34,34),2.6,COL);
 eye(-30,-34);eye(46,-34);
 /* every worst case, running; then one line: what it will do */
 var C=[[-270,-110],[270,-140],[-280,160],[280,140]];
 for(j=0;j<4;j++){var P0=[],sp=(L===null?0:L*6.2832*2)*(j%2?-1:1);for(i=0;i<=60;i++){var t=i/60,an=t*12.566+sp+j,r=34+52*t,x=C[j][0]+Math.cos(an)*r,y=C[j][1]+Math.sin(an)*r*.8,tx=-420+(j+t)*210,ty=352+14*Math.sin((j+t)*1.5708);P0.push([x+(tx-x)*k,y+(ty-y)*k]);}
  br(P0,2.4,k>.5?W:COL,{a:.9-.1*n,t:k>.5?'even':'mid',sm:2.4});}
 HK.lights7(rm(u,.55,1),[[-360,352],[-240,366],[-120,352],[0,338],[120,352],[240,366],[360,352]],8);HK.ring7(q,0,0,430);
}
pic('worrywart',{nm:'Worrywart',col:COL,code:'S14',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
