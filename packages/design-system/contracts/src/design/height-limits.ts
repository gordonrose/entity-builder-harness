import {validationIssue,type ValidationIssue} from '@kanbien/core/validation';
import {LayoutInputError} from './validation';
import {freezeCapability,type CapabilityContract} from '../capability';

export const heightLimitTokens=Object.freeze(['content','viewport','available-viewport','available-layout','available-container'] as const);
export type HeightLimitToken=typeof heightLimitTokens[number];
export interface HeightLimits{readonly minimum:HeightLimitToken;readonly maximum:HeightLimitToken}
export const heightLimitLabels=Object.freeze({content:'Content',viewport:'Full viewport','available-viewport':'Available viewport','available-layout':'Available layout','available-container':'Available container'});
export const heightLimitDefinitions=Object.freeze({content:'The natural content height.',viewport:'The full owning viewport height.','available-viewport':'The space from the containing area’s top to the viewport’s bottom.','available-layout':'Remaining allocated layout space above reserved navigation and footer bars, without surrounding padding.','available-container':'Remaining allocated layout space inside the surrounding containers’ top and bottom padding.'});
export const defaultHeightLimits:HeightLimits=Object.freeze({minimum:'content',maximum:'available-viewport'});
export const viewportHeightLimits:HeightLimits=Object.freeze({minimum:'viewport',maximum:'viewport'});
/** Keep legacy page allocation stable; new boundary selections also bound its frame. */
export function heightAllocationLimits(limits?:HeightLimits):HeightLimits{
 const maximum=limits===undefined?undefined:validateHeightLimits(limits).maximum;
 return maximum==='available-layout'||maximum==='available-container'?Object.freeze({minimum:'content',maximum}):defaultHeightLimits;
}
export class HeightLimitsError extends LayoutInputError{
 readonly issues:readonly ValidationIssue[];
 constructor(path:readonly string[],reason:string,message:string){super('layout.region');this.issues=Object.freeze([validationIssue({path,code:'design.height-limits.'+reason,messageKey:'design.height-limits.'+reason,defaultMessage:message})]);}
}
export function validateHeightLimits(raw:unknown,path:readonly string[]=[]):HeightLimits{
 if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))throw new HeightLimitsError(path,'object','Expected minimum and maximum height choices.');
 const value=raw as Record<string,unknown>;
 if(Object.keys(value).some(key=>!['minimum','maximum'].includes(key)))throw new HeightLimitsError(path,'unknown-field','Only minimum and maximum height choices may be set.');
 for(const key of ['minimum','maximum'] as const)if(!(heightLimitTokens as readonly unknown[]).includes(value[key]))throw new HeightLimitsError([...path,key],'choice','Choose content, full viewport, available viewport, available layout or available container.');
 return Object.freeze({minimum:value.minimum as HeightLimitToken,maximum:value.maximum as HeightLimitToken});
}
export interface HeightMeasurements{readonly viewportHeight:number;readonly viewportTop:number;readonly containerTop:number;readonly contentHeight:number;readonly elementTop?:number;readonly layoutTop?:number;readonly layoutBottom?:number;readonly containerInsetTop?:number;readonly containerInsetBottom?:number}
export const heightMeasurementDefaults:Readonly<{absentLength:number;allocationContent:number}>=Object.freeze({absentLength:0,allocationContent:0});
export function resolveHeightLimits(raw:HeightLimits,measurement:HeightMeasurements){
 const limits=validateHeightLimits(raw);
 const keys=['viewportHeight','viewportTop','containerTop','contentHeight'] as const;
 const optional=['elementTop','layoutTop','layoutBottom','containerInsetTop','containerInsetBottom'] as const;
 if(!measurement||typeof measurement!=='object'||keys.some(key=>typeof measurement[key]!=='number'||!Number.isFinite(measurement[key]))||optional.some(key=>Object.hasOwn(measurement,key)&&(typeof measurement[key]!=='number'||!Number.isFinite(measurement[key])))||Object.keys(measurement).some(key=>![...keys,...optional].includes(key as typeof keys[number]))||measurement.viewportHeight<0||measurement.contentHeight<0||(measurement.containerInsetTop??0)<0||(measurement.containerInsetBottom??0)<0)throw new HeightLimitsError([],'measurement','Height measurements must be finite and heights/insets cannot be negative.');
 const viewportBottom=measurement.viewportTop+measurement.viewportHeight,viewportOrigin=Math.max(measurement.viewportTop,measurement.containerTop),available=Math.max(0,viewportBottom-viewportOrigin);
 // Missing layout measurements retain the document viewport allocation for old callers.
 const layoutTop=Math.max(measurement.viewportTop,measurement.layoutTop??measurement.viewportTop),layoutBottom=Math.min(viewportBottom,measurement.layoutBottom??viewportBottom);
 const elementTop=measurement.elementTop??measurement.containerTop;
 const layoutOrigin=Math.max(viewportOrigin,layoutTop,elementTop),containerOrigin=Math.max(viewportOrigin,elementTop,layoutTop+(measurement.containerInsetTop??0)),containerBottom=layoutBottom-(measurement.containerInsetBottom??0);
 const availableLayout=Math.max(0,layoutBottom-layoutOrigin),availableContainer=Math.max(0,containerBottom-containerOrigin);
 const values={content:measurement.contentHeight,viewport:measurement.viewportHeight,'available-viewport':available,'available-layout':availableLayout,'available-container':availableContainer};
 const maximum=values[limits.maximum],minimum=Math.min(values[limits.minimum],maximum);
 const originToken=limits.maximum==='available-layout'||limits.maximum==='available-container'?limits.maximum:limits.minimum;
 const origin=originToken==='available-container'?containerOrigin:originToken==='available-layout'?layoutOrigin:viewportOrigin;
 return Object.freeze({minimum,maximum,height:Math.min(Math.max(measurement.contentHeight,minimum),maximum),available,availableLayout,availableContainer,layoutTop,layoutBottom,containerBottom,origin});
}
/** Closed construction recipes: callers never add competing CSS height defaults. */
export function heightLimitVariables(limits:HeightLimits,measurement?:HeightMeasurements,allocation=false){
 const checked=validateHeightLimits(limits),resolved=measurement?resolveHeightLimits(checked,measurement):undefined;
 const fallback=(token:HeightLimitToken)=>token==='content'?'none':'100dvh';
 const maximum=resolved?resolved.maximum+'px':fallback(checked.maximum);
 return Object.freeze({
  '--ds-height-size':allocation?(checked.maximum==='content'?'auto':maximum):resolved?resolved.height+'px':'auto',
  '--ds-height-minimum':allocation?'0px':resolved?resolved.minimum+'px':'0px',
  '--ds-height-maximum':allocation&&checked.maximum==='content'?'none':maximum,
  '--ds-height-origin-inset':resolved?resolved.origin+'px':'0px',
  '--ds-height-overflow':'auto','--ds-height-box-sizing':'border-box',
  '--ds-height-content-display':'flow-root','--ds-height-minimum-inline':'0px',
 });
}
export const heightLimitCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'layout.height-limits',version:1,family:'layout',status:'pilot',
 implementation:'packages/design-system/05.primitives/LayoutRegion/HeightRegion.tsx',
 policyOwner:'packages/design-system/contracts/src/design/height-limits.ts',defaults:defaultHeightLimits,
 settings:{minimum:{kind:'choice',values:heightLimitTokens,required:true,variantOverride:true,description:'Natural content, full viewport, remaining viewport, allocated layout, or padded container space.'},maximum:{kind:'choice',values:heightLimitTokens,required:true,variantOverride:true,description:'Upper bound using the same foundation; layout excludes reserved bars, container also respects surrounding padding. Maximum wins a conflicting minimum.'}},
 constraints:[],invariants:[{id:'owning-viewport',description:'Viewport and allocation are measured in the rendered owning document, including real preview iframe viewports.'},{id:'maximum-wins',description:'Content exceeding the selected maximum scrolls inside the region; no implicit numeric minimum is added.'},{id:'selection-not-measurement',description:'Only token selections are stored. Live pixel measurements and inspection state never enter published settings.'}],
 applicationInputs:['children','aria-label','aria-labelledby','id','className','scrollbar','onMeasure'],compatibilityInputs:[],
} as const satisfies CapabilityContract<HeightLimits>);
