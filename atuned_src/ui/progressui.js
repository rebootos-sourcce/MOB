/* One host projection for Compass, Ritual, Accountability and mark sounds.
   No writes on render. Worked examples never read the personal receipt bag. */
function progressHostCare(){
 if(typeof CRISIS!=='undefined'&&CRISIS.open)return true;
 try{if(typeof stSafe==='function')return !!stSafe();
  if(typeof ST_TEXT!=='undefined'&&ST_TEXT&&typeof srcSafe==='function'&&srcSafe(ST_TEXT))return true;}catch(e){return true;}
 return false;
}
function progressHostHidden(){return progressHostCare()||(typeof OB!=='undefined'&&OB.open);}
function progressHostCanSee(k){
 try{
  if(progressHostHidden()||!CURP||showOnly(CURP)||(typeof S!=='undefined'&&S.who>0))return false;
  return typeof lockSees==='function'&&lockSees(k);
 }catch(e){return false;}
}
function progressHostRead(now){
 var p=typeof CURP!=='undefined'?CURP:null, sample=!!(p&&typeof showOnly==='function'&&showOnly(p));
 if(typeof S!=='undefined'&&S.who>0)sample=true;
 var read=sample?progressExample(typeof S!=='undefined'?S.who:0,now):progressRead(p,now),care=progressHostHidden();
 return {sample:sample,care:care,now:now,record:sample?null:p,streak:read.streak,ledger:read.ledger,
  points:care?null:read.points,next:care?null:read.next,
  earned:care?[]:read.marks.filter(function(x){return !!x.def&&(!x.def.tier||progressHostCanSee(x.def.tier));}).map(function(x){
   return Object.assign({},x.def,{receipt:x.receipt});})};
}
function progressHostMarkName(m){return m.nm+(m.provenance==='I'?' (working model)':'');}
function progressHostEarnedDate(m){return m&&m.receipt&&m.receipt.at?'Earned '+String(m.receipt.at).slice(0,10)+'.':'Earned before marks were dated.';}
function progressHostEvidence(L,m){
 if(!L||L.care||L.sample||!L.record||!m.receipt)return '';
 return '<details class="ld-proof" data-progress="1" data-pg-mark="'+esc(m.k)+'" data-pg-owner="'+esc(L.record.id)+'"><summary>What earned it</summary><div data-pg-proof></div></details>';
}
function progressHostProofText(p,k,now){
 var proof=progressWhy(p,k,now);
 return proof.rows.length?proof.rows.map(function(x){return x.status==='removed'?'Evidence no longer current':x.at?'Evidence recorded '+String(x.at).slice(0,10):'Evidence present';}).join('. '):'Earlier record, no specific evidence reference.';
}
if(typeof document!=='undefined')document.addEventListener('toggle',function(e){
 var d=e.target;if(!d||!d.matches||!d.matches('details[data-pg-mark]'))return;
 var body=d.querySelector('[data-pg-proof]');if(!body)return;
 body.textContent='';
 if(!d.open)return;
 var p=typeof CURP!=='undefined'?CURP:null,k=d.getAttribute('data-pg-mark');
 if(!p||p.id!==d.getAttribute('data-pg-owner')||progressHostHidden()||showOnly(p)){d.open=false;return;}
 var def=pgMarkDef(k);if(!def||(def.tier&&!progressHostCanSee(def.tier))){d.open=false;return;}
 body.textContent=progressHostProofText(p,k,Date.now());
},true);

/* Introductions explain newly available tools, not the person's identity.
   At most one inline card. The receipt means explicitly acknowledged. */
