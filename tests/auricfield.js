/* ============================================================
   THE AURIC FIELD, HELD FROM THE ENGINE TO THE PAINT.
   node tests/auricfield.js
   Real Chromium for part C, from the repo root, NODE_PATH at a playwright
   install. ENGINE and ATUNED_FILE override the two build products.

   Task wire-auric-field (boards/main/modules/harmonic-unification), 11
   December. auricField() in engine/charfield.js is the ruled answer for the
   auric field (22 October). Before this task it had no caller (core.js, the
   Character hold comment), and the aura the Avatar and the Character page
   paint came from chcloud.js's own blend, auraOf: the mean colour of the
   cloud's splats, pulled to ember by coherence. That is a second, competing
   answer to the same question. This gate holds the wiring that retires it.

     AF  part A, headless: auricField() is the ground truth. Its shape, its
         ranges, biofield as the mean of the seven opens, and that it moves the
         right way on two built states (every seat light, one seat heavy) and
         on two real roster people far apart (Rosa, cleared; Gordon,
         collapsed). Green on main, because the function was always right.
     AS  part B, the source: auricField has a real caller under atuned_src/ui
         once comments and strings are stripped (red on main), and there is
         one aura: at most one place under ui writes the aura's target
         (auraT) besides its ember start. FIRST CUT WAS TOO NARROW: it also
         demanded the writing function call auricField itself, which failed
         the real wiring, where chData calls it once and the scene's auraOf
         is handed the result through feed(). Whether that one writer is
         driven by auricField and by nothing else is asked of the paint, in
         AV5, AV6 and AV8, where it cannot be fooled by a name.
     AV  part C, the Avatar's aura layer, painted. The test that cannot pass
         for the wrong reason: Rosa and Gordon already paint differently on
         main, through coherence and the cloud's colours, so "the two differ"
         proves nothing. Instead auricField's answer is replaced inside the
         page, everything else held, and the aura is redrawn. If the paint
         does not move, the paint is not driven by auricField. The wrapper
         also counts calls, so a renderer that never asks reads as zero.
     AC  the same, on the Character page's room light (chAura,
         ui/character.js), which reads the same scene colour. Held, not
         assumed, per Agent 3's audit.
     AV8 nothing else decides: Gordon painted with Rosa's field must paint as
         Rosa does, though his charges, coherence and pose are all still his.
         A second, competing aura source would show here. Red on main. AC8
         is the same on the Character page.
     AK  the method itself, against a known good case first: the same
         replace-and-redraw on chData, forcing it to say unread, must take
         the paint to nothing, which both pages do for an unread reading on
         main and on the wiring alike. If AK fails, AV and AC prove nothing.
         FIRST CUT forced chData's coherence to nought, which assumed
         coherence drives the aura; the wiring retires exactly that, so the
         control went red on a correct build.
     AT  REPORTED, NOT GATED. The torus rings on the same view take each
         seat's openness from charSeatState fed seatField's means and
         bandIg (chData, ui/character.js), not from auricField's r.seats
         (seatRows: weight over W, ig over answered laws only). The two are
         measured seat by seat and the largest gap printed. A separate gap,
         named for the board, not this gate's to decide.

   Every count printed is read off the run.
   ============================================================ */
'use strict';
const fs=require('fs'), path=require('path'), vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const ENGINE=path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js'));
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||path.join(ROOT,'source.html'))+'?dev=1';

let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const say=m=>console.log('  '+m);
const near=(a,b,t)=>Math.abs(a-b)<=t;

/* ---------- part A: the engine, read the way tests/nervepath.js reads it.
   auricField is not in module.exports, so the engine runs in a context and
   the names are pulled out by a trailing expression. ---------- */
const ctx={module:{exports:{}}}; vm.createContext(ctx);
const E=vm.runInContext(fs.readFileSync(ENGINE,'utf8')+'\n;({auricField:typeof auricField==="function"?auricField:null,'
 +'charSeatState:charSeatState,seatField:seatField,compute:compute,S:S,PEOPLE:PEOPLE,LAWSET:LAWSET,CHARGES:CHARGES,'
 +'SINAMES:SINAMES,LAW_UNSET:LAW_UNSET,buildSoul:buildSoul,BANDS:BANDS})',ctx,{filename:path.basename(ENGINE)});

