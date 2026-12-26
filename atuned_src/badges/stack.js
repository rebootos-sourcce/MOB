/* The complexes and the hyper complexes, 26 December. One window, one turn,
   the singles' hand. A complex is a plain object or gesture held by one small
   light for each saboteur in it, in that saboteur's own color. A hyper complex
   is one larger shape with its complexes set round it as small drawings.
   u is the turn: 0 the pattern holding, 1 let go. They share one file because
   a hyper complex draws its complexes with the complexes' own code. */
var HK=HAND,O=HK.O,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,glow=HK.glow,eye=HK.eye,dot=HK.dot,W=[244,240,232],TA=Math.PI*2;
/* ---- the motion: a breath back, out past the mark, a touch back, rest ---- */
function seq(u,k){if(u<=0)return k[0][1];for(var i=1;i<k.length;i++)if(u<=k[i][0]){var a=k[i-1],b=k[i];return a[1]+(b[1]-a[1])*io((u-a[0])/(b[0]-a[0]));}return k[k.length-1][1];}
function J(u){return seq(u,[[0,0],[.16,-.13],[.46,1.12],[.63,.95],[.77,1.02],[.88,1]]);}
function cl(x){return x<0?0:x>1?1:x;}
function mx(a,b,k){return a+(b-a)*k;}
/* squash on the breath, stretch on the way, squash on the landing, rest.
   (x,y) is the foot that stays put */
function squash(u,x,y,fn){var s=seq(u,[[0,0],[.16,.07],[.34,-.08],[.52,.06],[.68,-.025],[.84,0]]),g=HK.g();
 g.save();g.translate(x,y);g.scale(1+s,1-s);g.translate(-x,-y);fn();g.restore();}
/* straight runs, filled in so the brush keeps its corners */
function pl(p,w,c,o){var q=[p[0]],j,m;for(j=1;j<p.length;j++)for(m=1;m<=14;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/14,p[j-1][1]+(p[j][1]-p[j-1][1])*m/14]);
 var k={t:'even'},n;for(n in o)k[n]=o[n];br(q,w,c,k);}
function cv(p,w,c,o){br(bz(p),w,c,o);}
function el(x,y,rx,ry,w,c,o){var k={t:'even'},n;for(n in o)k[n]=o[n];br(E(x,y,rx,ry),w,c,k);}
function bead(x,y,r,c,a){if(a<=0)return;HK.fill(E(x,y,r,r),c,a);el(x,y,r,r,2.4,HK.tint(c,W,.35),{a:a});}
function star(x,y,r,c,w,o,n,inner){var p=[],i;n=n||5;for(i=0;i<=n*2;i++){var a=-1.5708+i*Math.PI/n,d=i%2?r*(inner||.44):r;p.push([x+Math.cos(a)*d,y+Math.sin(a)*d]);}pl(p,w,c,o);}
function mir(p){return p.map(function(v){return [-v[0],v[1]];});}
function ground(c,x0,x1,y){pl([[x0,y],[x1,y]],2.6,c,{a:.85});}

