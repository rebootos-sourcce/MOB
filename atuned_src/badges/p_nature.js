/* nature */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Nature',COL=VIO,W=mix(VIO,[255,255,255],.62);
/* the deer's head in profile, facing right, and its antlers at size n (0 none, 1..4) */
function deer(x,y,s,o){o=o||{};var f=function(p){return xf(bz(p),x,y,o.a||0,s);},q=o.q===undefined?1:o.q;
 br(f([[-190,330],[-130,200],[-100,100],[-70,-10]]),7,VIO,{q:q});br(f([[-70,-10],[-40,-90],[30,-100],[80,-60]]),7,VIO,{q:q});br(f([[80,-60],[150,-6],[200,30],[228,52]]),6,W,{q:q});br(f([[228,52],[238,84],[212,96],[180,90]]),6,W,{q:q});
 br(f([[180,90],[110,74],[60,90],[40,130]]),6,VIO,{q:q});br(f([[40,130],[10,200],[10,260],[30,340]]),7,VIO,{q:q});
 br(f([[-44,-70],[-110,-90],[-170,-130],[-190,-180]]),5,W,{q:q});br(f([[-190,-180],[-120,-180],[-60,-140],[-10,-92]]),4,VIO,{q:q});
 br(f([[20,-36],[40,-50],[62,-46],[74,-30]]),4,W,{q:q});var e=f([[46,-26],[46,-26],[46,-26],[46,-26]])[0];dot(e[0],e[1],7*s,W,q);var m=f([[212,60],[212,60],[212,60],[212,60]])[0];dot(m[0],m[1],7*s,W,q,3);}
/* a tine tree, the same rule at every size */
function antler(x,y,ang,len,depth,q,col,wd,al,tips){if(q<=0||len<8)return;var ex=x+Math.cos(ang)*len,ey=y+Math.sin(ang)*len,mx=x+Math.cos(ang-.16)*len*.55,my=y+Math.sin(ang-.16)*len*.55,k=cl(q*2);
 br(cr([[x,y],[mx,my],[ex,ey]],10),wd,col,{q:k,t:'head',a:al});if(depth>0){antler(mx,my,ang-.72,len*.66,depth-1,q-.3,col,wd*.72,al,tips);antler(ex,ey,ang+.42,len*.72,depth-1,q-.45,col,wd*.72,al,tips);antler(ex,ey,ang-.36,len*.6,depth-1,q-.5,col,wd*.66,al,tips);}else if(tips&&q>.5)tips(ex,ey);}
