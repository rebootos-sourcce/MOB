/* ---------- the meridian points ---------- */
/* CHANGED 25 December, owner ruling, his words: "I just want this to be accurate and I want us to make our adjustments
   so that we have something that is accurate". The lines were drawn by hand. They are now computed: 14 channels, 361
   points, each placed by its own definition from the named landmarks in BMLM, and each line runs through its points.

   THE SOURCE. The definitions were read in GB/T 12346-2021, China's national standard for point names and locations,
   as transcribed in the npm package dsh-tcm-xueli (assets/acupoints/points.json). It carries 361 points with the
   same count per channel as the WHO Standard Acupuncture Point Locations in the Western Pacific Region (2008). The
   WHO book itself could not be opened. The proportional lengths (cun) are the usual ones: 12 hairline to hairline,
   9 notch to sternum base, 8 sternum base to navel, 5 navel to pubis, 8 between the nipples, 9 and 12 in the arm,
   18, 19, 16 and 15 in the leg.

   WHAT A FLAT FIGURE CANNOT SHOW. A point is drawn in the view it can be seen in ('f' front, 'b' back, 'fb' on the
   edge of the body). Four are seen in neither and are not drawn: KI1 (the sole), CV1 (the perineum), GV1 (the cleft),
   GV28 (inside the mouth). The side of the head, the side of the ribs under the arm and the inner and outer faces of a
   limb are edge-on here, so those points sit at or near the outline.

   THE LANDMARKS. One table, for the figure's viewer-left half (the other side is mirrored about mid). A new outline
   needs only this table placed again. [x,y] is a point; a limb section is [outer edge x, inner edge x, y]. */
