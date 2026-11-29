import {colourRoles,type ColourRole} from './colour-roles';
import {shadowPresets,colourToneStepRange} from './geometry';
import type {SpaceValue} from './spacing';
import {presentationRecord,presentationChoice,presentationNumber,presentationSpace} from './presentation-input';
import {spacingValueCSS} from '../design/spacing';

export const surfaceBorderEdges=Object.freeze(['none','top','bottom','both','all'] as const);
export const surfaceCornerSources=Object.freeze(['shared','square'] as const);
export const surfaceWidthSources=Object.freeze(['full','reading','wide'] as const);
export const surfaceWidthReferences=Object.freeze(['container','viewport'] as const);
export const defaultSurfaceWidthReference=surfaceWidthReferences[0];
export const surfaceTransparencyRange=Object.freeze({minimum:0,maximum:100,step:1});
export interface SurfaceAppearance{
 readonly colour:ColourRole;readonly toneSteps:number;readonly transparency:number;
 readonly outerInline:SpaceValue;readonly outerBlock:SpaceValue;readonly maxWidth:typeof surfaceWidthSources[number];
 readonly widthReference?:typeof surfaceWidthReferences[number];
 readonly paddingInline:SpaceValue;readonly paddingBlock:SpaceValue;
 readonly radius:typeof surfaceCornerSources[number];readonly border:typeof surfaceBorderEdges[number];readonly shadow:typeof shadowPresets[number];
}
const requiredAppearanceKeys=Object.freeze(['colour','toneSteps','transparency','outerInline','outerBlock','maxWidth','paddingInline','paddingBlock','radius','border','shadow'] as const);
export const surfaceAppearanceKeys=Object.freeze([...requiredAppearanceKeys,'widthReference'] as const);
/** Surface styling only; placement, width and scrolling remain separate owners. */
export const surfaceStyleKeys=Object.freeze(['colour','toneSteps','transparency','paddingInline','paddingBlock','radius','border','shadow'] as const);
export type SurfaceStyle=Pick<SurfaceAppearance,typeof surfaceStyleKeys[number]>;
export type SurfaceStyleOverrides=Readonly<Partial<SurfaceStyle>>;
type AppearanceReaders={readonly [K in keyof Required<SurfaceAppearance>]:(raw:unknown,path:readonly string[])=>NonNullable<SurfaceAppearance[K]>};
const appearanceReaders:AppearanceReaders={
 colour:(raw,path)=>presentationChoice(raw,colourRoles,path),
 toneSteps:(raw,path)=>presentationNumber(raw,colourToneStepRange.minimum,colourToneStepRange.maximum,path,true),
 transparency:(raw,path)=>presentationNumber(raw,surfaceTransparencyRange.minimum,surfaceTransparencyRange.maximum,path,true),
 outerInline:presentationSpace,outerBlock:presentationSpace,
 maxWidth:(raw,path)=>presentationChoice(raw,surfaceWidthSources,path),
 widthReference:(raw,path)=>presentationChoice(raw,surfaceWidthReferences,path),
 paddingInline:presentationSpace,paddingBlock:presentationSpace,
 radius:(raw,path)=>presentationChoice(raw,surfaceCornerSources,path),
 border:(raw,path)=>presentationChoice(raw,surfaceBorderEdges,path),
 shadow:(raw,path)=>presentationChoice(raw,shadowPresets,path),
};
function readAppearanceFields(value:Record<string,unknown>,keys:readonly (keyof SurfaceAppearance)[],path:readonly string[]):Readonly<Partial<SurfaceAppearance>>{
 return Object.freeze(Object.fromEntries(keys.filter(key=>Object.hasOwn(value,key)).map(key=>[key,appearanceReaders[key](value[key],[...path,key])])));
}
export function validateSurfaceAppearance(raw:unknown,path:readonly string[]=[]):SurfaceAppearance{
 // Retain the existing normalized field order, including widthReference before padding.
 return readAppearanceFields(presentationRecord(raw,requiredAppearanceKeys,['widthReference'],path),Object.keys(appearanceReaders) as (keyof SurfaceAppearance)[],path) as SurfaceAppearance;
}
/** Only absent properties inherit. Present null/undefined values are rejected. */
export function validateSurfaceStyleOverrides(raw:unknown,path:readonly string[]=[]):SurfaceStyleOverrides{
 return readAppearanceFields(presentationRecord(raw,[],surfaceStyleKeys,path),surfaceStyleKeys,path);
}
export function surfaceStyleFromAppearance(p:SurfaceAppearance):SurfaceStyle{return validateSurfaceStyleOverrides(Object.fromEntries(surfaceStyleKeys.map(key=>[key,p[key]]))) as SurfaceStyle;}
export function resolveSurfaceStyle(inherited:SurfaceStyle,overrides:SurfaceStyleOverrides={},path:readonly string[]=[]):SurfaceStyle{
 const base=readAppearanceFields(presentationRecord(inherited,surfaceStyleKeys,[],path),surfaceStyleKeys,path) as SurfaceStyle;
 return Object.freeze({...base,...validateSurfaceStyleOverrides(overrides,path)});
}
/** Store only changed token references, never snapshots of inherited values. */
export function surfaceStyleDifference(inherited:SurfaceStyle,target:SurfaceStyle):SurfaceStyleOverrides{
 const base=resolveSurfaceStyle(inherited),value=resolveSurfaceStyle(target);
 return validateSurfaceStyleOverrides(Object.fromEntries(surfaceStyleKeys.filter(key=>value[key]!==base[key]).map(key=>[key,value[key]])));
}
/** Shared CSS reference, also measured by bar layout before animating a width. */
export function surfaceMaximumWidthCSS(width:SurfaceAppearance['maxWidth']){return width==='full'?'100%':`var(--ds-layout-container-${width}-max)`;}
/** One paint/edge/padding recipe for menu and component surfaces. */
export function surfaceBorderVariables(border:SurfaceStyle['border']){
 const value=presentationChoice(border,surfaceBorderEdges,['border']),visible=(edge:'top'|'bottom'|'side')=>value==='all'||value===edge||value==='both'&&edge!=='side';
 return {'--ds-surface-border-top-width':visible('top')?'var(--ds-surface-border-width)':'0px','--ds-surface-border-bottom-width':visible('bottom')?'var(--ds-surface-border-width)':'0px','--ds-surface-border-side-width':visible('side')?'var(--ds-surface-border-width)':'0px'};
}
export function surfaceStyleVariables(raw:SurfaceStyle,paint:string){
 const p=resolveSurfaceStyle(raw);
 return {'--ds-surface-paint':`color-mix(in srgb, ${paint} ${100-p.transparency}%, transparent)`,'--ds-surface-effective-radius':p.radius==='square'?'0px':'var(--ds-surface-radius)','--ds-surface-padding-inline':spacingValueCSS(p.paddingInline),'--ds-surface-padding-block':spacingValueCSS(p.paddingBlock),...surfaceBorderVariables(p.border)};
}
/** Closed surface recipes: transparency affects paint only, never children. */
export function surfaceAppearanceVariables(p:SurfaceAppearance,paint:string){
 const style=surfaceStyleVariables(surfaceStyleFromAppearance(p),paint);
 return {'--ds-navigation-paint':style['--ds-surface-paint'],'--ds-navigation-radius':style['--ds-surface-effective-radius'],'--ds-navigation-border-top':style['--ds-surface-border-top-width'],'--ds-navigation-border-bottom':style['--ds-surface-border-bottom-width'],'--ds-navigation-border-side':style['--ds-surface-border-side-width'],'--ds-navigation-box-sizing':'border-box','--ds-navigation-display':'block'};
}
