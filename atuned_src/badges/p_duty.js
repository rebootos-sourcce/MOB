/* duty */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Duty',COL=[236,200,140],W=[255,244,222];
/* the keeper: hood, back, hem and a staff arm holding one lantern. swing tilts the lantern */
function keeper(x,y,s,o){o=o||{};var f=function(p){return xf(bz(p),x,y,o.a||0,s,o.flip);},q=o.q===undefined?1:o.q,al=o.al===undefined?1:o.al,sw=o.sw||0,l=o.lean||0;
 var back_=f([[30+l,-300],[-50+l,-310],[-90+l*.6,-230],[-80,-180]]).concat(f([[-80,-180],[-140,-100],[-160,40],[-150,200]])),front=f([[30+l,-300],[80+l,-270],[70+l,-210],[30+l*.8,-190]]).concat(f([[30+l*.8,-190],[60,-60],[50,80],[70,200]]));
 HK.solid(back_.concat(front.slice().reverse()),'#110E0A');br(back_,8*s,COL,{q:q,a:al,t:'even'});br(front,6*s,COL,{q:q,a:al});br(f([[-150,200],[-90,230],[0,180],[70,200]]),6*s,COL,{q:q,a:al});br(f([[40+l,-276],[0+l,-260],[0+l,-220],[30+l,-190]]),3.4*s,W,{q:q,a:al*.8});
 br(f([[20,-140],[70,-100],[110,-110],[150,-140]]),6*s,W,{q:q,a:al});
 var hand=f([[150,-140],[150,-140],[150,-140],[150,-140]])[0];lantern(hand[0],hand[1],s,sw,{q:q,a:al,lit:o.lit});
 br(f([[-60,206],[-64,240],[-50,262],[-20,266]]),5*s,W,{q:q,a:al});br(f([[20,196],[24,240],[40,262],[72,264]]),5*s,W,{q:q,a:al});}
function lantern(x,y,s,sw,o){o=o||{};var f=function(p){return xf(bz(p),x,y,sw,s);},q=o.q===undefined?1:o.q,al=o.a===undefined?1:o.a,lit=o.lit===undefined?1:o.lit;
 br(f([[0,0],[0,10],[0,20],[0,30]]),3.4*s,W,{q:q,a:al});br(f([[-34,30],[-12,16],[12,16],[34,30]]),5*s,COL,{q:q,a:al});br(f([[-34,30],[-52,60],[-52,90],[-30,116]]),5*s,COL,{q:q,a:al});br(f([[34,30],[52,60],[52,90],[30,116]]),5*s,COL,{q:q,a:al});br(f([[-30,116],[-12,124],[12,124],[30,116]]),5*s,COL,{q:q,a:al});
 var c=f([[0,82],[0,82],[0,82],[0,82]])[0];glow(c[0],c[1],330*s*(1+.05*HK.w(3)),[255,190,100],.55*lit*al);br(f([[0,104],[-24,88],[-10,62],[0,48]]),4*s,W,{a:al*lit});br(f([[0,48],[10,62],[24,88],[0,104]]),4*s,W,{a:al*lit});dot(c[0],c[1]+6*s,9*s,W,al*lit,7);}
