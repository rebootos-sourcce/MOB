/* S15 Loner. One window, one turn: it uncurls and turns toward the other light. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[3],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,x0=-60-40*k,y0=80+40*k,br_=1+.025*w(2);
 var rx=(210+30*k)*br_,ry=(210-40*k)*br_,a0=1.9+1.1*k,a1=a0+(6.2832-1.2*k)-.0;
 for(i=0;i<34;i++){var a=a0+(a1-a0)*i/33,c=Math.cos(a),s=Math.sin(a),lean=.16;if(k>.3&&s>.55)continue;var l=(i%2?92:66)*(1-.15*k);
  br([[x0+c*rx,y0+s*ry],[x0+Math.cos(a-lean)*(rx+l),y0+Math.sin(a-lean)*(ry+l)]],i%2?2.6:1.8,COL,{t:'head',sm:i%2?3:0});}
 br(E(x0,y0,rx,ry,a0,a1),3.8,COL);br(E(x0,y0,rx*.66,ry*.66,a0+.5,a0+4.4),1.5,COL,{a:.7});br(E(x0,y0,rx*.38,ry*.38,a0+1.6,a0+4.9),1.5,COL,{a:.5});
 /* the face: tucked away, then out */
 var fx=x0+120+90*k,fy=y0+40+10*k;
 br(bz([[fx-60,fy-90*k-20],[fx+20,fy-90*k-10],[fx+60+60*k,fy],[fx+90+90*k,fy+36]]),3.4,COL,{a:.35+.65*k});br(bz([[fx+90+90*k,fy+36],[fx+40,fy+90],[fx-20,fy+100],[fx-80,fy+80]]),3.4,COL,{a:.35+.65*k});
 dot(fx+90+90*k,fy+36,6,W,.4+.6*k,3);eye(fx+20+30*k,fy-6,.25+.75*k);br(bz([[fx-20,fy-70*k],[fx-30,fy-120*k],[fx+14,fy-116*k],[fx+12,fy-60*k]]),2.6,COL,{a:k});
 br([[x0-90,y0+ry],[x0-96,y0+ry+40]],2.6,COL,{a:k});br([[x0+100,y0+ry-10],[x0+110,y0+ry+40]],2.6,COL,{a:k});P.a([[-400,340],[-130,350],[130,350],[400,340]],2.6,{a:.8});
 var lx=300+10*w(1),ly=-200+60*k+8*w(1,.25);glow(lx,ly,120,W,.3);eye(lx,ly);br(E(lx,ly,44,44),1.5,W,{a:.5,sm:2.2});
 HK.ring7(q,lx,ly,78);HK.lights7(rm(u,.55,1),[[x0+230,y0-130],[x0+275,y0-170],[x0+320,y0-200]],5);HK.rays7(q,lx,ly,96,160,21);
}
pic('loner',{nm:'Loner',col:COL,code:'S15',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
