import {createContext,useContext,useMemo,useState,type ReactNode} from 'react';
import {SurfacesScope,ShadowScope,useDesignSettings,defaultSurfacesPolicy,validateSurfaces,type SurfacesPolicy} from '@kanbien/design-system';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {browserSession} from '../colour-session';
import {usePreviewShadows} from './usePreviewShadows';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {usePreviewColours} from './usePreviewColours';
export const surfacesSessionKey=(product:string,design:string,preset:string)=>'kanbien.preview-surfaces/v1:'+JSON.stringify([product,design,preset]);
export const surfacesSessionLimit=8192;
export function readSurfaces(storage:Pick<Storage,'getItem'>|null,key:string){
 try{if(!storage)return {value:null,notice:'Session storage is unavailable; surfaces cannot be saved.'};const raw=storage.getItem(key);if(raw===null)return {value:null,notice:''};if(raw.length>surfacesSessionLimit)throw Error('Invalid surfaces');return {value:validateSurfaces(JSON.parse(raw)),notice:''};}
 catch{return {value:null,notice:'Surface settings could not be restored; the design baseline is retained.'};}
}
export function saveSurfaces(storage:Pick<Storage,'setItem'>|null,key:string,raw:unknown){const value=validateSurfaces(raw),bytes=JSON.stringify(value);if(!storage)throw Error('Session storage unavailable');if(bytes.length>surfacesSessionLimit)throw Error('Surface settings exceed session limit');storage.setItem(key,bytes);return value;}
function useStateForDesign(){
 const {registry,design}=usePreviewDesign(),imported=useDesignSettings();
 const identity=surfacesSessionKey(registry.productId,design,imported?.origin==='preset'?imported.settings.id+':'+imported.revision:'product');
 const loaded=useMemo(()=>readSurfaces(browserSession(),identity),[identity]);
 const [snapshot,setSnapshot]=useState(()=>({identity,...loaded})),current=snapshot.identity===identity?snapshot:{identity,...loaded};
 const policy=current.value??imported?.settings.surfaces??defaultSurfacesPolicy;
 const save=(draft:SurfacesPolicy)=>{try{const value=saveSurfaces(browserSession(),identity,draft);setSnapshot({identity,value,notice:'Surface settings saved to this design for this tab session.'});return value;}catch{setSnapshot({...current,notice:'Surface settings could not be saved. The previous save is unchanged; keep your draft.'});return null;}};
 return {policy,identity,save,notice:current.notice};
}
const Context=createContext<ReturnType<typeof useStateForDesign>|null>(null);
export function PreviewSurfacesProvider({children}:{children:ReactNode}){
 const state=useStateForDesign(),{registry,design}=usePreviewDesign(),shadows=usePreviewShadows(registry.productId,design),colours=usePreviewColours();
 return <Context.Provider value={state}><ColourScope definition={colours} settings="local" className="preview-surface-foundations"><ShadowScope policy={shadows.policy} settings="local" className="preview-surface-foundations"><SurfacesScope policy={state.policy} className="preview-surface-foundations">{children}</SurfacesScope></ShadowScope></ColourScope></Context.Provider>;
}
export function usePreviewSurfaces(){const value=useContext(Context);if(!value)throw Error('Surfaces provider is missing.');return value;}
