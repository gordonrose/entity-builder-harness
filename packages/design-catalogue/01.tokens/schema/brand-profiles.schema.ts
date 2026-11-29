import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";
import { isFontProfileId } from "./font-families.schema.js";
import { typographyLiteral } from "./typography.schema.js";
import type { CatalogueFont } from "./font-catalogue.schema.js";
import type { TypographyPreset } from "./typography-presets.schema.js";

import { brandAxes } from "./brand-axes.js";
export { brandAxes } from "./brand-axes.js";
export const brandPositionLabel = (value: string): string => value === "neutral" ? "Neutral" : value.startsWith("leans-") ? "Leans " + value.slice(6) : value[0]!.toUpperCase() + value.slice(1);
export const brandIsEmotional = (value: string) => value === "emotional" || value === "leans-emotional";
export interface BrandPairing { id: string; label: string; heading: string; body: string; banner?: string; bannerWeight?: number; recommended?: boolean; rationale?: string }
export interface BrandProfile {
  schema: "kanbien.brand-profile/v1" | "kanbien.brand-profile/v4"; id: string; label: string; description: string;
  spectra: Record<keyof typeof brandAxes, string>;
  defaultPairing: string; pairings: BrandPairing[]; defaultPreset: string; allowedPresets: string[];
  headingWeight: number; allowedHeadingWeights: number[]; headingTracking: string; bodyLeading: number;
}
const fail = (code: "brand.shape" | "brand.coverage" | "brand.reference" | "brand.constraint") => {
  throw new DesignConfigurationError(code, "brand-profiles");
};
export function validateBrandRegistry(raw: unknown): string[] {
  const root = objectRecord(raw, "brand-registry");
  exactKeys(root, ["schema", "profiles", "recipes"], "brand-registry");
  if ((root.schema !== "kanbien.brand-profile-sources/v2" || root.recipes !== "spectrum-recipes.json") || !Array.isArray(root.profiles) || root.profiles.length !== 16) return fail("brand.coverage");
  const ids = root.profiles;
  if (ids.some(id => !isFontProfileId(id)) || new Set(ids).size !== 16) return fail("brand.coverage");
  return ids as string[];
}
export function validateBrandProfiles(raw: unknown[], ids: string[], catalogue: CatalogueFont[], presets: TypographyPreset[]): BrandProfile[] {
  return validateProfiles(raw, ids, catalogue, presets, false);
}
export function validateLegacyBrandProfiles(raw: unknown[], ids: string[], catalogue: CatalogueFont[], presets: TypographyPreset[]): BrandProfile[] {
  return validateProfiles(raw, ids, catalogue, presets, true);
}
function validateProfiles(raw: unknown[], ids: string[], catalogue: CatalogueFont[], presets: TypographyPreset[], legacy: boolean): BrandProfile[] {
  const count = legacy ? 16 : 625;
  if (raw.length !== count || ids.length !== count || new Set(ids).size !== count) return fail("brand.coverage");
  const combinations = new Set<string>();
  const seen = new Set<string>();
  const fonts = new Map(catalogue.map(font => [font.id, font]));
  const profiles = raw.map((value, index) => {
    const profile = objectRecord(value, "brand-profiles");
    exactKeys(profile, ["schema", "id", "label", "description", "spectra", "defaultPairing", "pairings",
      "defaultPreset", "allowedPresets", "headingWeight", "allowedHeadingWeights", "headingTracking", "bodyLeading"], "brand-profiles");
    if (profile.schema !== (legacy ? "kanbien.brand-profile/v1" : "kanbien.brand-profile/v4") || profile.id !== ids[index] || !isFontProfileId(profile.id) || seen.has(profile.id))
      return fail("brand.reference");
    seen.add(profile.id);
    if (typeof profile.label !== "string" || (profile.label.length < 1 || profile.label.length > 180 || /[<>\u0000-\u001f]/.test(profile.label)) ||
      typeof profile.description !== "string" || profile.description.length < 1 || profile.description.length > (legacy ? 240 : 1200) ||
      /[<>\u0000-\u001f]/.test(profile.description)) return fail("brand.shape");
    const spectra = objectRecord(profile.spectra, "brand-profiles.spectra");
    exactKeys(spectra, Object.keys(brandAxes), "brand-profiles.spectra");
    const combination = Object.entries(brandAxes).map(([axis, ends]) => {
      const chosen = spectra[axis];
      if (!(legacy ? [ends[0], ends[4]] : ends).some(end => end === chosen)) return fail("brand.coverage");
      return chosen;
    }).join("/");
    if (combinations.has(combination)) return fail("brand.coverage");
    combinations.add(combination);
    if (!Array.isArray(profile.pairings) || profile.pairings.length < 1 || profile.pairings.length > 8) return fail("brand.shape");
    const pairingIds = new Set<string>();
    const pairings = profile.pairings.map(rawPairing => {
      const pairing = objectRecord(rawPairing, "brand-profiles.pairing");
      exactKeys(pairing, legacy ? ["id", "label", "heading", "body"] : ["id", "label", "heading", "body", "banner", "bannerWeight", "recommended", "rationale"], "brand-profiles.pairing");
      if (!legacy && (typeof pairing.recommended !== "boolean" || typeof pairing.rationale !== "string" ||
        pairing.rationale.length < 1 || pairing.rationale.length > 1400 || /[<>\u0000-\u001f]/.test(pairing.rationale))) return fail("brand.shape");
      if (!isFontProfileId(pairing.id, 102) || pairingIds.has(pairing.id) ||
        typeof pairing.label !== "string" || pairing.label.length < 1 || pairing.label.length > 100 ||
        typeof pairing.heading !== "string" || typeof pairing.body !== "string" ||
        !fonts.has(pairing.heading) || !fonts.has(pairing.body)) return fail("brand.reference");
      if (!legacy) for (const role of ["banner"] as const) {
        const font=typeof pairing[role]==="string" ? fonts.get(pairing[role]) : undefined;
        const weight=pairing[role+"Weight"];
        if(!font || typeof weight!=="number" || !font.weights.includes(weight) || !font.styles.includes("normal") ||
          (pairing.recommended && font.delivery!=="bundled")) return fail("brand.reference");
      }
      pairingIds.add(pairing.id);
      return pairing as unknown as BrandPairing;
    });
    if (!legacy && (pairings.filter(pair => pair.recommended).length < 3 ||
      pairings.filter(pair => pair.recommended).some(pair => pair.heading === pair.body || fonts.get(pair.heading)!.delivery !== "bundled" || fonts.get(pair.body)!.delivery !== "bundled") ||
      new Set(pairings.filter(pair => pair.recommended).map(pair => pair.heading + "/" + pair.body)).size < 3)) return fail("brand.reference");
    if (typeof profile.defaultPairing !== "string" || !pairingIds.has(profile.defaultPairing) ||
      (!legacy && !pairings.find(pair=>pair.id===profile.defaultPairing)?.recommended) ||
      !Array.isArray(profile.allowedPresets) || profile.allowedPresets.length < 1 || profile.allowedPresets.length > (legacy ? 3 : 4) ||
      new Set(profile.allowedPresets).size !== profile.allowedPresets.length ||
      profile.allowedPresets.some(id => !presets.some(preset => preset.id === id)) ||
      !profile.allowedPresets.includes(profile.defaultPreset)) return fail("brand.reference");
    const weight = typographyLiteral("fontWeight", profile.headingWeight, "brand-profiles.weight");
    const tracking = String(typographyLiteral("letterSpacing", profile.headingTracking, "brand-profiles.tracking"));
    if (typeof weight !== "number" || !Array.isArray(profile.allowedHeadingWeights) || profile.allowedHeadingWeights.length < 1 ||
      profile.allowedHeadingWeights.length > 3 || new Set(profile.allowedHeadingWeights).size !== profile.allowedHeadingWeights.length ||
      !profile.allowedHeadingWeights.includes(weight) ||
      profile.allowedHeadingWeights.some(value => typeof value !== "number" || typographyLiteral("fontWeight", value, "brand-profiles.weight") !== value) ||
      typeof profile.bodyLeading !== "number" || !Number.isFinite(profile.bodyLeading) || profile.bodyLeading < 1.55 || profile.bodyLeading > 1.75)
      return fail("brand.constraint");
    for (const pairing of pairings) {
      const heading = fonts.get(pairing.heading)!;
      if (!heading.styles.includes("normal") || profile.allowedHeadingWeights.some(value => !heading.weights.includes(value as number)))
        throw new DesignConfigurationError("catalogue.capability", "brand-profiles.heading");
      const body = fonts.get(pairing.body)!;
      if (!body.weights.includes(400) || !body.weights.includes(700) || !body.styles.includes("normal") ||
        (brandIsEmotional(String(spectra.motivation)) && !body.styles.includes("italic")))
        throw new DesignConfigurationError("catalogue.capability", "brand-profiles.body");
    }
    for (const id of ["system-mono", "system-sans"]) {
      const font = fonts.get(id);
      if (!font || !font.weights.includes(id === "system-mono" ? 400 : 700) || !font.styles.includes("normal"))
        throw new DesignConfigurationError("catalogue.capability", "brand-profiles.support");
    }
    return { ...profile, pairings, headingWeight: weight, headingTracking: tracking } as unknown as BrandProfile;
  });
  if (combinations.size !== count) return fail("brand.coverage");
  return profiles;
}
export interface BrandSelection { profile: string; pairing: string; preset: string }
export function validateBrandSelection(raw: unknown, profiles: readonly BrandProfile[]): BrandSelection {
  const selection = objectRecord(raw, "brand-selection");
  exactKeys(selection, ["profile", "pairing", "preset"], "brand-selection");
  const profile = profiles.find(profile => profile.id === selection.profile);
  if (!profile || typeof selection.pairing !== "string" || typeof selection.preset !== "string" ||
    !profile.pairings.some(pairing => pairing.id === selection.pairing) || !profile.allowedPresets.includes(selection.preset))
    return fail("brand.reference");
  return selection as unknown as BrandSelection;
}
export const brandProfilesFieldGuide = {
  registry: "Explicit brand-profile-sources/v2, sixteen retained legacy IDs and confined spectrum-recipes.json; expansion emits 625 profiles.",
  spectra: "Exactly four five-position axes; every combination occurs once. Neutral and leaning positions are explicit, never interpolation.",
  pairings: "3..8 unique named coordinated banner/heading/body sets; at least three distinct bundled recommendations with rationale. Identity fields reject; legacy alternatives are labelled.",
  presets: "1..4 known preset IDs; defaultPreset must belong. Existing extreme selections remain valid.",
  constraints: "Heading weight set (1..3 catalogue-supported requests), tracking (-0.05..0.2em), body leading 1.55..1.75.",
  selection: "Exactly profile, pairing and preset, all members of the selected profile.",
} as const;
