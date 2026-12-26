/* mark turned: First clearing. Structure family, step 1. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[3],W=[244,240,232],N=1;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* nine axes: nine spokes, lit as they are installed */
 for(i=0;i<9;i++){a=i*.69813-1.5708;var on=i<1,c=Math.cos(a),s=Math.sin(a);
  if(on){S([[c*90,s*90],[c*330,s*330]],5,9,HK.tint(COL,W,.15+.35*k));B(c*(370+10*k),s*(370+10*k),44,HK.tint(COL,W,.7));}
  else{S([[c*120,s*120],[c*330,s*330]],2.4,2.6,COL,.55);S(E(c*370,s*370,30,30),2.4,0,COL,.55);}}
 S(E(0,0,70,70),3.4,5);
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:turned',{nm:'First clearing',col:COL,code:'M31',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
