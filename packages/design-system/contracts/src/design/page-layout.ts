import {LayoutInputError} from "./validation.js";
import {regionId,validateRegionSizing,regionSizingVariables,type RegionSizingPolicy} from "./region-sizing.js";
export const pageDimensionKeys=["gutter","columnGap","rowGap","readingMax","wideMax","sectionSpace","cardPadding"] as const;
export const pagePolicyKeys=[...pageDimensionKeys,"placement","hero"] as const;
export type PageDimension=typeof pageDimensionKeys[number];
export type PageHero=Extract<RegionSizingPolicy,{mode:"viewport-minimum"}>;
export type PageLayoutPolicy=Readonly<Record<PageDimension,string>>&{readonly schema:"kanbien.page-layout/v1";readonly placement:"start"|"center";readonly hero:PageHero};
export interface RuntimePageLayoutDefinition {readonly schema:"kanbien.runtime-page-layout/v1";readonly productId:string;readonly designId:string;readonly direction:string;readonly variant:string;readonly policy:PageLayoutPolicy}
const fail=():never=>{throw new LayoutInputError("layout.page");};
function closed(raw:unknown,keys:readonly string[]):Record<string,unknown>{if(!raw||typeof raw!=="object"||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw))||Object.keys(raw).length!==keys.length||Object.keys(raw).some(k=>!keys.includes(k)))return fail();return raw as Record<string,unknown>;}
function rem(raw:unknown,min:number,max:number){if(typeof raw!=="string"||raw.length>20||!/^(0|[1-9]\d*)(\.\d+)?rem$/.test(raw)||Number.parseFloat(raw)<min||Number.parseFloat(raw)>max)return fail();return raw;}
export function validatePageLayout(raw:unknown):PageLayoutPolicy {
 const p=closed(raw,["schema",...pagePolicyKeys]);if(p.schema!=="kanbien.page-layout/v1"||!(["start","center"] as unknown[]).includes(p.placement))return fail();
 const values=Object.fromEntries(pageDimensionKeys.map(k=>[k,rem(p[k],k==="readingMax"?32:k==="wideMax"?48:0.5,k==="readingMax"?48:k==="wideMax"?120:8)])) as Record<PageDimension,string>;
 if(Number.parseFloat(values.readingMax)>Number.parseFloat(values.wideMax)||Number.parseFloat(values.sectionSpace)<Number.parseFloat(values.cardPadding))return fail();
 let hero:RegionSizingPolicy;try{hero=validateRegionSizing(p.hero);}catch{return fail();}if(hero.mode!=="viewport-minimum"||hero.viewport!=="small"||hero.padding!=="0rem")return fail();
 return Object.freeze({schema:"kanbien.page-layout/v1",...values,placement:p.placement as "start"|"center",hero:Object.freeze(hero)});
}
export function pageLayoutVariables(raw:unknown){const p=validatePageLayout(raw);return Object.freeze({
 "--ds-layout-page-gutter":p.gutter,"--ds-container-padding-inline":p.gutter,
 "--ds-layout-grid-column-gap":p.columnGap,"--ds-layout-grid-row-gap":p.rowGap,
 "--ds-layout-container-reading-max":p.readingMax,"--ds-layout-container-wide-max":p.wideMax,
 "--ds-container-maximum-reading":p.readingMax,"--ds-container-maximum-wide":p.wideMax,
 "--ds-page-section-space":p.sectionSpace,"--ds-page-card-padding":p.cardPadding,
 "--ds-page-hero-minimum":regionSizingVariables(p.hero)["--ds-region-minimum"],
 });}
export function defineRuntimePageLayout(raw:unknown):RuntimePageLayoutDefinition {
 const p=closed(raw,["schema","productId","designId","direction","variant","policy"]);if(p.schema!=="kanbien.runtime-page-layout/v1"||![p.productId,p.designId,p.direction,p.variant].every(regionId))return fail();
 return Object.freeze({schema:"kanbien.runtime-page-layout/v1",productId:p.productId as string,designId:p.designId as string,direction:p.direction as string,variant:p.variant as string,policy:validatePageLayout(p.policy)});
}
export const pageLayoutFieldGuide={dimensions:"Complete rem dimensions; spacing0.5..8, reading32..48, wide48..120. reading<=wide; sectionSpace>=cardPadding.",hero:"Content-growing viewport-minimum using small viewport, bounded floor/cap and zero internal padding; sections own space.",selection:"Selected runtime literal definition matches provider product/design. No catalogue data or arbitrary CSS in production."} as const;

export {LayoutInputError} from "./validation.js";
export const pageSectionDefaults=Object.freeze({variant:'section',width:'wide',heroAlignment:'start',storyWidth:'wide'} as const);
