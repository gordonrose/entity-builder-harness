import {useId,useState,type ReactNode} from 'react';
import type {ControlSizeSelection} from '@kanbien/design-system-contracts/foundations';
import {NativeRange,type NativeRangeProps} from '../../05.primitives/RangeControl/RangeControl.js';
import {FieldFrame} from '../../06.patterns/fields/FieldFrame.js';
import {useFieldAppearance} from '../../04.providers/fieldContext.js';
import {ControlSizingOverride as FieldControlSizing} from '../../04.providers/ControlSizingScope.js';
import {LayoutInputError} from '../../validation.js';
import {fieldOptionLimit} from '../../fields.js';
import {defaultSliderSettings,defaultSliderRange,sliderMarkLimit,sliderPositionVariables} from '../../field-elements.js';
import {attributes} from './fieldHelpers.js';

/** App-owned words for a value, e.g. {value:1,label:'Low'}. */
export interface SliderMark {readonly value:number;readonly label:string}
type Managed='aria-invalid'|'aria-label'|'aria-labelledby'|'aria-valuetext'|'value'|'defaultValue'|'min'|'max'|'step'|'onChange';
export type SliderProps=Omit<NativeRangeProps,Managed>&{
 label:string;helperText?:string|undefined;error?:string|undefined;controlSize?:ControlSizeSelection|undefined;
 min?:number;max?:number;
 /** Omit for a smooth slider (any value); supply to snap to steps. */
 step?:number;
 value?:number;defaultValue?:number;
 marks?:readonly SliderMark[];
 formatValue?:(value:number)=>string;
 onValueChange?:(value:number)=>void;
};
interface Point {readonly value:number;readonly label:string}

export function Slider({controlSize,...props}:SliderProps){return <FieldControlSizing size={controlSize}><SliderControl {...props}/></FieldControlSizing>;}

const finite=(value:unknown):value is number=>typeof value==='number'&&Number.isFinite(value);
const decimals=(value:number)=>(String(value).split('.')[1]??'').length;
const same=(a:number,b:number,step:number|undefined)=>Math.abs(a-b)<=(step??(Math.abs(b)||1))*1e-9;

function SliderControl({label,helperText,error,id,className,'aria-describedby':described,required,min=defaultSliderRange.min,max=defaultSliderRange.max,step,value,defaultValue,marks=[],formatValue,onValueChange,disabled,...props}:Omit<SliderProps,'controlSize'>){
 const generated=useId(),fieldId=id??'field-'+generated;
 const attrs=attributes(props,fieldId,label,helperText,error,described,className);
 if(!finite(min)||!finite(max)||min>=max||step!==undefined&&(!finite(step)||step<=0||step>max-min)||
  value!==undefined&&defaultValue!==undefined||[value,defaultValue].some(v=>v!==undefined&&(!finite(v)||v<min||v>max))||
  formatValue!==undefined&&typeof formatValue!=='function'||onValueChange!==undefined&&typeof onValueChange!=='function')throw new LayoutInputError('fields.props');
 if(!Array.isArray(marks)||marks.length>fieldOptionLimit||marks.some((m,i)=>!m||typeof m!=='object'||Object.keys(m).some(k=>k!=='value'&&k!=='label')||
  !finite(m.value)||m.value<min||m.value>max||typeof m.label!=='string'||!m.label.trim()||m.label.length>300||marks.findIndex(o=>o.value===m.value)!==i))throw new LayoutInputError('fields.props');
 const settings=useFieldAppearance('slider').slider??defaultSliderSettings;
 const [own,setOwn]=useState(defaultValue??min);
 const current=value??own;
 const words=(v:number)=>marks.find(m=>same(m.value,v,step))?.label;
 const text=(v:number)=>words(v)??(formatValue?formatValue(v):String(v));
 // Every step is drawn only when there are few enough; otherwise only app marks are.
 const places=step===undefined?0:Math.floor((max-min)/step+1e-9);
 const precision=Math.max(decimals(min),step===undefined?0:decimals(step));
 const steps:Point[]=step!==undefined&&places<=sliderMarkLimit?Array.from({length:places+1},(_,k)=>{const v=Number((min+k*step).toFixed(precision));return {value:v,label:text(v)};}):[];
 const named:Point[]=[...marks].sort((a,b)=>a.value-b.value).map(m=>({value:m.value,label:m.label}));
 const points=steps.length?steps:named;
 const ends:Point[]=[{value:min,label:text(min)},{value:max,label:text(max)}];
 const shown=settings.stepLabels.show;
 const stepText:Point[]=shown==='none'?[]:shown==='ends'?ends:shown==='selected'?[{value:current,label:text(current)}]:named.length?named:steps.length?steps:ends;
 const segment=settings.marks.shape==='segment';
 const bounds=[...new Set([min,...points.map(p=>p.value).filter(v=>v>min&&v<max),max])];
 const edge=(v:number)=>same(v,min,step)?'start':same(v,max,step)?'end':undefined;
 const change=(next:number)=>{if(value===undefined)setOwn(next);onValueChange?.(next);};
 const valueText=text(current);
 const aside:ReactNode=settings.value==='label'?<span className="ds-slider__value" aria-hidden="true">{valueText}</span>:undefined;
 return <FieldFrame kind="slider" id={fieldId} label={label} required={required} helperText={helperText} error={error} aside={aside}>
  <div className="ds-slider" data-ds-slider-marks={settings.marks.shape} data-ds-slider-mark-position={settings.marks.position} data-ds-slider-label-position={settings.stepLabels.position} data-ds-slider-selected={settings.stepLabels.selected} data-ds-slider-value={settings.value} data-ds-slider-thumb={settings.thumb.shape} data-ds-slider-fill={String(settings.track.fill)}>
   <div className="ds-slider__control" style={sliderPositionVariables(current,min,max,'progress')}>
    {segment?<div className="ds-slider__segments" aria-hidden="true">{bounds.slice(1).map((end,i)=>{
     const start=bounds[i]!;
     return <span key={start} className="ds-slider__segment" data-edge={[i===0?'start':null,i===bounds.length-2?'end':null].filter(Boolean).join(' ')||undefined} data-active={current>=end||undefined} style={{...sliderPositionVariables(start,min,max,'at'),...sliderPositionVariables(end,min,max,'end')}}/>;
    })}</div>:<div className="ds-slider__rail" aria-hidden="true"><span className="ds-slider__fill"/></div>}
    {!segment&&settings.marks.shape!=='none'&&points.length>0&&<div className="ds-slider__marks" aria-hidden="true">{points.map(p=><span key={p.value} className="ds-slider__mark" data-active={current>=p.value||undefined} style={sliderPositionVariables(p.value,min,max)}/>)}</div>}
    {settings.value==='thumb'&&<span className="ds-slider__bubble" aria-hidden="true">{valueText}</span>}
    <NativeRange {...props} {...attrs} className="ds-slider__input" min={min} max={max} step={step??'any'} value={current} disabled={disabled} required={required}
     aria-valuetext={valueText===String(current)?undefined:valueText} onChange={event=>change(event.currentTarget.valueAsNumber)}/>
   </div>
   {stepText.length>0&&<div className="ds-slider__labels" aria-hidden="true">{stepText.map(p=><span key={p.value} className="ds-slider__step-label" data-edge={shown==='selected'?undefined:edge(p.value)} data-selected={same(p.value,current,step)||undefined} style={sliderPositionVariables(p.value,min,max)}>{p.label}</span>)}</div>}
  </div>
 </FieldFrame>;
}
