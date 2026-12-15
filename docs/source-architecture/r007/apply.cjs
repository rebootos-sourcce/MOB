#!/usr/bin/env node
'use strict';
// Run only after R001/R003/R005/R006 package apply + rebuild in clean isolated checkout.
// No generated files edited by this script. Check all sources before writing any.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..');
const J=require('./journal.cjs'),D=require('./delivery.cjs'),G=require('./graph.cjs');
const blob=s=>{const b=Buffer.from(s);return crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');};
const files=[['atuned_src/ui/storyui.js',J.pin,s=>D.install(J.install(s))],['atuned_src/ui/avatarui.js','9335a990f5e38293dbf6d691bcdbbcf3260ffcb2',G.install]];
const prepared=files.map(([f,pin,install])=>{const file=path.join(root,f),s=fs.readFileSync(file,'utf8');assert.equal(blob(s),pin,f+' drift; rebase after lease');const candidate=install(s);new Function(candidate);return {file,candidate};});
assert.ok(fs.readFileSync(path.join(root,'atuned_src/MANIFEST'),'utf8').includes('engine/source_framework.js\n'),'R006 canonical package prerequisite');
if(process.argv.includes('--apply')){
 assert.ok(process.argv.includes('--journal-lease-confirmed')&&process.argv.includes('--avatar-lease-confirmed'),'both integration leases required');
 for(const f of prepared)fs.writeFileSync(f.file,f.candidate);
}
console.log({prepared:prepared.length,applied:process.argv.includes('--apply'),nativeAcceptance:false});
