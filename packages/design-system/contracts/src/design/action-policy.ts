import {LayoutInputError} from './validation.js';
import {validateActionColours, type ActionColours} from './action-colours.js';
import {shadowPresets,type ShadowPreset} from './shadows.js';

/** Mandatory action focus presentation; layouts reserve the same outer edge. */
export const actionFocusGeometry=Object.freeze({width:3,offset:3,style:'solid'} as const);
export const actionFocusVariables=Object.freeze({
  '--ds-action-focus-width':actionFocusGeometry.width+'px',
  '--ds-action-focus-offset':actionFocusGeometry.offset+'px',
  '--ds-action-focus-style':actionFocusGeometry.style,
});

export const actionDensities = ['comfortable', 'compact'] as const;
export const actionVariants=Object.freeze(['primary','secondary','quiet'] as const);
export type ActionDensity = typeof actionDensities[number];
export const actionHoverTypes = ['standard', 'underline', 'outline', 'lift', 'none'] as const;
export type ActionHover = typeof actionHoverTypes[number];
export const actionUnavailableTypes = ['muted', 'outline', 'preserve'] as const;
export type ActionUnavailable = typeof actionUnavailableTypes[number];
export const actionProcessingTypes = ['spinner', 'dots', 'bar', 'double-ring', 'orbit', 'bounce', 'equalizer'] as const;
export type ActionProcessing = typeof actionProcessingTypes[number];
export const actionPressedTypes = ['inset', 'depress', 'colour', 'none'] as const;
export type ActionPressed = typeof actionPressedTypes[number];
export interface ActionInteraction {
  readonly colour: boolean;
  /** Stroke widths and shadow/movement offsets in CSS pixels; zero disables. */
  readonly underline: number;
  readonly outline: number;
  readonly shadow: number;
  readonly movement: number;
}
export interface ActionUnavailableDetails {readonly border:'dashed'|'dotted'|'solid'; readonly width:number}
export interface ActionProcessingDetails {readonly size:number; readonly duration:number; readonly animated:boolean; readonly outline:number}
export interface ActionPolicy {
  readonly schema: 'kanbien.actions/v1';
  readonly radius: string;
  readonly borderWidth: string;
  readonly density: ActionDensity;
  /** Optional normal-state inset stroke, in CSS pixels; defaults to text colour. */
  readonly restInset?: number;
  readonly hover?: ActionHover;
  readonly unavailable?: ActionUnavailable;
  readonly processing?: ActionProcessing;
  readonly pressed?: ActionPressed;
  readonly hoverEffects?: ActionInteraction;
  readonly pressedEffects?: ActionInteraction;
  readonly unavailableDetails?: ActionUnavailableDetails;
  readonly processingDetails?: ActionProcessingDetails;
  readonly colours?: ActionColours;
  readonly shadows?:Readonly<Partial<Record<'rest'|'hover'|'pressed',ShadowPreset>>>;
}
export const defaultActionPolicy: ActionPolicy = Object.freeze({
  schema: 'kanbien.actions/v1', radius: '0.5rem', borderWidth: '0.125rem', density: 'comfortable', hover:'standard',
  unavailable:'muted', processing:'spinner', pressed:'inset',
});
/** Literal dimensions only; no expressions, aliases or partial policies in v1. */
export function validateActions(raw: unknown): ActionPolicy & {hover:ActionHover;unavailable:ActionUnavailable;processing:ActionProcessing;pressed:ActionPressed} {
  const fail = (): never => { throw new LayoutInputError('actions.policy'); };
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(raw))) return fail();
  const p = raw as Record<string, unknown>;
  const keys = ['schema', 'radius', 'borderWidth', 'density'];
  if (keys.some(k => !Object.hasOwn(p,k)) || Object.keys(p).some(k => ![...keys,'restInset','hover','unavailable','processing','pressed','hoverEffects','pressedEffects','unavailableDetails','processingDetails','colours','shadows'].includes(k)) ||
      p.schema !== 'kanbien.actions/v1' || !actionDensities.includes(p.density as ActionDensity)) return fail();
  if (Object.hasOwn(p,'hover') && !actionHoverTypes.includes(p.hover as ActionHover)) return fail();
  if (Object.hasOwn(p,'unavailable') && !actionUnavailableTypes.includes(p.unavailable as ActionUnavailable)) return fail();
  if (Object.hasOwn(p,'processing') && !actionProcessingTypes.includes(p.processing as ActionProcessing)) return fail();
  if (Object.hasOwn(p,'pressed') && !actionPressedTypes.includes(p.pressed as ActionPressed)) return fail();
  let shadows:ActionPolicy['shadows'];
  if(Object.hasOwn(p,'shadows')){
    const s=p.shadows;
    if(!s||typeof s!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(s)))return fail();
    if(Object.entries(s).some(([k,v])=>!['rest','hover','pressed'].includes(k)||!shadowPresets.includes(v)))return fail();
    shadows=Object.freeze({...s});
  }
  const record = (value:unknown, fields:string[]) => {
    if (!value || typeof value!=='object' || ![Object.prototype,null].includes(Object.getPrototypeOf(value))) return fail();
    const r=value as Record<string,unknown>;
    if (Object.keys(r).length!==fields.length || fields.some(k=>!Object.hasOwn(r,k))) return fail();
    return r;
  };
  const number = (value:unknown,min:number,max:number) => {
    if (typeof value!=='number' || !Number.isFinite(value) || value<min || value>max) return fail();
    return value;
  };
  const boolean = (value:unknown) => {if(typeof value!=='boolean') return fail(); return value;};
  const interaction = (value:unknown):ActionInteraction => {
    const r=record(value,['colour','underline','outline','shadow','movement']);
    return Object.freeze({colour:boolean(r.colour),underline:number(r.underline,0,4),outline:number(r.outline,0,4),shadow:number(r.shadow,0,8),movement:number(r.movement,-4,4)});
  };
  const unavailable = (value:unknown):ActionUnavailableDetails => {
    const r=record(value,['border','width']);
    if(!['dashed','dotted','solid'].includes(r.border as string)) return fail();
    return Object.freeze({border:r.border as ActionUnavailableDetails['border'],width:number(r.width,1,4)});
  };
  const processing = (value:unknown):ActionProcessingDetails => {
    const r=record(value,['size','duration','animated','outline']);
    return Object.freeze({size:number(r.size,.75,1.5),duration:number(r.duration,.6,3),animated:boolean(r.animated),outline:number(r.outline,0,4)});
  };
  const rem = (v: unknown, min: number, max: number): string => {
    if (typeof v !== 'string' || v.length > 20 || !/^(0|[1-9]\d*)(\.\d+)?rem$/.test(v) ||
        parseFloat(v) < min || parseFloat(v) > max) return fail();
    return v;
  };
  return Object.freeze({schema: 'kanbien.actions/v1', radius: rem(p.radius, 0, 2),
    borderWidth: rem(p.borderWidth, 0.0625, 0.1875), density: p.density as ActionDensity,
    hover: (p.hover ?? 'standard') as ActionHover,
    unavailable: (p.unavailable ?? 'muted') as ActionUnavailable,
    processing: (p.processing ?? 'spinner') as ActionProcessing,
    pressed: (p.pressed ?? 'inset') as ActionPressed,
    ...(Object.hasOwn(p,'restInset')?{restInset:number(p.restInset,0,4)}:{}),
    ...(Object.hasOwn(p,'hoverEffects')?{hoverEffects:interaction(p.hoverEffects)}:{}),
    ...(Object.hasOwn(p,'pressedEffects')?{pressedEffects:interaction(p.pressedEffects)}:{}),
    ...(Object.hasOwn(p,'unavailableDetails')?{unavailableDetails:unavailable(p.unavailableDetails)}:{}),
    ...(Object.hasOwn(p,'processingDetails')?{processingDetails:processing(p.processingDetails)}:{}),
    ...(Object.hasOwn(p,'colours')?{colours:validateActionColours(p.colours)}:{}),
    ...(shadows?{shadows}:{})});
}

/** Resolve a preset to independent effects for editing; explicit effects replace it. */
export function resolveActionInteraction(raw:unknown,state:'hover'|'pressed'):ActionInteraction {
  const p=validateActions(raw);
  if(state!=='hover' && state!=='pressed') throw new LayoutInputError('actions.policy');
  if(state==='hover') return p.hoverEffects ?? Object.freeze({colour:p.hover==='standard',underline:['standard','underline'].includes(p.hover)?1:0,outline:p.hover==='outline'?1:0,shadow:p.hover==='lift'?3:0,movement:p.hover==='lift'?-2:0});
  if(p.pressedEffects) return p.pressedEffects;
  if(p.pressed==='none') return resolveActionInteraction(p,'hover');
  return Object.freeze({colour:true,underline:resolveActionInteraction(p,'hover').underline,outline:['inset','depress'].includes(p.pressed)?2:0,shadow:0,movement:p.pressed==='depress'?2:0});
}
