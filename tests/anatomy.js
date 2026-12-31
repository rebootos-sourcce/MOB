/* ============================================================
   THE ANATOMY GATE. The Body page's table, held by a test.

   Until this file nothing read ANAT, BMPROP or a nerve name. A coordinate
   could move outside the body, a pair could stop mirroring, an address could
   fall out of every table, and each would have stood until somebody looked at
   the picture. And proto/anatomy-ref/measure.js, which figure.js and the
   anatomy skill both say re-derives the chart rows and "fails the build" when
   one has drifted, was run by no build, no gate and no workflow.

   Node only, no browser, a few hundred milliseconds. Run from the repo root
   after ./atuned_src/BUILD-engine.sh:   node tests/anatomy.js

   WHERE IT READS
     engine.js        the build product, as tests/engine.js reads it. ANAT,
                      ANATHEAD, ANATSPINE, BODYPATH and the outline numbers,
                      NODES, PMBANDS, and the "was" comment nodes.js leaves
                      beside each corrected name. engine.js does not export
                      ANAT, so the file is run in a vm and the names read out.
                      No change to export.js, and nothing in the product moved.
     ui/map.js        BMPROP and BMSPINE, the two tables that live with the
                      renderer. Read as source text and evaluated alone. If
                      either is renamed or moved the gate stops with a message,
                      it does not go blind.
     proto/           charts.js and match.js (the two reference charts as
                      numbers), derive.js (the geometry measure.js uses, moved
                      out of it so there is one copy), and research.js (the
                      three anatomy passes as data: NOSTRUCT, SAME, INSIDE).
   Every count it prints is read off those files on this run. None is typed.
   ENGINE and ANATOMY_MAP override the two paths, which is how the known bad
   case below is run against a damaged copy.

   WHAT IT HOLDS
     1  shape       every row has exactly one source and a sentence of its own
     2  coverage    every somatic address is placed once, by a derived
                    coordinate, by BMPROP, or explicitly filed with none
                    (108), and a filed one is an address research.js says
                    names no structure. None in no table, none in two
     3  outline     every placed point is inside the body outline the page
                    clips to (BODYPATH, the same polygon pmInBody builds)
     4  mirror      a place carrying two points mirrors across the midline.
                    A single point off the midline is one the table names as
                    one sided (the liver, the spleen, the aorta), or it fails
     5  identical   two addresses never land on one point unless the table
                    says they share a structure (one row, or research.js SAME
                    and INSIDE)
     6  names       every somatic address has a nerve name, the four anchors
                    have none, an identical name on two addresses is one
                    research.js SAME says is one structure, and the corrected
                    names are pinned so a change to one is a named diff.
                    The addresses that still name no real structure are
                    read from NOSTRUCT, less the ones nodes.js records as
                    corrected, and printed
     7  rulers      the spine ruler rises, runs through the seats, agrees
                    with research.js, no placed row asks it to extrapolate,
                    and the head ruler agrees with the research's own
     8  chart rows  every ANAT row that stands on a reference chart still
                    re-derives from it, within the drift measure.js allows
     6b duplicates  (11 December) every address research.js DUP says was
                    renamed off another address's name still names a
                    structure of its own: not its parent's name, and no
                    other address's
     6c seat plexus Root, Sacral and Solar each name, in FLOWSEAT, a
                    structure one of their own addresses holds, and that
                    address stands nearer its own seat's marker than any
                    other's. Added 11 December, when Root's line still read
                    the lumbar plexus, which stands nearest the Solar marker
                    on this figure. The other four seats join when their own
                    text is corrected (TASKS.md BI3a, BI3b)
     8b seat text   (11 December) the seat sentences say what the anatomy
                    says: the pineal belongs to one seat, the one address 80
                    is filed at, and no Crown sentence claims it, a cranial
                    plexus or a meeting of the head's nerves; the Throat's
                    level holds the pharyngeal plexus where ANAT places it
                    (address 68) and its spot is not the suprasternal notch,
                    five vertebrae below

     11 moved     (24 December) 58 at the lung roots, 64 at the side of the
                    neck, C1 to C4, and 84 on the back of the head, each in its
                    own region and on its own figure
     12 neck      the Neck press box holds exactly the neck's addresses, front
                    and back, and the head's and chest's none
     13 limb      (24 December) the limb points, listed by name per limb, each inside
                    the body and within its own part of the limb, left the
                    mirror of right, none carrying a pattern or a charge, none
                    counted by seatRows()

   ONE VERTEBRA, ONE HEIGHT. CHANGED 25 December: the two spine rulers on the
   Body page, ANATSPINE (which places addresses) and BMSPINE (which the pain
   lines enter the spine by), disagreed and were held as an expected red. They
   are one ruler now and a gap is a failure. tests/nodeplaces.js holds each
   address to its own landmark.

   EVERY CHECK IS HELD AGAINST A KNOWN BAD CASE, on every run. The last group
   below damages a copy of the real tables one way at a time (an address moved
   out of the body, a mirror deleted, an address dropped from every table, a
   name nulled, a chart row moved half a unit, and so on) and asserts that the
   audit names the address it damaged. A check that cannot fail is not a check.
   ============================================================ */
'use strict';
const fs=require('fs'), path=require('path'), vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const ENGINE=path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js'));
const MAPJS=path.resolve(process.env.ANATOMY_MAP||path.join(ROOT,'atuned_src','ui','map.js'));
const DER=require(path.join(ROOT,'proto','anatomy-ref','derive.js'));
const CH=require(path.join(ROOT,'proto','anatomy-ref','charts.js'));
const MA=require(path.join(ROOT,'proto','anatomy-ref','match.js'));
const RS=require(path.join(ROOT,'proto','anatomy-check','research.js'));

let P=0,F=0,XF=0,GRP='';
const g=n=>{GRP=n;console.log('\n'+n);};
const ok=(c,m)=>{if(c){P++}else{F++;console.log('  FAIL  '+m)}};
/* expected red: true is a FAIL, so a fix that lands cannot go unnoticed */
const xf=(c,m)=>{if(c){F++;console.log('  FAIL  expected red went green, remove the xf: '+m)}else{P++;XF++}};
const say=m=>console.log('  '+m);

/* ---------- tolerances, each with its reason ---------- */
/* a figure unit in centimetres is read off map.js's own BMCM on every run (D.CMUNIT) */
const MID=0.5;                 /* on the midline: derive.js's own rule for one mark or two */
const MIRROR_TOL=DER.DRIFT_MAX;/* places are stored to two decimals, so two halves differ by a rounding step */
const IDENT=0.001;             /* one point, to a thousandth of a unit */
const HALF=1;                  /* two atlas halves differ by a few millimetres, and a unit is under two centimetres */
const RULER_GAP=1;             /* two rulers for one vertebra agree within 1 unit, under two centimetres */
const ROUND_TRIP=1e-9;         /* measure.js's own bound for its landmark round trip */
/* The one sided structures the table places off the midline on purpose. A
   place of two points mirrors; a single point off the midline must be on this
   list, with the side the person has it on (their left is the viewer's right).
   Each is a fact of anatomy, and each row's own sentence says so or names the
   organ: the aorta and the splenic artery run left of centre, and 40 (since
   21 November) leaves the front of that aorta, the pancreatic
   body lies left of centre, the liver is on the right. */
const ONESIDE={35:'left', 40:'left', 41:'left', 42:'left', 47:'right', 48:'right', 52:'left',44:'left'};
/* The names corrected on 12 and 13 November, each from a page of the atlas the
   owner sent (nodes.js says which). Pinned so a change to one is a named diff
   in this file and not a silent edit to a data table. */
const PINNED={16:'Conus Medullaris', 28:'Lumbosacral Trunk',
 46:'Anterior Cutaneous Branches of Thoraco-abdominal Nerves',
 56:'Lateral Cutaneous Branches of Intercostal Nerves', 85:'Optic Radiation',
 /* added 21 November, each from a real Rohen 7e page (nodes.js says which) */
 47:'Hepatic Branches of the Anterior Vagal Trunk', 48:'Hepatic Plexus',
 52:'Thoracic Aortic Plexus', 60:'Pectoral Nerves',
 /* added 29 November: two from NOSTRUCT, one from OLDNAME, the rest from
    research.js AMBIG, each from a Rohen 7e page nodes.js names */
 27:'Sacral Splanchnic Nerves', 62:'Middle Cervical Cardiac Nerve',
 7:'Iliohypogastric Nerve', 31:'Ilio-inguinal Nerve', 22:'Superior Hypogastric Plexus',
 50:'Dorsal Rami of Thoracic Nerves',
 59:'Thoracic Sympathetic Ganglia', 61:'Pulmonary Branches of the Vagus Nerve', 68:'Pharyngeal Plexus',
 72:'Cervical Sympathetic Ganglia', 84:'Greater Occipital Nerve', 9:'Inferior Gluteal Nerve', 11:'Perineal Nerve',
 /* added 30 November, five from NOSTRUCT, each the team's pick of a real
    structure (nodes.js says which page and why) */
 12:'Nerve to Levator Ani', 32:'Dorsal Nerve of the Penis or Clitoris',
 71:'Internal Branch of the Superior Laryngeal Nerve', 90:'Stria Medullaris of Thalamus', 98:'Amygdala',
 /* added 6 December, from NOSTRUCT, held back until reboot-os's canon.json
    moved first, since regDiff holds NODES to the vendored copy */
 37:'Lesser Splanchnic Nerve',
 /* added 11 December, BI3a's three duplicate pairs (research.js DUP): the
    second address of each takes the distinct structure at its own place,
    each the team's pick from a Rohen 7e page nodes.js names */
 51:'Esophageal Plexus', 55:'Cervical Cardiac Branches of the Vagus Nerve',
 73:'Spinal Root of the Accessory Nerve',
 /* added 11 December, Root, Sacral and Solar (BI3c): two split off a nerve
    named twice and one off the pudendal (research.js DUP), one atlas term
    (OLDNAME), one disambiguated (AMBIG), one named for both bodies (ONEBODY) */
 10:'Posterior Branch of the Obturator Nerve', 20:'Anterior Branch of the Obturator Nerve',
 19:'Inferior Rectal Nerve', 15:'Lumbar Sympathetic Trunk', 35:'Abdominal Aortic Plexus',
 25:'Uterovaginal or Prostatic Plexus',
 /* added 12 December, the owner's ruling, both NOSTRUCT: no real structure,
    so no name. null is pinned, so a name typed back in is a named diff */
 99:null, 108:null};
