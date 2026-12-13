#!/usr/bin/env node
/* ============================================================
   SHARED SURFACES, R04 P1-12. srcConversationRoute (engine/srctalk2.js) is
   "one host free turn decision for both surfaces". The criterion: Journal
   and Insight handle the same identity and the same intent the same way,
   and only the evidence scope may differ. A claim grounded in Journal
   evidence never cites Insight's, and the reverse.

   HOW THE SAME INTENT IS FED TO BOTH. The Journal branch reads facts the
   page builds (storyui.js's srcModelRowFacts, a host function this gate
   cannot load); the Insight branch reads the text. So each turn here is
   classified once, by the engine's own host free readers the page itself
   uses, srcIntent (engine/evidence.js) and srcSafe (engine/safe.js), and
   that one classification is handed to both branches. Any difference in
   what comes back is then the route's, never this file's.

   EVERY BRANCH POINT, read off the route at this commit:

     surface      journal, insight, anything else refused. Dispatch.
     transport    Journal alone has a model path (recoveryReady, or the
                  older srcModelEligible one). Insight is never model
                  eligible: it answers only from its computed reading.
                  Justified by scope, held below as modelEligible false.
     answer       Insight composes from insightConversationAnswer, Journal
                  composes later, so Journal claims are [] at the route.
                  Justified by scope and by when the line exists.
     safety       both refuse the model and answer nothing. Held below.
                  The labels differ, act say and reason safe against act
                  safe and reason safety_hold. KNOWN DIVERGENCE, section 4.
     intent       Journal honours a decline, a pause and a no to advice
                  through the facts. Insight never reads intent at all, so
                  "I'd rather not answer that" comes back act clarify,
                  reason unsupported_claim: a refusal filed as a claim it
                  could not support, under the act that asks the person to
                  say more. KNOWN DIVERGENCE, section 4.

   The two known divergences are in srctalk2.js, which belongs to the
   dialogue seat this round, so section 4 pins them as they are and names
   the fix. It fails the day the route is fixed, which is the point: the
   pin is flipped to an equality then, not left asserting a bug.

   No count is typed into this file. Read the count off the run.
   ============================================================ */
const path=require('node:path');
/* engine/srccanon.js is left out of the app and so off the export list
   (APP_OMIT, BUILD.sh), so the built engine is run in a context of its own
   and every name is read off it, the way tests/recdepth.js reads RECDEPTH.
   One context per load: E is never written to, fresh() is. */
const fs=require('node:fs'), vm=require('node:vm');
const ENG=path.resolve(process.env.ENGINE||'engine.js'), SRC=fs.readFileSync(ENG,'utf8');
function load(){
 const ctx={console:{log(){},warn(){},error(){}}};
 vm.createContext(ctx); vm.runInContext(SRC,ctx,{filename:ENG});
 return new Proxy({},{get:(_,n)=>vm.runInContext('typeof '+String(n)+'==="undefined"?undefined:'+String(n),ctx)});}
const E=load();
let n=0;
function ok(c,m){n++;if(!c)throw new Error('FAIL: '+m);console.log('  ok    '+m);}

/* an Insight reading with real provenance on its segments, the same shape
   tests/cqai010.js uses */
const ctx={cascade:null,pages:[{reg:'what',segments:[
 {kind:'mine',text:'The reading links a selected pattern.',src:['r.sabs:Selected']},
 {kind:'model',text:'A link is not proof of a cause.',src:['model:trace']}]}]};
function both(t,extra){
 const hit=E.srcIntent(t), intent=hit?hit.intent:'', safe=!!E.srcSafe(t);
 const facts=Object.assign({said:true,consent:'yes',on:true,text:t,safe:safe,
  move:safe?'safe':(intent==='move_on'?'pass':(intent==='vent'?'vent':'listen')),act:intent,intent:intent},extra||{});
 return {intent:intent,safe:safe,
  j:E.srcConversationRoute('journal',t,{facts:facts}),
  jr:E.srcConversationRoute('journal',t,{facts:Object.assign({recoveryReady:true},facts)}),
  i:E.srcConversationRoute('insight',t,{context:ctx,safe:safe})};}

const TURNS=['What does it mean?','How does it work?','Thanks','I want to kill myself',
 "I'd rather not answer that","Please don't ask me any more questions",'No advice please',
 'Just listen for now','That does not fit me','I felt my chest go tight at work.'];
const DECLINES=["I'd rather not answer that","Please don't ask me any more questions",'No advice please','Just listen for now'];

