/* SEAQ'S RING (ui/seaqring.js), 2 January: engraved diamonds with a little shading, a black glass edge and
   one cut of light; no line, no shadow.
   It is on the Story page and nowhere else, takes no press, is baked once at rest and again for the dark look,
   and the disc keeps its size and place.
   node tests/seaqring.js [shots-dir] */
const path=require('path'), fs=require('fs'), {chromium}=require('playwright');
const {FULL_SIGHT,LCOL_SEED}=require('./seed.js');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||path.join(__dirname,'..','source.html'));
const OUT=process.argv[2]; if(OUT)fs.mkdirSync(OUT,{recursive:true});
let pass=0, fail=0; const ok=(c,m,x)=>{if(c)pass++; else{fail++; console.log('  FAIL '+m+(x!==undefined?' '+JSON.stringify(x):''));}};
const read=p=>p.evaluate(()=>{
 const f=document.getElementById('srcface'), c=document.querySelector('.sq-ring'), m=SrcFace.rim(); if(!c)return null;
 const a=f.getBoundingClientRect(), b=c.getBoundingClientRect(), g=c.getContext('2d'), w=c.width, D=g.getImageData(0,0,w,w).data, dpr=w/b.width, k=SEAQ_RING_S.k;
 const at=(r,deg)=>{const t=deg*Math.PI/180, x=Math.floor(w/2+Math.cos(t)*r*dpr), y=Math.floor(w/2+Math.sin(t)*r*dpr), i=(y*w+x)*4; return [D[i],D[i+1],D[i+2],D[i+3]];};
 /* round the band, passing over the places cut away for the two buttons */
 const held=[...document.querySelectorAll('#stkey,#strtalk')].map(e=>e.getBoundingClientRect()).filter(q=>q.width);
 const band=[]; for(let d=0;d<360;d+=7){const r=m.rf+6*k+(SEAQ_RING_S.out-6*k)*.5, t=(d+1)*Math.PI/180, x=a.x+a.width/2+Math.cos(t)*r, y=a.y+a.height/2+Math.sin(t)*r;
  if(!held.some(q=>Math.hypot(q.x+q.width/2-x,q.y+q.height/2-y)<q.width/2+12))band.push(at(r,d+1));}
 return {shown:getComputedStyle(c).display!=='none'&&b.width>0, events:getComputedStyle(c).pointerEvents, bakes:SEAQ_RING_S.bakes, k, rf:m.rf,
  want:(Math.min(f.clientWidth,f.clientHeight)/2-2)/(m.on?1.0821:1),
  off:Math.max(Math.abs(a.x+a.width/2-b.x-b.width/2),Math.abs(a.y+a.height/2-b.y-b.height/2)),
  centre:at(m.rf*.5,30)[3], flat:at(m.rf+3*k,30), edge:at(m.rf-2*k,30), sun:at(m.rf-5*k-1.2*k,-114), band,
  out:at(m.rf+SEAQ_RING_S.out+5*k,45)[3], frame:getComputedStyle(document.getElementById('stage')).borderTopColor,
  side:Math.min(a.x+a.width/2,innerWidth-a.x-a.width/2)-(m.rf+SEAQ_RING_S.out),
  whole:[[0,-1],[0,1],[-1,0],[1,0]].map(q=>{const d=m.rf+SEAQ_RING_S.out*.55, x=a.x+a.width/2+q[0]*d, y=a.y+a.height/2+q[1]*d; c.style.pointerEvents='auto'; const t=document.elementFromPoint(x,y); c.style.pointerEvents=''; return t===c;}),
  buttons:[...document.querySelectorAll('#stkey,#strtalk')].map(e=>{const q=e.getBoundingClientRect(); if(!q.width)return null;
   let lit=0; const R=q.width/2+4; for(let n=0;n<=12;n++)for(let t=0;t<24;t++){const x=q.x+q.width/2+Math.cos(t*Math.PI/12)*R*n/12, y=q.y+q.height/2+Math.sin(t*Math.PI/12)*R*n/12;
    const px=Math.floor((x-b.x)*dpr), py=Math.floor((y-b.y)*dpr); if(px>=0&&py>=0&&px<w&&py<w)lit=Math.max(lit,D[(py*w+px)*4+3]);} return lit;}).filter(x=>x!==null)};});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 for(const [W,H,dpr] of [[1440,900,2],[390,844,3]]){
  const T=W+'x'+H+': ', p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:dpr});
  p.on('pageerror',e=>{fail++; console.log('  FAIL page error '+e.message);});
  await p.route(/^https?:/,r=>r.abort()); await p.addInitScript(LCOL_SEED); await p.addInitScript(FULL_SIGHT);
  await p.goto(FILE+'?dev=1'); await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:90000});
  await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); loadP(PEOPLE.findIndex(x=>x.nm==='Sofia')); setTab(TAB.STORY); render(); setLighting('snow');}); await p.waitForTimeout(2500);
  ok(await p.evaluate(()=>{const f=document.getElementById('srcface').getBoundingClientRect(), t=document.elementFromPoint(f.x+f.width/2,f.y+f.height/2); return !!t&&!!t.closest('#stage');}),T+'the page is what is on the screen');
  const a=await read(p);
  ok(a&&a.shown&&a.k>.15&&a.events==='none',T+'the ring is drawn and takes no press',a&&{shown:a.shown,k:a.k,events:a.events});
  if(!a){await p.close(); continue;}
  ok(Math.abs(a.rf-a.want)<=.5&&a.off<=1,T+'the disc keeps its size and the ring sits on its centre',{rf:a.rf,want:a.want,off:a.off});
  ok(a.centre===0&&a.out===0,T+'nothing over the middle of the disc and nothing past the diamonds',[a.centre,a.out]);
  ok(a.band.every(x=>x[3]===255&&x[0]>=232),T+'a little shading in the diamonds and no more',Math.min(...a.band.map(x=>x[0])));
  ok(a.edge[3]===255&&a.edge[0]===0,T+'the glass ends pure black against white',a.edge);
  ok(a.flat[3]===255&&a.flat[0]===255&&a.sun[0]===255&&a.sun[3]>200,T+'a white flat outside the glass and a cut of light inside it at the upper left',[a.flat,a.sun]);
  ok(/rgba\(0, 0, 0, 0\)|transparent/.test(a.frame),T+'no frame line round the page',a.frame);
  ok(a.side>=0&&a.buttons.every(x=>x===0),T+'inside the screen, and nothing of it on or round the keyboard and voice buttons',{side:a.side,buttons:a.buttons});
  ok(a.whole.every(Boolean),T+'whole: nothing cuts it off above, below or at the sides',a.whole);
  if(OUT)await p.screenshot({path:OUT+'/ring-light-'+W+'.png'});
  await p.waitForTimeout(3000);
  ok((await read(p)).bakes===a.bakes&&a.bakes===1,T+'baked once and not again at rest',[a.bakes,(await read(p)).bakes]);
  await p.evaluate(()=>setLighting('snowdark')); await p.waitForTimeout(1500);
  const d=await read(p);
  ok(d.shown&&d.bakes===2&&d.band.every(x=>x[3]===255&&x[0]<40),T+'the dark look bakes it again in the dark page\u2019s own gray',{bakes:d.bakes,max:Math.max(...d.band.map(x=>x[0]))});
  if(OUT)await p.screenshot({path:OUT+'/ring-dark-'+W+'.png'});
  await p.evaluate(()=>{setLighting('snow'); setTab(TAB.REFLECT);}); await p.waitForTimeout(1200);
  ok(await p.evaluate(()=>{const c=document.querySelector('.sq-ring'); return !c||!c.getClientRects().length;}),T+'and it is nowhere else');
  await p.close();}
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);
})();
