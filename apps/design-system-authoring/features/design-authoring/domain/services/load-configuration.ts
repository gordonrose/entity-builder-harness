import {ok,err} from '@kanbien/core/shared';
import {panelBaselineReference} from '@kanbien/design-system-contracts';
import {configurationKey} from '../../contract/schemas';
import {asAuthoringError} from '../../contract/errors';
import type {AuthoringActor} from '../../contract/types';
import {requireAccess,type DesignAuthoringDependencies} from './dependencies';
export async function loadConfiguration(raw:unknown,actor:AuthoringActor|undefined,deps:DesignAuthoringDependencies){try{const key=configurationKey(raw);requireAccess(actor,key,'read',deps);return ok(await deps.repository.load(key)??{...key,revision:0,capability:'surface.side-panel' as const,capabilityVersion:1 as const,baseline:panelBaselineReference,settings:{}});}catch(cause){return err(asAuthoringError(cause));}}
