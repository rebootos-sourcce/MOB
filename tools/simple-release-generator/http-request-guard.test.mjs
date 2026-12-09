import assert from 'node:assert/strict';
import {isSameOriginJsonRequest} from './http-request-guard.mjs';
const headers={host:'127.0.0.1:8788',origin:'http://127.0.0.1:8788','content-type':'application/json'};
const cases=[
 ['same-origin JSON accepted',headers,true],
 ['utf8 charset accepted',{...headers,'content-type':'application/json; charset=UTF-8'},true],
 ['quoted charset accepted',{...headers,'content-type':'application/json; charset="utf-8"'},true],
 ['case-insensitive MIME accepted',{...headers,'content-type':'Application/JSON; Charset=utf-8'},true],
 ['space around delimiter accepted',{...headers,'content-type':'application/json ; charset = utf-8'},true],
 ['JSON suffix rejected',{...headers,'content-type':'application/jsonp'},false],
 ['JSON extra type rejected',{...headers,'content-type':'application/json-bogus'},false],
 ['unsupported charset rejected',{...headers,'content-type':'application/json; charset=latin1'},false],
 ['extra MIME parameter rejected',{...headers,'content-type':'application/json; boundary=hidden'},false],
 ['trailing MIME parameter rejected',{...headers,'content-type':'application/json; charset=utf-8; extra=1'},false],
 ['other origin rejected',{...headers,origin:'http://elsewhere.example'},false],
 ['missing origin rejected',{...headers,origin:undefined},false],
 ['missing Host rejected',{...headers,host:undefined},false],
 ['missing content type rejected',{...headers,'content-type':undefined},false],
 ['https-origin mismatch rejected',{...headers,origin:'https://127.0.0.1:8788'},false],
 ['null headers rejected',null,false]
];
for(const [name,input,expected] of cases)assert.equal(isSameOriginJsonRequest(input),expected,name);
console.log(JSON.stringify({passed:cases.length,failed:0,networkCalls:0},null,2));
