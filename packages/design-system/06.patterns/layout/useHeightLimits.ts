import {useContext,useLayoutEffect,useState,type CSSProperties,type RefObject} from 'react';
import {heightLimitVariables,heightMeasurementDefaults,type HeightLimits,type HeightMeasurements} from '../../region-sizing.js';
import {HeightLayoutContext} from '../../04.providers/HeightLayoutScope.js';

/** Measurements stay in the owning document; only selections belong in saved settings. */
export function useHeightLimits(root:RefObject<HTMLElement|null>,content:RefObject<HTMLElement|null>,limits:HeightLimits|undefined,container:RefObject<HTMLElement|null>=root,allocation=false,lifecycle:unknown=undefined,viewportOrigin=false){
 const [measurement,setMeasurement]=useState<HeightMeasurements|undefined>(undefined);
 const layouts=useContext(HeightLayoutContext);
 const minimum=limits?.minimum,maximum=limits?.maximum;
 useLayoutEffect(()=>{
  const node=root.current,body=content.current,anchor=container.current??node,view=node?.ownerDocument.defaultView;
  if(!node||!body||!anchor||!view||minimum===undefined||maximum===undefined)return;
  let frame:number|undefined,disposed=false;
  // display:contents contributes its children's boxes, never its own empty
  // viewport-origin rectangle. Hidden children contribute no content extent.
  const renderedChildren=(parent:Element):Element[]=>Array.from(parent.children).flatMap(child=>
   view.getComputedStyle(child).display==='contents'?renderedChildren(child):child.getClientRects().length?[child]:[]);
  const measure=()=>{
   frame=undefined;if(disposed||!node.getClientRects().length)return;
   const viewport=view.visualViewport,rect=body.getBoundingClientRect(),style=view.getComputedStyle(body);
   const paddingTop=Number.parseFloat(style.paddingTop)||heightMeasurementDefaults.absentLength,paddingBottom=Number.parseFloat(style.paddingBottom)||heightMeasurementDefaults.absentLength;
   const extent=Math.max(paddingTop,...renderedChildren(body).map(child=>child.getBoundingClientRect().bottom-rect.top+body.scrollTop+(Number.parseFloat(view.getComputedStyle(child).marginBottom)||heightMeasurementDefaults.absentLength)));
   const rootStyle=view.getComputedStyle(node),siblings=Array.from(node.children).filter(child=>child!==body);
   const decoration=['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((sum,key)=>sum+(Number.parseFloat(rootStyle[key as keyof CSSStyleDeclaration] as string)||heightMeasurementDefaults.absentLength),heightMeasurementDefaults.absentLength);
   const otherContent=siblings.reduce((sum,child)=>sum+child.getBoundingClientRect().height,heightMeasurementDefaults.absentLength)+(Number.parseFloat(rootStyle.rowGap)||heightMeasurementDefaults.absentLength)*siblings.length;
   const natural=allocation?heightMeasurementDefaults.allocationContent:Math.ceil(extent+paddingBottom+decoration+otherContent);
   const viewportHeight=viewport?.height??view.innerHeight,viewportTop=viewport?.offsetTop??heightMeasurementDefaults.absentLength;
   // Portals into the preview iframe must not inherit measurements from its host page.
   const allocations=layouts.map(ref=>ref.current).filter((element):element is HTMLElement=>!!element&&element.ownerDocument===node.ownerDocument&&element.getClientRects().length>heightMeasurementDefaults.absentLength);
   const layoutTop=Math.max(viewportTop,...allocations.map(element=>element.getBoundingClientRect().top+element.clientTop));
   const layoutBottom=Math.min(viewportTop+viewportHeight,...allocations.map(element=>element.getBoundingClientRect().top+element.clientTop+element.clientHeight));
   let containerInsetTop=heightMeasurementDefaults.absentLength,containerInsetBottom=heightMeasurementDefaults.absentLength;
   // Only spacing is accumulated from content-grown ancestors; never their height.
   const nearest=allocations.at(-1);
   for(let element=node.parentElement;element;element=element.parentElement){
    if(element.getClientRects().length){const parentStyle=view.getComputedStyle(element);containerInsetTop+=(Number.parseFloat(parentStyle.paddingTop)||heightMeasurementDefaults.absentLength)+(element===nearest?heightMeasurementDefaults.absentLength:Number.parseFloat(parentStyle.borderTopWidth)||heightMeasurementDefaults.absentLength);containerInsetBottom+=(Number.parseFloat(parentStyle.paddingBottom)||heightMeasurementDefaults.absentLength)+(element===nearest?heightMeasurementDefaults.absentLength:Number.parseFloat(parentStyle.borderBottomWidth)||heightMeasurementDefaults.absentLength);}
    if(element===nearest)break;
   }
   const anchorTop=anchor.getBoundingClientRect().top;
   const next={viewportHeight,viewportTop,containerTop:viewportOrigin?viewportTop:anchorTop,contentHeight:natural,elementTop:rootStyle.position==='fixed'?anchorTop:node.getBoundingClientRect().top,layoutTop,layoutBottom,containerInsetTop,containerInsetBottom};
   setMeasurement(previous=>previous&&Object.entries(next).every(([key,value])=>previous[key as keyof HeightMeasurements]===value)?previous:next);
  };
  const schedule=()=>{if(frame===undefined&&!disposed)frame=view.requestAnimationFrame(measure);};
  // Content scrolling does not move its owning surface or allocated bounds.
  // Only document/ancestor scrolling can change the geometry measured here.
  const onScroll=(event:Event)=>{
   const target=event.target;
   if(target===node.ownerDocument){schedule();return;}
   if(!(target instanceof view.Element)||target===node||node.contains(target))return;
   const bounds=[node,anchor,...layouts.map(ref=>ref.current).filter((element):element is HTMLElement=>!!element&&element.ownerDocument===node.ownerDocument)];
   if(bounds.some(element=>element!==target&&target.contains(element)))schedule();
  };
  const observed=new Set<Element>(),resize=new view.ResizeObserver(schedule);
  const observe=(element:Element)=>{if(!observed.has(element)){resize.observe(element);observed.add(element);}};
  const observeContent=()=>{for(const element of observed)if(!element.isConnected){resize.unobserve(element);observed.delete(element);}observe(node);observe(body);for(const child of renderedChildren(body))observe(child);};
  observeContent();
  for(const ref of layouts)if(ref.current?.ownerDocument===node.ownerDocument)observe(ref.current);
  // Ancestor/sibling sizes can move the allocation without resizing the panel itself.
  for(let element:HTMLElement|null=anchor;element;element=element.parentElement){observe(element);for(let sibling=element.previousElementSibling;sibling;sibling=sibling.previousElementSibling)observe(sibling);}
  const mutations=new view.MutationObserver(()=>{observeContent();schedule();});
  mutations.observe(body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style','hidden','open']});
  if(node!==body)mutations.observe(node,{attributes:true,attributeFilter:['hidden','open']});
  view.addEventListener('resize',schedule);node.ownerDocument.addEventListener('scroll',onScroll,true);
  view.visualViewport?.addEventListener('resize',schedule);view.visualViewport?.addEventListener('scroll',schedule);
  void node.ownerDocument.fonts?.ready.then(()=>{if(!disposed)schedule();});
  measure();
  return()=>{disposed=true;if(frame!==undefined)view.cancelAnimationFrame(frame);resize.disconnect();mutations.disconnect();view.removeEventListener('resize',schedule);node.ownerDocument.removeEventListener('scroll',onScroll,true);view.visualViewport?.removeEventListener('resize',schedule);view.visualViewport?.removeEventListener('scroll',schedule);};
 },[root,content,container,minimum,maximum,allocation,lifecycle,viewportOrigin,layouts]);
 return {measurement,variables:(limits?heightLimitVariables(limits,measurement,allocation):{}) as CSSProperties};
}
