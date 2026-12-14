'use strict';
// V2-P01 isolated candidate, not in product manifest. Run from MOB root.
// Actual engine used in test memory only. No persisted writes.
function releaseHandoff(req,E,preflight,channels,protocolId,mode){
 const denied=reason=>({ok:false,reason,writeAuthority:'NONE'});
 const gate=preflight(req,E);if(!gate.ok)return denied(gate.reason);
 if(req.objective!=='release')return denied('not_release');
 if(!Array.isArray(channels)||!channels.length||new Set(channels).size!==channels.length||channels.some(c=>!['Llimit','Rlimit','Ltruth','Rtruth'].includes(c)))return denied('invalid_channels');
 if(!['new','rerun'].includes(mode))return denied('invalid_mode');
 try{
 const P=req.profile.practice,protocols=P&&P.protocols;if(!Array.isArray(protocols))return denied('practice_unavailable');
 const accepted=protocols.filter(p=>p.id===protocolId&&p.status==='accepted').sort((a,b)=>b.version-a.version)[0];
 if(!accepted||accepted.class!=='release')return denied('protocol_not_accepted');
 const ids=accepted.target_patterns?.pattern_ids;if(!Array.isArray(ids)||ids.length!==1||ids[0]!=='addr:'+req.patternId)return denied('target_mismatch');
 const p=E.practiceReleasePlan(req.profile,protocolId,channels,mode);
 if(!p.ok||!Array.isArray(p.keys)||!Array.isArray(p.addrs)||p.addrs.length!==1||p.addrs[0]!==req.patternId)return denied('plan_unavailable');
 const node=E.NODES.find(n=>n.i===req.patternId);if(!node)return denied('unknown_pattern');
 const lines=p.keys.map(key=>{const [a,ch,i]=key.split(':');if(a!==String(req.patternId)||!channels.includes(ch)||!/^\d+$/.test(i))throw Error('key');const line=E.relLine(node,ch,Number(i));if(!line||typeof line.text!=='string'||!line.text.trim()||line.truth!==ch.endsWith('truth'))throw Error('line');return {key,text:line.text,truth:line.truth,source:line.src};});
 if(lines.length>p.cap||new Set(p.keys).size!==p.keys.length)return denied('plan_cap_or_duplicate');
 return {ok:true,mode,cap:p.cap,lines,writeAuthority:'NONE'};
 }catch(e){return denied('release_engine_read_failed')}
}
function releaseTests(E,preflight,releaseHandoff){
 const t='2026-12-14T12:00:00.000Z',p=E.blankProfile('Fixture');p.id='release-fixture';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{},ob:{yes:[46],no:[]}}];const v=E.validateProfile(p);if(!v.ok)throw Error(v.errs);let q=v.profile;
 const req=()=>({profile:q,activeProfileId:q.id,authorized:true,userSelected:true,saved:true,storyId:t,patternId:46,objective:'release'});
 const channels=['Llimit','Rlimit','Ltruth','Rtruth'];let count=0;const check=(x,s)=>{if(!x)throw Error(s);count++};const call=(r=req(),ch=channels,id='p1',mode='new')=>releaseHandoff(r,E,preflight,ch,id,mode);
 const go=(a,b)=>{const r=E.practiceDo(q.practice,a,b,t);if(!r.ok)throw Error(r.errs);q={...q,practice:r.P};};
 go('protocol_add',{id:'p1',class:'release',target_patterns:['addr:46'],steps:[{type:'release',instruction:'Practice'}],generated_by:{system:'test',model_version:'0'}});
 check(call().reason==='protocol_not_accepted','proposal cannot open release');
 go('protocol_accept',{id:'p1'});const snap=JSON.stringify(q),res=call();check(res.ok&&res.lines.length>0,'canonical generator called');check(res.lines.every(x=>x.key.startsWith('46:')),'exact address only');check(res.lines.some(x=>x.truth)&&res.lines.some(x=>!x.truth),'release and reframe');check(JSON.stringify(q)===snap,'no meter writes');check(res.lines.length<=res.cap,'cap honored');
 check(call({...req(),authorized:false}).ok===false,'authorization');check(call({...req(),objective:'becoming'}).reason==='not_release','wrong objective');check(call(req(),['bogus']).reason==='invalid_channels','channel validation');check(call(req(),channels,'p1','wrong').reason==='invalid_mode','mode validation');check(call(req(),channels,'none').reason==='protocol_not_accepted','missing protocol');
 const rerun=call(req(),channels,'p1','rerun');check(rerun.ok&&rerun.lines.length===0,'no unrun line presented as rerun');
 return {passed:count,failed:0,generatedLines:res.lines.length,cap:res.cap};
}
module.exports={releaseHandoff,releaseTests};
if(require.main===module){const fs=require('node:fs'),path=require('node:path');const m={exports:{}};new Function('module','exports',fs.readFileSync(path.resolve(process.env.ENGINE||'engine.js'),'utf8')+'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,AVATAR_GRAPH});')(m,m.exports);const E=m.exports;console.log(JSON.stringify(releaseTests(E,require('./preflight.cjs').preflight,releaseHandoff),null,2));}
