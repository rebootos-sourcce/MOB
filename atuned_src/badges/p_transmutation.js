/* transmutation */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Transmutation',COL=VIO,W=mix(VIO,[255,255,255],.65);
/* a shell half: a ribbed fan from a hinge. open 0..1 lifts the lid */
function shell(x,y,s,open,o){o=o||{};var al=o.a===undefined?1:o.a,q=o.q===undefined?1:o.q;
 function half(dir,ang){var h=[x-200*s,y],f=function(p){return p.map(function(v){var X=v[0]*s,Y=v[1]*s*dir,c=Math.cos(ang),n=Math.sin(ang);return [h[0]+X*c-Y*n,h[1]+X*n+Y*c];});};
  var rim=f(cr([[0,0],[60,-96],[150,-150],[250,-168],[340,-140],[392,-80],[410,-10]],10)),lip=f(bz([[0,0],[100,16],[260,26],[410,-10]]));HK.solid(rim.concat(lip.slice().reverse()),'#120C1C');br(rim,8*(o.w||1),VIO,{a:al,q:q,t:'even'});br(lip,5*(o.w||1),W,{a:al,q:q});
  [[80,-92],[190,-148],[300,-140],[372,-86]].forEach(function(e){br(f(bz([[14,-4],[e[0]*.4,e[1]*.34],[e[0]*.75,e[1]*.72],[e[0],e[1]]])),3*(o.w||1),VIO,{a:al*.7,q:q});});}
 half(-1,.06*open);half(1,-.95*open);dot(x-200*s,y,11*s,W,al);}