/* The seats whose FLOWSEAT line this gate holds (group 6c), and the line each
   reads, pinned so a change to one is a named diff here. */
const SEATLINE={root:'Coccygeal plexus', sacral:'Superior hypogastric plexus', solar:'Celiac plexus'};
/* vertebrae counted C1 as 1 through the tailbone as 30, which is how figure.js
   counts them and how map.js bmLvY reads a level name */
function lvIndex(lv){const k=lv.charAt(0), n=parseInt(lv.slice(1),10);
 return k==='C'&&lv!=='Co'?n:k==='T'?7+n:k==='L'?19+n:k==='S'?24+n:30;}

/* ---------- reading the two tables out of map.js ---------- */
function scanLiteral(text,name,from){
 const m=new RegExp('^var\\s+'+name+'\\s*=\\s*\\[','m').exec(text);
 if(!m)throw new Error('tests/anatomy.js cannot find "var '+name+'=[" in '+from+'. If the table moved, point the gate at it. It must not go blind.');
 const start=m.index+m[0].length-1; let depth=0;
 for(let i=start;i<text.length;i++){
  const c=text[i];
  if(c==='"'||c==="'"){for(i++;i<text.length&&text[i]!==c;i++)if(text[i]==='\\')i++;continue;}
  if(c==='/'&&text[i+1]==='*'){i=text.indexOf('*/',i+2)+1;continue;}
  if(c==='/'&&text[i+1]==='/'){i=text.indexOf('\n',i);continue;}
  if(c==='[')depth++;
  else if(c===']'&&--depth===0)return vm.runInNewContext('('+text.slice(start,i+1)+')');}
 throw new Error('tests/anatomy.js: "'+name+'" in '+from+' never closes.');}

/* a var that opens with a brace, and one function, read the same way */
function scanBraced(text,rx,from,what){
 const m=rx.exec(text);
 if(!m)throw new Error('tests/anatomy.js cannot find '+what+' in '+from+'. If it moved, point the gate at it. It must not go blind.');
 let i=text.indexOf('{',m.index), depth=0;
 for(;i<text.length;i++){const c=text[i];
  if(c==='"'||c==="'"){for(i++;i<text.length&&text[i]!==c;i++)if(text[i]==='\\')i++;continue;}
  if(c==='/'&&text[i+1]==='*'){i=text.indexOf('*/',i+2)+1;continue;}
  if(c==='{')depth++;else if(c==='}'&&--depth===0)return text.slice(m.index,i+1);}
 throw new Error('tests/anatomy.js: '+what+' in '+from+' never closes.');}

/* ---------- reading the engine ---------- */
function load(){
 const text=fs.readFileSync(ENGINE,'utf8');
 const ctx={module:{exports:{}}}; vm.createContext(ctx);
 const raw=vm.runInContext(text+'\n;({ANAT:ANAT,ANATHEAD:ANATHEAD,ANATSPINE:ANATSPINE,BODYPATH:BODYPATH,'
  +'PMS:PMS,PMTX:PMTX,PMTY:PMTY,NODES:NODES,PMBANDS:PMBANDS,FLOWSEAT:FLOWSEAT,APC:APC,UNPACK_BASE:UNPACK_BASE})',ctx,{filename:path.basename(ENGINE)});
 /* a plain copy, so the audit can clone it and a vm prototype cannot leak in */
 const D=JSON.parse(JSON.stringify(raw));
 /* nodes.js leaves a comment that opens with the word was and the old name in
    quotes, straight after the row it corrected */
 D.fixed=[]; const rx=/\{"i":(\d+),[^{}]*\}\s*\/\*\s*was\s+"([^"]*)"/g; let m;
 while((m=rx.exec(text)))D.fixed.push({i:+m[1],was:m[2]});
 const map=fs.readFileSync(MAPJS,'utf8'), from=path.relative(ROOT,MAPJS);
 D.BMPROP=JSON.parse(JSON.stringify(scanLiteral(map,'BMPROP',from)));
 D.BMSPINE=JSON.parse(JSON.stringify(scanLiteral(map,'BMSPINE',from)));
 /* the press regions, and which figure each address is drawn on, by the product's own bmView */
 const reg=scanBraced(map,/^var BMREG=/m,from,'"var BMREG={"');
 D.BMREG=JSON.parse(JSON.stringify(vm.runInNewContext(reg.replace('var BMREG=','(')+')')));
 const fig=fs.readFileSync(path.join(ROOT,'atuned_src/engine/data/figure.js'),'utf8');
 const back=/^var BMBACK=[^;]*;/m.exec(fig);
 if(!back)throw new Error('tests/anatomy.js cannot find "var BMBACK=" in '+from+'. It must not go blind.');
 const vctx={BY:{}};D.NODES.forEach(n=>{vctx.BY[n.i]=n;});vm.createContext(vctx);
 vm.runInContext(back[0]+'\n'+scanBraced(fig,/^function bmView\(/m,'engine/data/figure.js','"function bmView"'),vctx);
 D.VIEW={};D.NODES.forEach(n=>{D.VIEW[n.i]=vm.runInContext('bmView('+n.i+')',vctx);});
 /* the limb points, and what seatRows() says with the table full and with it emptied */
 const has=vm.runInContext('typeof LIMBPTS!=="undefined"&&typeof limbPoints==="function"',ctx);
 D.LIMB=has?JSON.parse(vm.runInContext('JSON.stringify(limbPoints())',ctx)):[];
 D.LIMBROWS=has?JSON.parse(vm.runInContext('JSON.stringify(LIMBPTS)',ctx)):[];
 const seatSay=()=>vm.runInContext('JSON.stringify(seatRows())',ctx);
 D.SEATS=seatSay();
 D.SEATSBARE=has?vm.runInContext('(function(){var a=LIMBPTS.splice(0),b=_limbPts;_limbPts=[];var s=JSON.stringify(seatRows());LIMBPTS.push.apply(LIMBPTS,a);_limbPts=b;return s;})()',ctx):D.SEATS;
 /* BMCM is "stature in centimetres over the figure's height in units", so a
    unit is a number of centimetres. Read, not typed, and the gate stops if it moved. */
 const mc=/^var\s+BMCM\s*=\s*([\d.]+)\s*\/\s*([\d.]+)/m.exec(map);
 if(!mc)throw new Error('tests/anatomy.js cannot find "var BMCM=stature/height" in '+from+'. If it moved, point the gate at it. It must not go blind.');
 D.STATURE=+mc[1]; D.CMUNIT=+mc[1]/+mc[2];
 D.R=JSON.parse(JSON.stringify({NOSTRUCT:RS.NOSTRUCT,OLDNAME:RS.OLDNAME,AMBIG:RS.AMBIG,DUP:RS.DUP||[],ONEBODY:RS.ONEBODY,SAME:RS.SAME,INSIDE:RS.INSIDE,HEADMAP:RS.HEADMAP,RULER:RS.RULER}));
 D.CH=JSON.parse(JSON.stringify({FIGS:CH.FIGS,PTS:CH.PTS,MATCH:MA.MATCH}));
 return D;}

/* ---------- the places, in figure units, the way map.js derives them ---------- */
/* pmAnat and bmPlaces (map.js) are the product's own derivation. This is the
   same arithmetic: a head point in millimetres through the head ruler, a
   vertebral level through the spine ruler, a chart place as it stands. It was
   checked against the product's bmPlaces on the build it was written against:
   the same points for the same addresses in the same order, the worst
   difference 0. */
function spineY(R,lv){let i=0;while(i<R.length-2&&lv>R[i+1][0])i++;
 const a=R[i],b=R[i+1];return a[1]+(lv-a[0])*(b[1]-a[1])/(b[0]-a[0]);}
const isPair=p=>Array.isArray(p)&&p.length===2&&typeof p[0]==='number'&&typeof p[1]==='number'&&isFinite(p[0])&&isFinite(p[1]);
function places(D){
 const H=D.ANATHEAD, mm=(H.topZ-H.earZ)/(H.year-H.ytop), seat={};
 D.PMBANDS.forEach(b=>{seat[b.k]=b.yp;});
 const pts=[], filed=[], shape=[];
 const rowIds=(r,label)=>{
  if(!Array.isArray(r.ids)||!r.ids.length||!r.ids.every(Number.isInteger)){shape.push(label+' has no list of whole number ids');return false;}
  if(typeof r.s!=='string'||!r.s.trim()){shape.push(label+' (ids '+r.ids.join(',')+') has no sentence saying what it stands on');}
  return true;};
 D.ANAT.forEach((r,ri)=>{
  const label='ANAT row '+ri;
  if(!rowIds(r,label))return;
  const kinds=['h','v','u','f','at'].filter(k=>r[k]!==undefined);
  if(kinds.length!==1){shape.push(label+' (ids '+r.ids.join(',')+') carries '+(kinds.length?kinds.join(' and '):'no source')+', and must carry exactly one of h, v, u, f or at');return;}
  const k=kinds[0], row='A'+ri;
  if(k==='at'){
   if(typeof r.at!=='string'||seat[r.at]===undefined)shape.push(label+' (ids '+r.ids.join(',')+') is filed at "'+r.at+'", which is no seat in PMBANDS');
   filed.push({row,ids:r.ids,s:r.s,at:r.at});return;}
  if(!Array.isArray(r[k])||!r[k].length||!r[k].every(isPair)){shape.push(label+' (ids '+r.ids.join(',')+') has a '+k+' that is not a list of [number, number]');return;}
  if(k==='f'&&!(Array.isArray(r.c)&&r.c.length))shape.push(label+' (ids '+r.ids.join(',')+') is a chart place with no c naming the chart points it stands on');
  if(k!=='f'&&r.c!==undefined)shape.push(label+' (ids '+r.ids.join(',')+') names chart points in c but has no f');
  r[k].forEach(p=>{
   const q=k==='h'?{x:50-p[0]/mm,y:H.ytop+(H.topZ-p[1])/mm}
    :k==='v'?{x:50+p[1],y:spineY(D.ANATSPINE,p[0])}:{x:p[0],y:p[1]};
   pts.push({row,table:'ANAT',kind:k,ids:r.ids,x:q.x,y:q.y,lv:k==='v'?p[0]:null});});});
 D.BMPROP.forEach((r,ri)=>{
  const label='BMPROP row '+ri;
  if(!rowIds(r,label))return;
  if(!Array.isArray(r.pts)||!r.pts.length||!r.pts.every(isPair)){shape.push(label+' (ids '+r.ids.join(',')+') has pts that are not a list of [x, y]');return;}
  r.pts.forEach(p=>pts.push({row:'B'+ri,table:'BMPROP',kind:'b',ids:r.ids,x:p[0],y:p[1],lv:null}));});
 return {pts,filed,shape};}

