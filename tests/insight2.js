#!/usr/bin/env node
/* THE TWO SIDED INSIGHT, 22 December. Owner: "the insight panel needs to have both charges... showing the opposites on both
   sides at the same time", positive first. A saboteur ARCH18 pairs with an archetype draws both, the archetype open; a tap
   swaps to the shadow text; the lean bar weighs saboteur weight against archetype expression with no number. Unpaired
   saboteurs and the safety check read as before. INSIGHT_HTML=file runs it against another build. */
'use strict';
const path=require('path');
const {chromium}=require('playwright');
const SEED=require('./seed.js');
const SRC=process.env.INSIGHT_HTML?path.resolve(process.env.INSIGHT_HTML):path.resolve(__dirname,'..','source.html');
const CHROME=process.env.CHROME||chromium.executablePath();
let P=0,F=0; const ok=(c,m)=>{if(c)P++; else{F++; console.log('  FAIL  '+m);}};
(async()=>{
 const browser=await chromium.launch({executablePath:CHROME});
 try{require('./net.js').guardBrowser(browser);}catch(e){}
 try{
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});
  await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto('file://'+SRC+'?dev=1',{waitUntil:'load'});
  await pg.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000});
  await pg.evaluate(()=>{for(let i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='Lance 15'){loadP(i);break;} setTab(TAB.FIELD);
   window.pick=n=>{S.pin=null;rdClose();const r=computeSeen(),s=r.sabs.filter(x=>x.nm===n)[0];if(!s)return false;S.pin=s;runDrill(s);render();return true;};});
  await pg.waitForTimeout(300);
  const read=()=>pg.evaluate(()=>{
   const h=document.getElementById('insight'),b=h.querySelector('.ins2'); if(!b)return {pair:false,paged:!!h.querySelector('#insrd .ins-pg'),name:(h.querySelector('.ins-nm')||{}).textContent||''};
   const q=s=>b.querySelector(s), box=s=>{const r=q(s).getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height};};
   const lean=q('.ins2-lean');
   return {pair:true,paged:!!h.querySelector('#insrd'),dots:document.querySelectorAll('#inspgw .ins-dot').length,
    names:[...b.querySelectorAll('.ins2-nm')].map(e=>e.textContent),kinds:[...b.querySelectorAll('.ins2-kd')].map(e=>e.textContent),
    pressed:[...b.querySelectorAll('button[data-side]')].map(e=>e.getAttribute('aria-pressed')).join(),
    lead:q('.ins2-lead').textContent,text:q('.ins2-txt').textContent,
    lean:lean?{mk:parseFloat(q('.ins2-mk').style.left),txt:lean.textContent,aria:lean.getAttribute('aria-label'),mk0:box('.ins2-mk'),mid:box('.ins2-mid')}:null,
    pos:box('.ins2-pos'),neg:box('.ins2-neg'),disc:box('.ins2-disc'),nmPx:parseFloat(getComputedStyle(q('.ins2-nm')).fontSize),
    leadPx:parseFloat(getComputedStyle(q('.ins2-lead')).fontSize),parts:document.querySelectorAll('#inspath .ich-parts .ich-r').length,
    chain:document.querySelectorAll('#inspath .ich:not(.ich-parts) .ich-r').length,rel:!!document.getElementById('bRel'),
    under:document.getElementById('inspath').getBoundingClientRect().top>=b.getBoundingClientRect().bottom-1,
    cut:[...b.querySelectorAll('.ins2-nm')].some(e=>e.scrollWidth>e.clientWidth+1)};});
 const engine=n=>pg.evaluate(n=>{const r=computeSeen(),s=r.sabs.filter(x=>x.nm===n)[0];
  const rows=ARCH18.filter(x=>x[1]===n).map(x=>x[0]==='Outlaw'?'Rebel':x[0]).map(a=>({a,i:ARCH.map(y=>y.nm).indexOf(a)})).filter(x=>x.i>=0);
  rows.forEach(x=>x.ex=archExpr(x.i));
  let best=null; rows.forEach(x=>{if(!best||x.ex>best.ex)best=x;});
  return {w:s?s.w/10:null,arch:best&&best.a,ex:best&&best.ex,def:best&&AV_DEF[best.a],impact:AV_IMPACT[n],card:(SABCARD[KB_KEY(n)]||{}).h,n:rows.length};},n);
 for(const [sab,arch] of [['Micromanager','Warrior'],['Victim','Magician']]){
  ok(await pg.evaluate(n=>pick(n),sab),sab+' is running on Lance 15');
  const e=await engine(sab), a=await read();
  ok(a.pair&&a.names.join()===arch+','+sab&&a.kinds.join()==='Archetype,Saboteur',sab+': both names render, archetype left, '+JSON.stringify(a.names));
  if(!a.pair)continue;
  ok(a.pressed==='true,false'&&a.lead===e.def.slice(0,e.def.indexOf('. ')+1)&&!a.text.includes(e.impact),sab+': the archetype side is open first with its gift text, '+a.lead);
  ok(!a.paged&&a.dots===0,sab+': no paged reading and no pager under the pair');
  const lean=e.w/(e.w+e.ex);
  console.log('  PAIR  '+arch+' / '+sab+': saboteur weight '+e.w.toFixed(3)+', archetype expression '+e.ex.toFixed(3)+', lean '+lean.toFixed(3)+' toward '+(lean>0.5?sab:arch));
  ok(a.lean&&Math.abs(a.lean.mk-lean*100)<0.01,sab+': the marker is saboteur/(saboteur+archetype), '+(a.lean&&a.lean.mk)+' against '+lean*100);
  ok(a.lean&&(lean>0.5)===(a.lean.mk0.x+a.lean.mk0.w/2>a.lean.mid.x+a.lean.mid.w/2),sab+': the marker sits on the side the figures say');
  ok(a.lean&&!/\d/.test(a.lean.txt+a.lean.aria),sab+': no number on the bar, '+(a.lean&&a.lean.aria));
  ok(Math.abs(a.pos.y-a.neg.y)<1&&a.pos.x<a.neg.x&&a.pos.h>=44&&Math.round(a.disc.w)===44&&Math.round(a.lean.mk0.w)===22&&Math.abs(a.nmPx-19*1.07)<0.01&&Math.abs(a.leadPx-19*1.07)<0.01&&!a.cut,
   sab+': the comp measures, two columns on one line, 44 disc, 22 marker, 19 name and lead at the rail scale, '+JSON.stringify([a.pos,a.neg,a.nmPx,a.leadPx,a.cut]));
  ok(a.parts>0&&a.chain>0&&a.rel&&a.under,sab+': Parts, Chain and Release stand underneath, '+JSON.stringify([a.parts,a.chain,a.rel,a.under]));
  await pg.click('#insight .ins2-neg'); const b=await read();
  const card0=e.card.split('Reflection:')[0].trim();
  ok(b.pressed==='false,true'&&b.lead===e.impact&&b.text.includes(card0),sab+': a tap on the saboteur shows the shadow text, '+b.lead);
  await pg.evaluate(()=>render()); ok((await read()).pressed==='false,true',sab+': a repaint keeps the side that was opened');
  await pg.click('#insight .ins2-pos'); const c=await read();
  ok(c.pressed==='true,false'&&c.lead===a.lead,sab+': a tap on the archetype returns');
  await pg.focus('#insight .ins2-neg'); await pg.keyboard.press('Enter'); const d=await read();
  await pg.focus('#insight .ins2-pos'); await pg.keyboard.press('Space'); const d2=await read();
  ok(d.pressed==='false,true'&&d2.pressed==='true,false',sab+': Enter and Space work the two buttons');
  await pg.click('#insight .ins2-neg');}
 await pg.evaluate(()=>pick('Micromanager')); ok(((await read()).pressed)==='true,false','a new selection opens on the archetype again');
 /* a saboteur with two archetypes takes the higher expression; one with none reads as before */
 const all=await pg.evaluate(()=>{const out={two:[],none:[]};
  for(let pi=0;pi<PEOPLE.length;pi++){loadP(pi);setTab(TAB.FIELD);const r=computeSeen();if(r.unread)continue;
   for(const s of r.sabs){const rows=ARCH18.filter(x=>x[1]===s.nm).map(x=>x[0]==='Outlaw'?'Rebel':x[0]).filter(a=>ARCH.some(y=>y.nm===a));
    const k=rows.length>1?'two':!rows.length?'none':null; if(!k||out[k].some(o=>o.sab===s.nm))continue;
    S.pin=s;railInsight(r);const b=document.querySelector('#insight .ins2');
    let best=null; rows.forEach(a=>{const ex=archExpr(ARCH.map(y=>y.nm).indexOf(a));if(!best||ex>best.ex)best={a,ex};});
    out[k].push({sab:s.nm,who:PEOPLE[pi].nm,want:best&&best.a,got:b?b.querySelector('.ins2-nm').textContent:null,paged:!!document.querySelector('#insight #insrd .ins-pg')});}}
  return out;});
 console.log('  two archetypes: '+JSON.stringify(all.two.map(o=>o.sab+'>'+o.got))+'  unpaired: '+JSON.stringify(all.none.map(o=>o.sab)));
 ok(all.two.length>0&&all.two.every(o=>o.got===o.want),'two archetypes: the higher real expression is the one shown, '+JSON.stringify(all.two));
 ok(all.none.length>0&&all.none.every(o=>o.got===null&&o.paged),'unpaired: single sided, the paged reading as before, '+JSON.stringify(all.none));
 /* 22 December follow up: an archetype press opens the same panel, the voice reads the open side, the text takes the rail scale */
 await pg.evaluate(()=>{for(let i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='Lance 15'){loadP(i);break;} setTab(TAB.FIELD); pick('Victim'); hitPress({k:'arch',j:ARCH.findIndex(a=>a.nm==='Warrior')},{shiftKey:false});});
 await pg.waitForTimeout(100);
 const w=await read();
 ok(w.pair&&w.names.join()==='Warrior,Micromanager'&&w.pressed==='true,false','a Warrior press opens the pair, the archetype open, '+JSON.stringify([w.names,w.pressed,w.name]));
 const scale=await pg.evaluate(()=>['.ins2-kd','.ins2-nm','.ins2-txt p.ins2-lead','.ins2-txt p:not(.ins2-lead)'].map(q=>{const e=document.querySelector('#insight '+q);return e?parseFloat(getComputedStyle(e).fontSize):0;}));
 ok([13,19,19,15.5].every((px,i)=>Math.abs(scale[i]-px*1.07)<0.01),'the block text takes the rail scale at 1920, '+JSON.stringify(scale));
 const say=()=>pg.evaluate(()=>{const keep=[stkSaySpeak,fieldSayRead],got=[]; stkSaySpeak=c=>got.push(c.join(' ')); fieldSayRead=()=>computeSeen();
  STK_SAY.fsel=insSelNow(); STK_SAY.mode=''; fieldSayGo(0,true); stkSaySpeak=keep[0]; fieldSayRead=keep[1]; STK_SAY.fsel=null;
  return {said:got.join(' ').replace(/\s+/g,' '),shown:[...document.querySelectorAll('#insight .ins2-txt p')].map(p=>p.textContent).join(' ').replace(/\s+/g,' ')};});
 for(const [from,go] of [['an archetype press',null],['a saboteur press','Micromanager']]){
  if(go)await pg.evaluate(n=>pick(n),go);
  for(const side of ['pos','neg']){
   if((await read()).pair)await pg.click('#insight .ins2-'+side);
   const v=await say();
   ok(v.shown&&v.said.startsWith(v.shown),from+': the voice reads the open '+side+' side, said "'+v.said.slice(0,80)+'"');}}
 const safe=await pg.evaluate(()=>{for(let i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='Lance 15'){loadP(i);break;} setTab(TAB.FIELD);
  const real=insCtx; insCtx=function(){const c=real();c.safe=true;return c;};
  pick('Victim'); const out={pair:!!document.querySelector('#insight .ins2'),paged:!!document.querySelector('#insight #insrd .ins-pg')};
  insCtx=real; return out;});
 ok(!safe.pair&&safe.paged,'the safety check keeps the reading that carries the safety line, '+JSON.stringify(safe));
 ok(errs.length===0,'no page errors, '+errs.slice(0,3).join(' | '));
 }catch(e){F++; console.log('  FAIL  the gate threw: '+(e&&e.stack||e));}
 await browser.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);})();
