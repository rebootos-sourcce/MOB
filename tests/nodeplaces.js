/* ============================================================
   EVERY NODE WHERE ITS OWN NAME SAYS IT IS, 25 December. node tests/nodeplaces.js
   (after ./atuned_src/BUILD-engine.sh). Node only, under a second.

   His words: "keep the node locations ... I just need all the node locations
   put in the right place", and before that "dead accurate chart grade".

   Every marker the Body page draws on its 2D figure is held to a landmark
   region of that figure: the 108 addresses, the limb points, the 361
   meridian points, the seven seats, the named ganglion dots of the nerve art,
   and the five mask patches. A region is a height band, a distance from the
   midline, a side of the person and a figure (front or back). The bands come
   from what each node's own name or definition says, read against the
   landmarks below, never from the table that placed it.

   Side is the person's. On the front their right is x under 50 (the viewer's
   left). The back figure is mirrored by the renderer, so x here is always the
   front figure's own.

   TWO HAVE NO SITE AND ARE NOT HELD: 99 and 108 (n is null, no real
   structure). They are listed, never placed by guess.

   ENGINE, ANATOMY_MAP and MERIDIANS override the three paths, which is how
   the gate is run against an older build to see it go red.
   ============================================================ */
'use strict';
const fs=require('fs'), path=require('path'), vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const ENGINE=path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js'));
const MAPJS=path.resolve(process.env.ANATOMY_MAP||path.join(ROOT,'atuned_src','ui','map.js'));
const MERJS=path.resolve(process.env.MERIDIANS||path.join(ROOT,'atuned_src','ui','meridians.js'));
const DER=require(path.join(ROOT,'proto','anatomy-ref','derive.js'));

let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const say=m=>console.log('  '+m);
const f2=v=>(+v).toFixed(2);

/* ---------- the figure's landmarks, height in figure units (one unit is 1.87 cm) ----------
   vertex, crotch and sole are the outline's own. brow, eyes, nose, mouth,
   larynx, notch, clavicle, nipple, xiphoid, navel and pubis are where the
   drawn face and trunk carry them. The vertebrae are the back figure's own
   labels (map.js BMSPINE): C1 13, C7 19, T4 24.2, T12 37, L1 38.6, L4 43.4,
   S1 46.6, the tailbone 52. */
const LM={vertex:4.45, brow:10.1, eyes:10.8, nose:12.6, mouth:13.9, chin:15.5, larynx:17, C7:19, notch:21.4,
 clavicle:22.2, T4:24.2, nipple:29.5, xiphoid:32.5, T12:37, L1:38.6, navel:42.3, L4:43.4, asis:45.8, S1:46.6,
 pubis:50.5, coccyx:52, glutealFold:55.8, crotch:56.7, knee:71.2, ankle:93.9, sole:97.9};

/* ---------- reading the product ---------- */
const ctx={module:{exports:{}}}; vm.createContext(ctx);
const E=JSON.parse(vm.runInContext(fs.readFileSync(ENGINE,'utf8')+'\n;JSON.stringify({ANAT:ANAT,ANATHEAD:ANATHEAD,'
 +'ANATSPINE:ANATSPINE,BODYPATH:BODYPATH,PMS:PMS,PMTX:PMTX,PMTY:PMTY,NODES:NODES,PMBANDS:PMBANDS,MASKS:MASKS_READ,'
 +'LIMB:limbPoints()})',ctx,{filename:path.basename(ENGINE)}));
