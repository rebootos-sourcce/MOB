/* mark watched: Ten snapshots. Structure family, step 1. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[3],W=[244,240,232],N=1;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* ten snapshots: frames kept one behind another */
 for(i=2;i>=0;i--){var o=(i-1)*(96+24*k),p=[[-220+o,-220-o],[220+o,-220-o],[220+o,220-o],[-220+o,220-o],[-220+o,-220-o]];if(i<2)HK.solid(p,'#0B0F12');S(p,i?3:4.6,i?4.4:7);}
 o=-96-24*k;S(bz([[-330,210],[-240,20],[-160,200],[-90,60]]).concat(bz([[-90,60],[-40,-10],[30,90],[100,150]]).slice(1)),3.6,5,W);B(10-96,-60+96+24*k-130,44,HK.tint(COL,W,.7));
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:watched',{nm:'Ten snapshots',col:COL,code:'M33',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
