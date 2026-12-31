/* THE NEW QUESTION SET, BEHIND ITS SWITCH, 29 December (engine/data/quizcq2.js).

     off        the switch ships off: the old 42 are asked and nothing is marked
     apart      an old answer never counts under a new question, a half finished
                run of one set never mixes into the other, and no reading is lost
     direction  all 21 new laws run zero breaks, ten keeps
     saboteurs  into the self report the app already has, and never into CQ
     page       a copy of the built page with the switch on, every question at
                1440x900 and 390x844: no page scroll, nothing cut or overlapping,
                no mixed run

   Needs ./atuned_src/BUILD-engine.sh and ./funnel/BUILD-single.sh, and NODE_PATH
   at a playwright install. SHOTS=<dir> keeps pictures. Run from the repo root. */
const fs=require('fs'), path=require('path'), zlib=require('zlib');
const { chromium } = require('playwright');
const { skipHello } = require('./lib/quizdrive.js');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let P=0,F=0; const ok=(c,m)=>{if(c)P++; else{F++; console.log('  FAIL  '+m);}};
const {QZ_ITEMS,QZ2_ITEMS}=E, laws=QZ2_ITEMS.filter(i=>i.kind==='L');
/* a run of one set: f(item, place asked) is the number, null leaves it unasked */
const run=(set,f,at)=>E.qzAsked(set).map((c,i)=>{const v=f(c.it,i); if(v===null)return null;
 const r={item:c.it.id,ver:E.qzVer(c.it),lens:c.lens,round:1,v,at:at||'2026-12-29T10:00:00.000Z',via:'tap',sup:false}; if(set===2)r.set=2; return r;}).filter(Boolean);
const record=reads=>{const p=E.saveProfile(E.blankProfile('q2')); const o=JSON.parse(JSON.stringify(p)); o.intake.reads=reads; o.intake.rounds=['2026-12-29T10:00:00.000Z',null,null]; return o;};
const OLD='2026-12-20T10:00:00.000Z', NEW='2026-12-29T10:00:00.000Z', part=(n,v)=>(it,i)=>i<n?v:null;

console.log('\n--- the switch is off ---');
ok(E.QZ_NEW_SET===false&&E.qzAskSet()===1,'the new set is switched off');
ok(E.qzAsked(1).length===QZ_ITEMS.length&&E.qzAsked(1).every(c=>!c.it.set),'the old questions are what is asked');
{ const r=E.validateProfile(record(run(1,()=>7))); ok(r.ok&&r.profile.intake.reads.every(x=>!('set' in x))&&!r.profile.sabSeed,'an old record loads as it did: no mark added, no saboteur written: '+JSON.stringify(r.errs)); }

console.log('\n--- the table ---');
{ const n=k=>QZ2_ITEMS.filter(i=>i.kind===k).length;
  ok([n('L'),n('A'),n('S'),n('E')].join()==='21,12,10,9'&&E.QZ2_CHILDHOOD===true,'21 laws, 12 archetypes, 10 saboteurs, 9 childhood');
  ok(E.qz2Items(false).length===QZ2_ITEMS.length-9&&!E.qz2Items(false).some(i=>i.kind==='E'),'one value leaves the childhood nine out');
  ok(new Set(QZ_ITEMS.concat(QZ2_ITEMS).map(i=>i.id)).size===QZ_ITEMS.length+QZ2_ITEMS.length,'no id is in both sets');
  ok(laws.map(i=>i.nm).sort().join()===QZ_ITEMS.filter(i=>i.kind==='L').map(i=>i.nm).sort().join(),'the same 21 laws');
  const names=k=>QZ2_ITEMS.filter(i=>i.kind===k).map(i=>i.nm).sort().join();
  ok(names('A')===E.ARCH.map(a=>a.nm).sort().join()&&names('S')===E.SAB_PI.slice().sort().join(),'the twelve archetypes and the ten saboteurs by the names the app holds');
  const md=QZ2_ITEMS.map(i=>i.lines[i.lens][0]); ok(new Set(md).size===md.length,'no line twice'); }

