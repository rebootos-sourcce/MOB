/* SEAQ THE COMPANION, the host free half (ui/srcfriend.js gathers the facts). What may be in the note about a
   person, which one thing is worth bringing up, and which of her sentences may not stand. */
var SRC_FRIEND_REV='seaq-friend-1';
var SRC_FRIEND_MAX={record:3000,next:240,goal:240,about:140,map:48,reply:600};
/* THE NOTE IS SAID IN PLAIN WORDS, as things a person does: no name of the work's own and no score. One line
   for each law (strong, hard), kind of part, part of life, root and habit; a name with no line is left out. */
var SRC_PLAIN={law:{'Truth':['say what really happened, even when it is awkward','find it hard to say what really happened'],
 'Transparency':['let people see what is going on with them','keep what is going on with them out of sight'],
 'Justice':['try to be fair to both sides','get stuck on what is fair and what is not'],
 'Unity':['bring people back together','feel cut off from the people around them'],
 'Awareness':['notice what others miss','often miss what is going on until later'],
 'Nature':['let things take the time they take','push against the way things are going'],
 'Presence':['give whoever is in front of them their whole attention','drift off into before or later'],
 'Humility':['listen and change their mind','find it hard to be wrong'],
 'Equanimity':['stay steady when things shake','get thrown about by what happens'],
 'Compassion':['feel for people and stay with them','find it hard to be gentle, mostly with themselves'],
 'Forgiveness':['let old hurts go','keep hold of old hurts'],
 'Generosity':['give freely','find it hard to give without keeping count'],
 'Aesthetic Beauty':['notice and make lovely things','stop noticing what is lovely around them'],
 'Courage':['do the scary thing anyway','hold back when something feels scary'],
 'Duty':['keep doing what they took on','feel weighed down by what they have taken on'],
 'Responsibility':['look after what is theirs to look after','pick up too much, or put off what is theirs'],
 'Accountability':['own what they did','find it hard to own their part'],
 'Temperance':['know when enough is enough','find it hard to stop at enough'],
 'Detachment':['step back and let go of how it turns out','hold on tight to how things turn out'],
 'Non-Harm':['take care not to hurt anyone','can be rough, on others or on themselves'],
 'Patience':['wait without pushing','want it done now']},
arch:{'Warrior':'jump in when something is wrong',
 'Sage':'stop and think before they move',
 'Rebel':'push back on rules nobody asked them about',
 'Caregiver':'drop their own plans to help someone else',
 'Creator':'make what is missing out of what is lying around',
 'Magician':'change the setup so a problem stops by itself',
 'Ruler':'sort out who does what so everyone moves together',
 'Explorer':'keep going where others turn back',
 'Lover':'go to people and say what they feel',
 'Jester':'make a heavy room laugh',
 'Everyman':'fit in and keep the group in one piece',
 'Innocent':'take people at their word'},
dom:{'Knowledge':'working things out',
 'Justice':'living by what they think is right',
 'Imperium':'building things that run well and last',
 'Duty':'doing right by the people who count on them',
 'Fate':'looking for why things happen when they do',
 'Power':'getting strong enough to change things',
 'Creation':'making something real out of an idea',
 'Dissolution':'clearing away what has stopped working',
 'Descent':'going into the hard stuff instead of round it',
 'Death':'endings and what comes after them',
 'Connection':'being close to people',
 'Exchange':'swapping, trading and making deals that work both ways',
 'Restoration':'mending what is broken',
 'Provision':'making sure people have what they need',
 'Play':'fun and games for their own sake',
 'Nature':'being outdoors with living things',
 'Trickster':'turning things upside down to see what falls out',
 'Mystery':'the questions nobody can answer',
 'Guardian':'keeping people safe'},
root:{'Architect':'like to put things in order',
 'Engine':'get things moving',
 'Weaver':'hold people together',
 'Witness':'watch closely and see what is there'},
habit:{'negotiator':'talk themselves into starting tomorrow',
 'micromanager':'check and recheck what others are doing',
 'victim':'feel that the same bad thing keeps finding them',
 'perfectionist':'keep fixing things because they are not good enough yet',
 'pleaser':'say yes to keep others happy',
 'hyper achiever':'feel they only count when they are getting things done',
 'hyper rational':'try to explain a feeling away',
 'hyper vigilant':'keep watch for what could go wrong next',
 'restless':'look to the next thing before this one is done',
 'stickler':'want things done the right way and no other',
 'judge':'look for who is to blame',
 'deflector':'steer talk away from themselves',
 'dramatizer':'turn the volume up so the hurt gets seen',
 'worrywart':'worry as a way of getting ready',
 'loner':'manage alone rather than ask',
 'people pleaser':'work hard to be liked by everyone',
 'skeptic':'hold back trust until they have tested it',
 'dreamer':'wait for the perfect day to begin',
 'procrastinator':'leave it until the last minute',
 'imposter':'wait to be found out, even when they did well',
 'aggressor':'push hard to get their way',
 'martyr':'give and give, then feel nothing comes back',
 'cynic':'expect the catch before the good part',
 'manipulator':'hint and steer instead of asking straight',
 'overthinker':'go round and round a choice',
 'escapist':'reach for something to stop the feeling',
 'avoider':'look away so it cannot reach them',
 'nihilist':'wonder why bother',
 'innocent':'stay out of it',
 'pessimist':'expect it will not work out',
 'catastrophizer':'jump to the worst ending',
 'enabler':'cover for people so they will not leave',
 'control freak':'take over so nothing slips'}};
