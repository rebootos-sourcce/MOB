/* ============================================================
   THE NERVE PATH GATE. NERVEPATH and NERVEGAP (engine/data/nervepath.js),
   held by a test.

   A path is drawn on the Body map through the places ANAT gives its
   addresses and through vertebral levels the atlas prints, as a curve. What
   could go wrong without anyone seeing it until the picture: a path that is
   two points (a straight line, which the anatomy skill rules wrong), a
   waypoint that is not a placed address so the path silently stops being
   drawn, a curve that swings outside the body between two guides, a span of
   zero length where two waypoints landed on one place, a path with no
   citation, and a gap listed as a gap while a path draws it anyway.

   Node only, no browser. Run from the repo root after BUILD-engine.sh:
       node tests/nervepath.js
   ENGINE overrides the engine path. Every count printed is read off the run.

   EVERY CHECK IS HELD AGAINST A KNOWN BAD CASE on every run (the last
   group): each is fed a damaged path and must name it.
   ============================================================ */
'use strict';
const fs=require('fs'), path=require('path'), vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const ENGINE=path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js'));
const DER=require(path.join(ROOT,'proto','anatomy-ref','derive.js'));

let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const say=m=>console.log('  '+m);

/* ---------- reading the engine, the way tests/anatomy.js does ---------- */
const text=fs.readFileSync(ENGINE,'utf8');
const ctx={module:{exports:{}}}; vm.createContext(ctx);
const E=vm.runInContext(text+'\n;({ANAT:ANAT,ANATHEAD:ANATHEAD,ANATSPINE:ANATSPINE,BODYPATH:BODYPATH,PMS:PMS,PMTX:PMTX,'
 +'PMTY:PMTY,NODES:NODES,NERVEPATH:NERVEPATH,NERVEGAP:NERVEGAP,nervePathPts:nervePathPts,'
 +'nervePathSides:nervePathSides,nervePathBez:nervePathBez,anatSpineY:anatSpineY})',ctx,{filename:path.basename(ENGINE)});

/* the places, the arithmetic bmPlaces (ui/map.js) uses, keyed by address */
const H=E.ANATHEAD, mm=(H.topZ-H.earZ)/(H.year-H.ytop), AT={};
E.ANAT.forEach(r=>{let pts=null;
 if(r.h)pts=r.h.map(p=>[50-p[0]/mm,H.ytop+(H.topZ-p[1])/mm]);
 else if(r.v)pts=r.v.map(p=>[50+p[1],E.anatSpineY(p[0])]);
 else if(r.u||r.f)pts=(r.u||r.f).map(p=>[p[0],p[1]]);
 if(pts)r.ids.forEach(id=>{(AT[id]=AT[id]||[]).push(...pts);});});
const at=id=>AT[id]||[];
const somatic=new Set(E.NODES.filter(n=>n.i>=1&&n.i<=108).map(n=>n.i));
const us=DER.ourFigure({BODYPATH:E.BODYPATH,PMS:E.PMS,PMTX:E.PMTX,PMTY:E.PMTY,V:H.ytop,E:H.year});
const inBody=DER.inBodyOf(us);

/* sample a cubic Bezier span, for the outline check between guides */
function samples(p0,b,n){const o=[];
 for(let k=0;k<=n;k++){const t=k/n,u=1-t;
  o.push([u*u*u*p0.x+3*u*u*t*b[0]+3*u*t*t*b[2]+t*t*t*b[4],u*u*u*p0.y+3*u*u*t*b[1]+3*u*t*t*b[3]+t*t*t*b[5]]);}
 return o;}
const MINSPAN=0.05;   /* a twentieth of a unit, about a millimetre on this figure: two waypoints closer are one place */

