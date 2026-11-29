import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";
import { typographyLiteral } from "./typography.schema.js";
export interface TypographyPreset { id: string; sizes: string[]; bannerSize: string }
export function validateTypographyPresets(raw: unknown): TypographyPreset[] {
  const root = objectRecord(raw, "typography-presets");
  exactKeys(root, ["schema", "presets"], "typography-presets");
  if (root.schema !== "kanbien.typography-presets/v3" || !Array.isArray(root.presets) || root.presets.length !== 4)
    throw new DesignConfigurationError("brand.preset", "typography-presets");
  const expected = new Set(["quiet", "balanced", "expressive", "dramatic"]);
  return root.presets.map(rawPreset => {
    const preset = objectRecord(rawPreset, "typography-presets.entry");
    exactKeys(preset, ["id", "sizes", "bannerSize"], "typography-presets.entry");
    if (typeof preset.id !== "string" || !expected.delete(preset.id) || !Array.isArray(preset.sizes) || preset.sizes.length !== 7)
      throw new DesignConfigurationError("brand.preset", "typography-presets.entry");
    const sizes = preset.sizes.map(size => String(typographyLiteral("dimension", size, "typography-presets.size")));
    if (sizes.some((size, i) => Number.parseFloat(size) < 1 || (i > 0 && Number.parseFloat(size) > Number.parseFloat(sizes[i - 1]!))))
      throw new DesignConfigurationError("brand.preset", "typography-presets.size");
    const bannerSize = String(typographyLiteral("dimension", preset.bannerSize, "typography-presets.banner-size"));
    if (Number.parseFloat(bannerSize)<1) throw new DesignConfigurationError("brand.preset","typography-presets.marketing-size");
    return { id: preset.id, sizes, bannerSize };
  });
}
export const typographyPresetsFieldGuide = {
  schema: "Exact kanbien.typography-presets/v3; exactly quiet, balanced, expressive and dramatic. Retired brandSize rejects.",
  sizes: "Seven non-increasing rem sizes (title then H1..H6), each 1..6rem; plus bannerSize 1..6rem; responsive recipe caps narrow headings.",
} as const;
