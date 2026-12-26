/* S24 Manipulator. One window, one turn: the threads drop and one arm reaches straight for what it wants. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[1],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,br_=8*w(2),cy=30+40*k;
 br(bz([[-110,cy+30],[-190,cy-90-br_],[-110,cy-210-br_],[0,cy-210-br_],[110,cy-210-br_],[190,cy-90-br_],[110,cy+30]]),4.2,COL);br(bz([[-110,cy+30],[-50,cy+62],[50,cy+62],[110,cy+30]]),2.6,COL);
 br(bz([[-120,cy-90],[-110,cy-160],[-60,cy-188],[0,cy-188]]),1.5,COL,{a:.6,sm:0});br(bz([[-80,cy-60],[-70,cy-120],[-30,cy-140],[20,cy-140]]),1.5,COL,{a:.5,sm:0});
 eye(-44,cy-30);eye(44,cy-30);
 var tip=[[-330,-50],[-250,170],[-90,250],[90,250],[250,170],[330,-50]];
 tip.forEach(function(p,j){var d=j<3?-1:1,reach=j===5?k:0,s=30*w(2,j/6)*n,x=p[0]+s,y=p[1]+cy*.4-s*.5;
  x+=(280-x)*reach;y+=(-236-y)*reach;var sx=-95+j*38,sy=cy+38+(j===0||j===5?-10:14);
  var c1=[sx+d*70-reach*30,sy+90-reach*190],c2=[x-d*10-reach*80,y+110-reach*30];
  br(bz([[sx,sy],c1,c2,[x,y]]),3.8,COL,{t:'head'});br(bz([[sx+d*16,sy-6],[c1[0]+d*22,c1[1]],[c2[0]+d*14,c2[1]],[x,y]]),1.5,COL,{a:.55,sm:0});
  if(j!==5)br(bz([[x,y],[x-d*50,y+10],[x-d*50,y-56],[x-d*16,y-44]]),1.8,COL,{a:k,sm:0});
  /* strings, and what hangs on them */
  var ox=-375+j*150,oy=-300-((j===2||j===3)?70:0)+16*w(1,j/6),a=n;
  if(a>.02){br([[x,y],[x*.5+ox*.5,(y+oy)*.5+30*k],[ox,oy]],1.5,W,{a:a*.85,sm:j%3===0?0:2.2,t:'even'});br([[ox,oy-24],[ox+18,oy],[ox,oy+24],[ox-18,oy],[ox,oy-24]],2.6,W,{a:a,sm:2.6});}});
 var lx=300,ly=-280;glow(lx,ly,110+90*k,W,.15+.3*k);eye(lx,ly,.4+.6*k);br(E(lx,ly,34,34),1.8,W,{a:.4+.6*k,sm:2.4});
 HK.ring7(q,lx,ly,68);HK.rays7(q,lx,ly,84,150,21);HK.ring7(rm(u,.65,1),0,0,430);
}
pic('manipulator',{nm:'Manipulator',col:COL,code:'S24',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
