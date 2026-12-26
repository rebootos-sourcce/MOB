/* humility */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Humility',COL=IND,W=mix(IND,[255,255,255],.6);
/* the crown: a band and five points. turned over it is a cup */
function crown(x,y,s,a,o){o=o||{};var f=function(p){return xf(p,x,y,a,s);},al=o.a===undefined?1:o.a,q=o.q===undefined?1:o.q,c=o.col||IND,w=o.w||1;
 var up=f(cr([[-170,60],[-196,-130],[-106,-30],[-90,-170],[-30,-40],[0,-210],[30,-40],[90,-170],[106,-30],[196,-130],[170,60]],3)),low=f(bz([[-170,60],[-80,96],[80,96],[170,60]])),band=f(bz([[-170,60],[-80,28],[80,28],[170,60]]));
 if(al>.6)HK.solid(up.concat(low.slice().reverse()),'#0C0E1A');br(up,8*w,c,{a:al,q:q,t:'even'});br(low,7*w,c,{a:al,q:q,t:'even'});br(band,3.4*w,c,{a:al*.8,q:q});
 if(!SM)[[-196,-130],[-90,-170],[0,-210],[90,-170],[196,-130]].forEach(function(v){var z=f([v])[0];dot(z[0],z[1],9*w,W,al*q);});var j=f([[0,58]])[0];dot(j[0],j[1],13*w,W,al*q);}
