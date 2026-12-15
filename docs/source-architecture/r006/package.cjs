#!/usr/bin/env node
'use strict';
// R006 canonical browser and CommonJS composition. Apply after R003/R005.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),r5=path.join(__dirname,'../r005');
function replaceOne(s,a,b){assert.equal(s.split(a).length,2,'anchor drift: '+a);return s.replace(a,()=>b);}
function bundle(parts){
 const names=['evidenceSession','decisionComposer','graphBridge'];
 let body=parts.map((s,i)=>replaceOne(s,"module.exports=function "+names[i]+"(","function "+names[i]+"(")).join('\n');
 body+="\nreturn function(E,templates){\n"+
 " if(!E||typeof E.srcTurnAnalysis!=='function'||typeof E.avatarGraphProject!=='function'||!templates)throw Error('missing canonical adapters');\n"+
 " var session=evidenceSession(E),dialogue=decisionComposer(E,session,templates),graph=graphBridge(E,session);\n"+
 " return Object.freeze({begin:session.begin,cancel:session.cancel,evidence:session.view,plan:dialogue.plan,approve:dialogue.approve,project:dialogue.project,graph:graph.project});\n};";
 return "/* SOURCE architecture candidate, generated from R005 factories. */\nvar srcCreateFramework=(function(){\n"+body+"\n})();\n";
}
function prepare(manifest,exp,parts){
 const source=bundle(parts);
 return {source,manifest:replaceOne(manifest,'engine/export.js\n','engine/source_framework.js\nengine/export.js\n'),
 exportSource:replaceOne(exp,'srcTurnAnalysis:srcTurnAnalysis,','srcTurnAnalysis:srcTurnAnalysis, srcCreateFramework:srcCreateFramework,')};
}
module.exports={bundle,prepare};
if(require.main===module){
 const mf=path.join(root,'atuned_src/MANIFEST'),ex=path.join(root,'atuned_src/engine/export.js'),dst=path.join(root,'atuned_src/engine/source_framework.js');
 assert.ok(!fs.existsSync(dst),'already applied or conflicting file');
 const parts=['evidence-session.cjs','decision-composer.cjs','graph-bridge.cjs'].map(f=>fs.readFileSync(path.join(r5,f),'utf8'));
 const p=prepare(fs.readFileSync(mf,'utf8'),fs.readFileSync(ex,'utf8'),parts);
 const create=new Function(p.source+'\nreturn srcCreateFramework;')();assert.equal(typeof create,'function');
 assert.ok(!/\brequire\s*\(|module\.exports/.test(p.source),'host-free factory');
 if(process.argv.includes('--apply')){fs.writeFileSync(dst,p.source,{flag:'wx'});fs.writeFileSync(mf,p.manifest);fs.writeFileSync(ex,p.exportSource);}
 console.log('R006 package syntax and anchors checked; canonical rebuild still required');
}
