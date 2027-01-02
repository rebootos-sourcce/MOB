/* THE BODY PAGE REPAIRS, 2 January 2027, owner: "the interaction's super slow ... The insight panel looks broken."
     BF1  a pressed part's card: one name, one line, one value, one button, the rest behind More, nothing above it,
          nothing cut and no scroll at 1440 by 900, for every part, both faces, both looks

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
 ok(errs.length===0,'no page errors: '+errs.join(' | '));
 await b.close();
 console.log('===== bodyfix: '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
