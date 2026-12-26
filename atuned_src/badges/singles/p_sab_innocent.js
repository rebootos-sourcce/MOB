/* S28 Innocent. One window, one turn: the wings open and it looks. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=[196,214,226],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,d,op=io(rm(u,.05,.6)),br_=6*w(2),peek=Math.max(0,w(1,.6))*n;
 br(bz([[-190,-40],[-250,-200],[-200,-300],[-190,-350]]),3.8,COL);br(bz([[-190,-350],[-130,-300],[-70,-290],[0,-290]]),3.8,COL);br(bz([[0,-290],[70,-290],[130,-300],[190,-350]]),3.8,COL);br(bz([[190,-350],[200,-300],[250,-200],[190,-40]]),3.8,COL);
 br(bz([[-190,-40],[-220,130],[-120,270],[0,270]]),3.8,COL);br(bz([[0,270],[120,270],[220,130],[190,-40]]),3.8,COL);
 for(i=0;i<3;i++)for(d=-1;d<=1;d++){var x=d*52+(i%2)*26-13,y=80+i*50;br(bz([[x-20,y],[x-12,y+22],[x+12,y+22],[x+20,y]]),1.5,COL,{a:.55});}
 br([[-70,270],[-84,312]],3,COL);br([[70,270],[84,312]],3,COL);P.a([[-320,318],[-100,308],[100,308],[320,318]],3.4);
 br(E(-78,-150,86,86),2.6,COL,{a:.25+.75*op,sm:2.6});br(E(78,-150,86,86),2.6,COL,{a:.25+.75*op,sm:2.6});br([[-16,-108],[0,-66],[16,-108]],3,COL);
 var see=.25*peek+op;eye(-78,-150,Math.min(1,see));eye(78,-150,Math.min(1,see*.6+op*.4));
 /* the wings, held over what it would rather not see */
 for(d=-1;d<=1;d+=2){var a=d*(-1.75*op+.05*peek*(d<0?1:0)),px=d*196,py=-10+br_,T=function(p){return xf(bz(p.map(function(v){return [v[0]*d-px,v[1]-py];})),px,py,a,1);};
  br(T([[196,-10],[210,-190],[90,-240],[-24,-180]]),4.2,COL);br(T([[-24,-180],[10,-160],[30,-146],[-6,-128]]),3,COL);br(T([[-6,-128],[40,-120],[50,-104],[24,-84]]),3,COL);br(T([[24,-84],[90,-60],[150,-10],[196,-10]]),3.8,COL);
  br(T([[180,-60],[140,-150],[80,-170],[20,-166]]),1.8,COL,{a:.7,sm:0});br(T([[176,-36],[130,-100],[90,-116],[44,-112]]),1.8,COL,{a:.7,sm:0});}
 if(q>0){for(i=0;i<7;i++){var z=rm(q,i*.05,i*.05+.6),r=410-i*19;br(E(0,330,r,r*.9,3.1416,6.2832),1.8,SE[i],{q:z,a:.85,sm:i%3===0?2.4:0});}}
}
pic('innocent',{nm:'Innocent',col:COL,code:'S28',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
