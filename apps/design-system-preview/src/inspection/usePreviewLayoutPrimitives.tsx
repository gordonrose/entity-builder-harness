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
function useStateForDesign(){
 const {registry,design}=usePreviewDesign(),imported=useDesignSettings();
 const identity=layoutPrimitivesSessionKey(registry.productId,design,imported?.origin==='preset'?imported.settings.id+':'+imported.revision:'product');
 const loaded=useMemo(()=>readLayoutPrimitives(browserSession(),identity),[identity]);
 const [saved,setSaved]=useState(()=>({identity,...loaded}));
 const current=saved.identity===identity?saved:{identity,...loaded};
 const policy=current.value??imported?.settings.layoutPrimitives??defaultLayoutPrimitivesPolicy;
 const save=(draft:LayoutPrimitivesPolicy)=>{
  try{const value=saveLayoutPrimitives(browserSession(),identity,draft);setSaved({identity,value,notice:'Layout foundations saved to this design for this tab session.'});return value;}
  catch{setSaved({...current,notice:'Layout settings could not be saved. The previous save is unchanged; keep your draft.'});return null;}
 };
 return {policy,identity,save,notice:current.notice};
}
const Context=createContext<ReturnType<typeof useStateForDesign>|null>(null);
export function PreviewLayoutPrimitivesProvider({children}:{children:ReactNode}){
 const state=useStateForDesign();
 return <Context.Provider value={state}><LayoutPrimitivesScope policy={state.policy} className="preview-layout-foundations">{children}</LayoutPrimitivesScope></Context.Provider>;
}
export function usePreviewLayoutPrimitives(){
 const value=useContext(Context);if(!value)throw Error('Layout foundations provider is missing.');return value;
}
