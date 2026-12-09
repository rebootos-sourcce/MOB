// Same-origin JSON gate for the local-only demo; the server validates Host first.
const JSON_MEDIA_TYPE=/^application\/json(?:\s*;\s*charset\s*=\s*(?:"utf-8"|utf-8))?\s*$/i;
export function isSameOriginJsonRequest(headers){
 if(!headers||typeof headers.host!=='string'||typeof headers.origin!=='string'||typeof headers['content-type']!=='string')return false;
 return headers.origin==='http://'+headers.host&&JSON_MEDIA_TYPE.test(headers['content-type']);
}
