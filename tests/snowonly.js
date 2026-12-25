/* ============================================================
   THE OLD LIGHTINGS ARE GONE, AND THERE IS NO CREAM. node tests/snowonly.js

   RE-POINTED 25 December, the owner: "two looks, Snow and Dark". Snow has its
   dark twin (snowdark, tests/darktwin.js), so "Snow and only Snow" is now
   "Snow and its twin, and nothing else". Every removed lighting is still held
   out by name, the old Dark among them, and no check was dropped.

   Rule 282, the owner: "The other light models are going to come out. We're
   going to keep snow... There is no more cream." Dark, Punch, Glass, Glass
   white, Glass blue, Flat and Lumen are gone. This holds three things on the
   file that ships (atuned-slim.html, or ATUNED_FILE):

     1  no removed lighting can be SELECTED: LIGHTINGS names Snow and its
        twin and nothing else, setLighting() given any removed name leaves S.theme at
        snow and the body carrying snow and no other lighting class, and
        there is no picker in the bar or the phone's menu (the one row is
        under Settings, Display)
     2  no removed lighting can be STORED: setLighting never writes
        source.lighting, and a device that stored a removed lighting under it
        opens in Snow with no error, with the stale value cleared
     3  NO CREAM in the shipped CSS: no stylesheet rule selects a removed
        lighting's body class, none of the named cream hexes appears anywhere
        in the page's style text, and no rule paints an opaque warm off-white
        (R >= G >= B, every channel 225 or more, R - B 5 or more) as a
        background

   The probe is checked before it is believed: a page that is handed a rule
   selecting body.glasswhite and a cream background must be called red by the
   same scan before the real page is read.
   No count is typed into this file. Read the counts off the run.
   ============================================================ */
const {chromium}=require('playwright');
const fs=require('fs'), path=require('path');
const FILE=path.resolve(process.env.ATUNED_FILE||(fs.existsSync('atuned-slim.html')?'atuned-slim.html':'source.html'));
const URL='file://'+FILE+'?dev=1';
const REMOVED=['dark','punch','glass','glasswhite','glassblue','flat','lumen'];
const CLS=['punch','glass','glasswhite','glassblue','flat','lumen'];
const CREAM=['F4F1EA','F4F2EF','FAF7F2','F5F0E6','F8F7F3','F2F0EB','E6E4DE','EDEBE6','F2F1EC','E8E7E2','E9EEF3','F3F1EE','F2EFEC','ECE8E4'];
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL  '+m);}};
const booted=p=>p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:60000}).then(()=>true,()=>false);

