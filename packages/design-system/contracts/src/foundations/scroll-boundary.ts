import {validationIssue,type ValidationIssue} from '@kanbien/core/validation';
import {LayoutInputError} from './errors';
import {freezeCapability,type CapabilityContract} from '../capability';

export const scrollBoundaryValues=Object.freeze(['available-layout','viewport'] as const);
export type ScrollBoundary=typeof scrollBoundaryValues[number];
export const defaultScrollBoundary:ScrollBoundary='available-layout';
export const legacyScrollBoundary:ScrollBoundary='viewport';
export const scrollBoundaryLabels=Object.freeze({'available-layout':'Respect attached full-width navigation',viewport:'Full-height scrolling, including behind navigation'});
export class ScrollBoundaryError extends LayoutInputError{
 readonly issues:readonly ValidationIssue[];
 constructor(reason:'choice'|'measurement'){
  super('layout.shell');this.issues=Object.freeze([validationIssue({path:['scrollBoundary'],code:'design.scroll-boundary.'+reason,messageKey:'design.scroll-boundary.'+reason,defaultMessage:reason==='choice'?'Choose available layout or viewport scrolling.':'Scroll-boundary measurements must be finite and consistently ordered.'})]);
 }
}
export function validateScrollBoundary(raw:unknown):ScrollBoundary{if(!(scrollBoundaryValues as readonly unknown[]).includes(raw))throw new ScrollBoundaryError('choice');return raw as ScrollBoundary;}
export function validateScrollBoundarySettings(raw:unknown):{readonly scrollBoundary:ScrollBoundary}{
 if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw))||Object.keys(raw).length!==1||!Object.hasOwn(raw,'scrollBoundary'))throw new ScrollBoundaryError('choice');
 return Object.freeze({scrollBoundary:validateScrollBoundary((raw as {scrollBoundary:unknown}).scrollBoundary)});
}
export interface ScrollBoundaryRect{readonly top:number;readonly bottom:number;readonly left:number;readonly right:number}
export interface ScrollBoundaryBar extends ScrollBoundaryRect{
 readonly attached:boolean;readonly edge:'top'|'bottom';readonly movement:'flow'|'sticky'|'pinned';
 /** Coordinates in the natural content canvas; absent for external bars. */
 readonly anchorStart?:number;readonly anchorEnd?:number;
}
export interface ResolvedScrollBoundary{readonly top:number;readonly bottom:number;readonly trimTop:number;readonly trimBottom:number;readonly flowHeight:number}
const finite=(value:unknown):value is number=>typeof value==='number'&&Number.isFinite(value);
const rect=(value:ScrollBoundaryRect)=>value&&[value.top,value.bottom,value.left,value.right].every(finite)&&value.top<=value.bottom&&value.left<=value.right;
/** Measured coverage, not an appearance label or a sum of overlapping heights. */
export function resolveScrollBoundary(raw:ScrollBoundary,allocation:ScrollBoundaryRect,bars:readonly ScrollBoundaryBar[],contentHeight:number,pixelScale:number):ResolvedScrollBoundary{
 const policy=validateScrollBoundary(raw);
 if(!rect(allocation)||!finite(contentHeight)||contentHeight<0||!finite(pixelScale)||pixelScale<=0||!Array.isArray(bars)||bars.some(bar=>!rect(bar)||typeof bar.attached!=='boolean'||!['top','bottom'].includes(bar.edge)||!['flow','sticky','pinned'].includes(bar.movement)||(bar.anchorStart!==undefined||bar.anchorEnd!==undefined)&&(!finite(bar.anchorStart)||!finite(bar.anchorEnd)||bar.anchorStart>bar.anchorEnd)))throw new ScrollBoundaryError('measurement');
 const pixel=(value:number)=>Math.round(value*pixelScale),height=allocation.bottom-allocation.top;
 const participating=policy==='viewport'?[]:bars.filter(bar=>bar.attached&&bar.bottom>allocation.top&&bar.top<allocation.bottom&&pixel(bar.left)<=pixel(allocation.left)&&pixel(bar.right)>=pixel(allocation.right));
 const tops=participating.filter(bar=>bar.edge==='top'),bottoms=participating.filter(bar=>bar.edge==='bottom');
 const top=Math.min(height,Math.max(0,...tops.map(bar=>bar.bottom-allocation.top)));
 const bottom=Math.min(height-top,Math.max(0,...bottoms.map(bar=>allocation.bottom-bar.top)));
 // Only contiguous reserved space, or a sticky bar's already-consumed prefix.
 let prefix=0,suffix=contentHeight;
 for(const bar of tops.filter(bar=>bar.anchorStart!==undefined).sort((a,b)=>a.anchorStart!-b.anchorStart!))if(bar.movement==='sticky'||pixel(bar.anchorStart!)<=pixel(prefix))prefix=Math.max(prefix,bar.anchorEnd!);
 for(const bar of bottoms.filter(bar=>bar.anchorEnd!==undefined).sort((a,b)=>b.anchorEnd!-a.anchorEnd!))if(pixel(bar.anchorEnd!)>=pixel(suffix))suffix=Math.min(suffix,bar.anchorStart!);
 const trimTop=Math.min(top,contentHeight,Math.max(0,prefix)),trimBottom=Math.min(bottom,contentHeight-trimTop,Math.max(0,contentHeight-suffix));
 return Object.freeze({top,bottom,trimTop,trimBottom,flowHeight:Math.max(0,contentHeight-trimTop-trimBottom)});
}
/** Closed construction recipe; applied only by the layout owning these nodes. */
export function scrollBoundaryVariables(value:ResolvedScrollBoundary|null){return Object.freeze({
 '--ds-scroll-boundary-owner-overflow':'hidden','--ds-scroll-boundary-owner-minimum':'0px','--ds-scroll-boundary-owner-gutter':'auto',
 '--ds-scroll-boundary-position':'relative','--ds-scroll-boundary-size':'100%','--ds-scroll-boundary-minimum':'0px','--ds-scroll-boundary-display':'flow-root','--ds-scroll-boundary-box-sizing':'border-box',
 '--ds-scroll-boundary-scroll-position':'absolute','--ds-scroll-boundary-top':(value?.top??0)+'px','--ds-scroll-boundary-bottom':(value?.bottom??0)+'px','--ds-scroll-boundary-inline':'0px',
 '--ds-scroll-boundary-overflow':'auto','--ds-scroll-boundary-overscroll':'contain','--ds-scroll-boundary-anchor':'none','--ds-scroll-boundary-gutter':'stable','--ds-scroll-boundary-behaviour':'auto',
 '--ds-scroll-boundary-flow-size':value?value.flowHeight+'px':'auto','--ds-scroll-boundary-flow-overflow':'clip','--ds-scroll-boundary-canvas-offset':-(value?.trimTop??0)+'px',
 });}
