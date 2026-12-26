/* mark released: First release. Ground family, step 1. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[4],W=[244,240,232],N=1;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* addresses: rings of opened places */
 S(E(0,0,120,120),3.6,5);B(0,0,N>1?48:70,HK.tint(COL,W,.3+.6*k));
 if(N>1)for(i=0;i<6;i++){a=i*1.0472-1.5708;x=Math.cos(a)*230;y=Math.sin(a)*230;B(x,y,48);S([[x*.55,y*.55],[x*.72,y*.72]],2.4,0);}
 if(N>2){for(i=0;i<12;i++){a=i*.5236-1.309;S(E(Math.cos(a)*375,Math.sin(a)*375,36,36),3,4.4);}}
 if(N===1)S(E(0,0,250+16*w(1),250+16*w(1)),2,3,COL,.6);
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:released',{nm:'First release',col:COL,code:'M16',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
