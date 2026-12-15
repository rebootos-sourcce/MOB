#!/usr/bin/env node
'use strict';
// Actual extracted UI functions with synthetic hosts. No browser or provider.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ui=read('atuned_src/ui/storyui.js'),av=read('atuned_src/ui/avatarui.js'),eng=read('engine.js');
const u=require('./cache-integrity.cjs').install(ui),v=require('../r008/graph-parity.cjs').install(av);
const m={exports:{}};new Function('module','exports',eng)(m,m.exports);const E=m.exports;
let count=0;function ok(v,m){assert.ok(v,m);count++;}
function cut(s,a,b){const x=s.indexOf(a),y=s.indexOf(b,x+1);if(x<0||y<x)throw Error(a+' range');return s.slice(x,y);}
let app=read('source.html');for(const [old,n] of [[ui,u],[av,v]]){ok(app.split(old).length===2,'exact app UI anchors');app=app.replace(old,()=>n);}
const scripts=[...app.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];for(const s of scripts)new Function(s[1]);ok(scripts.length===3,'full UI app overlay syntax');
const code=cut(u,'var SRC_LINE_TALLY=','/* the context a conversation line'),oldcode=cut(ui,'var SRC_LINE_TALLY=','/* the context a conversation line');
function lineHost(s){return new Function('E',"var SRC_LEDGER=null,SRC_LEDGER_K='',srcVetLine=E.srcVetLine,CRISIS_SAY={};"+s+'\nreturn {ok:srcLineOk,cache:()=>({n:SRC_LINE_SEEN_N,tally:SRC_LINE_TALLY})};')(E);}
const t='I felt afraid all night.',seat=E.srcHear(t).top.seat,yes=E.evLedger(t,[],{}),no=E.evLedger(t,[],{verdicts:[{seat,v:'no'}]});
const line='Does that fit?',ctx={text:t,kind:'talk',target:seat};
ok(E.srcVetLine(line,{...ctx,ledger:yes}).ok&&!E.srcVetLine(line,{...ctx,ledger:no}).ok,'real distinct verifier outcomes');
let h=lineHost(oldcode);ok(h.ok(line,{...ctx,ledger:yes})&&h.ok(line,{...ctx,ledger:no}),'baseline false allow reproduced');
h=lineHost(code);ok(h.ok(line,{...ctx,ledger:yes})&&!h.ok(line,{...ctx,ledger:no}),'candidate exact ledger isolation');let n=h.cache().tally.checked;
ok(!h.ok(line,{...ctx,ledger:no})&&h.cache().tally.checked===n,'cache still hits');
function askHost(s){let h={ST_TEXT:t,SRC_FROM:0,SRC_CHAT:[{w:'src',key:'ask|x',q:'What did you do?'}],SRC_VERDICTS:[],SRC_PASSED:false,SRC_VET:{ok:true},SRC_LEDGER:yes,SRC_LEDGER_K:'same',SRC_ASK_K:'',SRC_ASK_V:'',calls:0};const fn=new Function('h','with(h){function srcLedgerNow(){return SRC_LEDGER;}function srcAskBuild(){h.calls++;return SRC_CHAT[0].q;}'+cut(s,'function srcAskVetted(','/* A committed decline')+'\nreturn srcAskVetted;}')(h);return {h,fn};}
let turn={seat,why:'again',mentions:2},heard={top:{words:['afraid']}},o=askHost(ui);
o.fn(turn,heard);o.h.SRC_CHAT[0].q='What happened next?';ok(o.fn(turn,heard)==='What did you do?'&&o.h.calls===1,'baseline same-length row drift');
o=askHost(u);o.fn(turn,heard);o.h.SRC_CHAT[0].q='What happened next?';ok(o.fn(turn,heard)==='What happened next?'&&o.h.calls===2,'new row content invalidates');o.fn(turn,heard);ok(o.h.calls===2,'exact ask hit');

