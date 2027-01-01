/* ============================================================
   THE CASCADE, 1 January 2027. What Insight reads on the Avatar, for a point
   or for Whole, on either side of the one switch. His words: "the right-hand
   insight doesn't feel like we're getting the cascade of information", and
   "this should show me like I'm becoming something. So it should give me like
   percent and where's my coherence score."

   ONE ORDER, BOTH SIDES: the numbers, who, what is in the way, what feeds what,
   one step. cascadeRead composes it out of what the engine already reads and
   returns plain data; ui/avbecome.js draws it. Host free, like its neighbours.

   WHERE EACH PART COMES FROM, and nothing else is printed:
     the numbers    r.CQ and r.tier, avatarBecoming's pct, the seat's own ig
                    (its laws averaged, CQ's own scale) and weight
     who            the person's own avatar line (P.avatar.pairs), the point's
                    own first, then one whose point runs on the same feeling
     the climb      r.seats[].pass, multiplied root upward
     the law        S.law at the point, answered laws only (insLawRead)
     the feeling    the charge each child emotion holds at the point (n.sq by
                    n.cf over W), heaviest first
     what it does   the heaviest address of that feeling there, NODES .d, read
                    out in CASC_DOES
     where it wakes the person's own entries: the point parseStory files that
                    feeling at, named in the words and never filled in
     the other end  CHILD's opposite
     the step       the person's own line under the sides of their life, or the
                    release of that address
   A PART WITH NOTHING BEHIND IT IS LEFT OUT or says so. No finish date, no
   direction over time and no archetype percent: the engine holds none.
   DRAFT, ON HOLD, 1 January 2027: not in MANIFEST and nothing calls it. The
   owner reviewed the pictures and everything in Insight is being redrawn, so
   this is kept for its data reads, never run on a page or in a gate.
   CASC_LAW and CASC_DOES are the reading's own plain words for a law that is
   low and for an address's .d. They say what the energy does, never what the
   person is.
   ============================================================ */
/* a law low at its point: what it does to what arrives, and the noun the next step picks up */
var CASC_LAW={
 Truth:['Then it bends.','what comes up gets changed on its way out, and people hear the easier version','bend'],
 Transparency:['Then it hides.','what you feel stays behind glass, and people guess at it','hiding'],
 Justice:['Then it tips.','one side of a story weighs more than the other before you speak','tipping'],
 Unity:['Then it splits.','what arrives lands as you on one side and them on the other','split'],
 Awareness:['Then it blurs.','what arrives goes by before you notice it was there','blur'],
 Nature:['Then it gets pushed.','what wants to grow in its own time gets hurried','push'],
 Presence:['Then it drifts.','part of you is already in the next hour, or still in the last one','drift'],
 Humility:['Then it lifts too high.','what you see comes with the last word already on it','lift'],
 Equanimity:['Then it swings.','a good minute throws you as far as a bad one','swing'],
 Compassion:['Then it hardens.','what arrives meets a closed door before it reaches anybody, you included','hardness'],
 Forgiveness:['Then it sticks.','what happened then is still happening now','sticking'],
 Generosity:['Then it holds back.','you count what goes out and forget what came in','holding back'],
 'Aesthetic Beauty':['Then it rushes past.','the good in front of you goes by without being looked at','rush'],
 Courage:['Then it backs up.','what wants to move forward waits for a safer day','waiting'],
 Duty:['Then it slips.','what you said you would carry gets put down halfway','slip'],
 Responsibility:['Then it gets handed on.','what is yours lands on somebody else, and the power to change it goes with it','handing on'],
 Accountability:['Then it goes quiet.','nobody reads the tally back, and the same thing comes round again','quiet'],
 Temperance:['Then it spills.','it pours all at once, or it doesn\u2019t pour at all','spill'],
 Detachment:['Then it clings.','what comes to you gets held past the time it wanted to stay','clinging'],
 'Non-Harm':['Then it turns sharp.','what starts as keeping safe comes out with an edge on it','edge'],
 Patience:['Then it rushes.','your body is already running before anything has started','rush']};
