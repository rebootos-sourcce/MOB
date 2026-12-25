/* ============================================================
   SET UP IN THE TALK: THE EARS, 24 December. The owner, on the three symbols
   under CQ: "if the avatar hasn't been set up, then I'm prompted to walk
   through basic setup ... Same thing with the ritual." This says what a
   person's words ask to have set up, and reads an answer into the fields the
   ritual builder already has. ui/hubsetup.js asks, shows and saves.

   NOTHING IS GUESSED INTO A FIELD. A day or a time that is not in the words
   comes back as null, and the question is asked again. An hour with no
   morning or evening on it takes the likelier half of the day (five to eleven
   is morning, one to four is afternoon), and the half is said back before
   anything is saved, so a wrong one is heard and not stored.

   No browser. hostfree.py holds it.
   ============================================================ */
/* asking for the setup itself, by the app's own word for the thing. "Change
   who I am" is how a story says it, so only the page's own phrase counts, and
   never as a wish. */
var HUBS_AV=/^(?:set up|setup|build|make|create|finish|change|edit|redo|start) (?:my|the|an) avatar(?: up)?(?: again)?$/;
/* "who I want to become" is the question's own words since 25 December, and the formula's intention, so it is
   changed by those words too. "what is holding me back" adds or replaces the other half */
var HUBS_WHO=/^(?:change|edit|redo|update) (?:who (?:i am|i'm|im|i want to) (becoming|become|releasing)|what(?: is|'s| i)? (holding me back))$/;
var HUBS_RIT=/^(?:(?:help me )?(?:set up|setup|build|make|create|add|plan|start|begin|finish)(?: me)? (?:a|another|my|the)(?: new| first)? ritual|(?:a )?new ritual)$/;
function hubSetAskAv(t,raw){
 if(HUBS_AV.test(t))return {arg:''};
 var m=HUBS_WHO.exec(t);
 return m&&!HUBD_WISH.test(String(raw||'').toLowerCase().replace(/who i want to become/,''))?{arg:m[2]?'releasing':m[1]==='releasing'?'releasing':'becoming'}:null;}
cqPlug({id:'avatar',asks:[{name:'avset',kind:'job',words:hubSetAskAv,net:'set-up-avatar',offer:'Want to set up your avatar?'}]});
cqPlug({id:'ritual',asks:[{name:'ritset',kind:'job',words:[HUBS_RIT],net:'set-up-ritual',offer:'Want to set up a ritual?'}]});
/* FOUR PLAIN ASKS THAT REACHED NOBODY, 25 December (tests/fixtures/cqasks.json).
   Each was a miss: "add breathing to my ritual", "mark my ritual done", "run a
   full release" and "stop bringing up my girlfriend" went to a model that can do
   none of them. Whole sentences only, as everywhere here. "I did my ritual" is
   today and nothing older, so "I did my ritual yesterday" stays talk. None has a
   net: a day marked or a thread dropped takes the person's own words. */
