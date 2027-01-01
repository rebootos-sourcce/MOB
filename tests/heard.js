/* THE AI HEARS, THE APP COUNTS, 1 January (atuned_src/engine/heard.js). Headless. Invented lines only. */
const path=require('path'); const E=require(path.resolve(__dirname,'..','engine.js'));
let P=0,F=0; const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const fresh=()=>{const p=E.blankProfile('Kit');E.SI.forEach(l=>p.laws[l.nm]=10);E.loadProfile(p);E.compute();return p;};
const held=()=>E.CHARGES.filter(c=>E.S.charge[c]>0).join();
const addrs=()=>Object.keys(E.S.addr).filter(k=>E.S.addr[k]>0).map(k=>E.W.filter(n=>n.i==k)[0]);
const T='He talked over me all meeting and my jaw was locked.';
const raw={feeling:'anger',habit:'pleaser',place:'my jaw',whose:'speaker',sure:true};
const tell=(t,h)=>{fresh();const read=E.heardParse(t,[E.heardRead(h,t)]);E.applyStory(t,[],read);E.applyStoryAddr(t,[],[],read);return read;};

/* off: nothing differs, a stored field is ignored */
const ent={t:'2027-01-01T10:00:00.000Z',text:T,heard:[E.heardRead(raw,T)]};
ok(JSON.stringify(E.parseStoryEntry(ent).imprints)===JSON.stringify(E.parseStory(T).imprints),'switch off: an entry reads as the word rules read it');
ok(E.heardFor(T,[{t:T,row:ent.heard[0]}])===null,'switch off: nothing is kept on a story');
E.heardSwitch(true);
ok(E.parseStoryEntry(ent).heard===true,'switch on: the entry is read from what was heard');
ok(E.heardFor(T,[{t:T,row:ent.heard[0]}]).length===1,'the rows of the turns in the story go with it');
ok(E.heardFor(T+' Then I drove home and thought about my brother for a long while afterwards.',[{t:T,row:ent.heard[0]}])===null,'and not when most of the story was never heard');

const r=E.heardRead(raw,T);
ok(r.feeling==='Anger'&&r.habit==='Pleaser'&&r.seat==='throat'&&r.whose==='speaker'&&r.sure,'read: '+JSON.stringify(r));
const u=E.heardRead({feeling:'rage',habit:'hoarder',place:'my elbow',whose:'nobody',sure:true},T);
ok(u.feeling===''&&u.habit===''&&u.seat===''&&u.sure===false,'unknown names are dropped: '+JSON.stringify(u));
ok(E.heardRead({place:'my stomach'},T).seat==='','a place they never said is dropped');

tell(T,raw);
ok(held()==='Anger'&&addrs().some(n=>n.b==='Throat'),'a sure feeling and a named place are written, got '+held());
tell(T,Object.assign({},raw,{sure:false}));
ok(held()===''&&addrs().length===1,'low sureness is a guess: off the nine totals, one address');
ok(E.storySaid(E.heardParse(T,[E.heardRead(Object.assign({},raw,{sure:false}),T)])).length===0,'and never stated');
['other','past'].forEach(w=>{const t='My sister was furious about it.';tell(t,{feeling:'anger',whose:w,sure:true});
 ok(held()===''&&addrs().length===0,'whose '+w+' writes nothing');});
tell('This traffic is killing me.',null);
ok(held()===''&&addrs().length===0,'heard nothing is a reading too');
const bad='I am so angry I want to kill myself.';
ok(E.heardRead({feeling:'anger',sure:true,whose:'speaker'},bad)===null&&!E.heardParse(bad,[r]).heard,'danger words are found first');

const prof=fresh(); prof.story={entries:[ent]};
const v=E.validateProfile(JSON.parse(JSON.stringify(prof)));
const kept=(v.p||v.profile||v).story;
ok(kept&&kept.entries[0].heard&&kept.entries[0].heard[0].feeling==='Anger','the boundary keeps it: '+JSON.stringify(v.errs||v.errors||''));
const x=JSON.parse(JSON.stringify(prof)); x.story.entries[0].heard[0].feeling='Rage';
const w=E.validateProfile(x);
ok((w.errs||w.errors||[]).some(e=>/names no feeling/.test(e)),'and refuses a name it does not hold');
E.CHARGES.forEach(f=>['root','sacral','solar','heart','throat','eye','crown'].forEach(k=>{
 const p=E.heardParse('We spoke today.',[{feeling:f,habit:'',seat:k,whose:'speaker',sure:true}]);
 const q=E.heardParse('I cant be bothered with any of it.',[{feeling:f,habit:'',seat:k,whose:'speaker',sure:true}]);
 ok(p.imprints.concat(q.imprints).every(i=>i.fetter===f),f+' heard with the '+k+' named stays '+f+', got '+p.imprints.map(i=>i.fetter).join());}));
ok(E.placesNamed('Now my jaw\u2019s aching.')[0]==='throat','a place with an s on it is still the place');
E.heardSwitch(false);
console.log('===== '+P+' passed, '+F+' failed =====');process.exit(F?1:0);
