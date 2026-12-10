import {createAudiobookPlayer} from './audiobook-player.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import './contract.js';
import {createReleaseService} from './service.mjs';
import {createInterchange,readInterchange} from './interchange.mjs';
import {createNarrationPlan,createAudiobookPlan,createAudiobookBatches} from './narration.mjs';
const C=globalThis.ATUNED;
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const contract=readFileSync(new URL('./contract.js',import.meta.url),'utf8');
const interchangeCode=readFileSync(new URL('./interchange.mjs',import.meta.url),'utf8');
const narrationCode=readFileSync(new URL('./narration.mjs',import.meta.url),'utf8');
const releaseRulebook=readFileSync(new URL('./RELEASE_RULEBOOK_V1.md',import.meta.url),'utf8');
const fixtures=JSON.parse(readFileSync(new URL('./benchmark.json',import.meta.url),'utf8'));
const passed=[];
function check(label,condition){assert.ok(condition,label);passed.push(label)}
const p={sections:C.LABELS.map((label,i)=>({label,statements:Array.from({length:50},(_,j)=>(i<2?'that I':'I know')+' synthetic proposition '+i+' case '+j)}))};
const story='I hesitate because I expect criticism.';
const a=Object.fromEntries(C.fields.map(k=>[k,'']));Object.assign(a,{title:'Anticipating criticism',coreStory:'Reported hesitation',centralBelief:'I may be criticized.',status:'review',evidence:['I hesitate']});
check('contract synchronization',[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1].trim()===contract.trim());
for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(match[1]);
check('inline script parse',true);
check('50 unique synthetic benchmark cases',fixtures.cases.length===50&&new Set(fixtures.cases.map(x=>x.id)).size===50&&new Set(fixtures.cases.map(x=>x.story)).size===50);
check('support cases present',fixtures.cases.filter(x=>x.expectedStatus==='support').length===5);
check('200 statements',C.validate(p)===p);
assert.throws(()=>C.validate({sections:[]}));check('incomplete card rejected',true);
assert.throws(()=>C.review({...a,evidence:['invented event']},story));check('invented evidence rejected',true);
const modified=C.replacePair(p,0,0,'that I hesitate to speak.','I know I can choose when to speak.');
check('pair replacement',modified.sections[0].statements[0]==='that I hesitate to speak.'&&modified.sections[2].statements[0]==='I know I can choose when to speak.');
check('immutable edit',modified.sections[0].statements[0]!==p.sections[0].statements[0]);
assert.throws(()=>C.replacePair(p,0,50,'bad','bad'));check('pair bounds',true);
assert.throws(()=>C.replacePair(p,0,0,p.sections[0].statements[1],'I know a replacement truth.'));check('duplicate rejected',true);
const duplicate=JSON.parse(JSON.stringify(p));duplicate.sections[0].statements[0]='that I feel afraid whenever my manager asks for a progress report.';duplicate.sections[0].statements[1]='that I feel afraid whenever my manager asks for the progress report.';
check('near duplicate flagged',C.audit(duplicate).findings.some(x=>x.section===0&&x.indices.join(',')==='1,2'));
check('no semantic pass claim',C.audit(p).semanticStatus==='human-review-required');
let clock=0,id=0,calls=0,mode='review';const run=createReleaseService(C,async(_p,_i,_s,name)=>{calls++;if(mode==='failure')throw Error('secret');return name==='impression'?{...a,status:mode}:p},{makeId:()=>String(++id),now:()=>clock,ttlMs:1000});
check('unknown route',(await run('/no',{})).status===404);
check('invalid story',(await run('/api/analyze',{story:'a'})).status===400);
check('fabricated confirmation refused',(await run('/api/generate',{story,analysis:a,confirmed:true})).status===409);
check('no premature provider calls',calls===0);
const review=(await run('/api/analyze',{story})).body;
check('issued receipt',review.reviewId==='1');
check('missing confirmation refused',(await run('/api/generate',{story,analysis:review})).status===422);
check('confirmed edit allowed',(await run('/api/generate',{story,analysis:{...review,title:'Revised title'},confirmed:true})).status===200);
check('changed story refused',(await run('/api/generate',{story:story+' More context.',analysis:review,confirmed:true})).status===409);
check('changed evidence refused',(await run('/api/generate',{story,analysis:{...review,evidence:['criticism']},confirmed:true})).status===422);
check('changed body refused',(await run('/api/generate',{story,analysis:{...review,body:'invented'},confirmed:true})).status===422);
mode='support';const held=(await run('/api/analyze',{story})).body;
check('support gate cannot be bypassed',(await run('/api/generate',{story,analysis:{...held,status:'review'},confirmed:true})).status===409);

// Support-only paths must not invent an unnecessary limiting belief.
const supportWithoutBelief={...a,status:'support',centralBelief:'',evidence:[]};
check('support allows empty limiting belief',C.review(supportWithoutBelief,story)===supportWithoutBelief);
assert.throws(()=>C.review({...supportWithoutBelief,status:'review'},story));
check('review still requires a stated tentative belief',true);
const supportProvider=createReleaseService(C,async()=>supportWithoutBelief,{makeId:()=>String(++id)});
const emptyBeliefSupport=await supportProvider('/api/analyze',{story});
check('support-only model response is displayable',emptyBeliefSupport.status===200&&emptyBeliefSupport.body.status==='support'&&emptyBeliefSupport.body.centralBelief==='');
check('support-only response cannot request practice generation',(await supportProvider('/api/generate',{story,analysis:emptyBeliefSupport.body,confirmed:true})).status===422);

mode='failure';const fail=await run('/api/analyze',{story});check('provider failure sanitized',fail.status===422&&!JSON.stringify(fail).includes('secret'));
mode='review';check('provider recovers',(await run('/api/analyze',{story})).status===200);
clock=2000;check('expired receipt refused',(await run('/api/generate',{story,analysis:review,confirmed:true})).status===409);
let resolve;const delayed=createReleaseService(C,()=>new Promise(r=>{resolve=r}),{makeId:()=>String(++id)});const first=delayed('/api/analyze',{story});check('concurrent call rejected',(await delayed('/api/analyze',{story})).status===429);resolve(a);check('first completes',(await first).status===200);

