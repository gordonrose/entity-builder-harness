import {createContext,useContext,useMemo,type ReactNode} from 'react';
import {defaultControlSizingPolicy,resolveControlSizing,validateControlSizingPolicy,type ControlSizeSelection,type ControlSizingPolicy,type ResolvedControlSizing} from '@kanbien/design-system-contracts/foundations';
import {useDesignSettings,SettingsBoundaryContext} from './settingsContext.js';
import {LayoutInputError} from '../validation.js';

interface ControlSizingState{
 readonly resolved:ResolvedControlSizing;
 readonly policy:ControlSizingPolicy;
 readonly boundary:object|undefined;
}
const ControlSizingContext=createContext<ControlSizingState|undefined>(undefined);
function useControlSizingState(size?:ControlSizeSelection,local?:ControlSizingPolicy,activate=false){
 const settings=useDesignSettings(),boundary=useContext(SettingsBoundaryContext),context=useContext(ControlSizingContext);
 const parent=context?.boundary===boundary?context:undefined;
 const policy=local===undefined?parent?.policy??settings?.settings.controlSizing:local;
 return useMemo(()=>{
  if(!activate&&size===undefined&&!parent&&!policy)return undefined;
  const checked=validateControlSizingPolicy(policy===undefined?defaultControlSizingPolicy:policy);
  return {resolved:resolveControlSizing(size,parent?.resolved.size,checked),policy:checked,boundary};
 },[size,activate,policy,parent,boundary]);
}

/** Explicit scope or saved foundation opts controls in; absent configuration preserves legacy sizing. */
export function useControlSizing(size?:ControlSizeSelection):ResolvedControlSizing|undefined{
 return useControlSizingState(size)?.resolved;
}
/** Stable internal boundary: adding/removing a per-control choice must not remount its native input. */
export function ControlSizingOverride({size,children}:{size?:ControlSizeSelection|undefined;children:ReactNode}){
 const value=useControlSizingState(size);
 return <ControlSizingContext.Provider value={value}>{children}</ControlSizingContext.Provider>;
}
export interface ControlSizingScopeProps{readonly size?:ControlSizeSelection|undefined;readonly policy?:ControlSizingPolicy|undefined;readonly children:ReactNode}
/** No extra DOM box, paint or layout: descendants consume the checked context. */
export function ControlSizingScope({size,policy,children,...props}:ControlSizingScopeProps){
 if(Object.keys(props).length)throw new LayoutInputError('design.settings');
 const value=useControlSizingState(size,policy,true);
 return <ControlSizingContext.Provider value={value}>{children}</ControlSizingContext.Provider>;
}
