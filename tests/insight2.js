#!/usr/bin/env node
/* THE TWO SIDED INSIGHT, 22 December. Owner: "the insight panel needs to have both charges... showing the opposites on both
   sides at the same time", positive first. A saboteur ARCH18 pairs with an archetype draws both, the archetype open; a tap
   swaps to the shadow text; the lean bar weighs saboteur weight against archetype expression with no number. Unpaired
   saboteurs and the safety check read as before. RE-RULED 25 December, owner: "That feels like it's a lot. Right? So what if those
   were tabs? One was an archetype tab, one was a saboteur tab", and of the words "it reads sterile. It doesn't read like it's
   attempting to understand me". One name at a time under two tabs, and SEAQ_SAY's four beats, the last a question. INSIGHT_HTML=file runs it against another build. */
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
    names:[...b.querySelectorAll('.ins2-nm')].map(e=>e.textContent),kinds:[...b.querySelectorAll('.ins2-tab')].map(e=>e.textContent),beats:[...b.querySelectorAll('.ins2-txt p:not(.ins2-own)')].map(e=>e.textContent),
    pressed:[...b.querySelectorAll('button[data-side]')].map(e=>e.getAttribute('aria-pressed')).join(),
    lead:q('.ins2-lead').textContent,text:q('.ins2-txt').textContent,
    lean:lean?{mk:parseFloat(q('.ins2-mk').style.left),txt:lean.textContent,aria:lean.getAttribute('aria-label'),mk0:box('.ins2-mk'),mid:box('.ins2-mid')}:null,
    pos:box('.ins2-pos'),neg:box('.ins2-neg'),markW:parseFloat(getComputedStyle(q('.ins2-art')).width),hue:b.style.getPropertyValue('--c').toLowerCase(),art:[...b.querySelectorAll('.ins2-art path')].map(e=>e.getAttribute('d')).join('|'),tones:[...b.querySelectorAll('.ins2-art path')].map((e,i)=>getComputedStyle(e)[i<2?'fill':'stroke']),pill:document.getElementById('rpanel').style.getPropertyValue('--hzm'),nmPx:parseFloat(getComputedStyle(q('.ins2-nm')).fontSize),
    leadPx:parseFloat(getComputedStyle(q('.ins2-lead')).fontSize),parts:document.querySelectorAll('#inspath .ich-parts .ich-r').length,
    chain:document.querySelectorAll('#inspath .ich:not(.ich-parts) .ich-r').length,rel:!!document.getElementById('bRel'),
    under:document.getElementById('inspath').getBoundingClientRect().top>=b.getBoundingClientRect().bottom-1,
    cut:[...b.querySelectorAll('.ins2-nm')].some(e=>e.scrollWidth>e.clientWidth+1)};});
 const engine=n=>pg.evaluate(n=>{const r=computeSeen(),s=r.sabs.filter(x=>x.nm===n)[0];
  const rows=ARCH18.filter(x=>x[1]===n).map(x=>x[0]==='Outlaw'?'Rebel':x[0]).map(a=>({a,i:ARCH.map(y=>y.nm).indexOf(a)})).filter(x=>x.i>=0);
  rows.forEach(x=>x.ex=archExpr(x.i));
  let best=null; rows.forEach(x=>{if(!best||x.ex>best.ex)best=x;});
  return {w:s?s.w/10:null,arch:best&&best.a,ex:best&&best.ex,pos:best&&SEAQ_SAY.arch[best.a],neg:SEAQ_SAY.sab[KB_KEY(n)],n:rows.length};},n);
 for(const [sab,arch] of [['Micromanager','Warrior'],['Victim','Magician']]){
  ok(await pg.evaluate(n=>pick(n),sab),sab+' is running on Lance 15');
  const e=await engine(sab), a=await read();
  ok(a.pair&&a.names.join()===arch&&a.kinds.join()==='Archetype,Saboteur',sab+': two tabs, and only the open one is named, '+JSON.stringify(a.names));
  if(!a.pair)continue;
  ok(a.pressed==='true,false'&&a.beats.join('|')===e.pos.join('|')&&!a.text.includes(e.neg[0]),sab+': the archetype is open first, all four beats, '+a.lead);
  ok(!a.paged&&a.dots===0,sab+': no paged reading and no pager under the pair');
  const lean=e.w/(e.w+e.ex);
  console.log('  PAIR  '+arch+' / '+sab+': saboteur weight '+e.w.toFixed(3)+', archetype expression '+e.ex.toFixed(3)+', lean '+lean.toFixed(3)+' toward '+(lean>0.5?sab:arch));
  ok(a.lean&&Math.abs(a.lean.mk-lean*100)<0.01,sab+': the marker is saboteur/(saboteur+archetype), '+(a.lean&&a.lean.mk)+' against '+lean*100);
  ok(a.lean&&(lean>0.5)===(a.lean.mk0.x+a.lean.mk0.w/2>a.lean.mid.x+a.lean.mid.w/2),sab+': the marker sits on the side the figures say');
  ok(a.lean&&!/\d/.test(a.lean.txt+a.lean.aria),sab+': no number on the bar, '+(a.lean&&a.lean.aria));
  ok(Math.abs(a.pos.y-a.neg.y)<1&&a.pos.x<a.neg.x&&a.pos.h>=40&&a.markW===44&&Math.round(a.lean.mk0.w)===10&&Math.abs(a.nmPx-19*1.07)<0.01&&Math.abs(a.leadPx-19*1.07)<0.01&&!a.cut,
   sab+': the comp measures, two tabs on one line, 44 mark, 10 marker, 19 name and lead at the rail scale, '+JSON.stringify([a.pos,a.neg,a.nmPx,a.leadPx,a.cut]));
  ok(a.parts>0&&a.chain>0&&a.rel&&a.under,sab+': Parts, Chain and Release stand underneath, '+JSON.stringify([a.parts,a.chain,a.rel,a.under]));
  await pg.click('#insight .ins2-neg'); const b=await read();
  /* 25 December, owner: "we want to use the symbolic icons with the monochromatic colors ... Right now these are all gold". Each side its
     own drawing in its own seat's hue, three tones of it, and the pill in the same hue */
  const own=await pg.evaluate(([s,a])=>{const c=insColFor({kind:'sab',nm:s},computeSeen()),d=seatCol(ARCH.find(x=>x.nm===a).b);return {neg:c.toLowerCase(),pos:d.toLowerCase(),negP:insHzFamily(c)[1],posP:insHzFamily(d)[1]};},[sab,arch]);
  ok(a.hue===own.pos&&b.hue===own.neg&&a.art!==b.art&&new Set(a.tones).size===3&&b.tones.filter(t=>t&&t!=='none').length<=1&&a.pill===own.posP&&b.pill===own.negP,sab+': each side its own symbol, the archetype in three tones, the saboteur one plain line, the pill the same hue, '+JSON.stringify([a.hue,b.hue,own,a.tones,a.pill,b.pill]));
  ok(b.pressed==='false,true'&&b.names.join()===sab&&b.beats.join('|')===e.neg.join('|'),sab+': a tap on the saboteur tab names it and says its four beats, '+b.lead);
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
    out[k].push({sab:s.nm,who:PEOPLE[pi].nm,want:best&&best.a,got:b?b.querySelector('.ins2-nm').textContent:null,tabs:b?b.querySelectorAll('.ins2-tab').length:-1,lean:!!(b&&b.querySelector('.ins2-lean')),beats:b?[...b.querySelectorAll('.ins2-txt p:not(.ins2-own)')].map(e=>e.textContent):[],art:!!(b&&b.querySelector('.ins2-art')),said:insPairPages({kind:'sab',nm:s.nm},r)?insPairPages({kind:'sab',nm:s.nm},r)[0].paras[0].segs[0].text:'',paged:!!document.querySelector('#insight #insrd .ins-pg')});}}
  return out;});
 console.log('  two archetypes: '+JSON.stringify(all.two.map(o=>o.sab+'>'+o.got))+'  unpaired: '+JSON.stringify(all.none.map(o=>o.sab)));
 ok(all.two.length>0&&all.two.every(o=>o.got===o.want),'two archetypes: the higher real expression is the one shown, '+JSON.stringify(all.two));
 /* RE-RULED 25 December, the owner on the paged words: "it doesn't read human ... it reads sterile". One on its own is the same panel */
 const off=all.none.filter(o=>!o.got||o.tabs!==0||o.lean||o.paged||!o.art||o.beats.length!==4||!/\?$/.test(o.beats[3])||o.said!==o.beats.join(' '));
 ok(all.none.length>=30&&!off.length,'unpaired: the same panel with no tabs and no lean, its own mark, four beats, and the voice says them, '+all.none.length+' seen, '+JSON.stringify(off.slice(0,3)));
 /* 22 December follow up: an archetype press opens the same panel, the voice reads the open side, the text takes the rail scale */
 await pg.evaluate(()=>{for(let i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='Lance 15'){loadP(i);break;} setTab(TAB.FIELD); pick('Victim'); hitPress({k:'arch',j:ARCH.findIndex(a=>a.nm==='Warrior')},{shiftKey:false});});
 await pg.waitForTimeout(100);
 const w=await read();
 ok(w.pair&&w.names.join()==='Warrior'&&w.pressed==='true,false','a Warrior press opens the pair, the archetype open, '+JSON.stringify([w.names,w.pressed,w.name]));
 const scale=await pg.evaluate(()=>['.ins2-tab','.ins2-nm','.ins2-txt p.ins2-lead','.ins2-txt p:not(.ins2-lead)'].map(q=>{const e=document.querySelector('#insight '+q);return e?parseFloat(getComputedStyle(e).fontSize):0;}));
 /* the reading itself is 17 flat, rule 322 */
 ok([15*1.07,19*1.07,19*1.07,17].every((px,i)=>Math.abs(scale[i]-px)<0.01),'the block text takes the rail scale at 1920, '+JSON.stringify(scale));
 const say=()=>pg.evaluate(()=>{const keep=[stkSaySpeak,fieldSayRead],got=[]; stkSaySpeak=c=>got.push(c.join(' ')); fieldSayRead=()=>computeSeen();
  STK_SAY.fsel=insSelNow(); STK_SAY.mode=''; fieldSayGo(0,true); stkSaySpeak=keep[0]; fieldSayRead=keep[1]; STK_SAY.fsel=null;
  return {said:got.join(' ').replace(/\s+/g,' ').replace(/^This is [^.]{1,40}, an example\. /,''),shown:[...document.querySelectorAll('#insight .ins2-txt p:not(.ins2-own)')].map(p=>p.textContent).join(' ').replace(/\s+/g,' ')};});
 for(const [from,go] of [['an archetype press',null],['a saboteur press','Micromanager']]){
  if(go)await pg.evaluate(n=>pick(n),go);
  for(const side of ['pos','neg']){
   if((await read()).pair)await pg.click('#insight .ins2-'+side);
   const v=await say();
   ok(v.shown&&v.said.startsWith(v.shown),from+': the voice reads the open '+side+' side, said "'+v.said.slice(0,80)+'"');}}
 /* the words themselves, every pair: four beats, a question last, spoken to the person, and none of the record's voice */
 const words=await pg.evaluate(()=>{const bad=[],A=SEAQ_SAY.arch,S=SEAQ_SAY.sab,REC=/this is one possible pattern|the record|\baddress|\bcharge\b|saboteur|archetype|is available|on file|--|\u2014|you (always|never)\b/i;
  ARCH18.forEach(x=>{const a=x[0]==='Outlaw'?'Rebel':x[0]; if(ARCH.some(y=>y.nm===a)&&(!A[a]||!S[KB_KEY(x[1])]))bad.push('no words '+x[0]+'/'+x[1]);});
  ALL_SAB.forEach(x=>{const k=KB_KEY(Array.isArray(x)?x[0]:x.nm||x);if(!S[k])bad.push('no words '+k);}); CHILD.forEach(c=>{if(!SEAQ_SAY.long[c.nm])bad.push('no long '+c.nm);});
  const all=Object.entries(A).concat(Object.entries(S),Object.entries(SEAQ_SAY.long)), one=new Set(all.map(x=>x[1].join())); if(one.size!==all.length)bad.push('two share their words');
  all.forEach(([k,v])=>{const t=v.join(' '); if(v.length!==4||!/\?$/.test(v[3])||v.slice(0,3).some(z=>/\?/.test(z)))bad.push('beats '+k); if(REC.test(t)||INS_BAN.test(t))bad.push('voice '+k+' '+(REC.exec(t)||INS_BAN.exec(t))[0]); if(!/\byou/i.test(t))bad.push('you '+k);
   if(typeof srcVetLine==='function')if(/, (and|or) (what|how|who|which|have|where|why)\b/i.test(v[3]))bad.push('two questions '+k); v.forEach(z=>{const q=srcVetLine(z,{kind:'define'});if(q&&q.ok===false)bad.push('vet '+k+': '+JSON.stringify(q).slice(0,120));});});
  return {n:all.length,bad};});
 ok(words.n===70&&words.bad.length===0,'the readings speak to the person, '+JSON.stringify(words));
 const own=await pg.evaluate(()=>{const keep=insPairOwn;insPairOwn=()=>'You wrote: "I redid it myself."';pick('Micromanager');document.querySelector('#insight .ins2-neg').click();
  const o={p:(document.querySelector('.ins2-txt p')||{}).className,said:insPairPages(insSelNow(),computeSeen())[0].paras[0].segs[0].text};insPairOwn=keep;return o;});
 ok(own.p==='ins2-own'&&!/redid it myself/.test(own.said),'their own entry comes first on the page and is not spoken, '+JSON.stringify(own).slice(0,160));
 const drawn=await pg.evaluate(()=>{const v=Object.values(PAIR_ART);return {n:v.length,uniq:new Set(v.map(x=>x[2])).size,miss:Object.keys(SEAQ_SAY.arch).filter(k=>!PAIR_ART[k]||PAIR_ART[k].length!==3)};});
 ok(drawn.uniq===drawn.n&&!drawn.miss.length,'every archetype with a reading has its own drawing, '+JSON.stringify(drawn));
 /* THE SABOTEUR SIGNS, 25 December: one table in the Engine, every saboteur in it, no two alike, and Insight and
    Achievements draw the very same line. His words: "They're not symbolically meaningful." */
 const sign=await pg.evaluate(()=>{const has=typeof SAB_SIGN!=='undefined'; if(!has)return {has};
  const v=Object.values(SAB_SIGN), nm=ALL_SAB.map(s=>s.nm).concat(Object.keys(SEAQ_SAY.sab));
  const two=nm.filter(n=>{const d=document.createElement('div');d.innerHTML=insPairMark({key:KB_KEY(n)},'neg');const q=d.querySelectorAll('path');
   return q.length!==1||q[0].getAttribute('d')!==achSabIc(n);});
  return {has,n:v.length,uniq:new Set(v).size,miss:nm.filter(n=>!sabSign(n)),two};});
 ok(sign.has&&sign.n>=49&&sign.uniq===sign.n&&!sign.miss.length&&!sign.two.length,'every saboteur has one sign, its own, the same on Insight and Achievements, '+JSON.stringify(sign));
 const ink=await pg.evaluate(()=>{const d=document.createElement('div');d.innerHTML=insPairMark({key:'victim'},'neg');const h=document.querySelector('#insight .ins2')||document.querySelector('#insight');d.style.setProperty('--cd','#234');h.appendChild(d);
  const c=getComputedStyle(d.querySelector('path'));const o={fill:c.fill,w:c.strokeWidth,s:c.stroke};d.remove();return o;});
 ok(ink.fill==='none'&&parseFloat(ink.w)>1&&ink.s!=='none','a sign is one line and never a fill, '+JSON.stringify(ink));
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