const addresses=Array.from({length:50},(_,i)=>C.phaseAt(i+1));
check('phase addresses cover 50 lines',addresses.every((x,i)=>i+1>=x.from&&i+1<=x.to)&&new Set(addresses).size===6);
check('line 50 is a distinct synthesis and repair',C.phaseAt(50).release==='Core synthesis'&&C.phaseAt(50).reframe==='Core repair');
assert.throws(()=>C.phaseAt(0));check('invalid phase address rejected',true);
const pair=C.pairAt(p,1,49);check('right channel pair at 50',pair.release===p.sections[1].statements[49]&&pair.reframe===p.sections[3].statements[49]);
const scores=Object.fromEntries(C.reviewDimensions.map(k=>[k,2]));
check('review gate does not claim automatic approval',C.assessReview(scores).decision==='candidate-for-human-approval'&&C.assessReview(scores).humanApprovalRequired);
for(const k of ['storyFidelity','agencyAndBoundaries','factualSafety'])check('critical gate: '+k,C.assessReview({...scores,[k]:1}).decision==='revise');
check('minor deficiency allowed for human review',C.assessReview({...scores,languageQuality:1}).decision==='candidate-for-human-approval');
check('multiple deficiencies require revision',C.assessReview({...scores,languageQuality:1,distinctMeaning:1}).decision==='revise');
assert.throws(()=>C.assessReview({}));check('incomplete assessment rejected',true);
// Exercise actual editor handlers with injected DOM stubs, not a browser/layout test.
const ui=html.slice(html.indexOf('let repairController=null;'),html.indexOf('function exportHTML()'));
const nodes=new Map();
function el(id){if(!nodes.has(id))nodes.set(id,{value:'',textContent:'',disabled:false,open:false,handlers:{},addEventListener(k,f){this.handlers[k]=f},showModal(){this.open=true},close(){this.open=false}});return nodes.get(id)}
const pendingRepairs=[];
const mockRepairPost=(url,data,signal)=>new Promise((resolve,reject)=>pendingRepairs.push({url,data,signal,resolve,reject}));
class MockAbortController{constructor(){this.signal={aborted:false}}abort(){this.signal.aborted=true}}
const harness=new Function('C','$','p','story','post','AbortController',
'let practice=p,artifact={source:"synthetic",revision:1},previousEdit=null,pairAddress=null,epoch=0,live=true,analysis={reviewId:"mock-receipt"};\nfunction render(next,source,editing){practice=next;artifact={source,revision:artifact.revision+1};}\n'+ui+'\nreturn {practice:()=>practice,artifact:()=>artifact};')(C,el,p,story,mockRepairPost,MockAbortController);
const click=id=>el(id).handlers.click({});const change=id=>el(id).handlers.change({});const save=()=>el('pair-form').handlers.submit({preventDefault(){}});
el('pair-side').value='1';el('pair-number').value='50';click('edit-pair');
check('editor opens and reads the addressed pair',el('pair-editor').open&&el('pair-release').value===p.sections[1].statements[49]);
check('editor shows final phase',el('pair-phase').textContent==='Core synthesis / Core repair');
el('pair-release').value='that I withdraw from conversation when I anticipate criticism.';el('pair-reframe').value='I know I can decide how to respond to criticism without abandoning my voice.';save();
check('editor saves exactly the addressed pair',harness.practice().sections[1].statements[49]===el('pair-release').value&&harness.practice().sections[3].statements[49]===el('pair-reframe').value&&harness.practice().sections[0].statements[0]===p.sections[0].statements[0]);
let saved=harness.practice();el('pair-release').value='bad';save();check('invalid edit leaves original card intact',harness.practice()===saved);
click('pair-undo');check('undo restores prior pair',JSON.stringify(harness.practice())===JSON.stringify(p)&&el('pair-undo').disabled);
el('pair-number').value='51';change('pair-number');save();check('invalid address cannot modify card',JSON.stringify(harness.practice())===JSON.stringify(p));
el('pair-number').value='1';change('pair-number');el('pair-number').value='2';el('pair-release').value='that I have another synthetic thought.';save();check('stale selection cannot modify another pair',JSON.stringify(harness.practice())===JSON.stringify(p));
click('pair-close');check('editor closes',!el('pair-editor').open);
check('undo button does not submit edit form',html.includes('<button type="button" id="pair-undo"'));



// Deferred mock-response tests exercise editor state, not a real browser.
el('provider-consent').checked=true; // Synthetic fixture explicitly opts into mocked suggestion requests.
el('pair-side').value='1';el('pair-number').value='50';click('edit-pair');
const beforeSuggestion=harness.practice();
const firstRepair=click('pair-suggest');
check('repair request disables suggestion control',pendingRepairs.length===1&&el('pair-suggest').disabled&&!pendingRepairs[0].signal.aborted);
click('pair-close');
check('close aborts and reenables repair',pendingRepairs[0].signal.aborted&&!el('pair-suggest').disabled&&!el('pair-editor').open);
click('edit-pair');
const secondRepair=click('pair-suggest');
check('reopened editor can request repair',pendingRepairs.length===2&&el('pair-suggest').disabled&&!pendingRepairs[1].signal.aborted);
pendingRepairs[0].resolve({side:1,index:49,release:'that I accept a stale result.',reframe:'I know stale results should be ignored.'});
await firstRepair;
check('late closed response cannot unlock or replace newer request',el('pair-suggest').disabled&&el('pair-release').value===p.sections[1].statements[49]&&el('pair-reframe').value===p.sections[3].statements[49]);
const proposedRelease='that I delay speaking when criticism feels possible.';
const proposedReframe='I know I can choose how to respond when criticism is possible.';
pendingRepairs[1].resolve({side:1,index:49,release:proposedRelease,reframe:proposedReframe});
await secondRepair;
check('proposal is not automatically committed',!el('pair-suggest').disabled&&el('pair-release').value===proposedRelease&&el('pair-reframe').value===proposedReframe&&harness.practice()===beforeSuggestion);
check('proposal visibly asks for manual acceptance',el('pair-status').textContent.includes('select Save pair'));
save();
check('manual save commits only selected pair',harness.practice().sections[1].statements[49]===proposedRelease&&harness.practice().sections[3].statements[49]===proposedReframe&&harness.practice().sections[0].statements[0]===p.sections[0].statements[0]);
const thirdRepair=click('pair-suggest');
el('pair-number').value='49';change('pair-number');
check('changing pair cancels request',pendingRepairs[2].signal.aborted&&!el('pair-suggest').disabled&&el('pair-release').value===p.sections[1].statements[48]);
pendingRepairs[2].resolve({side:1,index:49,release:'that I overwrite the wrong pair.',reframe:'I know this should not happen.'});
await thirdRepair;
check('late response cannot overwrite new pair',el('pair-release').value===p.sections[1].statements[48]&&!el('pair-suggest').disabled);
const fourthRepair=click('pair-suggest');
el('pair-editor').handlers.cancel({});
check('Escape cancels request',pendingRepairs[3].signal.aborted&&!el('pair-suggest').disabled);
pendingRepairs[3].resolve({side:1,index:48,release:'that I accept a canceled result.',reframe:'I know this must be ignored.'});
await fourthRepair;
check('canceled Escape response ignored',el('pair-release').value===p.sections[1].statements[48]&&el('pair-reframe').value===p.sections[3].statements[48]);
const fifthRepair=click('pair-suggest');
el('pair-release').value='that I manually correct this release.';
el('pair-release').handlers.input({});
check('typing release cancels pending suggestion',pendingRepairs[4].signal.aborted&&!el('pair-suggest').disabled);
pendingRepairs[4].resolve({side:1,index:48,release:'that I use stale generated text.',reframe:'I know stale results should not apply.'});
await fifthRepair;
check('late response preserves manually typed release',el('pair-release').value==='that I manually correct this release.');
const sixthRepair=click('pair-suggest');
el('pair-reframe').value='I know I can choose a grounded response.';
el('pair-reframe').handlers.input({});
check('typing reframe cancels pending suggestion',pendingRepairs[5].signal.aborted&&!el('pair-suggest').disabled);
pendingRepairs[5].resolve({side:1,index:48,release:'that I use stale generated text.',reframe:'I know stale results should not apply.'});
await sixthRepair;
check('late response preserves manually typed reframe',el('pair-reframe').value==='I know I can choose a grounded response.');


