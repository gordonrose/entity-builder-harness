import {menuSurfaceDefaults} from '../../contracts.js';
import type {ReactNode} from 'react';
import {useSurfacesPolicy} from '../../04.providers/SurfacesScope.js';
import {Surface} from '../../05.primitives/Surface/Surface.js';
import {defaultSideMenuPanelPolicy,defaultSurfaceMenuSpacing,defaultMenuHeader,validateSideMenuPanelPolicy,type SidePanelPolicy} from '../../contracts.js';
import {PanelFrame,PanelLayoutFrame,rejectPanelFrameOverrides,type SidePanelProps,type PanelHeaderPresentation} from '../SidePanel/SidePanel.js';
import {PanelHeaderFrame} from '../PanelHeader/PanelHeader.js';
import {defaultPanelHeaderVisible} from '@kanbien/design-system-contracts';
import {LayoutInputError} from '../../contracts.js';

export type SideMenuPanelProps=SidePanelProps;
export interface SideMenuPanelLayoutProps extends Omit<SideMenuPanelProps,'children'> {
 readonly children:ReactNode;
 readonly menu:ReactNode;
 readonly mainLabel?:string;
}

function useMenuPanel(){
 const surfaces=useSurfacesPolicy(),settings=validateSideMenuPanelPolicy(surfaces.sideMenuPanel??defaultSideMenuPanelPolicy);
 const menu=surfaces.menu??defaultSurfaceMenuSpacing;
 const policy:SidePanelPolicy={showHeader:settings.showHeader??defaultPanelHeaderVisible,width:settings.width,...(settings.widthLimits?{widthLimits:settings.widthLimits}:{}),...(settings.heightLimits?{heightLimits:settings.heightLimits}:{}),...(settings.height===undefined?{}:{height:settings.height}),side:settings.side,mode:settings.mode,...(settings.mobile?{mobile:settings.mobile}:{}),padding:menu.padding,gap:menu.gap,tone:menuSurfaceDefaults.tone,colour:settings.colour??defaultSideMenuPanelPolicy.colour!,...(settings.toneSteps===undefined?{}:{toneSteps:settings.toneSteps})};
 const appearance=surfaces.menu?.header??defaultMenuHeader;
 const header:PanelHeaderPresentation={sticky:!policy.showHeader||appearance.sticky,render:props=><PanelHeaderFrame {...props}/>};
 return {policy,scrollbar:settings.scrollbar,scrolling:settings.scrolling,header,border:menu.border??menuSurfaceDefaults.border};
}

/** App-owned links in the existing menu surface, within the shared panel frame. */
export function SideMenuPanel({children,className,...props}:SideMenuPanelProps){
 const frame=useMenuPanel();
 rejectPanelFrameOverrides(props);
 return <PanelFrame {...props} {...frame} className={['ds-side-menu-panel',className].filter(Boolean).join(' ')}>
  <Surface as="nav" variant={menuSurfaceDefaults.variant} tone={frame.policy.tone} colour={frame.policy.colour!} toneSteps={frame.policy.toneSteps??menuSurfaceDefaults.toneSteps} aria-label={props.title} className="ds-side-menu-panel-menu">{children}</Surface>
 </PanelFrame>;
}

/** Reserves or overlays page space using the same layout/mobile rules as SidePanel. */
export function SideMenuPanelLayout({menu,children,className,...props}:SideMenuPanelLayoutProps){
 const frame=useMenuPanel();
 rejectPanelFrameOverrides(props);
 if(Object.hasOwn(props,'panel'))throw new LayoutInputError('surfaces.policy');
 return <PanelLayoutFrame {...props} {...frame} className={['ds-side-menu-panel',className].filter(Boolean).join(' ')}
  panel={<Surface as="nav" variant={menuSurfaceDefaults.variant} tone={frame.policy.tone} colour={frame.policy.colour!} toneSteps={frame.policy.toneSteps??menuSurfaceDefaults.toneSteps} aria-label={props.title} className="ds-side-menu-panel-menu">{menu}</Surface>}>
  {children}
 </PanelLayoutFrame>;
}
