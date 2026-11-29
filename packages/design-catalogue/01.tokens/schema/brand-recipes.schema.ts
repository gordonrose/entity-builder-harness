import { DesignConfigurationError, objectRecord, exactKeys } from "./tokens.schema.js";
import { typographyLiteral } from "./typography.schema.js";
import { brandAxes, brandIsEmotional } from "./brand-profiles.schema.js";
import type { CatalogueFont } from "./font-catalogue.schema.js";
import type { TypographyPreset } from "./typography-presets.schema.js";

export interface BrandRecipes {
  schema: "kanbien.brand-recipes/v4";
  marketingRecipes: {character: string; relationship: string; quietBanner: string[]; displayBanner: string[]}[];
  marketingWeights: Record<string,number>;
  pairingOrderPreference: number[][];
  axisIntent: Record<keyof typeof brandAxes, string[]>;
  fontIntent: Record<string, string>;
  headingRecipes: {character: string; relationship: string; quiet: string[]; display: string[]; headingTracking?: string}[];
  emotionalHeadingRecipes: BrandRecipes["headingRecipes"];
  bodyRecipes: {motivation: string; relationship: string; fonts: string[]}[];
  expressionMetrics: {defaultPreset: string; allowedPresets: string[]; headingWeight: number}[];
  relationshipMetrics: {headingTracking: string; bodyLeading: number}[];
}
const fail = (): never => { throw new DesignConfigurationError("brand.shape", "brand-recipes"); };
function text(value: unknown, max = 300): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= max && !/[<>\u0000-\u001f]/.test(value);
}
export function validateBrandRecipes(raw: unknown, catalogue: readonly CatalogueFont[], presets: readonly TypographyPreset[]): BrandRecipes {
  const root = objectRecord(raw, "brand-recipes");
  exactKeys(root, ["schema","marketingRecipes","marketingWeights","pairingOrderPreference","axisIntent","fontIntent","headingRecipes","emotionalHeadingRecipes","bodyRecipes","expressionMetrics","relationshipMetrics"], "brand-recipes");
  if (root.schema !== "kanbien.brand-recipes/v4") return fail();
  const orders=root.pairingOrderPreference;
  if(!Array.isArray(orders)||orders.length!==6||new Set(orders.map(order=>Array.isArray(order)?order.join("/"):"")).size!==6) return fail();
  for(const order of orders) if(!Array.isArray(order)||order.length!==3||new Set(order).size!==3||
    order.some(index=>typeof index!=="number"||!Number.isInteger(index)||index<0||index>2)) return fail();
  const intents = objectRecord(root.axisIntent, "brand-recipes.axis-intent");
  exactKeys(intents, Object.keys(brandAxes), "brand-recipes.axis-intent");
  for (const key of Object.keys(brandAxes)) {
    const values = intents[key];
    if (!Array.isArray(values) || values.length !== 5 || values.some(value => !text(value))) return fail();
  }
  const fontIntent = objectRecord(root.fontIntent, "brand-recipes.font-intent");
  const fonts = new Map(catalogue.map(font => [font.id,font]));
  if (Object.keys(fontIntent).length !== fonts.size || Object.entries(fontIntent).some(([id,value]) => !fonts.has(id) || !text(value))) return fail();
  const marketingWeights = objectRecord(root.marketingWeights, "brand-recipes.marketing-weights");
  const bundled = catalogue.filter(font=>font.delivery==="bundled");
  if (Object.keys(marketingWeights).length !== bundled.length ||
    Object.entries(marketingWeights).some(([id,weight])=>!bundled.some(font=>font.id===id && typeof weight==="number" && font.weights.includes(weight) && font.styles.includes("normal")))) return fail();
  if (!Array.isArray(root.marketingRecipes) || root.marketingRecipes.length !== 25) return fail();
  const marketingCells = new Set<string>();
  for (const raw of root.marketingRecipes) {
    const cell=objectRecord(raw,"brand-recipes.marketing");
    exactKeys(cell,["character","relationship","quietBanner","displayBanner"],"brand-recipes.marketing");
    if (!(brandAxes.character as readonly unknown[]).includes(cell.character) ||
      !(brandAxes.relationship as readonly unknown[]).includes(cell.relationship)) return fail();
    const key=String(cell.character)+"/"+String(cell.relationship);
    if(marketingCells.has(key)) return fail();
    marketingCells.add(key);
    for(const field of ["quietBanner","displayBanner"]) trio(cell[field]);
  }
  function trio(raw: unknown, reading = false, emotional = false): void {
    if (!Array.isArray(raw) || raw.length !== 3 || new Set(raw).size !== 3) return fail();
    for (const id of raw) {
      const font = typeof id === "string" ? fonts.get(id) : undefined;
      if (!font || font.delivery !== "bundled" || !font.styles.includes("normal") ||
        (reading && (!font.weights.includes(400) || !font.weights.includes(700) || (emotional && !font.styles.includes("italic"))))) return fail();
    }
  }
  function cells(raw: unknown, left: "character" | "motivation", heading: boolean): void {
    if (!Array.isArray(raw) || raw.length !== 25) return fail();
    const seen = new Set<string>();
    for (const value of raw) {
      const cell = objectRecord(value, "brand-recipes.cell");
      exactKeys(cell, heading ? [left,"relationship","quiet","display","headingTracking"] : [left,"relationship","fonts"], "brand-recipes.cell");
      if (!(brandAxes[left] as readonly unknown[]).includes(cell[left]) ||
        !(brandAxes.relationship as readonly unknown[]).includes(cell.relationship)) return fail();
      const key = String(cell[left]) + "/" + String(cell.relationship);
      if (seen.has(key)) return fail();
      seen.add(key);
      if (heading) {
        trio(cell.quiet);trio(cell.display);
        if(Object.hasOwn(cell,"headingTracking")) typographyLiteral("letterSpacing",cell.headingTracking,"brand-recipes.heading-tracking");
      }
      else trio(cell.fonts,true,brandIsEmotional(String(cell[left])));
    }
  }
  cells(root.headingRecipes,"character",true);
  cells(root.emotionalHeadingRecipes,"character",true);
  cells(root.bodyRecipes,"motivation",false);
  if (!Array.isArray(root.expressionMetrics) || root.expressionMetrics.length !== 5 ||
    !Array.isArray(root.relationshipMetrics) || root.relationshipMetrics.length !== 5) return fail();
  for (const rawMetric of root.expressionMetrics) {
    const metric = objectRecord(rawMetric,"brand-recipes.expression");
    exactKeys(metric,["defaultPreset","allowedPresets","headingWeight"],"brand-recipes.expression");
    if (!Array.isArray(metric.allowedPresets) || metric.allowedPresets.length < 1 || metric.allowedPresets.length > 3 ||
      new Set(metric.allowedPresets).size !== metric.allowedPresets.length || !metric.allowedPresets.includes(metric.defaultPreset) ||
      metric.allowedPresets.some(id => !presets.some(preset => preset.id === id)) ||
      typeof metric.headingWeight !== "number") return fail();
    typographyLiteral("fontWeight",metric.headingWeight,"brand-recipes.weight");
  }
  for (const rawMetric of root.relationshipMetrics) {
    const metric = objectRecord(rawMetric,"brand-recipes.relationship");
    exactKeys(metric,["headingTracking","bodyLeading"],"brand-recipes.relationship");
    if (typeof metric.headingTracking !== "string" || typeof metric.bodyLeading !== "number" ||
      !Number.isFinite(metric.bodyLeading) || metric.bodyLeading < 1.55 || metric.bodyLeading > 1.75) return fail();
    typographyLiteral("letterSpacing",metric.headingTracking,"brand-recipes.tracking");
  }
  return root as unknown as BrandRecipes;
}
export const brandRecipesFieldGuide = {
  source: "Exact v4 recipe envelope. Required tables have all 25 cells; no inference or missing-cell fallback. Identity choices reject.",
  axisIntent: "Five bounded descriptions per code-owned axis, in left-to-right positional order.",
  fontIntent: "One bounded creative explanation per catalogue font; not a licensing or accessibility assertion.",
  headingRecipes: "Two complete character x relationship tables: general and emotional extreme, each with three quiet/display choices; optional bounded headingTracking supports script companions.",
  pairingOrderPreference: "All six distinct permutations of three reading slots, in authored preference order; first conflict-free order gives two different families per recommendation.",
  bodyRecipes: "Motivation x relationship cells, each with three distinct reading fonts; emotional leaning and extreme require actual italic.",
  marketing: "Complete character x relationship cells, each with three quiet/display banner choices; explicit supplied weight per bundled font.",
  metrics: "Five expression choices and five relationship choices; weights, presets, tracking and leading use existing owners.",
} as const;