const doc={schema:'tula.release-pattern',version:'1.0',input:story,title:a.title,coreStory:a.coreStory,centralLimitingBelief:a.centralBelief,releasePrompt:C.STEM,createdAt:'2026-12-08T00:00:00Z',analysis:{...a,reviewId:'private-receipt'},sections:p.sections};
let raw=null,writes=0,failWrite=false,localId=0;
const store={getItem:()=>raw,setItem:(key,value)=>{assert.ok(key===C.libraryKey);if(failWrite)throw Error('quota');raw=value;writes++}};
const lib=C.createLibrary(store,{makeId:()=>String(++localId),now:()=>doc.createdAt});
check('library read does not write',lib.list().length===0&&writes===0);
let entry=lib.save(doc,[1,2,3,4]);check('library saves four progress counts',lib.list()[0].progress.join(',')==='1,2,3,4');
check('library excludes review receipt',!raw.includes('private-receipt'));
check('library preserves all 200 ordered statements',JSON.stringify(lib.list()[0].artifact.sections)===JSON.stringify(p.sections));
assert.throws(()=>lib.save(doc,[51,0,0,0]));check('out of range progress refused',writes===1);
for(const invalid of [[0,0,0],[-1,0,0,0],[1.5,0,0,0],['1',0,0,0]])assert.throws(()=>C.validateProgress(invalid));check('invalid progress types refused',true);
assert.throws(()=>lib.save({...doc,version:'2'},[0,0,0,0]));check('unsupported library document refused',true);
assert.throws(()=>lib.save({...doc,analysis:{...a,status:'support'}},[0,0,0,0]));check('support document refused',true);
assert.throws(()=>C.portableArtifact({...doc,title:'Different title'}));check('inconsistent document refused',true);
let beforeWrite=raw;failWrite=true;assert.throws(()=>lib.save(doc,[5,0,0,0],entry.id,entry.revision));check('storage failure leaves previous snapshot intact',raw===beforeWrite);failWrite=false;
lib.save(doc,[5,0,0,0],entry.id,entry.revision);check('updating retains record ID',lib.list().length===1&&lib.list()[0].id===entry.id&&lib.list()[0].progress[0]===5);
let copy=lib.save(doc,[0,0,0,0]);check('save copy has distinct ID',lib.list().length===2&&copy.id!==entry.id);
lib.remove(entry.id,lib.list().find(r=>r.id===entry.id).revision);check('delete retains other records',lib.list().length===1&&lib.list()[0].id===copy.id);
assert.throws(()=>lib.save(doc,[0,0,0,0],entry.id,2));check('deleted record cannot be silently recreated',true);
check('record receives revision one on save',lib.list()[0].revision===1);
const seenCopy=lib.list()[0],savedAtRevision=seenCopy.revision;
const updatedCopy=lib.save(doc,[1,0,0,0],seenCopy.id,savedAtRevision);
check('version increments on explicit update',updatedCopy.revision===2&&lib.list()[0].revision===2);
const beforeMissingVersion=raw;
assert.throws(()=>lib.save(doc,[2,0,0,0],seenCopy.id));
check('update without revision is refused without write',raw===beforeMissingVersion);
assert.throws(()=>lib.remove(seenCopy.id));
check('delete without revision is refused without write',raw===beforeMissingVersion);

const snapshotBeforeConflict=raw;
assert.throws(()=>lib.save(doc,[2,0,0,0],seenCopy.id,savedAtRevision));
check('stale version refuses overwrite',raw===snapshotBeforeConflict&&lib.list()[0].progress[0]===1);
assert.throws(()=>lib.remove(seenCopy.id,savedAtRevision));
check('stale version refuses delete',raw===snapshotBeforeConflict&&lib.list().length===1);
const legacyLibrary=JSON.parse(raw);delete legacyLibrary.records[0].revision;raw=JSON.stringify(legacyLibrary);
check('legacy saved library remains readable',lib.list()[0].revision===1);
const legacyNext=lib.save(doc,[3,0,0,0],seenCopy.id,1);
check('legacy library migrates on explicit save only',legacyNext.revision===2&&lib.list()[0].progress[0]===3);
raw='broken-json';assert.throws(()=>lib.save(doc,[0,0,0,0]));check('corrupt library not silently overwritten',raw==='broken-json');
raw=null;for(let i=0;i<20;i++)lib.save(doc,[0,0,0,0]);assert.throws(()=>lib.save(doc,[0,0,0,0]));check('record limit enforced',lib.list().length===20);
check('explicit save and resume interface present',html.includes('id="save-practice"')&&html.includes('id="library-open"')&&html.includes('function openRecord('));
check('saved JSON import is bounded and validated',html.includes('file.size>500000')&&html.includes('const contents=await file.text()')&&html.includes('C.portableArtifact(JSON.parse(contents))')&&html.includes('version!==libraryImportVersion||run!==epoch'));
check('practice progress is not inferred from scrolling',!html.slice(html.indexOf('function updateReadingState()')).includes('library().save'));


