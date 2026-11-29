import {
 frontendPerformanceLimits, invalidPerformanceRecord, unavailablePerformanceRecord,
 validateFrontendPerformanceSource,
 type FrontendPerformanceBatch, type FrontendPerformanceSource, type PerformanceResult,
} from '@kanbien/platform-contracts/frontend-performance';

function loopback(origin:string):boolean {
 try {
  const url=new URL(origin);
  return url.protocol==='http:'&&['127.0.0.1','[::1]'].includes(url.hostname)
   &&!url.username&&!url.password&&url.pathname==='/'&&!url.search&&!url.hash;
 }catch{return false;}
}

/** No authoring token or cookies travel with performance observations. */
export async function readLocalPerformanceSource(origin:string,documentSource:string|null,request:typeof fetch=fetch):Promise<PerformanceResult<FrontendPerformanceSource>> {
 if(!loopback(origin))return {ok:false,error:invalidPerformanceRecord('source','root','unsupported')};
 let bound:PerformanceResult<FrontendPerformanceSource>;
 try{bound=validateFrontendPerformanceSource(JSON.parse(documentSource??'null'));}
 catch{return {ok:false,error:invalidPerformanceRecord('source','root','invalid-format')};}
 if(!bound.ok)return bound;
 try {
  const response=await request(new URL('/__performance/context',origin),{
   credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(5000),headers:{accept:'application/json'},
  });
  if(!response.ok||!response.body||!/^application\/json(?:\s*;|$)/i.test(response.headers.get('content-type')??'')){
   await response.body?.cancel();return {ok:false,error:unavailablePerformanceRecord('source','setup','dependency-failed')};
  }
  const reader=response.body.getReader(),decoder=new TextDecoder();let size=0,text='';
  try {
   while(true){
    const chunk=await reader.read();if(chunk.done)break;
    size+=chunk.value.byteLength;
    if(size>frontendPerformanceLimits.batchBytes){await reader.cancel();return {ok:false,error:invalidPerformanceRecord('source','collection','out-of-range')};}
    text+=decoder.decode(chunk.value,{stream:true});
   }
   text+=decoder.decode();
  }finally{reader.releaseLock();}
  let value:unknown;
  try{value=JSON.parse(text);}catch{return {ok:false,error:invalidPerformanceRecord('source','root','invalid-format')};}
  const checked=validateFrontendPerformanceSource(value);
  if(!checked.ok)return checked;
  if(Object.keys(bound.value).some(key=>bound.value[key as keyof FrontendPerformanceSource]!==checked.value[key as keyof FrontendPerformanceSource]))
   return {ok:false,error:invalidPerformanceRecord('source','root','definition-mismatch')};
  return checked;
 }catch{return {ok:false,error:unavailablePerformanceRecord('source','setup','dependency-failed')};}
}

export async function sendLocalPerformanceBatch(origin:string,batch:FrontendPerformanceBatch,request:typeof fetch=fetch):Promise<void> {
 if(!loopback(origin))throw invalidPerformanceRecord('batch','root','unsupported');
 const body=JSON.stringify(batch);
 if(new TextEncoder().encode(body).byteLength>frontendPerformanceLimits.batchBytes)
  throw invalidPerformanceRecord('batch','collection','out-of-range');
 try {
  const response=await request(new URL('/__performance/observations',origin),{
   method:'POST',body,credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(5000),
   headers:{'content-type':'application/json'},
  });
  await response.body?.cancel();
  if(!response.ok||!/^application\/json(?:\s*;|$)/i.test(response.headers.get('content-type')??''))
   throw unavailablePerformanceRecord('batch','delivery','dependency-failed');
 }catch{throw unavailablePerformanceRecord('batch','delivery','dependency-failed');}
}
