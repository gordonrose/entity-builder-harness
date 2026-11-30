import {LayoutInputError} from './validation';

/** Slider appearance. Apps own min/max/step and step wording; designs own how steps and wording look. */
export const sliderMarkShapes=Object.freeze(['none','dot','line','notch','segment'] as const);
export const sliderMarkPositions=Object.freeze(['track','above','below'] as const);
export const sliderStepLabelModes=Object.freeze(['none','ends','all','selected'] as const);
export const sliderStepLabelPositions=Object.freeze(['above','below'] as const);
export const sliderSelectedLabelStyles=Object.freeze(['plain','bold','colour','bubble'] as const);
export const sliderValueDisplays=Object.freeze(['hidden','label','thumb'] as const);
export const sliderThumbShapes=Object.freeze(['circle','square','pill','bar'] as const);
/** min, max and default. Track height and thumb size are rem, roundness a 0–1 ratio, step text em. */
export const sliderSizeRanges=Object.freeze({trackHeight:Object.freeze([.125,1,.25] as const),trackRoundness:Object.freeze([0,1,1] as const),thumbSize:Object.freeze([.75,2.5,1.25] as const),stepLabelSize:Object.freeze([.75,1.5,.875] as const)});
/** Ranges with more steps than this draw no marks and look smooth. */
export const sliderMarkLimit=50;
export interface SliderSettings {
 readonly marks:{readonly shape:typeof sliderMarkShapes[number];readonly position:typeof sliderMarkPositions[number]};
 readonly stepLabels:{readonly show:typeof sliderStepLabelModes[number];readonly position:typeof sliderStepLabelPositions[number];readonly selected:typeof sliderSelectedLabelStyles[number];readonly size:number};
 readonly value:typeof sliderValueDisplays[number];
 readonly track:{readonly height:number;readonly roundness:number;readonly fill:boolean};
 readonly thumb:{readonly shape:typeof sliderThumbShapes[number];readonly size:number};
}
export const defaultSliderSettings:SliderSettings=Object.freeze({
 marks:Object.freeze({shape:'dot',position:'track'}),
 stepLabels:Object.freeze({show:'ends',position:'below',selected:'bold',size:sliderSizeRanges.stepLabelSize[2]}),
 value:'label',
 track:Object.freeze({height:sliderSizeRanges.trackHeight[2],roundness:sliderSizeRanges.trackRoundness[2],fill:true}),
 thumb:Object.freeze({shape:'circle',size:sliderSizeRanges.thumbSize[2]}),
});

const fail=():never=>{throw new LayoutInputError('fields.policy');};
function shape(raw:unknown,keys:readonly string[]){
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return fail();
 const p=raw as Record<string,unknown>;
 if(Object.keys(p).some(k=>!keys.includes(k))||keys.some(k=>!Object.hasOwn(p,k)))return fail();
 return p;
}
function number(value:unknown,min:number,max:number):number{if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max)return fail();return value;}
function member<T extends string>(value:unknown,allowed:readonly T[]):T{if(!allowed.includes(value as T))return fail();return value as T;}
export function validateSliderSettings(raw:unknown):SliderSettings{
 const p=shape(raw,['marks','stepLabels','value','track','thumb']);
 const m=shape(p.marks,['shape','position']),l=shape(p.stepLabels,['show','position','selected','size']);
 const t=shape(p.track,['height','roundness','fill']),h=shape(p.thumb,['shape','size']);
 if(typeof t.fill!=='boolean')return fail();
 const size=(value:unknown,key:keyof typeof sliderSizeRanges)=>number(value,sliderSizeRanges[key][0],sliderSizeRanges[key][1]);
 return Object.freeze({
  marks:Object.freeze({shape:member(m.shape,sliderMarkShapes),position:member(m.position,sliderMarkPositions)}),
  stepLabels:Object.freeze({show:member(l.show,sliderStepLabelModes),position:member(l.position,sliderStepLabelPositions),selected:member(l.selected,sliderSelectedLabelStyles),size:size(l.size,'stepLabelSize')}),
  value:member(p.value,sliderValueDisplays),
  track:Object.freeze({height:size(t.height,'trackHeight'),roundness:size(t.roundness,'trackRoundness'),fill:t.fill}),
  thumb:Object.freeze({shape:member(h.shape,sliderThumbShapes),size:size(h.size,'thumbSize')}),
 });
}
/** Used when an app gives no min/max. */
export const defaultSliderRange=Object.freeze({min:0,max:100});
/** Editable sizes as CSS values; enum choices reach CSS as data attributes on the slider. */
export function sliderVariables(s:SliderSettings):Readonly<Record<string,string>>{
 return Object.freeze({
  '--ds-slider-track-height':s.track.height+'rem',
  '--ds-slider-track-radius':s.track.height*s.track.roundness/2+'rem',
  '--ds-slider-thumb-size':s.thumb.size+'rem',
  '--ds-slider-step-label-size':s.stepLabels.size+'em',
 });
}
/** A value's place along the track as a 0–1 fraction, for positioning fill, marks, step text and the value bubble. */
export function sliderPositionVariables(value:number,min:number,max:number,name:'at'|'end'|'progress'='at'):Readonly<Record<string,string>>{
 const ratio=max>min?Math.min(1,Math.max(0,(value-min)/(max-min))):0;
 return Object.freeze({['--ds-slider-'+name]:String(ratio)});
}
