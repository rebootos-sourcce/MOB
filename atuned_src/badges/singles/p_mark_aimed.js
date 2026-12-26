/* mark aimed: Purpose set. Structure family, step 1. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[3],W=[244,240,232],N=1;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* purpose set: six values and the arrow they make */
 var H6=[];for(i=0;i<=6;i++){a=i*1.0472;H6.push([Math.cos(a)*350,Math.sin(a)*350]);}S(H6,3,4.4);for(i=0;i<6;i++)B(H6[i][0],H6[i][1],38);
 var t2=-260+470*k+8*w(1),ux=.707,uy=-.707;S([[-190*ux,-190*uy],[t2*ux*.75+40,t2*uy*.75-40]],5,8,W);
 x=t2*ux*.75+40;y=t2*uy*.75-40;S([[x-150,y],[x,y],[x,y+150]],5,8,W);
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:aimed',{nm:'Purpose set',col:COL,code:'M30',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
