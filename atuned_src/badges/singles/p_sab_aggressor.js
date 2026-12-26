/* S21 Aggressor. One window, one turn: the head lowers and the horns hold the small shaking thing. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[2],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var d,i,dy=70*k+9*w(2)*n,q1=io(rm(u,.15,.8)),sh=(L===null?0:Math.sin(L*24*Math.PI))*7*(1-.7*k);
 for(d=-1;d<=1;d+=2){var S1=[],S2=[];for(i=0;i<=80;i++){var t=i/80,an=-1.5708+t*8.2,r=196*(1-t*.74),cx=d*(196+10*k),cy=-70+dy;S1.push([cx+d*Math.cos(an)*r*.98,cy+Math.sin(an)*r]);if(t<.7)S2.push([cx+d*Math.cos(an)*r*.8,cy+Math.sin(an)*r*.8]);}
  br([[d*52,-196+dy],[d*120,-260+dy]].concat(S1),4.4,COL,{t:'head'});br(S2,1.8,COL,{a:.75,sm:0});
  for(i=1;i<5;i++){var p=S1[i*8],p2=S2[i*8];br([p,p2],1.5,COL,{a:.6,sm:0});}
  br(bz([[d*52,-196+dy],[d*96,-60+dy],[d*76,120+dy],[d*46,210+dy]]),3.8,COL);br(bz([[d*60,-60+dy],[d*120,-40+dy],[d*170,0+dy],[d*186,40+dy]]),2.6,COL);
  eye(d*48,-40+dy);br([[d*86,-96+dy+26*k*0],[d*22,-66+dy-22*k]],3,COL,{a:n});br(bz([[d*14,150+dy],[d*20,170+dy],[d*30,176+dy],[d*40,170+dy]]),2.6,COL);
  if(n>.03)for(i=0;i<3;i++)br([[d*(250+i*34),170+i*40],[d*(390+i*14),196+i*56]],1.8,W,{a:n*(.8-i*.2),t:'head',sm:i===1?2.4:0});}
 br(bz([[-52,-196+dy],[-20,-214+dy],[20,-214+dy],[52,-196+dy]]),3.8,COL);br(bz([[-46,210+dy],[-20,238+dy],[20,238+dy],[46,210+dy]]),3.8,COL);br([[0,120+dy],[0,200+dy]],1.5,COL,{a:.7});
 /* what was underneath it */
 var t=rm(u,.3,.75);if(t>0){var x=sh,y=-300+dy+30*k;glow(x,y,150,W,.32*t);br(E(x,y,36*t,36*t),2.6,W,{sm:3});eye(x,y,t);br(bz([[-150,-236+dy],[-100,-190+dy],[-40,-230+dy],[0,-236+dy],[40,-230+dy],[100,-190+dy],[150,-236+dy]]),2.6,W,{a:t*.8});}
 HK.ring7(q,0,-270+dy,100);HK.rays7(q,0,-270+dy,118,190,21);HK.ring7(rm(u,.65,1),0,0,430);
}
pic('aggressor',{nm:'Aggressor',col:COL,code:'S21',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
