// CL02 / R10 / R11 — the exported standalone practice is a clean, inert
// reading document: it carries the four 50-line sections and the invocation
// (current or legacy stem) and NOTHING of the app's interactive machinery —
// no tracker, save, copy, JSON-download, edit or popup control, and no
// executable script. Owner rule: the reader keeps only intended controls;
// the portable artifact keeps none. Synthetic data only; no provider, no I/O.
import './contract.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const C=globalThis.ATUNED;
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

// Execute the REAL committed exportHTML with the REAL editorialParts /
// displayStem / displayLine helpers, exactly as test.mjs does — never a
// test-only re-implementation.
const exportSource=html.slice(html.indexOf('function exportHTML()'),html.indexOf('function download('));
const editorialHelper=html.slice(html.indexOf('function editorialParts('),html.indexOf('function renderEditorial('));
const lineHelpers=html.slice(html.indexOf('function displayStem('),html.indexOf('function render('));
const exportFactory=new Function('artifact','esc','C',editorialHelper+'\n'+lineHelpers+'\n'+exportSource+'\nreturn exportHTML;');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
check('real exportHTML + editorial/line helpers extracted from index.html',!!exportSource&&!!editorialHelper&&!!lineHelpers);

const p={sections:C.LABELS.map((label,i)=>({label,statements:Array.from({length:50},(_,j)=>(i<2?'that I':'I know')+' synthetic proposition '+i+' case '+j)}))};
const a=Object.fromEntries(C.fields.map(k=>[k,'']));
Object.assign(a,{title:'Anticipating criticism',coreStory:'Reported hesitation',centralBelief:'I may be criticized.',status:'review',evidence:['I hesitate']});
const story='I hesitate because I expect criticism.';
const LEGACY_STEM='I am releasing, believing, perceiving, thinking, behaving, acting, feeling…';
const mkDoc=stem=>({schema:'tula.release-pattern',version:'1.0',input:story,title:a.title,coreStory:a.coreStory,centralLimitingBelief:a.centralBelief,releasePrompt:stem,createdAt:'2026-12-08T00:00:00Z',analysis:{...a,reviewId:'private-receipt'},sections:p.sections});

// The checker — a standalone artifact is "inert" when it has no executable
// <script> (only the inert application/json data island), no interactive
// element, no inline event handler, and none of the app's control ids.
const CONTROL_IDS=['library','library-open','library-import','save-practice','save-copy','save-json','copy','download','print','back','theme','pair-editor','pair-form','practice-library','chapter-link','chapter-links','progress-controls','practice-meter','marin-option','marin-player','confirm','create','story','form'];
function inertFindings(out){
  const f=[];
  for(const m of out.matchAll(/<script\b([^>]*)>/gi))if(!/type\s*=\s*"application\/json"/i.test(m[1]))f.push('executable-script');
  for(const tag of ['button','dialog','input','textarea','select','progress','form'])if(new RegExp('<'+tag+'\\b','i').test(out))f.push('control:'+tag);
  if(/\son[a-z]+\s*=\s*["']/i.test(out))f.push('inline-handler');
  for(const id of CONTROL_IDS)if(out.includes('id="'+id+'"'))f.push('control-id:'+id);
  return f;
}

for(const [label,stem] of [['current',C.STEM],['legacy',LEGACY_STEM]]){
  const doc=C.portableArtifact(mkDoc(stem));           // legacy stem must be accepted here
  check(label+' stem artifact is accepted by the portability contract',doc.releasePrompt===stem);
  const out=exportFactory(doc,esc,C)();
  check(label+' export carries four 50-line sections (200 statements)',(out.match(/<section>/g)||[]).length===4&&(out.match(/<li>/g)||[]).length===200);
  check(label+' export preserves the exact invocation stem it was given',out.includes(esc(stem)));
  const findings=inertFindings(out);
  check(label+' export contains no tracker/save/copy/JSON/edit/popup control or executable script',findings.length===0);
  // Round-trip: the embedded data island reopens to the same validated practice.
  const island=out.match(/<script type="application\/json" id="tula-release-data">([\s\S]*?)<\/script>/);
  check(label+' export reopens from its inert data island to the same 200 statements',
    !!island&&JSON.stringify(C.portableArtifact(JSON.parse(island[1])).sections)===JSON.stringify(doc.sections));
}

// Negative control: the checker must actually discriminate. A document that
// DID leak the app's controls has to be flagged, or the assertions above are
// vacuous. (Stands in for "revert the fix and watch the gate go red" when the
// product is already correct and there is no fix to revert.)
const polluted='<main><button id="save-practice">Save</button><dialog id="practice-library"></dialog>'
  +'<progress id="practice-meter"></progress><input><a id="copy" onclick="x()">Copy</a>'
  +'<script>localStorage.setItem("x",1)<\/script></main>';
const neg=inertFindings(polluted);
check('negative control: a leaked-control document is flagged (checker is not vacuous)',
  neg.includes('executable-script')&&neg.includes('control:button')&&neg.includes('control:dialog')
  &&neg.includes('inline-handler')&&neg.includes('control-id:save-practice'));

console.log(JSON.stringify({passed:passed.length,checks:passed,providerCalls:0,syntheticOnly:true},null,2));
