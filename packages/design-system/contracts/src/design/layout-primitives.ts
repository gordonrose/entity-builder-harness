import {LayoutInputError} from './validation.js';
import {layoutBreakpoints,type Responsive,type LayoutBreakpoint} from './layout-breakpoints.js';
import {defaultSpaceUnit,defaultSpaceScaling,spacingScaleVariables,validateSpacingRoles,spacingRoleVariables,spacingValueCSS,type SpaceStep,type SpaceValue,type SpacingRoles} from './spacing.js';
export {layoutBreakpoints,type Responsive,type LayoutBreakpoint} from './layout-breakpoints.js';
export {spaceMultipliers,type SpaceStep} from './spacing.js';

export type LayoutLength='auto'|'full'|'fit-content'|'reading'|'wide'|`${number}rem`|`${number}px`|`${number}%`|`${number}dvh`;
export type LayoutColumns=1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24;
export const layoutComponentDefaults=Object.freeze({containerMaximum:'wide',sectionPadding:6,gridSpan:24,direction:'row',wrap:'wrap',pageWidth:'wide',pagePlacement:'center'} as const);
export interface LayoutProps {
 padding?:Responsive<SpaceValue>;paddingInline?:Responsive<SpaceValue>;paddingBlock?:Responsive<SpaceValue>;
 paddingInlineStart?:Responsive<SpaceValue>;paddingInlineEnd?:Responsive<SpaceValue>;
 paddingBlockStart?:Responsive<SpaceValue>;paddingBlockEnd?:Responsive<SpaceValue>;
 margin?:Responsive<SpaceValue>;marginInline?:Responsive<SpaceValue>;marginBlock?:Responsive<SpaceValue>;
 marginInlineStart?:Responsive<SpaceValue>;marginInlineEnd?:Responsive<SpaceValue>;
 marginBlockStart?:Responsive<SpaceValue>;marginBlockEnd?:Responsive<SpaceValue>;
 gap?:Responsive<SpaceValue>;columnGap?:Responsive<SpaceValue>;rowGap?:Responsive<SpaceValue>;
 inlineSize?:Responsive<LayoutLength>;minInlineSize?:Responsive<LayoutLength>;maxInlineSize?:Responsive<LayoutLength>;
 blockSize?:Responsive<LayoutLength>;minBlockSize?:Responsive<LayoutLength>;maxBlockSize?:Responsive<LayoutLength>;
 display?:Responsive<'block'|'inline-block'|'flex'|'grid'|'none'>;
 position?:Responsive<'static'|'relative'|'sticky'>;
 insetInlineStart?:Responsive<SpaceValue>;insetInlineEnd?:Responsive<SpaceValue>;
 insetBlockStart?:Responsive<SpaceValue>;insetBlockEnd?:Responsive<SpaceValue>;
 direction?:Responsive<'row'|'column'>;wrap?:Responsive<'wrap'|'nowrap'>;
 align?:Responsive<'start'|'center'|'end'|'stretch'|'baseline'>;
 justify?:Responsive<'start'|'center'|'end'|'between'|'around'|'evenly'>;
 grow?:Responsive<0|1>;shrink?:Responsive<0|1>;basis?:Responsive<LayoutLength>;
 columns?:Responsive<LayoutColumns>;span?:Responsive<LayoutColumns>;
}
export interface LayoutPrimitivesPolicy {readonly schema:'kanbien.layout-primitives/v1';readonly spaceUnit:number;readonly scaling:number;readonly roles?:SpacingRoles}
export const defaultLayoutPrimitivesPolicy:LayoutPrimitivesPolicy=Object.freeze({schema:'kanbien.layout-primitives/v1',spaceUnit:defaultSpaceUnit,scaling:defaultSpaceScaling});
const fail=():never=>{throw new LayoutInputError('layout.primitives');};
function record(raw:unknown):Record<string,unknown>{
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return fail();
 return raw as Record<string,unknown>;
}
export function validateLayoutPrimitives(raw:unknown):LayoutPrimitivesPolicy{
 const p=record(raw);
 if(Object.keys(p).some(key=>!['schema','spaceUnit','scaling','roles'].includes(key))||p.schema!=='kanbien.layout-primitives/v1'||typeof p.spaceUnit!=='number'||!Number.isFinite(p.spaceUnit)||p.spaceUnit<.125||p.spaceUnit>.5||typeof p.scaling!=='number'||!Number.isFinite(p.scaling)||p.scaling<.85||p.scaling>1.25)return fail();
 return Object.freeze({schema:p.schema,spaceUnit:p.spaceUnit,scaling:p.scaling,...(Object.hasOwn(p,'roles')?{roles:validateSpacingRoles(p.roles)}:{})});
}
export function layoutPrimitivesVariables(raw:unknown):Readonly<Record<string,string>>{
 const p=validateLayoutPrimitives(raw);
 return Object.freeze({...spacingScaleVariables(p.spaceUnit,p.scaling),...spacingRoleVariables(p.roles)});
}
const spacing=['padding','paddingInline','paddingBlock','paddingInlineStart','paddingInlineEnd','paddingBlockStart','paddingBlockEnd','margin','marginInline','marginBlock','marginInlineStart','marginInlineEnd','marginBlockStart','marginBlockEnd','gap','columnGap','rowGap','insetInlineStart','insetInlineEnd','insetBlockStart','insetBlockEnd'] as const;
const sizing=['inlineSize','minInlineSize','maxInlineSize','blockSize','minBlockSize','maxBlockSize','basis'] as const;
const enums={
 display:['block','inline-block','flex','grid','none'],position:['static','relative','sticky'],
 direction:['row','column'],wrap:['wrap','nowrap'],align:['start','center','end','stretch','baseline'],
 justify:['start','center','end','between','around','evenly'],grow:[0,1],shrink:[0,1],
} as const;
export const layoutPropNames=Object.freeze([...spacing,...sizing,...Object.keys(enums),'columns','span']) as readonly (keyof LayoutProps)[];
const kebab=(s:string)=>s.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
export const layoutCSSProperty=(name:keyof LayoutProps)=>({direction:'flex-direction',wrap:'flex-wrap',align:'align-items',justify:'justify-content',grow:'flex-grow',shrink:'flex-shrink',basis:'flex-basis',columns:'grid-template-columns',span:'grid-column'} as Partial<Record<keyof LayoutProps,string>>)[name]??kebab(name);
const length=(raw:unknown):string=>{
 if(raw==='full')return '100%';
 if(raw==='reading'||raw==='wide')return 'var(--ds-layout-container-'+raw+'-max)';
 if(raw==='auto'||raw==='fit-content')return raw;
 if(typeof raw!=='string'||raw.length>24)return fail();
 const m=/^(0|[1-9]\d*)(\.\d+)?(px|rem|%|dvh)$/.exec(raw);if(!m)return fail();
 const n=parseFloat(raw),max=m[3]==='px'?4096:m[3]==='rem'?256:100;
 if(n>max)return fail();return raw;
};
function value(name:keyof LayoutProps,raw:unknown):string{
 if((spacing as readonly string[]).includes(name)){
  return spacingValueCSS(raw as SpaceValue);
 }
 if((sizing as readonly string[]).includes(name))return length(raw);
 if(name==='columns'||name==='span'){
  if(typeof raw!=='number'||!Number.isInteger(raw)||raw<1||raw>24)return fail();
  return name==='columns'?'repeat('+raw+', minmax(0, 1fr))':'span '+raw;
 }
 const options=enums[name as keyof typeof enums] as readonly unknown[];
 if(!options?.includes(raw))return fail();
 return name==='justify'?({between:'space-between',around:'space-around',evenly:'space-evenly'}[raw as 'between']??String(raw)):String(raw);
}
/** Closed responsive variables, complete fallback chains generated from the same prop/breakpoint maps. */
export function layoutPropVariables(raw:unknown):Readonly<Record<string,string>>{
 const p=record(raw),variables:Record<string,string>={};
 for(const key of Object.keys(p)){
  if(!layoutPropNames.includes(key as keyof LayoutProps))return fail();
  const name=key as keyof LayoutProps,v=p[key],values=typeof v==='object'?record(v):{initial:v};
  if(!Object.hasOwn(values,'initial')||Object.keys(values).some(k=>!Object.hasOwn(layoutBreakpoints,k)))return fail();
  for(const [point,item]of Object.entries(values))variables['--ds-l-'+kebab(name)+'-'+point]=value(name,item);
 }
 return Object.freeze(variables);
}
export function splitLayoutProps<T extends Record<string,unknown>>(props:T){
 const layout:Record<string,unknown>={},dom:Record<string,unknown>={};
 for(const [key,v]of Object.entries(props))(layoutPropNames.includes(key as keyof LayoutProps)?layout:dom)[key]=v;
 if(Object.hasOwn(dom,'style'))return fail();
 return {dom,variables:layoutPropVariables(layout),names:Object.keys(layout).join(' ')};
}
export const layoutPrimitivesFieldGuide={
 policy:'spaceUnit:0.125..0.5 rem; scaling:0.85..1.25; ten spacing steps. Optional roles map surfaceInset/contentGap/sectionGap/captionGap/controlGap to scalar or responsive steps. Does not scale fonts, browser zoom or hit targets.',
 responsive:'Scalar or object with required initial value and xs/sm/md/lg/xl/xxl min-width overrides. Viewport queries; Grid compositions and shells retain their containing-region queries.',
 sizes:'auto/full/fit-content/reading/wide or finite nonnegative px<=4096, rem<=256, %/dvh<=100; no arbitrary CSS expressions.',
 safety:'No raw styles, CSS functions, visual order reversal or unknown props in the closed layout map. Content must remain reachable; fixed heights belong to explicit specimens.',
} as const;
