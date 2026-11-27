import {defineProductFrontend} from '@kanbien/platform-contracts/frontend';
import {entitySmokeFrontendManifest} from '@kanbien/app-entity-smoke-frontend';
export const entitySmokeProductFrontend=defineProductFrontend({productId:'kanbien-platform',app:entitySmokeFrontendManifest,entryModule:'@kanbien/product-kanbien-platform-frontend/browser'});
