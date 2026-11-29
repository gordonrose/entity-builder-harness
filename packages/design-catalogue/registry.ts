import {defineDesignRegistry} from "@kanbien/design-system";
import {designOptions,defaultDesign} from "./01.tokens/generated/design-ids.js";
/** Unapproved authoring fixtures; a product bootstrap explicitly selects this registry. */
export const catalogueDesignRegistry=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v1",productId:"design-system-catalogue",defaultDesign,designs:designOptions});
