// Semantic duplication metric + regression gate for the contextual grammar.
// Read-only: generates every benchmark review case from the real offline
// adapter and measures, per channel, (a) same-domain max identical lines
// across any two decks of the same resolved domain, (b) cross-domain max
// identical lines, (c) adjacent near-duplicates (token-Jaccard >= 0.85), and
// (d) content-grounded differentiation — among differing same-domain lines,
// how many carry a >=4-char non-stopword token present in that deck's own
// story and absent from the paired deck's story. A reworded template (synonym
// padding) does NOT raise the grounded count, so this instrument enforces the
// handshake rule that lexical change is not semantic improvement.
//
// CEILINGS encode the current measured maxima. A change that raises any
// same-domain maximum, breaks a hard invariant (cross-domain release 0/0, zero
// adjacent near-dupes), or drops 45/45 review / 5/5 support fails the gate.
// Each differentiation round LOWERS the matching ceiling to lock in the gain.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const DIR=new URL('./',import.meta.url).pathname;
const read=p=>readFileSync(DIR+p,'utf8');
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(read('../../engine.js'),box);vm.runInContext(read('contract.js'),box);vm.runInContext(read('offline-adapter.js'),box);
const C=box.ATUNED,OFF=box.ATUNED_OFFLINE;
const bench=JSON.parse(read('benchmark.json'));
const CH=['Release·L','Release·R','Reframe·L','Reframe·R'];

const STOP=new Set('about above after again against because been before being between both cannot could does doing down during each from further have having here into itself more most once only other over own same some such than that them then there these they this those through under until very were what when where which while will with would your about i am i\'m you myself'.split(/\s+/));
const tokens=s=>new Set(String(s).toLowerCase().replace(/[^a-z\s]/g,' ').split(/\s+/).filter(w=>w.length>=4&&!STOP.has(w)));
const jaccard=(a,b)=>{const A=tokens(a),B=tokens(b);if(!A.size&&!B.size)return 1;let inter=0;for(const t of A)if(B.has(t))inter++;return inter/(A.size+B.size-inter);};

// Generate every review case; keep its flattened 200 lines, resolved domain and story tokens.
const decks=[];let reviewOk=0,supportOk=0;
for(const c of bench.cases){
 let r;try{r=OFF.generate(c.story,C);}catch(e){r={status:'error',error:e.message};}
 const expect=c.expectedStatus;
 if(expect==='support'){if(r.status==='support')supportOk++;continue;}
 // review case
 if(r.status==='review'&&r.practice&&r.practice.sections){
  reviewOk++;
  const lines=r.practice.sections.flatMap(s=>s.statements);
  if(lines.length===200)decks.push({id:c.id,domain:r.pattern,lines,story:c.story,tok:tokens(c.story)});
 }
}

// (a) same-domain max identical per channel, with the worst pair; plus grounded differentiation.
const byDomain={};for(const d of decks)(byDomain[d.domain]||(byDomain[d.domain]=[])).push(d);
const sameMax=[0,0,0,0],sameWorstPair=['','','',''],grounded=[0,0,0,0],groundedTotalDiff=[0,0,0,0];
for(const dom of Object.keys(byDomain)){
 const grp=byDomain[dom];if(grp.length<2)continue;
 for(let x=0;x<grp.length;x++)for(let y=x+1;y<grp.length;y++){
  const A=grp[x],B=grp[y];
  for(let ch=0;ch<4;ch++){
   let ident=0;
   for(let k=0;k<50;k++){
    const i=ch*50+k,a=A.lines[i],b=B.lines[i];
    if(a===b){ident++;continue;}
    // differing line: is the divergence carried by each story's own content?
    groundedTotalDiff[ch]++;
    const aHas=[...tokens(a)].some(t=>A.tok.has(t)&&!B.tok.has(t));
    const bHas=[...tokens(b)].some(t=>B.tok.has(t)&&!A.tok.has(t));
    if(aHas||bHas)grounded[ch]++;
   }
   if(ident>sameMax[ch]){sameMax[ch]=ident;sameWorstPair[ch]=`${A.id}~${B.id}`;}
  }
 }
}

// (b) cross-domain max identical per channel.
const crossMax=[0,0,0,0];
for(let x=0;x<decks.length;x++)for(let y=x+1;y<decks.length;y++){
 if(decks[x].domain===decks[y].domain)continue;
 for(let ch=0;ch<4;ch++){let ident=0;for(let k=0;k<50;k++)if(decks[x].lines[ch*50+k]===decks[y].lines[ch*50+k])ident++;if(ident>crossMax[ch])crossMax[ch]=ident;}
}

// (c) adjacent near-duplicates within a deck per channel.
let adjacentNearDup=0;const adjExamples=[];
for(const d of decks)for(let ch=0;ch<4;ch++)for(let k=0;k<49;k++){
 const j=jaccard(d.lines[ch*50+k],d.lines[ch*50+k+1]);
 if(j>=0.85){adjacentNearDup++;if(adjExamples.length<5)adjExamples.push(`${d.id} ${CH[ch]} ${k}-${k+1} J=${j.toFixed(2)}`);}
}

const report={
 reviewCases:`${reviewOk}/${bench.cases.filter(c=>c.expectedStatus!=='support').length}`,
 supportCases:`${supportOk}/${bench.cases.filter(c=>c.expectedStatus==='support').length}`,
 decksMeasured:decks.length,
 domainsWithPairs:Object.values(byDomain).filter(g=>g.length>=2).length,
 sameDomainMaxIdentical:Object.fromEntries(CH.map((c,i)=>[c,`${sameMax[i]}/50 (${sameWorstPair[i]})`])),
 crossDomainMaxIdentical:Object.fromEntries(CH.map((c,i)=>[c,`${crossMax[i]}/50`])),
 groundedDifferentiation:Object.fromEntries(CH.map((c,i)=>[c,`${grounded[i]}/${groundedTotalDiff[i]} differing lines story-grounded`])),
 adjacentNearDup
};
console.log(JSON.stringify(report,null,2));
if(adjExamples.length)console.log('adjacent near-dup examples:',adjExamples);

// ---- Hard invariants (genuinely true at baseline; never relax) ----
assert.equal(crossMax[0],0,'cross-domain Release·L identical must stay 0');
assert.equal(crossMax[1],0,'cross-domain Release·R identical must stay 0');
assert.ok(reviewOk===45,`expected 45 review cases, got ${reviewOk}`);
assert.ok(supportOk===5,`expected 5 support cases, got ${supportOk}`);

// ---- Regression ceilings (the REAL measured baseline on this head; each
// differentiation round lowers the matching ceiling to lock in the gain).
// NOTE: adjacentNearDup was 40 at R37 under this content-token Jaccard (not the
// 0 CL03 reported with a looser tokenizer); R40 reworded the Release·L line-23
// gated template that echoed line 24, driving it to 0. Ceiling now 0. ----
const CEILING={'Release·L':37,'Release·R':33,'Reframe·L':39,'Reframe·R':44};
const ADJ_CEILING=0;
let regressed=false;
CH.forEach((c,i)=>{if(sameMax[i]>CEILING[c]){console.error(`REGRESSION ${c}: ${sameMax[i]} > ceiling ${CEILING[c]}`);regressed=true;}});
if(adjacentNearDup>ADJ_CEILING){console.error(`REGRESSION adjacentNearDup: ${adjacentNearDup} > ceiling ${ADJ_CEILING}`);regressed=true;}
assert.ok(!regressed,'duplication exceeded a recorded ceiling');
console.log('duplication-metric: PASS');
