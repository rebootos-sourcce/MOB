#!/usr/bin/env node
'use strict';
/* Research drafts for the scoped groups. Every canonical excerpt is
 * checked against the live engine by tests/scoped-depth.js. No node, charge,
 * score, diagnosis, or inferred parent is written into an engine table.
 *
 * SIX GROUPS ADDED 11 DECEMBER: the Laws of Action (VERP), the fourteen
 * compass poles and their recipes (MIRROR, PATHS, HOME_POLES,
 * TEACHER_RECIPES), the nine circles (CIRCLES), the five governor corners
 * (GOVERN), the four blueprint inversions (BLUEPRINT) and the six cascade
 * states (CASCADE). Same method as the seven above and nothing more: each
 * record quotes its own engine row, cites the manuscript line where the book
 * has one (index.html at BOOK_SHA, checked line by line by the gate), and
 * labels everything past the quotation as inference. Where the engine already
 * carries a real second field (a gate's counterpart in VERP_VS, a pole's
 * codex lines and its recipe, a circle's recognition line, a blueprint
 * inversion's book row) that field is quoted and used instead of the generic
 * template sentence. Where it carries none (a governor corner or a cascade
 * state has no opposite anywhere) the record says so rather than writing
 * one. joins is never written here: tools/records.js reads it off the engine,
 * and several of these categories fail D2 on it by design (see that file). */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..'),DIR=path.join(ROOT,'records/depth');
const ctx=vm.createContext({console:{log(){},warn(){},error(){}}});
vm.runInContext(fs.readFileSync(path.join(ROOT,'engine.js'),'utf8'),ctx);
const get=n=>vm.runInContext(n,ctx);
const T={};
for(const n of ['ALL_SAB','SABDEF','HCX_LIB','FAM_POLE','DESCENT','MASKS','ARCH','DOMAINS','DOMDEF','SIGN_RUNS','CH_RUNS','CE_RUNS','LP_RUNS','HD_RUNS','HD_LINE_RUNS','ROOT_SAYS','NUM_DEBT_SAYS','NODES',
 'VERP','VERP_VS','VERPCUE','MIRROR','PATHS','HOME_POLES','TEACHER_RECIPES','CIRCLES','GOVERN','BLUEPRINT','CASCADE',
 'MASTERS','MASTER_POLE','VERP_LAW','BLUEPRINT_AT','CASCADE_AT'])T[n]=get(n);
const cluster=get('codeIndex().cluster'),codeKey=get('codeKey');
const SOURCE={ALL_SAB:'atuned_src/engine/core.js',SABDEF:'atuned_src/engine/data/kb.js',HCX_LIB:'atuned_src/engine/data/nodes.js',FAM_POLE:'atuned_src/engine/core.js',DESCENT:'atuned_src/engine/data/compass.js',MASKS:'atuned_src/engine/data/canon.js',ARCH:'atuned_src/engine/data/canon.js',DOMAINS:'atuned_src/engine/data/canon.js',DOMDEF:'atuned_src/engine/data/kb.js',SIGN_RUNS:'atuned_src/engine/data/people.js',CH_RUNS:'atuned_src/engine/data/people.js',CE_RUNS:'atuned_src/engine/data/people.js',LP_RUNS:'atuned_src/engine/data/people.js',HD_RUNS:'atuned_src/engine/data/people.js',HD_LINE_RUNS:'atuned_src/engine/data/people.js',ROOT_SAYS:'atuned_src/engine/data/people.js',NUM_DEBT_SAYS:'atuned_src/engine/numerology.js',
 VERP:'atuned_src/engine/verp.js',MIRROR:'atuned_src/engine/data/compass.js',PATHS:'atuned_src/engine/data/compass.js',HOME_POLES:'atuned_src/engine/data/compass.js',TEACHER_RECIPES:'atuned_src/engine/data/teachers_recipes.js',CIRCLES:'atuned_src/engine/data/compass.js',GOVERN:'atuned_src/engine/data/compass.js',BLUEPRINT:'atuned_src/engine/data/compass.js',CASCADE:'atuned_src/engine/data/compass.js'};