console.log('\n--- the order and her words ---');
{ const W=JSON.parse(fs.readFileSync(path.resolve(__dirname,'..','funnel/voice/lines.json'),'utf8')), asked=E.qzAsked(2), key=c=>'q_'+c.it.id+'_'+c.lens;
  ok(E.QZ2_ORDER.length===QZ2_ITEMS.length&&asked.map(c=>c.it.id).join()===E.QZ2_ORDER.join(),'asked in the list\'s order, every question once');
  ok(asked.map(c=>c.it.kind).join('').replace(/(.)\1*/g,'$1')==='LASE','laws, archetypes, saboteurs, childhood, each kept together');
  const wrong=asked.filter(c=>W[key(c)]!==c.it.lines[c.lens][0]||!fs.existsSync(path.resolve(__dirname,'..','funnel/voice',key(c)+'.mp3'))).map(key);
  ok(!wrong.length,'every question has its clip, and the clip says the words on the screen: '+wrong.join());
  const hers=Object.keys(E.QZ2_FIXED).filter(k=>W['2_'+k]!==E.QZ2_FIXED[k]||!fs.existsSync(path.resolve(__dirname,'..','funnel/voice','2_'+k+'.mp3')));
  ok(!hers.length,'and so do the four lines of hers that changed: '+hers.join()); }

console.log('\n--- direction, all 21 ---');
const TEN={Generosity:'give it','Courage':'break it up',Justice:'tell him',Equanimity:'let it roll off',Transparency:'say why',Patience:'go slow',Truth:'tell her',Temperance:'go home','Non-Harm':'hold it back',Presence:'stay with the kid',Responsibility:'own it',Unity:'call',Detachment:'leave them alone',Duty:'go',Humility:'ask what you missed',Forgiveness:'let it go',Accountability:'tell them',Compassion:'ask what\'s wrong','Aesthetic Beauty':'stop and write more',Nature:'let it change',Awareness:'catch yourself'};
laws.forEach(it=>{ const q=it.lines[it.lens][0], hi=E.qzLaws(run(2,x=>x.id===it.id?10:null))[it.nm], lo=E.qzLaws(run(2,x=>x.id===it.id?0:null))[it.nm];
  ok(it.rev===0&&hi===10&&lo===0&&q.endsWith('Ten, you always '+TEN[it.nm]+'.')&&E.qz2Ends('L',q)[1].toLowerCase()===TEN[it.nm].toLowerCase(),it.nm+': zero breaks, ten keeps'); });
ok(E.qzCQ(run(2,it=>it.kind==='L'?10:0))===100&&E.qzCQ(run(2,it=>it.kind==='L'?0:10))===0,'CQ is the 21 laws alone, ten high');

console.log('\n--- old answers kept apart ---');
{ const old=run(1,(it)=>it.kind==='L'?(it.rev?8:2):2,OLD), oldCQ=E.qzCQ(old);
  const half=old.concat(run(2,part(10,10),NEW));
  ok(oldCQ===20&&E.qzActiveSet(half)===1&&E.qzCQ(half)===20,'a half finished new run does not touch a finished old one: '+E.qzCQ(half));
  const both=old.concat(run(2,()=>10,NEW));
  ok(E.qzActiveSet(both)===2&&E.qzCQ(both)===100&&Object.keys(E.qzLive(both)).every(k=>k[0]==='2'),'a finished new run is read alone');
  const scraps=run(1,part(15,0),OLD).concat(run(2,part(10,10),NEW));
  ok(E.qzCQ(scraps)===null&&Object.keys(E.qzLaws(scraps)).length===10,'two half runs make no number and do not add up to 21: '+Object.keys(E.qzLaws(scraps)).length);
  ok(E.qzActiveSet(run(1,()=>5,NEW).concat(run(2,()=>5,OLD)))===1,'of two finished runs the later counts');
  const r=E.validateProfile(record(both)); ok(r.ok&&r.profile.intake.reads.length===both.length&&r.profile.intake.reads.filter(x=>x.set===2).length===QZ2_ITEMS.length,'the record loads, every reading kept and still marked: '+JSON.stringify(r.errs));
  const again=r.ok&&E.validateProfile(JSON.parse(JSON.stringify(E.saveProfile(r.profile)))); ok(again&&again.ok&&E.qzCQ(again.profile.intake.reads)===100,'and survives a save and a second load');
  /* loaded old first, then the new run joins it */
  const first=E.validateProfile(record(old)).profile, m=E.intakeMerge(first,record(run(2,()=>10,NEW)));
  const left=m.ok?Object.values(m.profile.intake.answers).filter(x=>x!==null):[];
  ok(m.ok&&left.length===21&&left.every(x=>x===10)&&E.SINAMES.every(n=>m.profile.laws[n]===10),'merged into an account, no old number is left in the answers or the laws: '+JSON.stringify(m.errs||left));
  const bare=run(2,()=>5).map(x=>{const y=Object.assign({},x); delete y.set; return y;});
  ok(!E.validateProfile(record(bare)).ok,'a new question with no mark is refused');
  ok(!E.validateProfile(record(run(1,()=>5).map(x=>Object.assign({set:2},x)))).ok,'an old question marked new is refused');
  const p=E.validateProfile(record(run(2,()=>5))).profile; ok(E.qzAnswered(p,0,0,9)===true&&p.intake.reads.slice(-1)[0].set===2&&p.intake.reads.slice(-1)[0].item[0]==='2'&&E.validateProfile(JSON.parse(JSON.stringify(E.saveProfile(p)))).ok,'an answer given in the app joins the set that counts'); }