function road(y,hw,q){S([[-hw,y+10],[-hw*.3,y-6],[hw*.3,y+8],[hw,y-4]],4,COL,{q:q,a:.7});}
function rain(t,hw,n,k,slant){for(var i=0;i<n;i++){var x=((i*173.3)%(2*hw))-hw,y=((i*97.1+t*520)%900)-460;br([[x+slant,y-60],[x,y]],2.4,[190,200,215],{a:k*(.3+.4*((i*7)%10)/10)});}}
var FR=[
 function(p,t,hw){road(330,hw,rm(p,0,.3));var u=io(rm(p,.2,.9));keeper(-260+230*u,120-Math.abs(Math.sin(u*9))*14,.8,{q:rm(p,0,.35),lit:rm(p,.5,.75),sw:Math.sin(u*9)*.12});br(E(230,-270,90,90,-1.2,3.3),6,W,{a:.8,t:'mid'});br(E(196,-292,78,78,-.6,2.3),3,COL,{a:.6});for(var i=0;i<(hw>600?18:9);i++)dot((((i*263)%(2*hw))-hw),-400+(i*97)%330,3,W,.5+.3*Math.sin(t*2+i),3);},
 function(p,t,hw){road(340,hw,1);var k=rm(p,.15,.6);[-260,-130,10,150].forEach(function(y,i){var x=-hw+((t*420+i*300)%(hw*2));C([[-hw,y+60],[-200,y-10],[100,y+30],[260,y-30],[330,y-80],[270,y-100],[250,y-60]],3.4,[200,205,215],{a:.55*k,q:rm(p,.15+i*.08,.75+i*.08),t:'head'});});
   keeper(-40,130,.8,{lean:40*k,sw:-.7*k+Math.sin(t*9)*.18*k});},
 function(p,t,hw){road(340,hw,1);rain(t,hw,hw>600?150:60,rm(p,.1,.5),70);keeper(-40,130,.8,{lean:26,a:.02,sw:-.2+Math.sin(t*5)*.06});for(var i=0;i<7;i++){var k=(t*1.3+i*.29)%1,x=-360+i*120;br(E(x,352,40*k+6,8*k+2),2,[190,200,215],{a:(1-k)*.8*rm(p,.3,.7)});}},
 function(p,t,hw){var u=io(rm(p,.1,.8)),vx=60,vy=-190;[-1,1].forEach(function(d){S([[vx+d*520,470],[vx+d*260,180],[vx-d*60,40],[vx,vy]],5,COL,{a:.7,q:rm(p,0,.45),t:'even'});});S([[-hw,vy],[-200,vy-20],[240,vy+16],[hw,vy-6]],2.6,COL,{a:.4,q:rm(p,0,.4)});keeper(60-20*u,230-150*u,.62-.34*u,{});[0,1,2,3].forEach(function(i){br([[60+i*4,440-i*86],[60+i*4,400-i*86]],3,W,{a:.35*rm(p,.4,.8)});});},
 function(p,t,hw){var u=io(rm(p,.1,.7));glow(0,0,600,[255,190,100],.18+.18*u);S([[-hw,150],[-360,110],[-210,30],[-90,-90]],9,COL,{q:rm(p,0,.35),t:'even'});S([[-hw,330],[-330,270],[-150,120],[-40,-70]],9,COL,{q:rm(p,0,.35),t:'even'});[0,1,2,3].forEach(function(i){S([[-110+i*6,-90+i*32],[-60,-126+i*34],[10,-128+i*36],[56,-92+i*40]],7,i%2?COL:W,{q:rm(p,.2,.55),t:'mid'});});lantern(-8,-86,2.6,Math.sin(t*1.3)*.04,{});}
];
FR.crop=[[1.25,0,60],[1.35,30,80],[1.35,30,80],[1.2,30,30],null];
/* the turn: pull back, and every lamp is a stop on somebody's road home, and the windows light up */
function roadT(){return this.T||(this.T=track(bz([[-90,820],[260,800],[560,720],[690,620],[820,520],[960,470],[1150,485],[1340,500],[1420,400],[1520,345],[1620,290],[1780,320],[1900,300],[2020,280],[2080,250],[2190,238]],60)));}
function FIN(u,t){var cx=1200,i,q=io(rm(u,0,.45)),lamps=rm(u,.25,.85),homes=rm(u,.6,1),T=roadT.call(roadT),L=HK.O.loop;
 for(i=0;i<130;i++){var x=(i*197.9)%2400,y=(i*53.7)%200;dot(x,y,1.5+(i%11===0?1.5:0),W,rm(u,.2,.7)*(.35+.4*Math.abs(Math.sin(i+HK.ph()/2))),3);}
 br(E(560,104,48,48,-1.2,3.3),5,W,{a:.8*q});br(E(542,92,42,42,-.6,2.3),2.6,COL,{a:.6*q});
 S([[0,330],[300,200],[520,300],[800,210]],3,COL,{a:.3,q:q});S([[800,210],[1100,320],[1380,120],[1700,220]],3,COL,{a:.3,q:q});S([[1700,220],[1900,150],[2150,250],[2400,190]],3,COL,{a:.3,q:q});
 function edge(d){var p=[],j;for(j=0;j<=120;j++){var s=j/120,v=T.at(s*T.L),w=d*(64-52*s);p.push([v.x+v.ty*w,v.y-v.tx*w]);}return p;}
 br(edge(1),5,COL,{q:q,t:'even'});br(edge(-1),5,COL,{q:q,t:'even'});
 /* the lamps the keeper lit, one after the next, to the last house */
 for(i=0;i<10;i++){var s=.14+i*.087,v=T.at(s*T.L),k=back(rm(lamps,i*.075,i*.075+.25));if(k<=0)continue;var h=150-112*s,side=i%2?1:-1,x=v.x+side*(86-60*s),y=v.y,br_=1+.12*(L===null?0:Math.max(0,Math.sin(TAU*(L-i/11))));
   br([[x,y],[x,y-h*.5],[x,y-h]],3.6-s*1.8,COL,{a:.9,t:'even'});br([[x,y-h],[x-side*14*(1-s),y-h-12*(1-s)],[x-side*30*(1-s),y-h]],2.6,COL,{a:.9});var lc=i===0?W:mix(W,SEATS[(i-1)%7],.45);glow(x-side*30*(1-s),y-h+8,120*(1-s*.6)*k*br_,[255,190,100],.5);dot(x-side*30*(1-s),y-h+8,(13-8*s)*k*br_,lc,1,7);}
 function home(x,y,s,j){var k=rm(homes,j*.08,j*.08+.35),f=function(p){return p.map(function(v){return [x+v[0]*s,y+v[1]*s];});};br(f([[-80,0],[-80,-90],[0,-160],[80,-90],[80,0],[-80,0]]),4*s+1,COL,{a:.85,q:rm(u,.2,.7),t:'even'});br(f([[36,-126],[36,-160],[58,-160],[58,-108]]),2.4,COL,{a:.7*rm(u,.4,.8),t:'even'});
   [[-40,-60],[34,-60]].forEach(function(w_,m){var on_=rm(k,m*.3,m*.3+.6);if(on_<=0)return;var p=f([[w_[0]-16,w_[1]-18],[w_[0]+16,w_[1]-18],[w_[0]+16,w_[1]+18],[w_[0]-16,w_[1]+18],[w_[0]-16,w_[1]-18]]),c=f([w_])[0],warm=1+.1*HK.w(1,j/6+m*.2);glow(c[0],c[1],80*s*on_*warm,[255,196,110],.6);br(p,3,W,{a:on_,t:'even'});br([p[0],p[2]],1.6,COL,{a:on_*.8});});
   for(var m=0;m<3;m++){var a=L===null?.33*m:(L+m/3)%1;dot(x+47*s+Math.sin(a*TAU)*9,y-170*s-a*70*s,3*s+1,[200,205,215],.4*Math.sin(Math.PI*a)*k,3);}}
 home(2200,236,.9,0);home(1680,220,.55,1);home(1100,380,.62,2);home(300,520,1,3);home(1960,600,1.15,4);home(1440,640,.85,5);
 /* the keeper, at the start of it, still walking */
 var bob=4*HK.w(4);keeper(150,650+bob*.5,.52,{sw:.08*HK.w(2),al:1});
 for(i=0;i<40;i++){var gx=520+i*46+(i%3)*14,gy=800-(i%4)*8;S([[gx,gy+20],[gx,gy],[gx+6,gy-14],[gx+16+HK.w(1,i/13)*5,gy-22]],2,COL,{a:.4*q,t:'head'});}}

pic('duty',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
