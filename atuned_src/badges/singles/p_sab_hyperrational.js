/* S07 Hyper-Rational. One window, one turn: the box unfolds and the flame it was measuring stands up. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[5],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var fl=16*w(2),i,h=300*n-70*k;
 P.l([[-230,270],[150,270]],4);P.l([[-150,180],[230,180]],2.6);P.l([[-230,270],[-150,180]],2.6);P.l([[150,270],[230,180]],2.6);
 /* the walls: standing while it measures, laid open at the turn */
 var T=function(x,y){return [x-(x<-40?1:-1)*0,y];},t0=270-h,t1=180-h;
 P.l([[-230,270],[-230-90*k,t0]],4);P.l([[150,270],[150+90*k,t0]],4);P.l([[-230-90*k,t0],[150+90*k,t0]],4,{a:n+.001});
 P.l([[-150,180],[-150-90*k,t1]],2.6);P.l([[230,180],[230+90*k,t1]],2.6);P.l([[-150-90*k,t1],[230+90*k,t1]],2.6,{a:n});
 P.l([[-230-90*k,t0],[-150-90*k,t1]],2.6);P.l([[150+90*k,t0],[230+90*k,t1]],2.6);
 for(i=1;i<4;i++){P.l([[-230+i*95,270],[-230+i*95,270-h*.12]],1.5,{a:.8});}
 var s=1+.75*k,F=function(p){return p.map(function(v){return [v[0]*s,220+(v[1]-220)*s];});};
 br(bz(F([[0,210],[-96,180],[-70,90],[fl*.4,20],[0+fl,-10],[-4,40],[20,70],[80,120],[84,188],[0,210]])),3.8,W);br(bz(F([[0,200],[-44,184],[-30,130],[6,96],[20,140],[44,166],[0,200]])),2.6,W,{a:.8});
 eye(-56,t0-46+40*k);eye(40,t0-46+40*k);
 /* it measures: rules on the front edges */
 for(i=1;i<10&&n>.02;i++){br([[-230+i*38,270],[-230+i*38,270-(i%3?14:28)]],1.8,W,{a:n*.8,sm:0});br([[-230,270-i*h/10],[-230+(i%3?14:28),270-i*h/10]],1.8,W,{a:n*.8,sm:0});}
 HK.rays7(q,0,90,170,420,28,-1.5708);HK.ring7(q,0,90,424);
}
pic('hyper rational',{nm:'Hyper-Rational',col:COL,code:'S07',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
