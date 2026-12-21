/* ============================================================
   THE FIELD, FINISHED AGAINST THE APPROVED COMP. node tests/fieldnight.js

   21 December night list, rule 328, his words of the Field: "a lot of links not
   working... And it doesn't look complete yet." The comp is round 14
   (lookdev/design_studio/approved_targets/flat_flat_r14_field.png); the audit
   that measured the live Field against it is DESIGN_AUDIT.md, Field rows.

   WHAT IT HOLDS
     LAYERS  the layer row's on state is black with a white mark and the off
             state is white with a black mark (rules 141 and 221). The Field's
             own override once forced the on state white and the off mark grey.
             Masks included: it is live (3df1c8382) and inverts like the rest.
     ROWS    no dead control on the Field's left rail. Every row, on a read
             person and on a person with nothing read, is a button and opens a
             reading (a card or the Insight) when pressed; a row with no data
             opens a plain not-read statement. That covers Positive and Negative,
             which were carriers that opened nothing, Energy, Action, Balance,
             Flow, and the seven Flow swatches.
     COMP    the differences from the comp that this pass fixed, one check each:
             the Radiance bar is the dark gold of the comp and not black; the pole
             a pair leans to is set in the ink and the other is not; the reading
             card a row opens is white on the plate, with no gold wash (Snow has
             no cream).
     CLEAN   no page error and no console error across all of it.
   Proved red on trunk before the change: see tests/floors.json, fieldnight.
   ============================================================ */
'use strict';
const path=require('path');

