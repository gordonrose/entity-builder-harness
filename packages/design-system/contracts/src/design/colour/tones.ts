import {colourToneStepRange} from '../../foundations/index';
export {colourToneStepRange} from '../../foundations/index';
import {hexColour,ColourInputError} from './values.js';
import {toOklch,toSrgbHex} from './conversions.js';

/** Project lightness increment, not a contrast guarantee or perceptual standard. */
export const colourToneStep = .04;
export interface ColourTone {
 readonly steps:number;readonly hex:ReturnType<typeof hexColour>;
 readonly clamped:boolean;readonly gamutReduced:boolean;
}
/** Positive steps lighten; negative steps darken, independently of theme. */
export function adjustColourTone(source:string,steps:number):ColourTone {
 const hex=hexColour(source);
 if(!Number.isInteger(steps)||steps < colourToneStepRange.minimum||steps > colourToneStepRange.maximum)throw new ColourInputError();
 if(steps===0)return Object.freeze({steps,hex,clamped:false,gamutReduced:false});
 const base=toOklch(hex),requested=base.l+steps*colourToneStep,l=Math.max(0,Math.min(1,requested));
 const result=toSrgbHex({...base,l});
 return Object.freeze({steps,...result,clamped:l!==requested});
}
/** Compact full-range overview; Original and the current increment are retained. */
export function colourToneScale(source:string,currentSteps=0):readonly ColourTone[] {
 adjustColourTone(source,currentSteps);
 const base=toOklch(source);
 const offsets=new Set([0,currentSteps,Math.max(-25,Math.floor(-base.l/colourToneStep)),Math.min(25,Math.ceil((1-base.l)/colourToneStep)),...[.9,.8,.7,.6,.5,.4,.3,.2,.1].map(l=>Math.round((l-base.l)/colourToneStep))]);
 const byHex=new Map<string,ColourTone>();
 // Preserve zero over a duplicate caused by quantisation or clamping.
 for(const steps of [0,currentSteps,...offsets]){const tone=adjustColourTone(source,steps);if(!byHex.has(tone.hex))byHex.set(tone.hex,tone);}
 return Object.freeze([...byHex.values()].sort((a,b)=>b.steps-a.steps));
}
