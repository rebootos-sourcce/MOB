/* node p2-quest.js [engine.js]  does today's practice record hold one whole quest with no new field? */
const E=require(require('path').resolve(process.argv[2]||'engine.js'));const J=x=>JSON.stringify(x);
const p=JSON.parse(J(E.blankProfile('q')));Object.keys(p.laws).forEach(k=>{p.laws[k]=5;});
const D=864e5,t0=Date.now()-6*D,iso=n=>new Date(t0+n*D).toISOString();
const go=(a,o)=>{const x=E.practiceDo(p.practice,a,o);if(!x.ok){console.log('REFUSED',a,J(x.errs));return null;}p.practice=x.P;return x.id;};
const read=()=>{const v=E.validateProfile(JSON.parse(J(p)));if(!v.ok)return v.errs;E.loadProfile(v.profile);return {cq:+E.compute().CQ.toFixed(3),points:E.progressSettle(v.profile,Date.now()).credits.length,whole:E.wholeOf(v.profile,Date.now()).pct};};
console.log('before',J(read()));
const g=go('goal_create',{title:'Stand in your truth',description:'Express yourself without compromising your truth',start_at:iso(0),target_at:iso(20)});
const b=go('behavior_define',{goal_id:g,behavior:'say one true thing'});
const pr=go('protocol_add',{class:'custom',objective_id:b,steps:[{type:'behavior',instruction:'say one true thing'}],generated_by:{system:'cq'},contract_version:'quest/stand-in-your-truth/1'});
const st=()=>p.practice.protocols.map(x=>[x.version,x.status]);console.log('offered',J(st()));go('protocol_accept',{id:pr});
const r=go('ritual_create',{protocol_id:pr,title:'Stand in your truth',end_at:iso(20)});
for(let i=0;i<7;i++){const e=go('event_schedule',{ritual_id:r,scheduled_at:iso(i)});['available','started','completed'].forEach(to=>go('event_move',{id:e,to}));}
console.log('days kept',p.practice.practice_events.filter(e=>e.status==='completed').length);
go('protocol_revise',{id:pr,reason:'adapt',set:{steps:[{type:'behavior',instruction:'say two'}]},adaptation:'increase_difficulty',generated_by:{system:'cq'}});console.log('change proposed',J(st()));
go('protocol_reject',{id:pr});console.log('change refused',J(st()));
go('ritual_pause',{id:r});go('ritual_resume',{id:r});go('goal_status',{id:g,to:'paused'});go('goal_status',{id:g,to:'active'});
const ev=go('evidence_record',{source:'user',type:'behavioral',dimension:'effect',goal_id:g,metric:'lived',notes:'I said it to my boss'});
go('goal_status',{id:g,to:'completed'});console.log('goal',p.practice.goals[0].status,'| evidence on the goal',J(p.practice.evidence.map(e=>[e.goal_id===g,e.metric,e.src])));
console.log('after ',J(read()));