/* the body outline, and a point's distance from it, for the tightest margin */
function outlineOf(D){
 const us=DER.ourFigure({BODYPATH:D.BODYPATH,PMS:D.PMS,PMTX:D.PMTX,PMTY:D.PMTY,V:D.ANATHEAD.ytop,E:D.ANATHEAD.year});
 const inBody=DER.inBodyOf(us), P=us.poly;
 const margin=(x,y)=>{let m=1e9;
  for(let a=0,b=P.length-1;a<P.length;b=a++){
   const dx=P[a][0]-P[b][0], dy=P[a][1]-P[b][1], t=Math.max(0,Math.min(1,((x-P[b][0])*dx+(y-P[b][1])*dy)/(dx*dx+dy*dy||1)));
   m=Math.min(m,Math.hypot(x-(P[b][0]+t*dx),y-(P[b][1]+t*dy)));}
  return m;};
 return {us,inBody,margin};}

/* the pairs research.js says share a structure, or one lies inside the other */
function related(D){
 const set=new Set(), add=(a,b)=>{set.add(a+'|'+b);set.add(b+'|'+a);};
 D.R.SAME.forEach(s=>s.ids.forEach(a=>s.ids.forEach(b=>add(a,b))));
 D.R.INSIDE.forEach(g=>g.rows.forEach(r=>add(r[0],r[2])));
 return (a,b)=>a===b||set.has(a+'|'+b);}

/* ---------- the neck, and the limbs ---------- */
/* THE NECK'S OWN ADDRESSES, by the structure each names: the accessory root at
   C1, the glossopharyngeal, pharyngeal, cervical plexus and sympathetic ganglia
   beside C2 to C7, and the four nerves of the larynx. 69, on the top of the
   shoulder, and 74, under the clavicle, are not of the neck. */
const NECK={front:[64,65,66,67,68,69,70,71,72,73], back:[69,73]};
/* which addresses a named region takes, the way bmRegIds (map.js) asks it: the
   view draws the place, the box holds its point and the outline does too */
function regionIds(D,pts,inBody,vn,name){
 const v=vn==='back'?1:0, boxes=D.BMREG[vn].filter(r=>r[0]===name).map(r=>r[1]), out=new Set();
 pts.forEach(p=>p.ids.forEach(id=>{const view=D.VIEW[id];
  const solid=view==='both'||((view==='head'||view==='front')?v===0:v===1);
  const x=v?100-p.x:p.x;
  if(solid&&boxes.some(b=>x>=b[0]&&x<=b[2]&&p.y>=b[1]&&p.y<=b[3])&&inBody(x,p.y))out.add(id);}));
 return [...out].sort((a,b)=>a-b);}
const ARM=['Axillary','Kakshadhara','Lohitaksha','Urvi','Ani','Kurpara','Indrabasti','Manibandha','Kurchashira','Kurcha','Kshipra','Talahridaya'];
const LEG=['Vitapa','Lohitaksha','Urvi','Ani','Janu','Indrabasti','Gulpha','Kurchashira','Kurcha','Talahridaya','Kshipra'];
/* which stretch of its limb each point must stand in */
const PART={arm:{Axillary:'cap',Kakshadhara:'root',Lohitaksha:'upper',Urvi:'upper',Ani:'upper',Kurpara:'elbow',Indrabasti:'forearm',
  Manibandha:'wrist',Kurchashira:'hand',Kurcha:'hand',Kshipra:'hand',Talahridaya:'hand'},
 leg:{Vitapa:'groin',Lohitaksha:'groin',Urvi:'thigh',Ani:'thigh',Janu:'knee',Indrabasti:'shank',Gulpha:'ankle',
  Kurchashira:'foot',Kurcha:'foot',Talahridaya:'foot',Kshipra:'foot'}};
const LIMBKEYS=['nm','limb','side','face','rule','src','say','x','y','lab' /* its plain place name, owner ruling 26 December: "Say Groin" */,'nv' /* the nerve really at that place, 27 December */];

/* ============================================================
   THE AUDIT. One function over one plain data object, so the real tables and
   a damaged copy go through exactly the same checks.
   ============================================================ */