const map=fs.readFileSync(MAPJS,'utf8');
const BY={}; E.NODES.forEach(n=>{BY[n.i]=n;});
const fig=fs.readFileSync(path.join(__dirname,'..','atuned_src/engine/data/figure.js'),'utf8');
const back=/^var BMBACK=[^;]*;/m.exec(fig), view=/^function bmView\(id\)\{[\s\S]*?return BMBOTH[^\n]*\}/m.exec(fig);
if(!back||!view)throw new Error('tests/nodeplaces.js cannot find BMBACK or bmView in figure.js. It must not go blind.');
const vctx={BY}; vm.createContext(vctx); vm.runInContext(back[0]+'\n'+view[0],vctx);
const viewOf=id=>vm.runInContext('bmView('+id+')',vctx);
const art=/var BMNERVE=(\[\[[\s\S]*?\]\]\]);/.exec(map);
if(!art)throw new Error('tests/nodeplaces.js cannot find BMNERVE in map.js. It must not go blind.');
const BMNERVE=vm.runInNewContext('('+art[1]+')');
const mctx={clamp:(v,a,b)=>Math.max(a,Math.min(b,v))}; vm.createContext(mctx);
vm.runInContext(fs.readFileSync(MERJS,'utf8'),mctx);
const MER=JSON.parse(vm.runInContext('JSON.stringify(bmMerData())',mctx));
const MERMID=vm.runInContext('BMLM.mid',mctx);

const us=DER.ourFigure({BODYPATH:E.BODYPATH,PMS:E.PMS,PMTX:E.PMTX,PMTY:E.PMTY,V:E.ANATHEAD.ytop,E:E.ANATHEAD.year});
const inBody=DER.inBodyOf(us);
/* on or just inside the outline: a point of a limb's edge sits on the line */
const onBody=(x,y)=>[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25],[.2,.2],[-.2,-.2],[.2,-.2],[-.2,.2]].some(o=>inBody(x+o[0],y+o[1]));

/* the address places, the arithmetic bmPlaces (ui/map.js) uses */
const H=E.ANATHEAD, mm=(H.topZ-H.earZ)/(H.year-H.ytop), seatY={};
E.PMBANDS.forEach(b=>{seatY[b.k]=b.yp;});
const spine=lv=>{const R=E.ANATSPINE;let i=0;while(i<R.length-2&&lv>R[i+1][0])i++;
 const a=R[i],b=R[i+1];return a[1]+(lv-a[0])*(b[1]-a[1])/(b[0]-a[0]);};
const AT={};
E.ANAT.forEach(r=>{const pts=r.h?r.h.map(p=>[50-p[0]/mm,H.ytop+(H.topZ-p[1])/mm])
  :r.v?r.v.map(p=>[50+p[1],spine(p[0])]):r.u?r.u:r.f?r.f:[[50,seatY[r.at]]];
 r.ids.forEach(id=>{(AT[id]=AT[id]||[]).push(...pts);});});

/* ---------- the 108 addresses ----------
   [view, top, bottom, nearest and furthest from the midline, side, ids, why]
   side: m on the midline, p a pair (one each side), r or l the person's own
   one side, e either (an atlas point measured where it falls). */
