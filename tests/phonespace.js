/* PHONE SPACE. His words, 27 December: phone pages "need symmetry and lots of
   even space". One step, 12: the gutter on both sides, the space under the top
   bar and the inset of words inside a card. No sideways scroll, no clipped
   word on the chart. A computer keeps what it had. Story, Journal, Account and
   Games keep their own shell and are not walked here.

     node tests/phonespace.js            ATUNED_FILE=<build> to point it away
*/
const {chromium}=require('playwright');
const path=require('path');
const FILE=path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0,fail=0;
const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('  FAIL '+m);}};
const PAGES=['SUMMARY','INTAKE','FIELD','ENERGY','COMPASS','JOURNEY','RITUAL','KNOW',
 'QUESTIONS','ANALYTICS','ACHIEVE','PRACTITIONER'];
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
 const d=await b.newPage({viewport:{width:1280,height:800}});
 await d.goto('file://'+FILE+'?dev=1'); await d.waitForTimeout(3000);
 const pad=await d.evaluate(()=>{setTab(TAB.KNOW);return getComputedStyle(document.getElementById('kbxl')).paddingLeft;});
 ok(pad!=='11px','a computer keeps its own spacing: '+pad);
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);
})();
