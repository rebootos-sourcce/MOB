/* The seven seals together. One window, one turn: each closes in order from the outside in, and they are one picture. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,cr=HK.cr,E=HK.E,dot=HK.dot,glow=HK.glow,eye=HK.eye,w=HK.w,SE=SEAT,COL=[236,232,224],W=[244,240,232];
/* at 48 px three rings stand for the seven: Root to Solar, Heart, Throat to Crown */
/* v.c: seven flags, which seals are closed. Without it all are closed at the turn. */
function small(){[[0,1,2],[3],[4,5,6]].forEach(function(g,j){var k=flags?(g.every(function(i){return flags[i];})?1:0):(HK.ghost()?0:1),gap=k?0:.6,r=420-j*140,c=SE[g[0]===4?6:g[0]];
  br(E(0,0,r,r,-1.5708+gap,4.7124-gap),5,c,{t:'even',sm:5.2});});if(!HK.ghost())dot(0,0,26,W,1,3);}
var R=[440,388,336,284,232,176,112],R0=[396,344,292,240,184,120,26],flags=null;
function art(u,t){if(HK.sm()){small();return;}for(var i=0;i<7;i++){var has=!flags||flags[i],k=has?io(rm(u,i*.08,i*.08+.45)):0;
  var g=HK.g();g.save();g.rotate((i%2?-1:1)*.05*w(1,i/7));HK.seal(i,R[i],R0[i],k,SE[i]);g.restore();}
 var all=!flags||flags.every(function(f){return f;}),c=all?rm(u,.75,1):0;if(c>0){glow(0,0,190,W,.45*c);eye(0,0,c);HK.rays7(c,0,0,444,500,56);}}
pic('seal:all',{nm:'Seven seals',col:COL,code:'SL8',single:1,ghost:1,draw:function(v){flags=v.c||null;HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