const ADDR=[
 /* head, under the skull */
 ['head',LM.vertex,6.5,  0,.8,'m',[107],'the top of the brain on the midline'],
 ['head',LM.vertex,8.5,  0,3,'p',[91],'the parietal lobe, the upper back of the brain'],
 ['head',6.5,9.5,        0,.8,'m',[95,97,88],'cingulate and corpus callosum, deep over the thalamus'],
 ['head',5,11,           0,3,'p',[94,106,93,89],'the cortex and the regions inside it'],
 ['head',8,10,           0,1.2,'p',[87],'the thalamus'],
 ['head',8,10.5,         0,2,'p',[85],'the optic radiation'],
 ['head',8,10.5,         0,.8,'m',[80,105,101,90],'the pineal region'],
 ['head',9,11,           0,2,'p',[83],'the lateral geniculate'],
 ['head',9,11,           0,.8,'m',[103,86,100],'the hypothalamus'],
 ['head',9.5,LM.eyes+.7, 0,.8,'m',[79,92],'the optic chiasm and the midbrain, at eye height'],
 ['head',9.5,LM.eyes+.7, .5,1.8,'p',[76,77],'the optic and oculomotor nerves, one each side'],
 ['head',9.5,11.5,       .8,2.5,'p',[104],'the hippocampus'],
 ['head',9.5,11.5,       .5,2.5,'p',[98],'the amygdala, one each side'],
 ['head',9.5,12,         1.5,3,'p',[102],'the temporal lobe, beside the ear'],
 ['head',10.5,LM.nose,   0,.8,'m',[96],'the brainstem, between eye and nose height'],
 ['head',10.5,LM.nose,   .3,1.8,'p',[81,78],'the trigeminal and abducens nerves, one each side of the brainstem'],
 ['back',7,11,           0,1.5,'p',[82],'the visual cortex, at the back of the head'],
 ['back',11,12.5,        .8,1.6,'p',[84],'the greater occipital nerves, 2.3 cm out and 1.6 cm under the bump'],
 /* neck and shoulder */
 ['both',12,14,          .3,1,'p',[73],'the accessory roots, each side of the cord at C1'],
 ['front',13.5,16,       1.5,3.5,'p',[70],'glossopharyngeal, below the angle of the jaw'],
 ['front',13.5,16,       .5,2,'p',[68],'the pharyngeal plexus, C2 to C3'],
 ['front',13.5,16.5,     2,3.5,'p',[64],'the cervical plexus beside C3'],
 ['front',14,LM.C7,      1,3,'p',[72],'the cervical sympathetic chain, C2 to C7'],
 ['front',17.2,18.2,      .5,2.5,'p',[65,66,67],'the vocal cords, at the larynx, C5 to C6'],
 ['front',15.5,16.5,     .8,2,'p',[71],'the thyrohyoid membrane, between the hyoid and the thyroid cartilage'],
 ['both',18.5,21,        3,5,'p',[69],'the side of the neck, 2 to 9 cm over the collarbone'],
 /* chest */
 ['front',20.8,22,       4,7,'p',[74],'the middle of the collarbone'],
 ['front',22.5,23.5,     3.5,5.5,'p',[60],'3 cm under the collarbone, 8 cm from the middle'],
 ['front',23.4,26.5,     0,.8,'m',[49,55,62],'the cardiac plexus, T4 to T5, where the windpipe divides'],
 ['front',23.4,27,       1.5,4,'p',[61,58],'the roots of the lungs, T4 to T5'],
 ['front',23.4,27,       3,6,'p',[57],'the phrenic nerves beside the pericardium, T4 to T5'],
 ['front',25,31,         0,.8,'m',[53,63],'the heart\'s own nerves'],
 ['front',25,31,         7,10,'p',[75],'the front of the armpit'],
 ['front',30,33.5,       3,7,'p',[54],'between the ribs under the breast'],
 ['front',27,33,         6.5,9,'p',[56],'the side of the chest'],
 ['front',25,LM.xiphoid, 0,.8,'m',[51],'round the oesophagus, aortic arch to diaphragm'],
 ['front',27,36,         .5,2,'l',[52],'the descending aorta, left of the spine'],
 ['back',24,31,          0,2,'p',[50],'beside the spine between the shoulder blades'],
 ['back',27,31,          1,3,'p',[59],'the chain beside the seventh thoracic vertebra'],
 /* upper abdomen */
 ['front',29.5,35.5,     1,3,'p',[34],'the greater splanchnic, through the diaphragm'],
 ['front',LM.xiphoid+.5,36, 1,3,'p',[46],'under the tip of the breastbone'],
 ['front',34,36.5,       .8,2,'r',[47],'the hepatic branches, across the lesser omentum to the liver'],
 ['front',35,39,         1.5,4,'p',[37],'the lesser splanchnic at T12'],
 ['front',36.5,39,       0,.8,'m',[33,36],'the celiac plexus, T12 to L1'],
 ['front',36,39,         2,5,'r',[48],'the hepatic plexus'],
 ['front',36,40,         1,4,'l',[42],'over the pancreas at T12'],
 ['front',35,39,         2,4,'l',[41],'along the splenic artery to the spleen'],
 ['front',37,40,         .5,2,'l',[40],'on the aorta at L1'],
 ['front',39,42,         .5,2,'l',[35],'on the aorta at L2'],
 ['front',40,LM.L4,      .8,3,'p',[15],'beside the lumbar bodies at L3'],
 ['front',LM.navel-.3,LM.navel+.3, 0,.8,'m',[44],'on the drawn navel'],
 ['back',34,38,          2,3.5,'p',[43,45],'above the kidneys: the adrenal at T12'],
 ['back',37,41.5,        2,5,'p',[38],'at the kidneys, L1 to L2'],
 ['back',37.5,41,        .5,1.8,'p',[39],'where the renal arteries leave the aorta'],
 ['back',37,40,          0,.8,'m',[16],'the end of the cord at L1'],
 ['back',LM.T12,LM.L4,   1.5,4,'p',[1],'the lumbar plexus, L1 to L4'],
 /* pelvis */
 ['back',40,47,          0,.8,'m',[8],'the cauda equina'],
 ['front',44.5,47,       4.5,7,'p',[7],'inside the front hip point'],
 ['front',44,47,         0,.8,'m',[22],'the superior hypogastric plexus, in front of L5 and S1'],
 ['front',LM.asis,LM.pubis+.5, 1,2,'p',[3,26,29],'the inferior hypogastric plexuses, beside the rectum'],
 ['front',LM.asis,LM.pubis+.5, .8,1.5,'p',[5,24,21,30],'the pelvic splanchnic nerves, each side'],
 ['front',LM.asis,LM.pubis+.5, .5,1.2,'p',[25],'the uterovaginal or prostatic plexus, each side'],
 ['front',LM.S1,51.5,    1,3,'p',[23],'the pudendal plexus, S2 to S4'],
 ['front',49.5,52,       2,4.5,'p',[10,20],'the obturator canal under the pubic bone'],
 ['front',49.5,50.5,     .8,2,'p',[18,31],'the superficial inguinal ring, at the pubic crest'],
 ['front',50.5,54.5,     1,2,'p',[12],'the pelvic floor, each side'],
 ['front',51,LM.glutealFold, 1,2,'p',[2,11],'the pudendal and perineal nerves, each side'],
 ['back',51,LM.glutealFold, .7,1.5,'p',[19],'the inferior rectal nerves, behind, each side'],
 ['front',51,LM.glutealFold, 0,.8,'m',[32],'the dorsal nerve, beside the midline'],
 ['back',48.5,49.6,      .8,2.5,'p',[27],'in front of the middle of the sacrum'],
 ['back',47.2,48.2,      1.5,4,'p',[17],'the sacroiliac dimples, level with S2'],
 ['back',47.2,48.2,      .8,1.6,'p',[4,13],'the sacral foramina, level with S2'],
 ['back',45.8,46.8,      1.5,4,'p',[28],'over the wing of the sacrum'],
 ['back',50.5,LM.coccyx+2, 0,.8,'m',[6],'the tailbone'],
 ['back',49,53,          3.5,8,'p',[14,9],'the middle of the buttock, above the fold']];
