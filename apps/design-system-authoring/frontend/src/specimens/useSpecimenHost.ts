import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
import {usePreviewTheme} from '../authoring/PreviewTheme';
import type {SpecimenContextValue,SpecimenKind} from './specimen-context';

export function useSpecimenHost(kind:SpecimenKind,parameters:unknown){
 const system=useDesignSystem(),{theme}=usePreviewTheme(),frame=useRef<HTMLIFrameElement>(null);
 const [applied,setApplied]=useState(0),[failed,setFailed]=useState(0);
 const settings=useMemo(()=>{if(system.settings)return system.settings;if(!system.captureReady)return null;try{return system.capture();}catch{return null;}},[system.settings,system.captureReady,system.patch,system.identity]);
 const serialized=useMemo(()=>JSON.stringify({design:system.identity,theme,settings,parameters}),[system.identity,theme,settings,parameters]);
 const selected=useRef({serialized,version:1});
 if(selected.current.serialized!==serialized)selected.current={serialized,version:selected.current.version+1};
 const version=selected.current.version;
 const send=useCallback(()=>{
  if(!settings)return;
  const message:SpecimenContextValue={type:'kanbien.specimen-context/v1',kind,version,design:system.identity,theme,settings,parameters};
  frame.current?.contentWindow?.postMessage(message,location.origin);
 },[kind,version,system.identity,settings,theme,parameters]);
 useEffect(()=>{send();},[send]);
 useEffect(()=>{
  const receive=(event:MessageEvent)=>{
   if(event.origin!==location.origin||event.source!==frame.current?.contentWindow||!event.data||typeof event.data!=='object'||event.data.kind!==kind)return;
   if(event.data.type==='kanbien.specimen-ready/v1'){send();return;}
   if(event.data.version!==version)return;
   if(event.data.type==='kanbien.specimen-applied/v1')setApplied(version);
   if(event.data.type==='kanbien.specimen-failed/v1')setFailed(version);
  };
  window.addEventListener('message',receive);return()=>window.removeEventListener('message',receive);
 },[kind,send,version]);
 return {frame,send,attributes:{'data-preview-version':version,'data-preview-applied':applied,'data-preview-failed':failed}};
}
