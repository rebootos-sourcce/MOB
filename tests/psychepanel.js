/* ============================================================
   THE PSYCHE PANEL IS GONE, AND ENERGY IS INSIDE ROOT ENERGETICS. 30 November.

   His words, looking at the Field's left rail: "The left-hand rail on the
   field where it says Psyche, I asked you to get rid of everything underneath
   that. Get rid of that, please. And then energy, merge with root
   energetics. And it will be nested under that tab. So a person will see
   their celestial and psychospiritual nested in there for now."

   This gate held the 18 November ruling it replaces, that the panel under
   Psyche was Matrix, Superego and Action and nothing else (201 checks, the
   history is in git and in DECISIONS.md, 18 November). It is the same gate
   on the same panel, rewritten to his new words rather than deleted, so the
   rail cannot drift back without a red line. In a real Chromium, at 1600 and
   at 390, on a blank profile and on a loaded one.

     A  NOTHING OF PSYCHE ON THE FIELD. No rail heading is shown, neither the
        word Psyche nor the word Energy is a heading, and Matrix, Superego and
        Action are gone with their hosts (#mx, #mxk, #mxcap, #amprows,
        #gaterows), read off the markup and not only the screen.
     B  NESTED. Root Energetics holds Celestial (#spirit) first and then
        Psychospiritual, the Awareness section moved whole: key soul, and
        every id it carried (#roots, #doms, #capD, #ar1, #ar2, #capA,
        #awsum) inside it.
     C  ONE ACCORDION INSIDE ANOTHER. Root Energetics opens closed. Opening it
        shows Celestial and a shut Psychospiritual: its grids hidden, its
        chevron down, its header not in the open colour, and its fold
        (#awsum) showing the domain and archetype chosen. Opening it shows
        the grids and hides the fold. The inner header stands on a hairline
        one section gap under Celestial, and the outer body ends on the same
        16 pixels every section ends on (CLAUDE.md, "Symmetry in space").
     D  THE SUMMARY IS WHO I AM TODAY. OVERRIDDEN 4 December, when the 27
        November Summary rebuild landed: his ruling strikes What is running
        and the masks from the Summary ("no What is running and no masks",
        DECISIONS.md, "The Summary is who I am today and what Source AI is
        seeing"), and the 30 November team's pick that kept them here was
        made without that unmerged ruling in sight. So on the Summary the
        Psyche heading and What is running are absent, and the old level
        rail (Celestial, Root, Domain, Archetype) is replaced by the stack of
        bars, #sumstack (ui/sumstack.js), held by tests/sumtalk.js and
        tests/unpack.js.
     E  AN OLD STORE. A browser carrying the removed sections' keys loads
        without an error.
     F  THE CHAIN'S MEANING HAS ITS CALLER. Carried from the gate this one
        replaces, where it landed 29 November: the info rail's Chain header
        asks for the meaning table's "chain" entry (railChain, ui/inforail.js),
        so the entry is in the table only while the Field's page asks for it.

   Run from the repo root:
     NODE_PATH=/opt/node22/lib/node_modules node tests/psychepanel.js
   ATUNED_FILE=path/to/other.html runs another build through the same gate.
   Checked against the build from before this change first: it fails there
   on A, B and C by name. The count is read off the run and held by
   tests/floors.json.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const J=JSON.stringify;
const booted=async p=>{
 try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
 try{await p.waitForTimeout(600);
  await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
  await p.waitForTimeout(120);}catch(e){}};
const IDS=['spirit','roots','doms','capD','ar1','ar2','capA','awsum'];
const GONE=['mx','mxk','mxcap','amprows','gaterows'];
/* press a section's own header, the way a person does, and only if it is not
   already in the state asked for */
