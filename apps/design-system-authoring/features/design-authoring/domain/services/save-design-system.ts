import {ok,err} from '@kanbien/core/shared';
import type {AuthoringActor} from '../../contract/types';
import type {DesignAuthoringDependencies} from './dependencies';
import {asAuthoringError,authoringError} from '../../contract/errors';
import {systemSaveInput} from '../../contract/design-system';
import {systemAccess} from './system-access';
export async function saveDesignSystem(id:unknown,raw:unknown,actor:AuthoringActor|undefined,deps:DesignAuthoringDependencies){try{
 const input=systemSaveInput(id,raw),access=systemAccess(input.designSystemId,actor,'save',deps),saved=await access.systems.repository.save(input,access.actor.id,deps.clock.now().toISOString());
 return saved?ok(saved):err(authoringError('conflict'));
}catch(cause){return err(asAuthoringError(cause));}}
