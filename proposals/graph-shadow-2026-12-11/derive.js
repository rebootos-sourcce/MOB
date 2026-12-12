#!/usr/bin/env node
/* ============================================================
   A PROPOSAL, NOT LIVE DATA. Nothing under proposals/ is in MANIFEST, the
   build, engine.js or source.html, and nothing in the engine reads it.

   What it does. Reboot-OS PR 71 (branch
   work/psyche-structure-template-contract-2026-10-18, head 9700eb71) carries
   two candidate files, copied here unchanged under input/:
     psyche_super_complex_fetter_candidates.json   nine Inferno layers, each
                                                    asserted straight to a
                                                    fetter set, no intensity
     psyche_super_complex_archetype_register.json   the same nine layers, each
                                                    traced to saboteurs,
                                                    complexes and hyper
                                                    complexes, and 19 figures
   The register's own contract (owner_model.super_complex_definition) says a
   super complex's components "must be decomposable down to fetters and
   reconstructable upward with traceable relationships". The fetter file does
   not do that: its sets are typed, not derived from the register's trace.
   That is how Greed (layer 4) and Fraud (layer 8) came out identical.

   This script does the derivation the register's contract asks for, using
   only this repository's canon: SAB33's fetter bands (engine/data/canon.js),
   its specificity weight sabWeight, its arity cap, its confidence function
   sabConfidence and its naming floor SAB_NAME (engine/core.js), and canon's
   own complex and hyper complex compositions (engine/data/canonrec.js). No
   band, weight or threshold is typed here. Every number in the output is read
   off those tables on the run.

   Run from the repo root, after BUILD-engine.sh:
     node proposals/graph-shadow-2026-12-11/derive.js
   It writes proposed-fetter-candidates.json beside itself and prints the
   pairwise checks. Exit 1 if any two proposed layer rows are identical.
   ============================================================ */
'use strict';
var fs=require('fs'), path=require('path'), vm=require('vm');
var ROOT=process.cwd(), HERE=__dirname;
var E=require(path.resolve(ROOT,'engine.js'));
var IN=path.join(HERE,'input');
var FET=JSON.parse(fs.readFileSync(path.join(IN,'psyche_super_complex_fetter_candidates.json'),'utf8'));
var REG=JSON.parse(fs.readFileSync(path.join(IN,'psyche_super_complex_archetype_register.json'),'utf8'));

/* canon's compositions, read out of the data file itself */
var ctx={}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT,'atuned_src/engine/data/canonrec.js'),'utf8')+';this.CANON_REC=CANON_REC;',ctx);
var PARTS={};
ctx.CANON_REC.forEach(function(r){
 if(r.sec==='registers.complexes'||r.sec==='registers.hyper_complexes')PARTS[r.nm]={sec:r.sec,parts:r.parts||[],c:r.c};});
/* the naming floor, read off the source rather than typed */
var SAB_NAME=+/var SAB_NAME=([0-9.]+);/.exec(fs.readFileSync(path.join(ROOT,'atuned_src/engine/core.js'),'utf8'))[1];

/* canon.json spells S02 Controller; SAB33 spells it Micromanager (SAB_PI_AS) */
var CANON_TO_SAB={}; Object.keys(E.SAB_PI_AS).forEach(function(k){CANON_TO_SAB[E.SAB_PI_AS[k]]=k;});
var SAB={}; E.SAB33.forEach(function(r){SAB[r[0]]=r[1];});
function sabOf(nm){var n=CANON_TO_SAB[nm]||nm; return SAB[n]?n:null;}
/* SAB33 keys a charge in lowercase and spells Sad as sadness (canon.js header) */
var KEY={}; E.CHARGES.forEach(function(c){KEY[c]=c==='Sad'?'sadness':c.toLowerCase();});
var NAME={}; Object.keys(KEY).forEach(function(c){NAME[KEY[c]]=c;});
var ARITY_MAX=Math.max.apply(null,Object.keys(E.SAB_ARITY).map(Number));

/* a complex or hyper complex down to its saboteurs, through canon's parts */
function expand(nm,seen){
 seen=seen||{}; if(seen[nm])return []; seen[nm]=1;
 var s=sabOf(nm); if(s)return [s];
 var p=PARTS[nm]; if(!p)return [];
 return [].concat.apply([],p.parts.map(function(x){return expand(x,seen);}));}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i;});}

