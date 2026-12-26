/* 3rd Eye seal. Closes when every teacher on this turn is sealed. One window, one turn: the ring closes. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[5],W=[244,240,232];
function art(u,t){
 /* at 48 px a lit seal is closed and an unearned one is open */
 var k=HK.sm()?(HK.ghost()?0:1):io(rm(u,.05,.6))*1,br_=1+.012*w(1);
 HK.seal(5,404*br_,64,k,COL);
 if(k>0){glow(0,0,150,COL,.35*k);eye(0,0,k);}
 HK.ring7(rm(u,.55,1),0,0,442,-1.5708+.2*w(1));
}
pic('seal:3rd Eye',{nm:'3rd Eye seal',col:COL,code:'SL6',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
