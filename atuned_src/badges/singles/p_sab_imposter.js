/* S20 Imposter. One window, one turn: the small one fills the shape it thought it was faking. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,s=.4+.6*io(rm(u,.1,.8)),x=40*n+5*w(1)*n,y=40*n+14*w(2),fin=14*w(3);
 var fish=function(cx,cy,sc,wd,col,a){var Q=function(p){return xf(bz(p),cx,cy,0,sc);};
  br(Q([[-250,0],[-160,-170],[110,-190],[220,0]]),wd,col,{a:a,sm:a<.7?2.4:undefined});br(Q([[-250,0],[-160,170],[110,190],[220,0]]),wd,col,{a:a,sm:a<.7?2.4:undefined});
  br(Q([[220,0],[280,-40],[310,-110+fin],[380,-130+fin],[340,-60],[340,60],[380,130+fin],[310,110+fin],[280,40],[220,0]]),wd*.8,col,{a:a,sm:a<.7?2.4:undefined});
  br(Q([[-60,-140],[-20,-230],[70,-240],[120,-190],[80,-160],[90,-140],[110,-130]]),wd*.6,col,{a:a,sm:0});br(Q([[-120,-90],[-60,-40],[-60,40],[-120,90]]),wd*.5,col,{a:a*.8,sm:0});
  br(Q([[-30,30],[20,40],[50,80],[40,110],[0,90],[-10,60],[-30,30]]),wd*.5,col,{a:a,sm:0});};
 /* the big shape it holds out in front of itself, and believes is pretend */
 if(n>.02)for(i=0;i<26;i++){var a0=i/26*6.2832+(L===null?0:L*6.2832/13),a1=a0+.14;br(E(-20,0,330,240,a0,a1),2.6,W,{a:n*.75,sm:i%2?0:2.6,t:'even'});}
 if(n>.02)br(bz([[310,0],[370,-60],[390,-150],[440,-150],[400,-50],[400,50],[440,150],[390,150],[370,60],[310,0]]),1.8,W,{a:n*.6,sm:2.4});
 fish(x-20*k,y,s,3.8+.6*k,COL,1);
 eye(x-20*k-150*s,y-30*s);
 for(i=0;i<3;i++){var f=((i/3)+(L===null?.2:L*2))%1;br(E(-150*n+x-110*k-f*30,y-90-f*200,8+i*4,8+i*4),1.5,W,{a:(1-f)*.7,sm:0});}
 HK.rays7(q,0,0,350,450,35);HK.ring7(rm(u,.6,1),-20,0,420);
}
pic('imposter',{nm:'Imposter',col:COL,code:'S20',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
