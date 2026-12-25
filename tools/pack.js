/* ============================================================
   ONE FILE THAT ARRIVES.

   The build is a megabyte of markup and it kept being cut in transit. The
   owner saw the boot guard's own message three times, which is the guard
   working and the delivery failing: "THE FILE IS SHORT. The end of it never
   arrived." Trimming was not going to fix it. There is no single blob to
   remove, only 821 KB of script and 199 KB of style that the product needs.

   So the file is compressed and carries its own decompressor. The payload is
   the whole build, gzipped and written in base 85 (base64 until 6 December,
   see enc85 below), and the page around it is a few
   hundred bytes that inflate it with DecompressionStream and write it into
   the document. Still one file. Still no dependency and no network: nothing
   is fetched, the bytes are in the page.

   It also turns a silent failure into a loud one. A truncated gzip stream
   fails to inflate rather than parsing most of the way and leaving a shell,
   so a cut file says it was cut instead of looking like a broken product.

   node tools/pack.js  ->  atuned-packed.html
   ============================================================ */
const fs=require('fs'), zlib=require('zlib'), path=require('path');
const ROOT=path.join(__dirname,'..');

/* BASE 85, NOT BASE 64, 6 December. The owner ruled the download under
   2,000,000 bytes, and on 7418639 it was 2,240,171: the gzip was 1,677,494 of
   that and base64's four characters for every three bytes added about 559 KB,
   a third of the payload spent on spelling it. Five characters for every four
   bytes is a quarter instead, which alone took about 140 KB off.

   The alphabet is ASCII 33 to 126 less the seven characters that could do
   harm where the payload sits, inside a double quoted string inside a script
   inside HTML: " and \ would end or bend the string, < could start
   "</script" and close the block early, and ' ` & > are left out so the
   payload never needs escaping in any quoting a later tool wraps around it.
   That leaves eighty seven, and $ and ~ go as well, $ because this page is a
   template literal here and "${" in it would be read as a hole. No
   whitespace, so nothing between transit and the browser can reflow it.

   The decoder is written once, here, as a function. The page carries its own
   source text (Function.prototype.toString) and tools/products.js calls the
   same function, so the decoder the gate proves is the decoder that ships,
   rather than a second one written to agree with it. Plain ES5 on purpose,
   like the rest of the wrapper, because it runs before anything else does. */
const A85='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#%()*+,-./:;=?@[]^_{|}';
function enc85(buf){
 const n=buf.length, r=n%4, full=n-r, out=Buffer.alloc(full/4*5+(r?r+1:0));
 let o=0;
 const put=(v,k)=>{ const d=[0,0,0,0,0];
  for(let j=4;j>=0;j--){ d[j]=v%85; v=Math.floor(v/85); }
  for(let j=0;j<k;j++) out[o++]=A85.charCodeAt(d[j]); };
 for(let i=0;i<full;i+=4) put(buf.readUInt32BE(i),5);
 /* the tail is padded with zero bytes and only its first r+1 digits kept;
    the decoder pads with the top digit and keeps r bytes, the Ascii85 rule */
 if(r){ const t=Buffer.alloc(4); buf.copy(t,0,full); put(t.readUInt32BE(0),r+1); }
 return out.toString('latin1');
}
function dec85(B){
 var A='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#%()*+,-./:;=?@[]^_{|}';
 var T=new Uint8Array(128), i, j, o=0, v, d;
 for(i=0;i<128;i++)T[i]=255;
 for(i=0;i<85;i++)T[A.charCodeAt(i)]=i;
 var n=B.length, r=n%5, full=n-r;
 /* one character on its own cannot carry a byte, so a tail of one is not
    something the encoder writes */
 if(r===1)throw new Error('the payload ends on a lone character');
 var u=new Uint8Array(full/5*4+(r?r-1:0));
 for(i=0;i<n;i+=5){
  v=0;
  for(j=0;j<5;j++){
   if(i+j<n){ d=B.charCodeAt(i+j); d=d<128?T[d]:255;
    if(d===255)throw new Error('the payload carries a character outside its alphabet at '+(i+j)); }
   else d=84;
   v=v*85+d;}
  if(v>4294967295)throw new Error('the payload carries a group too large at '+i);
  for(j=0;j<4&&o<u.length;j++)u[o++]=(v>>>(24-8*j))&255;}
 return u;
}

