import type {DesignSelection} from '@kanbien/design-system-contracts';
/** Public published-data access supplied by composition, never a private feature repository. */
export interface PublishedDesignSource {read(selection:DesignSelection):Promise<unknown|null>;readSystem?:(selection:import('@kanbien/design-system-contracts/design-system').DesignSystemSelection)=>Promise<unknown|null>}
