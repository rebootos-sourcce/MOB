'use strict';
// Explicit test mode only; never collect user recordings or auth tokens.
// A bounded JSONL trace survives packaged Windows GUI stdout loss.
const fs=require('node:fs'),path=require('node:path');
let written=0;
function write(stage,details={}){
 if(process.env.MOB_SMOKE!=='1'||!process.env.MOB_SMOKE_DIR||written>=1024*1024)return;
 try{
  const root=process.env.MOB_SMOKE_DIR;
  fs.mkdirSync(root,{recursive:true});
  const line=JSON.stringify({stage,time:new Date().toISOString(),...details})+'\n';
  if(written+Buffer.byteLength(line)>1024*1024)return;
  fs.appendFileSync(path.join(root,'smoke-diagnostics.jsonl'),line,{mode:0o600});written+=Buffer.byteLength(line);
 }catch(_){}
}
module.exports={write};