var PG_INTRO_COPY={
 'i.saboteur':['Saboteurs','Explore how several patterns can work together. A reading is a possibility, not a label for you.'],
 'i.complex':['Complexes','Explore how saboteurs can combine. You can review the connections before deciding what to work on.'],
 'i.hyper':['Hyper complexes','Explore how complexes can form a larger pattern. The reading is not a diagnosis.'],
 'i.super':['Super complexes','Explore how hyper complexes can combine. You decide what, if anything, fits your experience.'],
 'i.mask':['Masks','Explore the mask readings as possible patterns, not fixed identities. Only you can confirm what fits.'],
 'i.graph':['Coherence over time','You now have readings to compare. This graph is separate from the points you earn for actions.']
};
function progressHostIntroFlags(p,now){
 var f={care:progressHostHidden(),sample:!p||typeof showOnly!=='function'||showOnly(p)||(typeof S!=='undefined'&&S.who>0),allowed:{},present:{},graphReady:false};
 if(f.care||f.sample||p!==CURP)return f;
 try{
  var r=compute();
  [['saboteur','sab','sabs'],['complex','cx','cxs'],['hyper','hy','hys'],['supercomplex','sup','sups']].forEach(function(row){
   f.allowed[row[0]]=progressHostCanSee(row[1]);
   f.present[row[0]]=f.allowed[row[0]]&&Array.isArray(r[row[2]])&&r[row[2]].length>0;
  });
  f.allowed.mask=progressHostCanSee('mask');
  f.present.mask=f.allowed.mask&&Array.isArray(r.maskRing)&&r.maskRing.some(function(x){return x&&Number.isFinite(x.w)&&x.w>0;});
  f.graphReady=SPANS.some(function(sp){var sr=seriesRead(p,sp.k,now);return sr.state==='line'&&new Set(sr.pts.map(function(x){return x.ms;})).size>=2;});
 }catch(e){f.allowed={};f.present={};f.graphReady=false;}
 return f;
}
function progressHostIntroHtml(now){
 var p=typeof CURP!=='undefined'?CURP:null;
 var k=progressIntroReady(p,progressHostIntroFlags(p,now))[0], copy=PG_INTRO_COPY[k];
 if(!copy)return '';
 return '<div class="ld-intro" data-progress="1"><div class="pm-eye">'+esc(copy[0])+'</div><p class="ld-p">'+esc(copy[1])+'</p><button type="button" class="btn" data-pg-intro="'+esc(k)+'" data-pg-record="'+esc(p.id)+'">Got it</button><span role="status" data-pg-status></span></div>';
}
function progressHostAck(k,recordId,now){
 var p=typeof CURP!=='undefined'?CURP:null;
 if(!p||p.id!==recordId||typeof PROFILES==='undefined'||PROFILES.indexOf(p)<0)return {ok:false,why:'record_changed'};
 var result=progressShowIntro(p,k,now,progressHostIntroFlags(p,now));
 if(!result.ok)return {ok:false,why:'not_available'};
 var prior=p.progress;p.progress=result.progress;
 try{if(pPersist())return {ok:true};}catch(e){}
 if(prior===undefined)delete p.progress;else p.progress=prior;
 return {ok:false,why:'not_saved'};
}
if(typeof document!=='undefined')document.addEventListener('click',function(e){
 var b=e.target&&e.target.closest&&e.target.closest('[data-pg-intro]');if(!b)return;
 var result=progressHostAck(b.getAttribute('data-pg-intro'),b.getAttribute('data-pg-record'),Date.now());
 var panel=b.closest('.ld-intro');if(!panel)return;
 if(result.ok||result.why!=='not_saved')panel.remove();
 else {var msg=panel.querySelector('[data-pg-status]');if(msg)msg.textContent=' Not saved. Try again.';}
});

function progressHostCreditRows(p,now,offset){
 var page=progressCreditPage(p,now,offset,20);
 var names={'ritual.day':'A ritual marked done','story.day':'A story found a place','address.first':'An address first opened'};
 var rows=page.rows.map(function(x){
  return '<li><b>'+x.n+' points.</b> '+esc(names[x.type]||'Recorded action')+' on '+esc(String(x.at).slice(0,10))+'.'
   +(x.ahead?' Date ahead of this device.':'')+(x.status==='removed'?' Evidence no longer current.':'')+'</li>';
 }).join('');
 return (rows?'<ul class="ld-credit-list">'+rows+'</ul>':'<p class="ld-p">No credits yet.</p>')
  +(page.total>page.limit?'<div class="ld-credit-nav">'
   +(page.offset>0?'<button type="button" class="btn" data-pg-offset="'+(page.offset-page.limit)+'">Previous</button>':'')
   +'<span>'+String(page.offset+1)+' to '+Math.min(page.offset+page.limit,page.total)+' of '+page.total+'</span>'
   +(page.offset+page.limit<page.total?'<button type="button" class="btn" data-pg-offset="'+(page.offset+page.limit)+'">More</button>':'')+'</div>':'');
}
function progressHostPointsHtml(L){
 if(!L||L.care||!L.points)return '';
 var meaning='Points count days practised, days a story found a place, and first openings of addresses. They never go down.';
 if(L.sample||!L.record)return '<div class="ld-r" data-progress="1"><span title="'+esc(meaning)+'">Points</span><b>'+L.points.n+'</b></div>';
 return '<details class="ld-points" data-progress="1" data-pg-owner="'+esc(L.record.id)+'"><summary class="ld-r"><span title="'+esc(meaning)+'">Points</span><b>'+L.points.n+'</b></summary>'
  +'<p class="ld-p">'+esc(meaning)+'</p><div data-pg-credits>'+progressHostCreditRows(L.record,L.now,0)+'</div></details>';
}
if(typeof document!=='undefined')document.addEventListener('click',function(e){
 var b=e.target&&e.target.closest&&e.target.closest('[data-pg-offset]');if(!b)return;
 var root=b.closest('.ld-points'),p=typeof CURP!=='undefined'?CURP:null;
 if(!root||!p||progressHostHidden()||showOnly(p)||p.id!==root.getAttribute('data-pg-owner'))return;
 var body=root.querySelector('[data-pg-credits]');if(body)body.innerHTML=progressHostCreditRows(p,Date.now(),Number(b.getAttribute('data-pg-offset')));
});
