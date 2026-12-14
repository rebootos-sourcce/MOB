'use strict';
// Run from the repo root. Inventory lexical matches; review aliases and all
// indirect calls manually. Exits nonzero on an unreadable manifest entry.
const fs=require('node:fs'),path=require('node:path');
const needles=/\b(?:PKEY|STORE|STORE_SEEN|pPersist|pSave|pImport|pNew|pSnap|pDel|pDelete|pUndo|persistNow|persistYou|saveYou|saveProfile|bindStore|profileSyncImport)\b|source\.profiles|localStorage\s*\./;
function scan(root='atuned_src'){
 const names=fs.readFileSync(path.join(root,'MANIFEST'),'utf8').split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!s.startsWith('#'));
 const matches=[],errors=[];
 for(const name of names){try{const source=fs.readFileSync(path.join(root,name),'utf8');source.split(/\r?\n/).forEach((line,i)=>{if(needles.test(line))matches.push({file:name,line:i+1,text:line.trim()});});}catch(e){errors.push({file:name,error:e.message});}}
 return {manifestEntries:names.length,matches,errors,scope:'lexical candidates, not proof of exhaustive indirect write coverage'};
}
module.exports={scan};
if(require.main===module){const r=scan();console.log(JSON.stringify(r,null,2));if(r.errors.length)process.exitCode=1;}
