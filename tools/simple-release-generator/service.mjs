// Standalone demo service with an injected provider.
export function createReleaseService(C,provider,{makeId=()=>globalThis.crypto.randomUUID(),now=()=>Date.now(),ttlMs=20*60*1000,maxReviews=64}={}){
 if(typeof provider!=='function')throw Error('Provider is required');
 let busy=false;
 const reviews=new Map();
 function prune(){for(const [id,v] of reviews)if(v.expires<=now())reviews.delete(id);while(reviews.size>=maxReviews)reviews.delete(reviews.keys().next().value)}
 const error=(status,message)=>({status,body:{error:message}});
 return async function handle(path,data){
  if(!['/api/analyze','/api/generate'].includes(path))return error(404,'Not found.');
  if(!data||typeof data.story!=='string'||data.story.trim().length<4||data.story.length>6000)return error(400,'Enter a story of 4 to 6000 characters.');
  let analysis;
  if(path==='/api/generate'){
   try{analysis=C.review(data.analysis,data.story)}catch{return error(422,'Review the impression before continuing.')}
   if(data.confirmed!==true||analysis.status!=='review')return error(422,'Confirm a suitable impression before generating.');
   const receipt=reviews.get(analysis.reviewId);
   if(!receipt||receipt.expires<=now()||receipt.story!==data.story||receipt.analysis.status!=='review')return error(409,'Discover this story again before generating.');
   // Only the three displayed review fields may be edited. Retain the original evidence and safety classification.
   for(const k of C.fields)if(!['title','coreStory','centralBelief'].includes(k)&&analysis[k]!==receipt.analysis[k])return error(422,'The review details changed. Discover again.');
   if(JSON.stringify(analysis.evidence)!==JSON.stringify(receipt.analysis.evidence))return error(422,'The original evidence changed. Discover again.');
  }
  if(busy)return error(429,'One generation at a time.');
  busy=true;
  try{
   if(path==='/api/analyze'){
    const a=await provider(C.analysisPrompt,{story:data.story},C.schema,'impression');
    const checked=C.review(a,data.story);prune();
    const reviewId=makeId();reviews.set(reviewId,{story:data.story,analysis:checked,expires:now()+ttlMs});
    return {status:200,body:{...checked,reviewId}};
   }
   const approved=Object.fromEntries([...C.fields,'evidence','status'].map(k=>[k,analysis[k]]));
   const p=await provider(C.generationPrompt,{story:data.story,analysis:approved},C.practiceSchema,'practice');
   return {status:200,body:C.validate(p)};
  }catch{return error(422,'The result could not be verified. Review the input or try again.')}
  finally{busy=false}
 };
}
