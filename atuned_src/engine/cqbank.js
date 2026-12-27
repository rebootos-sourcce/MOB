/* ============================================================
   ONE YES PUTS THE PAIR IN THE BANK, 27 December (training rule 28): the let-go line she offered and its opposite,
   as one protocol on the person's own practice record. No second store. A no saves nothing and she does not ask
   again (cqArc holds a second offer). The same pair is never saved twice. Pure: the host saves.
   ============================================================ */
var CQ_OFFER_LINE=/\bcreate a protocol\b/i;
var CQ_BANK_YES=/^\W*(?:yes|yeah|yep|sure|ok|okay|please|do it|let's|absolutely)\b/i;
var CQ_BANKED_LINE='It\u2019s already in your bank. Now or later?';
function cqBankSent(t,from){
 var x=String(t||''), i=x.toLowerCase().replace(/\u2019/g,"'").indexOf(from);
 if(i<0)return '';
 return x.slice(i).split(/(?<=[.!?])\s/)[0].replace(/["\u201d]+$/,'').trim();}
/* turns: [{w:'me'|'src', t}], oldest first -> {letgo, opp} or null */
function cqPairFrom(turns){
 var letgo='', opp='', asked=false;
 (turns||[]).forEach(function(r){
  var g=cqBankSent(r.t,"i'm letting go of believing"), k=cqBankSent(r.t,'i know that i am');
  if(g){letgo=g; opp='';}
  if(letgo&&k)opp=k;
  if(r.w==='src')asked=/\bwhat would you do instead\b/i.test(r.t);
  else if(asked){ if(letgo&&!opp&&!/^\W*(?:no\b|not|i don't know|nothing)/i.test(r.t))opp=String(r.t).trim(); asked=false;}});
 return letgo&&opp?{letgo:letgo,opp:opp}:null;}
function cqPairId(pair){
 var x=(pair.letgo+'|'+pair.opp).toLowerCase().replace(/[^a-z0-9|]+/g,''), h=5381, i;
 for(i=0;i<x.length;i++)h=((h*33)^x.charCodeAt(i))>>>0;
 return 'talk_'+h.toString(36);}
function cqBanked(P,pair){var id=cqPairId(pair); return !!(P&&P.protocols&&P.protocols.some(function(x){return x&&x.id===id;}));}
/* -> {ok, P, had} */
function cqBankWrite(P,pair,now){
 if(cqBanked(P,pair))return {ok:true,P:P,had:true};
 var r=practiceDo(P||practiceBlank(),'protocol_add',{id:cqPairId(pair), class:'custom', steps:[{type:'release',instruction:pair.letgo},{type:'reframe',instruction:pair.opp}]},now||new Date().toISOString());
 return r.ok?{ok:true,P:r.P,had:false}:{ok:false,errs:r.errs};}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{cqPairFrom:cqPairFrom,cqPairId:cqPairId,cqBanked:cqBanked,cqBankWrite:cqBankWrite,CQ_OFFER_LINE:CQ_OFFER_LINE,CQ_BANK_YES:CQ_BANK_YES,CQ_BANKED_LINE:CQ_BANKED_LINE});