async function fieldNightGate(browser,FILE,ok,booted){
 const pg=await browser.newPage({viewport:{width:1920,height:1080}});
 const errs=[];
 pg.on('pageerror',e=>errs.push('pageerror '+String(e.message).slice(0,160)));
 pg.on('console',m=>{ if(m.type()==='error'&&!/Failed to load resource|net::ERR|favicon/i.test(m.text()))errs.push('console '+m.text().slice(0,160)); });
 await pg.goto(FILE); await booted(pg);
 const who=async nm=>{ await pg.evaluate(nm=>{const i=PEOPLE.findIndex(x=>x.nm===nm);loadP(i<0?0:i);setTab(TAB.FIELD);S.pin=null;
   try{rdClose();}catch(e){} render();
   if(document.body.classList.contains('lshut')){var f=document.getElementById('lfold');if(f)f.click();}},nm);
  await pg.waitForTimeout(700); };

 /* ---------- LAYERS ---------- */
 await who('Sofia');
 const look=()=>pg.evaluate(()=>[...document.querySelectorAll('#lbrow .lb')].map(b=>({k:b.getAttribute('data-lb'),
   on:b.getAttribute('aria-pressed'),lock:b.hasAttribute('data-lock'),
   face:getComputedStyle(b,'::before').backgroundColor,ink:getComputedStyle(b).color,edge:getComputedStyle(b,'::before').borderTopColor})));
 await pg.waitForTimeout(450);
 const L0=await look();
 ok(L0.length===6,'the layer row has its six buttons, '+L0.length);
 const BLACK='rgb(27, 23, 20)', WHITE='rgb(255, 255, 255)';
 const free=L0.filter(b=>!b.lock);
 ok(free.length>=5,'at least the five layers the seeded plan sees are pressable, '+free.map(b=>b.k));
 ok(free.every(b=>b.on==='true'&&b.face===BLACK&&b.ink===WHITE&&b.edge===BLACK),
  'LAYERS on a fresh Field every layer is pressed: black button, white mark, black edge, '+JSON.stringify(free.map(b=>[b.k,b.face,b.ink,b.edge])));
 const mk=L0.filter(b=>b.k==='masks')[0];
 ok(mk&&mk.on==='true'&&mk.face===BLACK&&mk.ink===WHITE,'LAYERS Masks is pressed and inverted like the others, '+JSON.stringify(mk));
 for(const k of ['fetters','masks','hyper']){
  await pg.evaluate(k=>document.querySelector('#lbrow [data-lb="'+k+'"]').click(),k);
  await pg.waitForTimeout(700);
  const b=(await look()).filter(x=>x.k===k)[0];
  ok(b.on==='false'&&b.face===WHITE&&b.ink===BLACK,'LAYERS pressing '+k+' inverts it to a white button with a black mark (not grey), '+JSON.stringify(b));
  await pg.evaluate(k=>document.querySelector('#lbrow [data-lb="'+k+'"]').click(),k);
  await pg.waitForTimeout(700);
  const c=(await look()).filter(x=>x.k===k)[0];
  ok(c.on==='true'&&c.face===BLACK&&c.ink===WHITE,'LAYERS and pressing it again turns it black with a white mark, '+JSON.stringify(c));}
 /* a pressed layer under a mouse stays black */
 await pg.hover('#lbrow [data-lb="saboteurs"]'); await pg.waitForTimeout(450);
 const hv=(await look()).filter(x=>x.k==='saboteurs')[0];
 ok(hv.face===BLACK&&hv.edge===BLACK,'LAYERS a pressed layer stays black under a mouse, '+JSON.stringify(hv));
 await pg.mouse.move(0,0);

 /* ---------- ROWS ---------- */
 const rowPass=async nm=>{
  await who(nm);
  const n=await pg.evaluate(()=>document.querySelectorAll('#frows .fr-r,#frows .fr-sw').length);
  ok(n>=24,'ROWS '+nm+': the rail has its 17 rows and 7 flow swatches, '+n);
  const dead=await pg.evaluate(()=>[...document.querySelectorAll('#frows .fr-r,#frows .fr-sw')].filter(e=>
    !(e.tagName==='BUTTON'||e.getAttribute('role')==='button')).map(e=>e.getAttribute('aria-label')));
  ok(!dead.length,'ROWS '+nm+': every row is a button, not a carrier that does nothing, dead: '+(dead.join('; ')||'none'));
  const out=[];
  for(let k=0;k<n;k++){
   await who(nm);
   const info=await pg.evaluate(k=>{const e=document.querySelectorAll('#frows .fr-r,#frows .fr-sw')[k];
    const sig=()=>{let s=null;try{s=insSelNow();}catch(x){}
     const c=document.querySelector('#rpanel .rd-card');
     return {card:!!(c&&c.offsetWidth>0),sel:s?s.kind+':'+(s.nm||''):''};};
    const before=sig();
    return {lab:e.getAttribute('aria-label')||e.className,before};},k);
   await pg.evaluate(k=>document.querySelectorAll('#frows .fr-r,#frows .fr-sw')[k].click(),k);
   await pg.waitForTimeout(500);
   const after=await pg.evaluate(()=>{let s=null;try{s=insSelNow();}catch(x){}
    const c=document.querySelector('#rpanel .rd-card'), ins=document.getElementById('insight');
    const vis=e=>e&&e.offsetWidth>0&&e.offsetHeight>0;
    return {card:vis(c),cardText:vis(c)?c.innerText.replace(/\s+/g,' ').trim():'',sel:s?s.kind+':'+(s.nm||''):'',
     insText:vis(ins)?ins.innerText.replace(/\s+/g,' ').trim().slice(0,80):''};});
   const opened=(after.card&&after.cardText.length>20)||(after.sel&&after.sel!==info.before.sel&&after.insText.length>20);
   const lab=info.lab;
   if(!opened)out.push(lab+' -> '+JSON.stringify(after).slice(0,120));
   /* a row that has nothing read opens a plain statement of that, not an empty card */
   if(/not read/.test(lab)&&after.card&&!/not read|nothing|no .* yet|not yet|0%|none/i.test(after.cardText))out.push(lab+' opens no not-read statement: '+after.cardText.slice(0,80));}
  ok(!out.length,'ROWS '+nm+': every row and swatch opens a reading, and a row with no data says it is not read; dead: '+(out.join(' | ')||'none'));};
 await rowPass('Sofia');
 /* a person with nothing read, if the roster has one, and a second read person */
 const blank=await pg.evaluate(()=>{for(const p of PEOPLE){try{loadP(PEOPLE.indexOf(p));setTab(TAB.FIELD);const r=computeSeen();if(r&&r.unread)return p.nm;}catch(e){}}return null;});
 if(blank)await rowPass(blank);
 await rowPass('James');

 /* ---------- COMP ---------- */
 await who('Sofia');
 const c=await pg.evaluate(()=>{
  const lum=c=>{const m=String(c).match(/[\d.]+/g)||[0,0,0], k=/^color\(/.test(String(c))?255:1;return k*(.2126*m[0]+.7152*m[1]+.0722*m[2]);};
  const rad=[...document.querySelectorAll('#frows .fr-r')].filter(e=>/^Radiance/.test(e.getAttribute('aria-label')))[0];
  const fill=rad&&rad.querySelector('.fr-b i'), vit=[...document.querySelectorAll('#frows .fr-r')].filter(e=>/^Vitality/.test(e.getAttribute('aria-label')))[0];
  const pairs=['CQ','Shadow','Positive','Negative','Masculine','Feminine'].map(n=>{
   const e=[...document.querySelectorAll('#frows .fr-r')].filter(x=>(x.getAttribute('aria-label')||'').indexOf(n+',')===0)[0];
   return e?[n,e.classList.contains('lit'),getComputedStyle(e.querySelector('.fr-n')).color,e.getAttribute('aria-label')]:[n,null];});
  return {radBg:fill?getComputedStyle(fill).backgroundColor:null,radLum:fill?lum(getComputedStyle(fill).backgroundColor):-1,
   vitBg:vit?getComputedStyle(vit.querySelector('.fr-b i')).backgroundColor:null,pairs};});
 ok(c.radBg&&c.radLum>45,'COMP the Radiance bar is the comp\'s dark gold, not black, '+c.radBg+' lum '+Math.round(c.radLum));
 const leanOf=(a,b)=>{const x=c.pairs.filter(p=>p[0]===a)[0],y=c.pairs.filter(p=>p[0]===b)[0];return [x,y];};
 for(const [a,b] of [['CQ','Shadow'],['Positive','Negative'],['Masculine','Feminine']]){
  const [x,y]=leanOf(a,b);
  const lit=[x,y].filter(p=>p[1]);
  ok(lit.length===1&&lit[0][2]==='rgb(27, 23, 20)'&&[x,y].filter(p=>!p[1]).every(p=>p[2]!=='rgb(27, 23, 20)'),
   'COMP in '+a+' / '+b+' the pole it leans to is set in the ink and the other is not, '+JSON.stringify([x,y]));}
 await pg.evaluate(()=>{const e=[...document.querySelectorAll('#frows .fr-r')].filter(x=>/^Ignorance/.test(x.getAttribute('aria-label')))[0];e.click();});
 await pg.waitForTimeout(600);
 const card=await pg.evaluate(()=>{const e=document.querySelector('#rpanel .rd-card');
  return e?{bg:getComputedStyle(e).backgroundColor,sh:getComputedStyle(e).boxShadow}:null;});
 ok(card&&card.bg==='rgb(255, 255, 255)','COMP the reading a row opens is a white card on the plate, no gold wash, '+JSON.stringify(card));

 ok(errs.length===0,'CLEAN no page error or console error on the Field, '+errs.slice(0,3).join(' | '));
 await pg.close();}

module.exports={fieldNightGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const {FULL_SIGHT,LCOL_SEED}=require('./seed.js');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++;} else {FAIL++; console.log('  FAIL '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000}); }catch(e){}
  try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   await p.waitForTimeout(120); }catch(e){}
  try{ await p.waitForFunction(()=>typeof enterOver!=='function'||enterOver(),null,{timeout:4000}); }catch(e){}};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  require('./net.js').guardBrowser(browser);
  browser.newPage=(orig=>async function(...a){const pg=await orig.apply(browser,a);
   await pg.addInitScript(LCOL_SEED); await pg.addInitScript(FULL_SIGHT); return pg;})(browser.newPage);
  console.log('\n=== the Field against the approved comp: layers, rows, no dead control ===');
  try{ await fieldNightGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