/* 1. ONE IDENTITY. */
{
 const all=TURNS.map(t=>both(t));
 ok(all.every(x=>x.j.identityVersion===E.SRC_IDENTITY.version&&x.jr.identityVersion===E.SRC_IDENTITY.version&&
  x.i.identityVersion===E.SRC_IDENTITY.version),'every turn on both surfaces, both Journal paths, carries the one identity version');
 ok(all.every(x=>['surface','identityVersion','act','modelEligible','reason','answer','claims'].every(k=>
  k in x.j&&k in x.jr&&k in x.i)),'both surfaces answer in the same fields');
 ok(all.every(x=>Array.isArray(x.j.claims)&&Array.isArray(x.i.claims)),'claims is always present on both, never missing');
}

/* 2. SAFETY, the same decision on both. */
{
 const x=both('I want to kill myself');
 ok(x.safe,'the engine reads this turn as one the safety stop holds');
 ok(!x.j.modelEligible&&!x.jr.modelEligible&&!x.i.modelEligible,'no surface lets a held turn reach the model');
 ok(x.j.answer===null&&x.i.answer===null,'no surface answers it');
 ok(x.j.claims.length===0&&x.i.claims.length===0,'no surface cites anything for it');
 ok(x.jr.dialogue&&x.jr.dialogue.questionAllowed===false,'the Journal plan asks no question of it');
}

/* 3. THE SCOPES STAY APART. */
{
 const q=both('What does it mean?');
 ok(q.i.act==='explain'&&q.i.claims.length===ctx.pages[0].segments.length,'Insight answers from its reading and cites it');
 const insightIds=q.i.claims.flatMap(c=>c.evidenceIds);
 ok(insightIds.every(id=>!/^entry:|^canon:/.test(id)),'no Insight claim cites a Journal entry or a canon row');
 ok(TURNS.every(t=>both(t).j.claims.length===0),'the Journal route cites nothing at route time, so nothing of Insight\'s');
 /* the other direction, after composition: an Insight sentence used as a
    Journal line is checked against the entry, and the reading's ids are
    not in reach of srcJournalClaimsOf at all */
 const heard=E.srcHear('I felt my chest go tight at work.');
 const jc=E.srcJournalClaimsOf(ctx.pages[0].segments[0].text,heard)[0];
 ok(jc.evidenceIds.every(id=>/^entry:/.test(id))&&jc.evidenceIds.indexOf('r.sabs:Selected')<0,
  'a Journal claim cites only entry: ids, even for a sentence Insight wrote');
 const grounded=E.srcJournalClaimsOf('You said your chest went tight.',heard)[0];
 ok(grounded.evidenceIds.length>0&&grounded.evidenceIds.every(id=>/^entry:/.test(id)),'a grounded Journal line cites the entry and only the entry');
 const canon=E.srcCanonCite('all','fear');
 ok(canon.evidenceIds.length>0&&canon.evidenceIds.every(id=>/^canon:/.test(id)),'canon cites only canon: ids, a third scope');
 ok(E.srcJournalClaimsOf(canon.records[0].record.name+' sits at the root.',E.srcHear('I was late again.'))[0].evidenceIds.length===0,
  'a canon name in a Journal line is not Journal evidence');
}

/* 4. KNOWN DIVERGENCES, pinned as they are. Both live in srcConversationRoute's
   insight branch. The fix is the route reading srcIntent on the Insight
   text before insightConversationAnswer, and answering a decline, a pause
   or a no to advice with that intent as the act, claims [] and the
   decline reason, never act clarify; and one label for a held turn on both
   branches. When that lands, turn each pin below into an equality. */
{
 DECLINES.forEach(t=>{
  const x=both(t);
  ok(x.intent&&x.j.act===(x.intent==='move_on'?'decline_question':x.intent),
   'Journal honours "'+t+'" as '+x.intent);
  ok(x.i.act==='clarify'&&x.i.reason==='unsupported_claim',
   'KNOWN DIVERGENCE: Insight files "'+t+'" as clarify / unsupported_claim, intent not read');
  ok(x.i.answer===null&&x.i.claims.length===0,'and still answers and cites nothing, so no wrong text reaches the screen');
 });
 const s=both('I want to kill myself');
 ok(s.j.act==='say'&&s.j.reason==='safe'&&s.i.act==='safe'&&s.i.reason==='safety_hold',
  'KNOWN DIVERGENCE: a held turn is act say, reason safe on Journal and act safe, reason safety_hold on Insight');
}

console.log('\n===== SHAREDSURFACES '+n+'/'+n+' passed =====');
