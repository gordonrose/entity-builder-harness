import {dropdownSurfaceDefaults} from '../../contracts.js';
import {useContext,type ComponentPropsWithRef,type CSSProperties,type ReactNode} from 'react';
import {useSurfacesPolicy,useSurfaceVariables,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {ColourContext} from '../../04.providers/colourContext.js';
import {surfaceColourVariables,resolveSurfaceColours,surfaceToneRoles} from '../../contracts.js';
import type {ColourRole} from '../../01.tokens/colour-roles.js';
import {resolveContrastTone} from '../../colour/contrast.js';
import {shadowClass,type ShadowPreset} from '../../contracts.js';
import {LayoutInputError} from '../../contracts.js';

export interface DropdownSurfaceProps extends Omit<ComponentPropsWithRef<'div'>,'style'|'children'> {
 children:ReactNode;
 header?:ReactNode;footer?:ReactNode;
 colour?:ColourRole;toneSteps?:number;
 headerColour?:ColourRole;headerToneSteps?:number;
 shadow?:ShadowPreset;
 /** Body scrolling retains header/footer. Surface scrolling leaves children unwrapped. */
 scroll?:'surface'|'body';
}
/** Appearance and native overflow only; the consumer owns popup/focus/selection. */
export function DropdownSurface({children,header,footer,colour=dropdownSurfaceDefaults.colour,toneSteps=dropdownSurfaceDefaults.toneSteps,headerColour=colour,headerToneSteps=toneSteps,shadow=dropdownSurfaceDefaults.shadow,scroll=header||footer?dropdownSurfaceDefaults.scrollWithChrome:dropdownSurfaceDefaults.scrollWithoutChrome,className,...props}:DropdownSurfaceProps){
 if(Object.hasOwn(props,'style')||!['surface','body'].includes(scroll)||scroll==='surface'&&(header||footer))throw new LayoutInputError('surfaces.policy');
 const policy=useSurfacesPolicy(),roles=useContext(ColourContext),base=useSurfaceVariables(policy);
 const pair=surfaceToneRoles.raised,paint=surfaceColourVariables({colour,toneSteps},pair,roles),head=surfaceColourVariables({colour:headerColour,toneSteps:headerToneSteps},pair,roles);
 const resolved=roles?resolveSurfaceColours({colour,toneSteps},pair,roles):undefined,headerResolved=roles?resolveSurfaceColours({colour:headerColour,toneSteps:headerToneSteps},pair,roles):undefined;
 const border=roles&&resolved?resolveContrastTone(roles[policy.border.colour],policy.border.colourSteps??0,[resolved.paint.hex],3).effective.hex:'var(--ds-surface-border-colour)';
 const variables={...base,'--ds-dropdown-surface':paint.paint,'--ds-dropdown-ink':paint.ink,'--ds-dropdown-focus':paint.focus,'--ds-dropdown-border':border,'--ds-dropdown-header-surface':head.paint,'--ds-dropdown-header-ink':head.ink,'--ds-dropdown-header-focus':head.focus,'--ds-surface-link':paint.link,'--ds-surface-focus':paint.focus,'--ds-shadow-object-surface':paint.paint};
 return <div {...props} data-ds-surface="dropdown" data-dropdown-scroll={scroll} className={['ds-dropdown-surface',shadowClass(shadow),className].filter(Boolean).join(' ')} style={variables as CSSProperties}>
  <SurfacePaintContext.Provider value={resolved?.paint.hex}>
   {header&&<div className="ds-dropdown-surface__header" data-ds-surface="dropdown-header"><SurfacePaintContext.Provider value={headerResolved?.paint.hex}>{header}</SurfacePaintContext.Provider></div>}
   {scroll==='body'?<div className="ds-dropdown-surface__body ds-scrollbar--minor">{children}</div>:children}
   {footer&&<div className="ds-dropdown-surface__footer"><SurfacePaintContext.Provider value={headerResolved?.paint.hex}>{footer}</SurfacePaintContext.Provider></div>}
  </SurfacePaintContext.Provider>
 </div>;
}
