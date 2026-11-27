import {allocationSlices,SpaceAllocationError,validateSpaceAllocation,type SpaceAllocationPolicy,type AllocationSlotPolicy} from './policy';
export function initialAllocationSlot(slot:AllocationSlotPolicy):AllocationSlotState{return Object.freeze({id:slot.id,span:slot.preferred,mode:'full',size:0});}

export interface AllocationSlotState{readonly id:string;readonly span:number;readonly mode:'full'|'compact';readonly size:number}
export interface SpaceAllocationResult{
 readonly phase:'preferred'|'empty'|'content'|'overflow';readonly columns:number;readonly unit:number;
 readonly slots:readonly AllocationSlotState[];
}
export interface AllocationMeasurements{readonly available:number;readonly unit:number;readonly gap:number}
/** Pure, axis-independent calculation. Never observes text or invents application content. */
export function resolveSpaceAllocation(raw:SpaceAllocationPolicy,measurement:AllocationMeasurements):SpaceAllocationResult{
 const policy=validateSpaceAllocation(raw),{available,unit,gap}=measurement;
 if(![available,unit,gap].every(value=>typeof value==='number'&&Number.isFinite(value))||available<0||unit<=0||gap<0)throw new SpaceAllocationError('measurement');
 const spans=policy.slots.map(slot=>slot.preferred);
 const used=()=>spans.reduce((sum,span)=>sum+span*unit,0)+Math.max(0,spans.filter(span=>span>0).length-1)*gap;
 const ordered=(kind:'empty'|'content')=>policy.slots.map((slot,index)=>({slot,index})).filter(entry=>entry.slot.kind===kind).sort((a,b)=>a.slot.priority-b.slot.priority||a.index-b.index);
 let phase:SpaceAllocationResult['phase']='preferred';
 for(const kind of ['empty','content'] as const){
  for(const {slot,index} of ordered(kind))while(used()>available&&spans[index]!>slot.minimum){spans[index]=spans[index]!-1;phase=kind;}
 }
 const overflow=used()>available;
 if(overflow)phase='overflow';
 // Surplus belongs to surviving empty space, never to the occupied controls.
 const surplus=overflow?0:Math.max(0,available-used()),spare=policy.slots.findIndex((slot,index)=>slot.kind==='empty'&&spans[index]!>0);
 return Object.freeze({phase,columns:spans.reduce((sum,span)=>sum+span,0),unit,slots:Object.freeze(policy.slots.map((slot,index)=>Object.freeze({id:slot.id,span:spans[index]!,mode:slot.compactAt!==undefined&&spans[index]!<=slot.compactAt?'compact':'full',size:spans[index]!*unit+(index===spare?surplus:0)})))});
}
export function allocationSlotVariables(span:number,size?:number){
 if(!Number.isInteger(span)||span<0||span>allocationSlices||size!==undefined&&(!Number.isFinite(size)||size<0))throw new SpaceAllocationError('measurement');
 return Object.freeze({'--ds-allocation-slot-size':size===undefined?`calc(var(--ds-allocation-unit) * ${span})`:size+'px'});
}
