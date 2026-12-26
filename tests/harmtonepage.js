#!/usr/bin/env node
/* ============================================================
   THE HARMONIC MODULE'S LAST THREE, WIRED, IN A REAL BROWSER. 18 December.

   env NODE_PATH=$(npm root -g) CHROME=/path/to/chromium node tests/harmtonepage.js
   ATUNED_FILE=file     runs against another build

   tests/harmtone.js holds the engine's numbers headless. This holds that a
   person can reach them, with real presses through Playwright's mouse and
   keyboard (trusted events, which is what the sound's first press rule and
   every press handler here read):

     CH  the Chain on the right rail: every rung that presses carries its
         tone in its hover and its spoken label, from levelTone; a mouse
         press on a pattern rung plays that level's notes, as loud as the
         charge each holds; Enter on an address rung plays its one note;
         with the sound switch off a press plays nothing
     AD  the Body map: every address's hover says its hertz and what a tone
         is; a mouse press on an address plays exactly its register note
     NP  the Nerve paths key: there, a row of one centred under the square,
         off at the start; on, the paths are drawn where they were not, a
         pointer on one gets its nerve, its addresses and what a nerve path
         is; off, it is no target again; and the profile is the same bytes
         at the end as at the start, because nothing here is written

   Each check prints what it measured, so a failure says what it saw.
   ============================================================ */
