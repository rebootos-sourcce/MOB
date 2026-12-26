/* Shock to Groundedness. One window, one turn: the flying pieces come down and are a mountain with roots. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[5],W=[244,240,232];
/* one stroke that is the feeling at k=0 and what it turns into at k=1 */
function mo(a,b,k,wd,col,o){br(HK.mix(a,b,k),wd,col||COL,o);}
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.65)),q=rm(u,.45,1),n=1-k,i,d;
 var P0=[[-360,200],[-250,60],[-150,-90],[-60,-220],[0,-280],[70,-190],[160,-60],[260,80],[360,200]];
 for(i=0;i<8;i++){var a=P0[i],b=P0[i+1],an=i*.785+.4,r=210+(i%3)*70,cx=Math.cos(an)*r+14*w(3,i/8)*n,cy=Math.sin(an)*r*.95+14*w(2,i/8)*n,rot=an*2.3+1,len=64+(i%2)*40;
  mo([[cx-Math.cos(rot)*len,cy-Math.sin(rot)*len],[cx+Math.cos(rot)*len,cy+Math.sin(rot)*len]],[a,b],k,i%2?3.4:4.4,COL,{t:k>.9?'even':'mid'});
  if(n>.05)br([[cx-Math.cos(rot)*len,cy-Math.sin(rot)*len],[cx-Math.sin(rot)*46,cy+Math.cos(rot)*46],[cx+Math.cos(rot)*len,cy+Math.sin(rot)*len]],1.8,COL,{a:n*.8,sm:0,t:'even'});}
 br(bz([[-120,-140],[-60,-90],[-30,-130],[0,-100],[30,-130],[60,-90],[110,-130]]),2.4,W,{a:k,sm:3});
 br([[-430,200],[430,200]],3,COL,{a:k,sm:3});
 /* roots */
 [[-200,-290,330],[-70,-100,390],[0,10,420],[80,130,380],[210,300,320]].forEach(function(v,j){var z=rm(u,.35+j*.05,.7+j*.05);if(z<=0)return;br(bz([[v[0]*.6,200],[v[0]*.7,260],[v[0],270],[v[1],v[2]]]),2.6,COL,{q:z,t:'head',sm:j%2?0:3});br(bz([[v[0]*.8,262],[v[0]*.8-40,300],[v[1]-30,310],[v[1]-70,330]]),1.5,COL,{q:z,t:'head'});});
 var ex=0,ey=40*n-30*k;eye(ex,ey);glow(ex,ey,110+100*k,W,.15+.2*k);
 if(n>.05)for(i=0;i<2;i++)br(E(0,0,60+i*40+8*w(4),60+i*40+8*w(4)),1.8,W,{a:n*(.6-i*.2),sm:0});
 HK.lights7(rm(u,.55,1),[[-250,60],[-150,-90],[-60,-220],[0,-280],[70,-190],[160,-60],[260,80]],7);HK.ring7(rm(u,.65,1),0,0,436);
}
pic('ch:cf:Shock',{nm:'Shock',opp:'Groundedness',col:COL,code:'F6',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
