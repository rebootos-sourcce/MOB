#!/usr/bin/env node
/* THE MERIDIANS ARE COMPUTED, NOT DRAWN BY HAND, 25 December. node tests/meridians.js
   ATUNED_FILE=other.html runs against another build, for checking the checker.

   His words: "What's the accuracy of this?" then "I just want this to be accurate and I want us to make our
   adjustments so that we have something that is accurate."

     MR1  14 channels with the standard's own counts, 361 points, four of them seen in neither view.
     MR2  Every drawn point, both sides, is inside or on the outline of its view.
     MR3  Every point a view can see is one the line in that view passes through, both sides.
     MR4  Named relations hold on the figure (cun measured here, not taken from the app's helpers).
     MR5  One stroke a channel, clipped, the same hairline; the tooltip says 14 and 14 channels are drawn. */
const {chromium}=require('playwright');
const path=require('path');
const SEED=require('./seed.js');
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
const WANT={LU:11,LI:20,ST:45,SP:21,HT:9,SI:19,BL:67,KI:27,PC:9,TE:23,GB:44,LR:14,CV:24,GV:28};
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});
 await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
 await pg.goto(FILE,{timeout:90000}); await pg.waitForTimeout(1500); await pg.keyboard.press('Escape');
 await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Ana'));setTab(TAB.ENERGY);});
 await pg.waitForTimeout(2200); await pg.mouse.move(2,2);
 const t=async(name,fn)=>{try{const r=await fn();ok(r.ok,name+' '+JSON.stringify(r.got).slice(0,600));
   if(process.env.MR_LOG&&r.ok)console.log('  pass '+name+' '+JSON.stringify(r.got).slice(0,300));}
  catch(e){ok(false,name+' '+String(e.message).split('\n')[0].slice(0,200));}};
 const data=()=>pg.evaluate(()=>bmMerData());

 for(const code of Object.keys(WANT))await t('MR1: '+code+' has '+WANT[code]+' points, numbered in order',async()=>{
  const c=(await data()).find(x=>x.code===code);
  return {ok:!!c&&c.pts.length===WANT[code]&&c.pts.every((q,i)=>q.id===code+(i+1)&&isFinite(q.x)&&isFinite(q.y)),got:c&&c.pts.length};});
 await t('MR1: 14 channels, 361 points, and every one is in its channel\'s line order',async()=>{
  const C=await data(), n=C.reduce((s,c)=>s+c.pts.length,0);
  const lost=[]; C.forEach(c=>{const seen=new Set([].concat(...c.runs));c.pts.forEach((q,i)=>{if(!seen.has(i+1))lost.push(q.id);});});
  return {ok:C.length===14&&n===361&&lost.length===0,got:{ch:C.length,n,lost}};});
 await t('MR1: the four that neither view can see, and no others',async()=>{
  const q=[].concat(...(await data()).map(c=>c.pts)).filter(p=>!p.v).map(p=>p.id);
  return {ok:q.join()==='KI1,CV1,GV1,GV28',got:q};});

 await t('MR2: every drawn point is inside or on the outline of its view, both sides',async()=>{
  const q=await pg.evaluate(()=>{const bad=[];let n=0;
   const on=(v,x,y)=>[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25],[.18,.18],[-.18,-.18],[.18,-.18],[-.18,.18]].some(o=>bmIn(BMG,v,x+o[0],y+o[1]));
   bmMerData().forEach(c=>c.pts.forEach(p=>[0,1].forEach(v=>{if(p.v.indexOf(v?'b':'f')<0)return;
    (c.mid?[p.x]:[p.x,2*BMLM.mid-p.x]).forEach(x0=>{n++;/* CHANGED 25 December, "Where's the 3D body?": the point as drawn, carried onto that figure */
     const [x,y]=bmReg(x0,p.y); if(!on(v,x,y))bad.push([p.id,v,+x.toFixed(2),+y.toFixed(2)]);});})));
   return {n,bad:bad.length,first:bad.slice(0,12)};});
  return {ok:q.n>600&&q.bad===0,got:q};});

 await t('MR3: every visible point is on the line its view draws, both sides, one stroke a channel',async()=>{
  const q=await pg.evaluate(()=>{
   const g=BM.ctx, keep={m:g.moveTo,b:g.bezierCurveTo,s:g.stroke}, was=window.bmDrawMerChan;
   let cur=null; const got=[{},{}], strokes=[{},{}];
   window.bmDrawMerChan=function(c2,v,c){cur={v,c:c.code};was.apply(this,arguments);cur=null;};
   const add=(x,y)=>{(got[cur.v][cur.c]=got[cur.v][cur.c]||[]).push([x-bmVX(cur.v),y]);};
   g.moveTo=function(x,y){if(cur)add(x,y);return keep.m.apply(g,arguments);};
   g.bezierCurveTo=function(a,b,c,d,x,y){if(cur)add(x,y);return keep.b.apply(g,arguments);};
   g.stroke=function(){if(cur)strokes[cur.v][cur.c]=(strokes[cur.v][cur.c]||0)+1;return keep.s.apply(g,arguments);};
   Object.keys(BM.ov.on).forEach(k=>{BM.ov.on[k]=k==='mer'?1:0;});bmOvPaint(BM.r);BM.ent=9;bmDraw(.016);
   g.moveTo=keep.m;g.bezierCurveTo=keep.b;g.stroke=keep.s;window.bmDrawMerChan=was;
   const miss=[];let n=0;
   bmMerData().forEach(c=>c.pts.forEach(p=>[0,1].forEach(v=>{if(p.v.indexOf(v?'b':'f')<0)return;
    (c.mid?[p.x]:[p.x,2*BMLM.mid-p.x]).forEach(x0=>{n++;const [x,y]=bmReg(x0,p.y); /* CHANGED 25 December, the 3D body */
     if(!(got[v][c.code]||[]).some(a=>Math.hypot(a[0]-x,a[1]-y)<.01))miss.push(p.id+(v?' back':' front'));});})));
   const per=strokes.map(s=>Object.values(s));
   return {n,miss:miss.length,first:miss.slice(0,10),chans:new Set([...Object.keys(strokes[0]),...Object.keys(strokes[1])]).size,
    once:per.every(a=>a.every(x=>x===1)),front:per[0].length,back:per[1].length,tip:BMOVL.mer.tip};});
  return {ok:q.n>600&&q.miss===0&&q.chans===14&&q.once&&+q.tip.match(/\b\d+\b/)[0]===q.chans,got:q};});

 /* the relations, worked here from the named landmarks: a body inch across is a quarter of midline to nipple */
 const rel=(name,fn)=>t('MR4: '+name,async()=>pg.evaluate('('+String(fn)+')('+
   '(()=>{const by={};bmMerData().forEach(c=>c.pts.forEach(p=>by[p.id]=p));'+
   /* CHANGED 25 December, "Where's the 3D body?": the relations are between the tables, written on the ruler outline, so its
      rows are what they are read against; MR2 and BC14 hold the carried points to the drawn figure */
   'const runs=y=>bmRow(0,y);'+
   'return {P:by,L:BMLM,cun:(BMLM.mid-BMLM.nipple[0])/4,runs,near:(a,b,e)=>Math.abs(a-b)<=(e||.03)};})())'));
 await rel('ST25 is level with the navel, 2 cun from it',({P,L,cun,near})=>({ok:near(P.ST25.y,L.navel)&&near(L.mid-P.ST25.x,2*cun)&&near(P.CV8.y,L.navel),got:P.ST25}));
 await rel('CV4 is 3 of the 5 cun from the navel to the pubis',({P,L,near})=>({ok:near(P.CV4.x,L.mid)&&near(P.CV4.y,L.navel+.6*(L.pubis-L.navel))&&near(P.CV2.y,L.pubis),got:P.CV4}));
 await rel('CV12 is midway from the base of the sternum to the navel',({P,L,near})=>({ok:near(P.CV12.y,(L.sternumBase+L.navel)/2)&&near(P.CV16.y,L.sternumBase),got:P.CV12}));
 await rel('ST17 is the nipple, CV17 and ST17 are level, PC1 is 1 cun beyond',({P,L,cun,near})=>({ok:near(P.ST17.x,L.nipple[0])&&near(P.ST17.y,L.nipple[1])&&near(P.CV17.y,P.ST17.y)&&near(L.mid-P.PC1.x,5*cun),got:[P.ST17,P.PC1]}));
 await rel('PC6 is 2 of 12 cun above the wrist crease, midway between the tendons, on the drawn forearm',({P,L,runs,near})=>{
  const y=L.wrist[2]-2*(L.wrist[2]-L.cubital[2])/12, arm=runs(P.PC6.y)[0];
  return {ok:near(P.PC6.y,y)&&Math.abs(P.PC6.x-(arm[0]+arm[1])/2)<.35&&P.PC7.y>P.PC6.y&&P.PC6.y>P.PC5.y,got:{p:P.PC6,arm}};});
 await rel('ST36 is 3 of the 16 cun from ST35 to ST41, on that line',({P,near})=>{const a=P.ST35,b=P.ST41,q=P.ST36;
  return {ok:near(q.x,a.x+(b.x-a.x)*3/16)&&near(q.y,a.y+(b.y-a.y)*3/16),got:[a,q,b]};});
 await rel('SP6 is 3 of the 15 cun above the inner ankle bone, on the inner half of the leg',({P,L,runs,near})=>{
  const leg=runs(P.SP6.y).filter(r=>r[0]<L.mid).pop();
  return {ok:near(P.SP6.y,L.malMed-3*(L.malMed-L.popliteal[2])/15)&&P.SP6.x>(leg[0]+leg[1])/2&&P.SP6.x<leg[1],got:{p:P.SP6,leg}};});
 await rel('LI4 is on the thumb side of the hand, between the thumb and the index finger\'s root',({P,L})=>({ok:P.LI4.y>L.wrist[2]&&P.LI4.y<L.indexRoot[1]&&P.LI4.x>L.thumbBase[0]&&P.LI4.x<L.knuckles[1],got:P.LI4}));
 await rel('BL23 is 1.5 cun from the spine at the second lumbar, and GV4 is level with it',({P,L,cun,near})=>({ok:near(L.mid-P.BL23.x,1.5*cun)&&near(P.BL23.y,(L.T12+L.L4)/2)&&near(P.GV4.y,P.BL23.y),got:P.BL23}));
 await rel('the outer Bladder line is 3 cun out, level with the inner one',({P,L,cun,near})=>({ok:near(L.mid-P.BL52.x,3*cun)&&near(P.BL52.y,P.BL23.y),got:P.BL52}));
 await rel('GB21 is midway from C7 to the acromion, and GV14 is at C7',({P,L,near})=>({ok:near(P.GB21.x,(L.mid+L.acromion[0])/2)&&near(P.GB21.y,(L.C7[1]+L.acromion[1])/2)&&near(P.GV14.y,L.C7[1]),got:P.GB21}));
 await rel('BL40 is the middle of the crease behind the knee',({P,L,runs,near})=>{const leg=runs(L.popliteal[2]).filter(r=>r[0]<L.mid).pop();
  return {ok:near(P.BL40.y,L.popliteal[2])&&Math.abs(P.BL40.x-(leg[0]+leg[1])/2)<.3,got:{p:P.BL40,leg}};});
 await rel('LU1 and SP20 are 6 cun out, KI16 half a cun, KI27 2 cun',({P,L,cun,near})=>({ok:near(L.mid-P.LU1.x,6*cun)&&near(L.mid-P.SP20.x,6*cun)&&near(L.mid-P.KI16.x,.5*cun)&&near(L.mid-P.KI27.x,2*cun),got:[P.LU1,P.KI16]}));
 await rel('the Governor line runs up the back, over the crown and down the face',({P,L})=>({ok:P.GV2.y>P.GV14.y&&P.GV14.y>P.GV16.y&&P.GV20.y<L.vertex[1]+.3&&P.GV23.y<P.GV26.y,got:[P.GV2.y,P.GV20.y,P.GV26.y]}));
 ok(errs.length===0,'no page errors, '+errs.slice(0,3).join(' | '));
 await browser.close();
 console.log(P+' passed, '+F+' failed');
 process.exit(F?1:0);
})().catch(e=>{console.log('  FAIL '+e.stack);console.log(P+' passed, '+(F+1)+' failed');process.exit(1);});