function audit(D){
 const out={shape:[],coverage:[],outside:[],mirror:[],identical:[],names:[],dup:[],seat:[],seats:[],ruler:[],chart:[],rulerGap:[],moved:[],neck:[],limb:[]};
 const info={};
 const pl=places(D); out.shape.push(...pl.shape);
 const seats=new Set(D.PMBANDS.map(b=>b.b));
 const somatic=D.NODES.filter(n=>seats.has(n.b)), anchors=D.NODES.filter(n=>!seats.has(n.b));
 info.somatic=somatic.length; info.anchors=anchors.length;
 const rel=related(D);
 const nostruct=new Map(D.R.NOSTRUCT.map(r=>[r.i,r]));
 const oldname=new Map((D.R.OLDNAME||[]).map(r=>[r.i,r]));
 const ambig=new Map((D.R.AMBIG||[]).map(r=>[r.i,r]));
 const dupl=new Map((D.R.DUP||[]).map(r=>[r.i,r]));
 const onebody=new Map((D.R.ONEBODY||[]).map(r=>[r.i,r]));

 /* 2 coverage */
 const ids=somatic.map(n=>n.i).sort((a,b)=>a-b);
 /* an id that appears twice in NODES is named by its number, and so is one that is missing */
 const seen={}; ids.forEach(id=>{seen[id]=(seen[id]||0)+1;});
 Object.keys(seen).map(Number).filter(id=>seen[id]>1).forEach(id=>out.coverage.push('address '+id+' appears '+seen[id]+' times in NODES, and an address is one row'));
 const uniq=Object.keys(seen).map(Number).sort((a,b)=>a-b);
 for(let n=1;n<=uniq[uniq.length-1];n++)if(!seen[n])out.coverage.push('address '+n+' is missing from NODES, which must number the somatic addresses 1 to '+uniq[uniq.length-1]+' without a gap');
 const placed={}, note=(id,w)=>{(placed[id]=placed[id]||[]).push(w);};
 D.ANAT.forEach((r,ri)=>(Array.isArray(r.ids)?r.ids:[]).forEach(id=>note(id,r.at!==undefined?'filed with none (ANAT row '+ri+')':'ANAT row '+ri)));
 D.BMPROP.forEach((r,ri)=>(Array.isArray(r.ids)?r.ids:[]).forEach(id=>note(id,'BMPROP row '+ri)));
 const have=new Set(ids);
 ids.forEach(id=>{
  if(!placed[id])out.coverage.push('address '+id+' is in no table: not ANAT, not BMPROP, not filed with none');
  else if(placed[id].length>1)out.coverage.push('address '+id+' is placed '+placed[id].length+' times: '+placed[id].join(', '));});
 Object.keys(placed).map(Number).filter(id=>!have.has(id)).forEach(id=>out.coverage.push('a table places address '+id+', which is no somatic address ('+placed[id].join(', ')+')'));
 pl.filed.forEach(f=>{
  if(!/^No structure/.test(f.s||''))out.coverage.push('filed with none but not said so: address '+f.ids.join(',')+' (its sentence must begin "No structure")');
  f.ids.forEach(id=>{if(!nostruct.has(id))out.coverage.push('address '+id+' is filed with no anatomy, but research.js NOSTRUCT does not say it names no structure');});});
 const addrBy={h:new Set(),v:new Set(),u:new Set(),f:new Set(),b:new Set()};
 pl.pts.forEach(p=>p.ids.forEach(id=>addrBy[p.kind].add(id)));
 info.byKind={atlas:addrBy.h.size, spine:addrBy.v.size, figure:addrBy.u.size, chart:addrBy.f.size, proposed:addrBy.b.size,
  filed:pl.filed.reduce((a,f)=>a+f.ids.length,0)};
 info.points=pl.pts.length;

 /* 3 outline */
 const ol=outlineOf(D); let tight=null;
 pl.pts.forEach(p=>{
  if(!ol.inBody(p.x,p.y))out.outside.push('address '+p.ids.join(',')+' at ('+p.x.toFixed(2)+', '+p.y.toFixed(2)+') in '+p.table+' '+p.row+' is outside the body outline');
  else{const m=ol.margin(p.x,p.y);if(!tight||m<tight.m)tight={m,ids:p.ids,row:p.row};}});
 info.tight=tight;

 /* 4 mirror */
 const rows={}; pl.pts.forEach(p=>{(rows[p.row]=rows[p.row]||[]).push(p);});
 const oneSided=new Set(); info.pairedPlaces=0; info.pairedAddresses=0; info.midlineAddresses=0; info.oneSidedAddresses=0;
 let worstX=0,worstY=0;
 Object.keys(rows).forEach(row=>{
  const ps=rows[row], who='address '+ps[0].ids.join(',')+' ('+ps[0].table+' '+row+')', k=ps[0].kind;
  if(ps.length>2){out.mirror.push(who+' has '+ps.length+' points, and a place is one or two');return;}
  if(ps.length===2){
   const a=ps[0], b=ps[1], dx=Math.abs(a.x+b.x-100), dy=Math.abs(a.y-b.y);
   info.pairedPlaces++; info.pairedAddresses+=a.ids.length;
   if(k==='h'){
    /* an atlas centroid per half: the halves are measured, so not equal, but they sit either side */
    if(!((a.x-50)*(b.x-50)<0))out.mirror.push(who+' has both halves on the same side of the midline');
    if(dx>HALF||dy>HALF)out.mirror.push(who+' halves differ by '+dx.toFixed(2)+' across and '+dy.toFixed(2)+' down, more than the '+HALF+' unit two atlas halves may');
    worstX=Math.max(worstX,dx);worstY=Math.max(worstY,dy);}
   else{
    if(dx>MIRROR_TOL||dy>MIRROR_TOL)out.mirror.push(who+' does not mirror: its halves are '+dx.toFixed(3)+' off across and '+dy.toFixed(3)+' off down');
    if(k==='f'&&!(a.x<b.x))out.mirror.push(who+' lists the viewer\'s right side first, and a chart place lists the person\'s right first');}}
  else{
   const p=ps[0];
   if(Math.abs(p.x-50)<=MID){info.midlineAddresses+=p.ids.length;return;}
   if(k==='h'){info.midlineAddresses+=p.ids.length;return;}   /* an atlas centroid is measured, where it falls */
   const side=p.x>50?'left':'right';
   p.ids.forEach(id=>{
    oneSided.add(id); info.oneSidedAddresses++;
    if(!ONESIDE[id])out.mirror.push('address '+id+' ('+p.table+' '+row+') stands alone '+Math.abs(p.x-50).toFixed(2)+' off the midline and the table does not say it is one sided. A pair that lost a half looks like this');
    else if(ONESIDE[id]!==side)out.mirror.push('address '+id+' is one sided on the person\'s '+ONESIDE[id]+' and is placed on their '+side);});}});
 Object.keys(ONESIDE).map(Number).forEach(id=>{
  if(!oneSided.has(id))out.mirror.push('address '+id+' is listed one sided in this gate and is not placed as a single point off the midline');});
 info.worstHalf=[worstX,worstY];

 /* 5 identical */
 const dup=[];
 for(let a=0;a<pl.pts.length;a++)for(let b=a+1;b<pl.pts.length;b++){
  const A=pl.pts[a],B=pl.pts[b];
  if(A.row===B.row||Math.hypot(A.x-B.x,A.y-B.y)>=IDENT)continue;
  const ok2=A.ids.every(x=>B.ids.some(y=>rel(x,y)));
  if(!ok2)dup.push('address '+A.ids.join(',')+' ('+A.table+' '+A.row+') and address '+B.ids.join(',')+' ('+B.table+' '+B.row+') land on one point and research.js does not say they share a structure');}
 out.identical.push(...dup);
 let near=null;
 for(let a=0;a<pl.pts.length;a++)for(let b=a+1;b<pl.pts.length;b++){
  const A=pl.pts[a],B=pl.pts[b]; if(A.row===B.row)continue;
  const d=Math.hypot(A.x-B.x,A.y-B.y); if(!near||d<near.d)near={d,a:A.ids,b:B.ids};}
 info.nearest=near;

 /* 6 names */
 /* null is honest only where the owner ruled that no real structure exists.
    99 and 108 carry it since 12 December, on his word, where a name had
    claimed one (nodes.js). NOSTRUCT alone is not enough: it also lists the
    addresses whose false name was corrected to a real one, like 16, so the
    row must carry his ruling. Anywhere else a null is a name lost, and fails */
 somatic.forEach(n=>{
  if(n.n===null&&nostruct.has(n.i)&&nostruct.get(n.i).ruled)return;
  if(typeof n.n!=='string'||!n.n.trim())out.names.push('address '+n.i+' has no nerve name (n is '+JSON.stringify(n.n)+')');
  else if(n.n!==n.n.trim()||/\s{2,}/.test(n.n))out.names.push('address '+n.i+' has stray spaces in its name: '+JSON.stringify(n.n));});
 anchors.forEach(n=>{if(n.n!==null)out.names.push('field anchor '+n.i+' is outside the body and carries no nerve, and its n is '+JSON.stringify(n.n));});
 const byName={}; somatic.forEach(n=>{if(typeof n.n==='string')(byName[n.n]=byName[n.n]||[]).push(n.i);});
 Object.keys(byName).forEach(nm=>{const l=byName[nm];
  for(let a=0;a<l.length;a++)for(let b=a+1;b<l.length;b++)
   if(!rel(l[a],l[b]))out.names.push('addresses '+l[a]+' and '+l[b]+' are both named "'+nm+'" and research.js does not say they are one structure');});
 const fixed=D.fixed.map(f=>f.i).sort((a,b)=>a-b), pinned=Object.keys(PINNED).map(Number).sort((a,b)=>a-b);
 fixed.filter(i=>pinned.indexOf(i)<0).forEach(i=>out.names.push('nodes.js records a correction beside address '+i+' and this gate pins no name for it. Add it to PINNED'));
 pinned.filter(i=>fixed.indexOf(i)<0).forEach(i=>out.names.push('this gate pins a corrected name for address '+i+' and nodes.js records no correction beside it'));
 pinned.forEach(i=>{const n=D.NODES.find(t=>t.i===i);
  if(n&&n.n!==PINNED[i])out.names.push('address '+i+' reads "'+n.n+'" and the corrected name pinned here is "'+PINNED[i]+'"');});
 fixed.filter(i=>!nostruct.has(i)&&!oldname.has(i)&&!ambig.has(i)&&!dupl.has(i)&&!onebody.has(i)).forEach(i=>out.names.push('nodes.js records a correction beside address '+i+', which research.js lists in none of NOSTRUCT, OLDNAME, AMBIG, DUP and ONEBODY'));
 /* a row in AMBIG or OLDNAME is a claim that a correction was made, so one
    with no correction beside it in nodes.js is a list that ran ahead of the table */
 [...oldname.keys(),...ambig.keys(),...dupl.keys(),...onebody.keys()].filter(i=>fixed.indexOf(i)<0).forEach(i=>out.names.push('research.js lists address '+i+' as corrected out of a retired, ambiguous, duplicated or one body name, and nodes.js records no correction beside it'));
 D.R.NOSTRUCT.filter(r=>!have.has(r.i)).forEach(r=>out.names.push('NOSTRUCT lists address '+r.i+', which is no somatic address'));
 info.nostruct=D.R.NOSTRUCT.map(r=>r.i); info.corrected=fixed; info.ambig=[...ambig.keys()]; info.oldname=[...oldname.keys()];
 info.dup=[...dupl.keys()]; info.onebody=[...onebody.keys()];
 info.open=info.nostruct.filter(i=>fixed.indexOf(i)<0);
 info.dup=[...dupl.keys()];

 /* 6b duplicates. A DUP row is a claim that an address stopped carrying
    another address's name. Group 6's identical name rule lets a name repeat
    where research.js relates the two, and INSIDE does relate each DUP pair
    (a branch, a part), so that rule alone would let the old name come back.
    This holds it: the address names neither its parent's name nor any other
    address's, and the parent is still a somatic address with a name. */
 const nodeBy=new Map(somatic.map(n=>[n.i,n]));
 (D.R.DUP||[]).forEach(r=>{
  const a=nodeBy.get(r.i), b=nodeBy.get(r.dupOf);
  if(!a||!b){out.dup.push('research.js DUP pairs address '+r.i+' with address '+r.dupOf+', and one of them is no somatic address');return;}
  if(a.n===b.n)out.dup.push('address '+r.i+' is named "'+a.n+'" again, the name of address '+r.dupOf+', which research.js DUP says it was renamed off');
  const also=somatic.filter(n=>n.i!==r.i&&n.n===a.n).map(n=>n.i);
  if(also.length)out.dup.push('address '+r.i+' ("'+a.n+'") shares its name with address '+also.join(', ')+', and research.js DUP says it names a structure of its own');
  if(!r.cite||!/Rohen 7e p\.\d/.test(r.cite))out.dup.push('research.js DUP row for address '+r.i+' cites no Rohen 7e page');});

 /* 8b seat text. Three seat definitions were self contradicted (TASKS.md
    BI3a, BI3b), and two of them are corrected here, 11 December. */
 const FS=D.FLOWSEAT||[], fs=k=>FS.find(s=>s.k===k)||{}, apc=b=>(D.APC||[]).find(c=>c.b===b)||{}, G=D.UNPACK_BASE||{};
 const crown=fs('crown'), throat=fs('throat'), ac=apc('Crown');
 /* the pineal: one seat, the one address 80 names it at */
 const pin=somatic.filter(n=>/pineal/i.test(n.n||''));
 const pinSeat=new Set(pin.map(n=>n.b));
 if(pinSeat.size!==1)out.seat.push('the pineal is named at '+pinSeat.size+' seats in NODES (address '+pin.map(n=>n.i).join(', ')+'), and it belongs to one');
 const pinB=[...pinSeat][0], pinK=(D.PMBANDS.find(b=>b.b===pinB)||{}).k;
 FS.filter(s=>s.k!==pinK).forEach(s=>{
  const said=[s.nv,s.vt,s.seat,G['level:'+s.k],G['spot:'+s.k],apc((D.PMBANDS.find(b=>b.k===s.k)||{}).b).nv,apc((D.PMBANDS.find(b=>b.k===s.k)||{}).b).d].join(' ');
  if(/pineal/i.test(said))out.seat.push('the '+s.n+' seat\'s text claims the pineal, which address '+pin.map(n=>n.i).join(', ')+' files at '+pinB);});
 /* the crown: no plexus and no meeting of nerves at the top of the head */
 const crownSaid=[crown.nv,crown.vt,G['level:crown'],ac.nv,ac.d].join(' ');
 if(/plexus/i.test(crown.nv||'')||/cranial plexus|convergence|nerves of the head meet|meeting point of nerves/i.test(crownSaid))
  out.seat.push('the Crown seat claims a plexus or a meeting of the head\'s nerves at the top of the head, and most cranial nerves attach at the brainstem (Rohen 7e p.31, p.71)');
 if(crown.nv&&!/plexus/i.test(crown.nv)&&(!crown.nk||crown.nk==='plexus'||!G[crown.nk]))
  out.seat.push('the Crown seat\'s nerve line is not a plexus and is unpacked by '+JSON.stringify(crown.nk||'plexus')+', which must be a gloss term of its own');
 /* the throat: its level holds its own plexus where ANAT places it, and its spot is not five vertebrae lower */
 const m68=D.ANAT.find(r=>Array.isArray(r.ids)&&r.ids.indexOf(68)>=0), lv68=m68&&m68.v?m68.v[0][0]:null;
 const mv=/^C(\d)\s+to\s+C(\d)/.exec(throat.vt||'');
 if(lv68===null)out.seat.push('address 68, the pharyngeal plexus, has no spine level in ANAT to hold the Throat seat\'s level to');
 else if(!mv||lv68<+mv[1]||lv68>+mv[2])out.seat.push('the Throat seat gives its level as '+JSON.stringify(throat.vt)+', and ANAT places its own pharyngeal plexus (address 68) at C'+lv68);
 if(/notch/i.test(throat.seat||''))out.seat.push('the Throat seat is spotted at '+JSON.stringify(throat.seat)+', below the neck, while its level is '+JSON.stringify(throat.vt));

 /* 6b seat plexus. A seat's line names a structure; one of the seat's own
    addresses must hold it, by name, and that address must stand nearer its
    own seat's marker than any other seat's. Root's line named the lumbar
    plexus until 11 December, held by address 1, which this figure's own spine
    ruler stands nearest the Solar marker, so the line drew Root above Sacral. */
 const fs6=D.FLOWSEAT||[], yOf={};
 pl.pts.forEach(p=>p.ids.forEach(id=>{(yOf[id]=yOf[id]||[]).push(p.y);}));
 info.seatLines=[];
 Object.keys(SEATLINE).forEach(k=>{
  const f=fs6.find(t=>t.k===k), band=D.PMBANDS.find(b=>b.k===k);
  if(!f||!band){out.seats.push('the '+k+' seat is missing from FLOWSEAT or PMBANDS');return;}
  if(f.nv!==SEATLINE[k])out.seats.push('the '+band.b+' seat reads "'+f.nv+'" and the line pinned here is "'+SEATLINE[k]+'"');
  const holders=somatic.filter(n=>n.b===band.b&&typeof n.n==='string'&&n.n.toLowerCase()===String(f.nv).toLowerCase());
  if(!holders.length){out.seats.push('the '+band.b+' seat names "'+f.nv+'", which none of its own addresses holds');return;}
  holders.forEach(n=>{
   const ys=yOf[n.i]; if(!ys){out.seats.push('the '+band.b+' seat names "'+f.nv+'", which is address '+n.i+', and address '+n.i+' is not placed');return;}
   const y=ys.reduce((a,b)=>a+b,0)/ys.length;
   const nearest=D.PMBANDS.slice().sort((a,b)=>Math.abs(a.yp-y)-Math.abs(b.yp-y))[0];
   info.seatLines.push(band.b+' "'+f.nv+'", address '+n.i+' at '+y.toFixed(2)+', nearest '+nearest.b);
   if(nearest.k!==k)out.seats.push('the '+band.b+' seat names "'+f.nv+'", which is address '+n.i+', and address '+n.i+' stands at '+y.toFixed(2)+', nearest the '+nearest.b+' marker ('+nearest.yp+') and not its own ('+band.yp+')');});});

 /* 7 rulers */
 const R=D.ANATSPINE, Hd=D.ANATHEAD;
 for(let i=1;i<R.length;i++)if(!(R[i][0]>R[i-1][0]&&R[i][1]>R[i-1][1]))out.ruler.push('the spine ruler does not rise strictly at knot '+i+' ('+JSON.stringify(R[i-1])+' then '+JSON.stringify(R[i])+')');
 /* a knot stands at a seat, or, in the neck since 21 November, on the back
    figure's own label for that vertebra (BMSPINE). Either way it is read off
    something the page already draws, never a free number */
 R.forEach(k=>{if(!D.PMBANDS.some(b=>Math.abs(b.yp-k[1])<0.005)&&!D.BMSPINE.some(s=>lvIndex(s.lv)===k[0]&&Math.abs(s.y-k[1])<0.005))out.ruler.push('the spine ruler knot at level '+k[0]+' stands at '+k[1]+', which is no seat\'s height in PMBANDS and no BMSPINE label for that level, and the ruler is read off one of the two');});
 if(JSON.stringify(R)!==JSON.stringify(D.R.RULER.map(r=>[r[0],r[1]])))out.ruler.push('ANATSPINE and research.js RULER disagree: '+JSON.stringify(R)+' against '+JSON.stringify(D.R.RULER.map(r=>[r[0],r[1]])));
 const HM=D.R.HEADMAP;
 [['ytop',Hd.ytop,HM.ytop],['year',Hd.year,HM.year],['topZ',Hd.topZ,HM.vertexZ],['earZ',Hd.earZ,HM.earZ]].forEach(t=>{
  if(t[1]!==t[2])out.ruler.push('ANATHEAD '+t[0]+' is '+t[1]+' and research.js HEADMAP says '+t[2]);});
 const mm=(Hd.topZ-Hd.earZ)/(Hd.year-Hd.ytop), brow=Hd.ytop+(Hd.topZ-HM.browZ)/mm, eye=D.PMBANDS.find(b=>b.k==='eye');
 if(!eye||Math.abs(brow-eye.yp)>0.01)out.ruler.push('the head ruler puts the brow at '+brow.toFixed(3)+' and the Third Eye seat sits at '+(eye&&eye.yp));
 const lv=[]; pl.pts.forEach(p=>{if(p.lv!==null)lv.push(p.lv);});
 info.levels=lv.length?[Math.min(...lv),Math.max(...lv)]:null;
 pl.pts.filter(p=>p.lv!==null&&(p.lv<R[0][0]||p.lv>R[R.length-1][0])).forEach(p=>out.ruler.push('address '+p.ids.join(',')+' sits at spine level '+p.lv+', outside the ruler\'s '+R[0][0]+' to '+R[R.length-1][0]+', so its height is extrapolated and not measured'));
 /* the held finding: the other ruler, level by level */
 info.rulerGaps=[];
 D.BMSPINE.forEach(s=>{const lvl=lvIndex(s.lv), mine=spineY(R,lvl);
  info.rulerGaps.push({lv:s.lv,bm:s.y,anat:+mine.toFixed(2),gap:+Math.abs(mine-s.y).toFixed(2)});
  if(Math.abs(mine-s.y)>RULER_GAP)out.rulerGap.push(s.lv+': BMSPINE '+s.y+', ANATSPINE '+mine.toFixed(2));});

 /* 8 chart rows, re-derived from the charts */
 const us=ol.us, CHD=D.CH;
 const {W,onUs}=DER.chartOnUs(us,CHD.FIGS,CHD.PTS);
 const rt=Math.max(...DER.landmarkRoundTrip(us,CHD.FIGS,W));
 if(!(rt<=ROUND_TRIP))out.chart.push('the landmark round trip is off by '+rt+' units, so the re-derivation below cannot be trusted');
 const targets=DER.chartTargets(us,onUs,CHD.PTS,CHD.MATCH,()=>[]);
 const chartRows=D.ANAT.filter(r=>r.c).map(r=>({ids:r.ids,c:r.c,f:r.f}));
 DER.chartDrift(chartRows,targets).forEach(d=>out.chart.push('chart row for address '+d.ids.join(',')+' ('+d.c.join(' + ')+'): '+d.problem));
 info.chartRows=chartRows.length; info.chartAddresses=chartRows.reduce((a,r)=>a+r.ids.length,0); info.roundTrip=rt;

 /* 11 the three moved on 24 December */
 const at=id=>pl.pts.filter(p=>p.ids.indexOf(id)>=0);
 const inReg=(id,vn,name)=>regionIds(D,pl.pts,ol.inBody,vn,name).indexOf(id)>=0;
 const lvY=l=>spineY(D.ANATSPINE,l);
 at(58).forEach(p=>{if(Math.abs(p.y-lvY(11.5))>0.5)out.moved.push('address 58, the pulmonary plexus, stands at height '+p.y.toFixed(2)+' and the lung roots, T4 to T5, are at '+lvY(11.5).toFixed(2));});
 if(D.VIEW[58]!=='front'||!inReg(58,'front','Chest'))out.moved.push('address 58 is not on the front figure in the Chest region');
 at(64).forEach(p=>{if(p.y<lvY(1)||p.y>lvY(4))out.moved.push('address 64, the cervical plexus, stands at height '+p.y.toFixed(2)+', outside C1 to C4 ('+lvY(1).toFixed(2)+' to '+lvY(4).toFixed(2)+')');
  const side=Math.max(...at(72).map(q=>Math.abs(q.x-50)));
  if(!(Math.abs(p.x-50)>side))out.moved.push('address 64 is not at the side of the neck: '+Math.abs(p.x-50).toFixed(2)+' off the midline, no further out than the sympathetic chain');
  });
 if(D.VIEW[64]!=='front'||!inReg(64,'front','Neck'))out.moved.push('address 64 is not on the front figure in the Neck region');
 if(D.VIEW[84]!=='back'||!inReg(84,'back','Back of head'))out.moved.push('address 84, the greater occipital nerve, is not on the back figure in the back of the head (its view is '+D.VIEW[84]+')');

 /* 12 the neck box */
 info.neck={};
 [['front','Neck','Head','Chest'],['back','Back of neck','Back of head','Upper back']].forEach(t=>{
  const got=regionIds(D,pl.pts,ol.inBody,t[0],t[1]); info.neck[t[0]]=got;
  const missing=NECK[t[0]].filter(i=>got.indexOf(i)<0), extra=got.filter(i=>NECK[t[0]].indexOf(i)<0);
  if(missing.length)out.neck.push('the '+t[0]+' Neck region misses address '+missing.join(','));
  if(extra.length)out.neck.push('the '+t[0]+' Neck region takes address '+extra.join(',')+', which is not of the neck');
  [t[2],t[3]].forEach(nm=>{const other=regionIds(D,pl.pts,ol.inBody,t[0],nm).filter(i=>NECK[t[0]].indexOf(i)>=0);
   if(other.length)out.neck.push('the '+t[0]+' '+nm+' region takes the neck address '+other.join(','));});});

 /* 13 the limb points */
 const LP=D.LIMB, bad=m=>out.limb.push(m), who=q=>q.side+' '+q.limb+' '+q.nm;
 if(LP.length!==2*(ARM.length+LEG.length))bad('there are '+LP.length+' limb points and there are '+2*(ARM.length+LEG.length));
 ['arm','leg'].forEach(limb=>['r','l'].forEach(side=>{
  const names=LP.filter(q=>q.limb===limb&&q.side===side).map(q=>q.nm).sort(), want=(limb==='arm'?ARM:LEG).slice().sort();
  if(JSON.stringify(names)!==JSON.stringify(want))bad('the '+side+' '+limb+' holds '+names.length+' points ('+names.join(', ')+') and holds '+want.length+' by name');}));
 /* the landmarks, read here off the outline and not from the table that placed them */
 const H=ol.us.F-ol.us.V, yElbow=ol.us.F-0.630*H, ySho=ol.us.F-0.818*H;
 const cr=y=>crossings(ol.us.poly,y).filter(x=>x<50);
 const narrow=(a,b,pick)=>{let m=1e9,at_=a;for(let y=a;y<=b;y+=0.05){if(y<55&&cr(y).length>=4)break;const r=pick(cr(y)),w=r[1]-r[0];if(w<m){m=w;at_=y;}}return at_;};
 const yWr=narrow(yElbow,yElbow+16,x=>[x[0],x[1]]), pair=x=>[x[x.length-2],x[x.length-1]];
 /* CHANGED 25 December: the knee was the narrowest row under the thigh, which on this outline is 6 cm below the knee cap.
    It is 0.285 of stature, from the same table as the shoulder and the elbow */
 const yKn=ol.us.F-0.285*H, yAn=ol.us.F-0.042*H, T=1.5;
 const RANGE={arm:{cap:[ySho,ySho+6],root:[ySho,yElbow-6],upper:[ySho,yElbow-1],elbow:[yElbow-T,yElbow+T],forearm:[yElbow+T,yWr-T],
   wrist:[yWr-T,yWr+T],hand:[yWr-1,yWr+8]},
  /* CHANGED 25 December: the groin's upper edge went from 6 to 7.5 above the crotch, to the pubic crest, where the superficial ring is */
  leg:{groin:[ol.us.C-7.5,ol.us.C+1],thigh:[ol.us.C+1,yKn-T],knee:[yKn-T,yKn+T],shank:[yKn+T,yAn-T],ankle:[yAn-T,yAn+T],foot:[yAn+0.8,ol.us.F]}};
 LP.forEach(q=>{
  const fx=q.face==='back'?100-q.x:q.x;
  if(q.face!=='front'&&q.face!=='back')bad(who(q)+' is on no figure: '+q.face);
  if(q.side!==(q.x<50?'r':'l'))bad(who(q)+' is on the wrong side of the midline');
  if(!ol.inBody(q.x,q.y)||!ol.inBody(fx,q.y))bad(who(q)+' at ('+q.x+', '+q.y+') is outside the body outline');
  const part=(PART[q.limb]||{})[q.nm], rg=part&&RANGE[q.limb][part];
  if(!rg||q.y<rg[0]||q.y>rg[1])bad(who(q)+' at height '+q.y+' is not in its part of the limb ('+part+(rg?', '+rg[0].toFixed(2)+' to '+rg[1].toFixed(2):'')+')');
  /* and across: below the armpit an arm point stays on the arm, a leg point on the leg */
  const xs=cr(q.y), rx=q.x<50?q.x:100-q.x;
  if(q.limb==='arm'&&xs.length>=3&&rx>xs[xs.length>=4&&part==='hand'?xs.length-3:1]+0.01)bad(who(q)+' is off the arm, inward of its edge');
  if(q.limb==='arm'&&rx>43)bad(who(q)+' is on the trunk, not the arm');
  if(q.limb==='leg'&&part!=='groin'&&(rx<xs[xs.length-2]-0.01||rx>xs[xs.length-1]+0.01))bad(who(q)+' is off the leg');
  const extra=Object.keys(q).filter(k=>LIMBKEYS.indexOf(k)<0);
  if(extra.length)bad(who(q)+' carries '+extra.join(', ')+', and a limb point carries no pattern, id or charge');
  if(['text','chart','classical'].indexOf(q.src)<0||!q.rule||!q.say)bad(who(q)+' does not say its source, rule and place');});
 LP.filter(q=>q.side==='r').forEach(r=>{const l=LP.find(q=>q.side==='l'&&q.limb===r.limb&&q.nm===r.nm);
  if(!l||Math.abs(l.x+r.x-100)>0.011||l.y!==r.y||l.face!==r.face)bad('left '+r.limb+' '+r.nm+' does not mirror the right');});
 const count={};LP.forEach(q=>{count[q.src]=(count[q.src]||0)+1;});info.limbSrc=count;info.limb=LP.length;
 const written={};D.LIMBROWS.forEach(q=>{written[q.src]=(written[q.src]||0)+2;});
 if(['text','chart','classical'].some(k=>count[k]!==written[k]))bad('the sources count '+JSON.stringify(count)+', and the table writes '+JSON.stringify(written));
 if(D.SEATS!==D.SEATSBARE)bad('seatRows() reads differently with the limb points emptied, so it counts them');
 return {out,info};}

