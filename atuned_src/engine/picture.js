/* ============================================================
   ONE PICTURE OF THE PERSON, 25 December. The design is of 24 December: told,
   counted and guessed are kept apart, and every part of CQ reads the one.

   picOwn   whose the words are. The brief, the daily read and the lens each
            asked it for themselves, in three spellings, and the lens was the
            one that got it wrong. It is asked here now
   picRead  what CQ may say it knows, off the record in hand, worked out fresh
            and saved nowhere. told is what they said, record is what the app
            counted, and a guess has no drawer at all, because a guess is
            scored silently and never said back
   picSay   the answer to "What do you know about me?"

   Pure. No document, nothing sent, nothing kept.
   ============================================================ */
/* rows are entries, oldest first, {text, placed, verdicts} */
function picOwn(rows){
 rows=(rows||[]).filter(Boolean);
 var no={seats:{},feelings:{}}, mine={}, said={};
 try{no=srcBriefDeclined(rows);}catch(e){}
 try{mine=mirrorPlaces(rows);}catch(e){}
 try{said=lucOwnFeels(rows.map(function(e){return e.text||'';}));}catch(e){}
 return {no:no, places:mine,
  off:function(k){return !!no.seats[k];},
  place:function(k){return !no.seats[k]&&mine[k]||'';},
  feel:function(f){var m=lucFam(String(f||'').toLowerCase()); return !!m&&!!said[m.f]&&!no.feelings[f];}};}
/* o: {past, now, releases}. past false is their own no to using their entries */
function picRead(p,o){
 o=o||{}; var out={told:[],record:[]}; if(!p)return out;
 var all=((p.story&&p.story.entries)||[]).filter(function(e){return e&&typeof e.text==='string'&&e.text.trim()&&!srcSafe(e.text);});
 var fine=function(t){return !!t&&!srcSafe(t)&&!memHides(p,t,'');};
 memOf(p).kept.slice().reverse().forEach(function(x){out.told.push({k:x.k,t:memSay(x)});});
 if(!memOf(p).kept.some(function(x){return x.k==='want';})){
  var g=((p.practice&&p.practice.goals)||[]).filter(function(x){return x&&x.title&&x.status!=='archived';})[0];
  if(g&&fine(g.title))out.told.push({k:'want',t:'You want this: \u201c'+srcModelFit(memFold(g.title),80).replace(/[.!?]+$/,'')+'\u201d'});}
 if(o.past!==false){
  var had=memOf(p).kept.filter(function(x){return x.k==='thread';}).map(function(x){return x.p;});
  for(var i=all.length-1;i>=0&&i>all.length-4;i--){var th=storyThing(all[i].text);
   /* a death is not "the dad thing", and CQ does not list it */
   if(cqgLoss(all[i].text)){out.loss=true; continue;}
   if(th&&fine(th)&&had.indexOf(th)<0){out.told.push({k:'story',t:(i===all.length-1?'Your last story was about ':'You told me about ')+th}); break;}}}
 if(all.length)out.record.push({k:'stories',n:all.length});
 if(o.releases>0)out.record.push({k:'releases',n:o.releases});
 return out;}
var PIC_NUM=['no','one','two','three','four','five','six','seven','eight','nine','ten'];
function picCount(n,a,b){return (PIC_NUM[n]||String(n))+' '+(n===1?a:b);}
/* four things at the most, then one question. What is missing is asked for and
   what is there is held up to be put right */
function picSay(pic){
 var rank={person:0,want:1,thread:2,story:2,place:3}, seen={}, L=pic.told.map(function(x,i){return {x:x,i:i};}).sort(function(a,b){return rank[a.x.k]-rank[b.x.k]||a.i-b.i;}).map(function(y){return y.x;});
 /* one of each kind first, so four people do not push out what they want */
 var top=L.filter(function(x){if(seen[x.k])return false; return seen[x.k]=1;}); L=top.concat(L.filter(function(x){return top.indexOf(x)<0;})).slice(0,3);
 var rec=pic.record.map(function(x){return x.k==='stories'?'told me '+picCount(x.n,'story','stories'):'finished '+picCount(x.n,'release','releases');});
 if(!L.length&&!rec.length)return 'Not much yet. What\u2019s been on your mind?';
 var s=L.map(function(x){return x.t+'.';}); if(rec.length)s.push('You\u2019ve '+rec.join(' and ')+'.');
 var has=function(k){return pic.told.some(function(x){return x.k===k;});};
 return s.join(' ')+' '+(pic.loss?'What\u2019s on your mind today?':has('want')?'What did I get wrong?':'What do you want right now?');}
/* the ask. "What do you remember about me?" is this question too */
var HUB_KNOWME=[
 /^(?:so\s+)?(?:what|how much)\s+(?:do|did)\s+you\s+(?:actually\s+|really\s+|already\s+)?(?:know|remember|learn(?:ed)?)\s+(?:about|of)\s+me(?:\s+(?:so far|now|already|today))?$/,
 /^(?:what|who)\s+do\s+you\s+think\s+i\s+am$/,
 /^(?:tell|show)\s+me\s+what\s+you\s+(?:know|remember)(?:\s+about\s+me)?$/,
 /^do\s+you\s+(?:even\s+|actually\s+|really\s+)?know\s+(?:me|anything about me|who i am)$/];
cqPlug({id:'cq',asks:[{name:'knowme',kind:'read',words:HUB_KNOWME}]});
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{picOwn:picOwn,picRead:picRead,picSay:picSay,HUB_KNOWME:HUB_KNOWME});}
