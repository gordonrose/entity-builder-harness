import {createContext,createElement,useContext,useMemo,useState,type ReactNode} from 'react';
import {DesignSettingsScope,useDesignRegistry,type DesignSettings} from '@kanbien/design-system';
import {isDesignId,useCatalogueDefaultDesign} from '@kanbien/design-catalogue/selection';
import {browserSession,selectedSessionDesign,selectSessionDesign} from '../colour-session';

/** Registry is injected by the catalogue product; no private product imports. */
function useSelection(templates:Readonly<Record<string,DesignSettings>>){
 const registry=useDesignRegistry();
 const fallback=useCatalogueDefaultDesign();
 if(!registry)throw new Error('Preview requires a design registry');
 const [choice,setChoice]=useState(()=>selectedSessionDesign(browserSession(),registry.productId,registry.designs.map(d=>d.id),fallback));
 const [notice,setNotice]=useState('');
 const design=isDesignId(choice)&&registry.designs.some(d=>d.id===choice)?choice:fallback;
 const checked=useMemo(()=>{
  if(Object.keys(templates).length>registry.designs.length)throw new Error('Invalid product design template');
  return Object.fromEntries(Object.entries(templates).map(([id,value])=>{
   if(!registry.designs.some(d=>d.id===id)||value.source.productId!==registry.productId||value.source.designId!==id)throw new Error('Invalid product design template');
   return [id,value];
  }));
 },[templates,registry]);
 const selectDesign=(id:string)=>{
  if(!isDesignId(id)||!registry.designs.some(d=>d.id===id))return;
  setChoice(id);setNotice(selectSessionDesign(browserSession(),registry.productId,id)?'':'Design selection could not be remembered across pages. Session storage is unavailable.');
 };
 return {registry,design,selectDesign,notice,template:checked[design]??null};
}
const Context=createContext<ReturnType<typeof useSelection>|null>(null);
const empty=Object.freeze({});
/** Product bootstrap supplies defaults; page selection and template change together. */
export function PreviewDesignProvider({templates=empty,children}:{templates?:Readonly<Record<string,DesignSettings>>;children:ReactNode}){
 const state=useSelection(templates);
 return createElement(Context.Provider,{value:state},createElement(DesignSettingsScope,{settings:state.template,origin:'product',children}));
}
export function usePreviewDesign(){const value=useContext(Context);if(!value)throw new Error('Preview requires a design selection');return value;}
