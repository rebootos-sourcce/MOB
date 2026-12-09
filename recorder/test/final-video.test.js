'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const os=require('node:os');
const {saveFinalVideo}=require('../src/main/final-video');
async function fixture(fn){const dir=await fs.mkdtemp(path.join(os.tmpdir(),'atune-final-'));try{await fn(dir);}finally{await fs.rm(dir,{recursive:true,force:true});}}
test('completed file published at requested path and staging cleaned',()=>fixture(async dir=>{
 const out=path.join(dir,'take.mp4');
 const result=await saveFinalVideo(out,'mp4',async temp=>{await fs.writeFile(temp,'finished');return {output:temp};});
 assert.equal(result.output,out);assert.equal(result.sizeBytes,8);assert.equal(await fs.readFile(out,'utf8'),'finished');
 assert.deepEqual(await fs.readdir(dir),['take.mp4']);
}));
test('existing output and concurrent collision cannot overwrite original',()=>fixture(async dir=>{
 const out=path.join(dir,'take.mp4');await fs.writeFile(out,'original');
 await assert.rejects(()=>saveFinalVideo(out,'mp4',()=>{throw Error('must not run');}),/already exists/);
 assert.equal(await fs.readFile(out,'utf8'),'original');
 const next=path.join(dir,'next.mp4');
 await assert.rejects(()=>saveFinalVideo(next,'mp4',async temp=>{await fs.writeFile(temp,'new');await fs.writeFile(next,'other');}),/already exists/);
 assert.equal(await fs.readFile(next,'utf8'),'other');
}));
test('failed, empty, canceled or mismatched render leaves no final output',()=>fixture(async dir=>{
 const out=path.join(dir,'take.mp4');
 await assert.rejects(()=>saveFinalVideo(out,'mp4',async temp=>{await fs.writeFile(temp,'partial');throw Error('encode failure');}),/encode failure/);
 await assert.rejects(()=>saveFinalVideo(out,'mp4',temp=>fs.writeFile(temp,'')),/empty/);
 const ac=new AbortController();
 await assert.rejects(()=>saveFinalVideo(out,'mp4',async temp=>{await fs.writeFile(temp,'partial');ac.abort();},{signal:ac.signal}));
 await assert.rejects(()=>saveFinalVideo(out,'webm',()=>{}),/extension/);
 assert.deepEqual(await fs.readdir(dir),[]);
}));
