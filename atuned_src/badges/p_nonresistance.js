/* nonresistance */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Non Resistance',COL=[170,192,255],W=[234,240,255];
/* the kite: a diamond with a cross spar, nose at local -y */
function kite(x,y,s,a,o){o=o||{};var f=function(p){return xf(p,x,y,a,s);},q=o.q===undefined?1:o.q,al=o.a===undefined?1:o.a;
 var l=f(bz([[0,-190],[-40,-130],[-100,-84],[-140,-50]]).concat(bz([[-140,-50],[-90,20],[-40,100],[0,200]]))),r=f(bz([[0,-190],[40,-130],[100,-84],[140,-50]]).concat(bz([[140,-50],[90,20],[40,100],[0,200]])));
 HK.solid(l.concat(r.slice().reverse()),'#0D1020');br(l,8*s,COL,{a:al,q:q,t:'even'});br(r,8*s,COL,{a:al,q:q,t:'even'});br(f(bz([[0,-186],[0,-60],[0,70],[0,196]])),3.4*s,W,{a:al,q:q});br(f(bz([[-136,-50],[-60,-82],[60,-82],[136,-50]])),3.4*s,W,{a:al,q:q});
 var e=f([[0,-56]])[0];dot(e[0],e[1],11*s,W,al*q,5);return {tail:f([[0,200]])[0],tie:f([[0,-20]])[0]};}
function ribbon(x,y,len,ang,t,o){o=o||{};var p=[],i;for(i=0;i<=40;i++){var s=i/40,w=Math.sin(s*9-t*6)*(34*s)*(o.am===undefined?1:o.am);p.push([x+Math.cos(ang)*len*s-Math.sin(ang)*w,y+Math.sin(ang)*len*s+Math.cos(ang)*w]);}br(p,4,W,{t:'head',q:o.q,a:o.a});
 [.3,.55,.8].forEach(function(k){var v=p[Math.round(k*40)];br([[v[0]-18,v[1]-12],[v[0],v[1]],[v[0]+18,v[1]+12]],4,COL,{a:o.a});br([[v[0]-18,v[1]+12],[v[0],v[1]],[v[0]+18,v[1]-12]],4,COL,{a:o.a});});}
