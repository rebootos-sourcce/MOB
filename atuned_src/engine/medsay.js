/* ============================================================
   ASKING SeaQ FOR A SOUND, 27 December. His words: "I should be able to ask
   CQ for a list of my sound libraries. Or to play a sound library."

   EVERY PATTERN IS THE WHOLE UTTERANCE, anchored at both ends. A person
   telling a story says rain, sleep, wind and "I stopped" all the time, and
   none of it may start or end a sound. ui/meditation.js resolves the name
   against what there is to play. No browser.
   ============================================================ */
var MEDSAY_LIST=/^(?:(?:what (?:sounds|audio journeys|journeys) (?:do i have|have i got|are there))|(?:(?:list|show|tell)(?: me)? (?:my |the )?(?:sounds|sound library|sound libraries|audio journeys))|what can you play(?: (?:for|to) me)?|my (?:sounds|audio journeys|sound library|sound libraries))(?: please)?$/;
var MEDSAY_GROUP=/^(?:(?:play|list|show me|tell me|the) )?(your day|your life|attention training|nature sounds|nature|saved|compass adventures|adventures)(?: please)?$/;
var MEDSAY_PLAY=/^(?:(?:please|can you|could you|will you) )*(?:play|put on)(?: me)? (.+?)(?: for (five|ten|fifteen|twenty|5|10|15|20) (?:minutes?|min))?(?: please)?$/;
/* words that make "play ..." somebody else's ask, or no ask at all */
var MEDSAY_NOT=/\b(?:ritual|rituals|release|game|games|quest|affirmation|affirmations|story|it|that|this|them|tour|voice|back)\b/;
var MEDSAY_MIN={five:5, ten:10, fifteen:15, twenty:20};
/* A SLEEPSCAPE OR A JOURNEY BY ITS PLAIN NAME, 28 December: "I want to play a
   sleepscape". sleep is the Sleep journey; any means she asks which one */
var MEDSAY_GEN=/^(?:(?:please|can you|could you|will you) )*(?:(?:play|put on|start|begin|give me|listen to|i want|i would like|want)(?: me)? )?(?:a |an |some |the )?(?:(five|ten|fifteen|twenty|5|10|15|20) (?:minute|min) )?(sleepscape|sleep scape|sleep sounds?|sleep meditation|sleep journey|meditation|guided meditation|meditative journeys?|journey)(?: for (five|ten|fifteen|twenty|5|10|15|20) (?:minutes?|min))?(?: please)?$/;
function medsayPlay(t){
 var g=MEDSAY_GEN.exec(t);
 if(g){var n=g[1]||g[3]; return {name:/^sleep/.test(g[2])?'sleepscape':'any', min:n?(MEDSAY_MIN[n]||+n):0};}
 var m=MEDSAY_PLAY.exec(t); if(!m)return null;
 var nm=m[1].replace(/^(?:some|the|a|an) /,'').replace(/ (?:sound|sounds|journey|audio journey|adventure)$/,'');
 /* "I want to play with my kids" reaches here as "play with my kids" */
 if(!nm||/^(?:with|in|on|at|to|for|outside|around)\b/.test(nm)||MEDSAY_NOT.test(nm)||nm.split(' ').length>4)return null;
 return {name:nm, min:m[2]?(MEDSAY_MIN[m[2]]||+m[2]):0};}
/* what may be said over a sound that is playing */
function medsayCtl(t){
 var m=/^(?:(?:please|ok|okay|seaq|cq) )*(louder|turn it up|softer|quieter|turn it down|pause|resume|keep going|stop)(?: (?:it|the sound|the music|the journey|playing))?(?: please)?$/.exec(t);
 if(!m)return '';
 return {'turn it up':'louder', quieter:'softer', 'turn it down':'softer', 'keep going':'resume'}[m[1]]||m[1];}
/* TELL SeaQ WHAT YOU WANT TO HEAR, 27 December. Three questions at most, one
   at a time, and none for a thing already said. Every way in is the whole
   utterance, and what is left after the subject, the minutes and the sound
   are taken out has to be almost nothing: "something for sure happened at
   work today" is a story and starts nothing. No model: plain words only */
var MEDTELL_IN=[
 /^(?:tell (?:you|seaq) what i want to hear|i want to tell (?:you|seaq) what i want to hear|i want to hear something|i want something to listen to|give me something to listen to|make me something to listen to)$/,
 /^(?:(?:please|can you|could you|will you|seaq|ok) )*(?:make|build|create|play|pick|give) me (?:a|an|some|something)\b(.*)$/,
 /^(?:i (?:want|need|would like) )?something (?:for|to help(?: me)?(?: with)?|to listen to)\b(.*)$/];
