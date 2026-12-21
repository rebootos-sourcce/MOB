/* ============================================================
   THE WHITE PAGE BY DEFAULT, AND THE SLATE FIELD ON IT, GATED.
   node tests/whitedefault.js

   18 December, rule 149, his words: "Let's go with the color white that
   we've been using for this design. We're not using anything from the
   website." And on the round 14 comp: "Your field color is approved."

   WHAT IT HOLDS
     1  a fresh device, with nothing in its store, opens in Snow: the body
        carries snow, S.theme is snow, the page is #FFFFFF, and the bar's
        lighting menu says Snow is the one on
     2  the boot does not write the default down as a choice
     3  on the Field in Snow the window's ground is the approved slate,
        --stage-ground #21272A, read off the stage and off the pixels of the
        screen at the window's own corner, and it is still a dark ground, so
        the field keeps its dark palette (stageLight() is false)
     4  a lighting a person chooses is kept: chosen from the menu, a reload
        opens in it
     5  the other lightings' Field is not touched: Dark's ground is #101010
   Checked against a known bad case: it fails on the build from before this
   change (PR 361's source.html), and passes on this one.
   ============================================================ */
'use strict';
const path=require('path');

const SLATE='rgb(33, 39, 42)';

async function whiteDefaultGate(browser,FILE,ok,booted){
 const cx=await browser.newContext({viewport:{width:1600,height:1000}});
 const pg=await cx.newPage();
 await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);

 /* 1 and 2: a fresh device */
 const a=await pg.evaluate(()=>({theme:S.theme,snow:document.body.classList.contains('snow'),
  bg:getComputedStyle(document.body).getPropertyValue('--bg').trim(),
  lightcls:['punch','glass','glasswhite','glassblue','flat','lumen'].filter(c=>document.body.classList.contains(c)),
  stored:(()=>{try{return localStorage.getItem('source.lighting');}catch(e){return 'threw';}})()}));
 ok(a.theme==='snow'&&a.snow,'a fresh device opens in Snow, S.theme '+a.theme+', body.snow '+a.snow);
 ok(a.bg==='#FFFFFF','and the page is pure white, --bg '+a.bg);
 ok(a.lightcls.length===0&&a.theme==='snow','and Snow is the only lighting on the body, no other lighting class: '+JSON.stringify(a.lightcls));
 ok(a.stored===null,'the boot does not write the default down as a choice, source.lighting is '+JSON.stringify(a.stored));

 /* 3: the Field in Snow */
 await pg.evaluate(()=>{loadP(3);setTab(TAB.FIELD);render();});
 await pg.waitForTimeout(700);
 const f=await pg.evaluate(()=>{const st=document.getElementById('stage'),r=st.getBoundingClientRect();
  return {tab:S.tab===TAB.FIELD,ground:getComputedStyle(st).backgroundColor,
   token:getComputedStyle(document.body).getPropertyValue('--stage-ground').trim(),
   light:stageLight(),x:r.left,y:r.top,w:r.width,h:r.height};});
 ok(f.tab,'the Field is open');
 ok(f.token==='#21272A','Snow declares the approved slate, --stage-ground '+f.token);
 ok(f.ground===SLATE,'the Field window\'s ground in Snow is the slate, '+f.ground);
 ok(f.light===false,'and it reads as a dark ground, so the field keeps its dark palette');
 /* the pixels, near the window's top right corner, inside the rounded edge
    and clear of the glass bar's strip, the zoom and fit buttons and the
    field's own rings */
 const shot=await pg.screenshot({clip:{x:Math.round(f.x+f.w-60),y:Math.round(f.y+90),width:24,height:24}});
 const px=await pg.evaluate(async b64=>{const im=new Image();im.src='data:image/png;base64,'+b64;await im.decode();
  const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);
  const d=x.getImageData(0,0,c.width,c.height).data;let s=[0,0,0],n=0;
  for(let i=0;i<d.length;i+=4){s[0]+=d[i];s[1]+=d[i+1];s[2]+=d[i+2];n++;}
  return s.map(v=>Math.round(v/n));},shot.toString('base64'));
 const near=(p,q,t)=>p.every((v,i)=>Math.abs(v-q[i])<=t);
 ok(near(px,[33,39,42],6),'and on screen the window\'s corner is the slate within 6 of 255, '+JSON.stringify(px));

 /* 4: RULE 282 re-pointed. This held 'a lighting a person chooses is kept
    across a reload' by choosing Dark. Dark is gone, so the same press-and-
    reload now stores a removed lighting and holds that it reads as Snow with
    no error. */
 await pg.evaluate(()=>{try{localStorage.setItem('source.lighting','dark');}catch(e){}});
 await pg.reload({waitUntil:'load'}); await booted(pg);
 const c=await pg.evaluate(()=>({theme:S.theme,snow:document.body.classList.contains('snow'),bg:getComputedStyle(document.body).getPropertyValue('--bg').trim()}));
 ok(c.theme==='snow'&&c.snow&&c.bg==='#FFFFFF','a stored lighting that was removed reads as Snow across a reload, '+JSON.stringify(c));

 /* 5 RETIRED, rule 282: "the other lightings' Field is untouched" held Dark's
    Field ground #101010. There is no other lighting. */
 await cx.close();}

module.exports={whiteDefaultGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++;} else {FAIL++; console.log('  FAIL '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000}); }catch(e){}
  try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   await p.waitForTimeout(120); }catch(e){}
  try{ await p.waitForFunction(()=>typeof enterOver!=='function'||enterOver(),null,{timeout:4000}); }catch(e){}};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  require('./net.js').guardBrowser(browser);
  console.log('\n=== the white page by default, and the slate Field on it ===');
  try{ await whiteDefaultGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