/* ---------- the audit, a function so the known bad cases can run it ---------- */
function audit(paths,gaps){
 const out=[], drawn=[];
 paths.forEach((np,pi)=>{const tag='path '+pi+' ('+(np&&np.nm)+')';
  if(!np||typeof np.nm!=='string'||!np.nm.trim()){out.push(tag+' has no name');return;}
  if(['auto','som','cns'].indexOf(np.k)<0)out.push(tag+' has class "'+np.k+'", not one of the figure\'s auto, som, cns');
  if(typeof np.src!=='string'||!/p\.\d+/.test(np.src))out.push(tag+' cites no printed page');
  if(!Array.isArray(np.w)||np.w.length<3){out.push(tag+' has '+(np.w?np.w.length:0)+' waypoints; two is a straight line');return;}
  np.w.forEach(q=>{const id=typeof q==='number'?q:(q&&(q.id!=null?q.id:q.at));
   if(!somatic.has(id)||id===108)out.push(tag+' names '+JSON.stringify(q)+', which is not a somatic address');
   else if(!at(id).length)out.push(tag+' names address '+id+', which has no placed point');
   if(typeof q==='object'&&q&&q.lv!=null&&!(q.lv>=E.ANATSPINE[0][0]&&q.lv<=E.ANATSPINE[E.ANATSPINE.length-1][0]))
    out.push(tag+' guide level '+q.lv+' is off the ends of ANATSPINE, an extrapolation and not a level');});
  if(out.some(m=>m.indexOf(tag)===0))return;
  const sides=E.nervePathSides(np,at);
  if(!sides.length){out.push(tag+' resolves on neither side, so nothing would draw');return;}
  sides.forEach(sd=>{
   for(let i=1;i<sd.pts.length;i++)if(Math.hypot(sd.pts[i].x-sd.pts[i-1].x,sd.pts[i].y-sd.pts[i-1].y)<MINSPAN)
    out.push(tag+' side '+sd.s+' has a span of no length, '+sd.pts[i-1].id+' to '+sd.pts[i].id);
   const bez=E.nervePathBez(sd.pts);
   if(bez.length!==sd.pts.length-1)out.push(tag+' side '+sd.s+' has '+bez.length+' spans for '+sd.pts.length+' points');
   bez.forEach((b,i)=>{const end=sd.pts[i+1];
    if(Math.abs(b[4]-end.x)>1e-9||Math.abs(b[5]-end.y)>1e-9)out.push(tag+' side '+sd.s+' span '+i+' does not end on its waypoint');
    samples(sd.pts[i],b,24).forEach(s=>{if(!inBody(s[0],s[1]))
     out.push(tag+' side '+sd.s+' leaves the body at ('+s[0].toFixed(2)+', '+s[1].toFixed(2)+') between '+sd.pts[i].id+' and '+end.id);});});
   drawn.push({np,sd});});});
 /* a gap is a gap: nothing drawn joins its two addresses directly */
 gaps.forEach((gp,gi)=>{const tag='gap '+gi+' ('+(gp&&gp.nm)+')';
  if(!gp||!Array.isArray(gp.ids)||gp.ids.length<2){out.push(tag+' names fewer than two addresses');return;}
  if(typeof gp.why!=='string'||!gp.why.trim())out.push(tag+' does not say why it is not drawn');
  if(gp.ids.length===2)drawn.forEach(d=>{const ids=d.sd.pts.map(p=>p.id);
   for(let i=1;i<ids.length;i++)if((ids[i-1]===gp.ids[0]&&ids[i]===gp.ids[1])||(ids[i-1]===gp.ids[1]&&ids[i]===gp.ids[0]))
    out.push(tag+' is listed as not drawn, and '+d.np.nm+' draws it');});
  /* the one point row: every address in it shares a placed point with another */
  if(gp.ids.length>2)gp.ids.forEach(id=>{const mine=at(id).map(p=>p.join(','));
   if(!gp.ids.some(o=>o!==id&&at(o).some(p=>mine.indexOf(p.join(','))>=0)))
    out.push(tag+' lists '+id+' as sharing one point, and no other address in it stands there');});});
 return {out,drawn};}

/* ---------- 1. the real tables ---------- */
g('1  the tables as built');
const R=audit(E.NERVEPATH,E.NERVEGAP);
R.out.forEach(m=>ok(false,m));
ok(R.out.length===0,'the audit is clean');
const joined=new Set(); R.drawn.forEach(d=>d.sd.pts.forEach(p=>joined.add(p.id)));
say(E.NERVEPATH.length+' paths, '+R.drawn.length+' drawn curves once each side is counted, '+joined.size+' addresses on a path');
say(E.NERVEGAP.length+' gap rows, each a real relationship left undrawn and why');
E.NERVEPATH.forEach(np=>say('drawn  '+np.nm+': '+np.w.map(q=>typeof q==='number'?q:(q.lv!=null?'L'+q.lv+'@'+q.at:q.id)+(q.s?q.s:'')).join(' > ')));
E.NERVEGAP.forEach(gp=>say('gap    '+gp.nm+': '+gp.ids.join(', ')));

