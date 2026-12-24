/* node p5-practice-tabs.js [engine.js]  do an intention and a plan in the practice store survive a save in a second open tab? */
const fs=require('fs'),vm=require('vm'),path=require('path');
const SRC=fs.readFileSync(path.resolve(process.argv[2]||'engine.js'),'utf8'),mem={};
const tab=()=>{const c=vm.createContext({console,module:{exports:{}},require});vm.runInContext(SRC,c);
 c.st={g:k=>k in mem?mem[k]:null,s:(k,v)=>{mem[k]=v;},r:k=>{delete mem[k];}};vm.runInContext('bindStore(st.g,st.s,st.r)',c);return c;};
const boot=c=>vm.runInContext('PROFILES=pStore();CURP=PROFILES[0];loadProfile(CURP);',c);
const A=tab();vm.runInContext('pNew("t");pSave();',A);const B=tab();boot(A);boot(B);
const disk=()=>{const x=JSON.parse(mem['source.profiles'])[0].practice||{};return {intentions:(x.goals||[]).length,plans:(x.protocols||[]).length};};
vm.runInContext(`var r=practiceDo(CURP.practice,'goal_create',{title:'Stand in your truth',description:'x',start_at:new Date().toISOString(),target_at:new Date(Date.now()+18144e5).toISOString()});if(!r.ok)throw Error(JSON.stringify(r.errs));CURP.practice=r.P;
var b=practiceDo(CURP.practice,'behavior_define',{goal_id:r.id,behavior:'say one true thing'});CURP.practice=b.P;
var q=practiceDo(CURP.practice,'protocol_add',{class:'custom',objective_id:b.id,steps:[{type:'behavior',instruction:'say one true thing'}],generated_by:{system:'cq'},contract_version:'quest/x/1'});if(!q.ok)throw Error(JSON.stringify(q.errs));CURP.practice=q.P;OKA=pSave();`,A);
const one=disk();vm.runInContext('CURP.name="renamed in B";OKB=pSave();',B);const two=disk();
console.log('saves said',A.OKA,B.OKB,'\nafter A',JSON.stringify(one),'\nafter B',JSON.stringify(two));
process.exit(two.intentions<one.intentions||two.plans<one.plans?1:0);
