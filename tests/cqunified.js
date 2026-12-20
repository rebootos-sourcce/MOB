/* ============================================================
   ONE COHERENCE FORMULA, ON EVERY SURFACE. 20 December, the coherence audit
   (the owner: "the coherence formula must be unified across all systems").
   node tests/cqunified.js, from the repo root, NODE_PATH at a playwright
   install, against engine.js, source.html and funnel/quiz.html.

   THE RULINGS IT HOLDS (DECISIONS.md, mob-canon 1.3):
     CQ  the 21 laws, each 0 to 10, summed over 210, times 100. Nothing divides
         it. No screen prints it before all 21 are in (cqSuff, CQX item 7).
     DQ  the 108 somatic and 4 field anchor weights over 1120, times 100. A
         total shadow, never 100 less CQ, and no screen calls anything else DQ.

   WHAT IT DOES. The same profiles (blank, every law at ten, every charge at
   ten, the middle, one law answered, seven at 8, a partial three, and the
   whole roster) are put through every function a surface reads a CQ or a DQ
   through, and each must equal compute(): the history row, the practitioner
   share, the achievements read, the percent registry, cqFigure and cqText.
   Then the six surfaces that used to print a partial figure (the profile
   sheet, the ritual page, the character dial, the core drill, the
   practitioner rail) are rendered on one law answered at 10 and must say the
   ring's own word and not 5. Then the funnel: the teaching screens and the
   result screen ask the engine, so seven laws at 8 never reads 65 and the
   screen headed "your number" is the number the app computes from the same
   record. Last, the source: the rail's far end is not DQ and no hover says DQ
   is 100 less CQ.

   IT FAILS ON main (20 December, 08e05eaf9): cqFigure does not exist, the
   rail end is named DQ and drawn to lawSQ, the six surfaces print 5, and the
   funnel's seven laws at 8 print 65. Read every count off the run.
   ============================================================ */