/* ================= the objects. c color, u turn ================= */
var OBJ={
/* a puppet's cross lets its strings go, and the doll stands */
'dominance enforcement':function(c,u){var k=J(u),n=cl(1-k),q=rm(u,.4,.7),by=-280-90*k,t=.2*n,cs=Math.cos(t),sn=Math.sin(t),R=function(x,y){return [x*cs-y*sn,by+x*sn+y*cs];};
 pl([R(-200,0),R(200,0)],4.4,c);pl([R(0,-80),R(0,70)],4.4,c);
 var dy=mx(-10,70,k),hip=[0,dy+110],neck=[0,dy-30],foot=300;
 squash(u,0,foot,function(){
  el(0,dy-90,52,52,4.2,c);pl([neck,hip],4.4,c);
  var hl=[-mx(170,110,k),dy+mx(-70,110,k)],hr=[mx(170,110,k),dy+mx(-100,110,k)];
  pl([hl,[-mx(100,60,k),dy+mx(20,40,k)],[0,dy]],3.8,c);pl([hr,[mx(100,60,k),dy+mx(-10,40,k)],[0,dy]],3.8,c);
  pl([hip,[-mx(120,56,k),mx(dy+150,dy+180,k)],[-mx(60,84,k),mx(dy+240,foot,k)]],3.8,c);pl([hip,[mx(130,56,k),mx(dy+140,dy+180,k)],[mx(90,84,k),mx(dy+230,foot,k)]],3.8,c);
  [[-1,hl,-200],[1,hr,200]].forEach(function(s){
   if(n>.02)pl([R(s[2],0),[mx(s[1][0],s[2]*1.15,q),mx(s[1][1],by+170,q)]],2.4,W,{a:mx(.9,.25,q)});
   bead(s[1][0],s[1][1],13,W,1);});});
 if(n>.02)pl([R(0,70),[0,dy-142]],2.4,W,{a:n*.9});
 ground(c,-260,260,316);},
/* a hot stone thrown at someone comes back round into the hand */
'blame displacement':function(c,u){var k=J(u),n=cl(1-k),path=bz([[-110,130],[-110,-430],[190,-420],[280,-70]]),s=cl(n),i=Math.round(s*(path.length-1)),p=path[i];
 br(path,1.8,W,{a:.35,sm:0});
 [120,76,32].forEach(function(r,j){el(280,-70,r*.8,r,j?2.4:3,c,{a:.8*(.35+.65*n)});});
 /* an open hand, held up to take it back */
 squash(u,-120,350,function(){
  var finger=function(x,top,foot){var o=[[x-24,foot]],j;for(j=0;j<=8;j++){var a=Math.PI+j*Math.PI/8;o.push([x+Math.cos(a)*24,top+Math.sin(a)*24]);}o.push([x+24,foot]);return o;};
  var P=finger(-188,-20,80).concat(finger(-132,-70,80),finger(-76,-48,80),finger(-20,10,90));
  pl(P,4,c);
  pl([[-212,80],[-214,190],[-192,268],[-168,350]],4.2,c);
  pl([[4,90],[2,150],[14,160],[66,102],[96,88],[112,108],[104,134],[36,238],[-6,272],[-16,350]],4.2,c);});
 var x=p[0],y=p[1]-(k>1?(k-1)*130:0);
 glow(x,y,150,W,.3);el(x,y,54,48,4.2,W);bead(x,y,20,SEAT[0],1);
 if(n>.05)for(i=0;i<3;i++)cv([[x-20+i*20,y-70],[x-50+i*30,y-100],[x+10+i*10,y-120],[x-20+i*26,y-156]],2.4,W,{a:n*.8,t:'head',sm:i===1?2.4:0});},
/* a crown on a tall post with arrows coming in: the post comes down to earth */
'superiority persecution':function(c,u){var k=J(u),n=cl(1-k),top=mx(-70,190,k),foot=320,cy=top-18;
 squash(u,0,foot,function(){
  pl([[-84,foot],[-84,top],[84,top],[84,foot]],4.2,c);pl([[-124,top],[124,top]],4.4,c);pl([[-52,top+40],[-52,foot-20]],2,c,{a:.6,sm:0});pl([[52,top+40],[52,foot-20]],2,c,{a:.6,sm:0});
  pl([[-116,cy],[-140,cy-150],[-62,cy-84],[0,cy-176],[62,cy-84],[140,cy-150],[116,cy],[-116,cy]],4.4,W);
  bead(0,cy-190,15,W,1);bead(-146,cy-162,12,W,1);bead(146,cy-162,12,W,1);});
 ground(c,-290,290,foot);
 if(n>.02)[[-1,-250,-60],[-1,-205,120],[1,-270,-40],[1,-160,135]].forEach(function(a,j){var d=a[0],out=(1-n)*130,x=d*(300+out),y=a[1]+(j%2?20:0),tx=d*(190+out),ty=a[2]-60;
  pl([[x*1.18,y-20],[tx,ty]],3,c,{a:n});var an=Math.atan2(ty-y+20,tx-x*1.18);
  pl([[tx-Math.cos(an-.45)*54,ty-Math.sin(an-.45)*54],[tx,ty],[tx-Math.cos(an+.45)*54,ty-Math.sin(an+.45)*54]],3,c,{a:n});});},
/* a hand mirror that shows a star far bigger than the one outside */
'narcissistic':function(c,u){var k=J(u),r=mx(150,52,k),t=seq(u,[[0,-.14],[.16,-.2],[.46,.05],[.63,-.02],[.8,0]]),g=HK.g();
 g.save();g.translate(0,300);g.rotate(t);g.translate(0,-300);
 el(0,-90,190,218,4.6,c);el(0,-90,160,188,2,c,{a:.7,sm:0});
 pl([[-30,128],[-38,300],[38,300],[30,128]],4.2,c);el(0,330,48,30,3.4,c);
 cv([[-110,-190],[-86,-230],[-44,-256],[-10,-260]],2.6,W,{a:.7});
 glow(0,-80,r*1.7,W,.22);star(0,-80,r,W,3.4);g.restore();
 glow(-300,190,120,W,.3);star(-300,190,52,W,3);},
/* the knight's move, hidden as a dashed line, made in the open */
'machiavellian tactics':function(c,u){var k=J(u),n=cl(1-k),hop=-Math.sin(cl((u-.16)/.5)*Math.PI)*70,i;
 squash(u,-90,290,function(){var y=hop,P=function(p){return p.map(function(v){return [v[0]-90,v[1]+y];});};
  cv(P([[-110,236],[-120,120],[-40,90],[-10,20],[-70,44],[-120,86],[-170,70],[-196,26],[-170,-20],[-90,-86],[-60,-130],[-44,-180],[-30,-236],[4,-180],[20,-176],[110,-150],[170,-20],[120,236]]),4.4,c);
  cv(P([[24,-150],[74,-110],[100,-20],[86,60]]),2,c,{a:.7,sm:0});eye(-132,-60+y);
  pl(P([[-140,236],[150,236]]),4,c);pl(P([[-160,286],[170,286]]),4.4,c);});
 ground(c,-330,330,310);
 var path=[[60,-270],[260,-270],[260,30]];
 if(n>.02)for(i=0;i<14;i++){var s=i/14,x=s<.45?mx(60,260,s/.45):260,yy=s<.45?-270:mx(-270,30,(s-.45)/.55);bead(x,yy,9,W,n*.9);}
 var q=cl((u-.3)/.45);if(q>0){pl(path,3.4,W,{q:q});pl([[228,-18],[260,30],[292,-18]],3.4,W,{a:cl(q*3-2)});}
 el(260,110,54,30,3,W,{a:.6+.4*(1-n)});},
/* a broken fence: the fallen board swings up and the rails join */
'antisocial':function(c,u){var k=J(u),n=cl(1-k),i,foot=270;
 var picket=function(x,a,hi){var cs=Math.cos(a),sn=Math.sin(a),R=function(px_,py){return [x+px_*cs-py*sn,foot+px_*sn+py*cs];};
  pl([R(-38,0),R(-38,-hi),R(0,-hi-56),R(38,-hi),R(38,0),R(-38,0)],3.8,c);};
 if(!HK.sm()){picket(-130,0,280);picket(130,0,280);}picket(-260,0,280);picket(260,0,280);
 picket(mx(-10,0,k),mx(1.12,0,k),mx(270,280,cl(k)));
 [-200,-60].forEach(function(dy){var y=foot+dy;
  pl([[-340,y],[-92,y]],3.4,c);pl([[92,y],[340,y]],3.4,c);
  pl([[-92,y],[-70,y-20],[-60,y+14],[-40,y]],2.6,W,{a:n});pl([[92,y],[68,y+22],[58,y-12],[38,y]],2.6,W,{a:n});
  var q=cl((u-.34)/.24);if(q>0)pl([[-92,y],[92,y]],3.4,c,{q:q});});
 ground(c,-350,350,foot+40);
 var g1=rm(u,.45,.8);if(g1>0){glow(0,-260,200,W,.3*g1);star(0,-260,60*g1,W,3,null,4,.3);}},
/* a pendulum swung hard both ways settles at the middle */
'oscillation':function(c,u){var a=.72*Math.cos(u*11)*Math.pow(1-u,1.8)+(u<.16?.12*Math.sin(u/.16*Math.PI):0),n=cl(1-rm(u,0,.8)),L=520,px_=0,py=-320;
 var at=function(an,l){return [px_+Math.sin(an)*l,py+Math.cos(an)*l];};
 pl([[-190,-340],[190,-340]],4.4,c);bead(0,-320,16,c,1);
 br(E(px_,py,L,L,1.5708-.72,1.5708+.72),1.8,c,{a:.5,sm:0});
 if(n>.05)[-.72,-.56].forEach(function(an,j){var p=at(an,L);el(p[0],p[1],72,72,2.4,c,{a:n*(.5-j*.2),sm:0});});
 var b=at(a,L);pl([[px_,py],at(a,L-80)],3.8,c);
 glow(b[0],b[1],190,c,.3);el(b[0],b[1],80,80,4.6,c);el(b[0],b[1],46,46,2.4,c,{a:.8,sm:0});eye(b[0],b[1]);
 pl([[0,222],[0,300]],2.6,W,{a:.5+.5*(1-n)});ground(c,-150,150,310);},
/* one ring grabbing at another with a hook, then both at rest, linked */
'abandonment reactivity':function(c,u){var k=J(u),n=cl(1-k),ax=mx(-190,-92,k),bx=mx(230,92,k),by=mx(-180,30,k);
 squash(u,ax,190,function(){el(ax,30,142,142,4.6,c);el(ax,30,108,108,2,c,{a:.6,sm:0});});
 squash(u,bx,by+142,function(){el(bx,by,142,142,4.6,W);el(bx,by,108,108,2,W,{a:.5,sm:0});});
 if(n>.03){var hx=bx-132,hy=by+56;
  cv([[ax+110,-60],[ax+170,-110],[hx-90,hy+10],[hx,hy]],3.8,c,{a:n});
  cv([[hx,hy],[hx+66,hy-34],[hx+80,hy+42],[hx+24,hy+56]],4,c,{a:n});
  [0,1,2].forEach(function(i){pl([[bx+150+i*6,by-60+i*56],[bx+200+i*6,by-84+i*62]],2.4,W,{a:n*.7,sm:0});});}
 var q=rm(u,.5,.85);if(q>0){glow(0,30,190,W,.4*q);eye(0,30,q);}
 ground(c,-300,300,310);},
/* a stiff lattice bends, and something grows through it */
'rigidity':function(c,u){var k=J(u),a=52*k,i,j,v=[-240,-80,80,240];
 var bend=function(x,y){return [x+a*Math.sin((y+240)/480*Math.PI*2)*(.5+.5*Math.cos(x/300)),y+a*.7*Math.sin((x+240)/480*Math.PI*2)-20];};
 v.forEach(function(q,m){var p=[],r=[];for(i=0;i<=40;i++){var s=-240+i*12;p.push(bend(q,s));r.push(bend(s,q));}
  var edge=m===0||m===3;br(p,edge?4.4:2.6,c,{t:'even'});br(r,edge?4.4:2.6,c,{t:'even'});});
 v.forEach(function(x){v.forEach(function(y){var p=bend(x,y);bead(p[0],p[1],mx(14,8,cl(k)),c,1);});});
 var q=cl((u-.3)/.5);if(q>0){cv([[0,190],[-8,110],[30,40],[0,-60]],3.8,SEAT[3],{q:q});
  if(q>.5){var s=rm(q,.5,1);[-1,1].forEach(function(d){cv([[4,20],[d*40*s,-40],[d*120*s,-30],[d*130*s,10]],3,SEAT[3]);cv([[d*130*s,10],[d*80*s,48],[d*30*s,48],[4,20]],3,SEAT[3]);});glow(0,-70,120,W,.4*s);bead(0,-70,28*s,W,1);}}},
/* a stage lamp on one star: the lamp turns away and the star keeps its own light */
'attention seeking':function(c,u){var k=J(u),n=cl(1-k),tilt=mx(.62,-.2,k),lx=-200,ly=-240,cs=Math.cos(tilt),sn=Math.sin(tilt),R=function(x,y){return [lx+x*cs-y*sn,ly+x*sn+y*cs];};
 pl([R(-100,-52),R(20,-52),R(96,-88),R(96,88),R(20,52),R(-100,52),R(-100,-52)],4.2,c);pl([R(20,-52),R(20,52)],2.6,c);
 pl([[lx-20,-320],[lx-20,-390]],3,c);
 if(n>.02){var a=R(96,-88),b=R(96,88);pl([a,[250,250]],2.6,W,{a:n*.85});pl([b,[-90,290]],2.6,W,{a:n*.85});HK.fill([a,[250,250],[-90,290],b],W,.08*n);}
 ground(c,-300,320,300);el(80,296,170,34,2.6,W,{a:.3+.6*n});
 squash(u,80,280,function(){glow(80,110,mx(140,260,cl(k)),W,.16+.24*cl(k));star(80,120,mx(150,128,cl(k)),W,4);eye(80,128);});
 var q=rm(u,.5,.9);if(q>0)HK.rays7(q,80,126,160,230,14);},
/* a radar sweeping for danger folds away, and the blips are only stars */
'threat scanning':function(c,u){var k=J(u),n=cl(1-rm(u,.2,.6)),ang=-.75+seq(u,[[0,0],[.16,-.45],[.6,TA+.2],[.78,TA]]),i;
 [310,206,102].forEach(function(r,j){el(0,0,r,r,j?2:4.6,c,{a:j?.55:1,sm:j?0:undefined});});
 pl([[-330,0],[330,0]],2.4,c,{a:.45,sm:0});pl([[0,-330],[0,330]],2.4,c,{a:.45,sm:0});
 if(n>.02){var f=[[0,0]];for(i=0;i<=20;i++){var a=ang-i*.045;f.push([Math.cos(a)*300,Math.sin(a)*300]);}HK.fill(f,c,.22*n);
  pl([[0,0],[Math.cos(ang)*306,Math.sin(ang)*306]],4.4,W,{a:n});}
 bead(0,0,20,W,1);
 [[150,-160,3],[-190,-60,4],[60,200,1]].forEach(function(p,j){var q=rm(u,.45+j*.08,.75+j*.08);
  if(q<1){el(p[0],p[1],44,44,2.4,W,{a:(1-q)*.8,sm:0});bead(p[0],p[1],22*(1-q),SEAT[0],1);}
  if(q>0){glow(p[0],p[1],100,SEAT[p[2]],.4*q);star(p[0],p[1],48*HK.back(q),SEAT[p[2]],3,null,4,.32);}});},
/* a fallen tent: the pole comes up and takes the weight */
'collapse':function(c,u){var k=J(u),top=mx(-20,-270,k),foot=270,bx=mx(170,0,cl(k)),sag=mx(120,0,cl(k));
 squash(u,0,foot,function(){
  cv([[-290,foot],[-190,mx(foot,(top+foot)/2,cl(k))+sag*.2],[bx-90,top+sag],[bx,top]],4.6,c);
  cv([[290,foot],[250,mx(160,(top+foot)/2,cl(k))-sag*.6],[bx+90,top+sag*.4],[bx,top]],4.6,c);
  var dw=mx(40,104,cl(k)),dh=mx(230,0,cl(k));
  pl([[bx-10,top+dh+40],[-dw,foot]],3,c);pl([[bx+10,top+dh+40],[dw,foot]],3,c);
  if(k>.5){var a=rm(u,.45,.75);glow(0,foot-80,170,W,.4*a);bead(0,foot-60,30*a,W,1);}});
 if(k<.6){pl([[0,foot],[-20,140]],4.4,W,{a:1-cl(k*1.6)});pl([[-20,140],[-150,60]],4.4,W,{a:1-cl(k*1.6)});}
 var up=cl((k-.35)*2);if(up>0){pl([[bx,top],[bx,top-96]],3.4,W,{a:up});pl([[bx,top-96],[bx+88,top-72],[bx,top-46]],3,c,{a:up});}
 ground(c,-340,340,foot);
 [[-330,-290],[330,330]].forEach(function(s){pl([[s[1]*.88,foot],[s[1],foot-40]],2.6,c,{a:.7,sm:0});});},
/* a dandelion blown every way draws its seeds back to one head */
'scatter':function(c,u){var k=J(u),i,cx=0,cy=-90,sway=seq(u,[[0,.12],[.16,.18],[.5,-.05],[.7,.02],[.85,0]]),hx=cx+sway*300;
 cv([[0,330],[-20,180],[hx*.3,60],[hx,cy]],4.6,c);
 cv([[-6,230],[-70,180],[-130,190],[-160,150]],3,c);cv([[-160,150],[-100,240],[-50,250],[-6,230]],3,c);
 bead(hx,cy,34,W,1);ground(c,-220,220,336);
 for(i=0;i<12;i++){var a=i*TA/12-1.45,hr=i%2?222:178,
  x1=hx+Math.cos(a)*hr,y1=cy+Math.sin(a)*hr,
  x0=[310,-330,200,350,-250,120,-340,60,280,-200,-90,330][i],y0=[-300,-240,-390,-60,-350,-290,-70,-400,120,80,-260,-200][i],
  s=J(cl((u-i*.012)/.9)),x=mx(x0,x1,s),y=mx(y0,y1,s),an=Math.atan2(mx(1,y-cy,cl(s)),mx((i%3)-1,x-hx,cl(s)));
  pl([[x-Math.cos(an)*62,y-Math.sin(an)*62],[x,y]],2.4,c,{a:.9});
  [-.7,0,.7].forEach(function(d){pl([[x,y],[x+Math.cos(an+d)*38,y+Math.sin(an+d)*38]],2.4,W,{sm:d?0:2.4});});
  bead(x,y,9,W,1);}},
/* a bow held drawn and iced over: it looses, and the arrow lands */
'anticipatory freeze':function(c,u){var pull=seq(u,[[0,150],[.16,190],[.3,-14],[.4,24],[.5,-8],[.6,0]]),fly=seq(u,[[0,0],[.18,-40],[.46,450],[.54,405],[.64,425]]),ice=cl(1-rm(u,.18,.42)),i;
 var bx=-130,tipX=bx-70;
 cv([[tipX,-270],[bx+90,-200],[bx+90,-80],[bx+40,0]],5,c);cv([[bx+40,0],[bx+90,80],[bx+90,200],[tipX,270]],5,c);
 pl([[tipX,-270],[tipX-pull,0],[tipX,270]],2.6,W,{sm:3});
 var tail=tipX-150+fly,head=tail+330;
 pl([[tail,0],[head,0]],3.8,W);pl([[head-60,-40],[head,0],[head-60,40]],3.8,W);
 [0,34].forEach(function(d){pl([[tail-24+d,-36],[tail+14+d,0],[tail-24+d,36]],3,c,{sm:d?0:3});});
 var t=rm(u,.3,.55);[96,58,22].forEach(function(r,j){el(320,0,r*.62,r,j?2.4:3,c,{a:.45+.55*t});});
 if(ice>0)[[-30,-190,62],[-90,170,48],[60,-60,38]].forEach(function(s,j){var o=(1-ice)*90,x=s[0]+o*(j-1),y=s[1]-o*(j===1?-1:1);
  for(i=0;i<6;i++){var a=i*TA/6+(1-ice),R=s[2];pl([[x,y],[x+Math.cos(a)*R,y+Math.sin(a)*R]],2.4,SEAT[4],{a:ice,sm:j?0:2.4});
   pl([[x+Math.cos(a-.35)*R*.72,y+Math.sin(a-.35)*R*.72],[x+Math.cos(a)*R*.5,y+Math.sin(a)*R*.5],[x+Math.cos(a+.35)*R*.72,y+Math.sin(a+.35)*R*.72]],2,SEAT[4],{a:ice*.8,sm:0});}});
 var h=rm(u,.45,.7);if(h>0){glow(330,0,160,W,.45*h);HK.rays7(h,330,0,100,160,14);}},
/* sandbags braced under a great wave that turns out to be a ripple */
'catastrophic bracing':function(c,u){var k=J(u),s=cl(k),i,j;
 var P=function(x,y){return [mx(x,x*1.05,s),mx(y,250+(y-250)*.13,s)];};
 var wv=1-cl(rm(u,.2,.55));cv([P(350,260),P(330,-140),P(170,-360),P(-60,-320)],5,c,{a:wv});cv([P(-60,-320),P(-190,-290),P(-190,-150),P(-90,-140)],5,c,{a:wv});
 cv([P(-90,-140),P(-30,-140),P(-30,-220),P(-84,-216)],3.4,c,{a:wv});
 cv([P(250,240),P(220,-90),P(90,-260),P(-30,-250)],2.6,c,{a:.75*wv});cv([P(150,250),P(130,0),P(60,-120),P(-20,-140)],2,c,{a:.6*wv,sm:0});
 for(i=0;i<3;i++)bead(P(-140-i*46,-210+i*60)[0],P(-140-i*46,-210+i*60)[1],13-i*3,W,cl(1-s*1.2));
 var lift=seq(u,[[0,0],[.16,8],[.5,-14],[.7,0]]);
 [[-280,0],[-170,0],[-60,0],[-225,1],[-115,1],[-170,2]].forEach(function(b){var x=b[0],y=240-b[1]*78+b[1]*lift;el(x,y,58,36,3.6,W);pl([[x-20,y-4],[x+20,y-4]],2,W,{a:.6,sm:0});});
 ground(c,-360,360,282);
 var q=rm(u,.45,.85);if(q>0){[0,1].forEach(function(r){var p=[];for(i=0;i<=60;i++){var x=40+i*(5-r);p.push([x,196+r*58+Math.sin(i/60*TA*2+r*.6)*18]);}br(p,3.8-r,c,{q:q});});
  glow(120,-190,210,SEAT[2],.4*q);el(120,-190,74*HK.back(q),74*HK.back(q),3.4,SEAT[2]);HK.rays7(q,120,-190,100,170,16);}},
/* a lantern gone out takes the flame again */
'meaning withdrawal':function(c,u){var k=J(u),f=cl(rm(u,.3,.5)),i,sw=seq(u,[[0,0],[.16,-.06],[.46,.05],[.63,-.025],[.8,0]]),g=HK.g();
 g.save();g.translate(0,-380);g.rotate(sw);g.translate(0,380);
 el(0,-330,54,54,3.8,c);pl([[-60,-240],[60,-240],[0,-280],[-60,-240]],3.6,c);
 pl([[-150,-190],[-90,-240],[90,-240],[150,-190],[-150,-190]],4.4,c);
 cv([[-150,-190],[-190,-40],[-180,110],[-120,220]],4.2,c);cv([[150,-190],[190,-40],[180,110],[120,220]],4.2,c);
 cv([[-60,-188],[-90,-40],[-84,110],[-52,218]],2,c,{a:.55,sm:0});cv([[60,-188],[90,-40],[84,110],[52,218]],2,c,{a:.55,sm:0});
 pl([[-150,220],[150,220],[110,290],[-110,290],[-150,220]],4.4,c);
 pl([[-34,218],[-34,130],[34,130],[34,218]],3.4,W);pl([[0,130],[0,100]],3,W);
 if(f<1){cv([[0,96],[-50,50],[40,10],[-10,-60]],2.6,W,{a:(1-f)*.55,t:'head'});}
 if(f>0){var h=200*HK.back(cl(rm(u,.3,.7)))*(1+.04*HK.w(3));glow(0,30,320,SEAT[2],.5*f);
  cv([[0,110],[-110,90],[-60,-20],[0,100-h]],4.4,SEAT[1]);cv([[0,100-h],[10,-10],[110,60],[0,110]],4.4,SEAT[1]);
  cv([[0,100],[-44,80],[-20,30],[0,110-h*.55]],2.8,SEAT[2]);cv([[0,110-h*.55],[10,40],[44,76],[0,100]],2.8,SEAT[2]);eye(0,66,f);}
 g.restore();},
/* a drawbridge pulled up tight comes down, and the light is on inside */
'retreat':function(c,u){var a=seq(u,[[0,0],[.16,-.05],[.5,1],[.6,.9],[.7,1],[.78,.975],[.86,1]]),foot=200,i;
 [-1,1].forEach(function(d){var x=d*200;
  pl([[x-86,foot],[x-86,-200],[x-100,-200],[x-100,-280],[x-58,-280],[x-58,-244],[x-22,-244],[x-22,-280],[x+22,-280],[x+22,-244],[x+58,-244],[x+58,-280],[x+100,-280],[x+100,-200],[x+86,-200],[x+86,foot]],4.2,c);
  pl([[x,-140],[x,-60]],3,W,{sm:3});});
 pl([[-114,-190],[114,-190]],3.4,c);
 var open=cl(a);if(open>.05){glow(0,70,200,W,.45*open);eye(0,70,open);}
 cv([[-96,foot],[-96,-10],[-70,-96],[0,-96]],3.6,c);cv([[0,-96],[70,-96],[96,-10],[96,foot]],3.6,c);
 var ty=mx(-86,foot+150,a),hw=mx(92,150,cl(a));
 pl([[-92,foot],[-hw,ty],[hw,ty],[92,foot]],4.4,W);
 for(i=1;i<4;i++){var s=i/4;pl([[-mx(92,hw,s),mx(foot,ty,s)],[mx(92,hw,s),mx(foot,ty,s)]],2,W,{a:.6,sm:0});}
 [-1,1].forEach(function(d){pl([[d*104,-110],[d*(hw-8),ty]],2.4,c,{a:.85,sm:0});});
 ground(c,-360,-96,foot);ground(c,96,360,foot);},
/* a heart under a measuring glass: the grid lets go and it warms */
'cold analysis':function(c,u){var k=J(u),s=cl(k),i,cx=-50,cy=-70,R=235,g=HK.g();
 squash(u,cx,cy,function(){
  el(cx,cy,R,R,4.8,c);el(cx,cy,R-30,R-30,2,c,{a:.6,sm:0});
  pl([[cx+R*.7,cy+R*.72],[cx+R*.7+40,cy+R*.72+40]],3.4,c);
  pl([[cx+R*.7+24,cy+R*.72+62],[cx+R*.7+62,cy+R*.72+24],[cx+R*.7+170,cy+R*.72+132],[cx+R*.7+132,cy+R*.72+170],[cx+R*.7+24,cy+R*.72+62]],4.2,c);
  cv([[cx-120,cy-120],[cx-94,cy-150],[cx-62,cy-170],[cx-30,cy-176]],2.6,W,{a:.7});});
 var beat=1+seq(u,[[0,0],[.5,0],[.6,.14],[.7,-.03],[.78,.07],[.9,0]]),col=HK.tint(W,SEAT[0],s);
 g.save();g.translate(cx,cy+16);g.scale(beat,beat);
 var H=bz([[0,110],[-150,10],[-150,-110],[-66,-112]]).concat(bz([[-66,-112],[-28,-112],[-4,-86],[0,-56]]),bz([[0,-56],[4,-86],[28,-112],[66,-112]]),bz([[66,-112],[150,-110],[150,10],[0,110]]));
 HK.fill(H,SEAT[0],.55*s);br(H,4,col,{t:'even'});g.restore();
 if(s<1){for(i=-2;i<=2;i++){pl([[cx-176,cy+i*66],[cx+176,cy+i*66]],1.8,W,{a:.6*(1-s),sm:0});pl([[cx+i*66,cy-176],[cx+i*66,cy+176]],1.8,W,{a:.6*(1-s),sm:0});}}
 if(s>.3)glow(cx,cy,220,SEAT[0],.4*s);},
/* a person half rubbed out: the eraser falls and the line comes back */
'self erasure':function(c,u){var k=J(u),q=cl((u-.22)/.46),i;
 var R=bz([[0,-190],[96,-176],[64,-84],[56,-74]]).concat(bz([[56,-74],[176,-50],[190,60],[214,220]])),L=mir(R);
 el(0,-258,70,74,4.6,c);br(R,4.6,c,{t:'even'});cv([[120,30],[104,130],[56,170],[100,290]],3.4,c);
 for(i=0;i<9;i++)br(L.slice(i*7,i*7+3),3.6,c,{a:(1-q)*(1-i*.04),t:'even'});
 if(q>0){br(L,4.6,c,{q:q,t:'even'});cv([[-120,30],[-104,130],[-56,170],[-100,290]],3.4,c,{q:q});}
 var drop=io(rm(u,.14,.6)),ex=mx(-232,-280,drop),ey=mx(-40,262,drop*drop),an=mx(.6,1.55,drop)+(u<.14?-.3*Math.sin(u/.14*Math.PI):0),cs=Math.cos(an),sn=Math.sin(an),T=function(x,y){return [ex+x*cs-y*sn,ey+x*sn+y*cs];};
 var ea=1-.55*rm(u,.6,.9);pl([T(-96,-42),T(96,-42),T(96,42),T(-96,42),T(-96,-42)],4,W,{a:ea});pl([T(16,-42),T(16,42)],3,W,{a:ea});
 for(i=0;i<6;i++)bead(-170+rnd(i+3)*90,20+rnd(i+9)*190,9+rnd(i)*7,W,(1-q)*.8);
 var h=rm(u,.55,.85);if(h>0){glow(0,70,200,W,.45*h);eye(0,70,h);}
 ground(c,-240,240,300);},
/* a gift with a tally tied to it: the tag comes off and the lid opens */
'sacrificial ledger':function(c,u){var k=J(u),open=cl(rm(u,.4,.62)),lid=-170*HK.back(open),tilt=-.16*open,cs=Math.cos(tilt),sn=Math.sin(tilt),R=function(x,y){return [x*cs-y*sn,-40+lid+x*sn+y*cs];};
 squash(u,0,270,function(){
  pl([[-200,-10],[-200,270],[200,270],[200,-10],[-200,-10]],4.4,c);pl([[-38,-10],[-38,270]],3,W);pl([[38,-10],[38,270]],3,W);
  pl([R(-230,-44),R(230,-44),R(230,30),R(-230,30),R(-230,-44)],4.4,c);
  cv([R(0,-48),R(-60,-170),R(-190,-120),R(0,-48)],3.8,W);cv([R(0,-48),R(60,-170),R(190,-120),R(0,-48)],3.8,W);});
 if(open>0){glow(0,-30,300,SEAT[2],.5*open);HK.rays7(rm(u,.45,.85),0,-24,40,150,18);eye(0,-30,open);}
 var fall=io(rm(u,.14,.62)),tx=mx(262,318,fall),ty=mx(100,238,fall*fall),a=seq(u,[[0,.1],[.16,-.28],[.62,1.45],[.74,1.3],[.84,1.36]]),ca=Math.cos(a),sa=Math.sin(a),T=function(x,y){return [tx+x*ca-y*sa,ty+x*sa+y*ca];};
 if(fall<.2)cv([[30,-70],[180,-110],[260,-40],[tx,ty-78]],2.4,W,{sm:2.4});
 pl([T(-50,-52),T(0,-86),T(50,-52),T(50,92),T(-50,92),T(-50,-52)],3.4,W,{a:1-.45*fall});
 [-28,-10,8,26].forEach(function(x){pl([T(x,-30),T(x,66)],2.4,W,{a:1-.55*fall,sm:0});});pl([T(-40,54),T(40,-16)],2.4,W,{a:1-.55*fall});
 ground(c,-300,360,292);},
/* a press wringing a fruit lifts, and the fruit springs round again */
'exploitation':function(c,u){var k=J(u),s=cl(k),plate=mx(56,-170,k),i,foot=250,hh=seq(u,[[0,66],[.16,54],[.46,124],[.63,92],[.77,106],[.88,100]]),rx=mx(150,104,s)+(100-hh)*.35*s,fy=foot-hh;
 pl([[-270,330],[-270,-340],[270,-340],[270,330]],4.6,c);pl([[-300,330],[300,330]],4.6,c);pl([[-190,foot],[190,foot]],4.2,c);pl([[-150,foot],[-110,330]],2.6,c);pl([[150,foot],[110,330]],2.6,c);
 pl([[0,-340],[0,plate]],4.4,W);for(i=0;i<5;i++){var y=mx(-320,plate-24,i/5);pl([[-26,y+14],[26,y-6]],2.4,W,{a:.8,sm:0});}
 pl([[-90,-376],[90,-376]],3.8,W);pl([[0,-376],[0,-340]],3.8,W);bead(-96,-376,16,W,1);bead(96,-376,16,W,1);
 pl([[-190,plate],[190,plate],[190,plate+34],[-190,plate+34],[-190,plate]],4,W);
 HK.fill(E(0,fy,rx,hh),SEAT[1],.22);el(0,fy,rx,hh,4.6,SEAT[1]);cv([[0,fy-hh],[14,fy-hh-44],[54,fy-hh-56],[84,fy-hh-46]],3.4,SEAT[3]);cv([[0,fy-hh],[22,fy-hh-12],[60,fy-hh-18],[84,fy-hh-46]],3,SEAT[3]);
 if(s<1)[[-212,230],[218,262],[-236,296],[240,206]].forEach(function(d,j){var a=(1-s);cv([[d[0],d[1]-36],[d[0]+26,d[1]+6],[d[0]-26,d[1]+6],[d[0],d[1]-36]],2.6,SEAT[1],{a:a,sm:j>1?0:2.4});});
 var q=rm(u,.55,.9);if(q>0){glow(0,fy,240,SEAT[1],.4*q);eye(-30,fy-24,q);}},
/* a measuring bar holding every shoot to one height lifts off */
'standard enforcement':function(c,u){var k=J(u),s=cl(k),foot=280,i,by=mx(10,-280,k),tilt=seq(u,[[0,0],[.16,.03],[.6,-.14],[.8,-.1]]);
 [[-200,230,-1],[0,430,0],[200,320,1]].forEach(function(p,j){var h=mx(foot-10-56,p[1],J(cl((u-j*.05)/.9))),x=p[0],ty=foot-h,bend=(1-s)*110;
  cv([[x,foot],[x-10,foot-h*.4],[x+10,foot-h*.7],[x+bend*.3,ty]],4.2,SEAT[3]);
  if(s<.9)cv([[x+bend*.3,ty],[x+bend*.7,ty-4],[x+bend,ty+8],[x+bend*1.05,ty+40]],3.4,SEAT[3],{a:1-s});
  [-1,1].forEach(function(d){var ly=foot-h*.45;cv([[x,ly],[x+d*26,ly-44],[x+d*76,ly-40],[x+d*86,ly-14]],2.8,SEAT[3]);cv([[x+d*86,ly-14],[x+d*56,ly+12],[x+d*22,ly+12],[x,ly]],2.8,SEAT[3]);});
  var f=rm(u,.45+j*.07,.75+j*.07);if(f>0){glow(x,ty,90,SEAT[[0,2,4][j]],.4*f);star(x,ty,52*HK.back(f),SEAT[[0,2,4][j]],3.2,null,6,.55);bead(x,ty,13*f,W,1);}});
 ground(c,-320,320,foot);
 var cs=Math.cos(tilt),sn=Math.sin(tilt),R=function(x,y){return [x*cs-y*sn,by+x*sn+y*cs];};
 pl([R(-300,-30),R(300,-30),R(300,30),R(-300,30),R(-300,-30)],4.4,c);
 for(i=-7;i<=7;i++)pl([R(i*38,-30),R(i*38,i%2?-8:6)],2.4,W,{a:.85,sm:0});},
/* a house front propped by a stick turns out to have rooms behind it */
'imposture':function(c,u){var k=J(u),n=cl(1-k),q=cl((u-.24)/.4),foot=270,x0=-230,x1=70;
 squash(u,-80,foot,function(){
  pl([[x0,foot],[x0,-60],[-80,-240],[x1,-60],[x1,foot],[x0,foot]],4.6,c);
  pl([[x0-20,-44],[-80,-240],[x1+20,-44]],3,c,{a:.8});
  pl([[-116,foot],[-116,120],[-44,120],[-44,foot]],3.4,W);
  [-190,-30].forEach(function(x){var lit=rm(u,.5,.75);HK.fill([[x,-10],[x+64,-10],[x+64,54],[x,54]],SEAT[2],.7*lit);pl([[x,-10],[x+64,-10],[x+64,54],[x,54],[x,-10]],2.8,W);});});
 if(q>0){pl([[-80,-240],[140,-310],[290,-130],[290,190],[x1,foot]],4.2,c,{q:q});pl([[x1,-60],[290,-130]],3.4,c,{q:q});
  [[120,0],[204,-26]].forEach(function(p){var lit=rm(u,.55,.82);if(lit>0){HK.fill([[p[0],p[1]],[p[0]+52,p[1]-16],[p[0]+52,p[1]+52],[p[0],p[1]+68]],SEAT[2],.7*lit);pl([[p[0],p[1]],[p[0]+52,p[1]-16],[p[0]+52,p[1]+52],[p[0],p[1]+68],[p[0],p[1]]],2.6,W,{a:lit});}});
  glow(60,20,320,SEAT[2],.22*q);}
 var fall=io(rm(u,.14,.55)),an=mx(-.95,0,fall*fall),L=330;
 pl([[310,foot],[310-Math.cos(an)*L*mx(.72,1,fall),foot+Math.sin(an)*L]],4,W,{a:1-.75*rm(u,.5,.8)});
 ground(c,-330,340,foot+22);}
};
/* ================= a complex: its object, and a light for each saboteur ================= */
var BEAD={2:[-44,44],3:[-86,0,86]};
function complexArt(key,cols){return function(u,t){var q=rm(u,.5,.9);
 OBJ[key](COL_OF(key),u);
 HK.ring7(rm(u,.65,1),0,0,440);
 var xs=BEAD[cols.length];cols.forEach(function(s,i){var x=xs[i],y=418-Math.abs(x)*.22,a=rm(u,.5+i*.08,.8+i*.08),c=SEAT[s];
  el(x,y,25,25,2.6,c,{sm:3});bead(x,y,mx(9,19,a),c,1);if(a>0)glow(x,y,80,c,.5*a);});};}
