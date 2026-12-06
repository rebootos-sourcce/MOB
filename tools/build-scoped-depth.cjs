#!/usr/bin/env node
'use strict';
/* Research drafts for the seven scoped groups. Every canonical excerpt is
 * checked against the live engine by tests/scoped-depth.js. No node, charge,
 * score, diagnosis, or inferred parent is written into an engine table. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..'),DIR=path.join(ROOT,'records/depth');
const ctx=vm.createContext({console:{log(){},warn(){},error(){}}});
vm.runInContext(fs.readFileSync(path.join(ROOT,'engine.js'),'utf8'),ctx);
const get=n=>vm.runInContext(n,ctx);
const T={};
for(const n of ['ALL_SAB','SABDEF','HCX_LIB','FAM_POLE','DESCENT','MASKS','ARCH','DOMAINS','DOMDEF','SIGN_RUNS','CH_RUNS','CE_RUNS','LP_RUNS','HD_RUNS','HD_LINE_RUNS','ROOT_SAYS','NUM_DEBT_SAYS','NODES'])T[n]=get(n);
const cluster=get('codeIndex().cluster'),codeKey=get('codeKey');
const SOURCE={ALL_SAB:'atuned_src/engine/core.js',SABDEF:'atuned_src/engine/data/kb.js',HCX_LIB:'atuned_src/engine/data/nodes.js',FAM_POLE:'atuned_src/engine/core.js',DESCENT:'atuned_src/engine/data/compass.js',MASKS:'atuned_src/engine/data/canon.js',ARCH:'atuned_src/engine/data/canon.js',DOMAINS:'atuned_src/engine/data/canon.js',DOMDEF:'atuned_src/engine/data/kb.js',SIGN_RUNS:'atuned_src/engine/data/people.js',CH_RUNS:'atuned_src/engine/data/people.js',CE_RUNS:'atuned_src/engine/data/people.js',LP_RUNS:'atuned_src/engine/data/people.js',HD_RUNS:'atuned_src/engine/data/people.js',HD_LINE_RUNS:'atuned_src/engine/data/people.js',ROOT_SAYS:'atuned_src/engine/data/people.js',NUM_DEBT_SAYS:'atuned_src/engine/numerology.js'};
// These short manuscript excerpts were read and checked against index.html at
// the stated blob SHA; the private manuscript is deliberately not vendored.
const BOOK_SHA='24dea9c95112fe83073e58ef4cb14d7eb5de9928';
const BOOK={
 'descent-ladder.json':{line:'L3524-L3525',quote:'6 confirmed · Sequential descent'},
 'masks.json':{line:'L3532-L3535',quote:'7 Mask Layers'},
 'archetypes.json':{line:'L3569-L3570',quote:'Jungian Archetype Library · How the Blueprint Expresses Through Psychology'},
 'domains.json':{line:'L3602-L3603',quote:'Blueprint Domain Descriptions · All 14'}
};
const ARCH_BOOK={Warrior:[3574,'Courage without control'],Innocent:[3580,'Open wonder without naivety'],Caregiver:[3584,'Generosity without self-erasure'],Explorer:[3586,'Movement toward what calls'],Lover:[3590,'Intimacy without merger'],Creator:[3592,'Generative motion without the trap of perfection'],Jester:[3594,'Play that opens the room'],Sage:[3596,'Discernment that serves the moment'],Magician:[3598,'Change in service of others'],Ruler:[3600,'Authority that organizes without imprisoning']};
const specs={
 'generated-overshot-saboteurs.json':[],
 'hyper-complexes.json':[],
 'descent-ladder.json':[],
 'masks.json':[],
 'archetypes.json':[],
 'domains.json':[],
 'celestial-lines.json':[]
};
const evidence=(table,key,field,quote)=>({table,key,field,quote:String(quote),source:SOURCE[table]});
const describe=(label,phrase)=>`${label} is the engine's name for this entry. The actual recorded wording is "${phrase}"; this is a source description inside this product, not an established clinical or astrological fact.`;
function row({id,nm,category,table,srcKey,field,phrase,extra='',opposite='',parent='',status='inferred',relation='',sourceExtra=[],sourceContent=null,book=null,bookSpecific=null,gift='',shadow='',supplementalEvidence=[]}){
 const file=SOURCE[table], ref=`${file}#${table}:${srcKey}`, q=String(phrase).trim();
 if(!q)throw Error('Missing source wording '+id);
 const limit='Neither a source table nor a name establishes a diagnosis, predicted behavior, anatomical location, or causal claim about an individual.';
 const def=describe(nm,q)+` ${extra || 'This entry identifies a particular form of expression in the engine and asks the reader to test that expression against an actual event.'} The source status is ${status}: only the quoted wording is directly attested.`;
 const inverse=opposite||`A healthy alternative retains the useful intention behind ${nm} while allowing a response to change when observable circumstances change. That alternative is an editorial interpretation, not a second canonical pole.`;
 const where=relation||`The engine uses the stable key ${id} for this entry. Its table position does not by itself prove a psychological relationship to a person.`;
 const situation=sourceContent?.triggerMechanism||`Imagine an actual situation in which the recorded action "${q}" would be tempting. Ask what happened just before the action and what the person wanted at that moment; neither the trigger nor the motive can be read from the label alone.`;
 const move=sourceContent?.behavior||`One possible strategy is to act out the source wording "${q}" when the observed situation calls for a choice. This is an inferred, testable description of conduct, not a statement that anybody does this.`;
 const payoff=sourceContent?.payoff||`A plausible short-term benefit is relief, a sense of order, or progress. Which benefit is present must be asked of the person, not supplied by the model.`;
 const cost=sourceContent?.impact||`If repeated after it stops helping, that move could narrow choices or make communication harder. The cost is a hypothesis that an actual outcome can disprove.`;
 const scene=sourceContent?.livedExample||`For a concrete check, picture a meeting or conversation: a decision is due, and someone says or does something consistent with "${q}". Record their exact words, the options available, the other person's response, and what changed afterwards. If those observations are absent, the scene is illustrative only and the record should not be applied to that person.`;
 const inversion=sourceContent?.practice||`At that choice point, pause, name the actual constraint, and choose one small response that expresses ${inverse.toLowerCase().replace(/\.$/,'')}. Ask afterwards whether the action served the intended purpose and whether the other person experienced it differently.`;
 const ctr=`The same outward action could be a proportionate response to a real deadline, danger, or agreed role. Check the person's options and the outcome before treating this source label as the explanation.`;
 const dq1=`Does an observed event actually match the source wording "${q}" rather than merely resembling the label ${nm}?`;
 const dq2=`Can the person choose a different response when the situation changes, and what happens when they do?`;
 const dis1=`In the next comparable situation, the person chooses a different response without pressure, and the predicted pattern does not recur even when the original cue is present.`;
 const dis2=`The behavior appears only under a documented external requirement, and it stops when that requirement ends; an enduring internal pattern is not supported.`;
 const p1=`Historical and provenance read for ${nm}: the available attestation is the current product table at ${ref}, which says exactly "${q}". ${extra||'The wording supplies a label and a short behavior, without a dated historical origin or independently verified traditional authority.'} This entry therefore does not claim a founding date, a clinical origin, or a traditional doctrine that the source does not document. Treat the product's label as its own taxonomy. A name shared with a historical tradition does not establish that the table reproduces that tradition.`;
 const p2=`Symbolic and technical construction for ${nm}: ${where} ${parent||'No parentage or anatomy is inferred from the name.'} The recorded phrase "${q}" is the field being interpreted, not a measured trait. The opposite used here, "${inverse}", is explicitly an editorial working contrast unless the source table directly names it. Inspect the actual table key before joining this record to any other; the depth file stores no joins, numerical thresholds, charge, or scoring instructions.`;
 const p3=sourceContent?.triggerMechanism&&sourceContent?.behavior?`Gift, shadow and lived experience for ${nm}: the engine supplies a possible trigger: "${situation}". Its behavior field says "${move}". Its cost field says "${cost}". These describe a proposed trigger to strategy to consequence sequence, not an observed person. A healthy inversion is to test the practice, "${inversion}", with consent. The same outward act can be proportionate under a genuine external constraint, so verify the constraint and outcome before assigning the label.`:gift&&shadow?`Gift, shadow and lived experience for ${nm}: the product describes a constructive capacity as "${gift}" and its distortion as "${shadow}". An inferred loop starts when the useful capacity feels at risk; the person might use the same capacity rigidly, briefly gain control or relief, then lose contact with the original purpose. In a concrete conversation ask what was said, whether the choice remained voluntary, and what actually followed. A healthy inversion keeps the constructive capacity and loosens the distortion; counterevidence includes a deliberate choice to stop or a real external constraint that explains the action.`:`Gift, shadow, and lived experience for ${nm}: a possible gift is the useful intention behind "${q}", but the source cannot tell us whether a given person's action was helpful. A possible stress loop begins with a situational cue, moves through the recorded conduct, gives a short-lived benefit, and may impose a cost if repeated beyond its usefulness. In a meeting, observe the exact action and consequence before interpreting motive. The healthy inversion keeps choice available. A real deadline or explicit responsibility can make the same action sensible; that is a direct counterexample, not a footnote.`;
 // The p4 sentence said "neither wired into the shipped app" until 6 December,
 // when tools/build-recdepth-scoped.js put these drafts into the engine: carried
 // as data, read by nothing. A record may not describe its own state wrongly.
 const p4=`ATUNED crosswalk and falsification for ${nm}: the engine inventory key is ${id}; ${where} This draft contributes interpretation only: the build carries it as engine data (RECDEPTH_SCOPED) that no surface, reading or score reads, and it is not owner approved. Ask for consent before connecting a personal story to this label. Compare the recognition questions with observed actions and seek counterevidence, including a changed response under the same cue and a behavior that ends with an external constraint. If the evidence favors another cause, leave the identification open. No CQ, DQ, SQ, medical inference, or astrological score may be computed from this draft.`;
 const bookRef=book?`rebootos-sourcce/MOB-Manuscript index.html ${BOOK_SHA} ${book.line}: ${JSON.stringify(book.quote)}`:null;
 const specificRef=bookSpecific?`rebootos-sourcce/MOB-Manuscript index.html ${BOOK_SHA} L${bookSpecific[0]}-L${bookSpecific[0]}: ${JSON.stringify(bookSpecific[1])}`:null;
 const refs=[ref,'tools/records.js#inventory','atuned_src/MANIFEST#engine-data',...(bookRef?[bookRef]:[]),...(specificRef?[specificRef]:[]),...sourceExtra];
 const witnesses=[evidence(table,srcKey,field,q),...supplementalEvidence];
 if(sourceContent&&table==='DESCENT')for(const k of ['triggerMechanism','behavior','impact','livedExample','practice'])if(sourceContent[k])witnesses.push(evidence(table,srcKey,'content.'+k,sourceContent[k]));
 return [id,{nm,reviewState:'draft',ownerApproved:false,sourceStatus:status,sourceEvidence:witnesses,
  d1:{definition:def,provenance:[{source:ref+' exact table excerpt: '+JSON.stringify(q),class:'source-originated'},...(bookRef?[{source:bookRef,class:'source-originated'}]:[]),...(specificRef?[{source:specificRef,class:'source-originated'}]:[]),{source:'Inference: the scenario and alternative explanation are drafted from the source wording, not attested personal facts.',class:'editorial-hypothesis'}]},
  d2:{opposite:inverse},
  d3:{trigger:situation,move,payoff,cost,scene,inversion,counterexamples:[{kind:'other-cause',text:ctr}],neighbours:[]},
  d4:{recognition:[dq1,dq2],disconfirmers:[dis1,dis2],evidenceClass:{d1:'source-originated',d2:'editorial-hypothesis',d3:'editorial-hypothesis',d4:'editorial-hypothesis'},researchPasses:[
    {pass:'p1',title:'Historical identity and provenance',finding:p1,sources:[refs[0],refs[1],...(bookRef?[bookRef]:[]),...(specificRef?[specificRef]:[])],evidence:'source-originated'},
    {pass:'p2',title:'Symbolic and technical construction',finding:p2,sources:[refs[0],refs[2]],evidence:'editorial-hypothesis'},
    {pass:'p3',title:'Gift, shadow and observable loop',finding:p3,sources:[refs[0],refs[1]],evidence:'editorial-hypothesis'},
    {pass:'p4',title:'ATUNED crosswalk and falsification',finding:p4,sources:[refs[1],refs[2]],evidence:'editorial-hypothesis'}]}}];
}
const push=(f,o)=>specs[f].push(row({...o,book:BOOK[f]}));
const code=s=>cluster[codeKey(s.nm)];
for(const s of T.ALL_SAB.filter(x=>x.unnamed)){
 const k=code(s),nodeNames=s.nids.map(n=>(T.NODES.find(v=>v.i===n)||{}).k||String(n));
 push('generated-overshot-saboteurs.json',{id:'sab:'+k,nm:s.nm,category:'generated',table:'ALL_SAB',srcKey:s.nm,field:'nm',phrase:s.nm,status:'inferred',extra:`The engine flags this entry unnamed and stores node addresses ${s.nids.join(', ')}; these are product data, not a manuscript definition.`,parent:`The source places this configuration in the ${s.hcx} family and uses node names ${nodeNames.join(', ')}. These are existing engine joins, not new ones.`,relation:`The cluster code ${k} is derived from codeIndex(); the engine's existing addresses are ${s.nids.join(', ')}. This draft does not manufacture a new description for an unnamed configuration.`});
}
for(const s of T.ALL_SAB){
 const k=s.unnamed?code(s):T.SABDEF[codeKey(s.nm)]?.c;
 if(!k)throw Error('No canonical saboteur code '+s.nm);
 const definition=s.unnamed?s.nm:T.SABDEF[codeKey(s.nm)].d;
 push('generated-overshot-saboteurs.json',{id:'over:'+k,nm:s.nm+' overshot',table:s.unnamed?'ALL_SAB':'SABDEF',srcKey:s.unnamed?s.nm:codeKey(s.nm),field:s.unnamed?'nm':'d',phrase:definition,status:'inferred',extra:`Overshot is the inventory's state beyond the normal band. The source describes ${s.nm}, but supplies no separate attested overshot personality or clinical mechanism.`,parent:`The existing engine links ${s.nm} to ${s.hcx} and addresses ${s.nids.join(', ')}; this source record does not add parentage.`,relation:`tools/records.js maps this entry to over:${k}; the overshot distinction is made by the engine band and cannot be asserted from the label alone.`});
}
for(const h of T.HCX_LIB){
 push('hyper-complexes.json',{id:'hcx:'+h.nm,nm:h.nm,table:'HCX_LIB',srcKey:h.nm,field:'d',phrase:h.d,status:'inferred',extra:`The product also puts this family at ${h.b}; the clinical-sounding examples in its sub field are internal labels, not diagnostic equivalences.`,opposite:`Keep the useful capacity to respond while avoiding the extreme described as "${h.d}". This is an inferred behavioral contrast and requires observation.`,relation:`The family name ${h.nm} is in HCX_LIB, and existing linked saboteurs are held in the engine; no diagnosis or new lower-level join is supplied here.`});
}
for(const [family,pole] of Object.entries(T.FAM_POLE)){
 push('hyper-complexes.json',{id:'hcxo:'+family,nm:pole,table:'FAM_POLE',srcKey:family,field:'value',phrase:pole,status:'inferred',extra:`The engine names ${pole} as the pole associated with ${family}; it gives no separate historical or clinical definition of this overshoot.`,opposite:`A proportionate expression can respond to context without staying fixed at ${pole} or ${family}. This comparison is an inferred test, not a measured polarity.`,relation:`The recorded FAM_POLE key is ${family} and its value is ${pole}; the record does not claim a new hyper-complex or store another graph edge.`});
}
for(const d of T.DESCENT){
 const content=d.content||{},phrase=d.d;
 push('descent-ladder.json',{id:'descent:'+d.nm,nm:d.nm,table:'DESCENT',srcKey:d.nm,field:'d',phrase,status:content.inferred?'inferred':'source-defined',extra:`The engine classifies this row as ${d.kind}. ${content.inferenceBasis||'The source has no separate origin narrative for this particular row.'} The label is not a clinical finding.`,opposite:content.oppositeDefinition||`An alternative to ${d.nm} is to examine actual behavior, preserve consent and proportion, and allow a choice that responds to the present situation.`,relation:`The DESCENT row has kind ${d.kind}${d.fam?', family '+d.fam:''}${d.pair?', pair '+d.pair.join(' + '):''}. Missing family or pair is left unassigned, as the engine does.`,sourceContent:content});
}
for(const m of T.MASKS){
 push('masks.json',{id:'mask:'+m.nm,nm:m.nm,table:'MASKS',srcKey:m.nm,field:'v',phrase:m.v,status:'inferred',extra:`The table lists body labels ${m.b.join(', ')}. The manuscript calls its wider model seven mask layers, whereas this engine table contains six entries; neither count is silently substituted for the other.`,opposite:`The person can notice a change of presentation, retain the protection they actually need, and choose when to speak from their current experience rather than automatically doing "${m.v}".`,relation:`The live MASKS row names ${m.nm} and body labels ${m.b.join(', ')}. These labels are product metadata; they do not establish anatomical mechanism.`});
}
for(const a of T.ARCH){
 push('archetypes.json',{id:'arch:'+a.nm,nm:a.nm,table:'ARCH',srcKey:a.nm,field:'d',phrase:a.d,status:'inferred',extra:`The current archetype table also says "${a.v}" and lists ${a.b}. Archetype naming in the manuscript and product differs in places; this record follows the engine ID without silently treating other names as proven synonyms.`,opposite:`A healthy expression of ${a.nm} retains the capacity to act as needed while taking in feedback and permitting a different strategy when circumstances require it.`,relation:`ARCH associates ${a.nm} with ${a.b}; that static metadata is separate from an observed person's traits and from any score.`,bookSpecific:ARCH_BOOK[a.nm],gift:a.v,shadow:a.d,supplementalEvidence:[evidence('ARCH',a.nm,'v',a.v)]});
}
for(const d of T.DOMAINS){
 const x=T.DOMDEF[String(d.nm).replace(/^the\s+/i,'').toLowerCase()];
 const phrase=x?.c||d.d;
 push('domains.json',{id:'dom:'+d.nm,nm:d.nm,table:x?'DOMDEF':'DOMAINS',srcKey:x?d.nm.toLowerCase():d.nm,field:x?'c':'d',phrase,status:'inferred',extra:`The engine puts ${d.nm} under the ${d.r} root and describes its activity as "${d.d}". The manuscript's numbered domain set has fourteen while this current engine table has nineteen; the added entries are product entries, not silently ancient categories.`,opposite:x?.x?`The engine's contrasted distortion is "${x.x}". A healthy inversion tests whether the clear action remains chosen without that distortion.`:`Keep the purpose expressed by "${d.d}" while adapting to evidence; no separately sourced canonical distortion is available for this row.`,relation:`The existing DOMAINS row assigns ${d.nm} to root ${d.r}. DOMDEF ${x?'provides':'does not provide'} a numbered definition; this draft adds no inferred family or join.`,gift:x?.c||d.d,shadow:x?.x||'',supplementalEvidence:[evidence('DOMAINS',d.nm,'d',d.d),...(x?[evidence('DOMDEF',d.nm.toLowerCase(),'x',x.x)]:[])]});
}
for(const table of ['SIGN_RUNS','CH_RUNS','CE_RUNS','LP_RUNS','HD_RUNS','HD_LINE_RUNS','ROOT_SAYS','NUM_DEBT_SAYS']){
 for(const [k,v] of Object.entries(T[table])){
  push('celestial-lines.json',{id:'line:'+table+':'+k,nm:table+' '+k,table,srcKey:k,field:'value',phrase:v,status:'inferred',extra:`The available evidence is a short engine narration, not a birth calculation, independently sourced historical reading, or validated personality result. ${table} is a distinct source vector; a generic phrase must not be promoted to a precise chart position.`,opposite:`A person can use the phrase "${v}" as a question about choice, retaining its constructive capacity while declining any fixed identity or predicted outcome.`,relation:`The key ${table}:${k} identifies an engine narration line. It does not assert a calculated chart, a birth-date boundary, a registered lineage, or a numerical influence on CQ, DQ, or SQ.`});
 }
}
for(const [f,rows] of Object.entries(specs)){
 const records=Object.fromEntries(rows);
 if(Object.keys(records).length!==rows.length)throw Error('duplicate ID in '+f);
 const body=JSON.stringify({about:'Source grounded, inferred four-pass research drafts. Every canonical quote is checked against the current engine. These records are not deployed or owner approved; see tests/scoped-depth.js for the exact coverage contract.',records},null,2)+'\n';
 const out=path.join(DIR,f);
 if(process.argv.includes('--check')){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==body)throw Error('regenerate '+out);}
 else fs.writeFileSync(out,body);
 console.log(f+': '+rows.length+' drafts'+(process.argv.includes('--check')?' verified':''));
}
