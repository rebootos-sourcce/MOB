/* THE ROWS MOVED ON 27 DECEMBER, each held to the landmark it was moved onto.
   node tests/movedplaces.js (after ./atuned_src/BUILD-engine.sh). Node only.
   nodeplaces.js holds every mark to a band; this holds each moved row to the
   one bone, level or neighbour its new place is measured from. The figure's
   trunk is long for a real body, so a place is set against the level beside it
   and never by centimeters down from the top. The body is not redrawn. */
'use strict';
const fs=require('fs'), path=require('path'), vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const ctx={module:{exports:{}}}; vm.createContext(ctx);
const E=vm.runInContext(fs.readFileSync(path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js')),'utf8')
 +'\n;({ANAT:ANAT,ANATHEAD:ANATHEAD,anatSpineY:anatSpineY,limbPoints:limbPoints,limbLandmarks:limbLandmarks})',ctx);
const H=E.ANATHEAD, mm=(H.topZ-H.earZ)/(H.year-H.ytop), L=E.limbLandmarks(), lv=E.anatSpineY;
const CM=(L.sole-H.ytop)/175;               /* figure units in a centimeter on a 175 cm body */
const COLLAR=21.6, BROW=H.ytop+(H.topZ+19.4)/mm;
function places(anat){const at={};
 anat.forEach(r=>{const p=r.h?r.h.map(q=>[50-q[0]/mm,H.ytop+(H.topZ-q[1])/mm]):r.v?r.v.map(q=>[50+q[1],lv(q[0])]):r.u||r.f;
  if(p)r.ids.forEach(i=>{at[i]=(at[i]||[]).concat(p);});});
 return at;}
const off=p=>Math.abs(p[0]-50);
const pair=p=>p.length===2&&Math.abs(p[0][0]+p[1][0]-100)<0.6&&off(p[0])>0.3;
const within=(v,a,b)=>v>=a-0.01&&v<=b+0.01;
/* [ids, landmark, test of one address's points, given all places] */
const HOLD=[
 [[79],'the chiasm on the midline at the brow',p=>p.length===1&&off(p[0])<0.1&&Math.abs(p[0][1]-BROW)<0.1],
 [[76,77],'the eye nerves, a pair between the brow and the eyes, behind them',p=>pair(p)&&p.every(q=>within(q[1],BROW+0.2,BROW+1.2))],
 [[78,81],'the pons nerves, a pair under the brow line',p=>pair(p)&&p.every(q=>within(q[1],BROW+0.8,BROW+1.8))],
 [[84],'2.3 cm out and 1.6 cm under the inion',p=>pair(p)&&p.every(q=>within(q[1]-(H.ytop+(H.topZ+23.1)/mm),1.2*CM,2.2*CM)&&within(off(q),1.9*CM,2.7*CM))],
 [[98],'the amygdala, one each side',p=>pair(p)&&p.every(q=>within(off(q),2*CM,3*CM))],
 [[73],'a pair at C1',p=>pair(p)&&p.every(q=>Math.abs(q[1]-lv(1))<0.1)],
 [[69],'2 to 9 cm over the collarbone',p=>pair(p)&&p.every(q=>within((COLLAR-q[1])/CM,2,9))],
 [[74],'at the middle of the collarbone',p=>pair(p)&&p.every(q=>Math.abs(q[1]-COLLAR)<0.5)],
 [[60],'3 cm under the collarbone, about 8 cm out',p=>pair(p)&&p.every(q=>within((q[1]-COLLAR)/CM,1.5,4)&&within(off(q)/CM,6,10))],
 [[71],'between the hyoid, C3, and the thyroid cartilage, C5',p=>pair(p)&&p.every(q=>within(q[1],lv(3),lv(5)))],
 [[62],'on the cardiac plexus it ends in',(p,a)=>p.length===1&&off(p[0])<0.1&&Math.abs(p[0][1]-a[49][0][1])<0.1],
 [[51],'on the food pipe, a little left',p=>p.length===1&&within(p[0][0]-50,0.1,0.5)],
 [[41],'4.5 to 6 cm left, out to the spleen',p=>p.length===1&&p[0][0]>50&&within(off(p[0])/CM,4,6.5)],
 [[47],'between the food pipe opening, T10, and the liver hilum',p=>p.length===1&&p[0][0]<50&&within(p[0][1],lv(17),lv(20))],
 [[43,45],'over the kidney, toward the spine',(p,a)=>pair(p)&&p.every(q=>off(q)<off(a[38][0])&&q[1]<a[38][0][1])],
 [[4,13],'at the sacral foramina, about 2.3 cm out',p=>pair(p)&&p.every(q=>within(off(q)/CM,1.8,2.8))],
 [[28],'on the wing of the sacrum, L5 to S1',p=>pair(p)&&p.every(q=>within(q[1],lv(23),lv(25)))],
 [[3,26,29,5,24,21,30,25],'a pair beside the rectum, over the pubic bone',p=>pair(p)&&p.every(q=>within(q[1],lv(25),50.6))],
 [[2,11,19,12],'a pair in the floor of the pelvis',p=>pair(p)&&p.every(q=>within(q[1],50.5,L.crotch-1))],
 [[32],'beside the midline, one mark',p=>p.length===1&&off(p[0])<0.1],
];
function audit(anat){const at=places(anat), bad=[];let n=0;
 HOLD.forEach(([ids,why,t])=>ids.forEach(i=>{n++; if(!at[i]||!t(at[i],at))bad.push('address '+i+': not '+why+', at '+JSON.stringify((at[i]||[]).map(q=>q.map(v=>+v.toFixed(2)))));}));
 return {n,bad};}
let P=0,F=0; const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const real=audit(E.ANAT); real.bad.forEach(m=>ok(false,m)); P+=real.n-real.bad.length;
/* the limb points */
const LP=E.limbPoints(), pts=nm=>LP.filter(q=>q.nm===nm&&q.limb===(nm==='Axillary'?'arm':'leg'));
ok(pts('Gulpha').length===2&&pts('Gulpha').every(q=>Math.abs((L.sole-q.y)/CM-7.3)<0.4),'the ankle point is 7.3 cm over the sole, at the ankle bone');
ok(pts('Kurchashira').every(q=>q.y>L.ankle&&q.y<L.ankle+2),'the point below the ankle is just under it');
ok(pts('Axillary').length===2&&pts('Axillary').every(q=>within((q.y-L.shoulder)/CM,4,8)&&q.face==='back'),'the shoulder point is 5 to 7 cm under the shoulder tip, on the back figure');
/* each group of checks must fail on a damaged copy */
HOLD.forEach(([ids,why])=>{const d=JSON.parse(JSON.stringify(E.ANAT));
 d.forEach(r=>{if(r.ids.indexOf(ids[0])>=0)for(const k of ['h','v','u','f'])if(r[k]){r[k]=k==='h'?[[60,-200]]:k==='v'?[[12,9]]:[[59,40]];if(k==='f')delete r.c;}});
 ok(audit(d).bad.some(m=>m.startsWith('address '+ids[0]+':')),'known bad: '+why+' is not caught when the row is moved away');});
console.log('===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
