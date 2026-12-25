/* ============================================================
   DELETE BY VOICE: THE EARS, 24 December. The owner, asked whether the
   earlier plan's cut should stand: "Yes, delete by voice." This decides what
   a person's words ask to have deleted, and nothing else: ui/hubdel.js finds
   the item, asks, and calls the item's own writer.

   A STORY THAT HAS DELETE WORDS IN IT STAYS A STORY. Most sentences with
   delete in them are about a person's life ("I deleted her number", "I want
   to delete him from my life"), so the verb is not enough: it must open the
   turn, and what follows must be a thing this app holds, named by the app's
   own word (story, entry, ritual, practice), with nothing after it except
   what it is about or the day it is from. "The story in my head" and "the
   entry fee" both fail that. "Get rid of" and "let go of" are not on the verb
   list on purpose: that is how people here talk about what they carry.

   A WISH IS READ MORE STRICTLY THAN A REQUEST. "I want to delete" loses its
   front in hubNorm and would read the same as "delete", and a wish is how a
   story says it too. So "I want to erase everything" is a story, and "erase
   everything" is a request (which is refused, with where it lives).

   No browser. hostfree.py holds it.
   ============================================================ */
var HUBD_VERB=/^(?:delete|erase|remove|trash|bin)\s+(.+)$/;
var HUBD_WISH=/\bi(?:'d| would)?\s+(?:just\s+|really\s+)?(?:want|need|like|wish)\b/;
/* words that say the thing is not in this app, or that somebody is being quoted */
var HUBD_OUT=/\b(?:her story|his story|their story|your story|our story|life|head|mind|memory|memories|brain|phone|computer|laptop|instagram|insta|facebook|snapchat|whatsapp|twitter|tiktok|feed|blog|website|online|news|book|said|says|told me|asked|texted|posted|because|but|or|if|until|unless)\b/;
var HUBD_DAYS=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
var HUBD_TIME="(?:this morning|this afternoon|this evening|tonight|today|last night|yesterday|last week|(?:last )?(?:"+HUBD_DAYS.join('|')+"))(?:'s)?";
var HUBD_ACCOUNT=/^(?:(?:my|the|this)\s+)?(?:(?:whole|entire)\s+)?(?:atuned\s+)?(?:account|profile|record|data)$/;
var HUBD_ALL=/^(?:everything|it all|all of it|all of this|all|all (?:of )?my (?:data|stuff|things)|everything (?:i have|i've|you have|you know)(?: .*)?)$/;
/* real things in the app that have no delete of their own yet */
var HUBD_CANT='affirmation|release|receipt|imprint|avatar|answer|challenge|goal|bookmark|pattern|reading|conversation|chat';
/* what narrows a target: a day, newest or oldest, and the words it holds */
function hubDelHint(s){
 var t=' '+String(s||'').toLowerCase().replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim()+' ', out={when:'',pick:'',words:[]};
 var m=new RegExp('\\s(?:from |on )?('+HUBD_TIME+')(?=\\s)').exec(t);
 if(m){out.when=m[1].replace(/'s$/,'').replace(/^last (?=\w+day$)/,''); t=t.replace(m[0],' ');
  if(/^(?:this|tonight)/.test(out.when))out.when='today';}
 m=/\s(most recent|last|latest|newest|oldest|first)(?=\s)/.exec(t);
 if(m){out.pick=/first|oldest/.test(m[1])?'first':'last'; t=t.replace(m[0],' ');}
 out.words=hubWords(t).filter(function(w){return !/^(?:saved|called|named|journal|entry|entries|ritual|rituals|practice|practices|when|where|how|her|his|him|he|she|they|we|us|our|for|please)$/.test(w);});
 return out;}
/* one word of a hint inside a text: the whole word, or a longer word on the
   same stem, so "breathing" finds Box breath and "boss" does not find bossa */
function hubDelHas(text,w){
 var x=w.replace(/'s$/,''), st=x.replace(/(?:ing|ed|es|s)$/,'');
 var rx=st.length>=4?st+'(?:ing|ed|es|e|s)?':x;
 return new RegExp('\\b'+rx.replace(/'/g,"\\'")+'\\b','i').test(String(text||''));}
/* t is the turn after hubNorm, raw is the turn as it was said */
function hubDel(t,raw){
 var m=HUBD_VERB.exec(t), wish=HUBD_WISH.test(String(raw||'').toLowerCase().replace(/[\u2018\u2019]/g,"'"));
 var mk=function(kind,hint,soft){return {intent:'del',arg:{kind:kind,hint:hint||hubDelHint(''),soft:!!soft}};};
 /* two more ways of saying it, only over a thing this app can delete: "get
    rid of my anger" is not one */
 if(!m)m=/^(?:get rid of|throw (?:away|out))\s+((?:.*\s)?(?:story|entry|ritual|practice)\b.*)$/.exec(t)||/^throw\s+(.*\b(?:story|entry|ritual|practice))\s+(?:away|out)$/.exec(t);
 if(!m){
  /* "take box breath off my ritual" is the same ask */
  m=/^take\s+(.+?)\s+(?:off|out of)\s+my\s+(?:rituals?|practices?)$/.exec(t);
  return m&&!wish&&!HUBD_OUT.test(m[1])?mk('ritual',hubDelHint(m[1])):null;}
 var o=m[1].replace(/\s+(?:for me|please|now)$/,'').replace(/\s+(?:for me|please|now)$/,'').trim();
 if(HUBD_ACCOUNT.test(o)&&(!wish||/^my /.test(o)))return mk('place');
 if(HUBD_ALL.test(o))return wish?null:mk('place');
 /* a bare "delete that" names nothing, so it is asked and never guessed */
 if(/^(?:it|that|this|that one|this one|the last one|something)$/.test(o))return wish?null:mk('');
 if(HUBD_OUT.test(o))return null;
 m=/^(.+?)\s+from\s+(?:my\s+)?(saved|rituals?|practices?)$/.exec(o);
 if(m&&!/\b(?:story|stories|entry|entries)\b/.test(m[1]))return mk(m[2]==='saved'?'saved':'ritual',hubDelHint(m[1]),wish);
 m=new RegExp("^((?:[a-z0-9']+\\s+){0,5}?)(journal entry|journal entries|story|stories|entry|entries|rituals?|practices?|(?:"+HUBD_CANT+")s?)(?:\\s+(.+))?$").exec(o);
 if(!m)return null;
 var pre=m[1].trim(), noun=m[2], post=String(m[3]||'').trim();
 var soft=wish&&!/^my\b/.test(pre);
 if(new RegExp('^(?:'+HUBD_CANT+')s?$').test(noun)){
  /* a wish about a pattern or a conversation is a person talking */
  if(wish&&!/^affirmation/.test(noun))return null;
  if(post&&!/^(?:about|for|from|on|called|i kept|i made)\b/.test(post))return null;
  return {intent:'del',arg:{kind:'cant',noun:noun,hint:hubDelHint(''),soft:false}};}
 var kind=/^(?:ritual|practice)/.test(noun)?'ritual':'story';
 if(/(?:stories|entries|rituals|practices)$/.test(noun))return post&&!/^(?:about|from|on)\b/.test(post)?null:mk('many',hubDelHint(''),soft);
 var about='', when='';
 if(post){
  if(new RegExp('^(?:from |on )?'+HUBD_TIME+'$').test(post))when=post;
  else if(/^i (?:just )?(?:told|saved|kept|wrote|recorded)(?: you)?$/.test(post))when='';
  else if((m=/^(?:about|with|called|named|where|for)\s+(.+)$/.exec(post)))about=m[1];
  else return null;}
 /* "delete the story about us and move on" is a plan for a life */
 if(/\b(?:and|then)\s+(?:move|start|begin|never|forget|leave|go|be|live)\b/.test(about))return null;
 var h=hubDelHint(pre), a=hubDelHint(when);
 if(about){
  /* inside "about" a day counts only where it closes the ask, and "first" or
     "last" is part of what the story holds ("about my first job") */
  var tm=new RegExp('^(.*?)\\s*(?:from|on) ('+HUBD_TIME+')$').exec(about);
  if(tm){a=hubDelHint(tm[2]); about=tm[1];}
  h.words=h.words.concat(hubDelHint(about.replace(/\b(?:first|last|latest|newest|oldest)\b/g,'')).words);
  /* words that hold nothing to look for are not a match for everything */
  if(!h.words.length&&!a.when&&!h.when&&!h.pick)h.none=true;}
 if(a.when)h.when=a.when;
 return mk(kind==='ritual'&&/\bsaved\b/.test(pre)?'saved':kind,h,soft);}
/* ONE CLEAR YES. Shorter than the list that starts a release: okay, sure, go
   and ready are things a person says while thinking, and what follows here is
   a loss. "Delete it" alone is left out because it is CQ's own last words. */
var HUBD_YES=/^(?:yes|yeah|yep|yup)(?: (?:please|yes|do it|delete it|delete that|delete it please|go ahead|i am sure|i'm sure))?$/;
var HUBD_NO=/^(?:no|nope|nah|cancel|stop|wait|don't|do not|dont|never mind|nevermind|not|keep it|leave it)\b/;
var HUBD_VAGUE=/^(?:yes|yeah|yep|yup|ok|okay|sure|fine|maybe|mm+|mhm|hm+|uh huh|uh|um|ah|i guess|i think|i suppose|i don't know|i do not know|probably|alright|all right|right|go|start|begin|ready|i am ready|do it|delete it|delete that|whatever)\b/;
function hubDelAnswer(t){
 if(HUBD_YES.test(t))return 'confirm';
 if(t.split(' ').length>6)return '';
 return HUBD_NO.test(t)?'decline':HUBD_VAGUE.test(t)?'unclear':'';}
/* PUT IT BACK, read only while the app is still holding what was deleted */
var HUBD_BACK=[/^(?:put|bring)\s+(?:it|that|this|my story|the story|that story|my ritual|the ritual|that ritual)\s+back(?:\s+(?:please|in|now|again))?$/,
 /^(?:put|bring)\s+back\s+(?:it|that|(?:my|the|that)\s+(?:story|ritual))(?:\s+please)?$/,
 /^(?:undo|undelete|restore)(?:\s+(?:it|that|the delete|(?:my|the|that)\s+(?:story|ritual)))?(?:\s+please)?$/];
function hubDelBack(t,raw){
 if(HUBD_WISH.test(String(raw||'').toLowerCase()))return null;
 return HUBD_BACK.some(function(r){return r.test(t);})?{intent:'putback',arg:/\bstory\b/.test(t)?'story':/\britual\b/.test(t)?'ritual':''}:null;}
/* which of the ones CQ just named: a place in the list, from 0, or -1 */
function hubDelNth(t){
 var m=/^(?:the |number )?(first|second|third|fourth|one|two|three|four|1|2|3|4)(?: one| story| ritual)?(?: please)?$/.exec(t);
 if(!m)return -1;
 var k=['first','second','third','fourth'].indexOf(m[1]); if(k>=0)return k;
 k=['one','two','three','four'].indexOf(m[1]); return k>=0?k:(+m[1])-1;}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{hubDel:hubDel,hubDelHint:hubDelHint,hubDelHas:hubDelHas,hubDelAnswer:hubDelAnswer,hubDelBack:hubDelBack,hubDelNth:hubDelNth});}