function crossings(P,y){const xs=[];for(let a=0,b=P.length-1;a<P.length;b=a++){const A=P[a],B=P[b];
 if((A[1]>y)!==(B[1]>y))xs.push(A[0]+(y-A[1])*(B[0]-A[0])/(B[1]-A[1]));}return xs.sort((a,b)=>a-b);}
function outer(P,y){const xs=crossings(P,y);return [xs[0],xs[xs.length-1]];}

/* ============================================================ */
let D;
try{D=load();}catch(e){console.log('FAIL  '+e.message);console.log('\n===== 0 passed, 1 failed, 0 expected red =====');process.exit(1);}
const REAL=audit(D);
const O=REAL.out, I=REAL.info;

g('1 · shape: every row has one source and a sentence of its own');
say(D.ANAT.length+' ANAT rows (engine.js), '+D.BMPROP.length+' BMPROP rows ('+path.relative(ROOT,MAPJS)+'), '+I.points+' placed points');
ok(O.shape.length===0,'table shape: '+O.shape.join('; '));

g('1b · a place record for every address');
(function(){const E=require(ENGINE), recs=E.NODES.map(n=>E.addrPlace(n.i)), field=recs.filter(r=>r&&r.view==='field');
 ok(recs.every((r,k)=>!!r&&r.i===E.NODES[k].i&&r.seat===E.NODES[k].b),'every address hands a record with its own number and seat');
 ok(recs.every(r=>r&&['front','back','head','both','field'].indexOf(r.view)>=0&&['atlas','spine','figure','chart','filed','field'].indexOf(r.from)>=0),'the view and the source are each one of the named ones');
 ok(recs.every(r=>r&&(r.view==='field'?r.marks===0:r.marks>0)),'a body address has at least one mark and a field anchor none');
 ok(field.length===4,'the four field anchors read as field, got '+field.length);
 ok(E.addrPlace(9999)===null&&E.addrPlace(undefined)===null,'a number that is no address hands null');})();
