import {useEffect,useLayoutEffect,useState,type RefObject,type ToggleEvent} from 'react';
import {DropdownSurface,type DropdownSurfaceProps} from '../../05.primitives/Surface/DropdownSurface.js';
import {Dialog} from '../../07.components/Dialog/Dialog.js';
import {SidePanel} from '../SidePanel/SidePanel.js';
import {SurfacesScope,useSurfacesPolicy} from '../../04.providers/SurfacesScope.js';
import {defaultModalPolicy,defaultSidePanelPolicy} from '../../surfaces.js';
import {layoutBreakpoints} from '../../layout-breakpoints.js';
import {LayoutInputError} from '../../validation.js';

/** The trigger's owning viewport, including an inspection iframe, owns mobile. */
export function useMenuMobile(trigger:RefObject<HTMLElement|null>){
 const [mobile,setMobile]=useState(false);
 useEffect(()=>{const view=trigger.current?.ownerDocument.defaultView;if(!view)return;const media=view.matchMedia(`(max-width:${layoutBreakpoints.xs}rem)`),update=()=>setMobile(media.matches);update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update);},[trigger]);
 return mobile;
}
export interface MenuOverlayProps extends Omit<DropdownSurfaceProps,'ref'|'popover'|'onToggle'> {
 open:boolean;onOpenChange:(open:boolean)=>void;title:string;mobile:boolean;
 triggerRef:RefObject<HTMLElement|null>;surfaceRef:RefObject<HTMLDivElement|null>;
 initialFocusRef?:RefObject<HTMLElement|null>|undefined;
 presentation?:'dropdown'|'panel';
 /** Anchor positioning is shared; specialised pickers may position their own ref. */
 position?:'anchor'|'custom';
}
/** Shared popup presentation, not an option or selection engine. */
export function MenuOverlay({open,onOpenChange,title,mobile,triggerRef,surfaceRef,initialFocusRef,presentation='dropdown',position='anchor',children,...surface}:MenuOverlayProps){
 const policy=useSurfacesPolicy(),modal=mobile||presentation==='panel';
 if(typeof mobile!=='boolean'||typeof open!=='boolean'||typeof onOpenChange!=='function'||!['dropdown','panel'].includes(presentation)||!['anchor','custom'].includes(position))throw new LayoutInputError('surfaces.policy');
 useLayoutEffect(()=>{
  if(!open||modal||position==='custom')return;const button=triggerRef.current,menu=surfaceRef.current,view=button?.ownerDocument.defaultView;if(!button||!menu||!view)return;
  const update=()=>{const rect=button.getBoundingClientRect();menu.style.setProperty('--ds-dropdown-available',view.innerHeight+'px');const wanted=parseFloat(view.getComputedStyle(menu).maxBlockSize)||256,below=view.innerHeight-rect.bottom-8,above=rect.top-8,up=below<wanted&&above>below,width=Math.min(rect.width,view.innerWidth-16);menu.style.setProperty('--ds-dropdown-available',Math.max(0,(up?above:below)-4)+'px');menu.style.inlineSize=width+'px';const rtl=view.getComputedStyle(button).direction==='rtl';menu.style.left=Math.max(8,Math.min(rtl?rect.right-width:rect.left,view.innerWidth-width-8))+'px';menu.style.top=up?'auto':Math.min(view.innerHeight-8,rect.bottom+4)+'px';menu.style.bottom=up?Math.max(8,view.innerHeight-rect.top+4)+'px':'auto';};
  update();const observer=new ResizeObserver(update);observer.observe(button);view.addEventListener('resize',update);view.addEventListener('scroll',update,true);return()=>{observer.disconnect();view.removeEventListener('resize',update);view.removeEventListener('scroll',update,true);};
 },[open,modal,position,triggerRef,surfaceRef]);
 useEffect(()=>{
  if(modal)return;const node=surfaceRef.current;if(!node)return;
  if(open){node.showPopover();initialFocusRef?.current?.focus();}else if(node.matches(':popover-open'))node.hidePopover();
  return()=>{if(node.matches(':popover-open'))node.hidePopover();};
 },[open,modal,surfaceRef,initialFocusRef]);
 const content=<DropdownSurface {...surface} ref={surfaceRef} {...(!modal?{popover:'auto' as const,onToggle:(event:ToggleEvent<HTMLDivElement>)=>{if(event.target===event.currentTarget&&event.currentTarget.isConnected)onOpenChange(event.newState==='open');}}:{})}>{children}</DropdownSurface>;
 if(!modal)return content;
 if(presentation==='panel')return <SurfacesScope policy={{...policy,panel:{...(policy.panel??defaultSidePanelPolicy),mode:'overlay',height:'viewport',mobile:{mode:'fullscreen-overlay',height:'viewport'}}}}><SidePanel open={open} onOpenChange={onOpenChange} title={title} triggerRef={triggerRef} {...(initialFocusRef?{initialFocusRef}:{})} className="ds-menu-overlay">{content}</SidePanel></SurfacesScope>;
 return <SurfacesScope policy={{...policy,modal:{...(policy.modal??defaultModalPolicy),mobile:'fullscreen',height:'viewport'}}}><Dialog open={open} onOpenChange={onOpenChange} title={title} triggerRef={triggerRef} {...(initialFocusRef?{initialFocusRef}:{})} className="ds-menu-overlay">{content}</Dialog></SurfacesScope>;
}
