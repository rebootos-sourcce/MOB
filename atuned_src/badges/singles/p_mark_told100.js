/* mark told100: One hundred stories. Ground family, step 5. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[4],W=[244,240,232],N=5;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* book: a page lifts from it for each step */
 for(d=-1;d<=1;d+=2){S(bz([[0,230],[d*110,170],[d*270,170],[d*390,230]]),4.2,6);S([[d*390,230],[d*390,320]],3,4);S(bz([[0,320],[d*110,260],[d*270,260],[d*390,320]]),3,5);}
 S([[0,230],[0,320]],3,4);
 if(N===5){for(i=0;i<7;i++){a=-3.1416+.22+i*.4499;var R2=300+90*k+w(1,i/7)*8,c2=HK.tint(SE[i],W,.1),tip=[Math.cos(a)*R2,200+Math.sin(a)*R2*1.45],e=function(d){return [Math.cos(a+d)*R2*.93,200+Math.sin(a+d)*R2*1.35];};var leaf=bz([[0,200],e(-.34),e(-.2),tip]).concat(bz([tip,e(.2),e(.34),[0,200]]).slice(1));HK.fill(leaf,c2,.3);S(leaf,3,4.6,c2);B(tip[0],tip[1],30,HK.tint(SE[i],W,.35));}return;}
 for(i=0;i<N;i++){var f=N===1?0:(i/(N-1)-.5)*2;x=f*(270+40*k);y=-150+Math.abs(f)*150-70*k+w(1,i/5)*7;
  S(bz([[0,200],[x*.1,60],[x*.7,y+150],[x,y]]),3,N>3?4:6,i%2?HK.tint(COL,W,.35):COL);B(x,y,N>3?34:48,HK.tint(COL,W,.3+.6*k));}
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:told100',{nm:'One hundred stories',col:COL,code:'M26',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
