/* mark sidequest: First side quest. The turning off the road, and the lantern at the end of it lit. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SE[4],W=[244,240,232];
function seq(u,k){if(u<=0)return k[0][1];for(var i=1;i<k.length;i++)if(u<=k[i][0]){var a=k[i-1],b=k[i];return a[1]+(b[1]-a[1])*io((u-a[0])/(b[0]-a[0]));}return k[k.length-1][1];}
function pl(p,a,c,o){var q=[p[0]],j,m;for(j=1;j<p.length;j++)for(m=1;m<=16;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/16,p[j-1][1]+(p[j][1]-p[j-1][1])*m/16]);var k={t:'even'},n;for(n in o)k[n]=o[n];br(q,a,c||COL,k);}
var WAY=bz([[-130,360],[-130,210],[-110,160],[10,130]]).concat(bz([[10,130],[130,100],[170,60],[170,-20]]));
function art(u,t){var go=seq(u,[[0,0],[.14,-.03],[.52,1.04],[.66,.98],[.74,1]]),q=Math.max(0,Math.min(1,go)),lit=rm(u,.5,.66),sw=seq(u,[[0,0],[.5,0],[.62,.2],[.74,-.12],[.86,.05],[.95,0]]),g=HK.g();
 /* the main road goes on, the side way leaves it */
 pl([[-260,360],[-200,-360]],4.4,COL,{a:.8});pl([[-10,360],[-150,-360]],4.4,COL,{a:.8});
 pl([[-134,300],[-148,200]],2.6,W,{a:.5,sm:0});pl([[-156,60],[-164,-60]],2.6,W,{a:.5,sm:0});pl([[-170,-170],[-174,-260]],2.6,W,{a:.5,sm:0});
 br(WAY,2.6,W,{a:.55,sm:3});if(q>.01)br(WAY,4.2,W,{q:q});
 /* a post with an arm, and the lantern hung from it */
 pl([[300,120],[300,-300]],4.4,COL);pl([[300,-300],[160,-300]],4.4,COL);pl([[240,120],[370,120]],4,COL);
 g.save();g.translate(170,-300);g.rotate(sw);
 pl([[0,0],[0,44]],3,W);pl([[-62,90],[0,44],[62,90],[-62,90]],4,W);
 pl([[-54,90],[-70,190],[-44,244],[44,244],[70,190],[54,90]],4.4,COL);pl([[-44,268],[44,268]],3.4,COL);
 if(lit>0){var f=HK.back(lit);glow(0,170,260,SE[2],.55*lit);br(bz([[0,216],[-46,196],[-26,150],[0,216-108*f]]),4,SE[1]);br(bz([[0,216-108*f],[6,156],[46,190],[0,216]]),4,SE[2]);eye(0,188,lit);}
 else dot(0,200,9,W,.6,3);
 g.restore();
 var T=HK.track(WAY),p=T.at(T.L*q);glow(p.x,p.y,110,W,.45);dot(p.x,p.y,15,W,1,4);
 var z=rm(u,.62,.95);if(z>0)HK.rays7(z,170,-130,110,190,14);
 HK.ring7(rm(u,.65,1),0,0,440);
}
pic('mark:sidequest',{nm:'First side quest',col:COL,code:'M40',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
