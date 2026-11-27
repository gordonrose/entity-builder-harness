import type {PanelOverrides,panelBaselineReference,PublishedDesign,DesignSelection} from '@kanbien/design-system-contracts';
export interface ConfigurationKey {readonly scope:string;readonly designId:string}
export interface DesignConfiguration extends ConfigurationKey {
 readonly revision:number;readonly capability:'surface.side-panel';readonly capabilityVersion:1;
 readonly baseline:typeof panelBaselineReference;readonly settings:PanelOverrides;
}
export interface SaveConfiguration extends ConfigurationKey {readonly expectedRevision:number;readonly capabilityVersion:1;readonly baseline:typeof panelBaselineReference;readonly settings:PanelOverrides}
export interface PublishConfiguration extends ConfigurationKey {readonly expectedRevision:number}
export type AuthoringOperation='read'|'save'|'publish';
export interface AuthoringActor {readonly id:string}
export type {PublishedDesign,DesignSelection};
