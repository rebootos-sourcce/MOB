/* THE PRACTITIONER ROUTES THE DEPLOYED WORKER DOES NOT CARRY YET, stubbed to
   the contract of 25 December: notes, lines, groups, sessions, a release
   proposal, a ritual's when, active7 on the snapshot and the sessions on
   /mine. One store for both sides. Everything else goes to whatever `base`
   answers. Shapes refuse what the contract does not name, so a wrong body is
   a red check and not a quiet yes. */
const SEATS=['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown'];
module.exports=function(){
 const db={groups:[],sessions:[],notes:[],lines:[],release:[],active7:{},whens:[],seen:[],n:0};
 const id=p=>p+'_'+(++db.n);
 const only=(b,keys)=>Object.keys(b||{}).filter(k=>keys.indexOf(k)<0);
 const no=(s,e)=>({status:s,body:{error:e}});
 /* who: {side, gid?, label, grants:[ids this caller is the practitioner or client on]} */
 db.answer=function(method,path,b,who){
  let m;
  db.seen.push(method+' '+path);
  if(path==='/v1/prac/groups'){
   if(method==='GET')return {status:200,body:{groups:db.groups}};
   if(only(b,['name','grant_ids']).length||!b.name||b.name.length>60||(b.grant_ids||[]).length>50)return no(400,'bad group');
   const g={id:id('grp'),name:b.name,grant_ids:b.grant_ids||[],created_at:Date.now(),changed_at:Date.now()}; db.groups.push(g);
   return {status:201,body:{group:g}};}
  if((m=path.match(/^\/v1\/prac\/groups\/([^/]+)$/))){
   const g=db.groups.find(x=>x.id===m[1]); if(!g)return no(404,'no such group');
   if(method==='DELETE'){db.groups=db.groups.filter(x=>x!==g); return {status:200,body:{ok:true,deleted:1}};}
   if(only(b,['name','grant_ids']).length)return no(400,'bad group');
   if(b.name)g.name=b.name; if(b.grant_ids)g.grant_ids=b.grant_ids; return {status:200,body:{group:g}};}
  if(path==='/v1/prac/sessions'){
   if(method==='GET')return {status:200,body:{sessions:db.sessions}};
   const ids=b.group_id?(db.groups.find(x=>x.id===b.group_id)||{}).grant_ids:b.grant_ids;
   if(only(b,['title','at','grant_ids','group_id','ritual']).length||!b.title||b.title.length>80||!ids||!ids.length
     ||!/(Z|[+-]\d\d:\d\d)$/.test(b.at)||!(Date.parse(b.at)>Date.now())||(b.ritual&&(only(b.ritual,['steps','on','tm','days','band','why','when']).length||!b.ritual.steps.length)))return no(400,'bad session');
   const s={id:id('ses'),title:b.title,at:b.at,ritual:b.ritual||null,cancelled_at:null,created_at:Date.now(),
    invitees:ids.map(g=>({grant_id:g,key:g.replace(/^grt_/,'').replace(/[^A-Za-z0-9]/g,'').slice(0,6).toUpperCase(),answer:null,answered_at:null}))};
   db.sessions.push(s); return {status:201,body:{session:s}};}
  if((m=path.match(/^\/v1\/prac\/sessions\/([^/]+)\/(cancel|answer)$/))){
   const s=db.sessions.find(x=>x.id===m[1]); if(!s)return no(404,'no such session');
   if(m[2]==='cancel'){s.cancelled_at=Date.now(); return {status:200,body:{ok:true,id:s.id,cancelled_at:s.cancelled_at}};}
   const v=s.invitees.find(x=>x.grant_id===who.gid);
   if(!v||only(b,['answer']).length||['in','not_today','done'].indexOf(b.answer)<0)return no(400,'bad answer');
   if(s.cancelled_at||v.answer==='done'||(b.answer==='done'&&Date.parse(s.at)>Date.now()))return no(409,'not now');
   v.answer=b.answer; v.answered_at=Date.now(); return {status:200,body:{ok:true,id:s.id,answer:b.answer}};}
  if(path==='/v1/prac/lines'){
   const ids=b.group_id?(db.groups.find(x=>x.id===b.group_id)||{}).grant_ids:b.grant_ids;
   if(only(b,['text','grant_ids','group_id']).length||!b.text||b.text.length>600||!ids||!ids.length||ids.length>50)return no(400,'bad line');
   db.lines.push({text:b.text,grant_ids:ids,group:!!b.group_id});
   const notes=ids.map(g=>{const n={id:id('nte'),grant_id:g,visibility:'shared',text:b.text,created_at:Date.now()}; db.notes.push(n); return {id:n.id,grant_id:g};});
   return {status:201,body:{sent:ids.length,notes}};}
  if((m=path.match(/^\/v1\/prac\/grants\/([^/]+)\/notes$/))){
   if(method==='GET')return {status:200,body:{grant:{id:m[1]},notes:db.notes.filter(n=>n.grant_id===m[1]&&(who.side==='prac'||n.visibility==='shared')).reverse()}};
   if(only(b,['text','visibility']).length||!b.text||b.text.length>600||['me','shared'].indexOf(b.visibility)<0)return no(400,'bad note');
   const n={id:id('nte'),grant_id:m[1],visibility:b.visibility,text:b.text,created_at:Date.now()}; db.notes.push(n); return {status:201,body:{note:n}};}
  if((m=path.match(/^\/v1\/prac\/notes\/([^/]+)$/))&&method==='DELETE'){
   const n=db.notes.find(x=>x.id===m[1]); if(!n)return no(404,'no such note');
   db.notes=db.notes.filter(x=>x!==n); return {status:200,body:{ok:true,deleted:1}};}
  return null;};
 db.release_of=function(gid,payload){
  const x=payload||{}, o=x.order;
  if(only(x,['order','why']).length||!Array.isArray(o)||!o.length||o.length>4||o.some((s,i)=>SEATS.indexOf(s)<0||o.indexOf(s)!==i))return no(400,'bad release');
  const p={id:'prp_rel'+(++db.n),grant_id:gid,kind:'release',status:'sent',payload:x,created_at:Date.now(),answered_at:null};
  db.release.push(p); return {status:201,body:{proposal:p}};};
 return db;};
