// Standalone public-tool credential scan. Never output matched values.
// node tools/simple-release-generator/scope-secret-audit.mjs
import {readdir,readFile,lstat} from 'node:fs/promises';
import {dirname,join,relative,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
const patterns=[
 ['openai-token',/\bsk-(?:proj-)?[a-zA-Z0-9_-]{20,}\b/g],
 ['github-token',/\b(?:ghp_|github_pat_)[a-zA-Z0-9_]{32,}\b/g],
 ['aws-access-id',/\bAKIA[A-Z0-9]{16}\b/g],
 ['private-key',/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g],
 ['bearer-literal',/\bBearer\s+[a-zA-Z0-9_-]{24,}\b/g]
];
export function scanText(file,content){
 const result=[];
 for(const [rule,regexp] of patterns){
  regexp.lastIndex=0;
  for(const m of String(content).matchAll(regexp))result.push({file,rule,line:String(content).slice(0,m.index).split('\n').length});
 }
 return result;
}
export async function scanTree(folder=root){
 const findings=[],errors=[],scanned=[],skipped=[];
 async function walk(dir){
  for(const item of await readdir(dir,{withFileTypes:true})){
   if(item.name==='.git'||item.name==='node_modules')continue;
   // The static preview is a reproducible build artifact, not source.
   // Its inline bundle is larger than the source-file safety cap and is
   // separately checked by the packaging tests. Exclude it only when
   // scanning the actual tool root, never for arbitrary caller directories.
   if(dir===root&&folder===root&&(item.name==='.cloudflare-preview'||item.name==='.cloudflare-online')){
    skipped.push(item.name+' (generated build)');continue;
   }
   const absolute=join(dir,item.name),name=relative(folder,absolute),stat=await lstat(absolute);
   if(stat.isSymbolicLink()){skipped.push(name);continue}
   if(stat.isDirectory()){await walk(absolute);continue}
   if(!stat.isFile()){skipped.push(name);continue}
   // Scan text formats most likely to carry a credential. The prior allowlist
   // silently skipped env-family (.env.local), config (.yml/.toml/.ini),
   // script (.sh) and key (.pem) files, so a secret in any of them passed the
   // audit unseen. extname() cannot see the .env in ".env.local", so the
   // env family is matched by name as well.
   const ext=extname(name).toLowerCase(),lowerName=item.name.toLowerCase();
   const textExt=['','.mjs','.js','.cjs','.mts','.ts','.jsx','.tsx','.md','.html','.htm','.json','.svg','.css','.txt','.env','.yml','.yaml','.toml','.ini','.cfg','.conf','.properties','.xml','.sh','.bash','.zsh','.pem','.key','.crt','.cert'];
   const envFamily=lowerName==='.env'||lowerName.startsWith('.env.')||lowerName.includes('.env.');
   if(!(textExt.includes(ext)||envFamily)){skipped.push(name);continue}
   if(stat.size>2000000){errors.push({file:name,reason:'oversize'});continue}
   try{const content=await readFile(absolute,'utf8');scanned.push(name);findings.push(...scanText(name,content))}
   catch{errors.push({file:name,reason:'unreadable'})}
  }
 }
 await walk(folder);
 return {schema:'atuned.release.scope-audit',version:1,scanned:scanned.length,skipped:skipped.length,findings,errors,
  passed:findings.length===0&&errors.length===0,limit:'Signature-only current files; not history, PII or production-security approval.'};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const result=await scanTree();console.log(JSON.stringify(result,null,2));if(!result.passed)process.exitCode=1;
}
