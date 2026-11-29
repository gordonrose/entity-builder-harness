import {ok,err} from '@kanbien/core/shared';
import {resolvePanelOverrides} from '@kanbien/design-system-contracts';
import {saveConfigurationInput} from '../../contract/schemas';
import {asAuthoringError} from '../../contract/errors';
import type {AuthoringActor} from '../../contract/types';
import {requireAccess,type DesignAuthoringDependencies} from './dependencies';
export function validateConfiguration(raw:unknown,actor:AuthoringActor|undefined,deps:DesignAuthoringDependencies){try{const input=saveConfigurationInput(raw);requireAccess(actor,input,'save',deps);return ok({settings:input.settings,resolved:resolvePanelOverrides(input.settings)});}catch(cause){return err(asAuthoringError(cause));}}