console.log('\n--- saboteurs ---');
{ const sab=v=>it=>it.kind==='S'?v(it):5, one=it=>it.nm==='Judge'?8:it.nm==='Pleaser'?3:0;
  const r=E.validateProfile(record(run(2,sab(one)))), want=E.sabSeedAxes({Judge:.8,Pleaser:.3});
  ok(r.ok&&r.profile.sabSeed&&r.profile.sabSeed.names.join()==='Judge,Pleaser'&&JSON.stringify(r.profile.sabSeed.axes)===JSON.stringify(want),'the answer over ten is the strength, through sabseed: '+JSON.stringify(r.profile&&r.profile.sabSeed));
  ok(E.qzCQ(run(2,sab(()=>10)))===E.qzCQ(run(2,sab(()=>0))),'they never move the CQ');
  ok(!E.validateProfile(record(run(2,sab(()=>0)))).profile.sabSeed,'all zero writes nothing');
  ok(!E.validateProfile(record(run(2,(it,i)=>i<40?8:null))).profile.sabSeed,'seven of the ten writes nothing yet');
  E.loadProfile(r.profile); const cq=E.cqFigure(E.compute()); ok(Math.abs(cq-E.qzCQ(r.profile.intake.reads))<=1,'the app\'s own figure still agrees with the laws: '+cq); }

