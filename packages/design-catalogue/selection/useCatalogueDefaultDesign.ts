import {useDesignRegistry} from '@kanbien/design-system';
import {catalogueDesignRegistry} from '../registry.js';
import {isDesignId,type DesignId} from '../01.tokens/generated/design-ids.js';
import {LayoutInputError} from '../validation.js';

export function useCatalogueDefaultDesign():DesignId {
 const registry=useDesignRegistry()??catalogueDesignRegistry;
 if(!isDesignId(registry.defaultDesign))throw new LayoutInputError('design.unsupported');
 return registry.defaultDesign;
}