/* an address's .d, as the thing it has turned into and what that looks like. By address number, 1 to 108 */
var CASC_DOES=[null,
 ['avoidance','you see it coming and go the other way'],['turning on yourself','you get there before anybody else can'],['making up for it','you do twice as much so nobody counts'],['taking over','you hold the wheel so nothing can surprise you'],
 ['leaning','you wait for somebody else to say it is safe'],['blame','it was done to you, and it stays done to you'],['keeping back','you hold on to more than you need, in case'],['waiting to be given it','you know what you are owed, and it doesn\u2019t come'],
 ['gripping','you hold the thing tighter than the thing needs'],['standing still','you know the next step and your legs stay where they are'],['holding on','the old way hurts, and you know where everything is'],['repeating','you do it again, the same way, until it feels safe'],
 ['numbness','you are in the room and your body is somewhere else'],['running','the feeling gets close and you find something else to do'],['reacting','your body has answered before you have'],['leaving yourself','you hold everybody up and let go of you'],
 ['wanting more','you get it, and the wanting starts again'],['reaching','you want the part and miss the person'],['comparing','somebody else has it, and it feels taken from you'],['watching','you look for the sign that they are leaving'],
 ['giving yourself up','their mood comes in and yours goes out'],['pushing it down','you want it, and you tell yourself you don\u2019t'],['being wanted','you are close to somebody and far from yourself'],['going without','the good thing is offered and you say you\u2019re fine'],
 ['asking sideways','you don\u2019t say it straight, so you don\u2019t get it straight'],['flinching','a small word lands like a big one'],['drifting off','the story in your head is kinder, so you stay in it'],['putting them up high','you meet who you hoped for and miss who came'],
 ['circling','your mind goes back to the same spot and finds nothing new'],['paying for it','you enjoy it, and then you make up for enjoying it'],['fitting in','you check their face before you know what you think'],['flooding','it all comes at once and there is no room to think'],
 ['standing above','you step up a stair so nobody can reach you'],['puffing up','you get bigger when you feel small'],['keeping score','the day turns into who is ahead'],['attack','it leaves as heat, and it lands on whoever is nearest'],
 ['judging','you find the fault out there first'],['insisting','it was supposed to go your way, and it didn\u2019t'],['pushing back','you say no before you\u2019ve heard the question'],['getting it perfect','it\u2019s nearly right, and nearly right keeps you up'],
 ['forcing','you push harder at the door that opens inward'],['bracing','the plan changed and your stomach didn\u2019t'],['going over it','the same argument plays again, and you win it alone'],['shrinking','you say it was nothing, and you half believe it'],
 ['running ahead','you live the bad version before the day has started'],['arguing with yourself','one part of you speaks and another shouts it down'],['needing to win','the talk ends when you come out on top'],['ranking','you sort the room before you sit down in it'],
 ['keeping it burning','you feed it so it doesn\u2019t go out'],['holding back love','you feel it, and you don\u2019t let them see it'],['harshness','you speak to yourself in a voice you\u2019d never use on a friend'],['getting out first','you leave before they can'],
 ['standing apart','you\u2019re in the room and behind a window'],['giving until it hurts','you say yes, and it costs you, and you say yes again'],['looking back','the one you miss sits in every empty chair'],['armor','somebody comes close and your chest closes like a door'],
 ['giving with a string on it','you help, and you wait for it to be noticed'],['a deal they never signed','you did your half, and they don\u2019t know there was a half'],['handing it over','if it\u2019s their fault, it can\u2019t be yours to change'],['keeping up the picture','it looks like love from outside'],
 ['closing the circle','you leave them out before they leave you out'],['keeping busy','you stay in motion so the loss can\u2019t sit down'],['being needed','if nobody needs you, you don\u2019t know where to stand'],
 ['bending it','the true thing goes out in a different coat'],['swallowing it','the words get to your throat and turn round'],['pleasing','you say yes and your throat says no'],['covering','you keep it smooth, and you keep it to yourself'],
 ['talking over','you answer before they\u2019ve finished'],['measuring your voice','theirs sounds right, so yours goes quiet'],['explaining','you give the reason, and the thing stays undone'],['performing','you say it well, and you don\u2019t feel it'],
 ['being right','you win the point and lose the person'],['spilling out','the words run, and you run after them'],['talking past it','you talk so you don\u2019t feel it'],['saying the lovely thing','it sounds wise, and it keeps people at a distance'],
 ['seeing what suits you','the picture gets tidied before you look'],['waving it off','you\u2019ve decided it won\u2019t work before it starts'],['suspicion','a kind word comes in and you look behind it'],['overthinking','you check the corners of a room that is safe'],
 ['one answer','the rule is settled, so you stop looking'],['going round it','you look at every side and never pick one'],['seeing yourself in them','what bothers you in you shows up on their face'],['spinning a story','two small things become a plan against you'],
 ['seeing it wrong','a plain look turns into a hard one'],['second guessing','you knew, and then you talked yourself out of it'],['the perfect version','you hold today up beside it, and today loses'],['letting everything in','you say yes before you\u2019ve looked'],
 ['distance','you ask, hear nothing, and stop asking'],['holding it all up','you carry the whole sky and call it strength'],['standing above it','you see it clearly, from too far up to touch it'],['losing the point','you get as far as why, and nobody answers'],
 ['floating over it','you rise above it, and it waits for you below'],['playing small','you make yourself little so nobody asks for more'],['looking for the nod','it counts when somebody else says so'],['saving people','you carry what was theirs to learn'],
 ['passing sentence','you close the case before they speak'],['standing out','ordinary feels like disappearing'],['being left off the list','good things are for other people'],['defying it','you pull against the hand that was helping'],
 ['pushing it away','you know it\u2019s true, and you argue'],['walking away','you close the door on it and still listen at the door'],['dread','you wait to be found out'],['shouting up','you\u2019re still angry about the answer you got'],
 ['forgetting','you lose hold of who you were before all this'],['avoidance','something is shown to you, and you look away'],['standing alone','you belong to it, and you keep to the edge'],['leaving yourself out','there was a chair for you, and you stood'],
 ['never enough','you get there, and there has moved']];
