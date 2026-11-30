import {fail,shape,number,member} from './field-settings-checks.js';

export interface FieldAxis<Unit extends string> {readonly unit:Unit;readonly min:number;readonly initial:number;readonly max:number}
export interface TextAreaSettings {
 readonly height:FieldAxis<'lines'|'viewport'>;
 readonly width:FieldAxis<'grid'|'characters'|'viewport'>;
 readonly grow:boolean;
 /** Native corner grip; omitted retains the original auto-grow/vertical policy. */
 readonly resize?:'none'|'vertical'|'horizontal'|'both';
}
export const defaultTextAreaSettings:TextAreaSettings=Object.freeze({height:Object.freeze({unit:'lines',min:3,initial:4,max:12}),width:Object.freeze({unit:'grid',min:1,initial:24,max:24}),grow:false});
export const textAreaMeasurementRecipe=Object.freeze({frameExtra:0,boxExtra:0,lastWidth:-1,minimum:0,maximumProbe:'min(100%,var(--ds-textarea-width-max,100%))',minimumProbe:'min(100%,var(--ds-textarea-width-min,0px))'});
function axis<U extends string>(raw:unknown,units:readonly U[],maximum:number):FieldAxis<U>{
 const p=shape(raw,['unit','min','initial','max']),unit=member(p.unit,units),limit=unit==='viewport'?100:unit==='grid'?24:maximum;
 const min=number(p.min,1,limit,unit==='grid'),initial=number(p.initial,1,limit,unit==='grid'),max=number(p.max,1,limit,unit==='grid');
 if(min>initial||initial>max)return fail();return Object.freeze({unit,min,initial,max});
}
export function validateTextAreaSettings(raw:unknown):TextAreaSettings{
 const p=shape(raw,['height','width','grow','resize'],['height','width','grow']);if(typeof p.grow!=='boolean')return fail();
 return Object.freeze({height:axis(p.height,['lines','viewport'],200),width:axis(p.width,['grid','characters','viewport'],300),grow:p.grow,...(Object.hasOwn(p,'resize')?{resize:member(p.resize,['none','vertical','horizontal','both'])}:{})});
}
