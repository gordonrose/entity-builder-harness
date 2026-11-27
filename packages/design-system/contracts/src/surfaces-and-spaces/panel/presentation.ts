import type {SidePanelPolicy} from './policy';
import {resolveShellLayout,type ShellLayoutPolicy} from '../../design/shell-layout';
import {panelShellWidthLimits} from './width-limits';
import {regionSizingVariables} from '../../design/region-sizing';

export function panelPresentation(policy:SidePanelPolicy,narrow:boolean){
 const mobile=narrow?policy.mobile:undefined,mode=mobile?(mobile.mode==='top-push'?'docked':'overlay'):policy.mode;
 return {mode,height:mobile?.height??policy.height??(mode==='overlay'?'viewport':'parent'),mobile:mobile?.mode};
}
export function sidePanelShell(policy:SidePanelPolicy,open:boolean):ShellLayoutPolicy{
 const raw:ShellLayoutPolicy={schema:'kanbien.shell-layout/v4',bars:{'title-bar':null,'sub-navigation':null,'bottom-navigation':null,footer:null},sides:{'toolbar-start':null,'toolbar-end':null,'navigation-start':null,'navigation-end':null,'primary-panel':open&&policy.mode!=='overlay'?{side:policy.side,mode:policy.mode==='docked'?'reflow':'overlay',width:policy.width}:null,'secondary-panel':null,'tertiary-panel':null},panelOrder:['primary-panel','secondary-panel','tertiary-panel'],...panelShellWidthLimits(policy)};
 return resolveShellLayout(raw).policy;
}

export const panelFrameDefaults=Object.freeze({scrollbar:'minor',scrolling:'auto'} as const);
export function panelRegionVariables(height:'content'|'parent'|'viewport'){return regionSizingVariables({mode:height==='parent'?'fill-parent':'content',padding:'0px'});}
export function panelBorderVariables(border:boolean|undefined){return border===false?{'--ds-surface-border-width':'0px'}:{};}
export function panelFrameBorderVariables(border:boolean|undefined){return border===undefined?{}:{borderWidth:0};}
