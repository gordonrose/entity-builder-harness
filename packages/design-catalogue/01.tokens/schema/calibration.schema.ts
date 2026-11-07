import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";
import { typographyLiteral } from "./typography.schema.js";
import type { ArtDirection } from "./art-direction.schema.js";
import type { CatalogueFont } from "./font-catalogue.schema.js";
import type { TypographyPreset } from "./typography-presets.schema.js";
import type { FontPersonality } from "../../font-personality.types.js";
import { supportsAssessedRole } from "../../font-eligibility.js";
import type { PersonalityAsset } from "../../font-personality.types.js";

export const calibrationRoles = ["banner", "heading", "reading", "interface"] as const;
export type CalibrationRole = typeof calibrationRoles[number];
export interface CalibrationFace { font: string; weight: number; style: "normal" | "italic"; tracking: string; leading: number; reason: string; usage?: "short-large-display" }
export interface CalibrationAlternative {
  id: string; label: string; scale: string; rationale: string; watchFor: string;
  roles: Record<CalibrationRole, CalibrationFace>;
}
export interface Calibration {
  id: string; label: string; status: "proposed"; scale: string; rationale: string; watchFor: string;
  alternatives: CalibrationAlternative[];
  roles: Record<CalibrationRole, CalibrationFace>;
}
// Curated boundaries for this calibration slice, not a general font-personality classifier.
const readingFonts = ["inter","source-sans-3","lora","literata","eb-garamond","space-grotesk","nunito","atkinson-hyperlegible-next","archivo","manrope","dm-sans","work-sans","public-sans","spectral","crimson-pro","alegreya","ibm-plex-sans"];
const interfaceFonts = ["inter","source-sans-3","nunito","atkinson-hyperlegible-next","manrope","dm-sans","work-sans","public-sans","ibm-plex-sans"];
function fail(code: "calibration.shape" | "calibration.reference" | "calibration.capability"): never {
  throw new DesignConfigurationError(code, "typography-calibration");
}
function record(raw: unknown, keys: readonly string[]) {
  const value = objectRecord(raw, "typography-calibration"); exactKeys(value, keys, "typography-calibration");
  if (keys.some(key => !Object.hasOwn(value, key))) return fail("calibration.shape");
  return value;
}
function prose(raw: unknown): string {
  if (typeof raw !== "string" || !raw.trim() || raw.length > 1200 || /[<>\u0000-\u001f]/.test(raw)) return fail("calibration.shape");
  return raw;
}
export function validateCalibrations(raw: unknown, brief: ArtDirection, catalogue: readonly CatalogueFont[], presets: readonly TypographyPreset[], personality: FontPersonality, assets: readonly PersonalityAsset[]): Calibration[] {
  const root = record(raw, ["schema","briefRevision","status","calibrations"]);
  if (root.schema !== "kanbien.typography-calibration/v5" || root.briefRevision !== brief.revision || root.status !== "proposed" ||
    !Array.isArray(root.calibrations) || root.calibrations.length !== brief.references.length) return fail("calibration.shape");
  const seen = new Set<string>();
  return root.calibrations.map(rawRecord => {
    const entry = record(rawRecord, ["id","label","status","scale","rationale","watchFor","roles","alternatives"]);
    if (typeof entry.id !== "string" || seen.has(entry.id) || !brief.references.some(ref => ref.id === entry.id)) return fail("calibration.reference");
    seen.add(entry.id);
    if (entry.status !== "proposed" || !presets.some(preset => preset.id === entry.scale)) return fail("calibration.shape");
    prose(entry.label); prose(entry.rationale); prose(entry.watchFor);
    validateRoles(entry.roles, catalogue, personality, assets, true);
    if (!Array.isArray(entry.alternatives) || entry.alternatives.length < 2 || entry.alternatives.length > 7) return fail("calibration.shape");
    const alternatives = new Set<string>();
    for (const rawAlternative of entry.alternatives) {
      const alternative = record(rawAlternative, ["id","label","scale","rationale","watchFor","roles"]);
      if (typeof alternative.id !== "string" || !/^[a-z][a-z0-9-]{0,31}$/.test(alternative.id) || alternative.id === "original" || alternatives.has(alternative.id)) return fail("calibration.reference");
      alternatives.add(alternative.id);
      prose(alternative.label); prose(alternative.rationale); prose(alternative.watchFor);
      if (!presets.some(preset => preset.id === alternative.scale)) return fail("calibration.reference");
      validateRoles(alternative.roles, catalogue, personality, assets, alternative.id === "alternate" || alternative.id === "contrast");
    }
    return entry as unknown as Calibration;
  });
}
function validateRoles(raw: unknown, catalogue: readonly CatalogueFont[], personality: FontPersonality, assets: readonly PersonalityAsset[], legacy: boolean): void {
    const roles = record(raw, calibrationRoles);
    for (const role of calibrationRoles) {
      const face = objectRecord(roles[role],"typography-calibration");
      const required = ["font","weight","style","tracking","leading","reason"];
      exactKeys(face,[...required,"usage"],"typography-calibration");
      if (required.some(key => !Object.hasOwn(face,key)) || face.usage !== undefined &&
        (face.usage !== "short-large-display" || role !== "banner")) return fail("calibration.shape");
      prose(face.reason);
      const font = catalogue.find(font => font.id === face.font);
      if (!font || font.delivery !== "bundled" || typeof face.weight !== "number" || !font.weights.includes(face.weight) ||
        (face.style !== "normal" && face.style !== "italic") || !font.styles.includes(face.style)) return fail("calibration.capability");
      typographyLiteral("letterSpacing", face.tracking, "typography-calibration");
      typographyLiteral("number", face.leading, "typography-calibration");
      if (typeof face.leading !== "number" || face.leading < 1 || face.leading > 1.8) return fail("calibration.capability");
      const assessed = supportsAssessedRole(personality.fonts.find(entry => entry.id === font.id)?.assessment ?? null,
        assets.find(asset => asset.id === font.id),role,{weight:face.weight,style:face.style,
          ...(face.usage === "short-large-display" ? {usage:face.usage} : {})});
      if (!legacy && !assessed) return fail("calibration.capability");
      if (role === "heading" && !(legacy && readingFonts.includes(font.id)) && !assessed) return fail("calibration.capability");
      if (role === "reading" || role === "interface") {
        if (!(legacy && (role === "reading" ? readingFonts : interfaceFonts).includes(font.id)) && !assessed || face.style !== "normal" ||
          face.weight < 400 || face.weight > 600 || Math.abs(Number.parseFloat(String(face.tracking))) > 0.02 ||
          face.leading < (role === "reading" ? 1.55 : 1.4) || face.leading > (role === "reading" ? 1.8 : 1.7))
          return fail("calibration.capability");
      }
      if (["dancing-script", "pinyon-script", "parisienne", "great-vibes"].includes(font.id) && face.tracking !== "0em") return fail("calibration.capability");
    }
}
export const calibrationFieldGuide = {
  schema: "Exact kanbien.typography-calibration/v5; proposed and briefRevision 4. No implicit v4 migration or identity-role alias.",
  calibrations: "Exactly one unique record for each of nineteen anchors, with 2..7 unique complete alternatives; current data has five selections each, not mixed-axis profiles.",
  scale: "One existing validated quiet/balanced/expressive/dramatic preset, not raw CSS sizes.",
  roles: "Exactly banner/heading/reading/interface, each with bundled font ID, actual numeric weight, normal/italic style, bounded tracking/leading and rationale.",
  safety: "Original/alternate/contrast retain legacy curated approvals. Newly named recipes require reviewed supported exact native instances for every role. Reading/interface remain normal, 400..600 and bounded tracking/leading; this is not universal legibility certification.",
  rationale: "Bounded authored rationale plus watchFor names possible cross-axis interpretations. Mechanical checks do not validate personality.",
  outputs: "Complete resolved typography scopes plus compact readonly metadata. Provider selects an explicit ID; never arbitrary runtime tokens.",
} as const;