const UNSOURCED=[99,108];

g('1  the 108 addresses');
const held=new Set();
ADDR.forEach(([v,y0,y1,o0,o1,side,ids,why])=>ids.forEach(id=>{
 held.add(id);
 const pts=AT[id]||[], tag='address '+id+' ('+(BY[id]&&BY[id].n)+'), '+why;
 ok(pts.length===(side==='p'?2:1),tag+': '+pts.length+' points');
 ok(viewOf(id)===v,tag+': drawn on '+viewOf(id)+', belongs on '+v);
 pts.forEach(p=>{const off=Math.abs(p[0]-50);
  ok(p[1]>=y0-.01&&p[1]<=y1+.01,tag+': at height '+f2(p[1])+', belongs '+f2(y0)+' to '+f2(y1));
  ok(off>=o0-.01&&off<=o1+.01,tag+': '+f2(off)+' from the midline, belongs '+o0+' to '+o1);
  ok(inBody(p[0],p[1]),tag+': outside the body');});
 if(side==='p'&&pts.length===2)ok((pts[0][0]-50)*(pts[1][0]-50)<0,tag+': both points on one side of the body');
 if(side==='r')pts.forEach(p=>ok(p[0]<50,tag+': on the person\'s left, belongs on their right'));
 if(side==='l')pts.forEach(p=>ok(p[0]>50,tag+': on the person\'s right, belongs on their left'));}));