function pearl(x,y,r,t,a,col){a=a===undefined?1:a;if(r<2||a<=0)return;glow(x,y,r*3.4,col||VIO,(.5+.07*HK.w(1))*a);br(E(x,y,r,r,2.2,2.2+TAU*.996),7,W,{a:a,t:'even'});br(E(x,y,r*.72,r*.72,3.3,4.6),4,W,{a:a});dot(x-r*.3,y-r*.32,r*.11,W,a,4);}
function grain(x,y,r,t,a){var i,p=[];for(i=0;i<=12;i++){var an=i*TAU/12+t,d=i%2?r*.45:r;p.push([x+Math.cos(an)*d,y+Math.sin(an)*d]);}br(p,4,W,{a:a,t:'even'});dot(x,y,r*.22,W,a,6);}
function bed(y,hw,t){S([[-hw,y+20],[-hw*.3,y-24],[hw*.3,y+30],[hw,y]],4,VIO,{a:.7});[-1,1].forEach(function(d){[0,1,2].forEach(function(i){var x=d*(330+i*(hw-300)/3.4),h=150+i*50;S([[x,y+10],[x+Math.sin(t+i)*30,y-h*.4],[x-Math.sin(t*1.2+i)*30,y-h*.7],[x+Math.sin(t+i*2)*40,y-h]],3,VIO,{a:.45,t:'head'});});});}
var FR=[
 function(p,t,hw){bed(300,hw,t);shell(0,190,.92,1,{q:rm(p,0,.45)});var u=io(rm(p,.35,1)),x=300-280*u,y=-380+530*u+Math.sin(u*9)*24*(1-u);C([[330,-430],[220,-300],[280,-160],[x,y]],2,VIO,{a:.5*(u>.02)});grain(x,y,36,t*2,rm(p,.3,.45));},
 function(p,t,hw){bed(300,hw,t);var u=io(rm(p,.3,.6)),j=Math.sin(t*26)*5*u*(1-rm(p,.8,1)*.6);shell(j,130,1.05,1-u,{});var k=rm(p,.6,.85);grain(10+j,128,52,t,k);[-2.4,-1.57,-.7,2.4,1.57,.7].forEach(function(a){br([[10+Math.cos(a)*230,130+Math.sin(a)*170],[10+Math.cos(a)*310,130+Math.sin(a)*250]],4,W,{t:'head',a:k});});},
 function(p,t,hw){var a=t*1.5+rm(p,0,1)*5,k=rm(p,.35,.8);glow(0,0,600,VIO,.2);C([[-hw,-260],[-200,-330],[200,-320],[hw,-240]],6,VIO,{a:.8});C([[-hw,270],[-200,340],[200,330],[hw,250]],6,VIO,{a:.8});grain(0,0,120,a,1);br(E(0,0,200,200,a,a+TAU*k*.96),9,W,{t:'head'});br(E(0,0,246,246,a+3,a+4.6),3,VIO,{a:k});dial(0,0,286,VIO,.3*k,60,-a*.2);},
 function(p,t,hw){glow(0,0,620,VIO,.3);[1,2,3,4].forEach(function(n){var k=back(rm(p,(n-1)*.17,(n-1)*.17+.4));if(k>0)br(E(0,0,(70+n*58)*k,(70+n*58)*k,n*1.9+t*(n%2?.3:-.3),n*1.9+t*(n%2?.3:-.3)+TAU*.97),9-n,n%2?W:VIO,{t:'head'});});grain(0,0,70*(1-.55*rm(p,0,.8)),t*.6,1-.6*rm(p,.3,.9));},
 function(p,t,hw){bed(330,hw,t);var u=io(rm(p,.3,.9));rays(20,130,170,170+240*u,13,W,.6*u,4,-2.9+t*.04);shell(0,170,1.05,.62*u,{});pearl(30,130,44+46*back(rm(p,.1,.6)),t,rm(p,.05,.2));}
];
/* the turn: it opens, the pearl is the moon, and the tide lifts everything */
function FIN(u,t){var cx=1200,i,rise=io(rm(u,.05,.6)),lift=io(rm(u,.35,.95)),my=690-440*rise,r=78+88*rise,ph=HK.ph(),sw=HK.w(1);
 glow(cx,my,900,VIO,.2+.22*rise);
 for(i=0;i<110;i++){var sx=(i*211.7)%2400,sy=(i*67.3)%420;if(Math.hypot(sx-cx,sy-my)<r+40)continue;dot(sx,sy,2+(i%11===0?2.5:0),i%6?W:SEATS[i%7],rm(u,.5,1)*(.4+.6*Math.abs(Math.sin(t*.7+i+ph/2))),3);}
 for(i=0;i<4;i++)br(E(cx,my,r+44+i*52,r+44+i*52,-Math.PI/2+i*.2,-Math.PI/2+i*.2+TAU*.9),1.8,VIO,{a:(.5-i*.1)*rise});
 dial(cx,my,r+260,VIO,.2*rise,140,t*.012);
 pearl(cx,my,r,t,1);br(E(cx,my,r*.45,r*.45,.3,2),4,W,{a:rise*.8});
 for(i=6;i>=0;i--){var base=600+i*36,hump=(150-i*16)*lift*(1+.06*HK.w(1,-i/14)),pts=[],k;for(k=0;k<=110;k++){var x=-40+k*22.6;pts.push([x,base-hump*Math.exp(-Math.pow((x-cx)/620,2))-18*lift+Math.sin(x/(150+i*22)+t*(1.1-i*.1)+i*2+ph)*(10+i*2)]);}br(pts,i?3.4:6,mix(VIO,SEATS[i],.85*lift),{a:.95-i*.07});}
 /* what the tide lifts: a boat, a fish, the shell it came from */
 var yb=600-150*lift*Math.exp(-Math.pow(420/620,2))-30+Math.sin(t*1.1)*6+sw*10,x2=cx-420;S([[x2-90,yb],[x2-50,yb+44],[x2+50,yb+44],[x2+92,yb-4]],7,W,{a:lift});br([[x2-90,yb],[x2+92,yb-4]],4,VIO,{a:lift});S([[x2,yb-4],[x2,yb-60],[x2,yb-100],[x2+2,yb-130]],4,W,{a:lift});S([[x2+2,yb-130],[x2+40,yb-90],[x2+60,yb-50],[x2+66,yb-18]],5,VIO,{a:lift});
 var fx=cx+440,fy=520-60*lift+Math.sin(t*1.4)*8+HK.w(1,.4)*12;S([[fx-80,fy],[fx-30,fy-52],[fx+40,fy-40],[fx+80,fy]],6,W,{a:lift});S([[fx-80,fy],[fx-30,fy+48],[fx+40,fy+38],[fx+80,fy]],5,VIO,{a:lift});S([[fx+80,fy],[fx+104,fy-20],[fx+130,fy-40],[fx+140,fy-34]],5,W,{a:lift});S([[fx+80,fy],[fx+104,fy+20],[fx+130,fy+36],[fx+140,fy+30]],4,W,{a:lift});dot(fx-46,fy-10,6,W,lift);
 shell(cx,780-24*lift,.5,1,{a:.95});}

pic('transmutation',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
