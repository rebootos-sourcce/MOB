/* Credits are receipts for acts already on the record. The lifetime sum is
   never spent. Purchases are separate receipts; availability is derived. */
var PG_SCHEMA_V=2, PG_RULE=1;
var PG_RATES=[null,{'ritual.day':5,'story.day':2,'address.first':5}];
var PG_CAP={credits:8000,marks:200,seen:50,buys:50};
/* Only the drawn mark ring changes. No part of a reading or a paid plan is gated. */
var PG_STORE=[
 {k:'ring.copper',nm:'Copper ring',n:5,style:'copper'},
 {k:'ring.slate',nm:'Slate ring',n:20,style:'slate'}];
function progressBlank(){return {v:PG_SCHEMA_V,credits:[],marks:[],seen:[],buys:[]};}
function pgItem(k){for(var i=0;i<PG_STORE.length;i++)if(PG_STORE[i].k===k)return PG_STORE[i];return null;}
function pgCreditType(id){
 if(/^rd:-?\d+$/.test(id))return 'ritual.day';
 if(/^sd:-?\d+$/.test(id))return 'story.day';
 if(/^ad:(?:[0-9]|[1-9][0-9]|10[0-9]|11[01])$/.test(id))return 'address.first';
 return null;}
function pgObject(errs,path,o,keys){
 if(!o||typeof o!=='object'||Array.isArray(o)){errs.push(path+' is not an object');return false;}
 Object.keys(o).forEach(function(k){if(keys.indexOf(k)<0)errs.push(path+' may not carry '+k);});
 return true;}
function pgDate(errs,path,at){
 if(typeof at!=='string'||!Number.isFinite(Date.parse(at))||new Date(at).toISOString()!==at)
  errs.push(path+' is not an ISO date');}
function pgList(errs,o,path,key,cap,keys,check){
 var list=o[key]; if(list===undefined)return [];
 if(!Array.isArray(list)){errs.push(path+'.'+key+' is not a list');return [];}
 if(list.length>cap)errs.push(path+'.'+key+' holds '+list.length+', cap is '+cap);
 var seen={};
 list.forEach(function(x,i){
  var at=path+'.'+key+'['+i+']';
  if(!pgObject(errs,at,x,keys))return;
  check(errs,at,x);
  var id=key==='credits'?x.id:x.k;
  if(typeof id==='string'){
   if(seen[id])errs.push(path+'.'+key+' lists '+id+' twice');
   seen[id]=true;}});
 return list.slice();}
function progressValidate(errs,o,path){
 path=path||'progress';
 var b=progressBlank();
 if(o===undefined||o===null)return b;
 if(!pgObject(errs,path,o,['v','credits','marks','seen','buys']))return b;
 if(o.v!==undefined){
  if(!Number.isInteger(o.v)||o.v<1||o.v>PG_SCHEMA_V)errs.push(path+'.v is not a known version');
  else b.v=PG_SCHEMA_V;}
 b.credits=pgList(errs,o,path,'credits',PG_CAP.credits,['id','n','r','at'],function(e,at,x){
  var type=typeof x.id==='string'?pgCreditType(x.id):null;
  if(!type)e.push(at+'.id is not a credited event: '+String(x.id));
  if(!Number.isInteger(x.r)||x.r<1)e.push(at+'.r is not a rule version');
  if(!Number.isInteger(x.n)||x.n<0||x.n>1000)e.push(at+'.n is not a credit amount');
  if(type&&Number.isInteger(x.r)&&PG_RATES[x.r]&&x.n!==PG_RATES[x.r][type])
   e.push(at+'.n is not the rate for '+type+' under rule '+x.r);
  pgDate(e,at+'.at',x.at);});
 b.marks=pgList(errs,o,path,'marks',PG_CAP.marks,['k','v','at','ev'],function(e,at,x){
  if(!MARKS.some(function(m){return m.k===x.k;}))e.push(at+'.k is not a mark');
  if(!Number.isInteger(x.v)||x.v<1)e.push(at+'.v is not a mark version');
  if(x.at!==null)pgDate(e,at+'.at',x.at);
  if(!Array.isArray(x.ev)||!x.ev.every(function(id){return typeof id==='string';}))
   e.push(at+'.ev is not a list of event ids');});
 b.seen=pgList(errs,o,path,'seen',PG_CAP.seen,['k','at'],function(e,at,x){
  if(['i.saboteur','i.complex','i.hyper','i.graph'].indexOf(x.k)<0)e.push(at+'.k is not an introduction');
  pgDate(e,at+'.at',x.at);});
 b.buys=pgList(errs,o,path,'buys',PG_CAP.buys,['k','n','at'],function(e,at,x){
  var item=pgItem(x.k);
  if(!item)e.push(at+'.k is not in the store');
  if(!Number.isInteger(x.n)||!item||x.n!==item.n)e.push(at+'.n is not the store price');
  pgDate(e,at+'.at',x.at);});
 var earned=b.credits.reduce(function(n,c){return n+(Number.isInteger(c.n)?c.n:0);},0);
 var spent=b.buys.reduce(function(n,x){return n+(Number.isInteger(x.n)?x.n:0);},0);
 if(spent>earned)errs.push(path+'.buys spend '+spent+' but credits earned '+earned);
 return b;}
