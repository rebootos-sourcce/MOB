/* responsibility */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
/* the scarab: a few strokes, seen from the side, against one great circle */
var BG={walk:[[[-70,8],[-150,-6],[-192,70],[-240,84]],[[20,22],[2,76],[-22,100],[-66,100]],[[112,10],[176,30],[192,92],[240,96]]],
 push:[[[-70,0],[-200,-78],[-296,-40],[-352,-62]],[[20,20],[-16,92],[8,138],[-34,156]],[[112,10],[190,34],[214,96],[270,106]]]};
function scarab(x,y,ang,s,o){o=o||{};var col=o.col||YEL,w=o.w||1,q=o.q===undefined?1:o.q,f=function(p){return xf(p,x,y,ang,s,o.flip);},al=o.a===undefined?1:o.a;
 var ely=f(bz([[-200,2],[-214,-104],[-116,-170],[-12,-166],[36,-164],[64,-146],[76,-120]])),pro=f(bz([[76,-120],[132,-144],[196,-100],[204,-34]])),
   headp=f(cr([[204,-40],[252,-44],[282,-22],[314,-30],[298,-6],[322,4],[294,10],[304,28],[262,22],[222,22],[190,10]],8)),bel=f(bz([[190,10],[100,44],[-100,44],[-200,2]]));
 if(o.dark)HK.solid(ely.concat(pro,headp,bel),'#080808');
 br(ely,8*w,col,{q:q,a:al});br(bel,4.6*w,col,{q:q,a:al});br(pro,6.4*w,col,{q:q,a:al});br(headp,4.4*w,col,{q:q,a:al,t:'even'});
 br(f(bz([[76,-118],[98,-76],[98,-20],[74,16]])),3*w,col,{q:q,a:al});if(!SM)br(f(bz([[-190,-12],[-108,-70],[-4,-84],[80,-62]])),2.4*w,col,{q:q,a:.75*al});
 var E=f([[232,-14]])[0];dot(E[0],E[1],5.4*w,col,al*q,4);
 br(f(bz([[248,-42],[262,-84],[286,-100],[326,-98]])),3*w,col,{q:q,a:al});if(!SM)br(f(bz([[326,-98],[344,-104],[350,-116],[346,-128]])),3*w,col,{q:q,a:al,t:'head'});
 (o.legs||BG.walk).forEach(function(j){br(f(cr(j,10)),5*w,col,{q:q,a:al,t:'head'});});}
/* legs that step: each foot swings on its own beat */
function step(L,ph,amp){return L.map(function(j,i){var s=Math.sin(ph+i*2.1),l=Math.max(0,Math.cos(ph+i*2.1));return j.map(function(v,k){var m=k/3;return [v[0]+s*amp*m,v[1]-l*amp*.7*m];});});}
function mixL(a,b,k){return a.map(function(j,i){return j.map(function(v,n){return [v[0]+(b[i][n][0]-v[0])*k,v[1]+(b[i][n][1]-v[1])*k];});});}
function ball(x,y,r,rot,o){o=o||{};var col=o.col||YEL,q=o.q===undefined?1:o.q;br(circ(x,y,r,rot+2.2,rot+2.2+TAU*.995),o.w||7,col,{q:q});if(SM)return;
 [[.82,.2,1.6],[.6,2.3,1.1],[.36,4.1,1.7]].forEach(function(c){br(circ(x,y,r*c[0],rot+c[1],rot+c[1]+c[2]),2.4,col,{q:q,a:.7});});
 [[.3,1],[.7,3.4],[.5,5.3],[.88,4.4]].forEach(function(c){dot(x+Math.cos(rot+c[1])*r*c[0],y+Math.sin(rot+c[1])*r*c[0],3,col,.7*q,3);});dial(x,y,r*1.07,col,.2*q,72,rot);}
