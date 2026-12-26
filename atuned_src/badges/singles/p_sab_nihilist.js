/* S27 Nihilist. One window, one turn: it stops digging and something is planted where the hole was. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[6],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,t=.2*n+.012*w(2)*n,dig=(L===null?0:Math.sin(L*16*Math.PI))*n,R=function(a){return xf(bz(a),170,120,t,1);},d;
 /* what holds the meaning up: an arch, one foot undermined */
 for(d=-1;d<=1;d+=2){var x=d*150;br(R([[x-170-36,150],[x-170-36,0],[x-170-36,-100],[x-170-36,-170]]),4,COL);br(R([[x-170+36,150],[x-170+36,0],[x-170+36,-100],[x-170+36,-170]]),2.6,COL);br(R([[x-170-60,-170],[x-170-20,-176],[x-170+20,-176],[x-170+60,-170]]),3.4,COL);br(R([[x-170-60,154],[x-170-20,160],[x-170+20,160],[x-170+60,154]]),3.4,COL);}
 br(R([[-356,-182],[-340,-400],[0,-400],[16,-182]]),4.2,COL);br(R([[-284,-182],[-270,-320],[-70,-320],[-56,-182]]),2.6,COL);
 for(i=1;i<5;i++){var a=3.1416+i*.628;br(R([[-170+Math.cos(a)*116,-182+Math.sin(a)*104],[-170+Math.cos(a)*138,-182+Math.sin(a)*122],[-170+Math.cos(a)*160,-182+Math.sin(a)*142],[-170+Math.cos(a)*180,-182+Math.sin(a)*160]]),1.5,COL,{a:.6});}
 P.a([[-430,286],[-330,276],[-240,288],[-60,286]],3.4);P.a([[-60,286],[-40,370],[90,390],[150,330]],2.6);P.a([[150,330],[240,276],[330,290],[430,282]],3.4);
 /* the mole: under the foot of it */
 var mx=170+40*k,my=250-6*k+dig*8;
 br(bz([[mx-150,my+40],[mx-150,my-70],[mx-20,my-110],[mx+90,my-60]]),3.8,COL);br(bz([[mx+90,my-60],[mx+150,my-30],[mx+170,my+30],[mx+120,my+56]]),3.4,COL);br(bz([[mx+120,my+56],[mx+40,my+90],[mx-110,my+90],[mx-150,my+40]]),3.8,COL);
 br(bz([[mx-150,my+40],[mx-190,my+20],[mx-214,my+4],[mx-236,my+14]]),3,COL);br(E(mx-242,my+16,9,9),2.6,COL);
 for(i=0;i<4;i++)br(bz([[mx-90+i*20,my+50],[mx-130+i*16,my+66],[mx-160+i*18+dig*26*n,my+80+i*4],[mx-176+i*22+dig*30*n,my+112]]),2.6,COL,{t:'head',sm:i%2?0:3});
 br(bz([[mx+30,my+78],[mx+50,my+100],[mx+80,my+100],[mx+96,my+94]]),3,COL);br(bz([[mx-60,my-50],[mx,my-74],[mx+50,my-56],[mx+90,my-24]]),1.5,COL,{a:.7});
 eye(mx-124,my+2);
 for(i=0;i<6&&n>.05;i++){var f=((i/6)+(L===null?.25:L*4))%1;dot(-20-f*170+i*8,330-Math.sin(f*3.14)*(60+i*14),6,W,(1-f)*n,2);}
 var g1=rm(u,.45,.85);if(g1>0){br(bz([[-70,326],[-92,250],[-50,210],[-76,120]]),3.4,SE[3],{q:g1});br(bz([[-72,240],[-130,200],[-180,220],[-186,244],[-140,266],[-96,260],[-72,240]]),2.4,SE[3],{q:g1});br(bz([[-62,200],[-10,156],[40,170],[50,194],[6,220],[-40,220],[-62,200]]),2.4,SE[3],{q:g1});}
 var b=rm(u,.7,1);if(b>0){eye(-76,104,b);HK.ring7(b,-76,104,54);HK.rays7(b,-76,104,70,140,21);}HK.ring7(rm(u,.65,1),0,0,432);
}
pic('nihilist',{nm:'Nihilist',col:COL,code:'S27',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