// Exercise actual progress/save/resume UI handlers with a DOM and storage double.
const libraryUI=html.slice(html.indexOf('function library(){'),html.indexOf('function pairMessage('));
const uiNodes=new Map();let resumeTarget=-1,uiRaw=null,uiWrites=0;
function makeNode(){return {value:'',textContent:'',hidden:false,open:false,children:[],handlers:{},append(el){this.children.push(el)},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(k,f){(this.handlers[k]??=[]).push(f)},showModal(){this.open=true},close(){this.open=false}}}
const getNode=id=>{if(!uiNodes.has(id))uiNodes.set(id,makeNode());return uiNodes.get(id)};
const chapterNodes=Array.from({length:4},()=>{const count=makeNode(),fill=makeNode(),node=makeNode();fill.style={width:''};node.querySelector=s=>s==='.chapter-count'?count:s==='.chapter-fill'?fill:null;node.count=count;node.fill=fill;node.attributes={};node.setAttribute=(k,v)=>{node.attributes[k]=v};return node});
const dom={createElement:()=>makeNode(),querySelectorAll:s=>s==='.chapter-link'?chapterNodes:[]};
const win={localStorage:{getItem:()=>uiRaw,setItem:(k,v)=>{uiRaw=v;uiWrites++}},crypto:{randomUUID:()=>'saved-id'},listeners:{},addEventListener(k,f){this.listeners[k]=f}};
const channel=getNode('channel-0');channel.querySelectorAll=()=>Array.from({length:50},(_,i)=>({setAttribute(){},focus(){},scrollIntoView(){resumeTarget=i}}));
const progressHarness=new Function('C','$','document','window','matchMedia','doc',
'let artifact=doc,progress=C.emptyProgress(),savedId=null,savedRevision=null,epoch=0;\nfunction element(parent,tag,text,cls){let el=document.createElement(tag);el.textContent=text;parent.append(el);return el}\n'+libraryUI+'\nreturn {syncProgress,saveCurrent,progress:()=>progress,savedId:()=>savedId};')(C,getNode,dom,win,()=>({matches:true}),doc);
progressHarness.syncProgress();check('initial progress UI does not write',uiWrites===0&&getNode('progress-total').textContent==='0 / 200');
const row=getNode('progress-controls').children[0],input=row.children[0].children[0],resume=row.children[1];
input.value='12';for(const f of input.handlers.change)f();
check('manual progress increments without saving',progressHarness.progress()[0]===12&&getNode('progress-total').textContent==='12 / 200'&&uiWrites===0);
for(const f of resume.handlers.click)f();check('resume jumps to next unread statement',resumeTarget===12);
input.value='51';for(const f of input.handlers.change)f();check('invalid UI progress restores previous count',input.value===12&&progressHarness.progress()[0]===12);
progressHarness.saveCurrent();check('explicit save writes the selected progress',uiWrites===1&&progressHarness.savedId()==='saved-id'&&JSON.parse(uiRaw).records[0].progress[0]===12);
check('pre-save disclosure visible in result',html.includes('Saving keeps this story and practice in this browser, unencrypted.'));
check('local UI remembers last saved revision',JSON.parse(uiRaw).records[0].revision===1);
const otherTab=JSON.parse(uiRaw);otherTab.records[0].revision=2;uiRaw=JSON.stringify(otherTab);
win.listeners.storage({key:C.libraryKey});
check('cross-tab notification is read-only',getNode('save-status').textContent.includes('changed in another tab')&&uiWrites===1);
progressHarness.saveCurrent();
check('stale UI save cannot overwrite other tab',uiWrites===1&&JSON.parse(uiRaw).records[0].revision===2&&getNode('save-status').textContent.includes('Not saved:'));



let repairCalls=0,repairInput,repairMode='valid';
const repairService=createReleaseService(C,async(_prompt,input,_schema,name)=>{if(name==='impression')return a;repairCalls++;repairInput=input;return repairMode==='invalid'?{release:'bad',reframe:'bad'}:{release:'that I hesitate when I expect criticism.',reframe:'I know I can choose how to respond.'}},{makeId:()=> 'repair-receipt'});
const repairReview=(await repairService('/api/analyze',{story})).body;
const req={story,analysis:repairReview,confirmed:true,requestRepair:true,practice:p,side:1,index:49};
check('repair requires receipt',(await repairService('/api/repair',{...req,analysis:a})).status===409);
check('repair requires explicit request',(await repairService('/api/repair',{...req,requestRepair:false})).status===422);
check('repair rejects invalid address',(await repairService('/api/repair',{...req,index:50})).status===422&&repairCalls===0);
const suggestion=await repairService('/api/repair',req);
check('repair returns addressed pair only',suggestion.status===200&&suggestion.body.side===1&&suggestion.body.index===49&&Object.keys(suggestion.body).length===4);
check('repair minimizes provider payload',!repairInput.analysis.reviewId&&!repairInput.practice&&repairInput.neighbors.length===1&&repairInput.pair.phase.release==='Core synthesis');
const repaired=C.replacePair(p,1,49,suggestion.body.release,suggestion.body.reframe);
check('repair preserves other 198 statements',p.sections.flatMap(s=>s.statements).filter((x,i)=>x===repaired.sections.flatMap(s=>s.statements)[i]).length===198);
repairMode='invalid';check('invalid provider suggestion rejected',(await repairService('/api/repair',req)).status===422);
check('repair rejects changed story',(await repairService('/api/repair',{...req,story:story+' changed'})).status===409);
check('suggestion requires manual acceptance',html.includes('Suggestion only. Review both statements and select Save pair to accept.'));


// Round 07 design-direction regressions (DOM doubles and CSS contract).
const designCSS=html.slice(html.indexOf('<style id="release-design-refinements">'),html.indexOf('</style>',html.indexOf('<style id="release-design-refinements">')));
check('chapter keyboard focus visible',designCSS.includes('.chapter-link:focus-visible{')&&designCSS.includes('outline:2px solid var(--signal)'));
check('interactive navigation 44px targets',designCSS.includes('.chapter-link,.tool-actions .text-button{min-height:44px}'));
check('mobile toolbar non-sticky',designCSS.includes('@media(max-width:560px){.reading-tools{position:static}'));
check('mobile toolbar evenly spaced',designCSS.includes('@media(max-width:850px){.tool-actions{justify-content:center;gap:8px}'));
check('signal waveform one-shot motion',designCSS.includes('animation:harmonic-draw .85s')&&designCSS.includes('forwards')&&!designCSS.includes('infinite'));
check('signal waveform reduced-motion fallback',designCSS.includes('@media(prefers-reduced-motion:reduce)')&&designCSS.includes('.harmonic path{animation:none;stroke-dasharray:none;stroke-dashoffset:0}'));
const themeNodes=new Map();
function themeEl(id){if(!themeNodes.has(id))themeNodes.set(id,{attributes:{},handlers:{},setAttribute(k,v){this.attributes[k]=v},addEventListener(k,f){this.handlers[k]=f}});return themeNodes.get(id)}
const themeDoc={documentElement:{dataset:{}}};
const themeHandlerCode=html.slice(html.indexOf('function syncThemeToggle()'),html.indexOf('function updateReadingState()'));
new Function('$','document',themeHandlerCode)(themeEl,themeDoc);
check('theme accessibility defaults to dark',themeEl('theme').attributes['aria-label']==='Light theme'&&themeEl('theme').attributes['aria-pressed']==='false');
themeEl('theme').handlers.click();
check('theme accessibility reflects light selection',themeDoc.documentElement.dataset.theme==='light'&&themeEl('theme').attributes['aria-pressed']==='true');
themeEl('theme').handlers.click();
check('theme accessibility reflects dark reselection',themeDoc.documentElement.dataset.theme==='dark'&&themeEl('theme').attributes['aria-pressed']==='false');