g('AF  auricField(), the ground truth');
ok(typeof E.auricField==='function','AF0: auricField exists in the engine');

/* two built states, through the function alone: seven rows the shape
   seatRows returns, at one coherence. light is every seat near empty; heavy is
   the same with Solar (k 2) loaded past CHAR_SEAT_FULL. */
const rowsOf=w=>E.BANDS.map((b,k)=>({seat:b,weight:w[k],ig:.8}));
const light=E.auricField({seats:rowsOf([.02,.02,.02,.02,.02,.02,.02]),CQ:90});
const heavy=E.auricField({seats:rowsOf([.02,.02,.9,.02,.02,.02,.02]),CQ:90});
const shape=o=>o&&Array.isArray(o.seats)&&o.seats.length===7&&Array.isArray(o.leaks)&&typeof o.biofield==='number'
 &&o.seats.every(s=>typeof s.seat==='string'&&[s.open,s.closed,s.leak].every(v=>typeof v==='number'&&v>=0&&v<=1));
ok(shape(light)&&shape(heavy),'AF1: seven seats, each open, closed and leak in 0..1, leaks a list, biofield a number');
const mean=o=>o.seats.reduce((a,s)=>a+s.open,0)/7;
ok(near(light.biofield,mean(light),1e-12)&&near(heavy.biofield,mean(heavy),1e-12),'AF2: biofield is the plain mean of the seven opens');
ok(heavy.seats[2].closed>.9&&light.seats[2].closed<.1,'AF3: the loaded seat reads closed and the light one open, '+heavy.seats[2].closed.toFixed(3)+' against '+light.seats[2].closed.toFixed(3));
ok(heavy.seats[2].open<light.seats[2].open-.3,'AF4: the loaded seat is the less open, '+heavy.seats[2].open.toFixed(3)+' against '+light.seats[2].open.toFixed(3));
ok([0,1,3,4,5,6].every(k=>near(heavy.seats[k].open,light.seats[k].open,1e-12)),'AF5: and no other seat moved');
ok(heavy.biofield<light.biofield,'AF6: one closed seat takes the biofield down, '+heavy.biofield.toFixed(3)+' against '+light.biofield.toFixed(3));
ok(heavy.leaks.indexOf(heavy.seats[2].seat)===0&&light.leaks.length===0,'AF7: the loaded seat is the first leak, and the light field leaks nothing, '+JSON.stringify([heavy.leaks,light.leaks]));

/* two real people, through compute(), the way tests/engine.js's ref() sets
   a roster person */
const ref=n=>{const p=E.PEOPLE.find(x=>x.nm===n),S=E.S;
 S.doms=[p.dom];S.arcs=[p.a1,p.a2];S.roots=[];E.buildSoul();
 E.CHARGES.forEach(c=>{S.charge[c]=p.c[c]||0;S.replace[c]=(p.rep&&p.rep[c])||0;});
 const LS=E.LAWSET[n];E.SINAMES.forEach(l=>{S.law[l]=LS[l]!==undefined?LS[l]:LS._;E.LAW_UNSET[l]=false;});
 return E.compute();};
const people={};
['Rosa','Gordon'].forEach(nm=>{const r=ref(nm),a=E.auricField(r),sf=E.seatField();
 /* AT, measured here on the settled values: the torus's charSeatState
    inputs, as chData hands them to the scene */
 const tor=E.charSeatState(sf.map(s=>s.mean),sf.map(s=>s.ig),Math.max(0,Math.min(1,r.CQ/100)));
 people[nm]={CQ:r.CQ,af:a,torusOpen:tor.open.slice()};});
const R=people.Rosa.af,G=people.Gordon.af;
ok(shape(R)&&shape(G),'AF8: both people give a well formed field');
say('Rosa   CQ '+people.Rosa.CQ.toFixed(1)+'  biofield '+R.biofield.toFixed(3)+'  open '+R.seats.map(s=>s.open.toFixed(2)).join(' ')+'  leaks '+JSON.stringify(R.leaks));
say('Gordon CQ '+people.Gordon.CQ.toFixed(1)+'  biofield '+G.biofield.toFixed(3)+'  open '+G.seats.map(s=>s.open.toFixed(2)).join(' ')+'  leaks '+JSON.stringify(G.leaks));
ok(R.biofield-G.biofield>.3,'AF9: the cleared person radiates a wider field than the collapsed one, by more than .3');
ok(R.seats.filter((s,k)=>Math.abs(s.open-G.seats[k].open)>.1).length>=3,'AF10: and at three seats or more, not by one seat alone');

