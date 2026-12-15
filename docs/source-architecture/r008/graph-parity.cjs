'use strict';
// Same conservative R007 authorization, fewer full validations per projection.
const R=require('../r007/graph.cjs');
function install(s){
 s=R.install(s);
 const a="  const a=h.validate(JSON.parse(JSON.stringify(p))),b=h.validate(matches[0]);";
 const b="  const live=JSON.stringify(p);\n  const a=h.validate(JSON.parse(live)),b=h.validate(matches[0]);";
 const c="  return {p,key,raw};",d="  return {p,key,raw,live};";
 const e="  const b=authority(h);\n  if(!b||a.p!==b.p||a.key!==b.key||a.raw!==b.raw)return {status:'stale'};";
 const f="  if(!h.owner()||!h.open()||h.readOnly()||!h.bound()||h.active()!==a.p||\n     h.store()!==a.raw||JSON.stringify(a.p)!==a.live)return {status:'stale'};";
 for(const [x,y] of [[a,b],[c,d],[e,f]]){if(s.split(x).length!==2)throw Error('graph parity anchor drift');s=s.replace(x,()=>y);}
 return s;
}
module.exports={install};
