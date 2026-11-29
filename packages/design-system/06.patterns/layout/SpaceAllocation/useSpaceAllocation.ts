import {useLayoutEffect,useRef,useState,type RefObject} from 'react';
import {resolveSpaceAllocation,type SpaceAllocationPolicy,type SpaceAllocationResult} from '@kanbien/design-system-contracts/foundations';

/** Explicit allocation/probes/slots only; nothing is written to ancestors. */
export function useSpaceAllocation(policy:SpaceAllocationPolicy,root:RefObject<HTMLDivElement|null>,unitProbe:RefObject<HTMLSpanElement|null>,gapProbe:RefObject<HTMLSpanElement|null>){
 const nodes=useRef(new Map<string,HTMLDivElement>()),[result,setResult]=useState<SpaceAllocationResult|null>(null),wake=useRef<()=>void>(()=>{});
 const key=JSON.stringify(policy),latest=useRef(policy);latest.current=policy;
 useLayoutEffect(()=>{
  const node=root.current,unitNode=unitProbe.current,gapNode=gapProbe.current,view=node?.ownerDocument.defaultView;
  if(!node||!unitNode||!gapNode||!view)return;
  let frame:number|undefined,disposed=false;
  const measure=()=>{
   frame=undefined;if(disposed||!node.getClientRects().length)return;
   const current=latest.current,style=view.getComputedStyle(node);
   // client size includes padding. Only the content box belongs to the slices;
   // interaction clearance remains inside this owner's scrollport on both axes.
   const padding=(edge:'start'|'end')=>Number.parseFloat(style.getPropertyValue(`padding-${current.axis}-${edge}`))||0;
   const available=Math.max(0,(current.axis==='inline'?node.clientWidth:node.clientHeight)-padding('start')-padding('end'));
   let unit=unitNode.getBoundingClientRect().width;
   const gap=gapNode.getBoundingClientRect().width;
   if(!(unit>0))return;
   // Honour the actual governed action target and unwrapped label, including
   // selected fonts/padding/borders. This is independent of assigned slot width.
   for(const slot of current.slots){
    if(!slot.control)continue;
    const control=nodes.current.get(slot.id)?.firstElementChild;
    if(!(control instanceof view.HTMLElement)||!control.classList.contains('ds-action'))continue;
    const style=view.getComputedStyle(control),label=control.querySelector<HTMLElement>('.ds-action-label');
    const number=(property:string)=>Number.parseFloat(style.getPropertyValue(property))||0;
    let inlineMinimum=number('min-inline-size');
    if(label){
     const icons=Array.from(control.children).filter(child=>child!==label&&child.getClientRects().length>0);
     inlineMinimum=Math.max(inlineMinimum,label.scrollWidth+icons.reduce((sum,icon)=>sum+icon.getBoundingClientRect().width,0)+number('column-gap')*icons.length+number('padding-inline-start')+number('padding-inline-end')+number('border-inline-start-width')+number('border-inline-end-width'));
    }
    unit=Math.max(unit,inlineMinimum/(current.axis==='inline'?slot.minimum:1),number('min-block-size')/(current.axis==='block'?slot.minimum:1));
   }
   const next=resolveSpaceAllocation(current,{available,unit,gap});
   setResult(previous=>JSON.stringify(previous)===JSON.stringify(next)?previous:next);
  };
  const schedule=()=>{if(!disposed&&frame===undefined)frame=view.requestAnimationFrame(measure);};wake.current=schedule;
  const resize=new view.ResizeObserver(schedule);for(const element of [node,unitNode,gapNode,...nodes.current.values()])resize.observe(element);
  const changes=new view.MutationObserver(schedule);changes.observe(node,{subtree:true,childList:true,characterData:true});
  node.ownerDocument.fonts?.addEventListener('loadingdone',schedule);view.addEventListener('resize',schedule);
  measure();
  return()=>{disposed=true;wake.current=()=>{};if(frame!==undefined)view.cancelAnimationFrame(frame);resize.disconnect();changes.disconnect();node.ownerDocument.fonts?.removeEventListener('loadingdone',schedule);view.removeEventListener('resize',schedule);};
 },[key,root,unitProbe,gapProbe]);
 // Inherited design changes can alter fonts without changing this policy.
 useLayoutEffect(()=>wake.current());
 return {result,nodes};
}
