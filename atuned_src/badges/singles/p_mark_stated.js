/* mark stated: Blueprint stated. Structure family, step 1. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[3],W=[244,240,232],N=1;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* blueprint stated: four places, one frame */
 var D4=[[0,-360],[360,0],[0,360],[-360,0],[0,-360]];S(D4,3.4,5);S([[-360,0],[360,0]],2,0);S([[0,-360],[0,360]],2,0);
 for(i=0;i<4;i++){a=i*1.5708-1.5708;x=Math.cos(a)*(190+20*(1-k)*w(1,i/4));y=Math.sin(a)*(190+20*(1-k)*w(1,i/4));var p=[[x-62,y-62],[x+62,y-62],[x+62,y+62],[x-62,y+62],[x-62,y-62]];S(p,4,6);if(k>i/4+.2)HK.fill(p,HK.tint(COL,W,.5),.9);}
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:stated',{nm:'Blueprint stated',col:COL,code:'M29',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
