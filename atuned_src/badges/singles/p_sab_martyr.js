/* S22 Martyr. One window, one turn: it stands up and burns at one end only. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var a=1.25*n+.06*w(1)*n,cy=10+30*k,h=200,i,R=function(p){return xf(bz(p),0,cy,a,1);},Z=function(x,y){return xf([[x,y]],0,cy,a,1)[0];},d;
 for(d=-1;d<=1;d+=2){br(R([[d*92,-h],[d*86,-60],[d*98,60],[d*92,h]]),4.4,COL);br(R([[d*62,-h+16],[d*58,-60],[d*66,60],[d*62,h-16]]),1.5,COL,{a:.55,sm:0});}
 br(R([[-92,-h],[-42,-h-32],[42,-h-32],[92,-h]]),3.4,COL);br(R([[-92,-h],[-42,-h+30],[42,-h+30],[92,-h]]),2.6,COL);br(R([[-92,h],[-42,h+32],[42,h+32],[92,h]]),3.4,COL);
 br(R([[-88,-h+10],[-94,-h+66],[-66,-h+86],[-68,-h+44]]),2.6,COL);br(R([[86,h-10],[94,h-78],[64,h-102],[68,h-52]]),2.6,COL,{a:n});
 eye(-28,cy-4);eye(28,cy-4);
 var flame=function(end,al,sc,ph){if(al<=.02)return;var f=18*w(5,ph),y=end*(h+22),F=function(p){return xf(bz(p.map(function(v){return [v[0]*sc,y+end*v[1]*sc];})),0,cy,a,1);};
  var c=Z(0,end*(h+90*sc));glow(c[0],c[1],130*sc,SE[2],.35*al);br(F([[0,0],[-66,10],[-62,80],[f,160],[30,90],[64,70],[40,20],[24,0],[0,0]]),3,W,{a:al});br(F([[0,12],[-24,30],[-16,60],[f*.5,92],[14,60],[20,34],[0,12]]),1.8,W,{a:al*.8,sm:0});
  br(R([[0,end*h+end*4],[0,end*(h+8)],[0,end*(h+14)],[0,end*(h+28)]]),2.6,COL,{a:al});};
 flame(-1,1,1+.2*k,0);flame(1,1-rm(u,0,.35),1,.4);
 for(i=0;i<3;i++){var t=((i/3)+(L===null?.3:L*2))%1,p=Z(i%2?60:-60,h-30+t*50);dot(p[0]*(1),p[1]+t*70*n,6,W,(1-t)*n*.8,2);}
 P.a([[-230,350],[-100,328],[100,328],[230,350]],3,{a:k});P.a([[-360,372],[-120,360],[120,360],[360,372]],1.8,{a:.6});
 var tip=Z(0,-h-110);HK.ring7(q,tip[0],tip[1],112);HK.rays7(q,tip[0],tip[1],130,210,28);
}
pic('martyr',{nm:'Martyr',col:COL,code:'S22',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
