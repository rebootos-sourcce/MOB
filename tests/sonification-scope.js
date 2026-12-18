/* THE SELECTION HARMONIC'S SCOPE, HEADLESS. engine/sonification.js sonifyScope,
   slice C of the Insight Panel brief, 4 December (R21 to R25, R23 above all:
   no invented frequency or aggregation formula).

   Every carrier must be a tone the product already registers: an address's
   releaseRegister tone, or a seat anchor. A parent sounds every distinct tone
   of its leaves, however many (EVERY TONE, 18 December), never a mean. Run from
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
    yes(a.carriers.every(c=>isRegistered(c,mode)),'every carrier is registered data '+JSON.stringify(sel&&{k:sel.kind,nm:sel.nm}));
    yes(a.carriers.every((c,i)=>i===0||a.carriers[i-1].hz<c.hz),'sorted and distinct');
    if(sel&&sel.o){
     const ids=sonifyPatternIds(sel.o);
     const tones=[...new Set(ids.map(i=>releaseRegister(BY[i],mode).hz).filter(h=>h!=null))].sort((x,y)=>x-y);
     /* every tone, however many: the same list for eight leaves and for forty */
     eq(hzOf(a),tones,'a parent is every distinct tone of its leaves '+sel.kind+' '+sel.nm);
     yes(a.carriers.every(c=>c.source!=='seat-anchor'),'a parent never swaps its leaves for seat anchors');
     if(tones.length<=8){ if(!seenSmall)seenSmall={sel,mode,r,p}; }
     else if(!seenBig)seenBig={sel,mode,r,p};
    }
    if(sel&&sel.kind==='fet'){
     seenFet=true;
     const fl=[...new Set(W.filter(n=>n.cf===sel.nm).map(n=>releaseRegister(n,mode).hz).filter(h=>h!=null))].sort((x,y)=>x-y);
     eq(hzOf(a),fl,'a child emotion is every distinct tone of its addresses '+sel.nm);}
    /* THE FIGURE: one address reads its own tone; any scope reads a figure
       inside its tones, and only an empty scope reads none */
    const fz=E.sonifyScopeHz(a);
    if(!a.carriers.length)eq(fz,null,'nothing sounding has no figure');
    else{
     yes(fz>=a.carriers[0].hz-0.01&&fz<=a.carriers[a.carriers.length-1].hz+0.01,'the figure sits inside its tones');
     if(a.carriers.length===1)eq(fz,Math.round(a.carriers[0].hz*100)/100,'a single tone is its own figure');}
   });
  });
 });
 yes(seenSmall,'a real parent with eight or fewer distinct tones exists in the roster');
 yes(seenBig,'a real parent over eight distinct tones exists in the roster, and it sounds them all');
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
 /* the field: seats holding charge, from the reading; silence when unread or empty */
 modes.forEach(m=>{
  full.forEach(({p,r})=>{
   const f=E.sonifyScope(null,r,m), want=r.seats.filter(s=>s.weight>0).map(s=>seatHz(s.seat)).sort((x,y)=>x-y);
   eq(hzOf(f),want,'field is the charged seats of '+p.nm);
   eq(f.kind,'field','field kind');
   eq(E.sonifyScope(undefined,r,m),f,'undefined selection is the field');
  });
  const b=E.sonifyScope(null,blank,m);
  eq([b.kind,hzOf(b)],['field',[]],'a blank field is silent');
  yes(b.why.length>0,'and says why');
  eq(hzOf(E.sonifyScope(null,{unread:true},m)),[],'an unread reading is silent');
  eq(hzOf(E.sonifyScope(null,null,m)),[],'no reading is silent');
  eq(hzOf(E.sonifyScope(null,full[0].r,m)),hzOf(E.sonifyScope({},full[0].r,m)),'an empty object is no selection');
 });
 yes(full.some(({r})=>E.sonifyScope(null,r,'linear').carriers.length>0),'some persona carries a field hum');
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
 /* THE FIGURE's arithmetic, by hand: even voices are the plain mean, weighted
    voices are weighted by power (level squared), and a weightless scope or a
    missing one is null */
 {const ev={carriers:[{hz:400},{hz:500},{hz:600}]};
  eq(E.sonifyScopeHz(ev),500,'even voices: the plain mean');
  const wt={carriers:[{hz:400,w:3},{hz:800,w:1}]};
  eq(E.sonifyScopeHz(wt),440,'weighted voices: (400*9+800*1)/10');
  eq(E.sonifyScopeHz({carriers:[]}),null,'empty');
  eq(E.sonifyScopeHz(null),null,'missing');}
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