/* the scan, one function so the probe and the page go through the same code */
const SCAN=([creamHex,cls])=>{
  const bad={sel:[],bg:[]};
  const re=new RegExp('(^|[^\\w-])body(\\.|:is\\(\\.)('+cls.join('|')+')(?![\\w-])');
  const col=/#([0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f\w])|rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:[ ,/]+([\d.]+%?))?\s*\)/ig;
  const warm=(r,g,b,a)=>a>=0.5&&Math.min(r,g,b)>=225&&r>=g&&g>=b&&r-b>=5;
  const walk=rules=>{for(const r of rules){
    if(r.cssRules&&!r.selectorText)walk(r.cssRules);
    if(r.selectorText&&re.test(r.selectorText))bad.sel.push(r.selectorText.slice(0,80));
    /* EXEMPT, and said here rather than hidden: the Uni widget's coherence slider paints its thumb with the
       palette colour for the value it is at (ui/uni.js, cohThStyle), a computed data colour that is near white at
       100 and is not a lighting surface. */
    if(r.style&&r.selectorText&&!/slider-thumb|range-thumb/.test(r.selectorText)){
      for(const prop of ['background','background-color','background-image']){
        const v=r.style.getPropertyValue(prop); if(!v)continue;
        let m; col.lastIndex=0;
        while((m=col.exec(v))){
          let R,G,B,A=1;
          if(m[1]){let h=m[1]; if(h.length===3)h=h.split('').map(c=>c+c).join(''); R=parseInt(h.slice(0,2),16);G=parseInt(h.slice(2,4),16);B=parseInt(h.slice(4,6),16);}
          else{R=+m[2];G=+m[3];B=+m[4]; if(m[5]!=null)A=m[5].endsWith('%')?parseFloat(m[5])/100:parseFloat(m[5]);}
          if(warm(R,G,B,A))bad.bg.push(r.selectorText.slice(0,60)+' { '+prop+': '+v.slice(0,50)+' }');}}}}};
  for(const ss of document.styleSheets){try{walk(ss.cssRules);}catch(e){}}
  const text=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n').toUpperCase();
  bad.hex=creamHex.filter(h=>text.indexOf('#'+h)>=0);
  return bad;};

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
  const cx=await browser.newContext({viewport:{width:1600,height:1000}});
  const p=await cx.newPage(); const errs=[];
  p.on('pageerror',e=>errs.push(String(e&&e.message||e)));

  /* PROBE FIRST: a page with a removed-lighting rule and a cream background */
  const pr=await cx.newPage();
  await pr.setContent('<style>body.glasswhite .x{color:red}.y{background:#F4F1EA}.z{background-color:rgb(244,242,239)}</style><b class="x y z">x</b>');
  const pb=await pr.evaluate(SCAN,[CREAM,CLS]);
  ok(pb.sel.length===1&&pb.hex.indexOf('F4F1EA')>=0&&pb.bg.length>=2,'the probe calls a known bad page red: '+JSON.stringify(pb));
  await pr.close();

  await p.goto(URL,{waitUntil:'load',timeout:90000});
  ok(await booted(p),'the app booted');
  await p.waitForTimeout(800);

  /* 1  selection */
  const sel=await p.evaluate(rm=>{
    const out={names:LIGHTINGS.map(t=>t[0]),per:[]};
    for(const k of rm.concat(['snow','','nonsense',null,undefined])){
      let threw=false; try{setLighting(k);}catch(e){threw=true;}
      out.per.push({k:String(k),threw,theme:S.theme,
        classes:['snow','punch','glass','glasswhite','glassblue','flat','lumen'].filter(c=>document.body.classList.contains(c)),twin:document.body.classList.contains('snowdark')});}
    out.picker=['lightbtn','lightmenu','themes','navthemes','acthemes','lightwrap','navlight'].filter(id=>document.getElementById(id));
    return out;},REMOVED);
  ok(JSON.stringify(sel.names)==='["snow","snowdark"]','LIGHTINGS names Snow and its dark twin and nothing else: '+JSON.stringify(sel.names));
  for(const r of sel.per)
    ok(!r.threw&&r.theme==='snow'&&r.classes.join()==='snow'&&!r.twin,'setLighting('+r.k+') leaves S.theme snow and the body class snow alone, no error: '+JSON.stringify(r));
  ok(sel.picker.length===0,'no picker is in the bar or the menu: '+sel.picker.join(', '));

  /* 2  storage: nothing but Snow is ever written, and a stale removed value reads as Snow */
  const wrote=await p.evaluate(rm=>{for(const k of rm)setLighting(k); try{return localStorage.getItem('source.lighting');}catch(e){return null;}},REMOVED);
  ok(wrote===null||wrote==='snow','setLighting never stores a removed lighting, source.lighting is '+JSON.stringify(wrote));
  for(const k of REMOVED){
    await p.evaluate(v=>{try{localStorage.setItem('source.lighting',v);}catch(e){}},k);
    await p.reload({waitUntil:'load'});
    const b=await booted(p); await p.waitForTimeout(500);
    const r=await p.evaluate(()=>({theme:S.theme,snow:document.body.classList.contains('snow'),
      other:['punch','glass','glasswhite','glassblue','flat','lumen'].filter(c=>document.body.classList.contains(c)),
      bg:getComputedStyle(document.body).getPropertyValue('--bg').trim(),
      stored:(()=>{try{return localStorage.getItem('source.lighting');}catch(e){return 'threw';}})()}));
    ok(b&&r.theme==='snow'&&r.snow&&r.other.length===0&&r.bg==='#FFFFFF','a device that stored '+k+' opens in Snow, white, silently: '+JSON.stringify(r));
    ok(r.stored===null||r.stored==='snow','and the store no longer names '+k+': '+JSON.stringify(r.stored));}
  ok(errs.length===0,'and none of it raised an error: '+errs.join(' | '));

  /* 3  no cream */
  const bad=await p.evaluate(SCAN,[CREAM,CLS]);
  ok(bad.sel.length===0,'no stylesheet rule selects a removed lighting\'s body class: '+bad.sel.slice(0,6).join(' | '));
  ok(bad.hex.length===0,'no named cream hex appears in the page\'s style text: '+bad.hex.join(', '));
  ok(bad.bg.length===0,'no rule paints an opaque warm off-white as a background: '+bad.bg.slice(0,6).join(' | '));
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);
})();