// These short manuscript excerpts were read and checked against index.html at
// the stated blob SHA; the private manuscript is deliberately not vendored.
const BOOK_SHA='24dea9c95112fe83073e58ef4cb14d7eb5de9928';
const BOOK={
 'descent-ladder.json':{line:'L3524-L3525',quote:'6 confirmed · Sequential descent'},
 'masks.json':{line:'L3532-L3535',quote:'7 Mask Layers'},
 'archetypes.json':{line:'L3569-L3570',quote:'Jungian Archetype Library · How the Blueprint Expresses Through Psychology'},
 'domains.json':{line:'L3602-L3603',quote:'Blueprint Domain Descriptions · All 14'},
 'circles.json':{line:'L5650-L5650',quote:'Nine circles. Nine compression states.'},
 'blueprint-inversions.json':{line:'L2571-L2571',quote:'The Decoherent Blueprint has four named behavioral archetypes.'},
 'cascade.json':{line:'L5626-L5626',quote:'Decoherence Archetypes · The Behavioral Cascade'}
};
// One manuscript row per record, read off index.html at BOOK_SHA on 11
// December: the circle's own Pattern line (C1 to C9), the mirror pair's own
// Coherent line, the blueprint mode's own sentence in the L2572 list, and the
// cascade state's own sentence in the L5628 list. A blueprint mode is matched
// to its book row by the book's own description, which the engine's d line
// repeats ("Organised extraction ... The King inverted" against "Organized
// extraction ... The King archetype inverted"), never by position alone.
const CIRCLE_BOOK={1:[5652,'Disbelief. Spiritual bypass through rationalism.'],2:[5653,'Narcissism. Grandiose entitlement.'],3:[5654,'Consumption as substitution. Appetite replacing connection.'],
 4:[5655,'Scarcity identity. Accumulation as self-proof.'],5:[5656,'Two expressions of the same suppressed charge.'],6:[5657,'Ideological decoherence. Belief system replacing direct experience.'],
 7:[5658,'The pattern has escaped containment.'],8:[5659,'Beautiful surface. Serpentine beneath.'],9:[5660,'Complete inversion. All archetypes compounded.']};
const MIRROR_BOOK={IL:[5665,'Love generated from within.'],DE:[5666,'Will surrendered to Source.'],OR:[5667,'Structure in service of liberation.'],PO:[5668,'Mastery that costs the practitioner.'],
 PE:[5669,'Clear seeing.'],TR:[5674,'Direct encounter with the field.'],CH:[5675,'Grounded fire.'],RE:[5676,'Direct knowing.']};
const BLUEPRINT_BOOK={'Extractive Control':[2572,'Organized extraction. Calculated harm.'],Manipulation:[2572,'Appetite without direction.'],'Engineered Chaos':[2572,'The internal betrayer.'],Shadow:[2572,'pride as separation from Source.']};
const CASCADE_BOOK={'The Zombie':[5628,'Passive disengagement. Going through motions without presence.'],'The Drone':[5628,'Obedience without independent thought or self-direction.'],
 'The NPC':[5628,'Identity built from external narratives and approval.'],'The Energy Vampire':[5628,'Extracting emotional resources from others to sustain the self.'],
 'The Demon':[5628,'Chaotic destructive reactivity without self-awareness.'],'The Devil':[5628,'Calculated manipulation and deliberate domination.']};
