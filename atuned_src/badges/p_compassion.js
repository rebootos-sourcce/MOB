/* Compassion */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
/* the whales: two long lines, almost calligraphy */
var FLUKE=1;
var CALF=mix(GRN,WHITE,.55);
var PROF=[[0,.36],[.04,.62],[.12,.84],[.28,1],[.48,.9],[.68,.56],[.84,.24],[.94,.1],[1,.07]];
/* poses are written snout to tail; b = the side the belly is on */
function whale(sp,W,o){o=o||{};var col=o.col||GRN,b=o.b||1,T=o.T||track(cr(sp.slice().reverse(),30)),s0=o.s0||0,len=o.len||T.L,N=90,i,back_=[],belly=[],q=o.q===undefined?1:o.q,al=o.a===undefined?1:o.a,ws=o.w||1,time=o.time||0,amp=o.wave||0;
 function wd(t){var j=1;while(j<PROF.length-1&&PROF[j][0]<t)j++;var a=PROF[j-1],c=PROF[j];return W*(a[1]+(c[1]-a[1])*cl((t-a[0])/(c[0]-a[0])));}
 function fr(t){var v=T.at(s0+(1-t)*len),tx=-v.tx,ty=-v.ty,nx=-ty*b,ny=tx*b,off=amp*Math.sin(t*5.5-time*3.2)*t*t;return {x:v.x+nx*off,y:v.y+ny*off,tx:tx,ty:ty,nx:nx,ny:ny};}
 function pt(t,v){var f=fr(t),h=wd(t)/2*v;return [f.x+f.nx*h,f.y+f.ny*h];}
 for(i=0;i<=N;i++){var t=i/N;back_.push(pt(t,-1));belly.push(pt(t,1));}
 var e=fr(1),k=W/200,F=function(a,n){return [e.x+e.tx*a*k+e.nx*n*k,e.y+e.ty*a*k+e.ny*n*k];};
 var fl1=bz([back_[N],F(24,-24),F(44,-76),F(108,-106),F(86,-64),F(82,-30),F(52,0)]),fl2=bz([belly[N],F(24,24),F(44,76),F(108,106),F(86,64),F(82,30),F(52,0)]);
 /* a round head: one curve joins the two lines */
 var h0=fr(0),cap=bz([belly[0],[belly[0][0]-h0.tx*W*.13,belly[0][1]-h0.ty*W*.13],[back_[0][0]-h0.tx*W*.13,back_[0][1]-h0.ty*W*.13],back_[0]]);
 br(cap.concat(back_.slice(1),o.nofluke?[]:fl1),(o.bw||9)*ws,col,{q:q,a:al,t:'mid'});br(belly.concat(o.nofluke?[]:fl2),(o.bw||9)*.55*ws,col,{q:q,a:al});
 /* flipper and mouth: one stroke each */
 var r=pt(.28,.5),f=fr(.28),fa=o.fin===undefined?.62:o.fin,dx=f.tx*Math.cos(fa)+f.nx*Math.sin(fa),dy=f.ty*Math.cos(fa)+f.ny*Math.sin(fa),L_=(o.fl||190)*k;
 var Q=function(u,v){return [r[0]+dx*u*L_-dy*b*v*L_,r[1]+dy*u*L_+dx*b*v*L_];};
 if(L_>0)br(bz([Q(0,0),Q(.3,-.16),Q(.72,-.13),Q(1,.02),Q(.72,.07),Q(.4,.06),Q(.14,.1)]),4.6*ws,col,{q:rm(q,.5,1),a:al});
 br(bz([pt(.012,.1),pt(.07,-.04),pt(.13,.08),pt(.19,.52)]),3.4*ws,col,{q:rm(q,.3,.7),a:al,t:'head'});
 if(!SM&&!o.plain)br([pt(.07,.66),pt(.16,.7),pt(.26,.72),pt(.36,.68)],1.8*ws,col,{q:rm(q,.6,1),a:.6*al});
 var E=pt(.165,-.02);if(o.eye!=='none'){if(o.eye==='shut')br(bz([pt(.145,0),pt(.16,.13),pt(.175,.13),pt(.19,0)]),2.8*ws,col,{a:al});else dot(E[0],E[1],6*ws*Math.min(1,.4+W/300),col,al*rm(q,.6,1),5);}
 return {pt:pt};}
