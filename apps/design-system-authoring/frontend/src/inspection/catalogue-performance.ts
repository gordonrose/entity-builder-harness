import {
 frontendPerformanceLimits, invalidPerformanceRecord, unavailablePerformanceRecord,
 type FrontendPerformanceError, type FrontendPerformanceSource, type PerformanceContext, type PerformanceResult,
} from '@kanbien/platform-contracts/frontend-performance';
import type {BrowserPerformanceRecorder, PerformanceOperation, VitalContextSelection} from '@kanbien/platform-frontend-browser/observability';
import type {CatalogueOperation} from './performanceOperations';

export interface CatalogueContextInput {
 readonly designId:string; readonly revision:number; readonly theme:string;
 readonly settings:unknown; readonly fields:unknown; readonly scenarioId:string;
}
export interface CataloguePerformance {
 setContext(input:CatalogueContextInput):void;
 clearContext(cancelPending?:boolean):void;
 setSurfaceReady(ready:boolean):void;
 start(operation:CatalogueOperation,startedAt:number|null,expected?:string):void;
 commit(operation:CatalogueOperation,expected?:string):void;
 fail(operation:CatalogueOperation):void;
 cancel(operation:CatalogueOperation):void;
 unavailable(error:FrontendPerformanceError):void;
 getLastError():FrontendPerformanceError|null;
 vitalContext():VitalContextSelection|undefined;
 flush():Promise<void>;
 dispose():void;
}
interface CoordinatorOptions {
 readonly recorder:PerformanceResult<BrowserPerformanceRecorder>;
 readonly source:Promise<PerformanceResult<FrontendPerformanceSource>>;
 readonly environmentId:string;
 readonly navigation:PerformanceContext['navigation'];
 readonly initialPage:string|null;
 readonly hash:(serialized:string)=>Promise<string>;
 readonly now:()=>number;
 /** Returns a cancellation function; null means a drawing opportunity is unavailable. */
 readonly afterDraw:(complete:(at:number|null)=>void)=>null|(()=>void);
}
interface ContextSlot {readonly serialized:string;readonly scenarioId:string;readonly result:Promise<PerformanceResult<PerformanceContext>>;accepted?:PerformanceContext}
interface Pending {
 readonly operation:CatalogueOperation; readonly startedAt:number; readonly expected:string|undefined;
 readonly context:ContextSlot; handle?:PerformanceOperation; outcome?:'complete'|'failed'|'cancelled';
 completedAt?:number; cancelDraw?:()=>void; waitingForDraw?:boolean; waitingForSurface?:boolean;
}
const failed = (error:FrontendPerformanceError):PerformanceResult<never>=>({ok:false,error});

/** Settings use checked app values; sort object keys so representation order is not a new context. */
export function serializeCatalogueSettings(value:unknown):string {
 return JSON.stringify(value,(_key,item:unknown)=>item!==null&&typeof item==='object'&&!Array.isArray(item)
  ?Object.fromEntries(Object.entries(item).sort(([left],[right])=>left<right?-1:left>right?1:0)):item);
}
export function initialCataloguePage(path:string):string|null {
 if(['/forms','/controls','/fields','/__fixtures/controls'].includes(path))return 'forms';
 if(path==='/')return 'layout';
 return ({'/navigation':'navigation','/surfaces':'surfaces','/shadows':'surfaces','/typography':'typography','/art-direction':'typography','/colour':'colour','/showcase':'showcase'} as Record<string,string>)[path]??null;
}

