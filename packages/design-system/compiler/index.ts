// Explicit build-time entry; no app/catalogue/React imports.
export * from "../01.tokens/schema/tokens.schema.js";
export * from "../01.tokens/schema/layout.schema.js";
export * from "../01.tokens/schema/font-families.schema.js";
export * from "../01.tokens/schema/typography.schema.js";
export * from "../02.resolvers/resolveDesign.js";
export * from "../02.resolvers/resolveTypography.js";
export * from "../01.tokens/schema/region-sizing.schema.js";
export * from "../02.resolvers/resolveRegionSizing.js";
export * from "../01.tokens/schema/shell-layout.schema.js";
export * from "../colour/index.js";
export * from '../01.tokens/schema/actions.schema.js';
export * from '../02.resolvers/resolveActions.js';
export {compileShadows,shadowVariables,validateShadows,defaultShadowPolicy,type ShadowPolicy} from '../contracts.js';
