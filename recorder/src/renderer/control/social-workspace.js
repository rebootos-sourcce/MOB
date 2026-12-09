'use strict';
(() => {
 const byId=id=>document.getElementById(id);
 const api=(name,input)=>window.api.invoke(name,input);
 const panels={channels:byId('studioChannels'),publish:byId('studioPublish'),inbox:byId('studioInbox'),insights:byId('studioInsights')};
 let view='publish',offset=0,request=0;
 const list=byId('studioInboxList'),status=byId('studioInboxStatus'),more=byId('studioInboxMore');
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 function btn(text,onClick){const n=el('button',text);n.type='button';n.addEventListener('click',onClick);return n;}
 async function channels(){
  const target=byId('studioAccountList');target.replaceChildren();
  try{
   const [rows,pilot,capabilities]=await Promise.all([api('social:accounts'),api('social:readPilotStatus'),api('social:channelCapabilities')]);
   if(pilot.enabled){
    const field=el('input');field.placeholder='UC… channel ID';field.maxLength=24;field.setAttribute('aria-label','YouTube channel ID');
    const info=el('p','Read-only pilot. Google consent required; nothing is published.','hint');
    const connect=btn('Connect YouTube read-only',async()=>{connect.disabled=true;try{await api('social:connectYouTubeRead',{accountId:field.value.trim()});await channels();}catch(_){info.textContent='Connection failed or was declined. Check channel ID and pilot configuration.';}finally{connect.disabled=false;}});
    target.append(info,field,connect);
   }
   for(const channel of capabilities){
    const name=channel.platform,matches=rows.filter(a=>a.platform===name);
    const card=el('article',undefined,'studio-comment');
    card.append(el('h3',channel.label),el('p',channel.accountType+' · '+(name==='youtube'&&pilot.enabled?'Read-only pilot configured':'Manual handoff'), 'hint'));
    for(const requirement of channel.requirements)card.append(el('p',requirement,'hint'));
    card.append(btn('Open '+channel.label+' manually',async()=>{try{await api('social:openManualChannel',{platform:name});}catch(_){card.append(el('p','Unable to open provider website.','hint'));}}));
    card.append(el('p','No media or reply is sent by this button. Export locally, then review and post in the provider website.','hint'));
    target.append(card);
    if(!matches.length)target.append(el('p',name+' — Not connected','hint'));
    else for(const a of matches){
      target.append(el('p',name+' · '+(a.label||a.accountId)+' — '+a.status+' · Reply: '+a.reply));
      if(pilot.enabled&&name==='youtube'&&a.status==='connected'){
        const video=el('input');video.placeholder='11-character video ID';video.maxLength=11;video.setAttribute('aria-label','Owned YouTube video ID');
        const result=el('p','','hint');result.setAttribute('role','status');
        const sync=btn('Sync owned video comments',async()=>{sync.disabled=true;try{const r=await api('social:syncYouTubeVideo',{accountId:a.accountId,videoId:video.value.trim()});result.textContent='Added '+r.inserted+', updated '+r.updated+(r.complete?' · complete':' · partial: '+r.reason);}catch(_){result.textContent='Sync failed; check ownership, consent, quota or connection.';}finally{sync.disabled=false;}});
        const disconnect=btn('Disconnect and revoke',async()=>{disconnect.disabled=true;try{await api('social:disconnectYouTubeRead',{accountId:a.accountId});await channels();}catch(_){result.textContent='Revocation not confirmed. Retry or use Google Account permissions.';}finally{disconnect.disabled=false;}});
        target.append(video,sync,disconnect,result);
      }
    }
   }
  }catch(_){target.append(el('p','Unable to load local accounts.','hint'));}
 }
 async function drafts(){
  const target=byId('studioDraftList');target.replaceChildren();
  try{
   const rows=await api('social:drafts');
   if(!rows.length)target.append(el('p','No saved drafts.','hint'));
   for(const row of rows){const item=el('article',undefined,'studio-comment');item.append(el('div',row.platform+' · Draft v'+row.version,'hint'),el('p',row.body));target.append(item);}
  }catch(_){target.append(el('p','Unable to load drafts.','hint'));}
 }
 function comment(row,accounts){
  const item=el('article',undefined,'studio-comment');
  item.append(el('div',row.platform+' · '+(row.accountLabel||row.accountId)+' · '+(row.postTitle||row.postId),'hint'),el('p',row.body),el('div',(row.parentId?'Thread reply · ':'Comment · ')+row.readState+(row.syncComplete===0?' · Partial sync':''),'hint'));
  const actions=el('div',undefined,'row');
  for(const state of ['read','unread','archived']){
   if(state===row.readState)continue;
   actions.append(btn(state==='archived'?'Archive':state==='read'?'Mark read':'Mark unread',async()=>{
    try{await api('social:mark',{platform:row.platform,accountId:row.accountId,postId:row.postId,commentId:row.commentId,state});await refresh();}catch(_){status.textContent='Could not update comment state.';}
   }));
  }
  const account=accounts.find(a=>a.platform===row.platform&&a.accountId===row.accountId);
  if(account?.reply==='supported'&&!(row.platform==='youtube'&&row.parentId)){
   const input=el('textarea',undefined,'studio-reply-draft');input.maxLength=10000;input.setAttribute('aria-label','Reply draft');input.placeholder='Write a reply draft';input.hidden=true;
   actions.append(btn('Draft reply',()=>{input.hidden=false;save.hidden=false;input.focus();}));
   const save=btn('Save draft (not sent)',async()=>{
    save.disabled=true;
    try{await api('social:saveDraft',{platform:row.platform,accountId:row.accountId,postId:row.postId,commentId:row.commentId,text:input.value});input.value='';input.hidden=true;save.hidden=true;status.textContent='Draft saved locally. Nothing was posted.';await drafts();}catch(_){status.textContent='Could not save reply draft.';}finally{save.disabled=false;}
   });save.hidden=true;item.append(actions,input,save);
  }else item.append(actions);
  return item;
 }
 async function refresh(reset=true){
  if(reset)offset=0;
  const id=++request;
  status.textContent='Loading local inbox…';more.hidden=true;
  try{
   const [rows,accounts]=await Promise.all([api('social:inbox',{platform:byId('studioInboxPlatform').value||null,state:byId('studioInboxState').value||null,search:byId('studioInboxSearch').value,limit:100,offset}),api('social:accounts')]);
   if(id!==request)return;
   list.replaceChildren();
   for(const row of rows)list.append(comment(row,accounts));
   status.textContent=rows.length?('Showing '+(offset+1)+'–'+(offset+rows.length)+' locally stored comments.'):('No stored comments in this view. Use Channels to sync when the read-only pilot is configured.');
   more.hidden=rows.length<100;
   await drafts();
  }catch(_){if(id===request){list.replaceChildren();status.textContent='Unable to load local inbox.';}}
 }
 async function insights(){
  const status=byId('studioInsightsStatus'),target=byId('studioInsightsList'),button=byId('studioAnalyzeFeedback');
  button.disabled=true;status.textContent='Analyzing stored comments…';target.replaceChildren();
  try{
   const report=await api('social:insights');
   status.textContent='Analyzed '+report.sampled+' of '+report.total+' stored comments'+(report.truncated?' (latest 500 only).':'.');
   for(const group of report.groups){
    const section=el('article',undefined,'studio-comment');section.append(el('h3',group.label+' · '+group.count),el('p',group.suggestion,'hint'));
    for(const example of group.examples){section.append(el('p',example.excerpt),el('div',example.platform+' · post '+example.postId+' · comment '+example.commentId,'hint'));}
    target.append(section);
   }
   const terms=el('article',undefined,'studio-comment');terms.append(el('h3','Recurring terms'));
   terms.append(el('p',report.terms.length?report.terms.map(t=>t.term+' ('+t.count+')').join(' · '):'No recurring terms found.','hint'));target.append(terms);
  }catch(_){status.textContent='Unable to analyze local feedback.';}
  finally{button.disabled=false;}
 }
 byId('studioAnalyzeFeedback').addEventListener('click',insights);
 async function select(next){
  view=next;
  for(const [name,panel] of Object.entries(panels))panel.hidden=name!==view;
  for(const button of document.querySelectorAll('[data-studio-view]'))button.setAttribute('aria-pressed',String(button.dataset.studioView===view));
  if(view==='channels')await channels();if(view==='inbox')await refresh();
 }
 for(const button of document.querySelectorAll('[data-studio-view]'))button.addEventListener('click',()=>select(button.dataset.studioView));
 byId('studioInboxRefresh').addEventListener('click',()=>refresh());
 for(const name of ['studioInboxPlatform','studioInboxState','studioInboxSearch'])byId(name).addEventListener('change',()=>refresh());
 more.addEventListener('click',()=>{offset+=100;refresh(false);});
})();
