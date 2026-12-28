/* SeaQ NEVER NAMES AN ILLNESS (28 December, the owner's standing rule). The
   book keeps its names; SeaQ's own lines say the behaviour in plain words or
   nothing. Headless. ENGINE=path runs it against another build. */
const E=require(require('path').resolve(process.env.ENGINE||'engine.js'));
const {S,CHARGES,PEOPLE,SINAMES,LAWSET,compute,buildSoul,srcVetLine,insightRead,insightConversationContext,insightConversationAnswer,
 DESCENT,CODE_STRUCT,CODE_UNMAPPED,INS_LIST,CHILD,W,surgeryRead,surgeryLayers}=E;
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
/* the names, written out here on their own and not read from the list under test */
const BAD=/\b(psychopath\w*|sociopath\w*|narciss\w*|borderline|megaloman\w*|machiavell\w*|antisocial|dark triad|histrionic|schizo\w*|bipolar|manic(?! expression)|mania|depression|depressive|obsessive[ -]compulsive|ocpd|ocd|adhd|ptsd|psychotic|psychosis|anorexi\w*|bulimi\w*|personality disorder|anxiety disorders?)\b/i;
const held=(l,kind,o)=>srcVetLine(l,Object.assign({kind:kind,text:''},o||{})).fails.some(f=>f.n===19);

console.log('\nthe line check holds a name on every kind');
['talk','model','friend','reading','card','define'].forEach(k=>ok(held('It feeds the hyper complex Psychopathy.',k),k+' passes Psychopathy'));
[].concat((DESCENT||[]).map(d=>d.nm),Object.keys(CODE_UNMAPPED||{}),
 'Narcissistic,Antisocial,Malignant Narcissism,Megalomania,Malignant Grandiosity,Dark Triad,Machiavellian Tactics,Borderline-Sociopath'.split(','))
 .filter(n=>BAD.test(n)||n==='Malignant Grandiosity').forEach(n=>ok(held('That is '+n+'.','reading'),'held: '+n));
ok(held('The record says: \u201cNarcissism. Grandiose entitlement.\u201d','define'),'a book line SeaQ reads out is held');
ok(!held('You said \u201cmy depression is back\u201d. What happened that day?','reading',{text:'my depression is back'}),'their own words quoted are theirs');
ok(!held('There is anger and anxiety under it.','reading'),'a charge word is not an illness name');
ok(!!E.illPlain&&!BAD.test(E.illPlain('the hyper complex Psychopathy and Sociopathy')),'the plain words carry no name');

console.log('\na heavy reading: every Insight page, spoken answer and layer');
const names=new Set(); let paras=0,answers=0,seen=0; const bad=new Set();
const say=(t,where)=>{const bare=String(t).replace(/\u201c[^\u201d]*\u201d/g,' '); if(BAD.test(bare))bad.add(where+': '+bare.match(BAD)[0]+' in "'+bare.slice(0,120)+'"'); if(/\u201c/.test(t)&&BAD.test(t))bad.add(where+' quotes a name: '+t.slice(0,120));};
const heavy=PEOPLE.concat([{nm:'all heavy',dom:PEOPLE[0].dom,a1:PEOPLE[0].a1,a2:PEOPLE[0].a2,c:CHARGES.reduce((o,c)=>(o[c]=10,o),{})}]);
heavy.forEach(p=>{
 S.doms=[p.dom];S.arcs=[p.a1,p.a2];S.roots=[];buildSoul();
 CHARGES.forEach(c=>{S.charge[c]=p.c[c]||0;S.replace[c]=(p.rep&&p.rep[c])||0;});
 const LS=LAWSET[p.nm]||{_:E.LAW_DEFAULT};
 SINAMES.forEach(l=>{S.law[l]=LS[l]!==undefined?LS[l]:LS._;E.LAW_UNSET[l]=false;});
 const r=compute(); if(r.unread)return;
 const g=E.traceFromRecord({id:'ill'},[],r), o={rec:'ill',safe:false,addresses:W,graphRecord:'ill',upper:true};
 const sels=[]; ['sab','cx','hy','sup'].forEach(k=>(r[INS_LIST[k]]||[]).forEach(x=>{sels.push({kind:k,nm:x.nm}); if(BAD.test(x.nm))names.add(x.nm);}));
 CHILD.forEach(c=>sels.push({kind:'fet',nm:c.nm}));
 W.slice().sort((a,b)=>b.sq-a.sq).slice(0,6).forEach(n=>sels.push({kind:'addr',i:n.i}));
 sels.forEach(sel=>{
  const a=insightRead(sel,r,g,o); if(!a.ok)return; seen++;
  a.pages.forEach(pg=>pg.paras.forEach(pa=>{paras++; say(pa.h+' '+pa.segs.map(s=>s.text).join(' '),p.nm+' '+(sel.nm||sel.i)+' '+pg.reg);}));
  const ctx=insightConversationContext(sel,r,g,o); if(!ctx)return;
  const c=ctx.cascade, rel=c?[].concat(c.ancestors,c.descendants).filter(n=>typeof n.nm==='string').slice(0,8).map(n=>'how does '+n.nm+' relate to it'):[];
  ['what sits above it','what sits under it','what is it','how does it work','how is it built','what is the opposite'].concat(rel).forEach(q=>{
   const an=insightConversationAnswer(ctx,q); if(!an)return; answers++;
   const t=an.segments.map(s=>s.text).join(' '); say(t,p.nm+' '+(sel.nm||sel.i)+' "'+q.replace(BAD,'x')+'"');
   ok(!t||!held(t,'reading'),'the spoken answer is not held: '+t.slice(0,120));});});
 if(surgeryRead){const x=surgeryRead(PEOPLE[0]&&{id:'ill',name:p.nm},r);
  if(x){['hyper','supercomplex'].forEach(k=>{}); surgeryLayers(x).forEach(l=>say(l.say,p.nm+' layer '+l.k));
   x.hyper={v:'Psychopathy'}; x.supercomplex={v:'Sociopathy and Narcissism'}; surgeryLayers(x).forEach(l=>say(l.say,'layer '+l.k));}}});
ok(names.size>0,'the roster really does produce these names: '+[...names].join(', '));
ok(seen>100&&paras>500&&answers>100,'read '+seen+' selections, '+paras+' paragraphs, '+answers+' answers');
ok(bad.size===0,bad.size+' lines name an illness: '+[...bad].slice(0,8).join('\n   '));
console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
