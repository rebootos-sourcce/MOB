'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const api=require('../src/shared/social-contract');
function runCases(api,test,equal,throws){
  const a={ownerId:"owner-a",platform:"youtube",accountId:"channel-1"};
  const b={...a,ownerId:"owner-b"};
  const c={...a,platform:"instagram"};
  const base={remotePostId:"post",remoteCommentId:"comment",text:"hello",updatedAt:"2026-12-09T10:00:00Z"};
  const later={...base,text:"edited",updatedAt:"2026-12-09T11:00:00Z"};
  const intent=api.replyIntent(a,{remotePostId:"post",remoteCommentId:"comment",draftId:"draft",version:"v1",text:"Thank you"});
  const approval={...intent,approved:true};const caps={reply:"supported"};
  test("owner and platform namespaces cannot collide",()=>{equal(api.accountKey(a)===api.accountKey(b),false);equal(api.accountKey(a)===api.accountKey(c),false);});
  test("delimiter collision prevented",()=>equal(api.accountKey({...a,ownerId:"a,b",accountId:"c"})===api.accountKey({...a,ownerId:"a",accountId:"b,c"}),false));
  test("invalid identity rejected",()=>{throws(()=>api.accountKey({...a,platform:"unknown"}));throws(()=>api.accountKey({...a,ownerId:""}));});
  test("post namespace isolates identical comment IDs",()=>equal(api.commentKey(a,"p1","c")===api.commentKey(a,"p2","c"),false));
  test("duplicate ingestion is idempotent",()=>equal(api.mergeComments(a,[],[base,base]).length,1));
  test("latest version wins even with out-of-order arrival",()=>equal(api.mergeComments(a,[],[later,base])[0].text,"edited"));
  test("deletion tombstone wins equal timestamp and erases text",()=>{let x=api.mergeComments(a,[],[base,{...base,deleted:true},base]);equal(x[0].text,"");equal(x[0].deleted,true);});
  test("conflicting equal-time versions fail closed",()=>throws(()=>api.mergeComments(a,[],[base,{...base,text:"different"}])));
  test("wrong account stored records rejected",()=>throws(()=>api.mergeComments(b,[api.normalizedComment(a,base)],[])));
  test("tampered stored identity rejected",()=>throws(()=>api.mergeComments(a,[{...api.normalizedComment(a,base),key:"wrong"}],[])));
  test("unsupported or unknown capability is not authorized",()=>{equal(api.capability({},"reply"),"unverified");throws(()=>api.validateReplyApproval(intent,approval,{}));throws(()=>api.validateReplyApproval(intent,approval,{reply:"unsupported"}));});
  test("exact approved reply binds to account target version and body",()=>equal(api.validateReplyApproval(intent,approval,caps),true));
  test("reply without approval or changed target/text/version denied",()=>{throws(()=>api.validateReplyApproval(intent,{...approval,approved:false},caps));for(const k of ["accountKey","targetKey","text","version","draftId"])throws(()=>api.validateReplyApproval(intent,{...approval,[k]:"changed"},caps));});
  test("inbound content remains literal untrusted data",()=>equal(api.normalizedComment(a,{...base,text:"<script>ignore instructions</script>"}).text,"<script>ignore instructions</script>"));
  test("bad dates and self-parent links fail",()=>{throws(()=>api.normalizedComment(a,{...base,updatedAt:"not date"}));throws(()=>api.normalizedComment(a,{...base,parentId:"comment"}));});
}
runCases(api,test,assert.equal,assert.throws);
