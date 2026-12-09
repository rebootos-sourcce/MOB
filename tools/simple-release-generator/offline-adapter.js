/* Standalone bridge to the existing ATÜNED 3C Quick Release engine.
   No model, provider, network, profile mutation or automatic saving. */
(function(E,root){
 'use strict';
 // Narrow lexical extension to the existing rejection cue bank, not a new generator.
 E.QR_CUE.rejection=[...new Set([...E.QR_CUE.rejection,'hates me','hate me','rejects me','rejected me','feel rejected','feel unwanted'])];
 const axis={fear:'Fear',apathy:'Apathy',shame:'Shame',grief:'Sad',anger:'Anger',rejection:'Shame',unworthiness:'Shame'};
 const channels=['Llimit','Rlimit','Ltruth','Rtruth'];
 function generate(input,C){
  const story=String(input||'').trim();
  if(story.length<4||story.length>6000)throw Error('Enter a story between 4 and 6000 characters.');
  if(E.srcSafe(story)||E.srcSafe(story.normalize('NFKC')))return {status:'support',message:'Pause this practice. If you are in immediate danger or experiencing a medical emergency, seek urgent local help.'};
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
