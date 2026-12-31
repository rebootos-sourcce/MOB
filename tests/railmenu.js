/* ============================================================
   THE FIELD'S READINGS, GATED. node tests/railmenu.js, and called from
   tests/functional.js so a full run holds it through the same code.

   His words, in the order they landed (TASKS.md):
     OT  "coherence just changes CQ, decoherence changes to DQ ... Energy is
         yellow. Awareness is Indigo will is blue ... benign malignant, I want
         a halo and a pitchfork."
     PC  "don't use a symbols by themselves they look really bad"
     PO  every label, symbol and term shows its plain meaning where it stands.

   NAMED CHANGE, 27 December. This held the round dials and bars. On 26
   December the owner took the dials off the phone ("those are the old
   buttons"; DECISIONS.md: "A phone draws the picture, the list and the Insight
   panel. The computer keeps its slim rows."), and above 900 the rows of
   ui/component.js fieldRows have stood in their place since 19 December. So no
   width draws a dial, and every reading is held on the slim rows instead, at
   1600 and at 901. The dials' own drawing (the swing, the pull stripe, the
   ring fill) went with them and is not checked. The phone holds that nothing
   of either is drawn and that each row of its list opens in the Insight panel.

     RM1   fifteen readings and seven seats, in order, one left edge and width
     RM4   each row holds the engine's own figure and says it as a word and
           dots, no number on the face (28 December, approved)
     RM5   a positive lean carries the halo and a negative one the pitchfork
     RM6   each row's colour
     RM7   no mark stands alone
     RM8   every row carries its plain meaning
     RM9   every row is a button a keyboard reaches, in order, and each opens
     RM10  every door is at least 44 by 44
     RM11  no sideways scroll, no word cut
     RM12  an unread field prints no figure and fills nothing
     RM13  the seven seats say what each lets through
     RM14  the phone
   ============================================================ */
const ROWS=[
 /* name, meaning's context, what its press opens */
 ['CQ','rail','Core'],['Shadow','rail','Core'],
 /* one row of words each since 28 December, named for the side it leans to */
 ['Lean','rail','Orientation'],['Side','rail','Balance'],
 ['Vitality','rail','Energy'],['Awareness','rail','Energy'],['Will','rail','Energy'],['Radiance','rail','Energy'],
 ['Awareness','gate','Awareness'],['Detachment','gate','Detachment'],['Intention','gate','Intention'],
 ['Ignorance','gate','Ignorance'],['Attachment','gate','Attachment'],['Aversion','gate','Aversion'],
 ['Flow','rail','Flow']];
