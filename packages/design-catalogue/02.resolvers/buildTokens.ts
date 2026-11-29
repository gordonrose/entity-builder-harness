import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync, renameSync, unlinkSync, openSync, closeSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { DesignConfigurationError, objectRecord } from "../01.tokens/schema/tokens.schema.js";
import { validateRegistry } from "./validateTokens.js";
import { resolveDesign } from "./resolveDesign.js";
import { resolveTypography } from "./resolveTypography.js";
import { typographyRoles } from "../01.tokens/schema/typography.schema.js";
import { validateFontFamilies } from "../01.tokens/schema/font-families.schema.js";
import { validateFontCatalogue, validateTypographyCapabilities } from "../01.tokens/schema/font-catalogue.schema.js";
import { validateTypographyPresets } from "../01.tokens/schema/typography-presets.schema.js";
import { validateBrandRegistry } from "../01.tokens/schema/brand-profiles.schema.js";
import { resolveBrandTypography } from "./resolveBrandTypography.js";
import { readSource } from "./readSource.js";
import { buildFontAssets } from "./buildFontAssets.js";
import { expandBrandConfiguration } from "./expandBrandProfiles.js";
import { compileBrandTypography, renderBrandModule } from "./compileBrandTypography.js";
import { validateFontCuration } from "../01.tokens/schema/font-curation.schema.js";
import { validateCalibrations } from "../01.tokens/schema/calibration.schema.js";
import { compileCalibrations } from "./compileCalibrations.js";
import { validateArtDirection } from "../01.tokens/schema/art-direction.schema.js";
import { validateFontPersonality } from "../01.tokens/schema/font-personality.schema.js";
import { verifyPersonalityEvidence } from "./verifyPersonalityEvidence.js";
export { readSource } from "./readSource.js";

const packageRoot = fileURLToPath(new URL("../", import.meta.url));