/* ONE LAYER, DERIVED. Each saboteur the layer reaches contributes each of its
   SAB33 fetters, weighted by that saboteur's own sabWeight (SAB33's
   specificity). A fetter's share is its weighted count over the layer's total
   weight. Its band is the mean of the contributing bands, rounded to the
   whole points SAB33 itself uses. The row keeps the highest shares, up to
   SAB33's largest arity; a tie at the cut is broken by the band's midpoint,
   then by the fixed CHILD order, so the result is deterministic. */
function derive(sabs){
 var tot=0, acc={};
 sabs.forEach(function(s){
  var parts=SAB[s], w=E.sabWeight(s,parts); tot+=w;
  parts.forEach(function(p){
   var a=acc[p[0]]||(acc[p[0]]={w:0,lo:0,hi:0,n:0,from:[]});
   a.w+=w; a.lo+=p[1]; a.hi+=p[2]; a.n++; a.from.push(s);});});
 var all=Object.keys(acc).map(function(k){var a=acc[k];
  return {fetter:NAME[k], key:k, share:tot?a.w/tot:0, lo:Math.round(a.lo/a.n), hi:Math.round(a.hi/a.n), from:a.from};});
 all.sort(function(a,b){return b.share-a.share||((b.lo+b.hi)-(a.lo+a.hi))||E.CHARGES.indexOf(a.fetter)-E.CHARGES.indexOf(b.fetter);});
 return {all:all, row:all.slice(0,ARITY_MAX)};}

function layerSabs(L,withHyper){
 var t=L.candidate_trace||{}, out={direct:[],complex:[],hyper:[]};
 (t.saboteurs||[]).forEach(function(x){var s=sabOf(x.name); if(s)out.direct.push(s);});
 (t.complexes||[]).forEach(function(x){out.complex=out.complex.concat(expand(x.name));});
 if(withHyper)(t.hyper_complexes||[]).forEach(function(x){out.hyper=out.hyper.concat(expand(x.name));});
 out.set=uniq(out.direct.concat(out.complex,out.hyper));
 return out;}

/* the level vector a row describes: every fetter at its band's middle */
function mid(row){var L={}; row.forEach(function(p){L[p[1]]=(p[2]+p[3])/2;}); return L;}
function asParts(row){return row.map(function(p){return [p.key,p.lo,p.hi];});}
function sameSet(a,b){a=a.slice().sort();b=b.slice().sort();return a.length===b.length&&a.every(function(x,i){return x===b[i];});}

var LAY=REG.inferno_layers;
function run(withHyper){
 return LAY.map(function(L){var s=layerSabs(L,withHyper), d=derive(s.set);
  return {layer:L.layer, behavior:L.owner_behavior, sabs:s, d:d};});}
var A=run(false), B=run(true);

/* separation: at layer i's own middle, does i name and j not? */
function separation(rows){
 var res=[];
 for(var i=0;i<rows.length;i++)for(var j=0;j<rows.length;j++){if(i===j)continue;
  var Pi=asParts(rows[i].d.row), Pj=asParts(rows[j].d.row);
  var Lv={}; Pi.forEach(function(p){Lv[p[0]]=(p[1]+p[2])/2;});
  var ci=E.sabConfidence('L'+rows[i].layer,Pi,Lv), cj=E.sabConfidence('L'+rows[j].layer,Pj,Lv);
  res.push({i:rows[i].layer,j:rows[j].layer,ci:ci,cj:cj,sep:ci>=SAB_NAME&&cj<SAB_NAME});}
 return res;}
function dupPairs(sets,label){var out=[];
 for(var i=0;i<sets.length;i++)for(var j=i+1;j<sets.length;j++)
  if(sameSet(sets[i].f,sets[j].f))out.push(sets[i][label]+' = '+sets[j][label]+' {'+sets[i].f.join(', ')+'}');
 return out;}

/* PR 71 as written */
var PRL=FET.records.map(function(r){return {layer:r.layer,f:r.relationships.map(function(x){return x.fetter_name;})};});
var prDup=dupPairs(PRL,'layer');
var aDup=dupPairs(A.map(function(r){return {layer:r.layer,f:r.d.row.map(function(p){return p.fetter;})};}),'layer');
var bDup=dupPairs(B.map(function(r){return {layer:r.layer,f:r.d.row.map(function(p){return p.fetter;})};}),'layer');
var aSep=separation(A), bSep=separation(B);

/* the 19 figures. A figure's layers are its own candidate_layers; where the
   record has none, the layers whose figures list names it. Both are read and
   any disagreement between them is reported, not resolved. */
