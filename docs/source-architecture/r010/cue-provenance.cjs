'use strict';
// R010 staged evidence delta. No host mutation or automatic apply.
// Feeling cues overlapping canonical marks must not relabel denied/other words.
function install(s){
 const a="  out.ev.push({id:'c'+i, src:'cue', s:r.s, e:r.e, text:t.slice(r.s,r.e), seat:null,\n   kind:r.kind, cue:r.cue, said:'said', state:'observed'});";
 const b="  var x={id:'c'+i, src:'cue', s:r.s, e:r.e, text:t.slice(r.s,r.e), seat:null,\n   kind:r.kind, cue:r.cue, said:'said', state:'observed', provenance:'cue_only'};\n  if(r.kind==='feeling'){\n   var matches=out.ev.filter(function(m){return m.src==='mark'&&m.s<r.e&&r.s<m.e;});\n   if(matches.length){\n    var owns=matches.map(function(m){return m.unclear||m.question?'unclear':m.said;});\n    var same=owns.every(function(v){return v===owns[0];});\n    x.provenance='mark_overlap';x.markIds=matches.map(function(m){return m.id;});\n    x.provenanceOwnership=same?owns[0]:'unclear';\n    x.said=x.provenanceOwnership==='unclear'?'other':x.provenanceOwnership;\n   }\n  }\n  out.ev.push(x);";
 if(s.split(a).length!==2)throw Error('R010 evidence anchor drift');
 return s.replace(a,()=>b);
}
module.exports={install};