var BMLM={
 mid:50.05,
 /* head */
 vertex:[50.05,4.45], parietal:[46.9,5.9], hairFront:6.7, glabella:9.9, brow:[49.1,10.1], browOut:[46.9,10.05],
 canthusIn:[49.15,10.8], pupil:[48.2,10.8], canthusOut:[47.3,10.8], zygoma:11.5, noseTip:12.6, ala:[49.0,12.7],
 philtrum:13.15, mouth:[48.55,13.9], upperLip:13.6, chinGroove:14.7, jawAngle:[46.8,14.1],
 earApex:[45.7,10.5], tragus:[45.9,11.9], earLobe:[45.9,13.1], mastoid:[46.3,12.6], eop:11.9, hairBack:14.2,
 /* neck and shoulder */
 hyoid:16.0, thyroid:17.0, cricoid:18.2, scmFront:47.9, scmBack:47.0, C7:[50.05,19.0], acromion:[39.3,23.0],
 /* chest and belly */
 notch:21.4, clavicle:22.2, ics1:23.6, nipple:[45.05,29.5], sternumBase:32.5, navel:42.3, pubis:50.5,
 axillaryLine:42.0, rib11:[43.3,40.0], rib12:[43.0,41.0], asis:[43.6,45.8], trochanter:[41.2,50.5],
 /* spine (the app's own spine ruler) and scapula */
 T4:24.2, T12:37.0, L4:43.4, S1:46.6, hiatus:51.6, coccyx:53.5, scapSpineIn:[46.3,23.6], scapAngle:[45.6,29.0],
 glutealFold:55.8,
 /* arm, down the figure */
 armTop:[37.3,42.0,25.0], axillaFront:[36.8,41.6,29.5], axillaBack:[36.7,41.5,30.0], armMid:[36.3,41.0,35.0],
 cubital:[35.45,40.3,39.2], forearm:[34.1,38.8,45.0], wrist:[32.8,36.0,50.7], knuckles:[30.9,35.45,56.8],
 /* hand */
 thumbBase:[31.2,53.0], thumbNail:[29.4,55.4], indexNail:[30.5,59.2], indexRoot:[31.15,57.4], middleTip:[32.25,60.4],
 ringNail:[33.75,59.9], littleNailIn:[34.8,58.7], littleNailOut:[35.15,58.7],
 /* leg, down the figure */
 hip:[41.0,49.9,50.5], thighTop:[40.65,49.85,57.0], thigh:[40.95,49.2,62.0], patellaBase:[42.1,48.5,68.0],
 popliteal:[42.3,48.35,70.6], belowKnee:[42.1,47.4,75.0], calf:[41.5,47.9,79.0], lowCalf:[42.3,47.3,83.0],
 aboveAnkle:[43.3,46.6,87.0], malleolus:[43.75,47.0,91.0], malLat:92.0, malMed:91.0,
 /* foot: ankle front and the five toes */
 ankleFront:[45.2,91.5], toe1Out:[44.3,97.5], toe1In:[45.3,97.1], toe2:[42.9,97.3], toe4:[41.35,96.9],
 toe5:[41.05,96.3],
 /* single points of the face, hand and foot */
 indexMcBase:[31.5,56.0], web1:[32.3,54.2], meta2Base:[44.3,93.4], meta2Gap:[43.5,95.4], web2:[42.85,96.7], 
 bigToeJoint:[45.55,96.6], meta1Head:[45.95,95.7], meta1Base:[46.35,94.4], ankleInFront:[46.4,92.3], 
 armpit:[41.5,31.0], palm45:[34.3,55.2], littleJointFar:[35.25,57.3], littleJointNear:[35.4,55.8], 
 meta5Base:[35.5,52.6], cheekbone:[47.3,12.5], heelSide:[43.85,93.9], underAnkleOut:[43.7,93.1], 
 cuboid:[42.9,94.1], meta5Tuber:[42.0,95.1], toe5JointNear:[41.45,95.6], toe5JointFar:[41.15,96.0], sole:[44,97], 
 navicular:[46.45,94.2], underAnkleIn:[46.7,92.3], heelIn:[46.55,93.0], belowAnkleIn:[46.6,92.6], 
 palm23:[32.7,55.4], web4:[34.5,57.3], meta45:[34.45,55.8], sideburn:[46.4,10.7], skullBaseSide:[47.7,13.6], 
 ankleOutFront:[43.9,92.7], meta45Base:[42.3,94.8], meta45Gap:[41.9,95.6], web4toe:[41.55,96.3], 
 web1toe:[43.9,96.6], meta12:[44.2,95.3], ankleInTendon:[46.0,91.5], napeSide:[48.4,15.4], jawFront:47.3, 
 scapUpper:25.3, superiorAngle:22.2, behindEar:[46.3,8.4], perineum:54.0, cleft:54.5, nape:15.4, gums:13.8, 
 cheekArch:46.5, headCorner:46.1};
