import {shadowPresets} from '../foundations/index';
export {shadowPresets} from '../foundations/index';
import {adjustColourTone} from './colour/tones.js';
import {colourRoles, type ColourRole} from './01.tokens/colour-roles.js';
import {LayoutInputError} from './validation.js';

export type ShadowPreset=typeof shadowPresets[number];
export interface ShadowPolicy {
  readonly schema:'kanbien.shadows/v1';
  /** Horizontal offset per vertical unit: one light direction for all elevations. */
  readonly direction:number;
  readonly softness:number;
  readonly strength:number;
  readonly colour:ColourRole;
  readonly colourSteps?:number;
  readonly colourMode?:'role'|'surface-blend';
  /** Fraction contributed by the object, remainder by the receiving surface. */
  readonly objectMix?:number;
  /** Fraction of black mixed into the colour, independent of opacity. */
  readonly darkness?:number;
}
export const defaultShadowPolicy:ShadowPolicy=Object.freeze({schema:'kanbien.shadows/v1',direction:.5,softness:1,strength:1,colour:'surface.section',colourMode:'surface-blend',objectMix:.5,darkness:.65});
export function validateShadows(raw:unknown):ShadowPolicy {
  const fail=():never=>{throw new LayoutInputError('shadows.policy');};
  if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return fail();
  const p=raw as Record<string,unknown>;
  const keys=['schema','direction','softness','strength','colour'];
  const optional=['colourMode','objectMix','darkness','colourSteps'];
  if(Object.keys(p).some(k=>!keys.includes(k)&&!optional.includes(k))||keys.some(k=>!Object.hasOwn(p,k))||p.schema!=='kanbien.shadows/v1'||!colourRoles.includes(p.colour as ColourRole))return fail();
  const bounded=(value:unknown,min:number,max:number)=>{if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max)return fail();return value;};
  if(Object.hasOwn(p,'colourMode')&&!['role','surface-blend'].includes(p.colourMode as string))return fail();
  if(Object.hasOwn(p,'colourSteps')&&(!Number.isInteger(p.colourSteps)||bounded(p.colourSteps,-25,25)!==p.colourSteps))return fail();
  return Object.freeze({schema:'kanbien.shadows/v1',direction:bounded(p.direction,-1,1),softness:bounded(p.softness,.5,2),strength:bounded(p.strength,0,2),colour:p.colour as ColourRole,...(Object.hasOwn(p,'colourSteps')?{colourSteps:p.colourSteps as number}:{}),
    ...(Object.hasOwn(p,'colourMode')?{colourMode:p.colourMode as 'role'|'surface-blend'}:{}),
    ...(Object.hasOwn(p,'objectMix')?{objectMix:bounded(p.objectMix,0,1)}:{}),
    ...(Object.hasOwn(p,'darkness')?{darkness:bounded(p.darkness,0,1)}:{})});
}
const profiles:Readonly<Record<ShadowPreset,readonly (readonly [number,number,number])[]>>={
  none:[],contact:[[1,2,18],[2,4,8]],raised:[[1,3,15],[4,10,12],[8,20,7]],
  floating:[[2,5,12],[8,20,10],[16,36,7]],overlay:[[3,8,10],[14,32,9],[28,56,7]],inset:[[1,2,18],[3,6,8]],
};
/** Geometry is inherited safely; tint must be resolved on the actual caster. */
export function shadowGeometryVariables(preset:ShadowPreset,prefix:string):Record<string,string>{
  const vars:Record<string,string>={[`${prefix}-inset`]:preset==='inset'?'inset':'initial'};
  for(let i=0;i<3;i++){
    const [y,blur,alpha]=profiles[preset][i]??[0,0,0];
    vars[`${prefix}-${i+1}-y`]=`${y}px`;
    vars[`${prefix}-${i+1}-blur`]=`${blur}px`;
    vars[`${prefix}-${i+1}-alpha`]=`${alpha}%`;
  }
  return vars;
}
/** Emit inherited configuration, not colours prematurely computed on an ancestor. */
export function shadowVariables(raw:unknown=defaultShadowPolicy,colours?:Readonly<Record<ColourRole,string>>):Readonly<Record<`--ds-shadow-${string}`,string>> {
  const p=validateShadows(raw);
  return Object.freeze({
    '--ds-shadow-direction':String(p.direction),'--ds-shadow-softness':String(p.softness),
    '--ds-shadow-strength':String(p.strength),
    '--ds-shadow-role-colour':p.colourSteps&&colours?adjustColourTone(colours[p.colour],p.colourSteps).hex:`var(--ds-colour-${p.colour.replaceAll('.','-')},Canvas)`,
    '--ds-shadow-role-weight':p.colourMode==='surface-blend'?'0%':'100%',
    '--ds-shadow-object-weight':`${(p.objectMix??.5)*100}%`,
    '--ds-shadow-colour-weight':`${(1-(p.darkness??.62))*100}%`,
    ...Object.assign({},...shadowPresets.map(preset=>shadowGeometryVariables(preset,`--ds-shadow-geometry-${preset}`))),
  });
}
export function shadowClass(preset:ShadowPreset):string {
  if(!shadowPresets.includes(preset))throw new LayoutInputError('shadows.policy');
  return `ds-shadow--${preset}`;
}
export function compileShadows(raw:unknown=defaultShadowPolicy):string {
  return Object.entries(shadowVariables(raw)).map(([k,v])=>`${k}:${v};`).join('');
}