/* ZOPFLI WRITES THE GZIP, 6 December, because base 85, the indentation and
   the dead code together still left the file at 2,021,039 bytes against the
   owner's 2,000,000. Zopfli is an encoder, not a format: it searches harder
   for the same deflate stream zlib writes, so DecompressionStream('gzip')
   reads it unchanged and nothing in the page moves. Measured on the slim
   build that day: zlib level 9 1,608,972 bytes, zopfli at 5 iterations
   1,536,069 in about eight seconds. 15 iterations bought 400 bytes more for
   twice the time, and 5 was kept because the file had margin to spare then.

   RAISED TO 300, 12 December. Compass and Achievements Phase 2 landing on
   main left the committed file with no margin at all, and the three dead
   declarations removed the same day from ui/storyui.js (see that commit)
   were not enough on their own: comments are already gone by this point
   (slim.py, above) and most of what Phase 2 added is unique content, which
   does not compress away. Measured on the slim build that day: 5
   iterations 1,597,315 bytes, 100 iterations 1,596,294 (about 1,000 bytes
   smaller for roughly 57 seconds against 6), 300 iterations 1,595,946
   (another 350 or so for about two more minutes). Nothing about the
   payload changes at any of these, only how hard this search looks for the
   same deflate stream, so the decoder and every byte it produces are
   exactly as before; this is margin bought with build time, never with
   content. The return keeps falling as the count rises (200 iterations
   measured 1,596,109, so 100 to 200 bought under half of what 5 to 100
   did), which is why 300 and not an order of magnitude higher: a few more
   minutes of build time for a few hundred more bytes stops being worth
   asking for well before 3,000.

   BACK TO 5, 25 December. The ceiling is 4,000,000 bytes now and the file
   sits more than a million under it, so there is no margin left to buy, and
   the 300 rounds were about two and a half minutes of every publish.
   atuned.world serves the slim file; this one is the download only.

   It is the Python package (pip install zopfli==0.4.3), since slim.py
   already makes Python a build requirement and there is no zopfli in node.
   WITHOUT IT THE PACK STILL WORKS AND SAYS SO: zlib writes the payload, a
   line on stderr names what is missing and what it costs, and the ceiling in
   tools/products.js fails a committed file that came out over. Never a
   silent fallback that ships a bigger file than the one measured.

   Either way the stream is inflated again here and compared with the input
   before a byte of it is used, so an encoder fault is a refused build and
   not a page that opens to "did not inflate". */
function gzipBest(raw){
 const r=require('child_process').spawnSync('python3',['-c',
  'import sys,zopfli.gzip as z;sys.stdout.buffer.write(z.compress(sys.stdin.buffer.read(),numiterations=5))'],
  {input:raw,maxBuffer:1<<28});
 let gz, by='zopfli';
 if(r.status===0&&r.stdout&&r.stdout.length){ gz=r.stdout; }
 else{
  gz=zlib.gzipSync(raw,{level:9}); by='zlib';
  process.stderr.write('  pack: zopfli is not installed (python3 -m pip install zopfli==0.4.3), so zlib wrote this payload, '
   +'about 4.5 percent larger. tools/products.js holds the committed file to its ceiling.\n');
 }
 if(!zlib.gunzipSync(gz).equals(raw))throw new Error(by+' wrote a gzip stream that does not inflate back to its input');
 return gz;
}

/* THE PAGE, AS A FUNCTION OF THE BYTES IT CARRIES, 16 October, so
   tools/products.js can rebuild the wrapper around a committed payload and
   compare it with the committed file without writing anything. The command
   line below is unchanged. A caller holding the gzip already passes it, so
   rebuilding a wrapper does not cost a zopfli run. */
