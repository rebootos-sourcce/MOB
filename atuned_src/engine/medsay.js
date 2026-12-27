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
function medsayPlay(t){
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
cqPlug({id:'medsound',asks:[
 {name:'medctl',kind:'read',words:function(t,raw,ctx){var c=ctx.medOn&&medsayCtl(t); return c?{arg:c}:null;}},
 {name:'medlist',kind:'read',words:function(t){return MEDSAY_LIST.test(t)?{arg:''}:null;}},
 {name:'medgroup',kind:'read',words:function(t,raw,ctx){var m=ctx.medAsked&&MEDSAY_GROUP.exec(t); return m?{arg:m[1]}:null;}},
 {name:'medplay',kind:'read',words:function(t){var p=medsayPlay(t); return p?{arg:p.name+'|'+p.min}:null;}}]});
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{medsayPlay:medsayPlay, medsayCtl:medsayCtl});
