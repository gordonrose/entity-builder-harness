import {measuredPixels} from '@kanbien/design-system-contracts/foundations';
import {selectionModalPresentation} from '../../surfaces.js';
import {useEffect,useLayoutEffect,useMemo,useState,type RefObject,type ToggleEvent} from 'react';
import {DropdownSurface,type DropdownSurfaceProps} from '../../05.primitives/Surface/DropdownSurface.js';
import {Dialog} from '../../07.components/Dialog/Dialog.js';
import {SidePanel} from '../SidePanel/SidePanel.js';
import {SurfacesScope,useSurfacesPolicy} from '../../04.providers/SurfacesScope.js';
import {defaultModalPolicy,defaultSidePanelPolicy} from '../../surfaces.js';
import {layoutBreakpoints} from '../../layout-breakpoints.js';
import {LayoutInputError} from '../../validation.js';
import {dropdownPlacementRecipe,resolveSelectionPanel,type SelectionPanelOverrides} from '../../field-elements.js';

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
 panel?:SelectionPanelOverrides|undefined;
 /** Anchor positioning is shared; specialised pickers may position their own ref. */
 position?:'anchor'|'custom';
}
/** Shared popup presentation, not an option or selection engine. */
export function MenuOverlay({open,onOpenChange,title,mobile,triggerRef,surfaceRef,initialFocusRef,presentation='dropdown',panel,position=dropdownPlacementRecipe.position,id,children,...surface}:MenuOverlayProps){
 const policy=useSurfacesPolicy(),modal=mobile||presentation==='panel';
 const panelScope=useMemo(()=>({...policy,panel:resolveSelectionPanel(policy.panel??defaultSidePanelPolicy,panel)}),[policy,panel]);
 if(typeof mobile!=='boolean'||typeof open!=='boolean'||typeof onOpenChange!=='function'||!['dropdown','panel'].includes(presentation)||!['anchor','custom'].includes(position))throw new LayoutInputError('surfaces.policy');
 // Show before measuring intrinsic width; hidden popovers have no rendered box.
 useLayoutEffect(()=>{
  if(modal)return;const node=surfaceRef.current;if(!node)return;
  if(open)node.showPopover();else if(node.matches(':popover-open'))node.hidePopover();
  return()=>{if(node.matches(':popover-open'))node.hidePopover();};
 },[open,modal,surfaceRef]);
 useLayoutEffect(()=>{
  if(!open||modal||position==='custom')return;
  const button=triggerRef.current,menu=surfaceRef.current,view=button?.ownerDocument.defaultView;
  if(!button||!menu||!view)return;
  const {viewportInset,anchorGap}=dropdownPlacementRecipe;
  const update=()=>{
   const rect=button.getBoundingClientRect(),viewportWidth=button.ownerDocument.documentElement.clientWidth;
   menu.style.setProperty('--ds-dropdown-anchor-width',measuredPixels(rect.width));
   menu.style.setProperty('--ds-dropdown-viewport-width',measuredPixels(Math.max(dropdownPlacementRecipe.minimum,viewportWidth-dropdownPlacementRecipe.axisEdges*viewportInset)));
   menu.style.setProperty('--ds-dropdown-available',measuredPixels(view.innerHeight));
   const maximum=parseFloat(view.getComputedStyle(menu).maxBlockSize),wanted=Number.isFinite(maximum)?maximum:menu.scrollHeight;
   const below=view.innerHeight-rect.bottom-viewportInset,above=rect.top-viewportInset,up=below<wanted&&above>below;
   menu.style.setProperty('--ds-dropdown-available',measuredPixels(Math.max(dropdownPlacementRecipe.minimum,(up?above:below)-anchorGap)));
   const width=menu.getBoundingClientRect().width,rtl=view.getComputedStyle(button).direction==='rtl';
   menu.style.left=measuredPixels(Math.max(viewportInset,Math.min(rtl?rect.right-width:rect.left,viewportWidth-width-viewportInset)));
   menu.style.top=up?dropdownPlacementRecipe.automatic:measuredPixels(Math.min(view.innerHeight-viewportInset,rect.bottom+anchorGap));
   menu.style.bottom=up?measuredPixels(Math.max(viewportInset,view.innerHeight-rect.top+anchorGap)):dropdownPlacementRecipe.automatic;
  };
  update();const observer=new ResizeObserver(update);observer.observe(button);observer.observe(menu);
  view.addEventListener('resize',update);view.addEventListener('scroll',update,true);
  return()=>{observer.disconnect();view.removeEventListener('resize',update);view.removeEventListener('scroll',update,true);};
 },[open,modal,position,triggerRef,surfaceRef]);
 useEffect(()=>{if(open&&!modal)initialFocusRef?.current?.focus();},[open,modal,initialFocusRef]);
 const content=<DropdownSurface {...surface} id={modal?undefined:id} ref={surfaceRef} {...(!modal?{popover:'auto' as const,onToggle:(event:ToggleEvent<HTMLDivElement>)=>{if(event.target===event.currentTarget&&event.currentTarget.isConnected)onOpenChange(event.newState==='open');}}:{})}>{children}</DropdownSurface>;
 if(!modal)return content;
 if(presentation==='panel')return <SurfacesScope policy={panelScope}><SidePanel open={open} onOpenChange={onOpenChange} title={title} triggerRef={triggerRef} {...(id===undefined?{}:{id})} {...(initialFocusRef?{initialFocusRef}:{})} className="ds-menu-overlay">{content}</SidePanel></SurfacesScope>;
 return <SurfacesScope policy={{...policy,modal:{...(policy.modal??defaultModalPolicy),...selectionModalPresentation}}}><Dialog open={open} onOpenChange={onOpenChange} title={title} triggerRef={triggerRef} {...(id===undefined?{}:{id})} {...(initialFocusRef?{initialFocusRef}:{})} className="ds-menu-overlay">{content}</Dialog></SurfacesScope>;
}
