import type {DesignRegistry} from '@kanbien/design-system';
import type {RuntimeColourDefinition,RuntimeColourwayDefinition} from '@kanbien/design-system/colour';
/** Existing governed product foundations on which this panel-only publication operates. */
export interface PublishedDesignFoundation {
 readonly registry:DesignRegistry;
 readonly design:string;
 readonly colours:RuntimeColourDefinition|RuntimeColourwayDefinition;
}
