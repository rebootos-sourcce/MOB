/* SEAQ THE COMPANION, the host free half (ui/srcfriend.js gathers the facts). What may be in the note about a
   person, which one thing is worth bringing up, and which of her sentences may not stand. */
var SRC_FRIEND_REV='seaq-friend-1';
var SRC_FRIEND_MAX={record:3000,next:240,goal:240,about:140,map:48,reply:600};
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
   complaint or a no; a thing turned down rests seven days; the same thing is never brought twice in a day */
var SRC_LEAD_REST=7*86400000;
var SRC_LEAD_NOT=/^\s*(?:no|nope|nah|not (?:now|today|really)|leave it|stop|later|drop it)\b|\b(?:died|passed away|funeral|hurts?|hurting|crying|cried|scared|lost (?:my|him|her|them)|not listening|leave me alone)\b/i;
function srcFriendLead(f){
 f=f||{}; var now=f.now||Date.now(), day=Math.floor((now-(f.tz||0))/86400000), mem=f.mem||{}, L=[];
 if(!(f.turns>2)||f.used||f.hurt||SRC_LEAD_NOT.test(String(f.said||'')))return null;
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
 if(SRC_TOLD.test(s)&&!/\?\s*$/.test(s)){var w=srcFriendWords(s);
  if(w.length&&!w.some(function(x){return low.indexOf(x.slice(0,5))>=0;}))return 'record: they did not say that';}
 if(c.record&&/\bi (?:don\'?t|do not|can\'?t|cannot) (?:have|see|remember|know)\b[^.?!]{0,30}\b(?:record|notes|history|ritual|quests?|releases?|stories)\b/i.test(s.replace(/\u2019/g,"'")))return 'record: says it has none';
 if(!c.done&&srcDoneClaim(s))return 'done: nothing was done';
 return '';}
function srcFriendCheck(line,c){
 c=c||{}; var keep=[], cuts=[];
 srcSents(String(line||'')).forEach(function(s){var why=srcFriendBad(s,c); if(why)cuts.push({s:s,why:why}); else keep.push(s);});
 return {line:keep.join(' ').trim(), cuts:cuts};}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{srcFriendRecord:srcFriendRecord,srcFriendLead:srcFriendLead,srcFriendCheck:srcFriendCheck,SRC_FRIEND_REV:SRC_FRIEND_REV});
