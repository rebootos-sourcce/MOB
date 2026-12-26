/* Anticipation to Presence. One window, one turn: all the places it was leaning toward come to rest around here. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[2],W=[244,240,232];
/* one stroke that is the feeling at k=0 and what it turns into at k=1 */
function mo(a,b,k,wd,col,o){br(HK.mix(a,b,k),wd,col||COL,o);}
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.65)),q=rm(u,.45,1),n=1-k,i,d;
 var j,lean=(L===null?.3:(L*4)%1);
 for(j=0;j<6;j++){var r=60+j*16,x=-260+j*104+(j<5?lean*40:0),y=40-j*26,R=56+j*66+(j===0?0:6*w(1,j/6));
  br(E(x+(0-x)*k,y+(0-y)*k,r+(R-r)*k,r+(R-r)*k),j===0?4.2:j%2?1.8:2.8,COL,{a:1-.5*n*(j/6),sm:j%2?0:3.4,t:'even'});}
 /* the lean: one arrow run far ahead of where it stands */
 if(n>.02){br(bz([[-330,200],[-150,210],[60,120],[330,-190]]),3,W,{a:n,t:'head',sm:3.4});br([[250,-166],[336,-198],[332,-108]],3,W,{a:n,sm:3.4});}
 var ex=-260*n,ey=40*n;eye(ex,ey);glow(ex,ey,100+120*k,W,.14+.24*k);
 if(k>.02){br([[-430,0],[-80,0]],1.6,W,{a:k*.6,sm:2.4});br([[80,0],[430,0]],1.6,W,{a:k*.6,sm:2.4});br([[0,-430],[0,-80]],1.6,W,{a:k*.6,sm:2.4});br([[0,80],[0,430]],1.6,W,{a:k*.6,sm:2.4});}
 HK.ring7(q,0,0,88);HK.rays7(rm(u,.6,1),0,0,394,446,56);
}
pic('ch:cf:Anticipation',{nm:'Anticipation',opp:'Presence',col:COL,code:'F9',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
