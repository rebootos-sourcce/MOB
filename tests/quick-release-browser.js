/* Quick Release preview acceptance on the actual delivery build.
   Uses the repo's Playwright/CHROME convention. No live provider, account,
   microphone, or remote data; all HTTP(S) requests are blocked.
   Run: node tests/quick-release-browser.js
   ATUNED_FILE=atuned-packed.html node tests/quick-release-browser.js */
'use strict';
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const FILE=path.resolve(process.env.ATUNED_FILE||'source.html');
const OUT=process.env.QR_SHOTS||'';
let pass=0,fail=0;
function ok(c,msg){if(c){pass++;console.log('PASS '+msg);}else{fail++;console.error('FAIL '+msg);}}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 /* Begin's spoken set up is tests/releasebegin.js's to hold, and is skipped here as in the gates that use tests/net.js (25 December) */
 {const np=b.newPage.bind(b);b.newPage=async function(){const p=await np.apply(null,arguments);await p.addInitScript(()=>{window.QR_WALK_OFF=true;});return p;};}
 try{
  for(const [w,h] of [[1600,1000],[390,844]]){
   const tag=path.basename(FILE)+' '+w+'x'+h+' ';
   const p=await b.newPage({viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600,reducedMotion:'reduce'});
   const errors=[],remote=[];
   p.on('pageerror',e=>errors.push(String(e.message)));
   await p.route(/^https?:\/\//,r=>{remote.push(r.request().method());return r.abort();});
   try{
    await p.goto('file://'+FILE+'?dev=1',{waitUntil:'load'});
    await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:30000});
    await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
    await p.waitForTimeout(600);
    /* THE IMPRINTS COPY OF THE PANEL IS HIDDEN SINCE ROUND 11 (head.html, body.tab-imprints #strelqr), Quick having its own page. The panel and the session behind it are still the code the Quick page runs, so this gate keeps measuring them with the host shown; the Quick page itself is walked by tests/relnight.js. */
    await p.addStyleTag({content:'body.tab-imprints #strelqr{display:block !important}'});
    await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();loadP(0);setTab(TAB.IMPRINTS);render();});
    await p.locator('#strelqr .qr-panel').waitFor({state:'visible',timeout:15000});
    /* ONE FIELD, NOT A SECOND RELEASE, 13 December (ui/quickrelease.js): the
       panel is the release mark, the field and Go. Speed, Patterns, Audio and
       Voice are the ordinary row's alone, so no qr copy of any cell exists */
    const state=await p.evaluate(()=>{
     const panel=document.querySelector('#strelqr .qr-panel');
     const ordinary=document.getElementById('strun'), budget=meterBudget(CURP);
     return {personal:!showOnly(),prompt:panel.querySelector('label[for="qr-text"]').textContent,ph:panel.querySelector('#qr-text').placeholder,
      disabled:(function(){const box=panel.querySelector('#qr-text'),g=qrGoReady(CURP,qrFoundFromText(box.value).length);
       return !box.disabled&&panel.querySelector('#qr-go').disabled===!g.ok;})(),
      modes:!Array.from(panel.querySelectorAll('button')).some(x=>/^(Text|Audio|Quick Release)$/.test(x.textContent.trim())),
      own:!panel.querySelector('select,.st-fld,#qr-limit,#qrpace,#qrtone,#qrvoice'),
      shared:['strpace','strdose'].every(id=>document.querySelectorAll('#'+id).length===1),
      summary:panel.querySelector('#qr-allowance').getAttribute('data-tip'),left:budget.left,
      first:Math.min(budget.cap,25),above:!!(ordinary&&(panel.compareDocumentPosition(ordinary)&Node.DOCUMENT_POSITION_FOLLOWING)),
      ordinaryHeading:!!document.querySelector('#strel .st-rlhd'),apart:!document.querySelector('#strel .qr-panel,#strel .st-reldiv,#strel .st-releb'),ids:['qr-text','qr-go','qr-allowance'].every(id=>document.querySelectorAll('#'+id).length===1)};
    });
    ok(state.personal&&state.prompt==='Run a quick session'&&state.ph==='What you want to release.',tag+'personal Imprints field, labelled, the guidance in the placeholder');
    ok(state.disabled&&state.modes,tag+'box open, Go as qrGoReady says, no mode or word button');
    ok(state.own&&state.shared,tag+'no settings of its own: Speed and Patterns exist once, on the ordinary row');
    ok(state.summary.startsWith(state.left+' ')&&state.summary.includes('by local estimate')&&state.summary.includes('at most '+state.first+';'),tag+'native allowance and bounded first run, on the mark as its tooltip');
    /* ITS OWN CARD, 14 December: Quick Release stands in #strelqr above #strel,
   nothing of it left inside Release, and Release keeps its own lockup */
