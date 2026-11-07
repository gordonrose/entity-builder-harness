import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import { typographyFields, typographyRoles, typographyMap, type TypographyToken } from "../01.tokens/schema/typography.schema.js";
import { validateBrandSelection, brandIsEmotional, type BrandProfile, type BrandSelection } from "../01.tokens/schema/brand-profiles.schema.js";
import type { TypographyPreset } from "../01.tokens/schema/typography-presets.schema.js";
import { resolveTypography, type TypographySources } from "./resolveTypography.js";

export function resolveBrandTypography(sources: TypographySources, profiles: BrandProfile[], presets: TypographyPreset[], raw: unknown) {
  const selection = validateBrandSelection(raw, profiles);
  const profile = profiles.find(profile => profile.id === selection.profile)!;
  const pairing = profile.pairings.find(pairing => pairing.id === selection.pairing)!;
  const preset = presets.find(preset => preset.id === selection.preset)!;
  const shared = resolveTypography({ ...sources, overrides: {} });
  const recipe: Record<string, TypographyToken> = {};
  function put(key: string, value: string | number) { recipe[key] = { $type: typographyFields[key]!, $value: value }; }
  put("typography.family.heading", pairing.heading);
  put("typography.family.body", pairing.body);
  for (const role of typographyRoles) {
    const heading = role === "title" || role.startsWith("heading-");
    const headingIndex = role === "title" ? 0 : Number(role.slice(-1));
    const marketing = role === "banner";
    const family = marketing ? pairing[role]! : heading ? pairing.heading : role === "code" || role === "eyebrow" ?
      String(shared.values[`typography.${role}.font-family`]!.$value) : pairing.body;
    put(`typography.${role}.font-family`, family);
    if (marketing) {
      put(`typography.${role}.font-weight`, pairing.bannerWeight!);
      put(`typography.${role}.font-size`, preset.bannerSize);
      put(`typography.${role}.letter-spacing`, "0em");
      put(`typography.${role}.font-style`, "normal");
    }
    if (heading) {
      put(`typography.${role}.font-size`, preset.sizes[headingIndex]!);
      put(`typography.${role}.font-weight`, profile.headingWeight);
      put(`typography.${role}.letter-spacing`, profile.headingTracking);
    }
    put(`typography.${role}.font-kerning`, "{font.kerning.normal}");
    if (["paragraph", "quote", "subtitle"].includes(role)) put(`typography.${role}.line-height`, profile.bodyLeading);
  }
  put("typography.quote.font-style", brandIsEmotional(profile.spectra.motivation) ? "{font.style.italic}" : "{font.style.normal}");
  const baseline = resolveTypography({ ...sources, overrides: recipe });
  const overrides = typographyMap(sources.overrides, "brand-selection.overrides");
  const resolved = resolveTypography({ ...sources, overrides: { ...recipe, ...overrides } });
  for (const key of Object.keys(typographyFields)) {
    const actual = resolved.values[key]!.$value;
    const expected = baseline.values[key]!.$value;
    if (actual === expected) continue;
    const heading = /^typography\.(title|heading-[1-6])\./.test(key);
    const allowedWeight = heading && key.endsWith(".font-weight") && profile.allowedHeadingWeights.includes(actual as number);
    const allowedTracking = heading && key.endsWith(".letter-spacing") && actual === "0em";
    const allowedLeading = ["typography.paragraph.line-height", "typography.quote.line-height", "typography.subtitle.line-height"].includes(key) &&
      typeof actual === "number" && actual >= 1.55 && actual <= 1.75 && Math.abs(actual - profile.bodyLeading) <= 0.050001;
    if (!allowedWeight && !allowedTracking && !allowedLeading) throw new DesignConfigurationError("brand.constraint", "brand-selection.override");
  }
  const overrideVariables = new Set(Object.keys(overrides).map(key => `--ds-${key.replaceAll(".", "-")}`));
  const profileVariables = new Set(Object.keys(recipe).map(key => `--ds-${key.replaceAll(".", "-")}`));
  return { ...resolved, selection, provenance: Object.fromEntries(Object.keys(resolved.variables).map(key => [
    key, overrideVariables.has(key) ?
      "design override" : profileVariables.has(key) ? "brand profile" : "shared semantic",
  ])) };
}
export const brandVariantId = (selection: BrandSelection) => `${selection.profile}--${selection.pairing}--${selection.preset}`;
