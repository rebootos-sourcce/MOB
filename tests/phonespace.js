/* PHONE SPACE. His words, 27 December: phone pages "need symmetry and lots of
   even space". One step, 12: the gutter on both sides, the space under the top
   bar and the inset of words inside a card. No sideways scroll, no clipped
   word on the chart. A computer keeps what it had. The Story page and
   Games keep their own shell and are not walked here.

     node tests/phonespace.js            ATUNED_FILE=<build> to point it away
*/
const {chromium}=require('playwright');
const path=require('path');
const FILE=path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0,fail=0;
const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('  FAIL '+m);}};
const PAGES=['SUMMARY','INTAKE','FIELD','ENERGY','COMPASS','JOURNEY','RITUAL','KNOW',
 'QUESTIONS','ANALYTICS','ACHIEVE','PRACTITIONER','SETTINGS','REFLECT'];
const LOOK=`(function(){
 var w=innerWidth,app=document.querySelector('.app'),top=app.querySelector(':scope>.top'),
  mid=app.querySelector(':scope>.mid'),a=top.getBoundingClientRect(),m=mid.getBoundingClientRect();
 function inset(card,el){var c=document.querySelector(card),e=document.querySelector(el);
  if(!c||!e||!e.getBoundingClientRect().width)return null;
  var x=c.getBoundingClientRect(),y=e.getBoundingClientRect(),s=getComputedStyle(e);
  return [y.left+parseFloat(s.paddingLeft)-x.left,x.right-(y.right-parseFloat(s.paddingRight))];}
 return {l:a.left,r:w-a.right,under:m.top-a.bottom,wide:document.documentElement.scrollWidth>w,
  know:inset('#stage','#kbxl'),lead:inset('#stage','#iqp .iqa-show'),
  rec:inset('#stage','#rec'),
  legend:[].map.call(document.querySelectorAll('#sum .sum-wrap>.fmla .fmla-p'),function(e){return Math.round(e.getBoundingClientRect().top);}),
  cut:[].filter.call(document.querySelectorAll('#ana b.ana-tm-nm'),function(e){return e.scrollWidth>e.clientWidth;}).map(function(e){return e.textContent;})};
})()`;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 for(const [W,H,who] of [[390,844,'rich'],[375,667,'rich'],[375,667,'blank']]){
  const c=await b.newContext({viewport:{width:W,height:H},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const p=await c.newPage();
  await p.addInitScript(require('./seed.js').FULL_SIGHT);
  await p.goto('file://'+FILE+'?dev=1');
  await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000});
  await p.waitForTimeout(1500);
  if(who==='rich')await p.evaluate(()=>loadP(PEOPLE.findIndex(x=>x.nm==='Lance 85')));
  for(const nm of PAGES){
   await p.evaluate(n=>setTab(TAB[n]),nm); await p.waitForTimeout(600);
   const r=await p.evaluate(LOOK), at=W+' '+who+' '+nm+' ';
   ok(Math.abs(r.l-12)<1&&Math.abs(r.r-12)<1,at+'gutter 12 both sides: '+r.l+' and '+r.r);
   ok(Math.abs(r.under-12)<1,at+'12 under the top bar: '+r.under);
   ok(!r.wide,at+'no sideways scroll');
   for(const [k,pg] of [['know','KNOW'],['lead','QUESTIONS'],['rec','ANALYTICS']])
    if(nm===pg&&r[k])ok(r[k][0]>=11&&Math.abs(r[k][0]-r[k][1])<=1.5,at+k+' stands off both edges alike: '+r[k]);
   if(nm==='SUMMARY'&&r.legend.length>1)ok(new Set(r.legend).size===1,at+'the legend is one row: '+r.legend);
   if(nm==='ANALYTICS')ok(!r.cut.length,at+'no chart word is cut: '+r.cut);
  }
  await c.close();
 }
 /* the second pass, inside the pages */
 for(const [W,H] of [[390,844],[375,667]]){
  const c=await b.newContext({viewport:{width:W,height:H},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const p=await c.newPage();
  await p.addInitScript(require('./seed.js').FULL_SIGHT);
  await p.goto('file://'+FILE+'?dev=1');
  await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000});
  await p.waitForTimeout(1500);
  await p.evaluate(()=>loadP(PEOPLE.findIndex(x=>x.nm==='Marcus')));
  const go=async(n,fn)=>{await p.evaluate(x=>setTab(TAB[x]),n);await p.waitForTimeout(1200);return p.evaluate(fn);};
  const at=W+' ';
  let r=await go('COMPASS',()=>{const s=getComputedStyle(document.getElementById('cone'));return [parseFloat(s.borderTopLeftRadius),s.overflow];});
  ok(r[0]>=14&&r[1]==='hidden',at+'Compass map is clipped to the rounding: '+r);
  r=await go('INTAKE',()=>{const f=document.getElementById('stage'),g=document.querySelector('#avrail .avr-tiles'); /* CHANGED 1 January 2027: the tiles stand under the figure */
   return f&&g?[parseFloat(getComputedStyle(f.querySelector('.avf')||f).borderTopLeftRadius),g.getBoundingClientRect().top-f.getBoundingClientRect().bottom]:null;});
  ok(r&&r[0]>=14&&r[1]>=11.5,at+'Avatar figure rounded and 12 above the tiles: '+r);
  r=await go('ENERGY',()=>getComputedStyle(document.querySelector('#emap #bmcv')).maskImage);
  ok(/gradient/.test(r),at+'Body glow fades inside the panel: '+r);
  r=await go('ANALYTICS',()=>{const st=document.getElementById('stage').getBoundingClientRect();
   const i=[...document.querySelectorAll('#ana .ana-tm-box .ana-tm-in')].map(e=>e.getBoundingClientRect()).filter(x=>x.width);
   const on=[...document.querySelectorAll('#ana .ana-tm-cell.on-chip')].filter(e=>/Ideological/.test(e.dataset.nm)).map(e=>
    e.querySelector('.ana-tm-fill').getBoundingClientRect().top-e.querySelector('.ana-tm-lab').getBoundingClientRect().bottom);
   return [Math.min(...i.map(x=>x.left))-st.left,st.right-Math.max(...i.map(x=>x.right)),on];});
  ok(r[0]>=11.5&&r[1]>=11.5&&Math.abs(r[0]-r[1])<=1.5,at+'Analytics tiles stand 12 off both sides: '+r[0]+' '+r[1]);
  ok(r[2].every(g=>g>=-1),at+'the dark plate stays off the fill: '+r[2]);
  r=await go('ACHIEVE',()=>{const st=document.getElementById('stage').getBoundingClientRect(),x=document.querySelector('#ach .ach-band').getBoundingClientRect();return [x.left-st.left,st.right-x.right];});
  ok(r[0]>=11.5&&Math.abs(r[0]-r[1])<=1.5,at+'Achievements cards stand 12 off both sides: '+r);
  r=await go('JOURNEY',()=>[...document.querySelectorAll('#jrny .med-mk')].map(e=>{const g=document.createRange();g.selectNodeContents(e);
   const x=e.getBoundingClientRect(),tx=[...e.childNodes].concat([...e.querySelectorAll('*')].flatMap(k=>[...k.childNodes])).filter(n=>n.nodeType===3&&n.textContent.trim());
   let lines=0;for(const n of tx){const q=document.createRange();q.selectNodeContents(n);lines=Math.max(lines,q.getClientRects().length);}
   return [Math.round(x.width),Math.round(x.height),lines,e.scrollWidth<=e.clientWidth+1];}));
  ok(r.length===2&&r[0][0]===r[1][0]&&r[0][1]===r[1][1]&&r.every(x=>x[2]===1&&x[3]),at+'two equal halves, one line each: '+JSON.stringify(r));
  r=await go('RITUAL',()=>[...document.querySelectorAll('#rit :is(.r9-legd,.r9-tsub,.r9-k,.r9-dn,.r9-tl,.r9-bk)')].map(e=>parseFloat(getComputedStyle(e).fontSize)));
  ok(r.length>5&&Math.min(...r)>=12,at+'Ritual small words are 12: '+Math.min(...r));
  r=await go('FIELD',()=>{const h=document.querySelector('#rpanel .lsec:has(#insharm)>.lsec-hd'),n=document.getElementById('rdrill-none');
   return h&&n?n.getBoundingClientRect().top-h.getBoundingClientRect().bottom:null;});
  ok(r!==null&&r>=8&&r<=18,at+'Insight has no empty strip: '+r);
  await c.close();
 }
 const d=await b.newPage({viewport:{width:1280,height:800}});
 await d.goto('file://'+FILE+'?dev=1'); await d.waitForTimeout(3000);
 const pad=await d.evaluate(()=>{setTab(TAB.KNOW);return getComputedStyle(document.getElementById('kbxl')).paddingLeft;});
 ok(pad!=='11px','a computer keeps its own spacing: '+pad);
 const pc=await d.evaluate(()=>{setTab(TAB.RITUAL);const k=document.querySelector('#rit .r9-dn');return [getComputedStyle(document.getElementById('cone')).overflow,k?getComputedStyle(k).fontSize:''];});
 ok(pc[0]!=='hidden'&&pc[1]!=='12px','a computer keeps its own map and calendar: '+pc);
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);
})();
