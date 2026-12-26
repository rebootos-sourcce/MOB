/* S19 Procrastinator. One window, one turn: the shell it was still getting ready in opens, and it begins. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var sw=.08*w(1)*n,op=io(rm(u,.15,.75)),i,d,sm=HK.sm(),zs=sm?1.3:1,R=function(a){return xf(bz(a),0,-240,sw,zs);},G=function(x,y){return xf([[x,y]],0,-240,sw,zs)[0];};
 P.a([[-440,-240],[-200,-272],[130,-222],[440,-256]],4.4);P.a([[-420,-212],[-200,-242],[140,-196],[430,-228]],1.8,{a:.6});P.a([[230,-240],[280,-300],[320,-312],[380,-320]],2.6);br(E(392,-328,26,12,0,6.2832,-.4),2.6,SE[3],{sm:2.6});
 /* the stalk it hangs by */
 br([[0,-240],G(0,26)],3.4,COL);br(R([[-26,30],[-12,8],[12,8],[26,30]]),3,COL);
 /* the chrysalis: a narrow neck, broad shoulders, a ringed tail to a point. it parts down the middle */
 for(d=-1;d<=1;d+=2){var T=function(a){return xf(R(a),d*240*op,40*op,d*.5*op,1);},al=1-.75*op;
  br(T([[d*26,30],[d*34,70],[d*100,74],[d*128,130]]),4.2,COL,{a:al});br(T([[d*128,130],[d*152,190],[d*112,230],[d*104,280]]),4.2,COL,{a:al});br(T([[d*104,280],[d*100,350],[d*44,420],[0,500]]),4,COL,{a:al});
  br(T([[d*104,280],[d*60,250],[d*26,244],[0,240]]),2.8,COL,{a:al,sm:3});
  for(i=0;i<3;i++){var y=318+i*48,x=d*(88-i*26);br(T([[x,y],[x*.6,y-18],[x*.3,y-24],[0,y-26]]),2.4,COL,{a:al,sm:i<2?2.6:0});}
  br(T([[d*10,96],[d*52,130],[d*66,190],[d*40,240]]),2.2,COL,{a:al*.85,sm:0});br(T([[d*92,108],[d*112,160],[d*80,200],[d*62,262]]),1.5,COL,{a:al*.7,sm:0});
  if(op<.5)[[104,122],[122,176],[52,82]].forEach(function(p,j){var q2=G(d*p[0],p[1]);dot(q2[0],q2[1],4,HK.tint(SE[2],W,.4),al*(.6+.4*w(2,j/3)),3);});}
 /* wings, folded inside, then open */
 var f=io(rm(u,.3,.9)),beat=1+.06*w(2)*f;
 if(f>0)for(d=-1;d<=1;d+=2){var W2=function(a){return bz(a.map(function(v){return [v[0]*d*f*beat,(v[1]-80)*(.4+.6*f)+80];}));};
  br(W2([[10,30],[130,-200],[380,-220],[360,-40]]),4,COL,{t:'even'});br(W2([[360,-40],[340,90],[150,90],[14,80]]),3.4,COL);br(W2([[14,100],[180,110],[280,200],[210,300]]),3.4,COL);br(W2([[210,300],[130,360],[40,230],[10,130]]),2.6,COL);
  br(W2([[16,44],[110,-60],[200,-110],[300,-120]]),1.5,COL,{a:.8});br(W2([[18,70],[120,30],[200,20],[300,-10]]),1.5,COL,{a:.8});br(W2([[16,116],[90,150],[150,200],[190,260]]),1.5,COL,{a:.8});
  var s1=rm(u,.55+(d>0?.08:0),.9);if(s1>0)HK.lights7(s1,[[d*280,-120],[d*250,-20],[d*170,-70],[d*190,240],[d*140,170],[d*90,-10],[d*310,-60]],7);}
 if(f>0){br(bz([[0,20],[26,60],[20,210],[0,240]]),3.4,COL);br(bz([[0,20],[-26,60],[-20,210],[0,240]]),3.4,COL);for(d=-1;d<=1;d+=2)br(bz([[d*8,26],[d*24,-40],[d*50,-70],[d*90,-90]]),2.6,COL,{a:f});}
 var y0=160-120*op,e1=G(-32,y0),e2=G(32,y0);eye(e1[0],e1[1],.6+.4*k+.2*n*Math.max(0,w(1,.6)));eye(e2[0],e2[1],.6+.4*k+.2*n*Math.max(0,w(1,.6)));
 /* motion that is not yet progress: it turns in place */
 for(i=0;i<3&&n>.03&&!sm;i++){var r=190+i*34;P.e(0,140,r,r*.34,1.8,{a:n*(.7-i*.18)},3.5-w(1,i/3)*.3,4.5-w(1,i/3)*.3);P.e(0,140,r,r*.34,1.8,{a:n*(.6-i*.18)},4.9+w(1,i/3)*.3,5.9+w(1,i/3)*.3);}
 HK.ring7(rm(u,.6,1),0,40,430);
}
pic('procrastinator',{nm:'Procrastinator',col:COL,code:'S19',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
