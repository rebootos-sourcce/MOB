/* mark body3: Three points embodied. Embodiment family, step 3. */
(function(){var HK=HAND,io=HK.io,rm=HK.rm,br=HK.br,bz=HK.bz,E=HK.E,dot=HK.dot,w=HK.w,SE=SEAT,COL=SE[6],W=[244,240,232],N=3;
/* a thick-at-48 stroke and a bead */
function S(p,a,s,c,o){if(p.length<12){var q=[p[0]];for(var j=1;j<p.length;j++)for(var m=1;m<=24;m++)q.push([p[j-1][0]+(p[j][0]-p[j-1][0])*m/24,p[j-1][1]+(p[j][1]-p[j-1][1])*m/24]);p=q;}br(p,a,c||COL,{t:'even',sm:s===undefined?6:s,a:o});}
function B(x,y,r,c){var p=E(x,y,r,r);HK.fill(p,c||HK.tint(COL,W,.55));br(p,2.4,c||HK.tint(COL,W,.55),{t:'even',sm:4});}
function shape(k){var i,d,x,y,a;
 /* embodiment: a standing figure, its points lit */
 S(E(0,-330,74,82),3.6,5);S(bz([[-34,-250],[-60,-190],[-190,-200],[-220,-110]]),3.6,5);S(bz([[34,-250],[60,-190],[190,-200],[220,-110]]),3.6,5);
 for(d=-1;d<=1;d+=2){S(bz([[d*220,-110],[d*245,0],[d*250,80],[d*275,160]]),3,5);S(bz([[d*120,-130],[d*100,0],[d*90,60],[d*130,190]]),3,4);S(bz([[d*130,190],[d*130,260],[d*110,320],[d*120,390]]),3.6,5);}
 var at={1:[0],3:[-150,0,150],7:[-330,-225,-140,-55,30,115,200]}[N];
 at.forEach(function(y,j){var c=N===7?SE[6-j]:HK.tint(COL,W,.55),r=N===7?30:52;B(0,y,r,HK.tint(c,W,.2+.3*k));if(!HK.sm()&&k>0)HK.glow(0,y,r*3.4,c,.3*k);});
}
function art(u,t){shape(io(rm(u,0,.6))||0);var z=rm(u,.55,1);HK.ring7(z,0,0,450,-1.5708+.2*w(1));if(!HK.sm()&&!HK.ghost()&&z>0)dot(0,-450,9,W,z,4);}
pic('mark:body3',{nm:'Three points embodied',col:COL,code:'M35',single:1,ghost:1,draw:function(v){HK.one(v,COL,art);},hero:function(){return [-99,-99,0];}});})();
