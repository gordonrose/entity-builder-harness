import {useContext,useLayoutEffect,useRef,useState,type RefObject} from 'react';
import {ScrollLayoutContext,ScrollBoundaryContext} from '../../04.providers/ScrollLayoutScope.js';
import {resolveScrollResponse,emptyBarMeasurements,type BarMeasurements,type BarLayoutPolicy,type SurfaceAppearance,type ScrollResponsePolicy} from '@kanbien/design-system-contracts/foundations';

export interface BarBehavior{readonly initial:SurfaceAppearance;readonly scrolled?:Partial<SurfaceAppearance>;readonly layout:BarLayoutPolicy;readonly scroll:ScrollResponsePolicy}
interface Snapshot{key:string;measuring:boolean;scrolled:boolean;pinned:boolean;reduced:boolean;metrics:BarMeasurements}
/** Original geometry is captured before changing paint/size; the content DOM is never cloned. */
export function useBarLayout(options:BarBehavior,anchor:RefObject<HTMLDivElement|null>,bar:RefObject<HTMLDivElement|null>,inline:RefObject<HTMLSpanElement|null>,block:RefObject<HTMLSpanElement|null>,distance:RefObject<HTMLSpanElement|null>,maximum:RefObject<HTMLSpanElement|null>){
 const roots=useContext(ScrollLayoutContext),key=JSON.stringify(options);
 const boundary=useContext(ScrollBoundaryContext),registration=useRef(Symbol('bar-layout'));
 const [snapshot,setSnapshot]=useState<Snapshot>({key,measuring:true,scrolled:false,pinned:false,reduced:false,metrics:emptyBarMeasurements});
 const measuring=snapshot.key!==key||snapshot.measuring;
 const baseline=useRef<{height:number;outerBlock:number;anchorWidth:number}|null>(null);
 useLayoutEffect(()=>{
  const node=anchor.current,surface=bar.current,view=node?.ownerDocument.defaultView;if(!node||!surface||!view)return;
  const doc=node.ownerDocument,candidates=roots.map(ref=>ref.current).filter((root):root is HTMLElement=>!!root&&root.ownerDocument===doc);
  const sources=candidates.length?candidates:[doc.scrollingElement as HTMLElement??doc.documentElement];
  const source=()=>sources.find(root=>root.scrollHeight>root.clientHeight&&['auto','scroll','overlay'].includes(view.getComputedStyle(root).overflowY))??sources[0]!;
  const media=view.matchMedia('(prefers-reduced-motion: reduce)');
  if(measuring)baseline.current=null;
  let frame:number|undefined,disposed=false;
  const measure=()=>{
   frame=undefined;if(disposed||!node.getClientRects().length)return;
   const scrolling=source(),nativeOffset=scrolling.scrollTop,offset=boundary?.offset(scrolling)??nativeOffset,rect=node.getBoundingClientRect(),surfaceRect=surface.getBoundingClientRect(),viewport=view.visualViewport;
   const outerInline=inline.current?.getBoundingClientRect().width??0,outerBlock=block.current?.getBoundingClientRect().width??0;
   if(baseline.current&&baseline.current.anchorWidth!==rect.width){setSnapshot(previous=>({...previous,measuring:true}));return;}
   if(!baseline.current)baseline.current={height:surfaceRect.height,outerBlock,anchorWidth:rect.width};
   const original=baseline.current,viewportTop=viewport?.offsetTop??0,viewportHeight=viewport?.height??view.innerHeight,edgeOffset=scrolling.contains(node)?offset:0;
   // The stable flow anchor follows preceding layout changes, never the animated surface height.
   const initialTop=rect.top+(scrolling.contains(node)?nativeOffset-(boundary?.origin(scrolling)??0):0)+original.outerBlock;
   const response=resolveScrollResponse(options.scroll,options.layout.edge,{offset,edgeOffset,distance:distance.current?.getBoundingClientRect().width??0,initialTop,initialBottom:initialTop+original.height,viewportTop,viewportBottom:viewportTop+viewportHeight});
   const pinned=options.layout.movement==='pinned'||options.layout.movement==='sticky'&&response.atViewportEdge;
   boundary?.report(registration.current,boundary.owns(scrolling)?{anchor:node,surface,attached:!measuring&&pinned,edge:options.layout.edge,movement:options.layout.movement}:null);
   const metrics:BarMeasurements={left:rect.left,width:rect.width,maximumWidth:maximum.current?.getBoundingClientRect().width??rect.width,direction:view.getComputedStyle(node).direction==='rtl'?'rtl':'ltr',viewportLeft:viewport?.offsetLeft??0,viewportWidth:Math.min(viewport?.width??view.innerWidth,doc.documentElement.clientWidth),viewportTop,viewportBottom:viewportTop+viewportHeight,viewportHeight:view.innerHeight,height:surfaceRect.height,initialHeight:original.height,outerInline,outerBlock,initialOuterBlock:original.outerBlock};
   setSnapshot(previous=>previous.key===key&&!previous.measuring&&previous.scrolled===response.changed&&previous.pinned===pinned&&previous.reduced===media.matches&&Object.entries(metrics).every(([name,value])=>previous.metrics[name as keyof BarMeasurements]===value)?previous:{key,measuring:false,scrolled:response.changed,pinned,reduced:media.matches,metrics});
  };
  const schedule=()=>{if(!disposed&&frame===undefined)frame=view.requestAnimationFrame(measure);};
  const reset=()=>{if(!disposed)setSnapshot(previous=>({...previous,measuring:true}));};
  const observer=new view.ResizeObserver(schedule);for(const element of [node,surface,inline.current,block.current,distance.current,maximum.current,...sources])if(element)observer.observe(element);
  // Measure explicit containing geometry and preceding siblings, but never mutate their presentation.
  const observeFlow=()=>{for(let element:HTMLElement|null=node;element;element=element.parentElement){observer.observe(element);for(let sibling=element.previousElementSibling;sibling;sibling=sibling.previousElementSibling)observer.observe(sibling);if(sources.includes(element))break;}};
  observeFlow();
  const mutations=new view.MutationObserver(reset);mutations.observe(surface,{childList:true,subtree:true,characterData:true});
  const layoutChanges=new view.MutationObserver(()=>{observeFlow();schedule();});
  for(const root of sources)if(root.contains(node))layoutChanges.observe(root,{childList:true,subtree:true,characterData:true});
  for(const root of sources)root.addEventListener('scroll',schedule,{passive:true});
  const documentScroll=sources.includes(doc.scrollingElement as HTMLElement);if(documentScroll)doc.addEventListener('scroll',schedule,{passive:true});
  view.addEventListener('resize',reset);view.visualViewport?.addEventListener('resize',reset);view.visualViewport?.addEventListener('scroll',schedule);media.addEventListener('change',schedule);
  if(doc.fonts?.status==='loading')void doc.fonts.ready.then(reset);
  measure();
  return()=>{disposed=true;boundary?.report(registration.current,null);if(frame!==undefined)view.cancelAnimationFrame(frame);observer.disconnect();mutations.disconnect();layoutChanges.disconnect();for(const root of sources)root.removeEventListener('scroll',schedule);if(documentScroll)doc.removeEventListener('scroll',schedule);view.removeEventListener('resize',reset);view.visualViewport?.removeEventListener('resize',reset);view.visualViewport?.removeEventListener('scroll',schedule);media.removeEventListener('change',schedule);};
 },[key,measuring,snapshot.scrolled,roots,boundary,anchor,bar,inline,block,distance,maximum]);
 return {...snapshot,measuring,scrolled:!measuring&&snapshot.scrolled,pinned:!measuring&&snapshot.pinned};
}
