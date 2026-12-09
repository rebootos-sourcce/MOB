'use strict';
// Candidate-only lockfile generation in a disposable checkout. Never push,
// release, or substitute the candidate for the baseline without review.
const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const root=process.cwd(),out=path.join(root,'candidate-evidence');
fs.mkdirSync(out,{recursive:true});
const candidate=JSON.parse(fs.readFileSync('package.json','utf8'));
candidate.devDependencies.electron='45.7.0';
candidate.devDependencies['electron-builder']='26.18.0';
// First evaluate targeted transitive overrides; do not downgrade the ASR API.
candidate.overrides={...candidate.overrides,protobufjs:'^7.6.3',sharp:'^0.35.5','cross-spawn':'^7.1.1',tar:'^8.0.2'};
fs.writeFileSync('package.json',JSON.stringify(candidate,null,2)+'\n');
function run(args,opts={}){
 const r=spawnSync('npm',args,{stdio:'inherit',timeout:300000,...opts});
 if(r.error)throw r.error;
 return r.status??1;
}
const resolve=run(['install','--package-lock-only','--ignore-scripts','--no-audit','--no-fund']);
if(resolve!==0){console.error('Candidate dependency resolution failed; baseline unchanged');process.exit(resolve);}
for(const file of ['package.json','package-lock.json'])fs.copyFileSync(file,path.join(out,file));
const install=run(['ci','--ignore-scripts','--no-fund','--no-audit']);
if(install!==0){console.error('Candidate package install failed; baseline unchanged');process.exit(install);}
const result=spawnSync(process.execPath,['scripts/dependency-audit.cjs',out],{stdio:'inherit',timeout:300000});
if(result.error)throw result.error;
const audit=result.status??1;
if(audit!==0)process.exitCode=1;
