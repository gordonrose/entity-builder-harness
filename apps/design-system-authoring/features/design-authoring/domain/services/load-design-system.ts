import {ok,err} from '@kanbien/core/shared';
import type {AuthoringActor} from '../../contract/types';
import type {DesignAuthoringDependencies} from './dependencies';
import {asAuthoringError} from '../../contract/errors';
import {systemAccess} from './system-access';
export async function loadDesignSystem(id:unknown,actor:AuthoringActor|undefined,deps:DesignAuthoringDependencies){try{
 const access=systemAccess(id,actor,'read',deps),saved=await access.systems.repository.load(access.id);
 return ok(saved??{designSystemId:access.id,revision:0,settings:access.systems.definitions.find(d=>d.id===access.id)!.settings??null});
}catch(cause){return err(asAuthoringError(cause));}}