function crownA(x,y,s,n,q,al){if(!n)return;[[-20,-2.05],[20,-1.25]].forEach(function(b,i){antler(x+b[0]*s,y-90*s,b[1],(70+n*34)*s,Math.min(3,n-1)+(n===1?1:0),q,i?W:VIO,7,al===undefined?1:al);});}
function ground(y,hw){S([[-hw,y],[-hw*.3,y-14],[hw*.3,y+12],[hw,y-4]],3,VIO,{a:.6});}
function fall(t,hw,n,col,sz,q){for(var i=0;i<n;i++){var x=((i*233.7)%(2*hw))-hw+Math.sin(t*1.3+i)*24,y=((i*157.3+t*70)%860)-430;dot(x,y,sz+(i%3),col,q*.9,3);}}
var FR=[
 function(p,t,hw){ground(400,hw);var q=rm(p,.3,.9);deer(0,110,.82,{q:rm(p,0,.45)});crownA(-6,110,.82,1,q);for(var i=0;i<(hw>600?16:8);i++){var x=(i%2?1:-1)*(250+(i*61)%(hw-260)),y=-280+(i*137)%520,k=back(rm(p,.3+(i%6)*.08,.7+(i%6)*.08));for(var j=0;j<5&&k>0;j++){var a=j*TAU/5+i;br(E(x+Math.cos(a)*18*k,y+Math.sin(a)*18*k,16*k,9*k,0,TAU,a),2,W,{a:.8,t:'even'});}}},
 function(p,t,hw){ground(400,hw);var q=rm(p,.2,.9);deer(0,120,.82,{});crownA(-6,120,.82,2,q);var k=rm(p,.3,.8);dot(-320,-280,30,W,k,8);rays(-320,-280,64,120,14,W,.7*k,3,t*.08);[-1,1].forEach(function(d){for(var i=0;i<9;i++){var x=d*(250+i*(hw-270)/9);S([[x,404],[x,380],[x+6,360],[x+18+Math.sin(t*2+i)*4,346]],2.6,VIO,{a:.7*k,t:'head'});}});},
 function(p,t,hw){ground(400,hw);deer(0,140,.82,{a:-.05});crownA(-12,140,.82,3,rm(p,.1,.9));var k=rm(p,.35,.7);for(var i=0;i<(hw>600?26:14);i++){var x=((i*233.7)%(2*hw))-hw+Math.sin(t*1.4+i)*30,y=((i*157.3+t*80+p*200)%840)-430,a=Math.sin(t*2+i);br(E(x,y,18,8,0,TAU,a),2.6,i%3?VIO:W,{a:.75*k,t:'even'});}},
 function(p,t,hw){ground(400,hw);var d=io(rm(p,.35,.95));deer(-40,120,.82,{a:.08*Math.sin(d*Math.PI)});if(d<=0)crownA(-46,120,.82,3,1);else [[-1,-190,330,-2.4],[1,170,350,2.6]].forEach(function(f){var x=-46+f[1]*d,y=46+(f[2]-46)*d*d;g_(x,y,f[0]<0?-2.05+f[3]*d*.5:-1.25+f[3]*d*.62);});
   function g_(x,y,a){antler(x,y,a,142,2,1,W,7,1-.35*d);}fall(t,hw,hw>600?60:24,W,3,rm(p,0,.4));},
 function(p,t,hw){ground(400,hw);deer(0,130,.86,{});var q=rm(p,.15,.95);crownA(-6,130,.86,4,q);var k=rm(p,.7,1);[[-360,-250],[360,-290],[-300,-40],[330,-90],[0,-390]].forEach(function(v,i){dot(v[0],v[1],7,W,k*(.6+.4*Math.sin(t*3+i)),7);});}
];
FR.crop=[[1.45,0,60],[1.45,0,50],[1.45,0,40],[1.3,0,80],[1.3,0,20]];
/* the turn: the forest behind it was its antlers all along, and the stars hang in the branches */
function FIN(u,t){var cx=1200,i,grow=rm(u,0,.8),stars=rm(u,.45,.95),n=0,spots=[];
 glow(cx,560,900,VIO,.22+.1*stars+.02*HK.w(1,.25));
 var tips=function(x,y){if(n%3===0)spots.push([x,y,n]);n++;};
 var star_=function(s){var x=s[0],y=s[1],j=s[2],k=rm(stars,(j%17)/24,(j%17)/24+.25);if(k<=0)return;var tw=HK.O.loop===null?1:.72+.28*HK.w(1,(j%11)/11);dot(x,y,4+(j%4===0?3:0),SEATS[j%7],k*tw,6);if(j%12===0)hair([[x-16,y],[x+16,y]],W,.5*k*tw),hair([[x,y-16],[x,y+16]],W,.5*k*tw);};
 /* the antlers are drawn once when grown and swayed as whole layers; the small trees stay live */
 function side(d,sw){var X=cx+d*34,Y=548;antler(X,Y,-Math.PI/2+d*1.18+sw*d,330,3,grow*1.6,mix(VIO,BLU,.35),8,.85,tips);antler(X,Y,-Math.PI/2+d*.62+sw,250,3,grow*1.6-.15,VIO,9,.95,tips);antler(X,Y,-Math.PI/2+d*.16+sw*.5,170,2,grow*1.6-.3,W,6,.8,tips);}
 var sw=HK.w(1)*.012,done=grow>=1;n=0;
 [-1,1].forEach(function(d){if(done)HK.keep('antler'+d,function(){side(d,0);},null,[sw*d,cx+d*34,548]);else side(d,sw);
  antler(cx+d*560,800,-Math.PI/2+d*.12+sw*2,150,3,grow*1.6-.5,VIO,5,.55,tips);antler(cx+d*900,800,-Math.PI/2-d*.05+sw*2,120,2,grow*1.6-.6,VIO,4,.4,tips);});
 if(done){if(!FIN.s){var g=HK.g(),keep_=spots;spots=[];n=0;g.save();g.beginPath();g.rect(0,0,0,0);g.clip();[-1,1].forEach(function(d){side(d,0);antler(cx+d*560,800,-Math.PI/2+d*.12,150,3,1.6-.5,VIO,5,.55,tips);antler(cx+d*900,800,-Math.PI/2-d*.05,120,2,1.6-.6,VIO,4,.4,tips);});g.restore();FIN.s=spots;spots=keep_;}
  FIN.s.forEach(function(s){var d=s[0]<cx?-1:1,a=sw*d,ox=cx+d*34,c=Math.cos(a),q=Math.sin(a),x=s[0]-ox,y=s[1]-548;star_([ox+x*c-y*q,548+x*q+y*c,s[2]]);});}else spots.forEach(star_);
 S([[0,800],[600,784],[900,806],[1200,798]],4,VIO,{a:.7});S([[1200,798],[1500,790],[1900,812],[2400,796]],4,VIO,{a:.7});
 /* the deer, front on: one face between its two antlers */
 var by=548,br_=HK.w(2)*4;[-1,1].forEach(function(d){var X=function(v){return cx+d*v;};
  br(bz([[X(10),by-6+br_],[X(70),by-8+br_],[X(96),by+30+br_],[X(70),by+88+br_]]),7,W,{});br(bz([[X(70),by+88+br_],[X(56),by+130+br_],[X(36),by+170+br_],[X(34),by+196+br_]]),7,W,{});br(bz([[X(34),by+196+br_],[X(32),by+222+br_],[X(14),by+232+br_],[X(0),by+232+br_]]),6,W,{});
  br(bz([[X(72),by+34+br_],[X(130),by+4+br_],[X(196),by+6+br_],[X(222),by-14+br_]]),5,VIO,{});br(bz([[X(222),by-14+br_],[X(186),by+56+br_],[X(130),by+74+br_],[X(76),by+64+br_]]),5,VIO,{});
  br(bz([[X(60),by+150+br_],[X(90),by+200],[X(120),by+230],[X(150),802]]),6,VIO,{});br(bz([[X(26),by+78+br_],[X(36),by+88+br_],[X(50),by+88+br_],[X(60),by+78+br_]]),5,W,{});});
 dot(cx,by+212+br_,9,W,1,4);dot(cx,by+24+br_,7,SEAT[6],rm(u,.7,1),10);
 dial(cx,by+30,150,VIO,.3*stars,60,t*.02);}

pic('nature',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
