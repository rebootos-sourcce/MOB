/* ============================================================
   THE INTRO FILM, "O", two rounds past M, 24 December. This is the film itself:
   a picture that is a pure function of time, ported from the approved
   prototype (WebGL2, one lit volume). ui/intro.js owns when it plays, its
   sound, its size on the screen and how it hands the screen back.

   atuIntroFilm(canvas) builds it and returns
     render(t, view, hand)   one frame: t in seconds of the film, view the
                             window onto the 1920x1080 film space, hand the
                             hand off (dial or not, fade, bezel, paper)
     overlay(ctx2d, ...)     the dots going home, the seed circles, the glints
     size(w, h, k)           canvas pixels, and the air's share of them
     quality(n)              0 full, 1 and 2 lighter
     go(t)                   how far SeaQ has travelled into its seat, 0..1
     counts                  what the film draws: rings, ticks, dots
     free()                  give every GL resource back
   ============================================================ */
function atuIntroFilm(cv){
'use strict';
let LS=null;
 const LOGO={"p": [["M 9.5 80 A 42 42 0 1 0 93.5 80 A 42 42 0 1 0 9.5 80", 0.0], ["M 93.5 30 L 93.5 130", 0.0], ["M 24 4 L 24 130", 123.75], ["M 0 38.75 L 56 38.75", 123.75], ["M 9.5 30 L 9.5 80 A 40.5 40.5 0 0 0 90.5 80 L 90.5 30", 189.75], ["M 9.5 130 L 9.5 30", 318.25], ["M 9.5 80 A 40.5 40.5 0 0 1 90.5 80 L 90.5 130", 318.25], ["M 9.5 83 L 102.91 83", 436.75], ["M 93.39 83 A 42 42 0 1 0 82.71 108.1", 436.75], ["M 9.5 80 A 42 42 0 1 0 93.5 80 A 42 42 0 1 0 9.5 80", 548.5], ["M 93.5 0 L 93.5 130", 548.5]], "d": [[214.75, 12.5, 9.5], [264.75, 12.5, 9.5]]};
 const TAU=Math.PI*2,W=1920,H=1080,R=312,F0=1304,D0=6,RS=1.76,BEAT=60/90,tb=b=>b*BEAT,DUR=tb(20),FEND=972,CYEND=455,NAMEY=854,NAMEW=475,HZ=-7.4;
 const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t;
 function bz(x1,y1,x2,y2){return x=>{x=clamp(x);let u=x;for(let k=0;k<8;k++){const m=1-u,f=3*x1*u*m*m+3*x2*u*u*m+u*u*u-x,d=3*x1*m*m+6*(x2-x1)*u*m+3*(1-x2)*u*u;if(Math.abs(d)<1e-6)break;u=clamp(u-f/d)}const m=1-u;return 3*y1*u*m*m+3*y2*u*u*m+u*u*u}}
 const IN=bz(.4,0,1,1),OUT=bz(.22,1,.36,1),IO=bz(.65,0,.35,1),SOFT=bz(.45,0,.25,1),LIN=x=>x,OVS=bz(.34,1.56,.64,1);
 const seg=(t,a,b,e=LIN)=>e(clamp((t-a)/(b-a)));
 const spring=(d,tau=.2,w=15)=>d<=0?0:Math.exp(-d/tau)*Math.sin(d*w);
 const dec=(d,tau)=>d<0?0:Math.exp(-d/tau);
 const bump=(t,a,b)=>Math.sin(Math.PI*seg(t,a,b));
 /* monotone cubic through [x,y] knots */
 function spline(K){const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2/(1/d[i-1]+1/d[i]);
  return x=>{if(x<=K[0][0])return K[0][1];if(x>=K[n-1][0])return K[n-1][1];let i=0;while(x>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(x-K[i][0])/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*m[i]+(-2*u3+3*u2)*K[i+1][1]+(u3-u2)*h*m[i+1]}}
 /* ---------- real data, Root..Crown ---------- */
 const COL=['#D14743','#AA6821','#917401','#00885C','#0281A4','#5773C6','#8C63C2'],ADDR=[16,16,16,15,12,12,21],LAWS=[2,2,4,4,3,3,3];
 const NOTE=[396,445.5,495,594,660,792,891];
 const srgb=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);
 const lin=h=>[1,3,5].map(i=>srgb(parseInt(h.slice(i,i+2),16)/255));
 const ZR=i=>-(.55+(6-i)*.86), RW=i=>R*(i+1.6)/8*(D0-ZR(i))/F0;
 /* strike order Crown..Root; tuning order Root..Crown (beats) */
 const STRIKE=[7.5,7,6.75,6.5,6.25,5.75,5.25];          /* indexed by seat */
 const TUNE=[10,11,12,12.5,13,13.25,13.42];
 const TUNEDUR=.25;
 const TICKS=[];{const gap=1.1;let u=gap/2,units=21+7*gap;LAWS.forEach((n,seat)=>{for(let k=0;k<n;k++){TICKS.push({seat,k,a:(u+.5)/units*TAU-Math.PI/2,t:tb(TUNE[seat])+4/30+k*BEAT/16});u++}u+=gap})}
 /* ---------- L timing: logo out, then SeaQ settles ---------- */
 const LAND=tb(21.5),SEAT=bz(.52,0,.18,1),TOTAL=tb(25.5);
 const logoA=t=>1-seg(t/BEAT,18,19.15,bz(.45,0,.55,1));
 const goK=t=>seg(t,tb(19.3),LAND,SEAT)-.055*bump(t,12.74,12.99);                                   /* travel into the seat */
 const dimK=t=>seg(t,15.55,16.3,bz(.5,0,.5,1));                             /* colour eases down only after the app has arrived */
 const inhK=t=>seg(t,12.75,14.3,bz(.5,0,.7,.7));                            /* SeaQ inhales the sky */
 const charge=t=>seg(t,12.9,14.33,bz(.6,0,.9,.6))*(1-seg(t,14.4,15.1,OUT));
 const barK=t=>138*(1-seg(t,13.75,14.45,bz(.65,0,.35,1)));
 const hazeT=t=>t-clamp(t-9.07,0,.263);                                     /* the held breath: the air stops */
 /* the thread head is the protagonist: it arrives at these seats on these beats; each arrival swells that ring */
 const ARRIVE=[[10,0],[11,1],[12.5,3],[13,5],[13.25,6],[13.5,0]];
 const swell=(i,t)=>{let v=0;for(const[b,s_]of ARRIVE){const d=t-tb(b);if(s_===i&&d>=0&&d<.6)v=Math.max(v,Math.min(1,d/.04)*Math.exp(-d/.17))}return v};
 /* sky marks only (never rings or ticks): pulled along shallow spirals into the dial, outer first */
 let SUCK=false,NOW=0,CC=[960,540],THEAD=null;
 const suck=p=>{if(!SUCK||NOW<12.75)return[p,1];const dx=p.x-CC[0],dy=p.y-CC[1],r=Math.hypot(dx,dy),t0=12.75+.42*(1-clamp(r/1100)),u=seg(NOW,t0,t0+1.0,bz(.55,0,.8,.45));
  if(u<=0)return[p,1];const r2=r*(1-u)+Math.min(r,150)*u,a=Math.atan2(dy,dx)+1.25*u;return[{...p,x:CC[0]+Math.cos(a)*r2,y:CC[1]+Math.sin(a)*r2},1-seg(u,.62,1)]};
 let SCOC=0,XC=0,KX=960,KY=540;
 const SS={proj:p=>({x:p[0],y:p[1],s:162,coc:SCOC,fog:1,d:1})};              /* screen-space marks */
 const prep=t=>Math.sin(Math.PI*seg(t,tb(19),tb(19.75),bz(.45,0,.55,1)));  /* anticipation: a small lift */
 const land=t=>spring(t-LAND+.05,.16,13);                                  /* soft settle */
 /* the music holds its breath at 13.5: the rings step back so the story threads read, then the hit frees them */
 const hush=t=>{const b=t/BEAT,h=.42*seg(b,12.3,13.3,IO)+.24*seg(b,13.4,13.75,IO);return 1-h*(1-seg(t,tb(14)-.02,tb(14)+.07,OUT))};
 /* events the graphics layer answers: [beat, weight, seat or -1], all from the score */
 const EV=[[1,.35,4],[2,.45,5],[4.75,.5,-1],[5.25,.6,6],[5.75,.55,5],[6.25,.6,4],[6.5,.55,3],[6.75,.6,2],[7,.55,1],[7.5,.8,0],[8.5,.55,-1],[9.25,.6,-1],
  [10,1,0],[11,.65,1],[12,.7,2],[12.5,.6,3],[13,.7,4],[13.25,.55,5],[13.42,.55,6],[14,1.5,-1],[15,.55,3],[15.5,.6,6],[16,.45,-1],[17,.65,6],[18,.3,-1]];
 const ripples=t=>{const L=[];for(const[b,w]of EV){const d=t-tb(b);if(d<0||d>1.1||b<4)continue;const u=d/1.1;L.push([36+560*OUT(u),w*Math.pow(1-u,1.6)])}
  const g_=seg(t,tb(13.45),tb(13.98),bz(.55,0,.85,.5));if(g_>0&&t<tb(14))L.push([mix(520,30,g_),.9*Math.sin(Math.PI*Math.min(1,g_*.8+.1))]);   /* the gather: drawn inward before the hit */
  return L.sort((a,b)=>b[1]-a[1]).slice(0,6)};
 /* ---------- one take, no cuts and no tunnel: a gentle push, the soul close by lens, the pull back onto the axis ---------- */
 const kz=spline([[0,7.4],[4,6.5],[5.5,5.8],[7,4.6],[8.4,2.7],[9.6,2.4],[10,2.4],[11,3.2],[12,4.5],[13,5.6],[14,6],[20,6]]);
 const kf=spline([[0,1.55],[4,1.3],[7,1.14],[8.5,1.85],[9.7,1.98],[11,1.3],[12,1.0],[13.2,.79],[14,FEND/F0],[20,FEND/F0]]);
 const koff=spline([[0,.42],[2,.38],[4,.42],[5.5,.68],[7,.66],[8.4,.3],[9.6,.22],[10.6,.46],[11.6,.6],[12.6,.36],[13.4,.1],[14,0],[20,0]]);
 const kaz=spline([[0,-2.7],[4,-2.0],[7,-.6],[9,.2],[11,1.4],[13,2.4],[14,2.7],[20,2.7]]);
 const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 function camera(t){const b=t/BEAT,off=Math.max(0,koff(b)),az=kaz(b);const P=[off*Math.cos(az),off*Math.sin(az),kz(b)];
  let F=F0*kf(b);F*=1-.016*spring(t-tb(14),.2,14)-.012*spring(t-tb(10),.2,13);F*=1+.028*seg(b,16,19.3,IO);
  const go=goK(t),pr_=prep(t),ld=land(t);
  F*=(1-.022*seg(b,13.3,13.96,IO)*(1-seg(t,tb(14),tb(14)+.09,OUT)));F*=mix(1,.86,go)*(1+.018*pr_)*(1-.015*Math.sin(Math.PI*seg(t,14.333,14.45))+.005*spring(t-14.45,.07,26));
  F*=1+.03*seg(t,10.4,12.6,IO)*(1-seg(t,12.75,14.0,IO));
  F*=1-.035*bump(t,2.54,2.8);                                  /* wind back before the dive */
  F*=1+.05*bump(t,6.53,6.74);                                  /* lean in before the pull out */
  F*=1+.024*bump(t,14.19,14.335);                              /* swell before SeaQ seats */
  F*=1+.007*Math.sin((t-10.4)*2.9)*seg(t,10.4,10.9,IO)*(1-seg(t,12.3,12.74,IO));   /* the hold breathes */
  const fw=nrm([-P[0],-P[1],HZ-P[2]]);let rt=nrm(X(fw,[0,1,0])),up=X(rt,fw);const roll=.2*Math.sin(Math.PI*seg(b,3,14))*Math.sin((b-3)*.45),c=Math.cos(roll),sn=Math.sin(roll);[rt,up]=[rt.map((v,i)=>v*c+up[i]*sn),up.map((v,i)=>v*c-rt[i]*sn)];
  const cx=960,cy=mix(mix(540,CYEND,seg(b,11,14,IO)),561,go)-12*pr_;
  const focus=mix(mix(mix(P[2]-ZR(4),P[2]-HZ,seg(b,7.4,8.6,IO)),P[2]-ZR(3),seg(b,10,11.6,IO)),D0-ZR(4),seg(b,12,13.8,IO));
  const deep=1-seg(b,12.6,14,IO);                        /* depth of field closes as the mark comes true */
  const proj=p=>{const x=p[0]-P[0],y=p[1]-P[1],z=p[2]-P[2],d=x*fw[0]+y*fw[1]+z*fw[2];if(d<.3)return null;
    return{x:cx+F*(x*rt[0]+y*rt[1]+z*rt[2])/d,y:cy-F*(x*up[0]+y*up[1]+z*up[2])/d,d,s:F/d,coc:Math.min(16,F*.015*Math.abs(1/d-1/focus))*(.25+.75*deep),fog:Math.exp(-Math.max(0,d-9)*.075*deep)*clamp((d-.3)/1.2)}};
  const q=proj([0,0,HZ]);return{P,fw,rt,up,F,cx,cy,hx:q.x,hy:q.y,b,focus,proj}}
 /* ---------- the percussion everything answers to (same beats as the score) ---------- */
 const PERC=[[4.75,.5],[8.5,.55],[9.25,.55],[10,1],[10.5,.3],[11,.55],[11.5,.3],[12,.6],[12.5,.35],[12.75,.4],[13,.65],[13.25,.45],[14,1.5],[15,.35],[15.5,.4],[17,.45]];
 const pulse=t=>{let p=0;for(const[b,w]of PERC){const d=t-tb(b);if(d>=0&&d<1)p=Math.max(p,w*Math.min(1,d/.04)*Math.exp(-d/.2))}return p};
 /* indexing: layers step on the drum with a back-ease (wind-up, travel, overshoot), then glide to rest */
 const BACK=bz(.45,-.45,.25,1.5),STEPS=[4.75,5.25,5.75,6.25,6.75,7.5,10,11,12,12.5,13,13.25,14];
 const spin=(t,speed,step)=>{const u=Math.min(t,tb(15.5)),r=seg(t,tb(13),tb(15.5));let a=speed*(u-(r*r*r-r*r*r*r/2)*tb(2.5));for(const b of STEPS)a+=step*seg(t,tb(b)-.05,tb(b)+.42,BACK);return a};
 const WAKE=[[0.02,2,2.2],[1,1,.4],[1.5,3,4.0],[2,4,5.4]];     /* [beat, seat, angle] : B A D E */
 /* ---------- 108 stars = 108 addresses, each one a node lit by a note of the score ---------- */
 const rnd=rngS(0x57A85),STARS=[];
 ADDR.forEach((n,seat)=>{const notes=[];const w=WAKE.find(q=>q[1]===seat);if(w)for(let k=0;k<3;k++)notes.push(w[0]+k*.125);
  const rest=n-notes.length,first=Math.ceil(rest*.45);for(let k=0;k<first;k++)notes.push(STRIKE[seat]+k*(seat?.0625:.07));for(let k=0;k<rest-first;k++)notes.push(TUNE[seat]+k*(seat>4?.03:.0625));
  notes.forEach((bt,k)=>{const r=RW(seat)*(.5+rnd()*.95),a=rnd()*TAU;
   STARS.push({seat,k,n,slot:(k*(seat===6?8:seat===3?4:5)%n)/n*TAU+seat*.7,t:tb(bt),from:[Math.cos(a)*r,Math.sin(a)*r,ZR(seat)+(rnd()-.5)*2.2],ph:rnd()*TAU,m:rnd()})})});
 const REPLAY=[];for(let b=10,k=0;b<13.45;b+=b<12.5?.5:.25,k++)REPLAY.push([tb(b),[0,2,4,1,5,3,6][k%7]]);for(let i=0;i<7;i++)REPLAY.push([tb(14)+i*.028,i]);REPLAY.push([tb(15),3],[tb(15.5),6],[tb(17),6],[tb(17)+.12,0]);
 const EDGES=[];for(const a of STARS){if(a.seat>5)continue;let best=null,bd=9;for(const o of STARS){if(o.seat!==a.seat+1)continue;const d=Math.abs(Math.atan2(Math.sin(a.slot-o.slot),Math.cos(a.slot-o.slot)));if(d<bd){bd=d;best=o}}EDGES.push([a,best])}
 const DUST=Array.from({length:520},()=>{const a=rnd()*TAU,q=Math.sqrt(rnd())*2.4;return{p:[Math.cos(a)*q,Math.sin(a)*q,2.5-rnd()*11],s:rnd()}});
 /* ---------- everything at time t ---------- */
 function state(t){
  const C=camera(t),b=C.b,pl=pulse(t),R7=[];
  for(let i=0;i<7;i++){const st=tb(STRIKE[i]),tt=tb(TUNE[i]),u=seg(t,tt,tt+tb(.35),IO),d=t-st,w=WAKE.find(q=>q[1]===i);
   let v=0,wa=0,ww=9,sp=0,cv=.55,fl=0,hud=0;
   if(w&&b<5.5){const e=t-tb(w[0]);if(e>=0){v=Math.min(1,e/.07)*(.3+1.0*Math.exp(-e/.5))*(1-seg(b,4.4,5.5));wa=w[2];ww=.3+1.0*seg(e,0,.9,OUT);sp=.03+.035*Math.exp(-e/.5);cv=1.01}}
   if(d>=0){v=.5*Math.min(1,d/.06)+.7*Math.exp(-d/.35);ww=mix(.4,9,seg(d,0,.45,OUT));sp=.045*(1-.35*seg(d,0,1.2))+.025*Math.exp(-d/.3);cv=.7;fl=Math.exp(-d/.3);hud=.5*seg(d,0,.4,OUT)}
   else if(b>=4.2){const e=.16*seg(b,4.2,5,IO);if(e>v){v=e;ww=9;sp=.035;cv=.45}hud=.25*seg(b,4.2,5.2,IO)}
   if(b>=10){sp*=1-u;cv=mix(cv,1.01,u);ww=mix(ww,9,u);v=mix(v,.9+.6*Math.exp(-Math.max(0,t-tt)/.35),u);hud=mix(hud,1,u);if(t>tt)fl=Math.max(fl,Math.exp(-(t-tt)/.3))}
   if(b>=14){const e=t-tb(14);sp=0;cv=1.01;ww=9;v=.9+.55*Math.exp(-Math.max(0,e-i*.075)/.4)*seg(e,i*.07,i*.075+.07)+.35*Math.exp(-Math.pow((e-i*.075-.05)/.06,2));hud=mix(1,.42,seg(b,14.4,16.5,IO))}
   if(b>=14.5)v*=1-.14*bump(b,14.5,15.4);
   const br=Math.sin(TAU*(t-tb(16))/2.6-i*.55)*seg(b,16,17);v*=1+.14*br;
   const antic=(1-.075*bump(t,tt-.24,tt+.03))*(1+.028*bump(t,st-.2,st+.01)-.045*spring(t-st,.13,19))
     *(1-.06*seg(t,tb(13.45)+(6-i)*.012,tb(13.95),IO)*(1-seg(t,tb(14)+i*.012,tb(14)+i*.012+.1,OUT)))*(1+.03*spring(t-tb(14)-i*.035,.24,14));
   const r=RW(i)*antic*(1+.024*pl*(1-.06*i)+.011*br+.07*spring(t-tt-.03,.17,17)+.018*spring(t-tb(14)-i*.05,.2,16));
   const dir=i%2?-1:1;
   {const win=seg(b,5.0,5.25,IO)*(1-seg(b,7.9,8.5,IO)),on=seg(t,st-.12,st,IO)*(1-seg(t,st+.22,st+.72,IO));v*=1-.5*win*(1-on)+.25*win*on}
   v*=(1+.9*swell(i,t)/Math.max(.55,hush(t)))*(1+.3*dec(t-LAND,.35)+.2*charge(t));
   R7.push({i,r,z:ZR(i),v:v*(1+.3*pl*Math.exp(-i*.06)),sp,cv,wa,ww,fl,hud,u,a1:spin(t,dir*(.22+.02*i),dir*.11),a2:spin(t-.07,-dir*(.34+.015*i),-dir*.19),tilt:.16*(1-seg(b,10+i*.35,13.9,IO)),ax:i*2.3+t*.35})}
  let act=0,glow=0;for(const[bn]of WAKE){const d=t-tb(bn);act+=.3*spring(d,.2,12);glow+=.45*dec(d,.35)}
  for(const k of STRIKE)glow+=.25*dec(t-tb(k),.2);
  const close=seg(b,7.5,8.7,IO)*(1-seg(b,10,11.6,IO));
  const beat=spring(t-tb(8.5),.14,17)+spring(t-tb(9.25),.14,17)+.5*spring(t-tb(8.08),.14,14);
  const inh=seg(b,9.35,9.62,IO)*(1-seg(b,9.98,10.1,OUT));
  let hr=mix(mix(26,36,seg(b,4,7.5,IO)),29,seg(b,10,12.4,IO));hr=mix(hr,112,close);hr*=(1+.3*act+.12*beat+.04*Math.sin(t*2.4))*(1-.3*inh)*(1+.45*spring(t-tb(10),.18,14))*(1+.3*spring(t-tb(14),.2,13)+.07*bump(b,17,18.6));
  const hI=seg(t,0,.3,OUT)*(1+.3*bump(t,1.9,3.4))*(1+.3*charge(t))*(1-.55*dimK(t))*(.72+.28*hush(t))*(.85+glow*.5+.3*dec(t-tb(10),.4)+.5*dec(t-tb(14),.5)-.2*inh)*(1-.1*seg(b,15,16.5));
  const k=NAMEW/655.5,nx=960-NAMEW/2+2*k,ny=NAMEY-66*k,dots=LOGO.d.map(([x,y,r])=>[nx+x*k,ny+y*k,r*k]);
  const seeds=[[0,0,0,0],[0,0,0,0]],mid=(dots[0][0]+dots[1][0])/2,splitY=dots[0][1]-84,ta=tb(14.4),tm=tb(14.75);
  if(t>=ta&&t<tb(15.5))for(let j=0;j<2;j++){const land=tb(j?15.5:15);if(t>=land)continue;let x,y;
    if(t<tm){const u=seg(t,ta,tm,IO);x=C.hx;y=mix(C.hy,splitY,u)-14*bump(t,ta,ta+.14)}
    else{const u=seg(t,tm,land,bz(.5,0,.75,.4)),s2=seg(t,tm,land,OUT);x=mix(mid,dots[j][0],s2)+(j?1:-1)*16*Math.sin(Math.PI*s2);y=mix(splitY,dots[j][1],u)-(j?34*Math.sin(Math.PI*seg(t,tm,land)):0)}
    seeds[j]=[x,y,6,1.2*seg(t,ta,ta+.15)]}
  const dt=LOGO.d.map((q,j)=>{const land=tb(j?15.5:15);if(t<land)return[0,0,0,0];const d=t-land,l=Math.exp(-d/.09),s2=spring(d,.12,24);return[dots[j][0],dots[j][1]-7*Math.max(0,s2)+dots[j][2]*.4*l,dots[j][2]*(1+.55*l-.1*s2),dots[j][2]*(1-.4*l+.14*s2)]});
  const dotI=[0,1].map(j=>1.05+1.1*dec(t-tb(j?15.5:15),.22));
  const rest=seg(t,0,.12,IO),ember=1;hr*=mix(1,.86,goK(t));
  const hit=b>=14?Math.exp(-(t-tb(14))/.4):0;
  return LS={C,R7,go:goK(t),dim:dimK(t),rip:ripples(t),hush:hush(t),logo:logoA(t),hr,hI,close,seeds,dt,dotI,dots,rest,ember,hit,pl,sweep:b>=16.4&&b<18?mix(560,1400,seg(b,16.5,17.9,IO)):-999}}
 /* ---------- WebGL2: one lit volume, composited in linear HDR ---------- */
 const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});
 if(!gl||!gl.getExtension('EXT_color_buffer_float'))throw Error('no float WebGL2');
 const VS=`#version 300 es
 void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;
 const HEAD=`#version 300 es
 precision highp float;out vec4 o;
 float h(vec2 q){vec3 p=fract(vec3(q.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float nz(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 q){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*nz(q);q=q*2.13+vec2(11.7,5.3);a*=.5;}return v;}
 `;
 /* the air of the room, the soul's glow, and the two dots. all line work is drawn over this in the same buffer */
 const SCENE=HEAD+`
 uniform vec2 hp,ctr,par;uniform float hr,hI,time,close_,rest,ember;uniform vec4 seeds[2],dt[2],rc[7];uniform vec2 dotI,rip[6];uniform float dotA,dim,inh,htime;uniform vec4 lamp[4];uniform vec3 lcol[4];uniform vec4 view;
 float g2(float x){return exp(-x*x);}
 void main(){
  vec2 px=view.xy+vec2(gl_FragCoord.x,view.w-gl_FragCoord.y)*view.z;vec2 v=px-hp;float r=length(v),an=atan(-v.y,v.x),rn=r/hr;vec2 u=vec2(cos(an),sin(an));
  vec3 c=vec3(.0008,.0016,.0052)*exp(-pow(length(px-ctr)/900.,2.));
  vec2 q0=px-ctr;float d0=length(q0),tw=inh*1.7*exp(-d0/700.);vec2 qi=mat2(cos(tw),sin(tw),-sin(tw),cos(tw))*q0*(1.+inh*2.4);
  {vec2 q=qi;float a1=fbm((q+par*90.)/520.+vec2(time*.035,0.)),a2=fbm((q+par*240.)/250.+vec2(-time*.06,time*.02)+7.),a3=fbm((q+par*620.)/120.+vec2(time*.1,-time*.04)+19.);
   float ring=exp(-pow((length(q)-330.)/330.,2.));
   c+=vec3(.006,.010,.042)*smoothstep(.40,.84,a1)*1.3+vec3(.022,.006,.040)*smoothstep(.46,.85,a2)*ring+vec3(.003,.017,.034)*smoothstep(.56,.9,a3)*ring*.8;
   {float d=d0,w1=fbm((q+par*160.)/170.+vec2(time*.07,-time*.045)+31.),w2=fbm(vec2(atan(q.y,q.x)*2.2,d/150.-time*.12)+3.),wisp=smoothstep(.3,.85,w1)*1.5+.25;
    for(int i=0;i<7;i++){float x=(d-rc[i].w)/58.,y=(d-rc[i].w)/190.;c+=rc[i].rgb*(exp(-x*x)*.020+exp(-y*y)*.0045)*wisp;}
    float rp=0.;for(int i=0;i<6;i++){float x=(d-rip[i].x)/(26.+rip[i].x*.11);rp+=rip[i].y*exp(-x*x);}
    c+=vec3(.012,.030,.075)*rp*(.35+w1*1.2);
    c+=vec3(.004,.008,.022)*smoothstep(.45,.82,w2)*exp(-pow((d-420.)/260.,2.));}
   c*=rest*(1.-.3*dim);}
  {float front=mix(1600.,190.,inh);c*=1.-.82*inh*smoothstep(front-280.,front+160.,d0);}
  for(int i=0;i<4;i++){float x=length(px-lamp[i].xy)/max(lamp[i].z,1.);c+=lcol[i]*lamp[i].w*exp(-x*x)*(.35+fbm((px+par*200.)/160.+htime*.05))*.085;}
  float haze=.65+.7*fbm(px/380.+vec2(time*.09,-time*.05));
  float shaftn=.75+.5*fbm(u*5.+vec2(time*.12,0.));
  c+=vec3(.010,.032,.088)*exp(-r/(260.+420.*close_))*haze*shaftn*hI*rest*(1.-.3*close_);
 {float nv=fbm(v/150.+vec2(time*.11,-time*.08)+5.);c+=vec3(.016,.044,.105)*exp(-r/(150.+.6*hr))*(.25+1.5*nv*nv)*hI*rest*(1.-.5*close_);}
  c+=(vec3(.50,.68,.95)*exp(-r/(17.+.22*hr))*.55+vec3(.07,.15,.32)*exp(-r/(70.+.5*hr))*.45)*hI*rest*ember*(1.-.6*close_)*mix(.22,1.,smoothstep(5.0,7.0,htime));
  /* the soul light: a tight engineered source, white hot at the pin, warm in its collar */
  vec3 e=vec3(1.,.96,.90)*(smoothstep(.17,.17-1.6/hr,rn)*1.7+g2(rn/.24)*.55);
  e+=vec3(1.,.55,.20)*(g2((rn-.34)/.10)*.20+exp(-rn*3.4)*.18);
  e+=vec3(.30,.62,1.)*(exp(-rn*.85)*.075);
  float fine=pow(abs(cos(an*42.+time*.5)),60.);
  e+=vec3(.6,.85,1.)*fine*smoothstep(.62,.68,rn)*smoothstep(.86,.78,rn)*.35*smoothstep(40.,80.,hr);
  c+=e*hI*ember;
  for(int j=0;j<2;j++){if(seeds[j].w>0.){float dd=length(px-seeds[j].xy);c+=vec3(.95,.92,1.)*seeds[j].w*(g2(dd/seeds[j].z)*1.3+.20*exp(-dd/24.)+.5*g2((px.x-seeds[j].x)/2.5)*g2((px.y-seeds[j].y+22.)/26.))*rest;}
    if(dt[j].z>0.){vec2 q=(px-dt[j].xy)/dt[j].zw;float l=length(q);float cvr=smoothstep(1.+1.2/dt[j].w,1.-1.2/dt[j].w,l)*dotA;
      c=mix(c,vec3(1.,.82,.54)*dotI[j]*rest,cvr);c+=vec3(1.,.72,.40)*exp(-max(0.,l-1.)*1.6)*.07*dotI[j]*(1.-cvr)*rest*dotA;}}
  o=vec4(c,1.);}`;
 const SPV=`#version 300 es
 in vec2 pos,uv;in vec3 col;in float kind;out vec2 U;out vec3 C;out float K;uniform vec4 vr;
 void main(){U=uv;C=col;K=kind;gl_Position=vec4((pos-vr.xy)/vr.zw*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);}`;
 /* kinds: 0 node, 1 bokeh, 2 line (K = 2 + softness), 4 translucent band */
 const SPF=`#version 300 es
 precision highp float;in vec2 U;in vec3 C;in float K;out vec4 o;
 void main(){float r=length(U);float a;
  if(K<.5)a=exp(-pow(r*8.,2.))+.14*exp(-pow(r*3.,2.))+.015*max(0.,1.-r);
  else if(K<1.5)a=smoothstep(1.,.6,r)*(.65+.35*smoothstep(.35,.8,r));
  else if(K<3.5){float y=abs(U.y);float soft=K-2.;a=mix(exp(-pow(y*3.,2.))+.10*(1.-y)*(1.-y),(1.-y*y)*(1.-y*y),soft);}
  else a=(.55+.45*smoothstep(.2,1.,U.y))*smoothstep(1.,.86,abs(U.y));
  o=vec4(C*a,1.);}`;
 const MERGE=HEAD+`uniform sampler2D a,u;uniform float rest;uniform vec2 res;uniform vec4 view;void main(){vec2 uv=gl_FragCoord.xy/res;vec2 f=(view.xy+vec2(gl_FragCoord.x,view.w-gl_FragCoord.y)*view.z)/vec2(1920.,1080.);
  vec3 n=vec3(0.);if(rest>0.&&f.x>0.&&f.x<1.&&f.y>0.&&f.y<1.)n=texture(u,f).rgb*rest;o=vec4(texture(a,uv).rgb+n,1.);}`;
 const DOWN=HEAD+`uniform sampler2D a;uniform vec2 res;uniform float first;
 vec3 T(vec2 uv){vec3 c=texture(a,uv).rgb;if(first>0.){float m=max(c.r,max(c.g,c.b));float s=clamp(m-.6+.42,0.,.84);s=s*s/1.68;c*=max(s,m-.6)/max(m,1e-4)+.035;c=min(c,vec3(6.));}return c;}
 void main(){vec2 uv=gl_FragCoord.xy/res,x=.5/res;vec3 c=T(uv)*.125;
  c+=(T(uv+x*vec2(-2,2))+T(uv+x*vec2(2,2))+T(uv+x*vec2(-2,-2))+T(uv+x*vec2(2,-2)))*.03125;
  c+=(T(uv+x*vec2(0,2))+T(uv+x*vec2(-2,0))+T(uv+x*vec2(2,0))+T(uv+x*vec2(0,-2)))*.0625;
  c+=(T(uv+x*vec2(-1,1))+T(uv+x*vec2(1,1))+T(uv+x*vec2(-1,-1))+T(uv+x*vec2(1,-1)))*.125;o=vec4(c,1.);}`;
 const UP=HEAD+`uniform sampler2D a;uniform vec2 res;void main(){vec2 uv=gl_FragCoord.xy/res,x=1./res;vec3 c=texture(a,uv).rgb*4.;
  c+=(texture(a,uv+x*vec2(1,0)).rgb+texture(a,uv-x*vec2(1,0)).rgb+texture(a,uv+x*vec2(0,1)).rgb+texture(a,uv-x*vec2(0,1)).rgb)*2.;
  c+=texture(a,uv+x).rgb+texture(a,uv-x).rgb+texture(a,uv+x*vec2(1,-1)).rgb+texture(a,uv+x*vec2(-1,1)).rgb;o=vec4(c/16.*.85,1.);}`;
 const SHAFT=HEAD+`uniform sampler2D a;uniform vec2 res,src;void main(){vec2 uv=gl_FragCoord.xy/res;vec2 st=(src-uv)/48.*.9;float w=1.;vec3 c=vec3(0.);vec2 p=uv+st*h(gl_FragCoord.xy);
  for(int i=0;i<48;i++){c+=texture(a,p).rgb*w;w*=.95;p+=st;}o=vec4(c/19.,1.);}`;
 const FIN=HEAD+`uniform sampler2D a,bl,sh,tg;uniform float bloom,ev,streak,ca,vig,satv,frame,rest,shaftK,ember,fade,turn,t_,tail,isDial,open_,farK,glow,core,pool_,bR,bS;uniform vec3 lift;uniform vec2 src,vc,res,bar;uniform vec4 view;uniform float rk[7];
 vec3 S(vec2 uv){return texture(a,uv).rgb+texture(bl,uv).rgb*bloom+texture(sh,uv).rgb*shaftK+texture(tg,uv).rgb*.11;}
 float sm(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
 float ga(float r,float c,float w){float q=(r-c)/w;return exp(-q*q);}
 void main(){vec2 uv=gl_FragCoord.xy/res;
  vec2 fp=view.xy+vec2(gl_FragCoord.x,view.w-gl_FragCoord.y)*view.z;vec2 dc=fp-vec2(960.,561.);float d=length(dc);
  /* the instrument turns once, a seventh of a turn, as the light leaves */
  if(turn!=0.&&d<257.5){float cs=cos(turn),sn=sin(turn);vec2 q=vec2(960.,561.)+vec2(cs*dc.x+sn*dc.y,-sn*dc.x+cs*dc.y);vec2 f=(q-view.xy)/view.z;uv=vec2(f.x,view.w-f.y)/res;}
  vec2 dv=uv-.5;vec3 c;
  if(ca>.01){vec2 k=dv*ca/960.*2.*dot(dv,dv)*4.;c=vec3(S(uv+k).r,S(uv).g,S(uv-k).b);}else c=S(uv);
  if(streak>.01){vec2 p=fp-src;c+=vec3(.55,.62,.85)*streak*(exp(-pow(p.y/2.2,2.))*.17+exp(-pow(p.y/11.,2.))*.035)*exp(-abs(p.x)/340.)*smoothstep(20.,120.,abs(p.x));}
  c*=exp2(ev);
  vec2 vp=(fp-vc)/vec2(960.,700.);c*=mix(1.,exp(-pow(max(0.,length(vp)-.42)*1.6,2.)),vig);
  float m=max(c.r,max(c.g,c.b));if(m>.72){float n=.72+.235*(1.-exp(-(m-.72)/.5));c*=n/m;c=mix(c,vec3(1.,.88,.70)*n,smoothstep(1.1,3.5,m)*.8);}
  c=mix(vec3(dot(c,vec3(.25,.65,.10))),c,satv);
  vec3 s=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
  s=s+lift*(1.-s)*rest;
  float l=dot(s,vec3(.3,.6,.1));float gs=mix(.005,.013,smoothstep(.03,.3,l)*(1.-smoothstep(.55,.9,l)));
  float g=nz(gl_FragCoord.xy/1.5+vec2(frame*37.3,frame*91.7))+h(gl_FragCoord.xy+frame)-1.;
  s+=g*gs*max(rest,ember*.3);
  s+=(h(gl_FragCoord.xy*1.31+frame*3.1)+h(gl_FragCoord.xy*.77-frame*1.7)-1.)/255.*max(rest,ember*.3);
  /* the landing light: the ice pool under SeaQ, the bloom that leaves it, the core's rise */
  float rr=d*farK;
  if(pool_>0.){vec4 p=d<300.?mix(vec4(90,160,210,0),vec4(90,160,210,.26),clamp((d-150.)/117.,0.,1.)):d<442.?mix(vec4(90,160,210,.26),vec4(60,110,175,.10),(d-267.)/175.):mix(vec4(60,110,175,.10),vec4(40,80,140,0),clamp((d-442.)/238.,0.,1.));s+=p.rgb/255.*p.a*pool_;}
  if(glow>0.&&d>258.){vec3 G=vec3(150,205,245)/255.*.3*ga(rr,bR+40.,bS*1.05)*sm((rr-258.)/200.);
   if(d>280.)G+=vec3(255,188,150)/255.*.10*ga(rr,bR+.45*bS,bS*.2)+vec3(120,232,255)/255.*.11*ga(rr,bR+.72*bS,bS*.2)+vec3(172,140,255)/255.*.09*ga(rr,bR+bS,bS*.2);s+=G*glow;}
  if(core>0.)s+=vec3(215,238,255)/255.*core*(.28*ga(d,0.,80.)+.16*ga(d,0.,340.));
  if(gl_FragCoord.y<bar.x||gl_FragCoord.y>res.y-bar.y)s=vec3(0.);
  /* the hand off: the film thins and the live page under the canvas is what shows.
     Outside the disc the app is found inside the brightness; inside it each
     seat's note rests its own ring, centre outward, and the ticks come last. */
  float al=1.;
  if(t_>=16.3)al=0.;
  else if(d<257.8){
   if(isDial>0.&&rk[0]>0.){float R0[9];R0[0]=0.;R0[1]=42.;R0[2]=66.;R0[3]=93.;R0[4]=119.;R0[5]=145.5;R0[6]=169.;R0[7]=191.;R0[8]=212.;float A[9];A[0]=rk[0];for(int i=0;i<7;i++)A[i+1]=rk[i];A[8]=tail;
    float v=tail;for(int i=0;i<8;i++)if(d>=R0[i]&&d<R0[i+1]){v=mix(A[i],A[i+1],(d-R0[i])/(R0[i+1]-R0[i]));break;}al=1.-v;}
   else if(isDial<.5)al=1.-tail;}
  else al=1.-open_*(1.-sm((rr-bR+bS)/(2.*bS)));
  al*=fade;
  o=vec4(clamp(s,0.,1.)*al,al);}`;
 function prog(fs){const p=gl.createProgram();for(const[ty,src]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const U={};return{p,u:n=>n in U?U[n]:(U[n]=gl.getUniformLocation(p,n))}}
 const PS=prog(SCENE),PM=prog(MERGE),PD=prog(DOWN),PU=prog(UP),PSH=prog(SHAFT),PF=prog(FIN);
 function target(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16F,w,h);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}}
 let SC=null,HDR=null,SHT=null,MIP=[],MUP=[],CW=0,CH=0,SCK=0,WMUL=1,QUAL=0;
 const drop=t=>{if(t){gl.deleteTexture(t.t);gl.deleteFramebuffer(t.f)}};
 function size(cw,ch,sk){if(cw===CW&&ch===CH&&sk===SCK)return;CW=cw;CH=ch;SCK=sk;[SC,HDR,SHT,...MIP,...MUP].forEach(drop);MIP=[];MUP=[];cv.width=cw;cv.height=ch;
  SC=target(Math.max(1,Math.round(cw*sk)),Math.max(1,Math.round(ch*sk)));HDR=target(cw,ch);SHT=target(Math.max(1,cw>>2),Math.max(1,ch>>2));
  let w=cw,h=ch;for(let i=0;i<6;i++){w=Math.max(1,Math.ceil(w/2));h=Math.max(1,Math.ceil(h/2));MIP.push(target(w,h));MUP.push(target(w,h))}}
 const ui=document.createElement('canvas');ui.width=W;ui.height=H;const g=ui.getContext('2d');
 const uiT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,uiT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.SRGB8_ALPHA8,W,H);
 for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const bind=(u,t)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t)};
 const pass=(dst)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,dst?dst.w:CW,dst?dst.h:CH);gl.drawArrays(gl.TRIANGLES,0,3)};
 /* ---------- the name: lifts out of black, lit from the seed outward ---------- */
 const sm_=document.createElement('canvas');sm_.width=160;sm_.height=90;const sg=sm_.getContext('2d');
 function soft(al,x,y,k,tr){sg.setTransform(1,0,0,1,0,0);sg.clearRect(0,0,160,90);sg.setTransform(k/12,0,0,k/12,x/12,y/12);sg.lineWidth=40;sg.strokeStyle='#2F6A92';PATHS.forEach(q=>{sg.save();sg.translate(327.75+(q.tx-327.75)*tr,0);sg.stroke(q.p);sg.restore()});g.save();g.globalCompositeOperation='lighter';g.globalAlpha=al;g.drawImage(sm_,0,0,160,90,0,0,W,H);g.restore()}
 const PATHS=LOGO.p.map(([d,tx])=>({p:new Path2D(d),tx}));
 function drawName(t,S){g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);
  const b=t/BEAT;if(b<14.6||S.logo<=0)return;const k=NAMEW/655.5,x=960-NAMEW/2+2*k,y=NAMEY-66*k;
  const u=seg(b,14.65,16,OUT),lift=(1-seg(b,14.6,15.6,OUT))*16+5*spring(t-tb(15),.14,20)+3*spring(t-tb(15.5),.14,20);
  const ux=(S.dots[0][0]+S.dots[1][0])/2,uy=NAMEY;
  const tr=1+.11*(1-seg(b,14.65,16.4,OUT));const stroke=(style,dy,w,al)=>{g.save();g.translate(x,y+lift+dy);g.scale(k,k);g.lineWidth=w;g.lineJoin='round';g.lineCap='butt';g.strokeStyle=style;g.globalAlpha=al;PATHS.forEach(q=>{g.save();g.translate(327.75+(q.tx-327.75)*tr,0);g.stroke(q.p);g.restore()});g.restore()};
  g.save();g.shadowColor='rgba(126,184,212,.35)';g.shadowBlur=14;stroke('#3E6274',2.2,19,u);g.restore();
  stroke('#E9DFC6',-1.3,19,u);{g.save();g.translate(x,y+lift);g.scale(k,k);const G_=g.createLinearGradient(0,-10,0,110);G_.addColorStop(0,'#C4E8FA');G_.addColorStop(.45,'#7EB8D4');G_.addColorStop(1,'#4C86AB');g.restore();soft(u*.55,x,y+lift,k,tr);stroke(G_,.4,18.4,u)}
  /* a beam from the core crosses the name and lights the letters in order */
  const fk=seg(b,14.65,15.85,bz(.45,0,.35,1)),fx=mix(640,1330,fk);
  g.globalCompositeOperation='destination-in';{const G=g.createLinearGradient(fx-130,0,fx+40,0);G.addColorStop(0,'rgba(0,0,0,1)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,W,H)}
  g.globalCompositeOperation='lighter';{const al=Math.sin(Math.PI*clamp(fk))*.9;if(al>0){const cy0=S.C.hy,G=g.createLinearGradient(0,cy0+250,0,NAMEY+40);G.addColorStop(0,'rgba(150,210,250,0)');G.addColorStop(.7,`rgba(150,210,250,${.13*al})`);G.addColorStop(1,'rgba(150,210,250,0)');
    sg.setTransform(1,0,0,1,0,0);sg.clearRect(0,0,160,90);sg.setTransform(1/12,0,0,1/12,0,0);sg.fillStyle=G;sg.beginPath();sg.moveTo(960,cy0);sg.lineTo(fx+46,NAMEY+40);sg.lineTo(fx-46,NAMEY+40);sg.closePath();sg.fill();g.drawImage(sm_,0,0,160,90,0,0,W,H)}}
  g.globalCompositeOperation='destination-over';g.fillStyle='#000';g.fillRect(0,0,W,H);
  if(S.sweep>-900){g.globalCompositeOperation='source-atop';const sx=S.sweep+40,H2=g.createLinearGradient(sx-70,0,sx+70,35);H2.addColorStop(0,'rgba(255,248,230,0)');H2.addColorStop(.5,'rgba(255,248,230,.7)');H2.addColorStop(1,'rgba(255,248,230,0)');g.save();g.globalCompositeOperation='source-over';g.translate(x,y+lift);g.scale(k,k);g.lineWidth=18.4;g.lineJoin='round';g.strokeStyle='rgba(0,0,0,0)';PATHS.forEach(q=>{g.save();g.translate(q.tx,0);const gx=(sx-x)/k-q.tx,G3=g.createLinearGradient(gx-90,0,gx+90,45);G3.addColorStop(0,'rgba(255,248,230,0)');G3.addColorStop(.5,'rgba(255,248,230,.36)');G3.addColorStop(1,'rgba(255,248,230,0)');g.strokeStyle=G3;g.stroke(q.p);g.restore()});g.restore()}
  g.globalCompositeOperation='source-over';if(S.logo<1){g.fillStyle=`rgba(0,0,0,${1-S.logo})`;g.fillRect(0,0,W,H)}}
 /* ---------- one frame: every element goes through one lens, one air, one key light ---------- */
 const LC=COL.map(h=>{const c=lin(h),m=Math.max(...c);return c.map(v=>v/m*.93+.012)}),CY_=lin('#9ADFFF'),ICE=lin('#DCF3FF'),WARM=lin('#FFC27A');
 const mixc=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];
 const prog2=(vs,fs)=>{const p=gl.createProgram();for(const[ty,src]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}gl.linkProgram(p);return p};
 const SP=(()=>{const p=prog2(SPV,SPF),vao=gl.createVertexArray(),buf=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);[['pos',2,0],['uv',2,2],['col',3,4],['kind',1,7]].forEach(([n,k,o])=>{const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,32,o*4)});gl.bindVertexArray(null);return{p,vao,buf}})();
 let VB=new Float32Array(8*6*60000);let VN=0;
 function vert(x,y,u,v,c,I,k){VB[VN]=x;VB[VN+1]=y;VB[VN+2]=u;VB[VN+3]=v;VB[VN+4]=c[0]*I;VB[VN+5]=c[1]*I;VB[VN+6]=c[2]*I;VB[VN+7]=k;VN+=8}
 function tri6(a,b,c,d,k){if(VN+48>VB.length)return;for(const q of[a,b,c,a,c,d])vert(q[0],q[1],0,q[2],q[3],q[4],k)}
 const sprite=(p,r,c,I,kind=0)=>{if(SUCK){const[a,f]=suck(p);p=a;I*=f}if(I<=.002||VN+48>VB.length)return;for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])vert(p.x+r*u,p.y+r*v,u,v,c,I,kind)};
 let SW=-999;                                             /* the rim sweep */
 const sweepAt=(x,y)=>SW<-900?1:1+1.6*Math.exp(-Math.pow((x+(y-540)*.25-SW)/55,2));
 /* a luminous line in space. pts: world points. col/I may be functions of the index. w: core width in px at the final framing */
 const snapW=w=>w>=4.5?w:w<1.35?1:w<2.4?1.75:3;      /* hairline, line, hero */
 const fall=(x,y)=>{const r=Math.hypot(x-KX,y-KY)/620;return Math.min(1.12,1.3/(1+.75*r*r))};
 function line(C,pts,col,I,w,closed=false){const wf=typeof w==='function'?w:null;const n=pts.length,q=new Array(n);for(let i=0;i<n;i++){let p=C.proj(pts[i]);if(p&&SUCK){const[a,f]=suck(p);p={...a,fog:a.fog*f}}q[i]=p}
  const L=[],R_=[];for(let i=0;i<n;i++){const p=q[i];if(!p){L.push(null);R_.push(null);continue}
    const a=q[i>0?i-1:closed?n-2:0]||p,z=q[i<n-1?i+1:closed?1:n-1]||p;let dx=z.x-a.x,dy=z.y-a.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const base=Math.max(.9,(wf?wf(i):snapW(w))*clamp(p.s/162,.95,1.15))*WMUL,co=p.coc+XC,hw=base*2.3+co;const inten=(typeof I==='function'?I(i):I)*p.fog*Math.pow((base+.6)/(base+.6+co*.7),.8)*sweepAt(p.x,p.y)*fall(p.x,p.y),c=typeof col==='function'?col(i):col;
    const soft=Math.min(.99,co/(co+base*2));
    L.push([p.x-dy*hw,p.y+dx*hw,1,c,inten,soft]);R_.push([p.x+dy*hw,p.y-dx*hw,-1,c,inten,soft])}
  for(let i=0;i<n-1;i++){if(!L[i]||!L[i+1])continue;if(L[i][4]<.003&&L[i+1][4]<.003)continue;tri6(L[i],L[i+1],R_[i+1],R_[i],2+L[i][5])}}
 /* a translucent annular segment: the glass layers of the interface */
 function band(C,at,a0,a1,r0,r1,col,I){if(I<=.002)return;const n=Math.max(3,Math.ceil(Math.abs(a1-a0)*14));let pa=null,pb=null;for(let k=0;k<=n;k++){const u=k/n,a=a0+(a1-a0)*u,p=C.proj(at(a,r0)),q=C.proj(at(a,r1));if(!p||!q){pa=pb=null;continue}
   const edge=Math.min(1,u*9,(1-u)*9),A=[p.x,p.y,-1,col,I*p.fog*edge*sweepAt(p.x,p.y)],B=[q.x,q.y,1,col,I*q.fog*edge*sweepAt(q.x,q.y)];if(pa)tri6(pa,A,B,pb,4);pa=A;pb=B}}
 const arcPts=(at,a0,a1,r,n)=>Array.from({length:n+1},(_,k)=>at(a0+(a1-a0)*k/n,r));
 /* a plane in the volume: tilted until its ring is tuned */
 const plane=(z,tilt,ax)=>(a,r)=>[Math.cos(a)*r,Math.sin(a)*r,z+Math.sin(a-ax)*r*tilt];
 const soulK=p=>.62+.75/(1+((p[0]*p[0]+p[1]*p[1]+(p[2]-HZ)*(p[2]-HZ)))*.05);
 const NEAR=Array.from({length:46},()=>[rnd()*2100,150+rnd()*800,3+Math.pow(rnd(),3)*17,(rnd()-.35)*34,3+rnd()*9,rnd()*6.28,rnd()]);
 /* ---------- the motion graphics layer: between the air and the rings, every mark born on a note ---------- */
 function mograph(t,S,lift){const C=S.C,b=C.b,RE=S.rest*(1-seg(t,14.0,14.33,IO)),calm=1-.55*seg(b,15.8,17,IO);if(RE<=0)return;
  const W_=(px,z)=>px*(6-z)/999,flat=z=>(a,r)=>[Math.cos(a)*r,Math.sin(a)*r,z];
  /* ripples: a hair-fine ring from the core out through every layer */
  for(const[R,w]of S.rip){const z=-.4,at=flat(z);line(C,arcPts(at,0,TAU,W_(R,z),180),mixc(CY_,ICE,.4),.16*w*RE*(R<230?.5:1),.7,true)}
  EV.forEach(([beat,w,seat],k)=>{const d=t-tb(beat);if(beat<8.5||d<-.16||d>1.7)return;const col=seat<0?CY_:mixc(CY_,ICE,.5),accent=seat<0?ICE:mixc(LC[seat],HUDC,.55),w_=Math.min(1,w);
   const side=k%2?0:Math.PI,z=[-1.1,-.3,.25][k%3],at=flat(z),R=W_(332+(k*53)%128,z),span=.3+.34*w_,a0=side-span/2+((k*37)%11-5)*.07,dir=k%4<2?1:-1;
   /* bracket arc: a small wind-back, a fast draw on the note, then it draws itself off from the tail */
   const head=seg(t,tb(beat)-.12,tb(beat)+.2,bz(.6,-.25,.18,1.18)),tail=seg(t,tb(beat)+.42,tb(beat)+.95+.2*w_,bz(.7,0,.6,1));
   const A=u=>dir>0?a0+span*u:a0+span*(1-u),I=(.3+.5*dec(d,.16)+.4*lift(332+(k*53)%128))*w_*RE*calm;
   if(head-tail>.01){for(const[x0,x1,c_,w_w]of[[0,.16,accent,3],[.19,.64,col,1.2],[.67,1,col,1.2]]){const a_=mix(A(tail),A(head),x0),b_=mix(A(tail),A(head),x1);line(C,arcPts(at,a_,b_,R,12),c_,I,w_w)}
    for(const u of[tail,head])line(C,[at(A(u),R-W_(9,z)),at(A(u),R+W_(1,z))],col,I*1.1,1);
    
    const n=C.proj(at(A(head),R));if(n)sprite(n,9,mixc(col,ICE,.5),1.6*I*(1-seg(d,.2,.5,IO)))}
   /* tick sweep: fine graduations light as a head passes over them */
   if(w>=.6&&d>=0&&d<1){const z2=-.15,at2=flat(z2),h=-Math.PI/2+k*1.9+dir*3.4*OUT(d/1),fade=1-seg(d,.45,1,IO);
    for(let j=0;j<30;j++){const a=Math.round(h/.035)*.035-dir*j*.035,g_=Math.pow(1-j/30,2),len=j%5?5:11;line(C,[at2(a,W_(312,z2)),at2(a,W_(312+len*(.4+.6*g_),z2))],mixc(col,ICE,.4),.55*g_*fade*w_*RE*calm,.6)}}});
  /* lock markers and leader lines: a ring tunes, four corners snap onto it, a line carries it outward */
  for(const q of S.R7){const i=q.i,tt=tb(TUNE[i]),d=t-tt;if(d<-.24)continue;const at=plane(q.z,q.tilt,q.ax),th=[2.62,.5,3.5,-.42,2.2,.95,4.05][i],p=C.proj(at(th,q.r));if(!p)continue;
   const inK=seg(t,tt-.2,tt+.1,bz(.6,-.2,.2,1.5)),gap=mix(46,11,inK)/p.s,arm=7/p.s,fl=dec(d,.2)*(d>0),I=seg(t,tt-.24,tt-.1,IO)*mix(.85,.24,seg(t,tt+.55,tt+1.2,IO))*(1-.8*seg(b,15.6,17,IO))*RE*(1+1.3*fl),col=mixc(LC[i],ICE,.3+.5*fl);
   for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const P=(x,y)=>at(th+x/q.r,q.r+y);line(C,[P(sx*gap,sy*(gap-arm)),P(sx*gap,sy*gap),P(sx*(gap-arm),sy*gap)],col,I,1.5)}
   const go_=seg(t,tt+.04+i*.004,tt+.34,OUT),out=seg(t,tt+.8,tt+1.35,IO)*(b<14?1:0)+seg(b,15.4+i*.06,16.2+i*.06,IO);
   if(go_>out+.01&&S.close<.98){const R1=W_(344+(i%3)*30,q.z),sg=Math.cos(th)>0?1:-1,end=[Math.cos(th)*R1+sg*W_(46,q.z),Math.sin(th)*R1,q.z],kn=[Math.cos(th)*R1,Math.sin(th)*R1,q.z],S0=at(th,q.r+17/p.s);
    const path=u=>{const m=u<.72?u/.72:(u-.72)/.28,A=u<.72?S0:kn,B=u<.72?kn:end;return[0,1,2].map(j=>A[j]+(B[j]-A[j])*m)};
    const P=Array.from({length:41},(_,n)=>path(mix(clamp(out),go_,n/40)));const pe=C.proj(end),far_=pe?1-seg(Math.hypot(pe.x-C.cx,pe.y-C.cy),360,470):0;line(C,P,mixc(col,ICE,.55),(.45+.4*fl)*RE*(b>14?.6:1)*(1-S.close)*far_,1.2);
    const n=C.proj(path(go_));if(n){line(C,arcPts((a,r)=>[path(go_)[0]+Math.cos(a)*r,path(go_)[1]+Math.sin(a)*r,path(go_)[2]],0,TAU,4/n.s,16),col,.75*RE*(1-S.close)*far_,.8,true);sprite(n,10,col,(.5+1.2*fl)*RE*(1-S.close)*far_)}}}}
 const srnd=rngS(77),ARCS=Array.from({length:14},()=>[srnd()*1920,170+srnd()*740,70+srnd()*170,srnd()*TAU,.5+srnd()*.7,(srnd()-.5)*26,srnd()]);
 const STRONG=[[4.75,-1],[5.25,6],[6.25,4],[7.5,0],[10,0],[14,-1]];
 const HUDC=mixc(CY_,ICE,.45);
 const sarc=(x,y,r,a0,a1,col,I,w,n=48)=>{if(I>.003&&Math.abs(a1-a0)>.01&&r>1)line(SS,arcPts((a,r_)=>[x+Math.cos(a)*r_,y+Math.sin(a)*r_,0],a0,a1,r,n),col,I,w)};
 const sline=(a,b,col,I,w)=>line(SS,[[a[0],a[1],0],[mix(a[0],b[0],.5),mix(a[1],b[1],.5),0],[b[0],b[1],0]],col,I,w);
 const polar=(x,y,r,a)=>[x+Math.cos(a)*r,y+Math.sin(a)*r];
 /* an arc cut into segments with clean gaps */
 const segarc=(x,y,r,a0,a1,parts,gap,col,I,w)=>{const d=(a1-a0)/parts;for(let k=0;k<parts;k++)sarc(x,y,r,a0+k*d+gap/2,a0+(k+1)*d-gap/2,col,I,w,Math.max(8,Math.ceil(Math.abs(d)*30)))};
 const ringPx=(S,i)=>{const q=S.R7[i],p=S.C.proj([q.r,0,q.z]);return p?Math.hypot(p.x-S.C.cx,p.y-S.C.cy):100};
 /* where a big mark lands, the haze takes its seat colour */
 function lamps(t,S){const L=[],hx=S.C.hx,hy=S.C.hy;
  for(const[bn,seat,ang]of WAKE){const d=t-tb(bn);if(d>=0&&d<.9){const R=Math.max(150,Math.min(395,ringPx(S,seat)*1.35));L.push([hx+Math.cos(ang)*R*.85,hy+Math.sin(ang)*R*.85,210,seg(d,0,.08,OUT)*(1-seg(d,.2,.9,IO)),seat])}}
  STRONG.forEach(([bn,seat],k)=>{const d=t-tb(bn);if(d>=0&&d<1&&bn<10){const a=k%2?.15:Math.PI-.15,q=seat<0?4:seat;L.push([hx+Math.cos(a)*560,hy+Math.sin(a)*560,380,.8*Math.exp(-d/.35),q]);L.push([hx-Math.cos(a)*560,hy-Math.sin(a)*560,380,.5*Math.exp(-d/.35),q])}});
  return L.sort((a,b)=>b[3]-a[3]).slice(0,4)}
 function early(t,S){const C=S.C,b=C.b,RE=S.rest,hx=C.hx,hy=C.hy,px=-C.P[0],py=C.P[1];if(RE<=0)return;
  /* far plane: two rows of fine dots, barely moving: it gives the room a back wall */
  const farA=RE*(1-seg(b,10.5,12.5,IO));if(farA>0)for(const[r,sp,n]of[[455,.05,90],[525,-.035,110]])for(let k=0;k<n;k++){const a=k/n*TAU+spin(t,0,sp*.7);if(Math.abs(Math.sin(a))>.8)continue;sprite({x:hx+px*30+Math.cos(a)*r,y:hy+py*30+Math.sin(a)*r},k%10?5:9,ICE,.065*farA*seg(t,0,.8,IO))}
  /* near plane: broad soft segments sliding past the lens: they measure the camera's move */
  const nearA=RE*seg(t,0,.7,IO)*(1-.65*seg(b,9,12,IO))*(1-seg(b,19,20,IO));
  for(const[x0,y0,r,a0,span,v,m]of ARCS){const x=((x0+v*t*3+px*330)%2100+2100)%2100-90,y=y0+py*330;if(Math.hypot(x-hx,y-hy)<300)continue;SCOC=9;sarc(x,y,r,a0+t*.12*(m-.5),a0+span,CY_,(.055+.05*m)*nearA,5+4*m,18);SCOC=0}
  /* each wake note: a point, a line draws, it brackets, it locks on its star */
  for(const[bn,seat,ang]of WAKE){const t0=tb(bn),d=t-t0;if(d<-.2||d>2)continue;const sc_=LC[seat],R0=ringPx(S,seat),P=polar(hx,hy,R0,ang),E=[hx+Math.cos(ang)*430,hy+Math.sin(ang)*350];
   const I=(d<0?seg(d,-.2,-.04,IO)*.8:mix(.95,.3,seg(d,0,.8,OUT))*(1-seg(d,1.15,1.6,bz(.6,0,1,1))))*RE;
   sprite({x:P[0],y:P[1]},9+14*dec(d,.15),ICE,1.6*I);
   const go=seg(t,t0-.12,t0+.03,bz(.5,0,.2,1)),ret=seg(t,t0+.9,t0+1.25,bz(.7,0,1,1)),A=polar(P[0],P[1],24,ang),at_=u=>[mix(A[0],E[0],u),mix(A[1],E[1],u)];
   if(go>ret){sline(at_(ret),at_(go),HUDC,I*.85,1.25);const e=at_(go);sarc(e[0]+Math.cos(ang)*9,e[1]+Math.sin(ang)*9,9,0,TAU,HUDC,I*(1-ret),1.25,24);sarc(e[0]+Math.cos(ang)*9,e[1]+Math.sin(ang)*9,3,0,TAU,sc_,I*(1-ret),3,10)}
   const inK=seg(t,t0-.02,t0+.14,bz(.55,-.1,.2,1.8)),gap=mix(46,16,inK),arm=12,la=I*seg(t,t0-.04,t0+.02);
   for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]])line(SS,[[P[0]+sx*gap,P[1]+sy*(gap-arm),0],[P[0]+sx*gap,P[1]+sy*gap,0],[P[0]+sx*(gap-arm),P[1]+sy*gap,0]],mixc(sc_,ICE,.35),la*1.8,2);
   const R=Math.max(165,Math.min(385,R0*1.35)),head=seg(t,t0-.04,t0+.18,bz(.5,-.25,.2,1.3)),tail=seg(t,t0+.55,t0+.82,bz(.7,0,.8,1)),lo=ang-.66,hi=ang+.66;
   if(head>tail){const a0=mix(lo,hi,tail),a1=mix(lo,hi,head),m0=mix(a0,a1,.42),m1=mix(a0,a1,.58);
    sarc(hx,hy,R,a0,m0-.02,HUDC,.8*RE,1.3);sarc(hx,hy,R,m0,m1,mixc(sc_,HUDC,.45),.95*RE,1.75);sarc(hx,hy,R,m1+.02,a1,HUDC,.8*RE,1.3);sarc(hx,hy,R+7,mix(a0,a1,.1),mix(a0,a1,.34),HUDC,.35*RE,1);
    for(const a of[a0,a1])sline(polar(hx,hy,R-13,a),polar(hx,hy,R,a),HUDC,.8*RE,1.4)
    const n_=Math.floor((a1-a0)/.045);for(let k=1;k<n_;k++){const a=a0+k*.045;sline(polar(hx,hy,R-7,a),polar(hx,hy,R-(k%5?3.5:1),a),HUDC,.3*RE,.8)}}}
  /* strong notes only: one great pair of segments in front of everything, turning opposite ways */
  STRONG.forEach(([bn,seat],k)=>{const t0=tb(bn),d=t-t0;if(d<-.12||d>1.1)return;const accent=seat<0?ICE:mixc(LC[seat],HUDC,.55),dir=k%2?-1:1,big=bn===14?1.25:1;
   const head=seg(t,t0-.1,t0+.3,bz(.5,0,.15,1.08)),tail=seg(t,t0+.45,t0+1.0,bz(.7,0,.7,1)),turn=dir*(-.55+1.15*seg(t,t0-.1,t0+.7,OUT)),r=(560+(k%2)*75)*(1+.07*seg(d,0,1.2,OUT))*big,env=(bn===10?.6:1);
   for(const side of[0,Math.PI]){const a=side+turn,lo=a-dir*.96,hi=a+dir*.96,a0=mix(lo,hi,tail),a1=mix(lo,hi,head),x=hx+px*170,y=hy+py*170;if(Math.abs(a1-a0)<.02)continue;
    segarc(x,y,r,a0,a1,3,dir*.035,HUDC,.7*env*RE,1.5);sarc(x,y,r-11,mix(a0,a1,.05),mix(a0,a1,.3),accent,.8*env*RE,3.2);sarc(x,y,r+16,a0,mix(a0,a1,.62),HUDC,.3*env*RE,1);
    const n_=Math.floor(Math.abs(a1-a0)/.022);for(let j=0;j<n_;j++){const an=a0+dir*j*.022;sline(polar(x,y,r+24,an),polar(x,y,r+(j%8?29:36),an),HUDC,.28*env*RE,.8)}
    sprite({x:x+Math.cos(a1)*r,y:y+Math.sin(a1)*r},16,ICE,1.3*env*RE*(1-seg(d,.3,.6,IO)))}})}
 /* concentric scales around the mark: they give it a measure, never stop turning, and wake to the thread head */
 function hud(t,S){const C=S.C,b=C.b,RE=S.rest*(1-seg(t,14.0,14.33,IO)),hx=C.hx,hy=C.hy;if(RE<=0||t<tb(4.5))return;
  const R6=ringPx(S,6),HU=S.hush,build_=(d0)=>seg(t,tb(4.75)+d0,tb(4.75)+d0+.7,bz(.5,0,.15,1.04));
  const cool=(.45+.55*HU)*(1-.45*seg(b,15.8,17,IO));
  /* segmented outer scale */
  const r1=R6*1.34,g1=build_(0);if(g1>0&&r1<900){const a=spin(t,0,.055);segarc(hx,hy,r1,a,a+TAU*g1,9,.09,HUDC,.3*cool*RE,1.2);
   for(let k=0;k<3;k++){const a0=-spin(t,0,.11)+k*TAU/3;sarc(hx,hy,r1+8,a0,a0+.2*g1,HUDC,.55*cool*RE,3,12)}}
  /* micro ticks: counter-turning, and they only resolve when the lens is close */
  const res=seg(R6,230,420,IO);for(const[rr,sp,len]of[[1.43,-.045,6],[.52,.09,4]]){const r=R6*rr,al=(rr<1?seg(R6,320,520,IO):.35+.65*res)*build_(.18)*cool*RE;if(al<=.01||r>950)continue;
   for(let k=0;k<180;k++){const an=k/180*TAU+spin(t,0,sp*.8);if(k%45>40)continue;sline(polar(hx,hy,r,an),polar(hx,hy,r+(k%9?len*.55:len*1.5),an),HUDC,.34*al,.8)}}
  /* seven sighting carets: they look to the thread head as it passes, then relax */
  const rc_=R6*1.17,g2_=build_(.35);if(g2_>0&&rc_<900)for(let i=0;i<7;i++){const a=i*TAU/7-Math.PI/2+spin(t,0,.02),c=polar(hx,hy,rc_,a);let wake=0,dir=a+Math.PI;
    if(THEAD){const ha=Math.atan2(THEAD[1]-hy,THEAD[0]-hx),da=Math.atan2(Math.sin(ha-a),Math.cos(ha-a));wake=Math.exp(-da*da/.35)*THEAD[2];const to=Math.atan2(THEAD[1]-c[1],THEAD[0]-c[0]);dir+=Math.atan2(Math.sin(to-dir),Math.cos(to-dir))*wake}
    const L=9+5*wake,p0=polar(c[0],c[1],L,dir+2.5),p2=polar(c[0],c[1],L,dir-2.5),tip=polar(c[0],c[1],4+4*wake,dir);
    line(SS,[[p0[0],p0[1],0],[tip[0],tip[1],0],[p2[0],p2[1],0]],mixc(HUDC,ICE,wake),(.35+.9*wake)*g2_*RE,1.4);
    if(wake>.05)sarc(hx,hy,r1-9,a-.16*wake,a+.16*wake,ICE,.8*wake*RE,1.4,10)}}
 /* the homecoming: brackets and beads ride the four returning notes into SeaQ */
 const HOMEN=[[19.125,2],[19.7,1],[20.25,3],[20.8,4]];
 function inhale(t,S){if(t<12.3||t>14.6)return;const cx=S.C.cx,cy=S.C.cy,r2=rngS(911);
  HOMEN.forEach(([bn,seat],j)=>{const tn=tb(bn),col=mixc(LC[seat],ICE,.4);
   for(let k=0;k<26;k++){const r0=520+r2()*640,a0=r2()*TAU,lag=r2()*.16,dp=r2(),u0=seg(t,tn-.3+lag*.4,tn+.42+lag,bz(.45,0,.75,.55));if(u0<=0||u0>=1)continue;
    const at_=u=>{const r=mix(r0,215,u),a=a0+1.5*u;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r,0]};const P=Array.from({length:9},(_,n)=>at_(Math.max(0,u0-(.14+.14*dp)*(1-n/8))));
    const I=seg(u0,0,.2,IO)*(1-seg(u0,.8,1,IO));SCOC=dp<.3?6:dp>.85?3:0;line(SS,P,col,m=>I*(.35+.6*dp)*Math.pow(m/8,1.4),m=>.25+(1.2+3.2*dp)*Math.pow(m/8,2));SCOC=0;sprite({x:P[8][0],y:P[8][1]},4+8*dp,ICE,I*(.4+.6*dp))}
   const u=seg(t,tn-.22,tn+.5,bz(.45,0,.7,.55));if(u>0&&u<1)for(let k=0;k<3;k++){const r=mix(760+k*70,262,u),a=j*1.3+k*TAU/3+1.6*u,I=seg(u,0,.2,IO)*(1-seg(u,.78,1,IO)),sp_=.66*(1-.5*u);
    sarc(cx,cy,r,a,a+sp_*.62,HUDC,.65*I,1.4);sarc(cx,cy,r,a+sp_*.68,a+sp_,mixc(LC[seat],HUDC,.5),.6*I,1.75);for(const e of[a,a+sp_])sline(polar(cx,cy,r-12,e),polar(cx,cy,r,e),HUDC,.65*I,1.4)}})}
 const NT=()=>[...WAKE.map(w=>[w[0],w[1],w[2]]),...STRIKE.map((b_,i)=>[b_,i,i*2.4+.9]),...TUNE.map((b_,i)=>[b_,i,i*2.4+3.4])];
 function traces(t,S){const C=S.C,g_=seg(t,9.0,9.33,IN),out=1-seg(t,9.31,9.36);if(out<=0)return;
  NT().forEach(([bn,seat,an])=>{const d=t-tb(bn);if(d<0)return;const q=S.R7[seat],gk=clamp(g_*1.35-.05*seat),r=q.r*1.06*(1-gk),a=an+2.2*gk*gk,z=mix(q.z,HZ,gk),at=(a_,r_)=>[Math.cos(a_)*r_,Math.sin(a_)*r_,z];
   const I=(.2+.6*dec(d,.3)+.5*gk)*S.rest*out,col=mixc(LC[seat],ICE,.25);line(C,arcPts(at,a-.11-.5*gk,a+.11,r,16),col,I,1);const n=C.proj(at(a+.11,r));if(n)sprite(n,6+6*gk,col,I*1.3)})}
 function build(t,S){VN=0;KX=S.C.hx;KY=S.C.hy;SCOC=0;XC=0;const C=S.C,b=C.b,RE=S.rest,hI=Math.min(1.8,S.hI);SW=S.sweep;
  /* ---- far field: faint reticle layers behind and in front, for depth ---- */
  const lit=seg(t,0,1.2,IO)*RE,far=1-.9*seg(b,13,14.6,IO),HU=S.hush,HQ=Math.sqrt(HU);
  const sc=mix(1,.86,S.go),lift=r=>{let v=0;for(const[R,w]of S.rip){const x=(r*sc-R*sc)/30;v=Math.max(v,w*Math.exp(-x*x))}return v};
  NOW=t;CC=[C.cx,C.cy];THEAD=null;SUCK=true;mograph(t,S,lift);early(t,S);SUCK=false;inhale(t,S);
  SUCK=true;
  [[-12.5,3.4,.04,40],[-8.6,2.3,.07,40],[-6.9,.95,-.11,24],[-2.0,2.15,.05,60],[.9,2.35,-.06,30]].forEach(([z,r,sp,n],j)=>{const at=plane(z,0,0),a=spin(t,sp,sp*.4);
    XC=z<-6||z>.5?5:2;for(let k=0;k<3;k++){const a0=a+k*TAU/3+j;line(C,arcPts(at,a0,a0+1.25,r,36),CY_,.13*lit*far,.9)}XC=0});
  SUCK=false;
  /* ---- the seven seats ---- */
  for(const q of S.R7){const i=q.i,at=plane(q.z,q.tilt,q.ax),col=LC[i],k=soulK([q.r,0,q.z]),v=q.v*RE*k*HU*(1+.3*lift(72+29.4*i));
   if(v>.002){
    /* the string: one clean line. it rings as a tight standing wave, then snaps to a true circle */
    const N=420,n=14+4*i,pr=C.proj([q.r,0,q.z]),ps=pr?pr.s:150,tt=tb(TUNE[i]);
    let kick=0;for(const bk of STRIKE){const d=t-tb(bk);if(d>=0&&d<.6)kick=Math.max(kick,Math.exp(-d/.09))}
    const own=Math.exp(-Math.max(0,t-tb(STRIKE[i]))/.16),snap=1-seg(t,tt-.04,tt+.16,OVS);
    const apx=(b<4?4.5:2.6+8*own+1.6*kick)*Math.max(1,Math.pow(ps/150,.5));
    let ne=0,nt=0;{const w_=WAKE.find(q_=>q_[1]===i);for(const bn of[w_?w_[0]:-9,STRIKE[i],TUNE[i]]){const d_=t-tb(bn);if(bn>-9&&d_>=0){const e_=Math.min(1,d_/.03)*Math.exp(-d_/.24);if(e_>ne){ne=e_;nt=d_}}}}
    const amp=(b>=14?0:(3.2+4.5*ne)*ne*Math.max(1,Math.pow(ps/150,.5)))/ps*Math.cos(nt*34);
    const env=a=>{if(q.ww>8)return 1;const da=Math.atan2(Math.sin(a-q.wa),Math.cos(a-q.wa));return clamp((q.ww-Math.abs(da))/.16+.5)};
    const P=[];for(let m=0;m<=N;m++){const a=m/N*TAU,pk=.3+.7*Math.pow(.5+.5*Math.cos(a-i*1.9-(i%2?-2.2:2.2)*t),3);P.push(at(a,q.r+amp*pk*Math.sin(n*a+i)))}
    const vf=v*(1.17-.075*i);line(C,P,mixc(col,ICE,.02+.14*q.fl),m=>1.2*vf*env(m/N*TAU),swell(i,t)>.3?3:1.75,true);
    const key=clamp(S.hI-.35,0,1.4)+.8*q.fl;const Pi=[];for(let m=0;m<=200;m++)Pi.push(at(m/200*TAU,q.r-3.4/ps));line(C,Pi,mixc(ICE,col,.3),m=>.34*vf*key*env(m/200*TAU),1,true);
   }
   /* one pane of glass per seat: it indexes on the drum and sits inside the gap, never across a neighbour */
   const h=q.hud*RE*k*HU;if(h>.002){band(C,at,q.a1*1.4+i*2.4,q.a1*1.4+i*2.4+.8,q.r*1.012,q.r*1.035,col,.10*h*(1-.6*seg(b,13,15)));
     const a0=q.a2+i*1.7;line(C,[at(a0,q.r*.975),at(a0,q.r*1.025)],ICE,.45*h,.8);line(C,[at(a0+2.4,q.r*.975),at(a0+2.4,q.r*1.025)],ICE,.3*h,.8)}}
  /* ---- 108 nodes: each star is an instrument, lit on its note ---- */
  const POS=new Map();
  for(const s of STARS){if(t<s.t)continue;const i=s.seat,q=S.R7[i],tt=tb(TUNE[i]),go=seg(t,tt-tb(.35),tt+tb(.55),bz(.45,-.25,.2,1.22));
   const ang=s.slot+(i%2?-1:1)*spin(t,.05,.0),T=plane(q.z,q.tilt,q.ax)(ang,q.r),wk=(1-clamp(go))*.05*Math.sin(t*.9+s.ph);
   const p=[s.from[0]+(T[0]-s.from[0])*go+wk,s.from[1]+(T[1]-s.from[1])*go,s.from[2]+(T[2]-s.from[2])*clamp(go)];POS.set(s,p);
   const pr=C.proj(p);if(!pr)continue;const d=t-s.t;
   let re=0;for(const[rt_,seat]of REPLAY)if(seat===i){const e=t-rt_;if(e>=0&&e<1)re=Math.max(re,Math.exp(-e/.22))}
   const ig=Math.exp(-d/.3),settle=mix(1,.9,seg(b,14.2,16,IO)),I=(.66*settle+2.2*ig+re*(1.1+.5*s.m)*settle+.12*S.pl)*pr.fog*RE*soulK(p)*HQ*(1+.5*lift(72+29.4*i));
   const c=mixc(LC[i],ICE,.15+.6*ig),co=pr.coc,size=(6.5+4*s.m*(1-.5*clamp(go))+2.5*seg(b,13,14))*clamp(pr.s/170,.8,2.1),pop=1+.9*Math.max(0,spring(d,.14,19));
   if(co<6)sprite(pr,size*(1.8+.5*re)*pop+co*2,c,I*1.4);else sprite(pr,co*1.3+size*.5,c,I*.4,1);
   if(d<.55&&co<12){const u=d/.55,rr=(9+27*OUT(u))/pr.s;                /* the note rings out: a small ring in the star's own plane */
     line(C,arcPts((a,r)=>[p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r,p[2]],0,TAU,rr,28),mixc(LC[i],ICE,.4),.18*(1-u)*(1-u)*RE,.8,true)}
   const g_=Math.max(ig,re*.45);if(false){const L_=(12+36*g_)/pr.s;line(C,[[p[0]-L_,p[1],p[2]],[p[0]-L_*.25,p[1],p[2]],[p[0]+L_*.25,p[1],p[2]],[p[0]+L_,p[1],p[2]]],ICE,m=>(m%3?.75:0)*g_*RE,.6)}}
  /* ---- story threads: Root, Sacral, Heart, Perception, Crown, back to Root, and each one down to the core ---- */
  {const SEATS=[0,1,3,5,6],ANG=SEATS.map((_,k)=>Math.PI/2+k*TAU*2/5),DRAW=[[11,.5],[12.5,.45],[13,.3],[13.25,.35],[13.5,.5]],turn=spin(t,.035,.0)-spin(tb(20),.035,.0);
   const anchor=k=>{const q=S.R7[SEATS[k]];return plane(q.z,q.tilt,q.ax)(ANG[k]+turn,q.r)};
   const quadB=(A,M,B,e,N)=>{const P=[];for(let m=0;m<=N;m++){const u=m/N*e,v=1-u;P.push([0,1,2].map(j=>v*v*A[j]+2*u*v*M[j]+u*u*B[j]))}return P};
   const settle=mix(1,.6,seg(b,14.6,16.5,IO)),hitp=b>=14?dec(t-tb(14),.45):0,solo=1+1.5*(1-HU),TH=[];
   /* the drawn path follows the head; after the seat the whole thread is taken into the core */
   const keep=1-seg(t,10.9,12.0,bz(.55,0,.8,.45)),pull=p=>[p[0]*keep,p[1]*keep,mix(HZ,p[2],keep)],thI=seg(keep,0,.15)*(1-.45*seg(t,9.8,10.9,IO));
   const seatPath=k=>{const nx=(k+1)%5,qa=S.R7[SEATS[k]],qb=S.R7[SEATS[nx]];return Array.from({length:61},(_,m)=>{const u=m/60,an=ANG[k]+turn+u*TAU*2/5,su=u*u*(3-2*u),r=mix(qa.r,qb.r,su)*(1-.36*Math.sin(Math.PI*u));
      const za=plane(qa.z,qa.tilt,qa.ax)(an,r)[2],zb=plane(qb.z,qb.tilt,qb.ax)(an,r)[2];return pull([Math.cos(an)*r,Math.sin(an)*r,mix(za,zb,su)])})};
   const PATH=[0,1,2,3,4].map(seatPath);{const A=anchor(0),a=ANG[0]+turn,M=[Math.cos(a+1.15)*S.R7[0].r*.62,Math.sin(a+1.15)*S.R7[0].r*.62,(A[2]+HZ)*.5];PATH.push(quadB(A,M,[0,0,HZ],1,60).map(pull))}
   const AT=[10,11,12.5,13,13.25,13.5,13.62];let head=null;
   PATH.forEach((full,k)=>{const t1=tb(AT[k+1]),dur=Math.min(.6,tb(AT[k+1]-AT[k])*.92),u=seg(t,t1-dur,t1,bz(.6,-.08,.3,1));if(u<=0){if(t>=t1-dur-.14&&t<t1-dur)head={full,u:0,col:LC[SEATS[k%5]],look:true};return}
     const n=Math.max(2,Math.ceil(u*60)),P=Array.from({length:n+1},(_,m)=>{const x=u*60*m/n,i0=Math.min(59,x|0),f=x-i0;return[0,1,2].map(j=>mix(full[i0][j],full[i0+1][j],f))});TH.push(full);
     const age=1-.62*seg(t,t1+.04,t1+.4,IO)*(1-seg(t,9.31,9.4)),lead=1+.7*(age-.38)/.62*(1-seg(t,9.1,9.33,IO));
     const c0=LC[SEATS[k%5]],c1=k<5?LC[SEATS[(k+1)%5]]:ICE,tc=m=>mixc(c0,c1,clamp(m/n*u));
     line(C,P,tc,.05*settle*solo*RE*thI*age,8);line(C,P,tc,(.68*settle+.5*hitp)*RE*thI*(1+.35*(1-HU))*age,(1.6+1.2*(1-HU))*(t<9.33?lead:1));
     if(u<1)head={full,u,col:c1}});
   /* the head: it arrives, rests, looks to where it is going, goes, settles */
   if(t>=tb(10)&&t<tb(13.75)){if(!head){let k=0;for(let j=0;j<AT.length;j++)if(t>=tb(AT[j]))k=j;head=k===0?{full:PATH[0],u:0,col:LC[0]}:{full:PATH[Math.min(k,PATH.length)-1],u:1,col:k<6?LC[SEATS[k%5]]:ICE}}
     const born=seg(t,tb(10),tb(10)+.15,IO)*(1-seg(t,tb(13.62),tb(13.75),IO)),pos=u=>{const x=clamp(u)*60,i0=Math.min(59,x|0),f=x-i0;return C.proj([0,1,2].map(j=>mix(head.full[i0][j],head.full[i0+1][j],f)))};
     for(let n=14;n>=1;n--){const uu=head.u-n*.022;if(head.u>=1||uu<0)continue;const p=pos(uu);if(p)sprite(p,17-n*.7,mixc(head.col,ICE,.25),1.5*(1-n/15)*born*RE)}
     const p=pos(head.u),q_=pos(head.u>=1?.98:head.u+.04),o_=pos(head.u>=1?.94:head.u);if(p){sprite(p,70,mixc(head.col,ICE,.45),3.2*born*RE);sprite(p,24,ICE,4.0*born*RE);sarc(p.x,p.y,18,0,TAU,mixc(head.col,ICE,.3),.8*born*RE,1.4,24);
       if(q_&&o_){const h_=Math.atan2(q_.y-o_.y,q_.x-o_.x),tip=polar(p.x,p.y,33,h_),l=polar(p.x,p.y,25,h_+.42),r_=polar(p.x,p.y,25,h_-.42);line(SS,[[l[0],l[1],0],[tip[0],tip[1],0],[r_[0],r_[1],0]],ICE,.9*born*RE,1.5)}
       THEAD=[p.x,p.y,born]}}
   /* travelling pulses: each replayed note sends a bead down a thread */
   REPLAY.forEach(([rt_,seat],j)=>{const d=t-rt_;if(rt_<tb(11.1)||d<0||d>.46||!TH.length)return;const P=TH[(seat+j)%TH.length],u=IO(d/.46);
     for(let n=0;n<7;n++){const v=u-n*.028;if(v<0)break;const p=C.proj(P[Math.round(v*(P.length-1))]);if(p)sprite(p,(11-n)*1.5,mixc(LC[seat],ICE,.55-n*.07),(1.5-n*.2)*RE*p.fog*(1-seg(d,.36,.46,IO))*(1-S.dim))}});
   SEATS.forEach((seat,k)=>{const beat=DRAW[(k+4)%5][0],born=k===0?10:beat,e=seg(t,tb(born)+.05,tb(born)+.75,IO);if(t<tb(born))return;
     const A=pull(anchor(k)),a=ANG[k]+turn,q=S.R7[seat],M=[Math.cos(a+1.15)*q.r*.62,Math.sin(a+1.15)*q.r*.62,(A[2]+HZ)*.5],N=70;
     const end=[Math.cos(a+1.9)*.035,Math.sin(a+1.9)*.035,HZ],P=quadB(A,pull(M),end,e,N),run=1-((t*.6+k*.23)%1.3);
     if(e>0)line(C,P,m=>mixc(LC[seat],ICE,.1*m/N),m=>mix(.35,1,seg(b,13.9,14.1))*solo*keep*(.46*settle+.45*hitp+1.0*Math.exp(-Math.pow((m/N*e-(1-run))/.05,2)))*RE*(1-.45*m/N),1.05+.8*(1-HU));
     const p=C.proj(A);if(p){const pop=1+.9*Math.max(0,spring(t-tb(born),.16,18)),rr=(k===0&&b>=14?1.25:1)*7.5*pop/p.s;
       line(C,arcPts((an,r)=>[A[0]+Math.cos(an)*r,A[1]+Math.sin(an)*r,A[2]],0,TAU,rr,30),mixc(LC[seat],ICE,.2),(.95+hitp)*RE*thI,1.2,true);
       sprite(p,13*pop,mixc(LC[seat],ICE,.35),(1.0+hitp)*RE*p.fog*thI)}})}
  traces(t,S);
  /* ---- the laws layer: 21 ticks grouped 2,2,4,4,3,3,3, bracketed, with a 108-division scale outside ---- */
  {const at=plane(0,.0,0),on=seg(b,3,5,IO)*RE*(.35+.65*HU),full=seg(b,12.6,14);
   TICKS.forEach(T=>{const e=seg(t,T.t-.05,T.t+.16,OVS),fl=dec(t-T.t,.3),hitw=b>=14?Math.exp(-Math.pow((t-tb(14)-.16-T.seat*.022-T.k*.008)/.1,2)):0;
     let v=.1+.55*clamp(e)+.9*fl*clamp(e)+1.0*hitw+.5*lift(262);if(b>=14.5)v*=1-.22*bump(b,14.4,15.3);
     const r0=1.5,r1=1.5+.095*(.35+.65*e)*(1+.1*hitw);const P=[at(T.a,r0),at(T.a,mix(r0,r1,.5)),at(T.a,r1)];
     line(C,P,mixc(ICE,CY_,.3),v*on*.9,1.2);const n=C.proj(at(T.a,1.462));if(n)sprite(n,6+10*fl,mixc(LC[T.seat],ICE,.25),(clamp(e)*.9+fl)*on*n.fog)});
   let k0=0;LAWS.forEach((n,seat)=>{const a0=TICKS[k0].a-.06,a1=TICKS[k0+n-1].a+.06;k0+=n;const e=seg(t,tb(TUNE[seat])+.1,tb(TUNE[seat])+.55,IO);if(e<=0)return;const m=(a0+a1)/2,hw=(a1-a0)/2*e;
     line(C,arcPts(at,m-hw,m+hw,1.66,24),mixc(LC[seat],ICE,.15),(.55+.8*dec(t-tb(TUNE[seat]),.4))*on,1.1);
     band(C,at,m-hw,m+hw,1.462,1.645,LC[seat],.030*on)});
   const sa=spin(t,.03,.012)-spin(tb(20),.03,.012);
   for(let k=0;k<108;k++){const a=k/108*TAU+sa,e=seg(t,tb(11)+k*.012,tb(11)+k*.012+.3,OUT),big=k%9===0;if(e<=0)continue;line(C,[at(a,1.69),at(a,1.69+(big?.042:.022)*e)],CY_,(big?.55:.3)*on*e,.8)}
   const oa=spin(t,-.11,-.09),oe=seg(b,11.6,13.6,OUT)*on;
   if(oe>0){for(let k=0;k<3;k++){const a0=oa+k*TAU/3;line(C,arcPts(at,a0,a0+1.5*oe,1.765,60),CY_,.34*oe,.9);band(C,at,a0+.1,a0+.1+.5*oe,1.74,1.758,CY_,.09*oe)}
     line(C,arcPts(at,0,TAU,1.795,240),CY_,.07*oe,.7,true)}}
  /* ---- the soul light's mechanism: three gimbal rings in true 3D, a seven-part collar, fine spokes ---- */
  {const c=C.proj([0,0,HZ]),px=S.hr/c.s,close=S.close,I=S.hI*S.ember*seg(t,0,.4,IO)*(.55+.45*HU),det=.35+.65*clamp((S.hr-18)/60);
   const gim=(rr,ta,sp,ph,col,v,w)=>{const P=[];for(let k=0;k<=110;k++){const a=k/110*TAU,x=Math.cos(a)*rr*px,y=Math.sin(a)*rr*px*Math.cos(ta),z=Math.sin(a)*rr*px*Math.sin(ta),g=ph+spin(t,sp,sp*.25),cg=Math.cos(g),sg=Math.sin(g);P.push([x*cg-y*sg,x*sg+y*cg,HZ+z])}
     line(C,P,col,m=>v*I*(.35+.65*Math.pow(.5+.5*Math.cos(m/110*TAU*2-t*3*sp),3)),w,true)};
   const fold=seg(b,13,14.4,IO);
   gim(1.05,mix(1.15,0,fold),.9,0,ICE,.75,.9);gim(1.38,mix(-.9,0,fold),-.6,2.1,CY_,.6*det,.9);gim(1.75,mix(.7,0,fold),.38,4.2,CY_,.45*det*(1-.8*fold),.8);
   const at=plane(HZ,0,0);
   for(let i=0;i<7;i++){const a0=i*TAU/7+spin(t,.3,.1),open=1+.16*Math.max(0,spring(t-tb(TUNE[i]),.2,14));
     line(C,arcPts(at,a0,a0+TAU/7*.66,.74*px*open,14),mixc(LC[i],ICE,.1),.95*I*(1-.75*fold),1.3);
     band(C,at,a0+.04,a0+TAU/7*.62,2.0*px*open,2.22*px*open,mixc(CY_,LC[i],.4),.10*I*close)}
   /* seven circles, one per seat: the same flower the Story face has at its centre */
   const fine=.3+.7*clamp((S.hr-22)/80),mini=clamp((S.hr-20)/50),grow=seg(b,3.5,6,IO)*.6+.4,I2=I*grow;
   for(let i=0;i<7;i++){const a=i*TAU/7-Math.PI/2+spin(t,.14,.05)-spin(tb(20),.14,.05),cx_=Math.cos(a)*.62*px,cy_=Math.sin(a)*.62*px,pl_=1+.12*Math.max(0,spring(t-tb(TUNE[i]),.18,16));
     line(C,arcPts((an,r)=>[cx_+Math.cos(an)*r,cy_+Math.sin(an)*r,HZ],0,TAU,.66*px*pl_,56),LC[i],.62*I2,.75,true);
     const n=C.proj([Math.cos(a)*1.28*px,Math.sin(a)*1.28*px,HZ]);if(n)sprite(n,4+5*fine,mixc(LC[i],ICE,.3),.9*I2)}
   /* micro rings, counter-turning: dashes, graduations, a heptagram */
   const dash=(r,count,len,sp,col,v,w)=>{const a=spin(t,sp,sp*.4);for(let k=0;k<count;k++){const a0=a+k*TAU/count;line(C,arcPts(at,a0,a0+TAU/count*len,r*px,6),col,v*I2,w)}};
   dash(1.36,42,.45,.5,ICE,.34,.6);dash(1.52,7,.8,-.22,CY_,.5*fine,.7);dash(.98,21,.55,-.6,CY_,.42*mini,.55);dash(.34,14,.5,.9,ICE,.55*mini,.55);
   const star=(r,step,sp,v,col)=>{const a=spin(t,sp,sp*.3),P=[];for(let k=0;k<=7;k++){const an=a+k*step*TAU/7;P.push([Math.cos(an)*r*px,Math.sin(an)*r*px,HZ])}
     const Q=[];for(let k=0;k<7;k++)for(let m=0;m<8;m++)Q.push([0,1,2].map(j=>P[k][j]+(P[k+1][j]-P[k][j])*m/8));Q.push(P[7]);line(C,Q,col,v*I2,.5,false)};
   star(1.28,3,.07,.30*fine,ICE);star(.50,2,-.2,.55*mini,WARM);
   for(let k=0;k<84;k++){const a=k/84*TAU+spin(t,-.08,-.03),l=k%12?.05:.13;if(fine<.45&&k%3)continue;line(C,[at(a,1.64*px),at(a,(1.64+l*fine)*px)],ICE,.42*I2*fine,.55)}
   /* hair filaments from the pin to the collar, with light in them */
   for(let k=0;k<21;k++){const a=k/21*TAU+spin(t,.05,.02),P=[],run=(t*.8+k*.618)%1;for(let m=0;m<=14;m++){const u=m/14,an=a+Math.sin(u*Math.PI)*.34*(k%2?1:-1),r=(.22+.76*u)*px;P.push([Math.cos(an)*r,Math.sin(an)*r,HZ+Math.sin(u*Math.PI)*px*.25*(k%3-1)])}
     line(C,P,k%3?ICE:WARM,m=>(.14+.9*Math.exp(-Math.pow((m/14-run)/.09,2)))*I2*fine,.45)}
   if(close>.02){const a=spin(t,-.16,-.06);
     for(let k=0;k<72;k++){const an=a+k/72*TAU,l=k%6?.09:.24;line(C,[at(an,2.42*px),at(an,(2.42+l)*px)],ICE,.5*close*I,.7)}
     for(let k=0;k<4;k++){const a0=-a*1.7+k*Math.PI/2;line(C,arcPts(at,a0,a0+.9,2.9*px,30),CY_,.45*close*I,.9);line(C,[at(a0+.9,2.9*px),at(a0+.9,3.2*px),at(a0+1.12,3.34*px)],CY_,.35*close*I,.8);const n=C.proj(at(a0+1.12,3.34*px));if(n)sprite(n,9,ICE,.7*close*I)}}}
  /* motes in the soul's light */
  SUCK=true;
  if(QUAL<2)for(const m of NEAR){const x=((m[0]+t*m[3])%2100+2100)%2100-90,y=m[1]-t*m[4]+14*Math.sin(t*.7+m[5]);sprite({x,y},m[2]*3.2,m[5]>3?CY_:ICE,(.022+.026*m[6])*seg(t,0,1.4,IO)*RE*(1-S.dim)*(1+1.4*lift(Math.hypot(x-C.cx,y-C.cy))),0)}
  for(let di=0;di<DUST.length;di+=1<<QUAL){const m=DUST[di];const p=[m.p[0]+.05*Math.sin(t*.4+m.s*9),m.p[1]+.03*t*m.s*.3,m.p[2]+.04*t*m.s],q=C.proj(p);if(!q)continue;const co=q.coc,I=(.05+.17*m.s*m.s)*q.fog*RE*soulK(p)*seg(t,0,1.5,IO)*(1-S.dim)*(1-.75*seg(b,13,14.5));
   if(co<4)sprite(q,4+4*m.s+co,ICE,I*1.6);else sprite(q,Math.min(18,co*1.3),CY_,I*.3,1)}
  hud(t,S);SUCK=false}
 function scene(t,S,V){const C=S.C,u=PS.u;gl.useProgram(PS.p);
  gl.uniform2f(u('hp'),C.hx,C.hy);gl.uniform2f(u('ctr'),C.cx,C.cy);gl.uniform2f(u('par'),C.P[0],-C.P[1]);gl.uniform1f(u('time'),hazeT(t));gl.uniform1f(u('htime'),hazeT(t));gl.uniform1f(u('inh'),inhK(t));gl.uniform4f(u('view'),V.ox,V.oy,V.w/SC.w,SC.h);
  {const a=new Float32Array(16),k=new Float32Array(12);lamps(t,S).forEach(([x,y,r,v,seat],i)=>{a.set([x,y,r,v*S.rest],i*4);k.set(LC[seat],i*3)});gl.uniform4fv(u('lamp'),a);gl.uniform3fv(u('lcol'),k)}gl.uniform1f(u('close_'),S.close);for(const k of ['hr','hI','rest','ember'])gl.uniform1f(u(k),S[k]);
  gl.uniform4fv(u('seeds'),S.seeds.flat());
  gl.uniform4fv(u('rc'),S.R7.flatMap(q=>{const p=C.proj([q.r,0,q.z]),R=p?Math.hypot(p.x-C.cx,p.y-C.cy):0,v=Math.min(1.6,q.v)*S.rest*S.hush*(1-.8*S.dim);return[LC[q.i][0]*v,LC[q.i][1]*v,LC[q.i][2]*v,R]}));
  {const a=new Float32Array(12);S.rip.forEach((r,i)=>{a[i*2]=r[0]*mix(1,.86,S.go);a[i*2+1]=r[1]*(1-S.dim)});gl.uniform2fv(u('rip'),a)}
  gl.uniform1f(u('dotA'),S.logo*(1-seg(t,12.36,12.56,IO)));gl.uniform1f(u('dim'),S.dim);gl.uniform4fv(u('dt'),S.dt.flat());gl.uniform2fv(u('dotI'),S.dotI);pass(SC);
  build(t,S);gl.useProgram(SP.p);gl.uniform4f(gl.getUniformLocation(SP.p,'vr'),V.ox,V.oy,V.w,V.h);gl.bindVertexArray(SP.vao);gl.bindBuffer(gl.ARRAY_BUFFER,SP.buf);gl.bufferData(gl.ARRAY_BUFFER,VB.subarray(0,VN),gl.DYNAMIC_DRAW);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.drawArrays(gl.TRIANGLES,0,VN/8);gl.disable(gl.BLEND);gl.bindVertexArray(null)}
 const LC0=LC.map(c=>c.slice()),MONO=lin('#8FBEDD');
 const firstNote=i=>{const w=WAKE.find(q=>q[1]===i);return tb(Math.min(w?w[0]:99,STRIKE[i]))};
 function colourAt(t){for(let i=0;i<7;i++){const k=seg(t,firstNote(i)-.03,firstNote(i)+.22,IO);for(let j=0;j<3;j++)LC[i][j]=mix(MONO[j],LC0[i][j],k)}}
 /* V: the view onto film space {ox,oy,w,h,bars}. H_: the hand off {dial,fade} */
 function draw(t,V,H_){
  colourAt(t);const b=t/BEAT,S=state(t),upp=V.w/CW;LS=S;
  WMUL=clamp(upp*.8,1,1.8);
  scene(t,S,V);
  const named=b>=14.6&&S.logo>0;
  if(named){drawName(t,S);bind(1,uiT);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,ui)}
  gl.useProgram(PM.p);bind(0,SC.t);bind(1,uiT);gl.uniform1i(PM.u('a'),0);gl.uniform1i(PM.u('u'),1);gl.uniform1f(PM.u('rest'),named?S.rest:0);gl.uniform2f(PM.u('res'),CW,CH);gl.uniform4f(PM.u('view'),V.ox,V.oy,upp,CH);pass(HDR);
  gl.useProgram(PD.p);gl.uniform1i(PD.u('a'),0);for(let i=0;i<6;i++){bind(0,i?MIP[i-1].t:HDR.t);gl.uniform2f(PD.u('res'),MIP[i].w,MIP[i].h);gl.uniform1f(PD.u('first'),i?0:1);pass(MIP[i])}
  gl.useProgram(PU.p);gl.uniform1i(PU.u('a'),0);
  for(let i=4;i>=0;i--){gl.bindFramebuffer(gl.FRAMEBUFFER,MUP[i].f);gl.viewport(0,0,MUP[i].w,MUP[i].h);gl.useProgram(PD.p);
    bind(0,MIP[i].t);gl.uniform2f(PD.u('res'),MUP[i].w,MUP[i].h);gl.uniform1f(PD.u('first'),0);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.useProgram(PU.p);bind(0,i===4?MIP[5].t:MUP[i+1].t);gl.uniform2f(PU.u('res'),MUP[i].w,MUP[i].h);gl.enable(gl.BLEND);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.BLEND)}
  const src=[(S.C.hx-V.ox)/V.w,1-(S.C.hy-V.oy)/V.h];
  gl.useProgram(PSH.p);bind(0,MIP[1].t);gl.uniform1i(PSH.u('a'),0);gl.uniform2f(PSH.u('res'),SHT.w,SHT.h);gl.uniform2fv(PSH.u('src'),src);pass(SHT);
  gl.useProgram(PF.p);bind(0,HDR.t);bind(1,MUP[0].t);bind(2,SHT.t);const f=PF.u;gl.uniform1i(f('a'),0);gl.uniform1i(f('bl'),1);gl.uniform1i(f('sh'),2);bind(3,MIP[1].t);gl.uniform1i(f('tg'),3);
  gl.uniform1f(f('bloom'),.085+.04*S.hit);gl.uniform1f(f('shaftK'),QUAL<2?mix(.07,.03,seg(b,13,14))*(1-.6*S.close)*S.rest:0);
  const bp=V.bars?barK(t)/1080*CH:0;gl.uniform2f(f('bar'),bp,bp);gl.uniform1f(f('ev'),.14*seg(t,12.9,14.3,IO)*(1-S.dim)+.2*S.hit-1.25*S.dim-.55*seg(t,9.07,9.2,IO)*(1-seg(t,9.31,9.36)));gl.uniform1f(f('streak'),0);gl.uniform1f(f('ca'),b>=10&&b<11.5?1.2*dec(t-tb(10),.35):0);gl.uniform1f(f('vig'),1);gl.uniform1f(f('satv'),(1-.5*S.dim)*(.9+.14*seg(t,6.67,9.33,IO)-.17*seg(t,11.2,13.4,IO)));
  gl.uniform1f(f('frame'),Math.round(t*30)%997);gl.uniform1f(f('rest'),S.rest);gl.uniform1f(f('ember'),S.ember);
  const sn_=seg(t,12.4,14.3,IO)*(1-S.dim);gl.uniform3f(f('lift'),(mix(2,5,S.dim)+8*sn_)/255,(mix(5,5,S.dim)+16*sn_)/255,(mix(11,8,S.dim)+24*sn_)/255);gl.uniform2f(f('src'),S.C.hx,S.C.hy);gl.uniform2f(f('vc'),960,mix(mix(540,CYEND+40,seg(b,11,14,IO)),561,S.go));
  gl.uniform2f(f('res'),CW,CH);gl.uniform4f(f('view'),V.ox,V.oy,upp,CH);gl.uniform1f(f('fade'),H_.fade);
  const far=Math.hypot(Math.max(960-V.ox,V.ox+V.w-960),Math.max(561-V.oy,V.oy+V.h-561));
  gl.uniform1f(f('t_'),t);gl.uniform1f(f('isDial'),H_.dial?1:0);gl.uniform1f(f('turn'),H_.dial&&t>LAND?seg(t,LAND,LAND+.72,bz(.6,-.18,.2,1.12))*TAU/7:0);
  gl.uniform1fv(f('rk[0]'),[0,1,2,3,4,5,6].map(i=>restK(t,i)));gl.uniform1f(f('tail'),H_.dial?seg(t,15.66,16.28,IO):seg(t,15.05,16.28,IO));
  gl.uniform1f(f('farK'),Math.min(1,1150/far));
  gl.uniform1f(f('bR'),mix(230,1620,seg(t,14.12,15.2,bz(.5,0,.3,1))));gl.uniform1f(f('bS'),mix(90,460,seg(t,14.12,14.7,OUT)));
  gl.uniform1f(f('open_'),seg(t,14.12,14.55,IO));gl.uniform1f(f('glow'),seg(t,14.02,14.36,IO)*(1-seg(t,14.7,15.2,IO)));
  gl.uniform1f(f('core'),seg(t,14.0,14.33,IO)*(1-seg(t,14.36,14.8,OUT)));gl.uniform1f(f('pool_'),seg(t,13.7,14.35,IO)*(1-seg(t,14.45,14.9,IO)));
  pass(null);gl.flush()}
 /* the umlaut dots going home, the seed circles and the seven glints, drawn over the film in film space */
 function overlay(g2,t,V,H_){g2.setTransform(1,0,0,1,0,0);g2.clearRect(0,0,g2.canvas.width,g2.canvas.height);if(t<12.36||t>=16.3)return;
  const k=g2.canvas.width/V.w;g2.setTransform(k,0,0,k,-V.ox*k,-V.oy*k);g2.globalAlpha=H_.fade;
  homeDots(g2,t);
  if(H_.dial&&t>LAND){glints(g2,t,k);seed(g2,t,k)}
  g2.globalAlpha=1;g2.shadowBlur=0}
 function homeDots(o2,t){if(t<12.36||t>14.3||!LS)return;const k=NAMEW/655.5,nx=960-NAMEW/2+2*k,ny=NAMEY-66*k,tx=LS.C.hx,ty=LS.C.hy;
  o2.save();o2.globalCompositeOperation='lighter';
  LOGO.d.forEach(([x,y,r],j)=>{const x0=nx+x*k,y0=ny+y*k,r0=r*k,side=j?1:-1,t0=12.62+.07*j,t1=13.87+.05*j;
   const at=tt=>{const hop=7*bump(tt,12.3+.07*j,12.45+.07*j)-24*Math.sin(Math.PI*seg(tt,12.43+.07*j,t0+.02,IO)),u=seg(tt,t0,t1,bz(.55,0,.35,1)),v=1-u,mx=x0+side*230,my=mix(y0,ty,.45);
     return[v*v*x0+2*u*v*mx+u*u*tx,v*v*y0+2*u*v*my+u*u*ty+hop]};
   const al=seg(t,12.36,12.56,IO)*(1-seg(t,t1-.02,t1+.14,IO));
   if(al>0){for(let n=16;n>=0;n--){const tt=t-n*.018;if(tt<12.4&&n)continue;const[px,py]=at(tt),q=1-n/17,u=seg(t,t0,t1),R=r0*(n?.75*q:1)*(1-.35*u)*(1-.28*bump(t,12.3+.07*j,12.44+.07*j));
      o2.fillStyle=`rgba(255,${n?200:226},${n?140:180},${al*(n?.22*q:1)})`;o2.beginPath();o2.arc(px,py,R,0,TAU);o2.fill()}
    const[px,py]=at(t),G=o2.createRadialGradient(px,py,0,px,py,r0*4.5);G.addColorStop(0,`rgba(255,205,140,${.45*al})`);G.addColorStop(1,'rgba(255,205,140,0)');o2.fillStyle=G;o2.beginPath();o2.arc(px,py,r0*4.5,0,TAU);o2.fill()}
   const d=t-t1;if(d>0&&d<.4){o2.strokeStyle=`rgba(255,225,180,${.55*(1-d/.4)*(1-d/.4)})`;o2.lineWidth=1.3;o2.beginPath();o2.arc(tx,ty,8+40*OUT(d/.4)+4*j,0,TAU);o2.stroke()}});
  o2.restore()}
 /* each seat's note rests its own ring, centre outward; the ticks come last */
 function restK(t,i){return i===0?seg(t,14.72,15.18,IO):seg(t,15.03+.09*(i-1),15.45+.09*(i-1),IO)}
 function seed(o2,t,k){const al=seg(t,14.42,14.52,IO)*(1-seg(t,15.25,15.85,IO));if(al<=0)return;o2.save();o2.lineCap='round';
  o2.fillStyle=`rgba(22,32,60,${.55*al*seg(t,14.6,14.9,IO)*(1-restK(t,0))})`;o2.beginPath();o2.arc(960,561,43,0,TAU);o2.fill();
  const arc=(x,y,r,u,a0,col)=>{if(u<=0)return;o2.strokeStyle=col;o2.shadowColor=col;o2.shadowBlur=8*k;o2.globalAlpha=al*.9;o2.lineWidth=1.3;o2.beginPath();o2.arc(x,y,r,a0,a0+TAU*u);o2.stroke();
   if(u<1){o2.fillStyle='#fff';o2.beginPath();o2.arc(x+Math.cos(a0+TAU*u)*r,y+Math.sin(a0+TAU*u)*r,1.8,0,TAU);o2.fill()}};
  ['#8ccbe0','#a9a0e0','#bd92d2','#e29a94','#e0c682','#93d6b4'].forEach((col,j)=>{const a=(-85+60*j)*Math.PI/180;arc(960+Math.cos(a)*20.75,561+Math.sin(a)*20.75,20.75,seg(t,14.44+.045*j,14.84+.045*j,bz(.5,0,.2,1)),a+Math.PI,col)});
  arc(960,561,41.5,seg(t,14.62,15.08,bz(.5,0,.2,1)),-Math.PI/2,'#e8e4f0');o2.restore()}
 function glints(g2,t,k){g2.save();g2.globalCompositeOperation='lighter';g2.lineCap='round';
  [42,66,93,119,145.5,169,191].forEach((r,i)=>{const d=t-(14.95+.09*i);if(d<0||d>.45)return;const env=Math.sin(Math.PI*Math.pow(d/.45,.6)),a=-Math.PI*.95+2.3*OUT(d/.45),h=COL[i],c=[1,3,5].map(j=>Math.round(mix(parseInt(h.slice(j,j+2),16),255,.3)));
   g2.shadowColor=`rgb(${c})`;g2.shadowBlur=12*k;
   for(let n=0;n<12;n++){g2.strokeStyle=`rgba(${c},${.9*env*Math.pow((n+1)/12,1.6)})`;g2.lineWidth=1.4+1.6*(n/11);g2.beginPath();g2.arc(960,561,r,a+n*.13,a+(n+1)*.13);g2.stroke()}
   g2.strokeStyle=`rgba(${c},${.22*env})`;g2.lineWidth=1.2;g2.beginPath();g2.arc(960,561,r,0,TAU);g2.stroke()});
  g2.restore()}

 function rngS(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}

 return{render:draw,overlay,size,quality:n=>{QUAL=n},go:goK,
  counts:{rings:state(12).R7.length,ticks:TICKS.length,dots:LOGO.d.length,laws:LAWS.slice(),addresses:ADDR.slice(),stars:STARS.length,seats:COL.slice()},
  free:()=>{const x=gl.getExtension('WEBGL_lose_context');VB=null;if(x)x.loseContext()}};
}
