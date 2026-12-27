/* Isolated source-level Quick Release planning probe. Run from repository root:
   node tests/quick-release-plan.js
   Real native planning functions, synthetic addresses, mocked allowance and
   host operations. Not a browser, server, or full release acceptance gate. */
'use strict';
const fs=require('fs');
const read=path=>fs.readFileSync(path,'utf8');
const src=read('atuned_src/ui/release.js');
const schema=read('atuned_src/engine/schema.js');
const plan=read('atuned_src/engine/plan.js');
const morning=read('atuned_src/ui/morning.js');
const get=(text,name,end)=>{
 const st=text.indexOf('function '+name+'(');
 const en=st<0?-1:text.indexOf(end,st);
 if(st<0||en<0)throw Error('Native source anchor changed: '+name);
 return text.slice(st,en+end.length);
};
const sizes=read('atuned_src/engine/cqflow.js').match(/var CQ_SIZES=\[[^\n]+;/)[0]+src.match(/var REL_DOSES=[^\n]+;/)[0];
const native=[sizes,schema.match(/const LINES_PER_CH=\d+;/)[0],
 plan.match(/const RUN_MAX=\d+;/)[0],
 src.match(/var CHAN=\[[^\n]+;/)[0],
 get(schema,'meterKey','));}'),get(schema,'meterNext','return -1;}'),
 get(schema,'meterPlanWhole','return out;}'),get(schema,'meterBudget','allow:a};}'),
 get(morning,'mornDrop','RUN.morn=null;}}'),get(src,'relBudget','.cap;}'),get(src,'relReached','return on[n.i];});}'),
 get(src,'relDoseFor','/k)));}'),get(src,'relPlan',')):[];}'),get(src,'relMode','relRender();}'),
 get(src,'relReviewedDispose','\n}'),get(src,'relResting','!RUN.settled;}'),
 get(src,'relJournalOn','!!STORE;}'),get(src,'relJournalClear',"pid,'');}catch(e){}}"),
 get(src,'relOrdered','return relSeatFirst(L.sort(by));}'),get(src,'relSeatFirst','map(function(x){return x.n;});}'),
 get(src,'relPick','RUN.open=true; relRender();}')].join('\n');
const a=new Function(native+'\n'+[
 "var disposed=0, REL_REVIEWED_HOST={stop(){disposed++;}}, RUN={speed:2.2,dose:100,quickLimit:null}, CURP={meter:{unique:[]}}, left=100, BY={};",
 "for(var i=1;i<=30;i++)BY[i]={i:i,cf:'fixture',sq:i};",
 "function planAllowance(){return {left:left};} function meterGiftAt(){return null;}",
 "function relHvStop(){} function relLvStop(){} function relRunId(){return 'fixture';} function relHush(){}",
 "function relOnField(){return null;}",
 "function relTicker(){} function relGroups(){return [];} function relRender(){} function relClosePlan(){}",
 "function relRerunPlan(){return ['1:Llimit:0'];}",
 "return {RUN:RUN,CURP:CURP,sizes:REL_DOSES,cq:CQ_SIZES,doseFor:relDoseFor,pick:relPick,mode:relMode,setLeft:n=>left=n,nativeMax:RUN_MAX,disposed:()=>disposed,ids:Object.keys(BY).map(Number)};"
].join('\n'))();
let passed=0;
const ok=(label,condition)=>{if(!condition)throw Error(label);passed++;console.log('PASS '+label);};
ok('native ceiling remains 25',a.nativeMax===25);
a.pick(a.ids);
ok('native pick disposes previous reviewed host once',a.disposed()===1);
ok('normal release 24 whole keys',a.RUN.plan.length===24);
ok('normal limit cleared',a.RUN.quickLimit===null);
/* THE SIZES, 24 December, his words: "20 is the minimum, 100 is the maximum". One
   list, read by the page, the run and CQ. It was 25, 50 and 100 in five places. */
ok('release sizes are 20, 40, 60, 80 and 100, one list for the run and CQ',JSON.stringify(a.sizes)==='[20,40,60,80,100]'&&a.cq===a.sizes);
/* a size is the most lines a run says, at every number of addresses. A size of 20
   over 24 lanes said 24, because no lane can say less than one line. */
for(const n of a.sizes)for(const how of ['quickLimit','size']){
 const over=[];
 for(let k=1;k<=a.ids.length;k++){a.pick(a.ids.slice(-k),{[how]:n});
  const said=a.RUN.plan.length*a.doseFor(a.RUN.plan.length,n); if(!a.RUN.plan.length||said>n)over.push(k+':'+said);}
 ok('size '+n+' never says more lines than it reads, by '+how,over.length===0);
}
/* ten new patterns a week is a limit on new ground, not a size (his words, 24
   December): with ten left, the largest session is still a long one */
a.setLeft(10);a.pick(a.ids,{quickLimit:100});
ok('ten left opens eight new lines and still says 96 of the 100',a.RUN.plan.length===8&&a.RUN.plan.length*a.doseFor(8,100)===96);
a.setLeft(100);
for(const n of a.sizes){
 a.pick(a.ids,{quickLimit:n});
 ok('selection '+n+' honors native ceiling',a.RUN.plan.length===Math.min(24,n));
 ok('selection retained '+n,a.RUN.quickLimit===n);
}
for(const n of [0,3,10,25,26,50,NaN,Infinity,null,undefined,'25','20',-1,{}]){
 a.pick(a.ids,{quickLimit:n});
 ok('invalid selection '+String(n)+' fails closed',a.RUN.plan.length===0);
}
a.setLeft(7);a.pick(a.ids,{quickLimit:100});
ok('seven left four planned',a.RUN.plan.length===4);
ok('heaviest fitting address',a.RUN.queue.length===1&&a.RUN.queue[0].i===30);
a.setLeft(3);a.mode(false);
ok('three left no fresh whole address',a.RUN.plan.length===0);
a.setLeft(0);a.mode(false);
ok('zero balance never defaults',a.RUN.plan.length===0);
a.mode(true);
ok('explicit rerun calls the separate planner fixture',a.RUN.rerun&&a.RUN.plan[0]==='1:Llimit:0');
a.setLeft(100);a.mode(false);
ok('new mode restores selected ceiling',a.RUN.plan.length===24&&a.RUN.quickLimit===100);
a.pick(a.ids);
ok('next ordinary run clears selected limit',a.RUN.quickLimit===null&&a.RUN.plan.length===24);
a.setLeft(3);a.CURP.meter.unique=Array.from({length:50},(_,i)=>'30:Llimit:'+i);
a.pick(a.ids,{quickLimit:40});
ok('partially exhausted address fits three remaining',a.RUN.plan.length===3&&a.RUN.queue[0].i===30);
ok('planning never mutates meter',a.CURP.meter.unique.length===50);
ok('subsequent picks do not redispose old host',a.disposed()===1);

/* Actual native entry points, with mocked host effects. The quick planning
   path must remain unable to speak, progress or save before authorization. */
const fenceSource=src.slice(src.indexOf('function relQuickBlocked('),src.indexOf('/* WHAT RERUN THESE RUNS.'))
 + '\n'+src.slice(src.indexOf('function relStep(){'),src.indexOf('/* relWrite, one address'))
 + '\n'+src.slice(src.indexOf('function relCoolDown(){'),src.indexOf('/* CANCEL BEFORE A RUN.'));
const fence=new Function(fenceSource+'\n'+[
 "var RUN={quickLimit:null,open:true,phase:'idle',done:false,tok:0}, events=[];",
 "function showRefuse(){events.push('example-check');return false;}",
 "function relListenMode(){return !!RUN.listen;}",
 "function sfx(){events.push('begin-sound');} function relTicker(){events.push('ticker');} function relClosePlan(){}",
 "function clearTimeout(){events.push('timer-clear');} function relCur(){events.push('script-read');return null;}",
 "function status(t,k){events.push('status:'+k+':'+t);} function relClose(){events.push('close');RUN.open=false;RUN.phase='idle';}",
 "function relWelcome(){events.push('welcome-read');return [];}",
 "function relLvStart(){} function relListenOpen(){} function relLvStop(){} function relLvLine(){}",
 "return {RUN:RUN,events:events,begin:relBegin,step:relStep,advance:relAdvance,save:relCoolDown};"
].join('\n'))();
const reset=(limit,phase='idle')=>{Object.assign(fence.RUN,{quickLimit:limit,open:true,phase,done:false,idx:0,pass:0,dose:25});fence.events.length=0;};
const blocked=()=>fence.events.every(x=>x==='close'||x.startsWith('status:fail:'));
for(const limit of [0,25,50,100]){
 reset(limit);fence.begin();
 ok('quick begin '+limit+' cannot start or speak',fence.RUN.phase==='idle'&&fence.RUN.open&&blocked()&&fence.events.length===1);
 reset(limit,'run');fence.step();
 ok('quick step '+limit+' closes before script or timer',!fence.RUN.open&&blocked()&&fence.events.includes('close'));
 reset(limit,'opening');fence.advance();
 ok('quick advance '+limit+' closes without progress',!fence.RUN.open&&blocked());
 reset(limit,'run');fence.save();
 ok('quick cooldown '+limit+' cannot enter record writer',!fence.RUN.open&&!fence.RUN.done&&blocked());
}
reset(25);fence.RUN.rerun=true;fence.begin();
ok('quick rerun cannot bypass authorization',fence.RUN.phase==='idle'&&blocked());fence.RUN.rerun=false;
reset(null);fence.begin();
ok('ordinary begin retains native entry and ticker',fence.RUN.phase==='welcome'&&fence.events.includes('example-check')&&fence.events.includes('begin-sound')&&fence.events.includes('ticker')&&fence.events.includes('script-read'));
reset(null);fence.RUN.listen=true;fence.begin();
/* THE READY SCREEN, 13 December: Audiobook opens on it too, and its Begin
   (relStart) is the press into the opening line */
ok('ordinary audiobook begin opens on the ready screen, as Guided does',fence.RUN.phase==='welcome'&&fence.events.includes('script-read'));fence.RUN.listen=false;
reset(25);fence.RUN.listen=true;fence.begin();
ok('quick audiobook begin cannot bypass authorization',fence.RUN.phase==='idle'&&blocked());fence.RUN.listen=false;
reset(null,'idle');fence.advance();
ok('ordinary idle advance retains native no-op',fence.RUN.open&&fence.events.length===0);
reset(null,'done');fence.RUN.done=true;fence.save();
ok('ordinary duplicate cooldown retains no-op',fence.events.length===0);

/* Quick Release preview reads the exact native allowance and period functions.
   Fixture DOM objects, no browser, private input, microphone or server calls. */
const qr=read('atuned_src/ui/quickrelease.js')+'\nfunction atuResize(){}\n',story=read('atuned_src/ui/storyui.js'),sheet=read('atuned_src/shell/head.html');
/* from the flag on, so qrGoReady and QUICK_RELEASE_ENABLED come with the
   panel that reads them (4 December). The fixture sets the flag itself, so
   these checks hold whichever value the build ships. */
const panelCode='function atuResize(){}\n'+qr.slice(qr.indexOf('var QUICK_RELEASE_ENABLED='));
const panel=new Function(sizes+'\n'+get(schema,'meterBudget','allow:a};}')+'\n'+get(src,'relPer',"return t?t.per:'';}")+'\n'+get(qr,'qrPlain','return t?t:null;\n}')+'\n'+panelCode+'\n'+[
 "var RUN_MAX=25, PLAN_BY={free:{per:'week'},one:{per:'month'},two:{per:'month'}}, p={meter:{unique:[]}}, allowance={source:'one',left:400};",
 "function meterGiftAt(){return null;} function planAllowance(){return allowance;}",
 /* the real esc (ui/component.js), quotes included, since the draft is an attribute value now */
 "function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;');}",
 "return {p,html:qrPanelHtml,summary:qrPanelAllowance,bind:qrPanelBind,limit:qrPanelLimit,set:a=>allowance=a,flag:v=>QUICK_RELEASE_ENABLED=v,ready:qrGoReady};"
].join('\n'))();
ok('paid period and native cap displayed',panel.summary(panel.p,100)==='400 patterns left this month, by local estimate. This run opens at most 25; your plan may open fewer.');
panel.set({source:'free',left:7});
ok('free weekly remaining and native cap',panel.summary(panel.p,40).startsWith('7 patterns left this week, by local estimate. This run opens at most 7;'));
panel.set({source:'gift',inGift:true,left:1});
ok('gift and singular allowance',panel.summary(panel.p,25).startsWith('1 pattern left in your gift'));
panel.set({source:'one',left:0});
ok('zero allowance stays zero',panel.summary(panel.p,100).includes('at most 0;'));
ok('missing profile has no invented allowance',panel.summary(null,25)==='Pattern allowance unavailable.');
panel.set(null);ok('missing allowance fails closed',panel.summary(panel.p,25)==='Pattern allowance unavailable.');
panel.set({source:'one',left:NaN});ok('invalid allowance fails closed',panel.summary(panel.p,25)==='Pattern allowance unavailable.');
panel.set({source:'one',left:400});
panel.flag(false);
const h=panel.html(panel.p,40);
/* ONE FIELD, NOT A SECOND RELEASE, 13 December (ui/quickrelease.js): the
   panel is the release mark, one text field and Go. No settings row of its
   own, no Patterns select, no Quick Release word button, because Speed,
   Patterns, Audio and Voice are the ordinary row's, read off the same state */
ok('one labelled field, the placeholder, no select of its own',h.includes('>Run a quick session</label>')&&h.includes('placeholder="What you want to release."')
 &&/<input type="text" id="qr-text"/.test(h)&&!/<select|<option|qr-limit|qr-controls|qrpace|qrtone|qrvoice/.test(h));
ok('box and start disabled, no mode buttons, no word button',/id="qr-text"[^>]+disabled/.test(h)&&/id="qr-go"[^>]+disabled/.test(h)
 &&!/>Text<|>Audio<|>Quick Release</.test(h)&&/id="qr-go"[^>]+aria-label="Quick Release"/.test(h));
/* the allowance is the mark's tooltip, 4 December and 13 December: no
   printed paragraph about the meter, and no figure on the field either */
ok('allowance rides on the mark: sentence in data-tip, no printed line or figure',/<button type="button" class="qr-mark" id="qr-allowance" data-tip-k="Patterns" data-tip="400 patterns left this month, by local estimate\. This run opens at most 25;[^"]*"/.test(h)&&!/data-say="value"/.test(h)&&!/<p id="qr-allowance"/.test(h));
panel.set({source:'gift',inGift:true,left:100});
ok('in the gift the tip on the mark is named Gift',/class="qr-mark" id="qr-allowance" data-tip-k="Gift" data-tip="100 patterns left in your gift, by local estimate/.test(panel.html(panel.p,25)));
panel.set({source:'one',left:400});
ok('flag off: the panel says it is not available yet',h.includes('id="qr-unavailable"')&&h.includes('Not available yet.'));
panel.flag(true);
let g=panel.ready(panel.p,0),h2=panel.html(panel.p,40,0);
ok('flag on, the reviewer and usage authority not loaded: Go disabled and the reason names review',!g.ok&&/review is not available/.test(g.why)&&/id="qr-go"[^>]+disabled/.test(h2)&&!/id="qr-text"[^>]+disabled/.test(h2));
ok('a draft is kept and escaped as the value',panel.html(panel.p,40,0,'a <b> & c "q"').includes('value="a &lt;b&gt; &amp; c &quot;q&quot;"'));
panel.flag(false);
ok('no inline network event',!h.includes('onclick=')&&!h.includes('http'));
ok('invalid ceiling resets to the allowed default',panel.limit(99)===20&&panel.limit(undefined)===20&&panel.limit(25)===20);
ok('panel is wired before ordinary release markup and binding after render',story.indexOf('qrPanelHtml(CURP')<story.indexOf('id="strun"')&&story.includes('qrPanelBind(q,function(){return CURP;}'));
ok('ordinary action retained, and a worked example draws only the preview Release, which opens the Welcome (21 December)',story.includes('if(go)go.onclick=function(){')&&story.includes('srcStoryReleaseIntegrity(entry,ids).ok')&&story.includes("var qrVisible=!!q&&typeof qrPanelHtml==='function';")&&story.includes('showOnly()?\'<button type="button" class="st-go st-show" id="strshow"')&&story.includes('relOpen(ids)'));
ok('the bar sits at the tap floor, mark, field and Go alike',/\.qr-mark,\.qr-go\{[^}]*width:var\(--tap\);height:var\(--tap\)/.test(sheet)&&/\.qr-panel \.qr-bar input\[type=text\]\{[^}]*height:var\(--tap\)/.test(sheet));
/* FLAT RED, A DARKER FIELD, 13 December round 2: the block is a flat var(--root)
   fill, the same solid token the Bank/Vault pill uses, and the typing field
   inside it is the same red mixed down with black, darker than its frame on
   every theme (head.html, FLAT RED, A TITLE, A DARKER FIELD). 62 against 72,
   14 December polish pass: the card got its own padding and frame, and the
   old 72 measured too close to the placeholder's own colour to pass contrast
   inside it; 62 is the darker fill that does. */
ok('the red is flat on the block, the field a darker red inside it',/\.qr-block\{[^}]*background:var\(--root\)/.test(sheet)&&/\.qr-bar\{[^}]*background:color-mix\(in srgb,var\(--root\) 62%,#000\)/.test(sheet));
/* ITS OWN CARD, 14 December: the title is printed and names the card */
ok('the title sits inside the flat red block, above the field',/<div class="qr-block"><label class="qr-lb" for="qr-text">Run a quick session<\/label><div class="qr-bar">/.test(h));
/* THE VOICE DECIDES THE MODE, read off qrGo's own body: one mode, from
   relVoiceOn, into the generator, the reviewer and the mount, so a script
   that speaks was built and reviewed in Audio, where no clause of the
   person's goes in (AR-22). The browser gate holds the behaviour. */
const goBody=qr.slice(qr.indexOf('function qrGo('),qr.indexOf('function qrPanelLimit('));
ok('qrGo reads one mode off relVoiceOn and hands it to generator, reviewer and mount',
 /var mode=\(typeof relVoiceOn==='function'&&relVoiceOn\(\)\)\?'audio':'text';/.test(goBody)
 /* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme. The person's 0 to 10 binds a peak band into both, next to the mode and the set. */
 &&goBody.includes('qrLocalTransport(mode,null,peak)')&&goBody.includes('qrRuleReviewer(mode,null,peak)')
 &&goBody.includes("{voice:mode==='audio'}")&&!/qrLocalTransport\('text'|qrRuleReviewer\('text'/.test(goBody));

/* P0, 7 December: typed words that reach no address are not the same as an
   untouched box. Before this, qrGoReady(profile,0) returned the same empty
   why whatever put n at zero, so a crisis entry (which parseStory already
   reads as naming no feeling at all, engine/sniff.js's own 17 October
   change) and a blank textarea produced the identical dead, silent button,
   and qrStartSay's own 'safety-route' line, already written for exactly
   this text, was unreachable because a disabled button is never pressed.
   KNOWN BAD FIRST: the exact two-argument call this file's own gate calls
   used before this round. */
/* KNOWN BAD FIRST: the exact pre-fix behavior, reconstructed here rather
   than called (the real function now requires the text argument to say
   anything), so it is checked once, explicitly, before the real gate below. */
const knownBad=(profile,n)=>n>0?{ok:true,why:''}:{ok:false,why:''};
ok('known bad: the pre-fix gate cannot tell real unreachable words from an empty box',
 knownBad({meter:{unique:[]}},0).why===''&&knownBad({meter:{unique:[]}},0).why===knownBad({meter:{unique:[]}},0).why);
const gateHarness=new Function(get(qr,'qrPlain','return t?t:null;\n}')+'\n'+panelCode+'\n'+[
 "var trips='kills itself'; function srcSafe(t){return typeof t==='string'&&t.toLowerCase().indexOf(trips)>=0;}",
 "function qrSafetyCheck(){} function qrRuleReviewer(){} function qrCompose(){}",
 "function qrSettle(){} function qrUsage(){} function pSaveSnap(){}",
 "function meterBudget(p){return {allow:true,left:100};}",
 "return {ready:qrGoReady,setTrip:w=>trips=w};"
].join('\n'))();
const prof={meter:{unique:[]}};
ok('an untouched box still earns no note',gateHarness.ready(prof,0,'').why===''&&!gateHarness.ready(prof,0,'').ok);
ok('an untouched box is the same for undefined and whitespace text',gateHarness.ready(prof,0).why===''&&gateHarness.ready(prof,0,'   ').why==='');
ok('words that trip the safety reader get the already-written safety-route line, not silence',
 gateHarness.ready(prof,0,'if this kills itself I want it gone').why==='Quick Release does not run on these words. Regular Release is still available below.'
 &&!gateHarness.ready(prof,0,'if this kills itself I want it gone').ok);
/* fullwidth letters and the ideographic space both fold back to plain ascii
   under NFKC and nothing else here does, so this text only trips the safety
   reader on its normalized form, never its raw one. */
const fw=s=>s.split('').map(c=>c===' '?'　':String.fromCharCode(0xFEE0+c.charCodeAt(0))).join('');
ok('the normalized form is checked too, the same guard qrPrepare already applies',
 gateHarness.ready(prof,0,fw('kills itself')).why==='Quick Release does not run on these words. Regular Release is still available below.');
ok('real, safe words that simply reach no address get a plain reason, never the safety wording',
 gateHarness.ready(prof,0,'work stress').why==='Nothing here names what Quick Release reads yet. Regular Release is still available below.');
gateHarness.setTrip('xyz-never-matches');
ok('the same words earn the plain reason once they no longer trip the safety reader',
 gateHarness.ready(prof,0,'if this kills itself I want it gone').why==='Nothing here names what Quick Release reads yet. Regular Release is still available below.');
ok('a real find still wins over any text-based reading: n>0 is always ready regardless of the words',
 gateHarness.ready(prof,3,'if this kills itself I want it gone').ok&&gateHarness.ready(prof,3,'if this kills itself I want it gone').why==='');
ok('every other refusal ahead of the text check is untouched: no profile still names itself first',
 gateHarness.ready(null,0,'work stress').why==='Open your own profile to use Quick Release.');

/* P0, 7 December, second half: the button and the real Go press must read
   the same text the same way. Before this, qrFoundFromText and the n===0
   branch of qrGoReady both did a plain trim while the real boundary
   (qrPrepare, inside qrGo) called the stricter qrPlain, so a stray control,
   format or surrogate character, invisible to a person and inserted by some
   dictation and autocorrect paths, could still read as a feeling word here,
   lighting the button, while the real press read nothing usable and failed
   silently with qrStartSay('input'): the button looked ready and was not.
   KNOWN BAD FIRST: the exact mismatch this reproduced, between a loose trim
   and the real qrPlain gate, on a real invisible character. */
const SOFT_HYPHEN=String.fromCharCode(0xAD);
const realQrPlain=new Function(get(qr,'qrPlain','return t?t:null;\n}')+'\nreturn qrPlain;')();
ok('known bad: a loose trim calls real words usable where qrPlain, the real boundary, refuses them',
 ('worried about snakes'+SOFT_HYPHEN).trim().length>0 && realQrPlain('worried about snakes'+SOFT_HYPHEN,1200)===null);
const foundHarness=new Function(get(qr,'qrPlain','return t?t:null;\n}')+'\n'+panelCode+'\n'+[
 "var trips='kills itself'; function srcSafe(t){return typeof t==='string'&&t.toLowerCase().indexOf(trips)>=0;}",
 "function qrSafetyCheck(){} function qrRuleReviewer(){} function qrCompose(){}",
 "function qrSettle(){} function qrUsage(){} function pSaveSnap(){}",
 "function meterBudget(p){return {allow:true,left:100};}",
 "function parseStory(t){return {imprints:/worried|anxious|kills itself/i.test(t)?[{node:1}]:[]};}",
 "var BY={1:{i:1,cf:'fixture'}};",
 "return {ready:qrGoReady,found:qrFoundFromText};"
].join('\n'))();
ok('qrFoundFromText reads an invisible character the same way the real submission boundary does: nothing',
 foundHarness.found('worried about snakes'+SOFT_HYPHEN).length===0);
ok('the panel never lights up on text the real press would refuse: n stays 0 so Go stays disabled',
 foundHarness.ready(prof,foundHarness.found('worried about snakes'+SOFT_HYPHEN).length,'worried about snakes'+SOFT_HYPHEN).ok===false);
ok('that refusal says the character is the problem, not silence and not the no-match line',
 foundHarness.ready(prof,0,'worried about snakes'+SOFT_HYPHEN).why==='That text has a character Quick Release cannot read. Try retyping it.');
ok('an actually empty box is still silent, never the new character message',
 foundHarness.ready(prof,0,'').why===''&&foundHarness.ready(prof,0,'   ').why==='');
ok('the same visible words with no stray character still match, exactly as before',
 foundHarness.found('worried about snakes').length===1
 &&foundHarness.ready(prof,1,'worried about snakes').ok);
console.log(passed+' passed, 0 failed');
