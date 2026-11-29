import assert from 'node:assert/strict';
import {test} from 'node:test';
import {frontendPerformanceLimits,type FrontendPerformanceBatch} from '@kanbien/platform-contracts/frontend-performance';
import {readLocalPerformanceSource as readBoundSource,sendLocalPerformanceBatch as sendCataloguePerformanceBatch} from '../transport';

const origin='http://127.0.0.1:5194';
const source={schema:'kanbien.frontend-performance-source/v1',appId:'design-system-authoring',
 sourceId:'a'.repeat(64),measurementVersion:'frontend-performance-v1',mode:'development'};
const batch:FrontendPerformanceBatch={schema:'kanbien.frontend-performance-batch/v1',documentId:'fixture',batchSequence:0,contexts:[],timings:[],vitals:[],droppedCount:0};
const response=(value:unknown,status=200)=>new Response(JSON.stringify(value),{status,headers:{'content-type':'application/json'}});
const fetcher=(run:(url:URL,init:RequestInit)=>Promise<Response>):typeof fetch=>((input:unknown,init:RequestInit)=>run(new URL(String(input)),init)) as typeof fetch;
const readCataloguePerformanceSource=(url:string,request:typeof fetch)=>readBoundSource(url,JSON.stringify(source),request);

test('metadata is bound to the loaded development document, never a newer server snapshot',async()=>{
 const noRequest=fetcher(async()=>{assert.fail('unexpected request');});
 for(const value of [null,'{'])
  assert.equal((await readBoundSource(origin,value,noRequest)).ok,false);
 for(const value of [{...source,sourceId:'b'.repeat(64)},{...source,appId:'other-app'},{...source,measurementVersion:'other-version'}]){
  const result=await readBoundSource(origin,JSON.stringify(source),fetcher(async()=>response(value)));
  assert.equal(result.ok,false);
  if(!result.ok)assert.equal(result.error.code,'FRONTEND_PERFORMANCE_INVALID');
 }
 const built={...source,mode:'built-preview'};
 assert.deepEqual(await readBoundSource(origin,JSON.stringify(built),fetcher(async()=>response(built))),{ok:true,value:built});
});

test('metadata uses the exact credential-free local endpoint and shared source validation',async()=>{
 let calls=0;
 const result=await readCataloguePerformanceSource(origin,fetcher(async(url,init)=>{
  calls++;assert.equal(url.href,origin+'/__performance/context');
  assert.equal(init.credentials,'omit');assert.equal(init.redirect,'error');assert.equal(init.cache,'no-store');
  assert.ok(init.signal);assert.equal(new Headers(init.headers).get('authorization'),null);
  return response(source);
 }));
 assert.deepEqual(result,{ok:true,value:source});assert.equal(calls,1);
});

test('external, credential-bearing and path-bearing origins never issue requests',async()=>{
 const noRequest=fetcher(async()=>{assert.fail('unexpected request');});
 for(const url of ['https://example.invalid','http://127.0.0.1:5194/path','http://user:secret@127.0.0.1:5194','http://localhost:5194']){
  assert.equal((await readCataloguePerformanceSource(url,noRequest)).ok,false);
  await assert.rejects(sendCataloguePerformanceBatch(url,batch,noRequest),{code:'FRONTEND_PERFORMANCE_INVALID'});
 }
});

test('source failures and a stale HTML fallback cannot become source metadata',async()=>{
 for(const value of [new Response('fallback',{headers:{'content-type':'text/html'}}),response({},503),response({...source,sourceId:'bad'}),response('not a source')]){
  assert.equal((await readCataloguePerformanceSource(origin,fetcher(async()=>value))).ok,false);
 }
 const result=await readCataloguePerformanceSource(origin,fetcher(async()=>{throw new Error('private-canary');}));
 assert.equal(result.ok,false);assert.ok(!JSON.stringify(result).includes('private-canary'));
});

test('malformed and oversized streamed metadata are rejected with safe diagnostics',async()=>{
 for(const text of ['{', 'x'.repeat(frontendPerformanceLimits.batchBytes+1)]){
  const result=await readCataloguePerformanceSource(origin,fetcher(async()=>new Response(text,{headers:{'content-type':'application/json'}})));
  assert.equal(result.ok,false);if(!result.ok)assert.equal(result.error.code,'FRONTEND_PERFORMANCE_INVALID');
 }
});

test('delivery posts one bounded batch without authoring credentials or replay',async()=>{
 let calls=0;
 await sendCataloguePerformanceBatch(origin,batch,fetcher(async(url,init)=>{
  calls++;assert.equal(url.href,origin+'/__performance/observations');assert.equal(init.method,'POST');
  assert.equal(init.credentials,'omit');assert.equal(init.redirect,'error');assert.ok(init.signal);
  assert.deepEqual(JSON.parse(String(init.body)),batch);assert.equal(new Headers(init.headers).get('authorization'),null);
  return response({accepted:0,replaced:0,duplicates:0,evicted:0});
 }));
 assert.equal(calls,1);
 for(const value of [response({},503),new Response('fallback',{headers:{'content-type':'text/html'}})]){
  await assert.rejects(sendCataloguePerformanceBatch(origin,batch,fetcher(async()=>{calls++;return value;})),{code:'FRONTEND_PERFORMANCE_UNAVAILABLE'});
 }
 assert.equal(calls,3);
 await assert.rejects(sendCataloguePerformanceBatch(origin,batch,fetcher(async()=>{throw new Error('private-canary');})),error=>!JSON.stringify(error).includes('private-canary'));
});

test('oversized outgoing content never reaches the network',async()=>{
 const oversized={...batch,documentId:'x'.repeat(frontendPerformanceLimits.batchBytes)};
 await assert.rejects(sendCataloguePerformanceBatch(origin,oversized,fetcher(async()=>{assert.fail('unexpected request');})),{code:'FRONTEND_PERFORMANCE_INVALID'});
});