function resolveTokenOutputs(root: string, dependencyRoot: string) {
  const tokens = resolve(root, "01.tokens");
  const registry = validateRegistry(readSource(resolve(tokens, "04.designs/registry.json"), "registry"));
  const foundation = readSource(resolve(tokens, "01.foundation/core.tokens.json"), "foundation");
  const semantic = readSource(resolve(tokens, "02.semantic/layout.tokens.json"), "semantic");
  const builder = readSource(resolve(tokens, "03.builder/page-container.tokens.json"), "builder");
  const typographyFoundation = readSource(resolve(tokens, "01.foundation/typography.tokens.json"), "typography.foundation");
  const typographySemantic = readSource(resolve(tokens, "02.semantic/typography.tokens.json"), "typography.semantic");
  const families = readSource(resolve(tokens, "01.foundation/font-families.json"), "font-families");
  const fontProfiles = validateFontFamilies(families).profiles;
  const catalogue = validateFontCatalogue(readSource(resolve(tokens, "01.foundation/font-catalogue.json"), "font-catalogue"), families);
  const curations = validateFontCuration(readSource(resolve(tokens,"01.foundation/font-curation.json"),"font-curation"),catalogue);
  const assets = buildFontAssets(catalogue, families, dependencyRoot);
  const presets = validateTypographyPresets(readSource(resolve(tokens, "01.foundation/typography-presets.json"), "typography-presets"));
  const profileIds = validateBrandRegistry(readSource(resolve(tokens, "05.brand-profiles/registry.json"), "brand-registry"));
  const brand = expandBrandConfiguration(profileIds.map(id =>
    readSource(resolve(tokens, "05.brand-profiles/profiles", `${id}.json`), "brand-profile")), profileIds,
    readSource(resolve(tokens,"05.brand-profiles/spectrum-recipes.json"),"brand-recipes"),catalogue,presets);
  const profiles=brand.profiles;
  const artDirection = validateArtDirection(
    readSource(resolve(tokens, "05.brand-profiles/art-direction/axes.json"), "art-direction.axes"),
    readSource(resolve(tokens, "05.brand-profiles/art-direction/references.json"), "art-direction.references"), profiles);
  const personalityRaw = objectRecord(readSource(resolve(tokens, "01.foundation/font-personality.json"), "font-personality"), "font-personality");
  const personalityBasis = createHash("sha256").update(JSON.stringify({brief:artDirection, context:personalityRaw.context, specimen:personalityRaw.specimen})).digest("hex");
  const personality = validateFontPersonality(personalityRaw, assets.fontAssets, personalityBasis);
  verifyPersonalityEvidence(personality, resolve(dependencyRoot, "../.."));
  const typographySources = { families, foundation: typographyFoundation, semantic: typographySemantic, overrides: {} };
  const calibrationRecords = validateCalibrations(
    readSource(resolve(tokens,"05.brand-profiles/art-direction/calibration.json"),"typography-calibration"),artDirection,catalogue,presets,personality,assets.fontAssets);
  const calibration = compileCalibrations(calibrationRecords,typographySources,presets,catalogue);
  const compiled = compileBrandTypography(typographySources,profiles,presets,catalogue);
  const variants = compiled.variants;
  const designs = registry.designs.map(entry => {
    const layout = resolveDesign({ foundation, semantic, builder,
      overrides: readSource(resolve(tokens, "04.designs", entry.subsets.layout.source), "design.layout") });
    const sources = { ...typographySources,
      overrides: readSource(resolve(tokens, "04.designs", entry.subsets.typography.source), "design.typography") };
    const typography = entry.subsets.brand ?
      resolveBrandTypography(sources, profiles, presets, readSource(resolve(tokens, "04.designs", entry.subsets.brand.source), "design.brand")) :
      resolveTypography(sources);
    validateTypographyCapabilities(typography.values, catalogue, entry.subsets.brand ? "all" : "bundled");
    return { id: entry.id, label: entry.label, layout: layout.layout,
      variables: { ...layout.variables, ...typography.variables },
      provenance: { ...layout.provenance, ...typography.provenance },
      ...(entry.subsets.brand ? { brand: readSource(resolve(tokens, "04.designs", entry.subsets.brand.source), "design.brand") } : {}) };
  });
  const css = "/* Generated by design:tokens. Edit token sources. */\n" + designs.map(design =>
    `[data-ds-product="design-system-catalogue"][data-ds-design="${design.id}"] {\n` +
    Object.entries(design.variables).map(([key, value]) => `  ${key}: ${value};`).join("\n") +
    "\n}\n").join("\n") + "\n" + compiled.css;
  const options = designs.map(({ id, label }) => ({ id, label }));
  const ids = "// Generated by design:tokens.\n" +
    `export const designIds = ${JSON.stringify(designs.map(d => d.id))} as const;\n` +
    "export type DesignId = typeof designIds[number];\n" +
    `export const defaultDesign: DesignId = ${JSON.stringify(registry.defaultDesign)};\n` +
    `export const designOptions = ${JSON.stringify(options, null, 2)} as const;\n` +
    "export function isDesignId(value: unknown): value is DesignId {\n" +
    "  return typeof value === \"string\" && (designIds as readonly string[]).includes(value);\n}\n";
  const names = "// Generated by design:tokens.\n" +
    `export const tokenNames = ${JSON.stringify(Object.keys(designs[0]!.variables))} as const;\n` +
    "export type TokenName = typeof tokenNames[number];\n";
  const artifacts: Readonly<Record<string, string>> = {
    "font-personality.ts": "// Generated assessed-font review metadata; not a recommender.\n" +
      'import type { FontPersonality } from "../../font-personality.types.js";\n' +
      'export type { FontPersonality, FontPersonalityEntry } from "../../font-personality.types.js";\n' +
      `export const fontPersonality: FontPersonality = ${JSON.stringify(personality, null, 2)} as const;\n`,
    "typography-calibration-ids.ts": calibration.idsModule,
    "typography-calibrations.ts": calibration.module,
    "typography-calibrations.css": calibration.css,
    "art-direction.ts": "// Generated by design:tokens. Creative proposals; not approved recommendations.\n" +
      `export const artDirection = ${JSON.stringify(artDirection, null, 2)} as const;\n` +
      "export type ArtDirection = typeof artDirection;\n" +
      "export type ArtDirectionReference = ArtDirection[\"references\"][number];\n" +
      "export type ArtDirectionAxis = ArtDirection[\"axes\"][number];\n",
    "font-faces.css": assets.css,
    "font-assets.ts": "// Generated by design:tokens.\n" +
      `export const fontAssets = ${JSON.stringify(assets.fontAssets, null, 2)} as const;\n` +
      "export type BundledFontId = typeof fontAssets[number][\"id\"];\n" +
      `export const bundledFontFamilies = ${JSON.stringify(assets.fontAssets.map(({id,label,family})=>({id,label,family})))} as const;\n` +
      "export type BundledFontFamily = typeof bundledFontFamilies[number];\n" +
      `export const fontCurations = ${JSON.stringify(curations,null,2)} as const;\n` +
      "export type FontCuration = typeof fontCurations[number];\n",
    "font-licenses.txt": assets.licenses,
    "tokens.css": css,
    "design-ids.ts": ids,
    "token-names.ts": names,
    "font-profiles.ts": "// Generated by design:tokens.\n" +
      `export const fontProfiles = ${JSON.stringify(fontProfiles, null, 2)} as const;\n` +
      "export type FontProfileId = typeof fontProfiles[number][\"id\"];\n",
    "brand-profiles.ts": renderBrandModule(profiles,brand.recipes),
    "typography-roles.ts": "// Generated by design:tokens.\n" +
      `export const typographyRoles = ${JSON.stringify(typographyRoles)} as const;\n` +
      "export type TypographyRole = typeof typographyRoles[number];\n" +
      `export const headingVariants = ${JSON.stringify(typographyRoles.filter(role => role === "banner" || role === "title" || role.startsWith("heading-")))} as const;\n` +
      "export type HeadingVariant = typeof headingVariants[number];\n" +
      `export const textVariants = ${JSON.stringify(["paragraph", "subtitle", "eyebrow", "caption", "helper"])} as const;\n` +
      "export type TextVariant = typeof textVariants[number];\n",
  };
  const documentation = { schema: "kanbien.resolved-design/v7", typographyVersion: 4, fontProfiles, fontAssets: assets.fontAssets, fontCurations:curations, catalogue, presets,
    brandProfiles: profiles, brandVariants: variants, brandRules: compiled.rules, defaultDesign: registry.defaultDesign, designs };
  return { artifacts, documentation };
}

