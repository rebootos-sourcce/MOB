/* ============================================================
   THE EMBODY PAGES, RE-SKINNED. node tests/embodyskin.js

   21 December night list, owner priority 5 ("every major module re-skinned and
   looks fantastic"). An audit at 1920 on Sofia found Summary, Intake, Analytics
   and Achievements still in the old pale-blue style with the old Insight plate,
   the Summary rail headed "Root Energetics" and running off the bottom, and the
   Analytics treemap in beige and khaki tiles. These pages have no comp: they are
   judged against the approved Field and Body.

   WHAT IT HOLDS, for each of the four pages at 1920 x 1080 and 1440 x 900, on Sofia:
     BEIGE   no visible element has a beige, khaki or cream background (hue 30 to
             60, saturation over 15%, lightness over 70%). Snow has no cream.
     STAGE   the stage is the Field's dark plate, #21272A; the Summary's is white (26 December).
     PLATE   the Insight plate is the shared one: the same box as the Field's
             (width, height, radius, ground), headed by the Insight word. SeaQ is
             on each page once: on the plate, and on the Summary on the stage. No Hz
             pill on these four (no pick names a register there; tests/insightrail.js). What the plate reads is not held here: no
             new reading was added to these four pages.
     RAIL    no rail scrolls: scrollHeight is not over clientHeight, on the left
             rail where the page has one and on the Insight rail.
     HEAD    the Summary rail is headed "Energetics", never "Root Energetics".
     CLEAN   no page error and no console error.
   Proved red on trunk before the change: see tests/floors.json, embodyskin.
   ============================================================ */
'use strict';
const path=require('path');

const PAGES=[['Summary','SUMMARY'],['Intake','QUESTIONS'],['Analytics','ANALYTICS'],['Achievements','ACHIEVE']];
const SIZES=[[1920,1080],[1440,900]];

/* read in the page: the colour of every visible element's background, normalised through a canvas so that
   rgb(), color(srgb) and oklab() all come back as plain sRGB */
function pageProbe(){
 const cv=document.createElement('canvas'); cv.width=cv.height=1;
 const cx=cv.getContext('2d',{willReadFrequently:true});
 const rgba=c=>{cx.clearRect(0,0,1,1); cx.fillStyle='#000'; cx.fillStyle=c; cx.fillRect(0,0,1,1);
  const d=cx.getImageData(0,0,1,1).data; return [d[0],d[1],d[2],d[3]/255];};
 const hsl=(r,g,b)=>{r/=255;g/=255;b/=255; const mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2; let h=0,s=0;
  if(mx!==mn){const d=mx-mn; s=l>.5?d/(2-mx-mn):d/(mx+mn);
   h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4); h*=60;}
  return {h,s,l};};
 const bad=[];
 /* the colour a person sees: the element's own background at its own alpha and every opacity above it, laid over what is
    under it. The treemap's tiles are a seat colour at 20 to 70% opacity, so the raw background is never the colour drawn. */
 const seen=e=>{
  const chain=[]; for(let x=e;x&&x!==document.documentElement;x=x.parentElement)chain.unshift(x);
  let out=[255,255,255];
  chain.forEach(x=>{const cs=getComputedStyle(x), c=rgba(cs.backgroundColor||'transparent'); if(c[3]<=0)return;
   const a=c[3]*(x===e?chain.reduce((m,y)=>m*(parseFloat(getComputedStyle(y).opacity)||0),1):parseFloat(cs.opacity)||0);
   out=[0,1,2].map(i=>out[i]*(1-a)+c[i]*a);});
  return out;};
 document.querySelectorAll('body *').forEach(e=>{
  const r=e.getBoundingClientRect(); if(r.width<2||r.height<2)return;
  const cs=getComputedStyle(e); if(cs.visibility==='hidden'||cs.display==='none')return;
  const bg=cs.backgroundColor; if(!bg||bg==='transparent')return;
  const c=rgba(bg); if(c[3]<0.05)return;
  const v=seen(e), x=hsl(v[0],v[1],v[2]);
  if(x.h>=30&&x.h<=60&&x.s>0.15&&x.l>0.70)
   bad.push((e.id?'#'+e.id:e.tagName.toLowerCase())+'.'+String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).slice(0,40)+' '+bg+' seen '+v.map(Math.round));});
 const box=id=>{const e=document.getElementById(id); if(!e)return null; const r=e.getBoundingClientRect(), cs=getComputedStyle(e);
  return {w:Math.round(r.width),h:Math.round(r.height),rad:cs.borderRadius,bg:cs.backgroundColor,sh:e.scrollHeight,ch:e.clientHeight,shown:r.width>0&&r.height>0};};
 const vis=e=>{if(!e)return false; const r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden';};
 const hd=document.querySelector('#rpanel>.lsec[data-sec=you]>.lsec-hd>span');
 const pill=document.getElementById('insharm'), seaq=document.getElementById('sumhello');
 const st=document.getElementById('stage');
 const lp=document.getElementById('lpanel'), lpShown=lp&&lp.getBoundingClientRect().width>0&&getComputedStyle(lp).display!=='none';
 return {bad:bad.slice(0,4), nbad:bad.length, stageSeaq:vis(document.getElementById('sumtalkb')),
  stage:st?getComputedStyle(st).backgroundColor:null,
  rpanel:box('rpanel'), lpanel:lpShown?box('lpanel'):null,
  head:hd?{t:hd.textContent.trim(),fs:getComputedStyle(hd).fontSize}:null,
  pill:vis(pill)?pill.textContent.trim():null, seaq:vis(seaq),
  added:document.querySelectorAll('#rpanel .emb-rd').length,
  sumhd:(document.getElementById('ss-h')||{}).textContent||null};}

