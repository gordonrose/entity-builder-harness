import {useLayoutEffect,useState,type RefObject} from 'react';

/** Compare unscaled layout widths, including inside a scaled preview document. */
export function useInlineFit(available:RefObject<HTMLElement|null>,content:RefObject<HTMLElement|null>){
 const [fits,setFits]=useState(true);
 useLayoutEffect(()=>{
  const host=available.current,node=content.current,view=host?.ownerDocument.defaultView;
  if(!host||!node||!view)return;
  let pending:number|undefined,disposed=false;
  const measure=()=>{pending=undefined;if(!disposed&&host.getClientRects().length)setFits(node.scrollWidth<=host.clientWidth);};
  const schedule=()=>{if(!disposed&&pending===undefined)pending=view.requestAnimationFrame(measure);};
  const resize=new view.ResizeObserver(schedule);resize.observe(host);resize.observe(node);
  const changes=new view.MutationObserver(schedule);changes.observe(node,{subtree:true,childList:true,characterData:true});
  const fonts=node.ownerDocument.fonts;fonts?.addEventListener('loadingdone',schedule);
  void fonts?.ready.then(schedule);view.addEventListener('resize',schedule);measure();
  return()=>{disposed=true;if(pending!==undefined)view.cancelAnimationFrame(pending);resize.disconnect();changes.disconnect();fonts?.removeEventListener('loadingdone',schedule);view.removeEventListener('resize',schedule);};
 },[available,content]);
 return fits;
}