g('2 · coverage: every somatic address is placed once');
say(I.somatic+' somatic addresses and '+I.anchors+' field anchors, read from NODES');
say('placed by an atlas centroid '+I.byKind.atlas+', by a vertebral level '+I.byKind.spine+', by a landmark of this figure '+I.byKind.figure+', from a reference chart '+I.byKind.chart
 +', by BMPROP '+I.byKind.proposed+', filed with no anatomy '+I.byKind.filed);
say((I.byKind.proposed+I.byKind.filed)+' addresses have no derived coordinate. '+I.byKind.proposed+' are placed by hand in BMPROP, ESTIMATED from standard anatomy (map.js calls them "the addresses nobody has measured") and not measured from an atlas or a chart, and '+I.byKind.filed+' is filed with no anatomy at all.');
say('so the '+I.byKind.proposed+' are held below to the outline, the mirror and to being placed once, and never to a measurement, because there is none. The filed one is held to research.js saying it names no structure.');
ok(O.coverage.length===0,'coverage: '+O.coverage.join('; '));
ok(I.byKind.atlas+I.byKind.spine+I.byKind.figure+I.byKind.chart+I.byKind.proposed+I.byKind.filed===I.somatic,
 'the ways of being placed add up to '+(I.byKind.atlas+I.byKind.spine+I.byKind.figure+I.byKind.chart+I.byKind.proposed+I.byKind.filed)+', and there are '+I.somatic+' somatic addresses');

g('3 · outline: every placed point is inside the body');
if(I.tight)say('tightest margin '+I.tight.m.toFixed(2)+' units from the edge, address '+I.tight.ids.join(',')+' ('+I.tight.row+'). A unit is '+D.CMUNIT.toFixed(2)+' cm on a '+D.STATURE+' cm person');
ok(O.outside.length===0,'outline: '+O.outside.join('; '));

g('4 · mirror: two points mirror, one point is named one sided');
say(I.pairedPlaces+' places carry two points ('+I.pairedAddresses+' addresses standing on a pair), '+I.midlineAddresses+' addresses on the midline, '
 +I.oneSidedAddresses+' on one side by anatomy: '+Object.keys(ONESIDE).map(k=>k+' '+ONESIDE[k]).join(', '));
say('widest atlas half difference: '+I.worstHalf[0].toFixed(2)+' across, '+I.worstHalf[1].toFixed(2)+' down, against the '+HALF+' unit this gate allows');
say('the table does not give an address a side, so "54 on each side" is a statement about the book and not something this table can be held to');
ok(O.mirror.length===0,'mirror: '+O.mirror.join('; '));