E.NODES.filter(n=>n.i<=108).forEach(n=>ok(held.has(n.i)!==(UNSOURCED.indexOf(n.i)>=0),'address '+n.i+' is neither held nor listed unsourced'));
UNSOURCED.forEach(id=>ok(BY[id].n===null,'address '+id+' is listed unsourced and now has a name; give it a region'));
say(held.size+' held, '+UNSOURCED.length+' unsourced ('+UNSOURCED.join(', ')+')');

/* ---------- the limb points: [figure, top, bottom] by their own words ---------- */
g('2  the limb points');
const LIMB={'arm Axillary':['back',22,26],'arm Kakshadhara':['front',25,31],'arm Lohitaksha':['front',26.5,32],'arm Urvi':['front',28,32],
 'arm Ani':['front',34,37],'arm Kurpara':['front',37.5,40],'arm Indrabasti':['front',42,47],'arm Manibandha':['front',49,52],
 'arm Kurchashira':['front',49.5,52],'arm Kurcha':['front',51.5,54],'arm Kshipra':['front',52.5,55.5],
 'arm Talahridaya':['front',52,56],
 'leg Vitapa':['front',49.5,50.5],'leg Lohitaksha':['front',52.9,53.9],'leg Urvi':['front',58,64],
 'leg Ani':['front',66.5,69.2],'leg Janu':['front',LM.knee-1.2,LM.knee+1.2],'leg Indrabasti':['back',73.5,82],
 'leg Gulpha':['back',93,95],'leg Kurchashira':['front',94.6,95.6],'leg Kurcha':['front',95.3,96.2],
 'leg Talahridaya':['front',96,97],'leg Kshipra':['front',96.3,LM.sole]};
E.LIMB.forEach(q=>{const r=LIMB[q.limb+' '+q.nm], tag=q.side+' '+q.limb+' '+q.nm+' ('+q.say+')';
 if(!r){ok(false,tag+': no region');return;}
 ok(q.face===r[0],tag+': on the '+q.face+', belongs on the '+r[0]);
 ok(q.y>=r[1]&&q.y<=r[2],tag+': at height '+f2(q.y)+', belongs '+f2(r[1])+' to '+f2(r[2]));
 ok(q.side===(q.x<50?'r':'l'),tag+': on the wrong side');
 ok(onBody(q.x,q.y),tag+': outside the body');});
say(E.LIMB.length+' held');

/* ---------- the meridian points: each in the body part its standard name puts it ---------- */
g('3  the meridian points');
const PART={head:[LM.vertex-.3,LM.chin+.6],neck:[13,LM.notch+.5],clav:[20,23],chest:[22,36],
 abdomen:[32.5,51.5],groin:[47,54],perineum:[50.5,56],nape:[12,19],back:[18.5,38],lowback:[37,46.8],sacrum:[45,55.5],
 buttock:[45,56.5],shoulder:[20,27],axilla:[27,32],upperarm:[24,39.5],elbow:[37.5,41],forearm:[39,51],wrist:[48.5,52.5],
 hand:[50.5,61],hip:[43,54],thigh:[50.5,69.5],knee:[68,74.5],leg:[72,90],ankle:[88,94.5],foot:[90,LM.sole+.3]};
