import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
import {createContext,useContext,useMemo,useState,type ReactNode} from 'react';
import {LayoutPrimitivesScope,defaultLayoutPrimitivesPolicy,validateLayoutPrimitives,useDesignSettings,type LayoutPrimitivesPolicy} from '@kanbien/design-system';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {browserSession} from '../colour-session';

export function layoutPrimitivesSessionKey(product:string,design:string,preset:string){
 return 'kanbien.preview-layout-primitives/v1:'+JSON.stringify([product,design,preset]);
}
export function readLayoutPrimitives(storage:Pick<Storage,'getItem'>|null,key:string){
 try{
  if(!storage)return {value:null,notice:'Session storage is unavailable; changes cannot be saved.'};
  const raw=storage.getItem(key);if(raw===null)return {value:null,notice:''};
  if(raw.length>1024)throw Error('Invalid layout settings');
  return {value:validateLayoutPrimitives(JSON.parse(raw)),notice:''};
 }catch{return {value:null,notice:'Layout settings could not be restored; the design baseline is retained.'};}
}
export function saveLayoutPrimitives(storage:Pick<Storage,'setItem'>|null,key:string,raw:unknown){
 const value=validateLayoutPrimitives(raw);if(!storage)throw Error('Session storage unavailable');
 storage.setItem(key,JSON.stringify(value));return value;
}
function useStateForDesign(){const system=useDesignSystem();return {policy:system.patch.layoutPrimitives??system.baseline?.layoutPrimitives??defaultLayoutPrimitivesPolicy,identity:system.identity,revision:system.revision,notice:system.notice,save:(raw:Parameters<typeof validateLayoutPrimitives>[0],_revision=system.revision)=>{const value=validateLayoutPrimitives(raw);system.update({layoutPrimitives:value});return value;}};}
const Context=createContext<ReturnType<typeof useStateForDesign>|null>(null);
export function PreviewLayoutPrimitivesProvider({children}:{children:ReactNode}){
 const state=useStateForDesign();
 return <Context.Provider value={state}><LayoutPrimitivesScope policy={state.policy} className="preview-layout-foundations">{children}</LayoutPrimitivesScope></Context.Provider>;
}
export function usePreviewLayoutPrimitives(){
 const value=useContext(Context);if(!value)throw Error('Layout foundations provider is missing.');return value;
}