function packPage(raw,gzGiven){
const gz=gzGiven||gzipBest(raw);
const pay=enc85(gz);

/* the stamp the guard already reads, carried on the outer page too, so a
   person can say which build they are holding before it has inflated. */
const stamp=(raw.toString('utf8').match(/data-build="([^"]+)"/)||[])[1]||'unknown';

return {stamp:stamp, page:`<!doctype html>
<html lang="en" data-build="${stamp}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>SOURCE · your field</title>
<style>
html,body{margin:0;height:100%;background:#0E0E0F;color:#E6E7EA;
 font:15px/1.6 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
#w{display:flex;align-items:center;justify-content:center;height:100%;padding:32px}
#w div{max-width:60ch}
h1{font-size:20px;margin:0 0 10px;font-weight:600}
p{margin:0 0 12px;color:#C9CBD2}
pre{margin:0;padding:12px 14px;background:#141518;border:1px solid #26282E;
 border-radius:10px;white-space:pre-wrap;word-break:break-word;color:#D6A93B;
 font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace}
</style></head>
<body><div id="w"><div id="m"><h1>Opening the instrument.</h1>
<p>It is compressed inside this file. Nothing is being fetched.</p></div></div>
<script>
/* THE WATCHDOG COMES BEFORE THE PAYLOAD, BECAUSE A CUT FILE CUTS THE LOADER.

   The first version put the length check inside the loader, which is after the
   payload. Measured on a copy cut to eighty percent: the loader never parsed,
   so the check never ran and the page sat on "Opening the instrument" for
   ever, which is the silent failure again wearing a new coat.

   This script is a few hundred bytes at the top of the file, so it arrives
   whether or not the rest does. If nothing has inflated by the time it fires,
   the file was short. */
var SAID=false, NL=String.fromCharCode(10);
function packFail(what,detail){
 if(SAID)return; SAID=true;
 var m=document.getElementById('m'); if(!m)return;
 m.innerHTML='<h1>This build did not finish arriving.</h1>'
  +'<p>There is nothing wrong with the instrument. The file itself is short, '
  +'so it could not be opened. Save it to your machine and open it from there, '
  +'or ask for the zip, which is a third of the size.</p>'
  +'<p style="color:#8A8C94;font-size:13.5px">Send this line back.</p><pre></pre>';
 m.querySelector('pre').textContent='build ${stamp}'+NL+what+NL+detail
  +NL+navigator.userAgent;}
setTimeout(function(){
 packFail('the file stopped before the instrument could be opened',
  'the payload never finished loading');},6000);
</script>
<script>
/* THE PAYLOAD IS THE BUILD. Its length is stamped beside it so a short file is
   caught before it is decoded, which is the same trick the boot guard plays
   with the end of file marker, moved one layer out. */
var LEN=${pay.length};
var B="${pay}";
var dec85=${dec85.toString()};
(function(){
 var fail=packFail;
 if(B.length!==LEN){
  fail('the payload is short','arrived '+B.length+' of '+LEN+' characters');
  return;}
 if(typeof DecompressionStream!=='function'){
  fail('this browser cannot inflate the payload',
       'DecompressionStream is not available');
  return;}
 var u;
 try{ u=dec85(B); }catch(e){ fail('the payload did not decode',String(e)); return; }
 var ds=new DecompressionStream('gzip');
 new Response(new Blob([u]).stream().pipeThrough(ds)).text()
  .then(function(html){
   /* document.write rather than innerHTML, because innerHTML does not run a
      script and the whole instrument is script. */
   SAID=true;                 /* inflated, so the watchdog stands down */
   document.open(); document.write(html); document.close();})
  .catch(function(e){ fail('the payload did not inflate',String(e)); });
})();
</script>
</body></html>`};
}
module.exports={packPage:packPage, enc85:enc85, dec85:dec85};

if(require.main===module){
const SRC=path.resolve(ROOT,process.argv[2]||'atuned-slim.html');
const OUT=path.resolve(ROOT,process.argv[3]||'atuned-packed.html');
const raw=fs.readFileSync(SRC);
const {stamp,page}=packPage(raw);
fs.writeFileSync(OUT,page);
console.log('  '+path.basename(SRC)+'  '+raw.length.toLocaleString()+' bytes');
console.log('  '+path.basename(OUT)+'  '+page.length.toLocaleString()+' bytes  '
 +(100-Math.round(page.length/raw.length*100))+'% smaller  build '+stamp);
}