function progressEvents(p,now){
 var today=pracDay(now),out=[],days={};
 ((p&&p.rituals)||[]).forEach(function(x){
  if(!x||x.done===false)return;
  var d=pracDay(x.t);if(!pracSoon(d,today)||days['rd:'+d])return;
  days['rd:'+d]=true;out.push({id:'rd:'+d,type:'ritual.day',at:x.t,day:d,src:'rituals',ref:String(d)});});
 ((p&&p.story&&p.story.entries)||[]).forEach(function(x){
  if(!x||!(x.imprints>=1))return;
  var d=pracDay(x.t);if(!pracSoon(d,today)||days['sd:'+d])return;
  days['sd:'+d]=true;out.push({id:'sd:'+d,type:'story.day',at:x.t,day:d,src:'story',ref:String(d)});});
 ((p&&p.meter&&p.meter.firsts)||[]).forEach(function(x){
  if(!x||!/^addr:(?:[0-9]|[1-9][0-9]|10[0-9]|11[01])$/.test(x.k))return;
  var d=pracDay(x.t),id='ad:'+x.k.slice(5);
  if(!pracSoon(d,today)||days[id])return;
  days[id]=true;out.push({id:id,type:'address.first',at:x.t,day:d,src:'firsts',ref:x.k});});
 return out;}
function progressSettle(p,now){
 var seen={};((p&&p.progress&&p.progress.credits)||[]).forEach(function(x){seen[x.id]=true;});
 return {credits:progressEvents(p,now).filter(function(x){return !seen[x.id];}).map(function(x){
  return {id:x.id,n:PG_RATES[PG_RULE][x.type],r:PG_RULE,at:x.at};}),marks:[],seen:[]};}
function progressApply(p,add){
 var errs=[],b=progressValidate(errs,p&&p.progress,'progress');
 if(!add||typeof add!=='object'||Array.isArray(add))errs.push('progress addition is not an object');
 else Object.keys(add).forEach(function(k){if(['credits','marks','seen'].indexOf(k)<0)errs.push('progress addition may not carry '+k);});
 if(errs.length)return {ok:false,errs:errs};
 var next={v:PG_SCHEMA_V,credits:b.credits.concat(add.credits||[]),
  marks:b.marks.concat(add.marks||[]),seen:b.seen.concat(add.seen||[]),buys:b.buys.slice()};
 var checked=progressValidate(errs,next,'progress');
 return errs.length?{ok:false,errs:errs}:{ok:true,progress:checked};}
function pointsRead(p){
 var credits=(p&&p.progress&&p.progress.credits)||[],byType={};
 credits.forEach(function(x){var type=pgCreditType(x.id);byType[type]=(byType[type]||0)+x.n;});
 return {n:credits.reduce(function(n,x){return n+x.n;},0),credits:credits.length,byType:byType};}
/* A receipt stays even if the person removes the source entry later. */
function progressWhy(p,id){
 var row=((p&&p.progress&&p.progress.credits)||[]).find(function(x){return x.id===id;});
 if(!row)return {kind:'missing',rows:[]};
 var type=pgCreditType(id),key=id.slice(3),on=false;
 if(type==='ritual.day')on=((p&&p.rituals)||[]).some(function(x){
  return x&&x.done!==false&&pracDay(x.t)===Number(key);});
 if(type==='story.day')on=((p&&p.story&&p.story.entries)||[]).some(function(x){
  return x&&x.imprints>=1&&pracDay(x.t)===Number(key);});
 if(type==='address.first')on=((p&&p.meter&&p.meter.firsts)||[]).some(function(x){
  return x&&x.k==='addr:'+key;});
 return {kind:type,rows:[{id:id,n:row.n,at:row.at,status:on?'present':'removed'}]};}
function storeRead(p){
 var earned=pointsRead(p).n,buys=(p&&p.progress&&p.progress.buys)||[];
 var spent=buys.reduce(function(n,x){return n+x.n;},0);
 return {earned:earned,spent:spent,available:earned-spent,
  owned:buys.map(function(x){return x.k;}),style:buys.length?pgItem(buys[buys.length-1].k).style:'plain'};}
function storeUnlock(p,k,at){
 var item=pgItem(k),errs=[];
 if(!item)return {ok:false,errs:['store item '+String(k)+' is unknown']};
 pgDate(errs,'store.at',at);
 var b=progressValidate(errs,p&&p.progress,'progress');
 if(errs.length)return {ok:false,errs:errs};
 if(b.buys.some(function(x){return x.k===k;}))return {ok:false,errs:['store item '+k+' is already open']};
 if(pointsRead({progress:b}).n-b.buys.reduce(function(n,x){return n+x.n;},0)<item.n)
  return {ok:false,errs:['store item '+k+' needs more available points']};
 b.buys.push({k:k,n:item.n,at:at});
 var checked=progressValidate(errs,b,'progress');
 return errs.length?{ok:false,errs:errs}:{ok:true,progress:checked};}
