/* ============================================================
   THE ONE DOOR TO THE AI (DECISIONS.md, 1 January). Every send whose words a
   company's AI reads or speaks goes through aiOut: talk, the listener, the
   daily reading, the written release and every spoken line. It is read here,
   on the device, with the mask (engine/mask.js): the person's own name and
   other people's become stand in first names, places, emails, long numbers
   and keys become the plain kind of thing, and what comes back has the names
   put back before anything shows it. One switch in Settings, Privacy, closes
   the door. authCall and seaqStream refuse an AI address with a body that did
   not come through here.
   ============================================================ */
var AI_PATH=/^\/v\d\/(?:talk(?:\/(?:reply|listen|probe))?|release\/write|day\/read|voice\/(?:synthesize|stream))$/;
/* fields that are switches, ids and dates and never a person's words */
var AI_FIXED=/^(?:device|provider|act|kind|voice|style|delivery|speaker|id|turnId|requestId|guide|abilities|test|do|from|k|on|at|version|lab|dayRevision)$|(?:Revision|Version)$/;
/* THE APP FILLS THEIR NAME BACK IN. Said to a server only once it has named this
   revision itself, because an older one refuses a field it does not know. Then
   the AI may write [name] and this device puts the name there. */
var AI_NAME_REV='seaq-name-1';
var AI={named:false, mask:null, pid:'', keep:null, clean:typeof WeakSet==='function'?new WeakSet():null};
function aiOn(){return devGet('aiSend')!=='off';}
function aiSet(on){var r=devSet('aiSend',on?'on':'off'); return r&&r.ok;}
/* the app's own names are not people: a sign, a law, a page */
function aiKeep(){
 if(AI.keep)return AI.keep;
 var s=new Set(), add=function(t){String(t||'').toLowerCase().split(/[^a-z']+/).forEach(function(w){if(w.length>1)s.add(w);});};
 add('aries taurus gemini cancer leo virgo libra scorpio sagittarius capricorn aquarius pisces rat ox tiger rabbit dragon snake horse goat monkey rooster dog pig wood fire earth metal water air yin yang sun moon rising ascendant mercury venus mars jupiter saturn uranus neptune pluto seaq atuned source cq sq dq life path soul urge coherence');
 var each=function(f){try{f();}catch(e){}};
 each(function(){Object.keys(SRC_PLAIN).forEach(function(k){Object.keys(SRC_PLAIN[k]).forEach(add);});});
 each(function(){SINAMES.forEach(add);});
 each(function(){ARCH.forEach(function(a){add(a&&a.nm);});});
 each(function(){DOMAINS.forEach(function(d){add(d&&d.nm);});});
 each(function(){TABDEF.forEach(function(t){add(t.label||t.nm);});});
 each(function(){Object.keys(K2BAND).forEach(function(k){add(K2BAND[k]);});});
 each(function(){W.forEach(function(n){add(n.k); add(n.cf); add(n.b);});});
 return (AI.keep=s);}
/* the app's names of two words and more, and a law before what is read of it:
   set aside whole while the mask reads, so no part of one is taken for a name */
function aiPhrases(){
 if(AI.phrase)return AI.phrase;
 var s={}, add=function(t){t=String(t||''); if(/[ -]/.test(t))s[t]=1;}, each=function(f){try{f();}catch(e){}};
 each(function(){W.forEach(function(n){add(n.n); add(n.k); add(n.cf);});});
 ['Sol Star','Stellar Gateway','Earth Star','Gaia Gateway','God Wrestler','One-Upper','Chinese year'].forEach(add);
 var list=Object.keys(s).sort(function(a,b){return b.length-a.length;}).map(reEsc);
 each(function(){list.push('(?:'+SINAMES.map(reEsc).join('|')+')(?= is (?:open|shut|closed|half|mostly|nearly|partly)\\b)');});
 return (AI.phrase=new RegExp('\\b(?:'+list.join('|')+')(?![a-z])','g'));}
function reEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
/* THEIR OWN NAME is a plain blank, filled again on this device. A name that
   is also a word (Will, May, Grace) is a name only where it is used as one:
   spoken to, said to be theirs, or capital inside a sentence. */
function aiOwnNames(){
 var p=typeof CURP!=='undefined'&&CURP, w=(p&&p.who)||{}, all=[w.first,w.middle,w.last], out=[];
 try{all.push(cqCallName());}catch(e){}
 if(p&&p.name&&SRC_MODEL_NOT_NAMES.indexOf(String(p.name).trim().toLowerCase())<0)all.push(p.name);
 all.forEach(function(n){String(n||'').split(/[\s,]+/).forEach(function(x){
  x=x.toLowerCase(); if(x.length>1&&x.indexOf('@')<0&&out.indexOf(x)<0)out.push(x);});});
 return out;}
function aiOwnOut(v){
 aiOwnNames().forEach(function(low){
  var re=new RegExp('(?<![\\p{L}\\p{N}])'+reEsc(low)+'(?![\\p{L}\\p{N}])','giu');
  var word=MASK_NM.amb.has(low)||maskEveryday(low);
  v=v.replace(re,function(m,at,all){
   if(!word)return '[name]';
   var before=all.slice(0,at), after=all.slice(at+m.length);
   if(/\b(?:i am|i'm|i\u2019m|my name is|call me|called me|it's|it\u2019s|this is|dear|hi|hey)\s+$/i.test(before))return '[name]';
   if(m.charAt(0)===m.charAt(0).toLowerCase())return m;
   if(/,\s*$/.test(before)&&/^\s*(?:[,.!?;:]|$)/.test(after))return '[name]';
   var starts=!before.trim()||/[.!?\n]["'\u2019\u201d]?\s*$/.test(before);
   if(starts)return /^,/.test(after)?'[name]':m;
   return /\b(?:in|on|of|since|until|by|next|last|this)\s+$/i.test(before)&&low==='may'?m:'[name]';});});
 /* and what their birth would give away, where it is written out */
 var born=typeof CURP!=='undefined'&&CURP&&CURP.who&&CURP.who.born;
 var town=String((born&&born.place)||'').split(',')[0].trim();
 if(town.length>2)v=v.replace(new RegExp('(?<![\\p{L}])'+reEsc(town)+'(?![\\p{L}])','giu'),'my town');
 if(/\bborn\b/i.test(v))v=v.replace(/\b\d{1,2}[:.]\d{2}\s*(?:[ap]\.?m\.?(?![a-z]))?|\b\d{1,2}\s*[ap]\.?m\.?(?![a-z])/gi,'a time');
 return v;}
/* one table a person a talk, in page memory only */
function aiTable(fresh){
 var p=typeof CURP!=='undefined'&&CURP, id=p?String(p.id):'';
 if(fresh||!AI.mask||AI.pid!==id){AI.mask=maskMake([]); AI.mask.keep=aiKeep(); AI.pid=id;
  /* their own name is never handed out as somebody else's stand in */
  var who=p&&p.who||{}; AI.mask.mine=new Set(String([who.first,who.middle,who.last,p&&p.name].join(' ')).toLowerCase().split(/[^a-z']+/).filter(Boolean));}
 return AI.mask;}
/* a spoken line cannot have a name put back into it, so the name is left out */
function aiSpoken(T,text){
 var out=maskAll(T,[text],[false],true)[0].replace(/,?\s*\[name\](?:['\u2019]s)?/g,'');
 T.to.forEach(function(stand,real){
  var re=new RegExp('(\\b(?:'+MASK_KIN.source.replace(/^\^\(\?:|\)\$$/g,'')+'),? )?\\b'+stand+'\\b(?![a-z])','gi');
  if(new RegExp('\\b'+stand+'\\b','i').test(text))return;
  /* a word that is no listed name and was never written with a capital is a word, not a person: SeaQ's
     "conversational" was said aloud as "someone", 2 January */
  if(!MASK_NM.m.has(real)&&!MASK_NM.f.has(real)&&!MASK_NM.n.has(real)&&String(text).indexOf(real.charAt(0).toUpperCase()+real.slice(1))<0){
   out=out.replace(new RegExp('\\b'+stand+'\\b','gi'),real); return;}
  out=out.replace(re,function(m,kin){return kin?kin.replace(/,? $/,''):'someone';});});
 return out.replace(/(^|[.!?] )someone/g,'$1Someone');}
/* {body} safe to send, or null: the switch is off, or the mask cannot be read */
function aiOut(path,body){
 if(!aiOn()||!maskReady()||!AI.clean)return null;
 var copy=body===null||body===undefined?{}:JSON.parse(JSON.stringify(body));
 var T=aiTable(), spot=[], words=[], quiet=[];
 var aside=[], hide=function(v){return aiOwnOut(v).replace(aiPhrases(),function(m){aside.push(m); return String.fromCharCode(0xE000+aside.length-1);});};
 var show=function(v){return v.replace(/[\uE000-\uF8FF]/g,function(c){return aside[c.charCodeAt(0)-0xE000];});};
 var walk=function(o,hush){
  Object.keys(o).forEach(function(k){
   var v=o[k];
   /* a row of the daily reading the device wrote from its own tables */
   if(k==='t'&&o.from&&o.from!=='told')return;
   if(!Array.isArray(o)&&AI_FIXED.test(k)&&(typeof v==='string'||k==='abilities'))return;
   if(typeof v==='string'){if(v){spot.push([o,k]); words.push(hide(v)); quiet.push(hush||k==='understood');}}
   else if(v&&typeof v==='object')walk(v,hush||v.speaker==='me');});};
 walk(copy,false);
 if(/\/voice\//.test(path))spot.forEach(function(s,i){s[0][s[1]]=show(aiSpoken(T,words[i]));});
 else if(words.length)maskAll(T,words,quiet).forEach(function(t,i){
  /* the server holds each field to a length: a stand in never makes one longer than it was */
  var was=words[i].length; if(was>=60&&t.length>was)t=t.slice(0,was).replace(/\s+\S*$/,'');
  spot[i][0][spot[i][1]]=show(t);});
 if(AI.named&&!/\/voice\/|probe/.test(path)){var me=''; try{me=cqCallName()||'';}catch(e){} if(me)copy.nameRevision=AI_NAME_REV;}
 AI.clean.add(copy);
 return {body:copy};}
/* the names put back, in every string of an answer */
function aiBack(v,k){
 var T=AI.mask; if(!T)return v;
 if(typeof v==='string'){if(k&&AI_FIXED.test(k))return v;
  var me=''; try{me=cqCallName()||'';}catch(e){}
  return maskBack(T,me?v.replace(/\[name\]/g,me):v);}
 if(Array.isArray(v))return v.map(function(x){return aiBack(x);});
 if(v&&Object.getPrototypeOf(v)===Object.prototype){var o={}; Object.keys(v).forEach(function(q){o[q]=aiBack(v[q],q);}); return o;}
 return v;}
/* [name] and nothing else put back */
function aiNamed(v){
 var me=''; try{me=cqCallName()||'';}catch(e){}
 return me?JSON.parse(JSON.stringify(v),function(k,x){return typeof x==='string'?x.split('[name]').join(me):x;}):v;}
/* may this go to the wire as it is */
function aiMay(path,body){return !AI_PATH.test(path)||!!(AI.clean&&AI.clean.has(body));}
/* authCall for an AI address: the same arguments and the same answer */
function aiCall(method,path,body){
 var out=aiOut(path,body);
 if(!out)return Promise.resolve({ok:false, status:0, code:'off', body:{code:aiOn()?'off':'aioff'}});
 var rest=Array.prototype.slice.call(arguments,3);
 return authCall.apply(null,[method,path,out.body].concat(rest)).then(function(r){
  /* as it crossed, for a check that has to read what the AI read */
  if(r){r.sent=out.body; r.raw=r.body;}
  if(r&&r.body&&Object.getPrototypeOf(r.body)===Object.prototype)r.body=aiBack(r.body);
  return r;});}