const SEATS=7;
async function railMenuGate(browser,FILE,ok,booted){
 const SWEEP=async pg=>pg.waitForTimeout(await pg.evaluate(()=>
  (typeof ENTER_SPAN==='number'?ENTER_SPAN:600)+9*(typeof ENTER_STAGGER==='number'?ENTER_STAGGER:62)+400));
 const open=async(w,h)=>{
  const phone=w<600;
  const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:phone,hasTouch:phone,reducedMotion:'reduce'});
  const pg=await ctx.newPage(), err=[]; pg.on('pageerror',e=>err.push(e.message));
  /* by the seed in tests/seed.js and not by a setItem at document start: a
     store touched that early can be one the browser never connected */
  const {FULL_SIGHT,LCOL_SEED}=require('./seed.js'); await pg.addInitScript(LCOL_SEED); await pg.addInitScript(FULL_SIGHT);
  await pg.goto(FILE); await booted(pg);
  const load=async nm=>{await pg.evaluate(nm=>{var i=PEOPLE.findIndex(x=>x.nm===nm); if(i<0)i=0;
    loadP(i); setTab(TAB.FIELD);
    if(document.body.classList.contains('lshut')){var f=document.getElementById('lopen'); if(f)f.click();}
    render();},nm); await SWEEP(pg);};
  return {ctx,pg,err,load};};
 /* what a press opened, read off the Insight column. Cleared first, so the last reading cannot pass for this one */
 const clear=async pg=>{await pg.evaluate(()=>{if(typeof rdClose==='function')rdClose(); S.pin=null; if(typeof TIP!=='undefined')TIP.hide(); render();}); await pg.waitForTimeout(150);};
 const insight=pg=>pg.evaluate(()=>(document.getElementById('rpanel').innerText||'').replace(/\s+/g,' '));
 const drawn=pg=>pg.evaluate(()=>{const vis=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
  return {dials:[...document.querySelectorAll('#fdock .rb-orb,#fdock .rb2,#fdock .rbar')].filter(vis).length,
   rows:[...document.querySelectorAll('#frows .fr-r,#frows .fr-sw')].filter(vis).length};});
 const READ=()=>{
  const vis=e=>e.getClientRects().length>0;
  return [...document.querySelectorAll('#frows .fr-r')].filter(vis).map(e=>{const r=e.getBoundingClientRect(), n=e.querySelector('.fr-n'), ic=e.querySelector('.fr-i svg');
   const pr=document.createElement('i'); pr.style.color='var(--c)'; e.appendChild(pr); const c=getComputedStyle(pr).color; pr.remove();
   const p=e.getAttribute('data-pct'), fv=e.querySelector('.fr-v');
   return {tag:e.tagName, nm:n.textContent.trim(), v:p===null?'\u2013':p+'%', face:e.textContent, word:(e.querySelector('.stw-w')||{}).textContent||'',
    nv:(e.querySelector('.nv5')||{getAttribute:()=>''}).getAttribute('data-nv'), dash:fv?fv.textContent.trim():'', c,
    ic:!!ic&&ic.getBoundingClientRect().width>0, d:ic&&ic.querySelector('path')?ic.querySelector('path').getAttribute('d'):'',
    tip:e.getAttribute('data-tip')||'', aria:e.getAttribute('aria-label')||'', l:Math.round(r.left), wd:Math.round(r.width), h:r.height, top:r.top,
    cut:n.scrollWidth>n.clientWidth+0.5, nt:n.getBoundingClientRect().top, nb:n.getBoundingClientRect().bottom};});};

 for(const [w,h] of [[1600,1000],[901,1000]]){
  const tag=w+': ';
  const {ctx,pg,err,load}=await open(w,h);
  try{
  await load('Tomas');
  /* the six moves need evidence a seed story does not carry; the engine's own accumulator is poked, and zeroed after */
  await pg.evaluate(()=>{VERPMIX.aware=3;VERPMIX.detach=2;VERPMIX.intent=1;VERPMIX.ignore=1;VERPMIX.attach=2;VERPMIX.averse=3;render();});
  await SWEEP(pg);
  const got=await pg.evaluate(READ), d=await drawn(pg);
  const want=await pg.evaluate(()=>{
   const R=compute(), L=leanRead(R), b=R.balance, bt=b.outMean+b.inMean, masc=bt?b.outMean/bt*100:50;
   const pc=v=>Math.round(v)>0?Math.round(v)+'%':'\u2013';
   const dial=(id)=>[...document.querySelectorAll('#'+id+' .rb-orb')].map(e=>{const v=e.getAttribute('data-v')||'';/* a dial that is read and prints the dash holds a real zero, and its row reads it (31 December) */
     return e.classList.contains('off')?'\u2013':/[1-9]/.test(v)?v:'0%';});
   const fe=document.querySelector('#keylo .rb-flow'), fd=(fe&&fe.getAttribute('data-v'))||'', flow=!fe||fe.classList.contains('off')?'':/[1-9]/.test(fd)?fd:'0%';
   const col=s=>{const i=document.createElement('i'); i.style.color=s; document.body.appendChild(i); const c=getComputedStyle(i).color; i.remove(); return c;};
   const root=col(seatCol('Root')), heart=col(seatCol('Heart'));
   const side=(a,x,y)=>Math.round(a)>50?x:Math.round(a)<50?y:null;
   const lean=side(L.ben,'Leaning positive','Leaning negative')||'Even', bal=side(masc,'Leaning masculine','Leaning feminine')||'Even';
   return {pairs:[lean,bal],figs:[pc(R.CQ),pc(R.lawSQ),Math.round(lean==='Leaning negative'?L.mal:L.ben)+'%',
     Math.round(bal==='Leaning feminine'?100-masc:masc)+'%'].concat(dial('keytop'),
     verpRead().map(v=>fmtPct('gate',v.pct)),[/[0-9]/.test(flow)?flow:'\u2013']),
    cols:[col(getComputedStyle(document.body).getPropertyValue('--accent').trim()),root,lean==='Leaning negative'?root:heart,null,
     col(seatCol('Solar')),col(seatCol('3rd Eye')),col(seatCol('Throat')),null,heart,heart,heart,root,root,root,null],
    halo:RB_IC.halo, fork:RB_IC.negative};});
  ok(d.dials===0,'RM1: '+tag+'no old dial or bar is drawn, '+d.dials);
  const NAMES=ROWS.map((x,i)=>x[0]==='Lean'?want.pairs[0]:x[0]==='Side'?want.pairs[1]:x[0]);
  ok(JSON.stringify(got.map(x=>x.nm))===JSON.stringify(NAMES),'RM1: '+tag+'the fifteen readings, in order, '+got.map(x=>x.nm).join(','));
  ok(new Set(got.map(x=>x.l)).size===1&&new Set(got.map(x=>x.wd)).size===1&&got.every((x,i)=>!i||x.nt>=got[i-1].nb),
   'RM1: '+tag+'one left edge, one width, stacked');
  for(let i=0;i<ROWS.length;i++){
   const [key,cx]=ROWS[i], x=got[i]||{}, nm=NAMES[i], pair=key==='Lean'||key==='Side', at=tag+nm+(cx==='gate'?' (action)':'')+': ';
   const sides=key==='Lean'?['Positive','Negative']:key==='Side'?['Masculine','Feminine']:[nm];
   const say=await pg.evaluate(([n,c])=>unpackOf(n,c),[sides[0],cx]);
   ok(x.v===want.figs[i],'RM4: '+at+'holds the engine\'s own figure, '+x.v+' for '+want.figs[i]);
   ok(!/[0-9%]/.test(x.face||'0'),'RM4: '+at+'and prints no number, '+x.face);
   const fig=/[0-9]/.test(x.v||'')?parseInt(x.v,10):null;
   /* NAMED CHANGE, 31 December: the nerve mark and its five words. A good thing at its top reads open, a load or a
     wrong action at its top reads blocked, and an action is read against the one across from it (verpPair) */
   const table=fig===null||pair?null:await pg.evaluate(([p,load,nm,gate])=>{let v=p,bad=load;
     if(gate){const g=VERP.filter(a=>a.nm===nm)[0];v=verpPair(g.k).pct;bad=g.side==='lower';}
     const s=nerve5Of((bad?v:100-v)/10);return [s.nm,s.k];},[fig,key==='Shadow',nm,cx==='gate']);
   ok(pair?!x.nv&&!x.word:fig===null?x.dash==='\u2013':x.word===table[0]&&x.nv===table[1],'RM4: '+at+'and says it off the table, '+JSON.stringify([x.word,x.nv,table]));
   if(want.cols[i])ok(x.c===want.cols[i],'RM6: '+at+'its own colour, '+x.c+' for '+want.cols[i]);
   ok(x.ic,'RM7: '+at+'its mark stands beside its word');
   ok(!!say&&x.tip.indexOf(say)>=0,'RM8: '+at+'carries its plain meaning, '+JSON.stringify(x.tip.slice(0,80)));
   ok(x.tag==='BUTTON'&&x.aria.indexOf(nm+', ')===0&&(x.v==='\u2013'?/not read$/.test(x.aria):x.aria.indexOf(x.v)>0),'RM9: '+at+'a button that says its name and figure, '+x.aria);
   ok(x.h>=44&&x.wd>=44,'RM10: '+at+'at least 44 by 44, '+x.wd+' by '+x.h);
   ok(x.cut===false,'RM11: '+at+'its word is not cut');
  }
  ok(!!got[2]&&(want.pairs[0]==='Leaning negative'?want.fork:want.halo).indexOf(got[2].d)>=0&&want.halo!==want.fork,'RM5: '+tag+'a positive lean carries the halo and a negative one the pitchfork');
  const sw=await pg.evaluate(()=>{const pass=rbSeatPass(compute().seats), nm=rbSeatNames();
   return [...document.querySelectorAll('#frows .fr-sw')].map((e,i)=>{const r=e.getBoundingClientRect();
    return {ok:e.getAttribute('data-tip')===nm[i]+' lets '+fmtPct('flow',pass[i]*100)+' through.'&&e.getAttribute('aria-label')===nm[i], nm:nm[i], w:r.width, h:r.height, tab:e.getAttribute('tabindex')};});});
  ok(sw.length===SEATS,'RM13: '+tag+'seven seats under Flow, '+sw.length);
  sw.forEach(x=>ok(x.ok&&x.tab==='0'&&x.w>=40&&x.h>=44,'RM13: '+tag+x.nm+' says what it lets through and can be pressed, '+JSON.stringify(x)));
  /* every door opens its own reading */
  for(let i=0;i<ROWS.length+SEATS;i++){
   const seat=i>=ROWS.length, nm=seat?sw[i-ROWS.length]&&sw[i-ROWS.length].nm:NAMES[i], head=seat?'Flow':ROWS[i][2];
   await clear(pg); const was=await insight(pg);
   const el=(await pg.$$('#frows .fr-r,#frows .fr-sw'))[i]; if(el)await el.click(); await pg.waitForTimeout(400);
   const now=await insight(pg);
   ok(now!==was&&now.slice(0,120).indexOf(head)>=0,'RM9: '+tag+'pressing '+nm+(seat?' (seat)':'')+' opens '+head+' in the Insight panel, '+now.slice(0,80));
  }
  /* the keyboard walks them in the same order, and Enter opens */
  await clear(pg);
  await pg.evaluate(()=>document.querySelector('#frows .fr-r').focus());
  const walk=[];
  for(let i=0;i<ROWS.length+SEATS;i++){
   walk.push(await pg.evaluate(()=>[...document.querySelectorAll('#frows .fr-r,#frows .fr-sw')].indexOf(document.activeElement)));
   await pg.keyboard.press('Tab');}
  ok(walk.every((v,i)=>v===i),'RM9: '+tag+'the Tab key walks the rows in reading order, '+walk.join(','));
  await clear(pg); const was=await insight(pg);
  await pg.evaluate(()=>document.querySelector('#frows .fr-r').focus()); await pg.keyboard.press('Enter'); await pg.waitForTimeout(400);
  ok((await insight(pg))!==was,'RM9: '+tag+'Enter on the first row opens its reading');
  /* the rows and seats, not the column's scroll width: the strip of rings below them bleeds 4px by design and
     draws its ink 4px in, so nothing of it is cut */
  ok(await pg.evaluate(()=>{const c=document.getElementById('lpanel').getBoundingClientRect();
    return document.scrollingElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#frows .fr-r,#frows .fr-sw')].every(e=>{const r=e.getBoundingClientRect(); return r.left>=c.left-0.5&&r.right<=c.right+0.5;});}),
   'RM11: '+tag+'no sideways scroll, and every row inside its column');
  await pg.evaluate(()=>{Object.keys(VERPMIX).forEach(k=>{VERPMIX[k]=0;});});
  await load('You'); await clear(pg);
  const un=await pg.evaluate(READ);
  ok(await pg.evaluate(()=>!!compute().unread),'RM12: '+tag+'the blank profile reads as unread');
  ok(un.length===ROWS.length,'RM12: '+tag+'every row still stands, '+un.length);
  un.forEach((x,i)=>ok(x.v==='\u2013'&&x.dash==='\u2013'&&!x.nv&&!x.word&&/, not read$/.test(x.aria),'RM12: '+tag+x.nm+' prints no figure, word or mark, '+JSON.stringify([x.v,x.nv,x.aria])));
  ok(await pg.evaluate(n=>document.querySelectorAll('#frows .fr-sw[data-unread]').length===n,SEATS),'RM12: '+tag+'no seat is claimed');
  }catch(e){ok(false,'RM1: '+tag+'the group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'RM1: '+tag+'no page errors, '+err.join(' | '));
  await ctx.close();}

 /* ---- RM14: the phone ---- */
 {
  const tag='390: ';
  const {ctx,pg,err,load}=await open(390,844);
  try{
  await load('Tomas');
  const d=await drawn(pg);
  ok(d.dials===0&&d.rows===0,'RM14: '+tag+'a phone draws no dial and no slim row, '+JSON.stringify(d));
  /* the list under the picture: its fold opened, and each of the four systems switched on */
  await pg.click('#lpanel .lsec[data-sec=energetics] .lsec-hd'); await pg.waitForTimeout(600);
  for(const k of ['W','E','N','D']){const off=await pg.$('#lpanel .sp-sys[data-sys="'+k+'"]:not(.on)'); if(off){await off.click(); await pg.waitForTimeout(300);}}
  const list=await pg.$$eval('#lpanel button.sp-row',a=>a.filter(e=>e.getClientRects().length).map(e=>({nm:(e.getAttribute('aria-label')||e.textContent).trim(),
   key:e.dataset.sp==='sign'?e.dataset.spv:e.dataset.sp==='gk'?'Gene Key':(e.dataset.sp==='lp'?'Life Path':e.getAttribute('data-tip-k'))})));
  ok(list.length>=15,'RM14: '+tag+'the list carries its readings, '+list.length);
  for(let i=0;i<list.length;i++){
   await clear(pg); const was=await insight(pg);
   const el=(await pg.$$('#lpanel button.sp-row:visible'))[i]; if(el)await el.click(); await pg.waitForTimeout(400);
   const now=await insight(pg);
   ok(now!==was&&now.toLowerCase().indexOf(String(list[i].key).toLowerCase())>=0,'RM14: '+tag+'"'+list[i].nm.slice(0,40)+'" presses and its reading lands in the Insight panel, '+now.slice(0,90));
  }
  }catch(e){ok(false,'RM14: '+tag+'the phone group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'RM14: '+tag+'no page errors, '+err.join(' | '));
  await ctx.close();}}
module.exports={railMenuGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const path=require('path');
 (async()=>{
  const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
  let PASS=0,FAIL=0;
  const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
  const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
   try{await p.waitForTimeout(600); await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
    await p.waitForTimeout(120);}catch(e){}};
  await railMenuGate(browser,FILE,ok,booted);
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);
 })();
}