var CASC_NAME={Root:'root',Sacral:'sacral',Solar:'solar plexus',Heart:'heart',Throat:'throat','3rd Eye':'third eye',Crown:'crown'};
var CASC_SIDE={coworkers:/\b(work|job|team|boss|client|clients|office|design|designs|review|pitch|junior|partner hands|partners|project|meeting|school|teaching|class|shift|associates|customers?|crew)\b/i,
 family:/\b(family|mother|father|mum|mom|dad|son|daughter|brother|sister|kids?|children|parents?|home)\b/i,
 partner:/\b(husband|wife|boyfriend|girlfriend|my partner|marriage|date|dating)\b/i,
 friends:/\b(friends?)\b/i, community:/\b(neighbou?rs?|church|community|town|street)\b/i, alone:/\b(alone|by myself|at night)\b/i};
var CASC_SIDES=['partner','family','friends','community','coworkers','alone'];
var CASC_N=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
var CASC_T=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function cascNum(n){return n<20?CASC_N[n]:n<100?CASC_T[Math.floor(n/10)]+(n%10?'-'+CASC_N[n%10]:''):String(n);}
function cascAt(b){return 'the '+CASC_NAME[b];}
function cascYour(b){return 'your '+CASC_NAME[b];}
function cascList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
/* the person's own line turned to face them: I and my become you and your. Used only on the part after "when" */
function cascYou(s){
 return String(s).replace(/\bI['\u2019]m\b/g,'you\u2019re').replace(/\bI am\b/g,'you are').replace(/\bI was\b/g,'you were').replace(/\bI['\u2019]ve\b/g,'you\u2019ve').replace(/\bI['\u2019]ll\b/g,'you\u2019ll').replace(/\bI['\u2019]d\b/g,'you\u2019d')
  .replace(/\bI\b/g,'you').replace(/\bmyself\b/gi,'yourself').replace(/\bmy\b/gi,'your').replace(/\bmine\b/gi,'yours').replace(/\bme\b/gi,'you');}
/* what each point holds, by feeling: the heaviest first, its share of the point, and the address holding most of it */
function cascFeels(r){
 var out={};
 BANDS.forEach(function(b){
  var by={}, sum=0;
  if(r&&!r.unread)W.forEach(function(n){if(n.b!==b||!n.cf||!(n.sq>0))return; sum+=n.sq;
   var x=by[n.cf]=by[n.cf]||{nm:n.cf,sq:0,top:null}; x.sq+=n.sq; if(!x.top||n.sq>x.top.sq)x.top=n;});
  var L=Object.keys(by).map(function(k){return by[k];}).sort(function(a,c){return c.sq-a.sq;}), t=L[0];
  out[b]=t&&sum>=.5?{nm:t.nm,share:t.sq/sum,sq:t.sq,sum:sum,at:t.top.i,all:by}:null;});
 return out;}
