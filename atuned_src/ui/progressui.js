/* One host projection for Compass, Ritual, Accountability and mark sounds.
   No writes on render. Worked examples never read the personal receipt bag. */
function progressHostCare(){
 if(typeof CRISIS!=='undefined'&&CRISIS.open)return true;
 try{if(typeof ST_TEXT!=='undefined'&&ST_TEXT&&typeof srcSafe==='function'&&srcSafe(ST_TEXT))return true;}catch(e){return true;}
 return false;
}
function progressHostCanSee(k){
 try{
  if(progressHostCare()||!CURP||showOnly(CURP))return false;
  return planSees(CURP.plan,k,planInGift((CURP.meter&&CURP.meter.unique)||[]));
 }catch(e){return false;}
}
function progressHostRead(now){
 var p=typeof CURP!=='undefined'?CURP:null, sample=!!(p&&typeof showOnly==='function'&&showOnly(p));
 if(typeof S!=='undefined'&&S.who>0)sample=true;
 var read=sample?progressExample(typeof S!=='undefined'?S.who:0,now):progressRead(p,now),care=progressHostCare();
 return {sample:sample,care:care,now:now,record:sample?null:p,streak:read.streak,ledger:read.ledger,
  points:care?null:read.points,next:care?null:read.next,
  earned:care?[]:read.marks.filter(function(x){return !!x.def&&(!x.def.tier||progressHostCanSee(x.def.tier));}).map(function(x){
   return Object.assign({},x.def,{receipt:x.receipt});})};
}
function progressHostEvidence(L,m){
 if(!L||L.care||L.sample||!L.record||!m.receipt)return '';
 var proof=progressWhy(L.record,m.k,L.now), date=m.receipt.at?String(m.receipt.at).slice(0,10):'Date not recorded';
 var text=proof.rows.length?proof.rows.map(function(x){return x.status==='removed'?'Evidence no longer current':x.at?'Evidence recorded '+String(x.at).slice(0,10):'Evidence present';}).join('. '):'Earlier record, no specific evidence reference.';
 return '<details class="ld-proof" data-progress="1"><summary>What earned it</summary><span>'+esc(date)+'. '+esc(text)+'</span></details>';
}
