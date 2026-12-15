'use strict';
// Conservative durable parity at existing Avatar Connections boundary.
// No new consent policy: explicit existing panel open and owner gate only.
function canonical(x){
 if(x===null||typeof x!=='object')return JSON.stringify(x);
 if(Array.isArray(x))return '['+x.map(canonical).join(',')+']';
 return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}';
}
function authority(h){
 try{
  if(!h.owner()||!h.open()||h.readOnly()||!h.bound())return null;
  const p=h.active();if(!p||!p.id)return null;
  const raw=h.store();if(typeof raw!=='string'||raw.length>4000000)return null;
  const rows=JSON.parse(raw);if(!Array.isArray(rows))return null;
  const matches=rows.filter(x=>x&&x.id===p.id);if(matches.length!==1)return null;
  const a=h.validate(JSON.parse(JSON.stringify(p))),b=h.validate(matches[0]);
  if(!a.ok||!b.ok)return null;
  const key=canonical(a.profile);if(key!==canonical(b.profile))return null;
  return {p,key,raw};
 }catch(e){return null;}
}
function project(h,selection){
 try{
  const a=authority(h);if(!a)return {status:'access_denied'};
  const r=h.reading(a.p),result=h.project({authorized:true,profile:a.p,reading:r,selection,engine:h.engine(),limit:6});
  const b=authority(h);
  if(!b||a.p!==b.p||a.key!==b.key||a.raw!==b.raw)return {status:'stale'};
  return result&&typeof result.status==='string'?result:{status:'unavailable'};
 }catch(e){return {status:'unavailable'};}
}
function install(s){
 const core='var avArchReadGraph=(function(){\n'+canonical.toString()+'\n'+authority.toString()+'\n'+project.toString()+'\nreturn project;\n})();\n';
 const anchor="function avGraphHTML(st){";
 const orig=" var rd=null;\n try{rd=readSeenOf(CURP);}catch(err){rd=null;}\n var e={traceFromRecord:traceFromRecord,traceNeighbors:traceNeighbors};\n if(typeof practiceTraceIntents==='function')e.practiceTraceIntents=practiceTraceIntents;\n var g=AVATAR_GRAPH.project({authorized:avOwn(),profile:CURP,reading:rd,\n  selection:{kind:'seat',id:st.seat},engine:e,limit:6});";
 const replacement=" var g=avArchReadGraph({owner:avOwn,open:function(){return !!AV.graphOpen;},readOnly:showOnly,\n  bound:function(){return STORE_BOUND;},active:function(){return CURP;},store:function(){return STORE.get(PKEY);},\n  validate:function(p){return validateProfile(p,{stored:true});},reading:readSeenOf,\n  project:AVATAR_GRAPH.project,engine:function(){var e={traceFromRecord:traceFromRecord,traceNeighbors:traceNeighbors};\n  if(typeof practiceTraceIntents==='function')e.practiceTraceIntents=practiceTraceIntents;return e;}},{kind:'seat',id:st.seat});";
 for(const [a,b] of [[anchor,core+anchor],[orig,replacement]]){if(s.split(a).length!==2)throw Error('Avatar graph anchor drift');s=s.replace(a,()=>b);}
 return s;
}
module.exports={authority,project,install};