function figLayers(a){
 var own=Array.isArray(a.candidate_layers)?a.candidate_layers:null;
 var first=a.name.split(' / ')[0];
 var listed=LAY.filter(function(L){return (L.figures||[]).some(function(f){return f.split(' / ')[0]===first;});}).map(function(L){return L.layer;});
 return {own:own, listed:listed, use:(own&&own.length)?own:listed};}
function figSet(layers,byLayer){return uniq([].concat.apply([],layers.map(function(n){return byLayer[n]||[];}))).sort();}
var prBy={}; PRL.forEach(function(r){prBy[r.layer]=r.f;});
var aBy={}; A.forEach(function(r){aBy[r.layer]=r.d.row.map(function(p){return p.fetter;});});
var FIG=REG.archetypes.map(function(a){var l=figLayers(a);
 return {name:a.name, own:l.own, listed:l.listed, use:l.use, pr:figSet(l.use,prBy), prop:figSet(l.use,aBy)};});
var figMismatch=FIG.filter(function(f){return f.own!==null&&!sameSet(f.own.map(String),f.listed.map(String));})
 .map(function(f){return f.name+': record says ['+f.own+'], layer figure lists say ['+f.listed+']';});
var figNone=FIG.filter(function(f){return !f.use.length;}).map(function(f){return f.name;});
var figPrDup=dupPairs(FIG.filter(function(f){return f.use.length;}).map(function(f){return {name:f.name,f:f.pr};}),'name');
var figPropDup=dupPairs(FIG.filter(function(f){return f.use.length;}).map(function(f){return {name:f.name,f:f.prop};}),'name');

/* ---------- print ---------- */
function pct(x){return (x*100).toFixed(1)+'%';}
console.log('SAB_NAME read off core.js:',SAB_NAME,'  arity cap read off SAB_ARITY:',ARITY_MAX);
console.log('\nPR 71 as written, identical layer fetter sets:'); prDup.forEach(function(x){console.log('  '+x);});
[['A  saboteurs + complex parts (proposed)',A,aDup,aSep],['B  plus hyper complex parts (shown, not proposed)',B,bDup,bSep]].forEach(function(v){
 console.log('\nVARIANT '+v[0]);
 v[1].forEach(function(r){console.log('  L'+r.layer+' '+r.behavior+'  ['+r.sabs.set.length+' saboteurs]  '+
  r.d.row.map(function(p){return p.fetter+' '+p.lo+'-'+p.hi+' ('+pct(p.share)+')';}).join(', '));});
 console.log('  identical rows: '+(v[2].length?v[2].join('; '):'none'));
 var fail=v[3].filter(function(s){return !s.sep;});
 console.log('  ordered pairs where i names at its own middle and j does not: '+(v[3].length-fail.length)+' of '+v[3].length);
 fail.forEach(function(s){console.log('    not separated: L'+s.i+' middle, L'+s.j+' also at '+s.cj.toFixed(3)+' (L'+s.i+' '+s.ci.toFixed(3)+')');});});
console.log('\nFigures whose own record and the layer lists disagree:'); figMismatch.forEach(function(x){console.log('  '+x);});
console.log('Figures with no layer at all (no fetter set either way): '+figNone.join(', '));
console.log('Figures with identical fetter sets, PR 71 as written:'); figPrDup.forEach(function(x){console.log('  '+x);});
console.log('Figures with identical fetter sets, proposed:'); figPropDup.forEach(function(x){console.log('  '+x);});

/* ---------- the proposed table ----------
   Sets: PR 71's own, except where the derivation shows a set contradicts the
   layer's own trace AND collides with another layer. Only layer 4 meets both
   (see SOURCES.md for the reading of Inferno VII and XI that agrees). Every
   other layer keeps the fetters PR 71 named, whether or not its trace reaches
   them: that is content, and changing it is the owner's call, so it is
   flagged and not changed.
   Intensities: every named fetter gets the band and share its layer's trace
   gives it, read off the derivation above. A fetter the trace never reaches
   gets no band and is marked unsupported, never a typed default. */
var FIX={4:true};
var aByL={}; A.forEach(function(r){aByL[r.layer]=r;});
var FINAL=FET.records.map(function(r){
 var a=aByL[r.layer], names=FIX[r.layer]?a.d.row.map(function(p){return p.fetter;}):r.relationships.map(function(x){return x.fetter_name;});
 return {layer:r.layer, fix:!!FIX[r.layer], f:names, w:names.map(function(n){
  var hit=a.d.all.filter(function(p){return p.fetter===n;})[0];
  return hit?{fetter_name:n, key:KEY[n], band:[hit.lo,hit.hi], share:+hit.share.toFixed(3), from:hit.from}
            :{fetter_name:n, key:KEY[n], band:null, share:0, unsupported:'no saboteur this layer\'s own trace reaches carries '+n+' in SAB33'};})};});