/* ---------- 2. sides, as the anatomy says ---------- */
g('2  sides');
const sidesOf=nm=>R.drawn.filter(d=>d.np.nm===nm).map(d=>d.sd.s).sort().join('');
/* a paired nerve draws on both sides; one ending at the liver (47, the
   person's right) or the spleen (41, the left) draws once, on its side */
ok(sidesOf('Vagus nerve')==='lr','the vagus draws on both sides, got "'+sidesOf('Vagus nerve')+'"');
ok(sidesOf('Anterior vagal trunk, to the liver')==='r','the anterior trunk ends at the liver, the person\'s right, got "'+sidesOf('Anterior vagal trunk, to the liver')+'"');
ok(sidesOf('Splenic plexus, along the splenic artery')==='l','the splenic plexus ends at the spleen, the person\'s left, got "'+sidesOf('Splenic plexus, along the splenic artery')+'"');
ok(sidesOf('Spinal cord to the cauda equina')==='r'||sidesOf('Spinal cord to the cauda equina')==='l','a path wholly on the midline draws once');
/* a forced side is honoured: the hiatus is on the left whatever side the path is */
const ant=R.drawn.find(d=>d.np.nm==='Anterior vagal trunk, to the liver');
ok(ant&&ant.sd.pts[1].x>50,'the anterior trunk passes the hiatus left of the midline, x '+(ant&&ant.sd.pts[1].x.toFixed(2)));
ok(ant&&Math.abs(ant.sd.pts[1].y-E.anatSpineY(17))<1e-9,'and at T10 on the spine ruler');

/* ---------- the courses read off the plates, 25 December ---------- */
g('2b courses off the plates');
const curves=nm=>R.drawn.filter(d=>d.np.nm===nm);
const offAt=(sd,lv)=>{const p=sd.pts.find(q=>Math.abs(q.y-E.anatSpineY(lv))<1e-9);return p?Math.abs(p.x-50):null;};
const offOf=(id)=>Math.max(...at(id).map(p=>Math.abs(p[0]-50)));
/* both sides carry the guide at this level, at the distance `id` stands from the midline */
const keeps=(nm,lv,id)=>{const c=curves(nm);return c.length===2&&c.every(d=>{const o=offAt(d.sd,lv);return o!==null&&Math.abs(o-offOf(id))<1e-9;});};
/* a guide lights the address it takes its distance from, so it may only name one the path already joins */
const own=nm=>{const np=E.NERVEPATH.find(p=>p.nm===nm), ids=np.w.filter(q=>typeof q==='number');
 return np.w.every(q=>typeof q==='number'||q.lv==null||ids.indexOf(q.at)>=0);};
const cites=(nm,pg)=>E.NERVEPATH.find(p=>p.nm===nm).src.indexOf(pg)>=0;
ok(keeps('Vagus nerve',8,65)&&own('Vagus nerve'),'the vagus keeps its neck distance to the thoracic inlet, T1, on both sides');
ok(cites('Vagus nerve','p.276'),'the vagus cites the plate that shows it at the subclavian artery, p.276');
ok(keeps('Sympathetic trunk',8,72)&&own('Sympathetic trunk'),'the sympathetic trunk is beside the column at the stellate ganglion, T1, not drawn in toward the midline');
ok(keeps('Sympathetic trunk',19,72),'and still beside it at T12, where it passes the diaphragm');
ok(cites('Sympathetic trunk','p.185'),'the trunk cites the stellate ganglion plate, p.185');
const PUD='Pudendal nerve, from the sacral plexus';
ok(keeps(PUD,30,17)&&own(PUD),'the pudendal nerve is out beside the coccyx, round the sacrospinous ligament, on both sides');
ok(curves(PUD).length===2&&curves(PUD).every(d=>{const i=d.sd.pts.findIndex(q=>Math.abs(q.y-E.anatSpineY(30))<1e-9);
 return i>0&&i<d.sd.pts.length-1&&Math.abs(d.sd.pts[i].x-50)>Math.abs(d.sd.pts[i-1].x-50)&&Math.abs(d.sd.pts[i].x-50)>Math.abs(d.sd.pts[i+1].x-50);}),
 'and it bows out there, wider than the point before and the point after');
