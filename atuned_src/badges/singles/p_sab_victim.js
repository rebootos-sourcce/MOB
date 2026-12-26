/* S03 Victim. One window, one turn: the cloud moves off its own spot and something grows there. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[0],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var cx=-140*k+10*w(1),cy=-200-40*k,s=1-.18*k,Q=function(p){return xf(bz(p),cx,cy,0,s);},i;
 br(Q([[-290,70],[-360,30],[-320,-84],[-206,-62],[-206,-190],[-18,-238],[50,-110],[120,-214],[300,-150],[248,-20],[350,-30],[378,62],[292,74]]),4,COL);
 br(Q([[292,74],[120,100],[-120,100],[-290,70]]),3,COL);br(Q([[-262,36],[-300,-30],[-240,-52],[-190,-34]]),1.5,COL,{a:.55});br(Q([[-158,-68],[-150,-158],[-30,-190],[20,-104]]),1.5,COL,{a:.55});br(Q([[86,-108],[130,-180],[250,-138],[222,-46]]),1.5,COL,{a:.55});
 eye(cx+(-30+14*k)*s,cy+(-14+20*k)*s);eye(cx+(42+14*k)*s,cy+(-14+20*k)*s);
 var rain=1-rm(u,0,.45);for(i=0;i<7&&rain>0;i++){var f=(i*.29+(L===null?0:L*6))%1,x=-168+i*56,y=-66+f*300;br([[x+cx*.2,y],[x+cx*.2-12,y+96]],i%2?1.5:2.6,COL,{a:rain,t:'head'});}
 P.a([[-350,318],[-190,314],[-140,366],[0,368],[140,366],[190,314],[350,318]],3.8);P.a([[-290,350],[-180,352],[-120,398],[0,398],[120,398],[180,352],[290,350]],1.5,{a:.5});
 var g1=rm(u,.35,.75),lf=io(rm(u,.55,.9)),sw=16*w(1,.4);br(bz([[0,366],[-14,280],[22,210],[0,118]]),3.6,SE[3],{q:g1,t:'head'});
 for(var d=-1;d<=1&&lf>0;d+=2){var y=d<0?262:208;br(bz([[2,y],[d*56*lf,y-84*lf],[d*140*lf,y-80*lf+sw],[d*178*lf,y-46*lf+sw],[d*120*lf,y-8],[d*56*lf,y+8],[2,y]]),2.6,SE[3]);br(bz([[2,y],[d*56*lf,y-36*lf],[d*100*lf,y-48*lf+sw],[d*150*lf,y-44*lf+sw]]),1.5,SE[3],{a:.7});}
 var b=rm(u,.75,1);if(b>0){eye(0,104,b);HK.ring7(b,0,104,70);HK.rays7(b,0,104,86,150,14);}
}
pic('victim',{nm:'Victim',col:COL,code:'S03',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
