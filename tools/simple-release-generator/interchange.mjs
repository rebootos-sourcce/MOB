// Local-only interchange contract; never posts or persists data.
// A transfer includes a user's story, so explicit permission is required.
export const INTERCHANGE_SCHEMA = 'atuned.release-pattern.exchange';
export const INTERCHANGE_VERSION = 1;
function requireContract(C){
 if(!C||typeof C.portableArtifact!=='function'||typeof C.validateProgress!=='function')throw Error('Release contract required.');
}
export function createInterchange(C,artifact,progress,{consent=false}={}){
 requireContract(C);
 if(consent!==true)throw Error('Explicit permission is required before preparing a transferable practice.');
 return {
  schema:INTERCHANGE_SCHEMA,version:INTERCHANGE_VERSION,transfer:'manual-only',
  artifact:C.portableArtifact(artifact),
  progress:{manuallyMarked:[...C.validateProgress(progress)]},
  notice:'Contains a personal story. Export or share only with the person’s permission.'
 };
}
export function readInterchange(C,payload){
 requireContract(C);
 let data=payload;
 if(typeof payload==='string'){
  if(payload.length>500000)throw Error('Interchange is too large.');
  try{data=JSON.parse(payload)}catch{throw Error('Invalid interchange JSON.')}
 }
 if(!data||typeof data!=='object'||Array.isArray(data)||data.schema!==INTERCHANGE_SCHEMA||data.version!==INTERCHANGE_VERSION||data.transfer!=='manual-only'||!data.progress||typeof data.progress!=='object')throw Error('Unsupported interchange envelope.');
 return {artifact:C.portableArtifact(data.artifact),progress:C.validateProgress(data.progress.manuallyMarked)};
}
