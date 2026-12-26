/* S31 Enabler. One window, one turn: it says what it sees once, lowers the trunk, and the stack settles. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[1],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,set=io(rm(u,.2,.75)),dr=io(rm(u,.05,.5)),str=(L===null?0:Math.sin(L*20*Math.PI))*7*(1-dr),wob=18*w(1)*(1-set);
 /* head dome and back */
 br(bz([[-150,-220],[-90,-330],[60,-320],[92,-210]]),4.2,COL);br(bz([[-150,-220],[-280,-240],[-420,-140],[-400,40]]),4,COL);
 br(bz([[-400,40],[-420,90],[-440,130],[-430,170]]),2.6,COL,{t:'head'});
 /* one broad ear, laid over the head */
 var ear=bz([[-92,-236],[-240,-300],[-350,-170],[-300,-40],[-270,40],[-200,110],[-150,70],[-110,40],[-116,-10],[-80,-40],[-50,-90],[-60,-190],[-92,-236]]);HK.solid(ear,'#0B0F12');br(ear,4.4,COL);br(bz([[-106,-206],[-210,-240],[-290,-150],[-260,-50]]),1.8,COL,{a:.7,sm:0});br(bz([[-260,-50],[-236,20],[-190,60],[-160,40]]),1.8,COL,{a:.7,sm:0});
 eye(0,-170+8*w(2));
 /* the trunk: two lines and its rings. braced under the leaning thing, then let down */
 var T=function(a,b){return bz(a.map(function(p,j){return [p[0]+(b[j][0]-p[0])*dr+(j>1?str:0),p[1]+(b[j][1]-p[1])*dr];}));};
 var out=T([[92,-210],[120,-130],[80,-60],[130,-30],[150,-18],[170,-22],[196,-40]],[[92,-210],[140,-90],[90,60],[96,150],[102,230],[150,250],[160,200]]),
     inn=T([[10,-90],[20,-10],[40,50],[120,50],[160,50],[200,30],[214,-4]],[[10,-90],[40,20],[20,90],[34,170],[50,300],[210,310],[196,206]]);
 br(out,4.4,COL);br(inn,4,COL);br([out[out.length-1],inn[inn.length-1]],3,COL);
 for(i=1;i<6;i++){var a=out[Math.round(i*(out.length-1)/6.4)],b=inn[Math.round(i*(inn.length-1)/6.4)];br([[a[0]*.86+b[0]*.14,a[1]*.86+b[1]*.14],[a[0]*.35+b[0]*.65,a[1]*.35+b[1]*.65]],1.6,COL,{a:.75,sm:0});}
 br(bz([[20,-60],[40,10],[80,30],[120,0]]),3.6,W,{t:'head',sm:3.4});
 /* legs and belly */
 br(bz([[10,-90],[0,-20],[-20,40],[-40,110]]),3.4,COL);br(bz([[-40,110],[-50,200],[-40,280],[-48,340]]),3.8,COL);br(bz([[-140,120],[-140,200],[-134,280],[-140,340]]),3.8,COL);br(bz([[-140,120],[-190,90],[-250,100],[-280,130]]),3,COL);br(bz([[-280,130],[-270,210],[-268,280],[-274,340]]),3.8,COL);br(bz([[-400,40],[-390,140],[-376,240],[-380,340]]),3.8,COL);
 br([[-392,340],[-262,340]],3,COL);br([[-154,340],[-36,340]],3,COL);
 for(i=0;i<5;i++){var lean=(i*i*13+wob*i*.3)*(1-set),x=310-lean*.9+(i%2?12:-12)*(1-set),y=306-i*88,rx=90-i*11,ry=38-i*3;
  br(E(x,y,rx,ry,0,6.2832,-.1*i*(1-set)),i%2?2.8:4,COL,{sm:3});br(E(x,y-4,rx*.6,ry*.45,3.5,5.9,-.1*i*(1-set)),1.5,COL,{a:.6});
  var z=rm(u,.5+i*.07,.75+i*.07);if(z>0){glow(x,y,110,SE[i+1],.25*z);dot(x,y,7,HK.tint(SE[i+1],W,.4),z,4);}}
 P.a([[-440,356],[-140,348],[140,348],[430,356]],3,{a:.85});
 var t=rm(u,.75,1);if(t>0){eye(310,-134,t);HK.ring7(t,310,-134,56);HK.rays7(t,310,-134,72,132,21);}HK.ring7(rm(u,.65,1),0,0,436);
}
pic('enabler',{nm:'Enabler',col:COL,code:'S31',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
