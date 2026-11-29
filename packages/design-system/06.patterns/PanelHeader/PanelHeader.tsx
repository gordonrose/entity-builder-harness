import {useId,type CSSProperties,type RefObject} from 'react';
import {useSurfacesPolicy,useSurfacePaint,useResolvedSurface,useSurfaceVariables,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {defaultPanelHeaderPolicy,defaultPanelHeaderVisible,panelHeaderControls,panelHeaderVariables,validatePanelHeaderPolicy} from '@kanbien/design-system-contracts';
import {LayoutInputError} from '../../validation.js';
import {Button,IconButton} from '../../07.components/Actions/Actions.js';
export interface PanelHeaderProps{readonly title:string;readonly id?:string;readonly headingRef?:RefObject<HTMLHeadingElement|null>;readonly onClose?:()=>void}
/** Internal consumers choose visibility from their own validated surface policy. */
export function PanelHeaderFrame({title,id,headingRef,onClose,visible,...rest}:PanelHeaderProps&{readonly visible:boolean}){
 const surfaces=useSurfacesPolicy(),policy=validatePanelHeaderPolicy(surfaces.panelHeader??defaultPanelHeaderPolicy),uid=useId();
 const pair=[policy.colour,policy.textColour] as const,colours=useSurfacePaint(policy,pair),resolved=useResolvedSurface(policy,pair),recipe=panelHeaderVariables(policy);
 if(Object.keys(rest).length||typeof visible!=='boolean'||typeof title!=='string'||!title.trim()||title.length>panelHeaderControls.titleMaximum||onClose!==undefined&&typeof onClose!=='function')throw new LayoutInputError('surfaces.policy');
 const variables={...useSurfaceVariables(surfaces),...recipe,'--ds-surface-paint':colours.paint,'--ds-surface-ink':colours.ink,'--ds-surface-link':colours.link,'--ds-surface-focus':colours.focus};
 if(!visible)return <h2 ref={headingRef} id={id??uid} tabIndex={headingRef?-1:undefined} className="ds-panel-header-title--hidden" style={recipe as CSSProperties}>{title}</h2>;
 return <SurfacePaintContext.Provider value={resolved?.paint.hex}><header className="ds-panel-header" data-header-visible={visible} style={variables as CSSProperties}>
  <h2 ref={headingRef} id={id??uid} tabIndex={headingRef?-1:undefined} className={'ds-type ds-heading ds-type--'+policy.typography+' ds-panel-header-title'} data-typography-role={policy.typography}>{title}</h2>
  {onClose&&<IconButton variant={panelHeaderControls.variant} size={panelHeaderControls.size} aria-label={'Close '+title.toLowerCase()} onClick={onClose}><svg aria-hidden="true" focusable="false" viewBox={recipe['--ds-panel-header-icon-viewbox']} width={recipe['--ds-panel-header-icon-size']} height={recipe['--ds-panel-header-icon-size']} fill={recipe['--ds-panel-header-icon-fill']} stroke={panelHeaderControls.stroke} strokeWidth={recipe['--ds-panel-header-icon-stroke']} strokeLinecap={recipe['--ds-panel-header-icon-cap']}><path d={recipe['--ds-panel-header-icon-path']}/></svg></IconButton>}
 </header></SurfacePaintContext.Provider>;
}
export function PanelHeader(props:PanelHeaderProps){
 if(Object.hasOwn(props,'visible'))throw new LayoutInputError('surfaces.policy');
 return <PanelHeaderFrame {...props} visible={defaultPanelHeaderVisible}/>;
}

/** Shared pointer dismissal when a modal consumer has no visible header. */
export function PanelDismissAction({title,onClose}:{title:string;onClose:()=>void}){
 return <Button variant={panelHeaderControls.variant} size={panelHeaderControls.size} aria-label={'Close '+title.toLowerCase()} onClick={onClose}>Close</Button>;
}
