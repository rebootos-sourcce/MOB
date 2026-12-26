/* S01 Negotiator. One window, one turn: the glass stands, the sand runs and the first steps show. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var a=-.6*n+.07*w(1)*n,R=function(p){return xf(p,0,0,a,1);},d;
 for(d=-1;d<=1;d+=2){br(R(bz([[d*180,-290],[d*196,-130],[d*20,-96],[d*20,0],[d*20,96],[d*196,130],[d*180,290]])),3.8,COL);
  br(R(bz([[d*140,-288],[d*150,-150],[d*6,-110],[d*7,0],[d*6,110],[d*150,150],[d*140,288]])),1.5,COL,{a:.55});
  br(R(bz([[-246,d*292],[-90,d*300],[90,d*300],[246,d*292]])),4.4,COL);br(R(bz([[-214,d*326],[-80,d*334],[80,d*334],[214,d*326]])),1.5,COL,{a:.6});}
 var top=1-.75*rm(u,.3,1),run=rm(u,.3,.55);br(R(bz([[-112*top,-118*top-30],[-40,-146*top-28],[40,-146*top-28],[112*top,-118*top-30]])),2.6,W,{a:.9});
 br(R([[0,4],[0,262]]),1.5,W,{q:run});br(R(bz([[-138,286],[-70,286-150*rm(u,.3,1)],[70,286-150*rm(u,.3,1)],[138,286]])),2.6,W,{a:.35+.6*run});
 var e=R([[0,-206]])[0];eye(e[0]+16*n*(1+.3*w(2)),e[1]);
 if(!HK.sm()&&n>.02){P.e(0,0,392,392,2.6,{a:n,t:'head'},-.7,-2.55);P.a([[-364,-160],[-348,-188],[-336,-210],[-326,-222],[-348,-214],[-372,-212],[-394,-216]],2.6,{a:n});}
 HK.lights7(rm(u,.55,1),[[96,404],[152,378],[208,396],[252,352],[302,358],[330,302],[372,292]],6);
 HK.ring7(q,0,0,424);
}
pic('negotiator',{nm:'Negotiator',col:COL,code:'S01',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
