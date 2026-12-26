/* S02 Micromanager. One window, one turn: the claws open and the light goes where it goes. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[2],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var ox=40*w(1,.25)*k,oy=-170-180*k+10*w(1)*k,d,i;
 P.a([[-190,214],[-160,110],[160,110],[190,214]],4.2);P.a([[190,214],[120,292],[-120,292],[-190,214]],3);P.a([[-128,190],[-70,140],[70,140],[128,190]],1.5,{a:.6});
 for(d=-1;d<=1;d+=2){P.a([[d*46,136],[d*44,96],[d*54,74],[d*66,50]],2.6);eye(d*68,40-16*k);
  for(i=0;i<3;i++)P.a([[d*(150-i*22),240+i*22],[d*(256-i*10),212+i*40],[d*(292-i*26),262+i*46],[d*(300-i*40),340+i*34]],2.6,{t:'head',sm:i===1?0:4});
  var hx=d*(188+120*k),hy=-90+190*k;
  P.a([[d*172,186],[d*296,170],[d*(372+4*k),70+80*k],[hx,hy]],4.2);P.a([[d*170,214],[d*300,208],[d*400,100+70*k],[hx+d*22,hy+14]],1.5,{a:.5});
  var turn=d*(1.35*k),Q=function(p){return xf(p,hx,hy,turn,1,d<0);};
  br(Q(bz([[0,0],[36,-76],[-6,-190],[-132,-198-4*w(2)*n]])),4,COL,{t:'head'});br(Q(bz([[0,0],[-4,-64],[-52,-112],[-138,-116+4*w(2)*n]])),3.4,COL,{t:'head'});
  br(Q(bz([[10,-8],[62,-96],[20,-216],[-112,-214]])),1.5,COL,{a:.55,t:'head'});}
 var r=66+22*k;glow(ox,oy,210+170*k,W,.14+.2*k);br(E(ox,oy,r,r*(1+.07*n)),3,W,{t:'even'});br(E(ox,oy,r*.62,r*.62),1.5,W,{a:.6});eye(ox,oy);
 HK.rays7(q,ox,oy,r+30,r+150);
}
pic('micromanager',{nm:'Micromanager',col:COL,code:'S02',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