/** App lifecycle coordination; timestamps and context are captured before asynchronous metadata. */
export function createCatalogueCoordinator(options:CoordinatorOptions):CataloguePerformance {
 let lastError:FrontendPerformanceError|null=options.recorder.ok?null:options.recorder.error;
 let current:ContextSlot|undefined,contextSequence=0,changed=false,disposed=false,surfaceReady=true;
 const pending=new Set<Pending>(),active=new Map<CatalogueOperation,Pending>();
 const retain=(error:FrontendPerformanceError)=>{lastError=error;};
 const source=options.source.catch(()=>failed(unavailablePerformanceRecord('source','setup','dependency-failed')));
 void source.then(result=>{if(!result.ok)retain(result.error);});
 function deliver(item:Pending):void {
  if(!item.handle||!item.outcome)return;
  try{
   if(item.outcome==='complete')item.handle.complete({completedAt:item.completedAt!});
   else if(item.outcome==='failed')item.handle.fail();else item.handle.cancel();
  }catch{retain(unavailablePerformanceRecord('timing','lifecycle','dependency-failed'));}
  pending.delete(item);
 }
 function settle(item:Pending,outcome:'failed'|'cancelled'):void {
  if(item.outcome)return;
  item.outcome=outcome;
  try{item.cancelDraw?.();}catch{retain(unavailablePerformanceRecord('timing','lifecycle','dependency-failed'));}
  if(active.get(item.operation)===item)active.delete(item.operation);
  deliver(item);
 }
 function start(operation:CatalogueOperation,startedAt:number|null,expected?:string):void {
  if(disposed)return;
  const previous=active.get(operation);if(previous)settle(previous,'cancelled');
  if(operation==='page.ready'&&(!options.initialPage||current?.scenarioId!==options.initialPage)){retain(invalidPerformanceRecord('timing','operation','unsupported'));return;}
  let now:number;try{now=options.now();}catch{retain(unavailablePerformanceRecord('timing','clock','dependency-failed'));return;}
  if(startedAt===null||!Number.isFinite(startedAt)||startedAt<0||startedAt>now){
   retain(invalidPerformanceRecord('timing','timestamp',startedAt===null?'unsupported':'out-of-range'));return;
  }
  if(!current){retain(unavailablePerformanceRecord('timing','context-selection','not-active'));return;}
  if(!options.recorder.ok){retain(options.recorder.error);return;}
  if(pending.size>=32){retain(unavailablePerformanceRecord('timing','lifecycle','capacity-exhausted'));return;}
  const item:Pending={operation,startedAt,expected,context:current};pending.add(item);active.set(operation,item);
  void item.context.result.then(result=>{
   if(disposed||!pending.has(item))return;
   if(!result.ok){retain(result.error);pending.delete(item);if(active.get(operation)===item)active.delete(operation);return;}
   if(!options.recorder.ok)return;
   const started=options.recorder.value.start(operation,{startedAt,contextId:result.value.id});
   if(!started.ok){retain(started.error);pending.delete(item);if(active.get(operation)===item)active.delete(operation);return;}
   item.handle=started.value;deliver(item);
  }).catch(()=>{retain(unavailablePerformanceRecord('timing','setup','dependency-failed'));pending.delete(item);if(active.get(operation)===item)active.delete(operation);});
 }
 function commit(operation:CatalogueOperation,expected?:string):void {
   const item=active.get(operation);
   if(!item||item.expected!==expected||item.outcome||item.waitingForDraw)return;
   if(!surfaceReady&&!operation.endsWith('.complete')&&!operation.endsWith('.feedback')){item.waitingForSurface=true;return;}
   item.waitingForSurface=false;item.waitingForDraw=true;
   let cancel:null|(()=>void);
   try{cancel=options.afterDraw(at=>{
    if(disposed||item.outcome)return;
    if(at===null){retain(unavailablePerformanceRecord('timing','clock','dependency-failed'));settle(item,'cancelled');return;}
    item.outcome='complete';item.completedAt=at;
    if(active.get(operation)===item)active.delete(operation);
    deliver(item);
   });}catch{cancel=null;}
   if(cancel===null){retain(unavailablePerformanceRecord('timing','clock','dependency-failed'));settle(item,'cancelled');}
   else item.cancelDraw=cancel;
 }
 return {
  setContext(input){
   if(disposed)return;
   let serialized:string;
   try{serialized=serializeCatalogueSettings(input);}catch{retain(unavailablePerformanceRecord('context','setup','dependency-failed'));current=undefined;return;}
   if(current?.serialized===serialized)return;
   if(contextSequence>=frontendPerformanceLimits.contexts){retain(unavailablePerformanceRecord('context','lifecycle','capacity-exhausted'));current=undefined;return;}
   changed ||= current!==undefined;
   ++contextSequence;const scenarioId=input.scenarioId;
   const hashed=Promise.resolve().then(()=>options.hash(serialized)).catch(()=>null);
   const result=Promise.all([source,hashed]).then(async ([source,settingsHash]):Promise<PerformanceResult<PerformanceContext>>=>{
    if(!source.ok)return source;
    if(settingsHash===null)return failed(unavailablePerformanceRecord('context','setup','dependency-failed'));
    if(!options.recorder.ok)return options.recorder;
    if(disposed)return failed(unavailablePerformanceRecord('context','lifecycle','not-active'));
    const id='catalogue-'+await options.hash(JSON.stringify([source.value,options.environmentId,options.navigation,scenarioId,settingsHash]));
    return options.recorder.value.registerContext({schema:'kanbien.frontend-performance-context/v1',id,
     appId:source.value.appId,sourceId:source.value.sourceId,measurementVersion:source.value.measurementVersion,mode:source.value.mode,
     environmentId:options.environmentId,scenarioId,settingsHash,navigation:options.navigation});
   }).catch(()=>failed(unavailablePerformanceRecord('context','setup','dependency-failed')));
   const slot:ContextSlot={serialized,scenarioId,result};current=slot;
   void result.then(result=>{if(result.ok)slot.accepted=result.value;else retain(result.error);});
  },
  clearContext(cancelPending=false){if(current){changed=true;current=undefined;}if(cancelPending)for(const item of active.values())settle(item,'cancelled');},
  setSurfaceReady(ready){
   surfaceReady=ready;
   for(const item of active.values()){
    if(!ready&&item.waitingForDraw&&!item.operation.endsWith('.complete')&&!item.operation.endsWith('.feedback')){
     try{item.cancelDraw?.();}catch{retain(unavailablePerformanceRecord('timing','lifecycle','dependency-failed'));}
     item.waitingForDraw=false;item.waitingForSurface=true;
    }else if(ready&&item.waitingForSurface)commit(item.operation,item.expected);
   }
  },
  start,
  commit,
  fail(operation){const item=active.get(operation);if(item)settle(item,'failed');},
  cancel(operation){const item=active.get(operation);if(item)settle(item,'cancelled');},
  unavailable:retain,
  getLastError:()=>lastError,
  vitalContext:()=>current?.accepted?{contextId:current.accepted.id,eligibleForComparison:!changed}:undefined,
  async flush(){if(options.recorder.ok)await options.recorder.value.flush();},
  dispose(){
   if(disposed)return;
   for(const item of active.values())settle(item,'cancelled');
   disposed=true;for(const item of pending){try{item.cancelDraw?.();}catch{retain(unavailablePerformanceRecord('timing','lifecycle','dependency-failed'));}}pending.clear();active.clear();
   if(options.recorder.ok){try{options.recorder.value.dispose();}catch{retain(unavailablePerformanceRecord('source','lifecycle','dependency-failed'));}}
  },
 };
}

