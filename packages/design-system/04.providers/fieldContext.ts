import {createContext,useContext,useMemo,type CSSProperties} from 'react';
import {defaultFieldPolicy,fieldVariables,resolveFieldAppearance,fieldAnatomies,applyFieldControlSizing,fieldControlSizingVariables,type FieldPolicy,type FieldKind} from '../contracts.js';
import {defaultTextFieldAppearance} from '../contracts.js';
import {ColourContext} from './colourContext.js';
import {SurfacePaintContext} from './SurfacesScope.js';
import {useControlSizing} from './ControlSizingScope.js';

export const FieldContext=createContext<FieldPolicy|undefined>(undefined);
export function useFieldAppearance(kind:FieldKind):FieldPolicy{
 const policy=useContext(FieldContext);
 const sizing=useControlSizing();
 return useMemo(()=>{const resolved=resolveFieldAppearance(policy??defaultFieldPolicy,kind);return sizing?applyFieldControlSizing(resolved,sizing):resolved;},[policy,kind,sizing]);
}
export function fieldAnatomyAttributes(policy:FieldPolicy){
 const a=policy.anatomy;
 return {'data-ds-field-border':policy.borderPlacement,'data-ds-inset-edge':policy.insetEdge||undefined,'data-ds-label-placement':policy.labelPlacement,'data-ds-text-label-placement':policy.labelPlacement?undefined:policy.text?.labelPlacement,'data-ds-floating-label':policy.floatingLabel||undefined,'data-ds-disappearing-label':policy.disappearingLabel||undefined,'data-ds-label-overlay':(policy.labelPlacement==='replacement'||(['inside','notched'].includes(policy.labelPlacement??'')&&(policy.floatingLabel||policy.disappearingLabel)))||undefined,'data-ds-choice':a?.choice??fieldAnatomies.choice[0],'data-ds-presentation':a?.presentation??fieldAnatomies.presentation[0],
  'data-ds-indicator-position':a?.indicatorPosition??fieldAnatomies.indicatorPosition[0],
  'data-ds-select-trigger':a?.selectTrigger??fieldAnatomies.selectTrigger[0],'data-ds-select-menu':a?.selectMenu??fieldAnatomies.selectMenu[0],
  ...(policy.text?Object.fromEntries(Object.entries({...defaultTextFieldAppearance,...policy.text}).filter(([key])=>key!=='labelPlacement'||!policy.labelPlacement).map(([key,value])=>['data-ds-text-'+key.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),value])):{})};
}
/** Only kind overrides need a local variable boundary; plain fields inherit their scope. */
export function useFieldVariables(kind:FieldKind,inline=false):CSSProperties|undefined{
 const policy=useContext(FieldContext);
 const effective=useFieldAppearance(kind),sizing=useControlSizing();
 const roles=useContext(ColourContext),receiver=useContext(SurfacePaintContext);
 return useMemo(()=>{
  if(sizing)return {...fieldVariables(effective,kind,roles,receiver??roles?.['surface.page']),...fieldControlSizingVariables(effective,sizing,kind,inline)} as CSSProperties;
  if(roles)return fieldVariables(policy??defaultFieldPolicy,kind,roles,receiver??roles['surface.page']) as CSSProperties;
  if(!policy){
   if(kind==='text'||kind==='textarea')return undefined;
   return fieldVariables(defaultFieldPolicy,kind) as CSSProperties;
  }
  return policy.elements?.[kind]||kind==='slider'||kind==='textarea'&&policy.textarea?fieldVariables(policy,kind) as CSSProperties:undefined;
 },[policy,kind,roles,receiver,effective,sizing,inline]);
}