'use strict';
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else F++;console.log((c?'  ok    ':'  FAIL  ')+m);};
const g=n=>console.log('\n'+n);

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
 const pg=await ctx.newPage();
 const err=[]; pg.on('pageerror',e=>err.push(e.message));
 await pg.goto(FILE,{waitUntil:'load'});
 try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
 await pg.waitForTimeout(600);
 await pg.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
 try{await pg.waitForFunction(()=>typeof enterOver!=='function'||enterOver(),null,{timeout:4000});}catch(e){}
 /* the roster by name, never by position, the rule tests/functional.js keeps */
 await pg.evaluate(()=>{const ix=PEOPLE.findIndex(p=>p.nm==='James'); if(ix<0)throw new Error('James is not in the roster any more');
  loadP(ix);rdClose();setTab(TAB.FIELD);/* a person picks first: the panel starts blank, 26 December */ const x=insByW(computeSeen().sabs)[0];S.pin=x;runDrill(x);render();});
 await pg.waitForTimeout(700);
 const prof0=await pg.evaluate(()=>JSON.stringify(CURP));
 /* the first press a person makes, on nothing in particular, so the sound's
    "no press yet" rule is met the way a person meets it */
 await pg.mouse.click(800,8); await pg.waitForTimeout(150);
 const fresh=()=>pg.evaluate(()=>{SFX_LAST={};SFX_RECENT=[];SFX_AT=0;SFX_ROW=null;});
 const why=await pg.evaluate(()=>sfxWhy());
 ok(why==='','the sound may play after a real press, sfxWhy reads "'+why+'"');

 /* ---------- CH ---------- */
 g('CH  a tone for every stack level, on the Chain');
 const rungs=await pg.evaluate(()=>{const r=computeSeen(), md=sonifyMode();
  return [...document.querySelectorAll('#inspath .ich-b[data-irsk],#inspath .ich-b[data-irad]')].map(b=>{
   const ad=b.getAttribute('data-irad'), sk=b.getAttribute('data-irsk');
   const sel=ad?{kind:'addr',i:+ad}:{kind:sk,nm:(r[INS_LIST[sk]]||[])[+b.getAttribute('data-irsi')].nm};
   const t=levelTone(r,sel,md);
   return {sel:sel, want:t?Math.round(t.hz):null, tip:b.getAttribute('data-tip')||'', aria:b.getAttribute('aria-label')||'', mean:unpackOf('tone')};});});
 const pat=rungs.filter(x=>x.sel.kind!=='addr'), adr=rungs.filter(x=>x.sel.kind==='addr');
 ok(pat.length>0&&adr.length>0,'the Chain shows pattern rungs and an address rung to press: '+pat.length+' and '+adr.length);
 const tipBad=rungs.filter(x=>x.want==null||x.tip.indexOf('Tone '+x.want+' Hz.')!==0||x.tip.indexOf(x.mean)<0||x.aria.indexOf('tone '+x.want+' hertz')<0);
 ok(!tipBad.length,'every rung\'s hover opens on its tone in hertz and carries what a tone is, and its label says it too: '
  +rungs.map(x=>(x.sel.nm||x.sel.i)+' '+x.want).join(', ')+(tipBad.length?'; bad: '+JSON.stringify(tipBad[0]):''));
 /* a mouse press on the first pattern rung */
 await fresh();
 const pb=await pg.$('#inspath .ich-b[data-irsk]');
 const pSel=pat[0].sel;
 await pb.click(); await pg.waitForTimeout(120);
 const pr=await pg.evaluate(sel=>{const t=levelTone(computeSeen(),sel,sonifyMode());
  return {row:SFX_ROW, notes:t.carriers.filter(c=>c.w>0).map(c=>c.hz), w:t.carriers.filter(c=>c.w>0).map(c=>c.w)};},pSel);
 const pkSum=pr.row?pr.row.pk.reduce((a,x)=>a+x,0):0;
 const shareOk=pr.row&&pr.row.pk.every((p,j)=>Math.abs(p/pkSum-pr.w[j])<1e-6);
 ok(!!pr.row&&pr.row.k==='field'&&JSON.stringify(pr.row.hz)===JSON.stringify(pr.notes)&&shareOk,
  'a mouse press on '+pSel.nm+' plays its notes '+JSON.stringify(pr.notes)+', each as loud as its share of the charge '
  +JSON.stringify(pr.w.map(x=>+x.toFixed(3)))+', heard '+JSON.stringify(pr.row&&{k:pr.row.k,hz:pr.row.hz}));
 /* Enter on an address rung: the rail was redrawn by the press, so find it again */
 await pg.waitForTimeout(400); await fresh();
 const aSel=await pg.evaluate(()=>{const b=document.querySelector('#inspath .ich-b[data-irad]'); b.focus(); return +b.getAttribute('data-irad');});
 await pg.keyboard.press('Enter'); await pg.waitForTimeout(120);
 const ar=await pg.evaluate(i=>({row:SFX_ROW, hz:sonifyRegister({kind:'address',id:i},sonifyMode()).hz}),aSel);
 ok(!!ar.row&&ar.row.hz.length===1&&ar.row.hz[0]===ar.hz,'Enter on the address rung '+aSel+' plays its one register note, '+ar.hz+' Hz, heard '+JSON.stringify(ar.row&&ar.row.hz));
 /* the switch off: nothing */
 await pg.waitForTimeout(400); await fresh();
 const offN=await pg.evaluate(()=>{sfxSwitch(false); return SFX_PLAYED;});
 await (await pg.$('#inspath .ich-b[data-irsk]')).click(); await pg.waitForTimeout(120);
 const offR=await pg.evaluate(n=>{const o={row:SFX_ROW,played:SFX_PLAYED-n}; sfxSwitch(true); return o;},offN);
 ok(offR.row===null&&offR.played===0,'with the sound switch off a press on a rung plays nothing, '+JSON.stringify(offR));

 /* ---------- AD ---------- */
 g('AD  a tone for every address, on the Body map');
 await pg.evaluate(()=>{rdClose();setTab(TAB.ENERGY);PMLAYER='map';render();});
 await pg.waitForTimeout(1200);
 const tips=await pg.evaluate(()=>{const md=sonifyMode(), mean=unpackOf('tone'), bad=[]; let n=0;
  BMG.places.forEach(p=>{const b=bmPlaceTip(p).b; n++;
   p.ids.forEach(id=>{const hz=Math.round(sonifyRegister({kind:'address',id:id},md).hz);
    if(b.indexOf(' · '+hz+' Hz')<0)bad.push(id+' wants '+hz);});
   if(b.indexOf(mean)<0)bad.push('place '+p.ids.join('+')+' has no meaning for the tone');});
  return {n:n,bad:bad,one:bmPlaceTip(BMG.places[0]).b};});
 ok(tips.n>0&&!tips.bad.length,'every one of the '+tips.n+' places on the figure names each of its addresses\' hertz and what a tone is'
  +(tips.bad.length?'; bad: '+tips.bad.slice(0,4).join('; '):'; e.g. "'+tips.one.slice(0,90)+'..."'));
 /* a mouse press on one address standing alone, where nothing else claims the point */
 const spot=await pg.evaluate(()=>{const R=BM.sv.getBoundingClientRect();
  for(const p of BMG.places){if(p.ids.length!==1)continue;
   for(const v of bmPanViews(0)){const w=bmAt(p,v),s=bmW2S(w[0]+bmVX(v),w[1],0), pk=bmPick(s[0],s[1]); /* CHANGED 22 December, owner ruling: a node is pressed where it is drawn */
    const el=document.elementFromPoint(R.left+s[0],R.top+s[1]);
    if(pk.place===p&&!pk.hub&&!pk.sab&&el&&(el===BM.sv||BM.sv.contains(el))&&!(el.closest&&el.closest('[data-seat],[data-bmmask]')))
     return {x:R.left+s[0],y:R.top+s[1],id:p.ids[0],hz:sonifyRegister({kind:'address',id:p.ids[0]},sonifyMode()).hz};}}
  return null;});
 ok(!!spot,'an address standing alone on the figure is found to press'+(spot?', '+spot.id:''));
 if(spot){await fresh(); await pg.mouse.click(spot.x,spot.y); await pg.waitForTimeout(150);
  const br=await pg.evaluate(()=>SFX_ROW);
  ok(!!br&&br.k==='field'&&br.hz.length===1&&br.hz[0]===spot.hz,'a mouse press on address '+spot.id+' plays its register note, '+spot.hz+' Hz, heard '+JSON.stringify(br&&br.hz));
  await pg.evaluate(()=>{rdClose();render();}); await pg.waitForTimeout(400);}

 /* ---------- NP ---------- */
 g('NP  energy body connections: the Nerve paths key');
 const key=await pg.evaluate(()=>{const b=document.querySelector('#bmlrail [data-bmov="npath"]'); if(!b)return null;
  const grp=b.closest('.fb-grp'), keys=[...grp.children].filter(x=>x.matches('[data-bmov],[data-bmsoon]')), r=b.getBoundingClientRect(), f=keys[0].getBoundingClientRect();
  return {pressed:b.getAttribute('aria-pressed'), on:!!BM.ov.on.npath, alone:keys.length, second:keys[1]===b,
   mid:Math.round(r.top), sqMid:Math.round(f.top), w:Math.round(r.width), h:Math.round(r.height),
   tip:b.getAttribute('data-tip')||'', mean:unpackOf('nerve path')};});
 ok(!!key&&key.pressed==='false'&&!key.on,'the key is there and starts off, '+JSON.stringify(key&&{pressed:key.pressed,on:key.on}));
 ok(!!key&&key.alone===5&&key.second&&key.w>=44&&key.h===34 /* CHANGED 24 December, owner ruling: Body clean-up (Nerve paths is a row under Nodes) */,'a row of the body group, directly under Nodes, '
  +JSON.stringify(key&&{keys:key.alone,second:key.second,w:key.w,h:key.h}));
 ok(!!key&&key.tip.indexOf(key.mean)===0,'its hover says what a nerve path is, from the meaning table');
 /* drawn where they were not: the Addresses layer off, so the faint lines it
    carries are gone, and two frames with the key off measure the figure's
    own motion before the key is pressed */
 const grab=()=>pg.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const c=BM.cv, d=c.getContext('2d').getImageData(0,0,c.width,c.height).data, out=new Uint8Array(d.length/4);
  for(let i=0,j=0;i<d.length;i+=4,j++)out[j]=(d[i]+d[i+1]+d[i+2])/3|0; res(Array.from(out));}))));
 await pg.evaluate(()=>{BM.ov.on.addr=0;BM.dirty=true;bmOvPaint(BM.r);}); await pg.waitForTimeout(500);
 const f0=await grab(); await pg.waitForTimeout(300); const f1=await grab();
 await pg.click('#bmlrail [data-bmov="npath"]'); await pg.waitForTimeout(500);
 const f2=await grab();
 /* MEASURED ON THE PATHS THEMSELVES. The first cut counted changed pixels
    over the whole canvas and the figure's own motion moved a third as many
    as the switch did (1096 against 3207), which proves too little. So the
    count is taken at points sampled along every path's own curve, the
    same curve the drawing strokes, in the canvas's own pixels: a path that
    is drawn brightens there, and motion elsewhere cannot */
 const at=await pg.evaluate(()=>{const c=BM.cv, R=c.getBoundingClientRect(), kx=c.width/R.width, ky=c.height/R.height, out=[];
  BMG.npath.forEach(q=>bmPanViews(0).forEach(v=>{const X=x=>(v?100-x:x)+bmVX(v);
   q.bez.forEach((b,i)=>{const p=q.pts[i];
    for(let t=.2;t<.85;t+=.15){const u=1-t;
     const wx=u*u*u*X(p.x)+3*u*u*t*X(b[0])+3*u*t*t*X(b[2])+t*t*t*X(b[4]), wy=u*u*u*p.y+3*u*u*t*b[1]+3*u*t*t*b[3]+t*t*t*b[5];
     const s=bmW2S(wx,wy,0), px=Math.round(s[0]*kx), py=Math.round(s[1]*ky);
     if(px>=0&&py>=0&&px<c.width&&py<c.height)out.push(py*c.width+px);}});}));
  return out;});
 const lift=(a,b)=>at.filter(i=>b[i]-a[i]>12).length;
 const noise=lift(f0,f1), drawn=lift(f1,f2);
 const st=await pg.evaluate(()=>({pressed:document.querySelector('#bmlrail [data-bmov="npath"]').getAttribute('aria-pressed'),on:!!BM.ov.on.npath,
  pill:(document.querySelector('#bmlrail [data-bmov="npath"] .fb-v')||{}).textContent,
  want:String(nerveLinks(BM.r).filter(x=>x.held>0).length)}));
 ok(st.pressed==='true'&&st.on,'pressed, it is on, '+JSON.stringify({pressed:st.pressed,on:st.on}));
 ok(at.length>0&&drawn>=at.length*.5&&drawn>noise*4,'on, the paths are drawn where nothing was: '+drawn+' of '+at.length+' points sampled along the paths brighten, against '+noise+' from the figure\'s own motion with the key off');
 ok(st.pill===st.want,'its pill is the paths running through an address holding charge, '+st.pill+' of the cited paths, want '+st.want);
 /* a pointer on a path, away from every address */
 const on=await pg.evaluate(()=>{const R=BM.sv.getBoundingClientRect();
  for(const q of BMG.npath){for(const v of bmPanViews(0)){const X=x=>(v?100-x:x)+bmVX(v);
   for(let i=0;i<q.bez.length;i++){const p=q.pts[i],b=q.bez[i],t=.5,u=1-t;
    const wx=u*u*u*X(p.x)+3*u*u*t*X(b[0])+3*u*t*t*X(b[2])+t*t*t*X(b[4]), wy=u*u*u*p.y+3*u*u*t*b[1]+3*u*t*t*b[3]+t*t*t*b[5];
    const s=bmW2S(wx,wy,0), pk=bmPick(s[0],s[1]);
    if(pk.npath&&pk.npath.np===q.np&&!pk.place)return {x:R.left+s[0],y:R.top+s[1],nm:q.np.nm};}}}
  return null;});
 ok(!!on,'a point on a path, clear of every address, is found'+(on?': '+on.nm:''));
 /* the press above opens that part's dial since 26 December (7b5c0897b), and an open dial answers the pointer for itself: close it */
 await pg.evaluate(()=>bmDialClose()); await pg.waitForTimeout(350);
 if(on){await pg.mouse.move(on.x-30,on.y-30); await pg.mouse.move(on.x,on.y,{steps:4}); await pg.waitForTimeout(350);
  const tt=await pg.evaluate(()=>{const t=document.getElementById('tip'); return t?t.textContent:'';});
  const mean=await pg.evaluate(()=>unpackOf('nerve path'));
  ok(tt.indexOf(on.nm)>=0&&tt.indexOf('Joins ')>=0&&tt.indexOf(mean)>=0,'the pointer on it gets its nerve, the addresses it joins and what a nerve path is: "'+tt.slice(0,140)+'"');
  await pg.mouse.move(5,500);}
 await pg.click('#bmlrail [data-bmov="npath"]'); await pg.waitForTimeout(300);
 const off=await pg.evaluate(p=>{const R=BM.sv.getBoundingClientRect(); return {on:!!BM.ov.on.npath, pick:p?!!bmPick(p.x-R.left,p.y-R.top).npath:false};},on);
 ok(!off.on&&!off.pick,'pressed again it is off, and a path is no target, '+JSON.stringify(off));
 await pg.evaluate(()=>{BM.ov.on.addr=1;BM.dirty=true;bmOvPaint(BM.r);});

 /* ---------- nothing written ---------- */
 g('RO  derived only');
 const prof1=await pg.evaluate(()=>JSON.stringify(CURP));
 ok(prof0===prof1,'the profile is the same bytes after every press and both switches, '+prof0.length+' and '+prof1.length);
 ok(!err.length,'no page errors'+(err.length?': '+err.slice(0,3).join(' | '):''));

 await browser.close();
 console.log('\n'+P+' passed, '+F+' failed');
 process.exit(F?1:0);})().catch(e=>{console.log('FAIL the gate threw: '+e.stack);process.exit(1);});
