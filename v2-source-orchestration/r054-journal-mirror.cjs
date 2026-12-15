'use strict';
// Real parser, exact Journal ticket, existing mirror grouping and durable
// answer readback from actual source. Simulated host, no browser claim.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const j=fs.readFileSync('atuned_src/ui/storyui.js','utf8');
const engine=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {blankProfile,validateProfile,parseStory,srcSafe,storyPlace,BY,traceFromRecord,traceStorySupportReadEdges};')({exports:{}},{});
const cut=(a,b)=>{const i=src.indexOf(a),k=src.indexOf(b,i);assert(i>=0&&k>i);return src.slice(i,k);};
const E=engine, text='I feel ashamed and my chest is tight when I speak up at work.';
const p=E.blankProfile('journal review');p.id='r054';p.ui.onboarded=true;
const parsed=E.parseStory(text);
const groups=new Function('BY',cut('function obReadOf(','/* every address on the card')+';return obReadOf;')(E.BY)(parsed,'s',{});
assert(groups.length>0);const id=groups[0].rows[0].n.i;let n=1;
const t='2026-12-15T08:00:00.000Z';const r={saved:true,t,text};
p.story.entries=[{t,text,imprints:parsed.imprints.length,bands:parsed.bands,ob:{pick:null,feel:null,place:null,yes:[id],no:[]}}];
let bytes=JSON.stringify([p]);
const f=new Function('CURP','ST_OWN','ST_TEXT','STV','ST_PARSED','ST_LISTEN','ST_WANT_LISTEN','SRC_VERDICTS','SRC_VERDICT_TEXT','obV2Enabled','OB','srcSafe','stPlacedNow','STORE_BOUND','STORE','PKEY','validateProfile',cut('function obV2JournalTicket(','function obOpen(')+';return {ticket:obV2JournalTicket,current:obV2JournalCurrent,saved:obV2JournalSaved};');
function host(o={}){return f(p,o.owner??p,o.text??text,{unsaved:o.unsaved??false},parsed,o.listening??false,false,o.verdicts??[],'',()=>o.enabled!==false,{open:false},E.srcSafe,()=>[],true,{get:()=>bytes},'profiles',E.validateProfile);}
let h=host(),ticket=h.ticket();assert(ticket&&Object.isFrozen(ticket));assert(h.current(ticket));n+=2;
for(const opts of [{owner:{}},{text:text+' Edited.'},{verdicts:[{seat:'heart',v:'no'}]},{listening:true},{unsaved:true},{enabled:false}]){assert.equal(host(opts).current(ticket),false);n++;}
assert.equal(h.saved(p,r,{yes:[id],no:[]}),true);n++;
assert.equal(h.saved(p,r,{yes:[],no:[id]}),false);n++;
assert.equal(h.saved(p,{...r,text:text+' Changed.'},{yes:[id],no:[]}),false);n++;
const val=E.validateProfile(p,{stored:true});assert(val.ok);
assert(E.traceStorySupportReadEdges(E.traceFromRecord(val.profile,[]),val.profile).some(x=>x.from==='story:'+t&&x.to==='pattern:'+id&&x.src==='user_confirmed'));n++;
bytes='[]';assert.equal(h.saved(p,r,{yes:[id],no:[]}),false);n++;
assert(j.includes('id="srcv2review"')&&j.includes('obOpen(true,{v2:true,journalReview:reviewTicket})'));n++;
console.log(n+' real-engine Journal mirror ticket/readback checks passed (simulated host).');
