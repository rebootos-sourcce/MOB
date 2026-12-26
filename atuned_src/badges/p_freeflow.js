/* freeflow */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Free Flow',COL=[120,214,232],W=[226,248,252];
/* the koi, from above or the side: spine points tail -> nose */
function koi(sp,s,o){o=o||{};var T=track(cr(sp,24)),N=60,top=[],bot=[],i,al=o.a===undefined?1:o.a,q=o.q===undefined?1:o.q,c=o.col||COL;
 function wd(t){return s*62*Math.pow(Math.sin(Math.PI*Math.min(.97,.04+t*.93)),.8)*(.3+.7*Math.min(1,t*1.5));}
 for(i=0;i<=N;i++){var t=i/N,v=T.at(t*T.L),h=wd(t);top.push([v.x+v.ty*h,v.y-v.tx*h]);bot.push([v.x-v.ty*h,v.y+v.tx*h]);}
 var n=T.at(T.L),nose=[n.x+n.tx*s*34,n.y+n.ty*s*34];HK.solid(top.concat([nose],bot.slice().reverse()),'#0A1418');br(top.concat([nose]),8*s,c,{a:al,q:q});br(bot.concat([nose]),6*s,c,{a:al,q:q});
 function at(t,side,out_){var v=T.at(t*T.L),h=wd(t)*side+out_*s;return [v.x+v.ty*h,v.y-v.tx*h];}
 var e=T.at(0),f=function(a,b){return [e.x-e.tx*a*s+e.ty*b*s,e.y-e.ty*a*s-e.tx*b*s];};[-1,1].forEach(function(d){br(bz([f(-6,0),f(50,d*14),f(100,d*60),f(170,d*86)]),5.4*s,W,{a:al,q:q,t:'head'});if(!SM)br(bz([f(-6,0),f(40,d*4),f(80,d*24),f(130,d*30)]),3*s,c,{a:al,q:q,t:'head'});
   br(bz([at(.72,d,0),at(.64,d,60),at(.54,d,86),at(.44,d,84)]),4.4*s,W,{a:al,q:q,t:'head'});if(!SM)br(bz([at(.34,d,0),at(.28,d,34),at(.2,d,44),at(.14,d,40)]),3*s,c,{a:al,q:q,t:'head'});
   br([at(.9,d*.55,0),at(.93,d*.55,0)],6*s,W,{a:al*q});if(!SM)br(bz([at(1,d*.3,22),at(1,d*.8,40),at(.96,d*1.2,44),at(.9,d*1.3,44)]),2.6*s,W,{a:al*q,t:'head'});});
 if(!SM)for(i=0;i<4;i++){var a=.4+i*.11;br(bz([at(a,-.6,0),at(a+.07,-.3,0),at(a+.07,.3,0),at(a,.6,0)]),2.2*s,c,{a:al*.7*q});}}
