import {ok,err} from '@kanbien/core/shared';
import type {AuthoringActor} from '../../contract/types';
import type {DesignAuthoringDependencies} from './dependencies';
import {asAuthoringError,authoringError} from '../../contract/errors';
import {systemAccess} from './system-access';
export async function publishDesignSystem(id:unknown,raw:unknown,actor:AuthoringActor|undefined,deps:DesignAuthoringDependencies){try{
 const access=systemAccess(id,actor,'publish',deps),p=raw as Record<string,unknown>|null;
 if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length!==1||!Number.isSafeInteger(p.expectedRevision)||(p.expectedRevision as number)<1)throw authoringError('invalid');
 const value=await access.systems.repository.publish(access.id,p.expectedRevision as number,access.actor.id,deps.clock.now().toISOString());return value?ok(value):err(authoringError('conflict'));
}catch(cause){return err(asAuthoringError(cause));}}