var MEDTELL_FILL=/\b(?:(?:five|ten|fifteen|twenty|5|10|15|20) ?(?:minutes?|mins?)|rain|water|wind|night|crickets|birds|owls?|with|for|to|help|me|my|a|an|the|some|and|of|please|sound|sounds|journey|audio|something|listen|sleep|sleeping|calm|calming|relax|work|focus|money|love|confidence|purpose|habits|grief|anxiety|anxious|nerves|stress|interview|speaking up|heavy|restless|stuck|ready)\b/g;
function medtellStart(t){
 for(var i=0;i<MEDTELL_IN.length;i++){
  var m=MEDTELL_IN[i].exec(t); if(!m)continue;
  var rest=String(m[1]||'').trim();
  if(rest&&rest.replace(MEDTELL_FILL,' ').split(' ').filter(Boolean).length>2)return null;
  var got=medHear(rest); got.layer=medtellLayer(rest);
  /* "give me a second" asks for no sound: a making phrase has to name one */
  if(i===1&&!got.id&&!got.len&&!got.layer&&!/something to (?:listen|hear)|(?:journey|sound)\b/.test(t))return null;
  return got;}
 return null;}
function medtellLayer(s){
 var m=/\b(rain|water|wind|night|crickets|birds|owls?)\b/.exec(s); if(!m)return '';
 return {night:'insect',crickets:'insect',birds:'bird',owls:'owl'}[m[1]]||m[1];}
/* what is still to be asked. Someone who named what it is for and how long
   has said enough: where they are comes from the journey */
function medtellNext(a,whole){
 if(!a.id)return 'id';
 if(!a.at&&!(whole&&a.len))return 'at';
 return a.len?'':'len';}
var MEDTELL_Q={id:'What is it for?', at:'Where are you with it: heavy, restless, stuck or ready?', len:'How long: five, ten, fifteen or twenty minutes?'};
/* an answer to the one question that is waiting, or null when the words are
   about something else, which ends the asking */
function medtellAnswer(t,need){
 if(/^(?:never mind|nevermind|cancel|stop|no thanks|not now|forget it)$/.test(t))return {cancel:true};
 if(t.split(' ').length>8)return null;
 var got=medHear(t), out={};
 if(need==='len'){
  var m=/^(?:(?:about|make it|say) )?(five|ten|fifteen|twenty|5|10|15|20)(?: (?:minutes?|mins?))?(?: please)?$/.exec(t);
  if(m)out.len=+m[1]||{five:5,ten:10,fifteen:15,twenty:20}[m[1]];
  else if(got.len)out.len=got.len; else return null;}
 else if(need==='at'){if(got.at)out.at=got.at; else return null;}
 else{
  if(got.id)out.id=got.id;
  else if(/^(?:anything|you choose|you pick|i do not know|i don't know|not sure|whatever)$/.test(t))out.id='calm';
  else return null;}
 if(got.len&&!out.len)out.len=got.len;
 var l=medtellLayer(t); if(l)out.layer=l;
 return out;}
cqPlug({id:'medsound',asks:[
 /* these two are answers to her own questions, so hubintent.js decides when
    they are meant and no words of their own find them */
 {name:'medans',kind:'read',words:function(){return null;}},
 {name:'medkeep',kind:'read',words:function(){return null;}},
 {name:'medtell',kind:'read',words:function(t){var g=medtellStart(t); return g?{arg:JSON.stringify(g)}:null;}},
 {name:'medctl',kind:'read',words:function(t,raw,ctx){var c=ctx.medOn&&medsayCtl(t); return c?{arg:c}:null;}},
 {name:'medlist',kind:'read',words:function(t){return MEDSAY_LIST.test(t)?{arg:''}:null;}},
 {name:'medgroup',kind:'read',words:function(t,raw,ctx){var m=ctx.medAsked&&MEDSAY_GROUP.exec(t); return m?{arg:m[1]}:null;}},
 {name:'medplay',kind:'read',words:function(t){var p=medsayPlay(t); return p?{arg:p.name+'|'+p.min}:null;}}]});
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{medsayPlay:medsayPlay, medsayCtl:medsayCtl, medtellStart:medtellStart, medtellAnswer:medtellAnswer, medtellNext:medtellNext});
