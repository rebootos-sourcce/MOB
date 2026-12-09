// Server-only credential registry; no global signing key in clients.
// The untrusted JWT subject is ONLY a lookup hint, never an identity.
import { verifyDeviceToken } from './auth.js';
const ID=/^[A-Za-z0-9_-]{1,128}$/;
const LOCAL_KEY=/^(rec|clip)-[A-Za-z0-9_-]{1,128}\.(mp4|webm)$/;
export function validId(v){return typeof v==='string'&&ID.test(v);}
export function credentialRegistry(raw){
  if(typeof raw!=='string'||!raw)throw Error('device registry not configured');
  const parsed=JSON.parse(raw);
  if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error('invalid device registry');
  const result=new Map(),secrets=new Set();
  for(const [id,secret] of Object.entries(parsed)){
    if(!validId(id)||typeof secret!=='string'||secret.length<32||secrets.has(secret))throw Error('invalid device registry entry');
    result.set(id,secret);secrets.add(secret);
  }
  return result;
}
export async function verifyRegisteredDevice(token,registry){
  if(typeof token!=='string'||token.length>4096)throw Error('invalid token');
  const parts=token.split('.');
  if(parts.length!==3)throw Error('invalid token');
  const hint=JSON.parse(atob(parts[1].replace(/-/g,'+').replace(/_/g,'/')));
  if(!hint||!validId(hint.sub)||!registry.has(hint.sub))throw Error('unregistered device');
  const verified=await verifyDeviceToken(token,registry.get(hint.sub));
  if(verified.deviceId!==hint.sub)throw Error('subject mismatch');
  return verified;
}
export function ownedObjectKey(deviceId,localKey){
  if(!validId(deviceId)||typeof localKey!=='string'||!LOCAL_KEY.test(localKey))throw Error('invalid object key');
  return 'devices/'+deviceId+'/'+localKey;
}
export function scopedObjectKey(key){
  if(typeof key!=='string')return false;
  const [prefix,id,local,...rest]=key.split('/');
  return prefix==='devices'&&validId(id)&&LOCAL_KEY.test(local||'')&&rest.length===0;
}
export function jobName(deviceId,distributionId){
  if(!validId(deviceId)||!validId(distributionId))throw Error('invalid job identity');
  return JSON.stringify([deviceId,distributionId]);
}
