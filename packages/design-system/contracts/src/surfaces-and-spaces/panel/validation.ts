import {validationIssue,type ValidationIssue} from '@kanbien/core/validation';
import {LayoutInputError,colourRoles,colourToneStepRange,shadowPresets,shellPanelWidths,spacingRoles,type SpaceValue} from '../../foundations';
import {panelSides,panelModes,panelHeights,mobilePanelModes,mobilePanelHeights,mobilePanelWidthPercentRange,surfaceTones,defaultSidePanelPolicy,type SidePanelPolicy} from './policy';
import {panelWidthLimitBounds,type PanelWidthLimits} from './width-limits';
import {validateHeightLimits,HeightLimitsError} from '../../design/region-sizing';

export class PanelPolicyError extends LayoutInputError {
 readonly issues:readonly ValidationIssue[];
 constructor(issues:readonly ValidationIssue[]){super('surfaces.policy');this.issues=Object.freeze([...issues]);}
}

/** One admission owner for the server, descriptor consumers and existing renderer. */
export function validatePanelPolicy(raw:unknown):SidePanelPolicy{
 const reject=(path:readonly string[],reason:string,message:string):never=>{throw new PanelPolicyError([validationIssue({path,code:'design.panel.'+reason,defaultMessage:message,messageKey:'design.panel.'+reason})]);};
 const record=(value:unknown,required:readonly string[],optional:readonly string[],path:readonly string[])=>{
  if(!value||typeof value!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(value)))return reject(path,'object','Expected panel settings as an object.');
  const p=value as Record<string,unknown>;
  if(Object.keys(p).some(k=>!required.includes(k)&&!optional.includes(k)))return reject(path,'unknown-field','Only the declared panel settings may be changed.');
  for(const key of required)if(!Object.hasOwn(p,key))return reject([...path,key],'required','This panel setting is required.');
  return p;
 };
 const choice=<T extends string>(value:unknown,values:readonly T[],path:readonly string[]):T=>{
  if(typeof value!=='string'||!values.includes(value as T))return reject(path,'choice','Choose one of the permitted values.');return value as T;
 };
 const integer=(value:unknown,min:number,max:number,path:readonly string[])=>{
  if(typeof value!=='number'||!Number.isInteger(value)||value<min||value>max)return reject(path,'integer','Use a whole number from '+min+' to '+max+'.');return value;
 };
 const space=(v:unknown,path:readonly string[]):SpaceValue=>typeof v==='string'?choice(v,spacingRoles,path):integer(v,0,9,path) as SpaceValue;
 const n=record(raw,['width','side','mode','padding','gap','tone'],['showHeader','widthLimits','heightLimits','shadow','height','mobile','colour','toneSteps'],[]);
 if(Object.hasOwn(n,'showHeader')&&typeof n.showHeader!=='boolean')return reject(['showHeader'],'choice','Choose whether to show the panel header.');
 // Only this concrete legacy setting is admitted then discarded, as before.
 if(Object.hasOwn(n,'shadow'))choice(n.shadow,shadowPresets,['shadow']);
 const width=choice(n.width,shellPanelWidths,['width']),side=choice(n.side,panelSides,['side']),mode=choice(n.mode,panelModes,['mode']);
 const padding=space(n.padding,['padding']),gap=space(n.gap,['gap']),tone=choice(n.tone,surfaceTones,['tone']);
 const colour=Object.hasOwn(n,'colour')?choice(n.colour,colourRoles,['colour']):undefined;
 const toneSteps=Object.hasOwn(n,'toneSteps')?integer(n.toneSteps,colourToneStepRange.minimum,colourToneStepRange.maximum,['toneSteps']):undefined;
 const height=Object.hasOwn(n,'height')?choice(n.height,panelHeights,['height']):undefined;
 let heightLimits:SidePanelPolicy['heightLimits'];
 if(Object.hasOwn(n,'heightLimits'))try{heightLimits=validateHeightLimits(n.heightLimits,['heightLimits']);}catch(error){if(error instanceof HeightLimitsError)throw new PanelPolicyError(error.issues);throw error;}
 let widthLimits:PanelWidthLimits|undefined;
 if(Object.hasOwn(n,'widthLimits')){
  const limits=record(n.widthLimits,['minimum','mainMinimum'],[],['widthLimits']);
  widthLimits=Object.freeze({minimum:integer(limits.minimum,panelWidthLimitBounds.minimum.minimum,panelWidthLimitBounds.minimum.maximum,['widthLimits','minimum']),mainMinimum:integer(limits.mainMinimum,panelWidthLimitBounds.mainMinimum.minimum,panelWidthLimitBounds.mainMinimum.maximum,['widthLimits','mainMinimum'])});
 }
 let mobile:SidePanelPolicy['mobile'];
 if(Object.hasOwn(n,'mobile')){
  const m=record(n.mobile,['mode'],['height','widthPercent'],['mobile']);
  const mobileMode=choice(m.mode,mobilePanelModes,['mobile','mode']),mobileHeight=Object.hasOwn(m,'height')?choice(m.height,mobilePanelHeights,['mobile','height']):undefined;
  if(mobileMode==='fullscreen-overlay'&&mobileHeight!==undefined&&mobileHeight!=='viewport')return reject(['mobile','height'],'fullscreen-height','A fullscreen panel must use viewport height.');
  if(Object.hasOwn(m,'widthPercent')&&mobileMode!=='side-overlay')return reject(['mobile','widthPercent'],'overlay-width','Width percentage applies only to a mobile side overlay.');
  mobile=Object.freeze({mode:mobileMode,...(heightLimits||mobileHeight===undefined?{}:{height:mobileHeight}),...(Object.hasOwn(m,'widthPercent')?{widthPercent:integer(m.widthPercent,mobilePanelWidthPercentRange.minimum,mobilePanelWidthPercentRange.maximum,['mobile','widthPercent'])}:{})});
 }
 return Object.freeze({width,side,mode,padding,gap,tone,...(Object.hasOwn(n,'showHeader')?{showHeader:n.showHeader as boolean}:{}),...(widthLimits===undefined?{}:{widthLimits}),...(heightLimits===undefined?{}:{heightLimits}),...(colour===undefined?{}:{colour}),...(toneSteps===undefined?{}:{toneSteps}),...(height===undefined||heightLimits?{}:{height}),...(mobile===undefined?{}:{mobile})});
}

export const panelBaselineReference=Object.freeze({id:'surface.side-panel.defaults',version:1 as const});
export type PanelOverrides=Readonly<Partial<SidePanelPolicy>>;
/** Omission inherits the versioned baseline; explicit optional settings remain overrides. */
export function resolvePanelOverrides(raw:unknown):SidePanelPolicy{
 if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return validatePanelPolicy(raw);
 return validatePanelPolicy({...defaultSidePanelPolicy,...raw});
}
export function panelOverrides(raw:unknown):PanelOverrides{
 const resolved=resolvePanelOverrides(raw),keys=Object.keys(raw as object);
 return Object.freeze(Object.fromEntries(Object.entries(resolved).filter(([key])=>keys.includes(key)))) as PanelOverrides;
}
