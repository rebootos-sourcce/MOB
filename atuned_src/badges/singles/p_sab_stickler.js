/* S10 Stickler. One window, one turn: it leaves the one crooked stone and light grows from it. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[4],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,tap=L===null?0:Math.max(0,Math.sin(L*8*Math.PI))*24*n,hx=110+10*k,hy=-200-110*k+8*w(1)*n+tap,sm=HK.sm(),
  nk=bz([[-40,30],[90,-10],[-80,-160],[hx-36,hy-14]]),th=bz([[20,56],[170,0],[0,-130],[hx-20,hy+30]]);
 br(nk,3.8,COL);br(th,3,COL,{sm:sm?5:undefined});
 /* head clear of the body, a long bill */
 br(bz([[hx-36,hy-14],[hx-20,hy-56],[hx+40,hy-52],[hx+50,hy-10]]),4,COL);br(bz([[hx+50,hy-10],[hx+40,hy+24],[hx,hy+34],[hx-20,hy+30]]),3,COL);
 br(bz([[hx+44,hy-22],[hx+100-30*k,hy+2],[hx+136-20*k,hy+60-50*k],[hx+160-20*k,hy+130-120*k]]),3.6,COL,{t:'head',sm:6});br(bz([[hx-20,hy-44],[hx-80,hy-70],[hx-130,hy-60],[hx-160,hy-30]]),2.6,COL,{t:'head',sm:3});eye(hx+12,hy-20);
 if(sm)HK.fill([[hx-36,hy-14],[hx-10,hy-48],[hx+30,hy-48],[hx+50,hy-10],[hx+20,hy+24],[hx-20,hy+30]],COL);
 var body=bz([[-40,30],[-140,0],[-270,40],[-400,160],[-280,170],[-200,176],[-100,190],[-20,170],[30,140],[40,90],[20,56]]);br(body,4,COL);if(sm)HK.fill(body,COL,.9);
 br(bz([[-80,52],[-180,60],[-260,100],[-360,156]]),1.8,COL,{a:.7,sm:0});br(bz([[-60,96],[-140,100],[-220,128],[-310,162]]),1.8,COL,{a:.6,sm:0});
 br(bz([[-130,180],[-130,230],[-150,260],[-130,330]]),2.8,COL);br(bz([[-60,178],[-40,230],[-60+10*k,260+30*k],[-80+100*k,270+60*k]]),2.8,COL);br([[-130,330],[-92,334]],2.6,COL);
 P.l([[-380,356],[390,356]],2.6,{a:.9});
 for(i=0;i<6;i++){if(i===4)continue;P.e(-250+i*96,332,30,20,2.6,{sm:2.6});}
 br(E(150,326,36,23,0,6.2832,-.6),2.6,W,{sm:3.6});
 var g1=rm(u,.45,.8);if(g1>0){br(bz([[154,300],[140,220],[220,180],[220,100]]),2.6,SE[3],{q:g1});br(bz([[176,210],[220,200],[260,160],[270,130],[220,144],[184,176],[176,210]]),1.8,SE[3],{q:g1});}
 var b=rm(u,.65,1);if(b>0){eye(220,82,b);HK.ring7(b,220,82,52);HK.rays7(b,220,82,68,150,21);}
}
pic('stickler',{nm:'Stickler',col:COL,code:'S10',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