const MP={LU:'chest1-2 upperarm3-4 elbow5 forearm6-8 wrist9 hand10-11',
 LI:'hand1-4 wrist5 forearm6-10 elbow11 upperarm12-14 shoulder15-16 neck17-18 head19-20',
 ST:'head1-8 neck9-11 clav12 chest13-18 abdomen19-29 groin30 thigh31-34 knee35 leg36-40 ankle41 foot42-45',
 SP:'foot1-4 ankle5 leg6-8 knee9 thigh10-11 groin12 abdomen13-16 chest17-21',
 HT:'axilla1 upperarm2 elbow3 forearm4-6 wrist7 hand8-9',
 SI:'hand1-4 wrist5 forearm6-7 elbow8 axilla9 shoulder10-13 back14-15 neck16-17 head18-19',
 BL:'head1-9 nape10 back11-21 lowback22-26 sacrum27-35 buttock36 thigh37 knee38-40 back41-50 lowback51-52 sacrum53-54 leg55-59 ankle60 ankle61-62 foot63-67',
 KI:'foot1-2 ankle3-6 leg7-9 knee10 abdomen11-21 chest22-27',
 PC:'chest1 upperarm2 elbow3 forearm4-6 wrist7 hand8-9',
 TE:'hand1-3 wrist4 forearm5-9 elbow10 upperarm11-13 shoulder14-15 neck16-17 head18-23',
 GB:'head1-20 shoulder21 chest22-24 lowback25 abdomen26-28 hip29 buttock30 thigh31-33 leg34-39 ankle40 foot41-44',
 LR:'foot1-3 ankle4 leg5-7 knee8 thigh9-10 groin11-12 abdomen13 chest14',
 CV:'perineum1 groin2 abdomen3-15 chest16-21 clav22 neck23 head24',
 GV:'perineum1 sacrum2 lowback3-5 back6-14 nape15-16 head17-28'};
let mn=0;
MER.forEach(c=>{const want={}; (MP[c.code]||'').split(' ').forEach(t=>{const m=/^([a-z]+)(\d+)(?:-(\d+))?$/.exec(t);
  if(m)for(let i=+m[2];i<=+(m[3]||m[2]);i++)want[i]=m[1];});
 c.pts.forEach((q,i)=>{const nm=want[i+1], r=PART[nm]; mn++;
  if(!r){ok(false,q.id+': no region');return;}
  ok(q.y>=r[0]-.01&&q.y<=r[1]+.01,q.id+': at height '+f2(q.y)+', belongs in the '+nm+', '+f2(r[0])+' to '+f2(r[1]));
  if(q.v){ok(onBody(q.x,q.y)&&onBody(2*MERMID-q.x,q.y),q.id+': outside the body');}});});
say(mn+' held');

/* ---------- the seven seats, the named ganglion dots, the five masks ---------- */
g('4  seats, ganglion dots, masks');
const SEAT={crown:[LM.vertex,6.5],eye:[9.5,11],throat:[15,LM.notch],heart:[LM.T4,LM.xiphoid],
 solar:[LM.xiphoid,LM.navel],sacral:[LM.navel,LM.pubis],root:[LM.pubis,55]};
E.PMBANDS.forEach(b=>ok(b.yp>=SEAT[b.k][0]&&b.yp<=SEAT[b.k][1],'the '+b.nm+' seat at '+b.yp+', belongs '+SEAT[b.k].join(' to ')));
const DOT={'Cardiac plexus':[23.4,26.5],'Pulmonary plexuses':[23.4,27.5],'Celiac plexus':[36.5,39],'Renal plexuses':[37,41],
 'Superior mesenteric plexus':[37,40],'Inferior mesenteric plexus':[40,43.5],'Superior hypogastric plexus':[44,47],
 'Inferior hypogastric plexuses':[46,51],'Superior cervical ganglion':[13.5,16],'Pharyngeal plexus':[13.5,16],
 'Stellate ganglion':[18,21],'Ganglion impar':[50.5,54]};
let dots=0;
BMNERVE.forEach((list,v)=>list.forEach(e=>{if(e.length!==5)return; const k=Object.keys(DOT).find(n=>e[1].indexOf(n)===0);
 if(!k)return; dots++; ok(e[3]>=DOT[k][0]&&e[3]<=DOT[k][1],'the drawn dot "'+e[1]+'" at '+e[3]+', belongs '+DOT[k].join(' to '));}));
