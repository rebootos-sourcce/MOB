import http from 'node:http';
import {readFile} from 'node:fs/promises';
import './contract.js';
import {createReleaseService} from './service.mjs';
import {isLiveProviderEnabled} from './provider-gate.mjs';
import {isSameOriginJsonRequest} from './http-request-guard.mjs';
const C=globalThis.ATUNED,host='127.0.0.1',port=Number(process.env.PORT||8788),model=process.env.OPENAI_MODEL||'gpt-5.4-mini';
// A key may be present in the environment for unrelated work. It does not grant consent.
const key=isLiveProviderEnabled(process.env)?process.env.OPENAI_API_KEY:null;
async function requestModel(instructions,input,schema,name,{signal}={}){
 if(signal?.aborted)throw Error('Request canceled.');
 const providerSignal=signal?AbortSignal.any([signal,AbortSignal.timeout(150000)]):AbortSignal.timeout(150000);
 const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model,store:false,instructions,input:JSON.stringify(input),max_output_tokens:16000,text:{format:{type:'json_schema',name,strict:true,schema}}}),signal:providerSignal});
 if(!response.ok)throw Error('Provider request failed');
 const j=await response.json();
 if(j.status!=='completed')throw Error('Provider result incomplete');
 const parts=j.output?.flatMap(x=>x.content||[])||[];
 if(parts.some(x=>x.type==='refusal'))throw Error('Provider refused');
 return C.parse(parts.filter(x=>x.type==='output_text').map(x=>x.text).join(''));
}
// In-memory loopback safeguard; process restart resets this budget. Not user auth.
const handle=createReleaseService(C,requestModel,{maxCallsPerWindow:30,callWindowMs:60*60*1000});
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
function json(res,status,body){res.writeHead(status,{...headers,'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(body))}
const html=await readFile(new URL('./index.html',import.meta.url));
const server=http.createServer(async(req,res)=>{
 // Once the browser disconnects, abort the provider request; never cache a canceled receipt.
 const disconnect=new AbortController();
 req.once('aborted',()=>disconnect.abort());
 res.once('close',()=>{if(!res.writableFinished)disconnect.abort()});
 try{
  const allowed=[host+':'+port,'localhost:'+port];
  if(!allowed.includes(req.headers.host))return json(res,403,{error:'Local access only.'});
  const u=new URL(req.url,'http://'+host+':'+port);
  if(req.method==='GET'&&['/','/index.html'].includes(u.pathname)){res.writeHead(200,{...headers,'Content-Type':'text/html; charset=utf-8'});return res.end(html)}
  if(req.method==='GET'&&u.pathname==='/api/status')return json(res,200,{configured:Boolean(key),model});
  if(req.method!=='POST'||!['/api/analyze','/api/generate','/api/repair','/api/generate-draft'].includes(u.pathname))return json(res,404,{error:'Not found.'});
  if(!isSameOriginJsonRequest(req.headers))return json(res,403,{error:'Same-origin JSON required.'});
  if(!key)return json(res,503,{error:'API not configured. Use the import workflow.'});
  if(Number(req.headers['content-length']||0)>550000)return json(res,413,{error:'Request too large.'});
  let size=0;const chunks=[];
  for await(const chunk of req){size+=chunk.length;if(size>550000)return json(res,413,{error:'Request too large.'});chunks.push(chunk)}
  let d;try{d=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return json(res,400,{error:'Invalid JSON.'})}
  // Request-local consent indicator. Not authentication or a durable consent audit.
  if(d?.providerConsent!==true)return json(res,403,{error:'Explicit AI story-sharing consent is required.'});
  const result=await handle(u.pathname,d,{signal:disconnect.signal});
  if(disconnect.signal.aborted||res.destroyed)return;
  return json(res,result.status,result.body);
 }catch{if(res.destroyed||disconnect.signal.aborted)return;if(!res.headersSent)json(res,500,{error:'Local service failed.'});else res.end()}
});
server.listen(port,host,()=>console.log('ATUNED Release Demo: http://'+host+':'+port));
