/* Host projection and acknowledgement gate; no browser required.
   Uses actual engine and storage, with the host's current reading/sight
   inputs and HTML escaping supplied as test doubles. */
'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert'),e=require('../engine.js');
const root=path.resolve(__dirname,'..');
const ui=fs.readFileSync(path.join(root,'atuned_src/ui/progressui.js'),'utf8');
const release=fs.readFileSync(path.join(root,'atuned_src/ui/release.js'),'utf8');
function run(e,ui,release,assert){
 let n=0;function yes(v,m){assert(v,m);n++}
 const now=Date.now(),stamp=new Date(now).toISOString(),earlier=new Date(now-60000).toISOString();
 const store=new Map();let fail=false;
 e.bindStore(k=>store.get(k)||null,(k,v)=>{if(fail&&k===e.PKEY){fail=false;store.set(k,'corrupt');throw Error('injected');}store.set(k,v)},k=>store.delete(k));
 const p=e.pNew('Introduction fixture');
 let state={who:0,care:false,postCare:false,onboard:false,allowed:{sab:true,cx:true,hy:true,sup:true,mask:true},reading:{sabs:[{}],cxs:[{}],hys:[{}],sups:[{}],maskRing:[{nm:'Child',w:1}]}};
 const keys=['progressHostIntroFlags','progressHostIntroHtml','progressHostAck','progressHostRead','progressHostCanSee','progressHostHidden','progressHostPointsHtml','progressHostEvidence','progressHostProofText','progressHostMarkName','relHitVisible','relHitLand'];
 const rel=release.slice(release.indexOf('function relHitTier('),release.indexOf('function relHitSeg('))
   +release.slice(release.indexOf('function relHitLand('),release.indexOf('/* every row'));
 const host=Function('e','p','state', 'var CURP=p,PROFILES=[p],S=state,CRISIS={get open(){return state.care;}},OB={get open(){return state.onboard;}},stSafe=()=>state.postCare,RUN={id:"session_1234",saved:true};'
  +'var showOnly=e.showOnly,lockSees=k=>!!state.allowed[k],compute=()=>state.reading,SPANS=e.SPANS||[{k:"year"}],seriesRead=e.seriesRead,pPersist=e.pPersist,progressRead=e.progressRead,progressExample=e.progressExample,progressIntroReady=e.progressIntroReady,progressShowIntro=e.progressShowIntro,progressWhy=e.progressWhy,progressCreditPage=e.progressCreditPage,esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"),relHitSession=e.relHitSession;'
  +ui+'\n'+rel+'\nreturn {'+keys.join(',')+',switchRecord:function(q){CURP=q;},detach:function(){PROFILES=[];}};')(e,p,state);
 const a=host.progressHostIntroFlags(p,now);
 yes(a.allowed.saboteur&&a.present.supercomplex,'live tiers and patterns');
 yes(!a.graphReady,'blank graph');
 yes(host.progressHostIntroHtml(now).includes('i.saboteur'),'first introduction only');
 yes(!host.progressHostIntroHtml(now).includes('i.complex'),'one card');
 state.care=true;yes(host.progressHostIntroHtml(now)==='','care suppression');
 yes(!host.progressHostAck('i.saboteur',p.id,now).ok,'care stale click refused');
 state.care=false;state.postCare=true;yes(host.progressHostHidden(),'post-commit care held');
 yes(host.progressHostPointsHtml(host.progressHostRead(now))==='','care hides the points drawer');
 state.postCare=false;state.onboard=true;yes(host.progressHostIntroHtml(now)==='','onboarding hides introductions');
 yes(host.progressHostPointsHtml(host.progressHostRead(now))==='','onboarding hides points');state.onboard=false;
 state.who=1;yes(host.progressHostIntroHtml(now)==='','worked sample suppression');
 yes(!host.progressHostCanSee('sab'),'sample visibility refused');state.who=0;
 state.allowed.sab=false;yes(!host.progressHostAck('i.saboteur',p.id,now).ok,'locked stale click refused');state.allowed.sab=true;
 yes(!host.progressHostAck('i.saboteur','other-profile',now).ok,'wrong profile refused');
 const before=JSON.stringify(p.progress),raw=store.get(e.PKEY);fail=true;
 yes(!host.progressHostAck('i.saboteur',p.id,now).ok,'failed intro save');
 yes(JSON.stringify(p.progress)===before&&store.get(e.PKEY)===raw,'failed intro rollback');
 yes(host.progressHostAck('i.saboteur',p.id,now).ok,'intro acknowledgement saved');
 yes(!host.progressHostAck('i.saboteur',p.id,now).ok,'same intro not repeated');
 state.allowed.mask=false;yes(!host.progressHostAck('i.mask',p.id,now).ok,'locked mask introduction refused');state.allowed.mask=true;
 for(const k of ['i.complex','i.hyper','i.super','i.mask'])yes(host.progressHostAck(k,p.id,now).ok,'saved '+k);
 p.history=[{t:stamp,cq:50},{t:stamp,cq:60}];
 yes(!host.progressHostIntroFlags(p,now).graphReady,'duplicate reading times not a line');
 p.history.push({t:earlier,cq:49});
 yes(host.progressHostIntroFlags(p,now).graphReady,'two distinct graph timestamps');
 yes(host.progressHostAck('i.graph',p.id,now).ok,'graph acknowledged');
 yes(p.progress.seen.length===6,'six receipts');
 yes(JSON.parse(store.get(e.PKEY)).find(x=>x.id===p.id).progress.seen.length===6,'durable seen receipts');
 yes(host.progressHostIntroHtml(now)==='','no more introductions');
 yes(host.progressHostMarkName({nm:'Model',provenance:'I'})==='Model (working model)','unruled provenance displayed');
 yes(host.relHitVisible('ncx:x01')&&host.relHitVisible('nhy:x31'),'named families inherit the existing tier');
 state.allowed.hy=false;yes(!host.relHitVisible('nhy:x31')&&host.relHitVisible('ncx:x01'),'named hyper sight independently refused');state.allowed.hy=true;
 state.allowed.cx=false;yes(!host.relHitVisible('ncx:x01'),'named complex sight refused');state.allowed.cx=true;
 yes(host.relHitVisible('mask:child'),'mask inherits existing sight');
 state.allowed.mask=false;yes(!host.relHitVisible('mask:child'),'locked mask feedback refused');state.allowed.mask=true;
 let calls=0;state.allowed.sup=false;
 yes(!host.relHitLand(()=>{calls++;return {ok:true}},'sup:test').ok&&calls===0,'stale locked feedback does not call writer');
 state.allowed.sup=true;state.care=true;
 yes(!host.relHitLand(()=>{calls++;return {ok:true}},'sup:test').ok&&calls===0,'care feedback does not call writer');
 state.care=false;host.detach();yes(!host.progressHostAck('i.graph',p.id,now).ok,'detached record refused');
 const receipts=e.blankProfile('Credit evidence fixture');
 for(let i=0;i<25;i++){const t=new Date(now-i*86400000).toISOString();receipts.rituals.push({t,done:t,min:5});}
 receipts.progress=e.progressApply(receipts,e.progressSettle(receipts,now)).progress;
 let page=e.progressCreditPage(receipts,now,0,20);
 yes(page.total===25&&page.rows.length===20&&page.rows[0].at===stamp,'bounded newest-first credit page');
 page=e.progressCreditPage(receipts,now,20,20);yes(page.rows.length===5,'second credit page');
 receipts.rituals=[];yes(e.progressCreditPage(receipts,now,0,20).rows.every(x=>x.status==='removed'),'deleted evidence kept and described');
 for(let i=0;i<10;i++)receipts.history.push({t:new Date(now-i*86400000).toISOString(),cq:50});
 receipts.progress=e.progressApply(receipts,e.progressSettle(receipts,now)).progress;
 const proof=receipts.progress.marks.find(m=>m.k==='watched');yes(!!proof,'ten distinct reading mark');
 receipts.history.reverse();yes(e.progressWhy(receipts,'watched',now).rows.every(x=>x.status==='present'),'history reordering preserves proof');
 receipts.history.shift();yes(e.progressWhy(receipts,'watched',now).rows.filter(x=>x.status==='removed').length===1,'history deletion removes one source only');
 const lazy=host.progressHostEvidence({record:receipts,now:now,care:false,sample:false},{k:'watched',receipt:proof});
 yes(lazy.includes('data-pg-mark="watched"')&&!lazy.includes('Evidence recorded'),'closed drawer does not compute or render evidence');
 yes(host.progressHostProofText(receipts,'watched',now).includes('Evidence no longer current'),'opening proof describes removed source');
 const cov=e.pgNamedStructureCoverage();
 yes(cov.length===53,'all named structures represented');
 yes(cov.filter(x=>x.state==='composition_available').length===32,'32 compositions');
 yes(cov.filter(x=>x.state==='composition_missing').length===21,'21 flagged gaps');
 yes(e.pgNamedStructureCandidates(['S02','S11']).some(x=>x.code==='X01'),'canonical composition resolves');
 yes(!e.pgNamedStructureCandidates(['S02']).some(x=>x.code==='X01'),'partial composition is not candidate');
 const q=e.blankProfile('Future fixture');q.story.entries.push({t:new Date(now+60000).toISOString(),text:'Fixture',imprints:1,bands:{},ob:{yes:[1]}});
 yes(!e.pgFetterEvents(q,now).length,'future Fetter confirmation excluded');
 q.relhit={v:1,log:[{seq:1,ev:'execute_123',kind:'execute',at:earlier,sid:'session_123',pats:[{id:'sab:wrong',nm:'Negotiator'}]},{seq:2,ev:'decision_123',kind:'decide',at:stamp,sid:'session_123',pat:'sab:wrong',cmd:'hit',mode:'control',raw:'hit',conf:null,from:'shown',to:'confirmed'}]};
 yes(!e.pgHitEvents(q,now).length,'mismatched name/id cannot award');
 /* Calendar projection uses its real source function; preserve the old
    return shape while reading receipt dates, including corrected evidence. */
 const acct=fs.readFileSync(path.join(root,'atuned_src/ui/accountability.js'),'utf8');
 const body=acct.slice(acct.indexOf('function acctCubeRead('),acct.indexOf('function acctCubeHtml('));
 const cube=Function('pracDay','ritDaySegs','ritWc','ACCT_LOOP',body+';return acctCubeRead;')(e.pracDay,()=>[],d=>((d+4)%7+7)%7,30);
 const today=e.pracDay(stamp), dated={k:'entity:fetter:1',receipt:{at:stamp}},old={k:'old',receipt:{at:new Date(now-40*86400000).toISOString()}}, undated={k:'undated',receipt:{at:null}}, future={k:'future',receipt:{at:new Date(now+2*86400000).toISOString()}};
 const cal=cube({today,plans:[],L:{earned:[dated,old,undated,future]}});
 yes(cal.days.length===30&&cal.days[29].d===today,'accountability calendar reads thirty days without stale variable');
 yes(cal.md[dated.k]===today&&cal.md[old.k]===today-40,'receipt dates populate compatibility date map');
 yes(cal.days.flatMap(x=>x.marks).map(x=>x.k).join(',')===dated.k,'only current-window dated visible receipts pinned');
 yes(!Object.prototype.hasOwnProperty.call(cal.md,undated.k),'undated receipt does not invent a day');
 yes(cal.ahead.every(x=>!x.marks.length),'future sockets cannot show earned marks');
 yes(cube({today,plans:[],L:{earned:[]}}).days.every(x=>!x.marks.length),'care or locked empty projection remains empty');
 return n;
}
module.exports=run;
if(require.main===module)console.log('progress host: '+run(e,ui,release,assert)+' assertions passed');