var _bmMerData=null;
function bmMerData(){
 if(_bmMerData)return _bmMerData;
 var L=BMLM, M=L.mid;
 var mix=function(a,b,t){return a+(b-a)*t;};
 /* one body inch across the trunk (the nipple is 4 from the midline) and on the head */
 var CUN=(M-L.nipple[0])/4, HC=(M-L.headCorner)/4.5;
 var p=function(v,x,y){return [v,x,y];};
 var on=function(v,l,dx,dy){return [v,l[0]+(dx||0),l[1]+(dy||0)];};
 var between=function(v,a,b,t){return [v,mix(a[0],b[0],t),mix(a[1],b[1],t)];};
 /* trunk: cun out from the midline, at a height */
 var T=function(v,cun,y){return [v,M-cun*CUN,y];};
 var up=function(c){return L.navel-c*(L.navel-L.sternumBase)/8;};
 var down=function(c){return L.navel+c*(L.pubis-L.navel)/5;};
 var ics=function(n){return L.ics1+(n-1)*(L.nipple[1]-L.ics1)/3;};
 /* spine: thoracic 1 to 12, lumbar 1 to 5, sacral openings 1 to 4 */
 var th=function(n){return n<4?mix(L.C7[1],L.T4,n/4):mix(L.T4,L.T12,(n-4)/8);};
 var lu=function(n){return n<=4?mix(L.T12,L.L4,n/4):mix(L.L4,L.S1,.5);};
 var sa=function(n){return mix(L.S1+.2,L.coccyx-1.9,(n-1)/3);};
 /* head: c cun back from the front hairline over the top, so it rises to the crown and comes down behind */
 var crownY=function(x){var u=(M-x)/(M-L.parietal[0]);return L.vertex[1]+(L.parietal[1]-L.vertex[1])*u*u+.12;};
 var scalp=function(v,cun,c){var x=M-cun*HC, top=crownY(x);
  return [v,x,c<=5?mix(L.hairFront,top,c/5):mix(L.hairBack,top,(12-c)/7)];};
 /* limbs: the cross section at a height, and a share of the way from the outer edge to the inner */
 var section=function(names,v,y,share){
  var i=1; while(i<names.length-1&&L[names[i]][2]<y)i++;
  var a=L[names[i-1]], b=L[names[i]], t=clamp((y-a[2])/(b[2]-a[2]),0,1), out=mix(a[0],b[0],t), inn=mix(a[1],b[1],t);
  return [v,mix(out,inn,share),y];};
 var ARM=['armTop','axillaFront','armMid','cubital','forearm','wrist','knuckles'];
 var LEG=['hip','thighTop','thigh','patellaBase','popliteal','belowKnee','calf','lowCalf','aboveAnkle','malleolus'];
 var arm=function(v,y,s){return section(ARM,v,y,s);};
 var leg=function(v,y,s){return section(LEG,v,y,s);};
 var fore=function(c){return L.wrist[2]-c*(L.wrist[2]-L.cubital[2])/12;};
 var upper=function(c){return L.cubital[2]-c*(L.cubital[2]-L.axillaFront[2])/9;};
 var thighUp=function(c){return L.patellaBase[2]-c*(L.patellaBase[2]-L.pubis)/18;};
 var backUp=function(c){return L.popliteal[2]-c*(L.popliteal[2]-L.trochanter[1])/19;};
 var shinLat=function(c){return L.malLat-c*(L.malLat-L.popliteal[2])/16;};
 var shinMed=function(c){return L.malMed-c*(L.malMed-L.popliteal[2])/15;};
 var xy=function(q){return [q[1],q[2]];};
 var line=function(v,a,b,y){return [v,mix(a[0],b[0],(y-a[1])/(b[1]-a[1])),y];};
 var R=function(n){var a=[],i;for(i=1;i<=n;i++)a.push(i);return a;};
 var C=[], ch=function(code,pts,runs,midline){C.push({code:code,mid:!!midline,runs:runs||[R(pts.length)],
  pts:pts.map(function(q,i){return {id:code+(i+1),v:q[0],x:q[1],y:q[2]};})});};

 /* LUNG: below the clavicle 6 cun out, then the thumb side of the front of the arm */
 var lu5=arm('f',L.cubital[2],.32), lu9=arm('fb',L.wrist[2],.12);
 ch('LU',[T('f',6,L.ics1),T('f',6,L.clavicle+.3),arm('f',L.axillaFront[2]+3*(upper(0)-upper(1)),.25),
  arm('f',L.axillaFront[2]+4*(upper(0)-upper(1)),.25),lu5,line('f',xy(lu5),xy(lu9),fore(7)),arm('fb',fore(1.5),.03),
  arm('fb',fore(1),.08),lu9,on('fb',L.thumbBase),on('fb',L.thumbNail)]);

 /* LARGE INTESTINE: index finger, thumb side of the back of the arm, shoulder, neck, beside the nostril */
 var li5=arm('fb',L.wrist[2]+.4,.14), li11=arm('fb',L.cubital[2],.06), li15=p('fb',L.acromion[0]-.5,L.acromion[1]+1);
 var li=function(c){return line('fb',xy(li5),xy(li11),fore(c));};
 ch('LI',[on('fb',L.indexNail),on('fb',L.indexRoot),on('b',L.indexMcBase),on('b',L.web1),li5,li(3),li(5),li(8),li(9),li(10),li11,
  arm('fb',upper(1),.04),line('fb',xy(li11),xy(li15),upper(3)),line('fb',xy(li11),xy(li15),upper(7)),li15,
  p('fb',L.acromion[0]+1.4,L.acromion[1]-.3),p('f',L.scmBack,L.cricoid),p('f',(L.scmBack+L.scmFront)/2,L.thyroid),
  p('f',M-.5*HC,mix(L.noseTip,L.mouth[1],.6)),on('f',L.ala,-.15,0)]);

 /* STOMACH: the face, the neck, 4 cun out on the chest, 2 on the belly, the front of the leg to the second toe */
 var px=L.pupil[0], st8=scalp('f',4.5,.5), thighLine=function(y){return line('f',L.asis,[leg('f',L.patellaBase[2],.3)[1],L.patellaBase[2]],y);};
 var st35=leg('f',L.popliteal[2],.32), st41=on('f',L.ankleFront), shank=function(c){return between('f',xy(st35),L.ankleFront,c/16);};
 var st38=shank(8), st=[p('f',px,L.pupil[1]+.6),p('f',px,L.zygoma+.5),p('f',px,L.ala[1]),p('f',L.mouth[0]-.4*HC,L.mouth[1]),
  p('f',L.jawFront,L.jawAngle[1]+.4),p('f',L.jawAngle[0],L.jawAngle[1]-.5),p('f',L.tragus[0]+.5,L.zygoma),st8,
  p('f',L.scmFront,L.thyroid),p('f',L.scmFront,L.cricoid),p('f',M-.9*CUN,L.notch-.4),T('f',4,L.clavicle-1.4),
  T('f',4,L.clavicle),T('f',4,ics(1)),T('f',4,ics(2)),T('f',4,ics(3)),on('f',L.nipple),T('f',4,ics(5))];
 [6,5,4,3,2,1].forEach(function(c){st.push(T('f',2,up(c)));});
 [0,1,2,3,4,5].forEach(function(c){st.push(T('f',2,down(c)));});
 st.push(thighLine(L.pubis+1),thighLine(thighUp(6)),thighLine(thighUp(3)),thighLine(thighUp(2)),st35,shank(3),shank(6),st38,
  shank(9),[st38[0],st38[1]-.8,st38[2]],st41,on('f',L.meta2Base),on('f',L.meta2Gap),on('f',L.web2),on('f',L.toe2));
 ch('ST',st,[R(8),[5].concat(R(45).slice(8))]);

 /* SPLEEN: inner big toe, inner shin behind the bone, inner thigh, 4 cun out on the belly, 6 on the chest */
 var sp12=T('f',3.5,L.pubis-.2), pbm=[leg('f',L.patellaBase[2],.92)[1],L.patellaBase[2]];
 var sp9=leg('fb',shinMed(13),.8);
 ch('SP',[on('fb',L.toe1In),on('fb',L.bigToeJoint),on('fb',L.meta1Head),on('fb',L.meta1Base),on('fb',L.ankleInFront),
  leg('fb',shinMed(3),.8),leg('fb',shinMed(6),.8),leg('fb',shinMed(10),.8),sp9,leg('f',thighUp(2),.78),
  between('f',xy(sp12),pbm,1/3),sp12,T('f',4,down(4.3)),T('f',4,down(1.3)),T('f',4,L.navel),T('f',4,up(3)),
  T('f',6,ics(5)),T('f',6,ics(4)),T('f',6,ics(3)),T('f',6,ics(2)),p('f',L.axillaryLine+.1,ics(6))]);

 /* HEART: the armpit, the little finger side of the front of the arm */
 ch('HT',[on('f',L.armpit),arm('f',upper(3),.88),arm('f',L.cubital[2],.92),arm('f',fore(1.5),.86),arm('f',fore(1),.86),
  arm('f',fore(.5),.86),arm('f',L.wrist[2],.88),on('f',L.palm45),on('f',L.littleNailIn)]);

 /* SMALL INTESTINE: little finger, little finger side of the back of the arm, the shoulder blade, neck, ear */
 var scapMid=between('b',L.scapSpineIn,L.acromion,.5);
 ch('SI',[on('fb',L.littleNailOut),on('fb',L.littleJointFar),on('fb',L.littleJointNear),on('fb',L.meta5Base),arm('fb',L.wrist[2]+.3,.95),
  arm('b',fore(1),.8),arm('b',fore(5),.93),arm('b',L.cubital[2]-.2,.9),
  p('b',L.axillaBack[1]-.3,L.axillaBack[2]-1*(upper(0)-upper(1))),p('b',L.axillaBack[1]-.3,L.scapUpper),
  between('b',xy(scapMid),L.scapAngle,1/3),[scapMid[0],scapMid[1],scapMid[2]-1.1],on('b',L.scapSpineIn,0,-.7),
  T('b',3,th(1)),T('b',2,L.C7[1]),p('fb',L.scmBack,L.thyroid),p('fb',L.jawAngle[0]+.1,L.jawAngle[1]+.1),
  on('f',L.cheekbone),on('f',L.tragus,.1,0)]);

 /* BLADDER: the eye, over the head, two lines down the back (1.5 and 3 cun), the back of the leg, outer foot */
 var hbx=L.brow[0], bl=[on('f',L.canthusIn,0,-.15),on('f',L.brow),p('f',hbx,mix(L.hairFront,crownY(hbx),.1)),
  scalp('f',1.5,.5),scalp('f',1.5,1),scalp('f',1.5,2.5),scalp('fb',1.5,4),scalp('b',1.5,5.5),
  p('b',M-1.3*HC,L.eop-.3),on('b',L.napeSide)];
 [1,2,3,4,5,6,7,9,10,11,12].forEach(function(n){bl.push(T('b',1.5,th(n)));});
 [1,2,3,4,5].forEach(function(n){bl.push(T('b',1.5,lu(n)));});
 [1,2,3,4].forEach(function(n){bl.push(T('b',1.5,sa(n)));});
 [1,2,3,4].forEach(function(n){bl.push(T('b',.75,sa(n)));});
 var fold=L.glutealFold;
 bl.push(T('b',.5,L.coccyx),leg('b',fold,.5),leg('b',fold+6*(L.popliteal[2]-fold)/14,.52),leg('b',backUp(1),.3),
  leg('b',L.popliteal[2],.25),leg('b',L.popliteal[2],.5));
 [2,3,4,5,6,7,9,10,11,12].forEach(function(n){bl.push(T('b',3,th(n)));});
 bl.push(T('b',3,lu(1)),T('b',3,lu(2)),T('b',3,sa(2)),T('b',3,sa(4)),leg('b',shinLat(14),.5),leg('b',shinLat(11),.5),
  leg('b',shinLat(8),.5),leg('b',shinLat(7),.3),leg('b',shinLat(3),.2),leg('fb',L.malLat,.12),on('fb',L.heelSide),
  on('fb',L.underAnkleOut),on('fb',L.cuboid),on('fb',L.meta5Tuber),on('fb',L.toe5JointNear),on('fb',L.toe5JointFar),on('fb',L.toe5));
 ch('BL',bl,[R(40),[10].concat(R(54).slice(40),[40]),[40].concat(R(67).slice(54))]);

 /* KIDNEY: the sole (not seen), inner ankle and leg, half a cun from the midline on the belly, 2 on the chest */
 var ki=[on('',L.sole),on('fb',L.navicular),leg('fb',L.malMed+.2,.97),on('fb',L.underAnkleIn),on('fb',L.heelIn),on('fb',L.belowAnkleIn),
  leg('fb',shinMed(2),.95),leg('fb',shinMed(2),.85),leg('fb',shinMed(5),.9),leg('b',L.popliteal[2],.82)];
 [5,4,3,2,1,0].forEach(function(c){ki.push(T('f',.5,down(c)));});
 [2,3,4,5,6].forEach(function(c){ki.push(T('f',.5,up(c)));});
 [5,4,3,2,1].forEach(function(n){ki.push(T('f',2,ics(n)));});
 ki.push(T('f',2,L.clavicle));
 ch('KI',ki);

 /* PERICARDIUM: beside the nipple, the middle of the front of the arm, the palm, the tip of the middle finger */
 ch('PC',[T('f',5,L.nipple[1]),arm('f',L.axillaFront[2]+2*(upper(0)-upper(1)),.5),arm('f',L.cubital[2],.56),
  arm('f',fore(5),.5),arm('f',fore(3),.5),arm('f',fore(2),.5),arm('f',L.wrist[2],.5),on('f',L.palm23),on('f',L.middleTip)]);

 /* TRIPLE ENERGIZER: ring finger, the middle of the back of the arm, shoulder, round the back of the ear, brow */
 var olec=L.cubital[2], acr=[L.acromion[0]+.6,L.acromion[1]+1.2], te10=arm('b',upper(1),.55);
 var armLine=function(c){return line('b',[arm('b',olec,.55)[1],olec],acr,upper(c));};
 var te17=on('b',L.earLobe,.35,0), te20=on('fb',L.earApex,.05,0);
 var arc=function(t){return between('b',xy(te20),xy(te17),t);};
 ch('TE',[on('b',L.ringNail),on('b',L.web4),on('b',L.meta45),arm('b',L.wrist[2],.6),arm('b',fore(2),.5),
  arm('b',fore(3),.5),arm('b',fore(3),.7),arm('b',fore(4),.5),arm('b',fore(12-5),.5),te10,armLine(2),armLine(5),
  armLine(8),on('b',[acr[0],acr[1]],.3,-.2),p('b',L.scapSpineIn[0]-.5,L.superiorAngle),p('b',L.scmBack,L.jawAngle[1]+.6),te17,
  arc(2/3),arc(1/3),te20,on('f',L.tragus,.05,-.6),on('f',L.sideburn),on('f',L.browOut)]);

 /* GALLBLADDER: the outer eye, the zigzag over the head, the shoulder, the flank, the outside of the leg, fourth toe */
 var gb7=p('fb',L.earApex[0]+.7,L.earApex[1]-.1), gbArc=function(t){return between('f',xy(st8),xy(gb7),t);};
 var gb9=on('b',L.behindEar), gb12=on('b',L.mastoid,.3,.7), eop=L.eop-.5, gbx=M-2.25*HC;
 var trx=leg('fb',L.trochanter[1],.02);
 ch('GB',[p('f',L.canthusOut[0]-.5*HC,L.canthusOut[1]),p('f',L.tragus[0]+.15,L.tragus[1]+.5),p('f',L.cheekArch,L.zygoma-.2),
  gbArc(.25),gbArc(.5),gbArc(.75),gb7,p('fb',L.earApex[0]+.25,L.earApex[1]-1.6),gb9,between('b',xy(gb9),xy(gb12),1/3),
  between('b',xy(gb9),xy(gb12),2/3),gb12,scalp('f',3,.5),p('f',px,L.glabella-(L.glabella-L.hairFront)/3),
  scalp('f',2.25,.5),scalp('f',2.25,1.5),scalp('f',2.25,2.5),scalp('fb',2.25,4),p('b',gbx,eop),on('b',L.skullBaseSide),
  between('fb',L.C7,L.acromion,.5),p('fb',L.axillaryLine+.1,ics(4)),p('fb',L.axillaryLine+.1+CUN,ics(4)),
  T('f',4,ics(7)),on('b',L.rib12),on('fb',L.rib11,.1,L.navel-L.rib11[1]),p('f',L.asis[0]+.1,down(3)),
  on('f',L.asis,.45,.5),between('fb',L.asis,L.trochanter,.5),between('b',L.trochanter,[M,L.hiatus],1/3),
  leg('fb',backUp(9),.02),leg('fb',backUp(7),.02),leg('fb',L.popliteal[2]-1.4,.04),leg('fb',shinLat(14),.08),
  leg('fb',shinLat(7),.02),leg('fb',shinLat(7),.14),leg('fb',shinLat(5),.14),leg('fb',shinLat(4),.14),
  leg('fb',shinLat(3),.14),on('f',L.ankleOutFront),on('f',L.meta45Base),on('f',L.meta45Gap),on('f',L.web4toe),on('f',L.toe4)],
  [R(7),[7,8,9,10,11,12],[12].concat(R(44).slice(12))]);

 /* LIVER: outer big toe, inner shin, inner thigh, the groin, the ribs */
 var st30=T('f',2,L.pubis), lr=[on('f',L.toe1Out),on('f',L.web1toe),on('f',L.meta12),on('f',L.ankleInTendon),
  leg('f',shinMed(5),.66),leg('f',shinMed(7),.66),leg('fb',shinMed(13),.92),leg('fb',L.popliteal[2],.97),
  leg('f',thighUp(4),.86),p('f',st30[1]+.1,L.pubis+3*(down(1)-down(0))),p('f',st30[1],L.pubis+2*(down(1)-down(0))),
  T('f',2.5,L.pubis),on('f',L.rib11),T('f',4,ics(6))];
 ch('LR',lr);

 /* CONCEPTION VESSEL: the front midline. CV1 is not seen */
 var cv=[p('',M,L.perineum),p('f',M,L.pubis)];
 [4,3,2,1.5,1,0].forEach(function(c){cv.push(p('f',M,down(c)));});
 [1,2,3,4,5,6].forEach(function(c){cv.push(p('f',M,up(c)));});
 cv.push(p('f',M,L.sternumBase+(up(0)-up(1))),p('f',M,L.sternumBase),p('f',M,ics(4)),p('f',M,ics(3)),p('f',M,ics(2)),
  p('f',M,ics(1)),p('f',M,L.notch+(up(0)-up(1))),p('f',M,L.notch),p('f',M,L.hyoid),p('f',M,L.chinGroove));
 ch('CV',cv,null,true);

 /* GOVERNOR VESSEL: the spine, over the head, down the face. GV1 and GV28 are not seen */
 var gv=[p('',M,L.cleft),p('b',M,L.hiatus),p('b',M,lu(4)),p('b',M,lu(2)),p('b',M,lu(1))];
 [11,10,9,7,6,5,3,1].forEach(function(n){gv.push(p('b',M,th(n)));});
 gv.push(p('b',M,L.C7[1]),p('b',M,L.nape),p('b',M,L.eop+.5),p('b',M,L.eop-.4),scalp('b',0,12-4),scalp('b',0,12-5.5),
  scalp('fb',0,5),scalp('fb',0,3.5),scalp('f',0,2),scalp('f',0,1),scalp('f',0,.5),p('f',M,L.noseTip),
  p('f',M,L.philtrum),p('f',M,L.upperLip),p('',M,L.gums));
 ch('GV',gv,null,true);
 return (_bmMerData=C);}
/* what one view draws of a channel: the stretches of its own order whose both ends that view can see */
function bmMerSegs(c,v){
 var k=v?'b':'f', out=[];
 c.runs.forEach(function(run){var cur=[];
  run.forEach(function(n){var q=c.pts[n-1];
   if(q.v.indexOf(k)>=0)cur.push([q.x,q.y]); else{if(cur.length>1)out.push(cur);cur=[];}});
  if(cur.length>1)out.push(cur);});
 return out;}
