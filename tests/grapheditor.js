/* ============================================================
   THE GRAPH EDITOR, GATED. node tests/grapheditor.js

   graph-no-editor on the board: the stored layer of the trace graph,
   p.trace, had no write path but a code change. engine/traceedit.js is the
   write path and ui/grapheditor.js the developer screen over it. This holds
   both halves.

   HEADLESS, on the built engine.js: the rule list is trace.js's own table
   less the derived rungs; a valid add lands and passes the profile
   boundary; an edge with no rule, a cause held as observed, a rung, a
   provenance the stored layer does not hold and an edge that disagrees with
   what the record derives are each refused by the engine's own reason, and
   the layer handed in is never touched; a removal gives back the layer
   that was there; and the graph traceFromRecord reads changes with it.

   IN CHROMIUM, at 1600 and at 390: the screen opens only under dev=1, it
   lists every rule and every stored edge, an add through the form lands on
   the record, in the store and after a reload, a no rule edge typed into the
   form is refused on the status line and writes nothing, a save that fails
   puts the old layer back, a worked example writes nothing, and Remove
   takes the edge back out of the record and the store.

   KNOWN GOOD FIRST. The refusal checks are only worth anything if the
   triple refused really has no rule and the triple accepted really has
   one, so both are read off TRACE_RULES before either is used.
   ============================================================ */
