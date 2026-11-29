import {defineDesignRegistry} from "@kanbien/design-system";
import {designOptions} from "@kanbien/design-catalogue/selection";
import {regionTemplates} from "@kanbien/design-catalogue/regions";
import {shellTemplates} from "@kanbien/design-catalogue/shells";
// Product-owned selection of the catalogue's current layout fixtures.
const allowedShells=new Set(["editorial","dashboard"]);
export const designRegistry=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v3",productId:"design-system-catalogue",defaultDesign:"design-one",
 designs:designOptions.map(d=>({...d,regions:Object.fromEntries(regionTemplates.map(t=>[t.id,t.policy])),shells:Object.fromEntries(shellTemplates.filter(t=>allowedShells.has(t.id)&&t.version===4).map(t=>[t.id,t.policy]))}))} as const);
