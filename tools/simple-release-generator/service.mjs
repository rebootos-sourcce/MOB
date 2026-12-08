// Standalone demo service with an injected provider.
export function createReleaseService(C,provider){
 if(typeof provider!=='function')throw Error('Provider is required');
 let busy=false;
 const error=(status,message)=>({status,body:{error:message}});
 return async function handle(path,data){
  if(!['/api/analyze','/api/generate'].includes(path))return error(404,'Not found.');
  if(!data||typeof data.story!=='string'||data.story.trim().length<4||data.story.length>6000)return error(400,'Enter a story of 4 to 6000 characters.');
  let analysis;
  if(path==='/api/generate'){
   try{analysis=C.review(data.analysis,data.story)}catch{return error(422,'Review the impression before continuing.')}
   if(data.confirmed!==true||analysis.status!=='review')return error(422,'Confirm a suitable impression before generating.');
  }
  if(busy)return error(429,'One generation at a time.');
  busy=true;
  try{
   if(path==='/api/analyze'){
    const a=await provider(C.analysisPrompt,{story:data.story},C.schema,'impression');
    return {status:200,body:C.review(a,data.story)};
   }
   const p=await provider(C.generationPrompt,{story:data.story,analysis},C.practiceSchema,'practice');
   return {status:200,body:C.validate(p)};
  }catch{return error(422,'The result could not be verified. Review the input or try again.')}
  finally{busy=false}
 };
}
