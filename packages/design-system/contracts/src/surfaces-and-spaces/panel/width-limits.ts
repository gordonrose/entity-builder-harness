import {shellMinimumLimits,shellTracks} from '../../design/shell-layout';
import type {SidePanelPolicy} from './policy';

/** Reusable width contract; each surface selects its own independent values. */
export interface PanelWidthLimits{readonly minimum:number;readonly mainMinimum:number}
export const panelWidthLimitBounds=Object.freeze({minimum:shellMinimumLimits.side,mainMinimum:shellMinimumLimits.main});
export const defaultPanelWidthLimits:PanelWidthLimits=Object.freeze({minimum:0,mainMinimum:24});
export const panelWidthLimitChoices=Object.freeze(Object.fromEntries(Object.entries(panelWidthLimitBounds).map(([key,range])=>[key,Object.freeze(Array.from({length:range.maximum-range.minimum+1},(_,index)=>index+range.minimum))]))) as Readonly<Record<keyof PanelWidthLimits,readonly number[]>>;
/** Called with admitted settings; omission inherits the declared width defaults. */
export function resolvePanelWidthLimits(value:PanelWidthLimits|undefined):PanelWidthLimits{return value??defaultPanelWidthLimits;}
export function panelShellWidthLimits(policy:Pick<SidePanelPolicy,'widthLimits'>){
 const limits=resolvePanelWidthLimits(policy.widthLimits);
 return {mainMinimum:limits.mainMinimum+'rem',sideMinimum:limits.minimum+'rem'};
}
/** Viewport and parent recipes share the same selected floor; mobile choices stay explicit. */
export function panelWidthVariables(policy:Pick<SidePanelPolicy,'width'|'widthLimits'|'mobile'>,narrow:boolean){
 const limits=resolvePanelWidthLimits(policy.widthLimits),fraction=shellTracks[policy.width]/24*100,mobile=narrow?policy.mobile:undefined;
 const preferred=mobile?.mode==='side-overlay'&&mobile.widthPercent!==undefined?mobile.widthPercent+'dvw':mobile?.mode==='fullscreen-overlay'||narrow&&!mobile?'100dvw':fraction+'dvw';
 return Object.freeze({
  '--ds-side-panel-width':`min(100dvw,max(${limits.minimum}rem,${preferred}))`,
  '--ds-side-panel-overlay-width':`min(100%,max(${limits.minimum}rem,${fraction}%))`,
  '--ds-side-panel-viewport-max-width':'100dvw',
 });
}
