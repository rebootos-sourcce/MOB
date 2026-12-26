/* Grounded Fire */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
/* the dragon: a serpent. two long lines, one ridge, a few strokes. */
function hd(x,y,ang,s,o){o=o||{};var f=function(p){return xf(o.under?p.map(function(q){return [q[0],-q[1]];}):p,x,y,ang,s);};
 return {top:f(bz([[-10,-31],[20,-52],[62,-56],[88,-38],[126,-28],[176,-30],[196,-8],[182,6],[120,4],[52,12]])),
  jaw:f(bz([[-10,31],[30,54],[100,50],[166,24+(o.jaw||0)],[140,30+(o.jaw||0)],[90,32+(o.jaw||0)*.5],[52,12]])),
  horn:f(bz([[6,-46],[-24,-92],[-80,-112],[-158,-96]])),horn2:f(bz([[-8,-24],[-40,-44],[-74,-46],[-108,-30]])),
  eye:o.shut?f(bz([[40,-22],[50,-12],[66,-12],[76,-22]])):f(bz([[38,-22],[48,-36],[66,-36],[78,-24]])),pupil:f([[58,-22]])[0],mouth:f([[186,4]])[0],f:f};}
function serpent(sp,prof,head,o){o=o||{};var col=o.col||RED,T=o.T||track(cr(sp,24)),s0=o.s0||0,len=o.len||T.L,N=130,i,top=[],bot=[],rid=[];
 function wd(t){var j=1;while(j<prof.length-1&&prof[j][0]<t)j++;var a=prof[j-1],b=prof[j];return a[1]+(b[1]-a[1])*cl((t-a[0])/(b[0]-a[0]));}
 var ws=o.w||1;
 for(i=0;i<=N;i++){var t=i/N,v=T.at(s0+t*len),h=wd(t)/2,nx=v.ty,ny=-v.tx,off=o.wave?Math.sin(t*11-(o.time||0)*5)*o.wave*(1-t):0,x=v.x+nx*off,y=v.y+ny*off;top.push([x+nx*h,y+ny*h]);bot.push([x-nx*h,y-ny*h]);
  if(t>.14&&t<(o.ridgeEnd||.93)){var r=h+(o.ridge||26)*Math.sin(Math.PI*(t-.14)/.8)*(.66+.34*Math.abs(Math.sin(t*23)));rid.push([x+nx*r,y+ny*r]);}}
 var q=o.q===undefined?1:o.q,H=head,al=o.a===undefined?1:o.a;
 br(top.concat(H?H.top:[]),7.5*ws,col,{q:q,a:al});br(bot.concat(H?H.jaw:[]),4.6*ws,col,{q:q,a:al});
 if(!SM&&rid.length>2)br(rid,2.4*ws,col,{q:q,a:.85*al});
 if(H&&!o.noface){br(H.horn,6*ws,col,{t:'head',q:rm(q,.6,1),a:al});if(!SM&&!o.one)br(H.horn2,3*ws,col,{t:'head',q:rm(q,.7,1),a:al});br(H.eye,3.4*ws,col,{q:rm(q,.8,1),a:al});if(!o.shut)dot(H.pupil[0],H.pupil[1],4.4*ws,col,rm(q,.85,1)*al);}
 return {top:top,bot:bot};}