/* each complex: its seat color, and the seat color of each of its saboteurs */
var CXD={'dominance enforcement':[4,[2,5]],'blame displacement':[5,[2,0]],'superiority persecution':[4,[1,0]],'narcissistic':[4,[2,1,5]],
 'machiavellian tactics':[5,[1,5]],'antisocial':[5,[2,0]],'oscillation':[4,[4,1,0]],'abandonment reactivity':[0,[0,1,0]],'rigidity':[2,[4,2,5]],
 'attention seeking':[4,[4,1,1]],'threat scanning':[0,[0,5,0]],'collapse':[0,[0,6,3]],'scatter':[1,[1,1,0]],'anticipatory freeze':[0,[5,0,0]],
 'catastrophic bracing':[0,[0,0,5]],'meaning withdrawal':[0,[6,5,6]],'retreat':[0,[3,0,1]],'cold analysis':[6,[5,5,5]],'self erasure':[0,[0,1,1]],
 'sacrificial ledger':[0,[0,0,1]],'exploitation':[5,[1,2,0]],'standard enforcement':[2,[2,4,5]],'imposture':[0,[0,0,5]]};
function COL_OF(key){return SEAT[CXD[key][0]];}
var ART={};Object.keys(CXD).forEach(function(k){ART[k]=complexArt(k,CXD[k][1]);});

