import {colourRoles,type ColourRole} from '../../foundations/colour-roles';
import {textVariants,type TextVariant} from '../../design/01.tokens/typography-roles';
import {shadowPresets} from '../../foundations/geometry';
import {surfaceCornerSources} from '../../foundations/surface-appearance';
import {scrollbarVariants,type ScrollbarVariant} from '../../foundations/scrollbars';
import {presentationChoice,presentationNumber,presentationRecord,presentationSpace} from '../../foundations/presentation-input';
import {spacingValueCSS} from '../../design/spacing';
import type {SpaceValue} from '../../foundations/spacing';

export const tooltipBorderValues=Object.freeze(['none','all'] as const);
export const tooltipArrowSides=Object.freeze(['top','right','bottom','left'] as const);
export type TooltipArrowSide=typeof tooltipArrowSides[number];
export const defaultTooltipArrowSide:TooltipArrowSide='bottom';
/** Rem units follow browser text size; these are caps, never fixed heights. */
export const tooltipSizeBounds=Object.freeze({maxWidth:Object.freeze({minimum:8,maximum:48,step:1}),maxHeight:Object.freeze({minimum:4,maximum:40,step:1})});
export interface TooltipSurfacePolicy {
 readonly colour:ColourRole;readonly textColour:ColourRole;readonly typography:TextVariant;
 readonly paddingInline:SpaceValue;readonly paddingBlock:SpaceValue;
 readonly radius:typeof surfaceCornerSources[number];readonly border:typeof tooltipBorderValues[number];readonly shadow:typeof shadowPresets[number];
 readonly maxWidth:number;readonly maxHeight:number;
 readonly arrowSize:SpaceValue;readonly viewportInset:SpaceValue;readonly scrollbar:ScrollbarVariant;
}
export const defaultTooltipSurfacePolicy:TooltipSurfacePolicy=Object.freeze({colour:'surface.raised',textColour:'text.primary',typography:'helper',paddingInline:'controlGap',paddingBlock:'controlGap',radius:'shared',border:'none',shadow:'floating',maxWidth:24,maxHeight:16,arrowSize:2,viewportInset:2,scrollbar:'tooltip'});
export function validateTooltipSurfacePolicy(raw:unknown):TooltipSurfacePolicy {
 const p=presentationRecord(raw,Object.keys(defaultTooltipSurfacePolicy));
 return Object.freeze({
  colour:presentationChoice(p.colour,colourRoles,['colour']),textColour:presentationChoice(p.textColour,colourRoles,['textColour']),typography:presentationChoice(p.typography,textVariants,['typography']),
  paddingInline:presentationSpace(p.paddingInline,['paddingInline']),paddingBlock:presentationSpace(p.paddingBlock,['paddingBlock']),radius:presentationChoice(p.radius,surfaceCornerSources,['radius']),border:presentationChoice(p.border,tooltipBorderValues,['border']),shadow:presentationChoice(p.shadow,shadowPresets,['shadow']),
  maxWidth:presentationNumber(p.maxWidth,tooltipSizeBounds.maxWidth.minimum,tooltipSizeBounds.maxWidth.maximum,['maxWidth'],true),maxHeight:presentationNumber(p.maxHeight,tooltipSizeBounds.maxHeight.minimum,tooltipSizeBounds.maxHeight.maximum,['maxHeight'],true),
  arrowSize:presentationSpace(p.arrowSize,['arrowSize']),viewportInset:presentationSpace(p.viewportInset,['viewportInset']),scrollbar:presentationChoice(p.scrollbar,scrollbarVariants,['scrollbar']),
 });
}
/** Surface construction only. Tooltip supplies measured bounds and arrow offsets
 * when interactive; a standalone material preview needs neither. */
export function tooltipSurfaceVariables(raw:TooltipSurfacePolicy,side:TooltipArrowSide=defaultTooltipArrowSide) {
 const p=validateTooltipSurfacePolicy(raw),edge=presentationChoice(side,tooltipArrowSides,['arrowSide']);
 const border=p.border==='all'?'var(--ds-surface-border-width)':'0px';
 const arrow={top:{top:'0px',left:'var(--ds-tooltip-anchor-inline, 50%)',transform:'translate(-50%, -100%) rotate(180deg)'},right:{top:'var(--ds-tooltip-anchor-block, 50%)',left:'100%',transform:'translate(-25%, -50%) rotate(-90deg)'},bottom:{top:'100%',left:'var(--ds-tooltip-anchor-inline, 50%)',transform:'translate(-50%, 0)'},left:{top:'var(--ds-tooltip-anchor-block, 50%)',left:'0px',transform:'translate(-75%, -50%) rotate(90deg)'}}[edge];
 return {
  '--ds-tooltip-position':'relative','--ds-tooltip-sizing':'border-box','--ds-tooltip-width':'max-content','--ds-tooltip-minimum':'0px','--ds-tooltip-display':'grid',
  '--ds-tooltip-inset':spacingValueCSS(p.viewportInset),'--ds-tooltip-arrow-size':spacingValueCSS(p.arrowSize),
  '--ds-tooltip-maximum-width':`min(100%, ${p.maxWidth}rem, var(--ds-tooltip-available-width, ${p.maxWidth}rem), max(0px, 100dvw - 2 * (var(--ds-tooltip-inset) + var(--ds-tooltip-arrow-size))))`,
  '--ds-tooltip-maximum-height':`max(0px, min(${p.maxHeight}rem, var(--ds-tooltip-available-height, ${p.maxHeight}rem), 100dvh - 2 * (var(--ds-tooltip-inset) + var(--ds-tooltip-arrow-size))))`,
  '--ds-tooltip-content-maximum':'max(0px, calc(var(--ds-tooltip-maximum-height) - 2 * var(--ds-tooltip-border-width)))',
  '--ds-tooltip-border-width':border,'--ds-tooltip-radius':p.radius==='shared'?'var(--ds-surface-radius)':'0px',
  '--ds-tooltip-padding-inline':spacingValueCSS(p.paddingInline),'--ds-tooltip-padding-block':spacingValueCSS(p.paddingBlock),
  // The bubble owns its surrounding space; typography contributes no paragraph gap.
  '--ds-tooltip-content-margin':spacingValueCSS(0),
  '--ds-tooltip-overflow':'auto','--ds-tooltip-overscroll':'contain','--ds-tooltip-wrap':'anywhere',
  '--ds-tooltip-arrow-position':'absolute','--ds-tooltip-arrow-width':'calc(2 * var(--ds-tooltip-arrow-size))','--ds-tooltip-arrow-height':'var(--ds-tooltip-arrow-size)',
  '--ds-tooltip-arrow-top':arrow.top,'--ds-tooltip-arrow-left':arrow.left,'--ds-tooltip-arrow-transform':arrow.transform,'--ds-tooltip-arrow-overflow':'visible','--ds-tooltip-arrow-events':'none',
  '--ds-tooltip-focus-width':'medium','--ds-tooltip-focus-style':'auto','--ds-tooltip-focus-offset':'0px',
  '--ds-tooltip-forced-paint':'Canvas','--ds-tooltip-forced-ink':'CanvasText',
 } as const;
}
export const tooltipArrowArtwork=Object.freeze({viewBox:'0 0 20 10',path:'M 0 0 L 10 10 L 20 0',preserveAspectRatio:'none',vectorEffect:'non-scaling-stroke'} as const);
