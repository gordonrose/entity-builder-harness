import {validationIssue,type ValidationIssue} from '@kanbien/core/validation';
import {LayoutInputError} from '../errors';
import {spacingRoles,type SpaceValue} from '../spacing';
import {spacingValueCSS} from '../../design/spacing';
import {controlSizingVariables,resolveControlSizing,type ResolvedControlSizing} from '../control-sizing';
import {actionFocusGeometry} from '../../design/action-policy';

export const allocationSlices=24;
export const allocationAxes=Object.freeze(['inline','block'] as const);
export const allocationUnits=Object.freeze(['control','action-small','action-medium','action-large',...spacingRoles] as const);
export interface AllocationSlotPolicy{
 readonly id:string;readonly kind:'empty'|'content';readonly preferred:number;readonly minimum:number;
 readonly priority:number;readonly compactAt?:number;readonly control?:'square'|'fill';
}
export interface AllocationSizing{
 readonly unit:typeof allocationUnits[number];readonly gap:SpaceValue;
}
export interface SpaceAllocationPolicy extends AllocationSizing{
 readonly schema:'kanbien.space-allocation/v1';readonly axis:typeof allocationAxes[number];
 readonly slots:readonly AllocationSlotPolicy[];
}
export class SpaceAllocationError extends LayoutInputError{
 readonly issues:readonly ValidationIssue[];
 constructor(reason:'policy'|'slot'|'budget'|'measurement'){
  super('layout.primitives');
  const messages={policy:'Choose declared allocation settings and shared sizing sources.',slot:'Allocation slots require unique IDs and ordered slice limits; empty slots may disappear.',budget:'Preferred allocations must total 24 slices.',measurement:'Allocation measurements must be finite, nonnegative and include a positive slice size.'};
  this.issues=Object.freeze([validationIssue({path:['allocation'],code:'design.allocation.'+reason,messageKey:'design.allocation.'+reason,defaultMessage:messages[reason]})]);
 }
}
function record(raw:unknown,required:readonly string[],optional:readonly string[]=[],reason:'policy'|'slot'='policy'):Record<string,unknown>{
 if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))throw new SpaceAllocationError(reason);
 const value=raw as Record<string,unknown>;
 if(required.some(key=>!Object.hasOwn(value,key))||Object.keys(value).some(key=>!required.includes(key)&&!optional.includes(key)))throw new SpaceAllocationError(reason);
 return value;
}
const count=(value:unknown,minimum:number):value is number=>typeof value==='number'&&Number.isInteger(value)&&value>=minimum&&value<=allocationSlices;
export function validateAllocationSizing(raw:unknown):AllocationSizing{
 const value=record(raw,['unit','gap']);
 if(!allocationUnits.includes(value.unit as AllocationSizing['unit']))throw new SpaceAllocationError('policy');
 try{spacingValueCSS(value.gap as SpaceValue);}catch{throw new SpaceAllocationError('policy');}
 return Object.freeze({unit:value.unit as AllocationSizing['unit'],gap:value.gap as SpaceValue});
}
export function validateSpaceAllocation(raw:unknown):SpaceAllocationPolicy{
 const value=record(raw,['schema','axis','unit','gap','slots']);
 if(value.schema!=='kanbien.space-allocation/v1'||!allocationAxes.includes(value.axis as SpaceAllocationPolicy['axis']))throw new SpaceAllocationError('policy');
 validateAllocationSizing({unit:value.unit,gap:value.gap});
 if(!Array.isArray(value.slots)||!value.slots.length||value.slots.length>allocationSlices)throw new SpaceAllocationError('slot');
 const ids=new Set<string>();
 const slots=value.slots.map(rawSlot=>{
  const slot=record(rawSlot,['id','kind','preferred','minimum','priority'],['compactAt','control'],'slot');
  if(typeof slot.id!=='string'||!/^[a-z][a-z0-9-]*$/.test(slot.id)||ids.has(slot.id)||!['empty','content'].includes(slot.kind as string)||!count(slot.preferred,1)||!count(slot.minimum,slot.kind==='empty'?0:1)||slot.minimum>slot.preferred||!count(slot.priority,0))throw new SpaceAllocationError('slot');
  if(slot.kind==='empty'&&(slot.minimum!==0||Object.hasOwn(slot,'compactAt')||Object.hasOwn(slot,'control'))||Object.hasOwn(slot,'compactAt')&&(!count(slot.compactAt,slot.minimum)||slot.compactAt>slot.preferred)||Object.hasOwn(slot,'control')&&!['square','fill'].includes(slot.control as string)||slot.control==='square'&&(slot.preferred!==1||slot.minimum!==1))throw new SpaceAllocationError('slot');
  ids.add(slot.id);
  return Object.freeze({...slot}) as unknown as AllocationSlotPolicy;
 });
 if(slots.reduce((sum,slot)=>sum+slot.preferred,0)!==allocationSlices)throw new SpaceAllocationError('budget');
 return Object.freeze({schema:value.schema,axis:value.axis,unit:value.unit,gap:value.gap,slots:Object.freeze(slots)}) as SpaceAllocationPolicy;
}

