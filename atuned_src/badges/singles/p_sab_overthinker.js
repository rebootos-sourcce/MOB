/* S25 Overthinker. One window, one turn: the spiral lets out into one line, and it moves. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[5],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var i,cx=-40-90*k,cy=-20,bob=12*w(2),go=60*k,
  sp=function(t,m){var an=-.2+t*13.2,r=330*Math.pow(1-t,.95)+10;return [cx+Math.cos(an)*r*m,cy+Math.sin(an)*r*m+bob];};
 var O1=[],O2=[];for(i=0;i<=150;i++){O1.push(sp(i/150,1));O2.push(sp(i/150,.86));}
 br(O1,4.2,COL,{t:'head'});br(O2.slice(0,70),1.5,COL,{a:.55,sm:0});
 for(i=2;i<15;i++){var a=sp(i*.035,1),b=sp(i*.035+.075,.99);br(bz([a,[(a[0]+cx)/2+20,(a[1]+cy)/2],[(b[0]+cx)/2+20,(b[1]+cy)/2],b]),1.8,COL,{a:.7,sm:0});}
 /* it looks out from the mouth of its own shell */
 var mx=cx+322,my=cy+bob-64;
 br(bz([[mx,my],[mx+60,my-24],[mx+96,my+16],[mx+70,my+66]]),3.4,COL);
 for(i=0;i<5;i++){var s=18*w(1,i/5),y=my+20+i*18;br(bz([[mx+20,y],[mx+80,y+i*14+s],[mx+90-i*6+go,y+60+i*26-s],[mx+40+i*4+go*1.8,y+70+i*30]]),i%2?1.8:3,COL,{t:'head',sm:i%2?0:3});}
 eye(mx+34,my+12);
 /* round and round; then one way */
 for(var j=0;j<3;j++){var P0=[],ph=(L===null?0:L*6.2832)+j*2.094;for(i=0;i<=30;i++){var t=i/30,an=ph+t*1.5,r=372+j*24,x=cx+Math.cos(an)*r,yy=cy+Math.sin(an)*r*.94,lx=-420+(j+t)*280,ly=350;P0.push([x+(lx-x)*k,yy+(ly-yy)*k]);}
  br(P0,2.4,W,{a:n*.7+k*.9,t:k>.5?'even':'head',sm:2.4});if(n>.05){var e=P0[30],f=P0[26],dx=e[0]-f[0],dy=e[1]-f[1],m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;br([[e[0]-dx*24-dy*18,e[1]-dy*24+dx*18],e,[e[0]-dx*24+dy*18,e[1]-dy*24-dx*18]],2.4,W,{a:n*.7,sm:0});}}
 HK.lights7(rm(u,.55,1),[[-360,350],[-240,350],[-120,350],[0,350],[120,350],[240,350],[360,350]],9);if(q>0)br([[380,320],[420,350],[380,380]],2.6,W,{q:q});HK.ring7(rm(u,.65,1),0,0,432);
}
pic('overthinker',{nm:'Overthinker',col:COL,code:'S25',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
