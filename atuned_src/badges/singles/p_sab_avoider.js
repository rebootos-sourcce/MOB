/* S33 Avoider. One window, one turn: the head comes out and meets what was waiting. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,o=io(rm(u,.1,.65)),br_=7*w(2),kn=Math.max(0,w(3))*n;
 br(bz([[-330,190],[-330,-30],[-200,-180-br_],[-70,-180-br_]]),4.2,COL);br(bz([[-70,-180-br_],[60,-180-br_],[190,-30],[190,190]]),4.2,COL);br(bz([[-354,192],[-220,222],[80,222],[212,192]]),3.8,COL);br(bz([[-354,192],[-220,170],[80,170],[212,192]]),1.8,COL,{a:.7});
 br(bz([[-240,30],[-200,-70],[-140,-96],[-70,-96],[0,-96],[60,-70],[100,30],[30,60],[-170,60],[-240,30]]),2.6,COL);
 [[-240,30,-314,120],[-170,56,-200,176],[30,56,60,176],[100,30,172,112],[-140,-92,-170,-160],[0,-92,30,-160]].forEach(function(s){br([[s[0],s[1]],[s[2],s[3]]],1.8,COL,{a:.8,sm:0});});
 br(bz([[-290,206],[-300,260],[-280,290],[-230,290],[-200,290],[-206,240],[-206,218]]),3.4,COL);br(bz([[60,218],[54,260],[70,292],[120,292],[150,290],[150,240],[140,210]]),3.4,COL);br(bz([[-344,184],[-380,200],[-400,224],[-420,226]]),3,COL,{t:'head'});
 /* the head: drawn right in, then out to meet it */
 var x=110+170*o,y=100-44*o;
 if(o>.02){br(bz([[180,110],[210,100],[x-60,y-10],[x-20,y-40]]),3.6,COL,{a:o});br(bz([[186,178],[230,170],[x-40,y+66],[x,y+50]]),3.6,COL,{a:o});}
 br(bz([[x-20,y-40],[x+40,y-72],[x+110,y-40],[x+100,y+6]]),3.6,COL,{a:.3+.7*o,sm:o<.5?2.6:undefined});br(bz([[x+100,y+6],[x+90,y+44],[x+40,y+56],[x,y+50]]),3.6,COL,{a:.3+.7*o,sm:o<.5?2.6:undefined});
 br(bz([[178,70],[140,90],[140,150],[180,190]]),2.6,COL,{a:1-o,sm:3});
 var blink=n*(.55+.45*Math.max(0,w(1,.65)));eye(x+30*o+40*(o),y-14,Math.min(1,o+blink));
 P.a([[-440,302],[-160,296],[160,296],[440,302]],3,{a:.85});
 /* what is waiting to be dealt with: a light that knocks */
 var lx=390-4*k,ly=40+10*w(1)*n;glow(lx,ly,90+40*kn+60*k,W,.2+.2*kn+.2*k);br(E(lx,ly,26+8*kn,26+8*kn),2.6,W,{sm:3.4});eye(lx,ly);
 if(n>.05)for(i=0;i<2;i++){var r=56+i*34+kn*20;br(E(lx,ly,r,r,2.5,3.8),1.8,W,{a:n*kn*(1-i*.3),sm:i?0:2.4});}
 HK.ring7(q,lx,ly,62);HK.rays7(q,lx,ly,78,150,21);HK.lights7(rm(u,.55,1),[[-240,30],[-170,56],[-70,-96],[30,56],[100,30],[-140,-92],[0,-92]],7);HK.ring7(rm(u,.65,1),-40,0,436);
}
pic('avoider',{nm:'Avoider',col:COL,code:'S33',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