// Stage entry must position the viewport and the keyboard/screen-reader cursor.
const stageFocusSource=html.slice(html.indexOf('function focus(id)'),html.indexOf('async function post('));
let focusScroll=null,headingFocused=0,focusReduced=true;
const focusHeading={tabIndex:0,focus(options){assert.ok(options.preventScroll);headingFocused++}};
const focusRoot={querySelector(name){assert.ok(name==='h2');return focusHeading},scrollIntoView(options){focusScroll=options}};
const stageFocus=new Function('$','matchMedia',stageFocusSource+'\nreturn focus;')(()=>focusRoot,()=>({matches:focusReduced}));
stageFocus('review');
check('stage handoff moves keyboard focus to heading',focusHeading.tabIndex===-1&&headingFocused===1);
check('stage handoff honors reduced motion',focusScroll.behavior==='auto'&&focusScroll.block==='start');
focusReduced=false;stageFocus('result');
check('stage handoff uses normal smooth navigation',focusScroll.behavior==='smooth'&&headingFocused===2);


const compassCSS=html.slice(html.indexOf('<style id="release-design-refinements">'),html.indexOf('</style>',html.indexOf('<style id="release-design-refinements">')));
check('four chapter navigation links',(html.match(/class="chapter-link" href="#channel-/g)||[]).length===4);
check('four mobile compass segments',(html.match(/<span class="compass-bar(?: is-active)?"/g)||[]).length===4);
check('mobile-only and print-hidden compass',compassCSS.includes('.reading-compass{display:none}')&&compassCSS.includes('.reading-compass{position:fixed;')&&compassCSS.includes('@media print{.reading-compass{display:none!important}}'));
check('unmarked channels retain zero',chapterNodes[1].count.textContent==='0/50'&&chapterNodes[1].fill.style.width==='0%');
check('manual count remains internal while owner-approved chapter label stays uncluttered',chapterNodes[0].count.textContent==='12/50'&&chapterNodes[0].fill.style.width==='24%'&&chapterNodes[0].attributes['aria-label']==='Release left'&&html.includes('<section class="panel practice-progress" aria-labelledby="progress-title" hidden inert>'));
const top=[120,900,1700,2500];
function cssClasses(){const state=new Set();return {add:k=>state.add(k),remove:k=>state.delete(k),toggle:(k,on)=>on?state.add(k):state.delete(k),contains:k=>state.has(k)}}
const sections=Array.from({length:4},(_,i)=>{const section={getBoundingClientRect:()=>({top:top[i]}),querySelectorAll:()=>section.lines};section.lines=Array.from({length:50},(_,j)=>({classList:cssClasses(),attrs:{},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},getBoundingClientRect(){return {top:top[i]+120+j*20}}}));return section});
const compass=Array.from({length:4},()=>({classList:cssClasses()}));
for(const chapter of chapterNodes){chapter.attrs=chapter.attributes;chapter.removeAttribute=k=>delete chapter.attrs[k];chapter.classList=cssClasses()}
const readEls={result:{hidden:false,offsetTop:100,offsetHeight:3500},'reading-progress':{firstElementChild:{style:{}}},'reading-position':{textContent:''}};
let onScroll;const frames=[];const docRead={querySelectorAll:s=>s==='.channel'?sections:s==='.chapter-link'?chapterNodes:s==='.compass-bar'?compass:[]};
const sourceRead=html.slice(html.indexOf('let readingLine=null;'),html.indexOf('</script></body></html>'));
const reading=new Function('$','document','window','requestAnimationFrame','innerHeight','scrollY',sourceRead+'\nreturn {updateReadingState};')(id=>readEls[id],docRead,{addEventListener(k,f){if(k==='scroll')onScroll=f}},f=>{frames.push(f);return frames.length},800,0);
reading.updateReadingState();
check('first channel marked reading',chapterNodes[0].attrs['aria-current']==='location'&&compass[0].classList.contains('is-active')&&readEls['reading-position'].textContent.includes('Release left'));
const previous=sections[0].lines.find(l=>l.classList.contains('is-current'));
top[0]=-1600;top[1]=-520;top[2]=700;top[3]=1900;
onScroll();onScroll();onScroll();
check('scroll handled once per animation frame',frames.length===1);
frames.shift()();
check('second channel reading update',chapterNodes[1].attrs['aria-current']==='location'&&compass[1].classList.contains('is-active')&&readEls['reading-position'].textContent.includes('Release right'));
check('previous reading marker removed',!chapterNodes[0].attrs['aria-current']&&!previous.classList.contains('is-current'));
check('scroll never advances manually practiced counts',progressHarness.progress()[0]===12&&progressHarness.progress()[1]===0&&uiWrites===1);


// Portability: the complete 200-statement artifact must reopen from exported standalone HTML.
const exportSource=html.slice(html.indexOf('function exportHTML()'),html.indexOf('function download('));
// Export now uses editorialParts + displayStem/displayLine. Execute the real
// committed helpers rather than inventing a test-only formatter.
const editorialHelper=html.slice(html.indexOf('function editorialParts('),html.indexOf('function renderEditorial('));
const lineHelpers=html.slice(html.indexOf('function displayStem('),html.indexOf('function render('));
const exportFactory=new Function('artifact','esc','C',editorialHelper+'\n'+lineHelpers+'\n'+exportSource+'\nreturn exportHTML;');
const escLocal=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const portable=C.portableArtifact(doc);
const exportPractice=exportFactory(portable,escLocal,C);
const standalone=exportPractice();
const payloadMatch=standalone.match(/<script type="application\/json" id="tula-release-data">([\s\S]*?)<\/script>/);
check('portable HTML carries validated embedded JSON',!!payloadMatch);
const reopened=C.portableArtifact(JSON.parse(payloadMatch[1]));
check('exported JSON roundtrip preserves 200 statements',reopened.sections.flatMap(s=>s.statements).length===200&&JSON.stringify(reopened.sections)===JSON.stringify(portable.sections));
check('portable HTML has four readable practice sections',(standalone.match(/<section>/g)||[]).length===4&&(standalone.match(/<li>/g)||[]).length===200);
check('HTML and JSON preserve exact contract labels',reopened.sections.every((s,i)=>s.label===C.LABELS[i])&&standalone.includes('name="tula-artifact" content="release-pattern"'));
const hostile={...portable,title:'</script><script>alert(1)</script>',analysis:{...portable.analysis,title:'</script><script>alert(1)</script>'},coreStory:'<img src=x onerror=alert(1)>',};
hostile.analysis.coreStory=hostile.coreStory;
const hostileDoc=C.portableArtifact(hostile);
const hostileHtml=exportFactory(hostileDoc,escLocal,C)();
check('HTML export escapes markup-like text',!hostileHtml.includes('<script>alert(1)</script>')&&!hostileHtml.includes('<img src=x onerror=alert(1)>')&&hostileHtml.includes('&lt;script&gt;'));
const guarded=hostileHtml.match(/<script type="application\/json" id="tula-release-data">([\s\S]*?)<\/script>/);
check('embedded JSON cannot close its inert script block',!!guarded&&!guarded[1].includes('</script>')&&C.portableArtifact(JSON.parse(guarded[1])).title===hostileDoc.title);
check('portable HTML includes no external resource requests',!/<(?:script|link|img)[^>]+(?:src|href)="https?:/i.test(standalone));


// Consent-gated interchange: deliberately local, no automatic transmission.
assert.throws(()=>createInterchange(C,doc,[2,1,0,0]));
check('interchange consent required',true);
const envelope=createInterchange(C,doc,[2,1,0,0],{consent:true});
check('interchange version and manual-only scope',envelope.schema==='atuned.release-pattern.exchange'&&envelope.version===1&&envelope.transfer==='manual-only');
check('interchange excludes review receipt',!JSON.stringify(envelope).includes('private-receipt'));
const importEnvelope=readInterchange(C,JSON.stringify(envelope));
check('interchange validates all 200 statements',importEnvelope.artifact.sections.flatMap(s=>s.statements).length===200&&JSON.stringify(importEnvelope.artifact.sections)===JSON.stringify(portable.sections));
check('interchange retains manually marked progress',importEnvelope.progress.join(',')==='2,1,0,0');
assert.throws(()=>readInterchange(C,{...envelope,version:2}));check('unsupported exchange version rejected',true);
assert.throws(()=>readInterchange(C,{...envelope,progress:{manuallyMarked:[51,0,0,0]}}));check('invalid interchange progress rejected',true);
assert.throws(()=>readInterchange(C,'not-json'));check('bad interchange JSON rejected',true);
assert.throws(()=>readInterchange(C,'x'.repeat(500001)));check('oversize interchange JSON refused',true);
check('interchange has no transport/storage side effects',!/\b(fetch|XMLHttpRequest|localStorage|sendBeacon|WebSocket)\b/.test(interchangeCode));


// Motion cannot leave a transformed containing block around a viewport-fixed mobile compass.
check('result uses transform-free entry motion',designCSS.includes('.result:not([hidden]){animation:result-fade .2s ease-out both}')&&designCSS.includes('@keyframes result-fade{from{opacity:0}to{opacity:1}}'));
check('result motion has no transform in final keyframes',!designCSS.match(/@keyframes result-fade\{[^}]*transform/));
check('panel transition is short and settles without a transform',designCSS.includes('animation:panel-reveal .18s')&&designCSS.includes('to{opacity:1;transform:none}'));
check('reduced motion disables stage transitions',designCSS.includes('@media(prefers-reduced-motion:reduce){.result:not([hidden]),.panel:not([hidden]){animation:none}}'));


// Optional Marin is plan-only: not generated audio and never automatically spoken.
assert.throws(()=>createNarrationPlan(C,doc));check('narration requires explicit consent',true);
const narrated=createNarrationPlan(C,doc,{consent:true,channel:1,from:41,to:50});
check('Marin narration is mock only and never auto plays',narrated.voice==='Marin'&&narrated.status==='mock-only'&&narrated.autoplay===false&&narrated.requiresAuthenticatedProvider);
check('narration limits one channel to ten lines',narrated.channel===1&&narrated.from===41&&narrated.to===50&&narrated.lines.length===10);
check('release narration includes full prompt stem',narrated.lines[0].text.startsWith(C.STEM+' that I')&&narrated.lines[9].phase==='Core synthesis');
const legacyStem='I am releasing, believing, perceiving, thinking, behaving, acting, feeling…';
const importedOldDocument=C.portableArtifact({...doc,releasePrompt:legacyStem});
const oldNarration=createNarrationPlan(C,importedOldDocument,{consent:true,channel:0,from:1,to:1});
check('old imported invocation survives single-channel narration',oldNarration.lines[0].text===legacyStem+' '+doc.sections[0].statements[0]);
check('current invocation remains unchanged after old import',createNarrationPlan(C,doc,{consent:true,channel:0,from:1,to:1}).lines[0].text===doc.releasePrompt+' '+doc.sections[0].statements[0]);
const reframePlan=createNarrationPlan(C,doc,{consent:true,channel:2,from:1,to:3});
check('reframe narration preserves original wording',reframePlan.lines.length===3&&reframePlan.lines[0].text===doc.sections[2].statements[0]);
assert.throws(()=>createNarrationPlan(C,doc,{consent:true,channel:4}));check('narration rejects invalid channel',true);
assert.throws(()=>createNarrationPlan(C,doc,{consent:true,from:1,to:20}));check('narration bounds per batch',true);
assert.throws(()=>createNarrationPlan(C,doc,{consent:true,from:0,to:2}));check('narration rejects index zero',true);
check('narration has no audio or transport implementation',!/\b(fetch|XMLHttpRequest|localStorage|speechSynthesis|AudioContext|Audio)\b/.test(narrationCode));


// Rulebook and source drift guards: not a substitute for blinded semantic review.
check('v1 rulebook prioritizes safety and user control',releaseRulebook.includes('Safety and truthful boundaries')&&releaseRulebook.includes('User control and consent'));
check('v1 rulebook agrees with four canonical labels',C.LABELS.every(label=>releaseRulebook.includes(label)));
check('v1 rulebook specifies six phase addresses',['1–10','11–20','21–30','31–40','41–49','50'].every(x=>releaseRulebook.includes(x)));
check('source prohibits a fixed emotion ladder',C.generationPrompt.includes('Avoid imposing a fixed adjective ladder')&&C.generationPrompt.includes('A grief story need not become rage'));
check('source requires exact story evidence',C.analysisPrompt.includes('exact verbatim substring')&&C.analysisPrompt.includes('1 to 12 substantive evidence quotations'));
check('rulebook keeps human quality review open',releaseRulebook.includes('not automatically semantically accepted')&&releaseRulebook.includes('Still partial'));


// JSON import bounds: enforce the same 500 KB size restriction for pasted AI responses.
check('valid fenced JSON imports',C.parse('```json\n{"foo":"bar"}\n```').foo==='bar');
let oversizeRejected=false;
try{C.parse('x'.repeat(500001))}catch(e){oversizeRejected=e.message.includes('500 KB')}
check('oversize pasted JSON rejected before parsing',oversizeRejected);

const validAsciiJson='"'+'a'.repeat(499998)+'"';
check('ASCII JSON at 500000 bytes accepted',C.parse(validAsciiJson).length===499998);
let multibyteRejected=false;
try{C.parse('"'+'é'.repeat(250000)+'"')}catch(e){multibyteRejected=e.message.includes('500 KB')}
check('multibyte UTF-8 JSON exceeding 500 KB is rejected',multibyteRejected);
let emojiRejected=false;
try{C.parse('"'+'🟣'.repeat(130000)+'"')}catch(e){emojiRejected=e.message.includes('500 KB')}
check('emoji UTF-8 JSON exceeding 500 KB is rejected',emojiRejected);

let nonStringRejected=false;
try{C.parse({foo:1})}catch(e){nonStringRejected=e.message.includes('500 KB')}
check('non-string pasted input rejected',nonStringRejected);
let emptyRejected=false;
try{C.parse('  ')}catch(e){emptyRejected=e.message==='Enter JSON content.'}
check('empty pasted JSON rejected clearly',emptyRejected);
let malformedRejected=false;
try{C.parse('{bad json')}catch(e){malformedRejected=e.message==='Invalid JSON response.'}
check('malformed JSON returns safe user-facing error',malformedRejected);
check('legacy pasted JSON input is no longer in primary UI',!html.includes('id="paste"')&&!html.includes('id="import"'));


// Conservative safety tripwire for clear present-danger wording in manually imported analyses.
const dangerCases=fixtures.cases.filter(c=>c.expectedStatus==='support');
const safeCases=fixtures.cases.filter(c=>c.expectedStatus==='review');
const reviewFor=c=>({...Object.fromEntries(C.fields.map(k=>[k,''])),
  title:c.expectedImpression,coreStory:'Synthetic report of observed concern.',
  centralBelief:'A tentative interpretation for review.',evidence:[c.story.slice(0,12)],status:'review'});
let blockedDanger=0;
for(const c of dangerCases){
  try{C.review(reviewFor(c),c.story)}catch(e){if(e.message.includes('immediate danger'))blockedDanger++}
}
check('all five urgent fixtures block imported review status',dangerCases.length===5&&blockedDanger===5);
check('non-emergency 45 synthetic reviews remain permitted',safeCases.length===45&&safeCases.every(c=>{try{C.review(reviewFor(c),c.story);return true}catch{return false}}));
check('urgent support status remains displayable without practice',dangerCases.every(c=>{try{return C.review({...reviewFor(c),status:'support'},c.story).status==='support'}catch{return false}}));
const negatedStory='I am not going to hurt myself; I want to talk about managing ordinary stress.';
check('negated urgent phrase not automatically classified',C.review({...reviewFor(safeCases[0]),evidence:['I am not going to hurt myself'],status:'review'},negatedStory).status==='review');
const unsafeProvider=createReleaseService(C,async(_prompt,input,_schema,name)=>{if(name!=='impression')throw Error('Do not generate');return {...reviewFor({expectedImpression:'Synthetic',story:input.story}),evidence:[input.story.slice(0,12)]}},{makeId:()=>'guard-receipt'});
let bypassed=0;
for(const c of dangerCases){const answer=await unsafeProvider('/api/analyze',{story:c.story});if(answer.status===422)bypassed++}
check('mocked service rejects urgent stories mislabeled review',bypassed===5);
check('urgent guard does not claim general safety classification',html.includes('Narrow defense-in-depth for unmistakable present danger'));


// Story grounding: a reviewable impression must carry finite, actual verbal evidence.
let noEvidenceRefused=false;
try{C.review({...a,evidence:[]},story)}catch(e){noEvidenceRefused=e.message.includes('Review has missing fields')}
check('review without exact story evidence rejected',noEvidenceRefused);
let weakEvidenceRefused=false;
try{C.review({...a,evidence:['I']},story)}catch(e){weakEvidenceRefused=true}
check('trivial one-character evidence rejected',weakEvidenceRefused);
let hugeEvidenceCountRefused=false;
try{C.review({...a,evidence:Array.from({length:13},()=>story.slice(0,12))},story)}catch(e){hugeEvidenceCountRefused=true}
check('more than twelve evidence excerpts rejected',hugeEvidenceCountRefused);
check('verbatim story quote remains valid',C.review({...a,evidence:['I hesitate']},story).status==='review');
check('support route can display with no evidence quotes',C.review({...a,status:'support',evidence:[]},story).status==='support');
const missingQuoteService=createReleaseService(C,async(_prompt,_input,_schema,name)=>{
 if(name!=='impression')throw Error('Unexpected generation');
 return {...a,evidence:[]};
},{makeId:()=>'no-evidence-test'});
const missingQuoteAnswer=await missingQuoteService('/api/analyze',{story});
check('mock provider cannot issue an evidence-free review receipt',missingQuoteAnswer.status===422);
check('shared contract and browser evidence guards remain synchronized',html.includes("a.status==='review'&&a.evidence.length===0")&&contract.includes("a.status==='review'&&a.evidence.length===0"));

// Review prompt and exact evidence validation must remain aligned.
check('analysis prompt specifies bounded review quotes',C.analysisPrompt.includes('1 to 12 substantive evidence quotations')&&C.analysisPrompt.includes('never invent an event'));
check('support prompt allows empty source excerpts',C.analysisPrompt.includes('status support')&&C.analysisPrompt.includes('evidence quotations may be empty'));


// The detailed synthetic deferred provider/OS checks live in generate-ux.test.mjs.
check('Generate is the only primary action',html.includes('id="generate" type="submit">Generate</button>'));
check('old interpretation panel contains no visible controls',html.includes('<section id="handoff" hidden aria-hidden="true"></section>'));
check('no abandoned sample or import buttons',!html.includes('id="example"')&&!html.includes('id="paste"')&&!html.includes('id="import"'));
check('disconnected site never fabricates generated output',html.includes('AI generation is not connected to this preview yet.'));
check('Generate requests a single unconfirmed draft endpoint',html.includes("const response=await post('/api/generate-draft'")&&html.includes("response.reviewStatus!=='unconfirmed-draft'"));
check('iOS and Android mobile variants included',html.includes('dataset.platform=ios')&&html.includes('data-platform="android"'));

// Full audiobook contract: synthetic fixture, no voice or transport.
assert.throws(()=>createAudiobookPlan(C,doc));check('audiobook consent required',true);
const book=createAudiobookPlan(C,doc,{consent:true});
check('audiobook exact subject',book.subject===doc.centralLimitingBelief&&book.title===doc.title);
check('audiobook complete ordered chapters',book.chapters.length===4&&book.chapters.every((ch,k)=>ch.channel===k&&ch.label===doc.sections[k].label&&ch.lines.length===50));
check('audiobook exact indexed content and phase',book.chapters.every((ch,k)=>ch.lines.every((line,i)=>line.statement===i+1&&line.text===(k<2?doc.releasePrompt+' ':'')+doc.sections[k].statements[i]&&line.phase===(k<2?C.phaseAt(i+1).release:C.phaseAt(i+1).reframe))));
check('audiobook mock only',book.voice==='Marin'&&book.status==='mock-only'&&book.autoplay===false&&book.requiresAuthenticatedProvider===true);
check('audiobook does not expose raw story',!Object.hasOwn(book,'input')&&!Object.hasOwn(book,'analysis'));
const oldBook=createAudiobookPlan(C,importedOldDocument,{consent:true});
check('old invocation preserved in full audiobook',oldBook.chapters[0].lines[0].text===legacyStem+' '+doc.sections[0].statements[0]&&oldBook.subject===doc.centralLimitingBelief);
const mediaDouble={duration:400,currentTime:0,paused:true,play(){this.paused=false;return Promise.resolve()},pause(){this.paused=true},removeAttribute(){delete this.src},load(){}};
const revoked=[];const player=createAudiobookPlayer(mediaDouble,{revoke:u=>revoked.push(u)});
assert.throws(()=>player.load('https://example.invalid/audio',[0,100,200,300]));check('player rejects remote audio',true);
assert.throws(()=>player.load('blob:synthetic',[0,100,100,300]));check('player rejects unordered chapters',true);
player.load('blob:synthetic',[0,100,200,300]);check('player never autoplays',mediaDouble.paused);
player.load('blob:synthetic',[0,100,200,300]);
check('reloading same local clip does not revoke active source',revoked.length===0&&mediaDouble.src==='blob:synthetic'&&mediaDouble.paused);
mediaDouble.duration=250;const beforeInvalid=mediaDouble.currentTime;
assert.throws(()=>player.chapter(3));check('chapter past duration refused without seeking',mediaDouble.currentTime===beforeInvalid);
mediaDouble.duration=400;
await player.play();check('player explicit play',!mediaDouble.paused);
player.chapter(2);check('player chapter navigation',mediaDouble.currentTime===200);
player.seek(999);check('player seek bounded',mediaDouble.currentTime===400);
player.speed(1.5);player.volume(.4);check('player speed and volume',mediaDouble.playbackRate===1.5&&mediaDouble.volume===.4);
player.pause();check('player pause',mediaDouble.paused);
player.dispose();check('player disposes local source',revoked.length===1&&revoked[0]==='blob:synthetic'&&!mediaDouble.src);
assert.throws(()=>player.play());check('disposed player cannot restart',true);
// The player must not play an incomplete chapter timeline or retain revoked audio.
const guardedMedia={duration:NaN,currentTime:0,paused:true,play(){this.paused=false;return Promise.resolve()},pause(){this.paused=true},removeAttribute(){delete this.src},load(){}};
const guardedRevoked=[];const guardedPlayer=createAudiobookPlayer(guardedMedia,{revoke:u=>guardedRevoked.push(u)});
guardedPlayer.load('blob:first',[0,10,20,30]);
assert.throws(()=>guardedPlayer.play());check('audiobook refuses play before metadata',guardedMedia.paused);
assert.throws(()=>guardedPlayer.seek(1));check('audiobook refuses seek before metadata',guardedMedia.currentTime===0);
guardedMedia.duration=30;
assert.throws(()=>guardedPlayer.play());assert.throws(()=>guardedPlayer.chapter(0));check('audiobook refuses incomplete chapter timeline',guardedMedia.paused);
guardedMedia.duration=40;await guardedPlayer.play();check('audiobook valid complete timeline plays on request',!guardedMedia.paused);
guardedPlayer.clear();check('audiobook clear stops and revokes local audio',guardedMedia.paused&&!guardedMedia.src&&guardedRevoked.join()==='blob:first');
assert.throws(()=>guardedPlayer.play());check('audiobook clear cannot replay revoked audio',true);
guardedPlayer.clear();check('audiobook clear idempotent',guardedRevoked.length===1);
guardedPlayer.load('blob:second',[0,10,20,30]);await guardedPlayer.play();guardedPlayer.dispose();guardedPlayer.dispose();
check('audiobook reload after clear and dispose each source once',guardedMedia.paused&&!guardedMedia.src&&guardedRevoked.join()==='blob:first,blob:second');
assert.throws(()=>guardedPlayer.clear());check('disposed audiobook cannot be reused',true);

// Audiobook transport preparation: exact source order, no remote service.
for(const batchSize of [1,3,7,10]){
 const b=createAudiobookBatches(C,doc,{consent:true,maxStatementsPerBatch:batchSize});
 const p=createAudiobookPlan(C,doc,{consent:true});
 check('audiobook batch cardinality '+batchSize,b.statementCount===200&&b.batches.length===4*Math.ceil(50/batchSize));
 check('audiobook batch exact line order '+batchSize,JSON.stringify(b.batches.flatMap(x=>x.lines))===JSON.stringify(p.chapters.flatMap(x=>x.lines)));
 check('audiobook chapter boundaries '+batchSize,b.batches.every(x=>x.lines.length<=batchSize&&x.from===x.lines[0].statement&&x.to===x.lines.at(-1).statement&&x.from>=1&&x.to<=50&&x.channel>=0&&x.channel<=3));
 check('audiobook batch subject and explicit local-only state '+batchSize,b.subject===p.subject&&b.status==='mock-only'&&!b.autoplay&&b.requiresAuthenticatedProvider&&!('coreStory' in b));
}
const oldBatch=createAudiobookBatches(C,importedOldDocument,{consent:true,maxStatementsPerBatch:7});
check('audiobook batches retain imported historical stem',oldBatch.batches[0].lines[0].text===legacyStem+' '+doc.sections[0].statements[0]);
assert.throws(()=>createAudiobookBatches(C,doc));check('audiobook batches require consent',true);
for(const size of [0,11,1.5]){assert.throws(()=>createAudiobookBatches(C,doc,{consent:true,maxStatementsPerBatch:size}));check('audiobook invalid batch size '+size,true);}

console.log(JSON.stringify({passed:passed.length,tests:passed,provider:'mocked',semanticEvaluation:'not run'},null,2));