var HUBS_ADD=/^(?:add|put) (.+?) (?:to|in|into|on) my (?:daily |morning |evening )?(?:ritual|routine|practice)$/;
var HUBS_DID=[/^(?:mark|log|tick off|tick|check off|check) (?:my |the |today's |my daily )(?:ritual|practice)(?: as)?(?: done| complete| completed| finished)?(?: for today| today| now)?$/,
 /^(?:i|i have|i've) (?:just )?(?:did|done|finished|completed) my (?:daily |morning |evening )?(?:ritual|practice)(?: today| now| already| this morning| for today)?$/];
var HUBS_FULL=/^(?:run|do|start|begin|open|give me|make)(?: me)? (?:a|the|my) (?:full|whole|complete|long)(?: length)? release(?: now| today)?$/;
var HUBS_QUIET=/^(?:(?:stop|quit) (?:bringing up|asking(?: me)? about|talking about|mentioning)|(?:do not|don't|never) (?:bring up|ask(?: me)? about|mention)) (?:my |the )?([a-z' ]+?)(?: (?:again|anymore|any more|now|to me))*$/;
/* the thing itself, one to three words, and never "that", which a no answers already (thrAnswer) */
function hubSetAskQuiet(t){
 var m=HUBS_QUIET.exec(t); if(!m)return null;
 return m[1].split(' ').length>3||/\b(?:that|this|it|he|she|they|him|her|them|i|we|you|because|and|but|so|when|if)\b/.test(m[1])?null:{arg:m[1]};}
cqPlug({id:'ritual',asks:[{name:'ritadd',kind:'job',words:function(t){var m=HUBS_ADD.exec(t); return m&&{arg:m[1]};}},{name:'ritdid',kind:'job',words:HUBS_DID}]});
cqPlug({id:'release',asks:[{name:'fullrel',kind:'job',words:[HUBS_FULL]}]});
cqPlug({id:'cq',asks:[{name:'quiet',kind:'read',words:hubSetAskQuiet}]});
/* stopping, read whole, so "stop being angry" is still an answer */
var HUBS_STOP=/^(?:no thanks|not now|stop|later|maybe later|not today|another time|cancel|never mind|nevermind|not yet|wait|leave it|enough|quit|skip|pass|i (?:don't|do not|dont) know|not sure|i'm not sure|i am not sure|no idea)(?: (?:for now|please|thanks|it|this|yet|for today))*$/;
var HUBS_AGAIN=/^(?:what|what do you mean|what was that|say that again|say it again|repeat|repeat that|pardon|sorry|what did you (?:just )?(?:say|ask)|yes|yeah|yep|sure|ok|okay)$/;
/* a question back is not an answer. It goes on to the talk, and the setup
   waits to be picked up, rather than "why do you ask" being offered for
   saving as who somebody is becoming */
var HUBS_ASK=/^(?:(?:what|why|how|who|where|when|which) (?:do|does|did|is|are|am|was|were|can|could|should|would|will|if|about)|(?:can|could|do|does|did|should|would|will|are|is|have) (?:you|i|it|we|they|this|that|the))\b/;
var HUBS_KEEP=/^(?:same|the same|keep it|keep that|leave that|no change|it is the same|still the same)$/;
/* number words to digits, and the ways a clock is said to hh:mm */
var HUBS_N={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,
 fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60};
function hubSetNorm(text){
 var t=String(text==null?'':text).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/\b([ap])\.\s?m\b\.?/g,'$1m')
  .replace(/[^a-z0-9':]+/g,' ').replace(/\s+/g,' ').trim();
 t=t.replace(/\b(twenty|thirty|forty|fifty) (one|two|three|four|five|six|seven|eight|nine)\b/g,function(m,a,b){return HUBS_N[a]+HUBS_N[b];})
  .replace(/\b[a-z]+\b/g,function(w){return HUBS_N.hasOwnProperty(w)?HUBS_N[w]:w;});
 return t.replace(/\b(half|quarter) (past|to) (\d{1,2})\b/g,function(m,p,d,h){
  return d==='past'?h+(p==='half'?':30':':15'):((+h+11)%12||12)+(p==='half'?':30':':45');});}
/* how long, in minutes, and the words with it taken out so the figure is
   never read again as an hour of the day */
function hubSetMins(t){
 var n=null, out=t.replace(/\b(?:for )?(?:(?:a |an )?(half) (?:an )?hour|(?:an|1) (hour)|(\d{1,3}) ?min(?:ute)?s?)\b/,function(m,half,hour,d){
  n=half?30:hour?60:+d; return ' ';});
 return {n:n!==null&&n>=1&&n<=240?n:null,rest:out.replace(/\s+/g,' ').trim()};}
var HUBS_PART=/\b(morning|afternoon|evening|night|tonight)s?\b/;
/* {at:'HH:MM'}, {at:''} for no set time, {part:'morning'} when the hour is
   still missing, or null. loose is the time question itself, where a bare
   "seven" is an hour; anywhere else the words have to say it is a time. */
function hubSetTime(t,part,loose){
 if(loose&&/^(?:any ?time|whenever|no time|no set time|it (?:doesn't|does not) matter|(?:doesn't|does not) matter|i (?:don't|do not) (?:care|mind)|none|no)\b/.test(t))return {at:''};
 if(/\b(?:noon|midday)\b/.test(t))return {at:'12:00'};
 if(/\bmidnight\b/.test(t))return {at:'00:00'};
 var pm=HUBS_PART.exec(t), p=pm?pm[1].replace('tonight','night'):(part||'');
 var m=/\b(?:(at|around|about) )?(\d{1,2})(?:(:| )([0-5]\d))?(?: ?(am|pm|o'clock)\b)?/.exec(t);
 if(m&&!loose&&!m[1]&&m[3]!==':'&&!m[5]&&!pm)m=null;
 if(!m)return pm?{part:p}:null;
 var h=+m[2], mi=m[4]||'00';
 if(h>23)return null;
 if(h<=12){
  if(m[5]==='am'||(m[5]!=='pm'&&p==='morning'))h=h%12;
  else if(m[5]==='pm'||p==='afternoon'||p==='evening')h=h%12+12;
  else if(p==='night')h=h===12?0:h<5?h:h+12;
  else if(h>=1&&h<=4)h+=12;}
 return {at:('0'+h).slice(-2)+':'+mi};}
/* the days as the builder keeps them, Monday 0: null is every day, a list is
   those days, undefined is nothing said */
var HUBS_DAY=['mon(?:day)?','tue(?:s|sday)?','wed(?:nesday)?','thu(?:r|rs|rsday)?','fri(?:day)?','sat(?:urday)?','sun(?:day)?'];
var HUBS_DAYF=['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
function hubSetDays(t,loose){
 var L=loose?HUBS_DAY:HUBS_DAYF, one='(?:'+L.join('|')+')s?', on=[], i;
 var idx=function(w){for(var k=0;k<7;k++)if(new RegExp('^(?:'+L[k]+')s?$').test(w))return k; return -1;};
 var rg=new RegExp('\\b('+one+') (?:to|through|thru|till|until) ('+one+')\\b').exec(t);
 if(rg)for(i=idx(rg[1]);;i=(i+1)%7){on.push(i); if(i===idx(rg[2]))break;}
 if(/\bweekdays?\b|\bduring the week\b|\bwork ?days?\b/.test(t))on=on.concat([0,1,2,3,4]);
 if(/\bweekends?\b/.test(t))on=on.concat([5,6]);
 var but=/\b(?:every ?day|daily) (?:but|except)(?: for)?(?: on)? (.+)$/.exec(t);
 (but?but[1]:t).split(' ').forEach(function(w){var k=idx(w); if(k>=0)on.push(k);});
 on=on.filter(function(d,k){return on.indexOf(d)===k;}).sort();
 if(but&&on.length)on=[0,1,2,3,4,5,6].filter(function(d){return on.indexOf(d)<0;});
 if(on.length)return on.length===7?null:on;
 return /\b(?:every ?day|daily|each day|all week|all 7|7 days|every (?:single day|morning|evening|night|afternoon))\b/.test(t)?null:undefined;}
/* A PRACTICE BY ITS NAME. rows is the builder's own list. Every word of the
   name is that practice; some of them is the ones that hold the most of it,
   so "breathing" is a short list to choose from and never a pick. The words
   come with the minutes already taken out, because "for ten minutes" was read
   as the practice called Ten Minutes and swapped the one that was chosen;
   that one is picked by an answer that is its name and nothing else. */
var HUBS_PLAIN=/^(?:the|a|an|practice|technique|ritual|point|line|one|two|it|want|something|this|make|do|take|start|try|my|to|for)$/;
function hubSetPractice(said,rest,rows,whole){
 var best=0, hit=[], t=hubSetNorm(rest), own=rows.filter(function(p){return hubSetNorm(p.nm)===hubSetNorm(said);});
 if(own.length)return own.slice(0,1);
 rows.forEach(function(p){
  var w=hubSetNorm(p.nm).split(' ').filter(function(x){return !HUBS_PLAIN.test(x);}), n=w.filter(function(x){return hubDelHas(t,x);}).length, s=n/(w.length||1);
  if(!n||(whole&&s<1))return;
  if(s>best){best=s; hit=[];}
  if(s===best)hit.push(p);});
 return hit;}
/* "07:30" said as a person says it */
function hubSetSayAt(at){
 var h=+at.slice(0,2), m=at.slice(3), n=(h%12||12)+(m==='00'?'':':'+m);
 return at==='12:00'?'noon':at==='00:00'?'midnight':n+(h<12?' in the morning':h<17?' in the afternoon':h<21?' in the evening':' at night');}
function hubSetSayDays(on){
 if(!on)return 'every day';
 if(on.join()==='0,1,2,3,4')return 'weekdays';
 if(on.join()==='5,6')return 'weekends';
 var nm=on.map(function(d){return HUBS_DAYF[d].charAt(0).toUpperCase()+HUBS_DAYF[d].slice(1);});
 return 'on '+(nm.length<2?nm[0]:nm.slice(0,-1).join(', ')+' and '+nm[nm.length-1]);}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{hubSetNorm:hubSetNorm,hubSetMins:hubSetMins,hubSetTime:hubSetTime,hubSetDays:hubSetDays,hubSetPractice:hubSetPractice,
  hubSetSayAt:hubSetSayAt,hubSetSayDays:hubSetSayDays,HUBS_STOP:HUBS_STOP,HUBS_ASK:HUBS_ASK});}
