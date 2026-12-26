/* S30 Catastrophizer. One window, one turn: it lets the air out, and the threat is a pebble. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,s=1-.48*k+.05*w(2)*n,cx=-70,cy=-20+14*w(1)+30*k,r=230*s,tr=(L===null?0:Math.sin(L*24*Math.PI))*6*n;
 cx+=tr;
 br(E(cx,cy,r,r*(.96-.2*k)),4.2,COL);br(E(cx,cy,r*.82,r*.8*(1-.2*k),3.5,4.6),1.5,COL,{a:.6});br(E(cx,cy,r*.66,r*.66*(1-.2*k),3.7,4.5),1.5,COL,{a:.5});
 for(i=0;i<22;i++){var a=i*6.2832/22;if(a<.32||a>5.96||(a>2.8&&a<3.5))continue;var l=(i%2?58:96)*(1-.85*k),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*(.96-.2*k);br([[x,y],[cx+Math.cos(a)*(r+l),cy+Math.sin(a)*(r*(.96-.2*k)+l)]],i%2?1.8:2.8,COL,{t:'head',sm:i%2?0:3});}
 var fl=24*w(3);br(bz([[cx-r,cy],[cx-r-60,cy-30],[cx-r-90,cy-90+fl],[cx-r-130,cy-80+fl],[cx-r-100,cy-30],[cx-r-100,cy+30],[cx-r-130,cy+80+fl],[cx-r-90,cy+90+fl],[cx-r-60,cy+30],[cx-r,cy]]),3.4,COL);
 br(bz([[cx-30,cy+r*.3],[cx-70,cy+r*.36+fl],[cx-70,cy+r*.62],[cx-20,cy+r*.6]]),2.6,COL);
 eye(cx+r*.46,cy-r*.26);eye(cx+r*.76,cy-r*.2);
 /* the tiny thing, and the size it has been made */
 var px=330-60*k,py=40+200*k;br(E(px,py,22,16,0,6.2832,-.3),3,W,{sm:4});eye(px,py,.7);
 if(n>.02){for(i=0;i<3;i++){var R0=70+i*62+10*w(2,i/3);br(E(px,py,R0,R0*1.3,2.2,4.1),1.8,W,{a:n*(.75-i*.18),sm:i===1?2.4:0});}br(bz([[px-20,py-20],[px-10,py-280],[px-190,py-440],[px-420,py-330]]),2.6,W,{a:n*.5,sm:2.4,t:'head'});br(bz([[px-420,py-330],[px-450,py-300],[px-430,py-260],[px-390,py-270]]),2.6,W,{a:n*.5,sm:2.4});}
 P.a([[-400,344],[-130,334],[130,334],[400,344]],3,{a:.85});
 var pts=[];for(i=0;i<9;i++)pts.push([cx+r+40+i*20,cy-30-Math.sin(i*.8)*40-i*18]);HK.lights7(rm(u,.5,1),pts,6);
 if(q>0){br(bz([[px-70,py+92],[px-40,py+76],[px+40,py+76],[px+70,py+92]]),1.8,SE[3],{q:q});HK.rays7(q,px,py,40,96,14);}HK.ring7(q,0,0,432);
}
pic('catastrophizer',{nm:'Catastrophizer',col:COL,code:'S30',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
