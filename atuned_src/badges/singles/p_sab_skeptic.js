/* S17 Skeptic. One window, one turn: it stops prodding and touches the light with its nose. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[5],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var tail=40*w(1),pk=L===null?0:Math.max(0,Math.sin(L*6*Math.PI))*30*n,hx=-90+70*k,hy=-130+46*k,i;
 br(bz([[hx-86,hy],[hx-100,hy-70],[hx-100,hy-120],[hx-92,hy-170],[hx-60,hy-140],[hx-36,hy-110],[hx-20,hy-92],[hx+10,hy-96],[hx+30,hy-92],[hx+52,hy-120],[hx+76,hy-148],[hx+100,hy-166],[hx+104,hy-120],[hx+100,hy-70],[hx+90,hy-20]]),3.8,COL);
 br(bz([[hx+90,hy-20],[hx+110,hy+50],[hx+20,hy+90],[hx-30,hy+70],[hx-70,hy+56],[hx-90,hy+40],[hx-86,hy]]),3.8,COL);
 br(bz([[hx-40,hy+74],[-200,60],[-260,220],[-200,320],[-160,350],[-60,344],[20,344]]),4,COL);br(bz([[hx+40,hy+78],[10,50],[10,120],[20,200],[28,260],[20,320],[34,344]]),3,COL);br(bz([[-200,320],[-200,170],[-80,150],[-60,230],[-50,290],[-90,326],[-120,340]]),2.6,COL);
 br(bz([[-200,326],[-340,330],[-390,220+tail],[-340,130+tail],[-310,90+tail],[-280,120+tail],[-292,150+tail]]),4,COL,{t:'head'});
 /* one paw, testing what it was offered */
 var px=170-pk+60*k,py=70+150*k+pk*.3;br(bz([[24,40],[60,80],[100,90-pk*.4],[px,py]]),3.6,COL);br(bz([[18,110],[60,140],[110,124],[px,py+16]]),2.6,COL);br(E(px,py+8,18,14),2.6,COL);
 for(i=-1;i<=1;i+=2){br([[hx+i*22,hy+26],[hx+i*120,hy+12+i*4]],1.5,COL,{a:.6,sm:0});br([[hx+i*24,hy+38],[hx+i*112,hy+48]],1.5,COL,{a:.6,sm:0});}
 /* narrowed: two points, one behind a level line */
 eye(hx-30,hy-10,.8+.2*k);eye(hx+42,hy-10,.8+.2*k);br([[hx-56,hy-30+10*k],[hx-6,hy-24]],2.6,COL,{a:n});br([[hx+18,hy-24],[hx+68,hy-30+10*k]],2.6,COL,{a:n});
 var sx=260-176*k+pk*.5,sy=40-30*k+8*w(2);var rr=30+8*k;glow(sx,sy,120+80*k,W,.25+.2*k);br([[sx,sy-rr*2],[sx+rr*.3,sy-rr*.3],[sx+rr*2,sy],[sx+rr*.3,sy+rr*.3],[sx,sy+rr*2],[sx-rr*.3,sy+rr*.3],[sx-rr*2,sy],[sx-rr*.3,sy-rr*.3],[sx,sy-rr*2]],2.6,W,{sm:3.4});eye(sx,sy);
 P.a([[-400,358],[-130,348],[130,348],[400,358]],2.6,{a:.8});HK.ring7(q,sx,sy,96);HK.rays7(q,sx,sy,114,190,21);
}
pic('skeptic',{nm:'Skeptic',col:COL,code:'S17',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
