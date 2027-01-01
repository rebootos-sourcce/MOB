/* SEAQ PLAYS, AND KNOWS WHEN TO STOP, 1 January. The owner: "That fun, that jab." The talk he pointed at told one
   story three times and asked one question twice, and neither may happen here. Three cuts to SeaQ's line, sentence
   by sentence: a question already asked, a story already told, and a joke on a hurt. It never empties a line: what
   is left when everything goes is a short quiet one. It reads near repeats, not a story told in new words.
   o: {before: SeaQ's earlier lines, said: what they just said, hurt: this turn or the two before it hurt} */
var SEAQ_PLAY_SKIP=' the and you your was were that this they them their then there what which who when where how did does are is it its his her him she for with about have has had not but just really very even one some any all can could would will too also into out from been being than because again like said yeah okay ';
function seaqPlayWords(s){
 var seen={}; return (String(s||'').toLowerCase().replace(/[\u2019']s\b/g,'').replace(/[\u2019']/g,'').match(/[a-z0-9]{3,}/g)||[])
  .filter(function(w){return SEAQ_PLAY_SKIP.indexOf(' '+w+' ')<0;}).map(function(w){return w.slice(0,5);})
  .filter(function(w){return !seen[w]&&(seen[w]=1);});}
function seaqPlaySents(s){return (String(s||'').match(/[^.!?]+[.!?]*["\u201d\u2019']?/g)||[]).map(function(x){return x.trim();}).filter(Boolean);}
function seaqPlayPlain(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
var SEAQ_PLAY_JOKE=/\b(?:ha|haha\w*|heh|lol|jinx|kidding|joke|at least)\b|\blike an? \w|!/i;
function seaqPlayAsked(s,earlier){
 var w=seaqPlayWords(s), head=seaqPlayPlain(s).split(' ')[0];
 return earlier.some(function(e){
  if(!/\?\s*$/.test(e))return false;
  if(seaqPlayPlain(e)===seaqPlayPlain(s))return true;
  var v=seaqPlayWords(e), both=w.filter(function(x){return v.indexOf(x)>=0;}).length;
  return both>0&&head===seaqPlayPlain(e).split(' ')[0]&&both/Math.min(w.length,v.length)>=0.67;});}
function seaqPlayTold(s,before,said){
 var mine=seaqPlayWords(said), w=seaqPlayWords(s).filter(function(x){return mine.indexOf(x)<0;});
 return before.some(function(t){var v=seaqPlayWords(t), both=w.filter(function(x){return v.indexOf(x)>=0;}).length;
  return both>=3&&both/w.length>=0.5;});}
function seaqPlay(line,o){
 o=o||{}; var before=(o.before||[]).map(String), said=String(o.said||''), cuts=[], keep=[];
 /* asked to say it again, it may */
 var again=/\?|\b(?:again|repeat|say that)\b/i.test(said);
 var earlier=[]; before.forEach(function(t){earlier=earlier.concat(seaqPlaySents(t));});
 seaqPlaySents(line).forEach(function(s){
  var why=o.hurt&&SEAQ_PLAY_JOKE.test(s)?'play: a joke on a hurt'
   :/\?\s*$/.test(s)?(seaqPlayAsked(s,earlier)?'play: asked already':'')
   :!again&&seaqPlayTold(s,before,said)?'play: told already':'';
  if(why)cuts.push({s:s,why:why}); else keep.push(s);});
 if(!keep.length&&cuts.length)keep=[o.hurt?'Oh. I\u2019m with you.':'Go on.'];
 return {line:keep.join(' '), cuts:cuts};}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{seaqPlay:seaqPlay});
