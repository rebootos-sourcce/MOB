/* Standalone bridge to the existing ATÜNED 3C Quick Release engine.
   No model, provider, network, profile mutation or automatic saving. */
(function(E,root){
 'use strict';
 // Narrow lexical extension to the existing rejection cue bank, not a new generator.
 E.QR_CUE.rejection=[...new Set([...E.QR_CUE.rejection,'hates me','hate me','rejects me','rejected me','feel rejected','feel unwanted'])];
 const axis={fear:'Fear',apathy:'Apathy',shame:'Shame',grief:'Sad',anger:'Anger',rejection:'Shame',unworthiness:'Shame'};
 const channels=['Llimit','Rlimit','Ltruth','Rtruth'];

 // Contextual 3C rule grammar: evidence-backed domains, paired conceptual slots,
 // six progression addresses, not a copied 200-line practice. Keep all body and
 // biographical fields unknown unless the story actually supplies them.
 const domains=[
  {id:'scarcity',match:/\b(?:scarcity|financial (?:fear|insecurity|uncertainty)|lack of money|not (?:having|have) enough|run(?:ning)? out of money|survival and lack|survival fear|financial future)\b/i,
   title:'Fear of not having enough to sustain my future',issue:'financial uncertainty',cue:'thinking about my future resources',threat:'not having enough to meet my needs',need:'my material needs',goal:'greater financial stability',resource:'the resources available to me',support:'practical financial support',loss:'my independence',limit:'what I can realistically afford',choice:'how I use my resources',other:'people with more resources',identity:'incapable of sustaining myself',avoid:'necessary spending',over:'trying to guarantee my financial future',future:'a future without sufficient resources',belief:'I may be unable to sustain myself unless I can guarantee enough resources.',repair:'My worth is not measured by my resources; I can address my needs through informed choices and appropriate support.',mechanic:'Perceived lack → anticipated deprivation → pressure to guarantee security → restricted choice.',distortion:'Uncertainty may be interpreted as inevitable loss. Actual material needs and practical constraints still matter.',fetters:'Scarcity · insecurity · control',region:'Root / solar plexus (symbolic association with security and agency)'},
  {id:'overwhelm',match:/\b(?:overwhelmed|overwhelm|shouldering too much|too much responsibility|too much to handle|carrying too much|burn(?:ed|t) out)\b/i,
   title:'Overwhelmed by carrying too much responsibility',issue:'the pressure of responsibility',cue:'facing everything I feel responsible for',threat:'being unable to meet every demand',need:'my need for rest and manageable responsibilities',goal:'a sustainable balance of responsibility and rest',resource:'my available time and energy',support:'help with the responsibilities I carry',loss:'my ability to rest and choose',limit:'what I can reasonably take on',choice:'which responsibilities I accept',other:'people who seem able to manage more',identity:'incapable of handling what life asks of me',avoid:'taking time to recover',over:'trying to carry every responsibility',future:'a future of unrelenting demands',belief:'I may believe I must carry more than I can sustain in order to be enough.',repair:'My worth does not depend on carrying everything; I can choose sustainable responsibilities and receive appropriate help.',mechanic:'Perceived demand → pressure to carry more → overextension → fewer opportunities for recovery.',distortion:'Responsibility can become confused with obligation to meet every demand. Real obligations still deserve deliberate attention.',fetters:'Overwhelm · over-responsibility · control',region:'Solar plexus / throat (symbolic association with agency and needs)'},
  {id:'rejection',match:/\b(?:hates? me|reject(?:s|ed) me|feel rejected|feel unwanted|left out|no one chooses me|nobody chooses me|do not belong|don.t belong)\b/i,
   title:'Feeling rejected by people whose connection matters',issue:'perceived rejection',cue:'considering whether I am wanted',threat:'being unwanted by people who matter to me',need:'my need for connection and respect',goal:'relationships where connection and respect are mutual',resource:'the connections and choices available to me',support:'support from trustworthy people',loss:'my sense of belonging',limit:'what I can accept in a relationship',choice:'how I participate in relationships',other:'people who appear to be accepted',identity:'unworthy of belonging',avoid:'expressing my needs',over:'trying to secure other people’s acceptance',future:'a future without meaningful connection',belief:'I may interpret rejection as evidence that I am unwanted or unworthy of connection.',repair:'Other people’s feelings do not determine my worth; I can seek mutual connection and maintain protective boundaries.',mechanic:'Perceived rejection → uncertainty about belonging → pressure to win acceptance or withdraw → reduced freedom to express needs.',distortion:'Another person’s possible judgment can become confused with my inherent worth. Their actual behavior and my boundaries still matter.',fetters:'Rejection · belonging · self-worth',region:'Heart / throat (symbolic association with connection and expression)'}
 ];
 // Each tuple is one proposition and its corresponding repair, applied to a
 // subject dictionary. L expresses inner experience; R expresses outward behavior.
 const left=[
 ['uneasy about {issue}','able to notice {issue} without deciding what it means about me'],
 ['unsettled when {cue}','capable of pausing when {cue}'],
 ['uncertain about {resource}','able to examine {resource} with care'],
 ['concerned about {need}','worthy of attending to {need}'],
 ['worried about {threat}','capable of separating a worry from a known outcome'],
 ['doubtful about {goal}','open to taking realistic steps toward {goal}'],
 ['preoccupied with {future}','capable of returning attention to what is known today'],
 ['apprehensive about {loss}','able to acknowledge my fear of losing {loss}'],
 ['hesitant to trust {choice}','capable of learning from the choices I make'],
 ['afraid to acknowledge {limit}','free to recognize {limit} without diminishing myself'],
 ['anxious that {threat} will become inevitable','capable of assessing uncertainty without treating it as a certainty'],
 ['insecure about asking for {support}','worthy of requesting {support} when appropriate'],
 ['fearful that {issue} says something about my worth','valuable regardless of {issue}'],
 ['frightened by imagining {future}','capable of distinguishing imagination from present evidence'],
 ['distrustful of my ability to move toward {goal}','able to develop the skills and support needed for {goal}'],
 ['distressed by imagining the loss of {loss}','capable of recognizing what I can protect and influence'],
 ['troubled by the idea that I must handle {issue} alone','allowed to receive suitable help with {issue}'],
 ['worried that acknowledging {need} makes me weak','worthy of recognizing {need} without self-judgment'],
 ['tense about uncertainty in {choice}','able to make informed choices without perfect certainty'],
 ['overwhelmed by the possibility of {threat}','capable of addressing the next manageable part of {issue}'],
 ['frustrated that {goal} feels difficult to reach','allowed to make gradual progress toward {goal}'],
 ['irritated by the limits of {resource}','able to recognize those limits without attacking myself'],
 ['resentful that {need} requires attention','worthy of giving {need} appropriate attention'],
 ['disheartened by comparing myself with {other}','equal in dignity to {other}'],
 ['impatient with my progress toward {goal}','capable of respecting the pace of sustainable change'],
 ['angry at myself when {choice} does not go as planned','able to learn from a choice without punishing myself'],
 ['bitter about the possibility of {loss}','free to acknowledge the loss I fear while considering present options'],
 ['exasperated by {over}','capable of noticing when effort becomes unsustainable'],
 ['resentful of circumstances that constrain {choice}','able to distinguish external constraints from personal worth'],
 ['desperate to escape the pressure of {issue}','capable of seeking relief without demanding an immediate resolution'],
 ['panicked by the thought of {threat}','able to slow down and identify an appropriate next step'],
 ['terrified that {future} will define me','more than the future I fear'],
 ['petrified by imagining that {support} will be unavailable','capable of exploring different sources of appropriate support'],
 ['overwhelmed by believing I must guarantee {goal}','free to pursue {goal} without demanding certainty'],
 ['paralyzed by the possibility of getting {choice} wrong','capable of making a considered choice and adjusting it'],
 ['trapped in the belief that {issue} determines my future','capable of recognizing options within real constraints'],
 ['helpless when I imagine losing {loss}','able to seek practical ways to protect what matters'],
 ['defeated by believing that I am {identity}','not defined by the belief that I am {identity}'],
 ['consumed by the expectation of {future}','capable of returning to present needs and possibilities'],
 ['powerless in the face of {threat}','capable of identifying what I can influence and where I need help'],
 ['embarrassed by my reaction to {issue}','worthy of compassion for my reaction to {issue}'],
 ['ashamed of needing {support}','dignified when I receive suitable support'],
 ['guilty for choices I regret concerning {issue}','capable of accountability without endless self-punishment'],
 ['disappointed that I have not reached {goal}','allowed to recognize the effort I have already made'],
 ['remorseful about moments I neglected {need}','free to begin attending to {need} now'],
 ['sad about the freedom I fear losing through {issue}','worthy of making room for freedom within my circumstances'],
 ['sorrowful about how {over} may limit my life','capable of choosing a more sustainable response'],
 ['grieving the possibility of losing {loss}','allowed to acknowledge grief and still consider what remains'],
 ['discouraged about finding {goal}','open to possibilities without promising myself an outcome'],
 ['convinced that '+ '{root}', '{repairTail}']
 ];
 const right=[
 ['repeatedly checking {resource}','able to assess {resource} at useful intervals'],
 ['hesitating over {choice}','capable of making a considered decision about {choice}'],
 ['postponing {avoid} out of fear','able to evaluate whether {avoid} is appropriate'],
 ['seeking reassurance about {goal}','capable of gathering reliable information instead of relying only on reassurance'],
 ['rehearsing scenarios involving {threat}','able to prepare for plausible scenarios without rehearsing them endlessly'],
 ['avoiding conversations about {need}','capable of discussing {need} with appropriate people'],
 ['monitoring for signs of {loss}','able to attend to meaningful evidence without constant checking'],
 ['comparing my situation with {other}','capable of evaluating my circumstances on their own terms'],
 ['delaying choices until {issue} feels resolved','able to take manageable action while uncertainty remains'],
 ['treating every choice about {issue} as a threat','capable of evaluating each choice on its actual merits'],
 ['repeatedly revisiting decisions about {choice}','able to set a reasonable time to review those decisions'],
 ['restricting my activities because I anticipate {future}','capable of balancing realistic preparation with present needs'],
 ['avoiding {support} because asking feels difficult','able to request suitable help when I need it'],
 ['trying to prevent every possibility of {threat}','capable of preparing for material risks within my influence'],
 ['overcommitting myself in pursuit of {goal}','able to make commitments within {limit}'],
 ['neglecting {need} while I try to manage {issue}','capable of including {need} in my practical priorities'],
 ['seeking control over circumstances beyond {choice}','able to focus on decisions that are actually mine'],
 ['withdrawing from opportunities because of {issue}','capable of assessing opportunities individually'],
 ['putting off rest while {over}','able to make room for recovery alongside responsibility'],
 ['exhausting my capacity through {over}','capable of setting a sustainable pace'],
 ['reacting impatiently when {issue} changes','able to pause and reassess before responding'],
 ['criticizing myself for expressing {need}','capable of naming {need} respectfully'],
 ['directing frustration at people who cannot resolve {issue}','able to direct my energy toward practical action'],
 ['replaying circumstances I cannot change about {issue}','capable of identifying what remains actionable'],
 ['punishing myself for past decisions about {choice}','able to learn from previous decisions without repeating the punishment'],
 ['making comparisons with {other} instead of setting my priorities','capable of choosing priorities that fit my circumstances'],
 ['trying to force immediate progress toward {goal}','able to develop a realistic sequence of steps'],
 ['taking on more than {limit} because I fear {threat}','capable of respecting {limit} while addressing real needs'],
 ['demanding guarantees before acting on {choice}','able to evaluate risk and proceed when appropriate'],
 ['reacting to {issue} without considering the consequences','capable of pausing to consider consequences before acting'],
 ['frantically searching for a way to prevent {threat}','able to identify the most useful next action'],
 ['making urgent choices about {issue} solely to escape discomfort','capable of distinguishing an urgent need from an urgent feeling'],
 ['sacrificing connection while {over}','able to maintain meaningful connection alongside my responsibilities'],
 ['denying myself enjoyment until I reach {goal}','capable of allowing appropriate enjoyment within {limit}'],
 ['treating setbacks in {issue} as proof of {future}','able to evaluate setbacks without turning them into predictions'],
 ['becoming immobilized when no choice guarantees {goal}','capable of choosing an informed next step without a guarantee'],
 ['holding on to control of {choice} beyond what is useful','able to let go of unnecessary control while maintaining responsibility'],
 ['neglecting recovery while trying to protect {loss}','capable of protecting my well-being alongside what matters'],
 ['withdrawing from possibilities because I believe I am {identity}','able to consider possibilities based on evidence rather than that belief'],
 ['sacrificing the present through {over}','capable of taking responsibility without surrendering the whole present'],
 ['hiding concerns about {issue} because I fear judgment','able to discuss those concerns with trustworthy people'],
 ['pretending I do not need {support}','capable of honestly requesting appropriate support'],
 ['diminishing myself in my actions when I feel {identity}','able to act with self-respect even when I feel inadequate'],
 ['denying myself appropriate care because of guilt about {issue}','capable of making care a deliberate priority'],
 ['measuring my success only by progress toward {goal}','able to assess progress through multiple meaningful measures'],
 ['revisiting regrets about {choice} instead of considering solutions','capable of applying what I learned to present decisions'],
 ['restricting connection and creativity while {over}','able to make room for meaningful activities where practical'],
 ['abandoning desires because {need} feels difficult to address','capable of balancing current needs with realistic future intentions'],
 ['allowing fear of {future} to dictate {choice}','able to make choices informed by present evidence and values'],
 ['acting as though {root}', '{actionTail}']
 ];
 function contextual(story,C){
  const d=domains.find(x=>x.match.test(story));
  if(!d)return null;
  const roots={scarcity:['I cannot sustain myself without guaranteeing enough resources','worthy of support and capable of taking responsible steps toward security','free to manage my resources, seek appropriate support and take practical steps without letting fear govern every choice'],overwhelm:['I must carry everything to be enough','worthy of rest and capable of carrying only what I can responsibly sustain','free to prioritize, set boundaries and receive help while meeting my responsibilities'],rejection:['other people’s acceptance determines my worth and belonging','inherently worthy of respect and capable of seeking mutual connection','free to express my needs, respect protective boundaries and choose relationships that support mutual respect']};
  const [root,repairTail,actionTail]=roots[d.id],context={...d,root,repairTail,actionTail};
  const fill=t=>t.replace(/\{(\w+)\}/g,(_,k)=>{if(typeof context[k]!=='string')throw Error('Missing contextual rule term '+k);return context[k]});
  const L=left.map(([a,b])=>['that I am '+fill(a)+'.','I know that I am '+fill(b)+'.']);
  const R=right.map(([a,b])=>['that I am '+fill(a)+'.','I know that I am '+fill(b)+'.']);
  if(L.length!==50||R.length!==50)throw Error('Contextual rule address mismatch.');
  const sections=[L.map(p=>p[0]),R.map(p=>p[0]),L.map(p=>p[1]),R.map(p=>p[1])].map((statements,i)=>({label:C.LABELS[i],statements}));
  const practice=C.validate({sections});
  // Explicit evidence and hypotheses. Do not assert the interpretation, body symptoms,
  // family behavior or identity conclusion as observed facts.
  const excerpt=story.slice(0,2300);
  const title=d.id==='rejection'&&/\bfamily\b/i.test(story)?'Feeling unwanted by my family':d.title;
  const analysis=Object.assign(Object.fromEntries(C.fields.map(k=>[k,''])),{
   title,coreStory:'“'+excerpt+'”\n\nThis experience may bring '+d.issue+' into focus. The central question is how '+d.threat+' might affect '+d.need+'.\n\n'+d.distortion+' The practice explores the difference between the experience and the conclusion it may suggest about my worth or choices.',
   centralBelief:d.belief,trigger:excerpt,emotion:'',body:'',behavior:'Possible response: '+d.over,origin:'',intention:d.goal,region:d.region,nerves:'Not reported; no nerve location inferred.',fetters:d.fetters,somaticTone:'Not reported.',energeticSignature:'Symbolic theme: '+d.issue,evidence:[excerpt],status:'review'
  });
  // Preserve portable v1 fields; root mechanic/distortion are included in coreStory
  // via existing schema fields rather than silently adding new artifact keys.
  analysis.coreStory+='\n\nRoot mechanic: '+d.mechanic+'\n\nPrimary distortion: '+d.distortion;
  if(analysis.coreStory.length>2500)analysis.coreStory=analysis.coreStory.slice(0,2500);
  C.review(analysis,story);
  return {status:'review',analysis,practice,pattern:d.id};
 }

 function generate(input,C){
  const story=String(input||'').trim();
  if(story.length<4||story.length>6000)throw Error('Enter a story between 4 and 6000 characters.');
  if(E.srcSafe(story)||E.srcSafe(story.normalize('NFKC')))return {status:'support',message:'Pause this practice. If you are in immediate danger or experiencing a medical emergency, seek urgent local help.'};
  const local=contextual(story,C);if(local)return local;
  const pick=E.qrChooseSet(story,null,null),set=pick.set;
  if(pick.score<2)throw Error('What feeling or experience is this bringing up for you? Add a few words and generate again.');
  // A canonical composition seed, NOT an observed anatomical or psychological finding.
  const node=E.NODES.find(n=>n.i<=108&&n.slot>=0&&n.cf===axis[set.id]);
  if(!node)throw Error('No matching release pattern is available.');
  const steps=channels.flatMap(channel=>Array.from({length:50},(_,pass)=>({key:node.i+':'+channel+':0',pass,line:0})));
  const result=E.qrCompose({version:2,requestId:'standalone-local',dose:50,text:story,steps},{mode:'text'});
  if(!result||result.response.lines.length!==200)throw Error('The release rules could not compose a complete practice for this story.');
  const rows=result.response.lines;
  for(const row of rows){
   const p=result.prov[row.key+'|'+row.pass];
   if(!E.qrRuleCheck(row,p,50,'text')||!E.qrSafetyCheck(row,p,{text:story,mode:'text',why:result.mirror.why}).ok)throw Error('The release rules could not validate this practice. Try clarifying the experience.');
  }
  const name=result.mirror.name,opposite=result.mirror.opposite;
  const excerpt=story.slice(0,2300);
  const analysis=Object.assign(Object.fromEntries(C.fields.map(k=>[k,''])),{
   title:name+' → '+opposite,coreStory:excerpt,
   centralBelief:'Possible impression: '+name.toLowerCase()+'. Review whether it fits.',
   evidence:[excerpt],status:'review'
  });
  C.review(analysis,story);
  const practice=C.validate({sections:C.LABELS.map((label,i)=>({label,statements:rows.slice(i*50,(i+1)*50).map(row=>(i<2?'that I am ':'I know that I am ')+row.tail+'.')}))});
  return {status:'review',analysis,practice,pattern:result.mirror.set};
 }
 root.ATUNED_OFFLINE=Object.freeze({generate});
})(module.exports,globalThis);
