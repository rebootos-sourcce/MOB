/* node p2-repro.js [engine.js]  three claims, headless. Exit 1 while any is red. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const FILE=path.resolve(process.argv[2]||'engine.js'),SRC=fs.readFileSync(FILE,'utf8');let red=0;
const say=(isRed,s)=>{if(isRed)red++;console.log((isRed?'RED      ':'not red  ')+s);};
const ID='ch:st:TU';
/* one browser store, two tabs, each its own copy of the engine, booted as ui/ui.js does: PROFILES=pStore() */
const mem={};const tab=()=>{const c=vm.createContext({console,module:{exports:{}},require});vm.runInContext(SRC,c);
 c.st={g:k=>k in mem?mem[k]:null,s:(k,v)=>{mem[k]=v;},r:k=>{delete mem[k];}};vm.runInContext('bindStore(st.g,st.s,st.r)',c);return c;};
const boot=c=>vm.runInContext('PROFILES=pStore();CURP=PROFILES[0];loadProfile(CURP);',c);
const A=tab();vm.runInContext('pNew("t");pSave();',A);
const B=tab();boot(A);boot(B);
const disk=()=>{const p=JSON.parse(mem['source.profiles'])[0];return {days:((p.practice||{}).chal||[]).map(r=>r.id+' x'+r.did.length).join()||'none',
 taken:((p.achieve||{}).enrol||[]).map(r=>r.id+' '+r.st).join()||'none',points:((p.progress||{}).credits||[]).length,rituals:(p.rituals||[]).length,uniq:p.meter.unique.length,stories:p.story.entries.length};};
/* tab A: 21 days so a level point and a receipt land too, and one released line as the control */
vm.runInContext(`CURP.achieve=achEnrol(CURP,'${ID}','enrol').achieve;var d=pracDay(Date.now()),L=[];for(var i=0;i<21;i++)L=chalToggle(L,'${ID}',d-i);
 CURP.practice.chal=L;CURP.story.entries.push({t:new Date().toISOString(),text:'My boss yelled at me'});CURP.rituals.push({t:new Date().toISOString(),min:10,steps:['breathe'],done:true});CURP.meter.unique.push(W[0].i+':Llimit:0');OKA=pSave();`,A);
const one=disk();
/* tab B has seen none of it and saves something unrelated: a name */
vm.runInContext('CURP.name="renamed in B";OKB=pSave();',B);const two=disk();
console.log('1. two tabs. saves said',A.OKA,B.OKB,'\n   after A',JSON.stringify(one),'\n   after B',JSON.stringify(two));
if(two.uniq!==1)console.log('   PROBE FAULT: the control (one meter line, which is merged today) was lost too');
say(two.stories<one.stories,'two tabs: a saved story');say(two.rituals<one.rituals,'two tabs: a ritual day');
say(two.days==='none','two tabs: challenge days');say(two.taken==='none','two tabs: the challenge being taken on');say(two.points<one.points,'two tabs: points receipts');
/* 2 */
const E=require(FILE),nm=o=>o.map(i=>E.ARCH[i].nm).join(', ');
const run=v=>{const p=E.blankProfile('q');const r=E.archSeedApply(p,v);return r?nm(r.order):'nobody';};
console.log('2. archetypes');const clear=new Array(12).fill(.2);clear[E.ARCH.findIndex(a=>a.nm==='Rebel')]=.9;
console.log('   control, Rebel clearly highest:',run(clear));
for(const [k,v] of [['twelve blanks (written as 0)',new Array(12).fill(0)],['twelve equal at 5',new Array(12).fill(.5)]])say(/^Warrior, Sage/.test(run(v)),k+' answers '+run(v));
/* 3 */
const mk=ids=>{const p=JSON.parse(JSON.stringify(E.blankProfile('z'))),d=E.pracDay(Date.now());Object.keys(p.laws).forEach(k=>{p.laws[k]=5;});
 if(ids.length)p.practice.chal=ids.map(id=>({id,did:Array.from({length:21},(_,i)=>d-20+i)}));const v=E.validateProfile(p);if(!v.ok)return v.errs;
 E.loadProfile(v.profile);return {cq:+E.compute().CQ.toFixed(3),points:E.progressSettle(v.profile,Date.now()).credits.length,whole:E.wholeOf(v.profile,Date.now()).pct};};
const none=mk([]),q=mk(['ch:qs:inner']),c=mk([ID]),both=mk([ID,'ch:qs:inner']);
console.log('3. a made up quest id as a challenge row, 21 days\n   no row',JSON.stringify(none),'\n   quest row',JSON.stringify(q),'\n   control, real challenge',JSON.stringify(c),'\n   same days on both',JSON.stringify(both));
say(q.cq>none.cq,'quest row raises CQ');say(q.points>none.points,'quest row adds a point');say(both.points>c.points||both.cq>c.cq,'one set of days on both pays twice');
/* extras */
const u=JSON.parse(JSON.stringify(E.blankProfile('u')));u.quests=[{id:'x'}];u.avatar.rel={};const r=E.validateProfile(u);
console.log('4. extra');say(r.ok&&!('quests' in r.profile)&&!('rel' in r.profile.avatar),'today\'s build drops unknown fields and says ok, '+JSON.stringify(r.warns||r.warnings||null));
let L=E.chalToggle([],ID,5);L=E.chalToggle(L,ID,5);say(!L.length,'saying "done" twice takes the day away');
console.log(red+' red');process.exit(red?1:0);
