/* ============================================================
   CQ'S FLOWS, 22 December: a job with steps (TOPLEVEL-SYSTEMS.md, piece 1).
   Only what the quick release needs: the run sizes, and reading a
   number a person said. No browser. hostfree.py holds it.
   ============================================================ */
/* THE RUN SIZES, 24 December, his words: "20 is the minimum, 100 is the maximum",
   replacing 25, 50 and 100. The 10 he named with them is the free tier's ten new
   patterns a week (engine/plan.js), not a size, so every plan has every size. The
   one list: REL_DOSES (ui/release.js) is this array, because the page, the run and
   CQ each kept their own copy and a change to one left the others refusing it. */
var CQ_SIZES=[20,40,60,80,100];
var CQ_ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
var CQ_TENS=['twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
var CQ_NUMRX='(?:\\d{1,4}|(?:(?:a|one|two|three) )?(?:hundred|thousand)|(?:'+CQ_TENS.join('|')+')(?: (?:'+CQ_ONES.slice(1,10).join('|')+'))?|(?:'+CQ_ONES.join('|')+'))';
function cqValue(s){
 if(/^\d+$/.test(s))return +s;
 var w=s.split(' '), last=w[w.length-1];
 if(last==='hundred'||last==='thousand'){
  var m=w.length>1?({a:1,one:1,two:2,three:3})[w[0]]:1; return m*(last==='hundred'?100:1000);}
 var t=CQ_TENS.indexOf(w[0]);
 if(t>=0)return (t+2)*10+(w[1]?CQ_ONES.indexOf(w[1]):0);
 return CQ_ONES.indexOf(s);}
/* a whole turn that is a number: "fifty", "make it 25 lines", "ten please" */
/* half minutes too, 27 December: the sizes read 2.5 to 12.5 minutes since the release speed changed, and a
   size CQ offers has to be one a person can say back */
var CQ_COUNT=new RegExp('^(?:(?:make it|do|go with|i will take|i\'ll take|i want|how about|maybe)\\s+)?('+CQ_NUMRX+')( and a half| point five)?(?:\\s+(?:lines?|patterns?|minutes?|mins?|of them|of those))?(?:\\s+(?:please|now|then))?$');
function cqCount(t){var m=CQ_COUNT.exec(String(t||'')); return m?cqValue(m[1])+(m[2]?.5:0):null;}
/* a number at the end of a request: "fear 25", "with ten patterns". A small
   spoken number with no "lines" after it stays words ("the boss one"). */
var CQ_TAIL=new RegExp('^(.*?)(?:^|\\s+)(?:(?:with|for|at|of)\\s+)?('+CQ_NUMRX+')(\\s+(?:lines?|patterns?))?(?:\\s+(?:please|now|today))?$');
function cqSplitCount(rest){
 var m=CQ_TAIL.exec(String(rest||''));
 if(!m||(!m[3]&&!/^\d+$/.test(m[2])&&cqValue(m[2])<20))return {rest:rest,n:null};
 return {rest:m[1].trim(),n:cqValue(m[2])};}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{CQ_SIZES:CQ_SIZES,cqCount:cqCount,cqSplitCount:cqSplitCount});}
