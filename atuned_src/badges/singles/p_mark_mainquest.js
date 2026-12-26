/* mark mainquest: First main quest. The long road up, walked: the light goes to the top and the flag opens. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SE[4],W=[244,240,232];
function seq(u,k){if(u<=0)return k[0][1];for(var i=1;i<k.length;i++)if(u<=k[i][0]){var a=k[i-1],b=k[i];return a[1]+(b[1]-a[1])*io((u-a[0])/(b[0]-a[0]));}return k[k.length-1][1];}
function pl(p,a,c,o){var q=[p[0]],j,m;for(j=1;j<p.length;j++)for(m=1;m<=16;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/16,p[j-1][1]+(p[j][1]-p[j-1][1])*m/16]);var k={t:'even'},n;for(n in o)k[n]=o[n];br(q,a,c||COL,k);}
var ROAD=[[-200,330],[120,250],[-90,150],[100,50],[-40,-40],[30,-120]];
function art(u,t){var go=seq(u,[[0,0],[.14,-.03],[.56,1.04],[.68,.98],[.76,1]]),q=Math.max(0,Math.min(1,go)),open=seq(u,[[0,0],[.5,0],[.68,1.14],[.79,.94],[.9,1]]),i;
 pl([[-420,330],[-150,-10],[-60,80],[30,-170],[200,70],[270,0],[420,330]],4.6);
 pl([[-420,330],[420,330]],3.4);pl([[-30,-92],[0,-60],[30,-100],[66,-64],[90,-84]],2.6,W,{a:.75,sm:0});
 pl(ROAD,2.4,W,{a:.55,sm:0});
 if(q>.01)br(ROAD,4,W,{q:q});
 var T=HK.track(ROAD),p=T.at(T.L*q);
 var top=-170,h=220,flag=Math.max(0,open),wave=14*Math.sin(u*14)*(1-u)+4*w(1);
 pl([[30,top],[30,top-h]],4.2,W);
 var fw=34+180*flag,fh=56+54*flag;
 br(bz([[30,top-h],[30+fw*.35,top-h-30*flag+wave],[30+fw*.65,top-h+30*flag-wave],[30+fw,top-h+fh*.32]]),4.4,COL,{t:'even'});
 br(bz([[30+fw,top-h+fh*.32],[30+fw*.65,top-h+fh+24*flag-wave],[30+fw*.35,top-h+fh-30*flag+wave],[30,top-h+fh]]),4.4,COL,{t:'even'});
 glow(p.x,p.y,110,W,.45);dot(p.x,p.y,13,W,1,4);
 var z=rm(u,.6,.95);if(z>0){glow(30,top,190,SE[2],.4*z);HK.rays7(z,30,top-h-10,30,100,14);}
 HK.ring7(rm(u,.65,1),0,0,440);
}
pic('mark:mainquest',{nm:'First main quest',col:COL,code:'M41',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
