/* Sad to Happy. One window, one turn: the hanging branches lift into the light. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[3],W=[244,240,232];
/* one stroke that is the feeling at k=0 and what it turns into at k=1 */
function mo(a,b,k,wd,col,o){br(HK.mix(a,b,k),wd,col||COL,o);}
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.65)),q=rm(u,.45,1),n=1-k,i,d;
 var j;
 br(bz([[-20,350],[-10,240],[-24,130],[0,20]]),4.4,COL);br(bz([[20,350],[14,250],[8,150],[0,20]]),3,COL);
 for(d=-1;d<=1;d+=2)for(j=0;j<4;j++){var sw=16*w(1,j/4+(d>0?.3:0)),y0=20+j*26,
   A0=bz([[0,y0],[d*(60+j*40),-230+j*30],[d*(230+j*46),-200+j*40],[d*(200+j*54)+sw,110+j*52]]),
   B0=bz([[0,y0],[d*(40+j*30),-90],[d*(90+j*90),-140+j*20],[d*(70+j*104)+sw*.6,-340+j*96]]);
  mo(A0,B0,k,j%2?2.6:3.6,COL,{t:'head',sm:j%2?0:3.6});
  var C=HK.mix(A0,B0,k);[.55,.72,.88].forEach(function(f,m){var p=C[Math.round(f*(C.length-1))],s=30,up=-k*1+n;br(bz([p,[p[0]+d*s*.3,p[1]+up*s*.6],[p[0]+d*s,p[1]+up*s*.9],[p[0]+d*s*.8,p[1]+up*s*1.7]]),2,HK.tint(COL,SE[3],.5*k),{a:.9,sm:m===1?2.4:0});});
  var tip=C[C.length-1],z=rm(q,j*.08,j*.08+.5);if(z>0)dot(tip[0],tip[1],9*z,HK.tint(SE[(j*2+(d>0?1:0))%7],W,.4),z,5);}
 br([[-280,352],[-90,344],[90,344],[280,352]],3,COL,{a:.8});
 /* tears under it, then none */
 if(n>.02)for(i=0;i<5;i++){var f=((i*.31)+(L===null?.3:L*3))%1,x=-290+i*145,y=130+f*190;br([[x,y],[x-3,y+44]],2.4,W,{a:n*(1-f),t:'head',sm:i%2?0:2.4});br(E(x,348,30*f+6,7*f+2),1.5,W,{a:n*(1-f)*.7});}
 var sy=10-260*k;eye(0,sy,.4+.6*k);glow(0,sy,80+150*k,W,.08+.3*k);HK.rays7(q,0,sy,30,120,21);HK.ring7(rm(u,.65,1),0,0,436);
}
pic('ch:cf:Sad',{nm:'Sad',opp:'Happy',col:COL,code:'F7',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
