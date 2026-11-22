import {defineProductFrontend} from "@kanbien/platform-contracts/frontend";
import {designSystemBrochureAppManifest} from "@kanbien/app-design-system-brochure";
/** Browser metadata has its own public entry; server composition never imports it. */
export const kanbienPlatformFrontendManifest={productId:"kanbien-platform",displayName:"Kanbien Platform",frontendApps:[
 defineProductFrontend({productId:"kanbien-platform",app:designSystemBrochureAppManifest,entryModule:"@kanbien/product-kanbien-platform-frontend/brochure"}),
]} as const;
