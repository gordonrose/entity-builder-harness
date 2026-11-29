import {ColourInputError, colourRecord} from "@kanbien/design-system/colour";
import {namedColourCategories,categoryConfig,type NamedColourCategory} from './category-config.js';
import {classifyColourCategory,selectColourCategory,type CategoryClassification} from './classify-category.js';
import {validateColourClassification,type ColourClassification} from './classify-colour.js';
import {toneIds} from './classification-config.js';

export {namedColourCategories,type NamedColourCategory} from './category-config.js';
export interface NamedColour { readonly name: string; readonly hex: string; readonly category: NamedColourCategory; readonly classification?: ColourClassification; readonly categoryScores?: CategoryClassification["categoryScores"]; readonly categoryMargin?: number }
export interface NamedColourCatalogue {
  readonly schema: "kanbien.named-colours/v1";
  readonly source: {readonly repository: string; readonly revision: string; readonly dataSha256: string; readonly license: "MIT"; readonly licenseText: string};
  readonly classification: {readonly version: "oklch-buckets-v1" | "perceptual-categories-v1"; readonly description: string};
  readonly categories: readonly {readonly id: NamedColourCategory; readonly label: string; readonly count: number}[];
  readonly colours: readonly NamedColour[];
}
export const legacyNamedColourClassification = Object.freeze({
  version: "oklch-buckets-v1",
  description: "Local HEX-based OKLCH browsing buckets, not source-supplied categories or mood ratings. Black: L <= .25. White: L >= .96 and C <= .035. Grey: C <= .03. Brown: hue [25,100), L < .65, C < .14. Pink: hue >=325 or <40, L >= .72. Other hues: red <40 or >=345; orange <75; yellow <115; green <195; blue <285; purple otherwise. Rules apply in that order. Boundaries are project choices, not universal colour-name definitions."
} as const);

export const namedColourClassification = Object.freeze({version:categoryConfig.version,description:categoryConfig.description});
export function classifyNamedColour(raw:string):NamedColourCategory {return classifyColourCategory(raw).category;}

/** Small generated card index. Complete measurements remain in the download. */
export interface NamedColourIndex extends Omit<NamedColourCatalogue,'schema'|'colours'> {
  readonly schema:'kanbien.named-colours-index/v2';
  readonly colours:readonly (Pick<NamedColour,'name'|'hex'|'category'> & {
    readonly lightness:number;
    readonly tone:ColourClassification['tone'];
  })[];
}
export function validateNamedColourIndex(raw:unknown):NamedColourIndex {return validateAsset(raw,true) as NamedColourIndex;}
export function validateNamedColours(raw:unknown):NamedColourCatalogue {return validateAsset(raw,false) as NamedColourCatalogue;}

/** Validate the downloaded local asset before using HEX values in swatch styles. */
function validateAsset(raw:unknown,index:boolean):NamedColourCatalogue|NamedColourIndex {
  const p = colourRecord(raw, ["schema", "source", "classification", "categories", "colours"]);
  const source = colourRecord(p.source, ["repository", "revision", "dataSha256", "license", "licenseText"]);
  const classification = colourRecord(p.classification, ["version", "description"]);
  const method=classification.version===legacyNamedColourClassification.version?legacyNamedColourClassification:namedColourClassification;
  const scored=method===namedColourClassification&&!index;
  if (p.schema !== (index?'kanbien.named-colours-index/v2':'kanbien.named-colours/v1') || source.repository !== "https://github.com/meodai/color-names" ||
      typeof source.revision !== "string" || !/^[a-f0-9]{40}$/.test(source.revision) ||
      typeof source.dataSha256 !== "string" || !/^[a-f0-9]{64}$/.test(source.dataSha256) || source.license !== "MIT" ||
      typeof source.licenseText !== "string" || !source.licenseText.startsWith("MIT License") || source.licenseText.length > 5000 ||
      classification.version !== method.version || classification.description !== method.description || (index && method !== namedColourClassification) ||
      !Array.isArray(p.colours) || !p.colours.length || p.colours.length > 100000 || !Array.isArray(p.categories) || p.categories.length !== 11) throw new ColourInputError();
  const names = new Set<string>();
  const enriched = !index && typeof p.colours[0] === 'object' && p.colours[0] !== null && 'classification' in p.colours[0];
  if(scored&&!enriched)throw new ColourInputError();
  const counts = Object.fromEntries(namedColourCategories.map(id => [id, 0])) as Record<NamedColourCategory, number>;
  const colours = p.colours.map(rawColour => {
    const entry = colourRecord(rawColour, ["name", "hex", "category", ...(index?['lightness','tone']:[]), ...(enriched?['classification']:[]),...(scored?['categoryScores','categoryMargin']:[])]);
    if (typeof entry.name !== "string" || !entry.name.trim() || entry.name !== entry.name.trim() || entry.name.length > 240 || /[<>\x00-\x1f]/.test(entry.name) ||
        typeof entry.hex !== "string" || !/^#[a-f0-9]{6}$/.test(entry.hex) || names.has(entry.name) || !namedColourCategories.includes(entry.category as NamedColourCategory)) throw new ColourInputError();
    names.add(entry.name);
    const category = entry.category as NamedColourCategory;
    const scores=scored?selectColourCategory(entry.categoryScores):undefined;
    let browsing: {lightness:number;tone:ColourClassification['tone']}|undefined;
    if(index){
      const tone=colourRecord(entry.tone,[...toneIds]);
      for(const value of [entry.lightness,...toneIds.map(id=>tone[id])]){
        if(typeof value!=='number'||!Number.isFinite(value)||value<0||value>1)throw new ColourInputError();
      }
      browsing={lightness:entry.lightness as number,tone:Object.freeze({...tone}) as ColourClassification['tone']};
    }
    if(scores && (scores.category!==category || scores.categoryMargin!==entry.categoryMargin || namedColourCategories.some(id=>scores.categoryScores[id]!== (entry.categoryScores as Record<string,number>)[id])))throw new ColourInputError();
    counts[category]++;
    return Object.freeze({name: entry.name, hex: entry.hex, category, ...browsing, ...(scores?{categoryScores:scores.categoryScores,categoryMargin:scores.categoryMargin}:{}), ...(enriched?{classification:validateColourClassification(entry.classification)}:{})});
  });
  const categories = p.categories.map((rawCategory, index) => {
    const v = colourRecord(rawCategory, ["id", "label", "count"]), id = namedColourCategories[index]!;
    if (v.id !== id || v.label !== id[0]!.toUpperCase() + id.slice(1) || v.count !== counts[id]) throw new ColourInputError();
    return Object.freeze({id, label: v.label as string, count: counts[id]});
  });
  // The index branch above requires tone/lightness on every row; the full branch
  // instead validates measurements. TypeScript cannot correlate that boolean
  // with the mapped rows, so narrow the validated discriminated result here.
  return Object.freeze({schema: index?"kanbien.named-colours-index/v2":"kanbien.named-colours/v1", source: Object.freeze({...source}) as unknown as NamedColourCatalogue["source"], classification: method, categories: Object.freeze(categories), colours: Object.freeze(colours)}) as NamedColourCatalogue|NamedColourIndex;
}
