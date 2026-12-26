/* S16 People-Pleaser. One window, one turn: it keeps its own colour and lets the lights pass. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[1],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,br_=6*w(2),look=(L===null?0:Math.sin(L*6*Math.PI))*n;
 br(bz([[-150,110],[-150,-60-br_],[0,-130-br_],[110,-90]]),4.2,COL);br(bz([[110,-90],[140,-190],[230,-200],[262,-130]]),3.8,COL);br(bz([[262,-130],[330,-96],[372,-40],[356,-4]]),3.8,COL);
 br(bz([[356,-4],[300,20],[230,20],[180,-6]]),3.4,COL);br(bz([[180,-6],[160,90],[60,150],[-30,140]]),3.8,COL);
 /* the tail, a long coil */
 var T=[];for(i=0;i<=70;i++){var t=i/70,an=-1.2-t*11,r=132*(1-t*.82);T.push([-180+Math.cos(an)*r,230+Math.sin(an)*r]);}br([[-30,140],[-96,126],[-132,110]].concat(T),3.8,COL,{t:'head'});br(bz([[-150,110],[-190,104],[-200,96],[-180,98]]),2.6,COL);
 for(i=0;i<4;i++){var x=-90+i*62;br(bz([[x,100],[x-26,40],[x-16,-46-br_],[x+24,-96-br_]]),1.5,COL,{a:.65,sm:0});}
 br(bz([[140,-190],[170,-150],[210,-140],[262,-130]]),1.8,COL,{a:.8});
 br(bz([[-60,130],[-92,180],[-60,200],[-40,252]]),3,COL);br(bz([[130,70],[180,130],[150,180],[186,252]]),3,COL);br(bz([[60,130],[40,180],[66,200],[76,252]]),1.8,COL,{a:.7});
 P.a([[-60,262],[60,250],[220,262],[420,238]],4);P.a([[-30,288],[100,276],[260,286],[400,264]],1.5,{a:.6});
 /* one eye, trying to watch everyone at once */
 br(E(244,-86,38,38),2.6,W,{sm:3});var tx=n*Math.cos(look*2.4-1.6)*20+8*k,ty=n*Math.sin(look*2.4-1.6)*20;eye(244+tx,-86+ty);
 var who=[[-260,-200],[-40,-330],[240,-330]];
 who.forEach(function(p,j){var a=n;if(a<=.02)return;glow(p[0],p[1],70,W,.2*a);dot(p[0],p[1],7,W,a,3);br(bz([[p[0],p[1]+40],[p[0]+40,p[1]+110],[210-j*30,-200],[224,-134]]),1.5,W,{a:a*(.3+.5*Math.max(0,w(3,j/3))),sm:j===1?2.4:0});br(E(p[0],p[1],36,36),1.5,W,{a:a*.6,sm:2.4});});
 var pts=[];for(i=0;i<7;i++){var a2=-3.5+i*.62+.12*w(1,i/7);pts.push([20+Math.cos(a2)*390,-20+Math.sin(a2)*340]);}HK.lights7(q,pts,9);HK.ring7(rm(u,.6,1),0,0,430);
}
pic('people pleaser',{nm:'People-Pleaser',col:COL,code:'S16',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
