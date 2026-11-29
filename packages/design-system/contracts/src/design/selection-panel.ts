import {LayoutInputError} from './validation';
import {defaultSidePanelPolicy,panelOverrides,validatePanelPolicy,type PanelOverrides,type SidePanelPolicy} from '../surfaces-and-spaces/panel/index';

/** A selection sheet is modal; placement, sizing and paint inherit the shared panel. */
export type SelectionPanelOverrides=Omit<PanelOverrides,'mode'|'height'|'mobile'>&{
 readonly mobile?:{readonly mode:'side-overlay'|'fullscreen-overlay';readonly widthPercent?:number};
};
export const selectionPanelPresentation=Object.freeze({mode:'overlay' as const,mobile:Object.freeze({mode:'fullscreen-overlay' as const})});
export function validateSelectionPanelOverrides(raw:unknown):SelectionPanelOverrides{
 const checked=panelOverrides(raw);
 const source=raw as Record<string,unknown>;
 if(Object.hasOwn(source,'mode')||Object.hasOwn(source,'height')||Object.hasOwn(source,'shadow')||checked.mobile?.mode==='top-push'||source.mobile&&Object.hasOwn(source.mobile as object,'height'))throw new LayoutInputError('fields.policy');
 return checked as SelectionPanelOverrides;
}
export function resolveSelectionPanel(base:SidePanelPolicy=defaultSidePanelPolicy,raw?:SelectionPanelOverrides):SidePanelPolicy{
 const own=raw===undefined?{}:validateSelectionPanelOverrides(raw);
 const mobile=base.mobile?.mode==='top-push'?undefined:base.mobile;
 return validatePanelPolicy({...base,...own,mode:selectionPanelPresentation.mode,mobile:own.mobile??mobile??selectionPanelPresentation.mobile});
}
