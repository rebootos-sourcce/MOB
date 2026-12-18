/* Screenshot harness. Renders source.html in a real Chromium at a given
   viewport and writes one PNG per tab, plus optional persona and depth.
   Run from the repo root:  node tools/shots.js [outdir] [width] [height] */
const {chromium}=require('playwright');
const path=require('path'), fs=require('fs');
const OUT=process.argv[2]||'shots';
const W=+(process.argv[3]||1600), H=+(process.argv[4]||1000);
/* THE BOOT IS A THREE SECOND SHEET. A fixed 1200ms wait after goto shot the
   boot logo instead of the page on every tab reached before the sheet
   cleared, measured 26 September on 1600-energy.png, the Body page. Wait for
   the booted class the same way every gate already does. */
const booted=async p=>{try{await p.waitForFunction(
  ()=>document.body.classList.contains('booted'),null,{timeout:12000});}
 catch(e){/* reduced motion clears it synchronously; a miss is not a failure */}};
/* THE LIST WAS FIVE AND THE PRODUCT HAS TEN SURFACES. Settings is integer 9
   and is not in TABDEF, so it was never shot, which made the account area the
   one surface whose first reviewer was the owner. Intake, knowledge, compass
   and settings are added; the integers are identity and are never renumbered,
   so they are written out rather than derived from a position. */
/* AND RITUAL WAS MISSING FROM IT, found at round QF. Flow is the one page
   this list did not carry, so the surface the owner judges by looking was the
   one surface no shot was ever taken of, which is the same hole Settings was
   in before it was added above. It is integer 10. */
/* 0 is the journal page, Discover since 23 October, so its shot is named for
   what a person sees. 15 is the Imprints page, Discover's second door since
   27 November, and is shot beside it. */
const TABS=[['discover',0],['imprints',15],['summary',1],['field',2],['energy',3],['analytics',4],
 ['intake',5],['knowledge',6],['compass',8],['settings',9],['ritual',10],
 ['masks',11],['intake-page',13],
 /* Energetics, 30 November: Top and the Registers on their own door */
 ['energetics',16]];
(async()=>{
 fs.mkdirSync(OUT,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const p=await b.newPage({viewport:{width:W,height:H}});
 const errs=[];
 p.on('pageerror',e=>errs.push(String(e.message)));
 await p.goto('file://'+path.resolve('source.html')+'?dev=1');
 await booted(p);
 await p.waitForTimeout(300);
 for(const [nm,i] of TABS){
  await p.evaluate(t=>{setTab(t);render&&render();},i);
  await p.waitForTimeout(700);
  await p.screenshot({path:`${OUT}/${W}-${nm}.png`,fullPage:false});
 }
 /* a loaded field reads differently from an empty one */
 await p.evaluate(()=>{loadP(3);setTab(2);render&&render();});
 await p.waitForTimeout(800);
 await p.screenshot({path:`${OUT}/${W}-field-loaded.png`});
 /* The light theme is 'snow', and switching it needs three things done
    together: S.theme, a body.snow class, and rebuildSwatches(). They exist
    only inside the button's click handler, so there is no applyTheme() to
    call. Clicking the real control is therefore the only honest capture.
    Setting S.theme alone leaves the palette dark, and the first version of
    this harness wrote that to disk as the light theme. The assert below
    fails the run rather than shipping the lie again. */
 /* SNOW IS THE DEFAULT SINCE 18 DECEMBER, rule 149 (LIGHT_HOME, ui/panels.js),
    so every shot above is already Snow and the one extra shot is the other
    lighting, Dark, taken through its own button the same honest way. The
    switch still has to change the body or the run fails. */
 const bg=()=>p.evaluate(()=>getComputedStyle(document.body).backgroundColor);
 const was=await p.evaluate(()=>S.theme), other=was==='snow'?'dark':'snow';
 const fromPx=await bg();
 const clicked=await p.evaluate(o=>{
  const b=[...document.querySelectorAll("#themes button")].find(x=>new RegExp('^'+o,'i').test(x.getAttribute("aria-label")||x.textContent));
  if(!b)return false; b.click(); return true;},other);
 if(!clicked){console.error('no '+other+' button found in #themes');process.exit(1);}
 await p.waitForTimeout(800);
 const toPx=await bg();
 if(fromPx===toPx){console.error('theme did not change: body stayed '+fromPx);process.exit(1);}
 await p.waitForTimeout(600);
 await p.screenshot({path:`${OUT}/${W}-${other}.png`});
 console.log('wrote '+(TABS.length+2)+' shots to '+OUT+'  '+was+' '+fromPx+' -> '+other+' '+toPx+(errs.length?'  JS ERRORS: '+errs.join(' | '):'  no JS errors'));
 await b.close();
})();