function snow(t,n,a,hw){if(SM)return;for(var i=0;i<n;i++){var x=((i*197.3)%(2*hw))-hw+Math.sin(t+i)*14,y=((i*131.7+t*90)%900)-450;dot(x,y,4+(i%3)*2,W,a,3);}}
function tree(x,y,h,a){S([[x,y],[x-6,y-h*.4],[x+6,y-h*.7],[x,y-h]],5,IND,{a:a});[.3,.55,.78].forEach(function(k,i){var w=h*(.34-k*.3);[-1,1].forEach(function(d){S([[x,y-h*k-h*.16],[x+d*w*.4,y-h*k-h*.06],[x+d*w*.8,y-h*k],[x+d*w*1.3,y-h*k+h*.02]],3.6,IND,{a:a,t:'head'});});});}
var FR=[
 function(p,t,hw){var q=rm(p,0,.45);C([[-hw,450],[-300,380],[-160,200],[-20,-40],[30,-10],[140,170],[330,370],[hw,440]],7,IND,{q:q,t:'even'});S([[-60,30],[-30,90],[10,60],[30,140]],2.6,IND,{a:.6,q:q});S([[60,70],[80,160],[40,200],[90,300]],2.2,IND,{a:.5,q:q});
   crown(5,-92+Math.sin(t*1.3)*2,.48,0,{q:rm(p,.2,.6)});var k=rm(p,.5,.9);dot(250,-300,26,W,k,8);rays(250,-300,56,96,12,W,.7*k,3,t*.1);},
 function(p,t,hw){C([[-hw,330],[-260,-20],[-60,-150],[120,20],[300,270],[hw,420]],7,IND,{t:'even',q:rm(p,0,.35)});var u=io(rm(p,.3,1)),x=-40+260*u,y=-260+270*u*u;
   for(var i=1;i<4;i++){var v=Math.max(0,u-i*.13);crown(-40+260*v,-260+270*v*v,.62,1.7*v,{a:.16*(4-i)*u/1.4,w:.5});}crown(x,y,.62,1.7*u,{});[0,1,2,3].forEach(function(i){var k=rm(p,.35+i*.07,.8);dot(-90-i*40+Math.sin(i*5)*20,-120+120*k*k+i*26,7-i,W,k*(1-rm(p,.8,1)),3);});},
 function(p,t,hw){var u=rm(p,0,1),a=1.4+u*3.4+Math.sin(t*2)*.03;snow(t,hw>600?70:22,.8,hw);C([[-hw,-300],[-240,-120],[60,180],[hw,hw*.5]],6,IND,{t:'even'});crown(20,-20+Math.sin(u*Math.PI)*-70,1.15,a,{});S([[-300,-200],[-210,-230],[-130,-200],[-90,-150]],4,W,{t:'head',a:.7});C([[20,250],[90,210],[190,280],[300,250]],4,W,{t:'head',a:.6});},
 function(p,t,hw){var u=io(rm(p,.1,1));tree(-330,240,420,1);tree(-190,300,260,.7);tree(320,330,470,1);if(hw>600){tree(-820,300,380,.6);tree(-640,320,280,.5);tree(760,310,330,.6);tree(980,330,420,.5);}
   S([[-hw,250],[-200,230],[160,330],[hw,350]],5,IND,{});for(var i=0;i<26;i++){var x=-420+i*34+(i%3)*9,yy=250+(x+420)*.12;S([[x,yy+20],[x,yy-10],[x+10,yy-30],[x+26+Math.sin(t*2+i)*5,yy-44]],2.4,IND,{a:.7,t:'head'});}
   var x2=-200+240*u,y=20+170*u-Math.abs(Math.sin(u*Math.PI*2))*130*(1-u*.6);crown(x2,y,.62,4.6+u*4.8,{});},
 function(p,t,hw){var u=out(rm(p,.1,.55));C([[-hw,120],[-330,160],[-180,300],[0,336],[180,300],[330,160],[hw,120]],7,IND,{t:'even',q:rm(p,0,.35)});crown(0,190+Math.sin(u*Math.PI)*-60,1.05,Math.PI+(1-u)*.5,{});
   var d=rm(p,.55,.9),y=-420+500*d*d;if(d>0&&d<1){S([[0,y-70],[-6,y-30],[-22,y],[0,y+14]],5,W,{});S([[0,y-70],[6,y-30],[22,y],[0,y+14]],5,W,{});}var k=rm(p,.88,1);if(k>0)br(E(0,126,150*k,26*k),3,W,{a:1-k*.3});[-1,1].forEach(function(s){[0,1].forEach(function(i){S([[s*(300+i*60),330],[s*(300+i*60),290],[s*(310+i*60),270],[s*(330+i*60),250]],3,IND,{a:.6,t:'head'});});});}
];
FR.crop=[[1.25,0,-60],null,null,null,null];
/* the turn: turned over it is a cup; the rain fills it and every animal comes to drink */
function FIN(u,t){var cx=1200,i,fill=io(rm(u,.1,.65)),come=io(rm(u,.35,.9)),rain=rm(u,0,.3),cy=470,rim=394,L=HK.O.loop||0;
 glow(cx,rim,640,IND,.3+.15*fill+.03*HK.w(1));
 for(i=0;i<150;i++){var x=(i*173.3)%2400,sp=90*(6+i%5),y=((i*97.1+t*sp+L*900*(6+i%5))%900)-60,near=Math.abs(x-cx)<430&&y>rim-20;if(near)continue;br([[x+8,y-30-(i%4)*10],[x,y]],2+(i%7==0?2:0),i%9?IND:SEATS[i%7],{a:rain*(.25+.5*((i*7)%10)/10)});}
 var bowl=bz([[cx-430,rim],[cx-400,560],[cx-240,672],[cx,676],[cx+240,672],[cx+400,560],[cx+430,rim]]);br(bowl,11,IND,{t:'even'});
 var pts=[[-430,0],[-520,170],[-300,110],[-250,252],[-100,150],[0,290],[100,150],[250,252],[300,110],[520,170],[430,0]];br(cr(pts.map(function(v){return [cx+v[0]*.86,490+v[1]];}),3),5,IND,{a:.75,t:'even'});pts.forEach(function(v,i){if(i%2)dot(cx+v[0]*.86,490+v[1],9,W);});
 br(E(cx,rim,430,62,Math.PI,TAU),5,IND,{t:'even'});br(E(cx,rim,430,62,0,Math.PI),9,IND,{t:'even'});
 var wy=600-206*fill,ww=430*Math.min(1,.35+.65*fill);if(fill>.02){glow(cx,wy,ww,W,.22*fill);for(i=0;i<7;i++){var k=((t*.28+i/7+L)%1);br(E(cx,wy,ww*(.12+.86*k),(12+44*fill)*(.12+.86*k)),2.4,SEATS[i],{a:fill*(1-k)*.95,t:'even'});}br(E(cx,wy,ww,12+46*fill),4,W,{a:fill,t:'even'});dot(cx,wy,10,W,fill,9);}
 /* each drinker dips its head once a loop, one after another */
 function head(x,y,d,off,fn){var a=rm(come,0,.6),dip=Math.max(0,HK.w(1,off))*10,X=x+d*(1-come)*420,Y=y+dip;fn(function(p){return bz(p.map(function(v){return [X+v[0]*d,Y+v[1]];}));},a,X,Y,d);}
 head(720,330,-1,0,function(f,a,x,y,d){br(f([[520,330],[420,120],[260,-60],[130,-50]]),8,IND,{a:a});br(f([[130,-50],[60,-40],[10,10],[-44,58]]),7,W,{a:a});br(f([[-44,58],[-30,86],[0,92],[40,70]]),6,W,{a:a});br(f([[40,70],[90,44],[130,40],[170,56]]),6,IND,{a:a});br(f([[170,56],[250,100],[330,220],[350,350]]),7,IND,{a:a});
   br(f([[120,-52],[140,-130],[200,-160],[230,-150]]),5,W,{a:a});br(f([[150,-46],[200,-90],[250,-80],[262,-56]]),4,IND,{a:a});br(f([[104,-60],[96,-150],[130,-220],[110,-280]]),5,IND,{a:a});br(f([[112,-160],[140,-190],[170,-200],[180,-240]]),3.4,IND,{a:a});dot(x+d*62,y-2,7,W,a);});
 head(1590,366,1,.33,function(f,a,x,y,d){br(f([[-90,30],[-70,-20],[-20,-80],[30,-70]]),7,W,{a:a});br(f([[-90,30],[-40,40],[40,30],[90,-4]]),6,IND,{a:a});br(f([[30,-70],[90,-80],[110,-30],[90,-4]]),6,IND,{a:a});br(f([[-90,30],[-110,44],[-126,56],[-140,66]]),4,W,{a:a});br(f([[60,-40],[110,-20],[180,-40],[240,-90]]),5,IND,{a:a});br(f([[0,-30],[50,-10],[100,-10],[150,-40]]),3.4,IND,{a:a});dot(x-d*40,y-30,6,W,a);[0,30].forEach(function(o){br([[x+o,y+28],[x+o+6,y+56]],3,IND,{a:a});});});
 head(1760,680,1,.66,function(f,a,x,y,d){br(f([[-120,20],[-130,-40],[-80,-60],[-40,-50]]),6,W,{a:a});br(f([[-40,-50],[-10,-90],[90,-100],[130,-40]]),7,IND,{a:a});br(f([[130,-40],[160,20],[110,60],[40,60]]),7,IND,{a:a});br(f([[-70,-56],[-70,-140],[-40,-200],[-20,-190]]),5,W,{a:a});br(f([[-44,-54],[-20,-110],[20,-150],[40,-136]]),4,IND,{a:a});br(f([[-120,20],[-90,50],[-30,60],[40,60]]),5,IND,{a:a});dot(x-d*84,y-24,6,W,a);});
 S([[0,760],[500,720],[900,780],[1200,776]],4,IND,{a:.7});S([[1200,776],[1600,772],[1900,720],[2400,750]],4,IND,{a:.7});
 var gr=rm(u,.65,1);for(i=0;i<60;i++){var gx=60+i*39+(i%4)*11;if(Math.abs(gx-cx)<300)continue;S([[gx,790],[gx,766],[gx+8,748],[gx+22+(Math.sin(t*2+i)*5)+HK.w(1,i/17)*6,736]],2.6,SEATS[i%7],{a:.75*gr,t:'head',q:gr});}
 dial(cx,rim,520,IND,.22*fill,120,t*.01);}

pic('humility',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
