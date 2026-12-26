/* mark back: Came back. Practice family, step 1. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[0],W=[244,240,232],N=1;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* came back: the road leaves and returns */
 S(bz([[-300,130],[-300,-420],[370,-390],[330,40]]).concat(bz([[330,40],[300,300],[60,300],[-130,230]]).slice(1)),5,8);
 S([[-30,140],[-150,226],[-52,345]],5,8,W);B(-300,130+10*w(1),52,HK.tint(COL,W,.3+.6*k));
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:back',{nm:'Came back',col:COL,code:'M15',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