function fallw(x0,x1,t,q,y0){var n=9;for(var i=0;i<n;i++){var x=x0+(x1-x0)*i/(n-1);S([[x,y0||-470],[x+8,-200],[x-8,100],[x,330]],2.6,COL,{a:.3*q});var k=((t*.9+i*.37)%1),y=-470+k*760;br([[x,y],[x,y+90]],4,W,{a:.6*q*Math.sin(Math.PI*k),t:'mid'});}}
function pool(y,hw,t){wave(-hw,hw,y,10,240,t*2,4,COL,.9);wave(-hw,hw,y+50,8,190,-t*2+1,2.4,COL,.5);}
function splash(x,y,k,n){if(k<=0||k>=1)return;for(var i=0;i<n;i++){var a=-Math.PI*(i+.5)/n,r=60+k*220;br([[x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7+k*k*90],[x+Math.cos(a)*r,y+Math.sin(a)*r+k*k*150]],5,W,{t:'head',a:1-k});}}
var FR=[
 function(p,t,hw){fallw(-200,330,t,rm(p,0,.3));pool(320,hw,t);var u=rm(p,.15,.95),y=300-330*Math.sin(Math.PI*Math.min(u,.8)),x=-260+230*u,d=u<.5?0:(u-.5)*2;koi([[x-110,y+140-d*240],[x-40,y+70-d*90],[x+20,y-20],[x+70,y-90+d*120]],.95,{});splash(x-60,320,rm(p,.15,.55),7);},
 function(p,t,hw){fallw(-200,330,t,1);pool(350,hw,t);var u=rm(p,.1,.8),y=220-420*Math.sin(u*Math.PI*.55);koi([[-150,y+240],[-90,y+150],[-40,y+50],[20,y-50]],1.05,{});splash(-120,350,rm(p,.1,.5),9);splash(60,y-40,rm(p,.6,1),11);},
 function(p,t,hw){[1,2,3,4].forEach(function(n){var k=rm(p,n*.1,n*.1+.5),r=(120+n*80)*(1+.03*Math.sin(t*2-n));br(E(0,0,r,r*.62),3.4-n*.4,COL,{q:k,a:.8-n*.13,t:'even'});});var b=Math.sin(t*1.2)*10;koi([[-190,30-b],[-70,-10+b],[40,0],[140,0]],1.15,{q:rm(p,0,.4)});},
 function(p,t,hw){var u=io(rm(p,.1,.9)),a=-u*2.3;[-1,0,1].forEach(function(i){C([[-hw,-240+i*60],[-200,-200+i*80],[100,-40+i*110],[200,220+i*40],[hw*.6,360+i*30]],3,COL,{a:.5,q:rm(p,0,.45)});});
   var sp=[[-230,-70],[-90,-150],[60,-90],[110,70]];koi(xf(sp,0,0,(1-u)*-2.2,1),1.1,{});},
 function(p,t,hw){var u=io(rm(p,.1,.85)),x=-200+260*u,y=-200+330*u;for(var i=0;i<7;i++){var k=rm(p,.2,.6);S([[x-420+i*30,y-430+i*94],[x-320+i*30,y-350+i*94],[x-260+i*30,y-300+i*94],[x-190+i*30,y-250+i*94]],2.4,i%2?W:COL,{a:.6*k,t:'mid'});}koi([[x-150,y-190],[x-90,y-70],[x-10,y+10],[x+100,y+60]],1.05,{});pool(360,hw,t);splash(x+130,360,rm(p,.75,1),9);}
];
FR.crop=[[1.5,-130,20],[1.4,-60,0],[1.35,0,0],[1.35,-10,-50],[1.4,0,30]];
/* the koi of the finished picture, seen from above: T is the river, a..b its length along it */
function koiTop(T,a,b,o){var i,N=50,top=[],bot=[],al=o.a;
 function at(t,side){var v=T.at((a+(b-a)*t)*T.L),bend=Math.sin((t-.5)*4.4+o.swim)*13*(1-t*.7),h=40*Math.pow(Math.sin(Math.PI*Math.min(.86,.06+t*.86)),.7)*(.16+.84*Math.pow(t,.75));return {x:v.x+v.ty*(h*side+bend),y:v.y-v.tx*(h*side+bend),tx:v.tx,ty:v.ty};}
 for(i=0;i<=N;i++){var p=at(i/N,1),q=at(i/N,-1);top.push([p.x,p.y]);bot.push([q.x,q.y]);}
 var f=function(p,u_,s){return [p.x+p.tx*u_+p.ty*s,p.y+p.ty*u_-p.tx*s];},h1=at(1,1),h0=at(1,0),h2=at(1,-1),e=at(0,0);
 /* a blunt, round head */
 var head=bz([[h1.x,h1.y],f(h1,22,-2),f(h0,30,13),f(h0,30,0)]).concat(bz([f(h0,30,0),f(h0,30,-13),f(h2,22,2),[h2.x,h2.y]])),shape=top.concat(head,bot.slice().reverse());
 HK.solid(shape,'#0E2229');
 /* the koi's patches */
 [[.82,.1,20,15,ORG],[.55,-.25,24,14,RED],[.3,.15,16,9,ORG]].forEach(function(s){var c=at(s[0],s[1]),an=Math.atan2(c.ty,c.tx),P=E(c.x,c.y,s[2],s[3],0,TAU,an);HK.solid(P,'rgba('+s[4].join(',')+','+(.85*al)+')');});
 br(top,7,W,{a:al,t:'even'});br(bot,7,W,{a:al,t:'even'});br(head,7,W,{a:al,t:'even'});
 [-1,1].forEach(function(d){/* flowing forked tail */
  br(bz([f(e,6,d*6),f(e,-30,d*8),f(e,-52,d*52),f(e,-108,d*50)]),5.4,W,{a:al,t:'even'});br(bz([f(e,-108,d*50),f(e,-78,d*34),f(e,-64,d*8),f(e,-46,0)]),4.4,W,{a:al,t:'even'});br(bz([f(e,0,d*2),f(e,-34,d*10),f(e,-56,d*30),f(e,-84,d*40)]),2,COL,{a:al});
  /* two round side fins, the same size */
  var r=at(.74,d),r2=at(.6,d);br(bz([[r.x,r.y],f(r,4,d*38),f(r,-26,d*52),f(r,-48,d*40)]).concat(bz([f(r,-48,d*40),f(r,-56,d*24),f(r2,-4,d*12),[r2.x,r2.y]])),4.4,COL,{a:al,t:'even'});
  br(bz([f(h0,28,d*9),f(h0,44,d*14),f(h0,52,d*26),f(h0,48,d*38)]),2.8,W,{a:al,t:'head'});});
 var ey=at(.95,.5);dot(ey.x,ey.y,7,W,al,4);}