const ARCH_BOOK={Warrior:[3574,'Courage without control'],Innocent:[3580,'Open wonder without naivety'],Caregiver:[3584,'Generosity without self-erasure'],Explorer:[3586,'Movement toward what calls'],Lover:[3590,'Intimacy without merger'],Creator:[3592,'Generative motion without the trap of perfection'],Jester:[3594,'Play that opens the room'],Sage:[3596,'Discernment that serves the moment'],Magician:[3598,'Change in service of others'],Ruler:[3600,'Authority that organizes without imprisoning']};
const specs={
 'generated-overshot-saboteurs.json':[],
 'hyper-complexes.json':[],
 'descent-ladder.json':[],
 'masks.json':[],
 'archetypes.json':[],
 'domains.json':[],
 'celestial-lines.json':[],
 'laws-of-action.json':[],
 'compass-poles.json':[],
 'circles.json':[],
 'governors.json':[],
 'blueprint-inversions.json':[],
 'cascade.json':[]
};
const evidence=(table,key,field,quote)=>({table,key,field,quote:String(quote),source:SOURCE[table]});
const describe=(label,phrase)=>`${label} is the engine's name for this entry. The actual recorded wording is "${phrase}"; this is a source description inside this product, not an established clinical or astrological fact.`;
function row({id,nm,category,table,srcKey,field,phrase,extra='',opposite='',parent='',status='inferred',relation='',sourceExtra=[],sourceContent=null,book=null,bookSpecific=null,gift='',shadow='',supplementalEvidence=[],provExtra=[],askExtra=[],noOpposite=false}){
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
 const inversion=sourceContent?.practice||(noOpposite?`At that choice point, pause, name the actual constraint, and choose one small response other than the recorded one, without borrowing a named opposite the source does not supply. Ask afterwards whether the action served the intended purpose and whether the other person experienced it differently.`:null)||`At that choice point, pause, name the actual constraint, and choose one small response that expresses ${inverse.toLowerCase().replace(/\.$/,'')}. Ask afterwards whether the action served the intended purpose and whether the other person experienced it differently.`;
 const ctr=`The same outward action could be a proportionate response to a real deadline, danger, or agreed role. Check the person's options and the outcome before treating this source label as the explanation.`;
 const dq1=`Does an observed event actually match the source wording "${q}" rather than merely resembling the label ${nm}?`;
 const dq2=`Can the person choose a different response when the situation changes, and what happens when they do?`;
 for(const a of askExtra)if(!/\?\s*$/.test(a))throw Error('recognition must be a question '+id);
 const dis1=`In the next comparable situation, the person chooses a different response without pressure, and the predicted pattern does not recur even when the original cue is present.`;
 const dis2=`The behavior appears only under a documented external requirement, and it stops when that requirement ends; an enduring internal pattern is not supported.`;
 const p1=`Historical and provenance read for ${nm}: the available attestation is the current product table at ${ref}, which says exactly "${q}". ${extra||'The wording supplies a label and a short behavior, without a dated historical origin or independently verified traditional authority.'} This entry therefore does not claim a founding date, a clinical origin, or a traditional doctrine that the source does not document. Treat the product's label as its own taxonomy. A name shared with a historical tradition does not establish that the table reproduces that tradition.`;
 const p2=`Symbolic and technical construction for ${nm}: ${where} ${parent||'No parentage or anatomy is inferred from the name.'} The recorded phrase "${q}" is the field being interpreted, not a measured trait. ${noOpposite?'No opposite is used: neither the engine nor the manuscript names one for this entry, so the record leaves d2 empty rather than write one.':'The opposite used here, "'+inverse+'", is explicitly an editorial working contrast unless the source table directly names it.'} Inspect the actual table key before joining this record to any other; the depth file stores no joins, numerical thresholds, charge, or scoring instructions.`;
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
  d1:{definition:def,provenance:[{source:ref+' exact table excerpt: '+JSON.stringify(q),class:'source-originated'},...(bookRef?[{source:bookRef,class:'source-originated'}]:[]),...(specificRef?[{source:specificRef,class:'source-originated'}]:[]),...provExtra,{source:'Inference: the scenario and alternative explanation are drafted from the source wording, not attested personal facts.',class:'editorial-hypothesis'}]},
  d2:noOpposite?{}:{opposite:inverse},
  d3:{trigger:situation,move,payoff,cost,scene,inversion,counterexamples:[{kind:'other-cause',text:ctr}],neighbours:[]},
  d4:{recognition:[dq1,dq2,...askExtra],disconfirmers:[dis1,dis2],evidenceClass:{d1:'source-originated',d2:'editorial-hypothesis',d3:'editorial-hypothesis',d4:'editorial-hypothesis'},researchPasses:[
    {pass:'p1',title:'Historical identity and provenance',finding:p1,sources:[refs[0],refs[1],...(bookRef?[bookRef]:[]),...(specificRef?[specificRef]:[]),...provExtra.map(p=>p.source)],evidence:'source-originated'},
    {pass:'p2',title:'Symbolic and technical construction',finding:p2,sources:[refs[0],refs[2]],evidence:'editorial-hypothesis'},
    {pass:'p3',title:'Gift, shadow and observable loop',finding:p3,sources:[refs[0],refs[1]],evidence:'editorial-hypothesis'},
    {pass:'p4',title:'ATUNED crosswalk and falsification',finding:p4,sources:[refs[1],refs[2]],evidence:'editorial-hypothesis'}]}}];
}
const push=(f,o)=>specs[f].push(row({book:BOOK[f],...o}));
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
// 12 December. A pole with no seat (the three paths and Clarity) is joined by
// its teacher's codex coordinate in MASTERS, found through MASTER_POLE, which
// is what tools/records.js reads. Each master's own line on the coordinate
// system is cited, read off index.html at BOOK_SHA like every line in this file.
const MASTER_BOOK={Akhenaten:[7383,'Akhenaten, Sat apex'],Krishna:[7386,'Krishna, Ananda in motion'],Rama:[7387,'Rama, All three axes held'],'Lao Tzu':[7388,'Lao Tzu / Wu Wei, Horizontal']};
const masterOf=k=>{const nm=Object.keys(T.MASTER_POLE).find(n=>T.MASTER_POLE[n]===k);return nm?T.MASTERS.find(x=>x.nm===nm)||null:null;};
const bookLine=(n,q)=>({source:`rebootos-sourcce/MOB-Manuscript index.html ${BOOK_SHA} L${n}-L${n}: ${JSON.stringify(q)}`,class:'source-originated'});
// 12 December. A figure row with no fam, pair or layer is joined by the
// registry through the word it shares with a compass pole's inverted end or a
// blueprint mode (tools/records.js keyedWord); the draft names which, so it
// never says less than the registry counts or more than it reads.
const DN_POLE=[...T.MIRROR.map(m=>({k:m.k,dn:m.dn,seat:m.seat})),...T.PATHS.map(p=>({k:p.k,dn:p.dn,seat:null})),...T.HOME_POLES.map(p=>({k:p.k,dn:p.dn,seat:p.home||null}))];
const wordJoin=d=>{
 if(d.fam||d.pair||d.layer)return '';
 const p=DN_POLE.find(x=>x.dn===d.nm);
 if(p){const ms=p.seat?null:masterOf(p.k);
  if(p.seat)return ` Its word is the inverted end of the compass pole ${p.k}, which sits at the ${p.seat}, and the registry joins it through that seat. The dark read still never lights it, because it has no layer.`;
  if(ms)return ` Its word is the inverted end of the compass pole ${p.k}, whose teacher stands at ${ms.ax}, ${ms.of}, on the codex's coordinate system, and the registry joins it through that coordinate. It has no seat, and the dark read still never lights it, because it has no layer.`;}
 if(T.BLUEPRINT.some(b=>b.nm===d.nm))return ` Its word is a mode of the Decoherent Blueprint, which BLUEPRINT_AT keys at the ${T.BLUEPRINT_AT.seats.join(' and the ')}, where the book seats the Adversary Archetype, and the registry joins it through that key. The dark read still never lights it, because it has no layer.`;
 return '';};
