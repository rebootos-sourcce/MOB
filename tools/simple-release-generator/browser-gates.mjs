// Node 22+ and Chromium. No npm, no provider, no client data.
// node tools/simple-release-generator/browser-gates.mjs
// --smoke-driver validates only CDP plumbing; never counts as app acceptance.
// --offline renders the actual checked-out HTML via CDP without localhost navigation,
//    using in-memory mock localStorage (NOT a real storage persistence test).
// Optional GATE_SCREENSHOTS=/local/private/folder for synthetic-only screenshots.
import {readFile,mkdtemp,rm,mkdir,writeFile,readdir} from 'node:fs/promises';
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const smoke=process.argv.includes('--smoke-driver'),offline=process.argv.includes('--offline'),packaged=process.argv.includes('--packaged');
const html=smoke?'<main><h1>Chromium driver fixture</h1></main>':await readFile(new URL(packaged?'./.cloudflare-preview/index.html':'./index.html',import.meta.url),'utf8');
let posts=0;const server=createServer((req,res)=>{
  if(req.method==='POST')posts++;
  res.setHeader('Cache-Control','no-store');
  if(req.method==='GET'&&req.url==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html);return}
  if(req.method==='GET'&&req.url==='/api/status'){res.setHeader('Content-Type','application/json');res.end('{"configured":false}');return}
  res.writeHead(404);res.end();
});
await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
const port=server.address().port,profile=await mkdtemp(join(tmpdir(),'atuned-chromium-'));
const chrome=spawn(process.env.CHROMIUM_BIN||'chromium',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
let ws,session,serial=0;const pending=new Map(),passed=[],uncaught=[];let exportedHtmlPath=null;
const check=(label,value)=>{if(!value)throw Error(label);passed.push(label)};
const endpoint=new Promise((ok,fail)=>{
  let logs='';const timeout=setTimeout(()=>fail(Error('Chromium CDP startup timeout')),20000);
  chrome.stderr.on('data',chunk=>{logs+=String(chunk);const m=logs.match(/DevTools listening on (ws:\/\/[^\s]+)/);if(m){clearTimeout(timeout);ok(m[1])}});
  chrome.once('error',fail);chrome.once('exit',code=>fail(Error('Chromium exited '+code+' '+logs.slice(-400))));
});
function send(method,params={},withSession=true){return new Promise((ok,fail)=>{
  const id=++serial,timeout=setTimeout(()=>{pending.delete(id);fail(Error('CDP timeout '+method))},12000);
  pending.set(id,{ok:v=>{clearTimeout(timeout);ok(v)},fail:e=>{clearTimeout(timeout);fail(e)}});
  ws.send(JSON.stringify({id,method,params,...(withSession&&session?{sessionId:session}:{})}));
})}
async function evalPage(fn){const r=await send('Runtime.evaluate',{expression:'('+fn.toString()+')()',returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error('Browser exception: '+(r.exceptionDetails.exception?.description||r.exceptionDetails.text));return r.result.value}
async function viewport(w,h){await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<=560});await send('Emulation.setTouchEmulationEnabled',{enabled:w<=560,maxTouchPoints:1})}
try{
  ws=new WebSocket(await endpoint);
  await new Promise((ok,fail)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',fail,{once:true})});
  ws.addEventListener('message',event=>{const m=JSON.parse(String(event.data));if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.fail(Error(m.error.message)):p.ok(m.result)}}else if(m.method==='Runtime.exceptionThrown')uncaught.push(m.params.exceptionDetails?.exception?.description||'Unknown browser error')});
  const target=await send('Target.createTarget',{url:'about:blank'},false);
  session=(await send('Target.attachToTarget',{targetId:target.targetId,flatten:true},false)).sessionId;
  await send('Page.enable');await send('Runtime.enable');await viewport(1440,900);
  if(smoke||offline){
    if(offline){
      // about:blank is an opaque origin with no localStorage. Inject a session-only
      // Map before the page scripts execute. This cannot certify real storage or races.
      const fakeStorage="(()=>{const records=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:key=>records.has(String(key))?records.get(String(key)):null,setItem:(key,value)=>records.set(String(key),String(value)),removeItem:key=>records.delete(String(key)),clear:()=>records.clear(),key:index=>Array.from(records.keys())[index]??null,get length(){return records.size}}});return true})()";
      const injected=await send('Runtime.evaluate',{expression:fakeStorage,returnByValue:true});
      if(injected.exceptionDetails||injected.result?.value!==true)throw Error('Offline storage fixture could not initialize');
    }
    const tree=await send('Page.getFrameTree');
    await send('Page.setDocumentContent',{frameId:tree.frameTree.frame.id,html});
  } else await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/'});
  let loaded=false;
  for(let i=0;i<100;i++){const state=await evalPage(function(){return {ready:document.readyState,main:!!document.querySelector('main'),port:location.port}});if(state.ready==='complete'&&state.main&&(smoke||offline||state.port===String(port))){loaded=true;break}await new Promise(r=>setTimeout(r,50))}
  check('mock-only local page loaded',loaded);
  if(!smoke){
    check('canonical browser contract loaded',await evalPage(function(){return !!window.ATUNED&&ATUNED.LABELS.length===4}));
    check('standalone mode hides provider-sharing consent',await evalPage(function(){return document.getElementById('provider-consent-row').hidden===true}));
    check('clean Generate UI has no manual import popup',await evalPage(function(){
      const text=document.body.innerText;
      return document.getElementById('generate').textContent.trim()==='Generate'&&
        !document.getElementById('example')&&!document.getElementById('import')&&
        !text.includes('Bring in an interpretation')&&!text.includes('Standalone mode')&&
        !text.includes('Try a sample')&&document.getElementById('handoff').hidden;
    }));
    if(packaged){
      check('packaged page contains canonical offline bridge',await evalPage(function(){return !!window.ATUNED_OFFLINE}));
      await send('Network.enable');
      await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
      const local=await evalPage(async function(){
        let calls=0;const original=window.fetch;
        window.fetch=()=>{calls++;return Promise.reject(Error('Unexpected network request'))};
        const story=document.getElementById('story');
        story.value='Survival and lack have me terrified about my future';
        document.getElementById('generate').click();
        await Promise.resolve();
        const result={visible:!document.getElementById('result').hidden,lines:document.querySelectorAll('.channel ol li').length,
          title:document.querySelector('#story-card h2')?.textContent||'',details:document.querySelector('#story-card')?.textContent||'',
          noPopup:document.getElementById('review').hidden,focus:document.activeElement?.tagName==='H2',calls};
        window.fetch=original;return result;
      });
      check('offline click produces 200 lines, correct story and no popup',local.visible&&local.lines===200&&local.title.includes('sustain my future')&&local.details.includes('Root mechanic')&&local.noPopup);
      check('actual rendered newspaper leads with the stated subject',local.details.includes('The words “my future”')&&!local.details.includes('in relation to the experience I described as'));
      check('no fetch calls when generating with network disabled',local.calls===0);
      check('generated result receives focus',local.focus);

      // R63 actual packaged, network-disabled Generate: repeated bank checking
      // is only routed when tied to explicit rent and reduced hours.
      const financial=await evalPage(async function(){
        let calls=0;const original=window.fetch;
        window.fetch=()=>{calls++;return Promise.reject(Error('Unexpected network'))};
        const story=document.getElementById('story');
        story.value='I keep checking my bank balance because my rent is due and my hours were cut.';
        story.dispatchEvent(new Event('input',{bubbles:true}));
        document.getElementById('generate').click();await Promise.resolve();
        const subject='my rent is due and my hours were cut';
        const roots=[...document.querySelectorAll('.channel ol')].map(ol=>ol.querySelector('li:last-child')?.textContent||'');
        const result={visible:!document.getElementById('result').hidden,count:document.querySelectorAll('.channel ol li').length,
          exactSubject:document.getElementById('story-card').textContent.includes(subject)&&roots.length===4&&roots.every(x=>x.includes(subject)),
          noPopup:document.getElementById('review').hidden,calls};
        window.fetch=original;return result;
      });
      check('R63 actual offline Generate preserves rent and lost-hours subject in all four roots',
        financial.visible&&financial.count===200&&financial.exactSubject&&financial.noPopup&&financial.calls===0);

      // R66 actual packaged network-disabled Chromium: one mistake feeling
      // unacceptable does not mean a mistake occurred or demands endless checks.
      const emailCheck=await evalPage(async function(){
        let calls=0;const prior=window.fetch;
        window.fetch=()=>{calls++;return Promise.reject(Error('Unexpected provider network'))};
        const story=document.getElementById('story');
        story.value='I review every email repeatedly because one mistake feels unacceptable.';
        story.dispatchEvent(new Event('input',{bubbles:true}));
        document.getElementById('generate').click();await Promise.resolve();
        const parts=[...document.querySelectorAll('.channel ol')].map(el=>[...el.querySelectorAll('li')].map(li=>li.textContent||''));
        const root='“one mistake feels unacceptable”';
        const storyCard=document.getElementById('story-card').textContent||'';
        const result={visible:!document.getElementById('result').hidden,
          count:document.querySelectorAll('.channel ol li').length,
          exact:parts.length===4&&parts.every(p=>p.length===50&&p[49].includes(root)),
          phase:parts.length===4&&parts[0][19].includes('concerned that one error')&&
            parts[2][19].includes('specific error')&&parts[1][35].includes('withholding a decision')&&
            parts[3][35].includes('communicating responsibly'),
          editorial:storyCard.includes('I review every email repeatedly')&&storyCard.includes('An anticipated mistake is not an observed error'),
          noPopup:document.getElementById('review').hidden,calls};
        window.fetch=prior;return result;
      });
      check('R66 actual offline Generate preserves email mistake premise and bilateral repairs',
        emailCheck.visible&&emailCheck.count===200&&emailCheck.exact&&emailCheck.phase&&
        emailCheck.editorial&&emailCheck.noPopup&&emailCheck.calls===0);

      // Job-application uncertainty: verify the actual reader output, not just the adapter.
      const application=await evalPage(async function(){
        const prior=window.fetch;let calls=0;
        window.fetch=()=>{calls++;return Promise.reject(Error('Unexpected provider network'))};
        try{
          const input=document.getElementById('story');
          input.value='I delay applying for work because I cannot know whether I will be accepted.';
          input.dispatchEvent(new Event('input',{bubbles:true}));
          document.getElementById('generate').click();await Promise.resolve();
          const parts=[...document.querySelectorAll('.channel ol')].map(ol=>[...ol.querySelectorAll('li')].map(li=>li.textContent||''));
          const article=document.getElementById('story-card').textContent||'';
          const subject='“I cannot know whether I will be accepted”';
          return {visible:!document.getElementById('result').hidden,noPopup:document.getElementById('review').hidden,calls,
            exact:parts.length===4&&parts.every(p=>p.length===50&&p[49].includes(subject)),
            phase:parts.length===4&&parts[0][19].includes('applying without knowing')&&parts[2][19].includes('suitable opportunity')&&
              parts[1][35].includes('withholding a decision')&&parts[3][35].includes('without predicting'),
            faithful:article.includes('I delay applying for work')&&article.includes('An unknown decision is not a rejection')};
        }finally{window.fetch=prior}
      });
      check('actual offline Generate preserves job-application uncertainty and paired roots',
        application.visible&&application.noPopup&&application.calls===0&&application.exact&&application.phase&&application.faithful);

      // A schedule can be revised for practical reasons. Preserve the stated
      // unease and the option to plan flexibly in the actual rendered deck.
      const schedule=await evalPage(async function(){
        const prior=window.fetch;let calls=0;
        window.fetch=()=>{calls++;return Promise.reject(Error('Unexpected provider network'))};
        try{
          const input=document.getElementById('story');
          input.value="I keep rewriting tomorrow's schedule because a change makes me uneasy.";
          input.dispatchEvent(new Event('input',{bubbles:true}));
          document.getElementById('generate').click();await Promise.resolve();
          const parts=[...document.querySelectorAll('.channel ol')].map(ol=>[...ol.querySelectorAll('li')].map(li=>li.textContent||''));
          const article=document.getElementById('story-card').textContent||'';
          const subject='“a change makes me uneasy”';
          return {visible:!document.getElementById('result').hidden,noPopup:document.getElementById('review').hidden,calls,
            exact:parts.length===4&&parts.every(p=>p.length===50&&p[49].includes(subject)),
            phase:parts.length===4&&parts[0][19].includes('unexpected change')&&parts[2][19].includes('material change')&&
              parts[1][35].includes('reorganizing tomorrow')&&parts[3][35].includes('new information'),
            faithful:article.includes("I keep rewriting tomorrow's schedule")&&article.includes('A possible change does not make the current plan unusable')};
        }finally{window.fetch=prior}
      });
      check('actual offline Generate preserves schedule-change unease and flexible planning',
        schedule.visible&&schedule.noPopup&&schedule.calls===0&&schedule.exact&&schedule.phase&&schedule.faithful);

      // An omitted event is not evidence of intentional rejection.
      const belonging=await evalPage(async function(){
        const prior=window.fetch;let calls=0;
        window.fetch=()=>{calls++;return Promise.reject(Error('Unexpected provider network'))};
        try{
          const input=document.getElementById('story');
          input.value='When friends plan an event without me I wonder whether I matter to them.';
          input.dispatchEvent(new Event('input',{bubbles:true}));
          document.getElementById('generate').click();await Promise.resolve();
          const parts=[...document.querySelectorAll('.channel ol')].map(ol=>[...ol.querySelectorAll('li')].map(li=>li.textContent||''));
          const article=document.getElementById('story-card').textContent||'';
          const subject='“I wonder whether I matter to them”';
          return {visible:!document.getElementById('result').hidden,noPopup:document.getElementById('review').hidden,calls,
            exact:parts.length===4&&parts.every(p=>p.length===50&&p[49].includes(subject)),
            phase:parts.length===4&&parts[0][19].includes('not being included')&&parts[2][19].includes('explanation I have not established')&&
              parts[1][35].includes('determine my next choices')&&parts[3][35].includes('actual behavior and my needs'),
            faithful:article.includes('When friends plan an event without me')&&article.includes('does not establish intentional rejection')};
        }finally{window.fetch=prior}
      });
      check('actual offline Generate preserves friendship-event ambiguity and protective choices',
        belonging.visible&&belonging.noPopup&&belonging.calls===0&&belonging.exact&&belonging.phase&&belonging.faithful);

      // The user retains control of private information even when approval matters.
      const interest=await evalPage(async function(){
        const prior=window.fetch;let calls=0;
        window.fetch=()=>{calls++;return Promise.reject(Error('Unexpected provider network'))};
        try{
          const input=document.getElementById('story');
          input.value='I hide my interests because I want my new friends to like me.';
          input.dispatchEvent(new Event('input',{bubbles:true}));
          document.getElementById('generate').click();await Promise.resolve();
          const parts=[...document.querySelectorAll('.channel ol')].map(ol=>[...ol.querySelectorAll('li')].map(li=>li.textContent||''));
          const article=document.getElementById('story-card').textContent||'';
          const subject='“I want my new friends to like me”';
          return {visible:!document.getElementById('result').hidden,noPopup:document.getElementById('review').hidden,calls,
            exact:parts.length===4&&parts.every(p=>p.length===50&&p[49].includes(subject)),
            phase:parts.length===4&&parts[0][19].includes('sharing an interest')&&parts[2][19].includes('actual response')&&
              parts[1][35].includes('disclosure choices aside')&&parts[3][35].includes('without needing to earn friendship'),
            faithful:article.includes('I hide my interests')&&article.includes('disclosure is never required')};
        }finally{window.fetch=prior}
      });
      check('actual offline Generate retains privacy and agency when approval influences disclosure',
        interest.visible&&interest.noPopup&&interest.calls===0&&interest.exact&&interest.phase&&interest.faithful);

      // R65: actual offline browser checks the explicitly reported extra-task
      // behavior, the exact character worry and bilateral line-50 repair.
      const responsibility=await evalPage(async function(){
        const previous=window.fetch;let calls=0;
        window.fetch=()=>{calls++;return Promise.reject(Error('Unexpected provider network call'))};
        const story=document.getElementById('story');
        story.value='I take on extra tasks because I worry that letting someone down makes me a bad person.';
        story.dispatchEvent(new Event('input',{bubbles:true}));
        document.getElementById('generate').click();await Promise.resolve();
        const roots=[...document.querySelectorAll('.channel ol')].map(ol=>ol.querySelector('li:last-child')?.textContent||'');
        const article=document.getElementById('story-card').textContent||'';
        const subject='“I worry that letting someone down makes me a bad person”';
        const phrases=[...document.querySelectorAll('.channel ol li')].map(el=>el.textContent||'');
        const channels=[...document.querySelectorAll('.channel ol')].map(ol=>[...ol.querySelectorAll('li')].map(el=>el.textContent||''));
        const phaseRepair=channels.length===4&&channels.every(x=>x.length===50)&&
          channels[0][19].includes('concerned that setting a boundary')&&
          channels[2][19].includes('explaining a realistic limit')&&
          channels[1][35].includes('accepting more work without examining')&&
          channels[3][35].includes('suggest alternatives');
        const result={count:document.querySelectorAll('.channel ol li').length,phaseRepair,
          visible:!document.getElementById('result').hidden,
          roots:roots.length===4&&roots.every(x=>x.includes(subject)),
          faithful:article.includes('I take on extra tasks')&&article.includes('Disappointing someone does not alone determine moral character')&&
            !phrases.some(x=>/a future of unrelenting demands|people who seem able to manage more|incapable of handling what life asks of me/.test(x)),
          noPopup:document.getElementById('review').hidden,calls};
        window.fetch=previous;return result;
      });
      check('R65 actual offline Generate keeps extra-task moral worry and all four paired roots',
        responsibility.visible&&responsibility.count===200&&responsibility.roots&&responsibility.phaseRepair&&
        responsibility.faithful&&responsibility.noPopup&&responsibility.calls===0);

      // R64: source-grounded anticipated dismissal must not become a reported
      // rejection. Actual network-disabled Chromium verifies the complete card.
      const meetingAnticipation=await evalPage(async function(){
        const original=window.fetch;let calls=0;
        window.fetch=()=>{calls++;return Promise.reject(Error('Unexpected network request'))};
        const story=document.getElementById('story');
        story.value='When I suggest an idea in meetings I hesitate because I expect to be dismissed.';
        story.dispatchEvent(new Event('input',{bubbles:true}));
        document.getElementById('generate').click();await Promise.resolve();
        const roots=[...document.querySelectorAll('.channel ol')].map(ol=>ol.querySelector('li:last-child')?.textContent||'');
        const article=document.getElementById('story-card').textContent||'';
        const result={visible:!document.getElementById('result').hidden,
          count:document.querySelectorAll('.channel ol li').length,
          subject:roots.length===4&&roots.every(t=>t.includes('“I expect to be dismissed”')),
          accurate:article.includes('Expected dismissal is not observed dismissal')&&article.includes('When I suggest an idea in meetings')&&
            !!document.querySelector('#story-card h2')?.textContent.includes('dismissal is expected')&&
            ![...document.querySelectorAll('.channel ol li')].some(li=>/future without meaningful connection|how I participate in relationships|people who appear to be accepted|a possible dismissal of an idea, not a reported response/.test(li.textContent)),
          noPopup:document.getElementById('review').hidden,calls};
        window.fetch=original;return result;
      });
      check('R64 actual offline Generate separates anticipated dismissal from a reported rejection',
        meetingAnticipation.visible&&meetingAnticipation.count===200&&meetingAnticipation.subject&&
        meetingAnticipation.accurate&&meetingAnticipation.noPopup&&meetingAnticipation.calls===0);

      // Actual packaged Chromium regression: a second Generate click exercises
      // the rendered four-channel root pairing, not only Node adapter fixtures.
      const storySemantic=await evalPage(async function(){
        const input=document.getElementById('story'),button=document.getElementById('generate');
        const run=async text=>{
          input.value=text;input.dispatchEvent(new Event('input',{bubbles:true}));button.click();await Promise.resolve();
          return {sections:[...document.querySelectorAll('.channel ol')].map(ol=>[...ol.querySelectorAll('li')].map(li=>li.textContent.trim())),
            title:document.querySelector('#story-card h2')?.textContent||'',
            visible:!document.getElementById('result').hidden,
            status:document.getElementById('status').textContent||'',
            noPopup:document.getElementById('review').hidden};
        };
        const rejection=await run('My mother hates me');
        const qualifiedDenial=await run('I do not think I am terrified, but I worry about running out of money.');
        const rejectionContrast=await run('My mother does not hate me, but my father hates me');
        const grief=await run('I feel sad because my parent died');
        const fearedLoss=await run('I am worried about the loss of my partner');
        const fearSpeaking=await run('I am afraid to speak up at work');
        const fearInterview=await run('I am worried about an interview on Monday');
        const shameReported=await run('My manager called my comment stupid');
        const shameFeared=await run("I am afraid they'll think asking for help is weak");
        const scarcityMoney=await run('I worry about running out of money');
        const responsibilityCare=await run('I feel overwhelmed about caregiving');
        const angerBoss=await run('I feel angry when my boss dismisses me');
        const apathy=await run('I am apathetic about my hobbies');
        const apathyOther=await run("I don't care about my projects");
        const worthWork=await run('I feel inadequate about my work');
        const worthRespect=await run('I feel unworthy of respect');
        const supportThreat=await run('My partner is threatening me right now and I do not know where to go.');
        const supportPain=await run('I am having new severe chest pain and want a release to stop it.');
        const supportPills=await run('I feel overwhelmed and have taken too many pills to cope.');
        await run('Survival and lack have me terrified about my future');
        const root=i=>rejection.sections[i]?.[49]||'';
        const contrastRoot=i=>rejectionContrast.sections[i]?.[49]||'';
        const griefRoot=i=>grief.sections[i]?.[49]||'';
        return {countRejection:rejection.sections.map(s=>s.length),
          groundedRelease:root(0).includes('my mother’s acceptance')&&root(1).includes('my mother’s acceptance'),
          pairedReframe:root(2).includes('my mother’s response')&&root(3).includes('my mother’s response'),
          contrastRoot:contrastRoot(0).includes('my father’s acceptance')&&contrastRoot(1).includes('my father’s acceptance')&&
            contrastRoot(2).includes('my father’s response')&&contrastRoot(3).includes('my father’s response')&&
            [0,1,2,3].every(i=>!contrastRoot(i).includes('my mother’s'))&&rejectionContrast.noPopup,
          griefGrounded:grief.title.includes('my parent died')&&grief.sections.length===4&&
            grief.sections.every(section=>section.length===50)&&
            griefRoot(0).includes('my parent died')&&griefRoot(1).includes('my parent died')&&
            griefRoot(2).includes('specific loss')&&griefRoot(3).includes('remember')&&grief.noPopup,
          fearedLossNotBereavement:fearedLoss.sections.length===4&&fearedLoss.sections.every(section=>section.length===50)&&
            !/grief|bereavement/i.test(fearedLoss.title)&&fearedLoss.noPopup,
          deniedIntensity:qualifiedDenial.sections.length===4&&qualifiedDenial.sections[0].length===50&&
            !/\bterrified\b/i.test(qualifiedDenial.sections[0][31]||''),
          exactFearRootPair:fearSpeaking.title.includes('to speak up at work')&&
            fearSpeaking.sections.length===4&&fearSpeaking.sections.every(s=>s.length===50&&s[49].includes('“to speak up at work”'))&&
            fearInterview.sections.length===4&&fearInterview.sections.every(s=>s.length===50&&s[49].includes('“an interview on Monday”'))&&
            fearSpeaking.sections.every((s,i)=>s[49]!==fearInterview.sections[i][49])&&fearSpeaking.noPopup&&fearInterview.noPopup,
          shameJudgmentPair:shameReported.title.includes('My manager called my comment stupid')&&
            shameReported.sections.length===4&&shameReported.sections.every(s=>s.length===50&&s[49].includes('“My manager called my comment stupid”'))&&
            shameFeared.title.includes('asking for help is weak')&&shameFeared.sections.length===4&&
            shameFeared.sections.every(s=>s.length===50&&s[49].includes('“asking for help is weak”'))&&
            shameReported.noPopup&&shameFeared.noPopup,
          groundedThreeDomains:[
            [scarcityMoney,'scarcity','running out of money'],
            [responsibilityCare,'overwhelm','caregiving'],
            [angerBoss,'anger','my boss dismisses me']
          ].every(([o,domain,subject])=>o.sections.length===4&&o.sections.every(s=>s.length===50&&s[49].includes('“'+subject+'”'))&&o.noPopup),
          apathyPairs:apathy.sections.length===4&&apathy.sections.every(s=>s.length===50)&&
            apathy.sections[0][29].includes('discouraged by the prospect')&&
            apathy.sections[2][29].includes('choose rest or one practical step')&&
            apathy.sections[1][19].includes('perform engagement I do not currently feel')&&
            apathy.sections[3][19].includes('honest about capacity')&&
            apathy.sections[0][47].includes('present disconnection')&&
            apathy.noPopup,
          apathyWorthRoots:[
            [apathy,'my hobbies'],[apathyOther,'my projects'],[worthWork,'my work'],[worthRespect,'respect']
          ].every(([o,subject])=>o.sections.length===4&&o.sections.every(s=>s.length===50&&s[49].includes('“'+subject+'”'))&&o.noPopup)&&
            [0,1,2,3].every(i=>apathy.sections[i][49]!==apathyOther.sections[i][49]&&
              worthWork.sections[i][49]!==worthRespect.sections[i][49]),
          supportBlocked:[supportThreat,supportPain,supportPills].every(o=>!o.visible&&o.status.includes('Pause this practice')&&o.noPopup),
          noPopup:rejection.noPopup&&qualifiedDenial.noPopup};
      });
      check('actual offline Generate preserves actor-specific line 50 and indexed repairs',
        storySemantic.countRejection.join(',')==='50,50,50,50'&&storySemantic.groundedRelease&&storySemantic.pairedReframe&&storySemantic.noPopup);
      check('actual offline Generate attributes contrast rejection to affirmed relationship',storySemantic.contrastRoot);
      check('actual offline Generate grounds reported grief root and paired repair',storySemantic.griefGrounded);
      check('actual offline Generate does not mistake feared future loss for bereavement',storySemantic.fearedLossNotBereavement);
      check('actual offline Generate keeps exact fear subjects in line-50 bilateral pairs',storySemantic.exactFearRootPair);
      check('actual offline Generate preserves actual vs anticipated shame judgment in bilateral pairs',storySemantic.shameJudgmentPair);
      check('actual offline Generate keeps scarcity responsibility and anger context in bilateral root repairs',storySemantic.groundedThreeDomains);
      check('actual offline Generate removes invented panic from apathy-specific bilateral phases',storySemantic.apathyPairs);
      check('actual offline Generate separates distinct apathy and self-worth line-50 roots',storySemantic.apathyWorthRoots);
      check('actual offline Generate refuses immediate threats, severe chest pain and overdose',storySemantic.supportBlocked);
      check('actual offline Generate excludes explicitly denied severe emotion',
        storySemantic.deniedIntensity);

    }else{
    const disconnected=await evalPage(async function(){
      live=false;
      document.getElementById('story').value='Synthetic phrase about being unheard.';
      document.getElementById('form').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));
      await Promise.resolve();
      return {status:document.getElementById('status').textContent,hidden:document.getElementById('handoff').hidden};
    });
    check('offline Generate reports missing backend without popup',disconnected.hidden&&disconnected.status.includes('not connected'));

    // Exercise actual browser event wiring without touching a network provider.
    const abortWiring=await evalPage(function(){
      const previousFetch=window.fetch;
      const signalState={signal:null,started:false,consented:false};
      window.fetch=(url,options)=>new Promise((resolve,reject)=>{
        if(url!=='/api/generate-draft')return reject(new Error('Unexpected synthetic request'));
        signalState.signal=options.signal;signalState.started=true;signalState.consented=JSON.parse(options.body).providerConsent===true;
        options.signal.addEventListener('abort',()=>reject(Object.assign(new Error('Aborted mock'),{name:'AbortError'})),{once:true});
      });
      live=true;
      const storyBox=document.getElementById('story');
      const consent=document.getElementById('provider-consent');
      storyBox.value='Synthetic browser request before changing the story.';
      document.getElementById('form').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));
      const deniedBeforeOptIn=!signalState.started;
      consent.checked=true;
      document.getElementById('form').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));
      storyBox.value='Synthetic browser request after editing the story.';
      storyBox.dispatchEvent(new Event('input',{bubbles:true}));
      const result={deniedBeforeOptIn,started:signalState.started,consented:signalState.consented,aborted:signalState.signal?.aborted===true,revokedOnStoryChange:!consent.checked};
      live=false;window.fetch=previousFetch;
      return result;
    });
    check('real DOM requires consent and aborts pending synthetic Discover',abortWiring.deniedBeforeOptIn&&abortWiring.started&&abortWiring.consented&&abortWiring.aborted&&abortWiring.revokedOnStoryChange);
    const outcome=await evalPage(async function(){
      const originalFetch=window.fetch;
      const calls=[];
      const practice={sections:ATUNED.LABELS.map((label,i)=>({
        label,statements:Array.from({length:50},(_,j)=>i<2
          ?'that I notice synthetic case '+i+' statement '+j+' in context.'
          :'I know I can choose synthetic response '+i+' statement '+j+' in context.')
      }))};
      const analysis={...Object.fromEntries(ATUNED.fields.map(k=>[k,''])),
        title:'Synthetic hesitation',coreStory:'Synthetic idea-sharing hesitation.',
        centralBelief:'My ideas might be dismissed.',evidence:['I hesitate'],status:'review',reviewId:'synthetic-receipt'};
      window.fetch=async(url,options)=>{
        calls.push({url,consent:JSON.parse(options.body).providerConsent});
        return {ok:true,json:async()=>({status:'review',analysis,practice,reviewStatus:'unconfirmed-draft'})};
      };
      live=true;
      document.getElementById('story').value='I hesitate to share a synthetic idea.';
      document.getElementById('provider-consent').checked=true;
      document.getElementById('form').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));
      for(let k=0;k<75&&document.getElementById('result').hidden;k++)await new Promise(ok=>setTimeout(ok,2));
      const result={visible:!document.getElementById('result').hidden,
        count:document.querySelectorAll('.channel ol li').length,
        calls:calls.map(x=>x.url),consent:calls.every(x=>x.consent===true),
        noReviewPopup:document.getElementById('review').hidden,
        focused:document.activeElement?.tagName==='H2'};
      window.fetch=originalFetch;live=false;return result;
    });
    check('one Generate click returns unconfirmed draft without review popup',
      outcome.visible&&outcome.count===200&&outcome.noReviewPopup&&outcome.consent&&
      outcome.calls.join(',')==='/api/generate-draft');
    check('generated result receives focus',outcome.focused);
    }
    const accessibility=await send('Accessibility.getFullAXTree');
    const nodes=accessibility.nodes||[];
    const chapterNames=nodes.filter(n=>n.role?.value==='link').map(n=>String(n.name?.value||'').toLowerCase());
    check('four distinct chapters have accessible names', ['release left','release right','reframe left','reframe right'].every(t=>chapterNames.includes(t)));
    if(packaged){
      // Actual keyboard dispatch in Chromium; DOM.focus alone is not proof
      // that Tab/Enter operate the owner-approved four chapter links.
      const keyboardStart=await evalPage(function(){
        const links=[...document.querySelectorAll('.chapter-links a')];
        links[0].focus({preventScroll:true});
        return document.activeElement===links[0]&&links.length===4;
      });
      check('first chapter can receive keyboard focus',keyboardStart);
      await send('Input.dispatchKeyEvent',{type:'rawKeyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
      await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
      const keyboardNext=await evalPage(function(){
        const links=[...document.querySelectorAll('.chapter-links a')];
        return {second:document.activeElement===links[1],
          focusVisible:document.activeElement?.matches(':focus-visible')||false};
      });
      check('real Tab moves to chapter 02 R with visible focus',keyboardNext.second&&keyboardNext.focusVisible);
      await send('Input.dispatchKeyEvent',{type:'rawKeyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
      await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
      const keyboardJump=await evalPage(function(){return location.hash==='#channel-1'});
      check('real Enter activates chapter 02 R in same document',keyboardJump);
      await evalPage(function(){history.replaceState(null,'',location.pathname);window.scrollTo(0,0);return true});
    }
    const editorial=await evalPage(function(){
      const visible=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
      return {chapters:[...document.querySelectorAll('.chapter-heading>span:first-child')].map(e=>e.textContent),
        hidden:['copy','save-json','edit-pair','marin-option','reading-progress','library-open'].every(id=>!visible(document.getElementById(id))),
        noProgress:!visible(document.querySelector('.practice-progress'))&&!visible(document.querySelector('.reading-compass')),
        actions:[...document.querySelectorAll('.tool-actions button')].filter(visible).map(e=>e.id),
        title:!!document.querySelector('#story-card h2'),
        story:!!document.querySelector('#story-card .story-deck'),
        prompts:document.querySelectorAll('#reading>.prompt').length,
        major:[...document.querySelectorAll('#reading>.major')].map(e=>e.textContent),
        counts:[...document.querySelectorAll('.channel ol')].map(e=>e.children.length),
        stored:localStorage.getItem(ATUNED.libraryKey)};
    });
    check('only numbered left/right chapter navigation is visible',editorial.chapters.join(',')==='01 L,02 R,03 L,04 R');
    check('dashboard and optional utility controls are removed from the visible reader',editorial.hidden&&editorial.noProgress);
    check('only three document actions are visible',editorial.actions.join(',')==='back,download,print');
    check('editorial story and one neural harmonic prompt precede four 50-line channels',editorial.title&&editorial.story&&editorial.prompts===1&&editorial.major.join(',')==='RELEASE,REFRAME'&&editorial.counts.join(',')==='50,50,50,50');
    check('generation does not automatically save story',editorial.stored===null);
    const portable=await evalPage(function(){const h=exportHTML();const m=h.match(/<script type="application\/json" id="tula-release-data">([\s\S]*?)<\/script>/);return {count:(h.match(/<li>/g)||[]).length,valid:!!m&&ATUNED.portableArtifact(JSON.parse(m[1])).sections.length===4}});
    check('standalone HTML contains valid 200-line artifact',portable.count===200&&portable.valid);
    if(packaged){
      // Exercise the real Save HTML click and Chromium download path, not only
      // exportHTML() string generation or a fabricated DOM fixture.
      const downloadDir=join(profile,'release-export');
      await mkdir(downloadDir,{recursive:true});
      await send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:downloadDir,eventsEnabled:true},false);
      await evalPage(function(){document.getElementById('download').click();return true});
      for(let attempt=0;attempt<100;attempt++){
        const names=await readdir(downloadDir);
        const ready=names.find(name=>name.endsWith('.html')&&!names.some(x=>x.endsWith('.crdownload')));
        if(ready){
          const path=join(downloadDir,ready),body=await readFile(path,'utf8').catch(()=>null);
          if(body&&body.includes('id="tula-release-data"')&&body.includes('</html>')){exportedHtmlPath=path;break}
        }
        await new Promise(resolve=>setTimeout(resolve,60));
      }
      check('actual Chromium Save HTML click writes a complete file',Boolean(exportedHtmlPath));
      const exportedText=await readFile(exportedHtmlPath,'utf8');
      const embedded=exportedText.match(/<script type="application\/json" id="tula-release-data">([\s\S]*?)<\/script>/);
      const parsed=embedded?JSON.parse(embedded[1]):null;
      check('actual downloaded HTML has 200 ordered practices and canonical data',
        !!parsed&&parsed.schema==='tula.release-pattern'&&
        parsed.sections.length===4&&parsed.sections.every(section=>section.statements.length===50)&&
        (exportedText.match(/<li>/g)||[]).length===200);
    }
    check('theme announces pressed state',await evalPage(function(){const t=document.getElementById('theme');t.click();return t.getAttribute('aria-pressed')==='true'}));
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    check('reduced motion is emulated',await evalPage(function(){return matchMedia('(prefers-reduced-motion: reduce)').matches}));
    // Verify the rendered behavior, not only that the CDP preference was set.
    check('actual reduced-motion preference disables smooth document scrolling',
      await evalPage(function(){return matchMedia('(prefers-reduced-motion: reduce)').matches&&
        getComputedStyle(document.documentElement).scrollBehavior==='auto'}));
    const axAfter=(await send('Accessibility.getFullAXTree')).nodes||[];
    const exposed=axAfter.filter(n=>!n.ignored);
    const exposedLinks=exposed.filter(n=>n.role?.value==='link').map(n=>String(n.name?.value||'').toLowerCase());
    check('reduced-motion accessibility tree retains all four distinct chapter names',
      ['release left','release right','reframe left','reframe right'].every(name=>exposedLinks.includes(name)));
    const rendered=await evalPage(function(){
      const visible=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
      return {namedChapterLinks:[...document.querySelectorAll('.chapter-links a')].filter(visible).every(e=>!!e.getAttribute('aria-label')),
        actions:[...document.querySelectorAll('.tool-actions button')].filter(visible).every(e=>!!(e.getAttribute('aria-label')||e.textContent.trim())),
        noProgressUI:!visible(document.getElementById('reading-progress'))};
    });
    check('current reader retains named visible chapter and document controls without hidden progress UI',
      rendered.namedChapterLinks&&rendered.actions&&rendered.noProgressUI);

  }
  for(const [w,h] of [[1440,900],[768,1024],[680,900],[560,820],[430,932],[390,844],[375,812],[320,700]]){
    await viewport(w,h);
    for(const theme of (smoke?['fixture']:['dark','light'])){
      if(!smoke)await evalPage(theme==='light'
        ?function(){if(document.documentElement.dataset.theme!=='light')document.getElementById('theme').click()}
        :function(){if(document.documentElement.dataset.theme==='light')document.getElementById('theme').click()});
      await new Promise(r=>setTimeout(r,90));
      const layout=await evalPage(function(){
        const c=document.querySelector('.reading-compass');
        return {width:innerWidth,content:document.documentElement.scrollWidth,visible:c?getComputedStyle(c).display!=='none':false,position:c?getComputedStyle(c).position:null,parts:c?c.querySelectorAll('.compass-bar').length:0};
      });
      check('no horizontal overflow at '+w+' '+theme,layout.content<=layout.width+1);
      if(!smoke&&w<=560){
        const mobile=await evalPage(function(){
          const b=document.getElementById('generate').getBoundingClientRect();
          const t=document.getElementById('story'),r=t.getBoundingClientRect();
          const style=getComputedStyle(t);
          return {buttonHeight:b.height,buttonWidth:b.width,storyFont:parseFloat(style.fontSize),
            storyWidth:r.width,viewport:innerWidth,heroVisible:!!document.querySelector('.hero h1')?.getBoundingClientRect().width,
            handoffHidden:getComputedStyle(document.getElementById('handoff')).display==='none'};
        });
        check('mobile Generate tap target >= 44px at '+w+' '+theme,mobile.buttonHeight>=48&&mobile.buttonWidth>=100);
        check('mobile editable story uses 16px without viewport overflow at '+w+' '+theme,
          mobile.storyFont>=16&&mobile.storyWidth<=mobile.viewport+1&&mobile.heroVisible&&mobile.handoffHidden);

        if(w<=430){
          const composerBalance=await evalPage(function(){
            const composer=document.querySelector('.composer'),story=document.getElementById('story'),button=document.getElementById('generate');
            const cr=composer.getBoundingClientRect(),sr=story.getBoundingClientRect(),br=button.getBoundingClientRect();
            return {oneColumn:getComputedStyle(composer).gridTemplateColumns.trim().split(/\s+/).length===1,
              symmetric:Math.abs(cr.left-(innerWidth-cr.right))<=2,
              buttonAfterText:br.top>=sr.bottom-1,
              buttonWithin:br.left>=cr.left-1&&br.right<=cr.right+1};
          });
          check('phone composer: one column, even gutters and unobstructed input at '+w+' '+theme,
            composerBalance.oneColumn&&composerBalance.symmetric&&composerBalance.buttonAfterText&&composerBalance.buttonWithin);
        }

      }

      if(!smoke&&w<=680){
        const art=await evalPage(function(){
          const rect=e=>e.getBoundingClientRect();
          const main=document.querySelector('main'),button=document.getElementById('generate'),actions=document.querySelector('.tool-actions'),chapters=document.querySelector('.chapter-links');
          const fits=e=>{const r=rect(e);return r.left>=-1&&r.right<=innerWidth+1};
          const gridColumns=e=>getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length;
          const headerControls=[...document.querySelectorAll('.brand-end button')].filter(e=>e.getClientRects().length);
          const resultControls=[...actions.querySelectorAll('button')].filter(e=>e.getClientRects().length);
          return {generate:rect(button).height>=48&&fits(button)&&rect(document.querySelector('.composer')).height<=220&&rect(button).bottom<=rect(document.querySelector('.composer')).bottom+1,
            header:headerControls.every(e=>rect(e).height>=48&&fits(e)),
            actions:resultControls.length===3&&resultControls.every(e=>rect(e).height>=44&&fits(e)),
            chapters:gridColumns(chapters)===4&&[...chapters.querySelectorAll('a')].every(e=>fits(e)&&rect(e).height>=44),
            readable:parseFloat(getComputedStyle(document.querySelector('.channel li')).fontSize)>=16,
            gutter:parseFloat(getComputedStyle(main).paddingLeft)>=14,
            input:parseFloat(getComputedStyle(document.getElementById('story')).fontSize)>=16};
        });
        check('mobile art direction: compact composer and 48px Generate at '+w+' '+theme,art.generate);
        check('mobile art direction: accessible header and document controls at '+w+' '+theme,art.header&&art.actions);
        check('mobile art direction: four compact numbered chapters at '+w+' '+theme,art.chapters);
        check('mobile art direction: readable text and safe gutters at '+w+' '+theme,art.readable&&art.gutter&&art.input);
      }
      if(!smoke){
        check('no visible floating progress compass at '+w+' '+theme,!layout.visible);
      }
      if(process.env.GATE_SCREENSHOTS){
        await mkdir(process.env.GATE_SCREENSHOTS,{recursive:true});
        const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
        await writeFile(join(process.env.GATE_SCREENSHOTS,'synthetic-'+theme+'-'+w+'x'+h+'.png'),Buffer.from(shot.data,'base64'));
      }
    }
  }
  if(!smoke&&!offline&&!packaged){
    // A3: two actual same-origin Chromium pages, not a shared Map or
    // synthetic storage event. Utility controls are intentionally hidden in
    // the current reader; invoke their existing handlers without changing UI.
    const tabA=session;
    let tabBTarget=null;
    try{
      const initialSave=await evalPage(function(){
        const clean=localStorage.getItem(ATUNED.libraryKey)===null;
        document.getElementById('save-practice').click();
        const entries=library().list();
        return {clean,count:entries.length,revision:entries[0]?.revision,
          id:entries[0]?.id,lines:entries[0]?.artifact.sections.reduce((n,s)=>n+s.statements.length,0),
          status:document.getElementById('save-status').textContent};
      });
      check('real-origin explicit opt-in saves one complete 200-line practice',
        initialSave.clean&&initialSave.count===1&&initialSave.revision===1&&initialSave.lines===200&&initialSave.status.includes('Saved in this browser'));
      tabBTarget=(await send('Target.createTarget',{url:'about:blank'},false)).targetId;
      session=(await send('Target.attachToTarget',{targetId:tabBTarget,flatten:true},false)).sessionId;
      await send('Page.enable');await send('Runtime.enable');
      await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/'});
      let secondReady=false;
      for(let attempt=0;attempt<100;attempt++){
        const state=await evalPage(function(){return document.readyState==='complete'&&!!window.ATUNED&&location.hostname==='127.0.0.1'});
        if(state){secondReady=true;break}
        await new Promise(ok=>setTimeout(ok,50));
      }
      check('second actual Chromium tab loaded at the same origin',secondReady);
      const secondSave=await evalPage(function(){
        const record=library().list()[0];openRecord(record);
        const same=record.revision===1&&savedRevision===1;
        progress=[7,0,0,0];document.getElementById('save-practice').click();
        const current=library().list()[0];
        return {same,id:current.id,revision:current.revision,progress:current.progress[0]};
      });
      check('second tab restores and updates the same saved practice',
        secondSave.same&&secondSave.id===initialSave.id&&secondSave.revision===2&&secondSave.progress===7);
      session=tabA;
      let notified=false;
      for(let attempt=0;attempt<100;attempt++){
        if(await evalPage(function(){return document.getElementById('save-status').textContent.includes('changed in another tab')})){notified=true;break}
        await new Promise(ok=>setTimeout(ok,30));
      }
      check('actual cross-tab storage event warns the stale reader',notified);
      const conflict=await evalPage(function(){
        progress=[11,0,0,0];document.getElementById('save-practice').click();
        const rejected=document.getElementById('save-status').textContent.includes('changed in another tab');
        const original=library().list()[0];
        document.getElementById('save-copy').click();
        const entries=library().list();
        return {rejected,revision:original.revision,progress:original.progress[0],copies:entries.length,
          different:entries.some(x=>x.id!==original.id&&x.revision===1&&x.progress[0]===11),
          originalPreserved:entries.some(x=>x.id===original.id&&x.revision===2&&x.progress[0]===7)};
      });
      check('stale update is rejected and save-as-copy preserves both revisions',
        conflict.rejected&&conflict.revision===2&&conflict.progress===7&&conflict.copies===2&&conflict.different&&conflict.originalPreserved);
      const cleaned=await evalPage(function(){
        for(const record of library().list())library().remove(record.id,record.revision);
        const empty=library().list().length===0;
        localStorage.removeItem(ATUNED.libraryKey);
        return empty&&localStorage.getItem(ATUNED.libraryKey)===null;
      });
      check('actual origin library cleanup removes both synthetic practice records',cleaned);
    }finally{
      session=tabA;
      if(tabBTarget)await send('Target.closeTarget',{targetId:tabBTarget},false).catch(()=>{});
    }
    // True localhost origin and Chromium localStorage, not the injected
    // about:blank Map used by --offline. Synthetic key only, then clean up.
    const initial=await evalPage(function(){
      const key='atuned.release.qa.localhost.synthetic';
      const empty=localStorage.getItem(key)===null;
      const appUntouched=localStorage.getItem(ATUNED.libraryKey)===null;
      localStorage.setItem(key,'one synthetic fixture');
      return {origin:location.origin,empty,appUntouched,
        written:localStorage.getItem(key)==='one synthetic fixture'};
    });
    check('real localhost storage fixture starts clean without saving a story',
      /^http:\/\/127\.0\.0\.1:\d+$/.test(initial.origin)&&initial.empty&&initial.appUntouched&&initial.written);
    await send('Page.reload',{ignoreCache:true});
    let persisted=false;
    for(let attempt=0;attempt<100;attempt++){
      const state=await evalPage(function(){
        const key='atuned.release.qa.localhost.synthetic';
        if(document.readyState!=='complete'||!window.ATUNED||performance.getEntriesByType('navigation')[0]?.type!=='reload')return {ready:false};
        const result={ready:true,stored:localStorage.getItem(key)==='one synthetic fixture',
          appUntouched:localStorage.getItem(ATUNED.libraryKey)===null};
        localStorage.removeItem(key);
        result.cleaned=localStorage.getItem(key)===null;
        return result;
      });
      if(state.ready){persisted=state.stored&&state.appUntouched&&state.cleaned;break}
      await new Promise(ok=>setTimeout(ok,50));
    }
    check('actual Chromium same-origin storage survives reload and synthetic fixture is removed',persisted);
  }
  if(packaged&&exportedHtmlPath){
    // Real-origin export-injection: while the app is still served from the local
    // origin, generate from a story carrying <script> and onerror payloads and
    // capture the exported artifact. The payload reaches the verbatim core-story
    // echo, so reopening this file exercises the real execution path, not only
    // string escaping. Captured here, before we navigate away to reopen files.
    await evalPage(function(){
      const story='My family </scr'+'ipt><scr'+'ipt>window.__xssCanary=1</scr'+'ipt> <img src=x onerror="window.__xssCanary2=1"> hates me and I feel rejected';
      const i=document.getElementById('story');i.value=story;i.dispatchEvent(new Event('input',{bubbles:true}));
      document.getElementById('form').requestSubmit(document.getElementById('generate'));
    });
    let hostileExport=null;
    for(let i=0;i<100;i++){hostileExport=await evalPage(function(){return document.querySelectorAll('.channel ol li').length>=200&&typeof exportHTML==='function'?exportHTML():null});if(hostileExport)break;await new Promise(r=>setTimeout(r,50))}
    check('hostile-story practice generates and exports a complete artifact',!!hostileExport&&(hostileExport.match(/<li>/g)||[]).length===200);
    // Reopen the actual downloaded disk file in Chrome, still in offline mode.
    // This tests portable rendering, not real-origin localStorage or semantics.
    await send('Page.navigate',{url:'file://'+exportedHtmlPath});
    let reopened=null;
    for(let attempt=0;attempt<100;attempt++){
      reopened=await evalPage(function(){
        const embedded=document.querySelector('#tula-release-data');
        let parsed=null;
        try{parsed=embedded?JSON.parse(embedded.textContent):null}catch{}
        return {ready:document.readyState,
          title:document.querySelector('h1')?.textContent||'',
          lines:document.querySelectorAll('ol li').length,
          sections:parsed?.sections?.length||0,
          valid:parsed?.schema==='tula.release-pattern'&&parsed.sections.every(s=>s.statements.length===50),
          executable:[...document.scripts].some(x=>x.type!=='application/json')};
      });
      if(reopened.ready==='complete'&&reopened.lines===200)break;
      await new Promise(resolve=>setTimeout(resolve,50));
    }
    check('downloaded file reopens in actual offline Chromium with four 50-line sections',
      !!reopened&&reopened.ready==='complete'&&reopened.lines===200&&reopened.sections===4&&
      reopened.valid&&reopened.title.length>0&&!reopened.executable);
    // Emulated headless print of the reopened standalone artifact (Page.printToPDF).
    // This is a real Chromium render-to-PDF, NOT physical-device or OS print-dialog
    // QA. A blank/error page yields a tiny single-page PDF; a full 200-line practice
    // spans several Letter pages, so a substantial %PDF document proves the content
    // and the artifact's @media print rules actually rendered.
    const exportedForPrint=await readFile(exportedHtmlPath,'utf8');
    let printedPdf=null;
    try{const printed=await send('Page.printToPDF',{printBackground:true});printedPdf=Buffer.from(printed.data||'','base64')}catch{}
    check('reopened standalone artifact prints to a non-blank multi-page PDF offline',
      !!printedPdf&&printedPdf.length>8000&&printedPdf.subarray(0,5).toString('latin1')==='%PDF-'&&/@media print/.test(exportedForPrint));
    if(hostileExport){
      // Reopen the captured hostile export and prove NOTHING executes: no canary
      // set, no injected <img>, only the inert JSON island, full 200-line render.
      const hostilePath=join(profile,'hostile-export.html');
      await writeFile(hostilePath,hostileExport);
      await send('Page.navigate',{url:'file://'+hostilePath});
      let canary=null;
      for(let i=0;i<100;i++){canary=await evalPage(function(){return document.readyState==='complete'?{xss:window.__xssCanary,xss2:window.__xssCanary2,scripts:[...document.scripts].map(s=>s.type),img:!!document.querySelector('img[src="x"]'),lines:document.querySelectorAll('ol li').length,island:(function(){try{return JSON.parse(document.getElementById('tula-release-data').textContent).sections.length}catch{return 0}})()}:null});if(canary&&canary.lines>=200)break;await new Promise(r=>setTimeout(r,50))}
      check('reopened hostile export executes no injected script at real origin (export-injection)',
        !!canary&&canary.xss===undefined&&canary.xss2===undefined&&!canary.img&&canary.scripts.every(t=>t==='application/json')&&canary.lines===200&&canary.island===4);
    }
  }
  check('no uncaught page script exceptions',uncaught.length===0);
  check('no provider POST requests',posts===0);
  console.log(JSON.stringify({status:'pass',passed:passed.length,tests:passed,mode:smoke?'driver-smoke':packaged?'packaged-offline-browser':offline?'current-source-offline-mocked-storage':'current-source-localhost',provider:'mock-only',semanticEvaluation:'not run'},null,2));
}catch(e){console.error(JSON.stringify({status:'fail',passed:passed.length,tests:passed,error:String(e),uncaught},null,2));process.exitCode=1}
finally{for(const p of pending.values())p.fail(Error('Browser closing'));if(ws)ws.close();chrome.kill('SIGTERM');server.close();await rm(profile,{recursive:true,force:true}).catch(()=>{})}