const path=require('path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let pass=0, fail=0;
const ok=(c,m)=>{ if(c){pass++; console.log('  ok  '+m);} else {fail++; console.log('  FAIL '+m);} };
const NOW='2026-11-29T12:00:00.000Z';
const STORY_T='2026-09-21T08:00:00.000Z';
const has=(f,e,t)=>E.TRACE_RULES.some(r=>r[0]===f&&r[1]===e&&r[2]===t);

function record(){
 const p=E.blankProfile('Gate');
 p.story.entries=[{t:STORY_T,text:'I feel ashamed and my chest is tight when I speak up at work.',imprints:3,bands:{}}];
 const v=E.validateProfile(JSON.parse(JSON.stringify(p)));
 return v.ok?v.profile:null;}

console.log('\n=== known good first: the triples this gate uses ===');
ok(has('goal','requires','behavior'),'goal requires behavior has a rule in TRACE_RULES');
ok(!has('story','causes','goal'),'story causes goal has no rule in TRACE_RULES');
ok(has('pattern','causes','pattern'),'pattern causes pattern has a rule, so its refusal below is the cause rule');

console.log('\n=== the rules the editor offers ===');
const R=E.traceEditRules();
/* held: a rung, or since 29 November a canon record, which is joined on every read */
const heldType=t=>E.TRACE_DERIVED.indexOf(t)>=0||(E.TRACE_REFERENCE||[]).indexOf(t)>=0;
const storable=E.TRACE_RULES.filter(r=>!heldType(r[0])&&!heldType(r[2]));
ok(R.rules.length===storable.length&&R.rules.length>0,'every storable rule is listed: '+R.rules.length+' of '+E.TRACE_RULES.length);
ok(R.derived===E.TRACE_RULES.length-storable.length,'the derived rules are counted and not offered: '+R.derived);
ok(R.rules.every(r=>E.traceRuleOf(r.from,r.edge,r.to)===r.why),'each listed rule is the rule table row itself');
ok(E.traceEditTypes().every(t=>!heldType(t))&&E.traceEditTypes().length===E.TRACE_NODE_TYPES.filter(t=>!heldType(t)).length,
 'the node types offered are every type less the derived rungs and the canon record');

console.log('\n=== adding ===');
const p=record();
ok(!!p,'the worked record passes the boundary');
const before=JSON.stringify(p.trace);
const gBefore=E.traceFromRecord(p);
const a=E.traceEditAdd(p,{type:'goal',id:'speak up at work'},'requires',{type:'behavior',id:'say one true thing'},'proposed',NOW);
ok(a.ok,'a valid edge is accepted'+(a.ok?'':': '+a.why));
ok(JSON.stringify(p.trace)===before,'the record handed in is not touched until the host commits');
ok(a.trace&&a.trace.edges.length===1&&a.trace.edges[0].from==='goal:speak up at work'&&a.trace.edges[0].at===NOW,
 'the next layer holds the edge, stamped with the clock handed in');
ok(a.trace&&a.trace.nodes.length===2,'and its two ends, made on demand');
ok(E.validateTrace(a.trace).ok,'the next layer passes validateTrace, the boundary the next boot runs');
p.trace=a.trace;
const vp=E.validateProfile(JSON.parse(JSON.stringify(p)));
ok(vp.ok&&vp.profile.trace.edges.length===1,'the whole record passes validateProfile with it');
const gAfter=E.traceFromRecord(p);
const inG=gAfter.edges.some(e=>e.from==='goal:speak up at work'&&e.edge==='requires'&&e.to==='behavior:say one true thing'&&e.src==='proposed');
ok(inG&&!gBefore.edges.some(e=>e.from==='goal:speak up at work'),'the graph traceFromRecord reads now carries the edge, and did not before');
ok(gAfter.refused.filter(r=>r.stored).length===0,'and refuses nothing in the stored layer');
ok(E.traceEditList(p).length===1&&E.traceEditList(p)[0].src==='proposed','the list reads it back');
const again=E.traceEditAdd(p,{type:'goal',id:'speak up at work'},'requires',{type:'behavior',id:'say one true thing'},'proposed',NOW);
ok(!again.ok&&/already holds/.test(again.why),'the same edge again is refused, nothing to write: '+again.why);
const prom=E.traceEditAdd(p,{type:'goal',id:'speak up at work'},'requires',{type:'behavior',id:'say one true thing'},'user_confirmed',NOW);
ok(prom.ok&&prom.promoted&&prom.trace.edges[0].src==='user_confirmed'&&prom.trace.edges[0].was==='proposed',
 'a proposal confirmed is promoted, and keeps what it was');

console.log('\n=== refusing, each by the engine\'s own reason ===');
const held=JSON.stringify(p.trace);
const nr=E.traceEditAdd(p,{type:'story',id:STORY_T},'causes',{type:'goal',id:'speak up at work'},'proposed',NOW);
ok(!nr.ok&&nr.why==='no rule lets a story causes a goal','an edge with no rule is refused by name: '+nr.why);
const cs=E.traceEditAdd(p,{type:'pattern',id:'12'},'causes',{type:'pattern',id:'13'},'observed',NOW);
ok(!cs.ok&&/registration is not causation/.test(cs.why),'a cause held as observed is refused: '+cs.why);
const rg=E.traceEditAdd(p,{type:'pattern',id:'12'},'supports',{type:'saboteur',id:'Avoider'},'proposed',NOW);
ok(!rg.ok&&/never stored/.test(rg.why),'a rung of the chain is refused: '+rg.why);
const sr=E.traceEditAdd(p,{type:'goal',id:'a'},'requires',{type:'behavior',id:'b'},'known',NOW);
ok(!sr.ok&&/never known/.test(sr.why),'a provenance the stored layer does not hold is refused: '+sr.why);
const ba=E.traceEditAdd(p,{type:'pattern',id:'999'},'generalizes_to',{type:'pattern',id:'12'},'proposed',NOW);
ok(!ba.ok&&/112 addresses/.test(ba.why),'an address the table does not hold is refused: '+ba.why);
/* an edge the record already derives as inferred, stored as a proposal: the
   stored layer alone takes it, and the read over the record refuses it */
const dv=gAfter.edges.find(e=>e.from==='story:'+STORY_T&&e.edge==='supports'&&e.src==='inferred');
ok(!!dv,'the record derives a story supports pattern edge to test against: '+(dv?dv.to:'none'));
if(dv){
 const dr=E.traceEditAdd(p,{type:'story',id:STORY_T},'supports',{type:'pattern',id:dv.to.slice(8)},'proposed',NOW);
 ok(!dr.ok&&/held as inferred and may not become proposed/.test(dr.why),'an edge that disagrees with the derived graph is refused by the read: '+dr.why);}
ok(JSON.stringify(p.trace)===held,'no refusal touched the record');

console.log('\n=== removing ===');
const rm=E.traceEditRemove(p,'goal:speak up at work','requires','behavior:say one true thing');
ok(rm.ok&&rm.trace.edges.length===0,'the edge comes out');
ok(rm.ok&&rm.trace.nodes.length===0&&rm.dropped.length===2,'its two ends, held by nothing else, go with it');
ok(rm.ok&&JSON.stringify(rm.trace)===JSON.stringify(E.validateTrace(JSON.parse(before)).trace),'add then remove gives back the layer that was there');
const nx=E.traceEditRemove(p,'goal:nobody','requires','behavior:nothing');
ok(!nx.ok&&/no such edge/.test(nx.why),'removing an edge the layer does not hold is refused: '+nx.why);
p.trace=rm.trace;
ok(!E.traceFromRecord(p).edges.some(e=>e.from==='goal:speak up at work'),'the read graph no longer carries it');
ok(E.traceEditIds(p,'story').indexOf(STORY_T)>=0&&E.traceEditIds(p,'saboteur').length===0,'the id list offers the record\'s own story and never a rung');

/* ============================================================ the browser */
(async()=>{
 let chromium; try{ ({chromium}=require('playwright')); }catch(e){ ok(false,'playwright is not installed: '+e.message); return done(); }
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const FILE='file://'+path.resolve('source.html');
 const booted=async pg=>{ try{ await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000}); }catch(e){} };

 console.log('\n=== no developer flag, no screen ===');
 {const pg=await b.newPage({viewport:{width:1600,height:1000}});
  await pg.goto(FILE+'?graph=1'); await booted(pg); await pg.waitForTimeout(800);
  const o=await pg.evaluate(()=>({auto:!!document.getElementById('graphed')&&!document.getElementById('graphed').hidden, open:geOpen(),
   el:!!document.getElementById('graphed'), st:document.getElementById('status').textContent}));
  ok(!o.auto&&!o.open&&!o.el,'without dev=1 the screen neither opens nor can be opened');
  ok(/dev=1/.test(o.st),'and the refusal says what opens it: '+o.st);
  await pg.close();}

 for(const [W,H] of [[1600,1000],[390,844]]){
  console.log('\n=== '+W+' ===');
  const pg=await b.newPage({viewport:{width:W,height:H}});
  const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto(FILE+'?dev=1&graph=1'); await booted(pg);
  await pg.waitForFunction(()=>typeof geIsOpen==='function'&&geIsOpen(),null,{timeout:10000}).catch(()=>{});
  ok(await pg.evaluate(()=>geIsOpen()),'dev=1&graph=1 opens the screen after start up');
  /* a real record, in the list pSave writes */
  await pg.evaluate(()=>{ if(!CURP||PROFILES.indexOf(CURP)<0){ pNew('Gate'); } CURP.trace=traceNew(); pSave(); geDraw(); });
  const stored=()=>pg.evaluate(()=>{ const all=JSON.parse(STORE.get(PKEY)||'[]'); const me=all.find(x=>x&&x.id===CURP.id); return me?me.trace:null; });
  const shown=await pg.evaluate(()=>({rules:document.querySelectorAll('#gerules li').length, want:traceEditRules().rules.length,
   empty:(document.getElementById('gelist')||{}).textContent, rect:(r=>[r.left,r.right,r.top,r.bottom])(document.getElementById('graphed').getBoundingClientRect()),
   sw:document.documentElement.scrollWidth, iw:innerWidth, ih:innerHeight}));
  ok(shown.rules===shown.want,'every storable rule is listed on the screen: '+shown.rules);
  ok(shown.empty==='Nothing held.','an empty layer reads Nothing held.');
  ok(shown.rect[0]>=0&&shown.rect[1]<=shown.iw&&shown.rect[2]>=0&&shown.rect[3]<=shown.ih,'the screen sits inside the viewport: '+shown.rect.map(Math.round).join(', '));
  ok(shown.sw<=shown.iw,'no horizontal scroll');
  /* add through the form */
  await pg.selectOption('#gefrom','goal'); await pg.selectOption('#geedge','requires'); await pg.selectOption('#geto','behavior');
  await pg.fill('#gefid','speak up at work'); await pg.fill('#getid','say one true thing'); await pg.selectOption('#gesrc','proposed');
  await pg.click('#geadd'); await pg.waitForTimeout(200);
  let o=await pg.evaluate(()=>({st:document.getElementById('status').textContent, kind:document.getElementById('status').getAttribute('data-kind'),
   rows:document.querySelectorAll('#gelist li').length, edges:CURP.trace.edges.map(e=>e.from+' '+e.edge+' '+e.to+' '+e.src)}));
  ok(o.st==='Edge added.'&&o.kind!=='fail','the form adds: '+o.st);
  ok(o.rows===1&&o.edges.length===1&&o.edges[0]==='goal:speak up at work requires behavior:say one true thing proposed','the record\'s stored layer holds it, and the list shows it');
  let s=await stored();
  ok(s&&s.edges.length===1&&s.edges[0].edge==='requires','the browser store holds it');
  /* no rule, typed into the form */
  await pg.selectOption('#gefrom','story'); await pg.selectOption('#geedge','causes'); await pg.selectOption('#geto','goal');
  await pg.fill('#gefid','2026-09-21T08:00:00.000Z'); await pg.fill('#getid','speak up at work');
  await pg.click('#geadd'); await pg.waitForTimeout(200);
  o=await pg.evaluate(()=>({st:document.getElementById('status').textContent, kind:document.getElementById('status').getAttribute('data-kind'), n:CURP.trace.edges.length, nodes:CURP.trace.nodes.length}));
  ok(o.kind==='fail'&&o.st==='Edge refused: no rule lets a story causes a goal.','an edge with no rule is refused on the status line: '+o.st);
  ok(o.n===1&&o.nodes===2,'and the record is as it was');
  s=await stored(); ok(s&&s.edges.length===1&&s.nodes.length===2,'and so is the store');
  /* it survives a reload, through the boundary */
  await pg.reload(); await booted(pg);
  await pg.waitForFunction(()=>typeof geIsOpen==='function'&&geIsOpen(),null,{timeout:10000}).catch(()=>{});
  o=await pg.evaluate(()=>({n:CURP&&CURP.trace?CURP.trace.edges.length:-1, rows:document.querySelectorAll('#gelist li').length}));
  ok(o.n===1&&o.rows===1,'after a reload the edge is back, read through the boundary');
  /* a save that fails puts the old layer back */
  o=await pg.evaluate(()=>{ const k=STORE; bindStore(k.get,function(){ throw Object.assign(new Error('full'),{name:'QuotaExceededError'}); },k.remove);
   GE.from='goal'; GE.edge='requires'; GE.to='behavior'; GE.fid='rest'; GE.tid='lie down at noon'; GE.src='proposed'; geDraw();
   document.getElementById('geadd').click();
   const r={st:document.getElementById('status').textContent, kind:document.getElementById('status').getAttribute('data-kind'), n:CURP.trace.edges.length};
   bindStore(k.get,k.set,k.remove); return r; });
  ok(o.kind==='fail'&&/Not saved/.test(o.st)&&o.n===1,'a save that fails says so and the record keeps its old layer: '+o.st);
  /* remove */
  await pg.evaluate(()=>geDraw());
  await pg.click('[data-germ="0"]'); await pg.waitForTimeout(200);
  o=await pg.evaluate(()=>({st:document.getElementById('status').textContent, n:CURP.trace.edges.length, nodes:CURP.trace.nodes.length, empty:(document.getElementById('gelist')||{}).textContent}));
  ok(o.st==='Edge removed.'&&o.n===0&&o.nodes===0&&o.empty==='Nothing held.','Remove takes the edge and its ends out: '+o.st);
  s=await stored(); ok(s&&s.edges.length===0&&s.nodes.length===0,'and out of the store');
  /* An open form and a detached click belong to the profile/session/graph
     that rendered them, never the next profile or session. */
  o=await pg.evaluate(()=>{
   const original=CURP, origTrace=JSON.stringify(original.trace);
   GE.from='goal';GE.edge='requires';GE.to='behavior';GE.fid='stale fixture';GE.tid='must not land';GE.src='proposed';geDraw();
   const oldAdd=document.getElementById('geadd').onclick;
   const other=profCreate('Graph scope fixture');
   const otherTrace=JSON.stringify(other.trace);
   oldAdd();
   const staleProfile=JSON.stringify(other.trace)===otherTrace&&JSON.stringify(original.trace)===origTrace&&
     /changed/.test(document.getElementById('status').textContent)&&!GE.fid&&!GE.tid;
   const oldSession=authSession(), savedRead=AUTH_READ, savedSession=AUTH_S;
   GE.fid='stale auth';GE.tid='must not land';geDraw();
   const authAdd=document.getElementById('geadd').onclick;
   AUTH_READ=true;AUTH_S={token:'synthetic-scope',email:'fixture@example.invalid'};
   authAdd();
   const staleAuth=JSON.stringify(other.trace)===otherTrace&&/changed/.test(document.getElementById('status').textContent);
   AUTH_S=savedSession;AUTH_READ=savedRead;
   geDraw();GE.fid='detached';GE.tid='must not land';geDraw();
   const detached=document.getElementById('geadd').onclick;
   geDraw();detached();
   const detachedRefused=JSON.stringify(other.trace)===otherTrace&&/changed/.test(document.getElementById('status').textContent);
   geDraw();const beforeClose=GE.view.serial;geShut();
   const closedRefused=!geAdd(beforeClose)&&JSON.stringify(other.trace)===otherTrace;
   profOpen(original.id);geOpen();
   return {staleProfile,staleAuth,detachedRefused,closedRefused};
  });
  ok(o.staleProfile,'stale form cannot write into a replacement profile');
  ok(o.staleAuth,'stale form cannot write after a session change');
  ok(o.detachedRefused,'detached form callback cannot write');
  ok(o.closedRefused,'closed editor refuses direct add');
  /* a worked example writes nothing */
  o=await pg.evaluate(()=>{ loadP(PEOPLE.findIndex(x=>!x.you)); const t=JSON.stringify(CURP&&CURP.trace||null), inList=PROFILES.indexOf(CURP)>=0;
   GE.from='goal'; GE.edge='requires'; GE.to='behavior'; GE.fid='x'; GE.tid='y'; GE.src='proposed'; geDraw();
   document.getElementById('geadd').click();
   return {inList:inList, st:document.getElementById('status').textContent, same:JSON.stringify(CURP&&CURP.trace||null)===t}; });
  ok(!o.inList,'the worked example loaded is not one of the person\'s records');
  ok(/worked example/.test(o.st)&&o.same,'a worked example writes nothing and says so: '+o.st);
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(100);
  ok(!(await pg.evaluate(()=>geIsOpen())),'Escape shuts it');
  ok(errs.length===0,'no page errors'+(errs.length?': '+errs.join(' | '):''));
  await pg.close();}
 await b.close();
 done();})().catch(e=>{ ok(false,'the browser half threw: '+(e&&e.stack||e)); done(); });
function done(){ console.log('\n===== '+pass+' passed, '+fail+' failed ====='); process.exit(fail?1:0); }