const fs=require('fs'), path=require('path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const g=n=>console.log('\n'+n);
const near=(a,b,t,m)=>ok(typeof a==='number'&&Math.abs(a-b)<=t,m+' (got '+a+', want '+b+')');

/* the source with its comments taken out, so a history note that says "DQ is
   100 less CQ" in a comment is never read as a string a person sees */
const bare=f=>fs.readFileSync(f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/<!--[\s\S]*?-->/g,'')
 .split('\n').filter(l=>!/^\s*\/\//.test(l)).join('\n');
const walk=(d,out)=>{fs.readdirSync(d).forEach(f=>{const q=path.join(d,f);
 if(fs.statSync(q).isDirectory())walk(q,out);else if(/\.js$/.test(q))out.push(q);});return out;};

const {PEOPLE,LAWSET,SINAMES,CHARGES,S,NODES,compute,buildSoul,blankProfile,loadProfile}=E;
const lawsIn=()=>SINAMES.forEach(l=>{E.LAW_UNSET[l]=false;});

/* ---- the profiles, each put into the engine's working state and read ---- */
const PROFILES=[];
const field=(nm,laws,charge,answered)=>PROFILES.push({nm,laws,charge,answered});
field('blank',null,0,0);
field('every law 10, no charge',()=>10,0,21);
field('every law 0, every charge 10',()=>0,10,21);
field('every law 5, every charge 5',()=>5,5,21);
field('one law at 10',i=>i===0?10:null,0,1);
field('seven laws at 8',i=>i<7?8:null,0,7);
field('three laws at 6',i=>i<3?6:null,2,3);
const put=p=>{
 if(p.roster){const x=p.roster;
  S.doms=[x.dom];S.arcs=[x.a1,x.a2];S.roots=[];buildSoul();
  CHARGES.forEach(c=>{S.charge[c]=x.c[c]||0;S.replace[c]=(x.rep&&x.rep[c])||0;});
  const LS=LAWSET[x.nm]||{_:E.LAW_DEFAULT};
  SINAMES.forEach(l=>S.law[l]=LS[l]!==undefined?LS[l]:(LS._!==undefined?LS._:E.LAW_DEFAULT));lawsIn();
  return compute();}
 const pr=blankProfile('cqunified '+p.nm);
 SINAMES.forEach((l,i)=>{const v=p.laws?p.laws(i):null;if(v!==null&&v!==undefined)pr.laws[l]=v;});
 loadProfile(pr);
 if(p.charge)CHARGES.forEach(c=>{S.charge[c]=p.charge;});
 return compute();};
PEOPLE.forEach(x=>PROFILES.push({nm:'roster '+x.nm,roster:x}));

g('1 · every function a surface reads CQ or DQ through equals compute()');
{
 ok(typeof E.cqFigure==='function'&&typeof E.cqText==='function','the engine carries cqFigure and cqText, the one door to the figure');
 let seen=0, partial=0;
 PROFILES.forEach(p=>{
  const r=put(p), tag=p.nm+': ';
  if(!p.roster&&p.answered!==undefined)ok(r.answered===p.answered,tag+'answered laws, '+r.answered+' of '+p.answered);
  seen++;
  near(E.cqSum(),r.CQ,1e-9,tag+'cqSum is compute().CQ');
  /* the laws over 210, written out here a third way */
  const sum=SINAMES.reduce((a,l)=>a+(E.lawIn(l)?E.lawNow(l):0),0);
  near(r.CQ,sum/210*100,1e-9,tag+'CQ is the lifted laws over 210 times 100, nothing else');
  /* DQ is the 112 weights over 1120, never 100 less CQ */
  const dq=NODES.reduce((a,n)=>a+n.sq,0)/1120*100;
  ok(NODES.length===112&&NODES.filter(n=>n.b==='Field'||n.field).length>=0,tag+'the weights are 108 somatic and 4 field anchors, '+NODES.length);
  near(r.DQ,dq,1e-9,tag+'DQ is the 112 weights over 1120');
  if(typeof E.cqFigure==='function'){
   if(r.complete)near(E.cqFigure(r),r.CQ,1e-12,tag+'cqFigure is CQ once all 21 are in');
   else {ok(E.cqFigure(r)===null,tag+'cqFigure is null while a law is open, '+E.cqFigure(r));partial++;
    ok(E.cqText(r,String)===E.cqSuff(r).word,tag+'cqText says the ring\'s word, '+E.cqText(r,String));}}
  const s=E.snapshot(); near(s.cq,Math.round(r.CQ*10)/10,1e-9,tag+'history row cq'); near(s.dq,Math.round(r.DQ*100)/100,1e-9,tag+'history row dq');
  const ps=E.pracShareSum(r); near(ps.cq,Math.round(r.CQ*100)/100,1e-9,tag+'practitioner share cq');
  ok(r.complete?ps.tier!==null:ps.tier===null,tag+'the practitioner share names a tier only when complete');
  if(!r.unread)near(E.achCqNow(),Math.max(0,Math.min(100,r.CQ)),1e-12,tag+'achievements read the same CQ');
  if(r.complete){
   ok(Math.round(r.CQ)===0||E.fmtPct('cq',r.CQ)===Math.round(r.CQ)+'%',tag+'the percent registry prints CQ whole, '+E.fmtPct('cq',r.CQ));
  }
 });
 console.log('  '+seen+' profiles, '+partial+' partial');
 ok(partial>=3,'the partial cases ran, '+partial);
}

g('2 · the six surfaces that printed a partial figure now wait for the last law');
const SRC={};
['ui/panels.js','ui/rit9.js','ui/character.js','ui/drills.js','ui/practitioner.js','ui/ui.js','ui/kbtable.js','engine/data/gloss.js']
 .forEach(f=>SRC[f]=bare('atuned_src/'+f));
ok(/cqText\(r,/.test(SRC['ui/panels.js']),'the profile sheet reads the figure through cqText');
ok(/cqText\(r,/.test(SRC['ui/rit9.js']),'the ritual page reads it through cqText');
ok(/cqFigure\(r\)/.test(SRC['ui/character.js']),'the character dial reads it through cqFigure');
ok(/cqText\(r,/.test(SRC['ui/drills.js']),'the core drill reads it through cqText');
ok(/s\.tier/.test(SRC['ui/practitioner.js'].split('function pracRailHtml')[1]||''),'the practitioner rail prints a CQ only on a snapshot that names a tier');

g('3 · the rail\'s far end is Shadow, and nothing says DQ is 100 less CQ');
{
 const ui=SRC['ui/ui.js'];
 ok(!/nm:'DQ'[^}]*kind:'lawsq'/.test(ui)&&!/nm:'DQ',ic:'shadow'/.test(ui),'the rail pair\'s far end is not named DQ');
 ok(/nm:'Shadow',ic:'shadow'/.test(ui),'it is named Shadow');
 const users=walk('atuned_src/ui',[]).filter(f=>/\.lawSQ\b/.test(bare(f))).map(f=>path.basename(f));
 ok(users.length===0,'no surface reads r.lawSQ, '+JSON.stringify(users));
 const gl=SRC['engine/data/gloss.js'];
 ok(!/'rail:dq'/.test(gl),'the rail:dq hover is gone');
 const bad=[];
 gl.split('\n').forEach(l=>{const m=l.match(/^\s*'([^']+)':'(.*)',?\s*$/);
  if(m&&/\bDQ\b/.test(m[2])&&/(100 less|100 minus|less CQ|minus CQ)/i.test(m[2])&&!/not your DQ|never 100/i.test(m[2]))bad.push(m[1]);});
 ok(bad.length===0,'no hover says DQ is 100 less CQ, '+JSON.stringify(bad));
 const sh=E.unpackOf('Shadow','rail');
 ok(/Shadow/.test(sh||'')&&/not your DQ/.test(sh||''),'Shadow\'s hover says what it is and that it is not DQ, '+sh);
 ok(!/intention times integrity, over resistance\.'/.test(SRC['ui/kbtable.js'])&&/KBX_BOOKSAY/.test(SRC['ui/kbtable.js']),
  'the Wisdom school hover no longer states the book\'s formula as the product\'s');
}

g('4 · the funnel asks the engine, and has no second CQ');
const funnelSrc=bare('funnel/quiz.html');
ok(!/adjustedCQ|0\.815|partialCQ/.test(funnelSrc),'the funnel carries no 18.5 percent cut and no partialCQ in code');
ok(/function quizCQ\(/.test(funnelSrc)&&/cqFigure\(/.test(funnelSrc),'the teaching screens ask the engine through quizCQ and cqFigure');

(async()=>{
 let chromium;
 try{chromium=require('playwright').chromium;}catch(e){ok(false,'playwright is not reachable, set NODE_PATH');}
 if(chromium){
  const CHROME=process.env.CHROME||chromium.executablePath();
  const browser=await chromium.launch({executablePath:CHROME});
  try{ require('./net.js').guardBrowser(browser); }catch(e){}
  const SEED=require('./seed.js');

  g('5 · the funnel: seven laws at 8 never reads 65, and the screens and the result agree');
  {
   const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
   const pg=await ctx.newPage(); const err=[]; pg.on('pageerror',e=>err.push(e.message));
   await pg.goto('file://'+path.resolve('funnel/quiz.html'),{waitUntil:'load'});
   const out=await pg.evaluate(()=>{
    const set=(n,v)=>{state.answers.fill(null);for(let i=0;i<n;i++)state.answers[i]=v;};
    const o={};
    set(7,8); o.seven=quizCQ(7); o.sevenBody=beatContent('si_a').body;
    set(14,8); o.fourteenBody=beatContent('si_b').body;
    set(21,5); o.all5=computeAll().rawCQ; o.all5Body=beatContent('si_c'); o.all5Q=quizCQ(21).figure;
    /* a mixed reading with reverse scored laws, the record the app would import */
    const mix=[]; for(let i=0;i<QSI.length;i++)mix.push((i*7+3)%11);
    state.answers.fill(null); for(let i=0;i<21;i++)state.answers[i]=mix[i];
    const r=computeAll(); o.mixRaw=r.rawCQ; o.mixRecord=quizRecord(r).laws; o.mixBody=beatContent('si_c').body;
    o.hasAdj=('adjustedCQ' in r); o.panel=resultsHTML(r);
    return o;});
   ok(out.seven.figure===null,'seven laws: the engine gives no figure, '+out.seven.figure);
   ok(out.seven.reading.CQ>26&&out.seven.reading.CQ<27,'the app computes 27 for seven laws at 8, '+out.seven.reading.CQ.toFixed(2));
   ok(!/\b65\b/.test(out.sevenBody)&&!/<b>\d+<\/b>/.test(out.sevenBody),'the seven law screen prints no number and not 65, '+JSON.stringify(out.sevenBody));
   ok(/Not enough yet/.test(out.sevenBody),'it says the ring\'s own word');
   ok(!/<b>\d+<\/b>/.test(out.fourteenBody),'the fourteen law screen prints no number');
   ok(out.all5===50&&out.all5Q===50,'twenty-one at 5: the result screen and the engine both read 50, '+out.all5+' and '+out.all5Q);
   ok(new RegExp('<b>50</b>').test(out.all5Body.body),'the screen headed your number prints 50, not 41, '+JSON.stringify(out.all5Body.body));
   ok(!/before adjustment/.test(out.all5Body.headline),'the screen no longer says "before adjustment"');
   ok(out.hasAdj===false&&!/18\.5|discount/i.test(out.panel),'the result carries no adjusted figure and its panel prints no discount');
   const pr=blankProfile('mix'); Object.keys(out.mixRecord).forEach(k=>{pr.laws[k]=out.mixRecord[k];});
   loadProfile(pr); const app=compute();
   ok(Math.round(app.CQ)===out.mixRaw,'a mixed record: the result screen reads '+out.mixRaw+' and the app computes '+app.CQ.toFixed(2));
   ok(new RegExp('<b>'+out.mixRaw+'</b>').test(out.mixBody),'and the screen before it prints the same '+out.mixRaw);
   ok(err.length===0,'no page error, '+err.join(' | '));
   await ctx.close();
  }

  g('6 · one law answered at 10: the six surfaces say the ring\'s word and never 5');
  {
   const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
   const pg=await ctx.newPage(); const err=[]; pg.on('pageerror',e=>err.push(e.message));
   await pg.addInitScript(SEED.FULL_SIGHT); await pg.addInitScript(SEED.LCOL_SEED);
   await pg.goto('file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1',{waitUntil:'load'});
   try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
   await pg.waitForTimeout(600);
   const out=await pg.evaluate(()=>{
    const o={};
    const p=blankProfile('one law'); p.laws[SINAMES[0]]=10; loadProfile(p); CURP=p;
    const r=compute(); o.cq=r.CQ; o.complete=r.complete;
    o.ring=cqSuff(r).word;
    profileSheet(); const t1=document.body.innerText; const m1=t1.match(/Coherence, 0 to 100\s*\n?\s*([^\n]+)/); o.sheet=m1?m1[1].trim():null;
    o.rit=(rit9LeftHtml(ritRead())||'').replace(/<[^>]+>/g,'|').replace(/\|+/g,'|');
    setTab(TAB.MASKS); renderCharacter(compute()); chRail(compute());
    const rowc=[...document.querySelectorAll('#charrail .chr-row')].find(x=>/Coherence/i.test(x.textContent));
    o.char=rowc?rowc.querySelector('b').textContent.trim():null;
    runCoreDrill(); o.drill=[...document.querySelectorAll('.ad-nm')].map(x=>x.textContent.trim()).join(' | ');
    o.prac=pracRailHtml('Client',{cq:r.CQ,tier:null,unread:false,loaded:[],top:[],carry:[],darkB:null,heaviest:null},{},false);
    const full=blankProfile('all'); SINAMES.forEach(l=>full.laws[l]=10); loadProfile(full); CURP=full;
    o.fullPrac=pracRailHtml('Client',{cq:compute().CQ,tier:compute().tier,unread:false,loaded:[],top:[],carry:[],darkB:null,heaviest:null},{},false);
    return o;});
   ok(out.complete===false&&out.cq>4.7&&out.cq<4.8,'one law at 10 is 4.76 in the engine and incomplete, '+out.cq);
   ok(out.ring==='Not enough yet','the ring says Not enough yet, '+out.ring);
   ok(out.sheet==='Not enough yet','the profile sheet says it too, '+JSON.stringify(out.sheet));
   ok(/\|Not enough yet\|/.test(out.rit),'the ritual page says it too');
   ok(out.char==='Not enough yet','the character dial says it too, '+JSON.stringify(out.char));
   ok(out.drill&&/Not enough yet/.test(out.drill)&&!/CQ 5\b/.test(out.drill),'the core drill says it too, '+JSON.stringify(out.drill));
   ok(!/ins-fg/.test(out.prac),'the practitioner rail prints no CQ on a snapshot with no tier');
   ok(/ins-fg/.test(out.fullPrac)&&/100%/.test(out.fullPrac),'and prints it on a complete one');
   ok(err.length===0,'no page error, '+err.join(' | '));
   await ctx.close();
  }
  g('7 · the model is shown the same CQ: none before all 21 laws, the laws as CQ sums them, no "out of 100"');
  {
   const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
   const pg=await ctx.newPage(); const err=[]; pg.on('pageerror',e=>err.push(e.message));
   await pg.addInitScript(SEED.FULL_SIGHT); await pg.addInitScript(SEED.LCOL_SEED);
   await pg.goto('file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1',{waitUntil:'load'});
   try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
   await pg.waitForTimeout(600);
   const out=await pg.evaluate(()=>{
    const o={has:typeof srcModelContextNow==='function'};
    if(!o.has)return o;
    const one=blankProfile('one'); one.laws[SINAMES[0]]=10; loadProfile(one); CURP=one;
    const c1=srcModelContextNow(null); o.one={cq:c1&&c1.context.cq, facts:c1&&c1.facts};
    /* all 21 at 6, each lifted by 374 releases to 7.0004 by the engine's own lift, so the
       six laws the model is sent are what CQ summed, and sum over 210 times 100 reads the cq */
    const all=blankProfile('all'); all.work={};
    SINAMES.forEach(l=>{all.laws[l]=6; all.work[l]={on:6,n:374};});
    loadProfile(all); CURP=all;
    const r=compute(), c=srcModelContextNow(null);
    o.all={cq:c&&c.context.cq, want:Math.round(r.CQ), laws:c&&c.context.laws, facts:c&&c.facts,
     now:SINAMES.map(l=>lawNow(l)), answers:SINAMES.map(l=>S.law[l])};
    return o;});
   if(out.has){
    ok(out.one.cq===undefined,'one law answered: no CQ is sent, '+JSON.stringify(out.one.cq));
    ok(!(out.one.facts||[]).some(f=>/CQ/.test(f)),'and no line about it');
    ok(out.all.cq===out.all.want,'all 21: the CQ sent is the engine\'s, '+out.all.cq+' and '+out.all.want);
    ok(out.all.laws&&out.all.laws.length===6&&out.all.laws.every(x=>x.score===7),'the laws sent are the lifted 7 and not the answered 6, '+JSON.stringify(out.all.laws));
    const sum=out.all.laws.reduce((a,x)=>a+x.score,0)*21/6;
    ok(Math.abs(sum/210*100-out.all.cq)<=0.5,'the sent laws, as 21, add up to the sent CQ within rounding, '+(sum/210*100)+' and '+out.all.cq);
    ok(!(out.all.facts||[]).some(f=>/out of 100/.test(f)),'no line says out of 100, '+JSON.stringify((out.all.facts||[])[0]));
    ok(/^Your CQ is \d+ percent\.$/.test((out.all.facts||[])[0]||''),'the CQ line says the number and its unit, '+JSON.stringify((out.all.facts||[])[0]));
   } else console.log('  (the talk context builder is not on this branch, section 7 waits for it)');
   ok(err.length===0,'no page error, '+err.join(' | '));
   await ctx.close();
  }
  await browser.close();
 }
 console.log('\n'+P+' passed, '+F+' failed');
 process.exit(F?1:0);
})().catch(e=>{console.log('  FAIL  threw: '+(e&&e.stack||e));process.exit(1);});
