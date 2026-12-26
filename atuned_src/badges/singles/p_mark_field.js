/* mark field: From the Field. Ground family, step 1. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[4],W=[244,240,232],N=1;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* the field: the doubled loop with one point picked */
 for(d=-1;d<=1;d+=2){S(E(d*190,0,190,300),4,6);S(E(d*95,0,95,170),2.4,0);}S([[0,-390],[0,390]],3,4);
 x=190*2-18*w(1);B(300,-230,58,HK.tint(COL,W,.7));HK.ring7(k,300,-230,100);
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:field',{nm:'From the Field',col:COL,code:'M20',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