ok(state.above&&state.ordinaryHeading&&state.apart&&state.ids,tag+'its own card above ordinary Release, which keeps its heading');
    /* one band: mark, field and Go level, each at the tap floor, the gaps
       even and the inset equal to them (symmetry in space, 16 November) */
    const geometry=await p.evaluate(()=>{
     const bar=document.querySelector('.qr-panel .qr-bar'),b=bar.getBoundingClientRect(),cs=getComputedStyle(bar);
     const k=['#qr-allowance','#qr-text','#qr-go'].map(s=>document.querySelector(s).getBoundingClientRect());
     const gaps=[k[1].left-k[0].right,k[2].left-k[1].right], inL=k[0].left-b.left, inR=b.right-k[2].right;
     return {touch:k.every(x=>x.height>=43.5)&&k.every(x=>Math.abs(x.top-k[0].top)<=1),
      even:Math.abs(gaps[0]-gaps[1])<=1&&Math.abs(inL-inR)<=1&&Math.abs(inL-gaps[0])<=1,
      inside:k.every(x=>x.left>=b.left&&x.right<=b.right),overflow:bar.scrollWidth<=bar.clientWidth+1,gaps,inL,inR};
    });
    ok(geometry.touch&&geometry.even&&geometry.inside&&geometry.overflow,tag+'one band at the tap floor, even gaps and inset, no overflow '+JSON.stringify(geometry));
    const vertical=await p.evaluate(()=>{
     /* ITS OWN CARD, 14 December: the three sit inside the red card, and the
        card ends above the Release card, so nothing of either is under the
        other. Asked of the card's own three, never of an empty list, which
        every() would pass on its own */
     const card=document.querySelector('#strelqr .qr-block'),rel=document.getElementById('strel');
     const cr=card.getBoundingClientRect(),rr=rel.getBoundingClientRect();
     const k=[...card.querySelectorAll('#qr-text,#qr-allowance,#qr-go')];
     return k.length===3&&cr.bottom<=rr.top+1&&k.every(el=>{
      const r=el.getBoundingClientRect();
      return r.height>0&&r.top>=cr.top-1&&r.bottom<=cr.bottom+1;
     });
    });
    ok(vertical,tag+'field, mark and Go inside their own card, which ends above Release');
    const go=p.locator('#qr-go');
    /* the release bar stands fixed at the foot of the phone, so a person scrolls the button up clear of it */
    await go.evaluate(el=>el.scrollIntoView({block:'center'}));
    const visible=await go.evaluate(el=>{
     const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
     const hit=document.elementFromPoint(x,y);
     return r.top>=0&&r.bottom<=innerHeight+1&&!!hit&&(hit===el||el.contains(hit));
    });
    ok(visible,tag+'Quick Release action reachable without overlay');
    if(OUT){fs.mkdirSync(OUT,{recursive:true});await p.screenshot({path:path.join(OUT,path.basename(FILE)+'-'+w+'x'+h+'.png')});await p.locator('.qr-panel').screenshot({path:path.join(OUT,path.basename(FILE)+'-panel-'+w+'x'+h+'.png')});}
    const normal=await p.evaluate(()=>{
     const before=JSON.stringify(CURP.meter),n=Object.values(BY).find(x=>x&&x.cf);
     if(!n)return false;
     IMP_PICK[n.i]=true;ST_OFF[n.i]=false;stRelPanel();
     const ordinary=document.getElementById('strun');
     if(!ordinary||ordinary.disabled)return false;
     ordinary.click();
     const started=RUN.open&&RUN.phase==='welcome'&&RUN.quickLimit===null;
     relClose();
     return started&&JSON.stringify(CURP.meter)===before;
    });
    ok(normal,tag+'ordinary Release starts and closes before any meter write');
    // Exercise the real browser planner, actual safety scanner, script
    // adapter and native renderer with synthetic input and local fixtures.
    // Do not install an execution host or change the closed launch gate.
    const script=await p.evaluate(async()=>{
     const n=Object.values(BY).find(x=>x&&x.cf);
     if(!n)return {ok:false,why:'fixture address'};
     const before=JSON.stringify(CURP.meter),work=JSON.stringify(CURP.work);
     relPick([n.i],{quickLimit:40});
     const priorDose=RUN.dose;RUN.dose=1;
     let scope='synthetic-browser-scope',sent=0,reviewed=0;
     const owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope}),
      async(req,signal)=>{sent++;return {version:1,requestId:req.requestId,lines:req.keys.map((key,i)=>({key,tail:'holding concern '+i}))};},
      ()=>new AbortController(),async(payload,signal)=>{reviewed++;return !signal.aborted&&payload.text==='Synthetic concern about a meeting'&&qrSameKeys(payload.lines.map(x=>x.key),RUN.plan);});
     try{
      const candidate=await owner.start('synthetic-browser-request','Synthetic concern about a meeting');
      if(!candidate.ok)return {ok:false,why:candidate.code,sent,reviewed};
      const denied=!owner.claimNative(candidate).ok;
      const verdict=await owner.review(candidate);
      const handle=owner.claimNative(candidate);
      if(!verdict.ok||!handle.ok)return {ok:false,why:handle.code||verdict.code,sent,reviewed};
      const exact=RUN.plan.every((key,i)=>{
       const at=relAt(i),head=handle.head(at),tail='holding concern '+i;
       if(!head)return false;
       const pass=relShort(at,1,head.text),sp=relSplit(head.text),el=document.createElement('div');
       el.innerHTML=relLineHtml(head.text);
       return head.ai===true&&head.truth===(at.ch[2]==='truth')&&sp&&sp.pre+sp.tail===head.text&&sp.tail==='that I am '+tail+'.'&&el.textContent===head.text&&pass===(head.truth?'I know that I am ':'that I am ')+tail+'.'&&Number.isFinite(relStepSec({kind:'head',text:head.text}));
      });
      const once=!owner.claimNative(candidate).ok;
      relBegin();
      const closed=RUN.open&&RUN.phase==='idle'&&RUN.quickLimit===40;
      scope='revoked';
      const revoked=handle.head(relAt(0))===null;
      scope='synthetic-browser-scope';
      const staysRevoked=handle.head(relAt(0))===null;
      return {ok:denied&&exact&&once&&closed&&revoked&&staysRevoked&&sent===1&&reviewed===1&&JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work,keys:RUN.plan.length,sent,reviewed,exact,closed,revoked,staysRevoked};
     }finally{owner.cancel();RUN.dose=priorDose;relClose();}
    });
    ok(script.ok,tag+'actual native browser script review render timing and closed launch '+JSON.stringify(script));
    // The native pass walker now reads a different card line on each pass.
    // V1 must refuse every multi-pass request before transport. The read-only
    // schedule is the exact native line coordinate, not an extra meter key.
    const passPlan=await p.evaluate(async()=>{
     const n=Object.values(BY).find(x=>x&&x.cf);
     if(!n)return {ok:false,why:'fixture address'};
     relPick([n.i],{quickLimit:40});
     const priorDose=RUN.dose,before=JSON.stringify(CURP.meter);
     let sent=0,counts=[],valid=true;
     const owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope:'synthetic-pass-plan'}),async()=>{sent++;return {};});
     try{
      for(const dose of REL_DOSES){
       RUN.dose=dose;
       const plan=qrNativePassPlan(RUN,CURP),res=await owner.start('synthetic-dose','Synthetic concern about a meeting');
       if(!plan)return {ok:false,why:'pass schedule'};
       counts.push(plan.steps.length);
       valid=valid&&plan.dose===dose&&Object.isFrozen(plan)&&Object.isFrozen(plan.steps)&&plan.steps.length===RUN.plan.length*dose&&res.code==='native-dose';
       valid=valid&&plan.steps.every((row,i)=>{
        const at=relAt(Math.floor(i/dose)),pass=i%dose,actual=relPassAt(at,pass);
        return Object.isFrozen(row)&&row.key===at.key&&row.pass===pass&&row.line===actual.line;
       });
      }
      return {ok:valid&&sent===0&&JSON.stringify(CURP.meter)===before,counts,sent};
     }finally{owner.cancel();RUN.dose=priorDose;relClose();}
    });
    ok(passPlan.ok,tag+'native multi-pass schedule exact; head-only v1 transport refused '+JSON.stringify(passPlan));
    // Synthetic v2 review only: exact native coordinates and rendered text,
    // no request owner, semantic verdict, provider, launch, or meter write.
    const passReview=await p.evaluate(()=>{
     const n=Object.values(BY).find(x=>x&&x.cf);
     if(!n)return {ok:false,why:'fixture address'};
     relPick([n.i],{quickLimit:40});
     const priorDose=RUN.dose,before=JSON.stringify(CURP.meter),work=JSON.stringify(CURP.work);
     let count=0,valid=true;
     try{
      for(const dose of REL_DOSES){
       RUN.dose=dose;
       const scope='synthetic-v2-review',prep=qrPreparePassReview(RUN,CURP,scope,'v2','Synthetic concern about a meeting');
       if(!prep.ok)return {ok:false,why:prep.code};
       const response={version:2,requestId:'v2',dose,lines:prep.request.steps.map((r,i)=>({...r,tail:'holding concern '+i}))};
       const bind=r=>qrBindPassReview(prep.snapshot,RUN,CURP,scope,r);
       const out=bind(response);
       if(!out.ok)return {ok:false,why:out.code};
       count+=out.review.lines.length;
       valid=valid&&out.requiresSemanticReview&&Object.isFrozen(out.review.lines)&&
        !('profile' in prep.request)&&!('scope' in prep.request)&&!('text' in out.review);
       valid=valid&&out.review.lines.every((row,i)=>{
        const at=relAt(Math.floor(i/dose)),pass=i%dose,advanced=relPassAt(at,pass),
         head=at.ch[2]==='truth'?relKnow(C3_TRUTH+row.tail+'.'):C3_STEM+row.tail+'.',
         expected=pass?relShort(at,pass,head):head,el=document.createElement('div');
        el.innerHTML=relLineHtml(row.text);
        return Object.isFrozen(row)&&row.key===at.key&&row.pass===pass&&row.line===advanced.line&&
         row.text===expected&&el.textContent===row.text&&Number.isFinite(relStepSec({kind:pass?'pass':'head',text:row.text}));
       });
       const first=response.lines[0],second=response.lines[1];
       valid=valid&&bind({...response,lines:response.lines.slice(1)}).code==='response'&&
        bind({...response,lines:[second,first,...response.lines.slice(2)]}).code==='coordinate'&&
        bind({...response,lines:[{...first,line:first.line+1},...response.lines.slice(1)]}).code==='coordinate'&&
        bind({...response,lines:[first,{...second,tail:first.tail},...response.lines.slice(2)]}).code==='duplicate'&&
        bind({...response,lines:[{...first,tail:'<b>bad</b>'},...response.lines.slice(1)]}).code==='tail';
       RUN.dose=1;valid=valid&&bind(response).code==='stale';RUN.dose=dose;
       valid=valid&&qrBindPassReview(prep.snapshot,RUN,CURP,'other',response).code==='stale';
      }
      relBegin();
      return {ok:valid&&RUN.phase==='idle'&&JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work,count};
     }finally{RUN.dose=priorDose;relClose();}
    });
    ok(passReview.ok,tag+'v2 exact full-pass structural review and rejection controls '+JSON.stringify(passReview));
    /* 22 December, owner ruling: "I am releasing", guided opening. The Quick release's lines and its prompt row say "I am releasing", never "letting go of". */
    const qrStem=await p.evaluate(()=>{const at=relAt(0);const row=document.createElement('div');row.innerHTML=relPrHtml(at,relPrompt(at));
     return {stem:C3_STEM,prompt:row.textContent,head:relStepAt(at,0).text};});
    ok(/^I am releasing believing, perceiving, thinking, behaving, acting, and feeling that I am $/.test(qrStem.stem)&&/^I am releasing/.test(qrStem.prompt)&&/^I am releasing/.test(qrStem.head)&&!/letting go/i.test(qrStem.stem+qrStem.prompt+qrStem.head),tag+'the Quick release stem and prompt say "I am releasing" and "letting go of" appears nowhere: '+JSON.stringify(qrStem));
    // Exercise the native walker through its explicit reviewed-step seam.
    // The personalized launch remains closed; no actual provider is used.
    const fullPass=await p.evaluate(async()=>{
     const n=Object.values(BY).find(x=>x&&x.cf);
     if(!n)return {ok:false,why:'fixture address'};
     relPick([n.i],{quickLimit:40});
     const priorDose=RUN.dose,before=JSON.stringify(CURP.meter),work=JSON.stringify(CURP.work);
     let sent=0,reviewed=0,scope='synthetic-full-pass',counts=[],valid=true,reviewLines=null;
     const owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope}),
      async req=>{sent++;return {version:2,requestId:req.requestId,dose:req.dose,lines:req.steps.map((s,i)=>({...s,tail:'holding concern '+i}))};},
      ()=>new AbortController(),async(payload,signal)=>{reviewed++;reviewLines=payload.lines;return !signal.aborted&&payload.dose===RUN.dose&&payload.text==='Synthetic concern about a meeting';},2);
     try{
      for(const dose of REL_DOSES){
       RUN.dose=dose;
       const ordinary=relStepAt(relAt(0),1),x=await owner.start('synthetic-v2-'+dose,'Synthetic concern about a meeting');
       if(!x.ok)return {ok:false,why:x.code,dose};
       const denied=!owner.claimNative(x).ok,verdict=await owner.review(x),h=owner.claimNative(x);
       if(!verdict.ok||!h.ok)return {ok:false,why:verdict.code||h.code,dose};
       counts.push(x.lines.length);
       valid=valid&&denied&&reviewLines===x.lines&&x.lines.length===RUN.plan.length*dose&&!owner.claimNative(x).ok;
       valid=valid&&x.lines.every((row,i)=>{
        const at=relAt(Math.floor(i/dose)),pass=i%dose,step=relStepAt(at,pass,h.step),native=relStepAt(at,pass);
        if(!step||!native)return false;
        const el=document.createElement('div');el.innerHTML=relLineHtml(step.text);
        return row.line===relPassAt(at,pass).line&&step.at.key===row.key&&step.text===row.text&&step.kind===native.kind&&step.truth===native.truth&&el.textContent===step.text&&Number.isFinite(relStepSec(step));
       });
       valid=valid&&relStepAt(relAt(0),dose,h.step)===null&&relStepAt(relAt(0),0,null)===null&&relStepAt(relAt(0),1).text===ordinary.text;
       const from={phase:'run',idx:0,pass:0},span={a0:0,a1:1,key:'synthetic-span'},oldHeavy=RUN.heavy;
       RUN.phase='run';RUN.idx=0;RUN.pass=0;RUN.heavy={'0:0':'kept','0:1':'kept'};
       const card=relCar(span,h.step),view=document.createElement('div');if(card)view.innerHTML=card;
       const expectedSeconds=x.lines.reduce((sum,row,i)=>sum+relStepSec(relStepAt(relAt(Math.floor(i/dose)),row.pass,h.step)),0)+COOLING.reduce((sum,text)=>sum+relSec({kind:'cool',text}),0);
       valid=valid&&relCur(h.step)?.text===x.lines[0].text&&relSoon(h.step)?.text===x.lines[1].text&&Math.abs(relSecFrom(from,h.step)-expectedSeconds)<0.00001&&view.textContent.includes(x.lines[0].text.split('that I am ').at(-1))&&view.textContent.includes(x.lines[1].text.split('that I am ').at(-1))&&JSON.stringify(relHeavyAt(n,h.step))===JSON.stringify(x.lines.slice(0,2).map(row=>row.text));
       scope='revoked';valid=valid&&relCur(h.step)===null&&relSoon(h.step)===null&&relSecFrom(from,h.step)===null&&relCar(span,h.step)===null&&relHeavyAt(n,h.step)===null;
       scope='synthetic-full-pass';valid=valid&&relCur(h.step)===null;
       RUN.heavy=oldHeavy;RUN.phase='idle';
       relBegin();valid=valid&&RUN.open&&RUN.phase==='idle'&&RUN.quickLimit===40;
       scope='revoked';valid=valid&&relStepAt(relAt(0),0,h.step)===null;
       scope='synthetic-full-pass';valid=valid&&relStepAt(relAt(0),0,h.step)===null;
      }
      return {ok:valid&&sent===REL_DOSES.length&&reviewed===REL_DOSES.length&&JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work,counts,sent,reviewed};
     }finally{owner.cancel();RUN.dose=priorDose;relClose();}
    });
    ok(fullPass.ok,tag+'native full-pass synthetic review render timing and no fallback '+JSON.stringify(fullPass));

    const walked=await p.evaluate(async()=>{
     const n=Object.values(BY).find(x=>x&&x.cf);if(!n)return {ok:false};
     relPick([n.i],{quickLimit:40});
     const priorDose=RUN.dose,before=JSON.stringify(CURP.meter),work=JSON.stringify(CURP.work);
     let scope='synthetic-walk',counts=[],valid=true;
     const owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope}),
      async req=>({version:2,requestId:req.requestId,dose:req.dose,lines:req.steps.map((row,i)=>({...row,tail:'holding concern '+i}))}),
      ()=>new AbortController(),async()=>true,2);
     try{
      for(const dose of REL_DOSES){
       RUN.dose=dose;
       const x=await owner.start('walk-'+dose,'Synthetic concern');if(!x.ok)return {ok:false,why:x.code};
       await owner.review(x);const h=owner.claimNative(x);if(!h.ok)return {ok:false,why:h.code};
       const w=h.walk(),first=w.current();valid=valid&&!!first&&!h.walk()&&w.state().reach===0&&w.pause()&&!w.acknowledge(first)&&w.resume();
       for(let i=0;i<x.lines.length;i++){
        const ticket=w.current(),row=x.lines[i];if(!ticket)return {ok:false,why:'missing ticket',dose,i};
        valid=valid&&ticket.text===row.text&&ticket.key===row.key&&ticket.pass===row.pass&&!w.acknowledge({...ticket})&&w.acknowledge(ticket)&&!w.acknowledge(ticket);
       }
       const state=w.state();counts.push(state.acknowledged);
       valid=valid&&state.phase==='complete'&&state.reach===RUN.plan.length&&state.acknowledged===x.lines.length&&!w.current()&&h.step(relAt(0),0)===null&&RUN.phase==='idle';
      }
      const x=await owner.start('walk-stop','Synthetic concern');await owner.review(x);const h=owner.claimNative(x),w=h.walk();
      w.acknowledge(w.current());const inFlight=w.current();scope='revoked';
      valid=valid&&!w.acknowledge(inFlight)&&w.state().phase==='revoked'&&w.state().reach===1;
      scope='synthetic-walk';valid=valid&&!w.current();
      relBegin();valid=valid&&RUN.open&&RUN.phase==='idle';
      return {ok:valid&&JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work,counts};
     }finally{owner.cancel();RUN.dose=priorDose;relClose();}
    });
    ok(walked.ok,tag+'native reviewed acknowledgement cursor pause retry and revocation '+JSON.stringify(walked));

    const booked=await p.evaluate(async()=>{
     const n=Object.values(BY).find(x=>x&&x.cf);if(!n)return {ok:false};
     relPick([n.i],{quickLimit:40});
     const priorDose=RUN.dose,before=JSON.stringify(CURP.meter),work=JSON.stringify(CURP.work);
     let scope='synthetic-bookmark',valid=true,counts=[];
     const owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope}),
      async req=>({version:2,requestId:req.requestId,dose:req.dose,lines:req.steps.map((row,i)=>({...row,tail:'holding concern '+i}))}),
      ()=>new AbortController(),async()=>true,2);
     try{
      for(const dose of REL_DOSES){
       RUN.phase='idle';RUN.dose=dose;RUN.books={};
       const x=await owner.start('book-'+dose,'Synthetic concern');if(!x.ok)return {ok:false,why:x.code};
       await owner.review(x);const h=owner.claimNative(x);if(!h.ok)return {ok:false,why:h.code};
       RUN.phase='run';RUN.idx=0;RUN.pass=0;RUN.look=false;
       const entry=relBookEntry('0:0',h.step),late=relBookEntry('0:'+(dose-1),h.step);
       valid=valid&&!!entry&&entry.text===x.lines[0].text&&!!late&&late.text===x.lines[dose-1].text&&
        relBookEntry('0:'+dose,h.step)===null&&relBookEntry('bad',h.step)===null&&
        !relBookToggle()&&Object.keys(RUN.books).length===0;
       valid=valid&&relBookApply('0:0',h.step)&&RUN.books['0:0'].text===x.lines[0].text&&
        !relBookApply('0:0',h.step)&&Object.keys(RUN.books).length===0;
       valid=valid&&relBookApply('0:1',h.step)&&RUN.books['0:1'].text===x.lines[1].text;
       scope='revoked';
       valid=valid&&relBookEntry('0:0',h.step)===null&&!relBookApply('0:0',h.step)&&
        !relBookApply('0:1',h.step)&&Object.keys(RUN.books).length===1;
       scope='synthetic-bookmark';valid=valid&&relBookEntry('0:0',h.step)===null;
       counts.push(dose);
      }
      return {ok:valid&&JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work,counts};
     }finally{owner.cancel();RUN.books={};RUN.dose=priorDose;relClose();}
    });
    ok(booked.ok,tag+'native reviewed bookmark exact statement and revoked no fallback '+JSON.stringify(booked));

    const guided=await p.evaluate(async()=>{
     const n=Object.values(BY).find(x=>x&&x.cf);if(!n)return {ok:false};
     relPick([n.i],{quickLimit:40});
     const priorDose=RUN.dose,before=JSON.stringify(CURP.meter),work=JSON.stringify(CURP.work);
     let scope='synthetic-guided',valid=true,counts=[];
     const owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope}),
      async req=>({version:2,requestId:req.requestId,dose:req.dose,lines:req.steps.map((row,i)=>({...row,tail:'holding concern '+i}))}),
      ()=>new AbortController(),async()=>true,2);
     const surface=document.createElement('div');let seq=0,jobs=new Map();
     const clock={set(fn,ms){const k=++seq;jobs.set(k,{fn,ms});return k;},clear(k){jobs.delete(k);}};
     const latest=()=>Array.from(jobs.values()).at(-1);
     try{
      for(const dose of REL_DOSES){
       RUN.dose=dose;RUN.books={};
       const x=await owner.start('guided-'+dose,'Synthetic concern');if(!x.ok)return {ok:false,why:x.code};
       await owner.review(x);const h=owner.claimNative(x),session=relReviewedHost(h,surface,clock);
       if(!session||!session.start())return {ok:false,why:'start',dose};
       const first=latest(),firstRow=surface.querySelector('[aria-current="true"]');
       valid=valid&&!!firstRow&&firstRow.textContent.includes(x.lines[0].tail)&&first.ms>0&&
        session.state().acknowledged===0&&session.settlement()===null&&session.bookmark()&&RUN.books['0:0'].text===x.lines[0].text;
       valid=valid&&session.pause()&&jobs.size===0;first.fn();
       valid=valid&&session.state().acknowledged===0&&session.resume();
       first.fn();valid=valid&&session.state().acknowledged===0;
       for(let i=0;i<x.lines.length;i++){
        const job=latest(),row=surface.querySelector('[aria-current="true"]');
        if(!job||!row)return {ok:false,why:'missing presentation',dose,i};
        valid=valid&&row.getAttribute('data-relh')===Math.floor(i/dose)+':'+i%dose&&row.textContent.includes(x.lines[i].tail)&&job.ms>0;
        job.fn();job.fn();
       }
       const end=session.state(),prefix=session.settlement();counts.push(end.acknowledged);
       valid=valid&&!!prefix&&Object.isFrozen(prefix)&&Object.isFrozen(prefix.keys)&&prefix.runId===RUN.id&&
        prefix.reach===RUN.plan.length&&JSON.stringify(prefix.keys)===JSON.stringify(RUN.plan)&&
        end.phase==='complete'&&end.acknowledged===x.lines.length&&end.reach===RUN.plan.length&&
        jobs.size===0&&surface.innerHTML===''&&Object.keys(RUN.books).length===0&&RUN.phase==='idle'&&h.step(relAt(0),0)===null;
      }
      const x=await owner.start('guided-revoke','Synthetic concern');await owner.review(x);
      const h=owner.claimNative(x),session=relReviewedHost(h,surface,clock);
      if(!session||!session.start())return {ok:false,why:'revoke start'};
      session.bookmark();const late=latest();scope='revoked';late.fn();
      valid=valid&&session.state().phase==='revoked'&&session.state().acknowledged===0&&session.settlement()===null&&surface.innerHTML===''&&jobs.size===0&&Object.keys(RUN.books).length===0;
      scope='synthetic-guided';
      const z=await owner.start('guided-partial','Synthetic concern');await owner.review(z);
      const partial=relReviewedHost(owner.claimNative(z),surface,clock);
      if(!partial||!partial.start())return {ok:false,why:'partial start'};
      latest().fn();const stopped=partial.stop(),slice=partial.settlement();
      valid=valid&&stopped.phase==='stopped'&&stopped.acknowledged===1&&!!slice&&slice.reach===1&&
       JSON.stringify(slice.keys)===JSON.stringify(RUN.plan.slice(0,1))&&surface.innerHTML===''&&jobs.size===0;
      const y=await owner.start('guided-close','Synthetic concern');await owner.review(y);
      const closing=relReviewedHost(owner.claimNative(y),surface,clock);
      if(!closing||!closing.start())return {ok:false,why:'close start'};
      closing.bookmark();const afterClose=latest();relClose();afterClose.fn();
      valid=valid&&closing.state().phase==='stopped'&&closing.settlement()===null&&surface.innerHTML===''&&jobs.size===0&&Object.keys(RUN.books).length===0;
      return {ok:valid&&JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work,counts};
     }finally{owner.cancel();relReviewedDispose();RUN.dose=priorDose;relClose();}
    });
    ok(guided.ok,tag+'native synthetic guided session render timing pause stop bookmark cleanup '+JSON.stringify(guided));

    // Drive the real Quick Release box, Patterns and Go with a disposable synthetic
    // handler. Production binding stays disabled; no private capture or writes.
    /* this drives its own synthetic journey over a panel with the production
       binding off; since the flag shipped on (4 December) it holds the flag
       off for its own length and puts it back after */
    const textJourney=await p.evaluate(async()=>{
     QUICK_RELEASE_ENABLED=false;
     setTab(TAB.IMPRINTS);render();stRelPanel();
     const panel=document.querySelector('#strelqr .qr-panel'),input=panel&&panel.querySelector('#qr-text'),go=panel&&panel.querySelector('#qr-go');
     /* the Text button this drove to open the box is gone, 4 December; the
        test-only handler below opens the box itself */
     /* no Patterns of its own since 13 December: the dose is the ordinary
        row's own field, set here the way a person sets it, and the ceiling is
        the panel's fixed floor */
     const dose=document.getElementById('strdose');
     const n=Object.values(BY).find(x=>x&&x.cf);
     if(!input||!go||!dose||panel.querySelector('#qr-limit')||!n||!input.disabled||!go.disabled)return {ok:false,why:'preview'};
     const before=JSON.stringify(CURP.meter),work=JSON.stringify(CURP.work),profile=CURP,priorDose=RUN.dose;
     let sent=0,reviewed=0,scope='synthetic-text-control',journey=null,owner=null,task=null,seq=0,jobs=new Map();
     const surface=document.createElement('div'),clock={set(fn){const id=++seq;jobs.set(id,fn);return id;},clear(id){jobs.delete(id);}};
     const fixture='Synthetic concern about a meeting';
     try{
      // Test-only handler on the actual panel controls; never registered by app.
      go.onclick=()=>{
       if(task||input.value!==fixture)return;
       input.value='';go.disabled=true;
       relPick([n.i],{quickLimit:qrPanelLimit()});
       const id=RUN.id;
       owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope}),async req=>{
        sent++;if(req.text!==fixture)throw Error('not fixture');
        return {version:2,requestId:req.requestId,dose:req.dose,lines:req.steps.map((s,i)=>({...s,tail:'holding concern '+i}))};
       },()=>new AbortController(),async p=>{reviewed++;return p.text===fixture&&p.dose===25;},2);
       journey=qrTextJourney(owner,()=>RUN.open&&RUN.id===id&&CURP===profile&&scope==='synthetic-text-control',h=>relReviewedHost(h,surface,clock));
       task=journey.start('text-control-fixture',fixture);
      };
      dose.value='25';dose.dispatchEvent(new Event('change'));
      input.disabled=false;go.disabled=false;input.value=fixture;go.click();go.click();
      if(!task||!(await task).ok)return {ok:false,why:'launch'};
      const row=surface.querySelector('[aria-current="true"]');
      const started=!!row&&row.textContent.includes('holding concern 0')&&RUN.quickLimit===20&&RUN.dose===25&&input.value===''&&sent===1&&reviewed===1&&journey.state().acknowledged===0;
      while(jobs.size)Array.from(jobs.values())[0]();
      const end=journey.state(),prefix=journey.settlement();
      const exact=end.phase==='complete'&&!!prefix&&prefix.reach===RUN.plan.length&&JSON.stringify(prefix.keys)===JSON.stringify(RUN.plan)&&jobs.size===0&&surface.innerHTML==='';
      return {ok:started&&exact&&JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work,sent,reviewed,reach:prefix&&prefix.reach};
     }finally{
      if(journey)journey.cancel();else if(owner)owner.cancel();
      input.value='';input.disabled=true;go.disabled=true;go.onclick=null;
      relReviewedDispose();RUN.dose=priorDose;relClose();stRelPanel();
     }
    });
    await p.evaluate(()=>{QUICK_RELEASE_ENABLED=true;stRelPanel();});
    ok(textJourney.ok,tag+'real panel box, the ordinary row\'s Patterns and Go through reviewed native candidate journey '+JSON.stringify(textJourney));

    // The connected native mount, 3 December: the same reviewed host, on the
    // one surface a person can see (relReviewedOpen in the Release screen),
    // reached as a journey's mount. Synthetic transport and reviewer only;
    // the public panel stays disabled and is not touched here. A manual
    // clock drives the walk line by line, then one real-clock advance.
    const connected=await p.evaluate(async()=>{
     const n=Object.values(BY).find(x=>x&&x.cf);if(!n)return {ok:false,why:'fixture address'};
     const priorDose=RUN.dose,realClock=REL_REVIEWED_CLOCK,before=JSON.stringify(CURP.meter),work=JSON.stringify(CURP.work);
     let scope='synthetic-connected',seq=0,jobs=new Map(),why=[];
     const manual={set(fn,ms){const k=++seq;jobs.set(k,{fn,ms});return k;},clear(k){jobs.delete(k);}};
     const latest=()=>Array.from(jobs.values()).at(-1);
     const settle=()=>new Promise(r=>setTimeout(r,0));
     const check=(c,m)=>{if(!c)why.push(m);return c;};
     const owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope}),
      async req=>({version:2,requestId:req.requestId,dose:req.dose,lines:req.steps.map((s,i)=>({...s,tail:'holding concern '+i}))}),
      ()=>new AbortController(),async()=>true,2);
     const fresh=()=>{relPick([n.i],{quickLimit:40});RUN.dose=20;RUN.books={};};
     const journeyFor=()=>{const id=RUN.id;return qrTextJourney(owner,()=>RUN.open&&RUN.id===id&&scope.startsWith('synthetic'),relReviewedOpen,()=>({run:RUN,profile:CURP}));};
     try{
      // A connected node that is not the stamped mount is refused before a walker is issued.
      fresh();
      let x=await owner.start('c-refuse','Synthetic concern');await owner.review(x);let h=owner.claimNative(x);
      const stray=document.createElement('div');document.body.appendChild(stray);
      check(relReviewedHost(h,stray,manual)===null,'stray connected node accepted');stray.remove();
      const fake=document.createElement('div');fake.id='relqr';fake.setAttribute('data-relqr','another-run');
      document.getElementById('rel').appendChild(fake);
      check(relReviewedHost(h,fake,manual)===null,'mount stamped for another run accepted');fake.remove();
      check(REL_REVIEWED_HOST===null,'refusal left a host installed');
      owner.cancel();relClose();

      // The full walk, through qrTextJourney with relReviewedOpen as its mount.
      REL_REVIEWED_CLOCK=manual;fresh();
      let j=journeyFor();
      const started=await j.start('c-full','Synthetic concern');
      await settle();
      const rel=document.getElementById('rel'),surface=document.getElementById('relqr');
      check(started.ok,'journey did not start '+JSON.stringify(started));
      check(!!surface&&surface.isConnected&&rel.contains(surface)&&getComputedStyle(rel).display!=='none'&&document.body.classList.contains('rel-on'),'mount not on screen');
      let row=surface&&surface.querySelector('[aria-current="true"]');
      const r=row&&row.getBoundingClientRect(),hit=r&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
      check(!!row&&row.getAttribute('data-relh')==='0:0'&&row.textContent.includes('holding concern 0')&&!!hit&&(hit===row||row.contains(hit)),'first line not visible on the centre');
      check(document.activeElement===document.getElementById('relqrpause'),'focus did not land on Pause');
      check(document.getElementById('relqrsay').textContent===row.querySelector('.rel-cr-t').textContent,'screen reader line does not match the live row');
      check(['Release','Reframe'].includes(document.querySelector('#relpr span.rel-sr').textContent),'prompt half missing');
      check(!surface.querySelector('.rel-line')&&[...surface.querySelectorAll('[data-relh]')].every(b=>b.tabIndex===-1)&&surface.querySelector('.rel-cr-l').tabIndex===0,'rows or list focus wrong');
      check([...surface.querySelectorAll('.rel-bk,.rel-cr-m')].every(el=>el.getBoundingClientRect().height===0||getComputedStyle(el).visibility==='hidden'),'unbound heavy or bank controls drawn');
      check(j.state().acknowledged===0&&j.settlement()===null,'acknowledged before any line ended');
      document.getElementById('relqrbook').click();
      check(document.getElementById('relqrbook').getAttribute('aria-pressed')==='true'&&!!RUN.books['0:0']&&/that I am holding concern 0\.$/.test(RUN.books['0:0'].text)&&row.hasAttribute('data-book'),'bookmark');
      const firstJob=latest();
      document.getElementById('relqrpause').click();
      check(document.getElementById('relqrpause').getAttribute('aria-label')==='Play'&&jobs.size===0&&document.getElementById('relqrbook').disabled,'pause');
      firstJob.fn();await settle();
      check(j.state().acknowledged===0&&j.state().phase==='paused','a stale timer advanced a paused session');
      document.getElementById('relqrpause').click();await settle();
      check(document.getElementById('relqrpause').getAttribute('aria-label')==='Pause'&&jobs.size===1&&!document.getElementById('relqrbook').disabled,'resume');
      relRender();await settle();
      check(document.getElementById('relqr')===surface&&j.state().phase==='run','a redraw replaced the live session');
      const total=RUN.plan.length*20;let walked=true;
      for(let i=0;i<total;i++){
       const job=latest();row=surface.querySelector('[aria-current="true"]');
       if(!job||!row){walked=false;why.push('missing presentation '+i);break;}
       walked=walked&&row.getAttribute('data-relh')===Math.floor(i/20)+':'+i%20&&row.textContent.includes('holding concern '+i)&&row.classList.contains('now');
       job.fn();await settle();
      }
      check(walked,'walk out of order');
      const end=j.state(),prefix=j.settlement();
      const card=document.querySelector('#rel .rel-qrend'),done=document.getElementById('relqrdone');
      check(end.phase==='complete'&&end.acknowledged===total&&!!prefix&&prefix.reach===RUN.plan.length&&JSON.stringify(prefix.keys)===JSON.stringify(RUN.plan),'completion');
      check(!!card&&card.textContent==='Quick Release finished. Nothing was saved and nothing was charged.'&&document.activeElement===done&&surface.innerHTML===''&&jobs.size===0&&Object.keys(RUN.books).length===0,'ended card');
      relRender();await settle();
      check(!!document.querySelector('#rel .rel-qrend'),'ended card redrawn away');
      done.click();
      /* CHANGED 21 December, owner ruling: the card closes with a 200 ms transition, so it is hidden once that has played */
      await new Promise(r=>setTimeout(r,320));
      check(!RUN.open&&getComputedStyle(rel).display==='none'&&!document.body.classList.contains('rel-on'),'Done did not close');
      j.cancel();

      // End session part way: one line acknowledged, then the real button.
      fresh();j=journeyFor();await j.start('c-stop','Synthetic concern');await settle();
      latest().fn();await settle();
      document.getElementById('relqrstop').click();await settle();
      const stopped=j.state();
      check(stopped.phase==='stopped'&&stopped.acknowledged===1&&j.settlement().reach===1&&document.querySelector('#rel .rel-qrend').textContent==='Quick Release ended. Nothing was saved and nothing was charged.','end session');
      document.getElementById('relqrdone').click();if(document.getElementById('relclose'))document.getElementById('relclose').click();j.cancel();

      // Context drift revokes, and the card says why.
      fresh();j=journeyFor();await j.start('c-revoke','Synthetic concern');await settle();
      const late=latest();scope='revoked';late.fn();await settle();
      check(document.querySelector('#rel .rel-qrend')&&document.querySelector('#rel .rel-qrend').textContent==='Quick Release stopped because its plan changed. Nothing was saved and nothing was charged.'&&jobs.size===0,'revocation card');
      scope='synthetic-connected';relClose();j.cancel();

      // Closing the Release screen mid walk stops the host and leaves nothing behind.
      fresh();j=journeyFor();await j.start('c-close','Synthetic concern');await settle();
      const pending=latest();relClose();pending.fn();await settle();
      check(REL_REVIEWED_HOST===null&&REL_REVIEWED_VIEW===null&&jobs.size===0&&!RUN.open,'close mid walk');
      j.cancel();

      // The real clock advances a line on its own.
      REL_REVIEWED_CLOCK=realClock;fresh();j=journeyFor();await j.start('c-real','Synthetic concern');
      const t0=Date.now();
      while(j.state().acknowledged<1&&Date.now()-t0<15000)await new Promise(r=>setTimeout(r,100));
      const real=j.state().acknowledged;
      document.getElementById('relqrstop').click();await settle();
      check(real===1&&j.state().phase==='stopped','real clock did not advance one line ('+real+')');
      document.getElementById('relqrdone').click();if(document.getElementById('relclose'))document.getElementById('relclose').click();j.cancel();
      check(JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work,'record changed');
      return {ok:why.length===0,why};
     }finally{owner.cancel();REL_REVIEWED_CLOCK=realClock;relReviewedDispose();RUN.dose=priorDose;RUN.books={};relClose();}
    });
    ok(connected.ok,tag+'connected native mount: visible walk, focus, live line, pause, bookmark, end, revoke, close, real clock '+JSON.stringify(connected));

    // The same controls from the keyboard alone, with trusted key events.
    await p.evaluate(async()=>{
     const n=Object.values(BY).find(x=>x&&x.cf);
     window.__qrClock=REL_REVIEWED_CLOCK;
     REL_REVIEWED_CLOCK={set(){return 1;},clear(){}};
     relPick([n.i],{quickLimit:40});RUN.dose=20;
     const owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope:'synthetic-keys'}),
      async req=>({version:2,requestId:req.requestId,dose:req.dose,lines:req.steps.map((s,i)=>({...s,tail:'holding concern '+i}))}),
      ()=>new AbortController(),async()=>true,2);
     const x=await owner.start('keys','Synthetic concern');await owner.review(x);
     window.__qrHost=relReviewedOpen(owner.claimNative(x));window.__qrHost.start();window.__qrOwner=owner;
    });
    await p.keyboard.press('Enter');
    const keyPaused=await p.evaluate(()=>__qrHost.state().phase==='paused'&&document.activeElement.id==='relqrpause'&&document.activeElement.getAttribute('aria-label')==='Play');
    await p.keyboard.press('Space');
    const keyResumed=await p.evaluate(()=>__qrHost.state().phase==='run');
    await p.keyboard.press('Tab');
    const onEnd=await p.evaluate(()=>document.activeElement.id==='relqrstop');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(50);
    const keyEnded=await p.evaluate(()=>__qrHost.state().phase==='stopped'&&document.activeElement.id==='relqrdone');
    await p.keyboard.press('Enter');
    const keyClosed=await p.evaluate(()=>{const r=!RUN.open;REL_REVIEWED_CLOCK=window.__qrClock;__qrOwner.cancel();relClose();delete window.__qrHost;delete window.__qrOwner;delete window.__qrClock;return r;});
    ok(keyPaused&&keyResumed&&onEnd&&keyEnded&&keyClosed,tag+'connected session keyboard: Enter pauses, Space plays, Tab reaches End session, Enter ends, Enter on Done closes '+JSON.stringify({keyPaused,keyResumed,onEnd,keyEnded,keyClosed}));

    // Candidate-to-record vertical slice. Test-only ordinary replay against
    // an exact re-planned prefix, never disabling the runtime Quick Release
    // authorization fence. Local disposable profile and blocked HTTP only.
    const recordBridge=await p.evaluate(async()=>{
     const priorDose=RUN.dose;let report=[];
     for(const mode of ['partial','zero','refused']){
      CHARGES.forEach(c=>{S.charge[c]=7;});
      const ids=compute().carrying.slice(0,2).map(n=>n.i);
      if(ids.length!==2)return {ok:false,why:'addresses'};
      relPick(ids,{quickLimit:40});RUN.dose=20;
      const before=JSON.stringify(CURP.meter),work=JSON.stringify(CURP.work),keys=(CURP.meter.unique||[]).slice(),profile=CURP;
      const owner=qrRequestOwner(()=>({run:RUN,profile:CURP,scope:'record-fixture'}),async req=>({version:2,requestId:req.requestId,dose:req.dose,lines:req.steps.map((s,i)=>({...s,tail:'holding concern '+i}))}),()=>new AbortController(),async()=>true,2);
      let jobs=new Map(),seq=0;
      const surface=document.createElement('div'),clock={set(fn){let id=++seq;jobs.set(id,fn);return id;},clear(id){jobs.delete(id);}};
      const id=RUN.id,j=qrTextJourney(owner,()=>CURP===profile&&RUN.id===id&&RUN.open,h=>relReviewedHost(h,surface,clock),()=>({run:RUN,profile:CURP}));
      try{
       if(!(await j.start('record-'+mode,'Synthetic concern')).ok)return {ok:false,why:'start',mode};
       if(mode!=='zero')for(let i=0;i<26;i++){let fn=jobs.values().next().value;if(!fn)return {ok:false,why:'timer',mode};fn();}
       j.stop();const projection=j.recordProjection();
       if(!projection||projection.reach!==(mode==='zero'?0:2)||JSON.stringify(CURP.meter)!==before||JSON.stringify(CURP.work)!==work)return {ok:false,why:'projection',mode};
       if(projection.noWrite){report.push({mode,ok:true,reach:0});continue;}
       // Separate ordinary fixture run. Exact full plan must match, so
       // candidate data never bypasses relQuickBlocked or writes directly.
       j.cancel();relClose();relPick(ids);RUN.dose=projection.dose;
       if(!qrSameKeys(RUN.plan,projection.plan)||RUN.quickLimit!==null)return {ok:false,why:'ordinary plan',mode};
       RUN.phase='run';RUN.idx=projection.idx;RUN.pass=projection.pass;RUN.halted=projection.halted;
       if(!qrSameKeys(relSettlementSlice().keys,projection.keys))return {ok:false,why:'native prefix',mode};
       const tally=relCounts(),save=pSaveSnap;
       try{if(mode==='refused')pSaveSnap=()=>false;relCoolDown();}finally{pSaveSnap=save;}
       const opened=(CURP.meter.unique||[]).filter(k=>!keys.includes(k));
       const oldMeter=JSON.parse(before);
       const ok=mode==='refused'?RUN.saved===false&&RUN.recordRestored===true&&JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work:
        RUN.saved===true&&qrSameKeys(opened,projection.keys)&&RUN.reach===projection.reach&&
        CURP.meter.relLines===(oldMeter.relLines||0)+tally.said&&CURP.meter.truthLines===(oldMeter.truthLines||0)+tally.put;
       report.push({mode,ok,reach:projection.reach,saved:RUN.saved});
      }finally{j.cancel();relReviewedDispose();relClose();RUN.dose=priorDose;}
     }
     return {ok:report.length===3&&report.every(x=>x.ok),report};
    });
    ok(recordBridge.ok,tag+'reviewed terminal projection to ordinary durable writer fixture '+JSON.stringify(recordBridge));

    // The actual local writer must spend only the immutable reached prefix.
    // All writes stay in this disposable browser context; HTTP(S) is blocked.
    const settled=await p.evaluate(()=>{
     CHARGES.forEach(c=>{S.charge[c]=7;});
     const ids=compute().carrying.slice(0,2).map(n=>n.i);
     if(ids.length!==2)return {ok:false,why:'fixture addresses'};
     const before=(CURP.meter.unique||[]).slice();
     relPick(ids);
     const full=RUN.plan.slice();
     if(full.length<4){relClose();return {ok:false,why:'fixture plan'};}
     RUN.phase='run';RUN.idx=1;RUN.pass=1;RUN.halted=true;
     const receipt=relSettlementSlice();
     const exact=receipt.runId===RUN.id&&receipt.planN===full.length&&receipt.reach===2&&Object.isFrozen(receipt)&&Object.isFrozen(receipt.keys)&&JSON.stringify(receipt.keys)===JSON.stringify(full.slice(0,2));
     relCoolDown();
     const after=(CURP.meter.unique||[]).filter(k=>!before.includes(k));
     const result={ok:exact&&RUN.saved&&RUN.reach===2&&RUN.planN===full.length&&JSON.stringify(RUN.plan)===JSON.stringify(receipt.keys)&&JSON.stringify(after)===JSON.stringify(receipt.keys),ids:ids.length,reach:RUN.reach,spent:after.length,saved:RUN.saved,keys:(CURP.meter.unique||[]).slice(),work:JSON.stringify(CURP.work)};
     relClose();
     return result;
    });
    ok(settled.ok,tag+'native partial completion saves exact reached keys '+JSON.stringify(settled));
    const refused=await p.evaluate(()=>{
     CHARGES.forEach(c=>{S.charge[c]=7;});
     const ids=compute().carrying.slice(0,2).map(n=>n.i);
     const before=JSON.stringify(CURP.meter);
     const work=JSON.stringify(CURP.work);
     relPick(ids);
     if(!RUN.plan.length){relClose();return {ok:false,why:'fixture plan'};}
     RUN.phase='run';RUN.idx=0;RUN.pass=1;RUN.halted=true;
     const save=pSaveSnap;
     try{pSaveSnap=()=>false;relCoolDown();}
     finally{pSaveSnap=save;}
     const result={ok:RUN.saved===false&&RUN.recordRestored===true&&JSON.stringify(CURP.meter)===before&&JSON.stringify(CURP.work)===work,saved:RUN.saved,restored:RUN.recordRestored};
     relClose();return result;
    });
    ok(refused.ok,tag+'native refused save restores local meter and work '+JSON.stringify(refused));
    await p.reload({waitUntil:'load'});
    await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:30000});
    await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
    const durable=await p.evaluate(expected=>{
     if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
     loadP(0);
     return !showOnly()&&JSON.stringify(CURP.meter.unique||[])===JSON.stringify(expected.keys)&&JSON.stringify(CURP.work)===expected.work;
    },{keys:settled.keys,work:settled.work});
    ok(durable,tag+'native saved reached keys and work survive reload without failed-save residue');
    const example=await p.evaluate(()=>{
     const ix=PEOPLE.findIndex((x,i)=>i>0&&x);
     if(ix<0)return false;
     loadP(ix);setTab(TAB.IMPRINTS);render();stRelPanel();
     /* 5 December, P0: a worked example used to delete the panel and the
        release options, which the owner saw as the feature vanishing. It
        shows both now and runs neither: Go disabled with its own refusal,
        and the ordinary Release still a preview line with no live button. */
     /* 13 December, his words: "get rid of the text that says open your own
        profile to use quick release, and also get rid of the text that says a
        worked example shows every reading." Go is still disabled and the live
        Release still absent; neither refusal is printed, the inert Release
        carries its line on tap instead */
     const go=document.querySelector('#strelqr #qr-go'), why=document.getElementById('qr-unavailable'), shw=document.getElementById('strshow');
     return showOnly()&&!!document.querySelector('#strelqr .qr-panel')&&!!go&&go.disabled&&!why&&
      !document.querySelector('#strel .show-note')&&!/worked example|your own profile to use/i.test(document.getElementById('strel').innerText)&&
      !!shw&&shw.getAttribute('aria-disabled')!=='true'&&shw.getAttribute('data-tip')===showLine('release')&&
      !!document.querySelector('#strel .rel-fields')&&!document.getElementById('strun');
    });
    ok(example,tag+'worked example shows the panel and options, disabled, runs nothing, and prints neither refusal');
    /* Imprints and the Journal are one page since 25 December, so outside is any other tab */
    await p.evaluate(()=>{loadP(0);setTab(TAB.FIELD);render();stRelPanel();});
    ok(await p.locator('#strelqr .qr-panel').count()===0,tag+'panel removed outside Imprints');
    ok(errors.length===0,tag+'no page errors '+errors.join(' | '));
    console.log(tag+'blocked HTTP(S) requests: '+remote.length);
   }catch(e){ok(false,tag+String(e.message));}
   finally{await p.close();}
  }
  /* ============================================================
   GO, 4 December, on the person's own record. QUICK_RELEASE_ENABLED decides
   whether Go may be pressed, qrGoReady says why not, and relQuickBlocked
   needs a token bound to this run. Three states, the design's own:
   - flag off: Go disabled, and a quick plan with no token is closed and told;
   - flag on and the usage authority missing: Go disabled, the reason names it;
   - everything ready: a real Go press, the reviewed session, one settlement
     exactly once, and while the token is live the ordinary walker is refused
     without closing the session.
   The session's clock is the one thing replaced, by a fast timer the host
   already takes (REL_REVIEWED_CLOCK), so a dose of 20 does not take minutes.
   ============================================================ */
  {
   const tag='Go 1600x1000 ';
   const p=await b.newPage({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(String(e.message)));
   await p.route(/^https?:\/\//,r=>r.abort());
   try{
    await p.goto('file://'+FILE+'?dev=1',{waitUntil:'load'});
    await p.addStyleTag({content:'body.tab-imprints #strelqr{display:block !important}'}); /* round 11 hides the Imprints copy; see the first page */
    await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:30000});
    await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
    const ready=()=>p.evaluate(()=>{stRelPanel();const g=document.getElementById('qr-go'),u=document.getElementById('qr-unavailable');
     return {go:!!g&&g.disabled,text:document.getElementById('qr-text').disabled,why:u?u.textContent:null};});
    await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();setTab(TAB.IMPRINTS);render();
     Object.values(BY).filter(x=>x&&x.cf).slice(0,2).forEach(n=>{IMP_PICK[n.i]=true;ST_OFF[n.i]=false;});
     /* the build ships the flag on; off is the rollback, so it is held here */
     QUICK_RELEASE_ENABLED=false;});
    let r=await ready();
    ok(r.go&&r.text&&/Not available yet/.test(r.why||''),tag+'flag off: Go and the box disabled, and the panel says why '+JSON.stringify(r));
    const blocked=await p.evaluate(()=>{const ids=stRelModel().sel.map(n=>n.i);relPick(ids,{quickLimit:40});
     /* relBegin asks relQuickBlocked(false), which refuses without closing;
        relStep asks it with close set, which closes */
     const open=RUN.open;relBegin();const phase=RUN.phase;relStep();return {open,phase,after:RUN.open,auth:RUN.qrAuth};});
    ok(blocked.open&&blocked.phase==='idle'&&!blocked.after&&blocked.auth===null,tag+'a quick plan with no token is refused the walker and closed by relQuickBlocked '+JSON.stringify(blocked));
    r=await p.evaluate(()=>{QUICK_RELEASE_ENABLED=true;var keep=qrSettle;qrSettle=undefined;stRelPanel();
     const g=document.getElementById('qr-go'),u=document.getElementById('qr-unavailable'),out={go:g.disabled,why:u?u.textContent:null};
     qrSettle=keep;return out;});
    ok(r.go&&/usage/.test(r.why||''),tag+'flag on and the usage authority missing: Go disabled, the reason names it '+JSON.stringify(r));
    r=await ready();
    ok(r.go&&!r.text&&r.why===null,tag+'flag on and the box empty: Go dark, the box open, no note for an empty box '+JSON.stringify(r));
    /* THE WORDS THEMSELVES NOW DECIDE, 6 December, P0: Go answers to what is
       typed here, not to a list picked somewhere else (ui/quickrelease.js,
       qrFoundFromText), so typing is what lights it. Filled before the
       readiness check, not after, because that is the real order a person
       meets it in. */
    await p.fill('#qr-text','I keep bracing for the worst when my boss calls');
    r=await ready();
    ok(!r.go&&!r.text&&r.why===null,tag+'flag on and words typed: Go and the box enabled '+JSON.stringify(r));
    const before=await p.evaluate(()=>({left:meterBudget(CURP).left,u:CURP.meter.unique.length,runs:CURP.meter.qr.runs.length}));
    await p.evaluate(()=>{RUN.dose=20;REL_REVIEWED_CLOCK={set:function(fn){return setTimeout(fn,2);},clear:function(t){clearTimeout(t);}};});
    /* a quest under way, so a run that ends can be named by it (questNamed, ui/questui.js) */
    await p.evaluate(()=>questKeep(CURP,questTake(CURP,'QU004',1,{by:'person'})));
    await p.click('#qr-go');
    /* THE READY SCREEN, 13 December, his words: "immediately launch me to my
       setup ... when you're ready, press begin". Go lands on it, nothing is
       reserved, spent or mounted yet, and Begin starts the session */
    await p.waitForSelector('#relqrgo',{timeout:30000});
    const held=await p.evaluate(b=>({ph:document.querySelector('#rel [data-ph]').getAttribute('data-ph'),host:!!REL_REVIEWED_HOST,j:!!QR_JOURNEY,
     left:meterBudget(CURP).left===b.left,rows:document.querySelectorAll('#rel .rel-rd li, #rel .qpop-rows li').length,begin:document.getElementById('relqrgo').textContent,
     sws:!!document.querySelector('#rel .rel-sws')}),before);
    ok(held.ph==='ready'&&!held.host&&!held.j&&held.left&&held.rows>=3&&held.begin==='Begin'&&!held.sws,
     tag+'Go opens the ready screen with Begin, no settings, and nothing reserved or mounted '+JSON.stringify(held));
    await p.click('#relqrgo');
    await p.waitForSelector('#relqr [data-relh]',{timeout:60000});
    const live=await p.evaluate(()=>{const id=RUN.id,had=!!RUN.qrAuth&&RUN.qrAuth.runId===id;relBegin();relStep();
     return {had,open:RUN.open,host:!!REL_REVIEWED_HOST,id:RUN.id===id,plan:RUN.plan.length};});
    ok(live.had&&live.open&&live.host&&live.id,tag+'with a live token the ordinary walker is refused and the session stays up '+JSON.stringify(live));
    await p.waitForSelector('.rel-qrend',{timeout:120000});
    await p.waitForFunction(()=>!/Saving\./.test(document.querySelector('.rel-qrend').textContent),null,{timeout:60000});
    const end=await p.evaluate(()=>{const id=RUN.id,disk=JSON.parse(localStorage.getItem(PKEY)).find(x=>x.id===CURP.id);
     const q=disk.practice.quests.runs[0].steps.filter(x=>x.act==='did');
     return {quest:q.length===1&&q[0].by==='rule'&&q[0].ref.kind==='release'&&q[0].ref.id===id,card:document.querySelector('.rel-qrend').textContent,left:meterBudget(CURP).left,u:CURP.meter.unique.length,
      mine:CURP.meter.qr.runs.filter(x=>x.id===id).length,runs:CURP.meter.qr.runs.length,
      disk:disk.meter.qr.runs.filter(x=>x.id===id).length,plan:RUN.plan.length};});
    ok(end.quest,tag+'and the quest under way names that release, once, on the disk');
    /* CHANGED 25 December: what it charged is on the results, tests/relends.js */
    ok(/Saved to your record\./.test(end.card)&&!/charged/.test(end.card),tag+'the card says what was saved, after it was '+JSON.stringify(end.card));
    /* THE REST, 13 December: a finished walk rests five minutes, Skip opens at
       two, and Done leaves at any time */
    const rest=await p.evaluate(()=>{const k=document.getElementById('relqrskip');
     const o={ring:!!document.querySelector('#relqrrest #relsetd'),say:(document.querySelector('#relqrrest .rel-cl-i')||{}).textContent,skip:k&&k.textContent,dis:k&&k.disabled,done:!!document.getElementById('relqrdone')};
     RUN.settleAt-=REL_REST_FLOOR_S*1000;return o;});
    await p.waitForFunction(()=>{const k=document.getElementById('relqrskip');return k&&!k.disabled;},null,{timeout:5000}).catch(()=>{});
    const open2=await p.evaluate(()=>(document.getElementById('relqrskip')||{}).textContent);
    ok(rest.ring&&rest.say===await p.evaluate(()=>REL_REST)&&/^Skip in /.test(rest.skip)&&rest.dis&&rest.done&&open2==='Skip the rest',
     tag+'a finished Quick Release rests: the ring, the rest sentence, Skip held to the floor and then open, Done throughout '+JSON.stringify({rest,open2}));
    ok(end.left===before.left-end.plan&&end.u===before.u+end.plan&&end.runs===before.runs+1&&end.mine===1&&end.disk===1,
     tag+'one Go settles exactly once: '+end.plan+' keys, the allowance '+before.left+' to '+end.left+', one receipt on the record and the disk');
    await p.click('#relqrdone');
    /* CHANGED 25 December: Done ends the rest on the results, and the way back on them closes the card (tests/relends.js) */
    ok(await p.evaluate(()=>RUN.open&&!!document.querySelector('#rel .rel-hero')),tag+'Done shows what the run did');
    await p.click('#relclose');
    const closed=await p.evaluate(()=>({open:RUN.open,auth:RUN.qrAuth,left:meterBudget(CURP).left,runs:CURP.meter.qr.runs.length,j:QR_JOURNEY}));
    ok(!closed.open&&closed.auth===null&&closed.j===null&&closed.left===end.left&&closed.runs===end.runs,tag+'Done closes it and nothing moves again '+JSON.stringify(closed));
    /* A SECOND AND A THIRD GO ON THE SAME ADDRESSES, 4 December. Found that
       day: after a Quick Release charged lines, the next one on the same
       addresses said "Quick Release could not start." The run above ends at
       a whole address, which never showed it; a run ended part way through
       an address leaves that address's reframe planned without its release,
       and qrCompose could say that once a run. So the second run's clock
       stops after a few dozen steps, End settles what it reached, and the
       third Go must mount a session. Failed on the build before the fix. */
    const again=await p.evaluate(async()=>{
     /* CHANGED 22 December: the first Go above ran these two addresses to its end, and an address
        a finished run said now leaves the Imprints plate (relFlushPicks, tests/relflush.js), so
        the plate no longer still holds them for this second Go. They are ticked again, the same two
        the fixture picked at the top of this block, which is what a person asking for the same
        addresses twice does. What is asserted below is untouched. */
     Object.values(BY).filter(x=>x&&x.cf).slice(0,2).forEach(n=>{IMP_PICK[n.i]=true;ST_OFF[n.i]=false;});
     const ids=stRelModel().sel.map(n=>n.i);
     let ticks=0;REL_REVIEWED_CLOCK={set:function(fn){ticks++;return ticks>40?0:setTimeout(fn,2);},clear:function(t){clearTimeout(t);}};
     RUN.dose=20;const g2=await qrGo('I keep bracing for the worst when my boss calls',ids,20);
     for(let i=0;i<100&&ticks<=40;i++)await new Promise(r=>setTimeout(r,20));
     const u0=CURP.meter.unique.length;
     document.getElementById('relqrstop').click();
     for(let i=0;i<100&&!(document.querySelector('.rel-qrend')&&!/Saving\./.test(document.querySelector('.rel-qrend').textContent));i++)await new Promise(r=>setTimeout(r,50));
     const card2=(document.querySelector('.rel-qrend')||{}).textContent||'', added=CURP.meter.unique.length-u0;
     document.getElementById('relqrdone').click();if(document.getElementById('relclose'))document.getElementById('relclose').click();
     /* which reframes the next plan carries without their release */
     relPick(ids,{quickLimit:40});const plan=RUN.plan.slice();relClose();
     const lone=plan.filter(k=>/truth:/.test(k)&&!plan.includes(k.replace(/truth:(\d+)$/,'limit:$1')));
     REL_REVIEWED_CLOCK={set:function(fn){return setTimeout(fn,2);},clear:function(t){clearTimeout(t);}};
     RUN.dose=20;const g3=await qrGo('I keep bracing for the worst when my boss calls',ids,20);
     const mounted=!!document.querySelector('#relqr [data-relh]'), say=(document.getElementById('status')||{}).textContent||'';
     if(document.getElementById('relqrstop')){document.getElementById('relqrstop').click();
      for(let i=0;i<100&&!(document.querySelector('.rel-qrend')&&!/Saving\./.test(document.querySelector('.rel-qrend').textContent));i++)await new Promise(r=>setTimeout(r,50));
      document.getElementById('relqrdone').click();if(document.getElementById('relclose'))document.getElementById('relclose').click();}
     return {g2:g2.ok,card2:card2.slice(0,60),added,lone:lone.length,g3:g3.ok,code:g3.code||null,mounted,bare:/could not start/.test(say)};});
    /* REVERSED, 13 December. This line used to require lone>0, which pinned
       the defect the owner then reported from a live Quick Release: the next
       session opened on "I know", a reframe, and never said the release left
       or right. meterPlanWhole now always plans the release and moves a
       lagging reframe up to its line, so a run ended part way through an
       address still leaves a part address (added is not a multiple of four)
       and the next plan carries no reframe without its release. */
    ok(again.g2&&/Saved to your record\./.test(again.card2)&&again.added%4!==0&&again.lone===0,
     tag+'a second Go on the same addresses, ended part way through an address, plans no reframe without its release '+JSON.stringify(again));
    ok(again.g3&&again.mounted&&!again.bare,tag+'and a third Go on the same addresses starts its session, never "could not start" '+JSON.stringify(again));
    ok(errors.length===0,tag+'no page errors '+errors.join(' | '));
    await p.evaluate(()=>localStorage.clear());
   }catch(e){ok(false,tag+String(e.message));}
   finally{await p.close();}
  }
  /* ============================================================
   GO WITH SOUND, 4 December, at both widths. His words: "the quick release
   should also have the same audio functionality as a normal release:
   speed, patterns, audio, voice." A real Go press from the panel's own
   controls, the real reviewed session, the real binaural bed and the real
   studio voice path (speakStudio, an Audio element, its own onended), with
   one thing replaced: authVoice, the network call, answers a locally made
   WAV as long as the line, because every remote request here is blocked.
   What it holds:
   - Speed on the Quick Release row sets the pace the session reads and the
     voice plays at;
   - with Voice on, the script is generated and reviewed in Audio mode, and
     every line sent to the voice is one qrSafetyCheck passed in this run,
     with no word of the person's own clause in it;
   - the voice is heard to its end (the walker credits only a line that
     played at least a quarter of its length), the bed sounds at the live
     address's own frequency, and Pause quiets both;
   - Audiobook pauses on a line the voice could not say, rather than count it;
   - with Voice off the run is Text, nothing is sent to the voice, and the
     tone still plays;
   - known bad: a safety check that refuses every row means nothing is ever
     spoken and nothing is charged.
   ============================================================ */
  for(const [w,h] of [[1600,1000],[390,844]]){
   const tag='Go with sound '+w+'x'+h+' ';
   const p=await b.newPage({viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600,reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(String(e.message)));
   await p.route(/^https?:\/\//,r=>r.abort());
   try{
    await p.goto('file://'+FILE+'?dev=1',{waitUntil:'load'});
    await p.addStyleTag({content:'body.tab-imprints #strelqr{display:block !important}'}); /* round 11 hides the Imprints copy; see the first page */
    await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:30000});
    await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
    await p.evaluate(()=>{
     if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
     setTab(TAB.IMPRINTS);render();
     /* each run below on its own two addresses, so each measures one thing.
        This was written while a second Quick Release on addresses a first
        one charged was refused by qrCompose; that is fixed and held by the
        Go section above, and the separate addresses are kept because a run
        on fresh ground is still what this section means to measure */
     const cf=Object.values(BY).filter(x=>x&&x.cf);
     window.__pick=k=>{Object.keys(IMP_PICK).forEach(i=>{delete IMP_PICK[i];});cf.slice(k,k+2).forEach(n=>{IMP_PICK[n.i]=true;ST_OFF[n.i]=false;});stRelPanel();};
     __pick(0);
     relAudioSet('tone',true);relAudioSet('voice',true);relAudioSet('releaseMode','guided');RUN.dose=20;
     /* the spies, each recording and then calling the real thing */
     const T=window.__qs={voice:[],said:[],passed:[],modes:[],bed:[]};
     /* every line handed to the voice, cached or not; authVoice above it sees
        only the ones not already rendered this visit (STUDIO_KEEP) */
     const ss=speakStudio;speakStudio=function(text){T.said.push(text);return ss.apply(this,arguments);};
     const wav=sec=>{const r=8000,n=Math.max(1,Math.round(sec*r)),d=new DataView(new ArrayBuffer(44+n*2)),s=(o,t)=>{for(let i=0;i<t.length;i++)d.setUint8(o+i,t.charCodeAt(i));};
      s(0,'RIFF');d.setUint32(4,36+n*2,true);s(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
      d.setUint32(24,r,true);d.setUint32(28,r*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);s(36,'data');d.setUint32(40,n*2,true);
      for(let i=0;i<n;i++)d.setInt16(44+i*2,Math.round(8000*Math.sin(i*2*Math.PI*220/r)),true);
      return new Blob([d.buffer],{type:'audio/wav'});};
     T.fail=0;
     authVoice=function(text,style){T.voice.push(text);
      if(T.fail)return Promise.resolve({ok:false,status:503});
      /* as long as a spoken line takes, so the walker credits it as heard */
      return Promise.resolve({ok:true,blob:wav(0.6*relSec({kind:'head',text:text}))});};
     const sc=qrSafetyCheck;qrSafetyCheck=function(row,pv,ctx){const r=sc(row,pv,ctx);if(r&&r.ok&&T.refuse)return {ok:false,rule:'gate-known-bad'};
      if(r&&r.ok)T.passed.push(row.text);return r;};
     const qc=qrCompose;qrCompose=function(req,o){T.modes.push(o&&o.mode);return qc(req,o);};
     const bf=bedFollow;bedFollow=function(hz){T.bed.push(hz);return bf.apply(this,arguments);};
     stRelPanel();});
    /* SPEED, through the ordinary row's field, the only one since 13
       December: Quick Release has no row of its own and must play at it */
    await p.locator('#strpace').scrollIntoViewIfNeeded();
    await p.fill('#strpace','2');await p.locator('#strpace').press('Tab');
    const paced=await p.evaluate(()=>({pace:RUN.pace,qr:!!document.getElementById('qrpace')}));
    ok(paced.pace===2&&!paced.qr,tag+'Speed on the one row sets the one pace, and no second Speed field exists '+JSON.stringify(paced));
    /* AUDIO, through the row's own switch, off and on again */
    /* on a touch screen the first tap on a switch opens its meaning (the
       unpack rule, the same on the ordinary row's switch before this change)
       and the next one acts, so this taps until it moves, at most twice */
    const press=async id=>{const was=await p.evaluate(()=>relToneOn());let taps=0;
     while(taps<2&&await p.evaluate(w=>relToneOn()===w,was)){await p.click('#'+id);taps++;}return taps;};
    const t1=await press('strtone');
    const off=await p.evaluate(()=>({tone:relToneOn(),ord:document.getElementById('strtone').getAttribute('aria-checked'),qr:!!document.getElementById('qrtone')}));
    const t2=await press('strtone');
    const on=await p.evaluate(()=>relToneOn());
    ok(!off.tone&&off.ord==='false'&&!off.qr&&on&&t1>=1&&t1<=(w<600?2:1)&&t2===t1,tag+'Audio on the one row is the one tone switch, and the Quick Release run below plays its bed '+JSON.stringify({off,on,taps:[t1,t2]}));
    const before=await p.evaluate(()=>({left:meterBudget(CURP).left,runs:CURP.meter.qr.runs.length}));
    /* Zorbel is a name no line of ours carries, so hearing it is theirs */
    const words='I keep bracing for the worst when my boss Zorbel calls';
    await p.fill('#qr-text',words);
    /* Enter in the field is Go, the search field's own press, 13 December */
    await p.press('#qr-text','Enter');
    await p.click('#relqrgo');
    await p.waitForSelector('#relqr [data-relh]',{timeout:60000});
    /* three lines heard to their end */
    await p.waitForFunction(()=>RUN.spokeW>0&&__qs.voice.length>=3,null,{timeout:60000});
    const live=await p.evaluate(()=>{
     const T=__qs,row=document.querySelector('#relqr [aria-current="true"]'),ip=row.getAttribute('data-relh').split(':'),at=relAt(+ip[0]);
     const want=releaseRegister(at.n,relRegisterMode()),st=bedState();
     return {modes:[...new Set(T.modes)],voice:T.said.slice(),passedAll:T.said.every(t=>T.passed.includes(t)),
      /* the lines are on the subject since 2 January, so they may share a
        topic word ("when my boss messages" is ours); what may never be sent
        is the name or any four words of their sentence in a row (three is "when my boss") */
      boss:(()=>{const w='i keep bracing for the worst when my boss zorbel calls'.split(' ');
       const runs=w.slice(3).map((x,i)=>w.slice(i,i+4).join(' '));
       return T.said.filter(t=>{const l=' '+t.toLowerCase().replace(/[^a-z ]/g,'')+' ';
        return l.includes('zorbel')||runs.some(r=>l.includes(' '+r+' '));});})(),spokeW:RUN.spokeW,spokeMs:RUN.spokeMs,
      bed:st.on,carrier:st.carrier,want:want&&want.hz,followed:T.bed.length,
      live:document.getElementById('relqrsay').getAttribute('aria-live'),rate:STUDIO.el?STUDIO.el.playbackRate:null};});
    ok(live.modes.length===1&&live.modes[0]==='audio',tag+'with Voice on the script is generated and reviewed in Audio mode only '+JSON.stringify(live.modes));
    ok(live.passedAll&&live.voice.length>=3,tag+'every line sent to the voice passed qrSafetyCheck in this run ('+live.voice.length+' sent)');
    ok(!live.boss.length,tag+'nothing of the person\'s own sentence reaches the voice '+JSON.stringify(live.boss));
    ok(live.spokeW>0&&live.spokeMs>0,tag+'lines played to their end through the studio voice path '+JSON.stringify({w:live.spokeW,ms:Math.round(live.spokeMs)}));
    ok(live.bed&&live.followed>0&&Math.abs(live.carrier-live.want)<0.5,tag+'the binaural bed sounds at the live address\'s own frequency '+JSON.stringify({carrier:live.carrier,want:live.want}));
    ok(live.live==='off',tag+'a speaking session keeps its screen reader line quiet so it does not talk over the voice');
    ok(live.rate===null||Math.abs(live.rate-1.6)<0.01,tag+'the voice plays at the Speed set, 2 shown being 1.6 spoken (REL_BASE) '+live.rate);
    /* a redraw while it plays leaves the tone alone */
    const kept=await p.evaluate(()=>{relRender();return bedState().on;});
    ok(kept,tag+'a redraw under the session does not stop the tone');
    /* PAUSE quiets both, PLAY says the same line again */
    const paused=await p.evaluate(async()=>{
     const n=__qs.said.length,row=document.querySelector('#relqr [aria-current="true"]').getAttribute('data-relh');
     document.getElementById('relqrpause').click();
     const quiet=STUDIO.el===null;await new Promise(r=>setTimeout(r,800));
     const still=__qs.said.length===n&&document.querySelector('#relqr [aria-current="true"]').getAttribute('data-relh')===row;
     const bedOff=!bedState().on;
     document.getElementById('relqrpause').click();
     await new Promise(r=>setTimeout(r,50));
     return {quiet,still,bedOff,again:__qs.said.length===n+1,same:__qs.said[n]===__qs.said[n-1]};});
    ok(paused.quiet&&paused.still&&paused.bedOff&&paused.again&&paused.same,tag+'Pause stops the voice and the tone and holds the line; Play asks for it again '+JSON.stringify(paused));
    /* End session: charged for what was reached, as before */
    await p.click('#relqrstop');
    await p.waitForFunction(()=>{const e=document.querySelector('.rel-qrend');return e&&!/Saving\./.test(e.textContent);},null,{timeout:60000});
    const end=await p.evaluate(b=>({card:document.querySelector('.rel-qrend').textContent,spent:b.left-meterBudget(CURP).left,runs:CURP.meter.qr.runs.length-b.runs,
     playing:!!STUDIO.el}),before);
    ok(/Saved to your record\./.test(end.card)&&end.runs===1&&end.spent>=1&&!end.playing,tag+'End session settles once for what was reached and leaves nothing playing '+JSON.stringify(end));
    await p.click('#relqrdone'); await p.click('#relclose');
    /* AUDIOBOOK: a line the voice could not say pauses the session, never counted */
    const book=await p.evaluate(async()=>{
     /* the cache would answer a line already heard, so the voice is not asked */
     STUDIO_KEEP=Object.create(null);STUDIO_KEEP_AT=[];
     __pick(2);__qs.fail=1;relAudioSet('releaseMode','listen');RUN.studioLost=false;stRelPanel();
     RUN.dose=20;const go=await qrGo('I keep bracing for the worst when my boss calls',stRelModel().sel.map(n=>n.i),20);
     for(let i=0;i<60&&document.getElementById('relqrpause')&&document.getElementById('relqrpause').getAttribute('aria-label')!=='Play';i++)await new Promise(r=>setTimeout(r,100));
     const st=QR_JOURNEY&&QR_JOURNEY.state();
     if(!document.getElementById('relqrpause'))return {go,mounted:false,end:(document.querySelector('.rel-qrend')||{}).textContent};
     const out={play:document.getElementById('relqrpause').getAttribute('aria-label'),ack:st&&st.acknowledged,phase:st&&st.phase};
     __qs.fail=0;relAudioSet('releaseMode','guided');
     document.getElementById('relqrstop').click();
     for(let i=0;i<50&&!(document.querySelector('.rel-qrend')&&!/Saving\./.test(document.querySelector('.rel-qrend').textContent));i++)await new Promise(r=>setTimeout(r,100));
     out.card=document.querySelector('.rel-qrend').textContent;document.getElementById('relqrdone').click();if(document.getElementById('relclose'))document.getElementById('relclose').click();return out;});
    ok(book.play==='Play'&&book.ack===0&&book.phase==='paused'&&/Nothing was saved and nothing was charged|No line was reached/.test(book.card),
     tag+'Audiobook pauses on a line the voice could not say and charges nothing for it '+JSON.stringify(book));
    /* VOICE OFF: a Text run, nothing to the voice, the tone still plays */
    const text=await p.evaluate(async()=>{
     __pick(4);relAudioSet('voice',false);stRelPanel();__qs.voice.length=0;__qs.said.length=0;__qs.modes.length=0;
     RUN.dose=20;await qrGo('I keep bracing for the worst when my boss calls',stRelModel().sel.map(n=>n.i),20);
     await new Promise(r=>setTimeout(r,1500));
     const out={modes:[...new Set(__qs.modes)],voice:__qs.said.length,bed:bedState().on,live:document.getElementById('relqrsay').getAttribute('aria-live'),
      ack:QR_JOURNEY&&QR_JOURNEY.state().phase};
     document.getElementById('relqrstop').click();
     for(let i=0;i<50&&!(document.querySelector('.rel-qrend')&&!/Saving\./.test(document.querySelector('.rel-qrend').textContent));i++)await new Promise(r=>setTimeout(r,100));
     document.getElementById('relqrdone').click();if(document.getElementById('relclose'))document.getElementById('relclose').click();return out;});
    ok(text.modes.length===1&&text.modes[0]==='text'&&text.voice===0&&text.bed&&text.live==='polite'&&text.ack==='run',
     tag+'Voice off: a Text run, nothing sent to the voice, the tone still plays '+JSON.stringify(text));
    /* KNOWN BAD: the safety check refuses, so nothing is spoken or charged */
    const bad=await p.evaluate(async b=>{
     __pick(6);relAudioSet('voice',true);stRelPanel();__qs.voice.length=0;__qs.said.length=0;__qs.refuse=1;const left=meterBudget(CURP).left;
     RUN.dose=20;const out=await qrGo('I keep bracing for the worst when my boss calls',stRelModel().sel.map(n=>n.i),20);
     await new Promise(r=>setTimeout(r,300));
     const res={code:out.code,voice:__qs.said.length,host:!!REL_REVIEWED_HOST,left:meterBudget(CURP).left===left,open:RUN.open};
     __qs.refuse=0;return res;});
    ok(bad.code==='review-refused'&&bad.voice===0&&!bad.host&&bad.left&&!bad.open,tag+'known bad: a refused safety check means nothing spoken, no session, nothing charged '+JSON.stringify(bad));
    ok(errors.length===0,tag+'no page errors '+errors.join(' | '));
    if(OUT){fs.mkdirSync(OUT,{recursive:true});await p.evaluate(()=>{relClose();setTab(TAB.IMPRINTS);render();});await p.locator('.qr-panel').screenshot({path:path.join(OUT,'sound-panel-'+w+'x'+h+'.png')});}
    await p.evaluate(()=>localStorage.clear());
   }catch(e){ok(false,tag+String(e.message));}
   finally{await p.close();}
  }
  /* QA round 3, 21 December. Items 1, 2 and 6 on the Quick page itself, through the real door (the field and Go), at 1920, 1440, 1180 and 390.
     1  the pop-up's card and its Begin pill sit inside the window at every width, the card at y130 at 1440, the page never wider than the window
     2  "Patterns 100" is what the run says: the run's dose is the real dose for that total over its lanes, and the dial reads the real time for it,
        never a 1,200-line, 144-minute run
     6  opening Quick writes nothing to the saved tone */
  for(const [w,h] of [[1920,1080],[1440,900],[1180,820],[390,844]]){
   const tag='QA3 '+w+'x'+h+' ';
   const p=await b.newPage({viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600,reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(String(e.message)));
   await p.route(/^https?:\/\//,r=>r.abort());
   try{
    await p.goto('file://'+FILE+'?dev=1',{waitUntil:'load'});
    await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:30000});
    await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
    await p.waitForTimeout(600);
    const tone0=await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();loadP(0);uiSet('tone',false);const t=CURP.ui.tone,pk=CURP.ui.tonePicked;document.getElementById('status').textContent='';setTab(TAB.QUICK);return {t,pk};});
    await p.waitForTimeout(700);
    const tone1=await p.evaluate(()=>({tone:relToneOn(),saved:!!CURP.ui.tone,msg:(document.getElementById('status')||{}).textContent||''}));
    ok(tone0.t===false&&tone0.pk===true&&tone1.tone===false&&!tone1.saved&&!/Saved/.test(tone1.msg),tag+'opening Quick keeps the saved tone off and says nothing was saved '+JSON.stringify([tone0,tone1]));
    /* the pop-up itself is drawn for a worked example (the safety check of a real profile is a network call, shut here).
       CHANGED 25 December: an example has Use my profile where Begin stood, so that button is measured */
    await p.evaluate(()=>{const i=PEOPLE.findIndex((q,k)=>k>0&&/^Sofia/.test(String(q.nm||q.name||'')));loadP(i);setTab(TAB.QUICK);});
    await p.waitForTimeout(700);
    await p.fill('#qpg-text','My chest tightens before I speak up in meetings.');
    await p.click('#qpg-go');
    await p.locator('.qpop-card').waitFor({state:'visible',timeout:15000});
    await p.waitForTimeout(900);
    const r=await p.evaluate(()=>{const f=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left,y:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};};
     const c=document.querySelector('.qpop-card'),g=document.getElementById('relqrgo')||document.getElementById('relmine'),tm=document.querySelector('.qpop-ring b');
     const n=RUN.plan?RUN.plan.length:0;
     return {W:innerWidth,H:innerHeight,card:f(c),go:f(g),sw:document.documentElement.scrollWidth,dose:RUN.dose,n,want:Math.max(1,Math.min(100,Math.floor(100/Math.max(1,n)))),time:tm&&tm.textContent,
      real:relMMSS(relNomSec(null)),ph:c&&c.getAttribute('data-ph')};});
    const inside=e=>e&&e.x>=-0.5&&e.y>=-0.5&&e.r<=r.W+0.5&&e.b<=r.H+0.5;
    ok(inside(r.card),tag+'the Quick pop-up card is inside the window '+JSON.stringify([r.card,r.W,r.H]));
    ok(r.go&&r.go.w>=44&&r.go.h>=30&&inside(r.go),tag+'Begin is inside the window and big enough to press '+JSON.stringify(r.go));
    ok(r.sw<=r.W,tag+'no sideways scroll '+r.sw);
    /* CHANGED 21 December, owner ruling: the pop-up is centred on the screen, not locked at y130 */
    if(w===1440)ok(r.card&&Math.abs((r.card.y+r.card.h/2)-r.H/2)<=2,tag+'the card is centred top to bottom '+(r.card&&[r.card.y,r.card.h,r.H]));
    if(w===1920)ok(r.card&&Math.abs(r.card.w-798*1.2)<=3,tag+'the card scales with the frame, 798 times 1.2 '+(r.card&&r.card.w));
    ok(r.n>0&&r.dose===r.want&&r.dose*r.n<=100&&r.dose*r.n>=Math.min(100,r.n)&&r.dose<=100,tag+'Patterns 100 is what the run says: the dose is the real share of 100 over '+r.n+' lanes, '+r.dose);
    ok(r.time===r.real&&/^\d+:\d\d$/.test(r.time),tag+'the dial reads the real time for that run, '+r.time+' against '+r.real);
    ok(parseInt(r.time,10)<60&&r.dose*r.n<=100,tag+'not a 1,200-line run: '+r.dose*r.n+' lines, '+r.time);
    const press=await p.evaluate(()=>{const g=document.getElementById('relqrgo')||document.getElementById('relmine');if(!g)return null;const q=g.getBoundingClientRect();const e=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!(e&&(e===g||g.contains(e)));});
    ok(press===true,tag+'Begin is the element at its own centre, so it can be pressed');
    ok(errors.length===0,tag+'no page errors '+errors.join(' | '));
   }catch(e){ok(false,tag+String(e.message));}
   finally{await p.close();}
  }
 }finally{await b.close();}
 console.log(pass+' passed, '+fail+' failed');
 if(fail)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