for(const d of T.DESCENT){
 const content=d.content||{},phrase=d.d;
 push('descent-ladder.json',{id:'descent:'+d.nm,nm:d.nm,table:'DESCENT',srcKey:d.nm,field:'d',phrase,status:content.inferred?'inferred':'source-defined',extra:`The engine classifies this row as ${d.kind}. ${content.inferenceBasis||'The source has no separate origin narrative for this particular row.'} The label is not a clinical finding.`,opposite:content.oppositeDefinition||`An alternative to ${d.nm} is to examine actual behavior, preserve consent and proportion, and allow a choice that responds to the present situation.`,relation:`The DESCENT row has kind ${d.kind}${d.fam?', family '+d.fam:''}${d.pair?', pair '+d.pair.join(' + '):''}. Missing family or pair is left unassigned, as the engine does.${wordJoin(d)}`,sourceContent:content});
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
/* ---- THE SIX GROUPS ADDED 11 DECEMBER ---- */
const bk=(m,k)=>m[k]?[m[k][0],m[k][1]]:null;
// THE LAWS OF ACTION. The book does not name the six gates. canon.json does,
// as three pairs (registers.axes, which REG_MAP files as this repository's
// VERP), and the engine pairs them the same way in VERP_VS. A pair is found
// by its higher gate's key, the one spelling both share (aware, detach,
// intent); canon.json's own word for the lower end is quoted as it stands,
// including Avoidant where the engine says Aversion.
const CANON_AXES=JSON.parse(fs.readFileSync(path.join(ROOT,'vendor/reboot-os/canon.json'),'utf8')).registers.axes;
for(const v of T.VERP){
 const vs=T.VERP.find(x=>x.k===T.VERP_VS[v.k]), hi=v.side==='higher'?v:vs;
 const pair=CANON_AXES.find(p=>String(p[0]).toLowerCase().startsWith(hi.k));
 if(!vs||!pair)throw Error('No counterpart for gate '+v.k);
 push('laws-of-action.json',{id:'gate:'+v.nm,nm:v.nm,table:'VERP',srcKey:v.nm,field:'d',phrase:v.d,
  extra:`The engine files ${v.nm} on the ${v.side==='higher'?'right action':'wrong action'} side of the Laws of Action (side key ${v.side}) and reads it in a committed story from cue phrases such as ${T.VERPCUE[v.k].slice(0,3).map(c=>'"'+c+'"').join(', ')}. The manuscript does not name the six gates; the pairing is canon.json's own.`,
  opposite:`The engine's own counterpart for ${v.nm} is ${vs.nm} (VERP_VS), whose line is "${vs.d}". canon.json files the same pair as ${pair[0]} against ${pair[1]}.`,
  // 12 December: the gate's seat is the law VERP_LAW names, read off the
  // engine here so the draft says what the registry joins and nothing else.
  relation:`VERP keys this gate as ${v.k} and VERP_VS pairs it with ${vs.k}. VERP_LAW (engine/verp.js) seats all six gates in HARM's ${T.VERP_LAW}, The Three Axes, a Law of Human Nature whose own line names the six by their pairs; that law is the join the registry reads. It is a seat on the psyche side: no address or seat in the body carries a gate, and none is inferred here.`,
  supplementalEvidence:[evidence('VERP',vs.nm,'d',vs.d)],
  provExtra:[{source:`vendor/reboot-os/canon.json registers.axes, the pair ${JSON.stringify(pair)}, filed by REG_MAP (atuned_src/engine/registers.js) as this repository's VERP`,class:'source-originated'},
   {source:`rebootos-sourcce/MOB-Manuscript index.html ${BOOK_SHA} L2664-L2664: "Then through the three axes, aware, detached, intentional, or their opposites: ignorant, attached, avoidant."`,class:'source-originated'},
   {source:`atuned_src/engine/data/kb.js#HARM:${T.VERP_LAW}, The Three Axes, and vendor/reboot-os/canon.json registers.laws.human_nature law 21, type "gate", the seat VERP_LAW names`,class:'source-originated'}]});
}
// THE FOURTEEN POLES, in tools/records.js's order and keyed the same way.
const REC=Object.fromEntries(T.TEACHER_RECIPES.map(r=>[r.k,r]));
[...T.MIRROR.map(p=>({p,table:'MIRROR'})),
 ...T.PATHS.filter(p=>!T.MIRROR.some(m=>m.up===p.up&&m.upd===p.upd)).map(p=>({p,table:'PATHS'})),
 ...T.HOME_POLES.map(p=>({p,table:'HOME_POLES'}))].forEach(({p,table})=>{
 const r=REC[p.k]; if(!r)throw Error('No recipe for pole '+p.k);
 const codex=table==='MIRROR', hasLine=!!p.upd, seat=codex?p.seat:table==='HOME_POLES'?p.home:null;
 const ms=seat?null:masterOf(p.k), coord=ms?` Its teacher, ${ms.nm}, stands at ${ms.ax}, ${ms.of}, on the codex's Sat, Chit and Ananda coordinate system (MASTERS), and that coordinate is the join the registry reads. It is not a seat and gives no place in the body.`:'';
 const ev=[evidence('TEACHER_RECIPES',p.k,'release.0',r.release[0]),evidence('TEACHER_RECIPES',p.k,'release.1',r.release[1]),evidence('TEACHER_RECIPES',p.k,'install.0',r.install[0])];
 if(hasLine)ev.push(evidence('TEACHER_RECIPES',p.k,'line',r.line),evidence(table,p.k,'dnd',p.dnd));
 push('compass-poles.json',{id:'pole:'+p.k,nm:p.up+' / '+p.dn,table:hasLine?table:'TEACHER_RECIPES',srcKey:p.k,field:hasLine?'upd':'line',phrase:hasLine?p.upd:r.line,
  extra:codex?`It is one of the eight mirror pairs, the codex's own, read at the ${p.seat}; the manuscript's row for ${p.k} is cited in provenance.`
   :table==='PATHS'?`The engine marks this pole from:'${p.from}', not codex, and names ${p.src} as the text its inversion, ${p.dn}, is read from.`
   :`The engine marks this pole from:'${p.from}' and names ${p.src} as the text it is read from. The codex gives it no line at either end, so the quoted wording is the recipe's line, which is a draft.`,
  opposite:hasLine?`The engine's own inverted pole is ${p.dn}: "${p.dnd}"`:`The engine's own inverted pole is ${p.dn}, and the recipe's first behaviour to release is "${r.release[0]}".`,
  sourceContent:{behavior:`The engine's recipe for this pole, marked draft, names the behaviour to release as "${r.release[0]}" and "${r.release[1]}". These are the product's drafted signs, not observations of a person.`,
   practice:hasLine?`The recipe's line is "${r.line}", and its first behaviour to install is "${r.install[0]}". Try it once, with consent, and check what actually followed.`
    :`The recipe's first behaviour to install is "${r.install[0]}". Try it once, with consent, and check what actually followed.`},
  gift:hasLine?p.upd:p.up, shadow:hasLine?p.dnd:p.dn,
  relation:codex?`MIRROR seats this pole at the ${p.seat}, where the product already measures the quality ${p.q}.`
   :table==='PATHS'?`PATHS carries this pole on no seat and no mirror axis (compassOffAxis, compass.js), and MASTER_POLE ties it to its teacher by the key ${p.k}.${coord}`
   :`HOME_POLES gives it ${seat?'the home seat '+seat:'no seat'}; a home seat gives no position on an axis (the HOME_POLES header, compass.js).${coord}`,
  bookSpecific:codex?bk(MIRROR_BOOK,p.k):null, askExtra:p.ask?[p.ask]:[], supplementalEvidence:ev,
  provExtra:[...(codex?[]:[{source:`${p.src}, the text atuned_src/engine/data/compass.js ${table} ${p.k} cites for this pole (from:'${p.from}', a team reading checked against the text, not codex)`,class:'editorial-hypothesis'}]),
   {source:`atuned_src/engine/data/teachers_recipes.js#TEACHER_RECIPES:${p.k} (draft:${r.draft}, the owner's flag to clear)`,class:'editorial-hypothesis'},
   ...(ms&&MASTER_BOOK[ms.nm]?[bookLine(7380,'Every ascended master held a specific position on the Sat/Chit/Ananda coordinate system.'),bookLine(...MASTER_BOOK[ms.nm])]:[])]});
});
// THE NINE CIRCLES. A circle has no counterpart of its own anywhere. Four
// are governed by a word that is a mirror pair's inverted pole (MIRROR dn),
// and for those the pair's coherent pole is quoted as a two step reading of
// engine data, said to be one. The other five get no opposite at all.
for(const c of T.CIRCLES){
 const m=T.MIRROR.find(x=>x.dn===c.by);
 push('circles.json',{id:'circle:'+c.c,nm:c.nm,table:'CIRCLES',srcKey:c.nm,field:'p',phrase:c.p,
  extra:`The engine numbers it circle ${c.c} of nine, governed by ${c.by}${c.sin?', with the sin '+c.sin:''}, and places it at "${c.at}", which is product data and not an anatomical finding. Its own recognition line, in the person's voice, is "${c.see}"`,
  ...(m?{opposite:`Read through its governor: ${c.by} is the inverted pole of the mirror pair ${m.k}, whose coherent pole is ${m.up}, "${m.upd}" This is a two step reading of engine data, not a counterpart the book names for the circle.`,
   supplementalEvidence:[evidence('CIRCLES',c.nm,'see',c.see),evidence('MIRROR',m.k,'upd',m.upd)]}
   :{noOpposite:true,supplementalEvidence:[evidence('CIRCLES',c.nm,'see',c.see)]}),
  relation:`CIRCLES row ${c.c} names its governor ${c.by} and its seat text "${c.at}". circleAt (compass.js) reads a person under CQ 41 into one of the nine; the record adds no edge.`,
  bookSpecific:bk(CIRCLE_BOOK,c.c)});
}
// THE FIVE GOVERNOR CORNERS. The owner's two axes, organised or chaotic and
// benign or malignant (the GOVERN header). A stacked corner's counterpart is
// the stacked corner with the same org and the other mal, which is the
// contrast each d line draws itself ("The same harm", "The same
// conditioning", "the one mistaken for a demon"). The Angel's is the
// inverted pole of its own mirror axis, which is what its d line says it is.
for(const g of T.GOVERN){
 const o=g.stack?T.GOVERN.find(x=>x.stack&&x.org===g.org&&x.mal!==g.mal):null;
 push('governors.json',{id:'gov:'+g.nm,nm:g.nm,table:'GOVERN',srcKey:g.nm,field:'d',phrase:g.d,
  extra:`On the owner's two axes the engine sets it organised ${g.org}, malignant ${g.mal}, stacked ${g.stack}. The model is the owner's, recorded in the GOVERN header in compass.js, and the manuscript does not carry it.`,
  opposite:o?`On the same two axes, the corner with the same organisation and the other intent is ${o.nm}: "${o.d}"`:`The engine says this corner is the coherent pole of a mirror axis rather than a fifth kind of thing, so its counterpart is that axis's inverted pole, read per axis in MIRROR, not a corner.`,
  supplementalEvidence:o?[evidence('GOVERN',o.nm,'d',o.d)]:[],
  relation:`GOVERN keys the corner by its name and carries the flags org ${g.org}, mal ${g.mal}, stack ${g.stack}. The record adds no edge and reads no person.`});
}
// THE FOUR BLUEPRINT INVERSIONS. Matched to the manuscript's own list at
// L2572 by the description the engine's d line repeats. The book names the
// coherent opposite of the whole blueprint, "Source itself" (L2573), and the
// archetype each of the first two inverts; Set and Lucifer it names by role.
const BP_OPP={'Extractive Control':'the manuscript says the King archetype inverted','Manipulation':'the manuscript says the Creator/Lover archetype inverted',
 'Engineered Chaos':'the manuscript calls it the internal betrayer, working from inside a coherent system','Shadow':'the manuscript calls it pride as separation from Source, using the vocabulary of coherence'};
for(const b of T.BLUEPRINT){
 push('blueprint-inversions.json',{id:'bp:'+b.nm,nm:b.nm,table:'BLUEPRINT',srcKey:b.nm,field:'d',phrase:b.d,
  extra:`It is one of the four behavioural modes the manuscript calls the Decoherent Blueprint, the DQ terminus. The manuscript names the mode by a figure, cited in provenance, and the engine prints only the behaviour word.`,
  opposite:`The manuscript gives the whole blueprint one coherent opposite: "Their coherent opposite is not another archetype. It is Source itself." For this mode in particular, ${BP_OPP[b.nm]}.`,
  // 12 December: keyed by BLUEPRINT_AT, the container's address in the book.
  relation:`BLUEPRINT keys the mode by its behaviour word. BLUEPRINT_AT (compass.js) keys all four modes at the ${T.BLUEPRINT_AT.seats.join(' and the ')}, the address the book gives the Adversary Archetype whose named modes they are, and that is the join the registry reads. It is the container's address read onto its modes, not a seat the book gives this mode alone.`,
  bookSpecific:bk(BLUEPRINT_BOOK,b.nm),
  provExtra:[{source:`rebootos-sourcce/MOB-Manuscript index.html ${BOOK_SHA} L2573-L2573: "Their coherent opposite is not another archetype. It is Source itself."`,class:'source-originated'},
   bookLine(3558,'The Adversary Archetype sits at the Jungian layer (Solar Plexus / Third Eye dominant address) as a container.'),
   bookLine(3558,'Their behavioral sum corresponds to Malak, Baal, Set, and Lucifer as named modes.')]});
}
// THE SIX CASCADE STATES. Neither the engine nor the book names an opposite
// for any one of them, so none is written.
for(const c of T.CASCADE){
 push('cascade.json',{id:'cascade:'+c.nm,nm:c.nm,table:'CASCADE',srcKey:c.nm,field:'d',phrase:c.d,noOpposite:true,
  extra:`It is one of six named states between early decoherence and full fragmentation in the manuscript's Behavioral Cascade. Nothing in the product renders the cascade.`,
  // 12 December: keyed by CASCADE_AT, the downward spiral's side of Ananda.
  relation:`CASCADE keys the state by its name. CASCADE_AT (compass.js) keys all six on the ${T.CASCADE_AT.ax} axis, Ananda, ${T.CASCADE_AT.side} of its zero, where the book puts the downward spiral that produces them, in the table's order, which is the book's sequence. That coordinate is the join the registry reads. No address or seat in the body is mapped to any state.`,
  bookSpecific:bk(CASCADE_BOOK,c.nm),
  provExtra:[bookLine(2537,'The downward spiral is the negative dynamics south of zero.'),
   bookLine(5627,'The downward spiral produces recognizable behavioral configurations at each stage of compression.')]});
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