const SET=`window.__set=function(k,on){var s=document.querySelector('#lpanel .lsec[data-sec='+k+']');
 if(s&&s.classList.contains('open')!==on){
  var control=k==='soul'?s.querySelector('#awsum .aw-r'):s.querySelector(':scope>.lsec-hd');
  if(!control)throw Error('missing section control '+k); control.click();
 }};
window.__shown=function(el){return !!el&&getComputedStyle(el).display!=='none'&&el.getBoundingClientRect().height>0;};`;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 const SEED=require('./seed.js');

 for(const [W,H] of [[1600,1000],[390,844]]){
  const ctx=await browser.newContext({viewport:{width:W,height:H},reducedMotion:'reduce'});
  const page=await ctx.newPage();
  const errs=[]; page.on('pageerror',e=>errs.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,140));});
  await page.addInitScript(SEED.FULL_SIGHT); await page.addInitScript(SEED.LCOL_SEED);
  await page.addInitScript(SET);
  await page.goto(FILE,{waitUntil:'load'}); await booted(page);
  const derek=await page.evaluate(()=>PEOPLE.findIndex(x=>x.nm==='Derek'));

  for(const [st,idx] of [['blank',0],['loaded',derek]]){
   const tag=W+' '+st+': ';
   await page.evaluate(i=>{loadP(i);setTab(TAB.FIELD);render();window.__set('energetics',false);window.__set('soul',false);},idx);
   await page.waitForTimeout(300);

   /* ---------------- A ---------------- */
   const A=await page.evaluate(G=>({
    heads:[...document.querySelectorAll('#lpanel .rblk')].filter(window.__shown).map(h=>h.textContent.trim()),
    psyche:[...document.querySelectorAll('#lpanel .rblk')].filter(h=>/^(Psyche|Energy)$/.test(h.textContent.trim())&&window.__shown(h)).length,
    ids:G.filter(i=>document.getElementById(i)),
    keys:['matrix','superego','gates'].filter(k=>document.querySelector('.lsec[data-sec='+k+']')),
    names:[...document.querySelectorAll('#lpanel .lsec-hd')].filter(window.__shown).map(h=>h.textContent.trim())
     .filter(t=>/^(Matrix|Superego|Action|Awareness)$/.test(t))}),GONE);
   ok(A.heads.length===0&&A.psyche===0,'A '+tag+'no rail heading is shown on the Field, got '+J(A.heads));
   ok(A.ids.length===0&&A.keys.length===0,'A '+tag+'Matrix, Superego and Action are gone with their hosts, left '+J(A.ids.concat(A.keys)));
   ok(A.names.length===0,'A '+tag+'no section header on the Field reads Matrix, Superego, Action or Awareness, got '+J(A.names));

   /* ---------------- B ---------------- */
   const B=await page.evaluate(I=>{
    const re=document.querySelector('#lpanel .lsec[data-sec=energetics]'), so=document.querySelector('.lsec[data-sec=soul]');
    const bd=re&&re.querySelector(':scope>.lsec-bd');
    return {inside:!!(bd&&so&&so.parentElement===bd), out:I.filter(i=>!(re&&re.contains(document.getElementById(i)))),
     first:!!(bd&&document.getElementById('spirit')&&(document.getElementById('spirit').compareDocumentPosition(so)&Node.DOCUMENT_POSITION_FOLLOWING)),
     name:so?so.querySelector(':scope>.lsec-hd').textContent.trim():'', mark:!!(so&&so.querySelector(':scope>.lsec-hd svg')),
     outer:re?re.querySelector(':scope>.lsec-hd').textContent.trim():''};},IDS);
   ok(B.inside&&B.outer==='Root Energetics','B '+tag+'Psychospiritual is a section inside Root Energetics\' own body, '+J({inside:B.inside,outer:B.outer}));
   ok(B.out.length===0,'B '+tag+'every id the two carried is inside Root Energetics, outside: '+J(B.out));
   ok(B.first&&B.name==='Psychospiritual'&&B.mark,'B '+tag+'Celestial comes first and Psychospiritual after it, with its mark, got '+J(B.name));

   /* ---------------- C ---------------- */
   const C0=await page.evaluate(()=>({re:document.querySelector('.lsec[data-sec=energetics]').classList.contains('open'),
    grids:window.__shown(document.getElementById('doms'))}));
   ok(!C0.re&&!C0.grids,'C '+tag+'Root Energetics opens closed and nothing inside it shows');
   await page.evaluate(()=>window.__set('energetics',true)); await page.waitForTimeout(120);
   const C1=await page.evaluate(()=>{
    const re=document.querySelector('.lsec[data-sec=energetics]'), so=document.querySelector('.lsec[data-sec=soul]');
    const oh=re.querySelector(':scope>.lsec-hd'), ih=so.querySelector(':scope>.lsec-hd');
    const lvl=re.querySelector(':scope>.lsec-bd>.re-lvl'), sp=document.getElementById('spirit');
    const cs=getComputedStyle(so), rb=re.querySelector(':scope>.lsec-bd');
    const before=so.classList.contains('open'); ih.click();
    const plain=ih.tagName!=='BUTTON'&&ih.getAttribute('role')==='heading'&&!ih.querySelector('i')&&
     !ih.hasAttribute('aria-expanded')&&so.classList.contains('open')===before;
    return {celestial:window.__shown(lvl)&&lvl.textContent.trim()==='Celestial', spirit:window.__shown(sp),
     soulOpen:so.classList.contains('open'), grids:window.__shown(so.querySelector(':scope>.lsec-bd')),
     fold:window.__shown(document.getElementById('awsum'))?document.querySelectorAll('#awsum .aw-r').length:0,
     plain:plain, outerControl:oh.tagName==='BUTTON'&&!!oh.querySelector('i')&&oh.getAttribute('aria-expanded')==='true',
     gap:Math.round(so.getBoundingClientRect().top-sp.getBoundingClientRect().bottom),
     line:cs.borderTopStyle==='solid'&&parseFloat(cs.borderTopWidth)>=1,
     pad:parseFloat(getComputedStyle(rb).paddingBottom)};});
   ok(C1.celestial&&C1.spirit,'C '+tag+'open, Root Energetics shows Celestial over the birth data');
   ok(!C1.soulOpen&&!C1.grids&&C1.fold===2,'C '+tag+'and Psychospiritual shut, its grids hidden and its fold showing two lines, '+J({open:C1.soulOpen,grids:C1.grids,fold:C1.fold}));
   ok(C1.plain&&C1.outerControl,'C '+tag+'Psychospiritual is a noninteractive heading, Root Energetics keeps its real control');
   ok(C1.line&&C1.gap>=14&&C1.gap<=18&&C1.pad===0,'C '+tag+'the inner header stands on a hairline one section gap under Celestial, '+J({gap:C1.gap,line:C1.line,pad:C1.pad}));
   await page.evaluate(()=>window.__set('soul',true)); await page.waitForTimeout(120);
   const C2=await page.evaluate(()=>{const so=document.querySelector('.lsec[data-sec=soul]');
    return {grids:window.__shown(document.getElementById('doms'))&&window.__shown(document.getElementById('ar1')),
     fold:window.__shown(document.getElementById('awsum')), controls:[...document.querySelectorAll('#awsum .aw-r')].filter(window.__shown).length,
     doms:document.querySelectorAll('#doms .ib').length, arcs:document.querySelectorAll('#ar1 .ib').length,
     pad:parseFloat(getComputedStyle(so.querySelector(':scope>.lsec-bd')).paddingBottom)};});
   ok(C2.grids&&C2.fold&&C2.controls===2&&C2.doms===19&&C2.arcs===12,'C '+tag+'opened from a summary line, grids show whole and both toggles remain available, '+J(C2));
   ok(C2.pad===16,'C '+tag+'and the inner body ends on the 16 pixels every section ends on, got '+C2.pad);
   await page.evaluate(()=>{window.__set('soul',false);window.__set('energetics',false);});
   const shut=await page.evaluate(()=>!document.querySelector('.lsec[data-sec=soul]').classList.contains('open')&&!document.querySelector('.lsec[data-sec=energetics]').classList.contains('open'));
   ok(shut,'C '+tag+'the summary line closes its grids and Root Energetics closes normally');

   /* ---------------- D ---------------- */
   await page.evaluate(()=>{setTab(TAB.SUMMARY);render();}); await page.waitForTimeout(300);
   const D=await page.evaluate(()=>{
    const h=[...document.querySelectorAll('#lpanel .rblk')].filter(x=>x.textContent.trim()==='Psyche')[0];
    const run=document.querySelector('.lsec[data-sec=run]');
    return {head:window.__shown(h), run:window.__shown(run), empty:!!run&&run.classList.contains('sum-empty'),
     lvls:[...document.querySelectorAll('#lpanel .sum-lvl')].filter(window.__shown).map(x=>x.textContent.trim())};});
   ok(!D.head&&!D.run,'D '+tag+'on the Summary, neither What is running nor its Psyche heading is shown, '+J(D));
   ok(D.lvls.length===0,'D '+tag+'the Summary\'s old level rail is gone, the stack stands in its place, got '+J(D.lvls));
  }
  /* ---------------- F ---------------- */
  const F=await page.evaluate(()=>{
   var asked={}, orig=window.unpackOf;
   window.unpackOf=function(t,c){var k=unpackKey(t,c); if(k)asked[k]=1; return orig.apply(this,arguments);};
   /* CHANGED 26 December, owner: the panel starts blank and the Chain waits for a pick, so one is picked */
   try{setTab(TAB.FIELD); const o=(computeSeen().sabs||[])[0]; if(o)INS_SEL={kind:'sab',nm:o.nm}; render();}finally{window.unpackOf=orig; INS_SEL=null;}
   return {inTable:Object.prototype.hasOwnProperty.call(unpackAll(),'chain'), asked:!!asked.chain};});
  ok(F.inTable&&F.asked,'F '+W+': the chain\'s entry is in the table and the page asks for it, drawing the Field\'s rail, '+J(F));
  ok(errs.length===0,'A '+W+': no page error, saw '+J(errs.slice(0,3)));
  await ctx.close();
 }

 /* ---------------- E ---------------- */
 {
  const STALE={'lcol':'open','sec.superego':'1','sec.gates':'1','sec.matrix':'1',
   'opensec':J({left:{superego:1,gates:1,matrix:1,soul:1},right:{you:1}})};
  const ctx=await browser.newContext({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
  const page=await ctx.newPage();
  const errs=[]; page.on('pageerror',e=>errs.push(e.message)); page.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,140));});
  await page.addInitScript(SEED.FULL_SIGHT); await page.addInitScript(SET);
  await page.addInitScript(`(function(){try{var s=${J(STALE)};Object.keys(s).forEach(function(k){localStorage.setItem(k,s[k]);});}catch(e){}})();`);
  await page.goto(FILE,{waitUntil:'load'}); await booted(page);
  await page.evaluate(()=>{loadP(0);setTab(TAB.FIELD);render();window.__set('energetics',true);window.__set('energetics',false);render();});
  ok(errs.length===0,'E an old store with the removed sections\' keys loads without an error, saw '+J(errs.slice(0,3)));
  await ctx.close();
 }

 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);
})().catch(e=>{console.log('FATAL',e.stack||e);process.exit(1);});
