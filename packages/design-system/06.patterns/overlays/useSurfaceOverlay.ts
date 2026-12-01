import {modalScrollLock} from '../../contracts.js';
import {useEffect,useRef,type RefObject,type SyntheticEvent} from 'react';

const scrollLocks=new WeakMap<Document,{count:number;value:string;priority:string}>();
function lockScroll(doc:Document){
 let lock=scrollLocks.get(doc);
 if(!lock){lock={count:0,value:doc.documentElement.style.getPropertyValue('overflow'),priority:doc.documentElement.style.getPropertyPriority('overflow')};scrollLocks.set(doc,lock);doc.documentElement.style.setProperty('overflow',modalScrollLock);}
 lock.count++;
 return ()=>{const current=scrollLocks.get(doc);if(current&&!--current.count){if(doc.documentElement.style.getPropertyValue('overflow')===modalScrollLock){if(current.value)doc.documentElement.style.setProperty('overflow',current.value,current.priority);else doc.documentElement.style.removeProperty('overflow');}scrollLocks.delete(doc);}};
}
/** Internal owning-document lifecycle shared by native dialogs and attached panels. */
export function useSurfaceOverlay({open,modal,root,dialog,heading,triggerRef,initialFocusRef,onOpenChange}:{open:boolean;modal:boolean;root:RefObject<HTMLElement|null>;dialog:RefObject<HTMLDialogElement|null>;heading:RefObject<HTMLHeadingElement|null>;triggerRef?:RefObject<HTMLElement|null>|undefined;initialFocusRef?:RefObject<HTMLElement|null>|undefined;onOpenChange:(open:boolean)=>void}){
 const current=useRef({open,modal,onOpenChange}),active=useRef(false);current.current={open,modal,onOpenChange};
 useEffect(()=>{
  if(!open)return;
  const node=root.current,element=dialog.current,doc=node?.ownerDocument;if(!node||!doc)return;
  active.current=true;
  const focused=doc.activeElement as HTMLElement|null,previous=triggerRef?.current??(typeof focused?.focus==='function'?focused:null);
  let release:undefined|(()=>void);
  if(modal&&element){element.showModal();release=lockScroll(doc);}
  const target=initialFocusRef?.current;((target&&node.contains(target)?target:null)??heading.current)?.focus();
  return ()=>{active.current=false;if(element?.open)element.close();release?.();queueMicrotask(()=>{if((!current.current.open||!root.current?.isConnected)&&previous?.isConnected)previous.focus();});};
 },[open,modal,root,dialog,heading,triggerRef,initialFocusRef]);
 return {
  onCancel:(event:SyntheticEvent<HTMLDialogElement>)=>{if(event.target!==event.currentTarget)return;event.preventDefault();event.stopPropagation();current.current.onOpenChange(false);},
  onClose:(event:SyntheticEvent<HTMLDialogElement>)=>{if(event.target!==event.currentTarget)return;event.stopPropagation();if(active.current&&current.current.open&&current.current.modal&&!dialog.current?.open)current.current.onOpenChange(false);}
 };
}