/* how much of what leaves the root gets past each point, root first */
function cascClimb(r){
 var f=1, out=[];
 (r.seats||[]).forEach(function(s){f*=(s.pass==null?1:s.pass); out.push(f);});
 return out;}
/* where the person's own words put a feeling: [{t, b, line, cut}], newest last. Named in the words only, never filled in */
function cascSaid(p,F){
 var out=[], ents=(p&&p.story&&Array.isArray(p.story.entries))?p.story.entries:[];
 ents.forEach(function(e){
  if(!e||typeof e.text!=='string'||!e.text||(typeof srcSafe==='function'&&srcSafe(e.text)))return;
  var ps, marks; try{ps=storyPlace(parseStory(e.text,e.verdicts),e.placed); marks=marksOf(e.text,ps);}catch(x){return;}
  var at={}; (ps.imprints||[]).forEach(function(im){if(im&&!im.inferred&&im.fetter===F)at[im.band]=(at[im.band]||0)+(im.amt||0);});
  Object.keys(at).forEach(function(b){
   var m=(marks||[]).filter(function(x){return x&&x.bn===b&&!x.neg&&!x.other&&!x.coh&&!x.question&&!x.guess&&(!x.fet||x.fet===F);})[0];
   out.push({t:e.t||null, b:b, amt:at[b], line:m?insOwnLine(e.text,m.s,m.e):'', cut:m?cascCut(e.text,m.s,m.e):''});});});
 return out.sort(function(a,c){return String(a.t||'').localeCompare(String(c.t||''));});}
/* the part of a sentence that carries the feeling: from the word itself, when the person only said "I was" before it, to the
   last joined clause. Their own letters, cut and never changed; the whole sentence where it does not cut cleanly */
