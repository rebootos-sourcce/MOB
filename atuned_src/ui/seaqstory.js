/* SEAQ AND THEIR STORIES (DECISIONS.md, 1 January: a story may go to the AI, never who told it). Off until the
   server names stories (capabilities storiesRevision), this account is one it allows, and the person has said
   Okay. Everything of theirs is read through the mask (engine/mask.js) before it leaves and the stand ins are
   swapped back in what returns. The table lives here, in page memory, for one talk. With no mask, no stories
   and no notes go, and the talk goes on. */
var SEAQ_STORIES_REV='seaq-stories-1', SEAQ_STORY_MAX=12000, SEAQ_OLDER_MAX=2000;
var SEAQ_ASK='Your stories go to the AI without your name or who you are, so SeaQ can give you better answers.';
var SEAQ={mask:null,first:null,pid:'',understood:'',listening:false,heardFor:''};
function seaqMay(){return !!SRC_MODEL.storiesReady&&(SRC_MODEL.storiesFor==='all'||planOwnerOn());}
function seaqMaskOk(){try{return typeof maskReady==='function'&&maskReady();}catch(e){return false;}}
function seaqOn(){return seaqMay()&&devGet('seaqStories')==='yes'&&seaqMaskOk()&&!stSafe()&&!showOnly()&&!!CURP;}
/* a new table and a clean slate for a new talk or another person */
function seaqTalk(fresh){
 if(fresh||!SEAQ.mask||SEAQ.pid!==(CURP&&CURP.id)){
  SEAQ.pid=CURP&&CURP.id; SEAQ.understood=''; SEAQ.mask=null;
  if(seaqMaskOk()){var w=(CURP&&CURP.who)||{}; SEAQ.mask=maskMake([cqCallName(),w.first,String((CURP&&CURP.name)||'').split(/\s+/)[0]]);}}
 return SEAQ.mask;}
/* their stories, newest first, whole while they fit; older ones a line each in their own words. Never one that
   reads as danger, and never a last name, an email or birth details */
function seaqStories(){
 var out={stories:[],older:[]}, never=friendNever().filter(Boolean), n=0, m=0, full=false, now=Date.now();
 var es=((CURP&&CURP.story&&CURP.story.entries)||[]).slice().reverse();
 for(var i=0;i<es.length;i++){
  var e=es[i], t=e&&typeof e.text==='string'?e.text.replace(/\s+/g,' ').trim():'';
  if(!t||srcSafe(t))continue;
  t=srcModelStrip(t,{names:never,emails:[],ids:[]}).text;
  if(!full&&n+t.length<=SEAQ_STORY_MAX){out.stories.push({when:hubWhen(e.t,now),text:t}); n+=t.length; continue;}
  full=true;
  var one=(t.match(/^.{0,158}?[.!?](?=\s|$)/)||[t.slice(0,160).replace(/\s+\S*$/,'')])[0];
  if(m+one.length>SEAQ_OLDER_MAX)break;
  out.older.push(one); m+=one.length;}
 return out;}
/* WHAT LEAVES FOR ONE TURN OR ONE LISTEN: every text masked with the one table. F is friendFields' answer */
function seaqPack(F,text,recent){
 var out={text:text,recent:recent,F:F?Object.assign({},F):{}}, G=out.F;
 var bare=function(){G.record=''; G.next=''; G.goal=''; G.stories=null; G.older=null; G.understood='';};
 /* the table is remade for each talk: a new first turn of theirs is a new talk */
 var first=SRC_CHAT.filter(function(r){return r.w==='me';})[0], fresh=!!first&&!!SEAQ.first&&SEAQ.first!==first;
 if(first)SEAQ.first=first;
 var T=seaqTalk(fresh);
 if(!T){bare(); return out;}
 try{
  /* the record's other lines are the app's own words and nothing of a person's: only these three can hold one */
  var rec=(G.record||'').split('\n'), own=/^(?:First name|In the middle of[^:]*|Kept stories):/;
  var S2=seaqOn()?seaqStories():null, list=[text,rec.filter(function(l){return own.test(l);}).join('\n'),G.next||'',G.goal||'',SEAQ.understood||''];
  var quiet=[false,false,false,false,true];
  recent.forEach(function(r){list.push(r.text); quiet.push(r.speaker==='me');});
  if(S2){S2.stories.forEach(function(s){list.push(s.text);}); S2.older.forEach(function(s){list.push(s);});}
  var got=maskAll(T,list,quiet), i=0, take=function(){return got[i++];};
  out.text=take(); var mine=take().split('\n'), mi=0; G.record=rec.map(function(l){return own.test(l)?mine[mi++]:l;}).join('\n'); G.next=take(); G.goal=take(); G.understood=take();
  out.recent=recent.map(function(r){return Object.assign({},r,{text:take()});});
  if(S2){G.stories=S2.stories.map(function(s){return {when:s.when,text:take()};}); G.older=S2.older.map(take);}
  else G.understood='';
 }catch(e){bare();}
 return out;}
