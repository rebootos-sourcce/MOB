/* THE PAGES A STRANGER READS FIRST, 25 December. Five of the alpha must fixes,
   on the built pages that go out: the quiz result printed notes from one
   builder to another; health was worded differently page by page; About and the
   FAQ said the words never leave the device, or left out who hears them; the
   Buy page counted from an older engine and carried its own drafting notes; and
   the landing and the quiz overlapped on a phone.
   Run: node tests/plainpages.js [--shots DIR]. PAGES_DIR names another copy of
   funnel/dist, ENGINE_JS another engine; red on 2198ae458's pages. */
const path=require('path'),fs=require('fs'),vm=require('vm'); const {chromium}=require('playwright');
const DIR=path.resolve(process.env.PAGES_DIR||path.join(__dirname,'..','funnel','dist'));
const SH=process.argv.indexOf('--shots')>0?process.argv[process.argv.indexOf('--shots')+1]:null;
const at=n=>'file://'+path.join(DIR,(n==='terms'?'':'atuned-')+n+'.html');
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
const E=(()=>{const c={console}; vm.createContext(c); vm.runInContext(fs.readFileSync(path.resolve(process.env.ENGINE_JS||path.join(__dirname,'..','engine.js')),'utf8')+';globalThis.__o={rel:W.filter(n=>n.cf).length,per:4*LINES_PER_CH,max:RUN_MAX,gift:PLAN_BY.gift.grant,one:PLAN_BY.one.grant,opens:function(t){var v; try{v=JSON.parse(t);}catch(e){return false;} var r=validateProfile(v); return r===true||!!(r&&r.ok);}}',c); return c.__o;})();
const NOTES=/honest(ly)? gap|gapped|\bSAB_PI\b|atuned_src|\.js\b|standalone draft|not implemented|this prototype|self-inferred|register\b|verbatim|NOT COMPUTED|This product does not|hostile reader|the whole table exists|already say|until that list exists|bottom-up|undefined|\bnull\b|\bNaN\b| -- |—/i;
const CARE='Atüned is not medical care. It does not diagnose, treat or prevent any disease or condition.';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()}); require('./net.js').guardBrowser(b);
 const cx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const p=await cx.newPage(), words=()=>p.evaluate(()=>{const c=document.body.cloneNode(true); c.querySelectorAll('script,style,svg').forEach(e=>e.remove()); return c.textContent.replace(/\s+/g,' ');});
 const bad=t=>{const m=t.match(NOTES); return m?t.slice(Math.max(0,m.index-50),m.index+60):null;};
 /* 1. the static pages */
 const T={};
 for(const n of ['funnel','about','faq','buy','terms']){await p.goto(at(n),{waitUntil:'load'}); T[n]=await words();}
 ok(T.terms.includes(CARE),'the Terms carry the sentence every other page is held to');
 for(const n of ['funnel','about','faq','buy']){ok(T[n].includes(CARE),n+' says it in the same words');
  ok(!/naturally releases stress|driving up the need for|collapsing the surrounding|impairs? (?:nerve flow|every system)|same footing as a lab|process of healing|replace clinical care/i.test(T[n]),n+' makes no claim that sentence takes back');
  ok(!bad(T[n]),n+' carries no note from one builder to another: '+bad(T[n]));}
 for(const n of ['about','faq']){ok(/OpenAI/.test(T[n])&&/ElevenLabs/.test(T[n]),n+' names who writes the reply and who hears the voice');
  ok(!/never leave their machine|no network in it|Record sync is off|Your name, email and IP address are not sent/i.test(T[n]),n+' promises nothing the Privacy page takes back');}
 const lines=E.rel*E.per, big=lines.toLocaleString('en-US');
 ok(T.buy.includes(big+' in total')&&!/21,400/.test(T.buy),'Buy counts the lines the engine holds, '+big);
 ok(Math.round(lines/E.one)===54?/fifty four months/.test(T.buy):false,'and the months they take at '+E.one+' a month');
 ok(T.buy.includes(E.gift+' patterns, free')&&T.buy.includes(E.max+' patterns at most'),'and the gift and the run cap are the engine\'s, '+E.gift+' and '+E.max);
 ok(!/A hundred questions/.test(T.buy)&&/59 questions/.test(T.buy)&&/59 questions/.test(T.about)&&/59 questions/.test(T.faq),'and the number of questions agrees on every page');
 /* 2. the quiz, its result read whole, hidden panel and tips included */
 const res=async(born,ans)=>{await p.goto(at('quiz'),{waitUntil:'load'}); await p.click('#introStart');
  return p.evaluate(a=>{for(var i=0;i<QUESTIONS.length;i++)state.answers[i]=a[1]==='NA'&&i>20?'NA':(i*7+3)%11;
   Object.assign(state.intake,a[0]); state.intakeSkipped=!a[0].date; goToResults(); var e=document.getElementById('results');
   var tips=[].map.call(e.querySelectorAll('[title]'),function(x){return x.title;}).join(' ');
   var mid=['si_a','si_b','si_c','verp','arch','sab_a'].map(function(k){var c=beatContent(k);return c.eyebrow+' '+c.headline+' '+c.body;}).join(' ').replace(/<[^>]+>/g,'');
   return {t:e.textContent+' '+tips,mid:mid,n:QUESTIONS.length};},[born,ans]);};
 await p.goto(at('quiz'),{waitUntil:'load'}); await p.waitForTimeout(400);
 const intro=await p.evaluate(()=>document.getElementById('intro').innerText); ok(!bad(intro),'the quiz opens in plain words: '+bad(intro));
 for(const [k,born,ans] of [['everything given',{date:'1988-04-12',time:'09:30',place:'Chicago, IL',first:'Lance',last:'Powers'}],['a date and no time',{date:'1988-04-12'}],['nothing given',{}]]){
  const r=await res(born,ans); ok(!bad(r.t),'the result carries no builder note, '+k+': '+bad(r.t)); ok(!bad(r.mid),'nor do the screens between questions: '+bad(r.mid)); ok(r.t.includes(CARE),'and says what it is not');}
 const whole=await p.evaluate(()=>{const n=document.querySelector('#recnote'); let got=null; const o=URL.createObjectURL,c=HTMLAnchorElement.prototype.click; URL.createObjectURL=x=>{got=x;return 'blob:x';}; HTMLAnchorElement.prototype.click=function(){};
  if(!RESULTS)return false; RESULTS.whole=true; document.getElementById('dl-json').click(); URL.createObjectURL=o; HTMLAnchorElement.prototype.click=c; return got.text();});
 const nm=await p.evaluate(()=>[quizRecord({archScores:[],sabScores:[],lawScores:[],fullName:'Test Person'}).name,quizRecord({archScores:[],sabScores:[],lawScores:[],fullName:''}).name]); ok(nm.join()==='Test,Your reading','the record the quiz hands over wears the first name typed there: '+nm);
 ok(typeof whole==='string'&&E.opens(whole),'where the link to the app cannot be made, the file it offers instead is one the app opens');
 /* 3. nothing over anything, on two phones */
 for(const [w,h] of [[390,844],[375,667],[360,740]]){
  await p.setViewportSize({width:w,height:h});
  const clash=()=>p.evaluate(()=>{
   const vis=e=>{for(let x=e;x&&x!==document.body;x=x.parentElement){const s=getComputedStyle(x); if(s.display==='none'||s.visibility==='hidden'||+s.opacity<0.05)return false;} return true;};
   const box=e=>{const r=document.createRange(); r.selectNodeContents(e); const q=e.matches('button,a.btn,input')?e.getBoundingClientRect():r.getBoundingClientRect(); return {l:q.left,r:q.right,t:q.top,b:q.bottom,n:(e.id||e.className||e.tagName)+':'+(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,24)};};
   const els=[].filter.call(document.querySelectorAll('h1,h2,p,button,a,label,input[type=range],.intro-head,.int-headline,.int-body'),e=>vis(e)&&!e.closest('svg')&&(e.textContent.trim()||e.matches('button,input')));
   const b=els.map(box), out=[];
   b.forEach((x,i)=>{if(x.r-x.l<2||x.b-x.t<2||x.b<=0||x.t>=innerHeight)return; if(x.l<-1||x.r>innerWidth+1)out.push('off the side '+x.n);
    b.forEach((y,j)=>{if(j<=i||els[i].contains(els[j])||els[j].contains(els[i])||y.b<=0||y.t>=innerHeight)return;
     if(x.l<y.r-2&&y.l<x.r-2&&x.t<y.b-2&&y.t<x.b-2)out.push(x.n+' over '+y.n);});});
   return out;});
  await p.goto(at('funnel'),{waitUntil:'load'}); await p.waitForTimeout(900);
  const n=await p.evaluate(()=>document.querySelectorAll('.scene').length); const always=[];
  for(let i=0;i<n;i++){const last=i===n-1; const c=await clash(); if(SH)await p.screenshot({path:path.join(SH,'land-'+w+'-'+i+'.png')});
   ok(c.length===0,w+' landing scene '+(i+1)+', nothing over anything: '+c.slice(0,4).join(' | '));
   always.push(await p.evaluate(()=>{const a=document.getElementById('quizAlways'); if(!a)return null; const r=a.getBoundingClientRect(); let bad=0; for(let y=1;y<8;y++)for(let x=1;x<18;x++){const e=document.elementFromPoint(r.left+r.width*x/18,r.top+r.height*y/8); if(!e||!a.contains(e))bad++;} return [Math.round(r.left),Math.round(r.top),r.height>=44,bad,/quiz/.test(a.getAttribute('href'))].join();}));
   if(!last){await p.evaluate(()=>document.getElementById('nextBtn').click()); await p.waitForTimeout(1400);}}
  ok(always[0]&&always.every(x=>x===always[0])&&/,true,0,true$/.test(always[0]),w+' the way to the quiz is on every scene, in one place, and nothing covers it: '+[...new Set(always)].join(' | '));
  /* the one button on the page, asked at every point of a grid across it: the links covered it, and a press opened another page */
  const hit=await p.evaluate(()=>{const b=document.getElementById('quizShortcut'), r=b.getBoundingClientRect(), miss={}; let n=0,bad=0; for(let y=0;y<9;y++)for(let x=0;x<19;x++){n++; const e=document.elementFromPoint(r.left+1+(r.width-2)*x/18,r.top+1+(r.height-2)*y/8); if(!e||!b.contains(e)){const c=(x===0||x===18)&&(y===0||y===8); if(c&&e&&e.contains(b))continue; bad++; const k=e?(e.id||e.textContent||e.className||e.tagName).toString().trim().slice(0,20):'off the screen'; miss[k]=(miss[k]||0)+1;}} return {n:n,bad:bad,miss:miss,h:r.height,to:b.getAttribute('href')};});
  ok(hit.bad===0&&hit.h>=44&&/quiz/.test(hit.to),w+' every one of '+hit.n+' points across Test your coherence is the button: '+JSON.stringify(hit));
  ok(await p.evaluate(()=>{const s=document.querySelector('.scene.active,.scene.is-active,.scene.on')||document.querySelectorAll('.scene')[6]; const c=s.querySelector('.care')||s.querySelector('p'); const r=c.getBoundingClientRect(), q=[].filter.call(document.querySelectorAll('a[href*="quiz"]'),e=>e.getBoundingClientRect().height>=40); return r.height>0&&q.length>0;}),w+' the last scene has its sentence and a way into the quiz');
  await p.goto(at('quiz'),{waitUntil:'load'}); await p.waitForTimeout(500); let c=await clash(); if(SH)await p.screenshot({path:path.join(SH,'quiz-'+w+'-intro.png')}); ok(c.length===0,w+' quiz, the opening: '+c.slice(0,4).join(' | '));
  await p.click('#introStart'); await p.waitForTimeout(700); c=await clash(); if(SH)await p.screenshot({path:path.join(SH,'quiz-'+w+'-q1.png')}); ok(c.length===0,w+' quiz, a question: '+c.slice(0,4).join(' | '));
  await p.evaluate(()=>{var m=0,mi=0; QUESTIONS.forEach(function(q,i){var t=JSON.stringify(q).length; if(t>m){m=t;mi=i;} state.answers[i]=(i*7+3)%11;}); var s=STEPS.findIndex(function(x){return x.type==='q'&&x.qIndex===mi;}); showScreen(s);}); await p.waitForTimeout(500); c=await clash(); ok(c.length===0,w+' quiz, the longest question: '+c.slice(0,4).join(' | '));
  await p.evaluate(()=>goToResults()); await p.waitForTimeout(1300); let bad2=[]; const H=await p.evaluate(()=>document.documentElement.scrollHeight);
  for(let y=0;y<H;y+=h-120){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(60); bad2=bad2.concat(await clash());} if(SH)await p.screenshot({path:path.join(SH,'quiz-'+w+'-result.png'),fullPage:true});
  ok(bad2.length===0,w+' quiz, the whole result: '+bad2.slice(0,4).join(' | '));}
 /* 4. the prices page opens Billing from each plan, and the mechanism page is one of the family */
 for(const w of [1600,390]){await p.setViewportSize({width:w,height:844}); await p.goto(at('buy'),{waitUntil:'load'});
  const g=await p.evaluate(()=>{const r=[].filter.call(document.querySelectorAll('.ladder tbody tr'),x=>!x.matches('.shut')); return {rows:r.length,go:r.map(x=>{const a=x.querySelector('td.go a'); if(!a)return null; const q=a.getBoundingClientRect(); return q.width>=44&&q.height>=44&&q.right<=innerWidth&&/\?billing=open$/.test(a.getAttribute('href'))&&a.getAttribute('aria-label').includes(x.querySelector('.rung').textContent);}),shut:document.querySelectorAll('.ladder .shut a').length,say:/Checkout is not open yet/.test(document.body.textContent),over:document.documentElement.scrollWidth-innerWidth};});
  ok(g.rows>=4&&g.go.every(x=>x===true)&&!g.shut&&g.say&&g.over<=0,w+' every open plan has its way into Billing, and the page still says checkout is not open: '+JSON.stringify(g));}
 const head=async k=>{await p.goto(at(k),{waitUntil:'load'}); return p.evaluate(()=>{const n=document.querySelector('.site-nav,nav.nav'), m=document.querySelector('.site-wm,.mark h1'); return {f:getComputedStyle(document.body).fontFamily.replace(/"/g,''),nav:n&&[].map.call(n.querySelectorAll('a,b'),x=>x.textContent).join(),m:m&&m.textContent,ms:m&&getComputedStyle(m).fontSize,dash:(document.title+document.body.innerText).match(/[\u2013\u2014]/g)};});};
 const ab=await head('about'), me=await head('product'); ok(ab.f===me.f&&ab.nav===me.nav&&ab.m===me.m&&ab.ms===me.ms&&!me.dash,'the mechanism page wears About\'s type and head and carries no long dash '+JSON.stringify([ab,me]));
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
