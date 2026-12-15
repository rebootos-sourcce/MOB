'use strict';
// R062 proposal only. Does not mutate product files. Review backward compatibility before application.
const edits={
  "atuned_src/engine/practice.js": [
    [
      "'skipped','missed','interrupted'];",
      "'skipped','missed','interrupted','abandoned'];"
    ],
    [
      "'PRACTICE_COMPLETED','PRACTICE_INTERRUPTED',",
      "'PRACTICE_COMPLETED','PRACTICE_INTERRUPTED','PRACTICE_ABANDONED',"
    ],
    [
      "partial. The four end states go nowhere:",
      "partial, or explicitly abandoned for an unfinished one-step event. The five end states go nowhere:"
    ],
    [
      "interrupted:['started','partial'],",
      "interrupted:['started','partial','abandoned'],"
    ],
    [
      "partial:[], completed:[], skipped:[], missed:[]};",
      "partial:[], completed:[], skipped:[], missed:[], abandoned:[]};"
    ],
    [
      "skipped:'RITUAL_SKIPPED', missed:'RITUAL_MISSED'};",
      "skipped:'RITUAL_SKIPPED', missed:'RITUAL_MISSED', abandoned:'PRACTICE_ABANDONED'};"
    ],
    [
      "if((st==='started'||st==='interrupted'||st==='partial')&&!x.started_at)",
      "if(st==='abandoned'&&!(ex.steps_expected===1&&ex.steps_completed===0))errs.push(p2+' is abandoned but not an unfinished one-step event');\n   if((st==='started'||st==='interrupted'||st==='partial'||st==='abandoned')&&!x.started_at)"
    ],
    [
      "var ex=x.execution, from=x.status;",
      "var ex=x.execution, from=x.status;\n   if(a.to==='abandoned'&&(ex.steps_expected!==1||ex.steps_completed!==0||a.steps_completed!==undefined||a.duration_seconds!==undefined||a.quality!==undefined)){errs.push('abandonment cannot rewrite execution or quality');return null;}"
    ],
    [
      "skipped:0,interrupted:0,statusUnknown:0",
      "skipped:0,interrupted:0,abandoned:0,statusUnknown:0"
    ],
    [
      "['partial','missed','skipped','interrupted'].indexOf(pe.status)",
      "['partial','missed','skipped','interrupted','abandoned'].indexOf(pe.status)"
    ]
  ],
  "atuned_src/ui/ritual.js": [
    [
      "/* Schedule pause is distinct from interrupting a running practice.",
      "if(ev&&pending.length===1&&ev.protocol_id===pr.id&&ev.status==='interrupted'&&ev.execution.steps_expected===1&&ev.execution.steps_completed===0)actions.push('abandon');\n  /* Schedule pause is distinct from interrupting a running practice."
    ],
    [
      "interrupt:'Interrupt',resume:'Resume practice',complete:",
      "interrupt:'Interrupt',abandon:'End without completing',resume:'Resume practice',complete:"
    ],
    [
      "esc(x.state==='none'?'Not started':x.state)",
      "esc(x.state==='none'?'Not started':x.state==='abandoned'?'Ended without completing':x.state)"
    ],
    [
      "}else if(action==='interrupt'||action==='resume'||action==='complete'){",
      "}else if(action==='abandon'){go('event_move',{id:event,to:'abandoned'});\n  }else if(action==='interrupt'||action==='resume'||action==='complete'){"
    ]
  ]
};
function patch(s,es){for(const [a,b] of es){if(s.split(a).length!==2)throw Error("anchor "+a);s=s.replace(a,b)}return s}
const fs=require('node:fs');const ep='atuned_src/engine/practice.js',rp='atuned_src/ui/ritual.js';
const old=fs.readFileSync(ep,'utf8'),engine=fs.readFileSync('engine.js','utf8');if(engine.split(old).length!==2)throw Error('generated engine not in source parity for practice');
const overlay={'engine.js.baseline':engine,'engine.js':engine.replace(old,patch(old,edits[ep])),[rp]:patch(fs.readFileSync(rp,'utf8'),edits[rp])};
const fixture=fs.readFileSync('v2-source-orchestration/r061-ritual-graph-refusal.cjs','utf8')+"\ncheck('explicit abandon after revision preserves history and enables repeat',()=>{let x=host();assert(act(x,'start'));x.revise();assert(act(x,'interrupt'));let before=x.disk().practice,e=before.practice_events[0];assert(x.h.ritV2HTML().includes('End without completing'));assert(!act(x,'abandon',false));assert(act(x,'abandon'));let after=x.disk().practice,z=after.practice_events[0];assert.equal(z.status,'abandoned');assert.equal(z.started_at,e.started_at);assert.equal(z.completed_at,null);assert.equal(z.protocol_version,1);assert.deepEqual(z.execution,e.execution);assert.deepEqual(z.quality,e.quality);assert.deepEqual(after.evidence,before.evidence);assert.deepEqual(after.outcomes,before.outcomes);assert.deepEqual(after.log.slice(0,-1),before.log);assert.equal(after.log.at(-1).type,'PRACTICE_ABANDONED');for(const a of ['resume','complete','positive','abandon'])assert(!act(x,a));assert(act(x,'start'));assert.equal(x.disk().practice.practice_events[1].protocol_version,2);assert.deepEqual(x.disk().practice.practice_events[0],z);});\ncheck('revoked graph can stop but cannot restart',()=>{let x=host();assert(act(x,'start'));x.graph('refused');assert(act(x,'interrupt'));assert(act(x,'abandon'));assert(!act(x,'start'));assert.equal(x.disk().practice.evidence.length,0);});\ncheck('stale stop gesture refuses without write',()=>{let x=host();assert(act(x,'start'));assert(act(x,'interrupt'));x.h.ritV2HTML();x.drift();assert(!x.h.ritV2Act('v2-x-r','abandon',true));assert.equal(x.calls(),2);});\ncheck('engine refuses invented progress and terminal rewrites',()=>{let x=host();assert(act(x,'start'));let P=x.disk().practice,id=P.practice_events[0].id;assert(!E.practiceDo(P,'event_move',{id,to:'abandoned'},t).ok);assert(act(x,'interrupt'));P=x.disk().practice;for(const args of [{to:'abandoned',steps_completed:1},{to:'abandoned',steps_completed:0},{to:'abandoned',duration_seconds:9},{to:'abandoned',quality:{effort:10}},{to:'partial',steps_completed:0},{to:'partial',steps_completed:1}]){const z=E.practiceDo(P,'event_move',{id,...args},t);assert(!z.ok,JSON.stringify(args));assert.equal(z.P,P);}const z=E.practiceDo(P,'event_move',{id,to:'abandoned'},t);assert(z.ok,JSON.stringify(z.errs));let q=x.disk();q.practice=z.P;assert(E.validateProfile(q).ok);for(const to of ['started','completed','partial','abandoned','missed','skipped'])assert(!E.practiceDo(z.P,'event_move',{id,to},t).ok,to);for(const change of [v=>v.started_at=null,v=>v.completed_at=t,v=>v.execution.steps_completed=1,v=>v.execution.steps_expected=2]){let bad=JSON.parse(JSON.stringify(q));change(bad.practice.practice_events[0]);assert(!E.validateProfile(bad).ok);}});\ncheck('current interrupted event can end without completion',()=>{let x=host();assert(act(x,'start'));assert(act(x,'interrupt'));assert(act(x,'abandon'));assert.equal(x.h.ritV2Rows(x.p)[0].count,0);assert(act(x,'start'));assert.equal(x.disk().practice.practice_events.length,2);});\nconsole.log(n+' R062 candidate checks (5 new, 39 inherited; source overlays, simulated host).');\n";
new Function('require','console',fixture+"\ncheck('old engine refuses new enum: requires compatibility review before any durable write',()=>{let x=host();assert(act(x,'start'));assert(act(x,'interrupt'));assert(act(x,'abandon'));const Old=new Function('module','exports',fs.readFileSync('engine.js.baseline','utf8')+';return {validateProfile};')({exports:{}},{});assert(E.validateProfile(x.disk()).ok);assert(!Old.validateProfile(x.disk()).ok);});\nconsole.log(n+' R062 candidate checks total (6 new, 39 inherited; old-reader compatibility blocker demonstrated).');\n")(x=>x==='node:fs'?{readFileSync:n=>Object.hasOwn(overlay,n)?overlay[n]:fs.readFileSync(n,'utf8')}:require(x),console);