/** Shared construction values, not renderer-local presentation defaults. */
export function spaceAllocationVariables(raw:SpaceAllocationPolicy,unit?:number,sizing?:ResolvedControlSizing){
 const policy=validateSpaceAllocation(raw);
 if(unit!==undefined&&(!Number.isFinite(unit)||unit<=0))throw new SpaceAllocationError('measurement');
 const source=policy.unit==='control'?'var(--ds-control-height)':policy.unit.startsWith('action-')?'var(--ds-action-height-'+policy.unit.slice('action-'.length)+')':spacingValueCSS(policy.unit as SpaceValue);
 // Reserve all interaction states before input. Movement is physical translateY;
 // the focus edge is shared with native actions, not another nav spacing setting.
 const focus=actionFocusGeometry.width+actionFocusGeometry.offset;
 const hover='var(--ds-action-hover-offset,0px)',pressed='var(--ds-action-pressed-offset,0px)';
 const variables=Object.freeze({
  ...(policy.unit==='control'?controlSizingVariables(sizing??resolveControlSizing()):{}),
  '--ds-allocation-source-unit':source,'--ds-allocation-unit':unit===undefined?source:unit+'px','--ds-allocation-gap':spacingValueCSS(policy.gap),
  '--ds-allocation-control-size':policy.unit==='control'?source:unit===undefined?source:unit+'px',
  '--ds-allocation-display':'flex','--ds-allocation-direction':policy.axis==='inline'?'row':'column','--ds-allocation-wrap':'nowrap','--ds-allocation-align':'center','--ds-allocation-justify':'safe flex-end',
  '--ds-allocation-padding-inline':focus+'px',
  '--ds-allocation-padding-block-start':`calc(${focus}px + max(0px, calc(0px - ${hover}), calc(0px - ${pressed})))`,
  '--ds-allocation-padding-block-end':`calc(max(${focus}px, var(--ds-action-hover-hard-shadow-depth,0px), var(--ds-action-pressed-hard-shadow-depth,0px)) + max(0px, ${hover}, ${pressed}))`,
  '--ds-allocation-position':'relative','--ds-allocation-minimum':'0px','--ds-allocation-full':'100%','--ds-allocation-box-sizing':'border-box','--ds-allocation-item-flex':'0 0 auto',
  '--ds-allocation-overflow':'auto','--ds-allocation-overscroll':'contain','--ds-allocation-content-margin':'0px','--ds-allocation-control-whitespace':'nowrap',
  '--ds-allocation-probe-position':'absolute','--ds-allocation-probe-size':'0px','--ds-allocation-probe-visibility':'hidden','--ds-allocation-probe-events':'none',
 });
 const result:typeof variables&Readonly<Record<string,string>>=variables;
 return result;
}