const story='My brother made me feel angry. I felt angry again.',user={w:'me',t:story,a:0,b:story.length},L=E.evLedger(story,[],{}),readout=E.srcHear(story),target=readout.top.seat;
const exact=[
cut(u,'function srcAsk(t,words){','/* ============================================================\n   THE ASK'),
cut(u,'function srcLeadSaid(','/* THE LEAD IS CHECKED'),
cut(u,'function srcLeadOk(','/* AN ASK IS BUILT'),
cut(u,'function srcAskVetted(','/* A committed decline'),
cut(u,'function srcPeerDeclinedFamilies(','/* "Keep writing."'),
cut(u,'function srcSaidBefore(','/* one ledger a text'),
cut(u,'function srcPeerRowMatches(','function srcPeerAdjacent('),
cut(u,'function srcLatestUserTurn(','function srcHistoryLine('),
code,cut(u,'function srcTalkCtx(','/* the lines of a list'),
cut(u,'var SRC_ARCH_QUESTIONS=','function srcAsk(t,words){'),
cut(u,'function srcPeerVoiceTicket(','/* Stop only the stale'),
cut(u,'function srcVoiceCancelPending(','/* Delivery is a property'),
cut(u,'function srcMark(tip){','/* THE ONE DOOR'),
cut(u,'function srcQuote(ws){','/* ============================================================\n   THE TONE'),
cut(u,'function srcMirror(q){','/* srcGuessAt'),
cut(u,'function srcTimes(n){','/* the one question')
].join('\n');
const host=new Function('E','t','user','L',`
var ST_TEXT=t,SRC_FROM=0,SRC_CHAT=[user],SRC_VERDICTS=[],SRC_PASSED=false,SRC_VENT=false,SRC_LISTEN_PAUSE=false,ST_ACTIVE={},ST_OWN={id:'r'},STV={chat:true},ST_WANT_LISTEN=true,SRC_HISTORY_GRANT=null,SRC_LEDGER=L,SRC_LEDGER_K='fixed',SRC_VET=null,SRC_ASK_K='',SRC_ASK_V='',SRC_PLACE_READY=null,SRC_SPACE='I’m here.',SRC_TIMING={active:null},SRC_MODEL={generation:1,state:'off'},SRC_MARK_TIP='checked',CRISIS_SAY={},SRC_VOICE={seq:0,pendingPeer:null,pendingAbort:null,playingPeer:null,el:null};
var srcVetLine=E.srcVetLine,srcVetSay=E.srcVetSay,srcChoose=E.srcChoose,srcFamilyCands=E.srcFamilyCands,srcPlaceReady=E.srcPlaceReady,qcFamilyOf=E.qcFamilyOf;
function srcPlace(){return 'at the base of your spine';}function srcConvText(){return ST_TEXT.slice(SRC_FROM);}function srcLedgerNow(){return SRC_LEDGER;}function srcHistoryEntries(){return [];}function srcHistoryAllowed(){return false;}function stMine(){return true;}function showOnly(){return false;}function stSafe(){return E.srcSafe(ST_TEXT);}function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');}function srcModelConsentNow(){return 'no';}function srcVoiceStop(){SRC_VOICE.el=null;}function stHush(){}
`+exact+`
return {ask:srcAskVetted,bind:srcArchQuestionBind,gate:srcArchQuestionGate,render:srcReplyHtml,ticket:srcPeerVoiceTicket,current:srcPeerVoiceCurrent,reconcile:srcVoiceReconcilePeer,accept:r=>SRC_CHAT.push(r),verdict:()=>SRC_VET,voice:SRC_VOICE,pause:()=>{SRC_LISTEN_PAUSE=true;},resume:()=>{SRC_LISTEN_PAUSE=false;},isBound:r=>SRC_ARCH_QUESTIONS.has(r)};`)(E,story,user,L);
const move={move:'ask',seat:target,band:readout.top.band,why:'again',mentions:readout.top.mentions},question=host.ask(move,readout);
ok(host.verdict().ok&&question===host.verdict().q,'actual srcAskVetted + srcAskBuild');
const row={w:'src',key:'ask|'+target+'|again|'+host.verdict().cand.base,q:question,ask:question};host.bind(row,question);host.accept(row);
ok(host.isBound(row)&&host.gate(row),'actual selected row enrolled');const rendered=host.render(row.q,'talk');
ok(rendered.includes('class="src-mk"')&&rendered.includes(question),'actual marked reply HTML');
const ticket=host.ticket(row);ok(host.current(ticket),'actual peer voice current');let aborted=0;host.voice.pendingPeer=ticket;host.voice.pendingAbort={abort:()=>aborted++};host.pause();
ok(host.render(row.q,'talk')==='','paused row withheld from marked render');ok(!host.current(ticket),'paused voice refused');ok(host.reconcile()&&aborted===1&&host.voice.pendingPeer===null,'actual pending voice abort');host.resume();ok(!host.current(ticket)&&host.render(row.q,'talk')==='','revoked approval not resurrected');
const avcode=cut(v,'var avArchReadGraph=','function avMenu(');
let p=E.blankProfile('Synthetic');p.id='r9';p.story.entries=[{text:'I felt angry.',t:'2026-12-01T00:00:00Z',ob:{yes:[12],no:[]}}];let raw=JSON.stringify([p]);
const graph=new Function('E','p','raw',"var CURP=p,AV={graphOpen:true},STORE_BOUND=true,PKEY='source.profiles',STORE={get:()=>raw},AVATAR_GRAPH={project:E.avatarGraphProject},traceFromRecord=E.traceFromRecord,traceNeighbors=E.traceNeighbors,practiceTraceIntents=E.practiceTraceIntents,validateProfile=E.validateProfile;var owner=true;function avOwn(){return owner;}function showOnly(){return false;}function readSeenOf(){return null;}function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');}"+avcode+"\nreturn {draw:avGraphHTML,close:()=>{AV.graphOpen=false;},open:()=>{AV.graphOpen=true;},deny:()=>{owner=false;},drift:()=>{raw='[]';}};")(E,p,raw);
const direct=E.avatarGraphProject({authorized:true,profile:p,selection:{kind:'pattern',id:12},engine:E}),node=direct.nodes.find(x=>x.key==='pattern:12'),actualSeat=node.seat;
const renderedGraph=graph.draw({seat:actualSeat});ok(renderedGraph.includes('Confirmed')&&renderedGraph.includes(node.label),'actual Avatar graph HTML contains confirmed node');
graph.close();ok(!graph.draw({seat:actualSeat}).includes('Confirmed'),'closed panel no projection');graph.open();graph.drift();ok(graph.draw({seat:actualSeat}).includes('unavailable'),'durable drift actual rendering withheld');graph.deny();ok(graph.draw({seat:actualSeat})==='','nonowner actual render withheld');
console.log({passed:count,scope:'actual extracted source functions and canonical engine with simulated hosts'});
