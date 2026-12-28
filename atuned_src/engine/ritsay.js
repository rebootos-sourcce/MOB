/* ============================================================
   THE RITUALS, ASKED FOR, THE HALF WITH NO SCREEN, 25 December. His words:
   "I should be able to ask CQ what my rituals are for the day, for the
   morning, and to provide the audiobooks for the rituals." And: "when I say
   like CQ, run today's session or run today's ritual, it should pop up with
   what the information is of that session for the day. And the time and how
   long it's going to take."

   There are no recorded ritual audiobooks. "Audiobook" here is the studio
   voice reading each practice's own instructions, one after another.

   Before this, "what is my ritual today" named ONE step of ONE plan, and
   "this morning" matched nothing and was filed as a line of the story.
   ui/ritsay.js has the list, the card and the voice. Host free.
   ============================================================ */
var RITSAY_PART='(morning|evening|night|nightly)';
var RITSAY_WHEN='(?:\\s+(?:for\\s+)?(?:today|the day|this morning|the morning|morning|tonight|this evening|the evening|please|now))*';
/* the plural, or one ritual named with a part of the day. "What is my ritual
   today" is left to the ask that already answered it (HUB_RITUAL) */
var HUB_RITLIST=[
 new RegExp('^(?:what are|what is|which are|tell me|tell me about|talk about|talk to me about|read me|list|give me)\\s+(?:all )?(?:my |the |today\'s )?(?:'+RITSAY_PART+' |daily )?(?:rituals|practices)'+RITSAY_WHEN+'$'),
 new RegExp('^(?:what are|what is|which are|tell me|read me|list|give me)\\s+(?:my |the )'+RITSAY_PART+' (?:ritual|practice)'+RITSAY_WHEN+'$'),
 new RegExp('^(?:what is|which is)\\s+(?:my )?(?:ritual|practice)\\s+(?:for )?(?:this morning|the morning|tonight|this evening)$')];
var HUB_RITPLAY=[
 new RegExp('^(?:play|read)(?: me)?\\s+(?:all )?(?:of )?(?:my |the |today\'s )?(?:'+RITSAY_PART+' )?(?:rituals?|practices?)'+RITSAY_WHEN+'(?:\\s+(?:aloud|out loud|to me))?$'),
 new RegExp('^(?:play|read|give me|get me|provide|provide me with)(?: me)?\\s+(?:the |my )?(?:audiobooks?|audio books?|audio)\\s+(?:for|of|to)\\s+(?:all )?(?:my |the |today\'s )?(?:'+RITSAY_PART+' )?(?:rituals?|practices?)'+RITSAY_WHEN+'$')];
/* "Run" is the word for doing it with CQ. "Start my ritual" stays what the
   ritual symbol has always said (HUB_TAP, ui/hub.js): read it, offer the page */
var HUB_RITRUN=[
 new RegExp('^run(?: me)?(?: through)?\\s+(?:my |the |today\'s |this )?(?:'+RITSAY_PART+' )?(?:ritual|session)'+RITSAY_WHEN+'$'),
 new RegExp('^(?:start|begin|do)(?: me)?\\s+(?:(?:my |the |today\'s )?(?:'+RITSAY_PART+' )?session|today\'s ritual|my '+RITSAY_PART+' ritual)'+RITSAY_WHEN+'$')];
/* said only after CQ has just listed them */
var HUB_RITIT=/^(?:play|read)(?: me)? (?:it|them|that|those|these)(?: (?:to me|aloud|out loud|now|please))*$/;
/* read only while a ritual is being read or run */
var HUB_RITCTL=[
 ['stop',/^(?:stop|stop it|stop playing|stop reading|stop the ritual|stop the session|end the session|end the ritual|enough|that is enough|cancel)(?: (?:now|please|there))?$/],
 ['pause',/^(?:pause|pause it|hold on|wait|one moment|give me a minute)(?: (?:now|please))?$/],
 ['resume',/^(?:resume|continue|carry on|go on|keep going|play|unpause)(?: (?:it|now|please))*$/],
 ['skip',/^(?:skip|skip it|skip this|skip this one|skip that|next|next one|move on)(?: (?:now|please|step))*$/]];
/* which part of the day a sentence names, '' for the whole day */
function ritsayAsked(t){
 return /\bmorning\b/.test(t)&&!/\bfor the day\b/.test(t)?'morning':/\b(?:tonight|evening|night|nightly)\b/.test(t)?'evening':'';}
/* which part of the day a ritual is kept at: its clock time, else its own
   "when" words, else none, and none is never guessed */
function ritsayPart(at,when){
 if(at){var h=parseInt(at,10); return h<12?'morning':h<17?'afternoon':'evening';}
 var w=String(when||'').toLowerCase();
 return /morning|wak|breakfast|sunrise|get up/.test(w)?'morning':/night|evening|bed|sleep|dinner|sunset/.test(w)?'evening':'';}
function ritsayClock(at){return at?String(at).replace(/^0/,''):'';}
function ritsayName(x){return x.nm+(x.at?' at '+ritsayClock(x.at):'')+(x.done?', done':'');}
function ritsayList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
/* the items for a part: that part's, then the ones with no time set */
function ritsayPick(items,part){
 if(!part)return items.slice();
 return items.filter(function(x){return x.part===part;}).concat(items.filter(function(x){return !x.part;}));}
/* the answer, spoken and written */
function ritsayLine(items,part){
 var head=part==='morning'?'This morning':part==='evening'?'Tonight':'Today';
 if(!part)return head+': '+ritsayList(items.map(ritsayName))+'.';
 var own=items.filter(function(x){return x.part===part;}), free=items.filter(function(x){return !x.part;});
 var say=own.length?head+': '+ritsayList(own.map(ritsayName))+'.'
  :'Nothing is set for '+(part==='morning'?'this morning':'tonight')+'.';
 return say+(free.length?' No time set: '+ritsayList(free.map(ritsayName))+'.':'');}
/* one line a sentence, so a pause or a stop lands between sentences */
function ritsaySentences(t){
 return (String(t||'').match(/[^.!?]+(?:[.!?]+|$)/g)||[]).map(function(s){return s.trim();}).filter(Boolean);}
function ritsayFits(list,t){return list.some(function(r){return r.test(t);});}
cqPlug({id:'ritual',asks:[
 {name:'ritctl',kind:'read',words:function(t,raw,ctx){
  if(!ctx.ritOn)return null;
  for(var i=0;i<HUB_RITCTL.length;i++)if(HUB_RITCTL[i][1].test(t))return {arg:HUB_RITCTL[i][0]};
  return null;}},
 {name:'ritplay',kind:'read',words:function(t,raw,ctx){
  if(ctx.ritSaid&&HUB_RITIT.test(t))return {arg:'it'};
  return ritsayFits(HUB_RITPLAY,t)?{arg:ritsayAsked(t)}:null;}},
 {name:'ritlist',kind:'read',words:function(t){return ritsayFits(HUB_RITLIST,t)?{arg:ritsayAsked(t)}:null;}},
 {name:'ritual',kind:'read',words:HUB_RITRUN}]});
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 HUB_RITRUN:HUB_RITRUN, HUB_RITLIST:HUB_RITLIST, ritsayAsked:ritsayAsked, ritsayPart:ritsayPart, ritsayLine:ritsayLine, ritsayPick:ritsayPick, ritsaySentences:ritsaySentences});
