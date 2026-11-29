import {useContext,useMemo,type CSSProperties,type HTMLAttributes} from 'react';
import {defaultLayoutPrimitivesPolicy,layoutPrimitivesVariables,validateLayoutPrimitives,type LayoutPrimitivesPolicy} from '../layout-primitives.js';
import {useDesignSettings} from './settingsContext.js';
import {LayoutInputError} from '../validation.js';
import {LayoutPrimitivesContext} from './layoutPrimitivesContext.js';
/** Product/imported settings by default; a supplied policy is an explicit local override. */
export function LayoutPrimitivesScope({policy,className,...props}:Omit<HTMLAttributes<HTMLDivElement>,'style'>&{policy?:LayoutPrimitivesPolicy}){
 if(Object.hasOwn(props,'style'))throw new LayoutInputError('layout.primitives');
 const settings=useDesignSettings(),inherited=useContext(LayoutPrimitivesContext),effective=validateLayoutPrimitives(policy??inherited??settings?.settings.layoutPrimitives??defaultLayoutPrimitivesPolicy);
 const variables=useMemo(()=>layoutPrimitivesVariables(effective),[effective.spaceUnit,effective.scaling,effective.roles]);
 return <LayoutPrimitivesContext.Provider value={effective}><div {...props} className={['ds-layout-scope',className].filter(Boolean).join(' ')} data-ds-layout-primitives={JSON.stringify(effective)} style={variables as CSSProperties}/></LayoutPrimitivesContext.Provider>;
}
