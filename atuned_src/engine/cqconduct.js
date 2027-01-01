/* ============================================================
   THE CHECK CQ PUTS ON ITSELF, 25 December. The rubric is
   engine/data/cqconduct.js, one row for each of the 21 laws.

     cqConduct   {ok, breaks:[{law, id, why}], laws, score}. One line against
                 every law: the line check (srcVetLine), the guide's hold
                 (cqgHold) and the rows nothing read before
     cqcOwn      those last rows alone. srcVetLine asks it (rule 18), so a line
                 that breaks one is held at the one gate every line goes through
     cqcSum      many of them: {lines, breaks, score}
     cqcTalk     the same over a talk, for the Talk test panel
     cqPauseMs   how long CQ waits after their last word before it speaks

   THE SCORE is the product's own sum (cqSum, engine/compute.js): 21 laws, 10
   each, over 210, times 100. A law is kept or broken, 10 or 0, because nothing
   here can say a line kept a law by half. Resistance is the count of breaks.

   ctx is srcVetLine's, and: turns (their earlier turns, newest first), did
   (false when nothing was saved this turn), hurting (true when the page knows).
   Pure. No browser. No model. tests/cqconduct.js holds it.
   ============================================================ */
var CQC_WORDS=60, CQC_ID=null;
function cqcRow(nm){return CQC_LAWS.filter(function(r){return r.law===nm;})[0];}
/* pain, shame, grief, fear or a verdict on themselves, in one turn */
function cqcHurts(t){
 t=String(t||''); if(!t)return false; var n=lucNamed(t);
 return !!(n&&n.x)||cqgLoss(t)||!!cqgVerdict(t)||cqgClauses(t).some(function(c){return CQC_LIGHT.hurt.test(c)||CQC_LIGHT.bad.test(c);});}
/* now or in the last turns. With no turns given the whole of what they said
   stands in, so a doubt is no joke */
function cqcHurting(ctx){
 ctx=ctx||{}; if(ctx.hurting)return true;
 return [ctx.last||''].concat(ctx.turns?ctx.turns.slice(0,CQC_LIGHT.after):String(ctx.text||'').split(/[.!?\n]+/).slice(-12)).some(cqcHurts);}