function stroke(p,w,col,o){br(bz(p),w,col,o);}
function flame(x,y,h,col,o){o=o||{};if(h<=2)return;var l=o.lean||0,w=o.w||4.6;stroke([[x,y],[x-h*.42,y-h*.05],[x-h*.3,y-h*.5],[x+l,y-h]],w,col,o);stroke([[x+l,y-h],[x+h*.1,y-h*.55],[x+h*.42,y-h*.24],[x,y]],w*.7,col,o);stroke([[x,y-h*.06],[x-h*.14,y-h*.14],[x-h*.08,y-h*.3],[x+l*.3,y-h*.45]],w*.55,col,o);}
function mixp(a,b,k){return a.map(function(v,i){return [v[0]+(b[i][0]-v[0])*k,v[1]+(b[i][1]-v[1])*k];});}
var RING={cx:1200,cy:405,R:226};
var DRAGON={key:'dragon',name:'Grounded Fire',col:RED,caps:['A spark in its throat.','It burns its own forest.','It swallows the fire.','The ground takes the heat.','One small steady flame.'],frames:[
 function(p,t,hw){var u=io(rm(p,0,.6)),y=-150+(1-u)*170,H=hd(2,y,-.2+.25*(1-u)+Math.sin(t*2)*.012,1.75,{jaw:12*rm(p,.6,.9)});
   serpent([[-420,620],[-190,360],[-120,150],[-80,-60],[2,y]],[[0,320],[.5,196],[1,108]],H,{ridge:44,ridgeEnd:.96,q:rm(p,0,.45)});
   var s=back(rm(p,.45,.75)),x=-92,yy=92+(1-u)*120,pl=1+.12*Math.sin(t*9)*rm(p,.7,1);if(s>0){glow(x,yy,230*s*pl,RED,.6);dot(x,yy,15*s*pl,RED,1,6);[0,1,2,3].forEach(function(i){var a=i*TAU/4+.5+t*.3,r=(i%2?84:128)*s*pl;stroke([[x+Math.cos(a)*34,yy+Math.sin(a)*34],[x+Math.cos(a)*50,yy+Math.sin(a)*50],[x+Math.cos(a)*r*.7,yy+Math.sin(a)*r*.7],[x+Math.cos(a)*r,yy+Math.sin(a)*r]],3.4,RED);});}},
 function(p,t,hw){stroke([[-hw,230],[-hw*.3,216],[hw*.3,240],[hw,222]],2.6,RED,{a:.7});
   var rec=out(rm(p,.3,.5))*16,H=hd(-170-rec,-20,.12-rec*.004,.68,{jaw:44*rm(p,.2,.35)});serpent([[-440,120],[-380,226],[-290,206],[-250,90],[-196-rec,6],[-170-rec,-20]],[[0,4],[.3,52],[.6,66],[1,42]],H,{ridge:18,w:.8,q:rm(p,0,.25)});
   var m=H.mouth,f=out(rm(p,.3,.6));[[-70,4.4],[10,6],[84,3.6]].forEach(function(q){stroke([[m[0]+10,m[1]+8],[m[0]+110,m[1]+10+q[0]*.2],[m[0]+170,m[1]+q[0]*1.3],[m[0]+270,m[1]+q[0]+Math.sin(t*14+q[0])*6]],q[1],RED,{t:'head',q:f});});
   [[150,230,220],[268,232,300],[378,228,190]].forEach(function(q,i){var x=q[0],y=q[1],h=q[2],g_=rm(p,0,.2);stroke([[x,y],[x-4,y-h*.3],[x+8,y-h*.5],[x,y-h*.62]],3,RED,{t:'head',q:g_});if(!SM){stroke([[x,y-h*.34],[x-20,y-h*.4],[x-34,y-h*.46],[x-42,y-h*.58]],2,RED,{t:'head',q:g_});stroke([[x+4,y-h*.42],[x+24,y-h*.46],[x+34,y-h*.54],[x+38,y-h*.66]],2,RED,{t:'head',q:g_});}
     flame(x,y-h*.6,h*.5*back(rm(p,.45+i*.08,.68+i*.08))*(1+.06*Math.sin(t*11+i*2)),RED,{lean:18+Math.sin(t*6+i)*8,w:3.4});});},
 function(p,t,hw){stroke([[-hw,336],[-hw*.3,318],[hw*.35,340],[hw,326]],2.6,RED,{a:.7});
   var b=io(rm(p,.12,.55)),sp0=[[-430,170],[-300,324],[-90,290],[-70,100],[-90,-60],[-60,-190],[60,-260],[190,-270]],sp1=[[-430,170],[-300,324],[-90,290],[-70,100],[-60,-90],[40,-250],[170,-215],[208,-92]],sp=mixp(sp0,sp1,b),e=sp[7];
   var H=hd(e[0],e[1],-.1+(1.86+.1)*b,1.05,{shut:b>.5,jaw:44*(1-b)-12*b});serpent(sp,[[0,4],[.25,74],[.45,116],[1,66]],H,{ridge:30,shut:b>.5,q:rm(p,0,.2)});
   [[70,-216,15],[-40,-128,12],[-64,-14,10],[-66,94,8],[-76,192,6]].forEach(function(q,i){var k=back(rm(p,.45+i*.09,.6+i*.09));if(k>0)dot(q[0],q[1],q[2]*k*(1+.1*Math.sin(t*8-i*1.3)),RED,1-i*.14,7);});},
 function(p,t,hw){var fall=(1-back(rm(p,0,.35)))*-200;
   [-1,1].forEach(function(d){var x=d*170;stroke([[x-70,-640+fall],[x+40,-300+fall],[x+95,-190+fall],[x+10,-70+fall*.5]],8,RED,{t:'even'});stroke([[x+10,-70+fall*.5],[x-50,10+fall*.3],[x-40,80],[x+6,112]],7,RED);
     [-1,0,1].forEach(function(k){stroke([[x+6,112],[x+30+k*14,100+k*4],[x+58+k*40,110],[x+70+k*44,160]],4.4,RED,{t:'head',q:rm(p,.25,.4)});});});
   stroke([[-520,-290+fall],[-200,-160+fall],[180,-160+fall],[520,-330+fall]],4,RED);stroke([[-hw,166],[-hw*.3,148],[hw*.3,182],[hw,162]],3.4,RED);
   [[130,46],[250,92],[370,142],[520,186]].forEach(function(r,i){var k=rm(p,.35+i*.09,.6+i*.09);if(k>0&&(i<3||hw>600))[-170,170].forEach(function(x){br(circ(x+30,166,r[0]*(.5+.5*out(k)),.22,Math.PI-.22).map(function(q){return [q[0],166+(q[1]-166)*r[1]/r[0]*1.3];}),3.4-i*.7,RED,{a:(.95-i*.2)*k});});});
   dot(-140,166,7,RED,rm(p,.3,.45));dot(200,166,7,RED,rm(p,.3,.45));},
 function(p,t,hw){var br_=Math.sin(t*1.8)*5,H=hd(-90,br_,.06,1.7,{jaw:4});serpent([[-560,470],[-370,260],[-260,40+br_*.5],[-90,br_]],[[0,260],[.55,156],[1,104]],H,{ridge:40,ridgeEnd:.96,q:rm(p,0,.4)});
   var fx=352,fy=96,k=back(rm(p,.45,.75));if(k>0){glow(fx,fy-60,240*k,RED,.45);flame(fx,fy,190*k,RED,{lean:4+Math.sin(t*2.4)*5,w:5});dot(fx,fy-42*k,9*k,RED);dial(fx,fy-70,150,RED,.3*k,48,t*.08);}}
],
/* the turn: it rings itself, sleeps with its head on its own tail, and the forest grows out as light */
path:function(){if(this._p)return this._p;var C=RING,i,a0=.72,a1=TAU+1.2,sp=[],n=120;
 for(i=0;i<=n;i++){var a=a0+(a1-a0)*i/n,k=cl((1.57-a)/.85),m=cl((2.6-a)/1.03),r=C.R+(a<1.57?44+80*k*k:44*io(m));if(a>TAU)r=C.R;sp.push([C.cx+Math.cos(a)*r,C.cy+Math.sin(a)*r]);}
 var h=sp[0],tx=sp[3][0]-h[0],ty=sp[3][1]-h[1],m2=Math.hypot(tx,ty),lead=bz([[2900,250],[2300,900],[h[0]-tx/m2*520,h[1]-ty/m2*520],h],90),T=track(lead.concat(sp.slice(1))),L=track(sp).L;return this._p={T:T,len:L,pre:T.L-L};},
final:function(q,t){var u=q*8.2,cx=1200,cy=420,R=232,i,k,L=HK.O.loop;
  var sw=io(rm(u,0,4.2)),sleep=io(rm(u,3.8,4.6)),wake=rm(u,4.6,5.6),grow=rm(u,4.8,8.2),run=rm(u,4.8,7.6);
  var breath=HK.w(2),g=HK.g();
  glow(cx,cy,760,GRN,.1*grow);
  /* resting: a slow shimmer goes out through the forest, the tips last */
  var front=L===null?-1:R+90+L*1500,shim=L===null?0:Math.min(1,L*6,(1-L)*4);
  var n=132;for(i=0;i<n;i++){var a=i*TAU/n+(rnd(i)-.5)*.03,c=Math.cos(a),s=Math.sin(a),r0=R+84,lim=Math.min(1150/Math.abs(c||1e-6),405/Math.abs(s||1e-6)),len=(Math.max(lim,r0+40)-r0)*(.28+.66*Math.pow(rnd(i+9),.7))*(i%2?1:.62),gq=out(grow*1.7-rnd(i+3)*.7),r1=r0+len*gq;if(gq<=.02)continue;
    var P=function(r,da){return [cx+Math.cos(a+da)*r,cy+Math.sin(a+da)*r];},mid=(rnd(i+5)-.5)*.02;br([P(r0,0),P((r0+r1)/2,mid),P(r1,0)],i%2?2.2:1.5,GRN,{t:'head',a:.5+.45*rnd(i+1)});
    if(front>0&&front>r0&&front<r1+90){var h0=Math.max(r0,front-90),h1=Math.min(r1,front);if(h1>h0+6)br([P(h0,mid*.5),P(h1,mid*.5)],2.6,mix(GRN,WHITE,.6),{a:.7*shim});}
    if(i%2&&gq>.9){var rf=r0+len*.62,dd=(rnd(i+11)>.5?1:-1)*(26/rf),fk=rm(gq,.9,1),lit=front<0?0:Math.max(0,1-Math.abs(front-r1)/120)*shim;br([P(rf,0),P(rf+len*.13,dd*.5),P(rf+len*.2,dd)],1.3,GRN,{t:'head',a:.7*fk});br([P(rf+len*.18,0),P(rf+len*.26,-dd*.4),P(rf+len*.32,-dd*.75)],1.1,GRN,{t:'head',a:.6*fk});dot(P(r1,0)[0],P(r1,0)[1],2.4+1.6*lit,mix(GRN,WHITE,lit*.7),.9*fk,4+3*lit);}}
  [R+84,540,760].forEach(function(r,j){dial(cx,cy,r,GRN,(.3-j*.08)*grow,j?180:96);});
  glow(cx,cy,430,RED,.3*sw+.04*breath);
  /* the body: one ring, head to tail, its snout just over the tail. Asleep it breathes. */
  if(!this._p){var a0=Math.PI*.62,sp=[];for(i=0;i<=90;i++){var a3=a0+i/90*TAU*.925;sp.push([cx+Math.cos(a3)*R,cy+Math.sin(a3)*R]);}
    var h=sp[0],tx=sp[3][0]-h[0],ty=sp[3][1]-h[1],m=Math.hypot(tx,ty),lead=bz([[2900,250],[2300,900],[h[0]-tx/m*520,h[1]-ty/m*520],h],90),T=track(lead.concat(sp.slice(1))),len=track(sp).L;this._p={T:T,len:len,pre:T.L-len};}
  var Q=this._p,s0=Q.pre*sw,e=Q.T.at(s0+Q.len),H=hd(e.x,e.y,Math.atan2(e.ty,e.tx),1.02,{shut:sleep>.5});
  g.save();g.translate(cx,cy);g.scale(1+.011*breath,1+.011*breath);g.translate(-cx,-cy);
  serpent(null,[[0,3],[.18,40],[.5,66],[1,50]],H,{T:Q.T,len:Q.len,s0:s0,one:true,shut:sleep>.5,ridge:20,ridgeEnd:.9,w:1.15,wave:(1-sw)*26,time:t});
  g.restore();
  if(run>0){var b=Math.PI*.5;if(run<1)for(k=0;k<7;k++){var pos=b+run*(TAU+1.4)-k*.2,lo=Math.max(b,pos-.24),hi=Math.min(b+TAU,pos);if(hi>lo)br(circ(cx,cy,R,lo,hi),12,SEATS[k],{a:.95});}
    for(k=0;k<7;k++){var b0=-Math.PI/2+(k-3.5)*TAU/7+.05,left=rm(run,(k+1)/9,(k+3)/9);if(left>0)br(circ(cx,cy,R-62,b0,b0+TAU/7-.1),3.4,SEATS[k],{a:.8*left});}}
  if(wake>0){var fk2=back(wake),lean=5+13*HK.w(1,.1)+3*HK.w(3),hh=138*fk2*(1+.035*HK.w(2,.3));glow(cx,cy,200*fk2,YEL,.45+.06*HK.w(1));flame(cx,cy+62,hh,mix(YEL,ORG,.45),{w:5,lean:lean});dot(cx,cy+62-36*fk2,10*fk2,YEL,1,8);dial(cx,cy,126,YEL,.3*wake,48);}
 }};
var me=DRAGON;
pic('fire',{nm:me.name,col:RED,ghost:1,
 draw:function(v){HK.windows(v,RED,me.frames);HK.sheet(v,RED,function(u,t){me.final(u,t);});},
 hero:function(){return [-99,-99,0];}});
})();
