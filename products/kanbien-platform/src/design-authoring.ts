import {createDesignAuthoringApp,type DesignAuthoringDependencies} from '@kanbien/app-design-system-authoring';
import {createPublishedDesignApp} from '@kanbien/platform-designs';
import {entitySmokeApp} from '@kanbien/app-entity-smoke';
/** Opt-in product composition. Existing default server applications remain unchanged. */
export function createKanbienDesignAuthoringApps(dependencies:DesignAuthoringDependencies){return [createDesignAuthoringApp(dependencies),createPublishedDesignApp({read:selection=>dependencies.repository.readPublished(selection),...(dependencies.designSystems?{readSystem:selection=>dependencies.designSystems!.repository.readPublished(selection)}:{})}),entitySmokeApp] as const;}
