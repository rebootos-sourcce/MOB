/* mark laws: Laws measured. Structure family, step 1. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[3],W=[244,240,232],N=1;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* laws measured: twenty one marks, lit all the way round */
 S(E(0,0,250,250),3,6);for(i=0;i<21;i++){a=i*.29920-1.5708;var q=rm(k,i*.03,i*.03+.35),c=Math.cos(a),n=Math.sin(a);S([[c*290,n*290],[c*(345+45*q),n*(345+45*q)]],2.4,i%3?0:5,COL,.55);if(q>0)br([[c*290,n*290],[c*(290+100*q),n*(290+100*q)]],3.4,W,{t:'even',sm:i%3?0:6});}
 S(E(0,0,130+8*w(1),130+8*w(1)),2,0);B(0,0,66,HK.tint(COL,W,.3+.6*k));
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:laws',{nm:'Laws measured',col:COL,code:'M28',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
