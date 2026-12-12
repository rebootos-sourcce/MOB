// Standalone demo service with an injected provider.
export function createReleaseService(C,provider,{makeId=()=>globalThis.crypto.randomUUID(),now=()=>Date.now(),ttlMs=20*60*1000,maxReviews=64,maxCallsPerWindow=Infinity,callWindowMs=60*60*1000}={}){
 if(typeof provider!=='function')throw Error('Provider is required');
 if(!(maxCallsPerWindow===Infinity||Number.isSafeInteger(maxCallsPerWindow)&&maxCallsPerWindow>0)||!Number.isFinite(callWindowMs)||callWindowMs<1000)throw Error('Invalid local provider request budget.');
 let busy=false;
 const providerStarts=[];
 function mayCallProvider(){
  const cutoff=now()-callWindowMs;
  while(providerStarts.length&&providerStarts[0]<=cutoff)providerStarts.shift();
  return providerStarts.length<maxCallsPerWindow;
 }
 function countProviderCall(){providerStarts.push(now())}

 const reviews=new Map();
 function prune(){for(const [id,v] of reviews)if(v.expires<=now())reviews.delete(id);while(reviews.size>=maxReviews)reviews.delete(reviews.keys().next().value)}
 const error=(status,message)=>({status,body:{error:message}});
 return async function handle(path,data,{signal}={}){
  if(signal?.aborted)return error(499,'Request canceled.');
  if(!['/api/analyze','/api/generate','/api/repair','/api/generate-draft'].includes(path))return error(404,'Not found.');
  if(!data||typeof data.story!=='string'||data.story.trim().length<4||data.story.length>6000)return error(400,'Enter a story of 4 to 6000 characters.');
  let analysis,receipt;
  if(path!=='/api/analyze'&&path!=='/api/generate-draft'){
   try{analysis=C.review(data.analysis,data.story)}catch{return error(422,'Review the impression before continuing.')}
   if(data.confirmed!==true||analysis.status!=='review')return error(422,'Confirm a suitable impression before generating.');
   receipt=reviews.get(analysis.reviewId);
   if(!receipt||receipt.expires<=now()||receipt.story!==data.story||receipt.analysis.status!=='review')return error(409,'Discover this story again before generating.');
   // Only the three displayed review fields may be edited. Retain the original evidence and safety classification.
   for(const k of C.fields)if(!['title','coreStory','centralBelief'].includes(k)&&analysis[k]!==receipt.analysis[k])return error(422,'The review details changed. Discover again.');
   if(JSON.stringify(analysis.evidence)!==JSON.stringify(receipt.analysis.evidence))return error(422,'The original evidence changed. Discover again.');
   if(path==='/api/generate'&&receipt.generated===true)return error(409,'This review already generated a practice. Discover this story again to create another.');
  }
  let pair;
  if(path==='/api/repair'){
   try{pair=C.pairAt(data.practice,data.side,data.index)}catch{return error(422,'Invalid practice or pair address.')}
   if(data.requestRepair!==true)return error(422,'Request a suggestion explicitly.');
  }
  if(signal?.aborted)return error(499,'Request canceled.');
  if(busy)return error(429,'One generation at a time.');
  if(!mayCallProvider())return error(429,'Local AI request budget reached. Try again later.');
  countProviderCall(); // Count attempts before the provider call, including failures and canceled work.
  busy=true;
  try{
   if(path==='/api/generate-draft'){
    const a=await provider(C.analysisPrompt,{story:data.story},C.schema,'impression',{signal});
    if(signal?.aborted)return error(499,'Request canceled.');
    const checked=C.review(a,data.story);
    if(checked.status==='support')return {status:200,body:{status:'support',analysis:checked}};
    // Count the second billable provider attempt independently; never exceed the budget.
    if(!mayCallProvider())return error(429,'Local AI request budget reached before practice generation.');
    countProviderCall();
    const draftAnalysis=Object.fromEntries([...C.fields,'evidence','status'].map(k=>[k,checked[k]]));
    const generated=await provider(C.generationPrompt,{story:data.story,analysis:draftAnalysis},C.practiceSchema,'practice',{signal});
    if(signal?.aborted)return error(499,'Request canceled.');
    const verified=C.validate(generated);
    return {status:200,body:{status:'review',analysis:checked,practice:verified,reviewStatus:'unconfirmed-draft'}};
   }
   if(path==='/api/analyze'){
    const a=await provider(C.analysisPrompt,{story:data.story},C.schema,'impression',{signal});
    if(signal?.aborted)return error(499,'Request canceled.');
    const checked=C.review(a,data.story);
    // Support-only responses cannot generate a practice: do not retain the story
    // in the review receipt map or mint an unnecessary receipt identifier.
    if(checked.status==='support')return {status:200,body:checked};
    prune();
    const reviewId=makeId();reviews.set(reviewId,{story:data.story,analysis:checked,expires:now()+ttlMs,generated:false});
    return {status:200,body:{...checked,reviewId}};
   }
   const approved=Object.fromEntries([...C.fields,'evidence','status'].map(k=>[k,analysis[k]]));
   if(path==='/api/repair'){
    const schema={type:'object',additionalProperties:false,required:['release','reframe'],properties:{release:{type:'string'},reframe:{type:'string'}}};
    const suggestion=await provider(C.generationPrompt+' For this repair return ONLY one release and one corresponding reframe at the supplied address. Keep the phase and channel; avoid repeating neighboring meanings. The user must review the suggestion.',{story:data.story,analysis:approved,pair,neighbors:[pair.index-1,pair.index+1].filter(i=>i>=0&&i<50).map(i=>C.pairAt(data.practice,pair.side,i))},schema,'repair',{signal});
    if(signal?.aborted)return error(499,'Request canceled.');
    C.replacePair(data.practice,pair.side,pair.index,suggestion.release,suggestion.reframe);
    return {status:200,body:{release:suggestion.release,reframe:suggestion.reframe,side:pair.side,index:pair.index}};
   }
   const p=await provider(C.generationPrompt,{story:data.story,analysis:approved},C.practiceSchema,'practice',{signal});
   if(signal?.aborted)return error(499,'Request canceled.');
   const verified=C.validate(p);
   if(signal?.aborted)return error(499,'Request canceled.');
   receipt.generated=true;
   return {status:200,body:verified};
  }catch{return signal?.aborted?error(499,'Request canceled.'):error(422,'The result could not be verified. Review the input or try again.')}
  finally{busy=false}
 };
}
