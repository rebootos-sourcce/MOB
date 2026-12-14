'use strict';
// V2-P01 isolated candidate, not in product manifest. Run from MOB root.
// Actual engine used in test memory only. No persisted writes.
function compassHandoff(req,E,preflight){
 const gate=preflight(req,E);if(!gate.ok)return {ok:false,reason:gate.reason,writeAuthority:'NONE'};
 try{
 const n=E.NODES.find(n=>n.i===req.patternId),result=E.read(req.profile),r=result?.reading;
 if(!n||!r||r.rec!==req.profile.id||!Array.isArray(r.seats))return {ok:false,reason:'reading_mismatch',writeAuthority:'NONE'};
 const row=r.seats.find(x=>x.seat===n.b);if(!row)return {ok:false,reason:'seat_unavailable',writeAuthority:'NONE'};
 const position=r.unread?null:E.compassAt(row);
 if(position!==null&&(!Number.isFinite(position)||position<0||position>100))return {ok:false,reason:'invalid_position',writeAuthority:'NONE'};
 const poles=E.MIRROR.filter(x=>x.seat===n.b).map(x=>({key:x.k,toward:x.up,awayFrom:x.dn}));
 return {ok:true,patternId:n.i,seat:n.b,position,measurement:position===null?'not_measured':'measured',options:poles,stage:'foundation_proposal',advancedAffirmation:false,writeAuthority:'NONE'};
 }catch(e){return {ok:false,reason:'compass_read_failed',writeAuthority:'NONE'}}
}
function compassTests(E,preflight,compassHandoff){
 const t='2026-12-14T12:00:00.000Z',p=E.blankProfile('Fixture');p.id='compass-fixture';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{},ob:{yes:[46],no:[]}}];const v=E.validateProfile(p);if(!v.ok)throw Error(v.errs);const q=v.profile;const req={profile:q,activeProfileId:q.id,authorized:true,userSelected:true,saved:true,storyId:t,patternId:46,objective:'becoming'};let n=0;const check=(c,s)=>{if(!c)throw Error(s);n++};const snapshot=JSON.stringify(q);
 const x=compassHandoff(req,E,preflight);check(x.ok,'actual compass read');check(x.seat==='Solar','canonical seat');check(x.options.some(y=>y.key==='PO'),'existing pole');check(x.position===null&&x.measurement==='not_measured','unanswered remains unmeasured');check(!x.advancedAffirmation&&x.stage==='foundation_proposal','no advanced affirmation inferred');check(JSON.stringify(q)===snapshot,'profile unchanged');check(!compassHandoff({...req,activeProfileId:'other'},E,preflight).ok,'profile scope');
 check(!compassHandoff(req,{...E,read:()=>({reading:{rec:'other',seats:[]}})},preflight).ok,'reading scope');
 const mock={...E,read:()=>({reading:{rec:q.id,unread:false,seats:[{seat:'Solar',weight:.4,ig:.8}]}})};const y=compassHandoff(req,mock,preflight);check(y.position===E.compassAt({weight:.4,ig:.8}),'measured row canonical math');check(!y.advancedAffirmation,'measurement does not unlock divine automatically');
 return {passed:n,failed:0,seat:x.seat,position:x.position};
}
module.exports={compassHandoff,compassTests};
if(require.main===module){const fs=require('node:fs'),path=require('node:path');const m={exports:{}};new Function('module','exports',fs.readFileSync(path.resolve(process.env.ENGINE||'engine.js'),'utf8')+'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,AVATAR_GRAPH});')(m,m.exports);const E=m.exports;console.log(JSON.stringify(compassTests(E,require('./preflight.cjs').preflight,compassHandoff),null,2));}