/* one line a fact group, most important first. A line with danger words, or with anything listed in never
   (birth date and place, last name, email), is dropped whole, and so is everything past the limit */
function srcFriendRecord(groups,never){
 var ban=(never||[]).map(function(x){return String(x==null?'':x).trim().toLowerCase();}).filter(function(x){return x.length>=3;});
 var out=[], n=0;
 (groups||[]).forEach(function(g){
  var t=String(g&&g[1]==null?'':[].concat(g[1]).filter(Boolean).join('; ')).replace(/\s+/g,' ').trim();
  if(!t||srcSafe(t))return;
  var line=g[0]+': '+t, low=line.toLowerCase();
  if(ban.some(function(b){return low.indexOf(b)>=0;})||/[^\s@]+@[^\s@]+\.\w/.test(line))return;
  if(n+line.length+1>SRC_FRIEND_MAX.record)return;
  out.push(line); n+=line.length+1;});
 return out.join('\n');}
/* THE ONE THING WORTH BRINGING UP, at most one a talk. Nothing in the first two turns, on a hurt, a loss, a
   complaint or a no, nor while the talk is heavy or within three turns of it; a thing turned down rests seven days; the same thing is never brought twice in a day */
var SRC_LEAD_REST=7*86400000;
var SRC_LEAD_NOT=/^\s*(?:no|nope|nah|not (?:now|today|really)|leave it|stop|later|drop it)\b|\b(?:died|passed away|funeral|hurts?|hurting|crying|cried|scared|lost (?:my|him|her|them)|not listening|leave me alone)\b/i;
function srcFriendLead(f){
 f=f||{}; var now=f.now||Date.now(), day=Math.floor((now-(f.tz||0))/86400000), mem=f.mem||{}, L=[];
 if(!(f.turns>2)||f.used||f.hurt||f.light||f.turns-(f.heavy||-99)<=3||SRC_LEAD_NOT.test(String(f.said||'')))return null;
 if(f.quest&&f.quest.title&&!f.quest.done)L.push(['quest','Today\'s step in the quest "'+f.quest.title+'" is still open.']);
 if(f.secret)L.push(['secret','Something new has opened for them and they have not looked at it yet.']);
 if(f.thread&&f.thread.name&&f.thread.days>=5)L.push(['thread','They have not come back to "'+f.thread.name+'" for '+f.thread.days+' days.']);
 if(f.ritual&&f.hour>=12)L.push(['ritual','Today\'s ritual, '+f.ritual+', is not done yet.']);
 if(f.unseen)L.push(['page:'+f.unseen,'They have never opened the '+f.unseen+' page.']);
 for(var i=0;i<L.length;i++){var id=L[i][0];
  if((mem.rest||{})[id]>now||(mem.said||{})[id]===day)continue;
  return {id:id, line:L[i][1].slice(0,SRC_FRIEND_MAX.next), day:day};}
 return null;}
