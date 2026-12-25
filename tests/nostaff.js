/* THE TEST CASES ARE OURS, 24 December. A new person's profile list on a phone
   was forty odd people under Test cases, and a press put one's reading on every
   page. They live behind developer mode (devHome, ui/login.js) and nowhere else.
   The same file is opened both ways, so a build with no test cases at all cannot
   pass by accident. Run: node tests/nostaff.js (ATUNED_FILE names the build). */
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
   var prac=(document.getElementById('prlist')||{}).textContent+' '+(document.getElementById('prac')||{}).textContent;
   return {names:names.length,opts:opts.length,groups:document.querySelectorAll('#psel optgroup').length,
    loader:pw?getComputedStyle(pw).display!=='none':false,
    prac:names.filter(function(n){return new RegExp('\\b'+n+'\\b').test(prac);}),example:/example/i.test(prac),sel:PRAC_SEL};});
  const at=' at '+w+(dev?', developer mode':', a person');
  if(dev){
   ok(o.opts===o.names+1,'the picker holds the person and every test case ('+o.opts+')'+at);
   ok(o.prac.length>0,'the Clients page lists examples'+at);
   if(w===390)ok(o.loader,'the phone offers its loader'+at);
  }else{
   ok(o.opts===1&&o.groups===0,'the picker holds the person and nobody else, got '+o.opts+' and '+o.groups+' groups'+at);
   ok(!o.loader,'no Load a profile button'+at);
   ok(o.prac.length===0&&!o.example&&o.sel===null,'the Clients page names no made up client, got '+o.prac.slice(0,3)+at);}
  await p.context().close();}
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