interface InputEvent {readonly timeStamp:number;readonly eventPhase?:number;readonly nativeEvent?:{readonly eventPhase:number}}
export function normalizeCatalogueInputTime(timeStamp:number,timeOrigin:number,now:number):number|null {
 const time=timeStamp>=timeOrigin?timeStamp-timeOrigin:timeStamp;
 return Number.isFinite(time)&&time>=0&&time<=now?time:null;
}
/** One dispatch and one declaration own each timestamp, including React portal events. */
export function createSelectionInputCapture(options:{now:()=>number;timeOrigin:number;schedule:(callback:()=>void)=>unknown;cancel:(timer:unknown)=>void}){
 const inputs=new Map<string,{event:InputEvent;time:number|null}>();let cleanup:unknown;
 const clear=()=>{inputs.clear();if(cleanup!==undefined){try{options.cancel(cleanup);}catch{/* Cleared inputs cannot be consumed. */}}cleanup=undefined;};
 return {
  capture(key:string,event:InputEvent){
   try{
    inputs.set(key,{event,time:normalizeCatalogueInputTime(event.timeStamp,options.timeOrigin,options.now())});
    if(cleanup===undefined)cleanup=options.schedule(()=>{inputs.clear();cleanup=undefined;});
   }catch{clear();}
  },
  take(key:string):number|null {
   const value=inputs.get(key);inputs.delete(key);
   return value&&(value.event.nativeEvent?.eventPhase??value.event.eventPhase??0)!==0?value.time:null;
  },
  clear,
 };
}
