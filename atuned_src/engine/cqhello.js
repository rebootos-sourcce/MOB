/* THE HELLO GOES BY THEIR CLOCK, 31 December, the owner: "have multiple greetings by time of day as well." It was
   "Hey, {name}. What's going on?" every time. Pure: the page hands in the hour, the line said last visit and a
   number to pick with, so nothing here reads a clock or a store. The line is kept and compared with {name} still in
   it, so no name is ever written down. */
var CQ_HELLO={
 morning:['Morning, {name}. What\u2019s going on?','Morning, {name}. What did you wake up thinking about?','Hey, {name}. What\u2019s the first thing that happened today?'],
 afternoon:['Hey, {name}. What\u2019s going on?','Afternoon, {name}. How\u2019s today gone so far?','Hey, {name}. What\u2019s happened since this morning?'],
 evening:['Evening, {name}. How did today go?','Hey, {name}. What stuck with you from today?','Evening, {name}. What\u2019s one thing that happened today?'],
 late:['Late one, {name}. What\u2019s going on?','Hey, {name}. What are you still thinking about?','Hey, {name}. What\u2019s got you up?']};
/* 5 to 11, 12 to 16, 17 to 21, and 22 round to 4 */
function cqHelloPart(hour){return hour>=5&&hour<=11?'morning':hour>=12&&hour<=16?'afternoon':hour>=17&&hour<=21?'evening':'late';}
/* a line for the hour that is not the one heard last visit; anything unreadable for last just picks one */
function cqHelloPick(hour,last,seed){
 var L=CQ_HELLO[cqHelloPart(hour)], i=Math.floor(Math.abs(seed||0))%L.length;
 return L[i]===last?L[(i+1)%L.length]:L[i];}
/* with no name known the comma goes with it */
function cqHelloSay(line,name){return name?line.replace('{name}',function(){return name;}):line.replace(', {name}','');}
/* is this one of them, named or not: how the page knows the line it drew is the opener */
function cqHelloIs(text){
 var t=String(text==null?'':text);
 return Object.keys(CQ_HELLO).some(function(k){return CQ_HELLO[k].some(function(l){
  var p=l.split(', {name}');
  return t===p.join('')||t.indexOf(p[0]+', ')===0&&t.slice(-p[1].length)===p[1]&&t.length>l.length-'{name}'.length;});});}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{CQ_HELLO:CQ_HELLO,cqHelloPart:cqHelloPart,cqHelloPick:cqHelloPick,cqHelloSay:cqHelloSay,cqHelloIs:cqHelloIs});