/* ================= a hyper complex: one shape, its complexes round it ================= */
/* a complex drawn small, in its own ring. It turns after the middle has */
function medal(key,x,y,r,u){var g=HK.g(),c=COL_OF(key);
 HK.fill(E(x,y,r,r),[9,13,16],1);el(x,y,r,r,3,c,{sm:4});
 if(HK.sm()){bead(x,y,r*.42,c,1);return;}
 var s=r/440,L=O.L,WK=O.WK;g.save();g.beginPath();g.arc(x,y,r*.97,0,TA);g.clip();g.translate(x,y);g.scale(s,s);O.L=L*s;O.WK=WK*.55;OBJ[key](c,u);O.L=L;O.WK=WK;g.restore();}
/* up to four stand in a square's corners or a row above and below; ten make a full ring */
var SPOT={2:[[-305,0],[305,0]],3:[[0,-312],[-270,190],[270,190]],4:[[-232,-232],[232,-232],[232,232],[-232,232]]};
function hyperArt(col,cx,core){return function(u,t){var c=SEAT[col],n=cx.length,i,k=rm(u,.3,.95),
 at=SPOT[n]||cx.map(function(_,j){var a=-1.5708+j*TA/n;return [Math.cos(a)*340,Math.sin(a)*340];}),r=n>4?92:n>3?112:122;
 for(i=0;i<n;i++)pl([[at[i][0]*.5,at[i][1]*.5],[at[i][0]*(1-r/Math.hypot(at[i][0],at[i][1])),at[i][1]*(1-r/Math.hypot(at[i][0],at[i][1]))]],2,c,{a:.35+.5*rm(u,.4+i*.03,.6+i*.03),sm:0});
 var g=HK.g(),z=n>4?.82:n>3?.9:1;g.save();g.scale(z,z);var oL=O.L;O.L=oL*z;core(c,u);O.L=oL;g.restore();
 for(i=0;i<n;i++){var a=io(rm(u,.3+i*.035,.62+i*.035)),b=1+.14*Math.sin(Math.PI*a);medal(cx[i],at[i][0],at[i][1],r*b,a);
  if(a>=1&&!HK.sm()){var d=Math.hypot(at[i][0],at[i][1]);bead(at[i][0]*(1-(r+16)/d),at[i][1]*(1-(r+16)/d),9,W,1);}}
 HK.ring7(rm(u,.7,1),0,0,455);};}
