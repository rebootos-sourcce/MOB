/* S06 Hyper-Achiever. One window, one turn: the wheel comes to rest and the runner sleeps in it. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[1],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var spin=(L===null?.2:.2+L*4*Math.PI*n)+1.1*k,R=378,cy=-20,i;
 var sm=HK.sm();br(E(0,cy,R,R),4.2,COL,{sm:sm?4:undefined});br(E(0,cy,R-34,R-34),1.5,COL,{a:.8});br(E(0,cy,26,26),2.6,COL);
 for(i=0;i<7;i++){var a=spin+i*.8976;br(bz([[Math.cos(a)*26,cy+Math.sin(a)*26],[Math.cos(a+.2)*130,cy+Math.sin(a+.2)*130],[Math.cos(a+.2)*240,cy+Math.sin(a+.2)*240],[Math.cos(a)*(R-34),cy+Math.sin(a)*(R-34)]]),1.5,COL,{a:.6,sm:0});}
 P.a([[-214,432],[-170,370],[-130,330],[-96,300]],2.6,{a:.6,sm:0});P.a([[96,300],[130,330],[170,370],[214,432]],2.6,{a:.6,sm:0});P.a([[-290,432],[-100,426],[100,426],[290,432]],3);
 /* the runner, a long lean line: flat out, then curled round itself */
 var hop=(L===null?0:-Math.abs(Math.sin(L*8*Math.PI))*18*n)+6*w(2)*k,M=function(f,s){return f.map(function(p,j){var x=p[0]+(s[j][0]-p[0])*k,y=p[1]+(s[j][1]-p[1])*k+hop;return sm?[x*1.3,(y-300)*1.45+290]:[x,y];});};
 var back=M([[-190,208],[-130,80],[40,90],[108,162]],[[-150,268],[-190,110],[110,100],[118,238]]),belly=M([[-190,208],[-100,262],[30,246],[128,214]],[[-150,268],[-80,340],[80,330],[110,292]]);
 var head=M([[108,162],[180,96],[250,150],[206,196]],[[118,238],[186,250],[170,330],[80,306]]),jaw=M([[206,196],[180,222],[150,222],[128,214]],[[80,306],[96,304],[104,298],[110,292]]);
 if(sm)HK.fill(bz(back).concat(bz(head).slice(1),bz(jaw).slice(1),bz(belly).reverse()),COL);
 [back,head].forEach(function(c){br(bz(c),4.2,COL);});br(bz(belly),2.8,COL);br(bz(jaw),2.6,COL);
 br(bz(M([[140,134],[96,60],[36,40],[12,72]],[[126,236],[90,170],[10,160],[-40,190]])),3,COL,{t:'head'});br(bz(M([[152,128],[132,48],[88,8],[58,22]],[[140,234],[120,156],[60,134],[14,146]])),2.6,COL,{t:'head'});br(bz(M([[140,134],[104,84],[56,70],[12,72]],[[126,236],[90,196],[30,182],[-40,190]])),1.5,COL,{a:.6});
 var sw=L===null?[.6,-.4]:[Math.sin(L*8*Math.PI),Math.sin(L*8*Math.PI+3.14)];
 br(bz(M([[60,244],[90+sw[0]*40,300],[150+sw[0]*80,286],[206+sw[0]*60,330]],[[60,330],[30,346],[0,344],[-30,330]])),3.4,COL,{t:'head'});
 br(bz(M([[-150,236],[-190+sw[1]*40,290],[-250+sw[1]*70,270],[-276+sw[1]*40,330]],[[-120,300],[-90,340],[-40,350],[10,336]])),3.4,COL,{t:'head'});
 var ep=M([[196,154]],[[140,286]])[0];eye(ep[0],ep[1],1-.6*k);
 if(n>.02)[0,1,2].forEach(function(j){br([[-340+j*18,110+j*48+hop],[-222,110+j*48+hop]],1.8,W,{a:n*.8,t:'head',sm:j===1?3:0});});
 HK.ring7(q,0,cy,R+40,spin);HK.lights7(rm(u,.6,1),[[40,150],[86,104],[132,56],[176,8]],5);
}
pic('hyper achiever',{nm:'Hyper-Achiever',col:COL,code:'S06',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