/* the stand ins swapped back, in every string of an answer */
function seaqBack(v){
 var T=SEAQ.mask; if(!T)return v;
 if(typeof v==='string')return maskBack(T,v);
 if(Array.isArray(v))return v.map(seaqBack);
 if(v&&typeof v==='object'){var o={}; Object.keys(v).forEach(function(k){o[k]=seaqBack(v[k]);}); return o;}
 return v;}
/* THE LISTENER. The strongest AI reads after a turn has been answered and once before a talk; nothing waits on
   it. Its reading goes to the talker with the next turn, if it is back by then */
function seaqListen(said){
 if(!seaqOn()||SEAQ.listening||!SRC_MODEL.by||!authSession())return;
 var pid=CURP.id, turns=SRC_CHAT.filter(function(r){return r.w==='me';}).length;
 var recent=SRC_CHAT.filter(function(r){return (r.w==='me'||r.w==='src')&&(r.w==='me'?r.t:r.q)&&!srcSafe(r.w==='me'?r.t:r.q);}).slice(-8)
   .map(function(r){/* on the wire 'them' is the person and 'me' is SeaQ */
     return {speaker:r.w==='me'?'them':'me',text:String(r.w==='me'?r.t:r.q).slice(0,600)};});
 var p=seaqPack({},said||'',recent), G=p.F;
 if(!G.stories||!G.stories.length&&!said)return;
 SEAQ.listening=true;
 var T=SEAQ.mask, b={device:authVoiceDevice(),text:p.text,recent:p.recent,stories:G.stories,older:G.older,provider:SRC_MODEL.by,consentVersion:3,storiesRevision:SEAQ_STORIES_REV};
 authCall('POST','/v2/talk/listen',b,authTalkToken(),false,undefined,undefined,35000).then(function(r){
  SEAQ.listening=false;
  var j=r&&r.ok&&r.body;
  if(!j||!CURP||CURP.id!==pid||SEAQ.mask!==T||SRC_CHAT.filter(function(x){return x.w==='me';}).length<turns)return;
  var h=j.heard, line=typeof j.understood==='string'?j.understood:'';
  if(h&&typeof h==='object'){var bits=['feeling','habit','place','whose'].filter(function(k){return typeof h[k]==='string'&&h[k]&&h[k]!=='none';}).map(function(k){return k+' '+h[k];});
   if(bits.length)line+=' Just heard: '+bits.join(', ')+(h.sure===true?'.':', not sure.');}
  SEAQ.understood=maskBack(T,line).slice(0,1200);});}
/* once before a talk begins */
function seaqBefore(){
 if(!friendLive()||!seaqOn()||SRC_CHAT.some(function(r){return r.w==='me';}))return;
 var key=CURP.id+':'+SRC_MODEL.generation; if(SEAQ.heardFor===key)return;
 SEAQ.heardFor=key; seaqTalk(true); seaqListen('');}
/* THE REPLY AS IT IS WRITTEN: one JSON line with the first whole sentence, then one with the whole reply. The
   same shape back as authCall. An answer that is not a stream is read whole */
function seaqStream(path,body,token,wait,abortSignal,onFirst){
 return new Promise(function(done){
  var ctl=new AbortController(), over=false, timer=null, onAbort=null;
  var end=function(r){if(over)return; over=true; clearTimeout(timer); if(abortSignal&&onAbort)abortSignal.removeEventListener('abort',onAbort); done(r);};
  var arm=function(ms){clearTimeout(timer); timer=setTimeout(function(){try{ctl.abort();}catch(e){} end({ok:false,status:0,body:null,late:true});},ms);};
  if(abortSignal){onAbort=function(){try{ctl.abort();}catch(e){} end({ok:false,status:0,body:null,cancelled:true});};
   if(abortSignal.aborted){onAbort();return;} abortSignal.addEventListener('abort',onAbort,{once:true});}
  arm(wait);
  var h={'Content-Type':'application/json'}; if(token)h.Authorization='Bearer '+token;
  fetch(AUTH_API+path,{method:'POST',headers:h,body:JSON.stringify(body),signal:ctl.signal,cache:'no-store',credentials:'omit'}).then(function(res){
   if(!res.body||!/ndjson/.test(res.headers.get('content-type')||''))return res.text().then(function(t){var j=null; try{j=JSON.parse(t);}catch(e){} end({ok:res.ok,status:res.status,body:j});});
   var rd=res.body.getReader(), dec=new TextDecoder(), buf='';
   var line=function(s){var j; try{j=JSON.parse(s);}catch(e){return;}
    if(typeof j.first==='string'){arm(wait); try{onFirst(j.first);}catch(e){}}
    else if(j.done)end({ok:true,status:res.status,body:j.done});
    else if(j.error)end({ok:false,status:502,body:j});};
   var pump=function(){return rd.read().then(function(c){
     if(over)return;
     buf+=dec.decode(c.value||new Uint8Array(0),{stream:!c.done});
     var parts=buf.split('\n'); buf=parts.pop(); parts.forEach(line);
     if(!c.done)return pump();
     if(buf)line(buf);
     end({ok:false,status:502,body:null});});};
   return pump();
  }).catch(function(){end({ok:false,status:0,body:null});});});}
