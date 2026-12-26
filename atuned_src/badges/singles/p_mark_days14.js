/* mark days14: Fourteen days. Practice family, step 3. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[0],W=[244,240,232],N=3;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* plant: a pair of leaves for each step */
 S([[-300,340],[300,340]],3.6,5);var H=[180,250,330,430,540,520][N-1],top=340-H,sw=Math.round(14*w(1)*(1-.5*k)*10)/10;
 S(bz([[0,340],[-14,340-H*.35],[14,340-H*.7],[sw,top]]),4.4,6);
 var P=Math.ceil(N/2);for(i=0;i<P;i++)for(d=-1;d<=1;d+=2){if(N%2&&i===P-1&&d>0)continue;y=300-(i+.35)*H/(P+.35);var L=250-i*40,l=L*(.8+.2*k);
  S(bz([[0,y],[d*l*.4,y+10],[d*l*.9,y-30],[d*l,y-110-30*k]]),3.6,5);S(bz([[d*l,y-110-30*k],[d*l*.45,y-130],[d*l*.1,y-80],[0,y]]),3.6,5);}
 if(N>3&&N<6){for(i=0;i<N-2;i++){a=i*6.2832/(N-2)-1.5708;S([[sw+Math.cos(a)*62,top+Math.sin(a)*62],[sw+Math.cos(a)*(104+20*k),top+Math.sin(a)*(104+20*k)]],3,i%2?0:5,W);}}
 if(N===6){var R=72+46*k;for(i=0;i<6;i++){a=i*1.0472-1.5708;var P2=function(r,d){return [sw+Math.cos(a+d)*r,top+Math.sin(a+d)*r];},pt=bz([[sw,top],P2(R*1.05,-.75),P2(R*1.35,-.2),P2(R*1.2,0)]).concat(bz([P2(R*1.2,0),P2(R*1.35,.2),P2(R*1.05,.75),[sw,top]]).slice(1));HK.solid(pt,'#0B0F12');HK.fill(pt,HK.tint(COL,W,.35),.8);S(pt,3.6,5,HK.tint(COL,W,.45));}B(sw,top,52,HK.tint(SE[2],W,.3));}
 else B(sw,top,N>3?36:44,HK.tint(COL,W,.3+.6*k));
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:days14',{nm:'Fourteen days',col:COL,code:'M9',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
