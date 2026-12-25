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
     INSIGHT page one of a selected item carries the three sections the comp shows,
           What it is, How it works and The behaviour, each with the engine's own
           text; an item the engine gives no behaviour text leaves that section off
           and nothing stands in for it (rule 6).
   ICONS   the rail's Flow, Shadow (the comp's DQ), Positive, the Energy marks, CQ,
           Negative, Masculine, Feminine, the six Action rows and the six layer-row buttons
           (third pass, 22 December) are the comp's own traced path data, filled in
           the row's colour and not stroked a second time (rule 284), and every
           other surface that draws the same mark reads the same art, so the set
           stays one family (Body's Flow key, the Avatar dials, the plans page).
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
   if(document.body.classList.contains('lshut')){var f=document.getElementById('lopen');/* CHANGED 22 December, owner ruling */if(f)f.click();}},nm);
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
    return {ask:S.tab===TAB.QUESTIONS,card:vis(c),cardText:vis(c)?c.innerText.replace(/\s+/g,' ').trim():'',sel:s?s.kind+':'+(s.nm||''):'',
     insText:vis(ins)?ins.innerText.replace(/\s+/g,' ').trim().slice(0,80):''};});
   const opened=(after.card&&after.cardText.length>20)||(after.sel&&after.sel!==info.before.sel&&after.insText.length>20);
   const lab=info.lab;
   /* CHANGED 25 December: a CQ with no law measured leads to the questions that make it (iqNoCq, ui/intakeui.js) */
   if(!opened&&!(after.ask&&/not read/.test(lab)))out.push(lab+' -> '+JSON.stringify(after).slice(0,120));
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

 /* ---------- INSIGHT: page one carries three sections ---------- */
 const insOf=async nm=>{ await who(nm); await pg.waitForTimeout(500);
  return pg.evaluate(()=>{const scr=document.querySelector('#insrd .ins-scr');
   const secs=scr?[...scr.querySelectorAll('.ins-pg')].map(x=>({reg:x.getAttribute('data-reg'),text:x.querySelector('.ins-p').innerText.replace(/\s+/g,' ').trim()})):[];
   const eng={};(INS_OUT?INS_OUT.pages:[]).forEach(p=>{eng[p.reg]=p.paras.map(q=>q.segs.map(g=>g.text).join(' ')).join(' ').replace(/\s+/g,' ').trim();});
   return {secs,eng,sel:(insSelNow()||{}).nm||''};}); };
 const I1=await insOf('Sofia');
 ok(I1.secs.map(x=>x.reg).join()==='behaviour,how,what','INSIGHT page one shows a day, how it works and then its name (CHANGED 25 December, the layers) for '+I1.sel+', '+I1.secs.map(x=>x.reg));
 ok(I1.secs.length>=3&&I1.secs.every(x=>x.text.length>20)&&I1.eng.behaviour&&I1.secs[0].text.indexOf(I1.eng.behaviour.slice(0,30))===0,
  'INSIGHT the behaviour section is the engine\'s own behaviour text, not filler, '+JSON.stringify(I1.secs.map(x=>x.text.slice(0,40))));
 const room=await pg.evaluate(()=>{const r=document.getElementById('insrd'),pw=document.getElementById('inspgw');
  const last=[...r.querySelectorAll('.ins-scr:first-child .ins-pg')].pop(), lb=last.getBoundingClientRect(), pb=pw.getBoundingClientRect();
  return {gap:Math.round(pb.top-lb.bottom), over:r.scrollHeight>r.clientHeight+1};});
 ok(room.gap>=0&&!room.over,'INSIGHT the three sections end above the pager and nothing is cut, '+JSON.stringify(room));
 const I2=await insOf('James');
 ok(I2.secs.every(x=>x.text.length>0)&&(!!I2.eng.behaviour||!I2.secs.some(x=>x.reg==='behaviour')),
  'INSIGHT '+I2.sel+': a section is on page one only with the engine\'s text, an item with no behaviour text leaves the section off, '+I2.secs.map(x=>x.reg));
 ok(I2.secs.filter(x=>x.reg==='behaviour').every(x=>x.text.indexOf(I2.eng.behaviour.slice(0,30))===0),'INSIGHT '+I2.sel+': a behaviour section shown is the engine\'s behaviour text');

 /* ---------- ICONS: the comp's own traced art ---------- */
 /* sha1 of each mark's path data, layers in order joined by a newline, taken from the approved comp's own
    SVG (lookdev/design_studio/approved_targets/flat_r14_prototype_r14.html, the rail rows' <svg class="gl">) */
 const COMP={flow:'7ba8c0ac15c9d4c66915aeb8eb865dee45f75d5f',shadow:'255774a3eff6d1a921c9a522d05fe49d9f127b0e',
  halo:'d45eb73fbcf38e0d77a1c09bc8a1504b875d93c9',awareness:'06eaf56c6533cb44f25a1f674981f2e6f1b75638',will:'da1b5dafee305ed6a7569db3ea4d365764108a8d',
  cq:'6383c2a2f4b3bc49edd8d0d0122e56d1ac480925',
  negative:'d1786081a968061bfb290086cfd96980ea12170f',
  masc:'bce4ce3054b233cfdc0ac6b6ad8310b5ee54cab4',
  fem:'55fa438faff4fbf00f1d631b2a0dec16a3067219',
  vitality:'735e5b26a7ec2634743dd4fc871e50150cfa3d25',
  rad:'a80a2afadeecd6054ffce63ce18d2ae5c612ba0f',
  aware:'09a9a72ab70b19513eaf8ffc928d7dff6b781ae8',
  detach:'ef58779b0a6cba904201ed24f0190cdbff32f5ce',
  intent:'0e7f7c7ffbb84e09ea2eac71235204504b181c9c',
  ignore:'1be299d4f88783b332edf51c23dcbc2303dfb0f9',
  attach:'555a1b95d911f5b85c20f0d869facf2ea34ff581',
  averse:'be9d68c3cdc512d5802a52de9357ea033546f6f4'};
 const LBCOMP={fetters:'7f4853f5147fb0b6c6fd7c94bebfb780bd89d4a7',saboteurs:'2f419f9bc320bfeb533b887ca30ad0f10bc03d04',complexes:'9435f0c6f3c2461264d4b2cc800a275b20e428f2',hyper:'6cd8f212fe3cfd4e3a0a559a7b7815b3ea4a969a',character:'bf492835bff210dec3a124f9fba29a7a41753ea6',masks:'61303af2021db3fcbb9fb147f3560c767442fd75'};
 const sha=d=>require('crypto').createHash('sha1').update(d.join('\n')).digest('hex');
 await who('Sofia');
 const rails=await pg.evaluate(()=>{
  const grab=e=>{if(!e)return null; const sv=e.querySelector('.fr-i svg'); if(!sv)return null; const ps=[...sv.querySelectorAll('path')];
   return {d:ps.map(q=>q.getAttribute('d')),fill:ps.map(q=>getComputedStyle(q).fill),stroke:ps.map(q=>getComputedStyle(q).stroke),ink:getComputedStyle(sv).color};};
  const rows=[...document.querySelectorAll('#frows .fr-r')], by=(re,from)=>(from||rows).filter(x=>re.test(x.getAttribute('aria-label')||''))[0];
  const energy=[...document.querySelectorAll('#frows .fr-s')].filter(x=>/Energy/.test((x.querySelector('.fr-h')||{}).textContent||''))[0];
  const er=[...energy.querySelectorAll('.fr-r')];
  const ar=[...energy.parentNode.querySelectorAll('.fr-s')].filter(x=>/Action/.test((x.querySelector('.fr-h')||{}).textContent||''))[0];
  const ac=[...ar.querySelectorAll('.fr-r')];
  const lb=k=>{const b=document.querySelector('#lbrow [data-lb="'+k+'"] svg.lg.on'); return b?{d:[...b.querySelectorAll('path')].map(q=>q.getAttribute('d')),fill:[...b.querySelectorAll('path')].map(q=>getComputedStyle(q).fill),stroke:[...b.querySelectorAll('path')].map(q=>getComputedStyle(q).stroke),ink:'',
   off:[...document.querySelectorAll('#lbrow [data-lb="'+k+'"] svg.lg.off path')].map(q=>q.getAttribute('d'))}:null;};
  return {flow:grab(by(/^Flow,/)),shadow:grab(by(/^Shadow,/)),halo:grab(by(/^Positive,/)),awareness:grab(by(/^Awareness,/,er)),will:grab(by(/^Will,/,er)),
   cq:grab(by(/^CQ,/)),negative:grab(by(/^Negative,/)),masc:grab(by(/^Masculine,/)),fem:grab(by(/^Feminine,/)),vitality:grab(by(/^Vitality,/,er)),rad:grab(by(/^Radiance,/,er)),
   aware:grab(by(/^Awareness,/,ac)),detach:grab(by(/^Detachment,/,ac)),intent:grab(by(/^Intention,/,ac)),ignore:grab(by(/^Ignorance,/,ac)),attach:grab(by(/^Attachment,/,ac)),averse:grab(by(/^Aversion,/,ac)),
   lbs:['fetters','saboteurs','complexes','hyper','character','masks'].map(k=>[k,lb(k)])};});
 for(const [k,r] of rails.lbs){
  ok(r&&sha(r.d)===LBCOMP[k]&&sha(r.off)===LBCOMP[k],'ICONS the layer row\'s '+k+' button is the comp\'s own path data, filled on and hairline outline off, '+(r?r.d.length+' layers, sha1 '+sha(r.d):'missing'));}
 for(const k of ['flow','shadow','halo','awareness','will','cq','negative','masc','fem','vitality','rad','aware','detach','intent','ignore','attach','averse']){
  const r=rails[k];
  ok(r&&sha(r.d)===COMP[k],'ICONS the Field rail\'s '+k+' mark is the comp\'s own path data, '+(r?r.d.length+' layers, sha1 '+sha(r.d):'missing'));
  ok(r&&r.fill.every(f=>/^(rgb|color)\(/.test(f))&&r.stroke.every(x=>x==='none'),'ICONS the '+k+' mark is filled in the row\'s colour and not stroked, '+JSON.stringify(r&&[r.fill[0],r.stroke[0],r.ink]));}
 const fam=await pg.evaluate(()=>{const h=s=>[...String(s).matchAll(/ d="([^"]+)"/g)].map(m=>m[1]);
  return {flowKey:h(glyphPath(BMOVL.flow.ic)),planShadow:h(glyphPath(PT_IC.shadow)),aw:h(rbIcon('awareness')),wl:h(rbIcon('will')),sh:h(rbIcon('shadow')),ha:h(rbIcon('halo')),fl:h(rbIcon('flow'))};});
 ok(sha(fam.flowKey)===COMP.flow&&sha(fam.fl)===COMP.flow,'ICONS the Body overview\'s Flow key is the same mark as the rail\'s Flow');
 ok(sha(fam.planShadow)===COMP.shadow&&sha(fam.sh)===COMP.shadow,'ICONS the plans page\'s Shadow is the same mark as the rail\'s Shadow');
 ok(sha(fam.aw)===COMP.awareness&&sha(fam.wl)===COMP.will&&sha(fam.ha)===COMP.halo,'ICONS the Avatar dials and every other rbIcon user get the same Awareness, Will and Positive art');

 /* ---------- ATMOSPHERE ---------- */
 /* owner, 24 December: the atmosphere is the lowest layer and no element reads through a veil.
    VEIL: the share of the field's painted pixels that are more than half opaque; thin paint lets
    the room through and reads as fog over the element. UNDER: the room is the stage's own
    background and the canvas over it is whole. ROOM: its light is held back on the Field. */
 await who('Sofia'); await pg.waitForTimeout(1500);
 const A=await pg.evaluate(async()=>{
  const c=document.getElementById('cv'), d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
  let n=0,s=0; for(let i=3;i<d.length;i+=4){ if(d[i]>=10){n++; if(d[i]>=128)s++;} }
  const st=document.getElementById('stage'), cs=getComputedStyle(c);
  const url=getComputedStyle(st).backgroundImage.replace(/^url\("?|"?\)$/g,'');
  const im=new Image(); im.src=url; await im.decode();
  const k=document.createElement('canvas'); k.width=im.width; k.height=im.height;
  const x=k.getContext('2d'); x.drawImage(im,0,0); const e=x.getImageData(0,0,k.width,k.height).data;
  let far=0; for(let i=0;i<e.length;i+=16) far=Math.max(far,Math.abs(e[i]-33),Math.abs(e[i+1]-39),Math.abs(e[i+2]-42));
  return {solid:s/n,op:cs.opacity,blend:cs.mixBlendMode,filter:cs.filter,far};});
 /* and it is got in one pass: the first fix laid the canvas over itself, which forced a rasterise
    inside every frame and cost the heaviest person a quarter of the frame rate. Structural only:
    a frame time does not hold still enough on a shared runner to be a gate. */
 const selfLays=await pg.evaluate(()=>{const P=CanvasRenderingContext2D.prototype,o=P.drawImage,c=document.getElementById('cv');
  let n=0; P.drawImage=function(src){if(this.canvas===c&&src===c)n++; return o.apply(this,arguments);};
  try{const i=PEOPLE.findIndex(x=>x.nm==='Gordon'); loadP(i); setTab(TAB.FIELD); render(); DRAW_SIG=null; draw(computeSeen());}
  finally{P.drawImage=o;} return n;});
 ok(selfLays===0,'ATMOSPHERE one repaint never draws the Field canvas onto itself, '+selfLays);
 ok(A.solid>=0.3,'ATMOSPHERE the field elements are painted solid, not thin over the room: '+A.solid.toFixed(3)+' of painted pixels over half opaque');
 ok(A.op==='1'&&A.blend==='normal'&&A.filter==='none','ATMOSPHERE the room is under a whole canvas, '+A.op+' '+A.blend+' '+A.filter);
 ok(A.far<=14,'ATMOSPHERE the room is held back on the Field, furthest channel '+A.far+' from the flat #21272A');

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
