'use strict';
// Dependency evidence, not an automatic upgrade or exception mechanism.
const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const output=path.resolve(process.argv[2]||'audit-evidence');
fs.mkdirSync(output,{recursive:true});
const npm=process.platform==='win32'?'npm.cmd':'npm';
function run(args,name){
 const r=spawnSync(npm,args,{encoding:'utf8',maxBuffer:32*1024*1024,timeout:180000});
 fs.writeFileSync(path.join(output,name+'.json'),r.stdout||'');
 if(r.error)throw r.error;
 let report;
 try{report=JSON.parse(r.stdout);}catch(_){throw Error(name+' returned no usable JSON');}
 if(report.error)throw Error(name+' returned a registry/tool error');
 return {report,exitCode:r.status};
}
function summarize(name,data){
 const counts=data.report.metadata?.vulnerabilities;
 if(!counts||!['high','critical'].every(k=>Number.isInteger(counts[k])&&counts[k]>=0))throw Error(name+' missing vulnerability counts');
 const findings=Object.entries(data.report.vulnerabilities||{}).filter(([,v])=>['high','critical'].includes(v.severity)).map(([pkg,v])=>({package:pkg,severity:v.severity,isDirect:!!v.isDirect,range:v.range,via:(v.via||[]).map(x=>typeof x==='string'?x:{source:x.source,name:x.name,severity:x.severity,range:x.range}),fixAvailable:typeof v.fixAvailable==='object'?{name:v.fixAvailable.name,version:v.fixAvailable.version,isSemVerMajor:!!v.fixAvailable.isSemVerMajor}:!!v.fixAvailable}));
 return {name,counts,exitCode:data.exitCode,unacceptedHighOrCritical:counts.high+counts.critical,findings};
}
try{
 const runtime=summarize('runtime',run(['audit','--omit=dev','--json'],'runtime-audit'));
 const all=summarize('all',run(['audit','--json'],'full-audit'));
 console.log('STUDIO_DEPENDENCY_FINDINGS '+JSON.stringify({runtime,all}));
 const sbom=run(['sbom','--sbom-format','cyclonedx','--json'],'sbom');
 if(sbom.exitCode!==0||sbom.report.bomFormat!=='CycloneDX')throw Error('SBOM generation failed');
 const summary={runtime,all,sbomComponents:sbom.report.components?.length??0,exceptions:[],runtimeGate:runtime.unacceptedHighOrCritical===0};
 fs.writeFileSync(path.join(output,'summary.json'),JSON.stringify(summary,null,2)+'\n');
 console.log('STUDIO_DEPENDENCY_AUDIT '+JSON.stringify(summary));
 if(!summary.runtimeGate)process.exitCode=1;
}catch(error){
 console.error('Dependency qualification incomplete: '+error.message);process.exitCode=1;
}
