import {presentationChoice,presentationNumber,presentationRecord,presentationReject} from './presentation-input';

export const controlSizes=Object.freeze(['small','medium','large'] as const);
export type ControlSize=typeof controlSizes[number];
export const controlSizeSelections=Object.freeze(['inherit',...controlSizes] as const);
export type ControlSizeSelection=typeof controlSizeSelections[number];

/** All lengths are rem; lineHeight is a unitless font-size multiplier. */
export const controlSizingRanges=Object.freeze({
 height:Object.freeze({minimum:2,maximum:6}),
 fontSize:Object.freeze({minimum:.75,maximum:2}),
 lineHeight:Object.freeze({minimum:1,maximum:2.5}),
 paddingInline:Object.freeze({minimum:0,maximum:2}),
 paddingBlock:Object.freeze({minimum:0,maximum:2}),
 iconSize:Object.freeze({minimum:.5,maximum:2}),
 choiceSize:Object.freeze({minimum:1,maximum:3}),
});
export type ControlSizeMetrics={readonly [K in keyof typeof controlSizingRanges]:number};
export interface ControlSizingPolicy{
 readonly defaultSize:ControlSize;
 readonly presets:Readonly<Record<ControlSize,ControlSizeMetrics>>;
}
export interface ResolvedControlSizing{
 readonly size:ControlSize;
 readonly metrics:ControlSizeMetrics;
}
export const controlSizingRecipe=Object.freeze({boxSizing:'border-box'});

/** Variables are derived from a checked resolution, never caller-supplied CSS. */
export function controlSizingVariables({metrics}:ResolvedControlSizing):Readonly<Record<string,string>>{
 return Object.freeze({
  ...Object.fromEntries(Object.entries(metrics).map(([key,value])=>['--ds-control-'+key.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),value+(key==='lineHeight'?'':'rem')])),
  '--ds-control-box-sizing':controlSizingRecipe.boxSizing,
 });
}

/** Opt-in baseline: existing unconfigured controls keep their current policies. */
export const defaultControlSizingPolicy:ControlSizingPolicy=Object.freeze({
 defaultSize:'medium',
 presets:Object.freeze({
  small:Object.freeze({height:2.25,fontSize:.875,lineHeight:1.5,paddingInline:.875,paddingBlock:.25,iconSize:1.09375,choiceSize:1}),
  medium:Object.freeze({height:2.75,fontSize:1,lineHeight:1.5,paddingInline:1.125,paddingBlock:.375,iconSize:1.25,choiceSize:1.25}),
  large:Object.freeze({height:3.25,fontSize:1.125,lineHeight:1.5,paddingInline:1.5,paddingBlock:.5,iconSize:1.40625,choiceSize:1.5}),
 }),
});

export function validateControlSizeSelection(raw:unknown,path:readonly string[]=['controlSizing','size']):ControlSizeSelection{
 return presentationChoice(raw,controlSizeSelections,path);
}

export function validateControlSizingPolicy(raw:unknown):ControlSizingPolicy{
 const path=['controlSizing'],p=presentationRecord(raw,['defaultSize','presets'],[],path);
 const defaultSize=presentationChoice(p.defaultSize,controlSizes,[...path,'defaultSize']);
 const values=presentationRecord(p.presets,controlSizes,[],[...path,'presets']);
 const keys=Object.keys(controlSizingRanges) as (keyof ControlSizeMetrics)[];
 const presets=Object.fromEntries(controlSizes.map(size=>{
  const location=[...path,'presets',size],value=presentationRecord(values[size],keys,[],location);
  const metrics=Object.fromEntries(keys.map(key=>{
   const range=controlSizingRanges[key];
   return [key,presentationNumber(value[key],range.minimum,range.maximum,[...location,key])];
  })) as unknown as ControlSizeMetrics;
  const content=Math.max(metrics.fontSize*metrics.lineHeight,metrics.iconSize,metrics.choiceSize);
  if(content+2*metrics.paddingBlock>metrics.height)return presentationReject([...location,'height'],'fit','Height must accommodate text, indicators and vertical padding.');
  return [size,Object.freeze(metrics)];
 })) as Record<ControlSize,ControlSizeMetrics>;
 return Object.freeze({defaultSize,presets:Object.freeze(presets)});
}

/** The caller supplies its nearest resolved parent; this function has no DOM dependency. */
export function resolveControlSizing(selection:ControlSizeSelection='inherit',inherited:ControlSizeSelection='inherit',raw:ControlSizingPolicy=defaultControlSizingPolicy):ResolvedControlSizing{
 const own=validateControlSizeSelection(selection),parent=validateControlSizeSelection(inherited,['controlSizing','inheritedSize']);
 const policy=validateControlSizingPolicy(raw);
 const size=own!=='inherit'?own:parent!=='inherit'?parent:policy.defaultSize;
 return Object.freeze({size,metrics:policy.presets[size]});
}