export const scrollBoundaryCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'layout.scroll-boundary',version:1,family:'layout',status:'pilot',
 implementation:'packages/design-system/06.patterns/layout/useScrollBoundary.ts',policyOwner:'packages/design-system/contracts/src/foundations/scroll-boundary.ts',defaults:{scrollBoundary:defaultScrollBoundary},
 settings:{scrollBoundary:{kind:'choice',values:scrollBoundaryValues,required:true,variantOverride:true,description:'Available layout excludes attached bars only while they cover the complete scrolling allocation; viewport explicitly keeps full-height scrolling.'}},
 constraints:[],invariants:[{id:'floating-does-not-displace',description:'Inset or unattached navigation never shortens the native scrolling area.'},{id:'measured-coverage',description:'Actual current bounds, rounded to the owning device pixel grid, determine coverage.'},{id:'stable-content',description:'Only reserved/already-consumed space is trimmed; native scrolling is coordinated without replacing content nodes.'},{id:'measurement-not-storage',description:'Only the choice is stored; bounds, offsets and progress remain runtime information.'}],
 applicationInputs:['children'],compatibilityInputs:[{key:'omitted scrollBoundary',treatment:'Legacy shell rendering and viewport boundary remain unchanged.'}],
} as const satisfies CapabilityContract<{scrollBoundary:ScrollBoundary}>);