async function embodySkinGate(browser,FILE,ok,booted){
 const open=async(w,h)=>{
  const ctx=await browser.newContext({viewport:{width:w,height:h}});
  const pg=await ctx.newPage(); const errs=[];
  pg.on('pageerror',e=>errs.push('page: '+e.message));
  pg.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text());});
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
  await pg.evaluate(()=>{const i=PEOPLE.findIndex(x=>/Sofia/.test(x.nm)); if(i<0)throw new Error('Sofia is not in the roster any more'); loadP(i);});
  pg.errs=errs; return {pg,ctx};};
 for(const [w,h] of SIZES){
  const {pg,ctx}=await open(w,h);
  /* the Field is the measure: the plate it draws is the one every page must draw */
  await pg.evaluate(()=>setTab(TAB.FIELD)); await pg.waitForTimeout(900);
  const F=await pg.evaluate(pageProbe);
  ok(F.rpanel&&F.rpanel.shown&&F.pill&&F.seaq,w+': the Field is the measure, its plate is drawn with both pills, got '+JSON.stringify({r:F.rpanel,p:F.pill,s:F.seaq}));
  for(const [nm,key] of PAGES){
   await pg.evaluate(k=>setTab(TAB[k]),key); await pg.waitForTimeout(1100);
   const P=await pg.evaluate(pageProbe), tag=w+' '+nm+': ';
   ok(P.nbad===0,tag+'no beige, khaki or cream background, got '+P.nbad+' '+JSON.stringify(P.bad));
   /* CHANGED 26 December, owner ruling: the Summary is a newspaper on white ("make it a white background and make
      it look like a newspaper"). The other three stay on the Field's dark plate. */
   if(key==='SUMMARY')ok(P.stage==='rgb(255, 255, 255)',tag+'the stage is white, got '+P.stage);
   else ok(P.stage==='rgb(33, 39, 42)',tag+'the stage is the Field\'s dark plate #21272A, got '+P.stage);
   ok(P.rpanel&&F.rpanel&&P.rpanel.w===F.rpanel.w&&P.rpanel.h===F.rpanel.h&&P.rpanel.bg===F.rpanel.bg&&P.rpanel.rad===F.rpanel.rad,
    tag+'the Insight plate is the Field\'s box, got '+JSON.stringify(P.rpanel)+' against '+JSON.stringify(F.rpanel));
   ok(P.head&&P.head.t==='Insight'&&P.head.fs===F.head.fs,tag+'the plate is headed Insight at the Field\'s size, got '+JSON.stringify(P.head));
   const door=key==='SUMMARY'?P.stageSeaq&&!P.seaq:P.seaq;
   ok(!P.pill&&door,tag+'SeaQ is here once and no Hz pill, got '+JSON.stringify({p:P.pill,plate:P.seaq,stage:P.stageSeaq}));
   ok(P.added===0,tag+'no whole-person reading is laid on the plate, got '+P.added);
   ok(P.rpanel&&P.rpanel.sh<=P.rpanel.ch+1,tag+'the Insight rail does not scroll, got '+JSON.stringify(P.rpanel));
   ok(!P.lpanel||P.lpanel.sh<=P.lpanel.ch+1,tag+'the left rail does not scroll, got '+JSON.stringify(P.lpanel));
   if(key==='SUMMARY')ok(P.sumhd==='Energetics',tag+'the rail is headed Energetics, got '+JSON.stringify(P.sumhd));
   if(key==='SUMMARY')ok(!!P.lpanel,tag+'the Summary keeps its left rail');}
  ok(pg.errs.length===0,w+': no page error and no console error, got '+JSON.stringify(pg.errs.slice(0,3)));
  await ctx.close();}}

module.exports={embodySkinGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const {FULL_SIGHT,LCOL_SEED}=require('./seed.js');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++;} else {FAIL++; console.log('  FAIL '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000}); }catch(e){}
  try{ await p.waitForTimeout(600); }catch(e){}};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  require('./net.js').guardBrowser(browser);
  browser.newContext=(orig=>async function(...a){const c=await orig.apply(browser,a);
   await c.addInitScript(LCOL_SEED); await c.addInitScript(FULL_SIGHT); return c;})(browser.newContext);
  console.log('\n=== the Embody pages wear the Field and Body skin ===');
  try{ await embodySkinGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
