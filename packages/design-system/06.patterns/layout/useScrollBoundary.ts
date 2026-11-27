import {useLayoutEffect,useMemo,useRef,useState,type RefObject} from 'react';
import {resolveScrollBoundary,scrollBoundaryVariables,type ScrollBoundary,type ResolvedScrollBoundary,type ScrollBoundaryBar} from '@kanbien/design-system-contracts/foundations';
import type {ScrollBarReport,ScrollBoundaryController} from '../../04.providers/ScrollLayoutScope.js';

/** The layout owns every ref supplied here. Children report nodes, never mutate ancestors. */
export function useScrollBoundary(policy:ScrollBoundary,allocation:RefObject<HTMLDivElement|null>,scroll:RefObject<HTMLDivElement|null>,canvas:RefObject<HTMLDivElement|null>){
 const [state,setState]=useState<ResolvedScrollBoundary|null>(null),applied=useRef(state),reports=useRef(new Map<symbol,ScrollBarReport>());
 const wake=useRef<()=>void>(()=>{}),resize=useRef<ResizeObserver|null>(null),pending=useRef<{offset:number;end:boolean}|null>(null);
 const controller=useMemo<ScrollBoundaryController>(()=>({
  owns:source=>source===scroll.current,
  origin:source=>source===scroll.current?(applied.current?.top??0)-(applied.current?.trimTop??0):0,
  offset:source=>Math.max(0,source.scrollTop-(source===scroll.current?(applied.current?.top??0)-(applied.current?.trimTop??0):0)),
  report(key,value){const old=reports.current.get(key);if(old&&(!value||old.anchor!==value.anchor||old.surface!==value.surface)){resize.current?.unobserve(old.anchor);resize.current?.unobserve(old.surface);}if(value){reports.current.set(key,value);resize.current?.observe(value.anchor);resize.current?.observe(value.surface);}else reports.current.delete(key);wake.current();},
 }),[scroll]);
 // Commit compensation after owned DOM geometry changes, before painting.
 useLayoutEffect(()=>{
  applied.current=state;const element=scroll.current,target=pending.current;pending.current=null;
  if(element&&target){const maximum=Math.max(0,element.scrollHeight-element.clientHeight);element.scrollTop=target.end?maximum:Math.max(0,Math.min(maximum,target.offset));}
 },[state,scroll]);
 useLayoutEffect(()=>{
  const root=allocation.current,source=scroll.current,content=canvas.current,view=root?.ownerDocument.defaultView;if(!root||!source||!content||!view)return;
  let frame:number|undefined,disposed=false;
  const measure=()=>{
   frame=undefined;if(disposed||!root.getClientRects().length)return;
   const bounds=root.getBoundingClientRect(),contentBounds=content.getBoundingClientRect();
   const bars:ScrollBoundaryBar[]=[];
   for(const report of reports.current.values()){
    if(!report.anchor.isConnected||!report.surface.isConnected||report.surface.ownerDocument!==root.ownerDocument||!report.surface.getClientRects().length)continue;
    const paint=report.surface.getBoundingClientRect(),anchor=report.anchor.getBoundingClientRect(),inside=content.contains(report.anchor);
    bars.push({top:paint.top,bottom:paint.bottom,left:paint.left,right:paint.right,attached:report.attached,edge:report.edge,movement:report.movement,...(inside?{anchorStart:anchor.top-contentBounds.top,anchorEnd:anchor.bottom-contentBounds.top}:{})});
   }
   const next=resolveScrollBoundary(policy,bounds,bars,contentBounds.height,view.devicePixelRatio),previous=applied.current;
   if(previous&&Object.entries(next).every(([key,value])=>previous[key as keyof ResolvedScrollBoundary]===value))return;
   const before=(previous?.top??0)-(previous?.trimTop??0),after=next.top-next.trimTop,atStart=source.scrollTop<=0;
   const atEnd=Math.round((source.scrollTop+source.clientHeight)*view.devicePixelRatio)>=Math.round(source.scrollHeight*view.devicePixelRatio);
   pending.current={offset:atStart?0:source.scrollTop+after-before,end:!atStart&&atEnd&&next.bottom!==(previous?.bottom??0)};
   setState(next);
  };
  const schedule=()=>{if(!disposed&&frame===undefined)frame=view.requestAnimationFrame(measure);};wake.current=schedule;
  const observer=new view.ResizeObserver(schedule);resize.current=observer;for(const node of [root,source,content])observer.observe(node);
  for(const value of reports.current.values()){observer.observe(value.anchor);observer.observe(value.surface);}
  const mutations=new view.MutationObserver(schedule);mutations.observe(content,{childList:true,subtree:true,characterData:true});
  source.addEventListener('scroll',schedule,{passive:true});root.ownerDocument.addEventListener('scroll',schedule,true);view.addEventListener('resize',schedule);view.visualViewport?.addEventListener('resize',schedule);view.visualViewport?.addEventListener('scroll',schedule);
  measure();
  return()=>{disposed=true;wake.current=()=>{};resize.current=null;if(frame!==undefined)view.cancelAnimationFrame(frame);observer.disconnect();mutations.disconnect();source.removeEventListener('scroll',schedule);root.ownerDocument.removeEventListener('scroll',schedule,true);view.removeEventListener('resize',schedule);view.visualViewport?.removeEventListener('resize',schedule);view.visualViewport?.removeEventListener('scroll',schedule);};
 },[policy,allocation,scroll,canvas]);
 return {controller,variables:scrollBoundaryVariables(state)};
}