var CORE={
/* held bigger than it is: the swollen ring comes down to the true size and stands on the ground */
grandiosity:function(c,u){var k=J(u),R=mx(205,110,k)*(1+.015*HK.w(2)),foot=200,i,q=rm(u,.35,.7);
 if(q>0)for(i=0;i<22;i++){var a=i*TA/22;br(E(0,foot-205,205,205,a,a+.13),2.4,W,{a:.55*q,t:'even',sm:0});}
 squash(u,0,foot,function(){var y=foot-R;el(0,y,R,R,5,c);el(0,y,R*.8,R*.8,2,c,{a:.55,sm:0});cv([[-R*.62,y-R*.34],[-R*.5,y-R*.6],[-R*.3,y-R*.72],[-R*.06,y-R*.74]],3,W,{a:.8});glow(0,y,130,W,.4);bead(0,y,40,W,1);});
 pl([[-200,foot],[200,foot]],3,c);},
/* people read as ground to be mapped: the sights leave and three people stand there */
predatory:function(c,u){var k=J(u),s=cl(rm(u,.15,.55)),i,j;
 if(s<1){[[190,150],[132,100],[76,52]].forEach(function(r,m){var p=[];for(j=0;j<=64;j++){var a=j/64*TA,w_=Math.sin(a*3+m)*22+Math.cos(a*5)*10;p.push([Math.cos(a)*(r[0]+w_),Math.sin(a)*(r[1]+w_)]);}br(p,m?2.4:4.4,c,{t:'even',a:(m?.8:1)*(1-s)});});
  pl([[-64,0],[64,0]],3.4,W,{a:1-s});pl([[0,-64],[0,64]],3.4,W,{a:1-s});el(0,0,32,32,3,W,{a:1-s});}
 [[-122,.82,.36],[0,1,.28],[122,.82,.44]].forEach(function(p,m){var q=rm(u,p[2],p[2]+.34);if(q>0){var z=p[1]*HK.back(q),x=p[0],foot=170,hy=foot-190*z;
  glow(x,hy+70*z,120*z,W,.3*q);el(x,hy,38*z,40*z,4,W,{a:cl(q*2)});cv([[x-58*z,foot],[x-58*z,hy+44*z],[x+58*z,hy+44*z],[x+58*z,foot]],4.4,c,{a:cl(q*2)});}});
 if(s>0)pl([[-205,170],[205,170]],3,c,{a:s});},
/* what gave way downward stands again */
collapse:function(c,u){var k=J(u),s=cl(k),tilt=mx(.5,0,k),ly=mx(60,-150,k),cs=Math.cos(tilt),sn=Math.sin(tilt),R=function(x,y){return [x*cs-y*sn,ly+x*sn+y*cs];};
 [-1,1].forEach(function(d){var h=mx(d<0?120:60,270,k),x=d*110;pl([[x-32,150],[x-32+d*(1-s)*50,150-h]],4.4,c);pl([[x+32,150],[x+32+d*(1-s)*50,150-h]],4.4,c);pl([[x-52,150],[x+52,150]],4,c);});
 pl([R(-180,-30),R(180,-30),R(180,26),R(-180,26),R(-180,-30)],4.4,W);
 pl([[-200,176],[200,176]],3,c);var q=rm(u,.55,.85);if(q>0){glow(0,30,130,W,.5*q);bead(0,30,30*q,W,1);}},
/* nothing let out of its cell: the two doors swing wide and the light comes out */
unbending:function(c,u){var k=J(u),s=cl(k),R=165,i,q=rm(u,.4,.75);
 pl([[-R,-R],[R,-R],[R,R],[-R,R],[-R,-R]],5,c);
 if(q>0){glow(0,0,230,W,.5*q);for(i=0;i<8;i++){var a=i*TA/8+.39;pl([[Math.cos(a)*56,Math.sin(a)*56],[Math.cos(a)*(56+60*q),Math.sin(a)*(56+60*q)]],2.6,W,{a:q*.8,sm:0});}}
 bead(0,0,mx(24,38,s),W,1);
 [-1,1].forEach(function(d){var x=d*R,w_=R*Math.cos(Math.PI*.78*s),lean=62*Math.sin(Math.PI*.78*s),e=x-d*w_;
  pl([[x,-R],[e,-R-lean],[e,R+lean],[x,R]],3.8,W);
  [.33,.66].forEach(function(f){var bx=x-d*w_*f;pl([[bx,-R-lean*f],[bx,R+lean*f]],3,W,{a:.85});});});
 pl([[-205,R+80],[205,R+80]],3,c,{a:.8});},
/* overshooting at both ends, the swing comes to rest between two rails */
dysregulation:function(c,u){var a=mx(170,46,cl(J(u))),i,p=[],g0=[],ph=u*7*(1-rm(u,.5,.8));
 [-1,1].forEach(function(d){var y=d*mx(182,70,cl(J(u)));pl([[-205,y],[205,y]],3.4,W,{a:.9});[-205,205].forEach(function(x){pl([[x,y],[x,y-d*24]],3,W,{sm:0});});});
 for(i=0;i<=90;i++){var x=-200+i*400/90,w_=Math.sin(i/90*TA*1.5+ph);p.push([x,w_*a]);g0.push([x,Math.sin(i/90*TA*1.5)*170*(.55+.45*Math.sin(i/90*Math.PI))]);}
 var q=rm(u,.45,.75);if(q>0)br(g0,2,c,{t:'even',a:.3*q,sm:0});
 br(p,5,c,{t:'even'});glow(0,0,110,W,.3+.3*q);bead(0,0,32,W,1);},
/* the outline with nobody in it fills from the middle */
dissociation:function(c,u){var k=J(u),s=cl(k),i;
 var R=bz([[0,-70],[96,-70],[80,-20],[70,0]]).concat(bz([[70,0],[160,20],[150,90],[150,200]]));
 [R,mir(R)].forEach(function(p){for(i=0;i<8;i++)br(p.slice(i*8,i*8+5),4.4,c,{t:'even'});if(s>0)br(p,4.4,c,{q:s,t:'even'});});
 for(i=0;i<12;i++){var a=i*TA/12;br(E(0,-138,68,68,a,a+.3),4.4,c,{t:'even'});}if(s>0)br(E(0,-138,68,68),4.4,c,{q:s,t:'even'});
 var q=rm(u,.35,.75);if(q>0){glow(0,70,240*HK.back(q),W,.5*q);bead(0,70,54*HK.back(q),W,1);glow(0,-138,110,W,.4*q);eye(-24,-140,q);eye(24,-140,q);}}
};
/* which complexes are drawn in each: the ones at least half made of its
   saboteurs, and where there is none, the ones that hold one of them */