var finDup=dupPairs(FINAL,'layer');
var finRows=FINAL.map(function(r){return {layer:r.layer, d:{row:r.w.filter(function(x){return x.band;}).map(function(x){return {key:x.key,lo:x.band[0],hi:x.band[1]};})}};});
var finSep=separation(finRows);
var fBy={}; FINAL.forEach(function(r){fBy[r.layer]=r;});
/* a figure on several layers: each fetter's share is its mean over those
   layers, zero where a layer lacks it; its band is the mean of the bands it
   has. The same averaging the layer step uses, one rung up. */
function figWeights(layers){
 var acc={};
 layers.forEach(function(n){(fBy[n]?fBy[n].w:[]).forEach(function(x){
  var a=acc[x.fetter_name]||(acc[x.fetter_name]={s:0,lo:0,hi:0,n:0,uns:0});
  a.s+=x.share; if(x.band){a.lo+=x.band[0];a.hi+=x.band[1];a.n++;}else a.uns++;});});
 return Object.keys(acc).map(function(k){var a=acc[k];
  return {fetter_name:k, share:+(a.s/layers.length).toFixed(3), band:a.n?[Math.round(a.lo/a.n),Math.round(a.hi/a.n)]:null, unsupported_on_layers:a.uns||undefined};})
  .sort(function(x,y){return y.share-x.share||E.CHARGES.indexOf(x.fetter_name)-E.CHARGES.indexOf(y.fetter_name);});}
var FIGF=FIG.map(function(f){return {name:f.name, layers:f.use, set:figSet(f.use,(function(){var o={};FINAL.forEach(function(r){o[r.layer]=r.f;});return o;})()), weights:f.use.length?figWeights(f.use):[]};});
var figFinDup=dupPairs(FIGF.filter(function(f){return f.layers.length;}).map(function(f){return {name:f.name,f:f.set};}),'name');
function sameLayers(a,b){return a.layers.slice().sort().join()===b.layers.slice().sort().join();}
var figCross=[];
for(var i=0;i<FIGF.length;i++)for(var j=i+1;j<FIGF.length;j++){var x=FIGF[i],y=FIGF[j];
 if(x.layers.length&&y.layers.length&&!sameLayers(x,y)&&sameSet(x.set,y.set))figCross.push(x.name+' = '+y.name);}
var prCross=[];
for(i=0;i<FIG.length;i++)for(j=i+1;j<FIG.length;j++){x=FIG[i];y=FIG[j];
 if(x.use.length&&y.use.length&&x.use.slice().sort().join()!==y.use.slice().sort().join()&&sameSet(x.pr,y.pr))prCross.push(x.name+' = '+y.name);}
console.log('\nPROPOSED TABLE (PR 71 sets, layer 4 corrected, intensities from each layer\'s own trace)');
FINAL.forEach(function(r){console.log('  L'+r.layer+(r.fix?' CORRECTED':'')+'  '+r.w.map(function(x){return x.fetter_name+(x.band?' '+x.band.join('-')+' ('+pct(x.share)+')':' UNSUPPORTED by own trace');}).join(', '));});
console.log('  identical layer sets: '+(finDup.length?finDup.join('; '):'none'));
console.log('  ordered pairs separated by sabConfidence at SAB_NAME: '+finSep.filter(function(s){return s.sep;}).length+' of '+finSep.length);
finSep.filter(function(s){return !s.sep;}).forEach(function(s){console.log('    not separated: L'+s.i+' middle, L'+s.j+' at '+s.cj.toFixed(3)+' (own '+s.ci.toFixed(3)+')');});
console.log('  figures on DIFFERENT layers with identical sets, PR 71 as written: '+(prCross.length?prCross.join('; '):'none'));
console.log('  figures on DIFFERENT layers with identical sets, proposed: '+(figCross.length?figCross.join('; '):'none'));
console.log('  figures with identical sets because they sit on the same layer and nothing else (structural, not a data error): '+figFinDup.length);

