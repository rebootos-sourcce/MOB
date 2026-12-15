'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
function cut(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i,a);return src.slice(i,j);}
const code=cut('function obV2RouteChoices(){','function obOpen(')+cut('function obCard(','/* THE RAIL.')+cut('function obEndCard(){','/* ---- one listener');
let count=0;
for(const [name,preview,step,blocked,confirmed,want] of [
 ['verified',true,9,false,true,1],['uncertain',true,9,true,true,0],
 ['unconfirmed',true,9,false,false,0],['bridge',true,7,false,false,1],
 ['legacy bridge',false,7,false,false,0]
]){
 const OB={v2Preview:preview,open:true,step,v2ProposalBlocked:blocked,v2Return:{lines:3,planned:4,addrs:[46],confirmation:confirmed?{}:null}};
 const html=new Function('OB','OB_NSTEPS','OB_END','esc','obEyeCls','obWords','obV2ProposalHTML',code+";return OB.step===OB_END?obEndCard():obCard('Next','Next','body','exit');")(OB,8,9,String,()=>'',String,()=>'<p>practice</p>');
 assert.equal((html.match(/aria-label="Explore the app"/g)||[]).length,want,name);
 for(const key of ['discover','play','flow','embody'])assert.equal(html.split('data-ob-route="'+key+'"').length-1,want,name+' '+key);
 if(step===9)assert(html.includes('data-ob="endin"'),name+' exit');
 console.log('PASS '+name);count++;
}
new Function(src);
console.log(count+' actual composed renderer checks passed (JS simulated host, not browser).');
