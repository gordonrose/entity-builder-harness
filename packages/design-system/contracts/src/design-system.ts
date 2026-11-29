import {validateDesignSettings} from './design/bundles/validate';
import type {DesignSettings} from './design/settings';
import {designIdentifier,designVersion} from './publication';
export type {DesignSettings};
export interface DesignSystemSelection{readonly designSystemId:string;readonly version:number}
export interface PublishedDesignSystem extends DesignSystemSelection{readonly schema:'kanbien.published-design-system/v1';readonly settings:DesignSettings}
export function validatePublishedDesignSystem(raw:unknown):PublishedDesignSystem{
 const p=raw as Record<string,unknown>|null;
 if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length!==4||p.schema!=='kanbien.published-design-system/v1'||!designIdentifier(p.designSystemId)||!designVersion(p.version))throw new TypeError('design-system.publication');
 return Object.freeze({schema:p.schema,designSystemId:p.designSystemId,version:p.version,settings:validateDesignSettings(p.settings)});
}
