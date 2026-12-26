/* Apathy to Joy. One window, one turn: the slack lines lift and spring up as a fountain. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[4],W=[244,240,232];
/* one stroke that is the feeling at k=0 and what it turns into at k=1 */
function mo(a,b,k,wd,col,o){br(HK.mix(a,b,k),wd,col||COL,o);}
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.65)),q=rm(u,.45,1),n=1-k,i,d;
 var j;
 if(HK.sm()){for(j=0;j<3;j++)br(bz([[-400+j*30,-240+j*210],[-190,-90+j*210],[190,-90+j*210],[400-j*30,-240+j*210]]),5,COL,{t:'even',sm:10});HK.fill(E(0,-300,62,62),W,.75);br(E(0,-300,62,62),3,W,{a:.8,sm:4});return;}
 for(j=0;j<7;j++){var dx=(j-3),sag=18*w(1,j/7)*n,y=-120+j*66,A0=bz([[-390+(j%2)*50,y],[-150,y+46+sag],[150,y+52+sag],[390-((j+1)%2)*50,y+(j%3)*10]]),
   sp=(L===null?0:14*w(2,j/7))*k,B0=bz([[dx*13,330],[dx*16,-180-(3-Math.abs(dx))*70-sp],[dx*120,-390+Math.abs(dx)*60-sp],[dx*128+(dx===0?1:0),-40+Math.abs(dx)*44]]);
  mo(A0,B0,k,j%2?2.6:4,k>.6?HK.tint(COL,SE[j],rm(q,j*.05,j*.05+.5)*.85):COL,{t:k>.5?'head':'mid',sm:j%2?3:4});
  if(q>0){var z=rm(q,j*.07,j*.07+.5);if(z>0){var bx=dx*128,by=-4+Math.abs(dx)*44+((L===null?.5:(L*3+j*.37)%1))*60;dot(bx,by,9*z,HK.tint(SE[j],W,.4),z,4);dot(bx*.82,by-90+Math.abs(dx)*8,6*z,HK.tint(SE[j],W,.4),z,3);}}}
 br([[-200,340],[-70,360],[70,360],[200,340]],3,COL,{a:.8});
 var ey=200-520*k+10*w(1);eye(0,ey,.45+.55*k);glow(0,ey,90+120*k,W,.1+.3*k);
 HK.ring7(rm(u,.6,1),0,0,436);
}
pic('ch:cf:Apathy',{nm:'Apathy',opp:'Joy',col:COL,code:'F5',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
