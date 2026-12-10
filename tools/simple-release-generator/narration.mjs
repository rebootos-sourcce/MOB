// Optional narration preparation. No audio, API request, storage, or autoplay.
export const NARRATION_VOICE = 'Marin';
export function createNarrationPlan(C,artifact,{consent=false,channel=0,from=1,to=10}={}){
 if(consent!==true)throw Error('Explicit consent is required before preparing narration.');
 if(!C||typeof C.portableArtifact!=='function'||typeof C.phaseAt!=='function')throw Error('Release contract required.');
 const a=C.portableArtifact(artifact);
 if(!Number.isInteger(channel)||channel<0||channel>3||!Number.isInteger(from)||!Number.isInteger(to)||from<1||to>50||to<from||to-from+1>10)throw Error('Choose one channel and up to ten statements between 1 and 50.');
 const section=a.sections[channel],releasing=channel<2;
 const lines=section.statements.slice(from-1,to).map((line,i)=>({
  statement:from+i,
  phase:releasing?C.phaseAt(from+i).release:C.phaseAt(from+i).reframe,
  text:releasing?a.releasePrompt+' '+line:line
 }));
 return {schema:'atuned.narration-plan',version:1,voice:NARRATION_VOICE,status:'mock-only',autoplay:false,
  requiresAuthenticatedProvider:true,channel,from,to,lines};
}

// Full audiobook manifest: local planning only; no provider or playback side effects.
export function createAudiobookPlan(C,artifact,{consent=false}={}){
 if(consent!==true)throw Error('Explicit consent is required before preparing narration.');
 if(!C||typeof C.portableArtifact!=='function'||typeof C.phaseAt!=='function')throw Error('Release contract required.');
 const a=C.portableArtifact(artifact);
 const subject=a.centralLimitingBelief;
 const chapters=a.sections.map((section,channel)=>({
  channel,label:section.label,lines:section.statements.map((line,i)=>({
   statement:i+1,phase:channel<2?C.phaseAt(i+1).release:C.phaseAt(i+1).reframe,
   text:channel<2?a.releasePrompt+' '+line:line
  }))
 }));
 return {schema:'atuned.audiobook-plan',version:1,voice:NARRATION_VOICE,status:'mock-only',
  subject,title:a.title,autoplay:false,requiresAuthenticatedProvider:true,chapters};
}
