import {ok,err} from '@kanbien/core/shared';
import {publishConfigurationInput} from '../../contract/schemas';
import {asAuthoringError,authoringError} from '../../contract/errors';
import type {AuthoringActor} from '../../contract/types';
import {requireAccess,type DesignAuthoringDependencies} from './dependencies';
export async function publishDesign(raw:unknown,actor:AuthoringActor|undefined,deps:DesignAuthoringDependencies){try{const input=publishConfigurationInput(raw),allowed=requireAccess(actor,input,'publish',deps);if(input.expectedRevision===0)return err(authoringError('missing'));const value=await deps.repository.publish(input,allowed.id,deps.clock.now().toISOString());return value?ok(value):err(authoringError('conflict',undefined,'not-published'));}catch(cause){return err(asAuthoringError(cause));}}