var HYD={grandiosity:[4,['dominance enforcement','superiority persecution','narcissistic','attention seeking']],
 predatory:[5,['blame displacement','machiavellian tactics','antisocial','exploitation']],
 collapse:[0,['abandonment reactivity','threat scanning','collapse','anticipatory freeze','catastrophic bracing','meaning withdrawal','self erasure','sacrificial ledger','imposture','superiority persecution']],
 unbending:[2,['rigidity','standard enforcement']],
 dysregulation:[1,['oscillation','scatter','anticipatory freeze']],
 dissociation:[6,['retreat','cold analysis']]};
Object.keys(HYD).forEach(function(k){ART[k==='collapse'?'hy collapse':k]=hyperArt(HYD[k][0],HYD[k][1],CORE[k]);});
function ST(key,is){var c=key.indexOf('hy:')===0?SEAT[HYD[key.slice(3)][0]]:COL_OF(is),art=ART[is];
 return {col:c,single:1,ghost:1,draw:function(v){HK.one(v,c,art);},hero:function(){return [-99,-99,0];}};}
pic('cx:dominance_enforcement',{nm:'Dominance Enforcement',is:'dominance enforcement'});
pic('cx:blame_displacement',{nm:'Blame Displacement',is:'blame displacement'});
pic('cx:superiority_persecution',{nm:'Superiority-Persecution',is:'superiority persecution'});
pic('cx:narcissistic',{nm:'Narcissistic',is:'narcissistic'});
pic('cx:machiavellian_tactics',{nm:'Machiavellian Tactics',is:'machiavellian tactics'});
pic('cx:antisocial',{nm:'Antisocial',is:'antisocial'});
pic('cx:oscillation',{nm:'Oscillation',is:'oscillation'});
pic('cx:abandonment_reactivity',{nm:'Abandonment Reactivity',is:'abandonment reactivity'});
pic('cx:rigidity',{nm:'Rigidity',is:'rigidity'});
pic('cx:attention_seeking',{nm:'Attention Seeking',is:'attention seeking'});
pic('cx:threat_scanning',{nm:'Threat Scanning',is:'threat scanning'});
pic('cx:collapse',{nm:'Collapse',is:'collapse'});
pic('cx:scatter',{nm:'Scatter',is:'scatter'});
pic('cx:anticipatory_freeze',{nm:'Anticipatory Freeze',is:'anticipatory freeze'});
pic('cx:catastrophic_bracing',{nm:'Catastrophic Bracing',is:'catastrophic bracing'});
pic('cx:meaning_withdrawal',{nm:'Meaning Withdrawal',is:'meaning withdrawal'});
pic('cx:retreat',{nm:'Retreat',is:'retreat'});
pic('cx:cold_analysis',{nm:'Cold Analysis',is:'cold analysis'});
pic('cx:self_erasure',{nm:'Self-Erasure',is:'self erasure'});
pic('cx:sacrificial_ledger',{nm:'Sacrificial Ledger',is:'sacrificial ledger'});
pic('cx:exploitation',{nm:'Exploitation',is:'exploitation'});
pic('cx:standard_enforcement',{nm:'Standard Enforcement',is:'standard enforcement'});
pic('cx:imposture',{nm:'Imposture',is:'imposture'});
pic('hy:grandiosity',{nm:'Grandiosity',is:'grandiosity'});
pic('hy:predatory',{nm:'Predatory',is:'predatory'});
pic('hy:collapse',{nm:'Collapse',is:'hy collapse'});
pic('hy:unbending',{nm:'Unbending',is:'unbending'});
pic('hy:dysregulation',{nm:'Dysregulation',is:'dysregulation'});
pic('hy:dissociation',{nm:'Dissociation',is:'dissociation'});
/* the rows above name each picture; this gives each its drawing */
Object.keys(PICS).forEach(function(k){var o=PICS[k];if(o.is){var d=ST(k,o.is);for(var n in d)o[n]=d[n];}});
