/* THE SELECTION HARMONIC'S SCOPE, HEADLESS. engine/sonification.js sonifyScope,
   slice C of the Insight Panel brief, 4 December (R21 to R25, R23 above all:
   no invented frequency or aggregation formula).

   Every carrier must be a tone the product already registers: an address's
   releaseRegister tone, or a seat anchor. A parent over the fitting cap of
   eight distinct tones falls back to seat anchors, never to a mean. Run from
   the repo root:  node tests/sonification-scope.js
   tests/engine.js runs it too, with the engine it already holds. */
function runScope(E){
 const {S,CHARGES,PEOPLE,SINAMES,LAWSET,compute,buildSoul,W,BY,NODES,CHILD,INS_LIST,FLOWSEAT,PMBANDS,releaseRegister,seatHz,sonifyPatternIds}=E;
 let checks=0;
 const eq=(a,b,m)=>{checks++;if(JSON.stringify(a)!==JSON.stringify(b))throw Error(m+': '+JSON.stringify(a)+' != '+JSON.stringify(b));};
 const yes=(a,m)=>{checks++;if(!a)throw Error(m);};
 function load(p){
  S.doms=[p.dom];S.arcs=[p.a1,p.a2];S.roots=[];buildSoul();
  CHARGES.forEach(c=>{S.charge[c]=p.c[c]||0;S.replace[c]=(p.rep&&p.rep[c])||0;});
  const LS=LAWSET[p.nm]||{_:E.LAW_DEFAULT};
  SINAMES.forEach(l=>S.law[l]=LS[l]!==undefined?LS[l]:LS._);
  SINAMES.forEach(l=>{E.LAW_UNSET[l]=false;});
  return compute();}
 yes(typeof E.sonifyScope==='function','sonifyScope is exported');
 const modes=['linear','harmonic'];
 const seatAnchors=new Set(FLOWSEAT.map(s=>s.hz));
 const hzOf=(sc)=>sc.carriers.map(c=>c.hz);
 const isRegistered=(c,mode)=>c.source==='seat-anchor'?seatAnchors.has(c.hz)
  :(()=>{const n=BY[c.id];return !!n&&releaseRegister(n,mode).hz===c.hz;})();
 /* a loaded reading with charge, and a blank one */
 const full=PEOPLE.map(p=>({p,r:load(p)})).filter(x=>!x.r.unread);
 yes(full.length>0,'at least one persona reads');
 const blank=(()=>{CHARGES.forEach(c=>{S.charge[c]=0;S.replace[c]=0;});return compute();})();
 /* every selection, every persona, both modes: each carrier is registered, the
    cap holds, and the answer is the same twice */
 let seenSmall=null,seenBig=null,seenFet=false;
 full.forEach(({p,r})=>{
  load(p);
  modes.forEach(mode=>{
   const sels=[];
   ['sab','cx','hy','sup'].forEach(k=>(r[INS_LIST[k]]||[]).forEach(o=>sels.push({kind:k,nm:o.nm,o})));
   CHILD.forEach(c=>sels.push({kind:'fet',nm:c.nm}));
   W.forEach(n=>sels.push({kind:'addr',i:n.i}));
   E.BANDS.forEach(b=>sels.push({kind:'seat',nm:b}));
   sels.push(null);
   sels.forEach(sel=>{
    const a=E.sonifyScope(sel&&{kind:sel.kind,nm:sel.nm,i:sel.i},r,mode), b=E.sonifyScope(sel&&{kind:sel.kind,nm:sel.nm,i:sel.i},r,mode);
    eq(a,b,'deterministic');
    yes(a.carriers.length<=8,'cap of eight');
    yes(a.carriers.every(c=>isRegistered(c,mode)),'every carrier is registered data '+JSON.stringify(sel&&{k:sel.kind,nm:sel.nm}));
    yes(a.carriers.every((c,i)=>i===0||a.carriers[i-1].hz<c.hz),'sorted and distinct');
    if(sel&&sel.o){
     const ids=sonifyPatternIds(sel.o);
     const distinct=new Set(ids.map(i=>releaseRegister(BY[i],mode).hz)).size;
     if(distinct<=8){
      eq(hzOf(a),[...new Set(ids.map(i=>releaseRegister(BY[i],mode).hz))].sort((x,y)=>x-y),'small parent is its leaves');
      if(!seenSmall)seenSmall={sel,mode,r,p};
     }else{
      yes(a.carriers.every(c=>c.source==='seat-anchor'),'big parent uses seat anchors only');
      eq(new Set(hzOf(a)),new Set(ids.map(i=>seatHz(BY[i].b)).filter(h=>h!=null)),'big parent is the distinct seats of its leaves');
      yes(a.carriers.length<=7,'seven seat anchors at most');
      if(!seenBig)seenBig={sel,mode,r,p};
     }
    }
    if(sel&&sel.kind==='fet')seenFet=true;
   });
  });
 });
 yes(seenSmall,'a real parent with eight or fewer distinct tones exists in the roster');
 yes(seenBig,'a real parent over eight distinct tones exists in the roster');
 yes(seenFet,'child emotions resolve');
 /* an address is its own register tone, and moves with the mode */
 {const n=W[0];
  modes.forEach(m=>{const a=E.sonifyScope({kind:'addr',i:n.i},full[0].r,m);
   eq([a.kind,a.carriers.length,a.carriers[0].hz,a.carriers[0].id,a.key.indexOf('address:'+n.i)],['address',1,releaseRegister(n,m).hz,n.i,0],'address scope '+m);});
  eq(E.sonifyScope({kind:'atom',nm:'Imprint',i:n.i},full[0].r,'linear').carriers,E.sonifyScope({kind:'addr',i:n.i},full[0].r,'linear').carriers,'an imprint sits at its address');
  yes(E.sonifyScope({kind:'addr',i:n.i},full[0].r,'linear').key!==E.sonifyScope({kind:'addr',i:n.i},full[0].r,'harmonic').key||
   releaseRegister(n,'linear').hz===releaseRegister(n,'harmonic').hz,'the key follows the tone, so a mode change crossfades');}
 /* a seat is its anchor, by the band name an address carries */
 FLOWSEAT.forEach(s=>{
  const b=s.k==='eye'?'3rd Eye':PMBANDS.find(x=>x.k===s.k).b;
  modes.forEach(m=>{const a=E.sonifyScope({kind:'seat',nm:b},full[0].r,m);
   eq([a.kind,hzOf(a),a.carriers[0].source,a.carriers[0].id],['seat',[s.hz],'seat-anchor',s.k],'seat anchor '+b);});});
 /* THE FIELD IS THE PERSON'S OWN, 31 December (engine/sonification.js): the
    heaviest few places, each at its own register tone, voiced by CQ; silence
    when unread or nothing held */
 modes.forEach(m=>{
  full.forEach(({p,r})=>{
   load(p);
   const f=E.sonifyScope(null,r,m), top=r.carrying.slice().sort((x,y)=>y.sq-x.sq||x.i-y.i)[0];
   yes(f.carriers.length>=1&&f.carriers.length<=5,'a few places, '+p.nm+' '+f.carriers.length);
   yes(f.carriers.every(c=>r.carrying.some(n=>n.i===c.id)&&releaseRegister(BY[c.id],m).hz===c.hz&&c.w>0),'each is a held place at its own unmoved tone, '+p.nm);
   eq(f.carriers.slice().sort((x,y)=>y.w-x.w)[0].id,top.i,'the heaviest place is the loudest, '+p.nm);
   yes(f.carriers.every((c,i)=>!i||c.hz-f.carriers[i-1].hz>=21),'no two tones are close enough to be one, '+p.nm);
   eq(f.kind,'field','field kind');
   eq(E.sonifyScope(undefined,r,m),f,'undefined selection is the field');
   eq(E.sonifyScope(null,load(p),m),f,'one person is one sound every time, '+p.nm);
  });
  const heard=full.map(({p})=>hzOf(E.sonifyScope(null,load(p),m)).join(' '));
  yes(new Set(heard).size>=full.length-2,'people sound different: '+new Set(heard).size+' sets for '+full.length);
  /* coherence is heard: the same charge read at a low and a high CQ */
  const src=full.reduce((a,x)=>x.r.carrying.length>a.r.carrying.length?x:a), r0=load(src.p);
  const at=cq=>E.sonifyScope(null,Object.assign({},r0,{CQ:cq,complete:true}),m), lo=at(5), hi=at(95);
  yes(lo.rough>0.9&&hi.rough<0.1,'low CQ is rough and high CQ is smooth, '+lo.rough+' '+hi.rough);
  yes(lo.carriers.length>hi.carriers.length,'low CQ crowds the chord, '+lo.carriers.length+' over '+hi.carriers.length);
  const near=sc=>Math.min.apply(null,sc.carriers.slice(1).map((c,i)=>c.hz/sc.carriers[i].hz));
  yes(near(hi)>=1.23&&near(lo)<near(hi),'high CQ is open, low CQ closer, '+near(hi).toFixed(3)+' '+near(lo).toFixed(3));
  yes(lo.key!==hi.key,'and the key follows, so a switch is heard');
  eq(E.sonifyScope(null,Object.assign({},r0,{complete:false,answered:1,CQ:5}),m).rough,0.5,'a CQ still waiting on laws is not read as low');
  const b=E.sonifyScope(null,blank,m);
  eq([b.kind,hzOf(b)],['field',[]],'a blank field is silent');
  yes(b.why.length>0,'and says why');
  eq(E.sonifyScope(null,{unread:false,carrying:[]},m).why,'nothing held','read and nothing held says so');
  eq(hzOf(E.sonifyScope(null,{unread:true},m)),[],'an unread reading is silent');
  eq(hzOf(E.sonifyScope(null,null,m)),[],'no reading is silent');
  eq(hzOf(E.sonifyScope(null,full[0].r,m)),hzOf(E.sonifyScope({},full[0].r,m)),'an empty object is no selection');
 });
 load(full[0].p);
 /* a kind with no leaves keeps the field and says so; it never guesses */
 {const r=full[0].r, f=E.sonifyScope(null,r,'linear');
  [{kind:'law',nm:SINAMES[0]},{kind:'mask',nm:E.MASKS[0].nm},{kind:'dom',nm:E.DOMAINS[0].nm},{kind:'arch',nm:E.ARCH[0].nm},
   {kind:'core'},{kind:'path',nm:'Compass'},{kind:'bal',nm:'Balance'},{kind:'gates',nm:'Awareness'},{kind:'pole',nm:'x'},{kind:'zzz'}]
   .forEach(sel=>{const a=E.sonifyScope(sel,r,'linear');
    eq([a.kind,a.key,hzOf(a)],[f.kind,f.key,hzOf(f)],'leafless '+sel.kind+' keeps the field');
    yes(/no leaves/.test(a.why),'and says so: '+sel.kind);});}
 /* a pattern that is gone, or a record not read, is the field and says so; never a guess */
 {const r=full[0].r;
  const g=E.sonifyScope({kind:'sab',nm:'No Such Saboteur'},r,'linear');
  eq([g.kind,hzOf(g)],['field',hzOf(E.sonifyScope(null,r,'linear'))],'a gone pattern');
  yes(/not in this reading/.test(g.why),'says it is gone');
  eq(E.sonifyScope({kind:'cx',nm:'x'},{unread:true},'linear').kind,'field','an unread record has no patterns');
  eq(E.sonifyScope({kind:'addr',i:0},r,'linear').kind,'field','an address that does not exist');
  eq(E.sonifyScope({kind:'addr',i:113},r,'linear').kind,'field','an address past the table');
  eq(E.sonifyScope({kind:'seat',nm:'Nowhere'},r,'linear').kind,'field','a seat that does not exist');}
 /* the four field anchors carry their registered tones; an address with none contributes nothing */
 {NODES.filter(n=>/^Field/.test(n.b)).forEach(n=>{
   const a=E.sonifyScope({kind:'addr',i:n.i},full[0].r,'linear'), reg=releaseRegister(n,'linear');
   eq(hzOf(a),reg.hz==null?[]:[reg.hz],'field anchor '+n.i+' is exactly what is registered');});
  /* leaves that are not somatic never reach a seat anchor */
  const anchorLeaf={kind:'sab',nm:'x',parts:[{i:109,b:'Field',sq:1},{i:110,b:'Field',sq:1}]};
  const fake={unread:false,sabs:[anchorLeaf],seats:[]};
  const a=E.sonifyScope({kind:'sab',nm:'x'},fake,'linear');
  eq(hzOf(a),[releaseRegister(BY[109],'linear').hz,releaseRegister(BY[110],'linear').hz].sort((x,y)=>x-y),'a parent of anchors sounds its anchors');}
 /* modes: an invalid mode is refused, and the seat answers do not depend on the mode */
 [null,'unknown','HARMONIC',undefined].forEach(m=>eq(E.sonifyScope({kind:'addr',i:1},full[0].r,m),null,'invalid mode'));
 eq(hzOf(E.sonifyScope({kind:'seat',nm:'Heart'},full[0].r,'linear')),hzOf(E.sonifyScope({kind:'seat',nm:'Heart'},full[0].r,'harmonic')),'a seat anchor is mode free');
 /* nothing in the canon moves */
 const snap=JSON.stringify([NODES,FLOWSEAT]);
 E.sonifyScope({kind:'sab',nm:'x'},full[0].r,'linear');
 eq(JSON.stringify([NODES,FLOWSEAT]),snap,'no canonical mutation');
 return {checks};
}
if(require.main===module){
 const E=require(require('path').resolve(process.env.ENGINE||'engine.js'));
 try{const r=runScope(E);console.log('sonification scope: '+r.checks+' assertions');}
 catch(e){console.log('  FAIL  '+e.message);process.exit(1);}
}
module.exports=runScope;
