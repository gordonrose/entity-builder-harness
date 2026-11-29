import {createContext,useContext,useEffect,useLayoutEffect,useMemo,useRef,useState,type ReactNode} from 'react';
import {createBrowserPerformanceRecorder} from '@kanbien/platform-frontend-browser/observability';
import {unavailablePerformanceRecord,type FrontendPerformanceBatch,type FrontendPerformanceSource,type PerformanceContext,type PerformanceResult} from '@kanbien/platform-contracts/frontend-performance';
import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
import {usePreviewTheme} from '../authoring/PreviewTheme';
import {usePreviewFields} from './usePreviewFields';
import {cataloguePerformanceOperations,type CatalogueOperation} from './performanceOperations';
import {createCatalogueCoordinator,createSelectionInputCapture,initialCataloguePage,normalizeCatalogueInputTime,type CataloguePerformance} from './catalogue-performance';

export interface CataloguePerformanceOptions {
 readonly document:Document;
 readonly source:Promise<PerformanceResult<FrontendPerformanceSource>>;
 readonly send:(batch:FrontendPerformanceBatch)=>Promise<void>;
 readonly environmentId:string;
 readonly navigation:PerformanceContext['navigation'];
}
/** Capture the original drawing opportunity even when source metadata is still pending. */
export function scheduleCatalogueDrawing(document:Document,complete:(at:number|null)=>void):null|(()=>void){
 const view=document.defaultView!;
 if(document.visibilityState==='hidden'||typeof view.requestAnimationFrame!=='function')return null;
 let frame:number|undefined,ended=false;
 const timer=view.setTimeout(()=>{cancel();complete(null);},1000);
 const cancel=()=>{ended=true;try{view.clearTimeout(timer);}catch{/* Delivery is gated by ended. */}if(frame!==undefined){try{view.cancelAnimationFrame(frame);}catch{/* Delivery is gated by ended. */}}};
 const unavailable=()=>{if(!ended){cancel();complete(null);}};
 try{frame=view.requestAnimationFrame(()=>{try{frame=view.requestAnimationFrame(()=>{
  if(ended)return;
  try{const at=document.visibilityState==='hidden'?null:view.performance.now();cancel();complete(at);}catch{unavailable();}
 });}catch{unavailable();}});}catch{unavailable();}
 return cancel;
}
/** Product bootstrap supplies the loopback transport and source; this adapter owns app readiness. */
export function createCataloguePerformance(options:CataloguePerformanceOptions):CataloguePerformance {
 const view=options.document.defaultView!;
 let controller:CataloguePerformance|undefined;
 const recorder=createBrowserPerformanceRecorder({document:options.document,operations:cataloguePerformanceOperations,
  send:async batch=>{try{await options.send(batch);}catch(cause){controller?.unavailable(unavailablePerformanceRecord('batch','delivery','dependency-failed'));throw cause;}},
  selectVitalContext:()=>controller?.vitalContext()});
 controller=createCatalogueCoordinator({...options,recorder,initialPage:initialCataloguePage(view.location.pathname),now:()=>view.performance.now(),
  hash:async serialized=>Array.from(new Uint8Array(await view.crypto.subtle.digest('SHA-256',new TextEncoder().encode(serialized))),byte=>byte.toString(16).padStart(2,'0')).join(''),
  afterDraw:complete=>scheduleCatalogueDrawing(options.document,complete)});
 return controller;
}
const Context=createContext<CataloguePerformance|null>(null);
export function CataloguePerformanceProvider({performance,children}:{performance:CataloguePerformance;children:ReactNode}){
 return <Context.Provider value={performance}>{children}</Context.Provider>;
}
export function useCataloguePerformance(){return useContext(Context);}
export function catalogueInputTime(event:{timeStamp:number}):number|null {
 try{return normalizeCatalogueInputTime(event.timeStamp,performance.timeOrigin,performance.now());}catch{return null;}
}
export function useSelectionInput(scope:string){
 const input=useMemo(()=>createSelectionInputCapture({now:()=>performance.now(),timeOrigin:performance.timeOrigin,
  schedule:callback=>setTimeout(callback,0),cancel:timer=>clearTimeout(timer as ReturnType<typeof setTimeout>)}),[scope]);
 useEffect(()=>()=>input.clear(),[input]);
 return input;
}
export function useCatalogueCommit(operation:CatalogueOperation,expected:string,ready=true){
 const recorder=useCataloguePerformance();
 useEffect(()=>{if(ready)recorder?.commit(operation,expected);},[recorder,operation,expected,ready]);
 useEffect(()=>()=>recorder?.cancel(operation),[recorder,operation]);
}

/** Applied-frame markers are owned by the frame connection, not inferred from HTTP load. */
export function catalogueFramesReady(document:Document):boolean {
 return Array.from(document.querySelectorAll<HTMLIFrameElement>('iframe[data-preview-version]')).every(frame=>frame.dataset.previewApplied===frame.dataset.previewVersion&&frame.dataset.previewFailed!==frame.dataset.previewVersion);
}
export function useCataloguePage(id:string,measurementEligible:boolean){
 const recorder=useCataloguePerformance(),working=useDesignSystem(),fields=usePreviewFields(),{theme}=usePreviewTheme();
 const pageStarted=useRef(false),scenarioId=id==='controls'?'forms':id;
 const [framesReady,setFramesReady]=useState(false);
 useLayoutEffect(()=>{
  const read=()=>setFramesReady(catalogueFramesReady(document));read();
  const observer=new MutationObserver(read);observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-preview-version','data-preview-applied','data-preview-failed']});
  return()=>observer.disconnect();
 },[id]);
 useEffect(()=>{if(working.loadFailed){recorder?.fail('design.switch');recorder?.fail('page.ready');}},[recorder,working.loadFailed]);
 useLayoutEffect(()=>{
  if(!recorder)return;
  if(!measurementEligible){recorder.clearContext(true);return;}
  recorder.setSurfaceReady(framesReady&&catalogueFramesReady(document));
  if(!working.ready){recorder.clearContext();return;}
  recorder.setContext({designId:working.identity,revision:working.revision,settings:working.settings,fields:fields.policy,theme,scenarioId});
 },[recorder,measurementEligible,framesReady,working.ready,working.identity,working.revision,working.settings,fields.policy,theme,scenarioId]);
 useEffect(()=>{
  if(!recorder||!measurementEligible||!working.ready||!framesReady||!catalogueFramesReady(document))return;
  if(!document.fonts){recorder.unavailable(unavailablePerformanceRecord('timing','setup','dependency-failed'));return;}
  let active=true;
  void document.fonts.ready.then(()=>{
   if(!active||!catalogueFramesReady(document))return;
   if(!pageStarted.current&&initialCataloguePage(location.pathname)===scenarioId){pageStarted.current=true;recorder.start('page.ready',0);recorder.commit('page.ready');}
   recorder.commit('design.switch',working.identity);
   document.documentElement.dataset.catalogueReady=scenarioId;
  }).catch(()=>recorder.unavailable(unavailablePerformanceRecord('timing','setup','dependency-failed')));
  return()=>{active=false;};
 },[recorder,measurementEligible,working.ready,working.identity,working.settings,theme,framesReady,scenarioId]);
}