/* the turn: from above, the line it swam is the whole river, all the way to the sea */
function river(){return this.T||(this.T=track(cr([[-60,210],[190,170],[380,330],[330,560],[520,690],[760,600],[800,360],[930,190],[1150,220],[1240,420],[1190,620],[1380,720],[1600,620],[1650,420],[1820,330],[2010,390]],16)));}
function FIN(u,t){var i,q=io(rm(u,0,.6)),col=rm(u,.35,.9),sea=io(rm(u,.5,.95)),L=HK.O.loop,T=river.call(river),N=150,ph=HK.ph();
 function side(off,wob){var p=[],j;for(j=0;j<=N;j++){var s=j/N,v=T.at(s*T.L),w=off*(.5+1.1*s);p.push([v.x+v.ty*w+Math.sin(j*.21+i)*wob,v.y-v.tx*w+Math.cos(j*.17+i)*wob]);}return p;}
 glow(1200,420,1000,COL,.12+.02*HK.w(1));
 br(side(-72,0),7,COL,{q:q,t:'even'});br(side(72,0),7,COL,{q:q,t:'even'});
 for(i=0;i<7;i++)br(side(-48+i*16,4),2.6,mix(COL,SEATS[i],col),{q:q,a:.75,t:'even'});
 /* light going down the river */
 for(i=0;i<20;i++){var s=((i/20)+(L===null?t*.02:L*5/20))%1;if(s>q)continue;var v=T.at(s*T.L),o=((i%5)-2)*22*(.5+s);br([[v.x+v.ty*o,v.y-v.tx*o],[v.x+v.ty*o+v.tx*34,v.y-v.tx*o+v.ty*34]],4,W,{a:.8*Math.sin(Math.PI*s)*col});}
 /* the sea */
 for(i=0;i<9;i++){var x=2040+i*44,p=[],y;for(y=-20;y<=860;y+=22)p.push([x+Math.sin(y/(90+i*9)+ph+i*1.3)*(16+i*2)-Math.pow((y-400)/440,2)*(110-i*10),y]);br(p,i?3:6,mix(COL,SEATS[i%7],col*.8),{a:sea*(1-i*.085),t:'mid'});}
 /* banks: grasses and stones */
 [[150,500],[570,240],[620,80],[1010,520],[1050,720],[1420,200],[1480,330],[1790,640],[200,760],[900,760]].forEach(function(v,j){var k=rm(u,.45+j*.03,.75+j*.03);for(var m=-2;m<=2;m++)S([[v[0],v[1]],[v[0]+m*8,v[1]-30],[v[0]+m*22,v[1]-54],[v[0]+m*36+HK.w(1,j/10)*7,v[1]-66]],2.4,COL,{a:.55*k,q:k,t:'head'});});
 /* the koi, one bend ahead, swimming in place */
 var at=.54,a0=rm(u,.25,.6);if(a0>0)koiTop(T,at-.05,at+.036,{a:a0,swim:L===null?0:Math.sin(TAU*L*2)*.8});
}

pic('freeflow',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