function wind(t,hw,k,n,slant){for(var i=0;i<n;i++){var y=-380+i*760/n,x=-hw+((t*700+i*347)%(2*hw));br([[x,y],[x+130,y+slant*.5],[x+260,y+slant]],2.8,COL,{a:.5*k,t:'head'});}}
function cord(pts,o){C(pts,2.8,W,o);}
var FR=[
 function(p,t,hw){wind(t,hw,rm(p,0,.4),9,60);var j=Math.sin(t*19)*8*rm(p,.4,.7),k=kite(60+j,-70,.85,2.5+Math.sin(t*15)*.04,{q:rm(p,0,.45)});ribbon(k.tail[0],k.tail[1],300,-.9,t,{q:rm(p,.3,.7),am:1.4});cord([k.tie,[-120,180],[-300,430]],{});},
 function(p,t,hw){wind(t,hw,1,12,90);var u=rm(p,.2,.8),k=kite(150,-150,.72,2.2+Math.sin(t*17)*.06,{});ribbon(k.tail[0],k.tail[1],260,-1.1,t,{am:1.5});cord([k.tie,[-60,80],[-190,190]],{});
   /* the hand that will not give line */
   [0,1,2,3].forEach(function(i){S([[-330,170+i*34],[-260,150+i*36],[-200,160+i*36],[-168,196+i*30]],7,i%2?COL:W,{});});S([[-hw,300],[-460,300],[-360,290],[-300,270]],8,COL,{});S([[-300,150],[-250,110],[-190,130],[-170,180]],7,W,{});
   for(var i=0;i<9;i++){var a=i*TAU/9+t*3,r=30+60*((t*2+i*.3)%1);br([[-170+Math.cos(a)*r*.5,192+Math.sin(a)*r*.5],[-170+Math.cos(a)*r,192+Math.sin(a)*r]],4,[255,170,110],{t:'head',a:u});}},
 function(p,t,hw){var u=io(rm(p,.2,.8)),gap=70*u;[-1,0,1].forEach(function(i){C([[-hw,230+i*30],[-260,90+i*22],[-30-gap*.5,0+i*8]],7-Math.abs(i)*2,W,{t:'even'});C([[30+gap*.5,0-i*8],[260,-90-i*22],[hw,-230-i*30]],7-Math.abs(i)*2,COL,{t:'even'});});
   if(u<.95)S([[-40,0],[-14,-4],[14,4],[40,0]],3,W,{a:1-u});[[-1,-1],[-.3,-1],[.5,-1],[1,1],[.2,1],[-.6,1]].forEach(function(d,i){var r=40+120*u;br([[d[0]*40,d[1]*30],[d[0]*r+Math.sin(t*3+i)*12,d[1]*r]],3,i%2?W:COL,{t:'head',a:u*(1-u*.3)});});glow(0,0,240,[255,170,110],.4*(1-u));},
 function(p,t,hw){var u=back(rm(p,.2,.85));wind(t,hw,1-.4*u,9,60-200*u);var k=kite(0,-30-30*u,.95,2.4-2.1*u,{});ribbon(k.tail[0],k.tail[1],300,2.5-1.0*Math.min(1,u),t,{am:1.2-.5*u});cord([k.tie,[-120,200-40*u],[-160,430]],{a:1-u*.7});dial(0,-50,300,COL,.3*rm(p,.6,1),60,(1-u)*2);},
 function(p,t,hw){var u=io(rm(p,.1,.95)),x=-190+330*u,y=250-440*u;C([[-hw,330],[-260,310],[-80,200],[x-60,y+170],[x-20,y+90]],3,COL,{a:.5,t:'head'});[0,1,2].forEach(function(i){C([[-hw,60+i*90],[-200,80+i*80],[80,-20+i*70],[260,-160+i*50],[hw*.7,-380+i*40]],3,COL,{a:.4,q:rm(p,.1+i*.1,.8+i*.1),t:'mid'});});var k=kite(x,y,.82,.55+Math.sin(t*2)*.05,{});ribbon(k.tail[0],k.tail[1],280,2.35,t*.6,{am:.8});}
];
FR.crop=[[1.2,20,-40],[1.2,0,-20],null,[1.45,0,30],[1.45,80,-120]];
/* the turn: the storm was its tail all along, and the kite is what holds the sky still */
function FIN(u,t){var cx=1200,ky=250,i,calm=io(rm(u,.1,.75)),rise=io(rm(u,0,.6)),col=rm(u,.3,.85),ph=HK.ph(),L=HK.O.loop;
 var y=470-(470-ky)*rise;
 glow(cx,y,760,COL,.2+.14*calm+.02*HK.w(1));
 /* seven storm lines. Wild at first; then each is a strand of one tail, flowing out of the kite */
 for(i=0;i<7;i++){var p=[],j,d=i%2?1:-1,n=Math.floor(i/2)+1,end=i===6?0:1;
   for(j=0;j<=140;j++){var s=j/140,wx=-60+2520*s,wy=130+i*100+Math.sin(s*23+i*2.1+t*4)*70+Math.sin(s*51+i)*30;
     var tx,ty;if(i===6){tx=cx+Math.sin(s*7-ph+1)*70*s;ty=y+200+s*470;}else{var reach=1150-n*70;tx=cx+d*(Math.pow(s,.9)*reach);ty=y+200+Math.sin(Math.PI*Math.min(1,s*1.5))*(40+n*46)-s*s*(520-n*150)+Math.sin(s*(7+n)-ph-n*.9)*24*s;}
     p.push([wx+(tx-wx)*calm,wy+(ty-wy)*calm]);}
   br(p,3+3.4*calm,mix(COL,SEATS[i],col),{t:calm>.5?'head':'mid',a:.55+.4*calm,q:rm(u,0,.25)});
   if(calm>.6&&i<6){[.34,.62].forEach(function(at){var v=p[Math.round(at*140)],z=16*rm(calm,.6,1),c=mix(COL,SEATS[i],col);br([[v[0]-z,v[1]-z],[v[0],v[1]],[v[0]+z,v[1]+z]],4,c,{});br([[v[0]-z,v[1]+z],[v[0],v[1]],[v[0]+z,v[1]-z]],4,c,{});});}}
 /* the sky it holds: still rings, and calm water under it */
 [230,300].forEach(function(r,k){br(E(cx,y,r,r,Math.PI*.5+.5,Math.PI*2.5-.5),2-k*.6,COL,{a:(.4-k*.18)*calm,t:'even'});});dial(cx,y,370,COL,.2*calm,120,t*.008);
 for(i=0;i<26;i++){var sx=(i*293)%2400,sy=(i*71)%380;if(Math.abs(sx-cx)<330)continue;dot(sx,sy,2.4,W,rm(u,.65,1)*(.4+.4*Math.abs(Math.sin(i+ph/2))),3);}
 [0,1,2].forEach(function(n){br([[cx-700+n*200,776+n*24],[cx,776+n*24],[cx+700-n*200,776+n*24]],2.4,COL,{a:(.55-n*.14)*calm});});
 var bob=8*HK.w(1),tilt=.035*HK.w(1,.25),k=kite(cx,y+bob,1.05,(1-rise)*2.4+tilt,{});
 cord([k.tie,[cx+26+HK.w(1,.5)*16,600],[cx-4,780]],{a:.55*calm});dot(cx-4,780,7,W,calm,5);}

pic('nonresistance',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