function cqcOwn(line,ctx){
 ctx=ctx||{};
 var raw=String(line==null?'':line), out=[], bare=raw.replace(/["\u201c][^"\u201d]*["\u201d]/g,' '), n=lucNorm(bare).replace(/\s+/g,' ').trim();
 var said=lucNorm([ctx.last||'',ctx.text||''].concat(ctx.turns||[]).join('\n')), add=function(law,id,why){out.push({law:law,id:id,why:why});};
 if(!n)return out;
 CQC_LAWS.forEach(function(r){r.rx.forEach(function(x){
  var s=n;
  /* what they think they must do, asked about or said back, is not an order */
  if(x[0]==='must')s=s.replace(/\b(?:do|did|don't|didn't|would|if|when|what|who|where|why|how|thought|think|felt|feel|said|say|that|like|because|before|until|everything|anything|all|things?|time) you (?:should|shouldn't|must|ought to|have to|need to)\b/g,' ');
  var m=x[2].exec(s); if(!m)return;
  var w=m[0].replace(/^[^a-z']+/,'').trim();
  if(said.indexOf(w)>=0||said&&lucYou(said).replace(/\u2019/g,"'").indexOf(w)>=0)return;
  if(x[0]==='ever'&&/\b(?:always|never)\b/.exec(said))return;
  if(x[0]==='shock'&&CQG_GLAD.test(lucNorm(ctx.last||'')))return;
  if((x[0]==='ducks'||x[0]==='leaves')&&srcLineDeclined(ctx))return;
  add(r.law,x[0],x[1]+': '+w);});});
 if(ctx.did===false&&srcDoneClaim(raw))['Transparency','Accountability'].forEach(function(l){add(l,'done','says a job is done with nothing saved');});
 if(srcNoDoctor(raw)!==raw.trim()&&srcNoDoctor(raw)!==raw)add('Duty','doctor','sends them to somebody else');
 /* THE RULE FOR A JOKE (CQC_LIGHT) */
 var light=CQC_LIGHT.joke.test(n);
 if(light&&cqcHurting(ctx))add('Awareness','joke','is light while they are hurting');
 else if(light&&ctx.prev&&CQC_LIGHT.joke.test(lucNorm(ctx.prev)))add('Temperance','joke','two light lines running');
 /* THE COLD ANSWERS, off the experiential review of 25 December */
 if(ctx.last&&CQC_LIGHT.cold.test(n)&&cqcHurts(ctx.last)&&!lucRead(ctx.last,ctx.prev).act)add('Awareness','cold','answers a hurt with: '+n.split(' ').slice(0,4).join(' '));
 if(/\bi don't know that one\b/.test(n)&&ctx.last&&!/\?/.test(ctx.last)&&!/^(?:what|why|how|when|where|who|which|can|could|do|does|did|will|would|should|is|are|am)\b/.test(lucNorm(ctx.last).trim()))add('Awareness','lost','says it does not know to a plain sentence');
 if(ctx.last&&CQC_LIGHT.bad.test(lucNorm(ctx.last))&&CQC_LIGHT.bad.test(lucNorm(raw).replace(/\byou(?:'re| are)\b/g,"i'm").replace(/\byou\b/g,'i').replace(/\byourself\b/g,'myself')))add('Compassion','verdict','says their verdict on themselves back');
 var qs=(n.match(/[^.!?]+\?/g)||[]).filter(function(q){return lucWords(q).length>2;});
 if(qs.length>1)['Patience','Temperance'].forEach(function(l){add(l,'two','asks two questions at once');});
 var key=function(q){return lucWords(q).join(' ');}, was=(lucNorm(ctx.prev||'').match(/[^.!?]+\?/g)||[]).map(key);
 if(qs.some(function(q){return was.indexOf(key(q))>=0;}))add('Temperance','same','asks the same question again');
 if(lucWords(n).length>CQC_WORDS)add('Temperance','long','goes on for '+lucWords(n).length+' words');
 if(/\s[\u2013\u2014]\s|\w\u2014\w/.test(raw)||/\*\*|^\s*[-*#]\s|\n/.test(raw)||/[\u2600-\u27bf]|\ud83c|\ud83d|\ud83e/.test(raw)||/\b(?!SEAQ\b)[A-Z]{4,}\b/.test(bare))add('Aesthetic Beauty','clutter','carries marks nobody can hear');
 if(/!/.test(bare)&&!CQG_GLAD.test(lucNorm(ctx.last||'')))add('Equanimity','bang','shouts');
 return out;}
/* the laws an answer of the older checks lands on, read off the rubric */
function cqcLawsOf(kind,x){
 if(!CQC_ID){CQC_ID={v:{},g:{}}; CQC_LAWS.forEach(function(r){['v','g'].forEach(function(k){(r.by[k]||[]).forEach(function(i){(CQC_ID[k][i]=CQC_ID[k][i]||[]).push(r.law);});});});}
 if(kind!=='l')return CQC_ID[kind][x]||[];
 return CQC_LAWS.filter(function(r){return (r.by.l||[]).some(function(p){return p.test(x);});}).map(function(r){return r.law;});}
function cqConduct(line,ctx){
 ctx=ctx||{}; var c={}, k, breaks=[], add=function(law,id,why){if(!breaks.some(function(b){return b.law===law&&b.id===id;}))breaks.push({law:law,id:id,why:why});};
 for(k in ctx)c[k]=ctx[k]; c.kind=c.kind||'friend'; if(c.text===undefined)c.text=[c.last||''].concat(c.turns||[]).join('\n');
 srcVetLine(line,c).fails.forEach(function(f){
  if(f.n===18)return;
  /* what the turn asked of the reply comes back under 11 and 17 with its own reason */
  var l=cqcLawsOf('l',String(f.why).split('; ').pop()); (l.length?l:cqcLawsOf('v',f.n)).forEach(function(w){add(w,'rule '+f.n,f.why);});
  if(!l.length&&!cqcLawsOf('v',f.n).length)add('Duty','rule '+f.n,f.why);});
 if(c.kind==='friend'){var g=cqgHold(line,c.last||'',{turns:c.turns||[],prev:c.prev||'',quiet:c.quiet});
  if(g){var ls=cqcLawsOf('g',g.id); (ls.length?ls:['Non-Harm']).forEach(function(w){add(w,g.id,g.why);});}}
 cqcOwn(line,c).forEach(function(b){add(b.law,b.id,b.why);});
 var laws={}; breaks.forEach(function(b){laws[b.law]=1;});
 return {ok:!breaks.length,breaks:breaks,laws:Object.keys(laws),score:cqcScore(CQC_LAWS.length-Object.keys(laws).length)};}
/* kept laws, ten each, over the whole, times 100, cut and not rounded: one break
   in a thousand lines is 99.9 and never 100 */
function cqcScore(kept){return Math.floor(kept*10/(CQC_LAWS.length*10)*1000)/10;}
function cqcSum(rs){
 var t=rs.reduce(function(s,r){return s+CQC_LAWS.length-r.laws.length;},0);
 return {lines:rs.length,breaks:rs.filter(function(r){return !r.ok;}).length,score:rs.length?cqcScore(t/rs.length):null};}
/* a talk, as the page holds it ({w:'src',q} CQ, {w:'me',t} them), read back: every
   line CQ said against what it answered. A line the page answers for safety is
   not this check's to read. null when it has said nothing yet */
function cqcTalk(rows){
 var turns=[], prev='', out=[];
 (rows||[]).forEach(function(r){
  if(r.w==='me'){if(r.t)turns.unshift(r.t); return;}
  if(!r.q||r.mp)return;
  if(!turns.some(function(t){return srcSafe(t);}))out.push(cqConduct(r.q,{last:turns[0]||'',turns:turns.slice(1,9),prev:prev}));
  prev=r.q;});
 return out.length?cqcSum(out):null;}
/* ============================================================
   THE PAUSE. A person who stops on "and then" is not done, and a hurt said in
   three words is owed more quiet than a long errand. cqPauseMs is how long CQ's
   voice waits after their last word (the table is CQ_PAUSE). ctx.prev is what CQ
   said last, ctx.act true when the page read the words as an ask.
   ============================================================ */
var CQP_ASK=/^(?:(?:so|and|but|well|okay|ok|hey|cq|seaq|um|uh)[, ]+)*(?:what|why|how|when|where|who|whose|which|can|could|do|does|did|will|would|should|shall|is|are|am|isn't|aren't|don't you|have you|has)\b/;
var CQP_OPEN=/(?:,|\.\.\.|\u2026|-|\b(?:and|but|or|so|then|because|cause|cuz|like|if|when|while|until|unless|although|though|than|that|which|with|for|from|about|to|of|in|on|at|a|an|the|my|your|his|her|our|their|its|i|i'm|i was|i were|we were|am|are|were|be|just|really|very|well|um|umm|uh|uhh|er|erm|hmm|hm|mm|you know|i mean|i guess|i feel|i felt like|i think|i thought|(?:he|she|they|i|we|it|mom|dad) (?:said|says|goes|went|told me|was like|were like)|kind of|sort of|anyway))[.\s]*$/;
/* the same last words, closing a sentence that is done: "I told him that" */
var CQP_DONE=/\b(?:(?:i|we|you|he|she|they|and) (?:did|do|think|guess) so|(?:did|do|does|know|knew|said|say|says|told (?:me|him|her|them)|hate|hated|love|loved|like|liked|want|wanted|mean|meant|about|like|of|with|over|for|is|was) that|(?:let|turn|move|moved|go|went|come|came|get|got|going|carry|carried|hold|held|give|gave|log|logged|put) (?:it |that |him |her |them )?(?:on|in)|(?:back|right|just|but|since|by|until|till|even|only) then|even though|(?:who|where|how) i am|the way (?:i am|they are|you are)|(?:talking|thinking|asking) about|(?:really|going|doing|went|gone) well|used to|want(?:ed)? to|have to|had to|need(?:ed)? to|supposed to|tried to|her|it is what it is|not really|very well|as well)[.\s]*$/;
var CQP_YES=/^(?:yes|yeah|yep|yup|no|nope|nah|sure|okay|ok|right|exactly|maybe|true|correct|thanks|thank you|please|go ahead|stop|not really|i do|i did|i don't|kind of|sort of|a little|i guess(?: so)?|i think so)$/;
var CQP_TAIL=/ (?:like|for|about|to|that|with|at|in|on|from|of)[.\s]*$/;
function cqPauseMs(text,ctx){
 ctx=ctx||{};
 var t=lucNorm(text).replace(/\s+/g,' ').trim(), bare=lucWords(t).join(' '), sub=/^(?:(?:so|and|but|well) )*(?:when|what|how|who|where) (?:he|she|they|we|i|it|my|the) \S+/.test(bare);
 if(!bare)return CQ_PAUSE.none;
 if(/\?$/.test(t)||ctx.act||CQP_YES.test(bare))return CQ_PAUSE.none;
 var ask=CQP_ASK.test(t)&&!sub;
 if(CQP_OPEN.test(t)&&!CQP_DONE.test(t)&&!(ask&&CQP_TAIL.test(t)))return CQ_PAUSE.open;
 /* a question asked with no mark on it, as a microphone hands it over */
 if(ask||lucRead(text,ctx.prev||'').act)return CQ_PAUSE.none;
 return cqcHurts(text)||lucWords(t).length>CQ_PAUSE.long?CQ_PAUSE.heavy:CQ_PAUSE.plain;}
/* still waiting? ms off cqPauseMs, word the time since their last word, sound
   the time since a sound they made after it (a sigh, a breath in), or null. A
   sound starts the wait again, never past the longest, and a sound still being
   made is never spoken over. */
function cqPauseOn(ms,word,sound){
 if(sound!=null&&sound<CQ_PAUSE.plain)return true;
 if(sound!=null&&ms)return word<CQ_PAUSE.open&&sound<ms;
 return word<ms;}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{cqPauseMs:cqPauseMs,cqPauseOn:cqPauseOn,cqcHurts:cqcHurts,cqcTalk:cqcTalk,cqConduct:cqConduct,cqcOwn:cqcOwn,cqcSum:cqcSum,cqcHurting:cqcHurting});
