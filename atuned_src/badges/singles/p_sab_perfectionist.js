/* S04 Perfectionist. One window, one turn: it stops re tying the last thread and the web holds, crooked and lit. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,glow=HK.glow,xf=HK.xf,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[2],W=[244,240,232],P=HK.pen(COL);
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.6)),q=rm(u,.45,1),n=1-k;
 var N=7,cy=-50,R=390,i,sm=HK.sm(),ang=function(i){return -1.5708+i*6.2832/N;},pt=function(i,r){return [Math.cos(ang(i))*r,cy+Math.sin(ang(i))*r];};
 for(i=0;i<N;i++)br([pt(i,0),pt(i,R+22)],1.5,COL,{a:.6,sm:sm&&i%2===0?1.6:0});
 [118,200,286,378].forEach(function(r,j){for(var i=0;i<N;i++){if(j===2&&i===2)continue;var a=pt(i,r),b=pt(i+1,r),m=[(a[0]+b[0])*.43,cy+((a[1]+b[1])*.5-cy)*.86];br(bz([a,m,m,b]),j===3?2.4:1.5,COL,{sm:j===3?2.2:0});}});
 var a=pt(2,286),b=pt(3,286),fuss=L===null?0:Math.sin(L*10*Math.PI)*n,mx=(a[0]+b[0])/2*(.6+.3*k),my=cy+((a[1]+b[1])/2-cy)*(.6+.36*k);
 br(bz([a,[mx+40*n,my-36*n+fuss*14],[mx-40*n,my+36*n-fuss*14],b]),2.6,W,{sm:sm?3:undefined});
 var g2=sm?1.6:1.12,bx=130-112*k+10*w(1)*k+fuss*8,by=58+214*k+fuss*6;br([[0,cy],[bx,by-50]],1.5,W,{a:.7,sm:0});
 for(var d=-1;d<=1;d+=2)for(var j=0;j<4;j++){var reach=d>0&&j<2?n:0;br(bz([[bx+d*26*g2,by-24*g2+j*16*g2],[bx+d*(104+j*4)*g2,by+(-112+j*52)*g2],[bx+d*(140-j*6)*g2,by+(-90+j*64)*g2],[bx+d*(150-j*14)*g2+reach*(mx-bx)*.3,by+(-34+j*62)*g2-reach*(by-my)*.3]]),3,COL,{t:'head',sm:sm?(j%3===0||j===1?4:0):undefined});}
 var body=E(bx,by+18*g2,46*g2,62*g2);HK.solid(body,'rgb(34,28,14)');br(body,4,COL,{sm:8});br(E(bx,by-54*g2,28*g2,27*g2),3.4,COL,{sm:7});br([[bx,by-12*g2],[bx,by+66*g2]],1.5,COL,{a:.7});
 eye(bx-12*g2,by-58*g2);eye(bx+12*g2,by-58*g2);
 var dew=[];for(i=0;i<14;i++)dew.push(pt(i%N,i<N?286:378));HK.lights7(rm(u,.5,1),dew,6);
}
pic('perfectionist',{nm:'Perfectionist',col:COL,code:'S04',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
