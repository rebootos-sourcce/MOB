/* Anger to Calm. One window, one turn: the jagged burst lies down into level water under a still sun. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[2],W=[244,240,232];
/* one stroke that is the feeling at k=0 and what it turns into at k=1 */
function mo(a,b,k,wd,col,o){br(HK.mix(a,b,k),wd,col||COL,o);}
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.65)),q=rm(u,.45,1),n=1-k,i,d;
 var j,flick=(L===null?0:Math.sin(L*32*Math.PI))*14*n;
 for(j=0;j<6;j++){var A0=[],B0=[],y=110+j*44,hw=390-j*34;for(i=0;i<=40;i++){var s=i/40,a=-3.1416+s*6.2832+j*.17,r=(j%2?(i%2?285:390):(i%2?115:215))+(i%2?-1:1)*flick;
   A0.push([Math.cos(a)*r,Math.sin(a)*r]);B0.push([-hw+s*hw*2,y+Math.sin(s*12.566+j+HK.ph())*(4+j*1.4)]);}
  mo(A0,B0,k,j===0?4.2:j<3?2.8:1.6,COL,{t:k>.5?'mid':'even',sm:j<3?3:0,a:j<2?1:rm(k,0,.5)});}
 var sy=-40-90*k,sr=30+80*k;br(E(0,sy,sr,sr),3,W,{a:.35+.65*k,sm:3});glow(0,sy,220,W,.1+.3*k);eye(-30*n,sy,1);eye(30*n,sy,n+.001);
 if(n>.05)for(i=0;i<7;i++){var an=i*.898-1.2;br([[Math.cos(an)*300,Math.sin(an)*300],[Math.cos(an+.08)*352,Math.sin(an+.08)*352],[Math.cos(an-.03)*360,Math.sin(an-.03)*360],[Math.cos(an+.04)*420,Math.sin(an+.04)*420]],2.4,W,{a:n*.8,t:'head',sm:i%2?0:2.4});}
 if(q>0)for(i=0;i<7;i++){var z=rm(q,i*.06,i*.06+.55);br([[-84+i*12,116+i*40],[84-i*12,116+i*40]],2.4,SE[i],{a:z*.9,q:z,sm:i%3===0?2.4:0});}
 HK.ring7(rm(u,.6,1),0,0,436);
}
pic('ch:cf:Anger',{nm:'Anger',opp:'Calm',col:COL,code:'F2',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
