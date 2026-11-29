import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from 'react';
import {colourwayThemes,type ColourTheme} from '@kanbien/design-system/colour';
import {usePreviewColours} from '../inspection/usePreviewColours';

// Inspection preference only: never part of the design-system working patch.
const preferenceKey='kanbien.authoring-preview-theme/v1';
function readPreference(){
 try{
  const raw=sessionStorage.getItem(preferenceKey);
  if(raw===null)return {choice:null as ColourTheme|null,notice:''};
  const choice=colourwayThemes.find(value=>value===raw);
  return choice?{choice,notice:''}:{choice:null,notice:'The preview theme preference is invalid; using the design’s saved theme.'};
 }catch{return {choice:null,notice:'The preview theme cannot be remembered across pages; the design’s saved theme is unchanged.'};}
}
interface PreviewThemeState{theme:ColourTheme;selectTheme:(value:string)=>void;notice:string}
const Context=createContext<PreviewThemeState|null>(null);
export function PreviewThemeProvider({children}:{children:ReactNode}){
 const colours=usePreviewColours(),[state,setState]=useState(readPreference);
 useEffect(()=>{
  const receive=(event:StorageEvent)=>{if(event.key===preferenceKey||event.key===null)setState(readPreference());};
  window.addEventListener('storage',receive);return()=>window.removeEventListener('storage',receive);
 },[]);
 const selectTheme=(value:string)=>{
  const choice=colourwayThemes.find(theme=>theme===value);if(!choice)return;
  let notice='';
  try{sessionStorage.setItem(preferenceKey,choice);}catch{notice='Theme applied here, but it cannot be remembered across pages. Saved design settings are unchanged.';}
  setState({choice,notice});
 };
 return <Context.Provider value={{theme:state.choice??colours.selection.theme,selectTheme,notice:state.notice}}>{children}</Context.Provider>;
}
export function usePreviewTheme(){const value=useContext(Context);if(!value)throw Error('Preview theme provider is missing.');return value;}
/** Display-only definition. Export/capture must keep using usePreviewColours. */
export function useThemedPreviewColours(){
 const definition=usePreviewColours(),{theme}=usePreviewTheme();
 return useMemo(()=>definition.schema==='kanbien.runtime-colourway/v1'
  ?{...definition,selection:{...definition.selection,theme}}
  :{...definition,selection:{...definition.selection,theme}},[definition,theme]);
}
