import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {ActionsScope,DesignProvider,DesignSettingsScope,FieldsScope,LayoutPrimitivesScope,ShadowScope,SurfacesScope,type DesignRegistry,type DesignSettings} from '@kanbien/design-system';
import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {colourwayThemes,type ColourTheme} from '@kanbien/design-system/colour';

export type SpecimenKind='region'|'shell';
export interface SpecimenContextValue {
 type:'kanbien.specimen-context/v1';kind:SpecimenKind;version:number;
 design:string;theme:ColourTheme;settings:DesignSettings;parameters:unknown;
}
/** Private same-origin messages carry checked design settings, never authoring credentials. */
export function readSpecimenContext(raw:unknown,kind:SpecimenKind,designs:readonly string[]):SpecimenContextValue|null {
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 const p=raw as Record<string,unknown>,keys=['type','kind','version','design','theme','settings','parameters'];
 if(Object.keys(p).length!==keys.length||Object.keys(p).some(key=>!keys.includes(key))||p.type!=='kanbien.specimen-context/v1'||p.kind!==kind||
  !Number.isSafeInteger(p.version)||(p.version as number)<1||!designs.includes(p.design as string)||!colourwayThemes.includes(p.theme as ColourTheme))return null;
 try{return {...p,settings:validateDesignSettings(p.settings)} as unknown as SpecimenContextValue;}catch{return null;}
}
const Context=createContext<SpecimenContextValue|null>(null);
export function useSpecimenContext(){const value=useContext(Context);if(!value)throw Error('Preview settings are unavailable.');return value;}

export function SpecimenRoot({registry,kind,children}:{registry:DesignRegistry;kind:SpecimenKind;children:ReactNode}){
 const [snapshot,setSnapshot]=useState<SpecimenContextValue|null>(null);
 useEffect(()=>{
  const receive=(event:MessageEvent)=>{
   if(window.parent===window||event.origin!==location.origin||event.source!==window.parent)return;
   const checked=readSpecimenContext(event.data,kind,registry.designs.map(design=>design.id));if(!checked)return;
   setSnapshot(previous=>previous&&previous.version>=checked.version?previous:checked);
  };
  window.addEventListener('message',receive);window.parent.postMessage({type:'kanbien.specimen-ready/v1',kind},location.origin);
  return()=>window.removeEventListener('message',receive);
 },[registry,kind]);
 if(!snapshot)return <p role="status">Loading preview settings…</p>;
 const s=snapshot.settings;
 return <Context.Provider value={snapshot}><DesignSettingsScope settings={s} revision={snapshot.version} origin="product">
  <DesignProvider registry={registry} design={snapshot.design}><ColourScope definition={s.colours!} theme={snapshot.theme} settings="local">
   <LayoutPrimitivesScope {...(s.layoutPrimitives?{policy:s.layoutPrimitives}:{})}><SurfacesScope {...(s.surfaces?{policy:s.surfaces}:{})}>
    <ShadowScope policy={s.shadows} settings="local"><ActionsScope policy={s.actions} settings="local"><FieldsScope {...(s.fields?{policy:s.fields}:{})}>{children}</FieldsScope></ActionsScope></ShadowScope>
   </SurfacesScope></LayoutPrimitivesScope>
  </ColourScope></DesignProvider>
 </DesignSettingsScope></Context.Provider>;
}

/** Acknowledge only the committed matching settings and actual frame content. */
export function useSpecimenApplied(valid:boolean){
 const snapshot=useSpecimenContext();
 useEffect(()=>{
  if(!valid)return;
  let active=true,frame=0;
  void document.fonts.ready.then(()=>{if(active)frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{
   if(active){document.documentElement.dataset.previewApplied=String(snapshot.version);window.parent.postMessage({type:'kanbien.specimen-applied/v1',kind:snapshot.kind,version:snapshot.version},location.origin);}
  });});});
  return()=>{active=false;cancelAnimationFrame(frame);};
 },[snapshot,valid]);
}
