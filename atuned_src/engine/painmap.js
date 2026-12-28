/* ============================================================
   THE PAIN MAP, 27 December. The owner: "If someone describes their pain to
   CQ, I want CQ to add that to their pain map." This reads the words and
   nothing else. It decides whether a turn tells of a pain in the person's
   own body, where, on which side, and what it feels like. Nothing is kept
   here: SeaQ asks first, and only a yes writes a spot (ui/painui.js).

   NEVER A GUESS. A part that could be two places ("my back", "my leg") is
   asked which. A part with two sides and no side said is asked which side.
   A pain that is sharp, new or an injury is marked quiet: it goes on the map
   and gets no story reading and no offer. No browser. hostfree.py holds it.
   ============================================================ */
var PAINMAP_MAX=200;
/* [the words a person says, the Body page region, the face, has it two sides, the noun said back] */
var PM_PARTS=[
 ['back of (?:my |the )?neck','Back of neck','back',0,'back of your neck'],
 ['back of (?:my |the )?head','Back of head','back',0,'back of your head'],
 ['back of (?:my |the )?hands?','Back of hand','back',1,'back of your %s hand'],
 ['back of (?:my |the )?knees?','Back of knee','back',1,'back of your %s knee'],
 ['back of (?:my |the )?thighs?','Back of thigh','back',1,'back of your %s thigh'],
 ['upper back','Upper back','back',0,'upper back'],
 ['(?:mid|middle)(?: of (?:my |the )?)? ?back','Mid back','back',0,'mid back'],
 ['(?:low|lower)(?: of (?:my |the )?)? ?back','Low back','back',0,'low back'],
 ['(?:head|forehead|temples?|skull)','Head','front',0,'head'],
 ['jaws?','Head','front',0,'jaw'],
 ['neck','Neck','front',0,'neck'],
 ['throat','Neck','front',0,'throat'],
 ['shoulders?','Shoulder','front',1,'%s shoulder'],
 ['(?:chest|ribs?|rib cage)','Chest','front',0,'chest'],
 ['(?:stomach|belly|abdomen|gut|solar plexus)','Abdomen','front',0,'belly'],
 ['upper arms?','Upper arm','front',1,'%s upper arm'],
 ['(?:forearms?|wrists?)','Forearm','front',1,'%s forearm'],
 ['(?:hands?|palms?|fingers?|thumbs?)','Palm','front',1,'%s hand'],
 ['hips?','Hip','front',1,'%s hip'],
 ['(?:pelvis|sacrum|tail ?bone)','Sacrum','back',0,'pelvis'],
 ['(?:butt|buttocks?|glutes?)','Buttock','back',1,'%s butt'],
 ['(?:traps?)','Trap','back',1,'%s trap'],
 ['(?:hamstrings?)','Back of thigh','back',1,'back of your %s thigh'],
 ['thighs?','Thigh','front',1,'%s thigh'],
 ['knees?','Knee','front',1,'%s knee'],
 ['shins?','Shin','front',1,'%s shin'],
 ['(?:calf|calves)','Calf','back',1,'%s calf'],
 ['ankles?','Ankle','front',1,'%s ankle'],
 ['(?:foot|feet|toes?|arch(?:es)?)','Foot','front',1,'%s foot'],
 ['heels?','Heel','back',1,'%s heel']];
/* said this way the part could be two places, so which one is asked */
var PM_VAGUE={back:'Which part of your back: upper, mid or low?',
 leg:'Which part of your leg: thigh, knee, shin, ankle or foot?',
 arm:'Which part of your arm: the upper arm or the forearm?'};
