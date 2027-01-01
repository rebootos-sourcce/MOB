/* WHAT SEAQ SAYS ABOUT ITSELF, the ears (engine/data/seaqself.js has the
   words). Plugged before every other card so "what do you do" is a purpose
   and not a menu; "what can you do" is still the menu. Each pattern is held
   whole, start to end, so a story that names the avatar opens nothing. */
var SEAQ_THE='(?:the |a |an |my |your |this |these )?';
function seaqRef(r){
 var n=SEAQ_THE+'(?:'+r.ref+')(?: (?:page|tab|screen|system|part|thing))?', p='(?:'+r.ref+') (?:page|tab|screen|system)', a='(?:the |a |an )?';
 var out=['(?:what is|what are|what\'re) '+n+' (?:for|good for|about|all about)','(?:what is|what are) the (?:purpose|point|use|idea) of '+n,'what (?:does|do) '+n+' do(?: for me)?',
  'why (?:do i need|would i (?:use|do)|do we have|is there|are there|do you have) '+n,'what (?:do|can|should) i do (?:on|in|with) '+n,'how (?:does|do) '+n+' work',
  '(?:what is|what are|explain|tell me about) '+a+p];
 if(!r.strict)out.push('(?:what is|what are|explain|tell me about) '+a+'(?:'+r.ref+')');
 return out;}
SEAQ_SELF.forEach(function(r){
 r.re=new RegExp('^(?:'+(r.ask?[r.ask]:[]).concat(r.ref?seaqRef(r):[]).concat(['(?!)']).join('|')+')$');
 r.reAfter=r.after?new RegExp('^(?:'+r.after+')$'):null;});
/* the row a question asks for, or null. self is the key of the answer just given */
function seaqAsk(t,self){
 t=String(t||'').replace(/ (?:please|again)$/,'');
 for(var i=0;i<SEAQ_SELF.length;i++){var r=SEAQ_SELF[i]; if(r.re.test(t)||(self&&r.reAfter&&r.reAfter.test(t)))return r.k;}
 if(self&&/^(?:more|more please|tell me more|go on|keep going|say more|go deeper|what else|explain more|explain that more)$/.test(t)){
  var b=self.split('|'), m=(SEAQ_BY[b[0]]||{}).more||[], seen=b.slice(1);
  for(i=0;i<m.length;i++)if(seen.indexOf(m[i])<0)return m[i];}
 return null;}
/* what is said: the ten second one when the main answer was just given */
function seaqSay(k,lately,who){
 var r=SEAQ_BY[k]; if(!r)return null;
 return {say:(who&&!lately?'I\'m SeaQ. ':'')+(lately&&r.short?r.short:r.t),go:r.go||''};}
cqPlug({id:'self',asks:[{name:'self',kind:'read',words:function(t,raw,ctx){
 var k=seaqAsk(t,ctx.self); return k&&{arg:k,who:/^who are you/.test(t)};}}]});
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{seaqAsk:seaqAsk,seaqSay:seaqSay,SEAQ_SELF:SEAQ_SELF});
