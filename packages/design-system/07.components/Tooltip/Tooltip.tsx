import {useId,useLayoutEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {defaultTooltipPolicy,defaultTooltipSurfacePolicy,validateTooltipPolicy,tooltipInteractionRecipe as recipe,tooltipSurfaceVariables,defaultTooltipArrowSide,type TooltipArrowSide} from '@kanbien/design-system-contracts';
import {useDesignSettings} from '../../04.providers/settingsContext.js';
import {useSurfacesPolicy} from '../../04.providers/SurfacesScope.js';
import {TooltipSurface} from '../../05.primitives/Surface/TooltipSurface.js';
import {LayoutInputError} from '../../validation.js';
import {tooltipSession} from './session.js';
import {placeTooltip} from './placement.js';

export interface TooltipProps {readonly children:ReactNode;readonly description:string}
/** A focusable explanation for non-interactive text. No title attribute, modal
 * focus transfer, interactive popup children or application-local timing. */
export function Tooltip({children,description}:TooltipProps){
 const settings=useDesignSettings(),surface=useSurfacesPolicy().tooltip??defaultTooltipSurfacePolicy;
 const policy=validateTooltipPolicy(settings?.settings.tooltip??defaultTooltipPolicy),latest=useRef(policy);latest.current=policy;
 const trigger=useRef<HTMLSpanElement>(null),popup=useRef<HTMLDivElement>(null),material=useRef<HTMLDivElement>(null),measure=useRef<HTMLSpanElement>(null),key=useRef({});
 const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined),hover=useRef(false),overBubble=useRef(false),focused=useRef(false),dismissed=useRef(false),opened=useRef(false);
 const [open,setOpen]=useState(false),[side,setSide]=useState<TooltipArrowSide>(defaultTooltipArrowSide),id=useId();
 if(typeof description!=='string'||!description.trim())throw new LayoutInputError('surfaces.policy');
 const clear=()=>{clearTimeout(timer.current);timer.current=undefined;};
 const close=()=>{clear();opened.current=false;overBubble.current=false;setOpen(false);const doc=trigger.current?.ownerDocument;if(doc)tooltipSession(doc).release(key.current,latest.current.resetDelay);};
 const show=()=>{const anchor=trigger.current;if(!anchor?.isConnected||!anchor.getClientRects().length)return;opened.current=true;tooltipSession(anchor.ownerDocument).activate(key.current,close);setOpen(true);};
 const request=(keyboard=false)=>{clear();if(dismissed.current||opened.current)return;const doc=trigger.current?.ownerDocument;if(!doc)return;const delay=keyboard?recipe.focusDelay:tooltipSession(doc).delay(latest.current.openDelay);if(delay===0)show();else timer.current=setTimeout(show,delay);};
 const leave=()=>{clear();if(!hover.current&&!overBubble.current&&!focused.current){dismissed.current=false;if(opened.current)timer.current=setTimeout(close,latest.current.closeDelay);}};
 useLayoutEffect(()=>{const doc=trigger.current?.ownerDocument;return()=>{clear();if(doc)tooltipSession(doc).release(key.current,latest.current.resetDelay);};},[]);
 const appearance=JSON.stringify(surface);
 useLayoutEffect(()=>{
  if(!open)return;
  const anchor=trigger.current!,layer=popup.current!,doc=anchor.ownerDocument,win=doc.defaultView!;
  layer.showPopover();
  const layout=()=>{
   const measured=placeTooltip(anchor,layer,material.current!,measure.current!);
   if(measured)setSide(measured);else close();
  };
  layout();
  const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismissed.current=true;close();}};
  const scroll=(e:Event)=>{if(e.target&&'nodeType' in e.target&&layer.contains(e.target as Node))return;if(focused.current){layout();return;}dismissed.current=true;close();};
  const outside=(e:PointerEvent)=>{if(!anchor.contains(e.target as Node)&&!layer.contains(e.target as Node))close();};
  const observer=new ResizeObserver(layout);observer.observe(anchor);
  doc.addEventListener('keydown',escape,true);doc.addEventListener('scroll',scroll,true);doc.addEventListener('pointerdown',outside,true);
  win.addEventListener('resize',layout);win.visualViewport?.addEventListener('resize',layout);
  return()=>{observer.disconnect();doc.removeEventListener('keydown',escape,true);doc.removeEventListener('scroll',scroll,true);doc.removeEventListener('pointerdown',outside,true);win.removeEventListener('resize',layout);win.visualViewport?.removeEventListener('resize',layout);if(layer.matches(':popover-open'))layer.hidePopover();};
 },[open,appearance,description]);
 const variables={...tooltipSurfaceVariables(surface),'--ds-tip-trigger-display':recipe.triggerDisplay,'--ds-tip-position':recipe.position,'--ds-tip-inset':recipe.inset,'--ds-tip-zero':recipe.zero,'--ds-tip-border':recipe.border,'--ds-tip-background':recipe.background,'--ds-tip-overflow':recipe.overflow,'--ds-tip-width':recipe.width,'--ds-tip-height':recipe.height,'--ds-tip-measure-position':recipe.measurementPosition,'--ds-tip-hidden':recipe.hidden,'--ds-tip-focus-width':recipe.focusWidth,'--ds-tip-focus-style':recipe.focusStyle};
 return <span className="ds-tooltip" style={variables as CSSProperties}>
  <span ref={trigger} className="ds-tooltip__trigger" tabIndex={0} aria-describedby={open?id:undefined}
   onPointerEnter={e=>{if(e.pointerType==='touch')return;hover.current=true;dismissed.current=false;request();}} onPointerLeave={()=>{hover.current=false;leave();}}
   onFocus={()=>{focused.current=true;dismissed.current=false;request(true);}} onBlur={()=>{focused.current=false;leave();}}
   onKeyDown={e=>{if(!open||!['PageDown','PageUp','Home','End'].includes(e.key))return;const body=popup.current?.querySelector<HTMLElement>('.ds-tooltip-surface__content');if(!body)return;e.preventDefault();body.scrollTop=e.key==='Home'?0:e.key==='End'?body.scrollHeight:body.scrollTop+(e.key==='PageDown'?1:-1)*body.clientHeight;}}>{children}</span>
  {open&&<div ref={popup} popover="manual" className="ds-tooltip__popup" onPointerEnter={()=>{overBubble.current=true;clear();}} onPointerLeave={()=>{overBubble.current=false;leave();}}>
   <span ref={measure} className="ds-tooltip__measure" aria-hidden="true"/>
   <TooltipSurface ref={material} id={id} role="tooltip" arrowSide={side}>{description}</TooltipSurface>
  </div>}
 </span>;
}
