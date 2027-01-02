/* THE HELLO GOES BY THEIR CLOCK, 31 December, the owner: "have multiple greetings by time of day as well." It was
   "Hey, {name}. What's going on?" every time. Pure: the page hands in the hour, the line said last visit and a
   number to pick with, so nothing here reads a clock or a store. The line is kept and compared with {name} still in
   it, so no name is ever written down.
   2 January, after his talk: a hello greets and stops, the way a friend does. At most an easy how are you, never a
   probe about their day. */
var CQ_HELLO={
 morning:['Morning, {name}. Good to hear you.','Morning, {name}. How are you?','Good morning, {name}. How did you sleep?'],
 afternoon:['Hey, {name}. Good to hear you.','Hey, {name}. How are you doing?','Afternoon, {name}. How are you?'],
 evening:['Evening, {name}. Good to hear you.','Evening, {name}. How are you doing?','Hey, {name}. How are you tonight?'],
 late:['Hey, {name}. You\u2019re up late.','Hi, {name}. Late one tonight.','Late one, {name}. How are you?']};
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