ok(cites(PUD,'p.482'),'the pudendal cites the foramina plate, p.482');

/* the three places moved, and what that let draw */
const first=(nm)=>curves(nm).map(d=>d.sd.pts[0]);
const between=(p,a,b)=>p.y>=E.anatSpineY(a)-1e-9&&p.y<=E.anatSpineY(b)+1e-9;
ok(keeps('Phrenic nerve, cervical plexus to the pericardium',8,64)&&own('Phrenic nerve, cervical plexus to the pericardium')
 &&first('Phrenic nerve, cervical plexus to the pericardium').every(p=>between(p,1,4)),'the phrenic nerve draws on both sides from the cervical plexus, C1 to C4, past the first rib');
ok(first('Greater splanchnic nerve, to the celiac plexus').length===2&&first('Greater splanchnic nerve, to the celiac plexus').every(p=>between(p,12,16)),'the greater splanchnic starts between T5 and T9');
ok(curves('Lesser splanchnic nerve, to the aorticorenal ganglion').length===2&&curves('Lesser splanchnic nerve, to the aorticorenal ganglion').every(d=>d.sd.pts.some(p=>p.id===59&&between(p,17,18))),'the lesser splanchnic leaves the trunk between T10 and T11');
ok(curves('Sympathetic trunk').length===2&&curves('Sympathetic trunk').every(d=>d.sd.pts.filter(p=>between(p,8,19)).every(p=>Math.abs(p.x-50)>=offOf(72)-1e-9)),'no point of the trunk in the chest is drawn in toward the midline');
ok(curves('Renal plexus, along the renal artery').length===2&&curves('Renal plexus, along the renal artery').every(d=>d.sd.pts.length===3&&Math.abs(d.sd.pts[1].x-50)<Math.abs(d.sd.pts[2].x-50)),'the renal plexus runs out from the aorta to the kidney on both sides');
const TA=curves('Thoracic aortic plexus, through the diaphragm');
ok(TA.length===1&&TA[0].sd.pts.some(p=>Math.abs(p.y-E.anatSpineY(19))<1e-9&&p.x>50),'the thoracic aortic plexus passes the diaphragm at T12, left of the midline');

/* ---------- 3. known bad cases: each check must name what was damaged ---------- */
g('3  known bad cases');
const clone=o=>JSON.parse(JSON.stringify(o));
const bad=(label,mut,want)=>{const ps=clone(E.NERVEPATH), gs=clone(E.NERVEGAP);mut(ps,gs);
 const r=audit(ps,gs);ok(r.out.some(m=>m.indexOf(want)>=0),label+': expected a finding containing "'+want+'", got '+JSON.stringify(r.out.slice(0,3)));};
bad('a straight line',ps=>{ps[0].w=[65,51];},'two is a straight line');
bad('an unplaced address',ps=>{ps[0].w=[65,108,51];},'not a somatic address');
bad('a field anchor',ps=>{ps[0].w=[65,110,51];},'not a somatic address');
bad('no citation',ps=>{ps[0].src='standard anatomy';},'cites no printed page');
bad('a span of no length',ps=>{ps[0].w=[65,66,51];},'a span of no length');
bad('a guide off the ruler',ps=>{ps[0].w=[65,{lv:40,at:51},51];},'off the ends of ANATSPINE');
bad('a curve out of the body',ps=>{ps[0].w=[102,75,51];},'leaves the body');
bad('a gap drawn anyway',(ps,gs)=>{gs.push({nm:'test',ids:[65,61],why:'test'});},'draws it');
bad('a one point row that is not',(ps,gs)=>{gs[gs.length-1].ids.push(51);},'no other address in it stands there');
bad('an unknown class',ps=>{ps[0].k='nerve';},'not one of the figure');

console.log('\n'+P+' passed, '+F+' failed');
process.exit(F?1:0);
