import {panelBaselineReference,panelOverrides} from '@kanbien/design-system-contracts';
import {saveConfigurationInput} from '../../contract/schemas';
import {authoringError} from '../../contract/errors';
import type {DesignConfiguration,ConfigurationKey} from '../../contract/types';
export function configurationFromRow(row:Readonly<Record<string,unknown>>,key:ConfigurationKey):DesignConfiguration{
 try{const revision=Number(row.revision);if(!Number.isSafeInteger(revision)||revision<1||row.scope!==key.scope||row.design_id!==key.designId)throw Error();
 const input=saveConfigurationInput({...key,expectedRevision:revision,capabilityVersion:row.capability_version,baseline:row.baseline,settings:row.settings});
 return {...key,revision,capability:'surface.side-panel',capabilityVersion:1,baseline:panelBaselineReference,settings:input.settings};
 }catch{throw authoringError('stored-invalid');}
}
