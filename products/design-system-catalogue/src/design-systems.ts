import {designRegistry} from '../design/registry';
import initial from '../design/design-one.settings.json';
import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';
/** Existing product defaults seed working copies, not app-specific ownership. */
export const designSystemDefinitions=designRegistry.designs.map(d=>({id:d.id,label:d.label,...(d.id==='design-one'?{settings:validateDesignSettings(initial)}:{})}));