g('5 · identical: no two addresses on one point unless the table says they share');
if(I.nearest)say('closest two places in different rows: addresses '+I.nearest.a.join(',')+' and '+I.nearest.b.join(',')+', '+I.nearest.d.toFixed(2)+' units apart');
ok(O.identical.length===0,'identical points: '+O.identical.join('; '));

g('6 · names: a nerve name on every somatic address, or null where the owner ruled none exists, and the open ones counted');
say('research.js NOSTRUCT lists '+I.nostruct.length+' addresses that name no real structure: '+I.nostruct.join(', '));
say('nodes.js records a correction beside '+I.corrected.length+' of them: '+I.corrected.join(', '));
say(I.open.length+' still name no real structure, read as the first list less the second: '+I.open.join(', '));
say('corrected out of a retired name (OLDNAME) '+I.oldname.length+': '+I.oldname.join(', ')+'; out of an ambiguous one (AMBIG) '+I.ambig.length+': '+I.ambig.join(', '));
say('split off one nerve named on two addresses (DUP) '+I.dup.length+': '+I.dup.join(', ')+'; named for both bodies (ONEBODY) '+I.onebody.length+': '+I.onebody.join(', '));
ok(O.names.length===0,'names: '+O.names.join('; '));

g('6b · duplicates: a name moved off another address stays its own');
say('research.js DUP lists '+I.dup.length+': '+I.dup.join(', '));
ok(O.dup.length===0,'duplicates: '+O.dup.join('; '));

g('6c · seat plexus: Root, Sacral and Solar name a structure that stands at their own marker');
I.seatLines.forEach(l=>say(l));
ok(O.seats.length===0,'seat plexus: '+O.seats.join('; '));

g('7 · rulers: the spine and the head');
say('spine knots '+JSON.stringify(D.ANATSPINE)+', levels asked for '+(I.levels?I.levels[0]+' to '+I.levels[1]:'none'));
ok(O.ruler.length===0,'rulers: '+O.ruler.join('; '));

g('8 · chart rows: re-derived from the two reference charts');
say(I.chartRows+' ANAT rows stand on a chart, carrying '+I.chartAddresses+' addresses. Landmark round trip worst '+I.roundTrip+' units (measure.js\'s bound is '+ROUND_TRIP+')');
ok(O.chart.length===0,'chart rows: '+O.chart.join('; '));

g('8b · seat text: the pineal, the Crown and the Throat say what the anatomy says');
say('Crown: '+JSON.stringify((D.FLOWSEAT.find(s=>s.k==='crown')||{}).nv)+' at '+JSON.stringify((D.FLOWSEAT.find(s=>s.k==='crown')||{}).vt)
 +'; Throat: '+JSON.stringify((D.FLOWSEAT.find(s=>s.k==='throat')||{}).vt)+' at '+JSON.stringify((D.FLOWSEAT.find(s=>s.k==='throat')||{}).seat));
ok(O.seat.length===0,'seat text: '+O.seat.join('; '));

g('8c · the three places moved off their chart marks, 25 December');
const vRow=id=>D.ANAT.find(r=>Array.isArray(r.ids)&&r.ids.indexOf(id)>=0);
const moved=(d,id)=>{const r=d.ANAT.find(t=>Array.isArray(t.ids)&&t.ids.indexOf(id)>=0), k=d.ANAT.find(t=>Array.isArray(t.ids)&&t.ids.indexOf(38)>=0);
 if(!r||!r.v||r.v.length!==2)return false; const lv=r.v[0][0], off=Math.abs(r.v[0][1]);
 if(id===64)return lv>=1&&lv<=4&&off>=1;                 /* the cervical plexus, C1 to C4, beside the column */
 if(id===59)return lv>=12&&lv<=16&&off>=1.5;             /* the ganglia the greater splanchnic leaves, T5 to T9 */
 /* CHANGED 25 December: the kidney's row left its chart mark, so the distance to stay inside is its own offset */
 return lv>=20&&lv<=21&&off<=1.5&&!!(k&&k.v)&&off<Math.abs(k.v[0][1]);};  /* at the aorta, not out at the kidney */
[[64,'at C1 to C4'],[59,'at T5 to T9, beside the column'],[39,'at L1 to L2 by the aorta, not at the kidney']].forEach(t=>{
 say(t[0]+' '+JSON.stringify((vRow(t[0])||{}).v||(vRow(t[0])||{}).f));
 ok(moved(D,t[0]),'address '+t[0]+' stands '+t[1]);
 const bad=JSON.parse(JSON.stringify(D)); bad.ANAT.find(r=>r.ids&&r.ids.indexOf(t[0])>=0).v=[[11.5,-4],[11.5,4]];
 ok(!moved(bad,t[0]),'known bad: '+t[0]+' pushed out to the old kind of place is named');});

g('9 · one vertebra, one height: the two spine rulers');
say('same vertebra, two heights, figure units (a unit is '+D.CMUNIT.toFixed(2)+' cm). BMSPINE is what the pain lines enter the spine by, ANATSPINE what places addresses:');
I.rulerGaps.forEach(r=>say('  '+r.lv.padEnd(3)+' BMSPINE '+String(r.bm).padStart(5)+'   ANATSPINE '+String(r.anat).padStart(6)+'   apart '+r.gap));
/* CHANGED 25 December, owner ruling: "I just need all the node locations put in
   the right place". This was an expected red from the first day of the gate:
   ANATSPINE ran through four seat heights and put every address below the neck
   3 to 11 cm under its own vertebra. ANATSPINE is now the back figure's own
   labels, so the two must agree and a gap is a failure. */
ok(O.rulerGap.length===0,'ANATSPINE and BMSPINE give a different height for the same vertebra at '+O.rulerGap.length+' of '+D.BMSPINE.length+' levels: '+O.rulerGap.join('; '));

g('11 · moved on 24 December: 58 at the lung roots, 64 in the side of the neck, 84 on the back of the head');
ok(O.moved.length===0,'moved: '+O.moved.join('; '));

g('12 · neck: the Neck press box holds the neck\'s addresses and no other');
say('front '+I.neck.front.join(', ')+'; back '+I.neck.back.join(', '));
ok(O.neck.length===0,'neck: '+O.neck.join('; '));

g('13 · limb points: places only, no pattern, no charge');
say(I.limb+' limb points; where each location comes from: '+JSON.stringify(I.limbSrc));
ok(O.limb.length===0,'limb points: '+O.limb.slice(0,8).join('; '));

/* ============================================================
   10 · EVERY CHECK, HELD AGAINST A KNOWN BAD CASE.
   Each case damages a copy of the real tables one way, and the audit must name
   the address it damaged in the group that owns that check. A case is built
   from the real data, so it always has something to damage.
   ============================================================ */
g('10 · the known bad cases: each check must fail on a damaged copy and name the address');
const clone=()=>JSON.parse(JSON.stringify(D));
const firstOf=(arr,f)=>arr.findIndex(f);
/* BMPROP IS EMPTY SINCE 30 NOVEMBER, its last rows placed in ANAT, and five
   cases below were built on its rows. Built on nothing, a case would throw or
   name nothing, and a gate whose bad cases cannot be built has gone blind
   without saying so. So the mirror and outline cases are built on the first
   two pairs of spine rows in ANAT, which are drawn the same way, and the
   cases that need a BMPROP row put one back on the copy, so the path that
   reads BMPROP is still held while the table itself is empty. */
const vPair=firstOf(D.ANAT,r=>r.v&&r.v.length===2), vPair2=D.ANAT.findIndex((r,i)=>i>vPair&&r.v&&r.v.length===2);
const anV2=D.ANAT.findIndex((r,i)=>i>firstOf(D.ANAT,t=>t.v)&&r.v);
/* the case below drops a single point row from a table. It was BMPROP's one
   midline single, 40, until 40 moved into ANAT on 21 November and BMPROP kept
   no midline single, so it is now the first spine row in ANAT */
const anV=firstOf(D.ANAT,r=>r.v);
const anPairF=firstOf(D.ANAT,r=>r.f&&r.f.length===2), anPairH=firstOf(D.ANAT,r=>r.h&&r.h.length===2);
const anF1=firstOf(D.ANAT,r=>r.f&&r.f.length===1&&r.c);
const anRowF=firstOf(D.ANAT,r=>r.f&&r.c);
/* two addresses the research does not relate: one stood by a BMPROP row put
   back on the copy, onto the first point of an ANAT row it is not related to */
const relD=related(D); let unrelated=null;
D.ANAT.forEach((br,bi)=>D.ANAT.forEach((ar,ai)=>{
 if(unrelated||ai===bi||ar.at!==undefined||br.at!==undefined||!ar.ids.length)return;
 if(ar.ids.every(y=>!relD(br.ids[0],y)))unrelated={id:br.ids[0],ai};}));