var PM_VAGUE_RX={back:'back(?! of)',leg:'legs?',arm:'(?:arms?|elbows?)'};
var PM_FEEL='tight|tightness|sharp|dull|numb|numbness|electric|heavy|stiff|sore|aching|aches|ache|burning|throbbing|tense|tingling|cramping|cramp|pinched';
var PM_PAIN=new RegExp('\\b(?:'+PM_FEEL+'|hurts?|hurting|pain|painful|headache)\\b');
/* said of somebody else, turned into a joke, or said to be over */
var PM_IDIOM=/\bpain in (?:the|my) (?:neck|butt|ass|backside)\b|\bhead over heels\b|\bcold feet\b/;
var PM_GONE=/\b(?:no longer|not|never|isn't|isnt|doesn't|doesnt|don't|dont|stopped)\b[^.]{0,24}\b(?:hurt|hurts|hurting|pain|sore|tight|ache|aching)\b|\b(?:pain|ache|tightness|soreness)\b[^.]{0,16}\b(?:gone|went away|stopped)\b/;
var PM_QUIET=/\b(?:suddenly|today|this morning|yesterday|last night|tonight|just (?:now|started)|brand new|new pain|out of nowhere|fell|fall|fallen|twisted|sprain\w*|broke|broken|bruise\w*|injur\w*|accident|crash\w*|pulled (?:a|my)|surgery|operation|swollen|swelling|bleeding|cut)\b/;
function pmNorm(t){return String(t==null?'':t).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[^a-z0-9'.!?;]+/g,' ').replace(/\s+/g,' ').trim();}
/* the word a person uses for the feeling, or '' for plain pain */
function pmFeel(c){
 var m=new RegExp('\\b('+PM_FEEL+')\\b').exec(c); if(!m)return '';
 var f=m[1];
 return f==='tightness'?'tight':f==='numbness'?'numb':f==='aches'||f==='ache'?'aching':f==='cramping'||f==='cramp'?'cramping':f;}
/* MY part, or a pain in the part. "my mom's hip" and "her knee" are not theirs */
function pmFind(c,rx){
 if(rx.indexOf('back of')===0)return new RegExp('\\bback of my (?:(left|right) )?'+rx.slice(rx.indexOf(')?')+2)+'\\b').exec(c)
   ||new RegExp('\\bmy '+rx+'\\b').exec(c);
 var mine=new RegExp('\\bmy (?:(left|right|both|whole|own|lower|upper) ){0,2}(?:side of my )?'+rx+'\\b').exec(c);
 if(mine)return mine;
 var side=new RegExp('\\b(?:(left|right) side of my |both of my )'+rx+'\\b').exec(c);
 if(side)return side;
 return new RegExp('\\b(?:hurts?|pain|ache|aching|tight(?:ness)?|sore|numb|stiff|tense|tension|heavy|burning|throbbing)(?: \\w+)? (?:in|on|at) (?:the |my )?(?:(left|right|both) )?'+rx+'\\b').exec(c)
  ||new RegExp('\\b(?:i have|i\'ve got|i got|i feel|there is|there\'s)(?: a| an| this)?(?: (?:'+PM_FEEL+'|bad|little|weird))? (?:(left|right) )?'+rx+'\\b (?:pain|ache|tightness)').exec(c);}
function pmSide(c,word){
 if(/\bboth\b/.test(c)||new RegExp('\\bmy '+word+'s\\b').test(c)&&/^(?:shoulder|hip|hand|knee|shin|ankle|thigh|forearm|trap|heel)$/.test(word)||/\bmy (?:feet|calves)\b/.test(c))return 'both';
 var m=/\b(left|right)\b(?! (?:now|after|before|away|here|there|when|since|as)\b)/.exec(c);
 return m?m[1].charAt(0):'';}
/* A REPORT OR A STORY, 28 December. A turn she asks about is answered by her and is not a turn of the talk, so
   it may only be one that says the pain and nothing else: "my left hip is tight". "My chest got tight and I could
   not breathe" is their story, and it was being taken off the entry. Every word left, once the part and the
   feeling are lifted out, has to be on this list. */
var PM_PLAIN=/^(?:i|i'm|im|i've|ive|my|the|a|an|there|there's|theres|is|are|it|it's|its|have|has|been|got|get|gets|getting|feel|feels|feeling|keeps?|really|so|very|bit|little|kind|sort|of|super|pretty|quite|still|again|now|right|left|both|side|sides|whole|own|in|on|at|and|too|also|lately|today|tonight|yesterday|this|morning|all|day|suddenly|clenched|some|lot|badly|bad|weird|just|okay|ok|um|uh|oh|well)$/;
function painBare(text){
 var t=' '+pmNorm(text).replace(/[.!?;]/g,' ')+' ';
 PM_PARTS.map(function(p){return p[0];}).concat('(?:back|head)ache','back','legs?','(?:arms?|elbows?)',PM_FEEL+'|hurts?|hurting|pain|painful')
  .forEach(function(rx){t=t.replace(new RegExp(' (?:'+rx+')(?= )','g'),' ');});
 return t.split(' ').every(function(w){return !w||PM_PLAIN.test(w);});}
/* one reading off a turn, or null when it tells of no pain of theirs */
function painRead(text){
 var parts=pmNorm(text).split(/[.!?;]+/);
 for(var i=0;i<parts.length;i++){
  var c=parts[i].trim(); if(!c||!PM_PAIN.test(c)||PM_IDIOM.test(c)||PM_GONE.test(c))continue;
  var hit=null;
  for(var j=0;j<PM_PARTS.length&&!hit;j++){var p=PM_PARTS[j];
   if(pmFind(c,p[0]))hit={row:j,w:p[4]};}
  var vague='';
  if(!hit){
   if(/\bbackache\b/.test(c))vague='back';
   else if(/\bheadache\b/.test(c)&&/\b(?:i|my)\b/.test(c))hit={row:8};
   else Object.keys(PM_VAGUE_RX).forEach(function(k){if(!vague&&pmFind(c,PM_VAGUE_RX[k]))vague=k;});}
  if(!hit&&!vague)continue;
  var all=pmNorm(text), x={feel:pmFeel(c), said:String(text).replace(/\s+/g,' ').trim().slice(0,PAINMAP_MAX), quiet:false, vague:vague};
  x.quiet=x.feel==='sharp'||PM_QUIET.test(all);
  if(hit)pmSpot(x,hit.row,c);
  else x.side=pmSide(c,'~');
  return x;}
 return null;}
function pmSpot(x,row,c){
 var p=PM_PARTS[row];
 x.vague=''; x.row=row; x.reg=p[1]; x.face=p[2];
 /* a midline part keeps a side only when one was said beside it */
 var s=pmSide(c,p[4].replace(/.*%s /,''));
 x.side=s||x.side||'';
 if(!p[3]&&x.side==='both')x.side='';
 return x;}
/* what is still to ask: 'part', 'side' or '' when it can be offered */
function painNeed(x){return x.vague?'part':(PM_PARTS[x.row][3]&&!x.side)?'side':'';}
/* "your left hip", as a person would say it back */
function painName(x){
 var p=PM_PARTS[x.row], side=x.side==='l'?'left':x.side==='r'?'right':'', nm=p[4];
 if(p[3]){
  if(x.side==='both')nm=nm.replace('%s ','').replace(/(hand|knee|thigh|shoulder|forearm|hip|trap|heel|shin|ankle|upper arm)$/,'$1s').replace(/foot$/,'feet').replace(/calf$/,'calves').replace(/butt$/,'butt');
  else nm=nm.replace('%s',side);}
 else if(side)return 'the '+side+' side of your '+nm;
 nm=nm.replace(/\s+/g,' ').trim();
 return /^back of/.test(nm)?'the '+nm:'your '+nm;}
function painAskLine(x){
 var n=painNeed(x);
 if(n==='part')return PM_VAGUE[x.vague];
 if(n==='side')return 'Is it your left or right '+PM_PARTS[x.row][4].replace(/.*%s /,'')+'?';
 return 'Add '+painName(x)+' to your pain map?';}
/* the answer to the one question, or null when the words are not an answer */
function painAnswer(x,text){
 var t=pmNorm(text).replace(/[.!?;]/g,'').trim(); if(!t||t.split(' ').length>8)return null;
 var y=Object.assign({},x), n=painNeed(x);
 if(n==='side'){
  var m=/^(?:it is |it's |its )?(?:my |the )?(left|right|both)(?: one| side| of them)?$/.exec(t)||/^(?:my |the )?(both)\b/.exec(t)||/^(?:my )(left|right)\b/.exec(t);
  if(!m)return null; y.side=m[1]==='both'?'both':m[1].charAt(0); return y;}
 if(n==='part'){
  var lead=x.vague==='back'?/^(?:it is |it's |its )?(?:my |the )?(upper|mid|middle|low|lower)(?: back| one| part)?$/.exec(t):null;
  var said=lead?(lead[1]+' back'):t.replace(/^(?:it is |it's |its )?(?:my |the )?(?:(left|right) )?/,'');
  for(var j=0;j<PM_PARTS.length;j++)if(new RegExp('^'+PM_PARTS[j][0]+'$').test(said)){
   var s=/\b(left|right)\b/.exec(t); if(s)y.side=s[1].charAt(0);
   return pmSpot(y,j,t);}
  return null;}
 return null;}
/* a spot as the record keeps it, on a yes */
function painSpot(x,now){
 var at=new Date(now||Date.now());
 var o={id:'pm'+at.getTime().toString(36)+Math.random().toString(36).slice(2,6), t:at.toISOString(), reg:x.reg, face:x.face, side:x.side, nm:painName(x), feel:x.feel, said:x.said};
 if(x.quiet)o.quiet=true;
 return o;}
/* the boundary's test for one kept spot */
function painSpotOk(r){
 return !!r&&typeof r==='object'&&typeof r.id==='string'&&r.id.length<=40&&typeof r.t==='string'&&!isNaN(Date.parse(r.t))
  &&PM_PARTS.some(function(p){return p[1]===r.reg;})&&(r.face==='front'||r.face==='back')&&['','l','r','both'].indexOf(r.side)>=0
  &&typeof r.nm==='string'&&r.nm.length<=80&&typeof r.feel==='string'&&r.feel.length<=20&&typeof r.said==='string'&&r.said.length<=PAINMAP_MAX
  &&(r.quiet===undefined||r.quiet===true);}
/* the spots gathered by place, newest told first: a place is a region and a side */
function painPlaces(list){
 var by={}, out=[];
 (list||[]).forEach(function(r){var k=r.face+':'+r.reg+':'+r.side;
  if(!by[k]){by[k]={key:k, reg:r.reg, face:r.face, side:r.side, nm:r.nm, rows:[]}; out.push(by[k]);}
  by[k].rows.push(r);});
 out.forEach(function(p){p.rows.sort(function(a,b){return Date.parse(b.t)-Date.parse(a.t);}); p.last=p.rows[0]; p.quiet=!!p.last.quiet;});
 return out.sort(function(a,b){return Date.parse(b.last.t)-Date.parse(a.last.t);});}
/* WHAT EACH OKAYED PART IS ABOUT, in the words a talk would use (PARTCHECK).
   A part with no reading is not here and is never offered on. */
var PM_ABOUT={
 'Head':/\b(?:overthink\w*|over thinking|worr(?:y|ied|ying)|on edge|on watch|on guard|should have said|not saying)\b/,
 'Neck':/\b(?:decid\w*|decision|choice|choose|choosing|which way|torn between)\b/,
 'Shoulder':/\b(?:confidence|confident|courage|brave|bravery|helpless|proud)\b/,
 'Chest':/\b(?:bracing|brace myself|brave|bravery|have to face|dreading)\b/,
 'Abdomen':/\b(?:disrespect\w*|respect|self worth|self esteem|not good enough|my power|angry|anger)\b/,
 'Palm':/\b(?:compliment|praise|accept (?:it|help)|ask for help|receiv\w*|deserv\w*|worthy)\b/,
 'Hip':/\b(?:stuck|move on|moving on|move forward|spinning|going in circles)\b/,
 'Sacrum':/\b(?:what i want|never get|express myself|say how i feel|say what i feel)\b/,
 'Mid back':/\b(?:failed|failure|failing)\b/,
 'Foot':/\b(?:direction|next step|holding me back|stopping me|putting (?:it|this) off|waiting on me)\b/};
PM_ABOUT.Trap=PM_ABOUT['Upper back']=/\b(?:responsib\w*|up to me|all on me|carrying|my share)\b/;
['Thigh','Knee','Shin','Ankle','Calf','Heel','Back of thigh','Back of knee'].forEach(function(k){PM_ABOUT[k]=PM_ABOUT.Foot;});
PM_ABOUT['Back of head']=PM_ABOUT.Head; PM_ABOUT['Back of hand']=PM_ABOUT.Palm;
/* the newest kept place whose reading the words touch, or null. A quiet place is never read */
function painTouch(text,list){
 var t=pmNorm(text); if(!t)return null;
 return painPlaces(list).filter(function(p){return !p.quiet&&PM_ABOUT[p.reg]&&PM_ABOUT[p.reg].test(t);})[0]||null;}
/* A HURT TALKED THROUGH, 28 December. A part with a reading is asked about
   first: did something happen to it. A knock or a lift means nothing is read
   into it. A no brings the one side question, as a thing to check. A sharp,
   new or injured spot is never asked, it gets no reading anyway. */
var PM_HURT_ASK='Did something happen to it, like a knock or a lift?';
var PM_HAPPENED=/\b(?:fell|fall|knock\w*|hit|bumped|banged|lift\w*|twisted|strain\w*|pulled|injur\w*|accident|crash\w*|gym|workout|training|slept (?:on it )?(?:wrong|funny))\b/;
function painReadable(x){return !!x&&!x.quiet&&!x.vague&&partCheck(PM_PARTS[x.row][1],'').length>0;}
/* 'yes' something happened, 'no' nothing did, '' the words are not an answer */
function painHappened(text){
 var t=pmNorm(text).replace(/[.!?;]/g,' ').replace(/\s+/g,' ').trim(); if(!t||t.split(' ').length>14)return '';
 if(/^(?:no|nope|nah|nothing|not that i|not really|i don't think so|i dont think so)\b/.test(t))
  return / but\b/.test(t)&&PM_HAPPENED.test(t.split(' but').pop())?'yes':'no';
 if(/\b(?:didn't|didnt|not|never|nothing)\b/.test(t))return /\bnothing (?:happened|i can think of)\b/.test(t)?'no':'';
 return PM_HAPPENED.test(t)||/^(?:yes|yeah|yep|i did|it did|something did|i think so)\b/.test(t)?'yes':'';}
/* the first question of the reading for that side */
function painCheckLine(x){
 var L=partCheck(PM_PARTS[x.row][1],x.side==='l'||x.side==='r'?x.side:'');
 return L.length?L[0].text.slice(0,L[0].text.indexOf('?')+1):'';}
/* WHAT THE TALK IS TOLD TO AIM AT for a hurt, the same order as above. st is
   what the last call handed back, or null. Returns {hint, st}. */
function painHint(st,text){
 var check=function(x){return {hint:'ask this, as a thing to check and not a finding: '+painCheckLine(x), st:null};};
 var theirs=function(x){return painName(x).replace(/\byour /g,'their ');};
 if(st&&st.side){var y=painAnswer(st.x,text); if(y&&!painNeed(y))return check(y);}
 else if(st){var a=painHappened(text);
  if(a==='yes')return {hint:'something did happen to it, so read nothing into that body part', st:null};
  if(a==='no')return painNeed(st.x)==='side'?{hint:'which side of '+theirs(st.x)+' it is, left or right. Ask only that', st:{x:st.x,side:true}}:check(st.x);}
 var x=painRead(text); if(!painReadable(x))return {hint:'', st:null};
 return {hint:'whether something happened to '+theirs(x)+', like a knock or a lift. Ask only that and read nothing into it', st:{x:x}};}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{painHint:painHint, painHappened:painHappened, painCheckLine:painCheckLine, painReadable:painReadable, painRead:painRead, painBare:painBare, painNeed:painNeed, painName:painName,
 painAskLine:painAskLine, painAnswer:painAnswer, painSpot:painSpot, painSpotOk:painSpotOk, painPlaces:painPlaces, painTouch:painTouch});
