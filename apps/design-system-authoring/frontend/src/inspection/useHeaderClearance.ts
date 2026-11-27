import {useLayoutEffect,type RefObject} from 'react';
type HeaderVariable='--layout-header-height'|'--showcase-header-height'|'--type-header-height'|'--colour-header-height';
/** Catalogue chrome only: role-driven padding/wrapping must not hide content behind sticky headers. */
export function useHeaderClearance(root:RefObject<HTMLElement|null>,header:RefObject<HTMLElement|null>,variable:HeaderVariable){
 useLayoutEffect(()=>{
  const container=root.current,node=header.current;if(!container||!node)return;
  const measure=()=>container.style.setProperty(variable,Math.ceil(node.getBoundingClientRect().height)+'px');
  measure();const observer=new ResizeObserver(measure);observer.observe(node);
  return()=>{observer.disconnect();container.style.removeProperty(variable);};
 },[root,header,variable]);
}
