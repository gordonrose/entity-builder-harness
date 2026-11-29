import {panelCapability,panelBaselineReference} from '@kanbien/design-system-contracts';
import type {AuthoringActor} from '../../contract/types';
import type {DesignAuthoringDependencies} from './dependencies';
export function discoverCapability(actor:AuthoringActor,deps:DesignAuthoringDependencies){return {capability:panelCapability,baseline:panelBaselineReference,targets:deps.targetsFor(actor)};}