function sline(p,w,col,o){br(bz(p),w,col,o);}
function surf(y,x0,x1,col,w,a,t,amp){var p=[],x;for(x=x0;x<=x1;x+=(x1-x0)/70)p.push([x,y+Math.sin(x*.011+(t||0)*1.4)*(amp===undefined?9:amp)]);br(p,w,col,{a:a});}
function calfFall(p,t){var y=-150+200*io(p);return [[14+Math.sin(t*1.7)*5,y+262],[-34,y+160],[-60,y+40],[-30,y-80],[48,y-166]];}
var WHALE={key:'whale',name:'Compassion',col:GRN,caps:['The small one falls.','The big one hears it.','It dives below.','It rises under the weight.','Both break the surface.'],frames:[
 function(p,t,hw){p=p===undefined?1:p;t=t||0;hw=hw||500;surf(-318,-hw-20,hw+20,GRN,2.6,.6,t);
   whale(calfFall(p,t),SM?200:150,{col:GRN,b:-1,eye:'shut',fin:-.5,fl:150,q:rm(p,0,.45),time:t,wave:14,bw:8});
   var y=-150+200*io(p);[[50,-204,6],[24,-254,4.5],[56,-300,3.5]].forEach(function(q,i){dot(q[0]+Math.sin(t*3+i)*5,y+q[1]+40-((t*26+i*31)%40),q[2],GRN,rm(p,.3,.7)*.8,3);});},
 function(p,t,hw){p=p===undefined?1:p;t=t||0;hw=hw||500;var kx=hw/520;
   var H=rm(p,0,.45);sline([[-520*kx,-60],[-360,-300],[40,-290],[520*kx,-130]],10,GRN,{q:H});sline([[-520*kx,30],[-300,240],[60,300],[520*kx,200]],7,GRN,{q:H});
   sline([[-540*kx,4],[-360,-40],[-220,-10],[-130,40]],4.6,GRN,{q:rm(p,.1,.5),t:'head'});if(!SM){sline([[-430,150],[-220,230],[40,236],[260,200]],2.2,GRN,{a:.6,q:rm(p,.2,.6)});}
   var op=back(rm(p,.45,.7)),ex=60,ey=-18;
   sline([[ex-170,ey+4],[ex-80,ey-130*op],[ex+90,ey-130*op],[ex+180,ey-6]],8,GRN,{q:rm(p,.25,.6)});sline([[ex-150,ey+20],[ex-60,ey+110*op],[ex+80,ey+104*op],[ex+166,ey+12]],4.6,GRN,{q:rm(p,.3,.65)});
   br(circ(ex,ey,SM?92:78,-.3,TAU-.9),4,GRN,{q:rm(p,.55,.8)});glow(ex,ey,150,GRN,.35*rm(p,.6,.9));
   var g=HK.g();g.save();g.globalAlpha*=rm(p,.7,.95);g.save();g.translate(ex+6,ey+6);g.scale(.24,.24);var w0=HK.O.WK,l0=HK.O.L;HK.O.WK*=.62;HK.O.L*=.24;whale([[4,205],[-26,130],[-42,40],[-20,-50],[30,-110]],130,{col:CALF,b:-1,eye:'shut',fin:-.5,fl:150,plain:true,bw:8});HK.O.WK=w0;HK.O.L=l0;g.restore();g.restore();
   [150,230,320].forEach(function(r,i){var k=rm(p,.05+i*.08,.45+i*.08);br(circ(-430-(hw-500)*.35,370,r*(1+(hw-500)/1600)+(1-k)*60,-1.35,-.22),3.6-i*.7,GRN,{a:k*(.95-i*.2)});});},
 function(p,t,hw){p=p===undefined?1:p;t=t||0;hw=hw||500;if(hw>600){surf(-430,-hw,hw,GRN,2.2,.5,t);[-1,1].forEach(function(d){[0,1,2].forEach(function(i){var x=d*(640+i*190);br([[x,-300+i*60],[x-d*30,-60+i*40],[x-d*10,210+i*20]],1.6,GRN,{a:.18});});});}
   whale([[-170,-190],[-90,-240],[10,-256],[100,-236],[175,-192]],SM?112:92,{col:GRN,b:-1,eye:'shut',fin:.8,fl:150,time:t,wave:10,bw:7});
   var path=track(cr([[760,-520],[470,-380],[330,-150],[220,70],[40,200],[-160,290],[-320,340]],30)),len=690,s=path.L-len-(1-io(p))*520;
   whale(null,185,{T:path,s0:s+cl(520-len,0,0),len:len,b:-1,fin:.55,time:t,wave:16,q:1,a:rm(p,0,.15)});},
 function(p,t,hw){p=p===undefined?1:p;t=t||0;hw=hw||500;var rise=(1-io(p))*240+Math.sin(t*1.6)*5;surf(-384,-hw-20,hw+20,GRN,2.6,.55,t);
   whale([[-30,6+rise],[0,130+rise],[60,290+rise],[170,450+rise],[330,590+rise]],290,{b:1,fin:.3,fl:125,time:t,wave:18});
   whale([[-270,-160+rise*.9],[-140,-196+rise*.9],[0,-196+rise*.9],[120,-166+rise*.9],[240,-120+rise*.9]],SM?170:140,{col:GRN,b:1,fin:.9,fl:120,time:t,wave:8,bw:8});
   [[-300,0,210],[-230,190,230],[330,-30,200],[400,150,150]].forEach(function(q){sline([[q[0],q[1]+rise],[q[0]+4,q[1]+60+rise],[q[0]-4,q[1]+120+rise],[q[0],q[1]+q[2]+rise]],2.4,GRN,{a:.6*p});});},
 function(p,t,hw){p=p===undefined?1:p;t=t||0;hw=hw||500;var y=180,u=io(p);
   var g=HK.g();g.save();g.beginPath();g.rect(-hw,-900,hw*2,900+y);g.clip();
   var dy=(1-back(u))*420;whale([[40,-300+dy],[170,-190+dy],[230,-20+dy],[220,150+dy],[180,300+dy]],180,{b:1,fin:.8,fl:170,time:t,wave:6});
   whale([[-250,-130+dy*1.1],[-150,-60+dy*1.1],[-110,60+dy*1.1],[-125,180+dy*1.1],[-170,300+dy*1.1]],SM?135:112,{col:GRN,b:1,fin:.8,fl:170,time:t,wave:6,bw:8});g.restore();
   surf(y,-hw-20,hw+20,GRN,5,1,t);surf(y+74,-hw*.86,hw*.86,GRN,2.2,.45,t+1);surf(y+138,-hw*.64,hw*.64,GRN,1.6,.28,t+2);
   var s=rm(p,.55,.9);[[40,-300,110],[-250,-130,66]].forEach(function(q){[-1,1].forEach(function(d){sline([[q[0],q[1]-8],[q[0]+d*6,q[1]-q[2]*.8*s],[q[0]+d*q[2]*.4*s,q[1]-q[2]*s],[q[0]+d*q[2]*.62*s,q[1]-q[2]*.5*s]],2.8,GRN,{t:'head',q:s});});});
   [[-330,120],[-60,130],[330,110],[90,120],[380,150],[-200,140]].forEach(function(q,i){dot(q[0],q[1]-30*s*rnd(i),4,GRN,s*.8,3);});}
],
/* the turn: they swim up from below and their backs make one heart; the light catches and the sea beats */
heart:function(){if(this._h)return this._h;var cx=1200,cy=368;function H(t){return [cx+Math.pow(Math.sin(t),3)*16*30,cy-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*19];}
 return this._h=[-1,1].map(function(sg){var i,arc=[];for(i=0;i<=200;i++){var t=Math.PI-.05-(Math.PI-.05-.34)*i/200;arc.push(H(sg*t));}
   /* they cross on the way up: each rises from under the other side, with no corner in its path */
   var h0=arc[0],tx=arc[6][0]-h0[0],ty=arc[6][1]-h0[1],m=Math.hypot(tx,ty),pre=bz([[cx-sg*330,1420],[cx-sg*330,1080],[h0[0]-tx/m*330,h0[1]-ty/m*330],h0],80);
   var T=track(pre.concat(arc.slice(1))),La=track(arc).L;return {T:T,len:La,pre:T.L-La};});},
final:function(t,sw,lt,beats){t=t||0;sw=sw===undefined?1:sw;lt=lt===undefined?1:lt;var cx=1200,cy=368,i,P=this.heart();
  function echo(s){var p=[];for(var a=0;a<=TAU+.01;a+=.05)p.push([cx+Math.pow(Math.sin(a),3)*16*30*s,cy+20-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*19*s-20*s]);return p;}
  /* the other colours arrive, as light only */
  var beat=lt<1?out(lt):1,L=HK.O.loop,g=HK.g();
  if(L!==null){/* resting: the rings of water travel outward, one place each loop, and fade */
   var SC=[1.07,1.3,1.56,1.86,2.2,2.58,3.0,3.46,3.95],CO=[GRN,GRN,BLU,IND,VIO,RED,ORG,YEL,YEL],AA=[0,.62,.56,.5,.45,.4,.34,.29,0];
   for(var n=0;n<8;n++){var m=n+L,a0=Math.floor(m),f=m-a0,sc=SC[a0]+(SC[a0+1]-SC[a0])*f;br(echo(sc),2.6-m*.18,mix(CO[a0],CO[a0+1],f),{t:'even',a:AA[a0]+(AA[a0+1]-AA[a0])*f});}}
  else
  [[1.3,GRN],[1.56,BLU],[1.86,IND],[2.2,VIO],[2.58,RED],[3.0,ORG],[3.46,YEL]].forEach(function(q,k){var v=cl(beat*1.7-k*.1);if(v>0)br(echo(1+(q[0]-1)*v),2.6-k*.2,q[1],{t:'even',a:(.62-k*.055)*v});});
  (beats||[]).forEach(function(v){if(v>0&&v<1){br(echo(1+1.5*out(v)),7*(1-v),GRN,{t:'even',a:.8*(1-v)});br(echo(1+1.2*out(v)),3*(1-v),mix(YEL,WHITE,.3),{t:'even',a:.7*(1-v)});}});
 surf(742,-30,2430,GRN,2,.28,t,7);surf(790,-30,2430,GRN,1.6,.18,t+2,9);
  glow(cx,cy+30,600,GRN,.14*lt);glow(cx,cy+10,330,mix(YEL,WHITE,.4),.3*lt);
  /* resting: the two breathe together on a slow swell */
  var bs=1+.012*HK.w(2);g.save();g.translate(cx,cy+7*HK.w(1));g.scale(bs,bs);g.translate(-cx,-cy);
  [0,1].forEach(function(n){var sg=n?1:-1;whale(null,n?136:158,{T:P[n].T,len:P[n].len,s0:P[n].pre*sw,col:n?CALF:GRN,b:n?1:-1,fin:.5,fl:n?120:135,time:t,wave:(1-sw)*30,bw:12,plain:true,nofluke:sw>.93});});
  if(sw>.9){var fa=rm(sw,.9,1),bx=cx,by=cy+20+17*19-20-14+20;[-1,1].forEach(function(d){br(bz([[bx,by-6],[bx+d*18,by+22],[bx+d*54,by+22],[bx+d*104,by+62],[bx+d*62,by+56],[bx+d*22,by+68],[bx,by+40]]),7,d<0?GRN:CALF,{a:fa,t:'mid'});});dot(bx,by-6,6,CALF,fa,4);}
  g.restore();
  var k=rm(lt,0,.5),my=cy-22;if(k>0){var warm=HK.w(1,.25),pulse=1+(L===null?.05*Math.sin(t*4.4):.06*HK.w(2));glow(cx,my,230*back(k)*pulse,warm>0?mix(mix(YEL,WHITE,.55),ORG,warm*.55):mix(mix(YEL,WHITE,.55),BLU,-warm*.45),.75*k);dot(cx,my,15*back(k)*pulse,YEL,k,6);dial(cx,my,58,PALE,.6*k,48,(1-out(k))*1.4);dial(cx,my,96,PALE,.22*k,96,-(1-out(k)));
    for(i=0;i<7;i++){var a=-Math.PI/2+(i-3)*.34+Math.PI;br([[cx+Math.cos(a)*118,my+Math.sin(a)*118],[cx+Math.cos(a)*(150+out(k)*(60-Math.abs(i-3)*9)),my+Math.sin(a)*(150+out(k)*(60-Math.abs(i-3)*9))]],3.4,SEAT[i],{a:k});}}
  dust(170,500,1200,430,1200,400,mix(GRN,WHITE,.4),.55,t);
 }};

var me=WHALE;
pic('compassion',{nm:me.name,col:GRN,ghost:1,
 draw:function(v){HK.windows(v,GRN,me.frames);
  HK.sheet(v,GRN,function(q,t){var u=q*8,k=rm(u,0,4.4),sw=.18+.82*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2),lt=rm(u,3.9,6.6);
   me.final(t,sw,lt,[rm(u,4.9,6.5),rm(u,5.3,6.9),rm(u,6.2,7.8),rm(u,6.5,8)]);var f=rm(u,3.9,4.2)*(1-rm(u,4.2,5));if(f>0)glow(1200,346,780,mix(YEL,WHITE,.5),.5*f);});},
 hero:function(){return [-99,-99,0];}});
})();
