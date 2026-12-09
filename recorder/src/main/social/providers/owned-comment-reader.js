'use strict';
// Developer-only read adapters. No IPC, enrollment, write operations,
// automatic polling, or live credentials are configured by this module.
const {accountKey,postKey,normalizedComment,mergeComments,capability}=require('../../../shared/social-contract');
const ORIGINS=Object.freeze({facebook:'https://graph.facebook.com',instagram:'https://graph.instagram.com',linkedin:'https://api.linkedin.com'});
function numeric(id){if(typeof id!=='string'||!/^[0-9]{1,40}$/.test(id))throw Error('Invalid numeric provider ID');return id;}
function facebookId(id){if(typeof id!=='string'||!/^\d{1,40}(?:_\d{1,40})?$/.test(id))throw Error('Invalid Facebook ID');return id;}
function linkedPost(id){if(typeof id!=='string'||!/^urn:li:(?:ugcPost|share):\d{1,40}$/.test(id))throw Error('Invalid LinkedIn post URN');return id;}
function linkedComment(id){if(typeof id!=='string'||!/^urn:li:comment:\(urn:li:(?:activity|share|ugcPost):\d{1,40},\d{1,40}\)$/.test(id))throw Error('Invalid LinkedIn comment URN');return id;}
class Partial extends Error{constructor(reason){super(reason);this.reason=reason;}}
function createOwnedCommentReader({account,manifest,accessToken,apiVersion,fetchImpl,verifyAuthorization,maxPages=30,maxRecords=1000}){
 accountKey(account);const platform=account.platform,origin=ORIGINS[platform];
 if(!origin||typeof fetchImpl!=='function'||typeof verifyAuthorization!=='function'||typeof accessToken!=='string'||!accessToken)throw Error('Trusted authorized transport required');
 if(capability(manifest,'listComments')!=='supported'||capability(manifest,'listReplies')!=='supported')throw Error('Read capability unavailable');
 if(!Number.isSafeInteger(maxPages)||maxPages<1||maxPages>100||!Number.isSafeInteger(maxRecords)||maxRecords<1||maxRecords>10000)throw Error('Invalid read budget');
 if(platform==='linkedin'){
  if(!/^urn:li:organization:\d{1,40}$/.test(account.accountId)||typeof apiVersion!=='string'||!/^20\d\d(?:0[1-9]|1[0-2])$/.test(apiVersion))throw Error('Organization and explicit version required');
 }else{
  numeric(account.accountId);if(typeof apiVersion!=='string'||!/^v\d{1,2}\.\d{1,2}$/.test(apiVersion))throw Error('Explicit Graph API version required');
 }
 async function read(postId,{signal}={}){
  postKey(account,postId);
  if(platform==='facebook')facebookId(postId);else if(platform==='instagram')numeric(postId);else linkedPost(postId);
  if(await verifyAuthorization(account,accessToken,apiVersion)!==true)throw Error('Provider authorization not verified');
  let calls=0,records=[],title=null,complete=true,reason=null;
  async function get(resource,params={}){
   signal?.throwIfAborted();
   if(calls>=maxPages)throw new Partial('page_budget');calls++;
   const url=new URL((platform==='linkedin'?'/rest/':'/'+apiVersion+'/')+resource,origin);
   for(const [k,v] of Object.entries(params))url.searchParams.set(k,String(v));
   const res=await fetchImpl(url.href,{method:'GET',headers:{Authorization:'Bearer '+accessToken,Accept:'application/json',...(platform==='linkedin'?{'LinkedIn-Version':apiVersion,'X-Restli-Protocol-Version':'2.0.0'}:{})},redirect:'error',signal});
   if(!res.ok){
    let data;try{data=await res.json();}catch(_){}
    if(res.status===429||[4,17,32,613,80001,80002].includes(data?.error?.code))throw new Partial('rate_limit');
    if(res.status===401||data?.error?.code===190)throw Error('Provider authorization expired');
    if(res.status===403)throw new Partial('forbidden');
    throw Error('Provider read failed: HTTP '+res.status);
   }
   const data=await res.json();if(!data||typeof data!=='object')throw Error('Invalid provider response');return data;
  }
  async function graphPages(resource,params,onItem){
   let cursor=null;const seen=new Set();
   for(;;){
    const page=await get(resource,{...params,limit:50,...(cursor?{after:cursor}:{})});
    if(!Array.isArray(page.data))throw Error('Invalid Graph collection');
    for(const item of page.data){if(await onItem(item)===false)return;}
    if(!page.paging?.next)return;
    // Never follow provider-returned URLs (may contain credentials or point
    // at another origin). Use opaque cursors on the same fixed resource.
    cursor=page.paging.cursors?.after;
    if(typeof cursor!=='string'||!cursor||cursor.length>4096||seen.has(cursor))throw new Partial('invalid_cursor');
    seen.add(cursor);
   }
  }
  async function linkedPages(resource,onItem){
   let start=0;
   for(;;){
    const page=await get(resource,{start,count:50});
    if(!Array.isArray(page.elements)||page.elements.length>50)throw Error('Invalid LinkedIn collection');
    for(const item of page.elements)await onItem(item);
    const next=page.paging?.links?.some(l=>l.rel==='next');
    const total=page.paging?.total;
    if(!next&&!(Number.isSafeInteger(total)&&start+page.elements.length<total)&&page.elements.length<50)return;
    if(!page.elements.length)throw new Partial('invalid_cursor');
    start+=page.elements.length;
   }
  }
  // Identity checks precede ingestion. If verification is partial, throw;
  // do not return a batch that could be associated with a foreign post.
  if(platform==='facebook'){
   const me=await get('me',{fields:'id'});if(me.id!==account.accountId)throw Error('Page identity mismatch');
   const post=await get(postId,{fields:'id,from,message'});
   if(post.id!==postId||post.from?.id!==account.accountId)throw Error('Post not owned');
   title=typeof post.message==='string'?post.message.slice(0,512):null;
  }else if(platform==='instagram'){
   // Explicit authorization verifier must validate this Instagram Login
   // token and professional account; confirm media membership via the edge.
   let found=false;
   await graphPages(account.accountId+'/media',{fields:'id,caption'},item=>{
    if(item.id!==postId)return;
    found=true;title=typeof item.caption==='string'?item.caption.slice(0,512):null;return false;
   });
   if(!found)throw Error('Media not owned');
  }else{
   const post=await get('posts/'+encodeURIComponent(postId));
   if(post.id!==postId||post.author!==account.accountId)throw Error('Post not owned');
   title=typeof post.commentary==='string'?post.commentary.slice(0,512):null;
  }
  function add(item,parentId){
   if(records.length>=maxRecords)throw new Partial('record_budget');
   let id,text,updatedAt;
   if(platform==='linkedin'){
    id=linkedComment(item.commentUrn);text=item.message?.text;
    if((item.parentComment??null)!==parentId)throw Error('LinkedIn parent mismatch');
    const ms=item.lastModified?.time??item.created?.time;
    if(!Number.isSafeInteger(ms)||ms<0)throw Error('Invalid LinkedIn timestamp');
    updatedAt=new Date(ms).toISOString();
   }else{
    id=platform==='facebook'?facebookId(item.id):numeric(item.id);
    text=platform==='facebook'?item.message:item.text;
    updatedAt=platform==='facebook'?item.created_time:item.timestamp;
    if(item.parent_id!=null&&String(item.parent_id)!==parentId)throw Error('Graph parent mismatch');
   }
   records.push(normalizedComment(account,{remotePostId:postId,remoteCommentId:id,parentId,text,updatedAt}));
   return id;
  }
  try{
   if(platform==='linkedin'){
    const visited=new Set();
    async function visit(target,parentId,depth){
     if(depth>8)throw new Partial('depth_budget');
     if(visited.has(target))throw new Partial('comment_cycle');visited.add(target);
     await linkedPages('socialActions/'+encodeURIComponent(target)+'/comments',async item=>{
      const id=add(item,parentId);await visit(id,id,depth+1);
     });
    }
    await visit(postId,null,0);
   }else{
    const fields=platform==='facebook'?'id,message,created_time':'id,text,timestamp';
    const edge=platform==='facebook'?'comments':'replies';
    const params=platform==='facebook'?{fields,filter:'toplevel'}:{fields};
    await graphPages(postId+'/comments',params,async item=>{
     const id=add(item,null);
     await graphPages(id+'/'+edge,{fields},reply=>{add(reply,id);});
    });
   }
  }catch(error){if(!(error instanceof Partial))throw error;complete=false;reason=error.reason;}
  return {records:mergeComments(account,records,[]),complete,reason,pagesUsed:calls,title,limitations:['Missing rows are not deletion evidence.','Meta timestamps may not reflect edits; ambiguous same-version changes require reconciliation.','Live provider permissions, publishing, reply writes and webhooks are not implemented by this reader.']};
 }
 return {read};
}
module.exports={createOwnedCommentReader};