/* ---------- write: PR 71's own schema, every field it had, plus the new ones ---------- */
var out=JSON.parse(JSON.stringify(FET));
out.status='candidate-only';
out.proposal={
 status:'PROPOSAL, awaiting owner review. Not canon, not runtime, not read by any engine function. Every field PR 71 had is kept, so its own checker still passes.',
 written:'2026-12-11, MOB branch graph-intel-shadow-research-11dec',
 against:'Reboot-OS PR 71, atuned/data/psyche_super_complex_fetter_candidates.json and psyche_super_complex_archetype_register.json at 9700eb71c1bcc64a1cbff83d69798cf1b771efdf, copied unchanged into input/',
 change:'One set changes: layer 4 (greed) goes from Fear, Anger, Shame to the top three its own trace reaches. Layer 8 (fraud) keeps Shame, Fear, Anger, which is already the top three of its own trace. Every layer gains intensities.',
 method:'A layer reaches the saboteurs its register candidate_trace names, plus the saboteur parts of the complexes it names, through canon\'s own compositions (engine/data/canonrec.js; canon.json\'s Controller is SAB33\'s Micromanager, SAB_PI_AS). Each reached saboteur contributes its SAB33 fetter bands (engine/data/canon.js), weighted by its own SAB33 specificity, sabWeight. A fetter\'s share is its weighted count over the layer total, 0 to 1. Its band is the mean of the contributing SAB33 bands, rounded to whole points as SAB33 is. A derived row keeps the top shares up to SAB33\'s largest arity, SAB_ARITY. Hyper complexes are not expanded: doing so (variant B, printed by derive.js) pulls Psychopathy, Machiavellianism and Malignant Narcissism into five of nine layers and collapses them together because those three are shared across layers, not because the layers are alike. A figure on several layers takes each fetter\'s mean share over its layers. Separation is the engine\'s own test: at one layer\'s band middles, does its row reach SAB_NAME under sabConfidence while the other row does not.',
 sab_name:SAB_NAME, arity_cap:ARITY_MAX,
 pr71_identical_layer_sets:prDup,
 proposed_identical_layer_sets:finDup,
 separation:{ordered_pairs:finSep.length, separated:finSep.filter(function(s){return s.sep;}).length,
  not_separated:finSep.filter(function(s){return !s.sep;}).map(function(s){return {at_middle_of:s.i,also_names:s.j,conf_own:+s.ci.toFixed(3),conf_other:+s.cj.toFixed(3)};})},
 unsupported_by_own_trace:FINAL.map(function(r){return {layer:r.layer, fetters:r.w.filter(function(x){return !x.band;}).map(function(x){return x.fetter_name;})};}).filter(function(x){return x.fetters.length;}),
 derived_rows_not_adopted:{why:'Adopting the derived top three on every layer would make layer 1 equal layer 6 and layer 5 equal layer 7, collisions PR 71 does not have, because the register traces those pairs through almost the same saboteurs. That is a defect in the trace, which is content and the owner\'s call, so those sets are left as PR 71 wrote them.', identical_if_adopted:aDup},
 figures:{record_vs_layer_list_disagreements:figMismatch, no_layer:figNone,
  cross_layer_identical_pr71:prCross, cross_layer_identical_proposed:figCross,
  same_layer_identical_note:'Figures that sit on one layer and nothing else (Druj and Geryon on 8, Set and the Minotaur, Centaurs and Harpies on 7, Phlegyas and the Furies on 5, Mammon and Plutus on 4) inherit one set and cannot differ at the fetter rung by construction. Telling them apart needs figure level behaviour atoms carried down the chain, which the register has as text but not as traced edges.',
  rows:FIGF},
 source_check:'Layers 4 and 8 are read against Inferno VII, XI and XVII and Aquinas, Summa II-II q.118, in SOURCES.md beside this file. The other seven are derived and not text checked in this pass.'};
out.records=out.records.map(function(r){
 var a=aByL[r.layer], f=fBy[r.layer];
 r.proposed={
  corrected:f.fix,
  fetters:f.w,
  reached_saboteurs:a.sabs.set, via:{direct:uniq(a.sabs.direct), through_complexes:uniq(a.sabs.complex)},
  trace_all_fetters:a.d.all.map(function(p){return {fetter_name:p.fetter, band:[p.lo,p.hi], share:+p.share.toFixed(3)};}),
  sab33_shape:[r.behavior, f.w.filter(function(x){return x.band;}).map(function(x){return [x.key,x.band[0],x.band[1]];})],
  status:'I', canonical_edges_created:0};
 if(f.fix)r.proposed.was=r.relationships.map(function(x){return x.fetter_name;});
 return r;});
fs.writeFileSync(path.join(HERE,'proposed-fetter-candidates.json'),JSON.stringify(out,null,2)+'\n');
console.log('\nwrote proposed-fetter-candidates.json');
process.exit(finDup.length?1:0);
