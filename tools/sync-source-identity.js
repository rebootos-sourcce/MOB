#!/usr/bin/env node
/* Generate the server's read-only mirror of the client identity contract.
   Usage: node tools/sync-source-identity.js path/to/server/src/source-identity.js */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../atuned_src/engine/source_identity.js'),'utf8');
const identity=vm.runInNewContext(source+';SRC_IDENTITY');
if(!/^source-identity-\d+$/.test(identity.version)||typeof identity.statement!=='string')throw Error('invalid identity');
const out='// Generated from MOB/atuned_src/engine/source_identity.js. Edit the canonical source.\n'
 +'export const SOURCE_IDENTITY = Object.freeze('+JSON.stringify({version:identity.version,statement:identity.statement})+');\n';
if(!process.argv[2]){process.stdout.write(out);process.exit(0);}
const dest=path.resolve(process.argv[2]);
if(process.argv.includes('--check')){
 if(fs.readFileSync(dest,'utf8')!==out)throw Error('identity mirror differs from the canonical source');
}else fs.writeFileSync(dest,out);