/* ---------- part B: the source ---------- */
g('AS  the source: one aura, and it asks auricField');
const UI=path.join(ROOT,'atuned_src','ui');
/* comments and strings out, length kept so a position still means a place */
const strip=t=>t.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/g,m=>m.replace(/[^\n]/g,' '));
/* the body of the named function enclosing position i, by brace depth */
function enclosing(src,i){
 const re=/function\s*([A-Za-z_$][\w$]*)?\s*\([^)]*\)\s*\{|([A-Za-z_$][\w$.]*)\s*=\s*function\s*\([^)]*\)\s*\{/g;let m,best=null;
 while((m=re.exec(src))&&m.index<i){let d=0,j=m.index+m[0].length-1;
  for(;j<src.length;j++){if(src[j]==='{')d++;else if(src[j]==='}'&&!--d)break;}
  if(j>i)best={name:m[1]||m[2]||'(anonymous)',body:src.slice(m.index,j+1)};}
 return best;}
const files=fs.readdirSync(UI).filter(f=>f.endsWith('.js'));
const calls=[],writes=[];
files.forEach(f=>{const s=strip(fs.readFileSync(path.join(UI,f),'utf8'));
 let m;const cr=/\bauricField\s*\(/g;while((m=cr.exec(s)))calls.push(f+':'+(s.slice(0,m.index).split('\n').length));
 const wr=/\.auraT\s*=(?!=)\s*([^;,}]*)/g;
 while((m=wr.exec(s))){const fn=enclosing(s,m.index),line=s.slice(0,m.index).split('\n').length;
  writes.push({at:f+':'+line,rhs:m[1].trim(),fn:fn?fn.name:'(top)',reads:!!fn&&/\bauricField\s*\(/.test(fn.body)});}});
say('auricField called at: '+(calls.join(', ')||'nowhere'));
writes.forEach(w=>say('auraT written at '+w.at+' in '+w.fn+' = '+w.rhs+(w.reads?'  (reads auricField)':'')));
ok(calls.length>0,'AS1: auricField has a caller under atuned_src/ui; on main it has none, which is the bug');
const writers=[...new Set(writes.filter(w=>!/^EMBER\.slice\(\)$/.test(w.rhs)).map(w=>w.fn))];
ok(writers.length<=1,'AS2: one aura, at most one function under ui writes its target besides the ember start, '+JSON.stringify(writers));

/* ---------- parts C, the paint ---------- */
let chromium=null;try{chromium=require('playwright').chromium;}catch(e){}
(async()=>{
 if(!chromium){ok(false,'AV: playwright is not on NODE_PATH, the paint was not measured');return end();}
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 for(const [W,H] of [[1600,1000],[390,844]]){
  const tag=W+': ';
  const pg=await browser.newPage({viewport:{width:W,height:H}});
  const errs=[];pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto(FILE,{timeout:90000});
  try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}

  /* one settled reading of a surface for a person. The surface is opened the
     way a person opens it, which feeds the scene, and then the settled
     picture is forced: the scene held still (the state update(still) sets),
     its eases snapped, one render with the colour field rebuilt (manual, the
     scene's own option for a caller that draws by hand), and the surface's
     own paint function run once. FIRST CUT LIED, and is why it is done this
     way: it set REDUCED and waited for frames, but a still scene renders once
     per change and rebuilds its colour field only on every third frame
     number, so two reads in three came back with the previous person's
     colour, and the known good case AK went red on a method fault.
     override, when given, replaces that global for the redraw only, and the
     wrapper counts the calls the redraw made. */
  const read=(surface,nm,over)=>pg.evaluate(async([surface,nm,over])=>{
   const fr=()=>new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
   const settle=(sc,paint)=>{const m=sc.manual,s=sc._still;
    sc._still=1;sc.manual=true;sc.snap();sc.t=Math.max(sc.t,10);sc.resize();sc.render();paint(sc);
    sc.manual=m;sc._still=s;};
   let n=0,real=null;
   const i=PEOPLE.findIndex(x=>x.nm===nm);loadP(i);
   if(over){real=window[over.name];
    const donor=over.donor;
    window[over.name]=over.name==='auricField'
     /* the other person's field, read with their state loaded and then put
        back: the answer auricField would have given for them */
     ?function(r){n++;return donor;}
     :function(r){n++;const o=real.apply(this,arguments);return over.patch===null?null:Object.assign({},o,over.patch);};}
   try{
    let sc,el;
    if(surface==='avatar'){
     /* CHANGED 21 December (AU1, his rulings 326 and 327): the Avatar's aura is drawn from stageRead(r), which asks auricField.
        CHANGED 1 January 2027: the scene is one canvas (AVC, ui/avcenter.js) and the aura is the coat of light round him, so
        the paint is read off the canvas itself. The still picture is drawn with the aura on and again with it off, and the
        colour slot is what the aura puts there: the mean change of a pixel it touches, in tenths of a level, and how many in a
        thousand it touches. The strength slot is the level the picture was drawn at. It has no Vitality breath in a still
        picture, so vit is 0. */
     setTab(TAB.INTAKE);avFigSave({torus:false,aura:true,kund:false});AV.sig='';renderAvatar();await fr();
     const shot=on=>{AVX.stop();avFigSave({torus:false,aura:on,kund:false});AVSF.paint();AVC.still();const c=AVSF.canvas;return c&&c.width?c.getContext('2d').getImageData(0,0,c.width,c.height).data:null;};
     const off=shot(false),on=shot(true),lv=AVC.near?AVC.near[AVC.L1.level]:0;let hit=0,sum=0;
     if(on&&off)for(let i=0;i<on.length;i+=4){const q=Math.max(Math.abs(on[i]-off[i]),Math.abs(on[i+1]-off[i+1]),Math.abs(on[i+2]-off[i+2]));if(q>2){hit++;sum+=q;}}
     return {scene:!!(on&&hit),aura:null,css:on?[Math.round(hit?sum/hit*10:0),Math.round(hit/(on.length/4)*1000)]:null,op:+lv||0,calls:n,vit:0,
      shown:!!hit,swapped:over?window[over.name]!==real:false};}
    else{
     setTab(TAB.MASKS);render();await fr();sc=CHV.sc;if(sc)settle(sc,chAura);
     el=document.querySelector('#masksview .chp-aura');}
    const cs=el?el.style.getPropertyValue('--aura'):'';
    return {scene:!!sc,aura:sc&&sc.aura?sc.aura.map(v=>Math.round(v)):null,
     css:cs?cs.split(',').map(Number):null,op:el?+el.style.opacity:null,calls:n,vit:sc?(sc.unread?0:+sc.vit||0):0,
     shown:!!el&&el.getClientRects().length>0,swapped:over?window[over.name]!==real:false};}
   finally{if(over)window[over.name]=real;}},[surface,nm,over]);
  const fieldOf=nm=>pg.evaluate(nm=>{loadP(PEOPLE.findIndex(x=>x.nm===nm));return auricField(compute());},nm);
  const moved=(a,b)=>!!(a&&b)&&((a.css&&b.css&&a.css.some((v,k)=>Math.abs(v-b.css[k])>=6))||Math.abs((a.op||0)-(b.op||0))>=.02);
  const dsc=(a)=>a?('colour '+JSON.stringify(a.css)+' opacity '+a.op+' calls '+a.calls):'none';

  const gField=await fieldOf('Gordon'),rField=await fieldOf('Rosa');
  ok(near(rField.biofield,R.biofield,1e-9)&&near(gField.biofield,G.biofield,1e-9),'A0: '+tag+'the page and the engine give the same field for both people, '+rField.biofield+' / '+gField.biofield);

  for(const surf of ['avatar','character']){
   const T=surf==='avatar'?'AV':'AC';
   const r0=await read(surf,'Rosa'),g0=await read(surf,'Gordon');
   say(tag+surf+'  Rosa '+dsc(r0)+'   Gordon '+dsc(g0));
   ok(r0.scene&&r0.css&&g0.css,T+'1: '+tag+'the '+surf+' aura is painted for both people');
   /* consistent with the ruled field, the direction a wider field must read:
      not proof of wiring, since coherence already orders these two */
   ok(r0.op>g0.op,T+'2: '+tag+'Rosa\'s wider field paints stronger than Gordon\'s, '+r0.op+' against '+g0.op);

   /* THE CAUSAL CHECK. Rosa, with auricField answering Gordon's field. */
   const rx=await read(surf,'Rosa',{name:'auricField',donor:gField});
   say(tag+surf+'  Rosa with Gordon\'s auric field: '+dsc(rx));
   ok(rx.swapped,T+'3: '+tag+'the probe did replace auricField for the redraw');
   ok(rx.calls>0,T+'4: '+tag+'drawing the '+surf+' aura asks auricField, '+rx.calls+' calls');
   ok(moved(r0,rx),T+'5: '+tag+'and the paint follows its answer: Rosa painted with Gordon\'s field is not Rosa\'s paint, '+dsc(r0)+' against '+dsc(rx));
   /* and the other way: Gordon given Rosa's field moves toward Rosa */
   const gx=await read(surf,'Gordon',{name:'auricField',donor:rField});
   ok(moved(g0,gx),T+'6: '+tag+'Gordon painted with Rosa\'s field is not Gordon\'s paint, '+dsc(g0)+' against '+dsc(gx));
   /* the pool's held opacity also carries Vitality's breath, ruled in
      round PE and on both pages before this task: at rest it sits at
      1-sw/2 of its strength, sw=.12+.2*vit. That is the one other reading
      allowed to touch it, so it is divided out and the colour and the
      strength left are compared. First cut compared the raw opacity and
      read Gordon's lower Vitality as a competing aura. */
   const str=a=>a.op/(1-(.12+.2*a.vit)/2);
   /* CHANGED 1 January 2027: on the Avatar a seat under stress dims the coat beside it (SHF, ui/avcenter.js), which is the
      person's own and not auricField's. So there the level and the reach must be Rosa's, and the brightness must have gone at
      least three quarters of the way to hers. On the Character page all of it must. */
   const same=(a,b)=>surf==='avatar'?Math.abs(a.css[1]-b.css[1])<6&&Math.abs(a.css[0]-b.css[0])<=Math.abs(a.css[0]-g0.css[0])*.25:a.css.every((v,k)=>Math.abs(v-b.css[k])<6);
   ok(!!(r0.css&&gx.css)&&same(r0,gx)&&Math.abs(str(r0)-str(gx))<.02,
    T+'8: '+tag+'and nothing else decides it: Gordon painted with Rosa\'s field paints as Rosa does, Vitality\'s breath divided out, '
    +dsc(r0)+' strength '+str(r0).toFixed(3)+' against '+dsc(gx)+' strength '+str(gx).toFixed(3));
   /* put back: the same person reads the same paint again, so 5 and 6 are
      not a drift of the clock */
   const r1=await read(surf,'Rosa');
   ok(!moved(r0,r1),T+'7: '+tag+'with auricField put back Rosa paints as she did, '+dsc(r1));
  }

  /* AK, the method against a known good case: chData feeds both scenes,
     and an unread reading paints no aura on either, before the wiring and
     after it. Forced through the same replace and redraw, it must move the
     paint, or the method is blind. */
  for(const surf of ['avatar','character']){
   const k0=await read(surf,'Rosa'),kx=await read(surf,'Rosa',surf==='avatar'?{name:'stageRead',patch:null}:{name:'chData',patch:{unread:true}});
   ok(kx.calls>0&&kx.op===0&&moved(k0,kx),'AK: '+tag+surf+': the replace and redraw method catches an input the scene does read (chData forced unread), '+dsc(k0)+' against '+dsc(kx));}

  /* AT, the torus against the auric field, on the page, the same people */
  if(W===1600)for(const nm of ['Rosa','Gordon']){const p=people[nm];
   const gaps=p.af.seats.map((s,k)=>Math.abs(s.open-p.torusOpen[k]));
   const worst=gaps.indexOf(Math.max(...gaps));
   say('AT (reported, not gated) '+nm+': torus open '+p.torusOpen.map(v=>v.toFixed(2)).join(' ')
    +' | auricField open '+p.af.seats.map(s=>s.open.toFixed(2)).join(' ')
    +' | largest gap '+gaps[worst].toFixed(3)+' at '+p.af.seats[worst].seat);}

  ok(errs.length===0,'AE: '+tag+'no page errors, '+JSON.stringify(errs));
  await pg.close();}
 await browser.close();
 end();
})().catch(e=>{console.error(e);process.exit(2);});

function end(){console.log('\n===== '+P+' passed, '+F+' failed =====');process.exit(F?1:0);}