console.log('\n--- said back ---');
{ const names=laws.map(i=>i.nm), lines=[].concat(...names.map(n=>E.QZ2_LIGHT[n]||[]));
  ok(lines.length===42&&new Set(lines).size===42&&lines.every(t=>/^When [^.]+, you [^.]+\.$/.test(t)&&!/\bnot\b|n't|never/i.test(t))&&names.every(n=>E.QZ2_ING[n]),'two lines and a moment a law');
  const old=[].concat(...Object.values(E.QZ_LIGHT)); ok(lines.every(t=>old.indexOf(t)<0),'none is an old scene');
  const reads=run(2,it=>it.nm==='Courage'?10:it.nm==='Truth'?0:6);
  ok(E.qzLight(reads).join()===[E.QZ2_LIGHT.Courage[0],E.QZ2_LIGHT.Truth[1]].join()&&E.qzFull(reads).set===2&&E.qzFull(reads).first==='Truth','the new run says back the new scenes: '+E.qzLight(reads)); }

/* ---------------- the page, switched on in a copy ---------------- */
const DIST=path.resolve(__dirname,'..','funnel/dist'), BUILT=path.join(DIST,'atuned-quiz.html'), ON=path.join(DIST,'quiz-set2-test.html');
(async()=>{
 const html=fs.readFileSync(BUILT,'utf8'), off=/const QZ_NEW_SET ?= ?false;/;
 ok(off.test(html),'the built page carries the switch, off');
 fs.writeFileSync(ON,html.replace(off,'const QZ_NEW_SET = true;'));
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const open=async(w,h,file,store)=>{ const ctx=await browser.newContext({viewport:{width:w,height:h}});
  await ctx.addInitScript(()=>{window.__src=[]; window.__Audio=window.Audio; window.Audio=function(){Object.defineProperty(this,'src',{set:v=>{window.__src.push(v);}}); this.pause=()=>{};this.play=()=>Promise.resolve().then(()=>{this.onended&&this.onended();});}; window.SpeechRecognition=window.webkitSpeechRecognition=undefined;});
  if(store)await ctx.addInitScript(s=>{if(!sessionStorage.getItem('pre')){sessionStorage.setItem('pre','1');localStorage.setItem('atuned_quiz_session_v3',s);}},store);
  const p=await ctx.newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(String(e))); p.ctx=ctx; await p.goto('file://'+file,{waitUntil:'load'}); await p.waitForFunction(()=>!!window.SrcFace,null,{timeout:20000}).catch(()=>{}); return p; };
 const ready=p=>p.waitForFunction(()=>{const q=window.QZ3.state; return q.on==='show'?'show':q.on==='end'?'end':q.on==='ask'&&!q.beating&&!q.showing?'ask':false;},null,{timeout:20000}).then(h=>h.jsonValue());
 const press=async(p,v)=>{for(;;){const on=await ready(p); if(on==='show'){await p.click('#qz3-skip',{timeout:2000}).catch(()=>{}); continue;} if(on==='end')return; await p.click('#qz3-nums button:nth-child('+(v+1)+')'); return;}};
 /* what is wrong with the screen as it stands: empty when nothing */
 const look=p=>p.evaluate(()=>{ const bad=[], R=e=>e.getBoundingClientRect(), line=document.getElementById('qz3-line'), l=R(line);
  if(document.scrollingElement.scrollHeight>innerHeight+.5)bad.push('scroll '+(document.scrollingElement.scrollHeight-innerHeight));
  if(document.scrollingElement.scrollWidth>innerWidth)bad.push('wide');
  if(line.scrollHeight>line.clientHeight+1||line.scrollWidth>line.clientWidth+1||l.top<0||l.bottom>innerHeight||l.left<0||l.right>innerWidth)bad.push('question cut');
  const hit=(a,b)=>a.left<b.right-.5&&b.left<a.right-.5&&a.top<b.bottom-.5&&b.top<a.bottom-.5;
  const lo=document.getElementById('qz3-lo'), hi=document.getElementById('qz3-hi'), nums=[...document.querySelectorAll('#qz3-nums button')];
  const others=[...nums,lo,hi,...document.querySelectorAll('#qz3-ask .qz3-bar button, #qz3-talk')].filter(e=>e.offsetParent&&R(e).width);
  others.forEach(e=>{if(hit(l,R(e)))bad.push('question over '+(e.id||e.textContent));});
  [lo,hi].forEach(e=>{const r=R(e); if(r.left<0||r.right>innerWidth||e.scrollWidth>e.clientWidth+1)bad.push('end cut '+e.textContent); nums.forEach(n=>{if(hit(r,R(n)))bad.push('end "'+e.textContent+'" over '+n.textContent);});});
  if(hit(R(lo),R(hi)))bad.push('ends over each other: '+lo.textContent+' / '+hi.textContent);
  return bad; });

 const asked=E.qzAsked(2), len=i=>asked[i].it.lines[asked[i].lens][0].length;
 const longest=asked.map((c,i)=>i).filter(i=>asked[i].it.kind==='L').sort((a,b)=>len(b)-len(a))[0], arche=asked.findIndex(c=>c.it.kind==='A');
 /* a half finished old quiz waits in this browser */
 const stale=JSON.stringify({v:[7,7,7],reads:run(1,part(3,7),OLD),mute:false,hello:true});
 for(const [w,h] of [[1440,900],[390,844]]){
  console.log('\n--- switched on, '+w+'x'+h+' ---');
  const p=await open(w,h,ON,stale);
  ok(await p.textContent('#qz3-openline')===E.QZ_FIXED.OPEN_1,'a half finished old run does not carry over: it opens from the start');
  await p.click('#qz3-ready'); await p.waitForTimeout(300);
  await p.click('#qz3-next'); ok(await p.textContent('#qz3-line')===E.QZ2_FIXED.OPEN_2,'her new hello');
  await skipHello(p);
  const wrong=[]; let n=0;
  for(;;){ const on=await ready(p); if(on==='end')break; if(on==='show'){await p.click('#qz3-skip',{timeout:2000}).catch(()=>{}); continue;}
   await p.waitForTimeout(260);
   const s=await p.evaluate(()=>({at:window.QZ3.state.at,id:document.getElementById('qz3-line').getAttribute('data-item'),line:document.getElementById('qz3-line').textContent,lo:document.getElementById('qz3-lo').textContent,hi:document.getElementById('qz3-hi').textContent}));
   const c=asked[s.at], ends=E.qz2Ends(c.it.kind,c.it.lines[c.lens][0]);
   if(s.at!==n||s.id!==c.it.id||s.line!==c.it.lines[c.lens][0]||s.lo!==ends[0]||s.hi!==ends[1])wrong.push(n+': '+JSON.stringify(s));
   const bad=await look(p); if(bad.length)wrong.push(c.it.id+' '+bad.join(', '));
   if(process.env.SHOTS&&(s.at===longest||s.at===arche))await p.screenshot({path:process.env.SHOTS+'/set2-'+(s.at===longest?'longest-law':'archetype')+'-'+w+'x'+h+'.png'});
   await p.click('#qz3-nums button:nth-child('+((s.at*7+3)%11+1)+')'); n++; }
  ok(n===asked.length&&!wrong.length,'all '+asked.length+' asked in order with their own two ends, nothing scrolls, cut or overlapping: '+n+' '+wrong.slice(0,6).join(' | '));
  const src=await p.evaluate(()=>window.__src), want=asked.map(c=>'voice/q_'+c.it.id+'_'+c.lens+'.mp3').concat(Object.keys(E.QZ2_FIXED).map(k=>'voice/2_'+k+'.mp3'));
  const miss=want.filter(x=>src.indexOf(x)<0), oldClip=Object.keys(E.QZ2_FIXED).map(k=>'voice/'+k+'.mp3').filter(x=>src.indexOf(x)>=0);
  ok(!miss.length&&!oldClip.length,'she asks for the new set\'s own clips, '+want.length+' of them, and no old clip of a reworded line: '+JSON.stringify([miss.slice(0,4),oldClip]));
  /* every clip she asked for, loaded for real by this browser */
  const dead=await p.evaluate(list=>Promise.all(list.map(u=>new Promise(res=>{const a=new window.__Audio(); const t=setTimeout(()=>res(u),8000); a.onloadedmetadata=()=>{clearTimeout(t); res(a.duration>0.5?null:u);}; a.onerror=()=>{clearTimeout(t); res(u);}; a.preload='auto'; a.src=u;}))).then(r=>r.filter(Boolean)),want);
  ok(want.length===56&&!dead.length,'all '+want.length+' clips load and have sound in them: '+dead.slice(0,4));
  const end=await p.evaluate(()=>({st:window.QZ3.state,line:document.getElementById('qz3-endline').textContent,scroll:document.scrollingElement.scrollHeight-innerHeight}));
  const fresh=end.st.reads.filter(r=>r.set===2);
  ok(fresh.length===asked.length&&end.st.reads.length===asked.length+3&&end.st.reads.slice(0,3).every(r=>!r.set&&!r.sup&&r.v===7),'no mixed run: '+asked.length+' marked new, the three old ones untouched');
  ok(end.line===E.qzLight(fresh).join(' ')&&end.scroll<=0,'the ending says back the new run: '+end.line);
  await p.waitForFunction(()=>document.getElementById('qz3-account').getAttribute('data-ready')==='1',null,{timeout:8000});
  const hash=(await p.getAttribute('#qz3-account','href')).split('#r=')[1], rec=JSON.parse(zlib.gunzipSync(Buffer.from(E.linkUnwrap(hash))).toString('utf8')), v=E.validateProfile(rec);
  ok(v.ok&&E.qzCQ(v.profile.intake.reads)===E.qzCQ(fresh),'the record in the link loads with the new run\'s CQ: '+JSON.stringify(v.errs));
  ok(!p.errs.length,'no page error: '+p.errs.join(' | ')); await p.ctx.close(); }

 console.log('\n--- switched off again, over a half finished new run ---');
 { const half=JSON.stringify({v:run(2,part(30,6)).map(r=>r.v),reads:run(2,part(30,6)),mute:false,hello:true,set:2});
   const p=await open(390,844,BUILT,half);
   ok(await p.textContent('#qz3-openline')===E.QZ_FIXED.OPEN_1,'the old quiz opens from the start');
   await p.click('#qz3-ready'); await skipHello(p); await press(p,4); await ready(p);
   const s=await p.evaluate(()=>({reads:window.QZ3.state.reads,lo:document.getElementById('qz3-lo').textContent,n:window.QZ3.order.length}));
   ok(s.n===QZ_ITEMS.length&&s.lo==='Never'&&s.reads.length===31&&s.reads.filter(r=>r.set===2).length===30&&!('set' in s.reads[30])&&s.reads[30].item===E.qzAsked(1)[0].it.id,'the old questions, an unmarked answer, and the 30 new ones kept: '+JSON.stringify([s.n,s.lo,s.reads.length]));
   ok(!p.errs.length,'no page error: '+p.errs.join()); await p.ctx.close(); }
 await browser.close();
})().catch(e=>{F++; console.log('  FAIL  '+(e&&e.stack||e));}).finally(()=>{ try{fs.unlinkSync(ON);}catch(e){} console.log('\n===== '+P+' passed, '+F+' failed ====='); process.exit(F?1:0); });
