/* THE FIELD'S BACKGROUND ANSWERS TO COHERENCE. node tests/fieldwash.js
   Real Chromium, from the repo root, NODE_PATH at a playwright install.

   The board's field-background item, 14 November, his ask: as a person
   becomes more coherent or decoherent, the Field's background responds.
   drawAura in ui/wheel.js was already sized by CQ and thickened by DQ; it
   now also takes its centre colour from coherence (auraHue, on the core's
   own ramp) and its tempo from decoherence (AURA_PH, DQ's rate). This gate
   holds both, and the two places they must stay silent.

     FW1  an unread field, and a field whose intake is still filling, keep
          the accent: a partial CQ counts up from nought and is not a reading
     FW2  a complete field at CQ 76 or over gets exactly the accent it had
     FW3  a complete field under fifty runs warm: red over blue, and lower
          coherence redder than higher
     FW4  the painted wash agrees: the centre of the canvas is warmer on
          Gordon (CQ 17) than on Rosa (CQ 97)
     FW5  the drift is faster on a heavier shadow, from the same clock
     FW6  reduced motion pins the phase, so the wash paints once

   Checked against the known bad case first: on the build before this change
   FW3, FW4 and FW5 fail, and every check passes on the change. */
const {chromium}=require('playwright');
const path=require('path');
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 for(const [W,H] of [[1600,1000],[390,844]]){
  const tag=W+': ';
  const pg=await browser.newPage({viewport:{width:W,height:H}});
  const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto(FILE,{timeout:90000});
  try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  const at=nm=>pg.evaluate(nm=>{
   var i=PEOPLE.findIndex(x=>x.nm===nm); loadP(i<0?0:i); setTab(TAB.FIELD); render();
   var r=compute(), hue=typeof auraHue==='function'?auraHue(r):null, g=GOLDC();
   AURA_SIG=null; drawAura(r);
   var c=document.getElementById('bgaura'), x=c.getContext('2d'), w=c.width, h=c.height, s=[0,0,0], n=0;
   for(var dy=-20;dy<=20;dy+=10)for(var dx=-20;dx<=20;dx+=10){
    var d=x.getImageData((w>>1)+dx,(h>>1)+dy,1,1).data; s[0]+=d[0];s[1]+=d[1];s[2]+=d[2];n++;}
   return {cq:r.CQ,dq:r.DQ,complete:r.complete,unread:r.unread,hue:hue,gold:g,px:s.map(v=>v/n)};},nm);

  /* FW1. 'You' is the blank profile: unread. The hue for a forged incomplete
     reading at a low CQ, the case a person mid intake is, is the accent. */
  const un=await at('You');
  ok(un.hue&&JSON.stringify(un.hue)===JSON.stringify(un.gold),'FW1: '+tag+'an unread field keeps the accent, '+JSON.stringify(un));
  const part=await pg.evaluate(()=>{var r=Object.assign({},compute(),{CQ:9,complete:false});
   return {hue:typeof auraHue==='function'?auraHue(r):null,gold:GOLDC()};});
  ok(part.hue&&JSON.stringify(part.hue)===JSON.stringify(part.gold),'FW1: '+tag+'an intake still filling keeps the accent at CQ 9, '+JSON.stringify(part));

  /* FW2 and FW3 */
  const rosa=await at('Rosa'), gor=await at('Gordon'), ana=await at('Ana');
  ok(rosa.complete&&rosa.cq>=76&&JSON.stringify(rosa.hue)===JSON.stringify(rosa.gold),'FW2: '+tag+'Rosa at CQ '+rosa.cq.toFixed(1)+' gets exactly the accent, '+JSON.stringify({hue:rosa.hue,gold:rosa.gold}));
  ok(gor.hue&&gor.hue[0]>gor.hue[2]&&ana.hue&&ana.hue[0]>ana.hue[2],'FW3: '+tag+'under fifty the centre runs warm, red over blue, '+JSON.stringify({gordon:gor.hue,ana:ana.hue}));
  ok(gor.hue&&ana.hue&&(gor.hue[0]-gor.hue[2])>(ana.hue[0]-ana.hue[2]),'FW3: '+tag+'and lower coherence is the redder, Gordon '+gor.cq.toFixed(1)+' against Ana '+ana.cq.toFixed(1));

  /* FW4. What reached the canvas, not what the function returned. */
  const warm=p=>p[0]-p[2];
  ok(warm(gor.px)>warm(rosa.px),'FW4: '+tag+'the painted centre is warmer on Gordon than on Rosa, '+JSON.stringify({gordon:gor.px.map(Math.round),rosa:rosa.px.map(Math.round)}));

  /* FW5. Ten seconds of the Field's clock, from the same phase, on each. */
  const step=nm=>pg.evaluate(nm=>{
   var i=PEOPLE.findIndex(x=>x.nm===nm); loadP(i); setTab(TAB.FIELD); render();
   if(typeof AURA_PH!=='object')return null;
   var r=compute(), t0=S.t; AURA_PH.v=0; AURA_PH.at=t0;
   for(var k=1;k<=100;k++){S.t=t0+k*0.1; AURA_SIG=null; drawAura(r);}
   var v=AURA_PH.v; S.t=t0; AURA_PH.at=t0; return v;},nm);
  const vg=await step('Gordon'), vr=await step('Rosa');
  ok(vg!==null&&vr!==null&&vg>vr*1.5,'FW5: '+tag+'the wash drifts faster on a heavier shadow, Gordon '+vg+' against Rosa '+vr+' over ten seconds');

  /* FW6 */
  const still=await pg.evaluate(()=>{
   if(typeof AURA_PH!=='object')return null;
   var was=REDUCED; REDUCED=true; var r=compute(), t0=S.t; AURA_PH.v=0; AURA_PH.at=t0;
   for(var k=1;k<=20;k++){S.t=t0+k*0.5; AURA_SIG=null; drawAura(r);}
   var v=AURA_PH.v; REDUCED=was; S.t=t0; AURA_PH.at=t0; return v;});
  ok(still===0,'FW6: '+tag+'reduced motion pins the phase, '+still);

  ok(errs.length===0,'FW: '+tag+'no page errors, '+JSON.stringify(errs));
  await pg.close();
 }
 await browser.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(2);});
