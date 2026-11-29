import {PanelPolicyError,resolvePanelOverrides,panelOverrides,panelBaselineReference,type PanelOverrides,type SidePanelPolicy} from './surfaces-and-spaces/panel/index';
export interface DesignSelection {readonly scope:string;readonly designId:string;readonly version:number}
export interface PublishedDesign extends DesignSelection {
 readonly schema:'kanbien.published-design/v1';readonly capability:'surface.side-panel';readonly capabilityVersion:1;
 readonly baseline:typeof panelBaselineReference;readonly settings:PanelOverrides;
}
export function designIdentifier(value:unknown):value is string{return typeof value==='string'&&/^[a-z][a-z0-9-]{0,63}$/.test(value);}
export function designScope(value:unknown):value is string{return value==='catalogue'||typeof value==='string'&&value.startsWith('app.')&&designIdentifier(value.slice(4));}
export function designVersion(value:unknown):value is number{return typeof value==='number'&&Number.isSafeInteger(value)&&value>0;}
export function validateDesignSelection(raw:unknown):DesignSelection{
 const p=raw as Record<string,unknown>|null;
 if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length!==3||!designScope(p.scope)||!designIdentifier(p.designId)||!designVersion(p.version))throw new TypeError('design.selection');
 return Object.freeze({scope:p.scope,designId:p.designId,version:p.version});
}
export function validatePublishedDesign(raw:unknown):PublishedDesign{
 const p=raw as Record<string,unknown>|null,b=p?.baseline as Record<string,unknown>|null;
 if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length!==8||p.schema!=='kanbien.published-design/v1'||p.capability!=='surface.side-panel'||p.capabilityVersion!==1||!b||typeof b!=='object'||Object.keys(b).length!==2||b.id!==panelBaselineReference.id||b.version!==panelBaselineReference.version)throw new TypeError('design.published-contract');
 const selection=validateDesignSelection({scope:p.scope,designId:p.designId,version:p.version});
 return Object.freeze({...selection,schema:'kanbien.published-design/v1',capability:'surface.side-panel',capabilityVersion:1,baseline:panelBaselineReference,settings:panelOverrides(p.settings)});
}
export function resolvePublishedPanel(selection:DesignSelection,raw:unknown):SidePanelPolicy{
 const expected=validateDesignSelection(selection),design=validatePublishedDesign(raw);
 if(design.scope!==expected.scope||design.designId!==expected.designId||design.version!==expected.version)throw new TypeError('design.selection-mismatch');
 return resolvePanelOverrides(design.settings);
}
