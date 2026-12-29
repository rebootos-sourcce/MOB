/* A PAGE A PERSON OPENS HAS SOMETHING ON IT, 25 December. Four of the alpha
   must fixes: a first story never reached the Imprints page, which said nothing
   reached the line; Imprints by saboteur was blank for a person with saboteurs
   running, because no single address of theirs stood at 4; and a challenge on
   the Ritual page did nothing you could see when pressed on a phone, and said
   Not started when it could not be started. Run: node tests/openpages.js
   [--shots DIR] (ATUNED_FILE names the build; red on 2198ae458). */
const path=require('path'); const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const SH=process.argv.indexOf('--shots')>0?process.argv[process.argv.indexOf('--shots')+1]:null;
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()}); require('./net.js').guardBrowser(b);
 for(const [w,h] of [[1600,1000],[390,844]]){
  const cx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600}), p=await cx.newPage(), errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const at=w+': ', shot=n=>SH?p.screenshot({path:path.join(SH,'open-'+n+'-'+w+'.png')}):null;
  const up=async()=>{await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:60000}); await p.waitForTimeout(500);
   await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});};
  const imp=()=>p.evaluate(()=>{const e=document.getElementById('imp'); return {pills:e.querySelectorAll('.ip').length,heads:e.querySelectorAll('.ip-bh,.ip-sh').length,none:(e.querySelector('.ip-none')||{}).textContent||'',chips:(e.querySelector('.ip-ns')||{}).textContent||''};});
  try{
  await p.goto(FILE,{waitUntil:'load'}); await up();
  /* 1. one story on a new record, then a reload, so nothing is pending */
  await p.evaluate(t=>{CURP.name='Lance'; ST_TEXT=t; ST_PARSED=parseStory(t); stCommit(); compute(); saveYou(); pSave();},'I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight.');
  await p.reload({waitUntil:'load'}); await up(); await p.evaluate(()=>setTab(TAB.IMPRINTS)); await p.waitForTimeout(400);
  const top=await p.evaluate(()=>Math.max.apply(null,W.map(n=>n.sq))), a=await imp(); await shot('first');
  ok(top>0&&top<4,at+'one story leaves the heaviest address under the line, '+top.toFixed(1));
  ok(a.pills>0&&a.heads>0&&!/nothing reaches/.test(a.none),at+'and its patterns are on the Imprints page '+JSON.stringify(a));
  const g=await p.evaluate(()=>{const o={}; ['story','band','charge'].forEach(k=>{IMP_GROUP=k; impRender(); o[k]=document.querySelectorAll('#imp .ip').length;}); return o;});
  ok(g.band>0&&g.charge>0,at+'by point and by feeling as well as by story '+JSON.stringify(g));
  ok(!/Held\s*[1-9]/.test(a.chips)&&!/Filled in/.test(a.chips),at+'and none of them is counted as held: '+a.chips);
  /* 2. saboteurs running, no address at 4 */
  const s=await p.evaluate(()=>{CHILD.forEach(c=>{S.charge[c.nm]=4.2;}); CURP.practice=CURP.practice||practiceBlank(); const see=lockSees; window.lockSees=()=>true; compute(); IMP_GROUP='sab'; impRender();
   const r=compute(), e=document.getElementById('imp'); const o={sabs:r.sabs.length,hot:W.filter(n=>n.sq>=4).length,heads:e.querySelectorAll('.ip-bh').length,pills:e.querySelectorAll('.ip').length};
   CHILD.forEach(c=>{S.charge[c.nm]=0;}); compute(); impRender(); o.none=(e.querySelector('.ip-none')||{}).textContent||''; window.lockSees=see; return o;});
  ok(s.sabs>0&&s.hot===0,at+'a body can run saboteurs with no address at 4 '+JSON.stringify(s));
  ok(s.heads===Math.min(10,s.sabs)&&s.pills>=s.heads,at+'and the page names each one with the patterns that build it');
  /* 3. the challenges */
  await p.reload({waitUntil:'load'}); await up(); await p.evaluate(()=>setTab(TAB.RITUAL)); await p.waitForTimeout(500);
  const ids=await p.evaluate(()=>[].map.call(document.querySelectorAll('#rit .r9-tile'),e=>e.dataset.id)); ok(ids.length===3,at+'three challenges are on the page');
  for(const id of ids){
   await p.evaluate(()=>scrollTo(0,0)); await p.click('#rit .r9-tile[data-id="'+id+'"]'); await p.waitForTimeout(300);
   const r=await p.evaluate(id=>{const t=document.querySelector('#rit .r9-tile[data-id="'+id+'"]'), x=document.querySelector('#flowside .r9-sum'), q=x&&x.getBoundingClientRect(), rid='ch:'+id.slice(2), why=chalMarkRefusal(CURP,rid,{cq:achCqNow()}), b=document.querySelector('#flowside .r9-kept');
    return {nm:t.querySelector('.r9-tnm').textContent,sub:t.querySelector('.r9-tsub').textContent,why:why,shut:ritChalShut(id.slice(2)),sum:x?x.textContent:'',seen:!!q&&q.top>=0&&q.top<innerHeight-40,btn:b?b.textContent:'',dis:b?b.disabled:null,fits:t.scrollWidth<=t.clientWidth+1};},id);
   ok(r.seen&&r.sum.includes(r.nm),at+r.nm+' opens where the person can see it '+JSON.stringify({seen:r.seen,btn:r.btn,why:r.why}));
   ok(r.why==='locked'?r.sub.includes(r.shut)&&r.sum.includes(r.shut)&&r.dis:r.why==='off'?r.btn==='Take it on'&&!r.dis:!r.dis,at+(r.why==='locked'?'and says what opens it: ':'and can be started from there: ')+r.sub);
   ok(r.fits,at+'its tile holds its words');}
  await shot('ritual');
  const took=await p.evaluate(()=>{const b=document.querySelector('#flowside .r9-take'); if(!b){const t=[].filter.call(document.querySelectorAll('#rit .r9-tile'),e=>chalMarkRefusal(CURP,'ch:'+e.dataset.id.slice(2),{cq:achCqNow()})==='off')[0]; if(!t)return 'none open'; t.click();}
   const c=document.querySelector('#flowside .r9-take'); if(!c)return 'no control'; const id=c.dataset.id.slice(2); c.click(); return {on:!!ritSchedOf('ch:'+id),kept:(document.querySelector('#flowside .r9-kept')||{}).textContent};});
  ok(took==='none open'||(took.on&&took.kept==='Kept today'),at+'taking one on puts it on the week and offers Kept today '+JSON.stringify(took));
  /* 4. every sentence on the Summary ends once, starts on its own subject, and points only at what is there. The person first, so one paragraph is a question */
  const sm=await p.evaluate(()=>{const out=[]; PEOPLE.slice(0,14).forEach((x,i)=>{try{loadP(i);}catch(e){return;} setTab(TAB.SUMMARY); const ps=[].map.call(document.querySelectorAll('#sum .s-story .s-p'),e=>e.textContent.replace(/\s+/g,' ').trim());
   ps.forEach((t,k)=>{const why=/[.!?]\u201d? [a-z]/.test(t)?'a stop inside the sentence':/^(That|This|It) /.test(t)?'opens on nothing':/named above/.test(t)&&!ps.slice(0,k).some(q=>/at a weight of/.test(q))?'points at a charge nobody named':!/[.?\u201d]$/.test(t)?'does not end':''; if(why)out.push(x.nm+': '+why+': '+t.slice(-120));});
   out.n=(out.n||0)+ps.length;}); return {n:out.n,out:out};});
  ok(sm.n>20&&!sm.out.length,at+'the Summary reads as whole sentences on every example, '+sm.n+' paragraphs '+JSON.stringify(sm.out.slice(0,3)));
  const hi=await p.evaluate(()=>{const n=CURP.name,w=CURP.who.first,o=[]; [['Web reading',''],['Web reading','Test'],['You',''],['Ana Cruz','']].forEach(x=>{CURP.name=x[0]; CURP.who.first=x[1]; o.push(relFirstName());}); CURP.name=n; CURP.who.first=w; return o;});
  ok(hi.join('|')==='|Test||Ana',at+'a release greets the person by their own name or by none '+JSON.stringify(hi));
  /* 5. a row on the prices page opens Billing, and leaves nothing on the address */
  await p.goto(FILE+'&billing=open',{waitUntil:'load'}); await up(); await p.waitForTimeout(600);
  const bl=await p.evaluate(()=>({tab:S.tab===TAB.SETTINGS,open:ACC_OPEN,tiers:!!document.querySelector('#plantiers')&&document.querySelector('#plantiers').getClientRects().length>0,at:location.search}));
  ok(bl.tab&&bl.open==='billing'&&bl.tiers&&bl.at==='?dev=1',at+'the way in from the prices page opens Billing on the plans '+JSON.stringify(bl));
  /* 6. on a computer Billing is one screen: five tiers in one row, no scroll, the app's bar the only navigation. His words, 28 December: "too much scrolling down when these cards could be horizontal" */
  if(w>600){await p.setViewportSize({width:1440,height:900}); await p.waitForTimeout(400);
   const one=await p.evaluate(()=>{const s=document.getElementById('settings'), seen=q=>[...document.querySelectorAll(q)].filter(e=>e.getClientRects().length), r=seen('#plantiers .pt-row').map(e=>e.getBoundingClientRect());
    return {rows:r.length,level:new Set(r.map(x=>Math.round(x.top)+'x'+Math.round(x.width)+'x'+Math.round(x.height))).size,over:s.scrollHeight-s.clientHeight,second:seen('#tabbar .tabtop,#settings .ac-ixb').length};});
   ok(one.rows===3&&one.level===1&&one.over<=1&&one.second===0,at+'Billing fits one screen, three equal cards in one row, one navigation '+JSON.stringify(one));
   await p.setViewportSize({width:w,height:h});}
  ok(errs.length===0,at+'no page errors '+errs.join(' | '));
  }catch(e){ok(false,at+String(e.message).split('\n')[0]);}
  await cx.close();}
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
