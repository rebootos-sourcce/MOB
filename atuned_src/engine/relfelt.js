/* ============================================================
   THE ANSWER TO "WHAT CHANGED?", IN PLAIN WORDS. 25 December.

   WHY THIS EXISTS. The first release ended on the coldest line in the product.
   A person said "I feel lighter", the closed list the buttons use (rvHear,
   engine/practice.js) holds "lighter" and not the sentence, so nothing was
   kept, and what they heard back was "The record shows no change in your DQ."
   They had just said something changed, and the reply was a score they had not
   asked for, telling them it had not.

   relFelt      which of five plain answers a sentence is, and the person's own
                word for it: light, better, same, worse, unsure. A sentence
                that pulls two ways, or names something else ("I cried"), is
                heard and not sorted: k is null, and nothing is guessed onto
                the record. rv is the answer it is kept as, on the list the
                buttons write.
   relFeltSay   what is said back. Their word first. Then what the record did,
                off the receipt's two figures, in weight and never as a number
                or a score's name: lighter, heavier, or not moved yet. It never
                says the record moved when it did not, and never puts the
                record up against what the person feels. Somebody who feels
                worse is not told that their record looks better.

   The number is still there for whoever asks for it (HUB_DQ).
   Pure and host free.
   ============================================================ */
var RELFELT_RV={light:'something_moved', better:'feel_different', same:'nothing_changed', worse:'heavier', unsure:'not_sure'};
var RELFELT_UNSURE=/\b(?:don't (?:really )?know|do not (?:really )?know|dont know|dunno|not (?:too |so |really |quite )?sure|unsure|no idea|no clue|(?:can't|couldn't|could not) (?:really )?(?:tell|say)|cannot (?:tell|say)|hard to (?:say|tell))\b/;
/* no difference, said as itself or as a change denied */
var RELFELT_SAME=/\b(?:(?:didn't|did not|hasn't|has not) (?:really )?(?:change|changed|do|done|move|moved)(?: (?:anything|much|a thing|a lot))?|the same|same|unchanged|no (?:real |big |major )?(?:change|different|difference|lighter|better|worse|heavier)|nothing(?: (?:really|much|has|is))*(?: (?:changed|happened|moved|shifted|different|new))?|not (?:much|a lot|any|really|that|so|very|feeling|a)?\s*(?:any |much |a bit |bit )?(?:different|lighter|better|calmer|change|changed)|(?:don't|do not|didn't|did not|can't|doesn't) (?:really )?(?:feel|notice|see)(?: any| much| a| that)*(?: (?:different|difference|lighter|better|calmer|change|thing|anything)))\b/;
var RELFELT_W={
 light:/\b(lighter|light|looser|unburdened|relieved|relief|freer|free|less heavy|not (?:as|so|that) heavy|weight (?:is |has )?(?:off|lifted|gone))\b/,
 better:/\b(better|calmer|calm|easier|clearer|softer|quieter|steadier|relaxed|peaceful|at peace|settled|different)\b/,
 worse:/\b(worse|heavier|heavy|sadder|sad|angrier|angry|anxious|scared|upset|awful|terrible|horrible|shaky|drained|tense|hurts?|hurting|bad)\b/};
var RELFELT_NOT=/\b(?:not|isn't|aren't|don't|doesn't|didn't|never|no|less|wasn't|used to|wish|if|want|wanted|should|he|she|they|they're|he's|she's|my (?!(?:whole |left |right |lower |upper )?(?:chest|head|mind|body|stomach|belly|gut|throat|neck|shoulders?|back|jaw|heart|hands?|breath|breathing|mood|face|legs?|arms?)\b)[a-z]+)\b/;
function relFelt(text){
 var t=' '+String(text==null?'':text).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim()+' ', out={k:null, word:'', rv:null};
 var put=function(k,w){out.k=k; out.word=w||''; out.rv=RELFELT_RV[k]; return out;};
 if(!t.trim())return out;
 /* numb is not the same as nothing having changed, and is not kept as it */
 if(/\bfeel(?:ing)? nothing\b/.test(t))return out;
 if(RELFELT_UNSURE.test(t))return put('unsure');
 var got=['light','better','worse'].filter(function(k){return RELFELT_W[k].test(t);});
 /* "less heavy" is light, and the heavy inside it is not a second answer */
 if(got.indexOf('light')>=0&&/\b(?:less|not (?:as|so|that)) heavy\b/.test(t)&&!RELFELT_W.worse.test(t.replace(/\b(?:less|not (?:as|so|that)) heavy\b/,'')))got=got.filter(function(k){return k!=='worse';});
 var same=RELFELT_SAME.test(t), rest=same?t.replace(RELFELT_SAME,' '):t;
 if(same)return ['light','better','worse'].some(function(k){return RELFELT_W[k].test(rest);})?out:put('same');
 if(!got.length)return out;
 /* light and better are one direction. Two directions are not sorted. */
 if(got.indexOf('worse')>=0&&got.length>1)return out;
 if(/\bbut\b/.test(t)||RELFELT_NOT.test(t.replace(/\b(?:less|not (?:as|so|that)) heavy\b/,'')))return out;
 var k=got[0]; return put(k,RELFELT_W[k].exec(t)[1]);}
/* what the record did between its two figures: down is weight come off. null
   when either is missing. Rounded the way the page prints them, so it never
   claims a move the page does not show. */
function relFeltMove(x,y){
 if(typeof x!=='number'||typeof y!=='number'||!isFinite(x)||!isFinite(y))return null;
 var a=Math.round(x*10), b=Math.round(y*10); return b<a?-1:b>a?1:0;}
function relFeltSay(f,move){
 var w=f.word&&/^(?:lighter|light|looser|relieved|freer|free|better|calmer|calm|easier|clearer|softer|quieter|steadier|relaxed|peaceful|settled|different|worse|heavier|heavy|sadder|sad|angrier|angry|anxious|scared|upset|shaky|drained|tense)$/.test(f.word)?f.word:'', W=w?w.charAt(0).toUpperCase()+w.slice(1)+'. ':'';
 var on='The weight on your record came down too.', off='Your record hasn\u2019t moved yet. That can take more than one release.', up='Your record reads a little heavier right now.';
 if(f.k==='worse')return (W||'I hear you. ')+'Thank you for telling me. Go easy. You can stop here.';
 if(f.k==='light'||f.k==='better')return (W||'I hear you. ')+(move===-1?on:move===1?up:move===0?off:'Thank you for telling me.');
 if(f.k==='same')return 'The same. That happens, and you did nothing wrong.'+(move===-1?' The weight on your record did come down.':'');
 if(f.k==='unsure')return 'That\u2019s fine. You don\u2019t have to know.'+(move===-1?' The weight on your record came down.':'');
 return 'Thank you for telling me.'+(move===-1?' The weight on your record came down.':'');}
