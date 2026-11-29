import {designIdentifier} from '@kanbien/design-system-contracts';
import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';
import type {DesignSettings,PublishedDesignSystem} from '@kanbien/design-system-contracts/design-system';
import {authoringError} from './errors';
export interface DesignSystemDefinition{readonly id:string;readonly label:string;readonly settings?:DesignSettings}
export interface SavedDesignSystem{readonly designSystemId:string;readonly revision:number;readonly settings:DesignSettings|null}
export interface SaveDesignSystem{readonly designSystemId:string;readonly expectedRevision:number;readonly settings:DesignSettings}
export interface DesignSystemRepository{
 load(id:string):Promise<SavedDesignSystem|null>;
 save(input:SaveDesignSystem,actor:string,at:string):Promise<SavedDesignSystem|null>;
 publish(id:string,revision:number,actor:string,at:string):Promise<PublishedDesignSystem|null>;
 readPublished(selection:{designSystemId:string;version:number}):Promise<PublishedDesignSystem|null>;
}
export function systemId(raw:unknown):string{if(!designIdentifier(raw))throw authoringError('invalid');return raw;}
export function systemSaveInput(id:unknown,raw:unknown):SaveDesignSystem{
 const designSystemId=systemId(id),p=raw as Record<string,unknown>|null;
 if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length!==2||!Number.isSafeInteger(p.expectedRevision)||(p.expectedRevision as number)<0||(p.expectedRevision as number)>=Number.MAX_SAFE_INTEGER)throw authoringError('invalid');
 try{return {designSystemId,expectedRevision:p.expectedRevision as number,settings:validateDesignSettings(p.settings)};}catch{throw authoringError('invalid');}
}
