import type {Clock} from '@kanbien/core/shared';
import type {DesignAuthoringRepository} from '../../persistence/repository';
import type {AuthoringActor,AuthoringOperation,ConfigurationKey} from '../../contract/types';
import {authoringError} from '../../contract/errors';
export interface DesignAuthoringDependencies {
 readonly designSystems?:{readonly repository:import('../../contract/design-system').DesignSystemRepository;readonly definitions:readonly import('../../contract/design-system').DesignSystemDefinition[]};
 readonly repository:DesignAuthoringRepository;readonly clock:Clock;
 readonly targetsFor:(actor:AuthoringActor)=>readonly string[];
 readonly authorize:(actor:AuthoringActor,key:ConfigurationKey,operation:AuthoringOperation)=>boolean;
}
export function requireAccess(actor:AuthoringActor|undefined,key:ConfigurationKey,operation:AuthoringOperation,deps:DesignAuthoringDependencies){if(!actor||!deps.targetsFor(actor).includes(key.scope)||!deps.authorize(actor,key,operation))throw authoringError('forbidden');return actor;}
