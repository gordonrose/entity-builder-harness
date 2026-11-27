import {defineProductFrontend} from "@kanbien/platform-contracts/frontend";
import {designCatalogueAppManifest} from "@kanbien/design-system-authoring-frontend";
export const designCatalogueProductManifest={productId:"design-system-catalogue",displayName:"Design-system catalogue",frontendApps:[
 defineProductFrontend({productId:"design-system-catalogue",app:designCatalogueAppManifest,entryModule:"@kanbien/product-design-system-catalogue/browser"}),
]} as const;