const BAD=[
 ['an address moved outside the body','outside',d=>{d.ANAT[vPair].v[0]=[20,-45];},D.ANAT[vPair].ids],
 ['a proposed row put outside the body','outside',d=>{d.BMPROP.push({ids:[D.ANAT[anV].ids[0]],pts:[[5,5],[95,5]],s:'a proposed row'});},[D.ANAT[anV].ids[0]]],
 ['a mirror deleted (one half of a pair gone)','mirror',d=>{d.ANAT[vPair].v.splice(1,1);},D.ANAT[vPair].ids],
 ['a mirror that does not mirror (one half nudged)','mirror',d=>{d.ANAT[vPair2].v[1][1]+=0.7;},D.ANAT[vPair2].ids],
 ['a chart pair listed the wrong way round','mirror',d=>{d.ANAT[anPairF].f.reverse();},D.ANAT[anPairF].ids],
 ['both atlas halves on one side of the midline','mirror',d=>{d.ANAT[anPairH].h[1][0]=d.ANAT[anPairH].h[0][0];},D.ANAT[anPairH].ids],
 /* 47 was in BMPROP until 29 November and is a spine row in ANAT since */
 ['a one sided organ moved to the other side','mirror',d=>{const r=d.ANAT.find(t=>t.ids.indexOf(47)>=0);r.v[0][1]=-r.v[0][1];},[47]],
 ['an ambiguous name listed as corrected with no correction','names',d=>{d.fixed=d.fixed.filter(f=>f.i!==7);},[7]],
 ['an atlas address moved outside the body','outside',d=>{d.ANAT[anPairH].h[0]=[-4000,0];},D.ANAT[anPairH].ids],
 ['a chart address moved outside the body','outside',d=>{d.ANAT[anF1].f[0]=[5,5];},D.ANAT[anF1].ids],
 ['an address in no table','coverage',d=>{d.ANAT.splice(anV,1);},D.ANAT[anV].ids],
 ['a chart address dropped from ANAT, so in no table','coverage',d=>{d.ANAT.splice(anF1,1);},D.ANAT[anF1].ids],
 ['an address id duplicated in the node list','coverage',d=>{d.NODES.push(Object.assign({},d.NODES.find(t=>t.i===40)));},[40]],
 ['an address listed twice in one table','coverage',d=>{d.ANAT[anV2].ids.push(D.ANAT[anV].ids[0]);},[D.ANAT[anV].ids[0]]],
 ['an address in two tables','coverage',d=>{d.BMPROP.push({ids:[D.ANAT[anF1].ids[0]],pts:[[50,40]],s:'a proposed row'});},[D.ANAT[anF1].ids[0]]],
 ['a table placing an address that does not exist','coverage',d=>{d.ANAT[0].ids.push(999);},[999]],
 ['a row with two sources','shape',d=>{d.ANAT[anF1].h=[[0,0]];},D.ANAT[anF1].ids],
 ['two unrelated addresses on one point','identical',d=>{const p=places(d).pts.find(t=>t.row==='A'+unrelated.ai);d.BMPROP.push({ids:[unrelated.id],pts:[[p.x,p.y]],s:'a proposed row'});},[unrelated.id]],
 ['a nerve name nulled','names',d=>{d.NODES[4].n=null;},[D.NODES[4].i]],
 ['one name on two addresses research does not relate','names',d=>{d.NODES[0].n=d.NODES[1].n;},[D.NODES[0].i,D.NODES[1].i]],
 ['a corrected name changed','names',d=>{d.NODES.find(t=>t.i===16).n='Spinal Cord Base';},[16]],
 ['a correction with no record of it','names',d=>{d.fixed=d.fixed.filter(f=>f.i!==56);},[56]],
 /* 11 December */
 ['a nerve split off a duplicate named twice again','names',d=>{d.NODES.find(t=>t.i===20).n=d.NODES.find(t=>t.i===10).n;},[10,20]],
 ['a one body correction with no record of it','names',d=>{d.fixed=d.fixed.filter(f=>f.i!==25);},[25]],
 ['the Root seat back on the lumbar plexus','seats',d=>{d.FLOWSEAT.find(t=>t.k==='root').nv='Lumbar plexus';},[1]],
 ['a seat naming a structure none of its addresses holds','seats',d=>{d.FLOWSEAT.find(t=>t.k==='sacral').nv='Hypogastric plexus';},[]],
 ['the filed with none address no longer called a non structure','coverage',d=>{d.R.NOSTRUCT=d.R.NOSTRUCT.filter(r=>r.i!==D.ANAT.find(t=>t.at!==undefined).ids[0]);},D.ANAT.find(t=>t.at!==undefined).ids],
 ['a spine ruler that does not rise','ruler',d=>{d.ANATSPINE[1][1]=d.ANATSPINE[0][1];},[]],
 /* above C1 since the ruler took its neck knots, 21 November: C3 is measured now */
 ['an address above the ruler asking it to extrapolate','ruler',d=>{d.ANAT.push({s:'a skull row',ids:[D.NODES[0].i],v:[[0.5,0]]});},[D.NODES[0].i]],
 ['a head ruler that left the research','ruler',d=>{d.ANATHEAD.topZ+=1;},[]],
 ['a spine ruler back on the seat heights','rulerGap',d=>{d.ANATSPINE[2]=[11.5,30.51];},[]],
 ['a chart row moved half a unit','chart',d=>{d.ANAT[anRowF].f[0][0]+=0.5;},D.ANAT[anRowF].ids],
 /* 11 December: the duplicates and the seat text */
 ['a duplicate name put back (51 named the vagus nerve again)','dup',d=>{d.NODES.find(t=>t.i===51).n=d.NODES.find(t=>t.i===65).n;},[51]],
 ['a DUP name shared with a third address','dup',d=>{d.NODES.find(t=>t.i===1).n=d.NODES.find(t=>t.i===73).n;},[73]],
 ['a DUP rename with no correction recorded','names',d=>{d.fixed=d.fixed.filter(f=>f.i!==55);},[55]],
 ['the Crown claiming the pineal again','seat',d=>{d.FLOWSEAT.find(s=>s.k==='crown').vt='pineal, cortical';},[80]],
 /* 12 December: null is allowed only on a NOSTRUCT row the owner ruled, so
    a null on a real structure, or on a NOSTRUCT row with no ruling, is named */
 ['a null nerve on an address research says is real','names',d=>{d.NODES.find(t=>t.i===1).n=null;},[1]],
 ['a null nerve on a non structure nobody ruled','names',d=>{d.R.NOSTRUCT.find(r=>r.i===99).ruled=undefined;},[99]],
 ['a name typed back onto a ruled null','names',d=>{d.NODES.find(t=>t.i===108).n='Ascension Column';},[108]],
 ['the Crown called a plexus again','seat',d=>{d.FLOWSEAT.find(s=>s.k==='crown').nv='Cranial plexus';},[]],
 ['the Crown text claiming a meeting of nerves again','seat',d=>{d.APC.find(c=>c.b==='Crown').d+=' It is a meeting point of nerves.';},[]],
 ['the Throat spotted at the suprasternal notch again','seat',d=>{d.FLOWSEAT.find(s=>s.k==='throat').seat='the suprasternal notch';},[]],
 ['the Throat level moved off its own plexus','seat',d=>{d.FLOWSEAT.find(s=>s.k==='throat').vt='C4 to C7';},[68]],
 /* 24 December: the three moved, the neck box and the limb points */
 ['the pulmonary plexus back at the collarbone','moved',d=>{d.ANAT.find(t=>t.ids.indexOf(58)>=0).ids=[61];d.ANAT.push({s:'x',ids:[58],v:[[8,-2.3],[8,2.3]]});},[58]],
 ['the cervical plexus back below C7','moved',d=>{d.ANAT.find(t=>t.ids.indexOf(64)>=0).v.forEach(p=>{p[0]=8;});},[64]],
 ['the occipital nerve back on the front','moved',d=>{d.VIEW[84]='head';},[84]],
 ['the Neck box back where it was','neck',d=>{d.BMREG.front.find(r=>r[0]==='Neck')[1]=[45.5,15.6,54.5,19.4];},[64,68,70,73]],
 ['the Neck box out into the chest and shoulder','neck',d=>{d.BMREG.front.find(r=>r[0]==='Neck')[1]=[40,12,60,23];},[60,74]]];
/* limb damage names no address, so each is its own list: the finding must say the words */
const BADLIMB=[
 ['a limb point dropped',d=>{d.LIMB.pop();},/there are (\d+) limb points and there are (?!\1\b)\d+/],
 ['a limb point off the body',d=>{d.LIMB[0].x=10;},/outside the body/],
 ['a thigh point below the knee',d=>{d.LIMB.find(q=>q.limb==='leg'&&q.nm==='Urvi').y=85;},/not in its part/],
 ['a left that does not mirror',d=>{d.LIMB.find(q=>q.side==='l').x+=0.5;},/does not mirror/],
 ['a limb point given a charge',d=>{d.LIMB[3].sq=4;},/carries sq/],
 ['seatRows reading the table',d=>{d.SEATSBARE='';},/seatRows/]];
/* The addresses a finding names are the numbers that follow the word address,
   addresses or ids, so a coordinate such as 7.80 in a message can never stand
   in for address 7 or 8. */
function namedIds(m){const set=new Set(), rx=/(?:address(?:es)?|ids)\s+(\d+(?:(?:,|\s+and\s+)\d+)*)/g; let x;
 while((x=rx.exec(m)))x[1].match(/\d+/g).forEach(v=>set.add(+v));
 return set;}
let caseN=0;
BAD.forEach(([name,group,mut,ids])=>{
 const d=clone(); let res;
 try{mut(d);res=audit(d).out[group];}catch(e){res=null;console.log('  FAIL  the known bad case "'+name+'" threw: '+e.message);}
 const named=res&&res.length>0&&ids.every(id=>res.some(m=>namedIds(m).has(id)));
 ok(named,'the known bad case "'+name+'" was not named in '+group+'. Found: '+JSON.stringify(res)+' wanted ids '+JSON.stringify(ids));
 if(process.env.ANATOMY_VERBOSE)say('  '+(named?'named':'MISSED')+'  '+name+'  ->  '+group+': '+(res&&res[0]));
 caseN++;});
BADLIMB.forEach(([name,mut,rx])=>{
 const d=clone(); let res=null;
 try{if(d.LIMB.length){mut(d);res=audit(d).out.limb;}}catch(e){console.log('  FAIL  the known bad case "'+name+'" threw: '+e.message);}
 ok(res&&res.some(m=>rx.test(m)),'the known bad case "'+name+'" was not named. Found: '+JSON.stringify(res&&res.slice(0,3)));});
ok(BAD.length>=1&&caseN===BAD.length,'every known bad case ran');
/* and the cases above are built on a copy, so the copy must give the very
   findings the real tables give, or a case proves nothing about them. The
   known good case, a gate that fails on everything is not one that works, is
   groups 1 to 8 above: on the real tree every one of them is clean. */
ok(JSON.stringify(audit(clone()).out)===JSON.stringify(O),'an untouched copy of the tables must give the same findings as the tables themselves');

console.log('\n===== '+P+' passed, '+F+' failed, '+XF+' expected red =====');
process.exit(F?1:0);