function cascCut(t,s,e){
 var q=insOwnLine(t,s,e); if(!q)return '';
 var w=String(t).slice(s,e), i=q.indexOf(w); if(i<0)return q;
 var c=/^(I was|I am|I'm|I\u2019m|I felt|I feel)( so| very| really)? $/i.test(q.slice(0,i))?q.slice(i):q;
 var j=c.lastIndexOf(', and ');
 if(j>0&&insWords(c.slice(0,j))>=6)c=c.slice(0,j)+'.';
 return c;}
function cascQ(s){return '\u201c'+s+(/[.!?]$/.test(s)?'':'.')+'\u201d';}
/* the person's line for who they are becoming, as a heading */
function cascWho(be){
 var t=String(be||'').trim().replace(/\.+$/,''); if(!t)return '';
 if(/^(someone|somebody|a|an|the)\b/i.test(t))return 'You\u2019re becoming '+t.charAt(0).toLowerCase()+t.slice(1)+'.';
 return 'You\u2019re becoming this: \u201c'+t+'.\u201d';}
function cascPair(P,b,feel){
 P=(P||[]).filter(function(x){return x&&String(x.be||'').trim();});
 return P.filter(function(x){return x.seat===b;})[0]
  ||P.filter(function(x){return b&&feel[b]&&feel[x.seat]&&feel[x.seat].nm===feel[b].nm;})[0]||P[0]||null;}
/* the work done, in words: wholeOf's own counts */
function cascDone(w){
 if(!w||!w.n||w.reason!=='read')return '';
 var b=[];
 if(w.n.R)b.push(cascNum(w.n.R)+(w.n.R===1?' line':' lines')+' released');
 if(w.n.I)b.push(cascNum(w.n.I)+(b.length?'':w.n.I===1?' line':' lines')+' reframed');
 if(w.n.D)b.push(cascNum(w.n.D)+(w.n.D===1?' day':' days')+' practiced');
 return b.length?insCap1(b.join(', '))+'.':'';}
function cascAct(p,pair){
 var S0=(p&&p.purpose&&p.purpose.sides)||{}, L=CASC_SIDES.filter(function(k){return (S0[k]||[]).some(function(x){return x&&String(x).trim();});});
 if(!L.length)return '';
 var t=pair?String(pair.be||'')+' '+String(pair.notbe||''):'';
 var k=L.filter(function(x){return CASC_SIDE[x].test(t);})[0]||L[0];
 var a=String(S0[k].filter(function(x){return x&&String(x).trim();})[0]).trim().replace(/\.+$/,'');
 return /^(I|I['\u2019]\w+)\b/.test(a)?a+'.':a.charAt(0).toLowerCase()+a.slice(1)+'.';}
/* the lowest answered law at a point, or anywhere: {nm, v, tied} */
function cascLaw(b){
 var L=SI.filter(function(l){return (!b||l.b===b)&&insLawRead(l.nm)&&isFinite(S.law[l.nm]);}).sort(function(x,y){return S.law[x.nm]-S.law[y.nm];});
 if(!L.length)return null;
 return {nm:L[0].nm, b:L[0].b, v:S.law[L[0].nm], tied:L.filter(function(l){return Math.abs(S.law[l.nm]-S.law[L[0].nm])<.05;}).map(function(l){return l.nm;})};}
function cascShare(x){return x>=.95?'It\u2019s nearly everything held here.':x>=.6?'It\u2019s most of what\u2019s held here.':x>=.44?'It\u2019s about half of everything held here.'
 :x>=.3?'It\u2019s about a third of everything held here.':'It\u2019s the largest part of what\u2019s held here.';}
/* ---------- the climb, in words ---------- */
function cascClimbStep(r,b){
 var up=cascClimb(r), k=b?BANDS.indexOf(b):6, s=r.seats||[], top=b||'Crown';
 if(b==='Root'&&s[0]&&s[0].pass>=.95)return {k:'climb',ic:'up',b:'The climb starts here.',t:'Your root lets all of it through, so everything above it gets fed.'};
 if(up[k]>=.95)return {k:'climb',ic:'up',b:'The climb is clear.',t:'What rises from your root gets all the way to '+cascYour(top)+'.'};
 var low=null; s.slice(0,k+1).forEach(function(x){if(!low||x.pass<low.pass)low=x;});
 var n=Math.round(up[k]*100), far=n<1?'Almost none of what rises from your root':'Of every 100 parts that rise from your root, '+n;
 if(low.seat===b)return {k:'climb',ic:'up',b:'The climb slows here.',t:far+(n===1?' gets':' get')+' past '+cascYour(b)+'.'};
 return {k:'climb',ic:'up',b:'The climb slows at '+cascYour(low.seat)+'.',t:far+(n===1||n<1?' gets':' get')+' as far as '+cascYour(top)+'.'};}
function cascLawStep(b,held){
 var l=cascLaw(b); if(!l)return null;
 var at=b||l.b, nm=l.nm, X=CASC_LAW[nm], two=b&&l.tied.length>1;
 var is=two?cascList(l.tied)+' sit equally low at '+cascYour(at):nm+' is the lowest thing '+(b?'at '+cascYour(at):'in you, at '+cascYour(at));
 if(l.v<4)return {k:'law',ic:'law:'+nm,b:X[0],t:is+', so '+X[1]+'.',n:X[2],v:l.v};
 if(l.v<7)return {k:'law',ic:'law:'+nm,b:'Then it wavers.',t:is+'. '+(two?'They hold on some days and slip':'It holds on some days and slips')+' on others.',n:'wavering',v:l.v};
 return {k:'law',ic:'law:'+nm,b:'Nothing shuts it here.',t:'Even '+(two?cascList(l.tied):nm)+', the lowest thing '+(b?'at '+cascYour(at):'in you')+(two?', are':', is')+' open.',n:'',v:l.v};}
/* ============================================================
   cascadeRead(o) -> {state, nums, at, disc, who, under, steps, go}
   o: r (computeSeen), p (the record), b (a point, or null for Whole), side
   ('becoming' | 'releasing'), bec (avatarBecoming), sub ({nm, v, sab} or null)
   ============================================================ */
function cascadeRead(o){
 var r=o.r, p=o.p, b=o.b||null, up=o.side!=='releasing';
 if(!r||r.unread)return {state:'unread', nums:[], at:null, steps:[], go:null,
  who:'Nothing is read yet.', under:'Answer a few questions and your seven points start to fill.'};
 var feel=cascFeels(r), row=b?insSeatRow(r,b):null, P=(p&&p.avatar&&p.avatar.pairs)||[], steps=[], out={state:'read', b:b, side:up?'becoming':'releasing'};
 var cq=Math.round(r.CQ), pct=o.bec?o.bec.pct:null;
 /* Whole reads the feeling holding most charge over the seven points, and the point where it holds most */
 var tot={}, all=0, W0=null;
 BANDS.forEach(function(x){if(!feel[x])return; all+=feel[x].sum; Object.keys(feel[x].all).forEach(function(f){var q=feel[x].all[f], t=tot[f]=tot[f]||{nm:f,sq:0,b:null,m:0,at:0}; t.sq+=q.sq; if(q.sq>t.m){t.m=q.sq; t.b=x; t.at=q.top.i;}});});
 Object.keys(tot).forEach(function(f){if(!W0||tot[f].sq>W0.sq)W0=tot[f];});
 var F=b?(feel[b]?feel[b].nm:null):(W0?W0.nm:null), same=F?BANDS.filter(function(x){return feel[x]&&feel[x].nm===F;}):[];
 var heavy=(r.seats||[]).slice().sort(function(x,y){return y.weight-x.weight;})[0]||null;
 out.feel=F; out.same=same; out.from=b||(W0?W0.b:null);
 var sr=(r.seats||[]).filter(function(x){return x.ig!=null;}).sort(function(x,y){return x.ig-y.ig;});
 out.at=b?(row&&row.ig!=null?[[Math.round(row.ig*100),'at '+cascAt(b)]]:null)
  :(sr.length>1?[[Math.round(sr[sr.length-1].ig*100),'at '+cascAt(sr[sr.length-1].seat)+', your highest'],[Math.round(sr[0].ig*100),'at '+cascAt(sr[0].seat)+', your lowest']]:null);
 var said=F?cascSaid(p,F):[], cnt={};
 said.forEach(function(x){cnt[x.b]=cnt[x.b]||{b:x.b,n:0,a:0}; cnt[x.b].n++; cnt[x.b].a+=x.amt;});
 var src=Object.keys(cnt).map(function(k){return cnt[k];}).sort(function(x,y){return y.n-x.n||y.a-x.a;})[0]||null;
 var inSrc=src?said.filter(function(x){return x.b===src.b;}):[];
 if(o.sub)steps.push(up?{k:'sub',ic:'sub:'+o.sub.nm,b:'Your '+o.sub.nm+' stands here.',t:'It '+o.sub.v+'.'}
  :o.sub.sab?{k:'sub',ic:'sub:'+o.sub.nm,b:'The '+o.sub.sab+' pulls your '+o.sub.nm+' down.',t:'It is running now.'}
  :{k:'sub',ic:'sub:'+o.sub.nm,b:'Your '+o.sub.nm+' stands here.',t:'Nothing is pulling it down right now.'});
 if(up){
  out.nums=[[String(cq),'Coherence'+(r.tier?', '+r.tier:'')]]; if(pct!=null)out.nums.push([pct+'%','there']);
  var pair=cascPair(P,b,feel);
  out.who=pair?cascWho(pair.be):'You haven\u2019t said who you\u2019re becoming yet.';
  out.under=cascDone(o.bec&&o.bec.whole)||'Nothing released or practiced yet.';
  out.through=!!(row&&row.ig!=null&&b&&o.through);
  if(out.through)steps.push({k:'through',ic:'ok',b:'Through.',t:'What you set out to change at '+cascYour(b)+' has cleared.'});
  steps.push(cascClimbStep(r,b));
  var L=cascLawStep(b), q=said.length?said[said.length-1]:null;
  if(L){if(L.v<7&&q&&(q.cut||q.line))L.t+=' You wrote: '+cascQ(q.cut||q.line); steps.push(L);}
  if(F){
   var n=L&&L.n, fn=insNoun(F), oth=same.filter(function(x){return x!==b;}).sort(function(x,y){return feel[y].share-feel[x].share;})[0];
   if(b)steps.push(oth?{k:'feel',ic:'feel:'+F,at:oth,b:(n?'That '+n:'What\u2019s held here')+' runs on '+fn+',',t:'and '+cascYour(oth)+' runs on the same '+fn+'. When it wakes in one, it wakes in the other. When it eases, both get lighter.'}
    :{k:'feel',ic:'feel:'+F,at:b,b:(n?'That '+n:'What\u2019s held here')+' runs on '+fn+'.',t:'No other point of yours runs on it. When it eases here, the whole climb gets lighter.'});
   else steps.push(same.length>1?{k:'feel',ic:'feel:'+F,at:W0.b,b:insCap1(fn)+' runs through it,',t:'at '+cascList(same.map(cascYour))+'. When it wakes in one, it wakes in the others. When it eases, they all get lighter.'}
    :{k:'feel',ic:'feel:'+F,at:W0.b,b:insCap1(fn)+' holds the most,',t:'and most of it sits at '+cascYour(W0.b)+'. When it eases there, the whole climb gets lighter.'});}
  else if(b)steps.push({k:'clear',ic:'ok',b:insCap1(cascYour(b))+' is clear.',t:'Nothing is held here right now.'});
  var act=cascAct(p,pair);
  out.go={kind:'practice', b:b||(heavy&&heavy.seat)||'Root', lead:'Today:', say:act, pair:!!pair};}
 else{
  var w=b?row:heavy, at=b||(heavy&&heavy.seat), ix=b?(feel[b]&&feel[b].at):(W0&&W0.at);
  out.nums=[[String(Math.round((w?w.weight:0)*100)),'of 100 held at '+cascAt(at)],[String(cq),'Coherence']];
  if(!b)out.at=heavy&&heavy.ig!=null?[[Math.round(heavy.ig*100),'at '+cascAt(heavy.seat)]]:null;
  if(!F){
   out.who='Nothing is held here.'; out.under=b&&heavy&&heavy.weight>=.005&&heavy.seat!==b?'Most of what you hold sits at '+cascYour(heavy.seat)+'.':'';
   steps.push(cascClimbStep(r,b));
   out.go=b&&heavy&&heavy.seat!==b&&feel[heavy.seat]?{kind:'seat',b:heavy.seat,lead:'Next:',say:'go where it sits.'}:null;
   out.steps=steps; return out;}
  var f=insNoun(F), fr=b||W0.b;
  out.who=insCap1(f)+(b?', in '+cascAt(b)+'.':same.length>1?', in '+cascNum(same.length)+' of your points.':', most of all in '+cascAt(W0.b)+'.');
  out.under=b?cascShare(feel[b].share):cascShare(W0.sq/all).replace('held here','you hold').replace('\u2019s you hold',' you hold');
  if(src){
   var pr=P.filter(function(x){return x&&x.seat===src.b&&/\bwhen\b/i.test(String(x.notbe||''));})[0], wh=pr?' when '+cascYou(String(pr.notbe).replace(/^[\s\S]*?\bwhen\b\s*/i,'').trim().replace(/\.+$/,'')):'';
   var q1=inSrc.filter(function(x){return x.line;})[0], dy=q1?insDay(q1.t):'';
   steps.push({k:'wake',ic:'seat:'+src.b,at:src.b,b:src.b===b?'It wakes here'+(wh?'':'.'):'It wakes at '+cascYour(src.b)+(wh?'':'.'),
    t:(wh?wh.slice(1)+'.':'')+(q1?(wh?' ':'')+(dy?'On '+dy+' you wrote: ':'You wrote: ')+cascQ(q1.line):'')});}
  else steps.push({k:'wake',ic:'seat:'+fr,at:fr,b:'It sits at '+cascYour(fr)+'.',t:'Nothing you\u2019ve written yet shows what wakes it.'});
  var D=CASC_DOES[ix];
  if(D)steps.push({k:'does',ic:'seat:'+fr,at:fr,b:(src&&BANDS.indexOf(src.b)<BANDS.indexOf(fr)?'By '+cascAt(fr)+' it has turned into ':'At '+cascYour(fr)+' it turns into ')+D[0]+':',t:D[1]+'.'});
  var l=cascLaw(fr);
  if(l)steps.push({k:'law',ic:'law:'+l.nm,b:l.nm+(l.v<4?' is low,':l.v<7?' holds some days,':' is open,'),t:l.v<4?'so more of it stays.':l.v<7?'so some of it stays.':'so less of it stays.'});
  if(inSrc.length>1){
   var d0=insDay(inSrc[0].t), d1=insDay(inSrc[inSrc.length-1].t);
   if(d0&&d1&&d0!==d1)steps.push({k:'round',ic:'round',b:'Then it comes back round.',t:d0+', and again '+d1+'. Same '+f+', same place.'});}
  var op=(CHILD.filter(function(c){return c.nm===F;})[0]||{}).opp;
  if(op)steps.push({k:'end',ic:'end',b:'',t:'When it\u2019s metabolized here, ',e:'the other end of it is '+insNoun(op)+'.'});
  out.go={kind:'release', b:fr, i:ix, lead:'Next:', say:'release it where it sits.'};}
 out.steps=steps.filter(Boolean); return out;}
