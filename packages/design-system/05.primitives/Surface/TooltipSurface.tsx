import type {ComponentPropsWithRef,CSSProperties} from 'react';
import {defaultTooltipSurfacePolicy,defaultTooltipArrowSide,tooltipSurfaceVariables,tooltipArrowArtwork,validateTooltipSurfacePolicy,type TooltipArrowSide} from '@kanbien/design-system-contracts';
import {useSurfacesPolicy,useSurfaceVariables,useSurfacePaint,useResolvedSurface,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {shadowClass} from '../../contracts.js';
import {LayoutInputError} from '../../contracts.js';

export interface TooltipSurfaceProps extends Omit<ComponentPropsWithRef<'div'>,'style'> {
 readonly arrowSide?:TooltipArrowSide;
 /** Labels and makes the scrolling content keyboard reachable for surface/info
  * previews. Tooltip interaction semantics remain the consumer's responsibility. */
 readonly scrollLabel?:string;
}
export function TooltipSurface({children,arrowSide=defaultTooltipArrowSide,scrollLabel,className,...props}:TooltipSurfaceProps){
 const surfaces=useSurfacesPolicy(),policy=validateTooltipSurfacePolicy(surfaces.tooltip??defaultTooltipSurfacePolicy);
 const pair=[policy.colour,policy.textColour] as const,paint=useSurfacePaint(policy,pair),resolved=useResolvedSurface(policy,pair);
 const variables={...useSurfaceVariables(surfaces),...tooltipSurfaceVariables(policy,arrowSide),'--ds-tooltip-paint':paint.paint,'--ds-surface-ink':paint.ink,'--ds-surface-link':paint.link,'--ds-surface-focus':paint.focus,'--ds-shadow-object-surface':paint.paint};
 if(Object.hasOwn(props,'style')||scrollLabel!==undefined&&(typeof scrollLabel!=='string'||!scrollLabel.trim()))throw new LayoutInputError('surfaces.policy');
 return <SurfacePaintContext.Provider value={resolved?.paint.hex}>
  <div {...props} className={['ds-tooltip-surface',shadowClass(policy.shadow),className].filter(Boolean).join(' ')} data-ds-surface="tooltip" data-arrow-side={arrowSide} style={variables as CSSProperties}>
   <div className={'ds-tooltip-surface__content ds-type ds-type--'+policy.typography+' ds-scrollbar--'+policy.scrollbar} data-typography-role={policy.typography} role={scrollLabel?'region':undefined} aria-label={scrollLabel} tabIndex={scrollLabel?0:undefined}>{children}</div>
   <svg className="ds-tooltip-surface__arrow" aria-hidden="true" focusable="false" viewBox={tooltipArrowArtwork.viewBox} preserveAspectRatio={tooltipArrowArtwork.preserveAspectRatio}><path d={tooltipArrowArtwork.path} vectorEffect={tooltipArrowArtwork.vectorEffect}/></svg>
  </div>
 </SurfacePaintContext.Provider>;
}
