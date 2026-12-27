/* THE EXAMPLE PEOPLE ARE OFFERED TO EVERYONE. CHANGED 25 December, owner ruling, his words: "I didn't ask you to
   do that", with "where are my profiles?" and "I can't cycle through other people and see what the technology is
   doing at different levels". This gate held them hidden outside developer mode (24 December); it now holds that
   a person not in developer mode is offered what developer mode is offered, and that nothing else of developer
   mode comes with it. Run: node tests/nostaff.js (ATUNED_FILE names the build). */
const path=require('path'); const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 for(const [w,h] of [[1600,1000],[390,844]]) for(const dev of [true,false]){
  const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage();
  await p.goto(FILE+(dev?'?dev=1':''),{waitUntil:'load'});
  await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:60000});
  const o=await p.evaluate(()=>{
   var names=PEOPLE.filter(function(x){return !x.you;}).map(function(x){return x.nm;});
   var opts=[].map.call(document.querySelectorAll('#psel option'),function(e){return e.textContent;});
   var pw=document.getElementById('pwrap');
   PRAC_BOOTED=false; pracSwitch(true); setTab(TAB.PRACTITIONER);
   /* CHANGED 27 December: a row now opens with its number, so the words are read as laid out, not run together */
   var prac=(document.getElementById('prlist')||{}).innerText+' '+(document.getElementById('prac')||{}).innerText;
   return {names:names.length,opts:opts.length,groups:document.querySelectorAll('#psel optgroup').length,
    loader:pw?getComputedStyle(pw).display!=='none':false,
    skip:DEV_SKIP,prac:names.filter(function(n){return new RegExp('\\b'+n+'\\b').test(prac);}),example:/example/i.test(prac),sel:PRAC_SEL};});
  const at=' at '+w+(dev?', developer mode':', a person');
  ok(o.opts===o.names+1&&o.names>=10,'the picker holds the person and every test case ('+o.opts+')'+at); /* CHANGED 25 December, "I didn't ask you to do that" */
  ok(o.prac.length>0&&o.example,'the Clients page lists examples'+at); /* CHANGED 25 December, "I didn't ask you to do that" */
  if(w===390)ok(o.loader,'the phone offers its loader'+at); /* CHANGED 25 December, "I didn't ask you to do that" */
  ok(o.skip===dev,(dev?'developer mode skips the door':'and it is not developer mode: nothing skips the door')+at);
  await p.context().close();}
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
