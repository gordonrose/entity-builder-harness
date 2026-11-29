import {designIdentifier,designScope,panelOverrides,panelBaselineReference} from '@kanbien/design-system-contracts';
import {authoringError} from './errors';
import type {ConfigurationKey,SaveConfiguration,PublishConfiguration} from './types';
function object(value:unknown,required:readonly string[]):Record<string,unknown>{
 if(!value||typeof value!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(value)))throw authoringError('invalid');
 const p=value as Record<string,unknown>;if(Object.keys(p).length!==required.length||required.some(k=>!Object.hasOwn(p,k)))throw authoringError('invalid');return p;
}
export function configurationKey(raw:unknown):ConfigurationKey{const p=object(raw,['scope','designId']);if(!designScope(p.scope)||!designIdentifier(p.designId))throw authoringError('invalid');return {scope:p.scope,designId:p.designId};}
function expected(value:unknown){if(typeof value!=='number'||!Number.isSafeInteger(value)||value<0)throw authoringError('invalid');return value;}
export function saveConfigurationInput(raw:unknown):SaveConfiguration{
 const p=object(raw,['scope','designId','expectedRevision','capabilityVersion','baseline','settings']),b=object(p.baseline,['id','version']);
 if(p.capabilityVersion!==1||b.id!==panelBaselineReference.id||b.version!==panelBaselineReference.version)throw authoringError('invalid');
 if(p.expectedRevision===Number.MAX_SAFE_INTEGER)throw authoringError('invalid');
 return {...configurationKey({scope:p.scope,designId:p.designId}),expectedRevision:expected(p.expectedRevision),capabilityVersion:1,baseline:panelBaselineReference,settings:panelOverrides(p.settings)};
}
export function publishConfigurationInput(raw:unknown):PublishConfiguration{const p=object(raw,['scope','designId','expectedRevision']);return {...configurationKey({scope:p.scope,designId:p.designId}),expectedRevision:expected(p.expectedRevision)};}
