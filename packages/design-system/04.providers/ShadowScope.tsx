import {createContext,useContext,useMemo,type CSSProperties,type HTMLAttributes} from 'react';
import {shadowVariables,defaultShadowPolicy,type ShadowPolicy} from '../contracts.js';
import {LayoutInputError} from '../contracts.js';
import {ColourContext} from './colourContext.js';
import {useSettingsPolicy} from './settingsContext.js';
export const ShadowPolicyContext=createContext<ShadowPolicy|undefined>(undefined);

export function ShadowScope({policy=defaultShadowPolicy,className,settings='inherit',...props}:Omit<HTMLAttributes<HTMLDivElement>,'style'>&{policy?:ShadowPolicy;settings?:'inherit'|'local'}) {
  if(Object.hasOwn(props,'style'))throw new LayoutInputError('shadows.policy');
  const baseline=useSettingsPolicy('shadows',policy),effective=settings==='local'?policy:baseline;
  const colours=useContext(ColourContext);
  const vars=useMemo(()=>shadowVariables(effective,colours),[effective,colours]);
  return <ShadowPolicyContext.Provider value={effective}><div {...props} data-ds-shadow-policy={JSON.stringify(effective)} className={['ds-shadows',className].filter(Boolean).join(' ')} style={vars as CSSProperties}/></ShadowPolicyContext.Provider>;
}
