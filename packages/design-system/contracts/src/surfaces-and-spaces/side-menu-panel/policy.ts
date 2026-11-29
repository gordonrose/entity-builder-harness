import type {SidePanelPolicy} from '../panel/policy';
import {defaultPanelWidthLimits} from '../panel/width-limits';
import {defaultHeightLimits} from '../../design/region-sizing';

export const sideMenuScrollModes=Object.freeze(['auto','always'] as const);
export const sideMenuScrollbars=Object.freeze(['major','minor'] as const);

/** Menu construction is shared; this container may select its own governed paint. */
export interface SideMenuPanelPolicy extends Pick<SidePanelPolicy,'showHeader'|'width'|'widthLimits'|'height'|'heightLimits'|'side'|'mode'|'mobile'|'colour'|'toneSteps'> {
 readonly scrolling:typeof sideMenuScrollModes[number];
 readonly scrollbar:typeof sideMenuScrollbars[number];
}

export const defaultSideMenuPanelPolicy:SideMenuPanelPolicy=Object.freeze({
 width:'third',widthLimits:defaultPanelWidthLimits,heightLimits:defaultHeightLimits,side:'start',mode:'docked',
 scrolling:'auto',scrollbar:'minor',colour:'surface.raised',
 mobile:Object.freeze({mode:'side-overlay'}),
});