function slope(p,a,w){br(cr(p,24),w||4,YEL,{a:a===undefined?1:a});}
function yOn(p,x){var c=cr(p,24),i=1;while(i<c.length-1&&c[i][0]<x)i++;var a=c[i-1],b=c[i];return a[1]+(b[1]-a[1])*cl((x-a[0])/((b[0]-a[0])||1));}
function arcs(x,y,r,a0,a1,n,al){for(var i=0;i<n;i++)br(circ(x,y,r+i*40,a0+i*.1,a1-i*.1),3.4-i*.8,YEL,{a:(.8-i*.22)*al});}
var REAR=[[[-70,8],[-172,18],[-188,82],[-226,100]],[[20,22],[36,112],[-54,150],[-92,186]],[[112,10],[196,40],[262,30],[316,8]]];
var BEETLE={key:'beetle',name:'Responsibility',col:YEL,caps:['It turns away.','The ball rolls back.','It puts its shoulder to it.','The hill.','The top.'],frames:[
 function(p,t,hw){slope([[-hw,250],[-hw*.32,240],[hw*.36,252],[hw,236]],.8,3);ball(130,-60,300,.3,{q:rm(p,0,.35)});
   var w=io(rm(p,.25,1)),x=-90-200*w,ph=w*16;scarab(x,180+Math.sin(ph*2)*3,.02,SM?.72:.52,{flip:true,w:.8,legs:step(BG.walk,ph,34),q:rm(p,0,.3)});
   [0,1,2,3].forEach(function(i){var dx=-70+i*-48+40;if(dx>x+110)dot(dx,232,4-i*.6,YEL,.8-i*.15,3);});},
 function(p,t,hw){var G=[[-hw,hw*.66],[-240,250],[40,100],[300,-90],[hw,-hw*.42]],r=io(rm(p,.1,.95)),bx=230-190*r,by=yOn(G,bx)-196;slope(G,1,4);ball(bx,by,190,1.7-r*2.2);arcs(bx,by,226,-1.3,.15,3,rm(p,.2,.5));
   var run=io(rm(p,.1,.95)),sx=-150-150*run;scarab(sx,yOn(G,sx)-86,.5,SM?.8:.7,{flip:true,w:.9,legs:step(BG.walk,run*20,46),q:rm(p,0,.25)});},
 function(p,t,hw){var push=io(rm(p,.25,.9)),heave=Math.sin(t*7)*3*push,bx=540+36*push;ball(bx,-100,500,.9+.14*push,{w:10,q:rm(p,0,.35)});slope([[-hw,310],[-hw*.3,296],[hw*.3,318],[hw,324]],.85,4);
   var in_=out(rm(p,0,.3));scarab(-236-200*(1-in_)+40*push+heave,84+heave*.4,.3-.06*push,SM?1.5:1.45,{w:1.15,legs:[[[-70,8],[-178,-2],[-190,94],[-258,112]],[[20,22],[-44,82],[-42,148],[-104,156]],[[112,10],[126,84],[70,132],[114,146]]]});
   var fl=rm(p,.3,.5);if(fl>0){[[-30,-30],[-4,40],[-42,100]].forEach(function(q,i){br([[q[0]+200,q[1]-80+i*14],[q[0]+148,q[1]-80+i*26]],3.4,YEL,{t:'head',a:fl});});[[-430,300],[-470,250],[-400,262]].forEach(function(q,i){var k=(t*1.6+i*.33)%1;dot(q[0]-k*60,q[1]-Math.sin(k*3.14)*40,6,YEL,fl*(1-k),3);});}},
 function(p,t,hw){var G=[[-hw,390+(hw-500)*.1],[-260,326],[-40,196],[180,30],[340,-108],[hw,-160]],u=io(rm(p,.12,1)),bx=20+110*u,by=yOn(G,bx)-158;slope(G,1,5);ball(bx,by,155,2.6+u*1.6);
   var x=bx-268,y=yOn(G,x)-72;scarab(x,y,-.55,SM?.74:.62,{flip:true,w:.9,legs:step(BG.push,u*18,26),q:rm(p,0,.25)});[[-82,126],[-122,150],[-94,156]].forEach(function(q,i){dot(x+q[0],y+q[1],5,YEL,.9*rm(p,.2,.4),3);});},
 function(p,t,hw){var G=[[-hw,450+(hw-500)*.05],[-250,372],[0,296],[250,372],[hw,450]],u=io(rm(p,.2,.8)),lift=back(rm(p,.55,.95));slope(G,1,5);ball(8,-120-124*u-Math.sin(t*2)*4*lift,192,3.6+t*.05);
   scarab(-22,150-34*u,-.6-.82*u,SM?.9:.82,{w:1,legs:mixL(BG.walk,REAR,u),q:rm(p,0,.25)});
   var k=rm(p,.65,.9);if(k>0)[-2.7,-2.2,-.95,-.45].forEach(function(a){br([[8+Math.cos(a)*232,-244+Math.sin(a)*232],[8+Math.cos(a)*(232+68*k),-244+Math.sin(a)*(232+68*k)]],3,YEL,{t:'head',a:.8*k});});}
],
/* the turn: it sets the ball at the crest, the circle lights and lifts, and it stands with its arms still up */
final:function(t,u){var g=HK.g(),L=HK.O.loop;var i,G=[[-20,840],[300,790],[620,728],[860,692],[1010,684],[1200,704],[1500,760],[1900,738],[2420,790]];
  var climb=io(rm(u,0,3.6)),lit=io(rm(u,3.7,5)),rise=io(rm(u,3.9,6)),stand=io(rm(u,3.8,5.2)),ry=rm(u,4.7,7.2);
  var x=160+(978-160)*climb,footY=yOn(G,x+48*stand),bx0=x+228,by0=yOn(G,bx0)-118,cx=bx0+(1400-bx0)*rise,cy=by0+(318-by0)*rise,R=118+142*rise;
  glow(cx,cy,900,YEL,.2*lit);
  for(i=0;i<84;i++){var a=i*TAU/84,col=SEATS[[0,1,2,3,4,5,6,5,4,3,2,1][Math.floor(i/7)%12]],r0=R+52,r1=r0+(i%7===3?820:i%2?150:330)*out(ry*1.5-rnd(i)*.5)*(L===null?1:1+.09*Math.sin(TAU*(L-i/12)));if(ry<=0)break;br([[cx+Math.cos(a)*r0,cy+Math.sin(a)*r0],[cx+Math.cos(a)*r1,cy+Math.sin(a)*r1]],i%7===3?3:1.6,col,{t:'head',a:(i%7===3?.95:.7)*rm(ry,0,.3)});}
  if(lit<1){g.save();g.globalAlpha=1-lit;ball(cx,cy,R,2.6+climb*5);g.restore();}
  if(lit>0){g.save();var gr=g.createRadialGradient(cx,cy,0,cx,cy,R);gr.addColorStop(0,A([255,246,214],.98*lit));gr.addColorStop(.6,A([255,214,120],.86*lit));gr.addColorStop(1,A(YEL,.6*lit));g.beginPath();g.arc(cx,cy,R,0,6.2832);g.fillStyle=gr;g.fill();g.restore();
    glow(cx,cy,R*1.7,YEL,(.4+.07*HK.w(1))*lit);br(circ(cx,cy,R,2.2,2.2+TAU*.997),10,YEL,{t:'even',a:lit});[[.82,.2,1.6],[.6,2.3,1.1],[.36,4.1,1.7]].forEach(function(c){br(circ(cx,cy,R*c[0],3.6+c[1]+t*.02,3.6+c[1]+c[2]+t*.02),3,[190,130,40],{a:.6*lit});});
    dial(cx,cy,R+28,YEL,.55*lit,96,t*.02);dial(cx,cy,R+150,YEL,.2*lit,180,-t*.012);}
  br(cr(G,30),5,YEL,{});
  var sz=.75+.13*stand,y=footY-((1-stand)*78+stand*180)*(sz/.75)+4*HK.w(2)*stand,ang=-.55*(1-stand)-1.42*stand;
  var up=[[[-70,8],[-172,18],[-188,82],[-226,100]],[[20,22],[36,112],[-54,150],[-92,186]],[[112,10],[190,88],[264,132],[350,132]]];
  var push=step(BG.push,climb*26,26*(1-rm(u,3.4,3.7)));
  scarab(x,y,ang,sz,{flip:stand<.5,dark:true,w:1.15,legs:mixL(push,up,stand)});
  if(stand>.5){var far=[[112,10],[176,104],[232,176],[322,200]];br(xf(cr(far,10),x,y,ang,sz),3.4,YEL,{t:'head',a:.6*rm(stand,.5,1)});
    var k=rm(u,5.4,6);[[0,0],[1,26],[2,-24]].forEach(function(q){br([[x+170+q[1]*.6,y-232+q[1]],[x+196+q[1]*.6,y-244+q[1]*1.25]],3,YEL,{t:'head',a:.85*k});});}
  dust(200,900,1200,420,1200,400,YEL,.5*lit,t);
 }};

var NM='Responsibility',COL=YEL,FR=BEETLE.frames,FIN=function(u,t){BEETLE.final(t,u*7.4);};

pic('responsibility',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
