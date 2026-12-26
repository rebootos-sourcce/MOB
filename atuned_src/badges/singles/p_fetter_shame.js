/* Shame to Worth. One window, one turn: the folds that hid it open, and it is a cut stone. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[1],W=[244,240,232];
/* one stroke that is the feeling at k=0 and what it turns into at k=1 */
function mo(a,b,k,wd,col,o){br(HK.mix(a,b,k),wd,col||COL,o);}
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.65)),q=rm(u,.45,1),n=1-k,i,d;
 if(HK.sm()){for(d=-1;d<=1;d+=2){br(bz([[d*40,-400],[d*330,-300],[d*470,120],[d*90,400]]),5,COL,{t:'even',sm:9});br(bz([[d*20,-280],[d*200,-190],[d*290,80],[d*50,280]]),5,COL,{t:'even',sm:6});}
  var D=[[0,-150],[140,0],[0,170],[-140,0],[0,-150]];HK.fill(D,HK.tint(COL,W,.6));br(D,5,HK.tint(COL,W,.6),{t:'even',sm:6});return;}
 var br_=8*w(2),top=[0,-210],L0=[-200,-60],R0=[200,-60],tip=[0,230],l1=[-80,-60],r1=[80,-60];
 /* the folds drawn over it, bowed; then drawn back */
 for(d=-1;d<=1;d+=2)for(i=0;i<3;i++){var A0=bz([[d*(30+i*12),-270-i*26],[-d*(150+i*50),-270+i*20+br_],[-d*(250+i*46),10+i*30],[-d*(60+i*20),250+i*34]]),
   B0=bz([[d*(250+i*40),-250+i*30],[d*(410+i*18),-130+i*40],[d*(390+i*14),150+i*20],[d*(130+i*30),330+i*14]]);mo(A0,B0,k,i===0?4.2:2.4-i*.4,COL,{sm:i<2?3:0,a:1-i*.18});}
 var y=40*n-10*k,s=.55+.45*k,Q=function(p){return [p[0]*s,p[1]*s+y];},col=HK.tint(COL,W,.75*k);
 [[top,L0],[L0,tip],[tip,R0],[R0,top]].forEach(function(e){br([Q(e[0]),Q(e[1])],3.4,col,{t:'even',sm:4});});br([Q(L0),Q(R0)],2.4,col,{a:k,sm:2.6});
 [[top,l1],[top,r1],[l1,tip],[r1,tip]].forEach(function(e){br([Q(e[0]),Q(e[1])],1.6,col,{a:.35+.65*k});});
 glow(0,y,110+170*k,W,.14+.26*k);eye(0,y-20,.5+.5*k);
 if(q>0){[top,L0,R0,tip].forEach(function(p,j){var z=rm(q,j*.1,j*.1+.5),x=Q(p);if(z>0){br([[x[0]-44*z,x[1]],[x[0]+44*z,x[1]]],1.8,W,{sm:0});br([[x[0],x[1]-44*z],[x[0],x[1]+44*z]],1.8,W,{sm:0});}});HK.rays7(q,0,y,240,350,35);}
 HK.ring7(rm(u,.6,1),0,0,436);
}
pic('ch:cf:Shame',{nm:'Shame',opp:'Worth',col:COL,code:'F3',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
