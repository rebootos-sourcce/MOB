/* THE BODY PAGE REPAIRS, 2 January 2027, owner: "the interaction's super slow ... The insight panel looks broken."
     BF1  a pressed part's card: one name, one line, one value, one button, the rest behind More, nothing above it,
          nothing cut and no scroll at 1440 by 900, for every part, both faces, both looks
     BF3  Flow on, every point's face says its own flow (the engine's figure), for the new person and every example,
          the Field's seven swatches say the same figures, and Flow off puts the load words back
     BF2  the first press on a part does not trace the pattern paths (that was about 400 ms); More does it, once

   Run: node tests/bodyfix.js */
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const SEED=require('./seed.js').FULL_SIGHT;
const SHOTS=process.env.SHOTS||require('os').tmpdir();
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const errs=[];
 const open=async(look)=>{
  const c=await b.newContext({viewport:{width:1440,height:900}});
  const p=await c.newPage(); p.on('pageerror',e=>errs.push(String(e.message).slice(0,200)));
  await p.addInitScript(SEED); await p.addInitScript(l=>{try{localStorage.setItem('source.lighting',l);}catch(e){}},look||'snow');
  await p.goto(FILE,{timeout:90000});
  try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:40000});}catch(e){}
  await p.evaluate(()=>{try{obClose();}catch(e){} loadP(PEOPLE.findIndex(x=>x.nm==='Derek')); setTab(TAB.ENERGY); render();});
  await p.waitForTimeout(2200); return p;};
 const section=async(name,fn)=>{try{await fn();}catch(e){ok(false,name+': threw '+String(e.message).slice(0,400));}};

 for(const look of ['snow','snowdark']){
  await section('BF1 '+look,async()=>{
   const p=await open(look), bad=[]; let n=0;
   const REST=()=>p.evaluate(()=>{const e=document.getElementById('insight'); return [e.innerHTML.length>0,getComputedStyle(e).display!=='none'].join();});
   const rest=await REST();
   for(const face of ['front','back']){
    const keys=await p.evaluate(f=>{const o=[]; BMPART.forEach(pt=>{bmPartRegs(pt,f).forEach(q=>{if(o.indexOf(q.key)<0)o.push(q.key);});}); return o;},face);
    for(const k of keys){
     await p.evaluate(x=>bmOpenKey(x,false),k); await p.waitForTimeout(60); n++;
     const r=await p.evaluate(()=>{const R=document.getElementById('rpanel'), d=document.getElementById('rdrill'), c=d.querySelector('.bm-card'), ins=document.getElementById('insight');
       const vis=e=>e&&e.getClientRects().length>0;
       const out=c?[...c.children].filter(e=>vis(e)&&(e.getBoundingClientRect().bottom>innerHeight||e.scrollWidth>e.clientWidth+1)).length:1;
       return {card:!!c,above:vis(ins),name:c&&c.querySelectorAll('.pm-dn').length,line:c&&c.querySelectorAll(':scope>.bm-line').length,val:c&&c.querySelectorAll(':scope>.bm-val').length,
        btn:c?[...c.querySelectorAll(':scope>button')].length:9,more:c&&!c.querySelector('details').open,out:out,
        scroll:[R,d,document.documentElement].map(e=>e.scrollHeight-e.clientHeight)};});
     if(!(r.card&&!r.above&&r.name===1&&r.line===1&&r.val===1&&r.btn<=1&&r.more&&!r.out&&r.scroll.every(x=>x<=1)))bad.push(k+' '+JSON.stringify(r));}}
   ok(n>=30&&!bad.length,'BF1 '+look+': all '+n+' part cards fit, '+bad.slice(0,3).join(' | '));
   await p.evaluate(()=>bmOpenKey('front:*'.length&&bmPartRegs(BMPART.filter(x=>bmPartRegs(x,'front').some(q=>q.side))[0],'front')[0].key,false));
   await p.waitForTimeout(700); await p.screenshot({path:path.join(SHOTS,'part-sided-'+look+'.png')});
   await p.evaluate(()=>{document.querySelector('#rdrill .bm-more>summary').click();}); await p.waitForTimeout(300);
   ok(await p.evaluate(()=>document.querySelector('#rdrill details').open&&!!document.querySelector('#bmzoom').getClientRects().length),'BF1 '+look+': More opens the rest');
   await p.evaluate(()=>rdClose()); await p.waitForTimeout(500);
   const back=await REST();
   ok(back===rest,'BF1 '+look+': putting the part down brings the panel back as it was, '+rest+' '+back);
   await p.context().close();});
 }
 await section('BF2',async()=>{
  const p=await open('snow');
  const a=await p.evaluate(()=>{const t=performance.now(); document.querySelector('[data-bmpart="chest"]').click(); document.body.offsetHeight; return {ms:Math.round(performance.now()-t),routed:!!BMG.routed};});
  console.log('  first press '+a.ms+' ms');
  ok(!a.routed&&a.ms<350,'BF2 the first press traces no path and answers fast, '+JSON.stringify(a));
  const n=await p.evaluate(async()=>{let n=0; for(const q of BMG.reg){bmOpenKey(q.key,false); const d=document.querySelector('#rdrill .bm-more'); if(!d)continue; d.open=true; await new Promise(z=>setTimeout(z,30)); if(/Running through here/i.test(d.querySelector('.bm-thru').textContent)){n++; break;}} return n;});
  ok(n>0&&await p.evaluate(()=>!!BMG.routed),'BF2 More lists what runs through a part');
  await p.context().close();});
 await section('BF3',async()=>{
  const p=await open('snow'), bad=[]; let shown=0;
  const who=await p.evaluate(()=>PEOPLE.map(x=>x.nm));
  for(let i=0;i<who.length;i++){
   await p.evaluate(x=>{loadP(x); setTab(TAB.ENERGY); render();},i); await p.waitForTimeout(350);
   const r=await p.evaluate(()=>{const u=computeSeen().unread; return {u:!!u,
     want:u?[]:flSeats().map(s=>s.p.k+':'+fmtPct('pass',s.pass)).sort(),
     got:[...document.querySelectorAll('#bmseatp .bm-sp')].map(e=>e.getAttribute('data-bmseatp')+':'+((e.querySelector('.bm-spf')||{}).textContent||'none')).sort()};});
   if(!r.u)shown++;
   if(JSON.stringify(r.want)!==JSON.stringify(r.got))bad.push(who[i]+' '+JSON.stringify(r));}
  const w=await p.evaluate(()=>[1,.7,.5,.3,.05].map(x=>bmFlowNv(x).k).join());
  ok(w==='open,impaired,moderate,heavy,blocked','BF3 a point letting everything through reads open and a shut one blocked, '+w);
  ok(shown>=10&&!bad.length,'BF3 every face says its own flow, '+shown+' people, '+bad.slice(0,2).join(' | '));
  await p.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Derek')); setTab(TAB.ENERGY); render();}); await p.waitForTimeout(400);
  await p.click('[data-bmov="flow"]'); await p.waitForTimeout(500);
  ok(await p.evaluate(()=>!document.querySelector('#bmseatp .bm-spf')&&document.querySelectorAll('#bmseatp .bm-spd .nv5').length===7&&[...document.querySelectorAll('#bmseatp .bm-spw')].every(e=>!/%/.test(e.textContent))),'BF3 Flow off puts the load words back');
  await p.click('[data-bmov="flow"]'); await p.evaluate(()=>{setTab(TAB.FIELD); render();}); await p.waitForTimeout(900);
  const f=await p.evaluate(()=>({got:[...document.querySelectorAll('#frows .fr-sw')].map(e=>(e.getAttribute('data-tip')||'').replace(/^.* lets (.*) through\.$/,'$1')),
    want:computeSeen().seats.map(s=>fmtPct('flow',s.pass))}));
  ok(JSON.stringify(f.got)===JSON.stringify(f.want),'BF3 the Field swatches say each centre\'s own figure, '+JSON.stringify(f));
  await p.context().close();});
 ok(errs.length===0,'no page errors: '+errs.join(' | '));
 await b.close();
 console.log('===== bodyfix: '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
