import {ok,err} from '@kanbien/core/shared';
import {saveConfigurationInput} from '../../contract/schemas';
import {asAuthoringError,authoringError} from '../../contract/errors';
import type {AuthoringActor} from '../../contract/types';
import {requireAccess,type DesignAuthoringDependencies} from './dependencies';
export async function saveConfiguration(raw:unknown,actor:AuthoringActor|undefined,deps:DesignAuthoringDependencies){try{const input=saveConfigurationInput(raw),allowed=requireAccess(actor,input,'save',deps),value=await deps.repository.save(input,allowed.id,deps.clock.now().toISOString());return value?ok(value):err(authoringError('conflict'));}catch(cause){return err(asAuthoringError(cause));}}
