import {createContext,useContext,type CSSProperties,type HTMLAttributes} from 'react';
import {defaultSurfacesPolicy,defaultResizeBarPolicy,surfacesVariables,surfaceColourVariables,resolveSurfaceColours,resolveResizeColours,validateSurfaces,type SurfacesPolicy} from '../contracts.js';
import type {ColourRole,HexColour} from '../01.tokens/colour-roles.js';
import {useDesignSettings} from './settingsContext.js';
import {LayoutInputError} from '../contracts.js';
import {ColourContext} from './colourContext.js';
import {ShadowPolicyContext} from './ShadowScope.js';
import {shadowVariables} from '../contracts.js';
import {resolveContrastTone} from '../colour/contrast.js';
const Context=createContext<SurfacesPolicy|null>(null);
/** null marks decorated/non-opaque paint: do not pretend a base-only check proves it. */
export const SurfacePaintContext=createContext<HexColour|null|undefined>(undefined);
export function useSurfacesPolicy(){const inherited=useContext(Context),settings=useDesignSettings();return inherited??settings?.settings.surfaces??defaultSurfacesPolicy;}
export function useSurfaceVariables(policy:SurfacesPolicy){
 const colours=useContext(ColourContext),shadow=useContext(ShadowPolicyContext);
 // Resolve a shadow's offset on its actual caster, including nested colour scopes.
 return {...surfacesVariables(policy,colours),...(shadow?.colourSteps&&colours?{'--ds-shadow-role-colour':shadowVariables(shadow,colours)['--ds-shadow-role-colour']}:{})};
}
export function useSurfacePaint(policy:{readonly colour?:ColourRole;readonly toneSteps?:number},pair:readonly [ColourRole,ColourRole]){return surfaceColourVariables(policy,pair,useContext(ColourContext));}
export function useResolvedSurface(policy:{readonly colour?:ColourRole;readonly toneSteps?:number},pair:readonly [ColourRole,ColourRole]){const colours=useContext(ColourContext);return colours?resolveSurfaceColours(policy,pair,colours):undefined;}
export function useSurfaceInteractionPaint(){
 const colours=useContext(ColourContext),surface=useContext(SurfacePaintContext);
 return colours&&surface!==null?{colours,paint:surface??colours['surface.page']}:undefined;
}
export function useResizeContrast(policy:SurfacesPolicy){
 const context=useSurfaceInteractionPaint();return context?resolveResizeColours(policy.resizeBar??defaultResizeBarPolicy,context.colours,[context.paint]):undefined;
}
export function useSurfaceFocus(){const context=useSurfaceInteractionPaint();return context?resolveContrastTone(context.colours['focus.ring'],0,[context.paint],3).effective.hex:undefined;}
export function SurfacesScope({policy,className,...props}:Omit<HTMLAttributes<HTMLDivElement>,'style'>&{policy?:SurfacesPolicy}){
 const inherited=useSurfacesPolicy(),effective=validateSurfaces(policy??inherited),variables=useSurfaceVariables(effective);
 if(Object.hasOwn(props,'style'))throw new LayoutInputError('surfaces.policy');
 return <Context.Provider value={effective}><div {...props} className={['ds-surfaces',className].filter(Boolean).join(' ')} data-ds-surfaces={JSON.stringify(effective)} style={variables as CSSProperties}/></Context.Provider>;
}