/* HER SENTENCES, READ FOR FOUR THINGS ONLY: danger, a doctor or an illness, a claim about their record that is
   not so, and saying something was done when it was not. A bad sentence goes; the rest stay as she said them. */
var SRC_ILL=/\b(?:diagnos\w*|disorder|syndrome|ptsd|adhd|ocd|bipolar|depress(?:ion|ive)|anxiety|symptoms?|psychosis|clinical(?:ly)?|medication)\b/i;
var SRC_TOLD=/\b(?:you (?:told me|said|mentioned)|last time you|you were (?:telling me|saying))\b/i;
var SRC_STOPW=' about after again also been before being could does doing done dont from have just know last like maybe mean more much really said same something talking tell telling that thats then there thing think this time today told want wanted were what when where which will with would yesterday your youre mentioned saying '.replace(/\s+/g,' ');
function srcFriendWords(s){return (String(s||'').toLowerCase().replace(/[\u2019']/g,'').match(/[a-z]{4,}/g)||[]).filter(function(w){return SRC_STOPW.indexOf(' '+w+' ')<0;});}
function srcFriendBad(s,c){
 var said=String(c.said||''), known=said+'\n'+String(c.record||''), low=known.toLowerCase().replace(/[\u2019']/g,'');
 if(srcSafe(s))return 'danger';
 if(srcNoDoctor(s)!==s.trim())return 'doctor';
 var ill=s.match(SRC_ILL); if(ill&&low.indexOf(ill[0].toLowerCase())<0)return 'illness';
 if(!srcBriefGround(s,c.record||'',said))return 'record: a number or a day it does not hold';
 /* "I'm glad you told me" claims nothing about what was said */
 if(SRC_TOLD.test(s)&&!/\?\s*$/.test(s)&&!/\b(?:glad|thank you|thanks for)\b[^.?!]{0,20}\byou (?:told|said|mentioned)/i.test(s)){var w=srcFriendWords(s);
  if(w.length&&!w.some(function(x){return low.indexOf(x.slice(0,5))>=0;}))return 'record: they did not say that';}
 if(c.record&&/\bi (?:don\'?t|do not|can\'?t|cannot) (?:have|see|remember|know)\b[^.?!]{0,30}\b(?:record|notes|history|ritual|quests?|releases?|stories)\b/i.test(s.replace(/\u2019/g,"'")))return 'record: says it has none';
 if(!c.done&&srcDoneClaim(s))return 'done: nothing was done';
 return '';}
function srcFriendCheck(line,c){
 c=c||{}; var keep=[], cuts=[];
 srcSents(String(line||'')).forEach(function(s){var why=srcFriendBad(s,c); if(why)cuts.push({s:s,why:why}); else keep.push(s);});
 var p=typeof seaqPlay==='function'?seaqPlay(keep.join(' ').trim(),{before:c.before,said:c.last,hurt:c.hurt}):{line:keep.join(' ').trim(),cuts:[]};
 return {line:p.line, cuts:cuts.concat(p.cuts)};}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{srcFriendRecord:srcFriendRecord,srcFriendLead:srcFriendLead,srcFriendCheck:srcFriendCheck,SRC_PLAIN:SRC_PLAIN,SRC_FRIEND_REV:SRC_FRIEND_REV});