ok(dots>=12,'the named ganglion dots were read, '+dots);
const MASK={Ideological:[LM.vertex,LM.chin],Teen:[15,24],Preteen:[24,37],Adult:[37,47],Child:[46,55]};
const bandY={}; E.PMBANDS.forEach(b=>{bandY[b.b]=b.yp;});
E.MASKS.forEach(m=>{const y=m.b.reduce((a,b)=>a+bandY[b],0)/m.b.length, r=MASK[m.nm];
 ok(!!r&&y>=r[0]&&y<=r[1],'the '+m.nm+' mask patch at '+f2(y)+', belongs '+(r&&r.join(' to ')));});
say(E.PMBANDS.length+' seats, '+dots+' dots, '+E.MASKS.length+' masks');

/* ---------- the wires, badge lines and node lines, drawn by map.js's own functions ----------
   BC12 (tests/bodyclean.js) holds a saboteur's cable to its places in a browser
   and nothing held the badge lines or the node lines. Here all three are run,
   unchanged, over a canvas that only records where each line goes: every one
   must end on its node's own place, on both figures. */
g('5  wires, badge lines and node lines end on their nodes');
const grab=name=>{const i=map.indexOf('\nfunction '+name+'(');
 if(i<0)throw new Error('tests/nodeplaces.js cannot find '+name+' in map.js. It must not go blind.');
 for(let j=map.indexOf('}',i);j>0;j=map.indexOf('}',j+1)){const src=map.slice(i+1,j+1);
  try{new vm.Script(src);return src;}catch(e){}}
 throw new Error('tests/nodeplaces.js cannot read '+name+' whole.');};
const w={module:{exports:{}}}; vm.createContext(w);
vm.runInContext(fs.readFileSync(ENGINE,'utf8'),w,{filename:path.basename(ENGINE)});
/* bmFaceOf: bmHubRefresh calls it since the hubs learned which figure they face; the harness was not given it */
const FNS=['bmFaceOf','bmEven','bmPlaces','bmSolidOn','bmPlaceX','bmAt','bmChain','bmCable','bmHubRefresh','bmThreads','bmArrive','bmWirePath','bmDrawWeb','bmNervePaths','bmDrawNervePaths'];
vm.runInContext(back[0]+'\nvar BMPROP='+(/^var BMPROP=(\[[\s\S]*?\]);/m.exec(map)||[0,'[]'])[1]+';\n'
 +'var BMTAU=Math.PI*2,BMHUBR=11,BMSABMAX=8,BMHUBP=null,BMLAY={on:false},BMG={},BMC={casing:[0,0,0],ink:[0,0,0]},CHAINGLYPH={},\n'
 +' BM={ov:{on:{addr:1,cx:1,hy:0,sup:0,npath:0}},conn:null,pan:[{z0:9}],pa:{cam:{z:9}},dpr:1,bar:1,t:0},PMYP={};\n'
 +'PMBANDS.forEach(function(b){PMYP[b.k]=b.yp;});\n'
 +'var Path2D=function(){},bmVX=function(v){return v?74:0;},bmCalm=function(){return true;},\n'
 +' bmHeldObj=function(){return null;},bmRgba=function(){return "";},bmMix=bmRgba,bmSeatC=bmRgba,bmTf=function(){},bmMark=function(){},bmW2S=function(){return [0,0];},\n'
 +' leaves=function(o){return o.leaves;},bmEOut=function(u){return u;},bmHash=function(){return 0;},bmPill=function(){},performance={now:function(){return 0;}};\nBMHUBP={cx:{}};\n'+FNS.map(grab).join('\n'),w);
