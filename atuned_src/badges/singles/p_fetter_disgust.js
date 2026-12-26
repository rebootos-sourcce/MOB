/* Disgust to Acceptance. One window, one turn: the wave that pulled away curls round and holds the drop. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=SEAT[1],W=[244,240,232];
/* one stroke that is the feeling at k=0 and what it turns into at k=1 */
function mo(a,b,k,wd,col,o){br(HK.mix(a,b,k),wd,col||COL,o);}
function art(u,t){var L=HK.O.loop,k=io(rm(u,0,.65)),q=rm(u,.45,1),n=1-k,i,d;
 var j,shv=(L===null?0:Math.sin(L*20*Math.PI))*8*n;
 if(HK.sm()){br(bz([[-400,-390],[-60,-330],[-60,-110],[-230,0]]).concat(bz([[-230,0],[-60,110],[-60,330],[-400,390]]).slice(1)),5,COL,{t:'even',sm:10});br(bz([[-430,-210],[-300,-140],[-300,140],[-430,210]]),5,COL,{t:'even',sm:6});
  var D=bz([[190,-280],[250,-120],[380,-40],[380,90]]).concat(bz([[380,90],[380,340],[0,340],[0,90]]).slice(1),bz([[0,90],[0,-40],[130,-120],[190,-280]]).slice(1)),c=HK.tint(SE[3],W,.25);HK.fill(D,c);br(D,5,c,{t:'even',sm:5});return;}
 /* pulled back from it; then two curves round it */
 for(d=-1;d<=1;d+=2)for(j=0;j<3;j++){var o=j*30,A0=bz([[-60-o+shv,d*(40+o)],[-90-o,d*(150+o)],[-240-o,d*(70+o)],[-240-o,d*(190+o)],[-240-o,d*(290+o*.6)],[-330-o*.6,d*(220+o)],[-390,d*(330+o*.3)]]),
   B0=bz([[d*(10+o*.3),250+o],[d*(130+o),250+o],[d*(230+o),180+o*.6],[d*(230+o),60],[d*(230+o),-60],[d*(170+o),-130-o*.6],[d*(100+o*.8),-120-o]]);mo(A0,B0,k,j===0?4.2:j===1?2.6:1.5,COL,{sm:j<2?3.4:0});}
 var x=170*n,y=10+14*w(1)*n+20*k,r=62+16*k,c=HK.tint(SE[3],W,k);
 br(bz([[x,y-r*1.7],[x+r*.5,y-r*.8],[x+r,y-r*.5],[x+r,y]]).concat(bz([[x+r,y],[x+r,y+r*.56],[x+r*.56,y+r],[x,y+r]]).slice(1),bz([[x,y+r],[x-r*.56,y+r],[x-r,y+r*.56],[x-r,y]]).slice(1),bz([[x-r,y],[x-r,y-r*.5],[x-r*.5,y-r*.8],[x,y-r*1.7]]).slice(1)),3.4,c,{sm:4});
 glow(x,y,120+90*k,W,.14+.25*k);eye(x,y);
 if(n>.05)for(i=0;i<3;i++)br(E(x,y,r+40+i*34,r+40+i*34,2.5,3.8),1.8,W,{a:n*(.7-i*.18),sm:i===0?2.4:0});
 HK.ring7(q,x,y,r+44);HK.rays7(rm(u,.6,1),x,y,r+66,r+150,28);HK.ring7(rm(u,.65,1),0,0,436);
}
pic('ch:cf:Disgust',{nm:'Disgust',opp:'Acceptance',col:COL,code:'F4',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
