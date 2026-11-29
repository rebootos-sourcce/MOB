/* Standalone source-level gate. Run: node tests/sonification-contract.js
   Uses actual canonical declarations and release resolver, not a fixture. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const read=p=>fs.readFileSync(path.join(__dirname,'..','atuned_src',p),'utf8');
const nodes=read('engine/data/nodes.js'), figure=read('engine/data/figure.js'), practice=read('engine/data/practice.js');
const start=nodes.indexOf('const NODES=');
const end=nodes.indexOf('];',start)+2;
const code='const PAL={};\n'+nodes.slice(start,end)+'\n'+figure.slice(figure.indexOf('var ANATHEAD='))+'\n'+practice.slice(practice.indexOf('var PMBANDS='))+'\n'+read('engine/sonification.js')+'\n({NODES,FLOWSEAT,releaseRegister,sonifyRegister,sonifyGroup,sonifyLink});';
const E=vm.runInNewContext(code);
function runSonificationContract(E){
 var checks=0,eq=function(a,b,m){checks++;if(JSON.stringify(a)!==JSON.stringify(b))throw Error(m+': '+JSON.stringify(a)+' != '+JSON.stringify(b));};
 var yes=function(a,m){checks++;if(!a)throw Error(m);};
 var counts={linear:{assigned:0,unassigned:0},harmonic:{assigned:0,unassigned:0}}, modes=['linear','harmonic'];
 var snapshot=JSON.stringify([E.NODES,E.FLOWSEAT]);
 modes.forEach(function(mode){
  E.NODES.forEach(function(n){
   var r=E.sonifyRegister({kind:'address',id:n.i},mode), legacy=E.releaseRegister(n,mode);
   eq([r.hz,r.source],[legacy.hz,legacy.source],'release parity '+n.i+' '+mode);
   eq(r.key,'address:'+n.i,'stable address key');
   eq(r,E.sonifyRegister({kind:'address',id:n.i,x:123,y:456,charge:10,surface:'body'},mode),'presentation-independent result');
   if(r.hz===null){counts[mode].unassigned++;eq(r.source,'field-unassigned','unassigned provenance');}
   else {counts[mode].assigned++;yes(Number.isFinite(r.hz)&&r.hz>=396&&r.hz<=963,'bounded carrier');}
  });
  E.FLOWSEAT.forEach(function(s){
   var r=E.sonifyRegister({kind:'chakra',id:s.k},mode);
   eq([r.hz,r.key,r.source],[s.hz,'chakra:'+s.k,'seat-anchor'],'chakra anchor');
  });
  eq(counts[mode],{assigned:108,unassigned:4},'coverage');
  var group=E.sonifyGroup([112,1,2,1],mode);
  eq(group,E.sonifyGroup([2,1,112],mode),'group order and dedupe');
  eq(group.members.map(function(r){return r.id;}),[1,2,112],'retain every member');
  eq(group.members[2].hz,null,'unassigned group member stays unassigned');
  eq(E.sonifyLink('sab:example',[2,1],mode),E.sonifyLink('sab:example',[1,2],mode),'semantic link stable');
  yes(E.sonifyLink('sab:example',[1],mode).key!==E.sonifyLink('sab:other',[1],mode).key,'relationship identity separate');
  eq(E.sonifyLink('',[1],mode),null,'invalid relationship');
  eq(E.sonifyLink('sab:example',[113],mode),null,'invalid endpoint');
  [null,{},[],{kind:'address',id:0},{kind:'address',id:113},{kind:'address',id:'1'},{kind:'address',id:1.5},{kind:'chakra',id:'Brow'},{kind:'nerve',id:1}].forEach(function(t){eq(E.sonifyRegister(t,mode),null,'invalid target');});
  [null,[],[1,113],[1,'2']].forEach(function(ids){eq(E.sonifyGroup(ids,mode),null,'invalid group');});
 });
 [null,'unknown','HARMONIC'].forEach(function(mode){eq(E.sonifyRegister({kind:'address',id:1},mode),null,'invalid mode');eq(E.sonifyGroup([1],mode),null,'invalid group mode');});
 var different=E.NODES.filter(function(n){return E.sonifyRegister({kind:'address',id:n.i},'linear').hz!==E.sonifyRegister({kind:'address',id:n.i},'harmonic').hz;}).length;
 yes(different>0,'retain distinct models');eq(JSON.stringify([E.NODES,E.FLOWSEAT]),snapshot,'no canonical mutation');
 return {checks:checks,counts:counts,different:different};
}
if(require.main===module)console.log(JSON.stringify(runSonificationContract(E)));
module.exports=runSonificationContract;