const wired=vm.runInContext(`(function(){
 var G=BMG, rec=[], draw=new Proxy({},{get:function(t,k){return k in t?t[k]:function(){rec.push([k,[].slice.call(arguments)]);};},set:function(t,k,v){t[k]=v;return true;}});
 G.places=bmPlaces(); G.byId={}; G.places.forEach(function(p){p.ids.forEach(function(id){(G.byId[id]=G.byId[id]||[]).push(p);});});
 var ids=Object.keys(G.byId).map(Number), out={cable:[],badge:[],line:[],n:{cable:0,badge:0,line:0}};
 var near=function(list,x,y,tol){return list.some(function(q){return Math.hypot(q[0]-x,q[1]-y)<tol;});};
 /* a saboteur built on every address, and a complex built on every address */
 [0,1].forEach(function(v){
  var s={nids:ids,T:5,ph:0,lane:0,views:[]}; s.views[v]=bmChain(s,v); var c=bmCable(s,v,0);
  ids.forEach(function(id){out.n.cable++;
   if(!G.byId[id].some(function(p){var a=bmAt(p,v);return near(c.samp,a[0]+bmVX(v),a[1],.5);}))out.cable.push(id+' on figure '+v);});
  /* CHANGED 26 December: a pattern is drawn as fine wires from its mark to each of its places (bmDrawWeb, 1b7afbd20; the
     one rope before it, bmSpineOf, is gone). So the wires are held: a complex standing on any one address ends a wire on
     that address's own place, on the figure that shows it */
  ids.forEach(function(id){var on=G.byId[id].filter(function(p){return bmSolidOn(p,v);}); if(!on.length)return;
   var o={nm:'t'+id,w:5,kind:'sab',leaves:[{i:id,b:'Root',sq:5,susc:1}]}; BM.hubs=[{k:'cx',o:o,at:[{x:5,y:15},{x:95,y:15}]}]; rec.length=0;
   bmDrawWeb(draw,{k:'cx',o:o},v,false); out.n.badge++;
   var ends=rec.filter(function(r){return r[0]==='bezierCurveTo';}).map(function(r){return r[1].slice(-2);});
   if(!on.every(function(p){var a=bmAt(p,v);return near(ends,a[0]+bmVX(v),a[1],.01);}))out.badge.push(id+' on figure '+v);});
  /* the node lines: each cited path's own waypoints that are addresses, not level guides */
  G.npath=bmNervePaths(G); rec.length=0; bmDrawNervePaths(draw,[v]);
  var pts=rec.filter(function(r){return r[0]==='moveTo'||r[0]==='bezierCurveTo';}).map(function(r){return r[1].slice(-2);});
  G.npath.forEach(function(q){q.pts.forEach(function(pt){
   var p=(G.byId[pt.id]||[]).filter(function(c){return c.x===pt.x&&c.y===pt.y;})[0];
   if(!p||!bmSolidOn(p,v))return; var a=bmAt(p,v); out.n.line++;
   if(!near(pts,a[0]+bmVX(v),a[1],.01))out.line.push(q.np.nm+' at '+pt.id+' on figure '+v);});});
  NERVEPATH.forEach(function(np){np.w.forEach(function(k){if(typeof k!=='number'||!G.byId[k])return;
   if(!G.npath.some(function(q){return q.np===np&&q.pts.some(function(pt){return pt.id===k&&G.byId[k].some(function(c){return c.x===pt.x&&c.y===pt.y;});});}))
    out.line.push(np.nm+' misses the place of '+k);});});});
 return JSON.stringify(out);})()`,w);
const WR=JSON.parse(wired);
ok(WR.n.cable>150&&!WR.cable.length,'a saboteur wire misses its node: '+WR.cable.slice(0,6).join(', '));
ok(WR.n.badge>=100&&!WR.badge.length,'a pattern\'s wire misses its node: '+WR.badge.slice(0,6).join(', '));
ok(WR.n.line>60&&!WR.line.length,'a node line does not pass through its node: '+WR.line.slice(0,6).join(', '));
say(WR.n.cable+' wire ends, '+WR.n.badge+' pattern wires, '+WR.n.line+' node line points');

console.log('\n'+P+' passed, '+F+' failed');
process.exit(F?1:0);
