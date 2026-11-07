import {defineDesignRegistry} from "@kanbien/design-system";
import {designOptions} from "@kanbien/design-catalogue";
// Product-owned selection of the catalogue's two unapproved layout fixtures.
export const designRegistry=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v1",productId:"design-system-catalogue",defaultDesign:"design-one",designs:designOptions} as const);
