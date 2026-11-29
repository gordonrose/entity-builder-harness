import {createBrowserPerformanceRecorder,readLocalPerformanceSource,sendLocalPerformanceBatch} from '@kanbien/platform-frontend-browser/observability';
import type {DesignSettings} from '@kanbien/design-system';
import {consumerPerformanceOperations} from './performance-operations';

/** The product records the actual published settings after their content commits. */
export function consumerPerformance(){
 const source=readLocalPerformanceSource(location.origin,document.querySelector('meta[name="kanbien-frontend-performance-source"]')?.getAttribute('content')??null);
 let contextId:string|undefined,started=false;
 const recorder=createBrowserPerformanceRecorder({document,operations:consumerPerformanceOperations,
  send:batch=>sendLocalPerformanceBatch(location.origin,batch),selectVitalContext:()=>contextId?{contextId,eligibleForComparison:true}:undefined});
 const onError=()=>{document.documentElement.dataset.consumerReady='failed';};
 const onReady=(settings:DesignSettings)=>{
  if(started)return;started=true;
  void document.fonts.ready.then(()=>new Promise<number>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(performance.now()))))).then(async at=>{
   document.documentElement.dataset.consumerReady='ready';
   const metadata=await source;if(!metadata.ok||!recorder.ok)return;
   const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(settings)))),byte=>byte.toString(16).padStart(2,'0')).join('');
   const checked=recorder.value.registerContext({schema:'kanbien.frontend-performance-context/v1',id:'published-'+crypto.randomUUID(),appId:metadata.value.appId,
    sourceId:metadata.value.sourceId,measurementVersion:metadata.value.measurementVersion,mode:metadata.value.mode,environmentId:'local-browser-unqualified',scenarioId:'published-design',settingsHash:hash,
    navigation:(performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined)?.type==='reload'?'repeat-visit':'first-visit'});
   if(!checked.ok)return;contextId=checked.value.id;
   const operation=recorder.value.start('page.ready',{startedAt:0,contextId});if(operation.ok)operation.value.complete({completedAt:at});
  }).catch(onError);
 };
 return {onReady,onError,dispose:()=>{if(recorder.ok)recorder.value.dispose();}};
}
