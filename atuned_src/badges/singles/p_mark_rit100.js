/* mark rit100: One hundred rituals. Practice family, step 6. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[0],W=[244,240,232],N=6;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* cairn: one stone for each step */
 S([[-340,340],[340,340]],3.6,5);var y=340;
 for(i=0;i<N;i++){var rx=N===1?300:250-i*30,ry=N===1?100:N>4?44:56;y-=ry;x=Math.round(((i%2?22:-18)*(1-.6*k)+w(1,i/6)*4*(i/6))*10)/10;if(N===1&&HK.sm())HK.fill(E(x,y,rx,ry-6),COL);S(E(x,y,rx,ry-6),N===1?5:4,N===1?9:i%2?5:6);y-=ry;}
 if(N<6)B(0,y-(N===1?90:56),N===1?70:40,HK.tint(COL,W,.3+.6*k));
 else{y-=58;if(!HK.ghost()&&!HK.sm())HK.glow(0,y,230,HK.tint(SE[2],W,.3),.5*k);B(0,y,62,HK.tint(SE[2],W,.45));for(i=0;i<9;i++){a=3.1416-.35+i*.4802;S([[Math.cos(a)*92,y+Math.sin(a)*92],[Math.cos(a)*(125+(i%2?15:55)*k),y+Math.sin(a)*(125+(i%2?15:55)*k)]],4,i%2?0:6,HK.tint(SE[2],W,.4));}}
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:rit100',{nm:'One hundred rituals',col:COL,code:'M7',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
