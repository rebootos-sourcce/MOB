// Worker-side bounded payload validation for the single-request MVP.
export const MAX_UPLOAD_BYTES=32*1024*1024;
export function validUpload(bytes,sha256){
 return Number.isSafeInteger(bytes)&&bytes>0&&bytes<=MAX_UPLOAD_BYTES&&typeof sha256==='string'&&/^[a-f0-9]{64}$/.test(sha256);
}
export async function readExact(request,bytes){
 const value=request.headers.get('content-length');
 if(value!==String(bytes)||!request.body)throw Error('Invalid upload length');
 const reader=request.body.getReader(),buffer=new Uint8Array(bytes);let offset=0;
 try{
  for(;;){
   const {done,value:part}=await reader.read();if(done)break;
   if(offset+part.byteLength>bytes)throw Error('Upload exceeds signed length');
   buffer.set(part,offset);offset+=part.byteLength;
  }
  if(offset!==bytes)throw Error('Incomplete upload');
  return buffer;
 }catch(error){try{await reader.cancel();}catch(_){}throw error;}
 finally{reader.releaseLock();}
}
export async function checksum(data){
 const digest=await crypto.subtle.digest('SHA-256',data);
 return Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
}
