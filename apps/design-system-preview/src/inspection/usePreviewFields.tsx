import {createContext,useContext,useEffect,useMemo,useRef,useState,type ReactNode} from 'react';
import {defaultFieldPolicy,useDesignSettings,type FieldPolicy} from '@kanbien/design-system';
import {browserSession} from '../colour-session';
import {fieldSessionKey,loadSessionFields,saveSessionFields} from '../field-session';
import {usePreviewDesign} from '../colour/usePreviewDesign';
function useFieldsState(product:string,design:string){
 const imported=useDesignSettings(),key=fieldSessionKey(product,design,imported?.origin==='preset'?imported.settings.id:'product');
 const identity=key+':'+(imported?.revision??0);
 const restored=useMemo(()=>loadSessionFields(browserSession(),key),[identity]);
 const [saved,setSaved]=useState(()=>({identity,...restored}));
 const current=saved.identity===identity?saved:{identity,...restored};
 const policy=current.value??imported?.settings.fields??defaultFieldPolicy;
 const activation=useRef({id:imported?.settings.id,revision:imported?.revision});
 useEffect(()=>{
  const previous=activation.current;activation.current={id:imported?.settings.id,revision:imported?.revision};
  if(imported?.origin==='preset'&&previous.id===imported.settings.id&&previous.revision!==imported.revision){
   try{const value=saveSessionFields(browserSession(),key,imported.settings.fields??defaultFieldPolicy);setSaved({identity,value,notice:''});}
   catch{setSaved({...current,notice:'Field settings could not be reset to the imported preset. The previous save is unchanged.'});}
  }
 },[identity]);
 const save=(value:FieldPolicy)=>{
  try{const next=saveSessionFields(browserSession(),key,value);setSaved({identity,value:next,notice:'Field style saved to this design for this tab session.'});return next;}
  catch{setSaved({...current,notice:'Field settings could not be saved. Your live draft remains; the previous saved version is unchanged.'});return null;}
 };
 return {policy,save,notice:current.notice,identity};
}
const Context=createContext<ReturnType<typeof useFieldsState>|null>(null);
export function PreviewFieldsProvider({children}:{children:ReactNode}){
 const {registry,design}=usePreviewDesign(),fields=useFieldsState(registry.productId,design);
 return <Context.Provider value={fields}><div style={{display:'contents'}} data-ds-field-policy={JSON.stringify(fields.policy)} data-ds-field-baseline={JSON.stringify(fields.policy)}>{children}</div></Context.Provider>;
}
export function usePreviewFields(){const value=useContext(Context);if(!value)throw new Error('Fields preview provider is missing.');return value;}