export function generatedArtifacts(root = packageRoot, dependencyRoot = packageRoot): Readonly<Record<string, string>> {
  return resolveTokenOutputs(root, dependencyRoot).artifacts;
}

export function generatedTokenDocumentation(root = packageRoot, dependencyRoot = packageRoot) {
  return resolveTokenOutputs(root, dependencyRoot).documentation;
}

export function buildTokens(mode: "check" | "write", root = packageRoot, dependencyRoot = packageRoot): number {
  const artifacts = generatedArtifacts(root, dependencyRoot); // validate everything before output effects
  const output = resolve(root, "01.tokens/generated");
  const stale = Object.entries(artifacts).filter(([file, expected]) => {
    try { return readFileSync(resolve(output, file), "utf8") !== expected; } catch { return true; }
  });
  if (mode === "check" && stale.length) throw new DesignConfigurationError("output.stale", "generated");
  if (mode === "write") {
    let temporary: string | undefined;
    let temporaryOwned = false;
    try {
      mkdirSync(output, { recursive: true });
      for (const [file, text] of stale) {
        temporary = resolve(output, `.${file}.${process.pid}.tmp`);
        const descriptor = openSync(temporary, "wx");
        temporaryOwned = true;
        try { writeFileSync(descriptor, text); }
        finally { closeSync(descriptor); }
        renameSync(temporary, resolve(output, file));
        temporary = undefined;
        temporaryOwned = false;
      }
    } catch {
      if (temporary && temporaryOwned) { try { unlinkSync(temporary); } catch { /* preserve original failure */ } }
      throw new DesignConfigurationError("output.write-failed", "generated");
    }
  }
  return stale.length;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    const args = process.argv.slice(2);
    if (args.length !== 1 || !["--check", "--write"].includes(args[0]!)) {
      throw new DesignConfigurationError("command.arguments", "generator");
    }
    const changed = buildTokens(args[0] === "--write" ? "write" : "check");
    process.stdout.write(`Design artifacts verified; ${changed} output(s) updated.\n`);
  } catch (error) {
    process.stderr.write(error instanceof DesignConfigurationError ? `${error.message}\n` : "generation.unclassified at generator\n");
    process.exitCode = 1;
  }
}
