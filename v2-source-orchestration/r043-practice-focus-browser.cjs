'use strict';
// Actual committed renderer and event handler in Chromium; simulated practice host.
// Not full application, screen reader, physical-device or persistence acceptance.
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j);};
const renderer=cut('function obV2FocusPractice(){','function obV2ReleaseRefused(');
const handler=cut(" if(k==='v2practice'){"," if(k==='next')");
const setup=`var OB_END=9,OB={open:true,v2Preview:true,step:9},BY={46:{k:'Pattern'}},state='none',reported=false,invalid=false,fail=false;
function esc(x){return String(x).replaceAll('<','&lt;')};
function obV2PracticeState(){return invalid?null:{t:{behavior:'State one need'},event:state==='none'?null:{status:state},reported};}
function obV2Propose(g,v,a,t){OB.v2Proposal={goal:g,behavior:v};return true;}
function obV2AcceptProposal(){if(fail){OB.v2ProposalBlocked=true;return false;}OB.v2Accepted=true;return true;}
function obV2PracticeAction(a){if(a==='start'||a==='resume')state='started';else if(a==='interrupt')state='interrupted';else if(a==='complete')state='completed';else reported=true;return true;}
function obRender(){document.querySelector('.obx-slot').innerHTML=obV2ProposalHTML({confirmation:true,addrs:[46]})+'<button id="exit">Go in</button>';}`;
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});let n=0;
try{for(const [width,height] of [[1600,1000],[390,844]]){
 const p=await browser.newPage({viewport:{width,height}});
 try{await p.setContent('<button id="outside">Outside</button><div id="ob"><div class="obx-slot"></div></div>');
 await p.addScriptTag({content:setup+renderer+"document.addEventListener('click',function(e){var b=e.target.closest('[data-ob]');if(!b)return;var k=b.getAttribute('data-ob');"+handler+'});obRender();'});
 const key=async label=>{await p.getByRole('button',{name:label,exact:true}).focus();await p.keyboard.press('Enter');};
 const focus=async s=>{assert.equal(await p.locator(':focus').innerText(),s);assert.equal(await p.locator('[data-ob-practice-status]').count(),1);n++;console.log('PASS',width,s);};
 const fill=async()=>{await p.locator('#obv2goal').fill('Speak for myself');await p.locator('#obv2behavior').fill('State one need');};
 await fill();await key('Review practice');await focus('Your goal: Speak for myself');await p.keyboard.press('Tab');assert.equal(await p.locator(':focus').innerText(),'Accept practice');n++;
 await key('Decline');assert.equal(await p.locator(':focus').getAttribute('id'),'obv2goal');n++;
 await fill();await key('Review practice');await key('Accept practice');await focus('No practice has started.');
 for(const [action,expected] of [['Start practice','Practice started.'],['Interrupt','Practice interrupted.'],['Resume practice','Practice started.'],['I completed it','Completion recorded. No outcome is assumed.'],['No change','Your report was saved.']]){await key(action);await focus(expected);}
 await p.keyboard.press('Tab');assert.equal(await p.locator(':focus').getAttribute('id'),'exit');n++;
 await p.evaluate('invalid=true;obRender();obV2FocusPractice()');await focus('This practice is no longer current. Review your record before continuing.');assert.equal(await p.locator(':focus').getAttribute('role'),'alert');n++;
 await p.evaluate('OB.v2Accepted=false;OB.v2ProposalBlocked=true;obRender();obV2FocusPractice()');await focus('The save could not be verified. Reload and review your record before trying again.');assert.equal(await p.locator(':focus').getAttribute('role'),'alert');n++;
 await p.evaluate('OB.v2ProposalBlocked=false;OB.v2Proposal=null;obRender()');await p.getByRole('button',{name:'Review practice'}).focus();await p.evaluate("OB.v2Proposal={goal:'Old path',behavior:'Action'};obRender()");assert(await p.evaluate('document.activeElement===document.body'));console.log('REPRO',width,'baseline redraw loses focus');
 }finally{await p.close();}
}}finally{await browser.close();}console.log(n+' focused renderer keyboard checks passed; simulated host.');})().catch(e=>{console.error(e);process.exitCode=1;});
