'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const os=require('node:os');
const {createDerivative,registerDerivative}=require('../src/main/derivative');
async function withRoot(fn){
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'atune-test-'));
 try{await fn(root);}finally{await fs.rm(root,{recursive:true,force:true});}
}
test('concurrent derivatives preserve source and both outputs',()=>withRoot(async root=>{
 const original=path.join(root,'source.webm');
 await fs.writeFile(original,'original');
 const out=path.join(root,'derivatives');
 const [a,b]=await Promise.all([
   createDerivative(out,'mp4',p=>fs.writeFile(p,'first')),
   createDerivative(out,'mp4',p=>fs.writeFile(p,'second'))
 ]);
 assert.notEqual(a.path,b.path);
 assert.equal(await fs.readFile(a.path,'utf8'),'first');
 assert.equal(await fs.readFile(b.path,'utf8'),'second');
 assert.equal(await fs.readFile(original,'utf8'),'original');
 assert.equal(a.size,5);
}));
test('failed or empty producer cannot leave a ready artifact',()=>withRoot(async root=>{
 await assert.rejects(()=>createDerivative(root,'mp4',async p=>{await fs.writeFile(p,'partial');throw Error('render failed');}),/render failed/);
 await assert.rejects(()=>createDerivative(root,'mp4',p=>fs.writeFile(p,'')),/empty/);
 assert.deepEqual(await fs.readdir(root),[]);
 await assert.rejects(()=>createDerivative(root,'../mp4',()=>{}),/format/);
}));
test('database insertion failure discards only new artifact; flush failure preserves it',()=>withRoot(async root=>{
 const a=await createDerivative(root,'mp4',p=>fs.writeFile(p,'new'));
 await assert.rejects(()=>registerDerivative(a,()=>{throw Error('insert');},async()=>{}),/insert/);
 await assert.rejects(()=>fs.stat(a.path),{code:'ENOENT'});
 const b=await createDerivative(root,'mp4',p=>fs.writeFile(p,'new'));
 await assert.rejects(()=>registerDerivative(b,()=>{},async()=>{throw Error('flush');}),/flush/);
 assert.equal(await fs.readFile(b.path,'utf8'),'new');
}));
