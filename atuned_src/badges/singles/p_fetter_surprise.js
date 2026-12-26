/* Surprise to Readiness. One window, one turn: the scattered jolt gathers into a drawn bow. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[3],W=[244,240,232];
/* one stroke that is the feeling at k=0 and what it turns into at k=1 */
function mo(a,b,k,wd,col,o){br(HK.mix(a,b,k),wd,col||COL,o);}
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.65)),q=rm(u,.45,1),n=1-k,i,d;
 var j,jit=(L===null?0:Math.sin(L*40*Math.PI))*8*n,dr=16*w(1)*k;
 /* rays of a jolt; then bow, string and arrow */
 var T=[bz([[60,-330],[250,-250],[250,-90],[130,0]]),bz([[130,0],[250,90],[250,250],[60,330]]),[[60,-330],[-150-dr,0]],[[-150-dr,0],[60,330]],[[-230-dr,0],[330,0]],[[260,-60],[340,0]],[[260,60],[340,0]],[[-170-dr,0],[-250-dr,-52]],[[-170-dr,0],[-250-dr,52]]];
 for(j=0;j<9;j++){var a=j*.698-1.4+.1*w(2,j/9)*n,r0=90+(j%3)*30+jit,r1=300+((j*5)%4)*34,A0=[[Math.cos(a)*r0-40,Math.sin(a)*r0-30],[Math.cos(a)*r1-40,Math.sin(a)*r1-30]];
  mo(A0,T[j],k,j<2?4.4:j<4?2.2:j===4?3.8:2.8,j===4&&k>.6?W:COL,{t:j<2?'mid':(k>.5?'even':'head'),sm:j===2||j===3?2.6:4});}
 var ex=-40+380*k,ey=-30*n;eye(ex,ey);glow(ex,ey,90+60*k,W,.2+.2*k);if(n>.05){br(E(-40,-30,56,56),2.6,W,{a:n,sm:3});}
 if(q>0)for(i=0;i<7;i++){var z=rm(q,i*.06,i*.06+.5),y=-105+i*35;br([[-430+Math.abs(i-3)*12,y],[-300+Math.abs(i-3)*12,y]],1.8,SE[i],{q:z,a:(y===0?0:.85),sm:i%3===1?2.4:0});}
 HK.ring7(rm(u,.65,1),0,0,436);
}
pic('ch:cf:Surprise',{nm:'Surprise',opp:'Readiness',col:COL,code:'F8',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
