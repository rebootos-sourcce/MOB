/* ============================================================
   EVERY HOST A PAGE REACHES IS ON THE LIST THE SITE SENDS.

   functions/_middleware.js sends a content policy with every page: this site,
   the server, Cloudflare's visit counter, and nowhere else. This serves the
   built pages with that same policy, taken from that file, and has Chromium
   hold them to it. Anything the policy refuses is a red: a new host has to be
   put on the list on purpose.

   The app is opened, signed in, walked through every tab, and made to ask for
   one voice line and one written reply, both answered here so the live server
   is never called. tests/design.js reads the same claim off a file address,
   where neither can happen.

   THE PROBE IS CHECKED FIRST: a page that calls another host must be refused,
   or a green below would mean nothing.

     NODE_PATH=$(npm root -g) node tests/hosts.js      (build first)
   ATUNED_FILE and HOSTS_SITE (a folder of built pages) point it elsewhere.
   ============================================================ */
const http=require('http'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const {chromium}=require('playwright');
const APP=path.resolve(process.env.ATUNED_FILE||'source.html'), DIST=path.resolve(process.env.HOSTS_SITE||'funnel/dist');
let P=0,F=0; const ok=(c,m)=>{c?P++:F++; console.log((c?'  ok   ':'  FAIL ')+m);};
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript'};
(async()=>{
 const {SAFE}=await import(pathToFileURL(path.resolve('functions/_middleware.js')));
 const live=(/AUTH_API_LIVE\s*=\s*'([^']+)'/.exec(fs.readFileSync('atuned_src/ui/auth.js','utf8'))||/AUTH_API\s*=\s*'([^']+)'/.exec(fs.readFileSync('atuned_src/ui/auth.js','utf8'))||[])[1];
 const csp=SAFE['content-security-policy'], connect=(/connect-src ([^;]+)/.exec(csp)||[])[1]||'';
 ok(live&&connect.split(' ').includes(live),'the server the app calls is on the list: '+live);
 ok(!/(^|\s)(\*|https?:)(\s|;|$)/.test(csp),'and the list has no star and no open https');
 const pages=fs.readdirSync(DIST).filter(f=>f.endsWith('.html'));
 const srv=http.createServer((q,r)=>{
  const n=decodeURIComponent(new URL(q.url,'http://x').pathname).slice(1);
  const f=n==='app.html'?APP:n==='probe.html'?null:path.join(DIST,path.basename(n));
  if(f&&!fs.existsSync(f)){r.writeHead(404);return r.end();}
  r.writeHead(200,{'content-type':TYPE[path.extname(n)]||'text/plain','content-security-policy':csp});
  r.end(f?fs.readFileSync(f):'<!doctype html><title>probe</title><script>fetch("https://example.com/").catch(()=>{})</script>');});
 await new Promise(r=>srv.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+srv.address().port+'/';
 const b=await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }); require('./intro.js').pressFilm(b);
 const open=async name=>{
  const ctx=await b.newContext({viewport:{width:1440,height:900}}), page=await ctx.newPage(), out=[], asked=new Set();
  await page.exposeFunction('__refused',x=>{out.push(x);});
  await page.addInitScript(()=>addEventListener('securitypolicyviolation',e=>window.__refused(e.effectiveDirective+' '+e.blockedURI)));
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/,rt=>{const u=new URL(rt.request().url()); asked.add(u.origin+' '+u.pathname);
   rt.fulfill({status:rt.request().method()==='OPTIONS'?204:503,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'},body:'{}'});});
  await page.goto(at+name,{waitUntil:'load'}); return {page,out,asked,ctx};};

 const bad=await open('probe.html'); await bad.page.waitForTimeout(400);
 ok(bad.out.some(x=>/^connect-src https:\/\/example\.com/.test(x)),'the probe sees a page call another host and be refused: '+JSON.stringify(bad.out)); await bad.ctx.close();

 for(const f of pages){const o=await open(f); await o.page.waitForTimeout(700);
  ok(!o.out.length,f+' asks for nothing off the list'+(o.out.length?': '+JSON.stringify([...new Set(o.out)].slice(0,6)):'')); await o.ctx.close();}

 const a=await open('app.html');
 await a.page.waitForFunction(()=>document.body&&document.body.classList.contains('booted'),null,{timeout:60000}).catch(()=>{});
 ok(await a.page.evaluate(()=>document.body.classList.contains('booted')),'the app opens under the policy');
 const did=await a.page.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t)), o={tabs:0};
  authKeep({token:'t',email:'a@b.co',accountId:null});
  for(const t of TABDEF){try{setTab(t.k);o.tabs++;}catch(e){} await w(250);}
  const v=await Promise.race([Promise.resolve(authVoice('One line.','peer_brief')).catch(e=>({err:String(e)})),w(6000)]);
  const r=await Promise.race([Promise.resolve(authTalk2('I am tired.','reply',[])).catch(e=>({err:String(e)})),w(6000)]);
  o.v=!!v; o.r=!!r; await w(300); return o;});
 const seen=[...a.asked];
 ok(did.tabs>5,'every tab was opened, '+did.tabs);
 ok(seen.some(x=>/voice/.test(x))&&seen.some(x=>/talk/.test(x)),'a voice line and a written reply were both asked for: '+seen.join(', '));
 ok(!a.out.length,'and nothing the app did was refused'+(a.out.length?': '+JSON.stringify([...new Set(a.out)].slice(0,8)):''));
 ok(seen.every(x=>x.indexOf(live+' ')===0),'the app called the server and no other host');
 await b.close(); srv.close();
 console.log('\n===== '+P+' passed, '+F+' failed ====='); process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(2);});
