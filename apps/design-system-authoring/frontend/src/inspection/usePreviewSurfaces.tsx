import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
import {createContext,useContext,useMemo,useState,type ReactNode} from 'react';
import {SurfacesScope,ShadowScope,useDesignSettings,defaultSurfacesPolicy,validateSurfaces,type SurfacesPolicy} from '@kanbien/design-system';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {browserSession} from '../colour-session';
import {usePreviewShadows} from './usePreviewShadows';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {useThemedPreviewColours as usePreviewColours} from '../authoring/PreviewTheme';
import {revisionedValue,saveRevision,type RevisionSave} from '@kanbien/design-catalogue/authoring';
export const surfacesSessionKey=(product:string,design:string,preset:string)=>'kanbien.preview-surfaces/v1:'+JSON.stringify([product,design,preset]);
export const surfacesSessionLimit=8192;
const surfaceSessionSchema='kanbien.preview-surfaces/v2';
type SurfaceSnapshot=Readonly<{value:SurfacesPolicy|null;revision:number;notice:string}>;
function savedSurface(value:unknown):{revision:number;policy:SurfacesPolicy}|null{
 if(!value||typeof value!=='object'||Array.isArray(value))return null;
 const record=value as Record<string,unknown>;
 if(record.schema!==surfaceSessionSchema)return null;
 if(Object.keys(record).some(key=>!['schema','revision','policy'].includes(key))||typeof record.revision!=='number'||!Number.isSafeInteger(record.revision)||record.revision<0)throw Error('Invalid surfaces');
 return {revision:record.revision,policy:validateSurfaces(record.policy)};
}
export function readSurfaceSnapshot(storage:Pick<Storage,'getItem'>|null,key:string):SurfaceSnapshot{
 try{
  if(!storage)return {value:null,revision:0,notice:'Session storage is unavailable; surfaces cannot be saved.'};const raw=storage.getItem(key);if(raw===null)return {value:null,revision:0,notice:''};if(raw.length>surfacesSessionLimit)throw Error('Invalid surfaces');
  const parsed=JSON.parse(raw),saved=savedSurface(parsed);
  return saved?{value:saved.policy,revision:saved.revision,notice:''}:{value:validateSurfaces(parsed),revision:0,notice:''};
 }catch{return {value:null,revision:0,notice:'Surface settings could not be restored; the design baseline is retained.'};}
}
export function readSurfaces(storage:Pick<Storage,'getItem'>|null,key:string){
 const snapshot=readSurfaceSnapshot(storage,key);return {value:snapshot.value,notice:snapshot.notice};
}
export function saveSurfaceSnapshot(storage:Pick<Storage,'getItem'|'setItem'>|null,key:string,raw:unknown,baseRevision:number):RevisionSave<SurfacesPolicy>{
 if(!storage)throw Error('Session storage unavailable');
 const loaded=readSurfaceSnapshot(storage,key),current=revisionedValue(loaded.value??validateSurfaces(raw),loaded.revision),result=saveRevision(current,baseRevision,raw,validateSurfaces);
 if(result.kind==='conflict')return result;
 const bytes=JSON.stringify({schema:surfaceSessionSchema,revision:result.current.revision,policy:result.current.value});if(bytes.length>surfacesSessionLimit)throw Error('Surface settings exceed session limit');storage.setItem(key,bytes);return result;
}
export function saveSurfaces(storage:Pick<Storage,'getItem'|'setItem'>|null,key:string,raw:unknown){
 const result=saveSurfaceSnapshot(storage,key,raw,readSurfaceSnapshot(storage,key).revision);if(result.kind==='conflict')throw Error('Surface settings changed');return result.current.value;
}
function useStateForDesign(){const system=useDesignSystem();return {policy:system.patch.surfaces??system.baseline?.surfaces??defaultSurfacesPolicy,identity:system.identity,revision:system.revision,notice:system.notice,save:(raw:Parameters<typeof validateSurfaces>[0],_revision=system.revision)=>{const value=validateSurfaces(raw);system.update({surfaces:value});return {kind:'saved' as const,current:{value,revision:system.revision}};}};}
const Context=createContext<ReturnType<typeof useStateForDesign>|null>(null);
export function PreviewSurfacesProvider({children}:{children:ReactNode}){
 const state=useStateForDesign(),{registry,design}=usePreviewDesign(),shadows=usePreviewShadows(registry.productId,design),colours=usePreviewColours();
 return <Context.Provider value={state}><ColourScope definition={colours} settings="local" className="preview-surface-foundations"><ShadowScope policy={shadows.policy} settings="local" className="preview-surface-foundations"><SurfacesScope policy={state.policy} className="preview-surface-foundations">{children}</SurfacesScope></ShadowScope></ColourScope></Context.Provider>;
}
export function usePreviewSurfaces(){const value=useContext(Context);if(!value)throw Error('Surfaces provider is missing.');return value;}
