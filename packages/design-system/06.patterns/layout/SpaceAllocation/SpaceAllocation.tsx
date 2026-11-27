import {useMemo,useRef,type CSSProperties,type ReactNode} from 'react';
import {allocationSlotVariables,spaceAllocationVariables,validateSpaceAllocation,SpaceAllocationError,type AllocationSlotState,type SpaceAllocationPolicy} from '@kanbien/design-system-contracts/foundations';
import {useSpaceAllocation} from './useSpaceAllocation.js';
import {useControlSizing} from '../../../04.providers/ControlSizingScope.js';

export type SpaceAllocationContent=ReactNode|((state:AllocationSlotState)=>ReactNode);
export interface SpaceAllocationProps{readonly label:string;readonly policy:SpaceAllocationPolicy;readonly slots:Readonly<Record<string,SpaceAllocationContent>>}
export function SpaceAllocation({label,policy:raw,slots,...rest}:SpaceAllocationProps){
 const policy=useMemo(()=>validateSpaceAllocation(raw),[raw]),root=useRef<HTMLDivElement>(null),unit=useRef<HTMLSpanElement>(null),gap=useRef<HTMLSpanElement>(null);
 const {result,nodes}=useSpaceAllocation(policy,root,unit,gap);
 const sizing=useControlSizing();
 if(Object.keys(rest).length||typeof label!=='string'||!label.trim()||!slots||Object.keys(slots).some(id=>!policy.slots.some(slot=>slot.kind==='content'&&slot.id===id))||policy.slots.some(slot=>slot.kind==='content'&&!Object.hasOwn(slots,slot.id)))throw new SpaceAllocationError('slot');
 return <div ref={root} className="ds-space-allocation" role="group" aria-label={label} tabIndex={result?.phase==='overflow'?0:undefined} data-allocation-axis={policy.axis} data-allocation-phase={result?.phase??'preferred'} data-allocation-columns={result?.columns} style={spaceAllocationVariables(policy,result?.unit,sizing) as CSSProperties}>
  <span ref={unit} className="ds-space-allocation__probe" data-allocation-probe="unit" aria-hidden="true"/>
  <span ref={gap} className="ds-space-allocation__probe" data-allocation-probe="gap" aria-hidden="true"/>
  {policy.slots.map(slot=>{
   const resolved=result?.slots.find(value=>value.id===slot.id),state:AllocationSlotState=resolved??{id:slot.id,span:slot.preferred,mode:'full',size:0},content=slots[slot.id];
   return <div key={slot.id} ref={node=>{if(node)nodes.current.set(slot.id,node);else nodes.current.delete(slot.id);}} className="ds-space-allocation__slot" data-allocation-slot={slot.id} data-allocation-span={state.span} data-allocation-mode={state.mode} data-allocation-control={slot.control} aria-hidden={slot.kind==='empty'||undefined} hidden={state.span===0} style={allocationSlotVariables(state.span,resolved?.size) as CSSProperties}>
    {slot.kind==='content'?(typeof content==='function'?content(state):content):null}
   </div>;
  })}
 </div>;
}
