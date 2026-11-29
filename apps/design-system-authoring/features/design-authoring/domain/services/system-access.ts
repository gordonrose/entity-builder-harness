import type {AuthoringActor,AuthoringOperation} from '../../contract/types';
import type {DesignAuthoringDependencies} from './dependencies';
import {authoringError} from '../../contract/errors';
import {systemId} from '../../contract/design-system';
export function systemAccess(raw:unknown,actor:AuthoringActor|undefined,operation:AuthoringOperation,deps:DesignAuthoringDependencies){
 const id=systemId(raw),systems=deps.designSystems;
 if(!actor||!systems||!systems.definitions.some(d=>d.id===id)||!deps.authorize(actor,{scope:'design-system',designId:id},operation))throw authoringError('forbidden');
 return {id,actor,systems};
}
