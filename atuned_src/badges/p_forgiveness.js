/* forgiveness */
(function(){
var SEATS=SEAT,RED=SEAT[0],ORG=SEAT[1],YEL=SEAT[2],GRN=SEAT[3],BLU=SEAT[4],IND=SEAT[5],VIO=SEAT[6],HK=HAND,io=HK.io,out=HK.out,back=HK.back,rm=HK.rm,mix=HK.tint,bz=HK.bz,cr=HK.cr,track=HK.track,xf=HK.xf,br=HK.br,S=HK.S,C=HK.C,E=HK.E,rays=HK.rays,wave=HK.wave,glow=HK.glow,dot=HK.dot,circ=HK.circ,hair=HK.hair,dial=HK.dial,dust=HK.dust;
var NM='Forgiveness',COL=GRN,W=mix(GRN,[255,255,255],.6);
/* an arrow from nock (x,y) toward angle a, length len */
function arrow(x,y,a,len,o){o=o||{};var al=o.a===undefined?1:o.a,f=function(p){return xf(p,x,y,a,1);},c=o.col||W;
 br(f([[0,0],[len*.5,0],[len,0]]),7,c,{a:al,t:'even'});if(!o.nohead)br(f([[len-56,-30],[len+6,0],[len-56,30]]),6,c,{a:al,t:'even'});
 [0,26,52].forEach(function(k){br(f([[k+34,0],[k+6,-32],[k-18,-42]]),4,GRN,{a:al});br(f([[k+34,0],[k+6,32],[k-18,42]]),4,GRN,{a:al});});}
function trunk(x,y0,y1,w,q){[-1,1].forEach(function(d){S([[x+d*w*1.5,y1],[x+d*w,y1-80],[x+d*w*.8,(y0+y1)/2],[x+d*w,y0]],7,GRN,{q:q,t:'even'});});[-.4,.3].forEach(function(k){S([[x+k*w,y1-40],[x+k*w+20,y1-200],[x+k*w-16,y0+200],[x+k*w+8,y0+20]],2.4,GRN,{a:.55,q:q});});}
function bow(x,y,h,pull,t,o){o=o||{};var v=Math.sin(t*38)*16*(o.shake||0);S([[x,y-h],[x+h*.42,y-h*.7],[x+h*.5,y-h*.2],[x+h*.34,y]],8,GRN,{q:o.q});S([[x+h*.34,y],[x+h*.5,y+h*.2],[x+h*.42,y+h*.7],[x,y+h]],8,GRN,{q:o.q});
 C([[x,y-h],[x-pull+v,y],[x,y+h]],2.8,W,{q:o.q});if(o.shake>0){C([[x,y-h],[x-pull-v,y],[x,y+h]],2,W,{a:.35});}}
function leaf(x,y,a,s,col,al){if(s<=0)return;var f=function(p){return xf(bz(p),x,y,a,s);};br(f([[0,0],[20,-30],[60,-30],[90,0]]),4,col,{a:al});br(f([[90,0],[60,30],[20,30],[0,0]]),4,col,{a:al});br(f([[0,0],[30,0],[50,0],[70,0]]),2,col,{a:al});}
/* an open hand: thumb and four fingers as single strokes */
function hand(x,y,s,a,q){var f=function(p){return xf(bz(p),x,y,a,s);};br(f([[-260,70],[-170,60],[-110,50],[-60,40]]),7,GRN,{q:q});br(f([[-60,40],[-10,30],[30,-10],[60,-20]]),6,W,{q:q});br(f([[-250,-40],[-160,-60],[-60,-60],[20,-50]]),7,GRN,{q:q});
 [[-50,-46,110,-84],[-30,-22,130,-40],[-20,6,120,6]].forEach(function(v){br(f([[-90,v[1]*.6],[v[0],v[1]],[v[2]*.6,v[3]*1.1],[v[2],v[3]*.8]]),5,W,{q:q});});}
/* a small ellipse needs few points */
function Es(x,y,rx,ry,a0,a1,rot){var o=[],i,c=Math.cos(rot),n=Math.sin(rot);for(i=0;i<=22;i++){var a=a0+(a1-a0)*i/22,X=Math.cos(a)*rx,Y=Math.sin(a)*ry;o.push([x+X*c-Y*n,y+X*n+Y*c]);}return o;}
var FR=[
 function(p,t,hw){trunk(240,-440,400,80,rm(p,0,.35));bow(-360,0,250,0,t,{shake:(1-rm(p,.7,1)*.6)*rm(p,.3,.35),q:rm(p,0,.35)});var u=IN(rm(p,.2,.5)),x=-340+300*u,j=Math.sin(t*40)*.03*rm(p,.5,.55)*(1-rm(p,.55,1));arrow(x,0,j,215);var k=rm(p,.5,.85);if(k>0&&k<1)[-2.4,-1.8,1.8,2.4,3.14].forEach(function(a){br([[170+Math.cos(a)*60,Math.sin(a)*60],[170+Math.cos(a)*(90+k*90),Math.sin(a)*(90+k*90)]],4,W,{t:'head',a:1-k});});},
 function(p,t,hw){[1,2,3,4,5].forEach(function(n){var k=rm(p,n*.09,n*.09+.45);br(E(80,0,n*66+20,(n*66+20)*.92,.25,.25+TAU-.5),7-n,GRN,{q:k,a:.95-n*.1,t:'even'});});arrow(-hw*.82,0,0,hw*.82+80,{nohead:true});var c=io(rm(p,.4,1));[-1,1].forEach(function(d){S([[80-20,d*130],[40,d*(30+60*(1-c))],[0,d*(14+50*(1-c))],[-120-60*c,d*12]],6,W,{t:'head'});});dot(80,0,13,W,1,6);},
 function(p,t,hw){trunk(300,-440,400,80,1);var u=io(rm(p,.35,1)),x=-40-260*u;arrow(x,0,0,330-Math.min(0,0));br(E(226,0,22,40),4,GRN,{a:rm(p,.4,.6),t:'even'});hand(x+40,34,.95,-.05,rm(p,0,.3));[[260,70,.3],[268,-64,.6]].forEach(function(v){leaf(v[0]-20,v[1],v[2]*6,.6*rm(p,.6,1),W,1);});},
 function(p,t,hw){S([[-hw,270],[-200,250],[200,286],[hw,262]],4,GRN,{q:rm(p,0,.3)});bow(-60,30-110*(1-io(rm(p,.1,.6))),0,0,t,{});var u=io(rm(p,.1,.7));arrow(-200,40+200*u,-.5*(1-u),400);
   [-1,1].forEach(function(d){hand(d<0?-300:300,200-160*rm(p,.7,1),.6,d<0?-.3:Math.PI+.3,1-rm(p,.75,1));});S([[-430,-60],[-330,-150],[-330,-300],[-430,-390]],7,GRN,{a:.6,t:'even'});br([[-430,-60],[-430,-390]],2.4,W,{a:.6});var k=rm(p,.75,1);if(k>0)br(E(0,262,260*k,30*k),2.6,W,{a:1-k*.5});},
 function(p,t,hw){S([[-hw,290],[-150,240],[150,240],[hw,300]],6,GRN,{q:rm(p,0,.3),t:'even'});var u=back(rm(p,.1,.5));arrow(0,-260+40*u,Math.PI/2,480+10*u,{});[-1,1].forEach(function(d){S([[0,262],[d*40,300],[d*90,330],[d*150,350]],3,GRN,{a:rm(p,.4,.7),q:rm(p,.4,.8),t:'head'});});var k=back(rm(p,.55,.9));leaf(0,-10,-.6+Math.sin(t*2)*.05,1.7*k,W,1);leaf(0,70,Math.PI+.55,1.2*k,GRN,1);}
];
/* the turn: the arrow roots and blossoms, and the bow that shot it is a harp */
function FIN(u,t){var cx=1200,i,root=io(rm(u,0,.35)),grow=rm(u,.1,.8),harp=io(rm(u,.3,.7)),bloom=rm(u,.45,1),sw=HK.w(1);
 glow(cx,330,820,GRN,.18+.14*bloom+.02*sw);
 var full=u>=.86,early=u>=.77;var calm=u>=.7;
 function keep(k,ok,fn){if(ok)HK.keep('fg'+k,fn);else fn();}
 /* the harp: the bow opened round the tree, seven strings each side */
 keep('harp',calm,function(){[-1,1].forEach(function(d){br(bz([[cx+d*190,800],[cx+d*700,760],[cx+d*900,380],[cx+d*790,150]]),12,GRN,{q:harp,t:'even'});br(bz([[cx+d*790,150],[cx+d*740,20],[cx+d*600,30],[cx+d*540,90]]),9,GRN,{q:harp});
  br(bz([[cx+d*540,90],[cx+d*520,120],[cx+d*540,160],[cx+d*576,146]]),6,W,{q:harp});});});
 [-1,1].forEach(function(d){for(i=0;i<7;i++){var x=cx+d*(470+i*50),y0=130+Math.pow(i/6,2)*40-(i<2?-20:0),y1=790-i*i*9,am=(HK.O.loop===null?Math.sin(t*5+i)*.4*(1-rm(u,.9,1)):Math.max(0,HK.w(1,-i/9-(d>0?.5:0))))*14*bloom;br(bz([[x,y0],[x+am*d,y0+(y1-y0)*.33],[x-am*d*.6,y0+(y1-y0)*.66],[x,y1]]),3.4,SEATS[d>0?i:6-i],{q:harp,a:.9,t:'even'});}});
 var B=[[560,-300,330],[470,-350,190],[370,-250,90],[610,-160,540],[430,-130,330]];
 function each(fn){B.forEach(function(b,j){[-1,1].forEach(function(d){var x0=cx,y0=b[0],ex=cx+d*(-b[1]),ey=b[2];fn(b,j,d,ex,ey,bz([[x0,y0],[x0+d*60,y0-90],[ex-d*110,ey+50],[ex,ey]]));});});}
 /* the arrow, planted: it is the trunk */
 keep('base',u>=.36,function(){
  arrow(cx,40,Math.PI/2,720,{a:1});
  [-1,1].forEach(function(d){S([[cx,752],[cx+d*50,788],[cx+d*130,800],[cx+d*250,826]],7,GRN,{q:root,t:'head'});S([[cx,766],[cx+d*20,800],[cx+d*60,826],[cx+d*90,838]],5,GRN,{q:root,t:'head'});});});
 /* branches and leaves are drawn once, as one layer, when both are grown; before that only the growing part is live */
 function limbs(a,z){each(function(b,j,d,ex,ey,P){if(j>=a&&j<z)br(P,7-j*.6,GRN,{q:rm(grow,j*.1,j*.1+.55),t:'head',a:.95});});}
 function boughs(){var n=0;while(n<5&&grow>=n*.1+.55)n++;if(n&&n<5)HK.keep('fglimb'+n,function(){limbs(0,n);});else if(n)limbs(0,5);if(n<5)limbs(n,5);
  S([[0,806],[600,792],[950,812],[1200,790]],4,GRN,{a:.7});S([[1200,790],[1450,812],[1800,794],[2400,806]],4,GRN,{a:.7});}
 function leaves(a,z){each(function(b,j,d,ex,ey,P){if(j<a||j>=z)return;[12,20,26].forEach(function(at,m){var v=P[at],s=back(rm(bloom,j*.08+m*.06,j*.08+m*.06+.3));if(s<=0)return;leaf(v[0],v[1],-Math.PI/2+d*(m%2?1.3:.3),.75*s,GRN,.85);});});}
 /* rows that have finished growing share one stored layer */
 var done=0;while(done<5&&bloom>=done*.08+.43)done++;
 if(done===5)HK.keep('fgtree',function(){boughs();leaves(0,5);});else{keep('boughs',early,boughs);if(done)HK.keep('fglv'+done,function(){leaves(0,done);});leaves(done,5);}
 each(function(b,j,d,ex,ey){var s2=back(rm(bloom,j*.1,j*.1+.4));if(s2<=0)return;var c=SEATS[(j*2+(d>0?1:0))%7],br_=s2*(1+.07*HK.w(2,j/5));for(var q=0;q<5;q++){var a=q*TAU/5+j+(HK.O.loop||0)*TAU/5*(d);br(Es(ex+Math.cos(a)*22*br_,ey+Math.sin(a)*22*br_,20*br_,11*br_,0,TAU,a),3,mix(c,[255,255,255],.25),{t:'even'});}dot(ex,ey,7*br_,W,1,6);});
 var f=rm(u,.7,1);for(i=0;i<22;i++){var L=((HK.O.loop||0)+i*.137)%1,x=cx+((i*173)%900)-450+Math.sin(TAU*L+i)*30,y=140+L*640;br(Es(x,y,9,5,0,TAU,TAU*L+i),2,SEATS[i%7],{a:f*Math.sin(Math.PI*L)*.8,t:'even'});}}

pic('forgiveness',{nm:NM,col:COL,ghost:1,
 draw:function(v){HK.windows(v,COL,FR);HK.sheet(v,COL,FIN);},
 hero:function(){return [-99,-99,0];}});
})();
