/* mark morning: First morning. Ground family, step 1. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[4],W=[244,240,232],N=1;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* the first morning: the sun half up */
 S([[-420,160],[420,160]],4.4,7);S([[-260,260],[260,260]],2.6,4);var r=170,up=40*(1-k)+6*w(1),p=E(0,160+up*.0,r,r,3.1416,6.2832);
 HK.fill(p,HK.tint(COL,W,.4));S(p,4.4,6);for(i=0;i<7;i++){a=3.1416+(i+.5)*.4488;S([[Math.cos(a)*230,160+Math.sin(a)*230],[Math.cos(a)*(300+80*k),160+Math.sin(a)*(300+80*k)]],3.6,i%2?0:6,SE[i]);}
 if(HK.sm())for(i=0;i<3;i++){a=3.1416+(i+.5)*1.0472;S([[Math.cos(a)*260,160+Math.sin(a)*260],[Math.cos(a)*370,160+Math.sin(a)*370]],4,7,W);}
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:morning',{nm:'First morning',col:COL,code:'M21',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
