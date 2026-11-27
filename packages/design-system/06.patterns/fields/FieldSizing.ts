import {textAreaMeasurementRecipe} from '../../field-elements.js';
import {measuredPixels} from '@kanbien/design-system-contracts/foundations';
import {createContext,useContext,useLayoutEffect,useRef,type RefObject} from 'react';
import type {FieldPolicy} from '../../fields.js';
import {useControlSizing} from '../../04.providers/ControlSizingScope.js';

/** Layout owners explicitly register their own nodes; controls never discover them. */
export const FieldBoxSizingContext=createContext<{box:RefObject<HTMLDivElement|null>;allocation:RefObject<HTMLDivElement|null>|null}|null>(null);

export function useTextAreaSizing(policy:FieldPolicy,control:RefObject<HTMLTextAreaElement|null>|undefined,frame:RefObject<HTMLDivElement|null>,bodyRef:RefObject<HTMLDivElement|null>,onAllocationChange:(()=>void)|undefined){
 const sizing=useControlSizing();
 const layout=useContext(FieldBoxSizingContext),boxRef=layout?.box,allocationRef=layout?.allocation;
 const notify=useRef(onAllocationChange);notify.current=onAllocationChange;
 const widthDefault=useRef<string|undefined>(undefined);
 useLayoutEffect(()=>{
  let active=true,disconnect:(()=>void)|undefined;
  // Parent callback refs finish attaching after child layout effects. Connect
  // once the commit has registered every owner, without discovering ancestors.
  const connect=()=>{
  if(!active)return;
  const element=control?.current,field=frame.current,body=bodyRef.current,box=boxRef?.current;
  if(!element||!field)return;
  const view=element.ownerDocument.defaultView!;
  let frameExtra:number=textAreaMeasurementRecipe.frameExtra,boxExtra:number=textAreaMeasurementRecipe.boxExtra,lastWidth:number=textAreaMeasurementRecipe.lastWidth;
  const fit=()=>{
   const width=element.offsetWidth;if(Math.abs(width-lastWidth)<.1)return;lastWidth=width;
   field.style.inlineSize=measuredPixels(width+frameExtra);
   if(box)box.style.inlineSize=measuredPixels(width+frameExtra+boxExtra);
  };
  const measure=(initial=false)=>{
   const current=element.offsetWidth;
   box?.style.removeProperty('inline-size');field.style.removeProperty('inline-size');body?.style.removeProperty('inline-size');
   element.style.removeProperty('width');element.style.removeProperty('inline-size');element.style.removeProperty('min-inline-size');element.style.removeProperty('max-inline-size');
   const natural=field.offsetWidth;frameExtra=Math.max(textAreaMeasurementRecipe.minimum,natural-element.offsetWidth);
   const style=box?view.getComputedStyle(box):undefined;
   boxExtra=style?parseFloat(style.paddingLeft)+parseFloat(style.paddingRight)+parseFloat(style.borderLeftWidth)+parseFloat(style.borderRightWidth):textAreaMeasurementRecipe.boxExtra;
   field.style.inlineSize=textAreaMeasurementRecipe.maximumProbe;
   const maximum=Math.max(textAreaMeasurementRecipe.minimum,field.offsetWidth-frameExtra),axis=policy.textarea?.width;
   field.style.inlineSize=textAreaMeasurementRecipe.minimumProbe;
   const minimum=Math.min(maximum,Math.max(textAreaMeasurementRecipe.minimum,axis?.unit==='grid'?natural*axis.min/axis.initial-frameExtra:field.offsetWidth-frameExtra));
   element.style.minInlineSize=measuredPixels(minimum);element.style.maxInlineSize=measuredPixels(maximum);
   element.style.inlineSize=measuredPixels(Math.max(minimum,Math.min(maximum,initial?natural-frameExtra:current)));
   lastWidth=textAreaMeasurementRecipe.lastWidth;fit();
  };
  const key=JSON.stringify([policy.textarea?.width.unit,policy.textarea?.width.initial]);
  measure(widthDefault.current!==key);widthDefault.current=key;
  const observer=new ResizeObserver(fit);observer.observe(element);
  // A standalone field can measure its containing allocation, but never mutate it.
  const allocation=allocationRef?.current??field.parentElement;
  let allocationWidth=allocation?.clientWidth;
  const allocationObserver=new ResizeObserver(()=>{
   const width=allocation?.clientWidth;
   if(width!==undefined&&Math.abs(width-(allocationWidth??0))>.5){allocationWidth=width;measure();notify.current?.();}
  });
  if(allocation)allocationObserver.observe(allocation);
  const resize=()=>{measure();notify.current?.();},fonts=resize;
  const reset=()=>view.requestAnimationFrame(()=>{measure(true);notify.current?.();});
  view.addEventListener('resize',resize);element.form?.addEventListener('reset',reset);element.ownerDocument.fonts?.addEventListener('loadingdone',fonts);
  return ()=>{observer.disconnect();allocationObserver.disconnect();box?.style.removeProperty('inline-size');view.removeEventListener('resize',resize);element.form?.removeEventListener('reset',reset);element.ownerDocument.fonts?.removeEventListener('loadingdone',fonts);};
  };
  queueMicrotask(()=>{disconnect=connect();});
  return ()=>{active=false;disconnect?.();};
 },[control,frame,bodyRef,boxRef,allocationRef,policy.textarea?.width.unit,policy.textarea?.width.min,policy.textarea?.width.initial,policy.textarea?.width.max,policy.labelPlacement,policy.insetEdge,policy.paddingInline,policy.sizes?.controlText,sizing?.metrics.fontSize,sizing?.metrics.lineHeight,sizing?.metrics.paddingInline,sizing?.metrics.paddingBlock]);
}
