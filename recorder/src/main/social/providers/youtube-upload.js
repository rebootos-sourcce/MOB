'use strict';
// Provider protocol only. Caller must supply a trusted, durable approved
// job and encrypted session checkpoint store. No renderer/API wiring.
const {accountKey,capability}=require('../../../shared/social-contract');
const BASE='https://youtube.googleapis.com';
function publishIntent(account,input){
 if(account.platform!=='youtube')throw Error('Incorrect provider');
 if(!input||typeof input.contentId!=='string'||!input.contentId||typeof input.version!=='string'||!input.version||typeof input.sha256!=='string'||!(/^[a-f0-9]{64}$/).test(input.sha256)||!Number.isSafeInteger(input.bytes)||input.bytes<=0||!['video/mp4','video/webm'].includes(input.mime))throw Error('Invalid approved media identity');
 if(typeof input.title!=='string'||!input.title.trim()||input.title.length>100||typeof input.description!=='string'||input.description.length>5000||typeof input.categoryId!=='string'||!(/^[0-9]{1,6}$/).test(input.categoryId))throw Error('Invalid video metadata');
 if(!['private','unlisted','public'].includes(input.privacy)||typeof input.madeForKids!=='boolean')throw Error('Explicit privacy and audience selection required');
 return Object.freeze({operation:'publish',accountKey:accountKey(account),contentId:input.contentId,version:input.version,sha256:input.sha256,bytes:input.bytes,mime:input.mime,title:input.title,description:input.description,categoryId:input.categoryId,privacy:input.privacy,madeForKids:input.madeForKids});
}
function validateApproval(intent,approval){
 if(!approval||approval.approved!==true||!approval.intent)throw Error('Explicit publication approval required');
 if(JSON.stringify(intent)!==JSON.stringify(approval.intent))throw Error('Publication approval mismatch');
}
function sessionUrl(value){
 const u=new URL(value);
 if(!['https://www.googleapis.com','https://youtube.googleapis.com'].includes(u.origin)||u.pathname!=='/upload/youtube/v3/videos'||u.username||u.password||u.hash||!u.searchParams.get('upload_id'))throw Error('Invalid resumable session URL');
 return u.href;
}
function nextOffset(response,total){
 if(response.status!==308)throw Error('Not a resumable progress response');
 const range=response.headers.get('Range');
 if(!range)return 0;
 const match=/^bytes=0-([0-9]+)$/.exec(range);
 if(!match)throw Error('Invalid provider byte range');
 const next=Number(match[1])+1;
 if(!Number.isSafeInteger(next)||next<1||next>total)throw Error('Invalid provider byte offset');
 return next;
}
function createYouTubeUploadProtocol({fetchImpl,accessToken,account,manifest}){
 if(typeof fetchImpl!=='function'||typeof accessToken!=='string'||!accessToken||capability(manifest,'publish')!=='supported')throw Error('Authorized publication transport required');
 const expected=accountKey(account);
 const headers={Authorization:'Bearer '+accessToken};
 const call=(url,opts)=>fetchImpl(url,{...opts,headers:{...headers,...opts.headers},redirect:'manual'});
 async function verifyAccount(signal){
  const res=await call(BASE+'/youtube/v3/channels?part=id&mine=true',{method:'GET',signal});
  if(!res.ok)throw Error('Channel verification failed');
  const body=await res.json();if(!body.items?.some(c=>c.id===account.accountId))throw Error('Account mismatch');
 }
 function checked(input,approval){
  const intent=publishIntent(account,input);
  if(intent.accountKey!==expected)throw Error('Account mismatch');
  validateApproval(intent,approval);return intent;
 }
 async function begin(input,approval,{signal}={}){
  const intent=checked(input,approval);await verifyAccount(signal);
  const u=new URL(BASE+'/upload/youtube/v3/videos');
  u.searchParams.set('uploadType','resumable');u.searchParams.set('part','snippet,status');u.searchParams.set('notifySubscribers','false');
  // Privacy must never be omitted (provider defaults to public).
  const metadata={snippet:{title:intent.title,description:intent.description,categoryId:intent.categoryId},status:{privacyStatus:intent.privacy,selfDeclaredMadeForKids:intent.madeForKids}};
  const res=await call(u.href,{method:'POST',signal,headers:{'Content-Type':'application/json','X-Upload-Content-Length':String(intent.bytes),'X-Upload-Content-Type':intent.mime},body:JSON.stringify(metadata)});
  if(!res.ok)throw Error('Upload session initiation uncertain or rejected: HTTP '+res.status);
  return {session:sessionUrl(res.headers.get('Location')),intent};
 }
 async function readResult(res,intent){
  if(res.status===308)return {state:'incomplete',nextOffset:nextOffset(res,intent.bytes)};
  if(!res.ok)return {state:res.status===404||res.status===410?'expired':'unknown',status:res.status};
  const body=await res.json();
  if(typeof body.id!=='string'||!body.id||body.snippet?.channelId!==account.accountId||body.status?.privacyStatus!==intent.privacy)return {state:'unknown'};
  return {state:'uploaded',remoteId:body.id,privacy:body.status.privacyStatus};
 }
 async function query(input,approval,session,{signal}={}){
  const intent=checked(input,approval);
  await verifyAccount(signal);
  const res=await call(sessionUrl(session),{method:'PUT',signal,headers:{'Content-Length':'0','Content-Range':'bytes */'+intent.bytes}});
  return readResult(res,intent);
 }
 async function putChunk(input,approval,session,offset,chunk,{signal}={}){
  const intent=checked(input,approval);
  if(!Number.isSafeInteger(offset)||offset<0||offset>=intent.bytes||!Buffer.isBuffer(chunk)||!chunk.length||chunk.length>8*1024*1024||offset+chunk.length>intent.bytes)throw Error('Invalid upload chunk');
  if(offset+chunk.length<intent.bytes&&chunk.length%(256*1024)!==0)throw Error('Non-final chunk must align to 256 KiB');
  await verifyAccount(signal);
  const res=await call(sessionUrl(session),{method:'PUT',signal,headers:{'Content-Length':String(chunk.length),'Content-Type':intent.mime,'Content-Range':'bytes '+offset+'-'+(offset+chunk.length-1)+'/'+intent.bytes},body:chunk});
  return readResult(res,intent);
 }
 return {begin,query,putChunk};
}
module.exports={publishIntent,validateApproval,sessionUrl,nextOffset,createYouTubeUploadProtocol};
