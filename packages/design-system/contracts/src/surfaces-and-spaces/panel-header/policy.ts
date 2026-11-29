import {headingVariants,type HeadingVariant} from '../../design/01.tokens/typography-roles';
import {colourRoles,type ColourRole} from '../../foundations/colour-roles';
import {spacingRoles,spaceMultipliers,type SpaceValue} from '../../foundations/spacing';
import {spacingValueCSS} from '../../design/spacing';
import {presentationRecord,presentationChoice,presentationSpace} from '../../foundations/presentation-input';
import {surfaceBorderEdges,surfaceBorderVariables,type SurfaceStyle} from '../../foundations/surface-appearance';

export interface PanelHeaderPolicy{
 readonly colour:ColourRole;readonly textColour:ColourRole;
 /** Shared spacing minimum; title and controls may always grow taller. */
 readonly height:'content'|SpaceValue;
 readonly paddingInline:SpaceValue;readonly paddingBlock:SpaceValue;readonly gap:SpaceValue;
 readonly typography:HeadingVariant;
 readonly border?:SurfaceStyle['border'];
}
export const panelHeaderHeightValues=Object.freeze(['content',...spaceMultipliers.keys(),...spacingRoles] as const);
export const defaultPanelHeaderVisible=true;
export const panelHeaderControls=Object.freeze({variant:'secondary',size:'small',stroke:'currentColor',titleMaximum:120} as const);
export const defaultPanelHeaderPolicy:PanelHeaderPolicy=Object.freeze({colour:'surface.raised',textColour:'text.primary',height:'content',paddingInline:'surfaceInset',paddingBlock:'controlGap',gap:'controlGap',typography:'heading-3',border:'none'});
export function validatePanelHeaderPolicy(raw:unknown):PanelHeaderPolicy{
 const p=presentationRecord(raw,['colour','textColour','height','paddingInline','paddingBlock','gap','typography'],['border']);
 return Object.freeze({colour:presentationChoice(p.colour,colourRoles,['colour']),textColour:presentationChoice(p.textColour,colourRoles,['textColour']),height:p.height==='content'?'content':presentationSpace(p.height,['height']),paddingInline:presentationSpace(p.paddingInline,['paddingInline']),paddingBlock:presentationSpace(p.paddingBlock,['paddingBlock']),gap:presentationSpace(p.gap,['gap']),typography:presentationChoice(p.typography,headingVariants,['typography']),...(Object.hasOwn(p,'border')?{border:presentationChoice(p.border,surfaceBorderEdges,['border'])}:{})});
}
/** Headerless modal footers inherit the containing surface's body spacing. */
export function panelDismissalVariables(policy:{readonly padding:SpaceValue;readonly gap:SpaceValue}){
 return {'--ds-panel-dismissal-display':'flex','--ds-panel-dismissal-justify':'flex-end','--ds-panel-dismissal-padding':spacingValueCSS(policy.padding),'--ds-panel-dismissal-gap':spacingValueCSS(policy.gap),'--ds-panel-dismissal-rows':'minmax(0,1fr) auto'};
}
/** Closed construction/accessibility recipe; no renderer-local visual defaults. */
export function panelHeaderVariables(raw:PanelHeaderPolicy){
 const p=validatePanelHeaderPolicy(raw);
 return {...surfaceBorderVariables(p.border??defaultPanelHeaderPolicy.border!),'--ds-panel-header-display':'flex','--ds-panel-header-align':'center','--ds-panel-header-justify':'space-between','--ds-panel-header-sizing':'border-box','--ds-panel-header-flex':'none','--ds-panel-header-minimum':p.height!=='content'?spacingValueCSS(p.height):'0px','--ds-panel-header-padding-inline':spacingValueCSS(p.paddingInline),'--ds-panel-header-padding-block':spacingValueCSS(p.paddingBlock),'--ds-panel-header-gap':spacingValueCSS(p.gap),'--ds-panel-header-paint':'var(--ds-surface-paint)','--ds-panel-header-title-margin':'0px','--ds-panel-header-title-minimum':'0px','--ds-panel-header-title-wrap':'anywhere','--ds-panel-header-title-outline-offset':'-2px','--ds-panel-header-hidden-position':'absolute','--ds-panel-header-hidden-size':'1px','--ds-panel-header-hidden-padding':'0px','--ds-panel-header-hidden-margin':'-1px','--ds-panel-header-hidden-overflow':'hidden','--ds-panel-header-hidden-clip':'inset(50%)','--ds-panel-header-hidden-border':'0px','--ds-panel-header-icon-size':18,'--ds-panel-header-icon-stroke':2,'--ds-panel-header-icon-viewbox':'0 0 24 24','--ds-panel-header-icon-path':'m6 6 12 12M18 6 6 18','--ds-panel-header-icon-fill':'none','--ds-panel-header-icon-cap':'round'} as const;
}
